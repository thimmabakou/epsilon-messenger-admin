// Factures mensuelles des chaînes d'Epsilon TV (fichier SQL 219, décision du PDG du 18/12/2026).
// 1) « Préparer les factures » d'un mois terminé : un brouillon par chaîne, avec tout ce qu'elle a consommé —
//    dépassements de sa formule (minutes regardées, espace de stockage) et services techniques au coût réel (jamais le nom du prestataire sur une facture).
// 2) Epsilon contrôle chaque brouillon. 3) « 📢 Publier » : chaque chaîne reçoit sa facture dans l'application
//    (🧾 Factures), avec son relevé de compte et les numéros où payer. 4) « Marquer payée » à la réception du paiement.
import { useState } from "react";
import { supabase, q } from "../lib/supabase";
import { useAdmin, useLoad, Loading } from "../lib/admin";
import { fmt } from "../lib/format";
import { Note, ScreenTitle, SecurityGate } from "../components/common";
import { printReport } from "../lib/printDoc";

const PLAN = { bronze: "Bronze", argent: "Argent", platine: "Platine", or: "Or", sur_mesure: "Sur mesure" };
const ST = { draft: "📝 Brouillon", published: "📨 Publiée — à payer", paid: "✅ Payée" };
const iso = (d) => d.toISOString().slice(0, 10);
const label = (d) => d.toLocaleDateString("fr-FR", { month: "long", year: "numeric", timeZone: "UTC" });
const day = (d) => (d ? new Date(d).toLocaleDateString("fr-FR", { timeZone: "Africa/Brazzaville" }) : "—");
const num = (v) => { const n = Number(String(v).replace(",", ".").replace(/\s/g, "")); return Number.isFinite(n) && n >= 0 ? n : null; };
const gb = (b) => (Number(b || 0) / 1073741824).toFixed(1).replace(".", ",");

export default function Invoices() {
  const { me, deny, act } = useAdmin();
  const pdg = !!me?.isPdg;
  const [m, setM] = useState(() => { const d = new Date(); return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - 1, 1)); });
  const [open, setOpen] = useState(null);
  const [gate, setGate] = useState(null);
  const [set, setSet] = useState(null);
  const [ref, setRef] = useState({});
  const cur = new Date(); const curM = new Date(Date.UTC(cur.getUTCFullYear(), cur.getUTCMonth(), 1));
  const past = m < curM;

  const settings = useLoad(() => q(supabase.from("tv_bill_settings").select("*").eq("id", 1).maybeSingle()), []);
  const inv = useLoad(() => q(supabase.from("tv_invoices").select("*").eq("month", iso(m)).order("total_fcfa", { ascending: false })), [iso(m)]);
  const unpaidAll = useLoad(() => q(supabase.from("tv_invoices").select("channel_id, total_fcfa, month").eq("status", "published")), [iso(m)]);
  const pay = useLoad(() => q(supabase.from("pay_settings").select("momo_number, airtel_number, pay_name").limit(1)), []);
  const rows = inv.data || [];
  const drafts = rows.filter((r) => r.status === "draft");
  const tot = rows.reduce((n, r) => n + Number(r.total_fcfa || 0), 0);
  const dueOf = (cid) => (unpaidAll.data || []).filter((x) => x.channel_id === cid).reduce((n, x) => n + Number(x.total_fcfa || 0), 0);
  const shift = (k) => setM((d) => new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + k, 1)));
  const reload = () => { inv.reload?.(); unpaidAll.reload?.(); };

  const run = (title, fn, ok) => {
    if (!pdg) return deny("PDG");
    setGate({ title, run: async () => { setGate(null); await act(fn, ok); reload(); } });
  };
  const prepare = () => run(`Préparer les factures de ${label(m)} (brouillons, rien n'est envoyé)`,
    async () => { const { error } = await supabase.rpc("eg_tv_bill_prepare", { p_month: iso(m) }); if (error) throw error; }, "✅ Brouillons prêts : contrôlez-les avant de publier");
  const publish = (one) => run(one ? `Publier la facture ${one.number} (la chaîne la reçoit tout de suite)` : `Publier les ${drafts.length} facture(s) de ${label(m)} : chaque chaîne reçoit la sienne`,
    async () => { const { error } = await supabase.rpc("eg_tv_bill_publish", { p_month: iso(m), p_invoice: one?.id || null }); if (error) throw error; }, "📢 Factures publiées");
  const paid = (r) => run(`Facture ${r.number} (${fmt(r.total_fcfa)} FCFA) : payée`,
    async () => { const { error } = await supabase.rpc("eg_tv_bill_paid", { p_invoice: r.id, p_ref: ref[r.id] || "" }); if (error) throw error; }, "✅ Facture marquée payée");
  const saveSet = () => {
    const a = num(set.over_pct), b = num(set.minute_fcfa), c = num(set.gb_fcfa);
    if (a === null || b === null || c === null || a > 100) return;
    run("Modifier les règles de dépassement et leurs prix", async () => {
      const { error } = await supabase.rpc("eg_tv_bill_settings_set", { p_over_pct: a, p_minute: b, p_gb: c }); if (error) throw error;
      setSet(null); settings.reload?.();
    }, "✅ Règles enregistrées");
  };
  const printIt = (r) => {
    const a = r.account || {}, p = pay.data?.[0] || {};
    printReport({
      title: `Facture ${r.number} — Epsilon TV`, ref: r.number, subtitle: `${a.name} · ${label(new Date(r.month + "T00:00:00Z"))}`,
      blocks: [
        { h: "1. Compte de la chaîne" },
        { kv: [["Chaîne", `${a.name} — canal ${a.canal ?? "—"}`], ["Responsable", `${a.owner || "—"} · ${a.phone || "—"}`], ["Formule", `${PLAN[a.plan] || a.plan || "—"} · payée jusqu'au ${day(a.paid_until)}`],
          ["Minutes regardées (formule en cours)", `${fmt(a.used_minutes || 0)} / ${fmt(a.quota_minutes || 0)}`], ["Espace de stockage", `${gb(a.storage_used_bytes)} Go / ${a.storage_limit_gb ?? "—"} Go`]] },
        ...((a.payments || []).length ? [{ h: "2. Déjà payé ce mois-là" }, { table: { cols: ["Date", "Objet", "Montant"], align: ["c", "", "r"], rows: a.payments.map((x) => [day(x.date), x.kind || "formule", `${fmt(x.amount)} FCFA`]) } }] : []),
        { h: "3. Détail de la facture" },
        { table: { cols: ["Objet", "Quantité", "Prix", "Montant"], align: ["", "r", "r", "r"],
          rows: (r.lines || []).map((l) => [`${l.label}${l.detail ? ` — ${l.detail}` : ""}`, `${l.qty} ${l.unit || ""}`, `${String(l.price).replace(".", ",")} FCFA`, `${fmt(l.amount)} FCFA`]),
          foot: ["Total", "", "", `${fmt(r.total_fcfa)} FCFA`] } },
        { h: "4. Relevé de compte" },
        { kv: [["Factures en attente de paiement", `${fmt(dueOf(r.channel_id) + (r.status === "draft" ? Number(r.total_fcfa) : 0))} FCFA`]] },
        { h: "5. Où payer" },
        { kv: [["MTN Mobile Money", p.momo_number || "—"], ["Airtel Money", p.airtel_number || "—"], ["Au nom de", p.pay_name || "—"], ["Référence à indiquer", r.number]] },
        { text: "Les dépassements (minutes, stockage) et les services techniques (conversions sur le serveur, signal d'une chaîne extérieure) sont facturés le mois suivant. Les services techniques sont refacturés au coût réel, sans marge d'Epsilon." },
      ],
    });
  };

  const s = settings.data;
  return (<>
    <ScreenTitle eyebrow="EPSILON TV" title="Factures des chaînes" />
    <Note icon="🧾">Chaque mois : <b>1.</b> préparez les factures du mois terminé, <b>2.</b> contrôlez chaque brouillon, <b>3.</b> « 📢 Publier » : chaque chaîne reçoit sa facture dans ses 🔔 Notifications et dans le Courrier de son espace Epsilon Business (et dans 🧾 Factures), avec son relevé de compte et les numéros où payer. « Marquer payée » lui envoie un avis de paiement reçu. Une facture à 0 FCFA est publiée comme « payée ».</Note>
    {(settings.error || inv.error) && <div className="error-text">⚠️ Exécutez d'abord le fichier SQL 219 (factures, parties 1 à 3) dans Supabase.</div>}

    <section className="chart-card" style={{ marginBottom: 14, padding: 14 }}>
      <h3 style={{ margin: "0 0 8px" }}>⚖️ Dépassements de formule</h3>
      {s && !set && (<>
        <div>Dépassement autorisé : <b>{String(s.over_pct).replace(".", ",")} %</b> de la formule (minutes regardées et espace de stockage), puis blocage</div>
        <div>Minute regardée en plus : <b>{String(s.minute_fcfa).replace(".", ",")} FCFA</b> · Go en plus : <b>{fmt(s.gb_fcfa)} FCFA</b> par mois</div>
        {pdg && <button className="action-button neutral" style={{ marginTop: 8 }} onClick={() => setSet({ over_pct: String(s.over_pct), minute_fcfa: String(s.minute_fcfa), gb_fcfa: String(s.gb_fcfa) })}>✏️ Modifier</button>}
      </>)}
      {set && (
        <div style={{ display: "grid", gap: 8, gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))" }}>
          {[["over_pct", "Dépassement autorisé (%)"], ["minute_fcfa", "Minute en plus (FCFA)"], ["gb_fcfa", "Go en plus par mois (FCFA)"]].map(([k, t]) => (
            <label key={k} style={{ display: "grid", gap: 2, fontSize: 12 }}>{t}<input inputMode="decimal" value={set[k]} onChange={(e) => setSet((x) => ({ ...x, [k]: e.target.value }))} /></label>
          ))}
          <div style={{ display: "flex", gap: 8, alignItems: "end" }}>
            <button className="action-button" onClick={saveSet}>💾 Enregistrer</button>
            <button className="action-button neutral" onClick={() => setSet(null)}>Annuler</button>
          </div>
        </div>
      )}
    </section>

    <section className="chart-card" style={{ padding: 14 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
        <button className="action-button neutral" onClick={() => shift(-1)}>‹</button>
        <h3 style={{ margin: 0, textTransform: "capitalize", flex: 1, textAlign: "center" }}>{label(m)}{!past ? " (en cours)" : ""}</h3>
        <button className="action-button neutral" disabled={!past} onClick={() => shift(1)}>›</button>
      </div>
      {pdg && past && (
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
          <button className="action-button neutral" onClick={prepare}>🧮 {rows.length ? "Recalculer les brouillons" : "Préparer les factures"}</button>
          {drafts.length > 0 && <button className="action-button" onClick={() => publish(null)}>📢 Publier les {drafts.length} facture(s)</button>}
        </div>
      )}
      {!past && <div className="field-hint">Le mois n'est pas terminé : les factures se préparent à partir du 1er du mois suivant.</div>}
      {inv.loading && <Loading />}
      {!inv.loading && !rows.length && past && <div className="field-hint">Aucune facture pour ce mois. Touchez « Préparer les factures ».</div>}
      {rows.length > 0 && <div className="field-hint" style={{ marginBottom: 6 }}>{rows.length} chaîne(s) · total du mois : <b>{fmt(tot)} FCFA</b></div>}
      {rows.map((r) => {
        const a = r.account || {};
        return (
          <div key={r.id} style={{ borderTop: "1px solid #eee", padding: "10px 0" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", cursor: "pointer" }} onClick={() => setOpen(open === r.id ? null : r.id)}>
              <div style={{ flex: 1, minWidth: 180 }}><b>{a.canal != null ? `${a.canal} · ` : ""}{a.name}</b><div className="field-hint">{r.number} · {ST[r.status]}</div></div>
              <b>{fmt(r.total_fcfa)} FCFA</b><span>{open === r.id ? "▲" : "▼"}</span>
            </div>
            {open === r.id && (
              <div style={{ marginTop: 8, display: "grid", gap: 6 }}>
                <div className="field-hint">Responsable : {a.owner || "—"} · {a.phone || "—"} · Formule {PLAN[a.plan] || a.plan || "—"} jusqu'au {day(a.paid_until)}</div>
                <div className="field-hint">Minutes : {fmt(a.used_minutes || 0)} / {fmt(a.quota_minutes || 0)} · Stockage : {gb(a.storage_used_bytes)} Go / {a.storage_limit_gb ?? "—"} Go</div>
                {(a.payments || []).length > 0 && <div className="field-hint">Déjà payé ce mois-là : {a.payments.map((x) => `${day(x.date)} ${x.kind || "formule"} ${fmt(x.amount)} FCFA`).join(" · ")}</div>}
                {!(r.lines || []).length && <div>Rien hors formule ce mois-là.</div>}
                {(r.lines || []).map((l, k) => (
                  <div key={k} style={{ display: "flex", gap: 8, justifyContent: "space-between" }}>
                    <span>{l.label}{l.detail ? <span className="field-hint"> — {l.detail}</span> : null}<span className="field-hint"> · {l.qty} {l.unit} × {String(l.price).replace(".", ",")} FCFA</span></span>
                    <b>{fmt(l.amount)} FCFA</b>
                  </div>
                ))}
                <div className="field-hint">Relevé : {fmt(dueOf(r.channel_id))} FCFA déjà publiés et non payés{r.status === "draft" ? ` (+ ${fmt(r.total_fcfa)} FCFA de cette facture une fois publiée)` : ""}</div>
                {r.status === "paid" && <div className="field-hint">Payée le {day(r.paid_at)}{r.paid_ref ? ` · réf. ${r.paid_ref}` : ""}</div>}
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <button className="action-button neutral" onClick={() => printIt(r)}>🖨️ Imprimer</button>
                  {pdg && r.status === "draft" && <button className="action-button" onClick={() => publish(r)}>📢 Publier cette facture</button>}
                  {pdg && r.status === "published" && (<>
                    <input placeholder="Référence du paiement (code Mobile Money…)" value={ref[r.id] || ""} onChange={(e) => setRef((x) => ({ ...x, [r.id]: e.target.value }))} style={{ flex: 1, minWidth: 200 }} />
                    <button className="action-button" onClick={() => paid(r)}>✅ Marquer payée</button>
                  </>)}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </section>
    {gate && <SecurityGate title={gate.title} onConfirm={gate.run} onCancel={() => setGate(null)} />}
  </>);
}

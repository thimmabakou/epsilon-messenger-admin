// Conversions MP4 sur le serveur (Cloudflare Stream) — fichier SQL 217, décision du PDG du 18/12/2026.
// Chaque chaîne paie AU COÛT RÉEL ce qu'elle a consommé, sans marge d'Epsilon :
//   part de l'abonnement Cloudflare du mois (partagé au prorata des minutes converties) + minutes téléchargées.
// Rapport mensuel de qui a consommé quoi ; « Clôturer le mois » envoie la facture à chaque chaîne
// (elle la voit dans l'application : 🧾 Factures de conversion), à payer avec l'abonnement du mois suivant.
import { useState } from "react";
import { supabase, q } from "../lib/supabase";
import { useAdmin, useLoad, Loading } from "../lib/admin";
import { fmt } from "../lib/format";
import { Note, ScreenTitle, SecurityGate } from "../components/common";

const monthStart = (d) => new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1));
const iso = (d) => d.toISOString().slice(0, 10);
const label = (d) => d.toLocaleDateString("fr-FR", { month: "long", year: "numeric", timeZone: "UTC" });
const num = (v) => { const n = Number(String(v).replace(",", ".").replace(/\s/g, "")); return Number.isFinite(n) && n >= 0 ? n : null; };

export default function Conversions() {
  const { me, deny, act } = useAdmin();
  const pdg = !!me?.isPdg;
  const [m, setM] = useState(() => { const d = monthStart(new Date()); d.setUTCMonth(d.getUTCMonth() - 1); return d; });
  const [gate, setGate] = useState(null);
  const [set, setSet] = useState(null); // réglages en cours de modification
  const cur = monthStart(new Date());
  const past = m < cur;

  const settings = useLoad(() => q(supabase.from("tv_conv_settings").select("*").eq("id", 1).maybeSingle()), []);
  const report = useLoad(() => (pdg ? q(supabase.rpc("eg_tv_conv_report", { p_month: iso(m) })) : Promise.resolve([])), [iso(m), pdg]);
  const invoices = useLoad(() => q(supabase.from("tv_conv_invoices").select("*, tv_channels(name)").eq("month", iso(m))), [iso(m)]);
  const rows = report.data || [];
  const tot = rows.reduce((a, r) => ({ files: a.files + r.files, min: a.min + Number(r.minutes), usd: a.usd + Number(r.total_usd), fcfa: a.fcfa + Number(r.total_fcfa) }), { files: 0, min: 0, usd: 0, fcfa: 0 });
  const shift = (k) => setM((d) => { const x = new Date(d); x.setUTCMonth(x.getUTCMonth() + k); return x; });

  const close = () => {
    if (!pdg) return deny("PDG");
    setGate({
      title: `Clôturer ${label(m)} et envoyer la facture de conversion à ${rows.length} chaîne(s)`,
      run: async () => {
        setGate(null);
        await act(async () => { const { error } = await supabase.rpc("eg_tv_conv_close", { p_month: iso(m) }); if (error) throw error; }, "✅ Factures envoyées aux chaînes");
        report.reload?.(); invoices.reload?.();
      },
    });
  };
  const paid = (iv) => {
    if (!pdg) return deny("PDG");
    setGate({
      title: `Facture de conversion de ${iv.tv_channels?.name || "la chaîne"} (${fmt(iv.total_fcfa)} FCFA) : payée`,
      run: async () => {
        setGate(null);
        await act(async () => { const { error } = await supabase.rpc("eg_tv_conv_paid", { p_invoice: iv.id }); if (error) throw error; }, "✅ Facture marquée payée");
        invoices.reload?.(); report.reload?.();
      },
    });
  };
  const saveSettings = () => {
    if (!pdg) return deny("PDG");
    const f = num(set.fixed_usd), p = num(set.usd_per_min), r = num(set.fcfa_per_usd);
    if (f === null || p === null || !r) return;
    setGate({
      title: "Modifier les coûts de conversion (ce que Cloudflare facture réellement à Epsilon)",
      run: async () => {
        setGate(null);
        await act(async () => { const { error } = await supabase.rpc("eg_tv_conv_settings_set", { p_fixed: f, p_per_min: p, p_rate: r }); if (error) throw error; }, "✅ Coûts enregistrés");
        setSet(null); settings.reload?.(); report.reload?.();
      },
    });
  };

  const s = settings.data;
  return (<>
    <ScreenTitle eyebrow="EPSILON TV" title="Conversions MP4 sur le serveur" />
    <Note icon="☁️">Les chaînes convertissent sur le serveur (Cloudflare Stream) les formats que les téléphones ne lisent pas (AVI, WMV, FLV, MPEG…), jusqu'à 30 Go. Chaque chaîne paie <b>au coût réel, sans marge</b> : sa part de l'abonnement Cloudflare du mois (au prorata de ses minutes converties) + ses minutes téléchargées, et les minutes regardées d'une chaîne extérieure reçue en signal RTMP / SRT (droits de diffusion). La facture est ajoutée à son abonnement du mois suivant.</Note>
    {(settings.error || report.error) && <div className="error-text">⚠️ Exécutez d'abord le fichier SQL 217 (conversion sur le serveur, parties 1 et 2) dans Supabase.</div>}

    <section className="chart-card" style={{ marginBottom: 14, padding: 14 }}>
      <h3 style={{ margin: "0 0 8px" }}>💵 Coûts réels de Cloudflare</h3>
      {!s && !settings.error && <Loading />}
      {s && !set && (<>
        <div>Abonnement Cloudflare Stream du mois : <b>{String(s.fixed_usd).replace(".", ",")} $</b> (partagé entre les chaînes qui ont converti)</div>
        <div>Minute téléchargée : <b>{String(s.usd_per_min).replace(".", ",")} $</b></div>
        <div>1 $ = <b>{fmt(s.fcfa_per_usd)} FCFA</b></div>
        {pdg && <button className="action-button neutral" style={{ marginTop: 8 }} onClick={() => setSet({ fixed_usd: String(s.fixed_usd), usd_per_min: String(s.usd_per_min), fcfa_per_usd: String(s.fcfa_per_usd) })}>✏️ Modifier</button>}
      </>)}
      {set && (
        <div style={{ display: "grid", gap: 8, gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))" }}>
          {[["fixed_usd", "Abonnement du mois ($)"], ["usd_per_min", "Minute téléchargée ($)"], ["fcfa_per_usd", "FCFA pour 1 $"]].map(([k, t]) => (
            <label key={k} style={{ display: "grid", gap: 2, fontSize: 12 }}>{t}
              <input inputMode="decimal" value={set[k]} onChange={(e) => setSet((x) => ({ ...x, [k]: e.target.value }))} style={num(set[k]) === null ? { borderColor: "#c4453b" } : undefined} />
            </label>
          ))}
          <div style={{ display: "flex", gap: 8, alignItems: "end" }}>
            <button className="action-button" onClick={saveSettings}>💾 Enregistrer</button>
            <button className="action-button neutral" onClick={() => setSet(null)}>Annuler</button>
          </div>
        </div>
      )}
    </section>

    <section className="chart-card" style={{ marginBottom: 14, padding: 14 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
        <button className="action-button neutral" onClick={() => shift(-1)}>‹</button>
        <h3 style={{ margin: 0, textTransform: "capitalize", flex: 1, textAlign: "center" }}>📊 {label(m)}{!past ? " (en cours)" : ""}</h3>
        <button className="action-button neutral" disabled={!past} onClick={() => shift(1)}>›</button>
      </div>
      {report.loading && <Loading />}
      {!report.loading && !rows.length && <div className="field-hint">Aucune conversion sur le serveur ce mois-là.</div>}
      {rows.length > 0 && (
        <div style={{ overflowX: "auto" }}><table className="activity-table">
          <thead><tr><th>Chaîne</th><th>Fichiers</th><th>Minutes converties</th><th>Minutes de signal regardées</th><th>Téléchargement</th><th>Part abonnement</th><th>Total</th><th>Facture</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.channel_id}>
                <td>{r.channel_name}</td><td>{r.files}</td><td>{fmt(Number(r.minutes))}</td><td>{fmt(Number(r.live_minutes || 0))}</td>
                <td>{Number(r.delivery_usd).toFixed(3).replace(".", ",")} $</td><td>{Number(r.share_usd).toFixed(3).replace(".", ",")} $</td>
                <td><b>{fmt(r.total_fcfa)} FCFA</b><div className="field-hint">{Number(r.total_usd).toFixed(2).replace(".", ",")} $</div></td>
                <td>{r.invoice_status === "paid" ? "✅ Payée" : r.invoice_status === "sent" ? "📨 Envoyée" : "—"}</td>
              </tr>
            ))}
            <tr><td><b>Total</b></td><td>{tot.files}</td><td>{fmt(Math.round(tot.min))}</td><td colSpan={3} /><td><b>{fmt(tot.fcfa)} FCFA</b></td><td /></tr>
          </tbody>
        </table></div>
      )}
      {past && rows.length > 0 && <div className="field-hint" style={{ marginTop: 10 }}>Ces montants sont ajoutés automatiquement à la facture mensuelle de chaque chaîne : menu « 🧾 Factures des chaînes TV ».</div>}
      {!past && rows.length > 0 && <div className="field-hint" style={{ marginTop: 8 }}>Le mois n'est pas terminé : les montants peuvent encore changer. Les factures s'envoient une fois le mois terminé.</div>}
    </section>

    {(invoices.data || []).length > 0 && (
      <section className="chart-card" style={{ padding: 14 }}>
        <h3 style={{ margin: "0 0 8px" }}>🧾 Factures de {label(m)}</h3>
        {invoices.data.map((iv) => (
          <div key={iv.id} style={{ display: "flex", gap: 10, alignItems: "center", borderTop: "1px solid #eee", padding: "8px 0", flexWrap: "wrap" }}>
            <div style={{ flex: 1, minWidth: 160 }}><b>{iv.tv_channels?.name}</b><div className="field-hint">{iv.files} fichier(s) · {fmt(Number(iv.minutes))} min</div></div>
            <b>{fmt(iv.total_fcfa)} FCFA</b>
            {iv.status === "paid" ? <span>✅ Payée</span> : pdg && <button className="action-button neutral" onClick={() => paid(iv)}>Marquer payée</button>}
          </div>
        ))}
      </section>
    )}
    {gate && <SecurityGate title={gate.title} onConfirm={gate.run} onCancel={() => setGate(null)} />}
  </>);
}

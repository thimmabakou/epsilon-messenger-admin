// Code de l'organigramme du site CSC (fichier SQL 230) — réservé au PDG : voir le code ou le réinitialiser avec le code PDG.
// Le code est chiffré avec le code PDG : la base ne peut pas le lire seule.
import { useEffect, useState } from "react";
import { rpc } from "../lib/supabase";
import { dateTime } from "../lib/format";
import { PwInput, SecurityGate } from "./common";

const SITE = "csc";
const hint = (e) => (/eg_site_org_code|schema cache|does not exist/i.test(e?.message || "") ? "Exécutez d'abord le fichier SQL 230 dans Supabase." : e?.message || "Réessayez.");

export default function OrgCode() {
  const [gate, setGate] = useState(null);     // "voir" | "reset"
  const [form, setForm] = useState(null);     // { next, confirm }
  const [shown, setShown] = useState(null);   // { code, le }
  const [msg, setMsg] = useState(null);       // { ok, t }
  const [copied, setCopied] = useState(false);
  // Le code se cache tout seul après une minute
  useEffect(() => { if (!shown) return undefined; const t = setTimeout(() => setShown(null), 60000); return () => clearTimeout(t); }, [shown]);

  const see = async (pdg) => {
    try {
      const r = await rpc("eg_site_org_code_see", { p_site: SITE, p_pdg: pdg });
      setGate(null);
      if (r?.etat === "ok") { setMsg(null); setShown({ code: r.code, le: r.le }); }
      else setMsg({ t: { ancien: "Ce code ne peut pas être affiché : il a été créé avant cette option, ou votre code PDG a changé depuis. Touchez « Réinitialiser » pour en choisir un nouveau.", aucun: "Aucun code n'existe encore. Touchez « Réinitialiser » pour en créer un.", code: "Code PDG incorrect.", pdg: "Réservé au PDG." }[r?.etat] || "Réessayez." });
    } catch (e) { throw new Error(hint(e)); }
  };
  const ask = () => {
    if (form.next.length < 6) return setMsg({ t: "6 caractères au moins." });
    if (form.next !== form.confirm) return setMsg({ t: "Les deux codes ne sont pas identiques." });
    setMsg(null); setGate("reset"); return undefined;
  };
  const reset = async (pdg) => {
    try {
      const r = await rpc("eg_site_org_code_reset", { p_site: SITE, p_pdg: pdg, p_new: form.next });
      setGate(null);
      if (r === "ok") { setForm(null); setShown(null); setMsg({ ok: true, t: "✅ Nouveau code enregistré. L'ancien ne marche plus. L'organigramme n'a pas changé." }); }
      else setMsg({ t: { pareil: "Choisissez un code différent de votre code PDG.", court: "6 caractères au moins.", code: "Code PDG incorrect.", pdg: "Réservé au PDG." }[r] || "Réessayez." });
    } catch (e) { throw new Error(hint(e)); }
  };
  const copy = async () => { try { await navigator.clipboard.writeText(shown.code); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* rien */ } };

  return (
    <div className="sec-card">
      <h2>🗂️ Code de l'organigramme (site CSC)</h2>
      <div className="sec-row"><div className="sec-row-main"><strong>Code oublié ?</strong><span>Affichez-le ou changez-le avec votre code de sécurité du PDG</span></div></div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "10px 0" }}>
        <button className="action-button neutral" onClick={() => { setMsg(null); if (shown) setShown(null); else setGate("voir"); }}>{shown ? "🙈 Cacher le code" : "👁️ Voir le code"}</button>
        <button className="action-button neutral" onClick={() => { setMsg(null); setShown(null); setForm(form ? null : { next: "", confirm: "" }); }}>{form ? "Fermer" : "🔄 Réinitialiser"}</button>
      </div>
      {shown && (
        <div className="owner-code-form">
          <strong style={{ fontSize: 22, letterSpacing: 1, wordBreak: "break-all", fontFamily: "monospace", userSelect: "all" }}>{shown.code}</strong>
          <span className="field-hint">Enregistré le {dateTime(shown.le)} · se cache tout seul après une minute</span>
          <button className="action-button primary" onClick={copy}>{copied ? "✓ Copié" : "Copier le code"}</button>
        </div>
      )}
      {form && (
        <div className="owner-code-form">
          <PwInput value={form.next} onChange={(v) => setForm({ ...form, next: v })} placeholder="Nouveau code (6 caractères minimum)" />
          <PwInput value={form.confirm} onChange={(v) => setForm({ ...form, confirm: v })} placeholder="Confirmer le nouveau code" onEnter={ask} />
          <button className="action-button primary" onClick={ask}>Enregistrer le nouveau code</button>
          <span className="field-hint">Votre code PDG sera demandé juste après. Prenez un code différent de votre code PDG.</span>
        </div>
      )}
      {msg && <div className={msg.ok ? "field-hint" : "gate-error"} style={msg.ok ? { color: "#1c8a4b" } : undefined} role="status">{msg.t}</div>}
      {gate && <SecurityGate title={gate === "voir" ? "Voir le code de l'organigramme" : "Changer le code de l'organigramme"} onConfirm={gate === "voir" ? see : reset} onCancel={() => setGate(null)} />}
    </div>
  );
}

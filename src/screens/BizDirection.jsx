// 👑 Remplacer le dirigeant d'une entreprise (Epsilon Business) — PDG d'Epsilon SEULEMENT (fichier SQL 182).
// Cas prévu : le DG n'est qu'un gérant ; le propriétaire le renvoie et il refuse de lâcher l'entreprise
// (il s'est donné tous les pouvoirs). Sur demande écrite du propriétaire, et après vérification des preuves,
// le PDG d'Epsilon nomme le nouveau dirigeant : l'ancien perd son poste et son accès, tout est inscrit dans
// l'historique de l'entreprise.
import { useState } from "react";
import { supabase } from "../lib/supabase";
import { useAdmin } from "../lib/admin";
import { dateOnly } from "../lib/format";
import { Empty, Note, ScreenTitle } from "../components/common";
import { bizCountryName } from "../lib/bizLegal.js";

const ERR = {
  pdg: "Action réservée au PDG d'Epsilon.", reason: "Écrivez le motif (au moins 10 caractères) : qui a demandé, quelles preuves.",
  nouser: "Ce numéro n'a pas de compte Epsilon : le nouveau dirigeant doit d'abord s'inscrire sur Epsilon.",
  "other-org": "Ce numéro appartient déjà à une autre entreprise sur Epsilon Business.", same: "Cette personne est déjà le dirigeant.",
  top: "Cette entreprise n'a pas encore de poste de dirigeant dans son organigramme.", org: "Entreprise introuvable.",
};
const errOf = (e) => { const m = String(e?.message || e); const k = Object.keys(ERR).find((x) => m.includes(x)); return k ? ERR[k] : /function|schema cache/.test(m) ? "Exécutez d'abord le fichier SQL 182 (parties 1 et 2) dans Supabase." : m; };

export default function BizDirection() {
  const { me, act } = useAdmin();
  const [qy, setQy] = useState("");
  const [list, setList] = useState(null);
  const [err, setErr] = useState("");
  const [sel, setSel] = useState(null);
  const [form, setForm] = useState({ phone: "", reason: "", check: "" });
  if (!me?.isPdg) return <Empty icon="🔒" text="Écran réservé au PDG d'Epsilon." />;

  const search = async () => {
    setErr(""); setSel(null);
    const { data, error } = await supabase.rpc("eg_admin_biz_find", { p_q: qy });
    if (error) { setErr(errOf(error)); setList([]); } else setList(data || []);
  };
  const ok = sel && form.phone.replace(/\D/g, "").length >= 8 && form.reason.trim().length >= 10 && form.check.trim().toLowerCase() === String(sel.name).trim().toLowerCase();
  const run = () => {
    if (!window.confirm(`Remplacer le dirigeant de « ${sel.name} » ?\n\n• ${sel.head?.name || "L'actuel dirigeant"} perd son poste et son accès à l'entreprise.\n• Le titulaire du ${form.phone} devient le dirigeant et le titulaire du compte de l'entreprise.\n\nCette décision est inscrite dans l'historique de l'entreprise.`)) return;
    act(async () => {
      const { data, error } = await supabase.rpc("eg_admin_biz_dethrone", { p_org: sel.id, p_phone: form.phone, p_reason: form.reason });
      if (error) throw new Error(errOf(error));
      setSel(null); setForm({ phone: "", reason: "", check: "" }); await search();
      return data;
    }, "✔ Dirigeant remplacé. Prévenez le propriétaire et le nouveau dirigeant (Service client).");
  };

  return (<>
    <ScreenTitle eyebrow="Epsilon Business" title="👑 Remplacer un dirigeant" />
    <Note icon="⚠️">À utiliser <b>seulement</b> quand le propriétaire d'une entreprise demande à Epsilon de retirer un dirigeant (DG, gérant) qui refuse de partir. Avant d'agir, exigez une <b>demande écrite</b> du propriétaire et vérifiez les <b>preuves</b> (statuts, registre du commerce, décision de l'assemblée ou des associés, lettre de licenciement). L'ancien dirigeant perd son poste et son accès ; le nouveau doit déjà avoir un compte Epsilon.</Note>
    <div className="mp-section"><div className="music-row"><div className="music-main help-form">
      <b>Rechercher l'entreprise</b>
      <div style={{ display: "flex", gap: 8 }}>
        <input style={{ flex: 1 }} value={qy} placeholder="Nom de l'entreprise (2 lettres au moins)" onChange={(e) => setQy(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && qy.trim().length >= 2) search(); }} />
        <button className="action-button" disabled={qy.trim().length < 2} onClick={search}>🔎 Chercher</button>
      </div>
      {err && <Note icon="⚠️">{err}</Note>}
    </div></div></div>

    {list && list.length === 0 && !err && <Empty icon="🏢" text="Aucune entreprise trouvée." />}
    {list && list.length > 0 && !sel && (
      <div className="mp-section">{list.map((o) => (
        <div key={o.id} className="music-row"><div className="music-main">
          <strong>{o.name}</strong>
          <span className="field-hint">{bizCountryName(o.country) || "—"} · créée le {dateOnly(o.created_at)} · {o.staff} membre(s) actif(s)</span>
          <span>👑 Dirigeant : <b>{o.head?.name || "poste vacant"}</b>{o.head?.phone ? ` (${o.head.phone})` : ""}{o.head?.since ? ` · depuis le ${dateOnly(o.head.since)}` : ""}</span>
          <span className="field-hint">Titulaire du compte : {o.owner?.name || "—"}{o.owner?.phone ? ` (${o.owner.phone})` : ""}</span>
          <div><button className="action-button neutral" onClick={() => { setSel(o); setForm({ phone: "", reason: "", check: "" }); }}>Remplacer ce dirigeant…</button></div>
        </div></div>
      ))}</div>
    )}

    {sel && (
      <div className="mp-section"><div className="music-row"><div className="music-main help-form">
        <strong>{sel.name}</strong>
        <span>Dirigeant actuel : <b>{sel.head?.name || "poste vacant"}</b>{sel.head?.phone ? ` (${sel.head.phone})` : ""}</span>
        <b>Numéro Epsilon du nouveau dirigeant</b>
        <input inputMode="tel" value={form.phone} placeholder="ex. 242 06 123 4567" onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <b>Motif et preuves</b>
        <textarea rows={4} value={form.reason} placeholder="Qui a demandé (nom, qualité), date de la demande, preuves vérifiées (statuts, RCCM, décision des associés…)" onChange={(e) => setForm({ ...form, reason: e.target.value })} />
        <b>Pour confirmer, recopiez le nom de l'entreprise : « {sel.name} »</b>
        <input value={form.check} onChange={(e) => setForm({ ...form, check: e.target.value })} />
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 6 }}>
          <button className="action-button" style={{ background: "#C62828" }} disabled={!ok} onClick={run}>👑 Remplacer le dirigeant</button>
          <button className="action-button neutral" onClick={() => setSel(null)}>Annuler</button>
        </div>
      </div></div></div>
    )}
  </>);
}

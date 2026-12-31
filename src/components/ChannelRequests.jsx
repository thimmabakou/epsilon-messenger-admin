// Demandes de modification des chaînes (nom, description, slogan, logos, couverture) : le PDG d'Epsilon valide ou refuse (fichiers SQL 193 et 232).
import { useState } from "react";
import { supabase } from "../lib/supabase";
import { useLoad } from "../lib/admin";
import { dateOnly } from "../lib/format";

const Pic = ({ url, round }) => url
  ? <img src={url} alt="" style={{ width: round ? 56 : 104, height: 56, objectFit: "cover", borderRadius: round ? 28 : 8, border: "1px solid var(--line, #ddd)" }} />
  : <span className="field-hint">—</span>;

export default function ChannelRequests({ allowed, deny, act }) {
  const { data, error, reload } = useLoad(async () => {
    const { data: d, error: e } = await supabase.rpc("eg_tv_requests_list", { p_status: "pending" });
    if (e) throw new Error(/eg_tv_requests_list|schema cache/i.test(e.message || "") ? "Fichier SQL 193 à exécuter." : e.message);
    return d || [];
  }, []);
  const [reason, setReason] = useState({});
  const rows = data || [];
  if (error) return <div className="field-hint">⚠️ Demandes de modification : {String(error)}</div>;
  if (!rows.length) return (
    <div className="mp-section" style={{ marginBottom: 12 }}>
      <strong style={{ fontSize: 15 }}>✏️ Demandes de modification</strong>
      <span className="field-hint">Aucune demande en attente. Quand le responsable d'une chaîne demandera à changer le nom, la description, le slogan, un logo ou la couverture, elle apparaîtra ici pour que vous l'acceptiez ou la refusiez.</span>
    </div>
  );

  const decide = (r, approve) => {
    if (!allowed) return deny("PDG");
    if (!approve && !(reason[r.id] || "").trim() && !window.confirm("Refuser sans donner de raison ?")) return;
    return act(async () => {
      const { error: e } = await supabase.rpc("eg_tv_request_decide", { p_id: r.id, p_approve: approve, p_reason: reason[r.id] || null });
      if (e) throw new Error(e.message);
      reload();
    }, approve ? "✅ Modification acceptée : la chaîne est mise à jour." : "❌ Demande refusée.");
  };

  return (
    <div className="mp-section" style={{ marginBottom: 16 }}>
      <strong style={{ fontSize: 15 }}>✏️ Demandes de modification ({rows.length})</strong>
      <span className="field-hint">Le responsable d'une chaîne ne peut rien changer seul : vous validez ici avant que ce soit visible.</span>
      {rows.map((r) => (
        <div key={r.id} className="ver-form" style={{ marginTop: 8 }}>
          <strong style={{ fontSize: 14 }}>{r.cur_name} <span className="field-hint">· demandé le {dateOnly(r.created_at)}</span></strong>
          {r.new_name && <div>Nom : <s>{r.cur_name}</s> → <b>{r.new_name}</b></div>}
          {r.new_description != null && <div>Description : <s>{r.cur_description || "—"}</s> → <b>{r.new_description || "(vide)"}</b></div>}
          {r.new_subtitle != null && <div>Slogan à l'écran : <s>{r.cur_subtitle || "—"}</s> → <b>{r.new_subtitle || "(vide)"}</b></div>}
          {r.new_logo && <div style={{ display: "flex", alignItems: "center", gap: 10 }}>Logo : <Pic url={r.cur_logo} round /> → <Pic url={r.new_logo} round /></div>}
          {r.new_logo2 && <div style={{ display: "flex", alignItems: "center", gap: 10 }}>Second logo : {r.cur_logo2 ? <img src={r.cur_logo2} alt="" style={{ height: 50, maxWidth: 120, objectFit: "contain" }} /> : <span className="field-hint">aucun</span>} → <img src={r.new_logo2} alt="" style={{ height: 50, maxWidth: 120, objectFit: "contain" }} /></div>}
          {r.new_cover && <div style={{ display: "flex", alignItems: "center", gap: 10 }}>Couverture : <Pic url={r.cur_cover} /> → <Pic url={r.new_cover} /></div>}
          {r.motif && <span className="field-hint">Motif : {r.motif}</span>}
          <input placeholder="Raison (utile en cas de refus)" value={reason[r.id] || ""} maxLength={200} onChange={(e) => setReason({ ...reason, [r.id]: e.target.value })} autoComplete="off" />
          <div className="mp-actions">
            <button className="action-button primary" onClick={() => decide(r, true)}>✅ Accepter</button>
            <button className="action-button danger" onClick={() => decide(r, false)}>❌ Refuser</button>
          </div>
        </div>
      ))}
    </div>
  );
}

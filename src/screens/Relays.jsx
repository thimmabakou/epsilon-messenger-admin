// Droits de diffusion d'Epsilon TV (fichier SQL 218, décision du PDG du 18/12/2026).
// • Chaîne extérieure (New Sport…) : la chaîne Epsilon dépose son contrat de droits ; le PDG le vérifie ici et valide
//   (ou refuse) AVANT toute diffusion — protection d'Epsilon contre le piratage.
// • Entre chaînes Epsilon (Télé Congo → DRTV) : c'est la chaîne source qui accorde ; Epsilon voit tout et peut retirer.
import { useState } from "react";
import { supabase, q } from "../lib/supabase";
import { useAdmin, useLoad, Loading } from "../lib/admin";
import { fmt } from "../lib/format";
import { Note, ScreenTitle, SecurityGate } from "../components/common";

const KIND = { epsilon: "📺 Chaîne Epsilon", hls: "🌐 Chaîne extérieure (lien .m3u8)", stream: "📶 Chaîne extérieure (signal RTMP / SRT)" };
const ST = { pending: "⏳ En attente", active: "✅ Droits valables", refused: "❌ Refusée", revoked: "⛔ Retirés", ended: "Terminée" };
const d = (x) => (x ? new Date(x).toLocaleDateString("fr-FR", { timeZone: "Africa/Brazzaville" }) : "");

export default function Relays() {
  const { me, deny, act } = useAdmin();
  const pdg = !!me?.isPdg;
  const [filter, setFilter] = useState("pending");
  const [gate, setGate] = useState(null);
  const [note, setNote] = useState({});
  const { data, error, loading, reload } = useLoad(() => q(supabase.from("tv_relays")
    .select("*, ch:tv_channels!tv_relays_channel_id_fkey(name, channel_no), src:tv_channels!tv_relays_source_channel_id_fkey(name)")
    .order("created_at", { ascending: false }).limit(300)), []);
  const usage = useLoad(() => q(supabase.from("tv_relay_usage").select("*")), []);
  const mins = {};
  (usage.data || []).forEach((u) => { mins[u.relay_id] = (mins[u.relay_id] || 0) + Number(u.minutes || 0); });
  const rows = (data || []).filter((r) => (filter === "pending" ? r.status === "pending" && r.kind !== "epsilon" : filter === "active" ? r.status === "active" : true));

  const decide = (r, accept) => {
    if (!pdg) return deny("PDG");
    setGate({
      title: accept ? `Valider le contrat : ${r.ch?.name} pourra diffuser ${r.source_name}` : `Refuser la diffusion de ${r.source_name} sur ${r.ch?.name}`,
      run: async () => {
        setGate(null);
        await act(async () => { const { error: e } = await supabase.rpc("eg_tv_relay_decide", { p_relay: r.id, p_accept: accept, p_price: 0, p_note: note[r.id] || "" }); if (e) throw e; },
          accept ? "✅ Diffusion autorisée" : "Demande refusée");
        reload?.();
      },
    });
  };
  const revoke = (r) => {
    if (!pdg) return deny("PDG");
    setGate({
      title: `Retirer les droits : ${r.source_name} ne passera plus sur ${r.ch?.name} (l'image s'arrête tout de suite)`,
      run: async () => {
        setGate(null);
        await act(async () => { const { error: e } = await supabase.rpc("eg_tv_relay_revoke", { p_relay: r.id }); if (e) throw e; }, "⛔ Droits retirés");
        reload?.();
      },
    });
  };

  return (<>
    <ScreenTitle eyebrow="EPSILON TV" title="Droits de diffusion" />
    <Note icon="📡">Une chaîne peut diffuser le direct d'une autre chaîne Epsilon (si celle-ci l'accepte, gratuitement ou contre un prix qu'elle fixe), ou une chaîne <b>extérieure</b> dont elle a les droits. Pour une chaîne extérieure, <b>rien ne passe à l'antenne tant que vous n'avez pas vérifié et validé son contrat ici</b>. La mention « Diffusé avec l'autorisation de… » s'affiche toujours à l'écran.</Note>
    {error && <div className="error-text">⚠️ Exécutez d'abord le fichier SQL 218 (droits de diffusion, parties 1 à 3) dans Supabase.</div>}
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "10px 0" }}>
      {[["pending", "Contrats à vérifier"], ["active", "Droits valables"], ["all", "Tout"]].map(([k, l]) => (
        <button key={k} className={"action-button" + (filter === k ? "" : " neutral")} onClick={() => setFilter(k)}>
          {l}{k === "pending" ? ` (${(data || []).filter((r) => r.status === "pending" && r.kind !== "epsilon").length})` : ""}
        </button>
      ))}
    </div>
    {loading && <Loading />}
    {!loading && !rows.length && <div className="field-hint">Rien ici pour le moment.</div>}
    {rows.map((r) => (
      <section key={r.id} className="chart-card" style={{ marginBottom: 10, padding: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
          <b>{r.ch?.channel_no ? `${r.ch.channel_no} · ` : ""}{r.ch?.name} → diffuse « {r.source_name} »</b><span>{ST[r.status]}</span>
        </div>
        <div className="field-hint">{KIND[r.kind]}{r.kind === "epsilon" ? ` · ${Number(r.price_fcfa) > 0 ? `${fmt(r.price_fcfa)} FCFA` : "gratuit"}` : ""}</div>
        <div className="field-hint">Du {d(r.starts_at)}{r.ends_at ? ` au ${d(r.ends_at)}` : " (sans fin)"} · {r.schedule === "always" ? "en continu" : r.schedule === "slots" ? "à certaines heures" : "mise à l'antenne manuelle"}</div>
        {r.kind === "hls" && r.source_url && <div className="field-hint" style={{ overflowWrap: "anywhere" }}>Lien : {r.source_url}</div>}
        {r.contract_url && <div style={{ margin: "6px 0" }}><a href={r.contract_url} target="_blank" rel="noreferrer">📄 Ouvrir le contrat de droits</a></div>}
        {r.note && <div className="field-hint">💬 {r.note}</div>}
        {mins[r.id] > 0 && <div className="field-hint">👁 {fmt(mins[r.id])} minutes regardées</div>}
        {pdg && r.status === "pending" && r.kind !== "epsilon" && (<>
          <input placeholder="Message pour la chaîne (facultatif)" value={note[r.id] || ""} onChange={(e) => setNote((n) => ({ ...n, [r.id]: e.target.value }))} style={{ width: "100%", margin: "6px 0" }} />
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button className="action-button" onClick={() => decide(r, true)}>✅ Contrat vérifié : autoriser</button>
            <button className="action-button neutral" onClick={() => decide(r, false)}>❌ Refuser</button>
          </div>
        </>)}
        {pdg && r.status === "active" && <button className="action-button neutral" style={{ marginTop: 6 }} onClick={() => revoke(r)}>⛔ Retirer les droits</button>}
      </section>
    ))}
    {gate && <SecurityGate title={gate.title} onConfirm={gate.run} onCancel={() => setGate(null)} />}
  </>);
}

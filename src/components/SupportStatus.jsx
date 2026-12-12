// Statut du Service client : annonce affichée EN TÊTE des statuts de tous les utilisateurs pendant 24 h
// (impossible à masquer ou à mettre en sourdine dans l'application).
// Texte jusqu'à 5000 caractères : un long texte s'affiche en DIAPORAMA dans l'application (affiches de 8 s).
// Musique facultative : une musique d'Epsilon, ou (PDG) un fichier de l'ordinateur (fichier SQL 207).
import { useRef, useState } from "react";
import { supabase, q } from "../lib/supabase";
import { useAdmin, useLoad } from "../lib/admin";
import { dateTime } from "../lib/format";
import { uploadMusicFile } from "../lib/files";
import { InlineEdit, sqlHint } from "./common";
import { MY_MUSIC_ACCEPT, prepareMyMusic } from "../lib/myMusic";

const COLORS = ["#7A3B8C", "#C2338F", "#1E8A4C", "#2563EB", "#D97706", "#1F1330"];

export default function SupportStatus() {
  const { me, can, deny, act } = useAdmin();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [color, setColor] = useState(COLORS[0]);
  const [photo, setPhoto] = useState(null);
  const pick = useRef(null);
  // Musique : "" = aucune, id d'une musique d'Epsilon, ou "mine" = fichier de l'ordinateur
  const [musicId, setMusicId] = useState("");
  const [musicStart, setMusicStart] = useState(0);
  const [mine, setMine] = useState(null);
  const [mineBusy, setMineBusy] = useState(false);
  const pickMusic = useRef(null);
  const { data: tracksData } = useLoad(() => q(supabase.from("music_tracks").select("id,title,artist,duration").eq("active", true).order("title")));
  const tracks = tracksData || [];
  const onMine = async (e) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    setMineBusy(true);
    try { const t = await prepareMyMusic(f); setMine(t); setMusicId("mine"); setMusicStart(0); }
    catch (err) { act(async () => { throw new Error(err?.code === "too-big" ? `Fichier trop lourd (${err.max || 25} Mo au plus).` : "Ce fichier de musique n'est pas lisible. Essayez un MP3 ou un M4A."); }); }
    finally { setMineBusy(false); }
  };
  const pages = Math.max(1, Math.ceil(text.trim().length / 130));
  const allowed = me?.isPdg || can("support.reply");
  const { data, reload } = useLoad(() => q(supabase.from("support_statuses").select("*").gt("expires_at", new Date().toISOString()).order("created_at", { ascending: false })));
  const live = data || [];

  const publish = () => {
    if (!allowed) return deny("support.reply");
    act(async () => {
      if (!text.trim() && !photo) throw new Error("Écrivez un texte ou choisissez une photo.");
      const media_url = photo ? await uploadMusicFile(photo, "support-status") : null;
      let music = {};
      if (musicId === "mine" && mine) {
        const file = new File([mine.blob], `${mine.title}.${mine.ext}`, { type: mine.mime });
        music = { music_url: await uploadMusicFile(file, "support-status"), music_title: mine.title, music_start: Number(musicStart) || 0 };
      } else if (musicId) music = { music_id: musicId, music_start: Number(musicStart) || 0 };
      const { error: e } = await supabase.from("support_statuses").insert({ kind: photo ? "photo" : "text", body: text.trim() || null, bg_color: color, media_url, ...music });
      if (e) throw new Error(/music_|column/i.test(e.message) ? "Exécutez d'abord le fichier SQL 207 (statuts diaporama) dans Supabase." : e.message);
      setText(""); setPhoto(null); setMusicId(""); setMine(null); setMusicStart(0); setOpen(false); reload?.();
    }, "📢 Statut publié : il s'affiche en tête chez tous les utilisateurs pendant 24 h.");
  };
  const remove = (s) => act(async () => {
    const { data: n, error: e } = await supabase.rpc("eg_support_status_remove", { p_id: s.id });
    if (e) throw new Error(/function|schema cache/i.test(e.message) ? "Exécutez d'abord le fichier SQL 27 (retirer les annonces) dans Supabase." : e.message);
    if (!n) throw new Error("Rien n'a été retiré (statut introuvable ou droits insuffisants).");
    reload?.();
  }, "Statut retiré : il disparaît chez tous les utilisateurs.");

  // Corriger le texte d'un statut déjà publié
  const [editId, setEditId] = useState(null);
  const saveEdit = (s, body) => act(async () => {
    const { error: e } = await supabase.rpc("eg_support_status_edit", { p_id: s.id, p_body: body });
    if (e) throw new Error(sqlHint(e, 51));
    setEditId(null); reload?.();
  }, "✏️ Statut corrigé chez tous les utilisateurs.");

  return (
    <div className="ver-form" style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
        <strong style={{ fontSize: 14, flex: 1 }}>📢 Statut du Service client ({live.length} en ligne)</strong>
        <button className="action-button primary" onClick={() => (allowed ? setOpen(!open) : deny("support.reply"))}>{open ? "Fermer" : "＋ Publier un statut"}</button>
      </div>
      <span className="field-hint">Affiché en tête des statuts de <b>tous les utilisateurs</b> pendant 24 h. Ils ne peuvent ni le masquer ni le mettre en sourdine. Un long texte (jusqu'à 5000 caractères) défile en <b>diaporama</b> : une affiche toutes les 8 secondes, pendant que la musique joue.</span>
      {open && (<>
        <textarea rows={5} maxLength={5000} placeholder="Votre annonce (ex. Maintenance ce soir de 22 h à 23 h). Texte long : diaporama de 8 s par affiche." value={text} onChange={(e) => setText(e.target.value)} />
        <span className="field-hint">{text.length}/5000 caractères{text.trim().length > 130 ? ` · environ ${pages} affiches de 8 s (${Math.ceil(pages * 8 / 60)} min)` : ""}</span>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          <span style={{ fontSize: 13 }}>🎵 Musique :</span>
          <select value={musicId} onChange={(e) => { setMusicId(e.target.value); setMusicStart(0); }} style={{ flex: 1, minWidth: 180 }}>
            <option value="">Aucune musique</option>
            {mine && <option value="mine">📁 {mine.title} (ordinateur)</option>}
            {tracks.map((t) => <option key={t.id} value={t.id}>{t.title}{t.artist ? ` · ${t.artist}` : ""}</option>)}
          </select>
          {me?.isPdg && <button className="action-button neutral" disabled={mineBusy} onClick={() => pickMusic.current?.click()}>{mineBusy ? "Préparation…" : "📂 Musique de l'ordinateur"}</button>}
          {musicId && <label style={{ fontSize: 13 }}>Début (s) <input type="number" min={0} step={1} value={musicStart} onChange={(e) => setMusicStart(e.target.value)} style={{ width: 70 }} /></label>}
          <input ref={pickMusic} type="file" accept={MY_MUSIC_ACCEPT} style={{ display: "none" }} onChange={onMine} />
        </div>
        {musicId === "mine" && mine && <audio controls src={mine.audio_url} style={{ width: "100%" }} />}
        <div style={{ display: "flex", gap: 8 }}>
          {COLORS.map((c) => <button key={c} onClick={() => setColor(c)} aria-label={c} style={{ width: 28, height: 28, borderRadius: "50%", background: c, border: c === color ? "3px solid var(--rose)" : "2px solid var(--border)", cursor: "pointer" }} />)}
        </div>
        {me?.isPdg && <>
          <button className="action-button neutral" onClick={() => pick.current?.click()}>🖼️ {photo ? photo.name : "Ajouter une photo (facultatif)"}</button>
          <input ref={pick} type="file" accept="image/*" style={{ display: "none" }} onChange={(e) => { setPhoto(e.target.files?.[0] || null); e.target.value = ""; }} />
        </>}
        <div style={{ background: color, color: "#fff", borderRadius: 12, padding: 16, textAlign: "center", fontWeight: 600, minHeight: 50, whiteSpace: "pre-wrap" }}>{text ? (text.length > 160 ? `${text.slice(0, 160)}…` : text) : "Aperçu"}</div>
        <div className="mp-actions"><button className="action-button primary" onClick={publish}>📢 Publier</button></div>
      </>)}
      {live.map((s) => (
        <div key={s.id} className="field-hint" style={{ display: "flex", alignItems: "center", gap: 8, borderTop: "1px solid var(--border)", paddingTop: 6 }}>
          <span style={{ width: 12, height: 12, borderRadius: "50%", background: s.bg_color || "#7A3B8C", flexShrink: 0 }} />
          {editId === s.id ? (
            <div style={{ flex: 1 }}><InlineEdit value={s.body || ""} max={5000} rows={5} onSave={(v) => saveEdit(s, v)} onCancel={() => setEditId(null)} /></div>
          ) : (
            <span style={{ flex: 1 }}>{s.kind === "photo" ? "🖼️ " : ""}{s.body ? (s.body.length > 160 ? `${s.body.slice(0, 160)}… (${s.body.length} caractères, diaporama)` : s.body) : "(photo)"}{s.music_id || s.music_title ? ` · 🎵 ${s.music_title || tracks.find((t) => t.id === s.music_id)?.title || "musique"}` : ""} · jusqu'au {dateTime(s.expires_at)}{s.edited_at ? " · modifié" : ""}</span>
          )}
          {allowed && editId !== s.id && <button className="action-button neutral" onClick={() => setEditId(s.id)}>✏️ Modifier</button>}
          <button className="action-button danger" onClick={() => remove(s)}>🗑️ Retirer pour tous</button>
        </div>
      ))}
    </div>
  );
}

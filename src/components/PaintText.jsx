// Texte dont on colorie les lettres en les touchant (téléphone) : on choisit une couleur, puis on touche les lettres.
import { PALETTE } from "../lib/brand";

export default function PaintText({ text, cols, setCols, brush, setBrush }) {
  const cs = Array.from(text || "");
  const paint = (i) => setCols(cs.map((_, k) => (k === i ? brush : cols[k] || null)));
  const all = (c) => setCols(cs.map(() => c));
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
        {PALETTE.map(([c, n]) => (
          <button key={c} type="button" aria-label={n} title={n} onClick={() => setBrush(c)}
            style={{ width: 30, height: 30, borderRadius: "50%", background: c, border: brush === c ? "3px solid #2441C4" : "2px solid #c9ccd8", padding: 0 }} />
        ))}
        <label style={{ fontSize: 12, display: "flex", alignItems: "center", gap: 4 }}>
          autre <input type="color" value={brush || "#000000"} onChange={(e) => setBrush(e.target.value)} style={{ width: 34, height: 30, padding: 0, border: "none", background: "none" }} />
        </label>
        <button type="button" className="action-button neutral" onClick={() => setBrush(null)} style={{ outline: brush === null ? "2px solid #2441C4" : "none" }}>Sans couleur</button>
      </div>
      <div style={{ background: "#d8dbe6", borderRadius: 10, padding: "10px 12px", fontSize: 26, fontWeight: 800, lineHeight: 1.3, wordBreak: "break-word", minHeight: 40 }}>
        {cs.length === 0 && <span style={{ fontSize: 13, fontWeight: 500, color: "#666" }}>Écrivez le texte ci-dessus</span>}
        {cs.map((ch, i) => (
          <span key={i} onClick={() => paint(i)} style={{ color: cols[i] || "#1b1d29", cursor: "pointer", display: "inline-block", minWidth: ch === " " ? 10 : 0, whiteSpace: "pre" }}>{ch}</span>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button type="button" className="action-button neutral" onClick={() => all(brush)}>Colorier tout</button>
        <button type="button" className="action-button neutral" onClick={() => all(null)}>Effacer les couleurs</button>
      </div>
    </div>
  );
}

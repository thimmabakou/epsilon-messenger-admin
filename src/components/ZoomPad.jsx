// Réglage du zoom (➖ ➕ ou curseur) et du déplacement (flèches) d'une image — pensé pour le téléphone.
export default function ZoomPad({ zoom, x, y, onChange }) {
  const set = (p) => onChange({ zoom, x, y, ...p });
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <button type="button" className="action-button neutral" onClick={() => set({ zoom: Math.max(0.5, +(zoom - 0.1).toFixed(2)) })}>➖</button>
        <input type="range" min="0.5" max="4" step="0.05" value={zoom} onChange={(e) => set({ zoom: +e.target.value })} style={{ flex: 1 }} />
        <button type="button" className="action-button neutral" onClick={() => set({ zoom: Math.min(4, +(+zoom + 0.1).toFixed(2)) })}>➕</button>
        <b style={{ minWidth: 44, textAlign: "right" }}>×{Number(zoom).toFixed(2)}</b>
      </div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button type="button" className="action-button neutral" onClick={() => set({ x: Math.max(-100, x - 5) })}>⬅️</button>
        <button type="button" className="action-button neutral" onClick={() => set({ x: Math.min(100, x + 5) })}>➡️</button>
        <button type="button" className="action-button neutral" onClick={() => set({ y: Math.max(-100, y - 5) })}>⬆️</button>
        <button type="button" className="action-button neutral" onClick={() => set({ y: Math.min(100, y + 5) })}>⬇️</button>
        <button type="button" className="action-button neutral" onClick={() => set({ zoom: 1, x: 0, y: 0 })}>↺ Remettre</button>
      </div>
    </div>
  );
}

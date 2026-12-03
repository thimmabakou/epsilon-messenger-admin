// Personnalisation d'une chaîne : couleurs par lettre (le PDG touche les lettres), texte sous le nom, zoom du logo.
export const PALETTE = [
  ["#0B8F5A", "Vert"], ["#FFD21F", "Jaune"], ["#D6202A", "Rouge"], ["#1F4FD8", "Bleu"], ["#111111", "Noir"],
  ["#FFFFFF", "Blanc"], ["#F28C1B", "Orange"], ["#8A3FC0", "Violet"], ["#E0408F", "Rose"],
];

const chars = (t) => Array.from(t || "");

// morceaux enregistrés [{t, c}] -> une couleur par lettre (null = couleur normale)
export function colsFromSegs(segs, text) {
  const cs = chars(text);
  if (!Array.isArray(segs) || segs.map((s) => s.t).join("") !== (text || "")) return cs.map(() => null);
  const out = [];
  segs.forEach((s) => chars(s.t).forEach(() => out.push(s.c || null)));
  return out.length === cs.length ? out : cs.map(() => null);
}

// une couleur par lettre -> morceaux regroupés (null si aucune couleur choisie)
export function segsFromCols(text, cols) {
  const cs = chars(text);
  if (!cs.length || !cols.some(Boolean)) return null;
  const segs = [];
  cs.forEach((ch, i) => {
    const c = cols[i] || null;
    const last = segs[segs.length - 1];
    if (last && last.c === c) last.t += ch; else segs.push({ t: ch, c });
  });
  return segs;
}

// le texte change : on garde les couleurs des lettres déjà placées
export const resizeCols = (text, cols) => chars(text).map((_, i) => cols[i] || null);

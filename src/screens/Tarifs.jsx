// Tarifs d'Epsilon : prix FIXES dans chaque monnaie (fichier SQL 197, validé par le PDG le 05/12/2026 ;
// 10 monnaies ajoutées par le fichier SQL 223, validées le 18/12/2026).
// Le prix affiché aux clients ne suit pas le cours du dollar ou de l'euro : il change seulement ici.
// La colonne FCFA est la référence enregistrée par le serveur (non modifiable ici).
import { useState } from "react";
import { supabase, q } from "../lib/supabase";
import { useAdmin, useLoad, Loading } from "../lib/admin";
import { fmt } from "../lib/format";
import { Note, ScreenTitle, SecurityGate } from "../components/common";

const CURS = [["usd", "$ US", "États-Unis"], ["eur", "€", "France, Belgique, zone euro"], ["cad", "$ CA", "Canada"], ["cdf", "FC", "RDC"],
  ["mad", "DH", "Maroc"], ["tnd", "DT", "Tunisie"], ["dzd", "DA", "Algérie"], ["rwf", "FRw", "Rwanda"], ["aoa", "Kz", "Angola"],
  ["zar", "R", "Afrique du Sud"], ["mga", "Ar", "Madagascar"], ["brl", "R$", "Brésil"], ["ron", "lei", "Roumanie"], ["rub", "₽", "Russie"]];
const GROUPS = [["ad_", "📣 Publicités"], ["boost_", "🚀 Sponsoring des produits"], ["shop_", "🛍️ Boutiques"], ["tv_", "📺 Chaînes TV et espace vidéo"], ["studio_", "🖥️ Epsilon TV Studio"], ["biz_", "💼 Epsilon Business"]];
const num = (v) => { const n = Number(String(v).replace(",", ".").replace(/\s/g, "")); return Number.isFinite(n) && n >= 0 ? n : null; };

export default function Tarifs() {
  const { me, deny, act } = useAdmin();
  const allowed = !!me?.isPdg;
  const [edit, setEdit] = useState({});   // { key: { usd: "3", … } }
  const [gate, setGate] = useState(null);
  const { data, error, reload } = useLoad(() => q(supabase.from("eg_prices").select("*").order("sort")), []);

  const val = (r, c) => edit[r.key]?.[c] ?? String(r[c] ?? "").replace(".", ",");
  const set = (r, c, v) => setEdit((e) => ({ ...e, [r.key]: { ...(e[r.key] || {}), [c]: v } }));
  const changed = Object.entries(edit).filter(([k, v]) => {
    const r = data?.find((x) => x.key === k);
    return r && Object.entries(v).some(([c, s]) => num(s) !== null && num(s) !== Number(r[c]));
  });
  const bad = Object.values(edit).some((v) => Object.values(v).some((s) => num(s) === null));

  const save = () => {
    if (!allowed) return deny("PDG");
    setGate({
      title: `Modifier ${changed.length} tarif(s) — les nouveaux prix s'affichent tout de suite dans l'application`,
      run: async () => {
        setGate(null);
        await act(async () => {
          for (const [k, v] of changed) {
            const patch = { updated_at: new Date().toISOString() };
            for (const [c, s] of Object.entries(v)) patch[c] = num(s);
            const { error: e } = await supabase.from("eg_prices").update(patch).eq("key", k);
            if (e) throw e;
          }
        }, "✅ Tarifs enregistrés");
        setEdit({});
        reload?.();
      },
    });
  };

  return (<>
    <ScreenTitle eyebrow="ARGENT" title="Tarifs dans chaque monnaie" />
    <Note icon="💱">Chaque client voit les prix dans la monnaie de son pays (reconnue par l'indicatif de son numéro). Ces prix sont <b>fixes</b> : ils ne suivent pas le cours du dollar ou de l'euro. Ils changent seulement quand vous les modifiez ici. La conversion se fait à la banque ou chez l'opérateur au moment du paiement. La colonne FCFA est la référence et ne se modifie pas ici.</Note>
    {error && <div className="error-text">⚠️ Exécutez d'abord les fichiers SQL 197 et 223 (tarifs fixes) dans Supabase.</div>}
    {!data && !error && <Loading />}
    {data && GROUPS.map(([pre, title]) => (
      <section key={pre} className="chart-card" style={{ marginBottom: 14, padding: 14 }}>
        <h3 style={{ margin: "0 0 8px" }}>{title}</h3>
        {data.filter((r) => r.key.startsWith(pre)).map((r) => (
          <div key={r.key} style={{ borderTop: "1px solid #eee", padding: "10px 0" }}>
            <div style={{ fontWeight: 700 }}>{r.label}</div>
            <div className="field-hint">Référence : <b>{fmt(r.xaf)} FCFA</b></div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: 8, marginTop: 6 }}>
              {CURS.map(([c, sym, where]) => (
                <label key={c} style={{ display: "grid", gap: 2, fontSize: 12 }}>
                  <span>{sym} <span style={{ color: "#888" }}>· {where}</span></span>
                  <input inputMode="decimal" value={val(r, c)} disabled={!allowed} onChange={(e) => set(r, c, e.target.value)}
                    style={num(val(r, c)) === null ? { borderColor: "#c4453b" } : num(val(r, c)) !== Number(r[c]) ? { borderColor: "#2441C4", background: "#eef2ff" } : undefined} />
                </label>
              ))}
            </div>
          </div>
        ))}
      </section>
    ))}
    {data && allowed && (
      <div style={{ position: "sticky", bottom: 0, background: "#fff", padding: "10px 0", display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button className="action-button" disabled={!changed.length || bad} onClick={save}>💾 Enregistrer {changed.length ? `(${changed.length})` : ""}</button>
        {Object.keys(edit).length > 0 && <button className="action-button neutral" onClick={() => setEdit({})}>Annuler les changements</button>}
        {bad && <span className="error-text">Un prix n'est pas un nombre valide.</span>}
      </div>
    )}
    {gate && <SecurityGate title={gate.title} onConfirm={gate.run} onCancel={() => setGate(null)} />}
  </>);
}

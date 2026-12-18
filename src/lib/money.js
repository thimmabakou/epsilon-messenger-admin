// Fiches et contrats envoyés aux clients : les montants (écrits en FCFA dans les fiches) sont convertis
// dans la monnaie du pays du client, au taux du jour (même source que l'application : /api/rates).
//   • Congo et pays de la zone CFA : FCFA (rien ne change) ;
//   • RDC : francs congolais ET dollars ; France, Belgique : euros ; États-Unis : dollars ; Canada : dollars canadiens ;
//   • depuis décembre 2026 : Maroc, Tunisie, Algérie, Rwanda, Angola, Afrique du Sud, Madagascar, Brésil, Roumanie, Russie (monnaie du pays).
// Le pays du client vient de son compte (indicatif choisi à l'inscription).
import { COUNTRIES } from "./format";

const RATES_URL = "https://epsilon-messenger-app.pages.dev/api/rates";
const PEG = 655.957; // 1 € = 655,957 FCFA (fixe)

// Monnaies (comme src/lib/currency.js de l'application) : symbole, décimales (montants enregistrés en unités × 10^dec), nom au pluriel
export const CUR = {
  XAF: { sym: "FCFA", dec: 0, name: "francs CFA" }, CDF: { sym: "FC", dec: 0, name: "francs congolais" },
  EUR: { sym: "€", dec: 2, name: "euros" }, USD: { sym: "$ US", dec: 2, name: "dollars américains" }, CAD: { sym: "$ CA", dec: 2, name: "dollars canadiens" },
  MAD: { sym: "DH", dec: 2, name: "dirhams marocains" }, TND: { sym: "DT", dec: 3, name: "dinars tunisiens" }, DZD: { sym: "DA", dec: 2, name: "dinars algériens" },
  RWF: { sym: "FRw", dec: 0, name: "francs rwandais" }, AOA: { sym: "Kz", dec: 2, name: "kwanzas" }, ZAR: { sym: "R", dec: 2, name: "rands sud-africains" },
  MGA: { sym: "Ar", dec: 0, name: "ariarys" }, BRL: { sym: "R$", dec: 2, name: "réais brésiliens" }, RON: { sym: "lei", dec: 2, name: "lei roumains" },
  RUB: { sym: "₽", dec: 2, name: "roubles russes" },
};
export const SYM = Object.fromEntries(Object.entries(CUR).map(([k, v]) => [k, v.sym]));
const NAME = Object.fromEntries(Object.entries(CUR).map(([k, v]) => [k, v.name]));
const FX = ["USD", "CAD", "CDF", "MAD", "TND", "DZD", "RWF", "AOA", "ZAR", "MGA", "BRL", "RON", "RUB"];

// Pays → monnaies dans lesquelles écrire la fiche
export const CLIENT_ZONES = [
  { id: "XAF", label: "🇨🇬 Congo et zone franc CFA (FCFA)", curs: ["XAF"] },
  { id: "CDF", label: "🇨🇩 RDC (francs congolais + dollars)", curs: ["CDF", "USD"] },
  { id: "EUR", label: "🇫🇷 🇧🇪 France, Belgique, Europe (euros)", curs: ["EUR"] },
  { id: "USD", label: "🇺🇸 États-Unis (dollars)", curs: ["USD"] },
  { id: "CAD", label: "🇨🇦 Canada (dollars canadiens)", curs: ["CAD"] },
  { id: "MAD", label: "🇲🇦 Maroc (dirhams)", curs: ["MAD"] },
  { id: "TND", label: "🇹🇳 Tunisie (dinars tunisiens)", curs: ["TND"] },
  { id: "DZD", label: "🇩🇿 Algérie (dinars algériens)", curs: ["DZD"] },
  { id: "RWF", label: "🇷🇼 Rwanda (francs rwandais)", curs: ["RWF"] },
  { id: "AOA", label: "🇦🇴 Angola (kwanzas)", curs: ["AOA"] },
  { id: "ZAR", label: "🇿🇦 Afrique du Sud (rands)", curs: ["ZAR"] },
  { id: "MGA", label: "🇲🇬 Madagascar (ariarys)", curs: ["MGA"] },
  { id: "BRL", label: "🇧🇷 Brésil (réais)", curs: ["BRL"] },
  { id: "RON", label: "🇷🇴 Roumanie (lei)", curs: ["RON"] },
  { id: "RUB", label: "🇷🇺 Russie (roubles)", curs: ["RUB"] },
];
const BY_CC = { "243": "CDF", "33": "EUR", "32": "EUR", "1": "USD", "212": "MAD", "216": "TND", "213": "DZD", "250": "RWF", "244": "AOA",
  "27": "ZAR", "261": "MGA", "55": "BRL", "40": "RON", "7": "RUB" };
// +1 : Canada reconnu par l'indicatif régional du numéro (même liste que src/lib/countries.js de l'application)
const CANADA = new Set(["204","226","236","249","250","257","263","273","289","306","343","354","365","367","368","382","387","403","416","418","428","431","437","438","450","460","468","474","506","514","519","548","579","581","584","587","600","604","613","622","633","639","644","647","655","672","677","683","688","705","709","742","753","778","780","782","807","819","825","851","867","873","879","902","905","942"]);
const isCanadian = (phone) => { const d = String(phone || "").replace(/\D/g, ""); const n = d.startsWith("1") && d.length === 11 ? d.slice(1) : d; return n.length === 10 && CANADA.has(n.slice(0, 3)); };

// Zone d'un client à partir de son compte (country_code, sinon le début de son numéro)
export function zoneOfProfile(p) {
  let cc = String(p?.country_code || "");
  if (!cc || cc === "242") {
    const d = String(p?.phone || "").replace(/\D/g, "");
    const hit = Object.keys(COUNTRIES).find((c) => c !== "242" && d.startsWith(c) && d.length === c.length + COUNTRIES[c][2]);
    cc = hit || "242";
  }
  if (cc === "1" && isCanadian(p?.phone)) return "CAD";
  return BY_CC[cc] || "XAF";
}
export const zoneById = (id) => CLIENT_ZONES.find((z) => z.id === id) || CLIENT_ZONES[0];

// Taux du jour (unités pour 1 €) ; valeurs de secours (15/10/2026 ; nouvelles monnaies : valeurs approchées), remplacées au chargement
let rates = { EUR: 1, XAF: PEG, USD: 1.118, CAD: 1.59, CDF: 2597,
  MAD: 10.8, TND: 3.4, DZD: 152, RWF: 1700, AOA: 1070, ZAR: 20.5, MGA: 5200, BRL: 6.3, RON: 5.08, RUB: 95 };
let ratesDate = null;
let loading = null;
export function loadRates() {
  if (!loading) {
    loading = fetch(RATES_URL, { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).then((j) => {
      if (j?.rates) {
        for (const k of FX) if (Number(j.rates[k]) > 0) rates[k] = Number(j.rates[k]);
        ratesDate = j.date || null;
      }
      return rates;
    }).catch(() => rates);
  }
  return loading;
}
export const ratesInfo = () => ({ rates: { ...rates }, date: ratesDate });

// Écriture d'un montant : décimales de la monnaie (4 si moins de 1 centime, ex. prix par minute) ; FCFA, FC, FRw, Ar : entiers
function fmt(v, cur) {
  const base = CUR[cur]?.dec ?? 2;
  const dec = base === 0 ? (v < 10 && v % 1 ? 2 : 0) : v < 0.1 ? 4 : base;
  const s = v.toLocaleString("fr-FR", { minimumFractionDigits: dec && v % 1 ? Math.min(dec, base || 2) : 0, maximumFractionDigits: dec });
  return `${s} ${SYM[cur]}`;
}
export const fromFcfa = (fcfa, cur) => (fcfa / PEG) * rates[cur];

// Remplace chaque « 24 000 FCFA » d'un texte par son équivalent dans la (ou les) monnaie(s) du client
const AMOUNT = /(\d{1,3}(?:[   ]\d{3})+(?:,\d+)?|\d+(?:,\d+)?)\s?FCFA/g;
export function convertText(text, zoneId) {
  const z = zoneById(zoneId);
  if (typeof text !== "string" || z.id === "XAF") return text;
  return text.replace(AMOUNT, (_, num) => {
    const fcfa = Number(num.replace(/[   ]/g, "").replace(",", "."));
    const [a, b] = z.curs;
    const main = fmt(fromFcfa(fcfa, a), a);
    return b ? `${main} (${fmt(fromFcfa(fcfa, b), b)})` : main;
  });
}

// Toute une fiche (objet avec textes, tableaux…) convertie
export function convertDeep(obj, zoneId) {
  if (zoneById(zoneId).id === "XAF") return obj;
  if (typeof obj === "string") return convertText(obj, zoneId);
  if (Array.isArray(obj)) return obj.map((x) => convertDeep(x, zoneId));
  if (obj && typeof obj === "object") return Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, k === "id" || k === "icon" ? v : convertDeep(v, zoneId)]));
  return obj;
}

// Phrase d'explication en tête d'une fiche convertie
export function conversionNote(zoneId) {
  const z = zoneById(zoneId);
  if (z.id === "XAF") return "";
  const per = (c) => (PEG / rates[c]).toLocaleString("fr-FR", { maximumFractionDigits: 2 });
  // Petites unités (FC, FRw, Ar, Kz) : pour 1 000 unités
  const parts = z.curs.map((c) => (c === "EUR" ? "1 € = 655,957 FCFA, taux fixe"
    : rates[c] > 300 ? `1 000 ${SYM[c]} ≈ ${(1000 * PEG / rates[c]).toLocaleString("fr-FR", { maximumFractionDigits: 0 })} FCFA`
    : `1 ${SYM[c]} ≈ ${per(c)} FCFA`));
  const day = ratesDate ? new Date(ratesDate).toLocaleDateString("fr-FR") : new Date().toLocaleDateString("fr-FR");
  return `💱 Montants en ${z.curs.map((c) => NAME[c]).join(" et en ")}, au taux du ${day} (${parts.join(" ; ")}). Le prix de référence d'Epsilon est en francs CFA : le montant exact à payer est l'équivalent au taux du jour du paiement.`;
}

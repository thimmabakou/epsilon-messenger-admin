// COPIE de epsilon-messenger-app/src/lib/schoolHolidays.js (même calendrier que l'application) — modifier les deux ensemble.
// Calendrier de l'école : jours fériés légaux du pays (dates fixes, fêtes liées à Pâques et « n-ième jour du mois », calculées)
// et congés propres à l'école (vacances, fêtes musulmanes annoncées chaque année, journées pédagogiques).
// Règles : ["MM-JJ", clé, (1re année)] date fixe · ["E", décalage, clé] jours après Pâques · ["O", décalage, clé] jours après la Pâque orthodoxe ·
// ["N", mois, jour de semaine (0 = dim.), rang (-1 = dernier), clé].
// Options d'un pays : lieu (jours de repos qui font reporter un férié au lundi suivant ; lieuNot = fêtes sans report automatique),
// ponte (Angola : férié un mardi → lundi chômé, un jeudi → vendredi chômé), moves (reports fixés par décret, par année).
// Sources (vérifiées en novembre 2026) : Congo — Wikipédia « Public holidays in the Republic of the Congo », Le Petit Journal ;
// Côte d'Ivoire — décret n° 2001-22 du 18 janvier 2001 ; France — service-public.gouv.fr (F1251) ; Belgique — SPF Emploi
// (emploi.belgique.be) ; États-Unis — OPM (5 U.S.C. 6103) ; Canada — fêtes statutaires communes à toutes les provinces (HR Insider) ;
// RDC — vacances-scolaires-gouv.com ; Cameroun, Gabon, Tchad, Bénin, Burkina Faso, Mali, Niger — HolidayDB 2026 ; Sénégal — Le Petit Journal Dakar.
// Ajoutés en décembre 2026 (vérifiés le 17/12/2026) : Maroc — décrets 2.77.169 et 2.04.426 modifiés (Fête de l'Unité : décrets 2.25.1140 et 2.26.14) ;
// Tunisie — Présidence du gouvernement (décret présidentiel n° 223 de 2021 pour le 17 décembre) ; Algérie — loi n° 63-278 modifiée (Yennayer : loi 18-12) ;
// Rwanda — gov.rw (férié tombant un samedi ou un dimanche → lundi) ; Angola — Lei n.º 10/11 modifiée par la Lei n.º 11/18 (art. 6 : « ponte ») ;
// Afrique du Sud — Public Holidays Act 36 of 1994 (férié tombant un dimanche → lundi) ; Madagascar — décret 62-150 et décret annuel (8 mars : femmes seulement) ;
// Brésil — Portaria MGI nº 11.460/2025 (Carnaval et Corpus Christi : points facultatifs, pas fériés nationaux) ; Roumanie — Codul muncii, art. 139 ;
// Russie — Code du travail, art. 112, décrets n° 1466 du 24/09/2025 (2026) et n° 1187 du 17/09/2026 (2027).
// Les fêtes musulmanes (et la fête du Vodoun au Bénin) changent de date chaque année : l'école les ajoute à la date annoncée.
const EASTER3 = [["E", 1, "easterMon"], ["E", 39, "ascension"], ["E", 50, "whitMon"]];
export const HOLIDAYS = {
  intl: { rules: [["01-01", "newYear"], ["05-01", "labour"], ["08-15", "assumption"], ["11-01", "allSaints"], ["12-25", "xmas"], ...EASTER3], intl: true },
  cg: { rules: [["01-01", "newYear"], ["05-01", "labour"], ["06-10", "recon"], ["08-15", "natCg"], ["11-01", "allSaints"], ["11-28", "republic"], ["12-25", "xmas"], ...EASTER3] },
  ci: { rules: [["01-01", "newYear"], ["05-01", "labour"], ["08-07", "indep"], ["08-15", "assumption"], ["11-01", "allSaints"], ["11-15", "peace"], ["12-25", "xmas"], ...EASTER3], islamic: true },
  cd: { rules: [["01-01", "newYear"], ["01-04", "martyrsCd"], ["01-16", "kabila"], ["01-17", "lumumba"], ["04-06", "kimbangu"], ["05-01", "labour"], ["05-17", "liberation"], ["06-30", "indep"], ["08-01", "parents"], ["08-02", "genocideCd"], ["12-25", "xmas"]] },
  cm: { rules: [["01-01", "newYear"], ["02-11", "youth"], ["E", -2, "goodFri"], ["05-01", "labour"], ["E", 39, "ascension"], ["05-20", "national"], ["08-15", "assumption"], ["12-25", "xmas"]], islamic: true },
  ga: { rules: [["01-01", "newYear"], ["04-17", "women"], ["05-01", "labour"], ["08-15", "assumption"], ["08-16", "indep"], ["08-17", "indep2"], ["08-30", "liberationGa"], ["11-01", "allSaints"], ["12-25", "xmas"], ...EASTER3], islamic: true },
  td: { rules: [["01-01", "newYear"], ["03-08", "womenDay"], ["E", 1, "easterMon"], ["05-01", "labour"], ["08-11", "indep"], ["11-01", "allSaints"], ["11-28", "republic"], ["12-01", "freedom"], ["12-25", "xmas"]], islamic: true },
  bj: { rules: [["01-01", "newYear"], ["05-01", "labour"], ["08-01", "indep"], ["08-15", "assumption"], ["11-01", "allSaints"], ["12-25", "xmas"], ...EASTER3], islamic: true, vodoun: true },
  bf: { rules: [["01-01", "newYear"], ["01-03", "uprising"], ["03-08", "womenDay"], ["E", 1, "easterMon"], ["05-01", "labour"], ["E", 39, "ascension"], ["05-15", "customs"], ["08-05", "national"], ["08-15", "assumption"], ["10-31", "martyrs"], ["11-01", "allSaints"], ["12-11", "indep"], ["12-25", "xmas"]], islamic: true },
  ml: { rules: [["01-01", "newYear"], ["01-20", "army"], ["03-26", "martyrs"], ["E", 1, "easterMon"], ["05-01", "labour"], ["05-25", "africa"], ["09-22", "indep"], ["12-25", "xmas"]], islamic: true },
  ne: { rules: [["01-01", "newYear"], ["03-26", "refoundation"], ["E", 1, "easterMon"], ["04-24", "concord"], ["05-01", "labour"], ["07-26", "cnsp"], ["08-03", "indep"], ["12-18", "republic"], ["12-25", "xmas"]], islamic: true },
  sn: { rules: [["01-01", "newYear"], ["04-04", "indep"], ["05-01", "labour"], ["08-15", "assumption"], ["11-01", "allSaints"], ["12-25", "xmas"], ...EASTER3], islamic: true },
  fr: { rules: [["01-01", "newYear"], ["05-01", "labour"], ["05-08", "victory45"], ["07-14", "national"], ["08-15", "assumption"], ["11-01", "allSaints"], ["11-11", "armistice"], ["12-25", "xmas"], ...EASTER3] },
  be: { rules: [["01-01", "newYear"], ["05-01", "labour"], ["07-21", "national"], ["08-15", "assumption"], ["11-01", "allSaints"], ["11-11", "armistice"], ["12-25", "xmas"], ...EASTER3] },
  us: { rules: [["01-01", "newYear"], ["N", 1, 1, 3, "mlk"], ["N", 2, 1, 3, "washington"], ["N", 5, 1, -1, "memorial"], ["06-19", "juneteenth"], ["07-04", "indep"], ["N", 9, 1, 1, "labourUs"], ["N", 10, 1, 2, "columbus"], ["11-11", "veterans"], ["N", 11, 4, 4, "thanksgiving"], ["12-25", "xmas"]] },
  ca: { rules: [["01-01", "newYear"], ["E", -2, "goodFri"], ["07-01", "canada"], ["N", 9, 1, 1, "labourUs"], ["12-25", "xmas"]] },
  // — Ajoutés en décembre 2026 —
  ma: { rules: [["01-01", "newYear"], ["01-11", "manifesto"], ["01-14", "amazigh", 2024], ["05-01", "labour"], ["07-30", "throne"], ["08-14", "oued"], ["08-20", "kingPeople"], ["08-21", "youth"], ["10-31", "unityMa", 2026], ["11-06", "greenMarch"], ["11-18", "indep"]], islamic: true },
  tn: { rules: [["01-01", "newYear"], ["03-20", "indep"], ["04-09", "martyrs"], ["05-01", "labour"], ["07-25", "republic"], ["08-13", "womenTn"], ["10-15", "evacuation"], ["12-17", "revolution", 2021]], islamic: true },
  dz: { rules: [["01-01", "newYear"], ["01-12", "amazigh", 2018], ["05-01", "labour"], ["07-05", "indepYouth"], ["11-01", "revolutionDz"]], islamic: true, weekend: [5, 6] },
  rw: { rules: [["01-01", "newYear"], ["01-02", "newYear2"], ["02-01", "heroes"], ["E", -2, "goodFri"], ["E", 1, "easterMon"], ["04-07", "genocideRw"], ["05-01", "labour"], ["07-01", "indep"], ["07-04", "liberation"], ["N", 8, 5, 1, "umuganura"], ["08-15", "assumption"], ["12-25", "xmas"], ["12-26", "boxing"]], islamic: true, lieu: [6, 0] },
  ao: { rules: [["01-01", "newYear"], ["02-04", "armedStruggle"], ["E", -47, "carnival"], ["03-08", "womenDay"], ["03-23", "southernAfrica"], ["04-04", "peaceAo"], ["E", -2, "goodFri"], ["05-01", "labour"], ["09-17", "founder"], ["11-02", "allSouls"], ["11-11", "indep"], ["12-25", "xmasFamily"]], ponte: true },
  za: { rules: [["01-01", "newYear"], ["03-21", "humanRights"], ["E", -2, "goodFri"], ["E", 1, "familyDay"], ["04-27", "freedomZa"], ["05-01", "workers"], ["06-16", "youth"], ["08-09", "womenZa"], ["09-24", "heritage"], ["12-16", "reconZa"], ["12-25", "xmas"], ["12-26", "goodwill"]], lieu: [0] },
  mg: { rules: [["01-01", "newYear"], ["03-29", "martyrs47"], ["E", 1, "easterMon"], ["05-01", "labour"], ["E", 39, "ascension"], ["E", 50, "whitMon"], ["06-26", "indep"], ["08-15", "assumption"], ["11-01", "allSaints"], ["12-25", "xmas"]], islamic: true },
  br: { rules: [["01-01", "newYear"], ["E", -2, "goodFri"], ["04-21", "tiradentes"], ["05-01", "labour"], ["09-07", "indep"], ["10-12", "aparecida"], ["11-02", "allSouls"], ["11-15", "republicBr"], ["11-20", "blackAwareness", 2024], ["12-25", "xmas"]] },
  ro: { rules: [["01-01", "newYear"], ["01-02", "newYear2"], ["01-06", "epiphany", 2024], ["01-07", "stJohn", 2024], ["01-24", "unionRo"], ["O", -2, "goodFriOrth"], ["O", 0, "easterOrth"], ["O", 1, "easterMonOrth"], ["05-01", "labour"], ["06-01", "children"], ["O", 49, "pentecostOrth"], ["O", 50, "whitMonOrth"], ["08-15", "assumption"], ["11-30", "stAndrew"], ["12-01", "greatUnion"], ["12-25", "xmas"], ["12-26", "xmas2"]] },
  ru: { rules: [["01-01", "newYearRu"], ["01-02", "newYearRu"], ["01-03", "newYearRu"], ["01-04", "newYearRu"], ["01-05", "newYearRu"], ["01-06", "newYearRu"], ["01-07", "xmasOrth"], ["01-08", "newYearRu"], ["02-23", "defender"], ["03-08", "womenDay"], ["05-01", "springLabour"], ["05-09", "victory"], ["06-12", "russiaDay"], ["11-04", "unityRu"]],
    lieu: [6, 0], lieuNot: ["newYearRu", "xmasOrth"], moves: { 2026: [["01-09", "newYearRu"], ["12-31", "newYearRu"]], 2027: [["02-22", "defender"], ["11-05", "newYearRu"], ["12-31", "newYearRu"]] } },
};
// Week-end : samedi et dimanche, sauf l'Algérie (vendredi et samedi). Jours grisés du registre de l'école : le dimanche
// (le samedi est souvent un jour de classe), et en Algérie le vendredi et le samedi.
export const weekendDays = (country) => HOLIDAYS[holSet(country)].weekend || [6, 0];
export const restDays = (country) => HOLIDAYS[holSet(country)].weekend || [0];
// Noms des fêtes propres à un pays (les fêtes communes sont dans schoolText → hol)
const NAMES = {
  newYear: ["Jour de l'An", "New Year's Day"], labour: ["Fête du Travail", "Labour Day"], recon: ["Fête de la Réconciliation", "Reconciliation Day"],
  natCg: ["Fête nationale (Indépendance)", "National Day (Independence)"], allSaints: ["Toussaint", "All Saints' Day"], republic: ["Proclamation de la République", "Republic Day"],
  xmas: ["Noël", "Christmas"], assumption: ["Assomption", "Assumption"], peace: ["Journée nationale de la Paix", "National Peace Day"], easterMon: ["Lundi de Pâques", "Easter Monday"],
  ascension: ["Ascension", "Ascension Day"], whitMon: ["Lundi de Pentecôte", "Whit Monday"],
  martyrsCd: ["Journée des Martyrs de l'indépendance", "Independence Martyrs' Day"], kabila: ["Assassinat de Laurent-Désiré Kabila", "Laurent-Désiré Kabila Day"],
  lumumba: ["Assassinat de Patrice Lumumba", "Patrice Lumumba Day"], kimbangu: ["Journée de Simon Kimbangu", "Simon Kimbangu Day"], liberation: ["Journée de la Libération", "Liberation Day"],
  indep: ["Fête de l'Indépendance", "Independence Day"], indep2: ["Lendemain de l'Indépendance", "Independence Day (2nd day)"], parents: ["Fête des Parents", "Parents' Day"],
  genocideCd: ["Journée du génocide congolais", "Congolese Genocide Day"], youth: ["Fête de la Jeunesse", "Youth Day"], goodFri: ["Vendredi saint", "Good Friday"],
  national: ["Fête nationale", "National Day"], women: ["Journée des droits de la femme", "Women's Rights Day"], liberationGa: ["Journée de la Libération", "Liberation Day"],
  womenDay: ["Journée internationale des femmes", "International Women's Day"], freedom: ["Journée de la Liberté et de la Démocratie", "Freedom and Democracy Day"],
  uprising: ["Soulèvement populaire du 3 janvier 1966", "Popular Uprising Day"], customs: ["Journée des coutumes et traditions", "Customs and Traditions Day"],
  martyrs: ["Journée des Martyrs", "Martyrs' Day"], army: ["Fête de l'Armée", "Army Day"], africa: ["Journée de l'Afrique", "Africa Day"],
  refoundation: ["Journée de la Refondation", "Refoundation Day"], concord: ["Fête de la Concorde", "Concord Day"], cnsp: ["Anniversaire du 26 juillet (CNSP)", "26 July anniversary (CNSP)"],
  victory45: ["Victoire 1945", "Victory in Europe Day"], armistice: ["Armistice 1918", "Armistice Day"], mlk: ["Martin Luther King Jr. Day", "Martin Luther King Jr. Day"],
  washington: ["Washington's Birthday (Presidents' Day)", "Washington's Birthday"], memorial: ["Memorial Day", "Memorial Day"], juneteenth: ["Juneteenth", "Juneteenth"],
  labourUs: ["Fête du Travail (Labor Day)", "Labor Day"], columbus: ["Columbus Day", "Columbus Day"], veterans: ["Veterans Day", "Veterans Day"],
  thanksgiving: ["Thanksgiving", "Thanksgiving Day"], canada: ["Fête du Canada", "Canada Day"],
  // Ajoutés en décembre 2026
  manifesto: ["Anniversaire du Manifeste de l'Indépendance", "Independence Manifesto Day"], amazigh: ["Nouvel An amazigh (Yennayer)", "Amazigh New Year (Yennayer)"],
  throne: ["Fête du Trône", "Throne Day"], oued: ["Allégeance de Oued Eddahab", "Oued Ed-Dahab Allegiance Day"], kingPeople: ["Révolution du Roi et du Peuple", "Revolution of the King and the People"],
  unityMa: ["Fête de l'Unité (Aïd Al Wahda)", "Unity Day (Eid Al Wahda)"], greenMarch: ["Anniversaire de la Marche verte", "Green March Day"],
  womenTn: ["Fête de la Femme", "Women's Day"], evacuation: ["Fête de l'Évacuation", "Evacuation Day"], revolution: ["Fête de la Révolution", "Revolution Day"],
  indepYouth: ["Fête de l'Indépendance et de la Jeunesse", "Independence and Youth Day"], revolutionDz: ["Anniversaire du déclenchement de la Révolution", "Revolution Day (1 November 1954)"],
  newYear2: ["Lendemain du Nouvel An", "Day after New Year's Day"], heroes: ["Journée nationale des Héros", "National Heroes' Day"],
  genocideRw: ["Commémoration du génocide contre les Tutsi", "Genocide against the Tutsi Memorial Day"], umuganura: ["Umuganura (fête des récoltes)", "Umuganura (Harvest Day)"],
  boxing: ["Lendemain de Noël", "Boxing Day"], humanRights: ["Journée des droits de l'homme", "Human Rights Day"], familyDay: ["Journée de la famille", "Family Day"],
  freedomZa: ["Journée de la Liberté", "Freedom Day"], workers: ["Fête des Travailleurs", "Workers' Day"], womenZa: ["Journée nationale de la Femme", "National Women's Day"],
  heritage: ["Journée du Patrimoine", "Heritage Day"], reconZa: ["Journée de la Réconciliation", "Day of Reconciliation"], goodwill: ["Journée de la Bonne Volonté", "Day of Goodwill"],
  martyrs47: ["Commémoration des martyrs de 1947", "Martyrs' Day (1947)"], tiradentes: ["Tiradentes", "Tiradentes Day"], aparecida: ["Notre-Dame Aparecida", "Our Lady of Aparecida"],
  allSouls: ["Jour des Défunts", "All Souls' Day"], republicBr: ["Proclamation de la République", "Proclamation of the Republic"],
  blackAwareness: ["Journée nationale de Zumbi et de la Conscience noire", "Black Consciousness Day"], epiphany: ["Épiphanie (Baptême du Seigneur)", "Epiphany (Baptism of the Lord)"],
  stJohn: ["Saint Jean-Baptiste", "Saint John the Baptist"], unionRo: ["Journée de l'Union des Principautés roumaines", "Union of the Romanian Principalities Day"],
  goodFriOrth: ["Vendredi saint orthodoxe", "Orthodox Good Friday"], easterOrth: ["Pâques orthodoxe", "Orthodox Easter"], easterMonOrth: ["Lundi de Pâques orthodoxe", "Orthodox Easter Monday"],
  children: ["Journée de l'enfant", "Children's Day"], pentecostOrth: ["Pentecôte orthodoxe", "Orthodox Pentecost"], whitMonOrth: ["Lundi de Pentecôte orthodoxe", "Orthodox Whit Monday"],
  stAndrew: ["Saint André", "Saint Andrew's Day"], greatUnion: ["Fête nationale de la Roumanie (Grande Union)", "National Day (Great Union Day)"], xmas2: ["Deuxième jour de Noël", "Second Day of Christmas"],
  newYearRu: ["Vacances du Nouvel An", "New Year Holidays"], xmasOrth: ["Noël orthodoxe", "Orthodox Christmas"], defender: ["Journée du Défenseur de la Patrie", "Defender of the Fatherland Day"],
  springLabour: ["Fête du Printemps et du Travail", "Spring and Labour Day"], victory: ["Jour de la Victoire", "Victory Day"], russiaDay: ["Jour de la Russie", "Russia Day"],
  unityRu: ["Journée de l'Unité nationale", "Unity Day"], armedStruggle: ["Début de la lutte armée de libération nationale", "Liberation War Day (start of the armed struggle)"],
  carnival: ["Carnaval", "Carnival"], southernAfrica: ["Journée de la Libération de l'Afrique australe", "Southern Africa Liberation Day"],
  peaceAo: ["Journée de la Paix et de la Réconciliation nationale", "Peace and National Reconciliation Day"],
  founder: ["Journée du Fondateur de la Nation et du Héros national", "Founder of the Nation and National Heroes' Day"], xmasFamily: ["Noël et Journée de la Famille", "Christmas and Family Day"],
  // Mentions ajoutées au nom d'une fête : jour reporté (~) et jour de pont (^)
  _obs: ["jour reporté", "day off in lieu"], _bridge: ["jour de pont", "bridge day"],
};
// Site administrateur : noms en français (en : anglais). over : noms remplacés. Variantes « jour reporté » (clé~) et « jour de pont » (clé^).
export const holNames = (lang, over = {}) => {
  const nm = ([fr, en]) => (lang === "fr" || lang === "es" ? fr : en);
  const out = { ...Object.fromEntries(Object.entries(NAMES).filter(([k]) => k[0] !== "_").map(([k, v]) => [k, nm(v)])), ...over };
  const obs = nm(NAMES._obs), bridge = nm(NAMES._bridge);
  for (const [k, n] of Object.entries(out)) { out[k + "~"] = `${n} — ${obs}`; out[k + "^"] = `${n} — ${bridge}`; }
  return out;
};
// Dimanche de Pâques (calendrier grégorien, algorithme de Meeus/Jones/Butcher)
export function easter(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(y, mo - 1, da));
}
// Pâque orthodoxe (comput julien, algorithme de Meeus) en date grégorienne : + 13 jours, valable de 1900 à 2099
export function easterOrth(y) {
  const a = y % 4, b = y % 7, c = y % 19, d = (19 * c + 15) % 30, e = (2 * a + 4 * b - d + 34) % 7;
  return new Date(Date.UTC(y, Math.floor((d + e + 114) / 31) - 1, ((d + e + 114) % 31) + 1 + 13));
}
const iso = (d) => d.toISOString().slice(0, 10);
const plus = (d, n) => new Date(d.getTime() + n * 86400000);
// Jours fériés légaux d'une année : { "2026-08-15": "natCg", … }
export const holSet = (country) => (HOLIDAYS[country] && country !== "intl" ? country : "intl");
function rulesOf(H, y) {
  const out = {};
  const e = easter(y), o = easterOrth(y);
  for (const r of H.rules) {
    if (r[0] === "E") out[iso(plus(e, r[1]))] = r[2];
    else if (r[0] === "O") out[iso(plus(o, r[1]))] = r[2];
    else if (r[0] === "N") {
      const [, mo, wd, n, k] = r;
      let d;
      if (n > 0) { const first = new Date(Date.UTC(y, mo - 1, 1)); d = plus(first, ((wd - first.getUTCDay() + 7) % 7) + (n - 1) * 7); }
      else { const last = new Date(Date.UTC(y, mo, 0)); d = plus(last, -((last.getUTCDay() - wd + 7) % 7)); }
      out[iso(d)] = k;
    } else if (!r[2] || y >= r[2]) out[`${y}-${r[0]}`] = r[1];
  }
  for (const [md, k] of H.moves?.[y] || []) if (!out[`${y}-${md}`]) out[`${y}-${md}`] = k + "~"; // report fixé par décret
  return out;
}
export function legalHolidays(country, y) {
  const H = HOLIDAYS[holSet(country)];
  const out = rulesOf(H, y);
  if (!H.lieu && !H.ponte) return out;
  // Jours reportés et ponts, calculés aussi sur les années voisines (un 1er janvier peut donner un pont le 31 décembre)
  const all = { ...rulesOf(H, y - 1), ...out, ...rulesOf(H, y + 1) }, add = {};
  for (const [k, h] of Object.entries(all).sort()) {
    if (h.endsWith("~")) continue;
    const d = new Date(k + "T00:00:00Z"), wd = d.getUTCDay();
    let m = null;
    if (H.lieu?.includes(wd) && !H.lieuNot?.includes(h)) m = [iso(plus(d, wd === 6 ? 2 : 1)), h + "~"]; // samedi ou dimanche → lundi
    else if (H.ponte && (wd === 2 || wd === 4)) m = [iso(plus(d, wd === 2 ? -1 : 1)), h + "^"]; // mardi → lundi, jeudi → vendredi
    if (m && !all[m[0]] && !add[m[0]]) add[m[0]] = m[1]; // deux fériés du même week-end : un seul jour reporté
  }
  for (const [k, h] of Object.entries(add)) if (k.startsWith(`${y}-`)) out[k] = h;
  return out;
}
// Jours sans classe d'un mois : { jour: { kind: "ferie" | "conge", label } } — hol = noms des fêtes (textes), off = congés de l'école
export function offDays(country, off, y, m, hol) {
  const out = {}, n = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const L = legalHolidays(country, y);
  for (let d = 1; d <= n; d++) {
    const k = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    if (L[k]) out[d] = { kind: "ferie", label: hol[L[k]] || L[k] };
    for (const o of off || []) {
      if (!o.from || k < o.from || k > (o.to || o.from)) continue;
      if (o.kind === "ouvert") { if (out[d]?.kind === "ferie" && L[k]) delete out[d]; continue; } // férié retiré : classe ce jour-là
      const kind = o.kind === "ferie" ? "ferie" : "conge";
      if (out[d]?.kind === "ferie" && kind !== "ferie") continue; // un jour férié reste férié pendant les vacances
      out[d] = { kind, label: o.label || "" };
    }
  }
  return out;
}
export const offOn = (country, off, day, hol) => { const [y, m, d] = day.split("-").map(Number); return offDays(country, off, y, m, hol)[d] || null; };

// Où vérifier chaque calendrier (affiché sur le site administrateur, onglet « Calendrier international »)
export const SOURCES = {
  intl: [["Wikipédia — jours fériés par pays", "https://fr.wikipedia.org/wiki/Jour_f%C3%A9ri%C3%A9"]],
  cg: [["Wikipédia — Public holidays in the Republic of the Congo", "https://en.wikipedia.org/wiki/Public_holidays_in_the_Republic_of_the_Congo"], ["Le Petit Journal Congo", "https://lepetitjournal.com/republique-congo/comprendre-congo/jours-feries-republique-congo-2025-375149"]],
  ci: [["Africarrières — décret n° 2001-22", "https://africarrieres.com/ivory-coast/en/guide/droit-du-travail/working-hours-leave"], ["AIP (annonces des fêtes musulmanes)", "https://www.aip.ci"]],
  cd: [["vacances-scolaires-gouv.com — RDC", "https://www.vacances-scolaires-gouv.com/jours-feries/republique-democratique-du-congo"], ["ACP (annonces officielles)", "https://acp.cd"]],
  cm: [["HolidayDB — Cameroun", "https://holidaydb.com/guides/public-holidays/cameroon/2026"]],
  ga: [["HolidayDB — Gabon", "https://holidaydb.com/guides/public-holidays/gabon/2026"]],
  td: [["HolidayDB — Tchad", "https://holidaydb.com/guides/public-holidays/chad/2026"]],
  bj: [["HolidayDB — Bénin", "https://holidaydb.com/guides/public-holidays/benin/2026"]],
  bf: [["HolidayDB — Burkina Faso", "https://holidaydb.com/guides/public-holidays/burkina-faso/2026"]],
  ml: [["HolidayDB — Mali", "https://holidaydb.com/guides/public-holidays/mali/2026"]],
  ne: [["HolidayDB — Niger", "https://holidaydb.com/guides/public-holidays/niger/2026"]],
  sn: [["Le Petit Journal Dakar", "https://lepetitjournal.com/dakar/jours-feries-senegal-295473"]],
  fr: [["Service-public.gouv.fr (officiel)", "https://www.service-public.gouv.fr/particuliers/vosdroits/F1251"]],
  be: [["SPF Emploi (officiel)", "https://emploi.belgique.be/fr/themes/jours-feries-et-conges/jours-feries"]],
  us: [["OPM — Federal holidays (officiel)", "https://www.opm.gov/frequently-asked-questions/pay-and-leave-faq/pay-administration/what-are-federal-holidays/"]],
  ca: [["HR Insider — statutory holidays", "https://hrinsider.ca/2026-statutory-holidays-across-canada/"]],
  ma: [["Le360 — jours fériés au Maroc", "https://fr.le360.ma/vacances-jours-feries-maroc/"], ["Fête de l'Unité (31 octobre) — décrets 2.25.1140 et 2.26.14", "https://h24info.ma/?p=975137"]],
  tn: [["Jours fériés (source : pm.gov.tn)", "https://publicholidays.africa/tunisia/fr/"], ["Fête de la Révolution — décret présidentiel n° 223 de 2021", "https://www.tuniscope.com/article/445937/actualites/societe/fete-de-la-revolution-quelle-date-et-quelles-modalites-pour-le-jour-ferie-en-2026-362212"]],
  dz: [["APS — Yennayer chômé et payé (loi 63-278 modifiée)", "https://www.aps.dz/fr/algerie/societe/mk5mj2ei-fete-de-yennayer-la-journee-du-lundi-12-janvier-2026-chomee-et-payee"], ["Le Petit Journal Alger", "https://lepetitjournal.com/alger/comprendre-algerie/jours-feries-algerie-328951"]],
  rw: [["Gouvernement du Rwanda (officiel)", "https://www.gov.rw/holidays"], ["Office Holidays — Rwanda (jours compensés)", "https://www.officeholidays.com/countries/rwanda/2026"]],
  ao: [["Lei n.º 11/18 — feriados nacionais et « ponte » (officiel)", "https://lex.ao/docs/assembleia-nacional/2018/lei-n-o-11-18-de-28-de-setembro/"], ["Ver Angola — calendrier 2026", "https://www.verangola.net/va/pt/012026/Sociedade/47280/Calend%C3%A1rio-2026-traz-12-feriados-e-mais-de-20-poss%C3%ADveis-dias-de-descanso.htm"]],
  za: [["gov.za — Public holidays (officiel)", "https://www.gov.za/about-sa/public-holidays"]],
  mg: [["CNLegis — décret annuel des jours fériés (exemple 2024, officiel)", "https://cnlegis.gov.mg/uploads/D2024-108-VF.pdf"], ["AllAfrica — jours fériés 2026", "https://fr.allafrica.com/stories/202601090139.html"]],
  br: [["Agência Gov — Portaria MGI nº 11.460/2025 (officiel)", "https://agenciagov.ebc.com.br/noticias/202512/confira-o-calendario-oficial-de-feriados-nacionais-e-pontos-facultativos-em-2026"]],
  ro: [["Codul muncii, art. 139", "https://www.rubinian.com/codul-muncii-titlul-3-capitolul-2-sectiunea-3-articolul-139"], ["Romania Insider — public holidays 2026", "https://www.romania-insider.com/life/public-holidays-romania-2026"]],
  ru: [["Производственный календарь 2026 (buh.ru)", "https://buh.ru/calendar/2026/"], ["Décret n° 1187 du 17/09/2026 — reports de 2027", "https://www.kontur-extern.ru/info/normativ/document/1/508389-postanovlenie-pravitelstva-rf-ot-17-09-2026-n-1187"]],
};

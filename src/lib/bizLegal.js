// Epsilon Business — documents officiels exigés selon la LÉGISLATION DU PAYS DE L'ENTREPRISE.
// Ils ne servent qu'au badge de certification « ✔ Papiers vérifiés par Epsilon » : sans eux, l'entreprise
// fonctionne normalement (dans certains pays, ces papiers coûtent cher : personne n'y est obligé).
// req: true = exigé pour le badge (★) ; les autres renforcent la fiche. Les noms sont les noms OFFICIELS
// du pays (identiques dans toutes les langues de l'application). Listes à faire valider par un professionnel
// (expert-comptable, avocat) de chaque pays avant le lancement.
const RCCM = { k: "rccm", kind: "registre", name: "Extrait du RCCM (Registre du commerce et du crédit mobilier)", req: true };
const STATUTS = { k: "statuts", kind: "statuts", name: "Statuts de la société (sociétés uniquement)" };
const ohada = (tax, social) => [RCCM, { kind: "fiscal", req: true, ...tax }, { kind: "attestation", ...social }, STATUTS,
  { k: "licence", kind: "licence", name: "Agrément ou licence (activités réglementées)" }];

export const BIZ_COUNTRIES = [
  { c: "cg", cc: "242", flag: "🇨🇬", names: { fr: "Congo", en: "Congo", es: "Congo", zh: "刚果（布）" },
    docs: ohada({ k: "niu", name: "Carte NIU (Numéro d'Identification Unique)" }, { k: "cnss", name: "Attestation d'immatriculation CNSS" }) },
  { c: "cd", cc: "243", flag: "🇨🇩", names: { fr: "RDC", en: "DR Congo", es: "RD del Congo", zh: "刚果（金）" },
    docs: [RCCM, { k: "idnat", kind: "registre", name: "Identification nationale (Id. Nat.)", req: true }, { k: "nif", kind: "fiscal", name: "Numéro impôt (NIF / A)", req: true },
      { k: "cnss", kind: "attestation", name: "Attestation d'affiliation CNSS" }, STATUTS, { k: "licence", kind: "licence", name: "Agrément ou licence (activités réglementées)" }] },
  { c: "bj", cc: "229", flag: "🇧🇯", names: { fr: "Bénin", en: "Benin", es: "Benín", zh: "贝宁" },
    docs: ohada({ k: "ifu", name: "IFU (Identifiant Fiscal Unique)" }, { k: "cnss", name: "Attestation d'immatriculation CNSS" }) },
  { c: "bf", cc: "226", flag: "🇧🇫", names: { fr: "Burkina Faso", en: "Burkina Faso", es: "Burkina Faso", zh: "布基纳法索" },
    docs: ohada({ k: "ifu", name: "IFU (Identifiant Financier Unique)" }, { k: "cnss", name: "Attestation d'immatriculation CNSS" }) },
  { c: "cm", cc: "237", flag: "🇨🇲", names: { fr: "Cameroun", en: "Cameroon", es: "Camerún", zh: "喀麦隆" },
    docs: ohada({ k: "niu", name: "Carte de contribuable (NIU)" }, { k: "cnps", name: "Attestation d'immatriculation CNPS" }) },
  { c: "ci", cc: "225", flag: "🇨🇮", names: { fr: "Côte d'Ivoire", en: "Côte d'Ivoire", es: "Costa de Marfil", zh: "科特迪瓦" },
    docs: ohada({ k: "dfe", name: "Déclaration fiscale d'existence (DFE) — numéro de compte contribuable (NCC)" }, { k: "cnps", name: "Attestation d'immatriculation CNPS" }) },
  { c: "ga", cc: "241", flag: "🇬🇦", names: { fr: "Gabon", en: "Gabon", es: "Gabón", zh: "加蓬" },
    docs: ohada({ k: "nif", name: "Carte NIF (Numéro d'Identification Fiscale)" }, { k: "cnss", name: "Attestation d'immatriculation CNSS" }) },
  { c: "ml", cc: "223", flag: "🇲🇱", names: { fr: "Mali", en: "Mali", es: "Malí", zh: "马里" },
    docs: ohada({ k: "nif", name: "NIF (Numéro d'Identification Fiscale)" }, { k: "inps", name: "Attestation d'immatriculation INPS" }) },
  { c: "ne", cc: "227", flag: "🇳🇪", names: { fr: "Niger", en: "Niger", es: "Níger", zh: "尼日尔" },
    docs: ohada({ k: "nif", name: "NIF (Numéro d'Identification Fiscale)" }, { k: "cnss", name: "Attestation d'immatriculation CNSS" }) },
  { c: "sn", cc: "221", flag: "🇸🇳", names: { fr: "Sénégal", en: "Senegal", es: "Senegal", zh: "塞内加尔" },
    docs: ohada({ k: "ninea", name: "NINEA (Numéro d'Identification Nationale des Entreprises et Associations)" }, { k: "ipres", name: "Attestation IPRES / Caisse de Sécurité Sociale" }) },
  { c: "td", cc: "235", flag: "🇹🇩", names: { fr: "Tchad", en: "Chad", es: "Chad", zh: "乍得" },
    docs: ohada({ k: "nif", name: "NIF (Numéro d'Identification Fiscale)" }, { k: "cnps", name: "Attestation d'immatriculation CNPS" }) },
  { c: "fr", cc: "33", flag: "🇫🇷", names: { fr: "France", en: "France", es: "Francia", zh: "法国" },
    docs: [{ k: "kbis", kind: "registre", name: "Extrait Kbis (ou extrait du RNE) de moins de 3 mois", req: true },
      { k: "siret", kind: "fiscal", name: "Avis de situation INSEE (SIREN / SIRET)", req: true },
      { k: "tva", kind: "fiscal", name: "Numéro de TVA intracommunautaire" },
      { k: "urssaf", kind: "attestation", name: "Attestation de vigilance URSSAF" }, STATUTS,
      { k: "pro", kind: "licence", name: "Carte ou inscription professionnelle (professions réglementées)" }] },
  { c: "be", cc: "32", flag: "🇧🇪", names: { fr: "Belgique", en: "Belgium", es: "Bélgica", zh: "比利时" },
    docs: [{ k: "bce", kind: "registre", name: "Extrait de la Banque-Carrefour des Entreprises (numéro BCE)", req: true },
      { k: "moniteur", kind: "statuts", name: "Statuts publiés au Moniteur belge (sociétés)" },
      { k: "tva", kind: "fiscal", name: "Numéro de TVA (BE)", req: true },
      { k: "onss", kind: "attestation", name: "Attestation ONSS (employeurs)" },
      { k: "acces", kind: "licence", name: "Accès à la profession (métiers réglementés)" }] },
  { c: "us", cc: "1", flag: "🇺🇸", names: { fr: "États-Unis", en: "United States", es: "Estados Unidos", zh: "美国" },
    docs: [{ k: "articles", kind: "statuts", name: "Articles of Incorporation / Articles of Organization (LLC)", req: true },
      { k: "good", kind: "registre", name: "Certificate of Good Standing", req: true },
      { k: "ein", kind: "fiscal", name: "EIN — IRS letter CP 575 or 147C", req: true },
      { k: "license", kind: "licence", name: "Business License (city / county)" },
      { k: "dba", kind: "registre", name: "DBA — Doing Business As (trade name)" },
      { k: "sales", kind: "fiscal", name: "Sales Tax Permit" }] },
  { c: "ca", cc: "1", flag: "🇨🇦", names: { fr: "Canada", en: "Canada", es: "Canadá", zh: "加拿大" },
    docs: [{ k: "constitution", kind: "registre", name: "Certificat de constitution / Certificate of Incorporation (fédéral ou provincial)", req: true },
      { k: "bn", kind: "fiscal", name: "Numéro d'entreprise de l'ARC / CRA Business Number (BN)", req: true },
      { k: "neq", kind: "registre", name: "NEQ — Registraire des entreprises (Québec)" },
      { k: "status", kind: "attestation", name: "Certificat de conformité / Certificate of Status" },
      { k: "permis", kind: "licence", name: "Permis municipal / licence d'exploitation" }] },
  // Ajoutés en décembre 2026 : documents officiels d'immatriculation de chaque pays
  { c: "ma", cc: "212", flag: "🇲🇦", names: { fr: "Maroc", en: "Morocco", es: "Marruecos", zh: "摩洛哥", ru: "Марокко", ro: "Maroc", pt: "Marrocos", ar: "المغرب" },
    docs: [{ k: "rc", kind: "registre", name: "Extrait du registre de commerce (modèle 7)", req: true }, { k: "ice", kind: "fiscal", name: "Attestation ICE et identifiant fiscal (IF)", req: true },
      { k: "cnss", kind: "attestation", name: "Attestation d'affiliation CNSS" }, STATUTS, { k: "licence", kind: "licence", name: "Agrément ou licence (activités réglementées)" }] },
  { c: "tn", cc: "216", flag: "🇹🇳", names: { fr: "Tunisie", en: "Tunisia", es: "Túnez", zh: "突尼斯", ru: "Тунис", ro: "Tunisia", pt: "Tunísia", ar: "تونس" },
    docs: [{ k: "rne", kind: "registre", name: "Extrait du Registre national des entreprises (RNE)", req: true }, { k: "mf", kind: "fiscal", name: "Carte d'identification fiscale (matricule fiscal)", req: true },
      { k: "cnss", kind: "attestation", name: "Attestation d'affiliation CNSS" }, STATUTS, { k: "licence", kind: "licence", name: "Agrément ou licence (activités réglementées)" }] },
  { c: "dz", cc: "213", flag: "🇩🇿", names: { fr: "Algérie", en: "Algeria", es: "Argelia", zh: "阿尔及利亚", ru: "Алжир", ro: "Algeria", pt: "Argélia", ar: "الجزائر" },
    docs: [{ k: "rc", kind: "registre", name: "Extrait du registre du commerce (CNRC)", req: true }, { k: "nif", kind: "fiscal", name: "Carte d'immatriculation fiscale (NIF)", req: true },
      { k: "nis", kind: "attestation", name: "Avis d'identification statistique (NIS)" }, STATUTS, { k: "licence", kind: "licence", name: "Agrément ou licence (activités réglementées)" }] },
  { c: "rw", cc: "250", flag: "🇷🇼", names: { fr: "Rwanda", en: "Rwanda", es: "Ruanda", zh: "卢旺达", ru: "Руанда", ro: "Rwanda", pt: "Ruanda", ar: "رواندا" },
    docs: [{ k: "rdb", kind: "registre", name: "Certificat d'immatriculation du RDB (Rwanda Development Board)", req: true }, { k: "tin", kind: "fiscal", name: "Numéro fiscal TIN (Rwanda Revenue Authority)", req: true },
      { k: "rssb", kind: "attestation", name: "Attestation d'affiliation RSSB (sécurité sociale)" }, { k: "licence", kind: "licence", name: "Agrément ou licence (activités réglementées)" }] },
  { c: "ao", cc: "244", flag: "🇦🇴", names: { fr: "Angola", en: "Angola", es: "Angola", zh: "安哥拉", ru: "Ангола", ro: "Angola", pt: "Angola", ar: "أنغولا" },
    docs: [{ k: "registo", kind: "registre", name: "Certidão do Registo Comercial (registre du commerce)", req: true }, { k: "nif", kind: "fiscal", name: "Numéro fiscal NIF (Administração Geral Tributária)", req: true },
      { k: "inss", kind: "attestation", name: "Attestation d'inscription INSS (sécurité sociale)" }, STATUTS, { k: "alvara", kind: "licence", name: "Alvará comercial (licence d'exploitation)" }] },
  { c: "za", cc: "27", flag: "🇿🇦", names: { fr: "Afrique du Sud", en: "South Africa", es: "Sudáfrica", zh: "南非", ru: "ЮАР", ro: "Africa de Sud", pt: "África do Sul", ar: "جنوب أفريقيا" },
    docs: [{ k: "cipc", kind: "registre", name: "Certificat d'immatriculation CIPC (CoR 14.3)", req: true }, { k: "sars", kind: "fiscal", name: "Lettre d'enregistrement SARS (numéro fiscal ou de TVA)", req: true },
      { k: "moi", kind: "statuts", name: "Memorandum of Incorporation (statuts)" }, { k: "licence", kind: "licence", name: "Licence ou permis d'exploitation (activités réglementées)" }] },
  { c: "mg", cc: "261", flag: "🇲🇬", names: { fr: "Madagascar", en: "Madagascar", es: "Madagascar", zh: "马达加斯加", ru: "Мадагаскар", ro: "Madagascar", pt: "Madagascar", ar: "مدغشقر" },
    docs: [{ k: "rcs", kind: "registre", name: "Extrait du RCS (registre du commerce et des sociétés)", req: true }, { k: "nif", kind: "fiscal", name: "Carte fiscale (NIF)", req: true },
      { k: "stat", kind: "attestation", name: "Carte statistique (STAT)" }, STATUTS, { k: "licence", kind: "licence", name: "Agrément ou licence (activités réglementées)" }] },
  { c: "br", cc: "55", flag: "🇧🇷", names: { fr: "Brésil", en: "Brazil", es: "Brasil", zh: "巴西", ru: "Бразилия", ro: "Brazilia", pt: "Brasil", ar: "البرازيل" },
    docs: [{ k: "cnpj", kind: "fiscal", name: "Comprovante de inscrição CNPJ (Receita Federal)", req: true }, { k: "junta", kind: "registre", name: "Certidão da Junta Comercial (registre du commerce)", req: true },
      { k: "contrato", kind: "statuts", name: "Contrato social (statuts)" }, { k: "alvara", kind: "licence", name: "Alvará de funcionamento (licence municipale)" }] },
  { c: "ro", cc: "40", flag: "🇷🇴", names: { fr: "Roumanie", en: "Romania", es: "Rumania", zh: "罗马尼亚", ru: "Румыния", ro: "România", pt: "Romênia", ar: "رومانيا" },
    docs: [{ k: "onrc", kind: "registre", name: "Certificat d'immatriculation ONRC (registre du commerce)", req: true }, { k: "cui", kind: "fiscal", name: "Code fiscal CUI (certificat d'enregistrement)", req: true },
      { k: "constitutiv", kind: "statuts", name: "Acte constitutif (statuts)" }, { k: "licence", kind: "licence", name: "Autorisation ou licence (activités réglementées)" }] },
  { c: "ru", cc: "7", flag: "🇷🇺", names: { fr: "Russie", en: "Russia", es: "Rusia", zh: "俄罗斯", ru: "Россия", ro: "Rusia", pt: "Rússia", ar: "روسيا" },
    docs: [{ k: "egrul", kind: "registre", name: "Extrait du registre ЕГРЮЛ / ЕГРИП (registre d'État)", req: true }, { k: "inn", kind: "fiscal", name: "Certificat ИНН (numéro fiscal)", req: true },
      { k: "ustav", kind: "statuts", name: "Statuts (Устав)" }, { k: "licence", kind: "licence", name: "Licence (activités réglementées)" }] },
];
// Pays sans liste précise (pas encore ouvert) : la base commune à presque tous les pays
const GENERIC = [{ k: "registre", kind: "registre", name: "Registration certificate / Certificat d'immatriculation", req: true },
  { k: "fiscal", kind: "fiscal", name: "Tax identification number / Numéro fiscal", req: true }, STATUTS];

// Pays de l'entreprise (code à 2 lettres). Anciennes fiches : indicatif téléphonique (242…).
export function bizCountry(code) {
  const c = String(code || "").toLowerCase();
  return BIZ_COUNTRIES.find((x) => x.c === c) || BIZ_COUNTRIES.find((x) => x.cc === c && x.c !== "ca") || null;
}
export const bizCountryName = (code, lang = "fr") => { const x = bizCountry(code); return x ? `${x.flag} ${x.names[lang] || x.names.fr}` : ""; };
// Pays de l'entreprise proposé au départ : celui du numéro de téléphone de la personne
export const defaultBizCountry = (cc) => (BIZ_COUNTRIES.find((x) => x.cc === String(cc || "")) || BIZ_COUNTRIES[0]).c;
export const legalDocs = (code) => bizCountry(code)?.docs || GENERIC;
// Les documents exigés (★) pour le badge sont-ils tous déposés ?
export function certifState(code, docs) {
  const list = legalDocs(code).map((d) => ({ ...d, doc: (docs || []).find((x) => x.req === d.k) || null }));
  const missing = list.filter((d) => d.req && !d.doc);
  return { list, missing, ready: missing.length === 0 };
}

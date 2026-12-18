// Guide de vérification des papiers d'entreprise, par pays (site administrateur seulement).
// ⚠️ Les adresses marquées « à confirmer » doivent être vérifiées par l'équipe : dans plusieurs pays africains,
// il n'existe pas (encore) de recherche publique en ligne ; la vérification se fait auprès de l'organisme.

// — Contrôles automatiques des numéros (forme seulement : un numéro bien formé peut quand même être faux) —
const digits = (s) => String(s || "").replace(/\D/g, "");
const luhn = (d) => { let sum = 0; for (let i = 0; i < d.length; i++) { let n = +d[d.length - 1 - i]; if (i % 2) { n *= 2; if (n > 9) n -= 9; } sum += n; } return sum % 10 === 0; };
const CHECKS = {
  siren: { label: "SIREN (9 chiffres, clé de Luhn)", test: (s) => { const d = digits(s); return d.length === 9 && luhn(d); } },
  siret: { label: "SIRET (14 chiffres, clé de Luhn)", test: (s) => { const d = digits(s); return d.length === 14 && (luhn(d) || d.startsWith("356000000")); } },
  tvafr: { label: "TVA française (FR + clé + SIREN)", test: (s) => { const m = String(s || "").toUpperCase().replace(/\s/g, "").match(/^FR(\d{2})(\d{9})$/); return !!m && luhn(m[2]) && +m[1] === (12 + 3 * (+m[2] % 97)) % 97; } },
  bce: { label: "Numéro BCE (10 chiffres, clé modulo 97)", test: (s) => { const d = digits(s); return d.length === 10 && /^[01]/.test(d) && 97 - (+d.slice(0, 8) % 97) === +d.slice(8); } },
  ein: { label: "EIN (XX-XXXXXXX)", test: (s) => /^\d{2}-?\d{7}$/.test(String(s || "").trim()) },
  bn: { label: "Business Number canadien (9 chiffres, clé de Luhn ; + RT/RC/RP0001 possible)", test: (s) => { const d = digits(String(s || "").slice(0, 11)); return d.length >= 9 && luhn(d.slice(0, 9)); } },
  neq: { label: "NEQ du Québec (10 chiffres)", test: (s) => digits(s).length === 10 },
  rccm: { label: "RCCM OHADA (forme habituelle : pays-ville-…-année-…-numéro)", test: (s) => /^(RCCM\s*[:]?\s*)?[A-Z]{2}[-\s/]?[A-Z]{2,4}[-\s/].*(19|20)\d{2}.*[-\s/]\d{2,}$/i.test(String(s || "").trim()) },
  // Ajoutés en décembre 2026 (algorithmes publiés par les administrations : Receita Federal, ФНС, ANAF…)
  ice: { label: "ICE marocain (15 chiffres : 9 entreprise + 4 établissement + 2 de contrôle)", test: (s) => digits(s).length === 15 },
  idtn: { label: "Identifiant unique / matricule fiscal tunisien (7 chiffres + 1 lettre, ex. 1234567A ; suite /A/M/000 facultative)", test: (s) => /^\d{7}[A-Z](\/?[A-Z]\/?[A-Z]\/?\d{3})?$/.test(String(s || "").toUpperCase().replace(/\s/g, "")) },
  tinrw: { label: "TIN du Rwanda (9 chiffres ; 000000000 et 999999999 ne sont jamais valables)", test: (s) => { const d = digits(s); return d.length === 9 && d !== "000000000" && d !== "999999999"; } },
  cipc: { label: "Numéro CIPC (AAAA/NNNNNN/NN, ex. 2015/123456/07)", test: (s) => /^(18|19|20)\d{2}\/\d{6}\/\d{2}$/.test(String(s || "").replace(/\s/g, "")) },
  sars: { label: "Numéro SARS (10 chiffres ; un numéro de TVA commence par 4)", test: (s) => digits(s).length === 10 },
  cnpj: { label: "CNPJ (14 caractères, 2 chiffres de contrôle ; lettres possibles depuis juillet 2026)", test: (s) => {
    const v = String(s || "").toUpperCase().replace(/[.\-/\s]/g, "");
    if (!/^[0-9A-Z]{12}\d{2}$/.test(v) || /^(\d)\1{13}$/.test(v)) return false;
    const dv = (n) => { const w = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2].slice(13 - n); let t = 0; for (let i = 0; i < n; i++) t += (v.charCodeAt(i) - 48) * w[i]; return t % 11 < 2 ? 0 : 11 - (t % 11); };
    return dv(12) === +v[12] && dv(13) === +v[13];
  } },
  cui: { label: "CUI roumain (2 à 10 chiffres, le dernier est la clé de contrôle ; « RO » devant possible)", test: (s) => {
    const d = digits(s); if (d.length < 2 || d.length > 10) return false;
    const b = d.slice(0, -1).padStart(9, "0"), k = "753217532"; let t = 0; for (let i = 0; i < 9; i++) t += +b[i] * +k[i];
    return ((t * 10) % 11) % 10 === +d[d.length - 1];
  } },
  inn: { label: "ИНН russe (10 chiffres pour une société, 12 pour un entrepreneur ; clés de contrôle)", test: (s) => {
    const d = digits(s).split("").map(Number), c = (w) => (w.reduce((t, x, i) => t + x * d[i], 0) % 11) % 10;
    if (d.length === 10) return c([2, 4, 10, 3, 5, 9, 4, 6, 8]) === d[9];
    if (d.length === 12) return c([7, 2, 4, 10, 3, 5, 9, 4, 6, 8]) === d[10] && c([3, 7, 2, 4, 10, 3, 5, 9, 4, 6, 8]) === d[11];
    return false;
  } },
  ogrn: { label: "ОГРН russe (13 chiffres ; ОГРНИП : 15 chiffres ; clé de contrôle)", test: (s) => {
    const d = digits(s);
    if (d.length === 13) return Number(BigInt(d.slice(0, 12)) % 11n % 10n) === +d[12];
    if (d.length === 15) return Number(BigInt(d.slice(0, 14)) % 13n % 10n) === +d[14];
    return false;
  } },
};
// Quel contrôle appliquer à un document (selon son exigence « req », et pour certains pays selon le pays)
const CHECK_OF = { siret: "siret", tva: "tvafr", bce: "bce", ein: "ein", bn: "bn", neq: "neq", rccm: "rccm" };
const CHECK_BY_COUNTRY = { ma: { ice: "ice" }, tn: { rne: "idtn", mf: "idtn" }, rw: { rdb: "tinrw", tin: "tinrw" }, za: { cipc: "cipc", sars: "sars" },
  br: { cnpj: "cnpj" }, ro: { cui: "cui" }, ru: { inn: "inn", egrul: "ogrn" } };
export function checkNumber(country, req, number) {
  if (!number) return null;
  let key = CHECK_BY_COUNTRY[country]?.[req] || CHECK_OF[req];
  if (country === "be" && req === "tva") key = "bce";
  if (country === "fr" && req === "siret") key = digits(number).length === 9 ? "siren" : "siret";
  const c = key && CHECKS[key];
  return c ? { label: c.label, ok: c.test(number) } : null;
}

// Signes d'un faux, communs à tous les pays
export const FAKE_SIGNS = [
  "Le nom, l'adresse ou le numéro ne correspondent pas exactement à ceux de la fiche de l'entreprise ou du registre officiel.",
  "Polices, alignements ou couleurs qui changent d'une ligne à l'autre ; chiffres « collés » ; zones floues autour du nom ou des dates (retouche).",
  "Capture d'écran ou photo d'écran au lieu du document original (PDF officiel ou photo nette de l'original).",
  "Cachet, signature ou timbre absent, flou, pixelisé ou identique au pixel près sur plusieurs documents différents.",
  "QR code ou code de vérification qui ne mène pas au site officiel de l'organisme (vérifier l'adresse du site !).",
  "Dates incohérentes : délivré avant la création de l'entreprise, un dimanche, ou document déjà expiré.",
  "Numéro qui échoue au contrôle automatique de format, ou introuvable dans le registre officiel.",
  "Document reçu d'une autre personne que le dirigeant, ou pression pour « valider vite ».",
];
export const GENERAL_STEPS = [
  "Ouvrir chaque document (📄) et vérifier qu'il est lisible, complet et au nom EXACT de l'entreprise.",
  "Comparer le numéro du document avec le registre officiel du pays (sites ci-dessous) ; le contrôle automatique de format aide mais ne suffit pas.",
  "Vérifier les dates de validité (ex. Kbis de moins de 3 mois en France) et que le document n'est pas expiré.",
  "En cas de doute : contacter directement l'organisme qui a délivré le document (téléphone ou courriel trouvés sur son site officiel, jamais ceux écrits sur le document).",
  "Si tout est conforme : « ✔ Papiers vérifiés ». Sinon : « ✖ Refuser la demande » et expliquer au dirigeant (Service client) ce qui manque.",
];

const OHADA_STEPS = [
  "RCCM : il est délivré par le greffe du tribunal de commerce (ou le guichet unique) de la ville indiquée dans le numéro. Vérifier que la ville du numéro correspond au siège de l'entreprise.",
  "Numéro fiscal : vérifier auprès de la Direction générale des impôts du pays (recherche en ligne si elle existe, sinon par téléphone ou courriel officiel).",
  "Pour les sociétés (SARL, SA, SAS) : les statuts doivent porter le nom exact de l'entreprise et la signature des associés.",
  "Si le pays publie un Journal officiel ou un journal d'annonces légales, la création de la société peut y apparaître.",
];
const g = (authority, sites, steps = OHADA_STEPS, notes = "") => ({ authority, sites, steps, notes });
export const GUIDE = {
  cg: g("ACPCE (Agence congolaise pour la création des entreprises, guichet unique) · Greffe du tribunal de commerce (Brazzaville, Pointe-Noire…) · Direction générale des impôts et des domaines (NIU)",
    [{ l: "Journal officiel de la République du Congo (SGG)", u: "https://www.sgg.cg" }], OHADA_STEPS,
    "Pas de recherche publique en ligne connue du RCCM ni du NIU : vérifier auprès de l'ACPCE ou du centre des impôts (adresse et téléphone officiels à noter ici par l'équipe)."),
  cd: g("GUCE (Guichet unique de création d'entreprise) · Greffe du tribunal de commerce · DGI (numéro impôt) · Ministère de l'Économie (Id. Nat.)",
    [{ l: "Guichet unique de création d'entreprise — à confirmer", u: "https://guichetunique.cd" }]),
  bj: g("APIEx — guichet unique « monentreprise.bj » · Direction générale des impôts (IFU)",
    [{ l: "Création d'entreprise en ligne (APIEx) — à confirmer", u: "https://monentreprise.bj" }, { l: "Direction générale des impôts", u: "https://impots.finances.gouv.bj" }]),
  bf: g("Maison de l'entreprise du Burkina Faso — CEFORE · Direction générale des impôts (IFU)",
    [{ l: "Maison de l'entreprise", u: "https://www.me.bf" }]),
  cm: g("CFCE (Centres de formalités de création d'entreprises) · Greffe · Direction générale des impôts (NIU, attestation de conformité fiscale)",
    [{ l: "Direction générale des impôts du Cameroun", u: "https://www.impots.cm" }]),
  ci: g("CEPICI (guichet unique) · Tribunal de commerce d'Abidjan · Direction générale des impôts (DFE, numéro de compte contribuable)",
    [{ l: "CEPICI", u: "https://www.cepici.gouv.ci" }, { l: "Impôts en ligne (e-impots)", u: "https://www.e-impots.gouv.ci" }, { l: "Service public ivoirien", u: "https://www.servicepublic.gouv.ci" }]),
  ga: g("ANPI-Gabon (guichet unique) · Greffe du tribunal de commerce · Direction générale des impôts (NIF)", []),
  ml: g("API-Mali (guichet unique) · Greffe du tribunal de commerce · Direction générale des impôts (NIF)", []),
  ne: g("Maison de l'entreprise du Niger (guichet unique) · Greffe · Direction générale des impôts (NIF)", []),
  sn: g("APIX (création d'entreprise) · Greffe du tribunal de commerce · ANSD (NINEA, service e-NINEA) · Direction générale des impôts et domaines",
    [{ l: "ANSD — NINEA — à confirmer", u: "https://www.ansd.sn" }]),
  td: g("ANIE — guichet unique · Greffe du tribunal de commerce · Direction générale des impôts (NIF)", []),
  fr: g("INSEE (SIREN/SIRET) · Greffe du tribunal de commerce / Infogreffe (Kbis) · INPI (RNE) · URSSAF",
    [{ l: "Annuaire des entreprises (État, gratuit)", u: "https://annuaire-entreprises.data.gouv.fr" },
      { l: "Avis de situation INSEE", u: "https://avis-situation-sirene.insee.fr" },
      { l: "Infogreffe (Kbis)", u: "https://www.infogreffe.fr" },
      { l: "TVA intracommunautaire (VIES, Commission européenne)", u: "https://ec.europa.eu/taxation_customs/vies/" },
      { l: "URSSAF — vérifier une attestation (code de sécurité)", u: "https://www.urssaf.fr" }],
    ["Taper le SIREN (9 premiers chiffres du SIRET) dans l'Annuaire des entreprises : nom, adresse, date de création et état « en activité » doivent correspondre.",
      "Kbis : il doit dater de moins de 3 mois ; comparer le numéro RCS, la dénomination et le dirigeant avec l'Annuaire des entreprises.",
      "TVA : la vérifier sur VIES (elle doit être « valide »).",
      "Attestation URSSAF : saisir le code de sécurité imprimé sur l'attestation sur le site de l'URSSAF.",
      "Professions réglementées : vérifier l'inscription à l'Ordre (experts-comptables, avocats, médecins…) sur l'annuaire de l'Ordre concerné."]),
  be: g("SPF Économie — Banque-Carrefour des Entreprises (BCE) · Moniteur belge · ONSS",
    [{ l: "BCE — recherche publique (KBO Public Search)", u: "https://kbopub.economie.fgov.be" },
      { l: "Moniteur belge (publications des sociétés)", u: "https://www.ejustice.just.fgov.be" },
      { l: "TVA (VIES)", u: "https://ec.europa.eu/taxation_customs/vies/" }],
    ["Taper le numéro BCE (10 chiffres) dans KBO Public Search : dénomination, adresse, statut « actif » et activités.",
      "TVA belge = BE + numéro BCE : la vérifier sur VIES.",
      "Sociétés : retrouver la publication des statuts au Moniteur belge.",
      "Métiers réglementés : la BCE indique les autorisations (accès à la profession)."]),
  us: g("Secretary of State de chaque État (création, Good Standing) · IRS (EIN) · ville / comté (Business License)",
    [{ l: "Liste des registres des 50 États (NASS) — à confirmer", u: "https://www.nass.org/business-services/corporate-registration" },
      { l: "IRS — organismes à but non lucratif (Tax Exempt Organization Search)", u: "https://apps.irs.gov/app/eos/" },
      { l: "OpenCorporates (agrégateur non officiel, pour orienter)", u: "https://opencorporates.com" }],
    ["Repérer l'État de création sur les Articles of Incorporation / Organization, puis chercher l'entreprise sur le site du Secretary of State de cet État (« Business Search ») : statut « Active » / « Good Standing ».",
      "Certificate of Good Standing : beaucoup d'États permettent de le vérifier en ligne avec son numéro ; il doit être récent.",
      "EIN : il n'existe pas de recherche publique ; vérifier que la lettre IRS (CP 575 ou 147C) porte le nom exact de l'entreprise et que le numéro a la bonne forme.",
      "Business License : vérifier auprès de la ville ou du comté indiqués sur la licence."]),
  ca: g("Corporations Canada (sociétés fédérales) · registres provinciaux (Registraire des entreprises du Québec, Ontario Business Registry…) · ARC / CRA (numéro d'entreprise BN)",
    [{ l: "Corporations Canada — recherche de sociétés fédérales", u: "https://ised-isde.canada.ca/cc/lgcy/fdrlCrpSrch.html" },
      { l: "Registraire des entreprises du Québec (NEQ) — à confirmer", u: "https://www.registreentreprises.gouv.qc.ca" },
      { l: "Ontario Business Registry", u: "https://www.ontario.ca/page/ontario-business-registry" },
      { l: "Registre de la TPS/TVH (ARC) — à confirmer", u: "https://www.canada.ca/fr/agence-revenu/services/services-electroniques/services-electroniques-entreprises/confirmer-numero-inscription-tps-tvh.html" }],
    ["Société fédérale : chercher le nom ou le numéro dans Corporations Canada (statut « Actif »). Société provinciale : registre de la province (au Québec, avec le NEQ).",
      "Numéro d'entreprise (BN, 9 chiffres) : il apparaît dans les registres ; pour la TPS/TVH, le confirmer sur le registre de l'ARC.",
      "Certificate of Status / certificat de conformité : il doit être récent et au nom exact de la société."]),
  // — Ajoutés en décembre 2026 (sites vérifiés le 17/12/2026) —
  ma: g("OMPIC (registre central du commerce) · tribunaux de commerce (registre de commerce local, modèle 7) · DGI (identifiant fiscal IF, ICE) · CNSS",
    [{ l: "ICE — recherche par nom ou numéro de RC (officiel)", u: "https://www.ice.gov.ma" }, { l: "DGI — portail des impôts", u: "https://www.tax.gov.ma" }, { l: "OMPIC", u: "https://www.ompic.ma" }],
    ["ICE : 15 chiffres (9 pour l'entreprise, 4 pour l'établissement, 2 de contrôle). Le chercher sur ice.gov.ma : la raison sociale doit correspondre exactement.",
      "Registre de commerce (modèle 7) : il indique le tribunal (ville) et le numéro de RC ; il doit être récent et au nom exact de la société.",
      "Identifiant fiscal (IF) : comparer avec l'attestation de la DGI ; la DGI permet aussi la recherche d'entreprise sur son portail.",
      "Sociétés : statuts au nom exact, signés par les associés ; la création est publiée dans un journal d'annonces légales et au Bulletin officiel."]),
  tn: g("RNE — Registre national des entreprises (identifiant unique = matricule fiscal) · Direction générale des impôts (carte d'identification fiscale) · CNSS",
    [{ l: "Registre national des entreprises (officiel)", u: "https://www.registre-entreprises.tn" }, { l: "Idaraty — démarche « Recherche sociétés RNE »", u: "https://www.idaraty.tn/public/fr/procedures/recherche-societes-rne" }],
    ["Taper l'identifiant unique (7 chiffres + 1 lettre, ex. 1234567A) dans la recherche du RNE : dénomination, forme, adresse et statut actif doivent correspondre (la fiche d'identité détaillée coûte 5 TND).",
      "Matricule fiscal complet : 1234567A/A/M/000 (clé, code TVA, catégorie, établissement) ; ses 8 premiers caractères sont l'identifiant unique du RNE.",
      "Depuis le 1er juillet 2026, les déclarations au RNE sont 100 % numériques : un extrait récent se télécharge sur le site du RNE.",
      "Sociétés : les statuts déposés au RNE doivent porter le nom exact et la signature des associés."]),
  dz: g("CNRC — Centre national du registre du commerce (Sidjilcom) · Direction générale des impôts (NIF) · ONS (NIS)",
    [{ l: "Sidjilcom — CNRC (officiel)", u: "https://sidjilcom.cnrc.dz" }, { l: "Ministère du Commerce — portail du CNRC", u: "https://www.commerce.gov.dz/fr/portail-du-cnrc" },
      { l: "Direction générale des impôts (vérification du NIF) — à confirmer", u: "https://www.mfdgi.gov.dz" }],
    ["Registre de commerce : chercher le commerçant ou la société sur Sidjilcom ; le registre électronique (RCE) porte un code de vérification imprimé au recto.",
      "NIF : vérifier son existence auprès de la DGI (service en ligne ou centre des impôts) ; il doit être au nom exact de l'entreprise.",
      "NIS (identification statistique de l'ONS) : comparer le numéro et la raison sociale avec l'avis de l'ONS.",
      "Sociétés : statuts notariés au nom exact de la société."],
    "En Algérie, le week-end est le vendredi et le samedi : un document daté d'un dimanche est normal."),
  rw: g("RDB — Office of the Registrar General (immatriculation ; le numéro d'entreprise est aussi le TIN) · RRA (TIN, attestation fiscale) · RSSB (sécurité sociale)",
    [{ l: "RDB — Office of the Registrar General, « Enterprise Search » (officiel)", u: "https://org.rdb.rw" }, { l: "RDB — services en ligne", u: "https://businessprocedures.rdb.rw" },
      { l: "Rwanda Revenue Authority", u: "https://www.rra.gov.rw" }],
    ["Certificat RDB : le « Company Code/TIN » (9 chiffres) est en haut à droite ; chercher l'entreprise sur org.rdb.rw par nom ou numéro : nom, date et statut doivent correspondre.",
      "TIN : 9 chiffres ; 000000000 et 999999999 ne sont jamais de vrais numéros. Pas de recherche publique par TIN : se fier au certificat RDB et, en cas de doute, demander l'attestation de conformité fiscale (tax clearance certificate).",
      "RSSB : l'attestation doit porter le nom exact de l'employeur."]),
  ao: g("GUE — Guiché Único da Empresa (constitution, Certidão do Registo Comercial) · Conservatória do Registo Comercial · AGT (NIF, Portal do Contribuinte) · INSS",
    [{ l: "AGT — Portal do Contribuinte (consulter un NIF, officiel)", u: "https://portaldocontribuinte.minfin.gov.ao" }, { l: "Administração Geral Tributária", u: "https://agt.minfin.gov.ao" }],
    ["Certidão do Registo Comercial : récente (les banques exigent moins de 180 jours), au nom exact de la société, avec la gérance inscrite.",
      "NIF : le consulter sur le Portal do Contribuinte ; en 2026, l'AGT a suspendu le NIF de nombreuses entreprises en retard d'impôts : un NIF suspendu se signale au dirigeant (Service client).",
      "Alvará comercial : vérifier la commune et l'activité autorisée."]),
  za: g("CIPC — Companies and Intellectual Property Commission (immatriculation, CoR 14.3) · SARS (numéro fiscal, TVA) · BizPortal",
    [{ l: "CIPC (officiel)", u: "https://www.cipc.co.za" }, { l: "BizPortal (officiel)", u: "https://bizportal.gov.za" }, { l: "SARS", u: "https://www.sars.gov.za" }],
    ["Numéro d'enregistrement : forme AAAA/NNNNNN/NN (année / numéro / type, ex. 07 = société privée « (Pty) Ltd ») ; le vérifier au CIPC : nom, statut « In Business » et administrateurs.",
      "TVA : numéro à 10 chiffres commençant par 4 ; le confirmer avec la lettre d'enregistrement SARS (recherche de fournisseur TVA sur SARS eFiling).",
      "Memorandum of Incorporation (statuts) : au nom exact de la société."]),
  mg: g("EDBM — guichet unique (création, RCS) · greffe du tribunal de commerce (RCS) · DGI (NIF, carte fiscale, HetraOnline) · INSTAT (carte statistique)",
    [{ l: "EDBM — guichet unique (officiel)", u: "https://edbm.mg" }, { l: "Direction générale des impôts", u: "https://www.impots.mg" }],
    ["Extrait du RCS : récent, au nom exact de la société ; le comparer avec le dossier de création de l'EDBM.",
      "NIF : 10 chiffres en général (ex. 4001257310) ; la carte fiscale se renouvelle chaque année : vérifier l'année inscrite.",
      "Carte statistique (INSTAT) : numéro et activité doivent correspondre à la fiche de l'entreprise."],
    "Pas de recherche publique en ligne du NIF connue (vérifié en novembre 2026) : en cas de doute, contacter le centre fiscal ou l'EDBM."),
  br: g("Receita Federal (CNPJ) · Junta Comercial de l'État du siège (registre) · prefeitura (alvará, inscription municipale)",
    [{ l: "Receita Federal — comprovante de inscrição CNPJ (officiel)", u: "https://solucoes.receita.fazenda.gov.br/servicos/cnpjreva/cnpjreva_solicitacao.asp" },
      { l: "Redesim (portail officiel)", u: "https://www.gov.br/empresas-e-negocios/pt-br/redesim" }],
    ["CNPJ : 14 caractères (depuis juillet 2026, les nouveaux CNPJ peuvent contenir des lettres) ; le taper sur le site de la Receita Federal : la « situação cadastral » doit être ATIVA, raison sociale et adresse identiques.",
      "Junta Comercial : la certidão simplificada de l'État du siège (ex. JUCESP à São Paulo) confirme les associés et le capital.",
      "Alvará de funcionamento : délivré par la commune (prefeitura) du siège."]),
  ro: g("ONRC — Office national du registre du commerce (certificat d'immatriculation, CUI) · ANAF (TVA, inactivité fiscale) · ministère des Finances (bilans)",
    [{ l: "ONRC (officiel)", u: "https://www.onrc.ro" }, { l: "ANAF — informations publiques", u: "https://www.anaf.ro" }, { l: "Ministère des Finances — bilans par CUI", u: "https://mfinante.gov.ro" }],
    ["Certificat d'immatriculation : numéro J (ex. J40/1234/2012) et CUI ; chercher la société par CUI ou par nom sur le site de l'ONRC (gratuit) : dénomination, statut et siège.",
      "CUI : 2 à 10 chiffres, le dernier est une clé de contrôle ; « RO » devant = assujetti à la TVA : le vérifier à l'ANAF (registre TVA, liste des contribuables inactifs).",
      "Bilans publics : sur mfinante.gov.ro, par CUI sans « RO »."]),
  ru: g("ФНС России — service fédéral des impôts (ЕГРЮЛ / ЕГРИП, ИНН, ОГРН)",
    [{ l: "ФНС — extrait gratuit ЕГРЮЛ / ЕГРИП (officiel)", u: "https://egrul.nalog.ru" }, { l: "ФНС — « Прозрачный бизнес »", u: "https://pb.nalog.ru" }],
    ["Taper l'ИНН ou l'ОГРН sur egrul.nalog.ru : l'extrait officiel (PDF signé électroniquement) donne la dénomination, l'adresse, le dirigeant et le statut (en activité ou liquidée).",
      "ИНН : 10 chiffres pour une société, 12 pour un entrepreneur individuel ; ОГРН : 13 chiffres (société), ОГРНИП : 15 chiffres ; tous ont une clé de contrôle (contrôle automatique).",
      "Устав (statuts) : il doit porter la dénomination complète exacte (ex. ООО « … »)."]),
};

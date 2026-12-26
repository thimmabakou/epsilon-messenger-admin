// Coordonnées officielles, à un seul endroit : page d'accueil publique, centre d'aide et modèles de documents les lisent ici.
// Source : RCCM et carte NIU de CONGO SERVICES COMPANY SARL. À mettre à jour ici si Epsilon a un jour son propre RCCM.
export const COMPANY = {
  name: "CONGO SERVICES COMPANY SARL",
  trade: "ZANDU START-UP",
  form: "société à responsabilité limitée pluripersonnelle",
  rccm: "CG-BZV-01-2026-B12-00161",
  niu: "M26000000842372Z",
  address: "1er étage, Bâtiment administratif du Marché Total A, Avenue de la Gare Routière, croisement Avenue Matsoua, Bacongo, Brazzaville",
  email: "cscprojetcontact@gmail.com",
  site: "https://epsilon-messenger-app.pages.dev/csc/",
};
export const CONTACTS = [
  { icon: "📞", label: "Téléphone Epsilon", value: "+242 06 465 70 29", href: "tel:+242064657029" },
  { icon: "💬", label: "WhatsApp du Service client", value: "+242 05 56 07 831", href: "https://wa.me/242055607831" },
  { icon: "🏢", label: "Téléphone CONGO SERVICES COMPANY", value: "+242 06 622 39 87", href: "tel:+242066223987" },
  { icon: "✉️", label: "E-mail", value: COMPANY.email, href: "mailto:" + COMPANY.email },
];
// Page de téléchargement d'Epsilon (Android, iPhone, Windows, Mac)
export const DOWNLOAD_URL = "https://epsilon-messenger-app.pages.dev/telecharger.html";

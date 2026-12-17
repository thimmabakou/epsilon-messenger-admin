// Fiches pratiques : Epsilon IA l'expert, et le bouton Epsilon pour le site d'une entreprise.
// Epsilon IA répond à partir de ces fiches (relancer « node scripts/ia-docs.mjs ../epsilon-messenger-admin »
// dans l'application). Les fiches de SAVOIR d'expert (comptabilité, droit, agriculture…) sont, elles, dans
// l'application : functions/api/_ia_savoir.js, _ia_savoir2.js et _ia_travail.js.

export const IA_EXPERT_SHEET = {
  id: "epsilon-ia-expert",
  icon: "🧠",
  title: "Epsilon IA, l'expert : comptabilité, impôts, droit, droit du travail, RH, vente, stock, école, BTP, agriculture et élevage",
  who: "Tous les utilisateurs — quand on demande ce que sait faire Epsilon IA, si elle peut aider en comptabilité, gestion, droit, droit du travail, élevage ou agriculture, imprimer une réponse ou se souvenir d'une discussion",
  intro:
    "En plus d'expliquer l'application, Epsilon IA répond comme un expert aux questions de métier, en s'appuyant sur 129 fiches de savoir tirées des ouvrages de référence (SYSCOHADA révisé, Actes uniformes OHADA, codes du travail, Kotler, Cialdini, PMBOK, Vernimmen, FAO, Mémento de l'agronome…). Elle répond selon le pays de la personne (reconnu par l'indicatif de son numéro), ou selon le pays qu'elle cite.",
  steps: [
    { t: "Les domaines", d: "Comptabilité (écritures SYSCOHADA, TVA, paie, amortissements, régularisations de fin d'année, crédit-bail, devises, clients douteux, états financiers), impôts (TVA, contrôle fiscal, retenues à la source), finance (trésorerie, investissement, lecture du bilan), contrôle de gestion (coût de revient, budget, tableau de bord), droit des affaires OHADA (créer une société, impayés, garanties, entreprise en difficulté, marque OAPI, bail commercial), ressources humaines et administration (recrutement, sanctions, conflits, courrier et archives), gestion de projet (chemin critique, valeur acquise, risques, Scrum), vente et marketing (prix, objections, négociation, Kotler, Cialdini, Porter, réseaux sociaux), stock et logistique, création d'entreprise, crédit et financement, boutique, école (moyennes, rangs, impayés), BTP (dosage du béton, avenants), agriculture et élevage (volailles et leurs maladies, couveuse, aliment, porcs, chèvres, bovins, lapins, escargots, tilapia, silure, qualité de l'eau, riz, manioc, maïs, arachide, plantain, maraîchage, semences, sexe des plantes, greffe, lutte contre les insectes, conservation des récoltes, sol et engrais, calendrier des pluies au Congo)." },
    { t: "Le droit du travail des 24 pays d'Epsilon", d: "Congo, Bénin, Burkina Faso, Cameroun, Côte d'Ivoire, Gabon, Mali, Niger, Sénégal, Tchad, RDC, France, Belgique, Canada (fédéral et Québec), États-Unis, et depuis décembre 2026 Maroc, Tunisie, Algérie, Rwanda, Angola, Afrique du Sud, Madagascar, Brésil, Roumanie et Russie : textes de référence, durée du travail, heures supplémentaires, salaire minimum, congés, licenciement, préavis, recours. Si la question cite plusieurs pays, Epsilon IA les compare (souvent dans un tableau). Les fiches donnent les règles et les numéros d'articles." },
    { t: "Le Code du travail du Congo, mot pour mot", d: "Epsilon IA a dans sa bibliothèque juridique le texte complet du Code du travail congolais (loi n° 45/75 du 15 mars 1975, modifiée par la loi n° 6/96 du 6 mars 1996), article par article (371 articles, de l'article 1 à l'article 264). Pour une question de droit du travail au Congo, ou si on cite un article (« que dit l'article 39 ? »), elle recopie l'article exact entre guillemets, avec son numéro, puis l'explique simplement. Elle rappelle que c'est le texte de 1996 : des décrets, des arrêtés, la convention collective ou une loi plus récente peuvent le compléter. Pour les 23 autres pays, elle donne les règles et les numéros d'articles, sans recopier les textes. Le texte vient d'une copie dactylographiée relue à la main : pour un acte important (licenciement, procès), vérifier sur le Journal officiel." },
    { t: "La façon de répondre", d: "D'abord une explication très simple (comme à un enfant de 5 ans), puis la règle avec sa référence, les étapes numérotées, un exemple chiffré en FCFA, un point de vigilance et une astuce contre l'erreur classique. Elle pose 1 à 3 questions courtes s'il manque des chiffres." },
    { t: "Les tableaux et modèles", d: "Écritures comptables (compte, intitulé, débit, crédit, total), factures (désignation, quantité, prix, total HT, TVA, TTC), budgets, calendriers de vaccins ou de semis, comparaisons entre pays : affichés en vrais tableaux dans la discussion." },
    { t: "Imprimer ou faire un PDF", d: "Sous une réponse avec tableaux ou titres, toucher « 🖨️ Imprimer / PDF ». La fiche sort sur une page A4 à l'en-tête officiel d'Epsilon (logo, dénomination, mentions légales, comme ses factures et bulletins), avec un cadre « Question » et la réponse. La fenêtre d'impression du téléphone propose l'imprimante ou « Enregistrer en PDF »." },
    { t: "La mémoire", d: "Epsilon IA relit les derniers messages de la discussion (jusqu'à 30 jours) et garde un carnet privé des questions d'expert de chaque personne (90 jours). Si la personne revient après un essai ou une erreur, elle reprend là où elles en étaient. Ce carnet n'est visible par personne d'autre, pas même par l'équipe." },
    { t: "Les limites", d: "C'est une réponse automatique. Pour un acte fiscal ou juridique qui engage, faire valider par un expert-comptable, un avocat ou l'Inspection du travail ; pour la santé des animaux, par un vétérinaire. Les taux et montants qui changent chaque année (impôts, cotisations, salaire minimum) sont à vérifier. Pour un souci de compte, de paiement ou de commande, Epsilon IA passe la main à un conseiller." },
  ],
  tips: [
    "Pour l'équipe : dans le journal d'Epsilon IA, les réponses d'expert portent le modèle suivi de « · expert » et les fiches utilisées commencent par « savoir: ».",
    "Le PDG peut ajouter ou remplacer des fiches de savoir dans la table Supabase epsilon_knowledge_base (une fiche avec le même identifiant remplace celle du code).",
  ],
};

export const SITE_BUTTON_SHEET = {
  id: "bouton-epsilon-site",
  icon: "📌",
  title: "Épingler son entreprise sur son site ou sa page Facebook (bouton Epsilon, comme WhatsApp)",
  who: "Dirigeants sur Epsilon Business — quand on demande comment mettre un bouton Epsilon, un lien « Écrivez-nous sur Epsilon » ou son espace client sur un site web ou une page Facebook",
  intro:
    "Comme le bouton WhatsApp, chaque entreprise peut épingler son espace client Epsilon sur son site ou sa page Facebook. Le visiteur appuie : s'il a Epsilon, l'application s'ouvre directement sur la discussion avec l'entreprise ; sinon, une page lui propose de la télécharger, puis la discussion s'ouvre après son inscription.",
  steps: [
    { t: "Où le trouver", d: "Epsilon Business, page d'accueil de l'entreprise, bouton « 📌 Bouton Epsilon pour votre site » (réservé au dirigeant)." },
    { t: "Le bouton à coller sur un site", d: "Copier le code et le donner à la personne qui fait le site : un bouton rond avec le logo Epsilon s'affiche en bas à droite de toutes les pages." },
    { t: "Le lien de la discussion client", d: "…/e/<entreprise>?ecrire=1 : les messages arrivent à l'accueil de l'entreprise, dans l'onglet Clients (au dirigeant tant qu'il n'y a pas d'autres travailleurs). Les clients n'écrivent jamais au numéro personnel du dirigeant." },
    { t: "Le lien de la fiche d'entreprise", d: "…/e/<entreprise> : ouvre la fiche publique avec « Écrire à l'entreprise » et « Appeler le standard ». Le lien …/m/<numéro> ouvre aussi la fiche quand le numéro est celui du créateur d'une entreprise." },
    { t: "Sur Facebook", d: "Modifier le bouton de la page → Nous contacter → coller le lien de la discussion client. Le visiteur ne voit qu'un bouton, jamais le lien." },
  ],
  tips: [
    "Depuis WhatsApp ou Chrome, l'application s'ouvre directement. Depuis le navigateur interne de Facebook, Facebook bloque l'ouverture des applications : le visiteur touche « ⋮ → Ouvrir dans le navigateur », puis le bouton.",
    "Le téléphone du visiteur doit avoir une version récente d'Epsilon pour que l'application s'ouvre directement.",
  ],
};

export const IA_EXPERT_SHEETS = [IA_EXPERT_SHEET, SITE_BUTTON_SHEET];

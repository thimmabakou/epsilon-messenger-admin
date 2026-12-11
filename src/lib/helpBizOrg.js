// Fiches pratiques Epsilon Business : organigramme, rangs, pouvoirs à cocher par poste, courrier et standard.
// Décisions du PDG (novembre 2026). Epsilon IA répond à partir de ces fiches
// (relancer « node scripts/ia-docs.mjs ../epsilon-messenger-admin » dans l'application).

export const BIZ_RANKS_SHEET = {
  id: "biz-organigramme",
  icon: "🗂️",
  title: "Epsilon Business : organigramme, rangs et place de chaque poste",
  who: "Dirigeants et ressources humaines qui construisent l'organigramme (onglet « Organigramme »)",
  intro:
    "Dans Epsilon Business, chaque poste a un rang. Le rang décide de sa place dans l'organigramme, de ce qu'il valide et des onglets qu'il voit. Les services sont des postes « Chef de service … » rattachés à la direction de leur domaine, jamais directement au DG (sauf les services rattachés : audit, juridique, communication, secrétariat de direction, QHSE).",
  steps: [
    { t: "Les rangs", d: "Rang 1 : Directeur général (DG). Rang 2 : Directeur général adjoint (DGA ; il peut y en avoir deux, l'un ou l'autre valide quand le DG est absent). Rang 3 : les directeurs (DAF, DRH, Directeur technique, Directeur commercial…). Rang 4 : le Chef du personnel (SAP, « Chef de service Administration et du personnel ») sous le DRH, et le Directeur technique adjoint (DTA) sous le DT. Rang 5 : les chefs de service et le chef comptable. Rang 6 et plus : comptable, caissier, secrétaires, agents et travailleurs." },
    { t: "Où placer les services", d: "Production et technique (carrière, concassage, broyeur, four, laboratoire, électricité, mécanique, garage, magasin pièces, environnement) → Directeur technique. Personnel, paie, formation → DRH (par le SAP). Comptabilité, trésorerie, caisse, approvisionnement, services généraux → DAF. Ventes, service client, marketing → Directeur commercial. Logistique → sa direction, sinon le DT ou le DAF." },
    { t: "La comptabilité", d: "Dans une entreprise qui a un DAF : DAF → Chef comptable → Comptable et Caissier. Le chef comptable n'est directement sous le DG ou le DGA que dans une petite entreprise sans DAF." },
    { t: "Ajouter un poste", d: "Onglet Organigramme → « ＋ Ajouter un poste ». Choisir le Type de poste (DGA, DTA, Chef du personnel, attaché, secrétaire particulier…) : le logiciel remplit le titre, le rang et le rattachement. Pour un service, laisser « Autre » et choisir dans « Service habituel du domaine » : la liste dépend du domaine de l'entreprise (raffinerie, cimenterie, textile, BTP, logistique…). Un service qui manque s'écrit simplement dans la case Titre." },
    { t: "Services de l'accord d'établissement", d: "Les services déjà définis dans l'accord d'établissement (Paie) apparaissent dans un cadre de l'organigramme : on coche ceux à créer, et on choisit « Rattaché à » (la direction est proposée selon le domaine). Les directions (DG, DRH…) sont décochées. Un service créé dans l'organigramme apparaît aussi dans la Paie." },
    { t: "Lire l'organigramme", d: "Le bouton « Tout voir sur une page » ajuste l'organigramme à la largeur de l'écran ; « Taille normale » l'affiche en grand. Les postes sans subordonnés (à partir de trois sous un même chef) s'empilent en colonne. Touchez un poste : sa fiche (qui l'occupe, ses pouvoirs, à qui il écrit) s'affiche sous l'organigramme." },
  ],
  tips: [
    "Un poste « Chef … » ou qui a des postes sous lui n'est jamais traité comme un travailleur simple.",
    "Il ne faut qu'une seule DRH et une seule DAF : intitulés conseillés « Directeur des ressources humaines (DRH) » et « Directeur administratif et financier (DAF) ».",
    "Valider, signer et cacheter viennent du rang et du circuit des documents, pas des cases « Pouvoirs ». Le cachet est réservé aux directeurs (DG, DGA, directeurs).",
  ],
};

export const BIZ_POWERS_SHEET = {
  id: "biz-pouvoirs",
  icon: "🔑",
  title: "Epsilon Business : quels pouvoirs cocher pour chaque poste",
  who: "Dirigeant qui crée ou modifie un poste (« Modifier le poste » → Pouvoirs)",
  intro:
    "Les cases « Pouvoirs » ouvrent seulement des espaces de travail. Chaque espace n'est ouvert qu'aux postes dont c'est le métier : le DG lui-même ne voit pas la comptabilité, il reçoit les rapports et les états. Règle simple : un directeur ou un adjoint dirige et valide, il ne fait pas le travail des services, donc peu de cases cochées. « Discussions clients » est cochée par défaut : la décocher pour tout poste qui ne répond pas aux clients.",
  steps: [
    { t: "Directeur général adjoint (DGA)", d: "Cocher : Documents internes, Appels (s'il reçoit des appels). Décocher Discussions clients. Pas de Comptabilité, Paie, Caisse ni Facturation (il reçoit les états ; sa validation de la paie passe par le circuit). Équipe, Réglages et Abonnement restent au DG." },
    { t: "Directeur technique (DT) et son adjoint (DTA)", d: "Cocher : Documents internes, Stock (il suit les magasins et reçoit les bilans), Appels si besoin. Décocher Discussions clients. Rien d'autre. Le DT est le chef des chefs de service techniques : leurs documents montent vers lui ; le DTA l'assiste et valide à sa place quand il est absent." },
    { t: "DRH et Chef du personnel (SAP)", d: "Cocher : Documents internes, Équipe (personnel). La Paie se coche si les RH font la paie dans l'entreprise. Le SAP gère dossiers du personnel, contrats, congés, absences, mutations, attestations ; le DRH valide." },
    { t: "DAF, chef comptable, comptable, caissier", d: "Comptabilité (et la paie s'il n'y a pas d'agent de paie) pour le chef comptable et le comptable ; Paie pour l'agent de paie ; Caisse pour le caissier ; Facturation pour qui fait devis et factures. Le DAF reçoit les états et valide." },
    { t: "Attaché de direction (ex. du DGA)", d: "Cocher : Documents internes, Appels. Décocher Discussions clients. Il travaille pour son directeur seul : le courrier passe par lui avant le directeur, il prépare les dossiers et rédige, mais ne valide pas, ne signe pas, n'a pas de cachet et ne remplace pas le directeur absent." },
    { t: "Secrétaire particulier", d: "Cocher : Documents internes, Appels. Décocher Discussions clients. Ne pas cocher « Secrétariat » (réservé au secrétariat général, qui reçoit tout le courrier en premier). Il filtre courrier et appels, tient l'agenda et accueille les visiteurs de son directeur ; il rédige mais ne publie, ne signe ni ne cachette." },
    { t: "Chefs de service et magasiniers", d: "Chef de service : Documents internes, et Stock s'il demande des sorties de magasin. Magasinier : Stock. Service client : Discussions clients, Appels, Commandes et colis." },
    { t: "Travailleur simple", d: "Aucune case. Il voit seulement Accueil, Courrier, Standard et Exetat." },
  ],
  tips: ["« Payer l'abonnement Epsilon » et « Réglages de l'entreprise » : en général le DG seul, ou la personne qu'il désigne."],
};

export const BIZ_MAIL_SHEET = {
  id: "biz-courrier-standard",
  icon: "📨",
  title: "Epsilon Business : courrier des travailleurs, standard et onglets visibles",
  who: "Travailleurs, secrétariats, attachés et directeurs d'une entreprise abonnée",
  intro:
    "Un travailleur simple (sans poste, ou poste sans aucun pouvoir) ne voit que Accueil, Courrier, Standard et Exetat. L'onglet Équipe est réservé à la direction, aux chefs de service et aux petits postes de la direction (secrétariat, attachés, secrétaires particuliers, standard).",
  steps: [
    { t: "Écrire à la direction", d: "Onglet Courrier → « Écrire à une direction ». Le travailleur choisit la NATURE du courrier (obligatoire) : réclamation sur le salaire, avance sur salaire, demande de congé, repos médical (certificat à remettre au secrétariat), avancement ou promotion, attestation de travail, autre demande. Sans nature, le message « Choisissez la nature de votre courrier » s'affiche et rien ne part." },
    { t: "Où va le courrier", d: "Epsilon trouve seul la direction : salaire et avance → la Paie (sinon la Comptabilité) ; congé, repos médical, promotion, attestation → la DRH ; autre → la DG. Le courrier passe d'abord par le secrétariat, puis par l'attaché ou le secrétaire particulier s'il existe." },
    { t: "La boîte de réception", d: "Chez celui qui reçoit, les courriers sont classés par nature avec leur nombre (ex. « Réclamation sur le salaire · 5 »), sans avoir à les ouvrir. La nature n'est pas écrite sur le courrier lui-même (il peut être imprimé). On ouvre, on accuse réception, on fait suivre." },
    { t: "Le standard", d: "Un travailleur ne voit au Standard que l'accueil : standard, secrétariats, attachés, service client. Ce sont eux qui transfèrent l'appel au bon responsable (ex. chef du personnel). Un DG, DGA ou directeur peut cocher dans son Standard « Recevoir directement les appels des travailleurs »." },
  ],
  tips: [
    "Un travailleur qui quitte l'entreprise (démission, licenciement) perd tout accès ; s'il veut écrire, il passe par « Écrire à l'entreprise », comme un client.",
    "Prévu (pas encore disponible) : registre du personnel tenu par les RH, bulletins de paie et notes d'information envoyés à chaque travailleur, représentants des travailleurs (délégués et syndicat).",
  ],
};

export const BIZ_ORG_SHEETS = [BIZ_RANKS_SHEET, BIZ_POWERS_SHEET, BIZ_MAIL_SHEET];

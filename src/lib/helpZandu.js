// Fiches pratiques : ZANDU RETRAITE et CONGO SERVICES COMPANY (source : dossier institutionnel du 21/12/2026).
// ZANDU RETRAITE est un PROJET, pas encore un service ouvert : à mettre à jour ici dès qu'une autorisation, un
// partenariat ou une ouverture est officiel, puis relancer « node scripts/ia-docs.mjs » dans l'application.
// L'introduction porte l'essentiel : en mode expert, Epsilon IA ne lit que le début de chaque fiche.

export const ZANDU_RETRAITE_SHEET = {
  id: "zandu-retraite",
  icon: "👵🏾",
  title: "Zandu Retraite : préparer sa retraite quand on est commerçant ou travailleur indépendant (projet)",
  who: "Commerçants des marchés domaniaux, vendeurs ambulants, artisans, chauffeurs, agriculteurs, petits entrepreneurs — quand on parle de Zandu Retraite, de la carte d'épargne retraite, de la retraite ou de la pension des travailleurs du secteur informel",
  intro:
    "Zandu Retraite est un PROJET de CONGO SERVICES COMPANY (C.S.C. SARL). Il n'est pas encore ouvert : aucune inscription et aucun versement ne sont possibles pour le moment, et il faut d'abord les autorisations et les accords nécessaires. Son but : informer les commerçants des marchés et les travailleurs indépendants du secteur informel, femmes et hommes, sur la protection sociale, les aider dans leurs démarches et les orienter vers les bons organismes pour préparer leur retraite. Zandu Retraite ne remplace pas la CNSS, ni une banque, ni une assurance : s'inscrire ne donnera pas automatiquement une affiliation à la CNSS ni un droit à une pension. C.S.C. ne garde pas l'argent des travailleurs : les versements iront directement aux organismes habilités. Si quelqu'un demande de l'argent aujourd'hui au nom de Zandu Retraite, il ne faut pas payer et il faut prévenir le Service client.",
  steps: [
    { t: "Où cela doit commencer", d: "Un essai (phase pilote) de 6 mois est proposé au marché domanial Total A, à Bacongo (Brazzaville). La date n'est pas fixée : elle dépend des autorisations. L'extension à d'autres marchés de Brazzaville, puis à Pointe-Noire et aux autres départements, sera étudiée seulement après le bilan de l'essai." },
    { t: "Le parcours prévu", d: "Présentation du programme, information sur les conditions et les frais éventuels, identification volontaire, étude des besoins, orientation vers la CNSS, une banque, un assureur ou une administration, aide aux démarches, suivi, puis traitement des réclamations. Tout est volontaire." },
    { t: "Les outils prévus", d: "Une fiche individuelle, une carte de pointage numérique (pour suivre les démarches ; ce n'est ni une carte de la CNSS ni un moyen de paiement), une carte d'épargne de retraite (un support d'information ; ce n'est ni un compte bancaire ni une garantie de pension), un relevé périodique et une plateforme de suivi." },
    { t: "L'argent", d: "Des versements par jour, par semaine ou par mois, selon les moyens de chacun, sont envisagés auprès des organismes habilités. Aucun montant ni aucun taux n'est fixé pour l'instant. Les cotisations CNSS, l'épargne, les primes d'assurance et les frais de service resteront séparés. Un agent n'a pas le droit d'encaisser lui-même l'argent ni de promettre une pension." },
    { t: "Zandu Assistance Mutuelle", d: "C'est un volet d'entraide sociale distinct, seulement envisagé : ses règles et ses prestations ne sont pas encore définies." },
    { t: "Les données personnelles", d: "Seules les informations nécessaires seront demandées, et rien ne sera partagé avec un organisme sans base légale et autorisation." },
  ],
  tips: [
    "Pour une question sur ses droits, ses cotisations ou sa pension aujourd'hui : s'adresser directement à la CNSS.",
    "Ne citer aucun partenaire comme acquis : aucun accord avec la CNSS, une banque ou une assurance n'est annoncé.",
    "Contact de CONGO SERVICES COMPANY : 06 622 39 87.",
  ],
  problems: [
    { q: "Comment m'inscrire à Zandu Retraite ?", a: "Les inscriptions ne sont pas ouvertes. L'essai proposé au marché Total A dépend encore des autorisations." },
    { q: "Combien vais-je toucher à la retraite ?", a: "Zandu Retraite ne fixe et ne garantit aucune pension : c'est la CNSS, la banque ou l'assureur qui calcule, chacun selon ses règles." },
  ],
};

export const CSC_SHEET = {
  id: "congo-services-company",
  icon: "🏢",
  title: "CONGO SERVICES COMPANY (CSC) et Zandu Startup : qui sont-ils ?",
  who: "Tous les utilisateurs — quand on demande ce qu'est CSC, Congo Services Company, Zandu, Zandu Startup, ou leur lien avec Epsilon",
  intro:
    "CONGO SERVICES COMPANY SARL (sigle CSC) est une société congolaise dont le gérant est M. Samuel MABAKOU. Zandu Startup est son nom commercial et son projet : relier entre eux les marchés du Congo pour vendre, acheter et livrer d'une ville à l'autre. Epsilon est présentée comme un produit de Zandu Startup.",
  steps: [
    { t: "Ce que le projet Zandu prévoit", d: "Moderniser et relier les marchés domaniaux (Brazzaville, Pointe-Noire, Dolisie, Ouesso, Oyo…), le Wi-Fi public dans les marchés et les jardins publics, la vente en ligne avec livraison, le marketing en ligne, et Zandu Retraite. Ce sont des projets : ils ne sont pas tous ouverts." },
    { t: "Où se trouve CSC", d: "Croisement de l'avenue de la Gare routière et de l'avenue Matsoua, 1er étage du bâtiment administratif du marché Total A, Bacongo, Brazzaville." },
    { t: "Joindre CSC", d: "Téléphone : 06 622 39 87. Pour une question sur l'application Epsilon, écrire plutôt au « Service client Epsilon », épinglé en premier dans les discussions." },
  ],
};

export const ZANDU_SHEETS = [ZANDU_RETRAITE_SHEET, CSC_SHEET];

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
    { t: "Ce que le projet Zandu prévoit", d: "Moderniser et relier les marchés domaniaux (Brazzaville, Pointe-Noire, Dolisie, Ouesso, Oyo…), le Wi-Fi public dans les marchés et les jardins publics, la vente en ligne avec livraison, le marketing en ligne, et Zandu Retraite. Ce sont des projets : ils ne sont pas tous ouverts. Le détail est dans la fiche « Programme national des marchés domaniaux connectés du Congo »." },
    { t: "Où se trouve CSC", d: "Croisement de l'avenue de la Gare routière et de l'avenue Matsoua, 1er étage du bâtiment administratif du marché Total A, Bacongo, Brazzaville." },
    { t: "Organigramme du site de CSC", d: "Il se modifie sur le site de CSC, page « La société », bouton « Gérer l'organigramme », avec un code secret. Code oublié : seul le PDG peut l'afficher ou le changer, dans le site administrateur (fichier SQL 230)." },
    { t: "Joindre Epsilon", d: "D'abord le « Service client Epsilon », épinglé en premier dans les discussions. Si l'application ne s'ouvre pas : téléphone 06 465 70 29 ou WhatsApp 05 56 07 831. Ces contacts et l'adresse sont aussi sur la page d'accueil et dans le centre d'aide du site d'Epsilon." },
    { t: "Joindre CSC", d: "Téléphone : 06 622 39 87 ou 05 638 87 99. Fixe : 22 260 32 01. WhatsApp : 06 841 51 42. E-mail : cscprojetcontact@gmail.com. Adresse postale : B.P. 811, Brazzaville. Site internet : www.zandu-startup.cg, encore en développement (pas encore ouvert). Pour une question sur l'application Epsilon, écrire plutôt au « Service client Epsilon », épinglé en premier dans les discussions." },
  ],
};

// Source : livre blanc institutionnel de décembre 2026. Tout est au stade de PROJET soumis aux autorités.
export const PROGRAMME_SHEET = {
  id: "zandu-programme",
  icon: "🏪",
  title: "Programme national des marchés domaniaux connectés du Congo (projet Zandu) : les 13 composantes",
  who: "Tous les utilisateurs — quand on parle du programme Zandu, des marchés connectés, de Zandu WiFi, des téléphones publics, du Marché virtuel du Congo, de CMD.TV, de SYNACOM, de la diaspora, de DGM ou de l'inclusion financière",
  intro:
    "Le Programme national des marchés domaniaux connectés du Congo est un PROJET privé de CONGO SERVICES COMPANY SARL (Zandu Startup), présenté aux autorités dans un livre blanc de décembre 2026. Son but : moderniser les marchés du Congo grâce au numérique (Internet, vente en ligne, communication, gestion, paiements, orientation vers les services financiers et sociaux). Ce n'est pas un programme de l'État, et aucune autorisation, aucun financement ni aucun partenariat n'est annoncé. Les 13 composantes prévues, de A à M : A Interconnexion des marchés ; B Zandu WiFi ; C Téléphones publics ; D Marché virtuel du Congo ; E Zandu Retraite ; F Diaspora – Retraite, Retour au pays ; G Retraite complémentaire ; H Assistance Mutuelle ; I CMD.TV ; J Radio WiFi – Mégaphone (SYNACOM) ; K Epsilon Messenger ; L DGM – Digitalisation et Gestion des Marchés ; M IFB – Inclusion Financière et Bancarisation. Epsilon Messenger est déjà ouverte à tous ; les autres composantes sont des projets, qui dépendent des études, des autorisations et des financements.",
  steps: [
    { t: "Se connecter et téléphoner (A, B, C)", d: "Interconnexion : relier peu à peu les marchés entre eux. Zandu WiFi : un accès Internet public prépayé dans les marchés et, si possible, les jardins publics. Téléphones publics : des postes payés à l'usage. Aucun tarif n'est fixé." },
    { t: "Vendre et acheter (D)", d: "Marché virtuel du Congo : présenter et vendre les produits locaux sur place, à distance et, selon la livraison, à l'étranger. En attendant, un commerçant peut déjà ouvrir sa boutique dans Epsilon Market." },
    { t: "Retraite et entraide (E, F, G, H)", d: "Zandu Retraite pour les commerçants des marchés et les travailleurs indépendants du secteur informel (voir la fiche « Zandu Retraite ») ; un volet séparé pour la diaspora (information, retour au pays) ; une retraite complémentaire et une assistance mutuelle, seulement à l'étude. Tout ce qui est réglementé sera confié à des organismes habilités." },
    { t: "Informer et communiquer (I, J, K)", d: "CMD.TV (Congo Marchés Domaniaux Télévision) : reportages et émissions sur les marchés, « La voix digitale des marchés du Congo ». SYNACOM : des haut-parleurs reliés en WiFi pour les annonces dans les marchés. Epsilon Messenger : messagerie, appels, fichiers et groupes. CMD.TV et Epsilon TV sont deux choses différentes." },
    { t: "Gérer les marchés et accéder à la banque (L, M)", d: "DGM : des outils pour aider les responsables des marchés (emplacements, archives, rapports), sans remplacer les autorités. IFB : informer et orienter les commerçants vers les banques et établissements habilités. DGM et IFB ne doivent pas être confondus." },
    { t: "Où et quand", d: "Un essai du programme est proposé aux marchés Total A, Total B et Total C à Brazzaville. Pour Zandu Retraite, l'essai proposé commence au marché Total A. Aucune date n'est fixée. L'extension à Pointe-Noire et aux autres départements sera étudiée après l'évaluation." },
    { t: "Les paiements prévus", d: "D'abord Mobile Money (MTN MoMo et Airtel Money), puis le code QR, puis la carte Visa ; les tickets prépayés seulement en secours. Ces moyens concernent les futurs services du programme." },
  ],
  tips: [
    "Personne ne doit payer aujourd'hui pour une inscription, un emplacement ou un emploi au nom de ce programme : si on demande de l'argent, ne pas payer et prévenir le Service client.",
    "Ne citer aucune administration, banque ou opérateur comme partenaire : aucun accord n'est annoncé.",
    "Contact de CONGO SERVICES COMPANY : 06 622 39 87.",
  ],
  problems: [
    { q: "Le WiFi de Zandu marche-t-il déjà dans mon marché ?", a: "Non annoncé à ce jour : c'est un projet, avec un essai proposé aux marchés Total A, B et C de Brazzaville." },
    { q: "Est-ce un programme du Gouvernement ?", a: "Non. C'est une initiative privée de CONGO SERVICES COMPANY, présentée aux autorités pour avis." },
  ],
};

export const ZANDU_SHEETS = [ZANDU_RETRAITE_SHEET, PROGRAMME_SHEET, CSC_SHEET];

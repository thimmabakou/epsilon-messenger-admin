// Fiche pratique : Redac.cg, le logiciel d'écriture d'Epsilon Business.
// L'introduction porte l'essentiel : en mode expert, Epsilon IA ne lit que le début de chaque fiche.
export const REDAC_SHEETS = [{
  id: "redac-guide",
  icon: "📝",
  title: "Redac.cg : écrire une lettre, un CV, un rapport, avec tableaux et couleurs",
  who: "Tout le monde, même sans entreprise : Paramètres → « Redac.cg » (travaux personnels), ou l'onglet « Redac.cg » d'une entreprise. En mode Expert",
  intro:
    "Cette fiche décrit la version pro, ou mode Expert (traitement de texte), la seule dans une entreprise ; pour le mode Débutant, voir la fiche « Exetat et Redac.cg faciles ». Redac.cg sert à écrire un document propre sans connaître Word : page vierge ou modèle, titres, listes, images, formes, tableaux, signature. Couleur de l'écriture : bouton « A » souligné de rouge. Couleurs d'un tableau : toucher une case, choisir « La case », « La ligne », « La colonne » ou « Tout le tableau », puis « Fond » ou « Écriture », puis une couleur. Un tableau d'Exetat est mis tout seul à la largeur de la page et reste lisible.",
  steps: [
    { t: "Créer un document", d: "Redac.cg → choisir « Expert » en haut → « Page vierge » ou un modèle (CV, lettre administrative, note de service, attestation, demande, compte rendu, contrat, rapport). Tout s'enregistre tout seul." },
    { t: "Changer la couleur de l'écriture", d: "Toucher « A » (souligné de rouge) dans la petite barre, puis une couleur. Si un mot est choisi (appui long dessus), seul ce mot change ; sinon, tout le paragraphe où se trouve le curseur change." },
    { t: "Mettre un tableau d'Exetat", d: "Placer le curseur là où le tableau doit venir → « Tableau » → toucher le classeur → choisir la feuille s'il y en a plusieurs → toucher les colonnes dont on ne veut pas (elles sont barrées) → « Insérer ». S'il y a trop de colonnes pour une page, Redac.cg coupe le tableau en plusieurs, l'un sous l'autre, et répète la 1re colonne. « Nouveau tableau simple » donne un tableau vide de 3 colonnes et 3 lignes." },
    { t: "Colorer un tableau", d: "Toucher une case du tableau : une barre bleue apparaît. Choisir quoi colorer (La case, La ligne, La colonne, Tout le tableau : ce qui est entouré en rouge), puis « Fond » ou « Écriture », puis la couleur. Quand on change le fond, le texte devient foncé ou blanc tout seul pour rester lisible." },
    { t: "Ajouter ou enlever une ligne, une colonne", d: "Toucher une case → dans la barre bleue : Ajouter une ligne (en dessous), Ajouter une colonne (à droite), Enlever la ligne, Enlever la colonne, Effacer le tableau." },
    { t: "Se tromper n'est pas grave", d: "La flèche « Annuler », en haut, défait aussi les couleurs, les lignes ajoutées et un tableau effacé. La flèche à côté rétablit." },
    { t: "Voir plus grand, imprimer", d: "« − » et « + » à la fin de la petite barre rétrécissent ou agrandissent la page à l'écran seulement. L'imprimante, en haut, donne le PDF ou l'impression sur feuille A4. Téléphone couché : le haut coulisse avec la page." },
  ],
  tips: ["Pour un tableau de plus de 8 colonnes, garder seulement les colonnes utiles : la page est plus claire.", "Dans un CV, la colonne de droite est étroite : préférer une page vierge pour un grand tableau."],
  problems: [
    { q: "« Mon tableau venu d'Exetat est blanc, illisible, ou il dépasse de la page. »", a: "Corrigé fin décembre 2026 : fermer puis rouvrir Epsilon, puis rouvrir le document. Redac.cg répare tout seul les tableaux déjà posés (texte foncé, largeur de la page, plus dans un titre)." },
    { q: "« La barre pour colorer le tableau n'apparaît pas. »", a: "Toucher l'intérieur d'une case. Si une forme est choisie (cadre avec des ronds), toucher « Terminé » d'abord." },
    { q: "« Mon texte coloré ne change qu'en partie. »", a: "Une partie seulement était choisie. Toucher le paragraphe sans rien choisir, puis « A » et la couleur : tout le paragraphe change." },
  ],
}, {
  id: "facile-guide",
  icon: "🌱",
  title: "Exetat et Redac.cg faciles : pour tout le monde, Débutant ou Expert",
  who: "Tout le monde, avec ou sans entreprise, sur téléphone, tablette ou ordinateur. Gratuit",
  intro:
    "Exetat (tableaux) et Redac.cg (lettres, affiches, présentations) sont ouverts à tous. Où : Paramètres → « Exetat » ou « Redac.cg ». Dans une entreprise (Epsilon Business), les onglets « Exetat » et « Redac.cg » ont seulement la version pro (Expert) : ni Débutant, ni enfants. En haut, on choisit « Débutant » (gros boutons, on est guidé) ou « Expert » (toutes les fonctions). Le choix reste jusqu'à ce que la personne le change, et on passe de l'un à l'autre avec le même tableau. Tout s'enregistre tout seul, même sans connexion.",
  steps: [
    { t: "Exetat Débutant : créer un tableau", d: "Toucher ce qu'on veut noter (Mes ventes, Mes dépenses, Une facture, Notes d'élèves, Mon stock, Les présences, Emploi du temps, Autre chose) → garder ou enlever des colonnes → « Créer mon tableau ». Avec « Faire les calculs tout seul » coché, le total, le reste ou la moyenne sont déjà là." },
    { t: "Exetat Débutant : écrire", d: "Toucher une case, écrire, touche Entrée : on passe à la case suivante ; à la fin de la dernière ligne, une nouvelle ligne arrive. « Ajouter une ligne » en bas, le « + » à droite pour une colonne. Toucher un titre pour changer la colonne, la ranger dans l'ordre, l'élargir ou l'effacer. Toucher un numéro de ligne pour ajouter ou effacer une ligne." },
    { t: "Exetat Débutant : calculer sans formule", d: "« Calculer » → choisir (additionner, multiplier, ce qui reste, moyenne, pourcentage, si… alors, plus grand, plus petit) → toucher les colonnes → le résultat s'affiche avant de valider. Exetat écrit la vraie formule : elle se voit en Expert et dans le fichier Excel." },
    { t: "Exetat Débutant : rendre beau, réunir, colorer, ajouter", d: "« Rendre beau » : 6 styles. « Réunir » ou « Colorer » : glisser le doigt sur les cases, puis Réunir, Séparer, Colorer, En gras, Centrer. « Ajouter » : graphique, photo, forme, dessin, colonne. L'imprimante, en haut : imprimer, PDF ou fichier Excel." },
    { t: "Redac.cg Débutant : créer", d: "Toucher un modèle : Ma présentation, Affiche, Lettre, CV, Carte de visite, Invitation, Dépliant, Diplôme d'honneur, Menu de restaurant, Livret, ou « Page vide » (8 tailles)." },
    { t: "Redac.cg Débutant : modifier", d: "Toucher un élément et le glisser où l'on veut. Le rond du coin agrandit, le rond du haut tourne. En bas : Texte, Photo, Forme, Dessins, Tableau (d'Exetat ou neuf), Graphique, Quiz, Fond. « Rendre beau » change toutes les couleurs d'un coup. La flèche du haut annule." },
    { t: "Présenter, avec le téléphone comme télécommande", d: "« Présenter » → « Sur cet écran » : toucher à droite pour avancer, à gauche pour reculer. Télécommande : ouvrir la même présentation sur l'ordinateur avec le même compte et toucher « Présenter », puis sur le téléphone « Présenter » → « Ce téléphone devient la télécommande »." },
    { t: "Imprimer et partager", d: "L'imprimante, en haut : Imprimer, Fichier PDF, Image de cette page, PowerPoint, Word, Livret à plier (à partir de 4 pages), Faire une copie." },
  ],
  tips: ["Sans connexion, « Gardé dans ce téléphone » s'affiche : le travail part dans le compte dès que la connexion revient.", "En Expert, la page libre a en plus « Précis » : position, taille et angle en chiffres."],
  problems: [
    { q: "« Exetat et Redac.cg ont disparu de la page d'Epsilon Business. »", a: "C'est voulu : la page d'Epsilon Business est réservée aux entreprises. Les logiciels personnels sont dans Paramètres → « Exetat » et « Redac.cg », avec les mêmes travaux." },
    { q: "« Dans mon entreprise, je ne vois pas le mode Débutant ni Redac.cg pour enfants. »", a: "C'est voulu : l'espace d'une entreprise garde la version pro. Pour le mode Débutant et les enfants : Paramètres → « Exetat » ou « Redac.cg ». Les pages libres faites dans l'entreprise restent dans l'entreprise ; les pages personnelles restent dans les Paramètres." },
    { q: "« Je ne trouve plus mes formules et mes onglets dans Exetat. »", a: "Vous êtes en Débutant. Toucher « Expert » en haut du tableau ou de l'accueil : tout revient, avec le même tableau." },
    { q: "« Je ne retrouve pas mon travail sur mon autre appareil. »", a: "Rouvrir Exetat ou Redac.cg avec la connexion sur le premier appareil : ce qui était gardé dans le téléphone part dans le compte. Il faut le même compte Epsilon sur les deux." },
    { q: "« Mon tableau d'entreprise n'est pas dans l'Exetat des Paramètres. »", a: "Normal : dans les Paramètres, ce sont les tableaux personnels. Les tableaux de l'entreprise restent dans l'espace de l'entreprise, onglet Exetat." },
    { q: "« Peut-on demander un tableau en parlant ? »", a: "Pas encore. Ce sera pour les formules payantes. Pour l'instant, tout se fait avec les boutons." },
  ],
}, {
  id: "redac-enfants",
  icon: "🧒",
  title: "Redac.cg pour enfants : exercices de maternelle, coloriages, bandes dessinées, livres, clavier",
  who: "Les enfants, les parents et les écoles, sur téléphone, tablette ou ordinateur. Gratuit",
  intro:
    "Chemin : Paramètres → « Redac.cg » → carte bleue « Redac.cg pour enfants ». Trois grands boutons : « Mes exercices » (27 sortes : compter, entourer ce qui se ressemble, relier, ranger, calculer, tracer), « Je colorie » (avec le doigt) et « J'apprends à taper ». Plus bas : bandes dessinées, histoires, abécédaire, journal de classe. Partout, l'enfant a une gomme : il fait, gomme, recommence autant qu'il veut. L'école peut inscrire les prénoms de la classe et suivre les résultats.",
  steps: [
    { t: "Faire un exercice", d: "« Mes exercices » → toucher son prénom → choisir l'âge : Petits (3-4 ans), Moyens (5 ans) ou Grands (6-7 ans) → toucher un exercice. Il y en a 6 à la suite, différents à chaque fois. Quand l'enfant a fini, il touche « Vérifier ». À la fin : 1 à 3 étoiles." },
    { t: "Répondre avec le doigt", d: "Entourer : faire le tour du dessin, ou le toucher. Relier : tirer un trait d'un point à l'autre, ou toucher l'un puis l'autre. Ranger : glisser le dessin dans la boîte. Colorier : choisir la couleur, puis toucher. Compter : toucher le nombre. Calculer : écrire avec les chiffres du bas. Tracer : repasser sur le trait gris." },
    { t: "Gommer et recommencer", d: "« Gomme », puis frotter ce qu'on veut enlever. « Annuler » enlève la dernière chose. « Tout effacer » remet l'exercice à neuf. Si la réponse est fausse, rien n'est perdu : on gomme et on revérifie. Après 3 essais, Redac.cg montre la réponse et le bouton « Passer » apparaît." },
    { t: "Colorier un dessin", d: "« Je colorie » → choisir un personnage, un animal, un objet ou un décor. « Seau » : toucher un morceau du dessin, il se remplit. « Crayon » : colorier avec le doigt ; « Sans dépasser » garde la couleur dans les traits. « Gomme » : frotter pour enlever un peu, toucher un morceau pour l'effacer en entier. Deux doigts agrandissent la page. Tout s'enregistre dans « Mes livres et mes dessins »." },
    { t: "Colorier un livre entier", d: "Toucher une bande dessinée ou une histoire → « Version à colorier ». Les flèches passent d'une page à l'autre. « Changer le dessin » ouvre la page pour déplacer les personnages ou écrire." },
    { t: "Imprimer des exercices sur papier", d: "Dans un exercice : l'imprimante, en haut (les mêmes exercices, deux par page). Pour toute la classe : « Mes exercices », en bas → « Imprimer un cahier d'exercices » → choisir les sujets → « Préparer le cahier » → l'imprimante : Imprimer ou Fichier PDF. Toucher un exercice du cahier puis « Un autre exercice » le remplace." },
    { t: "Pour une classe", d: "« Ma classe » (dans « Mes exercices » ou « J'apprends à taper ») → « Ajouter des élèves » (un prénom par ligne, 80 par classe) → chaque élève touche son prénom avant de commencer. Le tableau des résultats s'y trouve, et « Mettre les résultats dans Exetat » en fait un tableau. À partir de 12 étoiles : « Faire mon diplôme »." },
    { t: "Faire un livre ou une bande dessinée", d: "Toucher un modèle : 10 bandes dessinées et 3 histoires déjà dessinées, ou « Ma bande dessinée » et « Mon livre d'histoires » pour inventer. Toucher une bulle pour écrire, « Suivant » passe à la bulle d'après. Toucher un personnage pour changer son visage, son geste ou ses habits. « + » ajoute une page. « Lire », en haut, ouvre le livre en grand. L'imprimante propose « Imprimer en livret à plier »." },
    { t: "Apprendre à taper", d: "« J'apprends à taper » → toucher son prénom → une leçon : lettres, syllabes, mots avec une image, phrases, un livre entier, taper vite. Sur ordinateur, le clavier dessiné montre la touche et le doigt (AZERTY ou QWERTY). L'enseignant peut donner son propre texte : « Ma classe » → « Donner mon propre texte à taper »." },
  ],
  tips: ["Un seul compte Epsilon suffit pour toute la classe : celui de l'enseignant.", "N'écrire que les prénoms des élèves : c'est suffisant pour suivre les résultats.", "Le bouton jaune avec un haut-parleur lit la consigne à voix haute, sur les appareils qui savent parler (navigateur, ordinateur).", "Pour un vrai livre : « Imprimer en livret à plier », recto verso, retourner sur le petit côté."],
  problems: [
    { q: "« Mon enfant a entouré, mais c'est compté faux. »", a: "Le trait doit faire le tour du dessin en passant autour de son milieu. Le plus simple : gommer, puis toucher le dessin, le rond se fait tout seul." },
    { q: "« Quand je remplis, la couleur part partout. »", a: "On a touché le fond de la page. Toucher « Annuler » (la flèche en haut), puis bien viser l'intérieur du morceau ; « Loupe » agrandit." },
    { q: "« Le coloriage ne s'enregistre pas. »", a: "Il s'enregistre tout seul une à deux secondes après chaque couleur. Sans connexion, il est gardé dans le téléphone et part dans le compte ensuite." },
    { q: "« Le texte est trop petit dans la bulle. »", a: "Agrandir la bulle : toucher la bulle, fermer l'écriture avec ✓, puis tirer un rond rose. « A+ » agrandit aussi, tant qu'il y a de la place." },
    { q: "« Une lettre est rouge et la leçon de clavier n'avance plus. »", a: "La lettre tapée n'est pas la bonne : l'effacer et recommencer. Attention aux accents et, dans les phrases, aux majuscules." },
    { q: "« Le livre à plier n'est pas dans l'ordre. »", a: "Dans la fenêtre d'impression, choisir recto verso avec « retourner sur le petit côté » (bord court) et le format A4 couché." },
  ],
}];

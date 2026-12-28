// Fiche pratique : Redac.cg, le logiciel d'écriture d'Epsilon Business.
// L'introduction porte l'essentiel : en mode expert, Epsilon IA ne lit que le début de chaque fiche.
export const REDAC_SHEETS = [{
  id: "redac-guide",
  icon: "📝",
  title: "Redac.cg : écrire une lettre, un CV, un rapport, avec tableaux et couleurs",
  who: "Tout le monde, même sans entreprise : Paramètres → « Redac.cg », ou Epsilon Business → « Redac.cg ». En mode Expert",
  intro:
    "Cette fiche décrit le mode Expert (traitement de texte) ; pour le mode Débutant, voir la fiche « Exetat et Redac.cg faciles ». Redac.cg sert à écrire un document propre sans connaître Word : page vierge ou modèle, titres, listes, images, formes, tableaux, signature. Couleur de l'écriture : bouton « A » souligné de rouge. Couleurs d'un tableau : toucher une case, choisir « La case », « La ligne », « La colonne » ou « Tout le tableau », puis « Fond » ou « Écriture », puis une couleur. Un tableau d'Exetat est mis tout seul à la largeur de la page et reste lisible.",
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
    "Exetat (tableaux) et Redac.cg (lettres, affiches, présentations) sont ouverts à tous. Où : Paramètres → « Exetat » ou « Redac.cg » ; ou Epsilon Business → les deux grandes cartes, sous « Créer mon entreprise ». En haut, on choisit « Débutant » (gros boutons, on est guidé) ou « Expert » (toutes les fonctions). Le choix reste jusqu'à ce que la personne le change, et on passe de l'un à l'autre avec le même tableau. Tout s'enregistre tout seul, même sans connexion.",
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
    { q: "« Je ne trouve plus mes formules et mes onglets dans Exetat. »", a: "Vous êtes en Débutant. Toucher « Expert » en haut du tableau ou de l'accueil : tout revient, avec le même tableau." },
    { q: "« Je ne retrouve pas mon travail sur mon autre appareil. »", a: "Rouvrir Exetat ou Redac.cg avec la connexion sur le premier appareil : ce qui était gardé dans le téléphone part dans le compte. Il faut le même compte Epsilon sur les deux." },
    { q: "« Mon tableau d'entreprise n'est pas dans l'Exetat des Paramètres. »", a: "Normal : dans les Paramètres, ce sont les tableaux personnels. Les tableaux de l'entreprise restent dans l'espace de l'entreprise, onglet Exetat." },
    { q: "« Peut-on demander un tableau en parlant ? »", a: "Pas encore. Ce sera pour les formules payantes. Pour l'instant, tout se fait avec les boutons." },
  ],
}, {
  id: "redac-enfants",
  icon: "🧒",
  title: "Redac.cg pour enfants : bandes dessinées, livres, coloriages, apprendre à taper",
  who: "Les enfants, les parents et les écoles, sur téléphone, tablette ou ordinateur. Gratuit",
  intro:
    "« Redac.cg pour enfants » est un espace à part dans Redac.cg : Paramètres (ou Epsilon Business) → « Redac.cg » → carte bleue « Redac.cg pour enfants ». L'enfant y fait des livres entiers (bandes dessinées, histoires, abécédaire, imagier, nombres, coloriages), un journal de classe, un exposé, des cartes, et il apprend à taper au clavier. Les écoles peuvent inscrire les prénoms de la classe et suivre les résultats.",
  steps: [
    { t: "Faire un livre", d: "Toucher un modèle : 10 bandes dessinées et 3 livres d'histoires déjà dessinés, ou « Ma bande dessinée » et « Mon livre d'histoires » pour inventer. Puis choisir : Lire le livre, Changer l'histoire, J'écris les bulles moi-même (bulles vides), Version à colorier." },
    { t: "Écrire dans les bulles", d: "Toucher une bulle, écrire en bas : le texte se met à la bonne taille tout seul. « Suivant » passe à la bulle d'après, puis à la page d'après. Le bouton « Écrire ici » va à la première bulle vide." },
    { t: "Changer les personnages", d: "Toucher un personnage → Visage (content, rire, triste, surpris, fâché, réfléchit, dort), Geste (salue, court, bras en l'air…), Habits (couleurs et peau), Changer, Retourner. « Dessins » en ajoute : personnages, animaux, nature, objets, maisons et voyages." },
    { t: "Changer le décor, ajouter une page", d: "Toucher une case de la page → Décor (20 décors) ou Ma photo. Le « + » à côté des petites pages ajoute une page de 1 à 6 cases, une page d'histoire, un chapitre, une couverture ou une page de fin. La roue copie, déplace ou efface la page. Les numéros se mettent à jour tout seuls." },
    { t: "Lire et imprimer le livre", d: "« Lire », en haut : le livre s'ouvre en grand (deux pages côte à côte sur ordinateur). L'imprimante : Imprimer, « Imprimer en livret à plier » (recto verso, retourner sur le petit côté, plier, agrafer), PDF, Version à colorier." },
    { t: "Apprendre à taper", d: "« J'apprends à taper » → toucher son prénom → une leçon : 1. lettres, 2. syllabes, 3. mots avec une image, 4. phrases, 5. écrire un livre entier, 6. taper vite. Sur ordinateur, le clavier dessiné montre la touche et le doigt (AZERTY ou QWERTY). À la fin : 1 à 3 étoiles, mots par minute et réussite. À partir de 12 étoiles : « Faire mon diplôme »." },
    { t: "Pour une classe", d: "« Ma classe » → « Ajouter des élèves » (un prénom par ligne, 80 par classe) → chaque élève touche son prénom avant d'écrire. Le tableau des résultats s'y trouve, et « Mettre les résultats dans Exetat » en fait un tableau. « Donner mon propre texte à taper » : une dictée ou une leçon de l'enseignant. On peut créer plusieurs classes." },
  ],
  tips: ["Un seul compte Epsilon suffit pour toute la classe : celui de l'enseignant.", "N'écrire que les prénoms des élèves : c'est suffisant pour suivre les résultats.", "Pour un vrai livre : choisir un modèle A5 et « Imprimer en livret à plier »."],
  problems: [
    { q: "« Le texte est trop petit dans la bulle. »", a: "Agrandir la bulle : toucher la bulle, fermer l'écriture avec ✓, puis tirer un rond rose. Le texte grandit avec elle. « A+ » l'agrandit aussi, tant qu'il y a de la place." },
    { q: "« La pointe de la bulle ne montre pas le bon personnage. »", a: "Toucher la bulle, fermer l'écriture, puis « Pointe » : elle change de côté à chaque appui." },
    { q: "« Une lettre est rouge et l'exercice n'avance plus. »", a: "La lettre tapée n'est pas la bonne : l'effacer et recommencer. Attention aux accents et, dans les phrases, aux majuscules." },
    { q: "« Le livre à plier n'est pas dans l'ordre. »", a: "Dans la fenêtre d'impression, choisir recto verso avec « retourner sur le petit côté » (bord court) et le format A4 couché." },
  ],
}];

// Fiche pratique : Redac.cg, le logiciel d'écriture d'Epsilon Business.
// L'introduction porte l'essentiel : en mode expert, Epsilon IA ne lit que le début de chaque fiche.
export const REDAC_SHEETS = [{
  id: "redac-guide",
  icon: "📝",
  title: "Redac.cg : écrire une lettre, un CV, un rapport, avec tableaux et couleurs",
  who: "Toute personne d'une entreprise abonnée à Epsilon Business (onglet « Redac.cg »), sur téléphone ou ordinateur",
  intro:
    "Redac.cg sert à écrire un document propre sans connaître Word : page vierge ou modèle, titres, listes, images, formes, tableaux, signature. Couleur de l'écriture : bouton « A » souligné de rouge. Couleurs d'un tableau : toucher une case, choisir « La case », « La ligne », « La colonne » ou « Tout le tableau », puis « Fond » ou « Écriture », puis une couleur. Un tableau d'Exetat est mis tout seul à la largeur de la page et reste lisible.",
  steps: [
    { t: "Créer un document", d: "Epsilon Business → « Redac.cg » → « Page vierge » ou un modèle (CV, lettre administrative, note de service, attestation, demande, compte rendu, contrat, rapport). Tout s'enregistre tout seul." },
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
}];

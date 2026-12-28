// Fiche pratique : matériel professionnel des chaînes Epsilon TV (cartes son, tables de mixage, caméras HDMI/SDI).
// L'introduction porte l'essentiel : en mode expert, Epsilon IA ne lit que le début de chaque fiche.
export const TV_PRO_SHEETS = [{
  id: "tv-materiel",
  icon: "🎚️",
  title: "Direct avec du matériel professionnel : carte son, table de mixage, plusieurs micros, caméras HDMI",
  who: "Chaînes Epsilon TV qui font leurs directs avec une carte son (V8, V8S…), une table de mixage, plusieurs micros, une caméra professionnelle ou un mélangeur vidéo — sur téléphone ou sur Epsilon TV Studio",
  intro:
    "Aucun matériel n'est obligatoire : un direct marche avec le seul micro du téléphone ou de l'ordinateur, et la table de mixage s'ouvre aussi sans carte son (volume, réglages de la voix, musique et jingles). Les directs d'Epsilon TV acceptent en plus le matériel professionnel. SON : bouton « 🎚️ Son » sur le téléphone, ou « ⚙️ Matériel professionnel » dans le Studio, puis « Ouvrir la table de mixage » : choisir la carte son, la table de mixage USB ou le micro, régler le volume de chaque entrée, ajouter de la musique et des jingles. Choisir « Son brut » pour une carte son ou une table de mixage (« Voix » réduit le bruit, mais abîme la musique et les effets). Le son part en stéréo, en haute qualité (128 kbit/s). IMAGE (Studio sur ordinateur) : webcam, caméra ou mélangeur vidéo branché avec une carte d'acquisition HDMI ou SDI, caméra virtuelle d'OBS ou de vMix ; jusqu'à 3 caméras de plus sur le même ordinateur, et l'écran de l'ordinateur. Deux micros sur une carte V8 : la V8 simple a une prise pour micro à condensateur et une pour micro dynamique ; pour deux micros à condensateur (deux BM-800), il faut une V8S, qui a les prises « Condenser Mic 1 » et « Condenser Mic 2 ». La carte se relie à la prise casque du téléphone (ou avec un adaptateur qui accepte le micro).",
  steps: [
    { t: "Sans carte son", d: "Ne rien changer : le direct part avec le micro de l'appareil, comme avant. On peut aussi ouvrir « 🎚️ Son » → « Ouvrir la table de mixage » en gardant « Micro par défaut » et « 🗣️ Voix » : le volume, le grave et l'aigu, le compresseur, la musique et les jingles marchent avec le micro du téléphone, des écouteurs à micro ou un micro-cravate." },
    { t: "Carte son sur le téléphone", d: "Relier la prise LIVE de la carte à la prise casque du téléphone, puis allumer la carte. Epsilon → TV → la chaîne → « 🔴 Passer en direct » → « 📷 Je filme avec ce téléphone » (ou « 📷 Servir de caméra ») → « 🎚️ Son » → « Ouvrir la table de mixage ». Garder « Micro par défaut » et toucher « 🎚️ Son brut ». Parler : le voyant vert doit bouger. Ensuite seulement, démarrer le direct." },
    { t: "Table de mixage ou carte son USB sur l'ordinateur", d: "Brancher l'appareil en USB. Epsilon TV Studio → la chaîne → « 💻 Webcam et micro de cet ordinateur » → « ⚙️ Matériel professionnel » → « Ouvrir la table de mixage », puis choisir l'appareil dans la liste. On peut l'essayer avant le direct." },
    { t: "Plusieurs micros", d: "« ➕ Ajouter une entrée » pour chaque micro (8 au plus sur ordinateur, 4 sur téléphone). Chaque entrée a son voyant, son volume et son bouton « Couper ». Interface à deux prises : « Prise 1 » pour le premier micro, « Prise 2 » pour le second. Un téléphone n'accepte en général qu'un seul appareil à la fois : brancher tous les micros sur la carte son." },
    { t: "Régler une voix", d: "« Réglages » sous l'entrée : Grave, Médium, Aigu ; « Coupe-bas » enlève les grondements ; « Compresseur » garde la voix au même niveau. Le voyant ne doit pas rester dans le rouge." },
    { t: "Musique et jingles", d: "« ➕ Ajouter un son » (MP3, M4A, WAV… 12 sons, 40 Mo chacun). Toucher un son le lance à l'antenne, toucher encore l'arrête ; 🔁 le met en boucle. « Baisser la musique quand on parle » est allumé d'avance. Les sons restent sur l'appareil pour les prochains directs." },
    { t: "Le son arrive avant l'image", d: "Fréquent avec une carte d'acquisition HDMI : « Sortie antenne » → « Retarder le son » jusqu'à ce que les lèvres et la voix soient ensemble." },
    { t: "S'écouter", d: "« 🎧 M'écouter au casque ». Avec un casque seulement : sur un haut-parleur, le son siffle." },
    { t: "Caméra professionnelle ou mélangeur vidéo", d: "Dans le Studio : brancher la caméra (ou le mélangeur) sur une carte d'acquisition HDMI ou SDI, puis « ⚙️ Matériel professionnel » → « 🎥 Image de cette caméra » → choisir la carte. On peut changer d'image pendant le direct. OBS et vMix : démarrer leur caméra virtuelle et la choisir dans la même liste." },
    { t: "Plusieurs caméras sur un seul ordinateur", d: "« ➕ Autres caméras de cet ordinateur » → choisir une caméra ou « 🖥️ L'écran de l'ordinateur » → « Ajouter ». Chacune devient une caméra de la régie (caméra 2, 3…), à mettre à l'antenne, en écran partagé ou en incrustation. Elles n'ont pas de son : le son vient de la table de mixage." },
  ],
  tips: [
    "Les réglages sont gardés sur l'appareil pour chaque chaîne : la table se rouvre toute seule au direct suivant. « Revenir au micro simple » l'arrête.",
    "On peut ouvrir la table, changer d'entrée ou de caméra pendant le direct, sans le couper.",
    "Appareil débranché : un message s'affiche, et le son revient tout seul quand on le rebranche. Si un nouvel appareil refuse de s'ouvrir, l'ancien micro est gardé. Si la carte son est absente au démarrage, le micro de l'appareil prend le relais.",
    "L'enregistrement du direct dans le Studio contient aussi le son de l'ordinateur (micro ou table de mixage) quand il est à l'antenne.",
    "6 caméras au plus par direct, téléphones et ordinateur compris. Chaque caméra ajoutée demande plus d'Internet pour l'envoi : le chiffre est affiché dans le Studio.",
  ],
  problems: [
    { q: "« Le voyant ne bouge pas, aucun son. »", a: "Vérifier que la carte est allumée et chargée, que le câble est dans la prise LIVE, et que le volume du micro est monté sur la carte. Avec un adaptateur, il doit accepter le micro (4 contacts), pas seulement les écouteurs." },
    { q: "« La musique de ma carte son est hachée ou coupée. »", a: "Choisir « 🎚️ Son brut » au lieu de « 🗣️ Voix » : les filtres de voix prennent la musique pour du bruit." },
    { q: "« On m'entend d'un seul côté. »", a: "Le micro est branché sur une seule prise d'une interface à deux entrées : toucher « Prise 1 » ou « Prise 2 » au lieu de « Stéréo ». Epsilon le propose tout seul." },
    { q: "« Mon appareil n'est pas dans la liste. »", a: "Autoriser le micro et la caméra pour le site ou l'application, rebrancher l'appareil, puis fermer les autres logiciels qui l'utilisent (OBS, Zoom…)." },
    { q: "« Un encodeur RTMP peut-il envoyer directement vers Epsilon ? »", a: "Pas encore. Passer par la sortie HDMI de l'appareil et une carte d'acquisition, ou par la caméra virtuelle d'OBS ou de vMix." },
  ],
}];

// Musique d'un statut du Service client choisie sur l'ordinateur (même code que lib/myMusic.js de l'application).
// Tous les formats que le téléphone sait lire sont acceptés : MP3, M4A, AAC, WAV, OGG, OPUS, FLAC,
// notes vocales et enregistrements (AMR, 3GP, REC…), et même une vidéo (MP4, MOV, WEBM…) dont on garde le son.
// • MP3 / M4A / AAC / WAV : gardés tels quels (lus partout : Android, iPhone, ordinateur).
// • Les autres : le téléphone les décode puis on les réécrit en WAV (mono, 22 050 Hz), lisible partout,
//   limité à 5 minutes pour rester léger.

export const MY_MUSIC_ACCEPT = "audio/*,video/*,.mp3,.m4a,.aac,.wav,.ogg,.oga,.opus,.flac,.amr,.awb,.3gp,.3ga,.3gpp,.rec,.m4b,.caf,.aif,.aiff,.wma,.mp4,.mov,.webm,.mkv";
const DIRECT = ["mp3", "m4a", "aac", "wav", "mp4a"];
const DIRECT_MIME = /^audio\/(mpeg|mp3|mp4|x-m4a|aac|wav|x-wav|wave)$/i;
const DIRECT_MAX = 25 * 1024 * 1024;   // au-delà, trop lourd pour un statut
const CONVERT_MAX = 80 * 1024 * 1024;  // fichier à décoder (vidéo comprise)
export const MY_MUSIC_SECONDS = 300;   // morceau réécrit en WAV : 5 minutes au plus
const RATE = 22050;

const extOf = (name) => (String(name || "").match(/\.([a-z0-9]{2,5})$/i)?.[1] || "").toLowerCase();
const titleOf = (name) => String(name || "").replace(/\.[a-z0-9]{2,5}$/i, "").replace(/[_]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 80) || "Ma musique";

// Durée lue par le lecteur du téléphone (rejette si le format n'est pas lisible)
function mediaDuration(url) {
  return new Promise((res, rej) => {
    const a = new Audio();
    const t = setTimeout(() => { cleanup(); rej(new Error("format")); }, 12000);
    const cleanup = () => { clearTimeout(t); a.removeAttribute("src"); try { a.load(); } catch { /* rien */ } };
    a.preload = "metadata";
    a.onloadedmetadata = () => {
      const d = a.duration;
      if (Number.isFinite(d) && d > 0) { cleanup(); res(d); return; }
      // Certains fichiers ne donnent leur durée qu'après un saut à la fin
      a.ondurationchange = () => { if (Number.isFinite(a.duration) && a.duration > 0) { cleanup(); res(a.duration); } };
      try { a.currentTime = 1e7; } catch { cleanup(); rej(new Error("format")); }
    };
    a.onerror = () => { cleanup(); rej(new Error("format")); };
    a.src = url;
  });
}

async function decode(file) {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) throw new Error("format");
  const ctx = new AC();
  try {
    const data = await file.arrayBuffer();
    return await new Promise((res, rej) => {
      const p = ctx.decodeAudioData(data, res, () => rej(new Error("format")));
      if (p?.catch) p.catch(() => rej(new Error("format")));
    });
  } finally { ctx.close?.().catch(() => {}); }
}

// Son décodé → WAV mono 16 bits, 22 050 Hz (au plus `seconds` secondes)
export async function toWav(buffer, seconds = MY_MUSIC_SECONDS) {
  const dur = Math.min(buffer.duration, seconds);
  const frames = Math.max(1, Math.ceil(dur * RATE));
  const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  let pcm;
  if (OAC) {
    const off = new OAC(1, frames, RATE);
    const src = off.createBufferSource();
    src.buffer = buffer;
    src.connect(off.destination);
    src.start(0);
    pcm = (await off.startRendering()).getChannelData(0);
  } else {
    // Secours : moyenne des voies et rééchantillonnage simple
    const step = buffer.sampleRate / RATE;
    const chans = Array.from({ length: buffer.numberOfChannels }, (_, c) => buffer.getChannelData(c));
    pcm = new Float32Array(frames);
    for (let i = 0; i < frames; i++) {
      const k = Math.min(chans[0].length - 1, Math.floor(i * step));
      let s = 0; for (const ch of chans) s += ch[k];
      pcm[i] = s / chans.length;
    }
  }
  const n = Math.min(pcm.length, frames);
  const out = new DataView(new ArrayBuffer(44 + n * 2));
  const str = (o, s) => { for (let i = 0; i < s.length; i++) out.setUint8(o + i, s.charCodeAt(i)); };
  str(0, "RIFF"); out.setUint32(4, 36 + n * 2, true); str(8, "WAVE");
  str(12, "fmt "); out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 1, true);
  out.setUint32(24, RATE, true); out.setUint32(28, RATE * 2, true); out.setUint16(32, 2, true); out.setUint16(34, 16, true);
  str(36, "data"); out.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) {
    const s = Math.max(-1, Math.min(1, pcm[i]));
    out.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }
  return new Blob([out.buffer], { type: "audio/wav" });
}

// Prépare la chanson choisie : renvoie une « piste » comme celles d'Epsilon, plus le fichier à envoyer.
// Erreurs : "format" (illisible sur ce téléphone), "too-big" (fichier trop lourd).
export async function prepareMyMusic(file) {
  const ext = extOf(file.name);
  const title = titleOf(file.name);
  const base = { id: null, custom: true, title, artist: "", cover_url: null };
  const direct = DIRECT.includes(ext) || DIRECT_MIME.test(file.type || "");
  if (direct) {
    if (file.size > DIRECT_MAX) { const e = new Error("too-big"); e.code = "too-big"; e.max = 25; throw e; }
    const url = URL.createObjectURL(file);
    try {
      const duration = await mediaDuration(url);
      const mime = DIRECT_MIME.test(file.type || "") ? file.type
        : ext === "mp3" ? "audio/mpeg" : ext === "wav" ? "audio/wav" : ext === "aac" ? "audio/aac" : "audio/mp4";
      return { ...base, audio_url: url, duration, blob: file, ext: ext === "mp4a" ? "m4a" : ext || "mp3", mime };
    } catch { URL.revokeObjectURL(url); /* on tente la conversion ci-dessous */ }
  }
  if (file.size > CONVERT_MAX) { const e = new Error("too-big"); e.code = "too-big"; e.max = 80; throw e; }
  let buffer = null;
  try { buffer = await decode(file); } catch { buffer = null; }
  if (buffer && buffer.duration > 0) {
    const wav = await toWav(buffer);
    return { ...base, audio_url: URL.createObjectURL(wav), duration: Math.min(buffer.duration, MY_MUSIC_SECONDS), blob: wav, ext: "wav", mime: "audio/wav" };
  }
  // Dernier essai : le lecteur du téléphone sait le lire tel quel (on l'envoie sans le changer)
  const url = URL.createObjectURL(file);
  try {
    const duration = await mediaDuration(url);
    if (file.size > DIRECT_MAX) { URL.revokeObjectURL(url); const e = new Error("too-big"); e.code = "too-big"; e.max = 25; throw e; }
    return { ...base, audio_url: url, duration, blob: file, ext: ext || "bin", mime: file.type || "application/octet-stream" };
  } catch (e) {
    URL.revokeObjectURL(url);
    if (e?.code === "too-big") throw e;
    const err = new Error("format"); err.code = "format"; throw err;
  }
}

// Titre affiché d'une musique (Epsilon : « titre · artiste » ; téléphone : le nom du fichier)
export const musicLabel = (t) => [t?.title, t?.artist].filter(Boolean).join(" · ");

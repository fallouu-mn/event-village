// Met bout à bout les morceaux d'image (sans réencoder), ajoute chaque version du son, écrit les sous-titres, puis contrôle le résultat.
//   node video/ci/assembler.mjs --bouts <dossier> --son <dossier> --sortie <dossier> [--essai]
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { FIN, voix } from '../plans.mjs';
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i < 0 ? d : process.argv[i + 1] ?? true; };
const BOUTS = arg('bouts'), SON = arg('son'), SORTIE = arg('sortie'), ESSAI = process.argv.includes('--essai');
fs.mkdirSync(SORTIE, { recursive: true });
const lancer = (cmd, a) => { const r = spawnSync(cmd, a, { encoding: 'utf8', maxBuffer: 1 << 28 }); if (r.status !== 0) throw new Error(`${cmd} ${a.join(' ')}\n${r.stderr}`); return r; };

// Sous-titres (.srt) : tout le texte de la voix, avec les temps du découpage
const h = (s) => { const m = Math.round(s * 1000); return `${String(Math.floor(m / 3600000)).padStart(2, '0')}:${String(Math.floor(m / 60000) % 60).padStart(2, '0')}:${String(Math.floor(m / 1000) % 60).padStart(2, '0')},${String(m % 1000).padStart(3, '0')}`; };
fs.writeFileSync(path.join(SORTIE, 'event-village.srt'), voix.map((v, i) => `${i + 1}\n${h(v[1])} --> ${h(Math.min(voix[i + 1]?.[1] - 0.05 || 1e9, v[2] + 0.4))}\n${v[4].replace('|', '\n')}\n`).join('\n'));

const liste = fs.readdirSync(BOUTS).filter((f) => /^bout-\d+\.mp4$/.test(f)).sort();
if (!liste.length) throw new Error('aucun morceau d’image');
fs.writeFileSync(path.join(BOUTS, 'liste.txt'), liste.map((f) => `file '${path.resolve(BOUTS, f)}'`).join('\n'));
const bilan = { morceaux: liste.length, versions: {} }, defauts = [];
for (const [nom, son] of [['event-village-avec-voix', 'film-avec-voix.wav'], ['event-village-sans-voix', 'film-sans-voix.wav']]) {
    const wav = path.join(SON, son), f = path.join(SORTIE, `${nom}.mp4`);
    if (!fs.existsSync(wav)) { if (!ESSAI) defauts.push(`${son} absent`); console.log(`${son} absent`); continue; }
    lancer('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(BOUTS, 'liste.txt'), '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', ...(ESSAI ? ['-shortest'] : []),
        '-metadata', 'title=Event Village', '-metadata:s:a:0', 'language=fra', '-movflags', '+faststart', f]);
    const p = JSON.parse(lancer('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', f]).stdout), v = p.streams.find((x) => x.codec_type === 'video'), a = p.streams.find((x) => x.codec_type === 'audio');
    const e = lancer('ffmpeg', ['-hide_banner', '-nostats', '-i', f, '-vn', '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr, dernier = (re) => Number([...e.matchAll(re)].at(-1)?.[1]);
    const b = { duree: Number(p.format.duration), image: Number(v.duration), son: Number(a.duration), images: Number(v.nb_frames), mo: +(p.format.size / 1e6).toFixed(1), mbits: +(p.format.bit_rate / 1e6).toFixed(1), video: `${v.codec_name} ${v.profile} ${v.width}x${v.height} ${v.r_frame_rate} ${v.pix_fmt} ${v.color_space}`, audio: `${a.codec_name} ${a.sample_rate} ${a.channels}`, lufs: dernier(/I:\s+(-?[\d.]+) LUFS/g), crete: dernier(/Peak:\s+(-?[\d.]+) dBFS/g) };
    // Décodage complet : aucune erreur, pas d'image noire, pas d'arrêt inattendu
    const d = lancer('ffmpeg', ['-hide_banner', '-nostats', '-i', f, '-an', '-vf', 'scale=480:-2,blackdetect=d=0.05:pix_th=0.04,freezedetect=n=0.0004:d=1.2', '-f', 'null', '-']).stderr;
    b.noir = [...d.matchAll(/black_start:([\d.]+) black_end:([\d.]+)/g)].map((x) => [+x[1], +x[2]]); b.fige = [...d.matchAll(/freeze_start: ([\d.]+)/g)].map((x) => +x[1]); b.erreurs = (d.match(/error|corrupt|non-monoton/gi) ?? []).length;
    bilan.versions[nom] = b; console.log(nom, JSON.stringify(b));
    if (!ESSAI) {
        if (Math.abs(b.image - FIN) > 0.05 || Math.abs(b.son - FIN) > 0.08) defauts.push(`${nom} : durée ${b.image} / ${b.son}`);
        if (b.images !== Math.round(FIN * 60)) defauts.push(`${nom} : ${b.images} images`);
        if (b.lufs < -15.6 || b.lufs > -13.4) defauts.push(`${nom} : volume ${b.lufs}`);
        if (b.crete > -1) defauts.push(`${nom} : crête ${b.crete}`);
        if (b.noir.length || b.erreurs) defauts.push(`${nom} : noir ${JSON.stringify(b.noir)}, erreurs ${b.erreurs}`);
    }
}
bilan.defauts = defauts;
fs.writeFileSync(path.join(SORTIE, 'controle.json'), JSON.stringify(bilan, null, 1));
// Images fixes tirées du fichier final : ce que verra le public
const un = path.join(SORTIE, fs.readdirSync(SORTIE).find((f) => f.endsWith('.mp4'))), fixes = path.join(SORTIE, 'fixes'); fs.mkdirSync(fixes, { recursive: true });
lancer('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', un, '-vf', `fps=${ESSAI ? 2 : 1},scale=640:-2`, '-q:v', '4', path.join(fixes, '%03d.jpg')]);
if (defauts.length) { console.error('Défauts :', defauts); process.exit(1); }

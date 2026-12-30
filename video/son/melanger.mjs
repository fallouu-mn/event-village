// node video/son/melanger.mjs --matiere <dossier des sons> [--voix <dossier des phrases>] [--sortie <dossier>]
// Écrit film-sans-voix.wav et, si les phrases sont là, film-avec-voix.wav, plus son.json (volumes, crêtes, bruits). Une vraie voix plus tard :
// mêmes noms de fichiers (01.wav, 02.wav…), même commande ; l'image ne change pas.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { FIN, voix } from '../plans.mjs';

const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i < 0 ? d : process.argv[i + 1]; };
const { chromium } = createRequire(path.join(process.env.EV_NODE_MODULES ?? RACINE, 'package.json'))('playwright-core');
const MATIERE = path.resolve(arg('matiere', '.video/son')), VOIX = arg('voix', '') && path.resolve(arg('voix', '')), SORTIE = path.resolve(arg('sortie', '.video/melange'));
fs.mkdirSync(SORTIE, { recursive: true });
const dureeWav = (f) => { const b = fs.readFileSync(f); let p = 12, debit = 0; while (p + 8 <= b.length) { const id = b.toString('latin1', p, p + 4), n = b.readUInt32LE(p + 4); if (id === 'fmt ') debit = b.readUInt32LE(p + 16); if (id === 'data') return Math.min(n, b.length - p - 8) / debit; p += 8 + n + (n & 1); } throw new Error(`${f} : wav illisible`); };
const phrases = voix.map((v, i) => ({ n: i + 1, debut: v[1], fin: v[2], texte: v[4], fichier: `voix/${String(i + 1).padStart(2, '0')}.wav` }));
if (VOIX) for (const p of phrases) p.duree = dureeWav(path.join(VOIX, path.basename(p.fichier)));

const serveur = http.createServer(async (q, r) => {
    const u = decodeURIComponent(new URL(q.url, 'http://x').pathname);
    if (q.method === 'POST') { const b = []; for await (const x of q) b.push(x); fs.writeFileSync(path.join(SORTIE, path.basename(u)), Buffer.concat(b)); r.end('ok'); return; }
    const f = u.startsWith('/matiere/voix/') ? path.join(String(VOIX), path.basename(u)) : u.startsWith('/matiere/') ? path.join(MATIERE, path.basename(u)) : u.startsWith('/montage/') || u.startsWith('/son/') ? path.join(RACINE, 'video', u) : null;
    if (u === '/') { r.writeHead(200, { 'content-type': 'text/html' }); r.end('<!doctype html>'); return; }
    if (!f || !fs.existsSync(f)) { r.writeHead(404); r.end(u); return; }
    r.writeHead(200, { 'content-type': f.endsWith('.mjs') ? 'text/javascript' : 'application/octet-stream' }); r.end(fs.readFileSync(f));
});
await new Promise((ok) => serveur.listen(0, '127.0.0.1', ok));
const navigateur = await chromium.launch({ channel: 'chrome' });
try {
    const page = await navigateur.newPage(); page.setDefaultTimeout(0);
    await page.goto(`http://127.0.0.1:${serveur.address().port}/`);
    const bilan = {};
    for (const avecVoix of VOIX ? [false, true] : [false]) {
        const nom = avecVoix ? 'film-avec-voix' : 'film-sans-voix';
        bilan[nom] = await page.evaluate(async ([o, n]) => {
            const m = await import('/son/melange.mjs'), r = await m.finir(await m.melanger(o));
            await fetch(`/${n}.wav`, { method: 'POST', body: m.wav(r.son) });
            return { volume: r.volume, crete: r.crete, reduction: r.reduction, enveloppe: m.enveloppe(r.son) };
        }, [{ avecVoix, phrases, fin: FIN }, nom]);
        const { enveloppe, ...x } = bilan[nom]; console.log(nom, JSON.stringify(x));
    }
    fs.writeFileSync(path.join(SORTIE, 'son.json'), JSON.stringify(bilan));
} finally { await navigateur.close(); serveur.close(); }

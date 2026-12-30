// Rend le film dans Chrome, image par image.
//   node video/montage/rendre.mjs --fixes 1.5,3.2,… [--largeur 960] [--sortie dossier]   images fixes, pour relire
//   node video/montage/rendre.mjs --planches                                              planches : 34 plans, trois instants par plan
//   node video/montage/rendre.mjs --bout 3/8 [--secondes 2]                               un bout du film en H.264 (ffmpeg), sans son
// Écrans : .video/images et .video/journal (tournage). --provisoire : composition essayée sans tournage.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { FIN, insecable, plans, SANS_SOUS_TITRE, voix } from '../plans.mjs';

const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i < 0 ? d : process.argv[i + 1]?.startsWith('--') || process.argv[i + 1] === undefined ? true : process.argv[i + 1]; };
const { chromium } = createRequire(path.join(process.env.EV_NODE_MODULES ?? RACINE, 'package.json'))('playwright-core');
const MATIERE = path.resolve(RACINE, String(arg('matiere', '.video'))), SORTIE = path.resolve(RACINE, String(arg('sortie', '.video/montage')));
const PROVISOIRE = arg('provisoire', false) === true, IPS = 60;
const reglages = JSON.parse(fs.readFileSync(path.join(RACINE, 'video/montage/reglages.json'), 'utf8'));
fs.mkdirSync(SORTIE, { recursive: true });

const TYPES = { '.html': 'text/html; charset=utf-8', '.mjs': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };
const journaux = {};
const J = path.join(MATIERE, 'journal');
if (fs.existsSync(J)) for (const f of fs.readdirSync(J)) if (f.endsWith('.json')) journaux[f.slice(0, -5)] = JSON.parse(fs.readFileSync(path.join(J, f), 'utf8'));
/** L'image demandée ; en relecture locale, seules quelques images par étape sont là : la plus proche. */
function fichierImage(rel) {
    const [etape, f] = rel.split('/'), d = path.join(MATIERE, 'images', etape), vrai = path.join(d, f);
    if (fs.existsSync(vrai)) return vrai;
    if (!PROVISOIRE || !fs.existsSync(d)) return null;
    const n = parseInt(f, 10);
    return path.join(d, fs.readdirSync(d).sort((a, b) => Math.abs(parseInt(a, 10) - n) - Math.abs(parseInt(b, 10) - n))[0]);
}
let recevoir = null;
const serveur = http.createServer(async (q, r) => {
    try {
        const u = decodeURIComponent(new URL(q.url, 'http://x').pathname);
        const json = (o) => { r.writeHead(200, { 'content-type': 'application/json' }); r.end(JSON.stringify(o)); };
        if (q.method === 'POST') { const b = []; for await (const x of q) b.push(x); await recevoir(Buffer.concat(b)); r.end('ok'); return; }
        if (u === '/film.json') return json({ logo: reglages.logo, voix: voix.map((v) => [v[0], v[1], v[2], v[3], insecable(v[4])]), sans: SANS_SOUS_TITRE });
        if (u === '/journaux.json') return json({ journaux, provisoire: PROVISOIRE });
        const f = u === '/' ? 'video/montage/index.html' : u === '/police.woff2' ? 'app/fonts/plus-jakarta-sans-latin-wght-normal.woff2' : u.startsWith('/montage/') ? `video${u}` : u.startsWith('/logo/') ? `docs/design/logo/svg/${path.basename(u)}` : null;
        const chemin = f ? path.join(RACINE, f) : u.startsWith('/images/') ? fichierImage(u.slice(8)) : null;
        if (!chemin || !fs.existsSync(chemin)) { r.writeHead(404); r.end(u); return; }
        r.writeHead(200, { 'content-type': TYPES[path.extname(chemin)] ?? 'application/octet-stream' }); r.end(fs.readFileSync(chemin));
    } catch (e) { r.writeHead(500); r.end(String(e?.stack ?? e)); }
});
await new Promise((ok) => serveur.listen(0, '127.0.0.1', ok));
const navigateur = await chromium.launch({ channel: 'chrome', args: ['--force-color-profile=srgb', '--disable-gpu', '--js-flags=--max-old-space-size=4096'] });
let code = 0;
try {
    const page = await navigateur.newPage({ viewport: { width: 1920, height: 1080 } });
    page.on('pageerror', (e) => { console.error('page :', e.stack); code = 1; });
    page.setDefaultTimeout(0);
    await page.goto(`http://127.0.0.1:${serveur.address().port}/`);
    await page.waitForFunction(() => window.pret); await page.evaluate(() => window.pret);
    const fixe = async (t, nom, l) => fs.writeFileSync(path.join(SORTIE, nom), Buffer.from(await page.evaluate(([x, y]) => window.jpeg(x, y), [t, l]), 'base64'));
    if (arg('fixes', '')) for (const t of String(arg('fixes', '')).split(',').map(Number)) await fixe(t, `t${t.toFixed(2).padStart(6, '0')}.jpg`, Number(arg('largeur', 960)));
    const [pi, pn] = String(arg('partie', '1/1')).split('/').map(Number);
    if (arg('planches', false)) for (const { n, debut, fin } of plans.filter((x) => (x.n - 1) % pn === pi - 1)) for (const [i, p] of [0.12, 0.5, 0.88].entries()) await fixe(debut + (fin - debut) * p, `plan-${String(n).padStart(2, '0')}-${i + 1}.jpg`, 640);
    if (arg('bout', '')) {
        const [i, n] = String(arg('bout', '')).split('/').map(Number), total = Math.round(FIN * IPS), parGroupe = 60;
        const groupes = Math.ceil(total / parGroupe), de = Math.floor((i - 1) * groupes / n) * parGroupe, a = Math.min(total, Math.floor(i * groupes / n) * parGroupe, arg('secondes', 0) ? de + Number(arg('secondes', 0)) * IPS : 1e9);
        const f = path.join(SORTIE, `bout-${String(i).padStart(2, '0')}.mp4`);
        // Même réglage pour chaque bout, groupes d'images fermés : ils se mettent bout à bout sans réencoder
        const ff = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'warning', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', '1920x1080', '-r', String(IPS), '-i', '-',
            '-vf', 'scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-maxrate', '24M', '-bufsize', '48M', '-profile:v', 'high', '-level', '4.2',
            '-g', '60', '-keyint_min', '60', '-sc_threshold', '0', '-x264-params', 'open-gop=0', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-an', f], { stdio: ['pipe', 'inherit', 'inherit'] });
        const fini = new Promise((ok, non) => ff.on('close', (x) => (x ? non(new Error(`ffmpeg ${x}`)) : ok())));
        recevoir = (b) => new Promise((ok, non) => { if (b.length !== 1920 * 1080 * 4) non(new Error(`image de ${b.length} octets`)); else if (ff.stdin.write(b)) ok(); else ff.stdin.once('drain', ok); });
        const t0 = Date.now();
        for (let x = de; x < a; x += 60) { await page.evaluate(([p, q, s]) => window.envoyer(p, q, s), [x, Math.min(a, x + 60), IPS]); console.log(`${((Math.min(a, x + 60) - de) / (a - de) * 100).toFixed(0)} % (${((Date.now() - t0) / 1000).toFixed(0)} s)`); }
        ff.stdin.end(); await fini;
        console.log(`bout ${i}/${n} : images ${de} à ${a}, ${(fs.statSync(f).size / 1e6).toFixed(1)} Mo`);
    }
    const alertes = await page.evaluate(() => window.alertes());
    if (alertes.length) { console.log(`Alertes (${alertes.length}) :\n- ${alertes.join('\n- ')}`); if (arg('strict', false) && alertes.some((x) => x.startsWith('étape absente'))) code = 1; }
} finally {
    await navigateur.close(); serveur.close();
}
process.exit(code);

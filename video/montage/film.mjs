// Une image du film : le plan, le flou de mouvement (fenêtres déclarées), les sous-titres, un grain très fin. Pilotée par rendre.mjs.
import { alertes, charger, ouvrirJournaux } from './ecrans.mjs';
import { dessiner, flous, officiels } from './scenes.mjs';
import { H, L, part, reglages, sortie, entree, sousTitre } from './outils.mjs';

const F16 = { willReadFrequently: true, alpha: false, colorType: 'float16' };
const toile = document.getElementById('film'), sort = toile.getContext('2d', { willReadFrequently: true, alpha: false });
const somme = new OffscreenCanvas(L, H).getContext('2d', F16), une = new OffscreenCanvas(L, H).getContext('2d', { alpha: false });
const PAS_FLOU = 8, OUVERTURE = 0.5 / 60; // obturateur à 180 degrés
let titres = [], grains = [];

function preparerTitres({ voix, sans }) {
    titres = voix.filter((v) => !sans.some(([plan, dit]) => plan === v[0] && (!dit || v[4].startsWith(dit)))).flatMap(([, a, z, , texte]) => {
        const bouts = texte.split('|').map((x) => x.trim()), total = bouts.reduce((s, x) => s + x.length, 0);
        let d = a; return bouts.map((x) => { const f = d + (z - a) * x.length / total, r = { a: d, z: f, texte: x }; d = f; return r; });
    });
    titres.forEach((s, i) => { const suivant = titres[i + 1]?.a ?? 1e9; s.a -= 0.04; s.z = Math.min(Math.max(s.z + 0.4, s.a + 1.1), suivant - 0.06); });
}
function preparerGrain() {
    let v = 12345; const h = () => ((v = (v * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
    grains = [0, 1, 2, 3, 4].map(() => { const o = new OffscreenCanvas(480, 270), c = o.getContext('2d'), d = c.createImageData(480, 270); for (let i = 0; i < d.data.length; i += 4) { const g = 128 + (h() + h() + h() - 1.5) * 90; d.data[i] = d.data[i + 1] = d.data[i + 2] = g; d.data[i + 3] = 255; } c.putImageData(d, 0, 0); return o; });
}
const svg = async (u) => { const i = new Image(); i.src = u; await i.decode(); const o = new OffscreenCanvas(Math.round(248.25 * 10), 484), c = o.getContext('2d'); c.drawImage(i, 0, 0, o.width, o.height); return o; };

async function plan(c, t) { for (let n = 0; ; n++) { dessiner(c, t); if (!(await charger())) return; if (n > 12) throw new Error(`images manquantes à ${t}`); } }
window.rendre = async (t) => {
    if (flous.some(([a, b]) => t >= a - 0.01 && t <= b)) {
        for (let i = 0; i < PAS_FLOU; i++) { await plan(une, t + (i / PAS_FLOU) * OUVERTURE); somme.globalAlpha = 1 / (i + 1); somme.drawImage(une.canvas, 0, 0); }
        somme.globalAlpha = 1; sort.drawImage(somme.canvas, 0, 0);
    } else await plan(sort, t);
    const s = titres.find((x) => t >= x.a && t < x.z + 0.16);
    if (s) sousTitre(sort, s.texte, sortie(part(t, s.a, s.a + 0.2)) * (1 - entree(part(t, s.z, s.z + 0.16))));
    const n = Math.round(t * 60);
    sort.save(); sort.globalAlpha = 0.05; sort.globalCompositeOperation = 'overlay'; sort.imageSmoothingEnabled = false;
    const g = grains[n % 5], dx = (n * 97) % 480, dy = (n * 61) % 270;
    for (let x = -dx; x < L; x += 960) for (let y = -dy; y < H; y += 540) sort.drawImage(g, x, y, 960, 540);
    sort.restore();
};
window.envoyer = async (de, a, ips) => {
    for (let n = de; n < a; n++) {
        await window.rendre(n / ips);
        const r = await fetch(`/image?n=${n}`, { method: 'POST', body: sort.getImageData(0, 0, L, H).data });
        if (!r.ok) throw new Error(await r.text());
    }
};
window.jpeg = async (t, l = 1920) => {
    await window.rendre(t);
    const o = new OffscreenCanvas(l, Math.round(l * H / L)), c = o.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(toile, 0, 0, o.width, o.height);
    const b = new Uint8Array(await (await o.convertToBlob({ type: 'image/jpeg', quality: 0.88 })).arrayBuffer());
    let s = ''; for (let i = 0; i < b.length; i += 32768) s += String.fromCharCode(...b.subarray(i, i + 32768)); return btoa(s);
};
window.alertes = () => [...alertes];
window.pret = (async () => {
    const d = await (await fetch('/film.json')).json();
    reglages.logo = d.logo; preparerTitres(d); preparerGrain();
    await Promise.all([ouvrirJournaux(), document.fonts.load('600 100px Jakarta', 'Aé'), document.fonts.load('700 60px Jakarta', 'Aé'),
        svg('/logo/bras-leves-horizontal.svg').then((i) => { officiels.horizontal = i; }), svg('/logo/bras-leves-horizontal-blanc.svg').then((i) => { officiels.nomBlanc = i; })]);
    return sort.getContextAttributes?.() ?? true;
})();

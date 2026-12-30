// Le mélange, dans Chrome (OfflineAudioContext) : musique recoupée, bruitages posés sur les MÊMES instants que l'image (montage/gestes.mjs),
// voix, niveau final pour les réseaux. Deux sorties : avec la voix, sans la voix.
import { APPUIS, BARRES, CODE, ENTREES, OUVERTURE, PAIEMENTS, QR, RANGS, SUIVI, T, UNE } from '/montage/gestes.mjs';

const F = 48000, db = (x) => 10 ** (x / 20);
const MESURE = 4 * 60 / 115.3, ATTAQUE = 0.029; // première attaque du morceau
// Mesures du morceau gardées : 0 à 12, puis 18 à 54 (une seule coupe, sur un premier temps). Respirations à 36,9 et 61,9 s, reprises à 45,3 et 82,7 s.
const MORCEAUX = [[0, 12], [18, 55]];
export const MUSIQUE = 7.8;

const lire = async (nom) => { const r = await fetch(`/matiere/${nom}`); if (!r.ok) throw new Error(`${nom} : ${r.status}`); return new OfflineAudioContext(2, 1, F).decodeAudioData(await r.arrayBuffer()); };
/** Instant du sommet d'un son : c'est lui qui tombe sur le geste. */
function sommet(b) { const d = b.getChannelData(0), n = 480; let m = 0, k = 0; for (let i = 0; i + n < d.length; i += n) { let s = 0; for (let j = 0; j < n; j++) s += d[i + j] ** 2; if (s > m) { m = s; k = i; } } return k / F; }
function debutUtile(b, seuil = 0.02) { const d = b.getChannelData(0); let m = 0; for (const x of d) m = Math.max(m, Math.abs(x)); let i = 0; while (Math.abs(d[i]) < m * seuil) i++; return i / F; }
const crete = (b) => { let m = 0; for (let c = 0; c < b.numberOfChannels; c++) for (const x of b.getChannelData(c)) m = Math.max(m, Math.abs(x)); return m; };

/** Petits sons fabriqués ici (aucune licence) : l'appui d'un doigt sur du verre, une étape qui s'allume. */
function fabrique(duree, f) { const b = new AudioBuffer({ length: Math.ceil(duree * F), numberOfChannels: 1, sampleRate: F }), d = b.getChannelData(0); let v = 7; const bruit = () => ((v = (v * 16807) % 2147483647) / 1073741823 - 1); let g = 0; for (let i = 0; i < d.length; i++) { g += 0.35 * (bruit() - g); d[i] = f(i / F, g); } const m = crete(b); for (let i = 0; i < d.length; i++) d[i] /= m; return b; }
const attaque = (t, a) => Math.min(1, t / a);
const APPUI = (h) => fabrique(0.09, (t, g) => attaque(t, 0.0008) * (Math.sin(2 * Math.PI * h * t) * Math.exp(-t / 0.011) * 0.8 + Math.sin(2 * Math.PI * h * 0.42 * t) * Math.exp(-t / 0.02) * 0.6 + g * Math.exp(-t / 0.004)));
const ETAPE = (h) => fabrique(0.35, (t) => attaque(t, 0.002) * (Math.sin(2 * Math.PI * h * t) * Math.exp(-t / 0.07) + 0.35 * Math.sin(2 * Math.PI * h * 2.01 * t) * Math.exp(-t / 0.035)));

/** Les bruits : [instant, son, niveau en dB (crête), place]. place : 'debut' ou 'sommet' du son sur l'instant. */
export function bruits(s) {
    const l = [];
    const p = (t, b, n, place = 'debut', o = {}) => l.push({ t, b, n, place, ...o });
    // Avant la musique : la file avance d'un pas, les points attendent. Juste assez pour que le début ne soit pas muet
    [1.58, 1.69, 1.8].forEach((t, i) => p(t, i % 2 ? s.appui2 : s.appui1, -27));
    p(3.42, s.bulle, -17);
    [3.82, 4.0, 4.16].forEach((t) => p(t, s.etape[4], -29));
    [5.62, 6.14, 6.66].forEach((t) => p(t, s.etape[4], -25));
    p((OUVERTURE[0] + OUVERTURE[1]) / 2, s.souffle, -13, 'sommet');
    Object.entries(APPUIS).forEach(([, t], i) => p(t, i % 2 ? s.appui2 : s.appui1, -15));
    for (const [k, [a, b]] of Object.entries(BARRES)) { p(a - 0.02, s.appui1, -16); p(mele(a, b, 0.72), s.souffle, k === 'billet' ? -13 : -15, 'sommet'); }
    [T(46) + 0.1, T(48)].forEach((t, i) => p(t, s.etape[i], -23));
    p(PAIEMENTS.billet, s.cloche, -13); p(PAIEMENTS.salle, s.cloche, -19); p(PAIEMENTS.commande, s.cloche, -19); p(UNE, s.cloche, -21);
    p(QR.neuf, s.etape[2], -20);
    p(T(72), s.etape[3], -16);
    Object.values(SUIVI).forEach((t, i) => p(t, s.etape[i], -19));
    CODE.forEach((t) => p(t, s.appui2, -20));
    ENTREES.forEach((t, i) => p(t, s.etape[i % 2], -25));
    p(RANGS[0] + 0.1, s.foule, -15, 'debut', { fondu: [0.5, 5.2, 1.6] });
    return l;
}
const mele = (a, b, p) => a + (b - a) * p;

export async function melanger({ avecVoix, phrases, fin }) {
    const c = new OfflineAudioContext(2, Math.round(fin * F), F);
    const [mus, souffle, cloche, foule, bulle] = await Promise.all(['1084.mp3', '1461.wav', '600.wav', '518.wav', '2354.mp3'].map(lire));
    const s = { souffle, cloche, foule, bulle, appui1: APPUI(1750), appui2: APPUI(2050), etape: [ETAPE(880), ETAPE(988), ETAPE(1175), ETAPE(1319), ETAPE(587)] };
    const sortie = c.createGain(); sortie.connect(c.destination);

    // Musique : une coupe, fondu enchaîné de 30 ms ; elle finit toute seule sur le logo
    const lit = c.createGain(), aigus = c.createBiquadFilter(); aigus.type = 'highshelf'; aigus.frequency.value = 5000; aigus.gain.value = avecVoix ? -1.5 : 0;
    lit.connect(aigus).connect(sortie);
    let t = MUSIQUE;
    for (const [a, b] of MORCEAUX) {
        const n = c.createBufferSource(), g = c.createGain(), de = a * MESURE + (a ? ATTAQUE - 0.015 : ATTAQUE - 0.006), quand = t - (a ? 0.015 : 0.006), longueur = (b - a) * MESURE + 0.03;
        n.buffer = mus; n.connect(g).connect(lit);
        g.gain.setValueAtTime(0, quand); g.gain.linearRampToValueAtTime(1, quand + (a ? 0.03 : 0.006));
        if (b < 54) { g.gain.setValueAtTime(1, quand + longueur - 0.03); g.gain.linearRampToValueAtTime(0, quand + longueur); }
        n.start(quand, de, longueur); t += (b - a) * MESURE;
    }
    // Elle baisse sous la voix, remonte quand il y a au moins une demi-seconde sans parole
    const niveau = db(avecVoix ? -9 : -8), sous = db(-17.5);
    lit.gain.value = niveau;
    if (avecVoix) {
        const zones = [];
        for (const v of phrases) { const z = zones.at(-1); if (z && v.debut - z[1] < 0.75) z[1] = v.debut + v.duree; else zones.push([v.debut, v.debut + v.duree]); }
        for (const [a, z] of zones) {
            if (z < MUSIQUE) continue;
            const a0 = Math.max(MUSIQUE + 0.4, a - 0.22);
            lit.gain.setValueAtTime(niveau, a0); lit.gain.linearRampToValueAtTime(sous, a0 + 0.2);
            lit.gain.setValueAtTime(sous, Math.max(a0 + 0.21, z + 0.05)); lit.gain.linearRampToValueAtTime(niveau, Math.max(a0 + 0.22, z + 0.05) + 0.4);
        }
        // Voix : graves inutiles coupés, un peu de présence, compression légère
        const g = c.createBiquadFilter(), pr = c.createBiquadFilter(), k = c.createDynamicsCompressor(), v0 = c.createGain();
        g.type = 'highpass'; g.frequency.value = 85; pr.type = 'peaking'; pr.frequency.value = 3200; pr.Q.value = 0.8; pr.gain.value = 2;
        k.threshold.value = -22; k.ratio.value = 2.5; k.attack.value = 0.006; k.release.value = 0.12; k.knee.value = 8;
        g.connect(pr).connect(k).connect(v0).connect(sortie); v0.gain.value = db(-3);
        for (const v of phrases) {
            const b = await lire(v.fichier), n = c.createBufferSource(), h = c.createGain();
            let e = 0, m = 0; const d = b.getChannelData(0); for (const x of d) if (Math.abs(x) > 0.01) { e += x * x; m++; }
            h.gain.value = db(-19) / Math.sqrt(e / Math.max(1, m)); // même niveau pour chaque phrase
            n.buffer = b; n.connect(h).connect(g); n.start(v.debut);
        }
    }
    for (const x of bruits(s)) {
        const n = c.createBufferSource(), g = c.createGain(), avant = x.place === 'sommet' ? sommet(x.b) : debutUtile(x.b);
        const amp = db(x.n + (avecVoix ? -2 : 0)) / crete(x.b), quand = x.place === 'sommet' ? Math.max(0, x.t - avant) : x.t;
        n.buffer = x.b; n.connect(g).connect(sortie); g.gain.value = amp;
        if (x.fondu) { const [a, d, z] = x.fondu; g.gain.setValueAtTime(0.0001, quand); g.gain.linearRampToValueAtTime(amp, quand + a); g.gain.setValueAtTime(amp, quand + d - z); g.gain.linearRampToValueAtTime(0, quand + d); n.start(quand, avant, d + 0.05); }
        else n.start(quand, x.place === 'sommet' ? 0 : avant);
    }
    return c.startRendering();
}

// ————— Mesures : volume intégré (ITU-R BS.1770, avec ses deux seuils) et crête vraie (suréchantillonnage ×4) —————
export async function volume(b) {
    const c = new OfflineAudioContext(2, b.length, F), n = c.createBufferSource(); n.buffer = b;
    const k1 = c.createIIRFilter([1.53512485958697, -2.69169618940638, 1.19839281085285], [1, -1.69065929318241, 0.73248077421585]), k2 = c.createIIRFilter([1, -2, 1], [1, -1.99004745483398, 0.99007225036621]);
    n.connect(k1).connect(k2).connect(c.destination); n.start();
    const r = await c.startRendering(), bloc = 0.4 * F, pas = 0.1 * F, z = [];
    const cum = [0, 1].map((i) => { const d = r.getChannelData(i), s = new Float64Array(d.length + 1); for (let j = 0; j < d.length; j++) s[j + 1] = s[j] + d[j] * d[j]; return s; });
    for (let i = 0; i + bloc <= r.length; i += pas) z.push(cum.reduce((u, s) => u + (s[i + bloc] - s[i]) / bloc, 0));
    const L = (x) => -0.691 + 10 * Math.log10(x), moy = (l) => l.reduce((u, v) => u + v, 0) / Math.max(1, l.length);
    const un = z.filter((x) => L(x) > -70), seuil = L(moy(un)) - 10;
    return L(moy(un.filter((x) => L(x) > seuil)));
}
export async function creteVraie(b) {
    const c = new OfflineAudioContext(2, b.length * 4, F * 4), n = c.createBufferSource(); n.buffer = b; n.connect(c.destination); n.start();
    return 20 * Math.log10(crete(await c.startRendering()));
}
/** Niveau final : gain vers la cible, puis limiteur à anticipation (5 ms) pour ne jamais dépasser le plafond. */
export async function finir(b, cible = -14.5, plafond = -2) {
    let g = db(cible - await volume(b));
    for (let essai = 0; ; essai++) {
        const o = new AudioBuffer({ length: b.length, numberOfChannels: 2, sampleRate: F }), x = [0, 1].map((i) => b.getChannelData(i)), y = [0, 1].map((i) => o.getChannelData(i));
        const P = db(plafond), A = Math.round(0.005 * F), besoin = new Float32Array(b.length), min = new Float32Array(b.length), R = 1 - Math.exp(-1 / (0.09 * F));
        for (let i = 0; i < b.length; i++) besoin[i] = Math.min(1, P / Math.max(1e-9, Math.max(Math.abs(x[0][i]), Math.abs(x[1][i])) * g));
        const file = []; for (let i = b.length - 1; i >= 0; i--) { while (file.length && besoin[file.at(-1)] >= besoin[i]) file.pop(); file.push(i); while (file[0] > i + A) file.shift(); min[i] = besoin[file[0]]; }
        let e = 1, som = A, plusBas = 1; const lisse = new Float32Array(A).fill(1);
        for (let i = 0; i < b.length; i++) { e = min[i] < e ? min[i] : e + (min[i] - e) * R; som += e - lisse[i % A]; lisse[i % A] = e; const k = som / A; plusBas = Math.min(plusBas, k); y[0][i] = x[0][i] * g * k; y[1][i] = x[1][i] * g * k; }
        const v = await volume(o), t = await creteVraie(o);
        if (essai >= 4 || Math.abs(v - cible) < 0.15) return { son: o, volume: +v.toFixed(2), crete: +t.toFixed(2), reduction: +(20 * Math.log10(plusBas)).toFixed(1) };
        g *= db(cible - v);
    }
}
export function wav(b) {
    const n = b.length, o = new DataView(new ArrayBuffer(44 + n * 6)), s = (p, x) => [...x].forEach((k, i) => o.setUint8(p + i, k.charCodeAt(0)));
    s(0, 'RIFF'); o.setUint32(4, 36 + n * 6, true); s(8, 'WAVEfmt '); o.setUint32(16, 16, true); o.setUint16(20, 1, true); o.setUint16(22, 2, true); o.setUint32(24, F, true); o.setUint32(28, F * 6, true); o.setUint16(32, 6, true); o.setUint16(34, 24, true); s(36, 'data'); o.setUint32(40, n * 6, true);
    const d = [0, 1].map((i) => b.getChannelData(i));
    for (let i = 0, p = 44; i < n; i++) for (let c = 0; c < 2; c++, p += 3) { const v = Math.max(-8388608, Math.min(8388607, Math.round(d[c][i] * 8388607))); o.setUint8(p, v & 255); o.setUint8(p + 1, (v >> 8) & 255); o.setInt8(p + 2, v >> 16); }
    return o.buffer;
}
/** Image du son : volume court (dB) par dixième de seconde, pour vérifier les baisses sous la voix et les reprises. */
export const enveloppe = (b) => { const d = b.getChannelData(0), n = F / 10, r = []; for (let i = 0; i + n <= d.length; i += n) { let s = 0; for (let j = 0; j < n; j++) s += d[i + j] ** 2; r.push(+(10 * Math.log10(s / n + 1e-9)).toFixed(1)); } return r; };

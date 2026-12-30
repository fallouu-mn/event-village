// Dessin : couleurs de l'application, personnage du logo, téléphone, doigt, textes. Canvas 2D, aucune bibliothèque.
export const L = 1920, H = 1080;
export const C = {
    orange: '#F05A1A', jour: '#FAF8F5', sable: '#F4F0E9', nuit: '#171412', encre: '#1C1917', noir: '#1A1A1A', creme: '#FAF6F0',
    gris: ['#D6CCBE', '#CFC4B5', '#DBD2C6'],
};
export const borne = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
/** Avancement de a à b (0 → 1), borné. */
export const part = (t, a, b) => borne((t - a) / (b - a));
export const mele = (a, b, p) => a + (b - a) * p;
export const doux = (p) => (p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2);
export const sortie = (p) => 1 - (1 - p) ** 4;
export const entree = (p) => p * p * p;
/** Un dépassement léger, une seule fois. */
export const ressort = (p) => (p >= 1 ? 1 : 1 - Math.exp(-6.5 * p) * Math.cos(7.2 * p));
export const va = (t, a, duree, courbe = doux) => courbe(part(t, a, a + duree));
export const alea = (s) => { let v = s; return () => ((v = (v * 9301 + 49297) % 233280) / 233280); };
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const teinte = (a, b, p) => { const x = rgb(a), y = rgb(b); return `rgb(${x.map((v, i) => Math.round(mele(v, y[i], p))).join(',')})`; };

export function fond(c, couleur) { c.fillStyle = couleur; c.fillRect(-200, -200, L + 400, H + 400); }
/** Halo chaud du soir, derrière le téléphone. */
export function halo(c, force = 1, x = 960, y = 370) {
    if (force <= 0) return;
    c.save();
    c.translate(x, y); c.scale(1, 0.66);
    const g = c.createRadialGradient(0, 0, 0, 0, 0, 1150);
    g.addColorStop(0, `rgba(154,52,18,${0.42 * force})`); g.addColorStop(0.5, `rgba(154,52,18,${0.16 * force})`); g.addColorStop(0.76, 'rgba(154,52,18,0)');
    c.fillStyle = g; c.fillRect(-1400, -1700, 2800, 3400);
    c.restore();
}
export function rond(c, x, y, r, couleur = C.orange) { if (r <= 0) return; c.fillStyle = couleur; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }

// ————— Le personnage, géométrie exacte du logo. leve : 0 = bras baissés, il attend ; 1 = bras levés, c'est le logo —————
/** logo : 'A' (fichier de main avant le lot de corrections : le filet coupe le bras gauche tout droit) ou 'B' (les deux bras entiers). */
export const reglages = { logo: 'A' };
export function personne(c, { x, y, e = 1, leve = 0, couleur = C.orange, ecart = 19, tete = 0, penche = 0, teteR = 6.6, corps = 1, alpha = 1 }) {
    c.save();
    c.globalAlpha *= alpha;
    c.translate(x, y); c.scale(e, e); c.rotate(penche); c.translate(-32, -44);
    c.fillStyle = couleur;
    const bras = (cote) => ({
        angle: mele(cote * -ecart, cote * 31, leve) * Math.PI / 180, pivot: mele(33.6, 52, leve),
        y0: mele(cote > 0 ? -3 : 3, -34, leve), h: mele(cote > 0 ? 37 : 31, 37, leve),
    });
    const d = bras(1), g = bras(-1);
    if (corps > 0) {
        c.save();
        c.globalAlpha *= corps;
        const trace = (b, m = 0) => { c.roundRect(-7 - m, b.y0 - m, 14 + 2 * m, b.h + 2 * m, 4.5 + m); };
        // Bras gauche, moins le bras droit et son filet
        c.save();
        c.beginPath(); c.rect(-300, -300, 700, 700);
        const angle = reglages.logo === 'A' ? d.angle * (1 - leve) : d.angle;
        const ici = new Path2D(), m = new DOMMatrix().translate(32, d.pivot).rotate(angle * 180 / Math.PI), bord = new Path2D();
        bord.roundRect(-8.7, d.y0 - 1.7, 17.4, d.h + 3.4, 6.2);
        ici.rect(-300, -300, 700, 700); ici.addPath(bord, m);
        c.clip(ici, 'evenodd');
        c.translate(32, g.pivot); c.rotate(g.angle); c.beginPath(); trace(g); c.fill();
        c.restore();
        c.translate(32, d.pivot); c.rotate(d.angle); c.beginPath(); trace(d); c.fill();
        c.restore();
    }
    c.beginPath(); c.arc(32 + tete, 21.2, teteR, 0, 7); c.fill();
    c.restore();
}
/** Dégradé du logo officiel, dans le repère du personnage. */
export function degradeLogo(c) { const g = c.createLinearGradient(12, 12, 52, 58); g.addColorStop(0, '#EA580C'); g.addColorStop(1, '#DB2777'); return g; }

// ————— Textes —————
const police = (taille, poids = 600) => `${poids} ${taille}px Jakarta`;
export function ecrire(c, texte, x, y, taille, { couleur = C.encre, poids = 600, alpha = 1, cale = 'center', serre = -0.03 } = {}) {
    c.save();
    c.globalAlpha *= alpha; c.fillStyle = couleur; c.font = police(taille, poids); c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    c.letterSpacing = `${(serre * taille).toFixed(2)}px`; c.wordSpacing = `${(0.07 * taille).toFixed(2)}px`;
    const l = c.measureText(texte).width - serre * taille;
    c.fillText(texte, cale === 'center' ? x - l / 2 : cale === 'right' ? x - l : x, y);
    c.restore();
    return l;
}
export function largeur(c, texte, taille, poids = 600, serre = -0.03) {
    c.save(); c.font = police(taille, poids); c.letterSpacing = `${(serre * taille).toFixed(2)}px`; c.wordSpacing = `${(0.07 * taille).toFixed(2)}px`;
    const l = c.measureText(texte).width - serre * taille; c.restore(); return l;
}
/** Titre d'un carton : les mots montent de 16 px l'un après l'autre, puis sortent ensemble. y = ligne de base. */
export function titre(c, t, texte, y, { a, z = 1e9, taille = 112, couleur = C.encre, x = 960, pas = 0.07 } = {}) {
    if (t < a || t > z + 0.2) return;
    const mots = texte.split(' '), total = largeur(c, texte, taille), dehors = va(t, z, 0.18, entree);
    let g = x - total / 2;
    mots.forEach((m, i) => {
        const p = va(t, a + i * pas, 0.28, sortie);
        ecrire(c, m, g, y + (1 - p) * 16 - dehors * 14, taille, { couleur, alpha: p * (1 - dehors), cale: 'left' });
        g += largeur(c, `${m} `, taille);
    });
}
/** Sous-titre : toujours au même endroit ; il glisse de 10 px avec un fondu. */
export function sousTitre(c, texte, visible) {
    if (visible <= 0) return;
    const taille = 60, l = largeur(c, texte, taille, 600, -0.015), h = 102, w = l + 84, y = H - 46 - h + (1 - visible) * 10;
    c.save();
    c.globalAlpha = visible; c.fillStyle = 'rgba(23,20,18,.94)';
    c.beginPath(); c.roundRect(960 - w / 2, y, w, h, h / 2); c.fill();
    ecrire(c, texte, 960, y + 71, taille, { couleur: '#FFFFFF', serre: -0.015 });
    c.restore();
}

// ————— Le téléphone : un écran filmé (390 × 844) placé par une caméra (point visé, agrandissement) —————
export const versImage = (v, x, y) => [v.cx + (x - v.x) * v.k, v.cy + (y - v.y) * v.k];
export const vue = (x, y, k, cx = 960, cy = 440) => ({ x, y, k, cx, cy });
/** Caméra : une suite de cadrages [instant, durée du mouvement, cadrage]. Très légère avancée continue : rien n'est jamais tout à fait figé. */
export function camera(t, cles, avance = 0.006) {
    let v = cles[0][2];
    for (const [a, duree, but] of cles.slice(1)) {
        const p = va(t, a, duree, doux);
        if (p <= 0) break;
        v = { x: mele(v.x, but.x, p), y: mele(v.y, but.y, p), k: Math.exp(mele(Math.log(v.k), Math.log(but.k), p)), cx: mele(v.cx, but.cx, p), cy: mele(v.cy, but.cy, p) };
    }
    return { ...v, k: v.k * (1 + avance * Math.max(0, t - cles[0][0])) };
}
export function telephone(c, image, v, { alpha = 1, clair = false, penche = 0 } = {}) {
    if (alpha <= 0) return;
    c.save();
    c.globalAlpha *= alpha;
    c.translate(v.cx, v.cy); c.rotate(penche); c.scale(v.k, v.k); c.translate(-v.x, -v.y);
    c.save();
    c.shadowColor = clair ? 'rgba(70,45,25,.30)' : 'rgba(0,0,0,.45)'; c.shadowBlur = 40 * v.k; c.shadowOffsetY = 16 * v.k;
    c.fillStyle = '#0B0A09'; c.beginPath(); c.roundRect(-9, -9, 408, 862, 55); c.fill();
    c.restore();
    c.strokeStyle = '#4A4038'; c.lineWidth = 1; c.beginPath(); c.roundRect(-9.5, -9.5, 409, 863, 55.5); c.stroke();
    c.beginPath(); c.roundRect(0, 0, 390, 844, 46); c.clip();
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    if (image) c.drawImage(image, 0, 0, 390, 844);
    c.restore();
}
/** Le doigt : le rond orange du film (la tête du personnage). appui : 0 → 1 → 0. */
export function doigt(c, x, y, { taille = 1, appui = 0, alpha = 1 } = {}) {
    if (taille <= 0 || alpha <= 0) return;
    const r = 56 * taille * (1 - 0.16 * appui);
    c.save();
    c.globalAlpha *= alpha;
    c.shadowColor = `rgba(0,0,0,${0.42 - 0.2 * appui})`; c.shadowBlur = 40 - 22 * appui; c.shadowOffsetY = 18 - 12 * appui;
    rond(c, x, y, r + 7 * taille, C.creme);
    c.restore();
    c.save(); c.globalAlpha *= alpha; rond(c, x, y, r); c.restore();
}
/** Appui bref : enfoncé en 90 ms, relevé en 180 ms. */
export const appuiA = (t, a) => (t < a - 0.09 ? 0 : t < a ? va(t, a - 0.09, 0.09, sortie) : 1 - va(t, a + 0.04, 0.18, doux));

// ————— L'orange qui déborde de la barre et suit la poignée : pointe sur la poignée, plein cadre à gauche —————
export function maree(c, p, x, y, h, x0, course, couleur = C.orange) {
    if (p <= 0) return;
    if (p >= 1.6) { fond(c, couleur); return; }
    const pointe = x0 + Math.min(p, 1) * course + Math.max(0, p - 1) * 2600, q = Math.max(0, (p - 0.35) / 0.65), a = -500 + q * 1500 + Math.max(0, p - 1) * 2600;
    const m = a + (pointe - a) * 0.5, b = y + h;
    c.fillStyle = couleur;
    c.beginPath(); c.moveTo(-10, -10); c.lineTo(a, -10); c.bezierCurveTo(m, -10, m, y, pointe, y); c.lineTo(pointe, b); c.bezierCurveTo(m, b, m, H + 10, a, H + 10); c.lineTo(-10, H + 10); c.closePath(); c.fill();
}

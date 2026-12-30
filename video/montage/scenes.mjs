// Les 34 plans du découpage. Chaque plan est une fonction du temps seul : la même seconde donne toujours la même image.
import { APPUIS, BARRES, CODE, ENTREES, LOGO, OUVERTURE, PAIEMENTS, QR, RANGS, REPRISE, SCAN, SUIVI, T, TEMPS, UNE, VERBES } from './gestes.mjs';
import { cadre, course, duree, ecran, ecranBarre } from './ecrans.mjs';
import {
    alea, appuiA, borne, C, camera, doigt as dessinerDoigt, doux, ecrire, entree, fond, H, halo, L, largeur, maree, mele, part, personne, ressort, rond, sortie, teinte, telephone, titre, va, versImage, vue, degradeLogo,
} from './outils.mjs';

export const officiels = {}; // logos officiels (images), posés par film.mjs
export const flous = [];     // fenêtres de flou de mouvement : mouvements rapides seulement
const flou = (a, d) => { flous.push([a, a + d]); return a; };

// ————— Aides —————
/** Sous la barre plein cadre, l'écran d'avant reste en place, mais son doigt devient celui de la barre : il est noté, pas dessiné. */
let muet = false, dernierDoigt = [1330, 1010];
const doigt = (c, x, y, o) => { if (muet) dernierDoigt = [x, y]; else dessinerDoigt(c, x, y, o); };
/** L'écran montré à l'instant t : [étape, instant de départ, vitesse]. */
const suite = (t, liste) => { let s = liste[0]; for (const e of liste) if (t >= e[1]) s = e; return ecran(s[0], Math.max(0, t - s[1]) * (s[2] ?? 1)); };
/** Trajet du doigt : [instant d'arrivée, durée, point de l'image ou fonction]. Entre deux points, une courbe légère. */
function trajet(t, points) {
    const pt = (p) => (typeof p === 'function' ? p() : p);
    let q = pt(points[0][2]);
    for (const [a, d, p] of points.slice(1)) {
        const k = va(t, a - d, d, doux);
        if (k <= 0) break;
        const b = pt(p), dx = b[0] - q[0], dy = b[1] - q[1], arc = Math.sin(k * Math.PI) * 0.06;
        q = [q[0] + dx * k - dy * arc, q[1] + dy * k + dx * arc];
    }
    return q;
}
const DEHORS = [1560, 1260];
/** Où poser le doigt sur un élément sans cacher son texte : à droite d'un bouton large, au coin d'un petit. */
const prise = (b) => (b.w > 150 ? [b.x + b.w - Math.min(30, b.w * 0.14), b.y + b.h * 0.72] : [b.cx + 7, b.cy + 9]);
const viser = (b, k, dy = 0, cy = 440) => vue(195, b.cy + dy, k, 960, cy);
const PLEIN = vue(195, 422, 1.05, 960, 492);
/** Orange plein cadre qui se referme sur le doigt : le rond du film reprend sa taille. */
function iris(c, t, a, d, x, y) {
    const p = va(t, a, d, doux);
    if (p >= 1) return;
    rond(c, mele(960, x, p), mele(540, y, p), Math.exp(mele(Math.log(1240), Math.log(63), p)), C.orange);
}
/** Deux écrans d'une même page, l'un poussant l'autre, comme un défilement. */
function pousse(a, b, p) {
    if (p <= 0) return a;
    if (p >= 1 || !a || !b) return b;
    const o = new OffscreenCanvas(a.width, a.height), c = o.getContext('2d'), h = a.height;
    c.drawImage(a, 0, -p * h * 0.5); c.drawImage(b, 0, h * (1 - p), a.width, h);
    return o;
}

/** Le contenu change sur place : même feuille, un écran fond dans l'autre. */
function fondu(a, b, p) {
    if (p <= 0) return a;
    if (p >= 1 || !a || !b) return b;
    const o = new OffscreenCanvas(b.width, b.height), c = o.getContext('2d');
    c.drawImage(a, 0, 0, b.width, b.height); c.globalAlpha = p; c.drawImage(b, 0, 0);
    return o;
}

// ————— 1 à 7 : le problème, la promesse —————
const FILE = (() => {
    const h = alea(7), l = [];
    for (let i = 0; i < 13; i++) {
        const nous = i === 0, gris = C.gris[Math.floor(h() * 3)];
        l.push({ x: 176 + i * 170 + (nous ? 0 : (h() - 0.5) * 14), y: 742 + (nous ? 0 : (h() - 0.5) * 10), couleur: nous ? C.orange : gris, ecart: 16 + h() * 4, tete: nous ? -2 : (h() - 0.5) * 3 });
    }
    return l;
})();
const PAS_FILE = [1.55, 0.42];
function laFile(c, t, disparait = 0, garder = []) {
    FILE.forEach((p, i) => {
        if (garder.includes(i) && disparait > 0) return;
        const pas = va(t, PAS_FILE[0] + (12 - i) * 0.018, PAS_FILE[1], doux) * 30, souffle = Math.sin(t * 1.9 + i * 1.3) * 0.7;
        const penche = i === 0 ? (va(t, 2.05, 0.35, doux) - va(t, 2.75, 0.3, doux)) * 0.11 : 0;
        personne(c, { ...p, x: p.x + pas, y: p.y + souffle + disparait * 40, e: 4.5, penche, alpha: 1 - disparait });
    });
}
const TETES = [[2, -78], [1, 0], [0, 78]]; // les trois têtes de la bulle, l'orange en dernier
const teteDe = (i) => [FILE[i].x + 30 + FILE[i].tete * 4.5, FILE[i].y + (21.2 - 44) * 4.5];
const POINT = 17, PHRASE3 = 'Pour manger, on attend';
function pointsPhrase(c) {
    const l = largeur(c, PHRASE3, 112), total = l + 20 + 34 * 3 + 24 * 2, g = 960 - total / 2;
    return { g, l, y: 561, x: [0, 1, 2].map((i) => g + l + 20 + 17 + i * 58) };
}
flou(3.0, 0.45); flou(5.05, 0.4);
function probleme(c, t) {
    fond(c, C.jour);
    const YT = 392;
    if (t < 3.3) {
        titre(c, t, 'À Dakar,', YT, { a: 0.12, z: 0.98 });
        titre(c, t, 'Pour sortir, on fait la queue.', YT, { a: 1.14, z: 2.98 });
        laFile(c, t, va(t, 3.0, 0.3, doux), [0, 1, 2]);
    }
    if (t >= 3.0) {
        titre(c, t, 'Pour fêter, on négocie.', YT, { a: 3.12, z: 5.02 });
        const p = va(t, 3.0, 0.42, doux), q = va(t, 5.08, 0.36, doux), bulle = va(t, 3.16, 0.28, sortie) * (1 - va(t, 5.0, 0.16, entree));
        if (bulle > 0) {
            c.save(); c.globalAlpha = bulle; c.translate(960, 640); c.scale(mele(0.94, 1, bulle), mele(0.94, 1, bulle));
            c.shadowColor = 'rgba(70,45,25,.16)'; c.shadowBlur = 40; c.shadowOffsetY = 12; c.fillStyle = '#FFFFFF';
            const b = new Path2D(); b.roundRect(-210, -100, 420, 200, 100); const q0 = new Path2D('M-96 88 Q-150 126 -222 118 Q-180 104 -176 40 Z'); c.fill(q0); c.fill(b); c.shadowColor = 'transparent'; c.fill(q0); c.restore();
        }
        const f = pointsPhrase(c);
        TETES.forEach(([i, dx], rang) => {
            const [x0, y0] = teteDe(i), vit = part(t, 3.5, 3.7) * (1 - part(t, 4.85, 5.05)), saut = -Math.max(0, Math.sin((t - 3.5) * 5.2 - rang * 0.75)) * 24 * vit;
            const x = mele(mele(x0, 960 + dx, p), f.x[rang], q), y = mele(mele(y0, 640, p) + saut, f.y - POINT, q) - Math.sin(p * Math.PI) * 60;
            if (p < 1) { const k = FILE[i]; personne(c, { ...k, x: k.x + 30, y: k.y + p * 30, e: 4.5, corps: 1 - part(p, 0, 0.55), teteR: 0 }); }
            if (rang < 2 || t < OUVERTURE[0]) rond(c, x, y, mele(mele(6.6 * 4.5, 26, p), POINT, q), FILE[i].couleur);
        });
        if (t >= 5.1) titre(c, t, PHRASE3, f.y, { a: 5.16, x: f.g + f.l / 2 });
    }
}
// Logo sur l'orange, en blanc cassé : le symbole, puis le nom (forme officielle)
const S5 = 6.2, LARGE5 = 248.25 * S5, X5 = 960 - LARGE5 / 2, Y5 = 540 - 24.2 * S5 - 30;
const POINT6 = { taille: 230, y: 610, r: 25 };
flou(OUVERTURE[0], 0.75); flou(LOGO.naissance - 0.2, 0.7);
VERBES.forEach((v) => flou(v, 0.3));
function promesse(c, t) {
    const [a, b] = OUVERTURE;
    if (t < b + 0.25) {
        probleme(c, Math.min(t, a - 0.001));
        const f = pointsPhrase(c), p = va(t, a, b - a, doux), x = mele(f.x[2], L + 160, p), y = f.y - POINT;
        // Le point grossit en partant, sa trace ouvre l'image
        const r = mele(POINT, 90, va(t, a, 0.3, doux));
        if (p > 0) { rond(c, f.x[2], y, POINT + 3, C.jour); maree(c, borne(p * 1.0) + va(t, b - 0.06, 0.3, entree) * 0.6, x, y - r, r * 2, f.x[2], L + 160 - f.x[2]); }
        rond(c, x, y, r);
        if (t < b) return;
    }
    fond(c, C.orange);
    const n = LOGO.naissance, blanc = C.creme;
    const verbe = va(t, VERBES[0] - 0.24, 0.24, doux), ecart = va(t, n + 0.42, 0.42, doux);
    // Le point tombe, rebondit ; les bras se lèvent sous lui ; le nom s'écrit ; puis tout se replie dans le point
    const chute = va(t, n - 0.26, 0.26, entree), rebond = t > n ? Math.abs(Math.sin(Math.min(1, (t - n) / 0.36) * Math.PI)) * 74 * Math.exp(-(t - n) * 4) : 0;
    const xLogo = mele(960, X5 + (32 - 5.4) * S5, ecart), yLogo = Y5 + (44 - 11.8) * S5, tx = xLogo, ty = yLogo + (21.2 - 44) * S5;
    if (t < VERBES[0] + 0.02 && t > n - 0.27) {
        const y = mele(-80, ty, chute) - rebond;
        const leve = va(t, n + 0.2, 0.5, ressort), corps = va(t, n + 0.08, 0.2, sortie) * (1 - part(verbe, 0, 0.5));
        const pos6 = positions6(c, 0), px = mele(tx, pos6.point, verbe), py = mele(y, POINT6.y - POINT6.r, verbe);
        if (corps > 0) personne(c, { x: xLogo, y: yLogo, e: S5, leve, couleur: blanc, corps, teteR: 0, ecart: 10 });
        rond(c, px, py, mele(6.6 * S5, POINT6.r, verbe), verbe > 0.5 ? C.noir : blanc);
        // Le nom : la vraie forme officielle, découverte de gauche à droite
        const nom = va(t, n + 0.5, 0.5, doux) * (1 - part(verbe, 0, 0.4));
        if (nom > 0 && officiels.nomBlanc) {
            c.save(); c.globalAlpha = Math.min(1, nom * 1.6); c.beginPath(); c.rect(X5 + 58 * S5, 0, (LARGE5 - 58 * S5) * nom + 4, H); c.clip();
            c.drawImage(officiels.nomBlanc, X5 - (1 - nom) * 34, Y5, LARGE5, 48.4 * S5); c.restore();
        }
    }
    if (t >= VERBES[0] - 0.06) {
        let i = 0; VERBES.forEach((v, k) => { if (t >= v - 0.02) i = k; });
        const dehors = va(t, T(12) - 0.16, 0.18, entree), p = va(t, VERBES[i] - 0.02, 0.24, sortie), avant = positions6(c, Math.max(0, i - 1)), ici = positions6(c, i);
        const g = mele(avant.g, ici.g, i ? p : 1);
        c.save(); c.translate(0, -dehors * 20); c.globalAlpha = 1 - dehors;
        ecrire(c, 'On', g, POINT6.y, POINT6.taille, { couleur: C.noir, cale: 'left', alpha: i ? 1 : va(t, VERBES[0] - 0.06, 0.2, sortie) });
        if (i && p < 1) ecrire(c, MOTS[i - 1], mele(avant.verbe, ici.verbe, p), POINT6.y - p * 46, POINT6.taille, { couleur: C.noir, cale: 'left', alpha: 1 - part(p, 0, 0.6) });
        ecrire(c, MOTS[i], mele(i ? avant.verbe : ici.verbe, ici.verbe, p), POINT6.y + (1 - p) * 46, POINT6.taille, { couleur: C.noir, cale: 'left', alpha: p });
        if (t >= VERBES[0] + 0.02) rond(c, mele(avant.point, ici.point, i ? p : 1), POINT6.y - POINT6.r - Math.sin(p * Math.PI) * 26, POINT6.r, C.noir);
        c.restore();
    }
}
const MOTS = ['sort', 'fête', 'mange'];
function positions6(c, i) {
    const on = largeur(c, 'On ', POINT6.taille), m = largeur(c, MOTS[i], POINT6.taille), g = 960 - (on + m + 20 + 2 * POINT6.r) / 2;
    return { g, verbe: g + on, point: g + on + m + 18 + POINT6.r };
}

// ————— 7 à 11 : le billet, une seule prise de vue continue dans l'application en sombre —————
flou(T(12), 0.7);
function camSoir(t) {
    const carte = cadre('accueil.repos', 'carte'), bouton = cadre('accueil.repos', 'bouton'), date = cadre('fiche.haut', 'date'), lieu = cadre('fiche.haut', 'lieu'), achat = cadre('fiche.haut', 'barre');
    const plus = cadre('billets.repos', 'plus'), total = cadre('billets.total', 'barre'), w = cadre('paiement.repos', 'wave'), o = cadre('paiement.repos', 'om');
    const milieu = (Math.min(w.y, o.y) + Math.max(w.y + w.h, o.y + o.h)) / 2;
    return camera(t, [
        [T(12), 0, PLEIN],
        [T(16) - 0.1, 1.5, vue(195, carte.y + carte.h * 0.42, 1.75)],
        [T(20) - 0.1, 1.0, viser(bouton, 2.3, -70)],
        [APPUIS.reserver + 0.16, 0.75, vue(195, 300, 1.42, 960, 420)],
        [T(24) + 0.42, 0.6, viser(date, 2.5, 6)],
        [T(26.1), 0.5, viser(lieu, 2.5, 0)],
        [T(27.6), 0.65, viser(achat, 2.3, -30, 500)],
        [T(29.4), 0.7, vue(195, 520, 1.5, 960, 470)],
        [APPUIS.choisir + 0.12, 0.6, vue(195, plus.cy, 2.1, 960, 380)],
        [APPUIS.plusDeux + 0.14, 0.45, vue(195, total.cy, 2.1, 960, 700)],
        [APPUIS.acheter + 0.04, 0.42, vue(195, milieu, 2.6, 960, 330)], // le prestataire de paiement, au-dessus des deux boîtes, reste hors champ
    ]);
}
const ecranSoir = (t) => suite(t, [
    ['accueil.repos', 0], ['fiche.haut', APPUIS.reserver + 0.12], ['fiche.choisir', APPUIS.choisir],
    ['billets.repos', APPUIS.choisir + Math.min(0.55, duree('fiche.choisir'))], ['billets.un', APPUIS.plusUn], ['billets.deux', APPUIS.plusDeux], ['billets.total', APPUIS.acheter - 0.1], ['billets.acheter', APPUIS.acheter],
    ['paiement.repos', APPUIS.acheter + Math.min(0.62, duree('billets.acheter'))], ['paiement.om', APPUIS.om], ['paiement.wave', APPUIS.wave],
]);
function soir(c, t) {
    fond(c, C.nuit); halo(c);
    const v = camSoir(t), arrive = va(t, T(12), 0.6, sortie);
    const fiche = va(t, APPUIS.reserver + 0.12, 0.36, doux); // la fiche pousse l'accueil : l'instant de chargement n'apprend rien
    telephone(c, fiche > 0 && fiche < 1 ? pousse(ecran('accueil.repos'), ecran('fiche.haut'), fiche) : ecranSoir(t), { ...v, cy: v.cy + (1 - arrive) * 60 });
    const vers = (b) => () => versImage(v, ...prise(b));
    if (t > T(20)) {
        const d = trajet(t, [
            [0, 0, DEHORS], [APPUIS.reserver, 0.7, vers(cadre('accueil.repos', 'bouton'))], [T(25), 0.6, () => [1480, 900]], [T(27.6), 0.4, () => [1420, 860]],
            [APPUIS.choisir, 0.6, vers(cadre('fiche.haut', 'choisir'))], [APPUIS.plusUn, 0.42, vers(cadre('billets.repos', 'plus'))], [APPUIS.acheter, 0.42, vers(cadre('billets.total', 'acheter'))],
            [APPUIS.om, 0.5, vers(cadre('paiement.repos', 'om'))], [APPUIS.wave, 0.5, vers(cadre('paiement.repos', 'wave'))],
        ]);
        const tape = Math.max(...['reserver', 'choisir', 'plusUn', 'plusDeux', 'acheter', 'om', 'wave'].map((k) => appuiA(t, APPUIS[k])));
        const libre = va(t, T(24), 0.2) * (1 - va(t, T(29.6), 0.2)); // pendant la lecture de la fiche, le doigt s'efface
        doigt(c, ...d, { appui: tape, taille: mele(1, 0.0, libre) });
    }
}
function versLeBouton(c, t) {
    soir(c, t);
    // L'orange se resserre et devient le vrai bouton
    const p = va(t, T(12), 0.6, doux), fin = va(t, T(12) + 0.52, 0.22, doux);
    if (fin < 1) {
        const b = cadre('accueil.repos', 'bouton'), v = camSoir(t), [x, y] = versImage(v, b.x, b.y), w = b.w * v.k, h = b.h * v.k;
        c.save(); c.globalAlpha = 1 - fin; c.fillStyle = C.orange; c.beginPath();
        c.roundRect(mele(-20, x, p), mele(-20, y, p), mele(L + 40, w, p), mele(H + 40, h, p), mele(0, h / 2, Math.min(1, p * 1.5))); c.fill(); c.restore();
    }
}

// ————— La barre, plein cadre : trois fois le même geste, au même endroit de l'image —————
const K = 4.6;
for (const [a, b] of Object.values(BARRES)) { flou(a, b - a + 0.35); flou(a - 0.55, 0.4); }
const geste = (p) => (p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2);
function laBarre(c, t, etape, [a, b], fondDe, v) {
    dernierDoigt = [1330, 1010];
    muet = true; fondDe(c, t); muet = false;
    const [dx0, dy0] = dernierDoigt;
    const piste = cadre(etape, 'piste'), poignee = cadre(etape, 'poignee');
    const g = va(t, a - 0.5, 0.36, doux); // la barre quitte le téléphone et vient au premier plan
    if (g <= 0) { dessinerDoigt(c, dx0, dy0); return; }
    const [xa, ya] = versImage(v, piste.x, piste.y), k = Math.exp(mele(Math.log(v.k), Math.log(K), g)), x0 = mele(xa, 960 - piste.w * K / 2, g), y0 = mele(ya, 540 - piste.h * K / 2, g);
    c.save(); c.globalAlpha = g; c.fillStyle = etape === 'barre.billet' ? C.nuit : C.jour; c.fillRect(0, 0, L, H); if (etape === 'barre.billet') halo(c, 1, 960, 540); c.restore();
    const p = geste(part(t, a, b)), apres = va(t, b - 0.02, 0.34, entree) * 0.6, im = ecranBarre(etape, p);
    const hx = x0 + (poignee.cx - piste.x) * k, cy = y0 + piste.h * k / 2, dx = course(etape) * k;
    maree(c, p, hx, y0, piste.h * k, hx, dx);
    if (im) {
        const s = im.width / 390;
        c.save(); c.beginPath(); c.roundRect(x0, y0, piste.w * k, piste.h * k, piste.h * k / 2); c.clip();
        c.imageSmoothingQuality = 'high'; c.drawImage(im, piste.x * s, piste.y * s, piste.w * s, piste.h * s, x0, y0, piste.w * k, piste.h * k); c.restore();
    }
    // Le doigt devient la poignée
    const pose = va(t, a - 0.2, 0.2, doux), venue = va(t, a - 0.62, 0.42, doux);
    if (t < a + 0.12) {
        const r = mele(1, poignee.w * K / 2 / 56, pose);
        c.save(); c.globalAlpha = 1 - va(t, a - 0.04, 0.14, doux); doigt(c, mele(dx0, hx, venue), mele(dy0, cy, venue), { taille: r, appui: 0 }); c.restore();
    }
    if (apres > 0) maree(c, 1 + apres, hx, y0, piste.h * k, hx, dx);
}

// ————— 13, 14 : validez, confirmé. Sur l'orange —————
flou(T(46) - 0.36, 0.5);
function confirme(c, t, { entreeA, attente, confirmee, quand, cles }) {
    fond(c, C.orange);
    const arrive = va(t, entreeA, 0.5, sortie), v = camera(t, cles, 0.004);
    telephone(c, suite(t, attente ? [[attente, entreeA], [confirmee, quand]] : [[confirmee, quand]]), { ...v, cy: v.cy + (1 - arrive) * 900 });
}
const billetConfirme = (c, t) => {
    const e = cadre('validation.attente', 'etapes'), m = cadre('validation.confirmee', 'message');
    confirme(c, t, { entreeA: T(46) - 0.36, attente: 'validation.attente', confirmee: 'validation.confirmee', quand: PAIEMENTS.billet - 0.05, cles: [[T(46) - 0.4, 0, viser(e, 2.6, 0, 660)], [T(50) - 0.2, 0.7, viser(m, 1.75, 40)], [T(52.4), 1.2, vue(195, 422, 1.12, 960, 480)]] });
};

// ————— 15 à 17 : le billet et son code, l'entrée —————
flou(T(56), 0.5); flou(T(67) - 0.1, 0.6); flou(SCAN, 0.4);
function leCode(c, t) {
    fond(c, C.nuit); halo(c, 0.8);
    const b = cadre('billets.liste', 'billet'), q = cadre('billets.liste', 'qr'), n = cadre('qr.neuf', 'code'), s = cadre('qr.neuf', 'compte');
    const bas = Math.max(n.y + n.h, s.y + s.h);
    const v = camera(t, [[T(56), 0, vue(195, b.cy, 1.3, 960, 450)], [T(57.4), 0.8, viser(q, 1.75)], [APPUIS.qr + 0.1, 0.8, vue(195, (n.y + bas) / 2, Math.min(2.05, 850 / (bas - n.y + 30)), 960, 450)]]);
    const im = suite(t, [['billets.liste', 0], ['billets.qr', APPUIS.qr], ['qr.3', QR.trois], ['qr.2', QR.deux], ['qr.1', QR.un], ['qr.neuf', QR.neuf], ['qr.neuf2', QR.neuf + 0.8]]);
    telephone(c, im, v);
    const but = versImage(v, ...prise(q));
    if (t < T(56) + 0.52) iris(c, t, T(56), 0.52, 1400, 800);
    else if (t < APPUIS.qr + 0.6) doigt(c, ...trajet(t, [[0, 0, [1400, 800]], [APPUIS.qr, 0.6, but]]), { appui: appuiA(t, APPUIS.qr), taille: 1 - va(t, APPUIS.qr + 0.25, 0.25) });
}
function aLEntree(c, t) {
    const a = T(67), p = va(t, a - 0.06, 0.55, doux);
    fond(c, C.nuit); halo(c);
    const n = cadre('entree.cliente', 'code'), cam = cadre('scanner.approche', 'camera'), approche = va(t, a + 0.8, 0.9, doux);
    // Le scanner du contrôleur arrive de droite ; le billet de la cliente s'écarte puis s'approche de lui
    telephone(c, suite(t, [['scanner.repos', 0], ['scanner.approche', a + 0.9]]), vue(195, mele(422, cam.cy, 0.3), 1.12, mele(2300, 1330, p), 480));
    telephone(c, ecran('entree.cliente'), vue(195, n.cy, mele(1.9, 1.12, p), mele(960, mele(560, 690, approche), p), mele(450, 440, p)), { penche: approche * 0.05 });
}
function entreeValidee(c, t) {
    aLEntree(c, SCAN - 0.001);
    // Le vert du vrai écran remplit l'image, à l'instant où la musique revient
    const p = va(t, SCAN - 0.02, 0.34, doux), m = cadre('scanner.valide', 'valide'), nom = cadre('scanner.valide', 'nom');
    const im = ecran('scanner.valide', t - SCAN + 0.02), v = vue(195, mele(422, (m.cy + nom.cy) / 2, p), mele(1.12, 2.6, p), mele(1330, 960, p), mele(480, 662, p)); // le verdict, la place et le nom ; rien d'autre
    const vert = couleurDe(im, 0.5, 0.06);
    rond(c, v.cx, v.cy, p * 1500, vert);
    telephone(c, im, camera(t, [[SCAN, 0, v]], 0.012));
}
const pixels = new WeakMap();
/** Couleur d'un point d'un écran filmé (le vert du scanner, tel qu'il est vraiment). */
function couleurDe(im, x, y) {
    if (!im) return '#15803D';
    if (!pixels.has(im)) { const o = new OffscreenCanvas(1, 1), c = o.getContext('2d'); c.drawImage(im, im.width * x, im.height * y, 4, 4, 0, 0, 1, 1); const [r, g, b] = c.getImageData(0, 0, 1, 1).data; pixels.set(im, `rgb(${r},${g},${b})`); }
    return pixels.get(im);
}

// ————— 18 : le cercle du sabar —————
const CERCLE = (() => {
    const pts = [], N = 18; for (let i = 0; i < 3600; i++) { const w = i / 3600 * 2 * Math.PI - Math.PI / 2; pts.push([960 + Math.cos(w) * 640, 440 + Math.sin(w) * 344]); }
    const pas = pts.map((p, i) => Math.hypot(p[0] - pts[(i + 1) % 3600][0], p[1] - pts[(i + 1) % 3600][1])), tour = pas.reduce((u, v) => u + v, 0), l = [];
    let d = 0; pas.forEach((x, i) => { if (d >= l.length * tour / N && l.length < N) l.push(pts[i]); d += x; });
    return l;
})();
flou(T(76), 0.4);
function leCercle(c, t) {
    const a = T(76);
    if (t < a + 0.42) { entreeValidee(c, a - 0.001); rond(c, 960, 440, va(t, a, 0.42, doux) * 1300, C.orange); } else fond(c, C.orange);
    CERCLE.forEach(([x, y], i) => {
        const p = va(t, a + 0.18 + i * 0.025, 0.4, sortie), bat = Math.max(0, Math.sin((t - a) / TEMPS * Math.PI)) * 6;
        if (p > 0) { const k = mele(1.5, 1, p) - bat * 0.004; rond(c, 960 + (x - 960) * k, 440 + (y - 440) * k, 38 * Math.min(1, p * 1.6), C.noir); }
    });
    const n = va(t, a + 0.36, 0.25, sortie);
    if (n > 0) personne(c, { x: 960, y: 574 + (1 - n) * 20, e: 4.6, leve: va(t, T(78) - 0.1, 0.5, ressort), couleur: C.jour, alpha: n });
    titre(c, t, 'On fête.', 362, { a: a + 0.5, couleur: C.noir });
}

// ————— 19 à 22 : la salle, en clair —————
flou(T(80), 0.5);
function camSalle(t) {
    const carte = cadre('salles.carte', 'carte'), g = cadre('salle.haut', 'galerie'), inv = cadre('salle.infos', 'invites', 'apres'), prix = cadre('salle.infos', 'prix', 'apres');
    const j = cadre('salle.calendrier', 'jour', 'apres'), r = cadre('salle.acompte', 'reserver');
    return camera(t, [
        [T(80), 0, PLEIN], [T(83), 0.9, vue(195, carte.cy, Math.min(2, 780 / carte.h), 960, 450)], [APPUIS.salle + 0.14, 0.55, vue(195, g.cy + 20, Math.min(2.2, 760 / g.h), 960, 440)],
        [T(90.6), 0.7, vue(195, (inv.cy + prix.cy) / 2, Math.min(2.2, 640 / (Math.abs(prix.cy - inv.cy) + 120)), 960, 440)],
        [T(93) - 0.1, 0.6, viser(j, 2.1, 10)], [T(96.2), 0.6, viser(r, 2.1, -90, 500)], [APPUIS.reserverSalle + 0.2, 0.4, vue(195, 520, 1.6, 960, 470)],
    ]);
}
const ecranSalle = (t) => suite(t, [
    ['salles.haut', 0], ['salles.defile', T(80) + 0.55], ['salles.carte', T(80) + 0.6 + duree('salles.defile')], ['salle.haut', APPUIS.salle + 0.16], ['salle.photo2', APPUIS.photo2], ['salle.photo3', APPUIS.photo3],
    ['salle.infos', T(90.4)], ['salle.calendrier', T(93) - 0.1], ['salle.jour', APPUIS.jour], ['salle.acompte', T(96.2)], ['salle.reserver', APPUIS.reserverSalle],
]);
function salle(c, t) {
    fond(c, C.jour);
    const v = camSalle(t), arrive = va(t, T(80), 0.5, sortie);
    let im = ecranSalle(t);
    // De la liste à la fiche, puis d'un endroit de la fiche à l'autre : la page pousse la page
    const passage = [[APPUIS.salle + 0.16, 'salles.carte', 'salle.haut'], [T(96.2), 'salle.jour', 'salle.acompte']].find(([a]) => t >= a && t < a + 0.32);
    if (passage) im = pousse(ecran(passage[1], 9), ecran(passage[2]), va(t, passage[0], 0.32, doux));
    telephone(c, im, { ...v, cy: v.cy + (1 - arrive) * 200 }, { clair: true });
    if (t < T(80) + 0.52) { iris(c, t, T(80), 0.52, 1420, 820); return; }
    const vers = (b) => () => versImage(v, ...prise(b)), carte = cadre('salles.carte', 'carte');
    const d = trajet(t, [
        [0, 0, [1420, 820]], [APPUIS.salle, 0.6, () => versImage(v, 330, carte.cy)], [APPUIS.photo2, 0.45, vers(cadre('salle.haut', 'suivante'))], [T(91.4), 0.5, [1500, 860]],
        [APPUIS.jour, 0.55, () => { const j = cadre('salle.calendrier', 'jour', 'apres'); return versImage(v, j.cx + 15, j.y + j.h * 0.95); }], [APPUIS.reserverSalle, 0.5, vers(cadre('salle.acompte', 'reserver'))], [T(99.6), 0.5, [1330, 1010]],
    ]);
    doigt(c, ...d, { appui: Math.max(...['salle', 'photo2', 'photo3', 'jour', 'reserverSalle'].map((k) => appuiA(t, APPUIS[k]))) });
}
const salleConfirmee = (c, t) => {
    const m = cadre('salle.confirmee', 'message');
    confirme(c, t, { entreeA: T(103) - 0.1, confirmee: 'salle.confirmee', quand: PAIEMENTS.salle - 0.35, cles: [[T(103) - 0.2, 0, viser(m, 2.3, 0, 500)], [T(105.6), 1.2, vue(195, m.cy + 60, 1.5, 960, 450)]] });
};
flou(T(103) - 0.1, 0.45);

// ————— 24 : le grand bol —————
flou(T(108), 0.5);
const TETE_BOL = [960 + Math.cos(3 / 7 * 2 * Math.PI - Math.PI / 2 + Math.PI / 7) * 372, 440 + Math.sin(3 / 7 * 2 * Math.PI - Math.PI / 2 + Math.PI / 7) * 372];
function leBol(c, t) {
    const a = T(108), dehors = va(t, T(112) - 0.05, 0.4, doux);
    fond(c, C.sable);
    const p = va(t, a + 0.05, 0.4, sortie);
    c.save(); c.translate(960, 440 - dehors * 900); c.scale(mele(0.92, 1, p), mele(0.92, 1, p)); c.translate(-960, -440);
    c.save(); c.shadowColor = 'rgba(70,45,25,.14)'; c.shadowBlur = 60; c.shadowOffsetY = 20; rond(c, 960, 440, 300, '#FFFFFF'); c.restore();
    rond(c, 960, 440, 270, '#F6E3D3');
    for (let i = 0; i < 7; i++) {
        if (i === 3) continue;
        const w = i / 7 * 2 * Math.PI - Math.PI / 2 + Math.PI / 7, q = va(t, a + 0.2 + ((i + 3) % 7) * 0.07, 0.4, sortie), r = mele(620, 372, q);
        if (q > 0) rond(c, 960 + Math.cos(w) * r, 440 + Math.sin(w) * r, 50, C.gris[1]);
    }
    titre(c, t, 'On mange.', 472, { a: a + 0.62, taille: 90 });
    c.restore();
    // La nôtre arrive la dernière : l'orange plein cadre se referme sur elle, près du bol, puis elle s'assied
    const reste = va(t, a + 0.95, 0.4, doux), x = mele(1330, TETE_BOL[0], reste), y = mele(980, TETE_BOL[1], reste);
    if (t < a + 0.52) iris(c, t, a, 0.52, 1330, 980);
    else { const q = dehors; doigt(c, mele(x, 1400, q), mele(y, 800, q), { taille: mele(50 / 56, 1, q) }); }
}

// ————— 25 à 27 : le repas —————
flou(T(112) - 0.05, 0.5);
const PLAT2 = T(113.9), PLAT3 = T(115.3); // calés sur la voix : « Yassa, dibi, thiéboudienne »
function camRepas(t) {
    const r = cadre('plats.repos', 'rangee'), aj = cadre('menu.feuille', 'ajouter'), li = cadre('panier.livraison', 'touche'), co = cadre('panier.commander', 'commander');
    return camera(t, [[T(112), 0, PLEIN], [T(112.7), 0.8, vue(195, r.cy, Math.min(2, 800 / r.h), 960, 440)], [T(120) - 0.1, 0.5, viser(aj, 1.75, -150, 470)], [APPUIS.panier + 0.06, 0.44, viser(li, 2.4, 0, 760)], [APPUIS.livraison + 0.42, 0.5, viser(co, 1.9, -120, 480)]]);
}
function repas(c, t) {
    if (t < T(112) + 0.4) leBol(c, t); else fond(c, C.sable);
    const v = camRepas(t), arrive = va(t, T(112) - 0.02, 0.5, sortie);
    if (arrive <= 0) return;
    let im = suite(t, [['plats.repos', 0], ['plats.2', PLAT2], ['plats.3', PLAT3], ['menu.feuille', T(120) - 0.1], ['menu.ajouter', APPUIS.ajouter], ['menu.panier', APPUIS.panier], ['panier.livraison', APPUIS.livraison], ['panier.commander', APPUIS.livraison + 0.42]]);
    const pas = [[T(120) - 0.1, 'plats.3', 'menu.feuille'], [APPUIS.livraison + 0.42, 'panier.livraison', 'panier.commander', fondu]].find(([a]) => t >= a && t < a + 0.3);
    if (pas) im = (pas[3] ?? pousse)(ecran(pas[1], 9), ecran(pas[2]), va(t, pas[0], 0.3, doux));
    telephone(c, im, { ...v, cy: v.cy + (1 - arrive) * 1000 }, { clair: true });
    if (t < T(112) + 0.36) { doigt(c, mele(TETE_BOL[0], 1400, va(t, T(112) - 0.05, 0.4)), mele(TETE_BOL[1], 800, va(t, T(112) - 0.05, 0.4)), {}); return; }
    const r = cadre('plats.repos', 'rangee'), vers = (b) => () => versImage(v, ...prise(b)), d = () => versImage(v, 300, r.cy), g = () => versImage(v, 110, r.cy);
    const p = trajet(t, [[0, 0, [1400, 800]], [PLAT2 - 0.04, 0.5, d], [PLAT2 + 0.34, 0.36, g], [PLAT3 - 0.04, 0.3, d], [PLAT3 + 0.34, 0.36, g], [APPUIS.ajouter, 0.55, vers(cadre('menu.feuille', 'ajouter'))], [APPUIS.panier, 0.36, vers(cadre('menu.panier', 'touche'))], [APPUIS.livraison, 0.42, vers(cadre('panier.livraison', 'touche'))], [APPUIS.commander, 0.4, vers(cadre('panier.commander', 'commander'))]]);
    const tenu = Math.max(...[PLAT2, PLAT3].map((a) => va(t, a - 0.1, 0.08) * (1 - va(t, a + 0.32, 0.12))));
    doigt(c, ...p, { appui: Math.max(tenu, ...['ajouter', 'panier', 'livraison', 'commander'].map((k) => appuiA(t, APPUIS[k]))) });
}
flou(T(127.6), 0.45);
const commandeConfirmee = (c, t) => {
    const m = cadre('commande.confirmee', 'message');
    confirme(c, t, { entreeA: T(127.6), confirmee: 'commande.confirmee', quand: PAIEMENTS.commande - 0.05, cles: [[T(127.6), 0, viser(m, 1.75, 40)]] });
};

// ————— 28, 29 : le suivi, puis le code de remise —————
flou(T(130), 0.5); flou(T(138) - 0.1, 0.6);
const ETAPES = Object.entries(SUIVI);
function suivi(c, t) {
    const a = T(130);
    fond(c, C.sable);
    const f = cadre('suivi.RECUE', 'frise'), v = camera(t, [[a, 0, vue(195, f.cy, Math.min(1.75, 830 / f.h), 1010, 450)]]), arrive = va(t, a, 0.5, sortie);
    telephone(c, suite(t, [['suivi.RECUE', 0], ...ETAPES.map(([k, x]) => [`suivi.${k}`, x])]), { ...v, cy: v.cy + (1 - arrive) * 200 }, { clair: true });
    // Le rond descend d'étape en étape, à côté du téléphone
    const y = (k) => versImage(v, 0, cadre(`suivi.${k}`, k, 'apres').cy)[1], x = versImage(v, -9, 0)[0] - 108;
    let py = y('RECUE'); for (const [k, q] of ETAPES) py = mele(py, y(k), va(t, q - 0.28, 0.32, doux));
    const tape = Math.max(...ETAPES.map(([, q]) => appuiA(t, q + 0.02)));
    if (t < a + 0.52) iris(c, t, a, 0.52, x, py); else doigt(c, x, py, { appui: tape * 0.7 });
}
function remise(c, t) {
    const a = T(138), p = va(t, a - 0.08, 0.5, doux);
    fond(c, C.sable);
    const k1 = cadre('suivi.code', 'case1'), k4 = cadre('suivi.code', 'case4'), s = cadre('livreur.code', 'saisie'), r = cadre('livreur.code', 'remettre');
    const fin = va(t, APPUIS.remettre + 0.5, 0.36, doux), fr = cadre('suivi.livree', 'frise'), me = cadre('livreur.remettre', 'titre', 'apres'), k = 1.45;
    const gv = vue(195, mele(k1.cy, fr.cy, fin), k, mele(1010, 590, p), 450), dv = vue(195, mele((s.cy + r.cy) / 2, me.cy + 60, va(t, APPUIS.remettre + 0.3, 0.45, doux)), k, mele(2400, 1330, p), 450);
    telephone(c, fin > 0 ? pousse(ecran('suivi.code'), ecran('suivi.livree'), fin) : ecran('suivi.code'), gv, { clair: true });
    const vit = 0.192 / (CODE[1] - CODE[0]);
    telephone(c, t < APPUIS.remettre ? ecran('livreur.code', Math.max(0, (t - CODE[0]) * vit + 0.064)) : ecran('livreur.remettre', t - APPUIS.remettre), dv, { clair: true });
    // Chaque chiffre passe d'un téléphone à l'autre
    CODE.forEach((q, i) => {
        const e = va(t, q - 0.34, 0.34, doux);
        if (e <= 0 || e >= 1) return;
        const [x1, y1] = versImage(gv, mele(k1.cx, k4.cx, i / 3), k1.cy), [x2, y2] = versImage(dv, s.x + s.w * (i + 0.5) / 4, s.cy);
        rond(c, mele(x1, x2, e), mele(y1, y2, e) - Math.sin(e * Math.PI) * 130, 22, C.orange);
    });
    if (t > T(139.6) && t < APPUIS.remettre + 0.6) doigt(c, ...trajet(t, [[0, 0, [1800, 1200]], [APPUIS.remettre, 0.5, () => versImage(dv, ...prise(r))]]), { appui: appuiA(t, APPUIS.remettre), taille: 1 - va(t, APPUIS.remettre + 0.3, 0.25) });
}

// ————— 30, 31 : l'organisateur —————
flou(T(144) - 0.05, 0.55); flou(T(151) - 0.1, 0.5);
function organise(c, t) {
    const a = T(144);
    if (t < a + 0.3) { remise(c, a - 0.001); c.save(); c.globalAlpha = va(t, a - 0.02, 0.28); fond(c, C.nuit); c.restore(); } else fond(c, C.nuit);
    halo(c, va(t, a, 0.5));
    const ti = cadre('creer.titre', 'titre'), af = cadre('creer.fini', 'affiche'), b = T(151), d = cadre('une.haut', 'duree'), py = cadre('une.haut', 'payer'), m = cadre('une.confirmee', 'message');
    const frappe = a + 0.42, pose = T(147.4);
    const v = camera(t, [[a, 0, viser(ti, 2.1, 30)], [pose - 0.3, 0.6, vue(195, af.cy, Math.min(1.9, 800 / af.h), 960, 450)], [b - 0.1, 0.5, vue(195, (d.cy + py.cy) / 2, Math.min(1.9, 760 / (Math.abs(py.cy - d.cy) + 110)) * 1.1, 960, 490)], [APPUIS.payerUne + 0.04, 0.4, vue(195, 480, 1.7, 960, 450)], [UNE - 0.22, 0.45, viser(m, 1.75, 40)]]);
    let im = suite(t, [['creer.titre', frappe - 0.05], ['creer.affiche', pose + 0.05], ['creer.fini', pose + 0.05 + duree('creer.affiche')], ['une.haut', b - 0.1], ['une.duree', APPUIS.duree], ['une.payer', APPUIS.payerUne], ['une.confirmee', UNE - 0.2]]);
    const pas = [[pose - 0.3, 'creer.titre', 'creer.affiche'], [b - 0.1, 'creer.fini', 'une.haut'], [UNE - 0.2, 'une.payer', 'une.confirmee']].find(([q]) => t >= q && t < q + 0.34);
    if (pas) im = pousse(ecran(pas[1], 9), ecran(pas[2]), va(t, pas[0], 0.34, doux));
    const arrive = va(t, a - 0.02, 0.5, sortie);
    telephone(c, im, { ...v, cy: v.cy + (1 - arrive) * 1000 });
    if (t > b) doigt(c, ...trajet(t, [[0, 0, DEHORS], [APPUIS.duree, 0.55, () => versImage(v, d.cx - 22, d.y + d.h * 0.66)], [APPUIS.payerUne, 0.5, () => versImage(v, ...prise(py))], [UNE + 0.1, 0.4, [1500, 1240]]]), { appui: Math.max(appuiA(t, APPUIS.duree), appuiA(t, APPUIS.payerUne)) });
}

// ————— 32 : la file du début, mais elle avance —————
flou(T(158) - 0.05, 0.55);
const PORTE = 1000;
function entreesEnDirect(c, t) {
    const a = T(158), p = va(t, a - 0.02, 0.5, doux);
    fond(c, C.nuit); halo(c, 1, mele(960, 1480, p));
    let n = 0; for (const e of ENTREES) n += va(t, e - 0.22, 0.3, doux);
    const carte = cadre('entrees.0', 'carte'), ici = ENTREES.filter((e) => t >= e).length, arrive = va(t, a - 0.02, 0.45, sortie);
    if (t < a + 0.32) { c.save(); c.translate(-va(t, a - 0.02, 0.32, entree) * 1500, 0); telephone(c, ecran('une.confirmee', 9), camera(a, [[UNE, 0, viser(cadre('une.confirmee', 'message'), 1.75, 40)]])); c.restore(); }
    const h = alea(7);
    for (let i = -7; i < 22; i++) {
        const r = h(), rang = i - n, x = PORTE - 60 - rang * 150, passe = part(rang, 0.1, -0.7), loin = part(rang, -1.6, -2.2);
        if (x < -120 || x > L + 200) continue;
        const entre = va(t, a + 0.06 + borne(rang, 0, 8) * 0.03, 0.4, sortie);
        personne(c, { x: x - (1 - entre) * 260, y: 742 + (r - 0.5) * 8 - Math.abs(Math.sin(n * Math.PI)) * 10 * (rang > -1 ? 1 : 0.4), e: 4.2, leve: passe, couleur: teinte(C.gris[Math.floor(r * 3)], C.orange, passe), ecart: 16 + r * 4, alpha: entre * (1 - loin) });
    }
    c.save(); c.globalAlpha = p; c.fillStyle = 'rgba(250,246,240,.28)'; c.beginPath(); c.roundRect(PORTE - 2, 480, 5, 390, 3); c.fill(); c.restore();
    const im = ecran(`entrees.${ici}`), k = 1.9;
    telephone(c, im, camera(t, [[a, 0, vue(195, carte.cy, k, 1575 + (1 - arrive) * 900, 420)]], 0.004));
}

// ————— 33, 34 : la fin —————
const FOULE = (() => {
    const h = alea(23), l = [];
    [[3.5, 902, '#F3E6DA'], [4.5, 992, '#F0D3BE'], [5.7, 1096, C.orange]].forEach(([e, y, couleur], r) => {
        const pas = 41 * e, dec = [0, 0.5, 0.15][r] * pas;
        for (let x = -60 + dec; x < 2000; x += pas) l.push({ rang: r, x: x + (h() - 0.5) * 14 * (r + 1), y: y + (h() - 0.5) * 21 * (r + 1), e, couleur, d: h() });
    });
    return l;
})();
const HEROS = FOULE.filter((p) => p.rang === 2).reduce((m, p) => (Math.abs(p.x - 860) < Math.abs(m.x - 860) ? p : m));
flou(T(168) - 0.1, 0.5); flou(T(176) - 0.05, 0.7);
function laFoule(c, t, sans) {
    for (const p of FOULE) {
        if (p === sans) continue;
        const a = va(t, T(168) - 0.12 + p.d * 0.14, 0.45, sortie), leve = va(t, RANGS[p.rang] + p.d * 0.16, 0.55, ressort);
        const calme = 1 - va(t, 100.4, 1.2), saute = Math.abs(Math.sin((t - RANGS[p.rang]) / TEMPS * Math.PI / 2 + p.d)) * 9 * borne(t - RANGS[p.rang]) * calme;
        personne(c, { x: p.x, y: p.y + (1 - a) * 260 - saute, e: p.e, leve, couleur: teinte(C.gris[Math.floor(p.d * 3)], p.couleur, borne(leve)), ecart: 14 + p.d * 5 });
    }
}
const S34 = 800 / 248.25;
function laFin(c, t) {
    const a = T(168), z = T(176);
    if (t < a + 0.3) { entreesEnDirect(c, a - 0.001); c.save(); c.globalAlpha = va(t, a - 0.02, 0.3); fond(c, C.jour); c.restore(); } else fond(c, C.jour);
    laFoule(c, t, t >= z ? HEROS : null);
    // Quelqu'un d'autre prend sa place : la foule reste pleine
    const place = va(t, z + 0.45, 0.6, sortie);
    if (place > 0) personne(c, { x: HEROS.x, y: HEROS.y + (1 - place) * 280, e: HEROS.e, leve: 1, couleur: C.orange });
    // Les trois verbes, sur les trois rangs
    const TXT = ['On sort.', 'On fête.', 'On mange.'], taille = 128, bl = largeur(c, ' ', taille) * 1.2, ls = TXT.map((x) => largeur(c, x, taille)), total = ls.reduce((u, v) => u + v, 0) + 2 * bl;
    let g = 960 - total / 2;
    TXT.forEach((x, i) => { titre(c, t, x, 470, { a: RANGS[i], z: z - 0.1, taille, x: g + ls[i] / 2, pas: 0.05 }); g += ls[i] + bl; });
    if (t < z - 0.02) return;
    // Un personnage du premier rang devient le logo
    const v = va(t, z - 0.02, 0.62, doux), pose = va(t, z + 0.6, 0.16, doux), x = 560 + (32 - 5.4) * S34, y = 150 + (44 - 11.8) * S34;
    if (pose < 1) personne(c, { x: mele(HEROS.x, x, v), y: mele(HEROS.y, y, v) - Math.sin(v * Math.PI) * 60, e: mele(HEROS.e, S34, v), leve: 1, couleur: C.orange });
    if (officiels.horizontal && v > 0.5) {
        const nom = va(t, z + 0.42, 0.5, doux);
        c.save(); c.globalAlpha = pose; c.beginPath(); c.rect(0, 0, 560 + 58 * S34, 400); c.clip(); c.drawImage(officiels.horizontal, 560, 150, 800, 48.4 * S34); c.restore();
        c.save(); c.globalAlpha = Math.min(1, nom * 1.5); c.beginPath(); c.rect(560 + 58 * S34, 0, (800 - 58 * S34) * nom + 4, 400); c.clip(); c.drawImage(officiels.horizontal, 560 - (1 - nom) * 24, 150, 800, 48.4 * S34); c.restore();
    }
    // L'adresse ; elle descend d'un cran quand la phrase de marque revient
    const ad = va(t, 101.5, 0.34, sortie), bas = va(t, REPRISE - 0.12, 0.36, doux), taper = appuiA(t, 104.6);
    if (ad > 0) {
        const y0 = mele(436, 566, bas) + (1 - ad) * 16, w = largeur(c, 'eventvillage.net', 60, 700, -0.02) + 124;
        c.save(); c.globalAlpha = ad; c.translate(960, y0 + 58); c.scale(1 - 0.03 * taper, 1 - 0.03 * taper); c.fillStyle = C.orange; c.beginPath(); c.roundRect(-w / 2, -58, w, 116, 58); c.fill();
        ecrire(c, 'eventvillage.net', 0, 20, 60, { couleur: C.noir, poids: 700, serre: -0.02 }); c.restore();
    }
    titre(c, t, 'On sort. On fête. On mange.', 474, { a: REPRISE, taille: 92, pas: 0.05 });
}

/** Le plan montré à chaque instant ; un passage commence parfois un peu avant la coupe du découpage. */
const PLANS = [
    [0, probleme], [OUVERTURE[0], promesse], [T(12), versLeBouton], [T(16), soir],
    [BARRES.billet[0] - 0.62, (c, t) => laBarre(c, t, 'barre.billet', BARRES.billet, soir, camSoir(t))], [T(46) - 0.36, billetConfirme],
    [T(56), leCode], [T(67) - 0.06, aLEntree], [SCAN - 0.02, entreeValidee], [T(76), leCercle], [T(80), salle],
    [BARRES.salle[0] - 0.62, (c, t) => laBarre(c, t, 'barre.salle', BARRES.salle, salle, camSalle(t))], [T(103) - 0.1, salleConfirmee],
    [T(108), leBol], [T(112) - 0.05, repas], [BARRES.commande[0] - 0.55, (c, t) => laBarre(c, t, 'barre.commande', BARRES.commande, repas, camRepas(t))], [T(127.6), commandeConfirmee],
    [T(130), suivi], [T(138) - 0.08, remise], [T(144) - 0.02, organise], [T(158) - 0.02, entreesEnDirect], [T(168) - 0.02, laFin],
];
export function dessiner(c, t) {
    let f = PLANS[0][1];
    for (const [a, g] of PLANS) if (t >= a - 1e-6) f = g;
    c.save(); f(c, t); c.restore();
}

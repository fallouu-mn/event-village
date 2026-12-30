// Les écrans filmés : images et places relevées par le tournage (.video/images, .video/journal). Une image pas encore chargée est notée ;
// film.mjs la charge et redessine. Sans tournage (essai de composition), un écran provisoire marqué « provisoire » prend la place.
let journaux = {}, provisoire = false;
const cache = new Map(), manquantes = new Map();
export const alertes = new Set();
export async function ouvrirJournaux() {
    const r = await (await fetch('/journaux.json')).json();
    journaux = r.journaux; provisoire = r.provisoire;
}
const DEFAUT = {
    carte: [16, 150, 358, 460], bouton: [36, 540, 318, 52], titre: [20, 420, 350, 70], date: [20, 510, 250, 24], lieu: [20, 550, 220, 24], barre: [0, 740, 390, 104], choisir: [180, 764, 190, 56],
    plus: [318, 380, 48, 48], acheter: [180, 764, 190, 56], wave: [20, 420, 170, 76], om: [200, 420, 170, 76], etapes: [40, 330, 310, 170], message: [40, 250, 310, 40], qr: [100, 330, 190, 190],
    code: [35, 230, 320, 320], compte: [110, 590, 170, 24], camera: [0, 120, 390, 560], valide: [60, 360, 270, 40], nom: [100, 420, 190, 30], galerie: [0, 60, 390, 300], suivante: [326, 190, 48, 48],
    invites: [20, 420, 230, 24], prix: [20, 470, 230, 34], jour: [165, 420, 56, 72], bande: [0, 410, 390, 90], mois: [20, 370, 160, 24], reserver: [20, 764, 350, 56], yassa: [16, 380, 358, 110], ajouter: [20, 764, 350, 56],
    commander: [20, 764, 350, 56], frise: [20, 250, 350, 380], saisie: [55, 380, 280, 72], remettre: [20, 500, 350, 56], case1: [70, 420, 56, 68], case4: [264, 420, 56, 68], affiche: [60, 250, 270, 338], duree: [20, 300, 350, 72],
    recap: [20, 480, 350, 160], payer: [40, 572, 310, 56], merci: [30, 300, 330, 70], apercu: [30, 390, 330, 300], libelle: [30, 330, 160, 24], thieb: [16, 260, 280, 300], dibi: [600, 260, 280, 300], rangee: [0, 250, 390, 320],
    piste: [16, 700, 358, 64], poignee: [20, 704, 56, 56], touche: [180, 764, 190, 56],
    RECUE: [20, 250, 350, 56], ACCEPTEE: [20, 312, 350, 56], EN_PREPARATION: [20, 374, 350, 56], PRETE: [20, 436, 350, 56], EN_ROUTE: [20, 498, 350, 56], REMISE: [20, 560, 350, 56],
};
export function journal(etape) {
    const j = journaux[etape];
    if (!j) alertes.add(`étape absente : ${etape}`);
    return j;
}
/** Place d'un élément à l'écran (x, y, w, h et centre), avant ou après le geste. */
export function cadre(etape, nom, quand = 'avant') {
    const j = journal(etape), b = j?.[quand]?.[nom] ?? j?.[quand === 'avant' ? 'apres' : 'avant']?.[nom];
    if (!b && j) alertes.add(`cadre absent : ${etape} / ${nom}`);
    const [x, y, w, h] = b ? [b.x, b.y, b.w, b.h] : DEFAUT[nom] ?? [95, 380, 200, 60];
    return { x, y, w, h, cx: x + w / 2, cy: y + h / 2 };
}
export const duree = (etape) => (journaux[etape]?.images?.at(-1)?.t ?? 600) / 1000;
export const course = (etape) => journaux[etape]?.course ?? 294;

function provisoireDe(etape, i) {
    const o = new OffscreenCanvas(780, 1688), c = o.getContext('2d');
    c.scale(2, 2); c.fillStyle = /^(salle|plats|menu|panier|commande|suivi|livreur|barre\.(salle|commande))/.test(etape) ? '#FFFFFF' : '#1E1A17'; c.fillRect(0, 0, 390, 844);
    c.font = '600 20px Jakarta'; c.textAlign = 'center';
    c.fillStyle = '#F05A1A44'; for (const n of ['carte', 'titre', 'barre', 'plus']) { const b = DEFAUT[n]; c.fillRect(...b); }
    c.fillStyle = '#F05A1A'; c.fillText(etape, 195, 400); c.fillText('(provisoire)', 195, 430);
    if (/^barre/.test(etape)) { c.fillStyle = '#FAF6F0'; c.beginPath(); c.roundRect(16, 700, 358, 64, 32); c.fill(); const x = i / 44 * 294; c.fillStyle = '#F05A1A'; c.beginPath(); c.roundRect(16, 700, 64 + x, 64, 32); c.fill(); c.fillStyle = '#171412'; c.beginPath(); c.arc(48 + x, 732, 28, 0, 7); c.fill(); }
    return o;
}
function image(etape, i) {
    const cle = `${etape}/${i}`;
    const b = cache.get(cle);
    if (b) { cache.delete(cle); cache.set(cle, b); return b; }
    if (!journaux[etape]) { if (!provisoire) return null; const o = provisoireDe(etape, i); cache.set(cle, o); return o; }
    manquantes.set(cle, journaux[etape].images[i].f);
    return null;
}
/** Image d'une étape, `s` secondes après son début ; avant : la première, après : la dernière. */
export function ecran(etape, s = 0) {
    const im = journal(etape)?.images;
    if (!im) return image(etape, 0);
    let i = 0;
    while (i + 1 < im.length && im[i + 1].t <= s * 1000 + 0.5) i++;
    return image(etape, i);
}
/** Barre « Glisser pour payer » : l'image dont la poignée est la plus proche de l'avancement p. */
export function ecranBarre(etape, p) {
    const im = journal(etape)?.images;
    return image(etape, Math.round(p * ((im?.length ?? 45) - 1)));
}
export async function charger() {
    const l = [...manquantes]; manquantes.clear();
    await Promise.all(l.map(async ([cle, f]) => {
        const r = await fetch(`/images/${cle.split('/')[0]}/${f}`);
        if (!r.ok) throw new Error(`image ${cle} illisible (${r.status})`);
        cache.set(cle, await createImageBitmap(await r.blob()));
    }));
    while (cache.size > 26) { const [k, v] = cache.entries().next().value; v.close?.(); cache.delete(k); }
    return l.length > 0;
}

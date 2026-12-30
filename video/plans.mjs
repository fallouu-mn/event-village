// Le découpage en données : une seule source pour les temps des plans, de la voix et des sous-titres (phase 2 comprise).
// Usage : node video/plans.mjs
//   contrôle les temps et la largeur des sous-titres, puis réécrit les tableaux de docs/video/decoupage.md.
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const DEPART = 7.8; // le premier geste (plan 4) : la musique entre ici
const TEMPS = 60 / 115.3; // un temps de la musique n° 1, mesurée à 115,3 par minute ; à changer si une autre est choisie
const t = (temps) => +(DEPART + temps * TEMPS).toFixed(2);
export const FIN = 108.5;

// Un plan : [début, fin, écran filmé ou carton, geste montré, texte à l'écran]
export const chapitres = [
    {
        titre: 'Le problème',
        note: 'Fond clair. Des cartons dessinés, aucun faux écran. Pas de musique : la voix, et deux ou trois bruits très légers.',
        plans: [
            [0, 3.0, 'Carton. Une file de personnages tirés du logo : une tête, deux bras **baissés**. Le dernier est orange : c’est vous.', 'La file avance d’un seul pas. Le personnage orange se penche pour voir devant.', '« À Dakar, » puis « Pour sortir, on fait la queue. »'],
            [3.0, 5.1, 'Carton. Trois têtes de la file deviennent les trois points d’une bulle de message.', 'Les points montent et descendent. Personne ne répond.', '« Pour fêter, on négocie. »'],
            [5.1, DEPART, 'Carton. La bulle s’efface ; ses trois points finissent la phrase.', 'Tout s’arrête. Une demi-seconde de silence.', '« Pour manger, on attend… » (les trois points sont les trois têtes)'],
        ],
    },
    {
        titre: 'La promesse',
        note: 'Fond orange. La musique entre avec le geste.',
        plans: [
            [DEPART, t(2), 'Carton.', 'Le dernier point, l’orange, quitte la phrase et **glisse** à droite. Sa trace remplit l’image.', 'Aucun'],
            [t(2), t(6), 'Carton. Le logo.', 'Le point rebondit, deux bras se **lèvent** sous lui : c’est le logo. Le nom s’écrit à côté.', '« Event Village »'],
            [t(6), t(12), 'Carton.', '« On » et le point ne bougent pas ; le verbe change sur la musique.', '« On sort. », « On fête. », « On mange. »'],
            [t(12), t(16), 'Du carton à l’application.', 'L’orange se resserre et devient le vrai bouton « Réserver ». Le téléphone apparaît autour.', 'Le bouton « Réserver »'],
        ],
    },
    {
        titre: 'Le billet',
        note: 'Ambiance du soir : l’application en sombre.',
        plans: [
            [t(16), t(24), '`/` Accueil, carte « À la une »', 'L’affiche avance vers nous. Le rond touche « Réserver ».', '« Mbalax sous les étoiles », « Dès 5 000 F CFA »'],
            [t(24), t(32), '`/events/[id]` Fiche du concert', 'L’affiche s’agrandit (vrai mouvement de l’application), puis gros plan sur la date, le lieu, le prix.', '« Samedi 26 juin 2027 à 21:00 », « Choisir mes billets »'],
            [t(32), t(36), '`/events/[id]` Choix des places', 'Un appui sur « + » : 1 devient 2, le total change sur place.', '« Acheter (2) »'],
            [t(36), t(42), '`/events/[id]` Fenêtre « Paiement sécurisé », gros plan', 'Le rond passe d’un moyen de paiement à l’autre, puis choisit Wave.', '« Payer avec » : Wave, Orange Money'],
            [t(42), t(46), '**La barre « Glisser pour payer », plein cadre**', 'Le rond devient la poignée et glisse. L’orange déborde et remplit l’image (planche, image 3).', '« Glisser pour payer », « 10 500 F CFA »'],
            [t(46), t(50), '`/paiement/[id]` « Validez le paiement »', 'Les trois ronds s’allument l’un après l’autre.', '« Demande envoyée », « Validation Wave », « Confirmation »'],
            [t(50), t(56), '`/paiement/[id]` « Paiement confirmé »', 'Les confettis de l’application. C’est le seul grand moment du film.', '« C’est réservé ! »'],
            [t(56), t(67), '`/tickets` Mes billets, le QR en plein écran', 'La musique se calme. Un appui : le QR s’affiche en grand, puis se renouvelle sous nos yeux.', '« Nouveau code dans 3 s »'],
            [t(67), t(72), '`/tickets` et `/controller/scanner`, deux téléphones face à face', 'Le QR de la cliente s’approche du scanner du contrôleur.', '« Présentez le QR »'],
            [t(72), t(76), '`/controller/scanner`, plein écran vert', 'Le vert remplit l’image, pile au retour de la musique.', '« Entrée validée », « Aminata Sarr »'],
        ],
    },
    {
        titre: 'La salle',
        note: 'Ambiance de jour : l’application en clair.',
        plans: [
            [t(76), t(80), 'Carton. Le cercle du sabar, vu d’en haut.', 'Les têtes forment le cercle ; au milieu, notre personnage lève les bras.', '« On fête. »'],
            [t(80), t(86), '`/halls` avec une date choisie', 'La liste glisse et s’arrête sur une salle.', '« Les Jardins de Ngor », « 450 000 F CFA par jour »'],
            [t(86), t(93), '`/halls/[id]` Photos en grand, puis prix et capacité', 'Le rond fait défiler trois photos.', '« Jusqu’à 350 invités », « 450 000 F CFA par jour »'],
            [t(93), t(98), '`/halls/[id]` Calendrier', 'Le rond se pose sur le samedi 10 juillet : la case devient orange.', '« Réserver et payer l’acompte »'],
            [t(98), t(104), '`/halls/reservations/[id]`, puis **la barre**', 'La même barre, au même endroit de l’image. Seul le montant a changé.', '« Glisser pour payer », « 189 000 F CFA »'],
            [t(104), t(108), '`/halls/reservations/[id]` Confirmée', 'La musique se calme. La fiche change d’état sur place.', '« Votre salle est réservée ! »'],
        ],
    },
    {
        titre: 'Le repas',
        note: 'Midi : l’application en clair, sur un fond plus chaud.',
        plans: [
            [t(108), t(112), 'Carton. Le grand bol partagé, vu d’en haut.', 'Les têtes s’installent autour ; la nôtre arrive la dernière.', '« On mange. »'],
            [t(112), t(120), '`/tables?plats=1` Plats du jour', 'Trois plats passent, chacun au moment où la voix le nomme.', '« Yassa poulet », « Dibi d’agneau », « Thiéboudienne », leurs prix'],
            [t(120), t(126), '`/restaurants/[id]/menu` Le plat, puis le panier', '« Ajouter », puis « Livraison ».', '« Ajouter », « Votre panier », « Commander »'],
            [t(126), t(130), '`/orders/[id]` **La barre**, puis la confirmation', 'Troisième fois le même geste, deux fois plus vite : on le connaît.', '« Glisser pour payer », puis « Commande confirmée ! »'],
            [t(130), t(138), '`/orders/[id]` Suivi', 'Le rond descend d’étape en étape.', '« Envoyée », « Acceptée », « En préparation », « Prête », « En route »'],
            [t(138), t(144), '`/orders/[id]` et `/courier/orders/[id]`, deux téléphones', 'Le code passe d’un téléphone à l’autre. La dernière étape s’allume.', '« Le livreur arrive : préparez votre code. », « Livrée »'],
        ],
    },
    {
        titre: 'L’organisateur',
        note: 'Retour au soir : l’application en sombre.',
        plans: [
            [t(144), t(151), '`/partner/events/new` Créer un événement', 'L’affiche se pose, le titre s’écrit : c’est le concert du début.', '« Mbalax sous les étoiles »'],
            [t(151), t(158), '`/partner/mise-en-avant/[id]`', 'On choisit la durée, on confirme. La carte montrée est celle du plan 8.', '« Votre sortie est à la une ! »'],
            [t(158), t(168), '`/partner/events/[id]?tab=entrees` Entrées en direct', 'La file du début revient, mais elle **avance** : à chaque personne qui passe, le vrai compteur monte.', '« Entrées validées » et le nombre'],
        ],
    },
    {
        titre: 'La fin',
        note: 'Fond clair, comme au début.',
        plans: [
            [t(168), t(176), 'Carton. Les personnages de la file, de face.', 'Rang après rang, ils lèvent les bras : la file est devenue la foule d’un concert.', '« On sort. On fête. On mange. »'],
            [t(176), FIN, 'Carton final (planche, image 4).', 'Un personnage devient le logo. L’adresse se pose. Sur la dernière note, la phrase de marque revient ; puis plus rien ne bouge pendant 2 secondes.', '« Event Village », « Rien à installer », « eventvillage.net », « On sort. On fête. On mange. »'],
        ],
    },
];

// Une phrase : [plan, début, fin, syllabes, texte, intention] ; « | » coupe le sous-titre en deux temps
export const voix = [
    [1, 0.4, 2.8, 10, 'À Dakar, pour sortir, on fait la queue.', 'Complice, un petit soupir amusé'],
    [2, 3.2, 4.8, 7, 'Pour fêter, on négocie.', 'Même ton, un peu plus las'],
    [3, 5.3, 7.1, 6, 'Pour manger, on attend…', 'Laisser la phrase en l’air'],
    [5, 9.0, 10.4, 6, 'Avec Event Village,', 'Le sourire arrive'],
    [6, 11.0, 13.9, 6, 'on sort, on fête, on mange.', 'Trois coups nets, sur la musique'],
    [7, 14.4, 15.7, 5, 'Tout au même endroit.', 'Simple, évident'],
    [8, 16.4, 17.8, 5, 'Samedi soir, on sort.', 'Envie de sortir'],
    [8, 18.2, 20.1, 8, 'Le concert est là, dès l’accueil.', 'On montre du doigt'],
    [9, 20.7, 23.7, 11, 'La date, le lieu, le prix : on sait où on va.', 'Rassurante'],
    [10, 24.7, 26.0, 5, 'On prend deux billets.', 'Rapide, naturelle'],
    [11, 26.9, 29.1, 9, 'On choisit Wave ou Orange Money.', 'Claire, sans appuyer'],
    [12, 29.9, 30.7, 2, 'On glisse,', 'Sur le geste'],
    [13, 32.0, 33.0, 3, 'on valide…', 'On retient son souffle'],
    [14, 34.1, 35.2, 4, 'c’est réservé !', 'Vraie joie'],
    [15, 37.1, 39.1, 9, 'Le billet est dans le téléphone.', 'Plus bas, en confidence'],
    [15, 39.4, 42.6, 16, 'Son code change tout seul : |une capture d’écran ne suffit pas.', 'Rassurante, un peu maligne'],
    [16, 42.9, 45.0, 7, 'À l’entrée, on montre… on passe.', 'Petit suspense, puis légère'],
    [18, 47.8, 49.4, 6, 'Un mariage ? Un baptême ?', 'Heureuse pour eux'],
    [19, 49.9, 52.0, 9, 'On cherche une salle libre ce jour-là.', 'Posée'],
    [20, 52.9, 54.8, 5, 'Les photos, le prix,', 'On énumère sur ses doigts'],
    [21, 56.4, 58.6, 8, 'les dates libres : tout est affiché.', 'Soulagée : rien à négocier'],
    [22, 59.1, 61.3, 9, 'On paie l’acompte, avec le même geste…', 'Déjà une habitude'],
    [23, 62.1, 63.5, 6, 'et la date est à nous.', 'Fière'],
    [24, 64.4, 65.9, 5, 'Midi. On a faim.', 'Franche, drôle'],
    [25, 66.4, 69.8, 13, 'Yassa, dibi, thiéboudienne : les plats du jour sont là.', 'Gourmande, un mot par plat'],
    [26, 70.6, 72.2, 5, 'On commande, on paie,', 'Vite'],
    [28, 75.8, 77.2, 5, 'on suit chaque étape…', 'Tranquille'],
    [29, 80.0, 81.4, 6, 'et le livreur arrive.', 'Contente'],
    [30, 83.0, 84.9, 9, 'Et si c’est vous qui organisez ?', 'On se tourne vers vous'],
    [30, 85.0, 86.4, 7, 'Créez votre événement,', 'Encourageante'],
    [31, 86.9, 88.2, 6, 'mettez-le à la une,', 'Encourageante'],
    [32, 90.4, 93.5, 14, 'et le soir venu, suivez les entrées en direct.', 'Le plaisir de voir la salle se remplir'],
    [33, 95.6, 98.9, 6, 'On sort. On fête. On mange.', 'Comme au début, en plus grand'],
    [34, 99.9, 101.0, 4, 'Event Village.', 'Nette'],
    [34, 101.4, 105.6, 17, 'Rien à installer : |ouvrez eventvillage.net, et c’est parti.', 'Une invitation, pas un ordre'],
];
// [plan, début de la phrase] : le carton écrit déjà ces mots. Tout le reste de la voix est à l'écran, même sans le son
export const SANS_SOUS_TITRE = [[1], [2], [3], [6], [33], [34, 'Event Village.']];
export const aSousTitre = (v) => !SANS_SOUS_TITRE.some(([plan, dit]) => plan === v[0] && (!dit || v[4].startsWith(dit)));
export const plans = chapitres.flatMap((c) => c.plans).map(([debut, fin], i) => ({ n: i + 1, debut, fin }));

const heure = (s, dixieme = true) => {
    const v = dixieme ? s.toFixed(1) : String(Math.floor(s + 0.05));
    const [m, r] = [Math.floor(+v / 60), (+v % 60).toFixed(dixieme ? 1 : 0)];
    return `${m}:${r.padStart(dixieme ? 4 : 2, '0').replace('.', ',')}`;
};
const phrase = (texte) => texte.replace('|', '');
/** Espaces insécables : un guillemet, un signe ou un montant ne passe jamais seul à la ligne. */
export const insecable = (texte) => texte
    .replace(/« /g, '«\u00A0')
    .replace(/ ([»?!;:])/g, '\u00A0$1')
    .replace(/(\d) (?=\d{3}|F CFA|s\b)/g, '$1\u00A0')
    .replace(/F CFA/g, 'F\u00A0CFA');
const ligne = (...cases) => `| ${cases.map((c) => insecable(String(c))).join(' | ')} |`;

function tableaux() {
    let n = 0;
    const decoupage = chapitres.map(({ titre, note, plans: liste }) => {
        const lignes = liste.map(([debut, fin, ecran, geste, texte]) => {
            n++;
            const dit = voix.filter((v) => v[0] === n).map((v) => phrase(v[4])).join(' ') || '(musique seule)';
            return ligne(n, heure(debut), `${(fin - debut).toFixed(1).replace('.', ',')} s`, ecran, geste, texte, dit);
        });
        return `### ${titre} (${heure(liste[0][0], false)} à ${heure(liste.at(-1)[1], false)})\n\n${note}\n\n| N° | Début | Durée | Écran filmé ou carton | Geste montré | Texte à l’écran | Voix |\n| --- | --- | --- | --- | --- | --- | --- |\n${lignes.join('\n')}`;
    }).join('\n\n');
    const texte = `| Plan | De | À | Texte | Intention |\n| --- | --- | --- | --- | --- |\n${voix.map(([p, a, z, , dit, ton]) => ligne(p, heure(a), heure(z), phrase(dit), ton)).join('\n')}`;
    return { decoupage, voix: texte };
}

function controles() {
    const erreurs = [];
    plans.forEach(({ n, debut, fin }, i) => {
        const avant = i ? plans[i - 1].fin : 0;
        if (Math.abs(debut - avant) > 0.011) erreurs.push(`plan ${n} : trou entre ${avant} et ${debut}`);
        if (fin - debut < 0.99) erreurs.push(`plan ${n} : trop court`);
    });
    if (plans.at(-1).fin < 90 || plans.at(-1).fin > 120) erreurs.push('durée hors de 1 min 30 à 2 min');
    let precedente = 0;
    for (const [p, a, z, syllabes, dit] of voix) {
        const { debut, fin } = plans[p - 1];
        if (a < debut || z > fin + 0.35) erreurs.push(`« ${phrase(dit)} » sort du plan ${p}`);
        if (a < precedente) erreurs.push(`« ${phrase(dit)} » commence avant la fin de la phrase précédente`);
        if (syllabes / (z - a) > 5.2) erreurs.push(`« ${phrase(dit)} » : trop vite`);
        precedente = z;
    }
    return erreurs;
}

/** Sous-titres trop larges pour une ligne de l'image, mesurés avec la vraie police (style de la planche). */
async function tropLarges(racine) {
    const require = createRequire(join(process.env.EV_NODE_MODULES ?? racine, 'package.json'));
    const { chromium } = require('playwright-core');
    const navigateur = await chromium.launch({ channel: 'chrome', args: ['--allow-file-access-from-files'] });
    try {
        const page = await navigateur.newPage();
        await page.goto(pathToFileURL(join(racine, 'video/planche/planche.html')).href);
        await page.evaluate(() => document.fonts.ready);
        const textes = voix.filter(aSousTitre).flatMap((v) => v[4].split('|').map((x) => x.trim()));
        const largeurs = await page.evaluate((liste) => liste.map((x) => {
            const e = Object.assign(document.createElement('div'), { className: 'sous-titre', textContent: x });
            document.body.append(e);
            const { width } = e.getBoundingClientRect();
            e.remove();
            return Math.round(width);
        }), textes);
        return textes.map((x, i) => `${x} (${largeurs[i]} px)`).filter((_, i) => largeurs[i] > 1560);
    } finally {
        await navigateur.close();
    }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const racine = resolve(dirname(fileURLToPath(import.meta.url)), '..');
    const erreurs = [...controles(), ...(await tropLarges(racine)).map((x) => `sous-titre trop large : ${x}`)];
    const cartons = chapitres.flatMap((c) => c.plans).filter((p) => /^(Carton|Du carton)/.test(p[2])).reduce((s, p) => s + p[1] - p[0], 0);
    const parole = voix.reduce((s, v) => s + v[2] - v[1], 0);
    const mots = voix.reduce((s, v) => s + phrase(v[4]).replace(/[’?!:.,…]/g, ' ').trim().split(/\s+/).length, 0);
    console.log({ plans: plans.length, duree: FIN, ecransReels: `${Math.round(100 * (1 - cartons / FIN))} %`, phrases: voix.length, mots, parole: `${parole.toFixed(0)} s`, caracteres: voix.reduce((s, v) => s + phrase(v[4]).length, 0) });
    console.log('chapitres :', chapitres.map((c) => `${c.titre} ${(c.plans.at(-1)[1] - c.plans[0][0]).toFixed(1)} s`).join(' ; '));
    if (erreurs.length) { console.error('Erreurs :', erreurs); process.exit(1); }
    const fichier = join(racine, 'docs/video/decoupage.md');
    let doc = readFileSync(fichier, 'utf8');
    for (const [nom, contenu] of Object.entries(tableaux())) {
        const zone = new RegExp(`(<!-- ${nom} :[^>]*-->)[\\s\\S]*?(<!-- /${nom} -->)`);
        if (!zone.test(doc)) throw new Error(`repères « ${nom} » absents de docs/video/decoupage.md`);
        doc = doc.replace(zone, (_, a, z) => `${a}\n\n${contenu}\n\n${z}`);
    }
    writeFileSync(fichier, doc);
    console.log('docs/video/decoupage.md : tableaux à jour, aucune erreur');
}

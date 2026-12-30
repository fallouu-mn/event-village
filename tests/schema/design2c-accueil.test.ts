/**
 * Lot design 2c — « L'accueil et la fin des écrans » : contrôles sans base.
 *
 *  - dates proches (« Ce soir », « Aujourd’hui », « Demain ») : mêmes bornes que le filtre « Ce soir » d'Explorer, calculées
 *    sur le téléphone seulement (îlot CardLiveBadges), jamais dans la page en cache ;
 *  - rangées « Ce soir » / « Ce week-end » : fonctions pures gardées (même règle qu'Explorer), mais RETIRÉES de
 *    l'accueil (nouvelle direction du 14/12 : héros et « À la une » = seules mises en avant) ;
 *  - héros grande photo : affiche en couverture, texte sur la couleur pleine, compte à rebours à moins de 48 h,
 *    flèches précédent/suivant au clavier (décision 7), jamais de 4:5 en paysage ;
 *  - pas de doublon (décision de Fallou) : héros = 5 premières mises en avant distinctes, « À la une » = les
 *    suivantes ; aucun filtre de ville (retrait du sélecteur, de la puce et de la mémoire sur l'appareil) ;
 *  - « Parrainez vos amis » : taux STANDARD lus dans referral_config, jamais en dur, jamais le mot interdit dans
 *    l'accueil ; « Comment ça marche » segmenté visiteurs seulement (billet/salle/table, textes vérifiés) ;
 *  - installation sur l'accueil : même mémoire que Mes billets, seulement si le navigateur propose l'installation ;
 *  - photos : huit fichiers de public/accueil, chacun crédité, voile de marque calculé au pire cas (≥ 80 % sous le texte) ;
 *  - ordre de la page et sections retirées (accroche comprise), jamais le nom d'un concurrent ;
 *  - vibration courte : Android seulement, rien en mouvement réduit ;
 *  - zone d'annonce du bandeau distincte des badges « En cours » ;
 *  - installation proposée après le premier billet (idée D) : une seule fois, « Plus tard » = pas avant 30 jours ;
 *  - aperçus de partage (idée A) : image de l'accueil (photo, voile, logo) et aperçu de chaque événement (affiche voilée) ;
 *  - photos de public/accueil servies sans session par le préfixe /accueil/ du middleware, qui n'ouvre rien d'autre.
 */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { whenRange } from '../../lib/events/catalog-filters';
import { whenRow, HOME_WHEN_MAX } from '../../lib/events/catalog-home';
import { comingWeekday, EVENING_END_HOUR, EVENING_START_HOUR, nextRelativeChange, relativeDay, relativeWhen } from '../../lib/events/relative-day';
import { HAPTIC_ATTR, LIGHT_VIBRATION_MS } from '../../lib/ui/haptics';
import { posterBlurAspect } from '../../lib/events/poster-color';
import { notificationIcon, CATEGORY_ICON } from '../../components/notifications/notification-icons';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { HomeDoors } from '../../app/_accueil/HomeDoors';
import { callMiddleware } from '../helpers/middleware';
import { INSTALL_BOOT_SCRIPT, INSTALL_LATER_DAYS, INSTALL_STORAGE_KEY, installCardDue, installOfferDue, readInstallMemory, STORE_LINKS } from '../../lib/pwa/install-offer';
import { sponsoredOf, sponsoredSlides } from '../../lib/events/home-banner';
import { HERO_MAX, heroSponsored, listSponsored } from '../../lib/events/sponsored-split';
import { instantOrganisateurs, instantRestaurants, instantSalles } from '../../lib/events/instant-search';

const ROOT = process.cwd();
const read = (rel: string): string => fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/\r\n/g, '\n');
const code = (rel: string): string => read(rel).replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"`])\/\/[^\n]*/g, '$1');
const ms = (iso: string): number => Date.parse(iso);

describe('dates proches : « Ce soir », « Aujourd’hui », « Demain »', () => {
    test('mêmes bornes que le filtre « Ce soir » d’Explorer (17:00 → 6:00)', () => {
        for (const now of ['2026-12-19T10:00:00Z', '2026-12-19T18:30:00Z', '2026-12-20T03:00:00Z']) {
            const { from, to } = whenRange('soir', new Date(now));
            assert.equal(from.getUTCHours(), EVENING_START_HOUR, now);
            assert.equal(to.getUTCHours(), EVENING_END_HOUR, now);
        }
    });

    test('vu un samedi à 15:00 (heure de Dakar = UTC)', () => {
        const now = ms('2026-12-19T15:00:00Z');
        assert.equal(relativeDay(now, '2026-12-19T20:00:00Z'), 'Ce soir');
        assert.equal(relativeDay(now, '2026-12-20T01:00:00Z'), 'Ce soir', 'une nuit qui finit après minuit reste « ce soir »');
        assert.equal(relativeDay(now, '2026-12-19T16:00:00Z'), 'Aujourd’hui');
        assert.equal(relativeDay(now, '2026-12-20T20:00:00Z'), 'Demain');
        assert.equal(relativeDay(now, '2026-12-21T20:00:00Z'), null, 'après-demain : la date reste');
        assert.equal(relativeDay(now, '2026-12-18T20:00:00Z'), null, 'commencé la veille (festival) : la date reste');
        assert.equal(relativeDay(now, 'pas une date'), null);
        assert.equal(relativeDay(now, null), null);
    });

    test('entre minuit et 6:00, c’est encore la soirée de la veille', () => {
        const now = ms('2026-12-20T02:00:00Z');
        assert.equal(relativeDay(now, '2026-12-20T03:00:00Z'), 'Ce soir');
        assert.equal(relativeDay(now, '2026-12-20T20:00:00Z'), 'Aujourd’hui');
        assert.equal(relativeDay(now, '2026-12-21T20:00:00Z'), 'Demain');
    });

    test('libellé et prochain changement (6:00, 17:00, minuit)', () => {
        assert.equal(relativeWhen('Ce soir', '20:00'), 'Ce soir · 20:00');
        assert.equal(relativeWhen('Demain', '21:30:00'), 'Demain · 21:30');
        assert.equal(relativeWhen('Demain', null), 'Demain');
        assert.equal(nextRelativeChange(ms('2026-12-19T03:00:00Z')), ms('2026-12-19T06:00:00Z'));
        assert.equal(nextRelativeChange(ms('2026-12-19T15:00:00Z')), ms('2026-12-19T17:00:00Z'));
        assert.equal(nextRelativeChange(ms('2026-12-19T17:00:00Z')), ms('2026-12-20T00:00:00Z'));
    });

    test('calculées sur le téléphone, jamais dans la page en cache', () => {
        const card = code('components/events/EventCard.tsx');
        assert.match(card, /<span>\{when\}<\/span>\n\s*(?:\{\}\s*)?\{startsAt && <span \{\.\.\.\{ \[CARD_WHEN_ATTR\]: '' \}\} data-starts=\{startsAt\} data-time=\{timeFormatted \?\? undefined\} hidden \/>\}/);
        assert.doesNotMatch(card, /relativeDay|Date\.now|new Date\(\)/, 'la carte rendue par le serveur ne lit pas l’heure');
        const island = code('components/events/CardLiveBadge.tsx');
        assert.match(island, /^'use client';/);
        assert.match(island, /querySelectorAll<HTMLElement>\(`\[\$\{CARD_WHEN_ATTR\}\]`\)/);
        assert.match(island, /nextRelativeChange\(now\.getTime\(\)\)/, 'le libellé change à la bonne heure, page ouverte');
        assert.doesNotMatch(read('components/events/card-attrs.ts'), /^['"]use client['"]/m);
    });
});

describe('rangées « Ce soir » et « Ce week-end »', () => {
    type Ev = { id: string; title: string; venue: string; subtitle: null; city: string; category: string; price: number; startsAt: string; endsAt: string; sponsoredRank?: number };
    const ev = (id: string, startsAt: string, endsAt: string, extra: Partial<Ev> = {}): Ev => ({
        id, title: id, venue: 'Lieu', subtitle: null, city: 'DAKAR', category: 'CONCERT', price: 5_000, startsAt, endsAt, ...extra,
    });
    // Samedi 19 décembre 2026, 15:00
    const now = new Date('2026-12-19T15:00:00Z');
    const catalog = [
        ev('soir-a', '2026-12-19T20:00:00Z', '2026-12-20T01:00:00Z'),
        ev('soir-b', '2026-12-19T21:00:00Z', '2026-12-20T02:00:00Z', { sponsoredRank: 0 }),
        ev('dimanche', '2026-12-20T18:00:00Z', '2026-12-20T22:00:00Z'),
        ev('lundi', '2026-12-21T20:00:00Z', '2026-12-21T23:00:00Z'),
        ev('fini', '2026-12-19T10:00:00Z', '2026-12-19T12:00:00Z'),
    ];

    test('ce soir : règle d’Explorer, sponsorisées d’abord, total réel', () => {
        const row = whenRow(catalog, 'soir', now);
        assert.deepEqual(row.events.map((e) => e.id), ['soir-b', 'soir-a']);
        assert.equal(row.total, 2);
    });

    test('ce week-end : sans les sorties déjà montrées ce soir, mais total d’Explorer', () => {
        const tonight = whenRow(catalog, 'soir', now);
        const weekend = whenRow(catalog, 'weekend', now, new Set(tonight.events.map((e) => e.id)));
        assert.deepEqual(weekend.events.map((e) => e.id), ['dimanche']);
        assert.equal(weekend.total, 3, 'le lien « Voir les 3 sorties de ce week-end » mène aux trois d’Explorer');
    });

    test('8 cartes au plus ; une rangée vide n’est pas rendue (fonctions pures gardées)', () => {
        const many = Array.from({ length: 12 }, (_, i) => ev(`s${i}`, '2026-12-19T20:00:00Z', '2026-12-19T23:00:00Z'));
        const row = whenRow(many, 'soir', now);
        assert.equal(HOME_WHEN_MAX, 8);
        assert.equal(row.events.length, 8);
        assert.equal(row.total, 12);
        assert.deepEqual(whenRow([catalog[3]], 'soir', now), { events: [], total: 0 });
    });

    test('nouvelle direction : ces rangées ne sont plus sur l’accueil ; les mises en avant y sont seules', () => {
        const page = code('app/page.tsx');
        assert.doesNotMatch(page, /data\.tonight|data\.weekend|WhenRow|ce-soir-titre|week-end-titre/);
        const data = code('app/_accueil/data.server.ts');
        assert.match(data, /sponsoredSlides\(sponsoredOf\(catalog\), now\)\.map\(\(s\) => s\.event\)/);
        assert.doesNotMatch(data, /whenRow|cachedFeatured|cachedPopular|listHomeFeatured/);
        // Le libellé payé reste porté par le héros (lot 13b), une seule fois par vue.
        assert.match(code('app/_accueil/HomeBanner.tsx'), />Sponsorisé<\/small>/);
    });
});

describe('héros : affiche entière contenue au téléphone, couverture sur ordinateur (décisions 7 et Fallou)', () => {
    const banner = code('app/_accueil/HomeBanner.tsx');
    // Accueil v3 (maquettes validées du 16/12) : l'affiche est ENTIÈRE à TOUTES les largeurs (avant : couverture rognée sur
    // ordinateur) ; texte sous l'affiche au téléphone, à côté dès 640 px, jamais par-dessus
    const v3 = read('app/_accueil/accueil.css');
    test('affiche toujours entière, à toutes les largeurs, sur sa petite image floutée ; texte jamais posé dessus', () => {
        const poster = code('app/_accueil/Poster.tsx');
        assert.match(poster, /className: 'ev-affiche absolute inset-0 h-full w-full object-contain'/, 'contenue, sans variante par largeur');
        assert.match(poster, /\{blur && \([\s\S]*src=\{blur\} alt="" aria-hidden="true" className="ev-affiche-fond absolute inset-0 h-full w-full object-cover"/, 'fond flou : posterBlur (24 px), jamais de seconde copie en grand');
        assert.doesNotMatch(v3, /\.ev-affiche[^-][^{]*\{[^}]*object-fit/, 'aucune règle ne rogne l’affiche');
        for (const rel of ['app/_accueil/HomeBanner.tsx', 'app/_accueil/PosterCard.tsx']) {
            const src = code(rel);
            assert.match(src, /<Poster url=\{e\.imageUrl\} blur=\{e\.posterBlur\}/, rel);
            assert.doesNotMatch(src, /object-cover|<img\b/, `${rel} : l’affiche passe par Poster`);
        }
        assert.match(banner, /const POSTER_SIZES = '\(max-height: 520px\) 260px, \(max-width: 640px\) calc\(100vw - 32px\), 420px';/);
        assert.match(v3, /\.ev-une-affiche \{[^}]*aspect-ratio: 4 \/ 5;/, 'cadre 4:5');
        assert.match(v3, /\.ev-une \{[^}]*flex-direction: column;/, 'téléphone : texte sous l’affiche');
        assert.match(v3, /@media \(min-width: 640px\) \{[\s\S]*?\.ev-une \{\n\s*flex-direction: row;/, 'ensuite : texte à côté');
        assert.doesNotMatch(banner, /-mt-/, 'aucune marge négative sur le bloc');
        const homePage = code('app/page.tsx');
        assert.ok(homePage.indexOf('id="accueil-titre"') < homePage.indexOf('className="ev-accueil"'), 'h1 masqué AVANT le conteneur : il n’y prend aucune marge');
    });
    // Accueil v3 : la maquette remplace le compte à rebours du héros (moins de 48 h) par « Ce samedi · dans 3 jours » ; le compte
    // à rebours et son seuil restent vérifiés dans l'îlot (cartes d'Explorer)
    test('« Ce samedi · dans 3 jours » : calculé sur le téléphone, masqué quand il ne dit rien, rien ne saute', () => {
        assert.match(banner, /<small \{\.\.\.\{ \[CARD_RELATIVE_ATTR\]: '', \[CARD_WEEK_ATTR\]: '' \}\} data-starts=\{e\.startsAt\} hidden className="ev-une-pastille ev-une-relatif" \/>/);
        assert.doesNotMatch(banner, /Date\.now|new Date\(|relativeDay|comingWeekday/, 'le serveur ne lit pas l’heure');
        assert.match(v3, /\.ev-badge\[hidden\],\n\.ev-une-pastille\[hidden\] \{\n\s*display: none;/);
        const island = code('components/events/CardLiveBadge.tsx');
        assert.match(island, /const far = within > 0 && Date\.parse\(el\.dataset\.starts \?\? ''\) - now\.getTime\(\) > within;/);
        assert.match(island, /relativeDay\(now\.getTime\(\), el\.dataset\.starts\) \?\? \(week && `\$\{week\.label\} · dans \$\{week\.inDays\} jours`\)/);
        const now = ms('2026-12-16T12:00:00Z'); // mercredi
        assert.deepEqual(comingWeekday(now, '2026-12-19T21:00:00Z'), { label: 'Ce samedi', inDays: 3 });
        assert.deepEqual(comingWeekday(now, '2026-12-22T21:00:00Z'), { label: 'Ce mardi', inDays: 6 });
        for (const d of ['2026-12-16T21:00:00Z', '2026-12-17T21:00:00Z', '2026-12-23T21:00:00Z', '2026-12-15T21:00:00Z', 'x', null]) assert.equal(comingWeekday(now, d), null, String(d));
    });
    test('flèches précédent/suivant : ordinateur, survol et clavier ; vrais boutons partout, flèches du clavier dans toute la section', () => {
        assert.match(banner, /data-ev-prev=""/);
        assert.match(banner, /data-ev-next=""/);
        assert.match(banner, /aria-label="Sortie précédente"/);
        assert.match(banner, /aria-label="Sortie suivante"/);
        // Accueil v3 : 48 px (44 avant) ; sous 1024 px, masquées à l'œil mais atteintes au clavier (avant : absentes)
        assert.match(v3, /\.ev-fleche,\n\.ev-bandeau-pause \{[^}]*width: 48px;\n\s*height: 48px;/);
        assert.match(v3, /\.ev-fleche:not\(:focus-visible\),\n\.ev-bandeau-pause:not\(:focus-visible\) \{[^}]*clip-path: inset\(50%\);/);
        const motion = code('lib/ui/home-banner-motion.ts');
        assert.match(motion, /closest\?\.\('\[data-ev-prev\]'\)\) go\(current\(\) - 1, true\)/);
        assert.match(motion, /closest\?\.\('\[data-ev-next\]'\)\) go\(current\(\) \+ 1, true\)/);
        assert.match(motion, /on\(root, 'keydown'/, 'toute la section, plus seulement les boutons');
        assert.match(motion, /if \(inSlide\) slides\(\)\[current\(\)\]\?\.querySelector<HTMLElement>\('a'\)\?\.focus\(/, 'le focus suit la vue affichée');
        assert.match(motion, /if \(!byUser\) return;\n\s*hold\('user', true\);/, 'choisir soi-même une vue arrête la rotation');
        assert.match(v3, /\.ev-bandeau-scene:hover \.ev-fleche,\n\s*\.ev-bandeau-scene:focus-within \.ev-fleche \{\n\s*opacity: 1;/);
    });
    test('zone d’annonce du bandeau distincte des badges « En cours » (l’îlot des badges la masquait)', () => {
        assert.match(banner, /<p data-ev-say="" aria-live="polite" className="sr-only" \/>/);
        assert.doesNotMatch(banner, /data-ev-live/);
        assert.match(code('lib/ui/home-banner-motion.ts'), /root\.querySelector<HTMLElement>\('\[data-ev-say\]'\)/);
    });
    test('interdits : aucun classement ni exclusivité inventés dans le héros et la liste', () => {
        for (const rel of ['app/_accueil/HomeBanner.tsx', 'app/_accueil/FeaturedList.tsx']) {
            assert.doesNotMatch(code(rel), /n°\s*1|exclusivité|exclusivite/i, rel);
        }
    });
});

describe('photos de l’accueil et voile de marque', () => {
    // Accueil v3 : sept photos générées par IA (fournies par Fallou) en WebP, les trois grandes avec leur version de téléphone ;
    // poids au plus en Ko (rond : 40). La photo en réserve reste en JPEG (avant : huit JPEG)
    const NAMES = ['organisateurs'];
    const WEBP: Readonly<Record<string, number>> = {
        'categorie-concert': 40, 'categorie-festival': 40, 'categorie-food': 40, 'categorie-salle': 40, 'porte-evenements': 250, 'porte-evenements-mobile': 200, 'porte-salles': 250, 'porte-salles-mobile': 120,
        'porte-restaurants': 250, 'porte-restaurants-mobile': 120,
    };

    test('fichiers de noms stables, chacun crédité ; photos générées par IA dites comme telles, poids bornés, version de téléphone', () => {
        const credits = read('docs/design/credits-images.md');
        for (const name of NAMES) {
            const file = `public/accueil/${name}.jpg`;
            assert.ok(fs.existsSync(path.join(ROOT, file)), file);
            const size = fs.statSync(path.join(ROOT, file)).size;
            assert.ok(size < 400_000, `${file} : ${size} octets (source avant Next, servie en AVIF à la taille de la carte)`);
            assert.ok(credits.includes(`${name}.jpg`), `${name}.jpg absent des crédits`);
        }
        for (const [name, max] of Object.entries(WEBP)) {
            const data = fs.readFileSync(path.join(ROOT, `public/accueil/${name}.webp`));
            assert.equal(data.subarray(8, 12).toString('latin1'), 'WEBP', name);
            assert.ok(data.length <= max * 1024, `${name}.webp : ${data.length} octets, ${max} Ko au plus`);
            assert.ok(!fs.existsSync(path.join(ROOT, `public/accueil/${name}.jpg`)), `${name}.jpg : ancienne photo retirée`);
            const line = credits.split('\n').find((l) => l.startsWith(`| \`${name}.webp\``));
            assert.match(line ?? '', /image générée par IA/, `${name}.webp : crédit`);
        }
        for (const rel of ['app/_accueil/BrandBanner.tsx', 'app/_accueil/HomeDoors.tsx']) {
            assert.match(code(rel), /<source media="\(max-width: 639px\)" srcSet=\{mobile\.srcSet\} sizes=\{mobile\.sizes\} \/>/, rel);
            assert.match(code(rel), /-mobile\.webp/, rel);
        }
        assert.match(credits, /unsplash\.com\/photos\//);
        assert.match(read('scripts/accueil-photo.mjs'), /\.jpeg\(\{ quality: 78, mozjpeg: true, progressive: true \}\)/);
    });

    test('carte-photo : composant serveur, photo décorative différée en fondu ; priorité seulement explicite (première catégorie sans mise en avant)', () => {
        const card = code('components/ui/PhotoCard.tsx');
        assert.doesNotMatch(card, /^['"]use client['"]/m);
        assert.match(card, /getImageProps\(\{ src, alt: '', fill: true, sizes, priority, fetchPriority: priority \? 'high' : undefined, className: 'object-cover' \}\)/);
        assert.match(card, /priority\?: boolean;/);
        assert.doesNotMatch(card, /priority: true|priority=\{true\}/, 'jamais prioritaire par défaut');
        assert.match(card, /\[POSTER_FADE_ATTR\]: ''/);
        assert.match(card, /\[HAPTIC_ATTR\]: ''/);
        assert.match(card, /prefetch=\{false\}/);
        // Accueil v3 : l'accueil n'utilise plus PhotoCard (gardée pour la vitrine) ; ses photos décoratives arrivent aussi en fondu
        for (const rel of ['app/_accueil/CategoryRow.tsx', 'app/_accueil/HomeDoors.tsx']) {
            assert.match(code(rel), /<img \{\.\.\.photo\} \{\.\.\.\{ \[POSTER_FADE_ATTR\]: '' \}\} \/>/, rel);
            assert.match(code(rel), /alt: ''/, rel);
        }
    });

    test('voile calculé au pire cas : au moins 80 % de #9A3412 jusqu’à mi-hauteur, plus dense en sombre', () => {
        const css = read('app/globals.css');
        assert.match(css, /--voile-fonce: 59 26 12;/);
        assert.match(css, /--voile-chaud: 154 52 18;/);
        const rule = (sel: string): string => {
            const m = new RegExp(`${sel.replace(/[.[\]'=]/g, (c) => `\\${c}`)} \\{\\n[^}]*background-image: ([^;]+);`).exec(css);
            assert.ok(m, sel);
            return m[1];
        };
        for (const sel of ['.ev-voile', ".ev-voile[data-dose='b']", '.dark .ev-voile', ".dark .ev-voile[data-dose='b']"]) {
            const g = rule(sel);
            const mid = /rgb\(var\(--voile-chaud\) \/ (0\.\d+)\) 50%/.exec(g);
            assert.ok(mid && Number(mid[1]) >= 0.8, `${sel} : ${g}`);
        }
        // Contraste du blanc sur 80 % de #9A3412 posé sur du blanc pur : 4,75:1 (75 % ne donnerait que 4,26:1)
        const lum = (c: number): number => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
        const mix = (a: number): number => {
            const [r, g, b] = [154, 52, 18].map((c) => c * a + 255 * (1 - a));
            return 0.2126 * lum(r) + 0.7152 * lum(g) + 0.0722 * lum(b);
        };
        assert.ok(1.05 / (mix(0.8) + 0.05) >= 4.5);
        assert.ok(1.05 / (mix(0.75) + 0.05) < 4.5);
    });
});

describe('ordre de la page et sections (nouvelle direction, décisions 5 à 7)', () => {
    const page = code('app/page.tsx');
    // Accueil v3 : ordre demandé par Fallou le 16/12
    test('À la une (ou bandeau de marque), Aussi à la une, Catégories, carte et Tout explorer, Cette semaine, Réserver, organiser et parrainer', () => {
        const order = ['<HomeBanner ', '<BrandBanner ', '<FeaturedList ', '<CategoryRow ', '<MapTeaser ', '<WeekList ', '<HomeDoors ', '<HomeInvites '];
        const at = order.map((s) => page.indexOf(s));
        for (let i = 0; i < order.length; i++) {
            assert.ok(at[i] > 0, order[i]);
            assert.equal(page.split(order[i]).length, 2, `${order[i]} une seule fois`);
        }
        for (let i = 1; i < order.length; i++) assert.ok(at[i] > at[i - 1], `${order[i - 1]} avant ${order[i]}`);
        const map = code('app/_accueil/MapTeaser.tsx');
        assert.ok(map.indexOf('Explorer sur la carte') > 0 && map.indexOf('Tout explorer') > map.indexOf('Explorer sur la carte'));
        const invites = code('app/_accueil/HomeInvites.tsx');
        assert.ok(invites.indexOf('id="organisateurs-titre"') > 0 && invites.indexOf('id="parrainage-titre"') > invites.indexOf('id="organisateurs-titre"'));
        assert.match(page, /\{heroSlides\.length > 0 \? <HomeBanner slides=\{heroSlides\} details=\{data\.heroDetails\} \/> : <BrandBanner \/>\}/, 'l’un ou l’autre, jamais les deux');
    });
    test('sections retirées : accroche, recherche de page, confiance, Ce soir/week-end, En ce moment, Près de chez vous, Plats du jour', () => {
        for (const gone of [/role="search"/, /confiance-titre/, /ce-soir-titre/, /week-end-titre/, /en-ce-moment-titre/, /HomeNearby/, /LiveNow/, /DailyDishRow/, /plats-titre/, /gratuits-titre/, /Par catégorie/, /Une salle pour votre fête/, /sections\.week/, /sections\.free/]) assert.doesNotMatch(page, gone);
        // L'id #accueil-titre est repris par le h1 masqué (plan du document, harnais d'hydratation) : l'accroche retirée, pas l'ancre.
    });
    test('« Comment ça marche » : textes gardés et vérifiés ; retiré de l’accueil (accueil v3), comme la carte d’installation', () => {
        const how = code('app/_accueil/HowItWorks.tsx');
        assert.match(how, /^'use client';/);
        assert.match(how, /from '@\/components\/ui\/SegmentedControl'/);
        assert.match(how, /\{ value: 'billet', label: 'Acheter un billet' \}/);
        assert.match(how, /\.\.\.\(hallsEnabled \? \[\{ value: 'salle', label: 'Réserver une salle' \}\] : \[\]\)/);
        assert.match(how, /\.\.\.\(tablesEnabled \? \[\{ value: 'table', label: 'Réserver une table' \}\] : \[\]\)/);
        assert.match(how, /options\.length > 1 &&/, 'sans service ouvert : les étapes du billet seules, sans contrôle');
        assert.match(how, /text: 'Choisissez votre événement et vos billets'/);
        assert.match(how, /text: 'Payez par Wave ou Orange Money'/);
        assert.match(how, /text: 'Présentez votre QR à l’entrée \(dans Mes billets\)'/);
        assert.match(how, /text: 'Payez l’acompte ou la totalité par Wave ou Orange Money'/);
        assert.match(how, /text: 'Recevez la confirmation et votre justificatif ; le solde se paie avant la date indiquée'/);
        assert.match(how, /text: 'Confirmation immédiate, ou après l’acceptation de l’établissement ; table gardée jusqu’à l’heure indiquée dans la confirmation'/, 'table : les deux cas réels, vérifiés dans le code');
        assert.match(how, /className="flex w-full"/, 'contrôle pleine largeur sur téléphone');
        assert.match(how, /className="grid gap-3 sm:grid-cols-3 sm:gap-5"/, 'empilé sur téléphone, côte à côte dès la tablette');
        assert.match(read('app/_accueil/VisitorsOnly.tsx'), /^'use client';/);
        assert.doesNotMatch(page, /HowItWorks|VisitorsOnly|InstallCard|Comment ça marche|fonctionnement/, 'absents de la maquette, donc de la page');
    });
    test('accroche retirée (ni salut, ni titre de présentation) ; jamais le nom d’un concurrent', () => {
        assert.doesNotMatch(page, /Dalal ak jàmm|Vos prochaines sorties|WELCOME_WO/);
        const banned = /ñu\s*dem|nu\s*dem|gnu\s*dem|gnudem/i;
        for (const dir of ['app', 'components', 'lib']) {
            const stack = [dir];
            while (stack.length) {
                const d = stack.pop()!;
                for (const ent of fs.readdirSync(path.join(ROOT, d), { withFileTypes: true })) {
                    const rel = `${d}/${ent.name}`;
                    if (ent.isDirectory()) stack.push(rel);
                    else if (/\.(tsx?|css|json)$/.test(ent.name)) assert.doesNotMatch(read(rel), banned, rel);
                }
            }
        }
    });
    // Accueil v3 : carte compacte sans photo ni dégradé (maquette) ; la photo organisateurs.jpg reste dans public/accueil
    test('organisateurs : carte compacte vers l’inscription, côte à côte avec le parrainage dès la tablette ; titre de page gardé', () => {
        const invites = code('app/_accueil/HomeInvites.tsx');
        assert.match(invites, /Vous organisez<span className="ev-large"> un événement<\/span>&nbsp;\?/);
        assert.match(invites, /<Link href="\/partner\/register" prefetch=\{false\} className="ev-invite-bouton">Commencer<\/Link>/);
        assert.doesNotMatch(invites, /^['"]use client['"]|gradient|<img/m);
        assert.match(page, /<h1 id="accueil-titre" className="sr-only">Accueil<\/h1>/, 'titre de page masqué : le plan du document garde son h1 (id historique repris)');
        assert.doesNotMatch(page, /variant="gradient"/);
        assert.match(read('app/_accueil/accueil.css'), /@media \(min-width: 768px\) \{[\s\S]*?\.ev-invites\[data-cartes='2'\] \{\n\s*grid-template-columns: repeat\(2, minmax\(0, 1fr\)\);/);
    });
    // Accueil v3 : la maquette ne donne aucun taux ; la carte n'existe que si l'offre est lisible dans les réglages
    test('parrainage : « Parrainez vos amis », carte seulement si l’offre est réglée, aucun taux écrit en dur', () => {
        const invites = code('app/_accueil/HomeInvites.tsx');
        assert.match(invites, /className="ev-invite-titre">Parrainez vos amis<\/h2>/);
        assert.match(invites, /\{referral && \(\s*<section aria-labelledby="parrainage-titre"/);
        assert.match(page, /<HomeInvites referral=\{Boolean\(data\?\.referral\)\} \/>/, 'sans réglage lisible : pas de carte');
        for (const src of [page, invites]) assert.doesNotMatch(src, /\d+\s*%/, 'aucun taux écrit en dur');
        assert.match(code('app/_accueil/data.server.ts'), /\.from\('referral_config'\)/);
    });
    test('le mot interdit pour la carte de parrainage n’apparaît ni sur la page ni dans l’accueil', () => {
        const files = fs.readdirSync(path.join(ROOT, 'app', '_accueil')).filter((f) => /\.(tsx?|ts)$/.test(f)).map((f) => `app/_accueil/${f}`);
        for (const rel of ['app/page.tsx', ...files]) {
            assert.doesNotMatch(read(rel), /Ambassadeur/, rel);
        }
    });
});

describe('mises en avant seulement : héros et « À la une » (décisions 1 et 2)', () => {
    const future = '2026-12-20T20:00:00Z';
    interface SponsoredEv {
        id: string; city: string | null; startsAt: string; endsAt: string; imageUrl: string; price: number;
        stock: 'LOW' | 'SOLD_OUT' | null; sponsoredRank?: number;
    }
    const ev = (id: string, city: string | null, extra: Partial<SponsoredEv> = {}): SponsoredEv => ({
        id, city, startsAt: future, endsAt: '2026-12-20T23:00:00Z', imageUrl: '/x.jpg', price: 5000, stock: null, ...extra,
    });
    const now = new Date('2026-12-19T15:00:00Z');

    test('sponsoredSlides : mises en avant éligibles, dans leur rang, sans doublon, 10 au plus ; rien sinon', () => {
        const prioritaires = [ev('b', 'DAKAR', { sponsoredRank: 1 }), ev('a', 'DAKAR', { sponsoredRank: 0 }), ev('b', 'DAKAR', { sponsoredRank: 2 }), ev('passe', 'DAKAR', { sponsoredRank: 3, startsAt: '2026-12-19T10:00:00Z' }), ev('complet', 'DAKAR', { sponsoredRank: 4, stock: 'SOLD_OUT' })];
        const slides = sponsoredSlides(prioritaires, now);
        assert.deepEqual(slides.map((s) => s.event.id), ['b', 'a']);
        assert.ok(slides.every((s) => s.source === 'prioritaire'));
        assert.deepEqual(sponsoredSlides([], now), []);
        assert.deepEqual(sponsoredOf(prioritaires).map((e) => e.id), ['a', 'b', 'b', 'passe', 'complet']);
        const many = Array.from({ length: 14 }, (_, i) => ev(`m${i}`, 'DAKAR', { sponsoredRank: i }));
        assert.equal(sponsoredSlides(many, now).length, 10);
    });

    test('partage par tranche : héros = 5 premières distinctes (toutes villes confondues), liste = suivantes', () => {
        const events = [ev('t1', 'THIÈS'), ev('d1', 'DAKAR'), ev('t1', 'THIÈS'), ev('t2', 'THIÈS'), ev('d2', 'DAKAR'), ev('x1', null), ev('d3', 'DAKAR'), ev('t3', 'THIÈS'), ev('d4', 'DAKAR')];
        assert.equal(HERO_MAX, 5);
        assert.deepEqual(heroSponsored(events).map((e) => e.id), ['t1', 'd1', 't2', 'd2', 'x1']);
        assert.deepEqual(listSponsored(events).map((e) => e.id), ['d3', 't3', 'd4']);
    });

    test('AUCUN doublon héros/liste ; héros ≤ 5 vues ; rien ne dépend de la ville', () => {
        const events = Array.from({ length: 13 }, (_, i) => ev(`e${i}`, i % 2 ? 'DAKAR' : 'THIÈS'));
        const hero = heroSponsored(events);
        const list = listSponsored(events);
        assert.equal(hero.length, HERO_MAX);
        assert.deepEqual(hero.filter((e) => list.some((l) => l.id === e.id)), [], 'aucun identifiant des deux côtés');
        assert.deepEqual([...hero, ...list].map((e) => e.id), events.map((e) => e.id), 'toutes les mises en avant, dans l’ordre, une seule fois');
        // La ville ne change rien à la tranche : mêmes identifiants si toutes les villes sont permutées.
        const retinted = events.map((e, i) => ({ ...e, city: i % 3 ? 'SAINT-LOUIS' : null }));
        assert.deepEqual(heroSponsored(retinted).map((e) => e.id), hero.map((e) => e.id));
        assert.deepEqual(listSponsored(retinted).map((e) => e.id), list.map((e) => e.id));
    });

    test('liste vide quand rien ne dépasse 5 : rendue vide côté partage et côté composant', () => {
        const five = Array.from({ length: 5 }, (_, i) => ev(`f${i}`, 'DAKAR'));
        assert.deepEqual(listSponsored(five), []);
        assert.equal(heroSponsored(five).length, 5);
        const featured = code('app/_accueil/FeaturedList.tsx');
        assert.match(featured, /if \(events\.length === 0\) return null;/);
    });

    test('aucun filtre de ville : ni sélecteur, ni puce, ni règles CSS, ni mémoire d’accueil', () => {
        const page = code('app/page.tsx');
        assert.doesNotMatch(page, /cityRules|CityPicker|sponsoredPlaces|data-ev-ville/, 'la page ne connaît plus aucun contexte de ville');
        assert.equal(fs.existsSync(path.join(ROOT, 'lib/home/city.ts')), false, 'lib/home/city.ts retiré');
        assert.equal(fs.existsSync(path.join(ROOT, 'app/_accueil/CityPicker.tsx')), false, 'CityPicker retiré');
        assert.equal(fs.existsSync(path.join(ROOT, 'components/layout/CityButton.tsx')), false, 'CityButton retiré');
        assert.doesNotMatch(code('app/layout.tsx'), /CITY_BOOT_SCRIPT/, 'plus de ville posée sur <html> avant le premier affichage');
        assert.doesNotMatch(read('lib/events/city-preference.ts'), /EXCEPTION \(lot design 2c|clearLocalCity/, 'exception ville retirée des préférences (elle ne sert plus)');
    });

    test('rendu par la page : À la une = première tranche, Aussi à la une = seconde ; bandeau de marque sans mise en avant', () => {
        const banner = code('app/_accueil/HomeBanner.tsx');
        assert.doesNotMatch(banner, /data-ev-ville|CITY_RANK|rangTout|rangVille/, 'les vues ne portent plus aucun rang de ville');
        assert.match(banner, /<h2 id="bandeau-titre" className="sr-only">À la une<\/h2>/);
        const featured = code('app/_accueil/FeaturedList.tsx');
        assert.match(featured, />Aussi à la une<\/h2>/, 'titre seul, sans suffixe de ville');
        assert.doesNotMatch(featured, /data-ev-ville|CITY_/);
        const css = read('app/_accueil/accueil.css');
        assert.match(css, /@media \(min-width: 1024px\) \{[\s\S]*?\.ev-rangee \{\n\s*display: grid;\n\s*grid-template-columns: repeat\(5, minmax\(0, 1fr\)\);/, '5 cartes par rangée sur ordinateur (maquette)');
        const page = code('app/page.tsx');
        assert.match(page, /heroSponsored\(sponsored\)\.map\(\(event\) => \(\{ event, source: 'prioritaire' \}\)\)/);
        assert.match(page, /<FeaturedList events=\{listSponsored\(sponsored\)\} \/>/);
        // Sans mise en avant, l'élément principal du premier écran est la photo du bandeau de marque, et elle seule
        const brand = code('app/_accueil/BrandBanner.tsx');
        assert.match(brand, /priority: true, fetchPriority: 'high'/);
        for (const rel of ['app/_accueil/CategoryRow.tsx', 'app/_accueil/HomeDoors.tsx', 'app/_accueil/PosterCard.tsx']) assert.doesNotMatch(code(rel), /priority/, `${rel} : jamais prioritaire`);
        assert.match(brand, />Trouvez votre prochaine sortie\.<\/h2>/);
        assert.match(brand, /<Link href="\/explore"[^>]*>\s*Explorer les sorties/);
        assert.match(brand, /<Link href="\/partner\/register"[^>]*>Mettez votre événement à la une<\/Link>/);
        assert.match(banner, /data-ev-dot="" data-on=\{i === 0 \? '' : undefined\} className="ev-hero-point"/, 'points ronds gardés');
        assert.doesNotMatch(banner, /ev-banner-dot/, 'anciens traits des points retirés');
    });
});

describe('en-tête de l’accueil (décisions 2, 3 et 7 ; retrait de la ville)', () => {
    const layout = code('components/layout/AppLayout.tsx');
    test('plus de bouton de ville ni de puce dans l’en-tête : l’accueil montre toujours toutes les villes', () => {
        assert.doesNotMatch(layout, /CityButton|CityPicker|CITY_OPEN|data-ev-ville/, 'aucun sélecteur de ville dans l’en-tête, à aucune largeur');
        assert.doesNotMatch(layout, /next\/dynamic/, 'aucun next/dynamic dans l’en-tête commun (run 504, design1d-vitrine)');
        assert.doesNotMatch(layout, /from '@\/lib\/home\/city'/, 'l’en-tête n’importe plus rien de lib/home/city (retiré)');
        assert.doesNotMatch(read('docs/legal/a-verifier.md'), /ville de l’accueil.*même connecté|même connecté.*ville de l’accueil/, 'exception ville retirée de l’inventaire (K7 revenu à son état du 51a42e8)');
    });
    test('recherche : loupe < lg, champ dès lg, plus de champ dans le menu ; thème dans l’en-tête dès 360 px et au pied du menu', () => {
        assert.match(layout, /data-ev-search=""[\s\S]{0,600}lg:hidden/, 'loupe 44 px sous lg');
        assert.match(layout, /cn\('hidden min-w-0 flex-1 items-center lg:flex', isProShell \? 'max-w-lg' : 'ml-auto max-w-\[22\.5rem\]'\)/, 'champ visible sur ordinateur (accueil v3 : 360 px au plus sur les pages publiques)');
        assert.doesNotMatch(layout, /<div className="sm:hidden">\{searchLink\('bg-card', closeMobileMenu\)\}<\/div>/);
        assert.match(layout, /<span className="ev-header-theme hidden p360:flex">\s*<ThemeToggle \/>/, 'bouton clair/sombre remis dans l’en-tête (décision de Fallou), masqué sous 360 px pour tenir dès 320 px et dès lg (compression du champ de recherche à 1024 px, runs 1207-1208) — palier configuré p360 (les arbitraires min-[…] ne sont pas générés, run 1206)');
        assert.match(read('app/globals.css'), /@media \(min-width: 1024px\) \{\n\s*\.ev-header-theme \{\n\s*display: none !important;/, 'masquage dès 1024 px par règle explicite (le bloc p360 est émis après lg : lg:hidden perdait, run 1208)');
        assert.match(read('app/globals.css'), /@media \(min-width: 1280px\) \{\n\s*\[data-ev-shell='public'\] \.ev-header-theme \{\n\s*display: flex !important;/, 'accueil v3 : de retour dès 1 280 px sur les pages publiques, où il tient');
        assert.match(read('tailwind.config.ts'), /p360: '360px'/, 'palier 360 px déclaré dans la configuration');
        assert.ok((layout.match(/<ThemeToggle \/>/g) ?? []).length >= 3, 'thème gardé aussi au pied du menu et dans le menu du compte');
        assert.doesNotMatch(layout, /pathname === '\/' && 'max-\[399px\]:hidden'/, 'le logo (au moins le symbole) reste visible à toutes les largeurs, dès 320 px');
        assert.match(layout, /env\(safe-area-inset-top\)/, 'encoche iPhone : haut de l’en-tête protégé');
        // Mesure (run 1196) : tout ce que l'en-tête ajoute se charge au toucher seulement, jamais au premier affichage.
        assert.match(layout, /const SearchLauncher = lazy\(/, 'recherche instantanée différée');
        assert.match(layout, /\{searchWanted && <Suspense fallback=\{null\}><SearchLauncher \/><\/Suspense>\}/, 'montée seulement au premier geste (loupe ou champ)');
        assert.match(code('components/search/InstantSearch.tsx'), /useEffect\(\(\) => setRecent\(readRecentSearches\(\)\), \[\]\)/, 'recherches récentes lues à l’ouverture seulement');
    });
});

describe('recherche groupée et carte d’installation de l’accueil', () => {
    test('groupes purs : salles, organisateurs (slug seulement si VALIDE, sinon Explorer), restaurants', () => {
        assert.deepEqual(instantSalles([{ id: 'h1', name: 'Salle Teranga', city: 'DAKAR', address: 'Almadies' }, { id: 'h2', name: 'Autre', city: 'THIÈS' }], 'teranga'), [
            { id: 'h1', title: 'Salle Teranga', detail: 'Dakar · Almadies', href: '/halls/h1' },
        ]);
        assert.deepEqual(instantOrganisateurs([
            { subtitle: 'Teranga Prod', partnerSlug: 'teranga-prod' },
            { subtitle: 'Teranga Prod', partnerSlug: 'teranga-prod' },
            { subtitle: 'Teranga Events', partnerSlug: null },
        ], 'teranga'), [
            { id: 'teranga-prod', title: 'Teranga Prod', detail: '', href: '/p/teranga-prod' },
            { id: 'teranga events', title: 'Teranga Events', detail: '', href: '/explore?q=Teranga%20Events' },
        ]);
        assert.deepEqual(instantRestaurants([{
            venue: { id: 'v1', name: 'Chez Fatou', city: 'DAKAR', photo: null, ordersOpen: true },
            href: '/tables/v1',
            dishes: [{ id: 'd1', name: 'Yassa', price: 3000 }],
            more: 2,
        }]), [{ id: 'v1', title: 'Chez Fatou', detail: 'Yassa · +2 autres', href: '/tables/v1' }]);
        const route = code('app/api/events/search/route.ts');
        assert.match(route, /flags\.halls \? instantSalles/);
        assert.match(route, /flags\.tables\s*\n?\s*\? instantRestaurants/);
        assert.match(route, /cachedDishSearch/);
    });
    test('catalogue : slug du partenaire seulement si VALIDE', () => {
        const catalog = code('lib/events/catalog.server.ts');
        assert.match(catalog, /partners\(commercial_name, slug, status\)/);
        assert.match(catalog, /partnerSlug: evt\.partners\?\.status === 'VALIDE' \? evt\.partners\.slug \|\| null : null/);
    });
    test('récentes : suppression unitaire branchée et bouton par ligne', () => {
        assert.match(code('lib/device/device-prefs.ts'), /export function removeRecentSearch\(q: string\): string\[\]/);
        const search = code('components/search/InstantSearch.tsx');
        assert.match(search, /removeRecentSearch\(r\)/);
        assert.match(search, /aria-label=\{`Retirer « \$\{r\} » des recherches récentes`\}/);
        assert.match(search, /fetch[\s\S]*\/api\/events\/categories[\s\S]*\.map\(/, 'raccourcis : catégories visibles avec un événement à venir (lot « Catégories »)');
        assert.match(search, /bare dropdownOnDesktop/);
        assert.match(search, /Voir tous les résultats dans Explorer/);
        assert.match(search, /aria-label="Effacer la recherche"/);
        assert.match(search, /aria-label="Retour"/);
        assert.match(search, /data-instant-result=""/);
    });
    test('modale : options bare et déroulant sans changer les classes figées', () => {
        const modal = read('components/ui/Modal.tsx');
        assert.match(modal, /bare\?: boolean;/);
        assert.match(modal, /dropdownOnDesktop\?: boolean;/);
        assert.match(modal, /lg:self-start lg:mt-16 lg:max-h-\[min\(70vh,36rem\)\]/);
        assert.match(modal, /cn\('fixed inset-0 z-50 flex items-end justify-center', !fullScreen && 'sm:items-center sm:p-4 md:p-6'\)/);
    });
    test('carte d’installation (composant gardé, plus sur l’accueil) : même mémoire (30 jours), seulement si le navigateur propose', () => {
        const DAY = 86_400_000;
        const now = ms('2026-12-19T12:00:00Z');
        assert.equal(installCardDue(null, now), true);
        assert.equal(installCardDue({ state: 'done' }, now), false);
        assert.equal(installCardDue({ state: 'later', at: now - 29 * DAY }, now), false);
        assert.equal(installCardDue({ state: 'later', at: now - 30 * DAY }, now), true);
        const card = code('components/pwa/InstallOffer.tsx');
        assert.match(card, /Boolean\(w\.__evInstall\) && installCardDue\(memory, Date\.now\(\)\)/);
        assert.match(code('app/page.tsx'), /<(?:HomeBanner|BrandBanner) /, 'accueil v3 : plus de carte d’installation sur l’accueil');
        assert.doesNotMatch(code('app/page.tsx'), /InstallCard/);
    });
});

describe('vibration courte (idée C)', () => {
    test('10 à 15 ms, Android seulement, rien en mouvement réduit', () => {
        assert.ok(LIGHT_VIBRATION_MS >= 10 && LIGHT_VIBRATION_MS <= 15);
        const src = code('lib/ui/haptics.ts');
        assert.match(src, /if \(!\/Android\/i\.test\(navigator\.userAgent\)\) return;/);
        assert.match(src, /matchMedia\('\(prefers-reduced-motion: reduce\)'\)\.matches\) return;/);
        assert.equal(HAPTIC_ATTR, 'data-ev-haptic');
        const island = code('components/ui/HapticTouch.tsx');
        assert.match(island, /^'use client';/);
        assert.match(island, /closest\?\.\(`\[\$\{HAPTIC_ATTR\}\]`\)\) lightVibration\(\)/);
        // Accueil v3 : plus d'îlot de vibration sur l'accueil (absent des règles de mouvement) ; l'îlot reste dans le dépôt
        assert.doesNotMatch(code('app/page.tsx'), /HapticTouch/);
    });
});

describe('installation proposée après le premier billet (idée D)', () => {
    const DAY = 86_400_000;
    const now = ms('2026-12-19T12:00:00Z');

    test('jamais sans billet ; une seule fois ; « Plus tard » : pas avant 30 jours', () => {
        assert.equal(INSTALL_LATER_DAYS, 30);
        assert.equal(installOfferDue(null, now, 0), false, 'aucun billet : rien');
        assert.equal(installOfferDue(null, now, 1), true, 'premier billet : proposée');
        assert.equal(installOfferDue({ state: 'done' }, now, 3), false, 'installée ou déjà proposée : plus jamais');
        assert.equal(installOfferDue({ state: 'later', at: now - 29 * DAY }, now, 1), false, '29 jours après « Plus tard » : non');
        assert.equal(installOfferDue({ state: 'later', at: now - 30 * DAY }, now, 1), true, '30 jours après « Plus tard » : oui');
    });

    test('mémoire de l’appareil lue avec tolérance (absente ou abîmée : rien)', () => {
        assert.equal(readInstallMemory(null), null);
        assert.equal(readInstallMemory('{'), null);
        assert.equal(readInstallMemory('{"state":"later"}'), null, 'date absente');
        assert.equal(readInstallMemory('{"state":"autre"}'), null);
        assert.deepEqual(readInstallMemory('{"state":"done"}'), { state: 'done' });
        assert.deepEqual(readInstallMemory('{"state":"later","at":5}'), { state: 'later', at: 5 });
        assert.match(INSTALL_STORAGE_KEY, /^event-village:appareil:/);
        assert.deepEqual(STORE_LINKS, { android: null, ios: null }, 'magasins pas encore ouverts : la PWA est proposée');
    });

    test('script de <head> : l’événement du navigateur est gardé, l’installation faite est retenue', () => {
        assert.match(INSTALL_BOOT_SCRIPT, /addEventListener\('beforeinstallprompt',function\(e\)\{e\.preventDefault\(\);window\.__evInstall=e;/);
        assert.match(INSTALL_BOOT_SCRIPT, /addEventListener\('appinstalled'/);
        assert.ok(INSTALL_BOOT_SCRIPT.includes(`localStorage.setItem('${INSTALL_STORAGE_KEY}','{"state":"done"}')`));
        assert.ok(INSTALL_BOOT_SCRIPT.length < 600, `script de tête court (${INSTALL_BOOT_SCRIPT.length} octets)`);
        assert.match(INSTALL_BOOT_SCRIPT, /addEventListener\('load',init,\{once:true\}\)/, 'enregistrement différé au chargement (régression Mes billets : rien au premier affichage)');
        assert.match(code('app/layout.tsx'), /<script dangerouslySetInnerHTML=\{\{ __html: INSTALL_BOOT_SCRIPT \}\} \/>/);
    });

    test('Mes billets : chargée au repos, après la fête du premier billet, seulement s’il y a des billets', () => {
        const view = code('app/tickets/TicketsView.tsx');
        assert.match(view, /const InstallOffer = dynamic\(\(\) => import\('@\/components\/pwa\/InstallOffer'\)\.then\(\(m\) => m\.InstallOffer\), \{ ssr: false \}\);/);
        assert.match(view, /\{pageSettled && phase === 'ready' && !celebrate && tickets\.length > 0 && <InstallOffer ticketCount=\{tickets\.length\} \/>\}/);
        const offer = code('components/pwa/InstallOffer.tsx');
        assert.match(offer, /^'use client';/);
        assert.match(offer, /matchMedia\('\(display-mode: standalone\)'\)\.matches\) return undefined;/, 'déjà installée : rien');
        assert.match(offer, /remember\(\{ state: 'later', at: Date\.now\(\) \}\)/);
        assert.match(offer, /remember\(\{ state: 'done' \}\);\n\s*setOpen\(false\);\n\s*if \(!prompt\) return;/, 'une seule fois, quelle que soit la réponse');
        assert.match(offer, />Plus tard<\/Button>/);
        assert.match(offer, />Installer<\/Button>/);
        assert.match(offer, /className="ev-offer-in fixed /, 'surimpression : rien ne saute');
    });
});

describe('aperçus de partage WhatsApp (idée A)', () => {
    test('image de l’accueil : PNG 1200 × 630, moins de 300 Ko, photo de public/accueil sous le voile de marque', () => {
        const png = fs.readFileSync(path.join(ROOT, 'public/images/og-image.png'));
        assert.equal(png.subarray(1, 4).toString('latin1'), 'PNG');
        assert.equal(png.readUInt32BE(16), 1200);
        assert.equal(png.readUInt32BE(20), 630);
        assert.ok(png.length <= 300 * 1024, `poids ${png.length} octets`);
        const script = code('scripts/og-accueil.tsx');
        assert.match(script, /process\.argv\[2\] \?\? 'public\/accueil\/porte-evenements\.webp'/, 'photo remplaçable par un fichier');
        assert.match(script, /rgba\(59,26,12,0\.95\) 0%/);
        assert.match(read('docs/design/credits-images.md'), /scripts\/og-accueil\.tsx/);
        assert.match(code('app/layout.tsx'), /images: \[\{ url: '\/images\/og-image\.png', width: 1200, height: 630, alt: 'Event Village — vos prochaines sorties au Sénégal' \}\]/);
    });

    test('aperçu d’un événement : affiche floutée en fond sous le voile de marque ; clés de cache renouvelées', () => {
        const og = code('lib/og/event-preview.server.tsx');
        assert.match(og, /const VEIL = 'linear-gradient\(90deg, rgba\(59,26,12,0\.55\) 0%, rgba\(59,26,12,0\.88\) 44%, rgba\(59,26,12,0\.95\) 100%\)';/);
        assert.match(og, /poster \? h\('img', \{ src: poster\.backdrop,/);
        assert.match(code('lib/events/share-preview.server.ts'), /sharePreviewVersion\(\['v4', /, 'version renouvelée pour le logo B (30/12/2026)');
        assert.match(code('app/api/events/[id]/apercu/route.ts'), /\['apercu-partage', 'v4'\]/);
        assert.match(og, /\.jpeg\(\{ quality: 82 \}\)/, 'conversion JPEG après le rendu PNG de satori');
        assert.match(og, /300 \* 1024/, 'qualités dégressives jusqu’au seuil WhatsApp de 300 Ko');
        assert.match(code('app/api/events/[id]/apercu/route.ts'), /'Content-Type': 'image\/jpeg'/);
    });
});

describe('restes de la 2b', () => {
    test('D10 : une seule image de carte (format réservé, fondu, sizes obligatoire), jamais de fondu sur l’image prioritaire', () => {
        const card = code('components/ui/CardImage.tsx');
        assert.match(card, /sizes: string;/, 'sizes obligatoire');
        assert.match(card, /\{\.\.\.\(priority \? \{\} : \{ \[POSTER_FADE_ATTR\]: '' \}\)\}/);
        assert.match(card, /as: Frame = 'div'/);
        const css = read('app/globals.css');
        assert.match(css, /img\[data-ev-fade\] \{\n  opacity: 0;\n[^}]*transition: opacity 250ms var\(--ease-out\), transform 250ms var\(--ease-out\);/, 'le zoom des cartes garde sa transition');
        assert.match(css, /\.ev-photo img \{\n  transition: opacity 250ms var\(--ease-out\), transform 200ms var\(--ease-out\);/, 'les cartes-photos gardent leur fondu');
        for (const rel of [
            'components/halls/client/HallCard.tsx', 'components/tables/client/VenueCard.tsx', 'components/dishes/DailyDishRow.tsx',
            'components/dishes/DishMatches.tsx', 'components/orders/client/menu/ProductVisual.tsx', 'app/explore/prestataires/page.tsx',
            'components/explore/MapPlaceCard.tsx', 'components/tickets/TicketCard.tsx', 'components/tables/client/ReservationsList.tsx',
            'components/tables/client/ReservationDetail.tsx', 'components/halls/client/ReservationsView.tsx',
            'components/halls/client/ReservationDetailView.tsx', 'components/partner/events-list/PartnerEventCard.tsx',
            'components/search/InstantSearch.tsx', 'app/p/[nom]/page.tsx',
            // Restes 2b (D10) : listes partenaire des salles et des établissements (photos du stockage du projet)
            'components/halls/partner/HallsListView.tsx', 'components/tables/partner/VenuesListView.tsx',
        ]) {
            const src = code(rel);
            assert.match(src, /<CardImage\b/, `${rel} : CardImage`);
            assert.doesNotMatch(src, /<Image\b/, `${rel} : plus de next/image hors CardImage`);
            // Seules images brutes permises : les SVG locaux (dessin d'un plat sans photo, symbole de la marque)
            assert.ok((src.match(/<img\b[^>]*>/g) ?? []).every((tag) => tag.includes('dishVisualSrc(') || tag.includes('src="/branding/')), `${rel} : plus d’image brute`);
        }
        assert.match(code('components/partner-page/PhotoWall.tsx'), /<CardImage\n\s*as="span"/);
    });

    test('D5 : affiche paysage dans un cadre à son format (lu dans la petite image floutée), jamais rognée', () => {
        // WebP réels de 24 px produits par sharp (avec pertes : VP8 ; sans pertes : VP8L), comme poster-style.ts
        const vp8Paysage = 'data:image/webp;base64,UklGRj4AAABXRUJQVlA4IDIAAADQAgCdASoYAA4APtFUo0uoJKMhsAgBABoJQBOgBaSAAP7o1xGE0k6P5m/Cj5Oo1mnAAA==';
        assert.equal(posterBlurAspect(null), null);
        assert.equal(posterBlurAspect('data:image/png;base64,AAAA'), null, 'autre format : rien');
        assert.equal(posterBlurAspect('data:image/webp;base64,QUJD'), null, 'en-tête illisible : rien');
        const ratio = posterBlurAspect(vp8Paysage);
        assert.ok(ratio !== null && Math.abs(ratio - 24 / 14) < 0.01, `paysage 24 × 14 lu : ${ratio}`);
        const page = code('app/events/[id]/page.tsx');
        assert.match(page, /const posterRatio = posterBlurAspect\(event\.posterBlur\);/);
        assert.match(page, /const landscape = posterRatio !== null && posterRatio > 1\.1;/);
        assert.match(page, /aspectRatio: String\(Math\.min\(posterRatio, 2\)\)/);
        assert.match(page, /landscape \? 'max-w-xl' : 'aspect-\[4\/5\] max-w-\[min\(76vw,380px\)\]'/);
        assert.match(page, /className="object-contain"/, 'jamais rognée');
    });

    test('D13 : une icône par sujet dans la cloche et la page Notifications (une seule table)', () => {
        assert.notEqual(notificationIcon('HALL_RESERVATION').icon, CATEGORY_ICON.order.icon, 'salle : plus le sac des commandes');
        assert.notEqual(notificationIcon('TABLE_RESERVATION').icon, notificationIcon('HALL_RESERVATION').icon);
        assert.notEqual(notificationIcon('TICKET_TRANSFER').icon, CATEGORY_ICON.ticket.icon);
        assert.equal(notificationIcon('TABLE_RESERVATION').tone, CATEGORY_ICON.order.tone, 'teinte de la catégorie gardée');
        assert.equal(notificationIcon('FOOD_ORDER').icon, CATEGORY_ICON.order.icon);
        assert.equal(notificationIcon('constructor').icon, CATEGORY_ICON.info.icon, 'type inconnu : icône d’information');
        for (const rel of ['components/layout/NotificationPanel.tsx', 'app/notifications/page.tsx']) {
            const src = code(rel);
            assert.match(src, /const \{ icon: Icon, tone \} = notificationIcon\(notif\.type\);/, rel);
            assert.doesNotMatch(src, /const CATEGORY_ICON/, `${rel} : plus de table locale`);
        }
    });

    test('D16 : le dessin d’étapes partagé dans les campagnes et les inscriptions ; même pastille dans le formulaire d’événement', () => {
        for (const rel of ['components/campaigns/AdminCampaignWizard.tsx', 'components/campaigns/PartnerCampaignComposer.tsx', 'app/register/page.tsx', 'app/partner/register/page.tsx']) {
            const src = code(rel);
            assert.match(src, /<Stepper steps=\{/, rel);
            assert.match(src, /caption=\{false\}/, `${rel} : l’étape est déjà écrite au-dessus`);
        }
        assert.doesNotMatch(code('app/register/page.tsx'), /'w-12 bg-primary' : 'w-4 bg-border'/, 'plus de tirets');
        assert.doesNotMatch(code('components/campaigns/AdminCampaignWizard.tsx'), /h-1\.5 flex-1 rounded-full/, 'plus de barres');
        const stepper = code('components/ui/Stepper.tsx');
        assert.match(stepper, /caption = true/);
        assert.match(stepper, /<ol aria-label=\{label\}/);
        const form = code('components/events/EventForm.tsx');
        assert.match(form, /'flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border text-sm font-bold tabular-nums/, 'pastille du Stepper (32 px, bordure fine)');
        assert.match(form, /top-\[19px\]/, 'trait de liaison au centre de la pastille');
    });

    test('D18 : squelettes à la forme des écrans clients', () => {
        const skel = code('components/ui/Skeleton.tsx');
        assert.match(skel, /export const ReservationRowSkeleton/);
        for (const rel of ['app/halls/reservations/loading.tsx', 'app/tables/reservations/loading.tsx']) {
            assert.match(code(rel), /<ReservationRowSkeleton key=\{i\} \/>/, rel);
            assert.doesNotMatch(code(rel), /TicketSkeleton/, `${rel} : plus un billet à QR`);
        }
        const explore = code('app/explore/loading.tsx');
        assert.match(explore, /<Skeleton className="h-12 min-w-0 flex-1 rounded-xl" \/>/, 'champ de 48 px aux coins arrondis');
        assert.match(explore, /<Skeleton className="h-12 w-28 flex-shrink-0 rounded-full" \/>/, 'bouton Filtres');
        assert.match(code('app/events/[id]/loading.tsx'), /-mx-4 -mt-4 bg-muted px-4 pb-14 pt-3/, 'haut immersif');
        assert.match(code('app/profile/favoris/loading.tsx'), /<EventCardSkeleton key=\{i\} \/>/);
    });

    test('D20 et D14 : livreur (état en badge, montant à droite, pas de pied public) ; une action primaire en tête', () => {
        const day = code('components/orders/courier/CourierDay.tsx');
        assert.match(day, /const GROUP_TONE: Record<ReturnType<typeof groupOf>, Tone> = \{ ROUTE: 'brand', ABSENT: 'warning', PRETE: 'success', CUISINE: 'neutral' \};/);
        assert.doesNotMatch(day, /group === 'ROUTE' \? 'border-primary'/, 'plus d’état porté par la bordure');
        assert.match(day, /<span className="block text-xl font-extrabold tabular-nums text-foreground-strong">\{formatFcfa\(d\.balanceDue\)\}<\/span>/);
        assert.match(code('app/courier/layout.tsx'), /<span data-ev-terrain="" hidden \/>/);
        assert.match(read('app/globals.css'), /body:has\(\[data-ev-terrain\]\) \[data-site-footer\] \{\n  display: none;\n\}/);
        assert.match(code('app/partner/dashboard/page.tsx'), /className="order-first w-full sm:order-none sm:w-auto"/);
    });

    test('KPI admin compacts (D15) : pastille à gauche, libellé puis valeur ; les autres écrans gardent la carte ordinaire', () => {
        const kpi = code('components/ui/KpiCard.tsx');
        assert.match(kpi, /compact\?: boolean;/);
        assert.match(kpi, /if \(compact\) \{/);
        for (const rel of ['app/admin/dashboard/page.tsx', 'app/admin/notifications/page.tsx', 'app/admin/referral/page.tsx']) {
            const src = code(rel);
            const cards = (src.match(/<KpiCard\n/g) ?? []).length;
            assert.ok(cards > 0, rel);
            assert.equal((src.match(/<KpiCard\n\s+compact\n/g) ?? []).length, cards, `${rel} : tous compacts`);
        }
        assert.doesNotMatch(code('app/partner/dashboard/page.tsx'), /\bcompact\b/, 'partenaire : carte ordinaire');
    });
});

describe('Photos de l’accueil : préfixe public /accueil/ du middleware', () => {
    test('chaque photo de public/accueil est servie sans session', async () => {
        const files = fs.readdirSync(path.join(ROOT, 'public', 'accueil')).filter((f) => /\.(jpe?g|webp|avif|png)$/.test(f));
        assert.ok(files.length >= 8, `photos : ${files.join(', ')}`);
        for (const f of files) {
            const r = await callMiddleware(`/accueil/${f}`, []);
            assert.ok(r.passedThrough, `/accueil/${f} : HTTP ${r.status}${r.location ? ` vers ${r.location}` : ''}`);
        }
    });

    test('chemins détournés par /accueil/ vers des pages et routes protégées : jamais laissés passer sans session', async () => {
        const targets = ['/admin', '/partner/dashboard', '/tickets', '/api/admin/users', '/api/tickets', '/controller/scanner', '/profile'];
        const forms = (t: string): string[] => [
            `/accueil/..${t}`, `/accueil/%2e%2e${t}`, `/accueil/.%2e${t}`, `/accueil/x/../..${t}`, `/accueil/./..${t}`,
            `/ACCUEIL/..${t}`, `/accueil${t}`, `/accueilx${t}`, `${t}/accueil/`, `${t}?x=/accueil/`,
        ];
        const leaks: string[] = [];
        for (const t of targets) {
            for (const p of forms(t)) {
                const r = await callMiddleware(p, []);
                const seen = new URL(`http://127.0.0.1:3000${p}`).pathname;
                if (r.passedThrough && !seen.startsWith('/accueil/')) leaks.push(`${p} (vu : ${seen}) → laissé passer`);
            }
        }
        assert.deepEqual(leaks, [], leaks.join('\n'));
    });

    test('aucune page ni route sous /accueil (le dossier de l’accueil est privé : app/_accueil)', () => {
        assert.ok(!fs.existsSync(path.join(ROOT, 'app', 'accueil')), 'app/accueil ne doit pas exister');
        assert.ok(!fs.existsSync(path.join(ROOT, 'app', 'api', 'accueil')), 'app/api/accueil ne doit pas exister');
    });
});

describe('Portes d’entrée : place du texte sous la pastille des plats du jour', () => {
    // Accueil v3 (maquette) : deux grandes cartes empilées en 16:9, pleine largeur au téléphone (avant : petites en 4:5, deux par
    // rangée) ; le texte est en bas, la pastille en haut à droite : à 320 px, 288 px de large et 162 px de haut
    test('cartes en pleine largeur au téléphone, texte en bas, pastille en haut ; jamais deux par rangée sous 640 px', () => {
        const two = renderToStaticMarkup(createElement(HomeDoors, { tablesEnabled: true, hallsEnabled: true, dishCount: 3 }));
        const one = renderToStaticMarkup(createElement(HomeDoors, { tablesEnabled: true, hallsEnabled: false, dishCount: 3 }));
        for (const html of [two, one]) {
            assert.doesNotMatch(html, /aspect-\[4\/3\]/, 'aucune porte en 4:3');
            assert.match(html, /data-ev-dish-pill=""/, 'pastille présente');
        }
        assert.equal((two.match(/class="ev-porte"/g) ?? []).length, 2);
        assert.equal((one.match(/class="ev-porte"/g) ?? []).length, 1);
        assert.equal(renderToStaticMarkup(createElement(HomeDoors, { tablesEnabled: false, hallsEnabled: false, dishCount: 3 })), '', 'aucun service ouvert : pas de section');
        const css = read('app/_accueil/accueil.css');
        assert.match(css, /\n\.ev-portes \{\n\s*display: grid;\n\s*gap: 0\.75rem;\n\s*margin-top: 0\.75rem;\n\}/, 'une seule colonne au téléphone');
        assert.match(css, /\n\.ev-porte \{[^}]*aspect-ratio: 16 \/ 9;/);
        assert.match(css, /\n\.ev-porte-texte \{[^}]*inset: auto 0 0;/);
        assert.match(css, /\n\.ev-dish-pill \{[^}]*top: 12px;/);
    });
});

describe('Héros : la première affiche est demandée en priorité haute', () => {
    test('fetchPriority « high » sur la première vue seulement (getImageProps ne le pose pas seul ; LCP du run 1192)', () => {
        const banner = code('app/_accueil/HomeBanner.tsx');
        // Accueil v3 : l'affiche est un composant partagé, qui pose la priorité reçue
        assert.match(banner, /priority=\{first\}/);
        assert.match(code('app/_accueil/Poster.tsx'), /fetchPriority: priority \? 'high' : undefined/);
    });
});

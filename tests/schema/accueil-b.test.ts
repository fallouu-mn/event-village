/**
 * Lot « Accueil B » — bandeau qui tourne, portes d'entrée, « Ce soir » / « Ce week-end », catalogue sans valeurs inventées,
 * saut de mise en page au chargement. Fonctions pures et lecture du code, sans base ni navigateur.
 *  - catalogue (lib/events/catalog.server.ts) : sans heure, lieu ou ville saisis, rien (avant : « 20:00 », « Dakar, Sénégal »,
 *    « DAKAR ») ; les valeurs saisies sont gardées ;
 *  - filtre « Ce soir » (lib/events/catalog-filters.ts) : 17:00 → 6:00, heure de Dakar ; la soirée de la veille avant 6:00 ;
 *    une sortie finie n'en est plus ;
 *  - bandeau (lib/events/home-banner.ts) : à venir, avec affiche, billets achetables, les plus proches d'abord, 5 au plus ;
 *    lot 13b (règle de Fallou, tests adaptés et renforcés) : sponsorisées seules s'il y en a, « Sponsorisé » sur elles seules ;
 *  - saut de 0,052 : les îlots de l'accueil ne sont plus dans le conteneur espacé (un <template> de Next y donnait 48 px de
 *    marge à l'accroche jusqu'à l'hydratation) ;
 *  - bandeau : vues empilées dans une case de grille, aucun texte coupé (run 1012, contrôle responsive) ; rotation tenue par le trait CSS de 5 s, pauses (toucher, souris, clavier, onglet caché, hors de l'écran,
 *    bouton), « réduire les animations », balayage du doigt, première affiche seule prioritaire.
 */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { catalogCities, formatCatalogEvent, type CatalogEventDto, type CatalogRow } from '../../lib/events/catalog.server';
import { exploreHref, matchesWhen, parseCatalogParams, whenRange } from '../../lib/events/catalog-filters';
import { bannerEligible, homeBanner, HOME_BANNER_MAX, HOME_BANNER_SPONSORED_MAX, sponsoredEligible, sponsoredOf } from '../../lib/events/home-banner';

const ROOT = process.cwd();
const read = (rel: string): string => fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/\r\n/g, '\n');
const code = (rel: string): string => read(rel).replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"`])\/\/[^\n]*/g, '$1');

function row(extra: Partial<CatalogRow> = {}): CatalogRow {
    return {
        id: '22222222-2222-4222-8222-222222222222', slug: null, title: 'Soirée', category: 'CONCERT', location: 'Grand Théâtre',
        city: 'Thiès', start_date: '2026-12-05', start_time: '21:30:00', end_date: null, end_time: null, image_url: null,
        status: 'PUBLIE', partners: null,
        ticket_categories: [{ price: 5_000, is_active: true, sale_online: true, sale_counter: false, total_quantity: 100, sold_quantity: 0, held_quantity: 0, sale_start: null, sale_end: null }],
        ...extra,
    };
}

describe('catalogue : aucune valeur inventée', () => {
    test('valeurs saisies gardées', () => {
        const dto = formatCatalogEvent(row());
        assert.equal(dto.timeFormatted, '21:30');
        assert.equal(dto.venue, 'Grand Théâtre');
        assert.equal(dto.city, 'THIÈS');
        assert.equal(dto.dateFormatted, '05 DÉC 2026');
    });

    test('sans heure, sans lieu, sans ville : rien (ni « 20:00 », ni « Dakar, Sénégal », ni « DAKAR »)', () => {
        for (const missing of [null, '', '   ']) {
            const dto = formatCatalogEvent(row({ start_time: missing, location: missing, city: missing }));
            assert.equal(dto.timeFormatted, null);
            assert.equal(dto.venue, '');
            assert.equal(dto.city, null);
            assert.doesNotMatch(JSON.stringify(dto), /20:00|Dakar|DAKAR/);
        }
    });

    test('date illisible : rien (avant : mois « SEP » inventé)', () => {
        const dto = formatCatalogEvent(row({ start_date: 'pas une date' }));
        assert.equal(dto.monthShort, '');
        assert.equal(dto.dayNumber, '');
        assert.equal(dto.dateFormatted, '');
    });

    test('une carte sans ville ne propose aucune ville', () => {
        assert.deepEqual(catalogCities([{ city: null }, { city: 'DAKAR' }, { city: null }]), ['DAKAR']);
    });

    test('le code du catalogue n’écrit plus de valeur de repli', () => {
        const src = code('lib/events/catalog.server.ts');
        assert.doesNotMatch(src, /'20:00'|Dakar, Sénégal|'DAKAR'|\|\| 'SEP'/);
    });
});

describe('filtre « Ce soir » (heure de Dakar = UTC)', () => {
    const now = new Date('2026-12-02T10:00:00Z');

    test('de 17:00 à 6:00 le lendemain ; avant 6:00, la soirée de la veille', () => {
        assert.deepEqual(whenRange('soir', now), { from: new Date('2026-12-02T17:00:00Z'), to: new Date('2026-12-03T06:00:00Z') });
        const night = new Date('2026-12-03T02:00:00Z');
        assert.deepEqual(whenRange('soir', night), { from: new Date('2026-12-02T17:00:00Z'), to: new Date('2026-12-03T06:00:00Z') });
        const sixAm = new Date('2026-12-03T06:00:00Z');
        assert.equal(whenRange('soir', sixAm).from.toISOString(), '2026-12-03T17:00:00.000Z');
    });

    test('soirée de ce soir oui ; matinée, demain soir et sortie déjà finie non', () => {
        const ev = (start: string, end: string) => ({ startsAt: start, endsAt: end });
        assert.equal(matchesWhen(ev('2026-12-02T21:00:00Z', '2026-12-03T01:00:00Z'), 'soir', now), true);
        assert.equal(matchesWhen(ev('2026-12-02T14:00:00Z', '2026-12-02T19:00:00Z'), 'soir', now), true, 'déborde sur la soirée');
        assert.equal(matchesWhen(ev('2026-12-02T09:00:00Z', '2026-12-02T12:00:00Z'), 'soir', now), false);
        assert.equal(matchesWhen(ev('2026-12-03T20:00:00Z', '2026-12-03T23:00:00Z'), 'soir', now), false);
        const late = new Date('2026-12-02T22:00:00Z');
        assert.equal(matchesWhen(ev('2026-12-02T17:00:00Z', '2026-12-02T19:00:00Z'), 'soir', late), false, 'finie à 19:00');
    });

    test('adresse d’Explorer : ?quand=soir lu et écrit', () => {
        assert.equal(parseCatalogParams(new URLSearchParams('quand=soir')).quand, 'soir');
        assert.equal(exploreHref({ quand: 'soir' }), '/explore?quand=soir');
        assert.equal(exploreHref({ quand: 'weekend' }), '/explore?quand=weekend');
    });
});

describe('bandeau : choix automatique', () => {
    const now = new Date('2026-12-02T10:00:00Z');
    const card = (id: string, start: string, extra: Partial<CatalogEventDto> = {}): CatalogEventDto => ({
        ...formatCatalogEvent(row({ id, image_url: 'https://exemple.supabase.co/storage/v1/object/public/events/a.webp' })),
        id, startsAt: start, imageUrl: 'https://exemple.supabase.co/a.webp', price: 5_000, stock: null, ...extra,
    });

    test('à venir, avec affiche, billets achetables, pas complet', () => {
        assert.equal(bannerEligible(card('a', '2026-12-03T20:00:00Z'), now), true);
        assert.equal(bannerEligible(card('b', '2026-12-02T09:00:00Z'), now), false, 'déjà commencé');
        assert.equal(bannerEligible(card('c', '2026-12-03T20:00:00Z', { imageUrl: null }), now), false, 'sans affiche');
        assert.equal(bannerEligible(card('d', '2026-12-03T20:00:00Z', { price: null }), now), false, 'rien d’achetable');
        assert.equal(bannerEligible(card('e', '2026-12-03T20:00:00Z', { stock: 'SOLD_OUT' }), now), false, 'complet');
        assert.equal(bannerEligible(card('f', '2026-12-03T20:00:00Z', { price: 0, stock: 'LOW' }), now), true, 'gratuit, dernières places');
    });

    test('les plus proches d’abord, 5 au plus ; sans candidat : aucun bandeau', () => {
        const list = ['2026-12-09', '2026-12-04', '2026-12-06', '2026-12-05', '2026-12-08', '2026-12-07', '2026-12-03']
            .map((d, i) => card(`e${i}`, `${d}T20:00:00Z`));
        const slides = homeBanner(list, now);
        assert.equal(HOME_BANNER_MAX, 5);
        assert.deepEqual(slides.map((s) => s.event.id), ['e6', 'e1', 'e3', 'e2', 'e5']);
        assert.ok(slides.every((s) => s.source === 'auto'));
        assert.deepEqual(homeBanner([card('x', '2026-12-01T20:00:00Z')], now), []);
    });

    // Lot 13b (règle de Fallou, adaptation signalée au rapport) : avant, les prioritaires passaient devant et le reste était
    // complété par le choix automatique ; désormais, une sponsorisée en cours suffit pour que le bandeau n'affiche qu'elles.
    test('lot 13b : une sponsorisée en cours → le bandeau n’affiche QUE les sponsorisées, dans leur ordre, sans doublon', () => {
        const a = card('a', '2026-12-03T20:00:00Z');
        const b = card('b', '2026-12-10T20:00:00Z');
        const c = card('c', '2026-12-12T20:00:00Z');
        const done = card('z', '2026-12-01T20:00:00Z');
        const one = homeBanner([a, b, c], now, [b, done, b]);
        assert.deepEqual(one.map((s) => [s.event.id, s.source]), [['b', 'prioritaire']], 'une seule : vue fixe, aucune automatique');
        const two = homeBanner([a, b, c], now, [c, b]);
        assert.deepEqual(two.map((s) => [s.event.id, s.source]), [['c', 'prioritaire'], ['b', 'prioritaire']]);
        // aucune sponsorisée montrable (commencée, complète, rien d'achetable) : le choix automatique revient, inchangé
        const out = homeBanner([a, b], now, [done, card('s', '2026-12-05T20:00:00Z', { stock: 'SOLD_OUT' }), card('p', '2026-12-05T20:00:00Z', { price: null })]);
        assert.deepEqual(out.map((s) => [s.event.id, s.source]), [['a', 'auto'], ['b', 'auto']]);
        // plafond : 10 emplacements au plus (réglage du super-administrateur, 5 par défaut)
        const many = Array.from({ length: 12 }, (_, i) => card(`m${i}`, `2026-12-${String(10 + i)}T20:00:00Z`));
        assert.equal(HOME_BANNER_SPONSORED_MAX, 10);
        assert.equal(homeBanner(many, now, many).length, 10);
    });

    test('lot 13b : sponsorisée montrable (à venir, achetable, pas complète ; affiche exigée à l’achat, pas ici)', () => {
        assert.equal(sponsoredEligible(card('a', '2026-12-03T20:00:00Z', { imageUrl: null }), now), true);
        assert.equal(sponsoredEligible(card('b', '2026-12-02T09:00:00Z'), now), false, 'déjà commencée');
        assert.equal(sponsoredEligible(card('c', '2026-12-03T20:00:00Z', { stock: 'SOLD_OUT' }), now), false, 'complète');
        assert.equal(sponsoredEligible(card('d', '2026-12-03T20:00:00Z', { price: null }), now), false, 'rien d’achetable');
        const list = [card('x', '2026-12-03T20:00:00Z'), card('y', '2026-12-04T20:00:00Z', { sponsoredRank: 1 }), card('w', '2026-12-05T20:00:00Z', { sponsoredRank: 0 })];
        assert.deepEqual(sponsoredOf(list).map((e) => e.id), ['w', 'y'], 'rang du jour, les autres écartées');
    });

    test('« Sponsorisé » sur les seules vues payées, ni plus ni moins ; aucun autre mot « payant »', () => {
        const src = code('app/_accueil/HomeBanner.tsx');
        assert.match(src, /sponsored=\{s\.source === 'prioritaire'\}/);
        assert.match(src, /\{sponsored && <small[^>]*>Sponsorisé<\/small>\}/);
        assert.equal(src.match(/Sponsoris/g)?.length, 1, 'un seul libellé');
        assert.doesNotMatch(src, /payant|payé|publicit|annonce/i);
    });
});

describe('saut de mise en page au chargement (0,052 depuis le design 1b)', () => {
    test('les îlots de l’accueil sont hors du conteneur espacé', () => {
        const src = code('app/page.tsx');
        const body = src.slice(src.indexOf('export default async function HomePage'));
        const suspense = body.indexOf('<Suspense fallback={null}>');
        // Accueil v3 : le conteneur de la page est .ev-accueil (marges posées par chaque section, plus de space-y-12)
        const spaced = body.indexOf('className="ev-accueil"');
        assert.ok(suspense > 0 && spaced > suspense, 'Suspense des îlots avant le conteneur de la page');
        assert.doesNotMatch(src, /space-y-/);
        assert.match(body, /return \(\s*<>\s*(?:\{\}\s*)*<Suspense fallback=\{null\}>/, 'îlots premiers enfants du fragment, pas du conteneur espacé');
        assert.ok(body.indexOf('</Suspense>') < spaced, 'Suspense fermé avant le conteneur espacé');
    });

    test('la mesure réelle nomme désormais les éléments qui bougent', () => {
        const src = read('scripts/e2e/perf-mobile.mjs');
        assert.match(src, /e\.sources \?\? \[\]/);
        assert.match(src, /fontsAt/);
    });
});

describe('bandeau : rendu et mouvement', () => {
    const banner = code('app/_accueil/HomeBanner.tsx');
    const motion = code('lib/ui/home-banner-motion.ts');
    const css = read('app/_accueil/accueil.css');

    test('vues écrites par le serveur, première affiche seule prioritaire, hauteur réservée', () => {
        assert.doesNotMatch(banner, /^['"]use client['"]/m);
        // Accueil v3 : l'affiche est un composant partagé (Poster)
        assert.match(banner, /<Poster url=\{e\.imageUrl\} blur=\{e\.posterBlur\} sizes=\{POSTER_SIZES\} priority=\{first\} \/>/);
        assert.match(code('app/_accueil/Poster.tsx'), /\{\.\.\.\(priority \? \{\} : \{ \[POSTER_FADE_ATTR\]: '' \}\)\}/);
        assert.match(banner, /data-on=\{first \? '' : undefined\}/);
        assert.match(banner, /inert=\{!first\}/);
        // Run 1012 : vues empilées dans une case de grille (cadre = la plus haute), aucun texte coupé ni limité en lignes
        assert.match(banner, /data-ev-track="" className="ev-bandeau-vues"/);
        assert.match(css, /\.ev-bandeau-vues \{[^}]*display: grid;/);
        assert.match(css, /\.ev-une \{[^}]*grid-area: 1 \/ 1;/);
        assert.doesNotMatch(css, /line-clamp|text-overflow/);
        assert.doesNotMatch(banner, /line-clamp|truncate/);
        assert.doesNotMatch(banner, /ev-poster-foot[^"]*absolute inset-0/, 'vues hors de la grille');
        assert.match(banner, /prefetch=\{false\}/);
        assert.match(read('app/_accueil/BannerRotator.tsx'), /^'use client';/);
    });

    // Accueil v3 (demande de Fallou : points orange plein, plus de remplissage) : le temps est tenu par une animation invisible
    // de 5 s sur le point affiché ; même durée, même pause, même coupure en mouvement réduit
    test('rotation de 5 s tenue par une animation CSS du point affiché ; pause par le point ; rien en mouvement réduit', () => {
        assert.match(css, /\[data-ev-run\] \.ev-hero-point\[data-on\]::after \{\n\s*animation: evTour 5s linear 1 both;/);
        assert.match(css, /@keyframes evTour \{\n\s*from \{ opacity: 0; \}\n\s*to \{ opacity: 0; \}\n\}/, 'rien à voir');
        assert.match(css, /\.ev-hero-point::before \{\n\s*background-color: rgb\(var\(--brand\)\);/, 'orange plein, sans dégradé');
        assert.match(css, /\[data-ev-hold\] \.ev-hero-point::after \{\n\s*animation-play-state: paused !important;/);
        assert.match(css, /@media \(prefers-reduced-motion: reduce\) \{\n\s*\.ev-hero-point::after \{\n\s*animation: none !important;/);
        assert.match(css, /\[data-ev-slide\] \{\n\s*visibility: hidden;/);
        assert.match(css, /\[data-ev-slide\]:not\(\[data-on\]\):not\(\[data-near\]\):not\(\[data-prev\]\) img \{\n\s*display: none;/, 'affiches lointaines non demandées');
        assert.match(motion, /'animationend'/);
        assert.match(motion, /!target\?\.hasAttribute\('data-ev-dot'\) \|\| reduced\.matches \|\| holds\.size > 0\) return;/);
    });

    test('pauses : toucher, souris, clavier, onglet caché, hors de l’écran, bouton', () => {
        for (const re of [/'visibilitychange'/, /new IntersectionObserver\(/, /'pointerdown'/, /'pointerenter'/, /'focusin'/, /hold\('user'/, /prefers-reduced-motion: reduce/]) {
            assert.match(motion, re);
        }
        assert.match(banner, /aria-label="Mettre en pause le défilement"/);
    });

    test('balayage du doigt, clavier, annonce seulement au choix de la personne', () => {
        assert.match(motion, /SWIPE_MIN_PX = 40/);
        assert.match(motion, /'pointerup'/);
        assert.match(motion, /'ArrowRight'/);
        assert.match(motion, /if \(!byUser\) return;\n\s*hold\('user', true\);\n\s*if \(live\) live\.textContent = /);
        assert.match(css, /\.ev-bandeau-vues \{[^}]*touch-action: pan-y;/);
        assert.match(banner, /aria-roledescription="carrousel"/);
    });
});

describe('portes d’entrée et accès « Ce soir » / « Ce week-end »', () => {
    test('chaque porte suit son interrupteur ; interrupteurs lus en une requête avec la page', () => {
        const doors = code('app/_accueil/HomeDoors.tsx');
        assert.match(doors, /tablesEnabled \? \[\{ key: 'restaurants'[^\n]*href: '\/tables'/);
        assert.match(doors, /hallsEnabled \? \[\{ key: 'salles'[^\n]*href: '\/halls'/);
        // Lot design 2c, nouvelle direction : les rangées « Ce soir » / « Ce week-end » sont retirées de l’accueil
        // (héros et « À la une » = seules mises en avant) ; leurs liens vivent dans Explorer (test suivant, inchangé).
        const page = code('app/page.tsx');
        assert.doesNotMatch(page, /exploreHref\(\{ quand: '(soir|weekend)' \}\)/);
        const data = code('app/_accueil/data.server.ts');
        assert.equal((data.match(/getFeatureFlags\(/g) ?? []).length, 1);
        // Lot 12e-2 : interrupteur des commandes lu dans la même requête (forme changée : clé v2)
        assert.match(data, /\['accueil-services', 'v2'\]/);
    });

    test('Explorer : pastille « Ce soir » et état vide chaleureux quand seule la date est choisie', () => {
        const view = code('app/explore/ExploreView.tsx');
        assert.match(view, /\{ value: 'soir', label: 'Ce soir' \}/);
        assert.match(view, /soir: \{ title: 'Rien de prévu ce soir pour l’instant'[^\n]*next: 'weekend' \}/);
        assert.match(view, /weekend: \{ title: 'Rien de prévu ce week-end pour l’instant'[^\n]*next: null \}/);
        assert.match(view, /onAction=\{\(\) => choose\(\{ quand: whenEmpty\.next \}\)\}/);
    });
});

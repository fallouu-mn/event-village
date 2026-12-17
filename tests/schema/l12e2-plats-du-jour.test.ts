/**
 * Lot 12e-2 — plats du jour sur l'accueil, pastille de la porte « Restaurants », recherche par plat ou produit. Fonctions
 * pures, rendu serveur des portes et lecture du code, sans base ni navigateur (la lecture réelle en base est vérifiée par
 * tests/parcours/l12e2-plats-du-jour.test.ts).
 *  - pastille : absente à 0 (et quand le nombre n'est pas sûr), « 1 plat du jour » au singulier, nombre exact, nom de la
 *    porte pour les lecteurs d'écran, filtre « Plats du jour » posé au toucher, place réservée (surimpression) ;
 *  - accueil v3 : pastille immobile, à l'orange de la marque pris dans le thème, jamais écrit en dur dans le composant ;
 *  - rangée : absente si service des commandes et des tables fermés ou aucun plat ; plat épuisé, d'hier, retiré,
 *    réglementé ou « à vérifier » absent ; établissement non publié ou fermé absent ; une seule requête, même cache ;
 *  - recherche : sans accents ni majuscules (« thieb » → « Thiéboudienne ») ; produit non exposable jamais montré.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { HomeDoors } from '../../app/_accueil/HomeDoors';
import {
    DAILY_READ_MAX, HOME_DISHES_LIMIT, dailyDishesFrom, dishCountText, dishIndexFrom, dishMatches, dishesWithHref, exposableProduct,
    fewPortionsText, venueHrefFor, venueOpenToday, type DailyDish,
} from '../../lib/orders/daily-dishes';
import { DISHES_FILTER_HREF, filtersQuery, readFilters } from '../../components/tables/client/search-filters';

const ROOT = process.cwd();
const read = (rel: string): string => fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/\r\n/g, '\n');
const code = (rel: string): string => read(rel).replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"`])\/\/[^\n]*/g, '$1');

// Mercredi 9 décembre 2026, 12:00 à Dakar (UTC+0) ; jour ISO 3
const NOW = new Date('2026-12-09T12:00:00Z');
const TODAY = '2026-12-09';
const IMG = `${(process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').replace(/\/+$/, '')}/storage/v1/object/public/products/a.webp`;
const ALWAYS = [1, 2, 3, 4, 5, 6, 7].map((weekday) => ({ weekday, opens_at: '00:00:00', closes_at: '24:00:00' }));

let seq = 0;
const uuid = (): string => `00000000-0000-4000-8000-${String(++seq).padStart(12, '0')}`;

type R = Record<string, unknown>;
function venue(extra: R = {}): R {
    return {
        id: uuid(), name: 'Chez Fatou', city: 'Dakar', photos: [], orders_open: true, is_active: true, validation_status: 'VALIDEE',
        partner_id: 'p1', partners: { status: 'VALIDE' }, venue_opening_hours: ALWAYS, venue_closures: [], ...extra,
    };
}
function product(extra: R = {}, v: R = venue()): R {
    return {
        id: uuid(), name: 'Thiéboudienne', price: 4500, images: [IMG], status: 'DISPONIBLE', is_daily_special: true, is_regulated: false,
        regulated_admin: null, review_state: null, archived_at: null, is_stock_managed: false, stock_quantity: null, partner_id: 'p1',
        product_categories: { name: 'Plats' }, venues: v, ...extra,
    };
}
function portionRow(p: R = product(), extra: R = {}): R {
    return { day: TODAY, portions: 50, sold: 12, products: p, ...extra };
}
const OPEN = { orders: true, tables: true };

describe('pastille « plats du jour » de la porte « Restaurants »', () => {
    const doors = (dishCount: number | null): string => renderToStaticMarkup(createElement(HomeDoors, {
        // Lot design 2c : plus de propriétés tonight / weekend (rangées de la page, plus des tuiles des portes)
        tablesEnabled: true, hallsEnabled: true, dishCount,
    }));

    test('absente à 0 et quand le nombre n’est pas sûr : porte habituelle vers /tables', () => {
        for (const n of [0, null]) {
            const html = doors(n);
            assert.doesNotMatch(html, /data-ev-dish-pill|plats? du jour/);
            assert.match(html, /href="\/tables"/);
        }
    });

    test('« 1 plat du jour » au singulier, nombre exact au pluriel', () => {
        assert.equal(dishCountText(1), '1 plat du jour');
        assert.equal(dishCountText(12), '12 plats du jour');
        assert.match(doors(1), /<small data-ev-dish-pill=""[^>]*>.*1 plat du jour<\/small>/);
        assert.match(doors(12), /<small data-ev-dish-pill=""[^>]*>.*12 plats du jour<\/small>/);
        assert.doesNotMatch(doors(12), /1 plat du jour</);
    });

    // Lot design 2c : la porte s'appelle « Restaurants et tables » (brief de Fallou) ; attente modifiée, signalée au rapport
    test('lecteur d’écran : « Restaurants et tables, 12 plats du jour aujourd’hui » ; pastille elle-même masquée', () => {
        const html = doors(12);
        assert.match(html, /aria-label="Restaurants et tables, 12 plats du jour aujourd’hui"/);
        assert.match(html, /data-ev-dish-pill="" aria-hidden="true"/);
        assert.match(doors(1), /aria-label="Restaurants et tables, 1 plat du jour aujourd’hui"/);
    });

    test('toucher la porte avec sa pastille : liste des restaurants filtrée « Plats du jour »', () => {
        assert.equal(DISHES_FILTER_HREF, '/tables?plats=1');
        assert.match(doors(3), new RegExp(`href="${DISHES_FILTER_HREF.replace(/[?]/g, '\\?')}"`));
        assert.equal(readFilters({ plats: '1' }).dishes, true);
        assert.equal(readFilters({}).dishes, false);
        assert.equal(filtersQuery({ ...readFilters({}), dishes: true }), 'plats=1');
        const page = code('app/tables/(catalogue)/page.tsx');
        assert.match(page, /if \(filters\.dishes\) \{\n\s*content = <DishesView/);
        assert.match(page, /<DailyDishRow id="tables-plats"/);
        const search = code('components/tables/client/VenueSearch.tsx');
        // Lot « Pouce », côté client (modification signalée) : recherche d'Explorer (FilteredSearch), plus de bouton « Rechercher » ni « Effacer » côte à côte
        assert.match(search, /<FilteredSearch\b/);
        assert.match(search, /<FilterChip pressed=\{initial\.dishes\} onClick=\{\(\) => go\(\{ \.\.\.initial, dishes: !initial\.dishes \}\)\}[^>]*>\n\s*Plats du jour/);
    });

    // Accueil v3 (maquette) : pastille à l'orange de la marque, texte sombre (avant : corail, texte blanc), posée sur la photo
    test('place réservée : pastille en surimpression (position absolue), carte inchangée ; orange du thème', () => {
        const src = code('app/_accueil/HomeDoors.tsx');
        assert.match(src, /aria-hidden="true" className="ev-dish-pill">/);
        assert.doesNotMatch(src, /#[0-9a-f]{3,8}\b|rgb\(/i);
        const css = read('app/globals.css');
        const light = css.slice(0, css.indexOf('.dark {'));
        const dark = css.slice(css.indexOf('.dark {'));
        for (const part of [light, dark]) {
            assert.match(part, /--coral: \d+ \d+ \d+;/);
            assert.match(part, /--coral-foreground: 255 255 255;/);
        }
        const pill = /\n\.ev-dish-pill \{[^}]*\}/.exec(read('app/_accueil/accueil.css'))?.[0] ?? '';
        assert.match(pill, /position: absolute;/);
        assert.match(pill, /background-color: rgb\(var\(--brand\)\);\n\s*color: rgb\(var\(--brand-foreground\)\);/);
    });

    test('contraste du texte de la pastille sur l’orange de la marque ≥ 4,5:1', () => {
        const css = read('app/globals.css');
        const rgb = (name: string): number[] => { const m = new RegExp(`--${name}: (\\d+) (\\d+) (\\d+);`).exec(css); assert.ok(m, name); return m.slice(1, 4).map(Number); };
        const lin = (c: number): number => { const s = c / 255; return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
        const lum = (c: number[]): number => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
        const [a, b] = [lum(rgb('brand')), lum(rgb('brand-foreground'))].sort((x, y) => y - x);
        assert.ok((a + 0.05) / (b + 0.05) >= 4.5, `contraste ${((a + 0.05) / (b + 0.05)).toFixed(2)}`);
    });

    test('contraste du texte blanc sur le corail ≥ 4,5:1 (petit texte gras)', () => {
        const m = /--coral: (\d+) (\d+) (\d+);/.exec(read('app/globals.css'));
        assert.ok(m);
        const lin = (c: number): number => { const s = c / 255; return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
        const L = 0.2126 * lin(Number(m[1])) + 0.7152 * lin(Number(m[2])) + 0.0722 * lin(Number(m[3]));
        assert.ok(1.05 / (L + 0.05) >= 4.5, `contraste ${(1.05 / (L + 0.05)).toFixed(2)}`);
    });
});

describe('pastille immobile (accueil v3)', () => {
    // Maquette : aucun point ni onde (avant : trois ondes à l'apparition, aucune en mouvement réduit) ; la règle devient plus
    // stricte : rien ne bouge, dans aucun réglage
    test('ni point ni onde, aucune animation, avec ou sans « réduire les animations »', () => {
        const css = read('app/globals.css') + read('app/_accueil/accueil.css');
        assert.doesNotMatch(css, /ev-dish-dot|evDishWave/);
        for (const rule of css.match(/[^{}]*\.ev-dish-pill[^{}]*\{[^}]*\}/g) ?? []) assert.doesNotMatch(rule, /animation|transition/, rule);
        assert.doesNotMatch(code('app/_accueil/HomeDoors.tsx'), /ev-dish-dot/);
    });
});

describe('plats du jour montrables', () => {
    test('plat du jour d’aujourd’hui encore disponible : montré, prix et portions de la base', () => {
        const [d] = dailyDishesFrom([portionRow()], NOW);
        assert.equal(d.name, 'Thiéboudienne');
        assert.equal(d.price, 4500);
        assert.equal(d.portionsLeft, 38);
        assert.equal(d.portionsTotal, 50);
        assert.equal(d.image, IMG);
    });

    test('épuisé (vendu = portions), sans portion, d’hier : absent', () => {
        assert.deepEqual(dailyDishesFrom([portionRow(product(), { sold: 50 })], NOW), []);
        assert.deepEqual(dailyDishesFrom([portionRow(product(), { portions: 0, sold: 0 })], NOW), []);
        assert.deepEqual(dailyDishesFrom([portionRow(product(), { day: '2026-12-08' })], NOW), []);
        assert.deepEqual(dailyDishesFrom([portionRow(product({ is_stock_managed: true, stock_quantity: 0 }))], NOW), []);
        assert.deepEqual(dailyDishesFrom([portionRow(product({ status: 'EPUISE' }))], NOW), []);
    });

    test('non exposable (réglementé par la partenaire ou par l’administration, « à vérifier ») ou retiré : absent', () => {
        for (const extra of [{ is_regulated: true }, { regulated_admin: true }, { review_state: 'A_VERIFIER' }, { archived_at: '2026-12-01T10:00:00Z' }, { is_daily_special: false }]) {
            assert.deepEqual(dailyDishesFrom([portionRow(product(extra))], NOW), [], JSON.stringify(extra));
        }
        assert.equal(exposableProduct(product({ regulated_admin: false })), true);
    });

    test('établissement non publié ou d’une autre partenaire : absent', () => {
        for (const v of [venue({ is_active: false }), venue({ validation_status: 'EN_ATTENTE' }), venue({ partners: { status: 'SUSPENDU' } }), venue({ partner_id: 'autre' })]) {
            assert.deepEqual(dailyDishesFrom([portionRow(product({}, v))], NOW), []);
        }
    });

    test('ouvert aujourd’hui : plage du jour pas encore finie, non couverte par une fermeture exceptionnelle', () => {
        const wed = (opens: string, closes: string) => [{ weekday: 3, opens_at: opens, closes_at: closes }];
        assert.equal(venueOpenToday(wed('11:00:00', '15:00:00'), [], NOW), true);
        assert.equal(venueOpenToday(wed('18:00:00', '23:00:00'), [], NOW), true, 'ouvre plus tard dans la journée');
        assert.equal(venueOpenToday(wed('07:00:00', '11:00:00'), [], NOW), false, 'déjà fermé pour la journée');
        assert.equal(venueOpenToday([{ weekday: 4, opens_at: '00:00:00', closes_at: '24:00:00' }], [], NOW), false, 'seulement jeudi');
        assert.equal(venueOpenToday([], [], NOW), false, 'sans horaires : rien');
        const allDay = [{ starts_at: '2026-12-09T00:00:00', ends_at: '2026-12-10T00:00:00', cancelled_at: null }];
        assert.equal(venueOpenToday(ALWAYS, allDay, NOW), false, 'fermé toute la journée');
        assert.equal(venueOpenToday(ALWAYS, [{ ...allDay[0], cancelled_at: '2026-12-08T10:00:00Z' }], NOW), true, 'fermeture annulée');
        assert.equal(venueOpenToday(wed('11:00:00', '15:00:00'), [{ starts_at: '2026-12-09T10:00:00', ends_at: '2026-12-09T14:00:00', cancelled_at: null }], NOW), true, 'rouvre à 14 h');
        assert.equal(venueOpenToday(wed('11:00:00', '15:00:00'), [{ starts_at: '2026-12-09T10:00:00', ends_at: '2026-12-09T16:00:00', cancelled_at: null }], NOW), false);
        // Plage de la veille qui passe minuit : ouverte à 1 h du matin
        assert.equal(venueOpenToday([{ weekday: 2, opens_at: '18:00:00', closes_at: '02:00:00' }], [], new Date('2026-12-09T01:00:00Z')), true);
        assert.deepEqual(dailyDishesFrom([portionRow(product({}, venue({ venue_closures: allDay })))], NOW), []);
    });

    test('rien d’inventé : « Plus que 3 portions » seulement s’il en reste peu', () => {
        assert.equal(fewPortionsText(38), null);
        assert.equal(fewPortionsText(5), 'Plus que 5 portions');
        assert.equal(fewPortionsText(3), 'Plus que 3 portions');
        assert.equal(fewPortionsText(1), 'Dernière portion');
        assert.equal(fewPortionsText(0), null);
    });

    test('lien : carte des plats, plat mis en avant (commandes) ; sinon fiche (tables) ; sinon aucun plat (rangée absente)', () => {
        const d = dailyDishesFrom([portionRow()], NOW)[0] as DailyDish;
        assert.equal(dishesWithHref([d], OPEN)[0].href, `/restaurants/${d.venue.id}/menu?plat=${d.id}`);
        assert.equal(dishesWithHref([d], { orders: false, tables: true })[0].href, `/tables/${d.venue.id}`);
        assert.equal(dishesWithHref([{ ...d, venue: { ...d.venue, ordersOpen: false } }], { orders: true, tables: false }).length, 0);
        assert.deepEqual(dishesWithHref([d], { orders: false, tables: false }), []);
        assert.equal(venueHrefFor(d.venue, OPEN), `/restaurants/${d.venue.id}/menu`);
    });
});

describe('rangée « Plats du jour » de l’accueil', () => {
    const data = code('app/_accueil/data.server.ts');
    const page = code('app/page.tsx');
    const server = code('lib/orders/daily-dishes.server.ts');

    test('rangée retirée de l’accueil (nouvelle direction) : seul le nombre de la pastille est lu, service fermé = aucun', () => {
        assert.match(data, /const daily = services\.orders \|\| services\.tables\n\s*\? await optional\('plats du jour', \(\) => cachedDailyDishes\(now\), \{ dishes: \[\], count: 0 \}\)\n\s*: \{ dishes: \[\], count: 0 \};/);
        assert.doesNotMatch(page, /plats-titre|DailyDishRow|data\.dishes/, 'la rangée « Plats du jour » n’est plus sur l’accueil');
        assert.match(page, /dishCount=\{data\?\.dishCount \?\? null\}/, 'la pastille de la porte Restaurants reste');
        assert.match(data, /\['accueil-services', 'v2'\]/);
        assert.match(data, /orders: flags\.orders/);
    });

    test('une seule requête pour la pastille, gardée 60 s comme l’accueil, clé du jour de Dakar', () => {
        const fn = /export async function readDailyDishes[\s\S]*?\n\}/.exec(server)?.[0] ?? '';
        assert.equal((fn.match(/\.from\(/g) ?? []).length, 1);
        assert.equal((fn.match(/\.rpc\(/g) ?? []).length, 0);
        assert.match(fn, /\.from\('product_daily_portions'\)/);
        assert.match(fn, /\.eq\('day', day\)/);
        assert.match(server, /unstable_cache\(\(_day: string\) => readDailyDishes\(\), \['plats-du-jour', 'v1'\], \{ revalidate: PUBLIC_REVALIDATE_SECONDS, tags: \['accueil'\] \}\)/);
        assert.equal((data.match(/cachedDailyDishes\(/g) ?? []).length, 1);
        assert.match(data, /dishCount: daily\.count === null \? null : dishes\.length,/);
        assert.doesNotMatch(data, /HOME_DISHES_LIMIT/, 'la liste des plats n’est plus lue pour l’accueil (seul le nombre compte)');
        assert.equal(HOME_DISHES_LIMIT, 12);
        assert.match(fn, /count: rows\.length >= DAILY_READ_MAX \? null : dishes\.length/);
        assert.ok(DAILY_READ_MAX >= 1000);
    });

    test('cartes : dimensions réservées, chargement différé, jamais prioritaires ; ville du client d’abord sans requête', () => {
        const row = code('components/dishes/DailyDishRow.tsx');
        assert.match(row, /aspect-\[4\/3\]/);
        // Run 1088 : carte en position relative, le texte des lecteurs d'écran ne sort pas de la rangée qui défile
        assert.match(row, /className="ev-press group relative flex h-full flex-col/);
        // Design 2c (D10) : image de carte partagée (différée par défaut, jamais prioritaire ici)
        assert.match(row, /<CardImage as="span" src=\{dish\.image\} alt="" sizes=\{DISH_SIZES\}/);
        assert.doesNotMatch(row, /priority/);
        assert.match(row, /Aujourd’hui/);
        const island = code('components/dishes/DishesCityFirst.tsx');
        assert.doesNotMatch(island, /fetch\(|supabase/i);
        assert.match(island, /li\.style\.order = li\.dataset\.evCity === key \? '-1' : '';/);
    });
});

describe('recherche par plat ou produit', () => {
    const v1 = venue({ name: 'Chez Fatou' });
    const v2 = venue({ name: 'Le Lagon', orders_open: false });
    const rows = [
        product({ name: 'Thiéboudienne', is_daily_special: false }, v1),
        product({ name: 'Yassa poulet', is_daily_special: false }, v1),
        product({ name: 'YASSA poisson', is_daily_special: false, status: 'EPUISE' }, v2),
        product({ name: 'Pizza Margherita', is_daily_special: false }, v2),
        product({ name: 'Bière Gazelle', is_daily_special: false, is_regulated: true }, v1),
        product({ name: 'Pizza bière', is_daily_special: false, regulated_admin: true }, v1),
        product({ name: 'Pizza du chef', is_daily_special: false, review_state: 'A_VERIFIER' }, v1),
        product({ name: 'Pizza retirée', is_daily_special: false, archived_at: '2026-12-01T00:00:00Z' }, v1),
    ];
    const index = dishIndexFrom(rows);

    test('sans accents ni majuscules : « thieb » trouve « Thiéboudienne », « yassa » trouve les deux restaurants', () => {
        const thieb = dishMatches(index, 'thieb', OPEN);
        assert.equal(thieb.length, 1);
        assert.equal(thieb[0].venue.name, 'Chez Fatou');
        assert.deepEqual(thieb[0].dishes.map((d) => d.name), ['Thiéboudienne']);
        assert.deepEqual(dishMatches(index, 'THIÉBOUDIENNE', OPEN).map((m) => m.venue.name), ['Chez Fatou']);
        assert.deepEqual(dishMatches(index, 'Yassa', OPEN).map((m) => m.venue.name).sort(), ['Chez Fatou', 'Le Lagon']);
    });

    test('résultat : le restaurant, le plat trouvé nommé dessous avec son prix, lien selon les services', () => {
        const [m] = dishMatches(index, 'pizza', OPEN);
        assert.equal(m.venue.name, 'Le Lagon');
        assert.deepEqual(m.dishes, [{ id: m.dishes[0].id, name: 'Pizza Margherita', price: 4500 }]);
        assert.equal(m.href, `/tables/${m.venue.id}`, 'ne prend pas de commandes : sa fiche');
        assert.deepEqual(dishMatches(index, 'pizza', { orders: false, tables: false }), [], 'aucun service : rien');
    });

    test('produit non exposable jamais montré (réglementé, décision de l’administration, « à vérifier », retiré)', () => {
        assert.deepEqual(dishMatches(index, 'bière', OPEN), []);
        assert.deepEqual(dishMatches(index, 'gazelle', OPEN), []);
        assert.equal(dishMatches(index, 'pizza', OPEN).flatMap((m) => m.dishes).length, 1);
        assert.deepEqual(index.map((e) => e.name).sort(), ['Pizza Margherita', 'Thiéboudienne', 'YASSA poisson', 'Yassa poulet']);
    });

    test('moins de 3 lettres : aucune recherche de plat', () => {
        assert.deepEqual(dishMatches(index, 'ya', OPEN), []);
    });

    test('Explorer : bloc rendu par le serveur, recherche de l’en-tête vers Explorer', () => {
        const page = code('app/explore/page.tsx');
        assert.match(page, /dishResults=\{dishes\.length > 0 \? <DishMatches matches=\{dishes\} query=\{filters\.q\} \/> : null\}/);
        assert.match(page, /if \(foldText\(filters\.q\)\.length >= DISH_QUERY_MIN\) \{/);
        assert.doesNotMatch(read('components/dishes/DishMatches.tsx'), /'use client'/);
        // Nouvelle direction (lot design 2c) : le grand champ de l’accueil est retiré ; la loupe de l’en-tête
        // (data-ev-search, même lanceur) ouvre la recherche instantanée, dont « Entrée » mène à Explorer.
        assert.doesNotMatch(code('app/page.tsx'), /<Form action="\/explore"/);
        assert.match(code('components/layout/AppLayout.tsx'), /data-ev-search=""/);
    });
});

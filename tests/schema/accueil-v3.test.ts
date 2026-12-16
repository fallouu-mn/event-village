/**
 * Accueil v3 (maquettes validées par Fallou le 16/12, docs/design/maquettes/) — fonctions pures, rendu serveur et lecture du
 * code, sans base ni navigateur (le navigateur : e2e/lot2c-mise-en-avant.responsive.spec.ts).
 *  - « Cette semaine » : 7 prochains jours, 6 cartes au plus, sponsorisées d'abord ; semaine vide : « Prochainement » ; rien à
 *    venir : pas de section ;
 *  - catégories : une seule fonction, vides absentes, nombre exact, jamais de rond vide ;
 *  - « À la une » : description courte, billets achetables seulement, prix réels, aucun nombre de places ;
 *  - halo : même teinte que l'affiche, éclaircie ; contrastes AA calculés, clair et sombre ;
 *  - règles de mouvement : 150 à 300 ms (halo 400 ms demandé), transform et opacité, rien en boucle.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CategoryRow } from '../../app/_accueil/CategoryRow';
import { HERO_SUMMARY_MAX, HERO_TICKETS_MAX, heroDetails, shortText, type HeroTicketRow } from '../../lib/events/hero-details';
import { countText, homeCategories } from '../../lib/events/home-categories';
import { HOME_WEEK_CARDS, homeWeek } from '../../lib/events/home-week';
import { posterHalo } from '../../lib/events/poster-color';

const ROOT = process.cwd();
const read = (rel: string): string => fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/\r\n/g, '\n');
const css = read('app/_accueil/accueil.css').replace(/\/\*[\s\S]*?\*\//g, '');
const NOW = new Date('2026-12-16T12:00:00Z');

describe('« Cette semaine »', () => {
    const ev = (id: string, day: string, sponsoredRank?: number) => ({
        id, title: id, venue: 'Lieu', subtitle: null, city: 'DAKAR', category: 'CONCERT', price: 5_000,
        startsAt: `${day}T20:00:00Z`, endsAt: `${day}T23:00:00Z`, sponsoredRank,
    });

    test('7 prochains jours, 6 cartes au plus, sponsorisées d’abord dans leur rang, puis l’ordre du catalogue', () => {
        const week = homeWeek([
            ev('a', '2026-12-17'), ev('b', '2026-12-18'), ev('s2', '2026-12-20', 1), ev('c', '2026-12-19'),
            ev('s1', '2026-12-21', 0), ev('d', '2026-12-20'), ev('e', '2026-12-21'), ev('loin', '2027-01-10', 2), ev('fini', '2026-12-15'),
        ], NOW);
        assert.equal(HOME_WEEK_CARDS, 6);
        assert.equal(week?.titre, 'Cette semaine');
        assert.equal(week?.quand, 'semaine', 'le lien mène à Explorer avec le même filtre');
        assert.deepEqual(week?.events.map((e) => e.id), ['s1', 's2', 'a', 'b', 'c', 'd']);
    });

    test('semaine vide : les 6 prochains, du plus proche au plus lointain, sous « Prochainement »', () => {
        const later = Array.from({ length: 8 }, (_, i) => ev(`e${i}`, `2027-01-${String(28 - i)}`));
        const week = homeWeek(later, NOW);
        assert.equal(week?.titre, 'Prochainement');
        assert.equal(week?.quand, null);
        assert.deepEqual(week?.events.map((e) => e.id), ['e7', 'e6', 'e5', 'e4', 'e3', 'e2']);
    });

    test('rien à venir : pas de section', () => {
        assert.equal(homeWeek([], NOW), null);
        assert.equal(homeWeek([ev('fini', '2026-12-15')], NOW), null);
        assert.match(read('app/_accueil/WeekList.tsx'), /if \(!week\) return null;/);
    });
});

describe('catégories en ronds (option 3)', () => {
    test('nombre exact, singulier et pluriel ; catégorie vide masquée ; filtre d’Explorer', () => {
        assert.equal(countText(1), '1 événement');
        assert.equal(countText(12), '12 événements');
        const list = homeCategories([{ id: 'CONCERT', label: 'Concerts', total: 12 }, { id: 'FESTIVAL', label: 'Festivals', total: 0 }, { id: 'SALLE', label: 'Réceptions', total: 1 }]);
        assert.deepEqual(list.map((c) => [c.label, c.nombre, c.href]), [
            ['Musique', '12 événements', '/explore?categorie=CONCERT'], ['Réceptions', '1 événement', '/explore?categorie=SALLE'],
        ]);
    });

    test('chaque photo existe ; catégorie inconnue : icône sur sa couleur, jamais un rond vide', () => {
        for (const c of homeCategories(['CONCERT', 'FESTIVAL', 'FOOD', 'SALLE'].map((id) => ({ id, label: id, total: 1 })))) {
            assert.ok(c.photo && fs.existsSync(path.join(ROOT, 'public', c.photo)), c.id);
        }
        const section = (id: string) => ({ id, label: 'Sport', total: 2, events: [] });
        const html = renderToStaticMarkup(createElement(CategoryRow, { categories: [section('SPORT')] as never }));
        assert.doesNotMatch(html, /<img/);
        assert.match(html, /data-ton="jaune"[\s\S]*ev-rond-icone/);
        assert.match(html, />Sport<\/small>/);
        // Avec photo : l'icône et la couleur restent dessous tant que la photo n'est pas arrivée
        const photo = renderToStaticMarkup(createElement(CategoryRow, { categories: [section('CONCERT')] as never }));
        assert.match(photo, /ev-rond-icone[\s\S]*<img[\s\S]*ev-rond-voile/);
        assert.equal(renderToStaticMarkup(createElement(CategoryRow, { categories: [] })), '');
    });
});

describe('« À la une » : description et billets', () => {
    const t = (name: string | null, price: number, extra: Partial<HeroTicketRow> = {}): HeroTicketRow => ({
        name, description: null, price, is_active: true, sale_online: true, sale_counter: false, total_quantity: 100, sold_quantity: 0,
        held_quantity: 0, sale_start: null, sale_end: null, ...extra,
    });

    test('billets achetables en ligne seulement, les moins chers d’abord, 3 au plus, prix réels, aucun nombre de places', () => {
        const d = heroDetails({ description: 'Une soirée.', ticket_categories: [
            t('VIP', 15_000, { description: 'Table et boisson' }), t('Simple', 5_000), t('Masquée', 1_000, { is_active: false }),
            t('Guichet', 2_000, { sale_online: false, sale_counter: true }), t('Épuisée', 3_000, { sold_quantity: 100 }),
            t('Invité', 0), t(null, 500), t('Duo', 9_000),
        ] }, NOW.getTime());
        assert.equal(HERO_TICKETS_MAX, 3);
        assert.deepEqual(d.tickets.map((x) => x.name), ['Invité', 'Simple', 'Duo']);
        assert.equal(d.tickets[0].price, 'Gratuit');
        assert.match(d.tickets[1].price, /^5\s000\sF\sCFA$/);
        assert.deepEqual(Object.keys(d.tickets[0]).sort(), ['hint', 'name', 'price'], 'rien d’autre n’est exposé');
    });

    test('description : deux lignes, coupée à la fin d’un mot ; absente : rien d’inventé', () => {
        assert.equal(heroDetails({ description: '  ', ticket_categories: null }, NOW.getTime()).summary, null);
        const cut = shortText('mot '.repeat(80), HERO_SUMMARY_MAX) ?? '';
        assert.ok(cut.length <= HERO_SUMMARY_MAX && /mot…$/.test(cut), cut);
        assert.equal(shortText('Texte\n court ', 130), 'Texte court');
    });
});

describe('couleurs : halo et contrastes', () => {
    const lin = (c: number): number => { const s = c / 255; return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
    const lum = (c: number[]): number => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
    const ratio = (a: number[], b: number[]): number => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
    const block = (sel: string, from: string): string => new RegExp(`(?:^|\\n)${sel.replace('.', '\\.')} \\{([^}]*)\\}`).exec(from)?.[1] ?? '';
    const globals = read('app/globals.css').replace(/\/\*[\s\S]*?\*\//g, '');

    test('halo : couleur de l’affiche éclaircie à teinte égale ; couleur illisible rendue telle quelle', () => {
        const hex = (s: string): number[] => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
        const [r, g, b] = hex(posterHalo('#0e3a2c'));
        assert.ok(g > 0x3a && g > b && b > r, 'plus clair, même ordre des canaux');
        assert.equal(posterHalo('#ffffff').toLowerCase(), '#ffffff');
        assert.equal(posterHalo('pas une couleur'), 'pas une couleur');
    });

    test('textes de l’accueil : au moins 4,5:1 sur leur fond, en clair et en sombre', () => {
        for (const [theme, ax, root] of [
            ['clair', block('.ev-accueil', css), globals.slice(0, globals.indexOf('.dark {'))],
            ['sombre', block('.dark .ev-accueil', css), globals.slice(globals.indexOf('.dark {'))],
        ] as const) {
            const v = (name: string): number[] => {
                const m = new RegExp(`--${name}: (\\d+) (\\d+) (\\d+);`).exec(name.startsWith('ax-') ? ax : root);
                assert.ok(m, `${theme} : --${name}`);
                return m.slice(1, 4).map(Number);
            };
            const pairs: Array<[string, string]> = [
                ['ax-encre', 'background'], ['ax-encre', 'card'], ['ax-doux', 'background'], ['ax-doux', 'card'], ['ax-doux', 'ax-tuile'],
                ['ax-encre', 'ax-tuile'], ['ax-moyen', 'ax-pastille'], ['ax-moyen', 'card'], ['ax-accent', 'background'], ['ax-accent', 'card'],
                ['ax-accent-texte', 'ax-accent-fond'], ['ax-wave-texte', 'ax-wave'], ['ax-places-texte', 'ax-places'],
                ['ax-encre', 'ax-jour'], ['primary-foreground', 'primary'], ['background', 'ax-encre'],
            ];
            for (const [fg, bg] of pairs) assert.ok(ratio(v(fg), v(bg)) >= 4.5, `${theme} : ${fg} sur ${bg} = ${ratio(v(fg), v(bg)).toFixed(2)}:1`);
        }
        assert.ok(ratio([0xff, 0xe1, 0xd6], [0x7a, 0x1e, 0x14]) >= 4.5, '« Dernières places »');
        for (const bg of css.match(/data-ton='[a-z]+'\] \.ev-rond-fond \{ background-color: (#[0-9A-F]{6}); \}/g) ?? []) {
            const h = /#([0-9A-F]{6})/.exec(bg)![1];
            assert.ok(ratio([255, 255, 255], [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16))) >= 4.5, bg);
        }
    });

    test('voile de « Réserver » : 80 % de #9A3412 au moins derrière le texte, jusqu’à 62 % de sa hauteur', () => {
        assert.match(block('.ev-porte-texte', css), /rgb\(var\(--voile-fonce\) \/ 0\.92\) 0%, rgb\(var\(--voile-chaud\) \/ 0\.8\) 62%/);
    });
});

describe('règles de mouvement (MASTER.md) appliquées à l’accueil', () => {
    test('150 à 300 ms ; seules exceptions : halo 400 ms (demandé) et minuterie invisible de 5 s', () => {
        for (const m of css.matchAll(/transition(?:-duration)?: ([^;]+);/g)) {
            for (const d of m[1].match(/\b\d+m?s\b/g) ?? []) {
                const ok = d === '0s' || (d.endsWith('ms') && Number.parseInt(d, 10) >= 150 && Number.parseInt(d, 10) <= 300) || (d === '400ms' && m[1].startsWith('opacity'));
                assert.ok(ok, m[0]);
            }
        }
        assert.deepEqual([...css.matchAll(/animation: (?!none)([^;]+);/g)].map((m) => m[1]), ['evTour 5s linear 1 both']);
    });

    test('transform et opacité seulement, jamais la mise en page ; rien en boucle', () => {
        for (const m of css.matchAll(/transition: ([^;]+);/g)) {
            if (m[1] === 'none') continue;
            for (const part of m[1].split(/,(?![^(]*\))/)) assert.match(part.trim(), /^(transform|opacity|visibility) /, m[0]);
        }
        assert.doesNotMatch(css, /infinite|transition: all/);
    });

    test('« réduire les animations » : rien ne bouge au survol ni au toucher, le halo ne glisse pas', () => {
        const reduced = css.slice(css.indexOf('@media (prefers-reduced-motion: reduce)'));
        for (const sel of ['.ev-hero-point::after', '.ev-carte:hover .ev-carte-affiche', '.ev-rond-lien:active .ev-rond', '.ev-porte:hover .ev-porte-photo', '[data-ev-slide][data-on]:active', '.ev-fleche', '.ev-apercu:active', '.ev-invite-bouton:active']) assert.ok(reduced.includes(sel), sel);
        assert.match(read('app/globals.css'), /@media \(prefers-reduced-motion: reduce\) \{[\s\S]*?transition-duration: 0s !important;/, 'toutes les durées ramenées à rien');
    });
});

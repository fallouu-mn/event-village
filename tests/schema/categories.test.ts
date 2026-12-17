/**
 * Lot « Catégories gérées par le super-admin » — contrôles sans base :
 *  1. les quatre catégories d'origine de la migration sont celles de l'accueil v3 (nom, nom court, photo, icône, couleur) ;
 *  2. palette fixe : icône blanche à 4,5:1 au moins sur chaque couleur, mêmes valeurs dans app/_accueil/accueil.css ;
 *  3. icônes : chacune se dessine et porte un nom français ; un nom inconnu donne l'icône de repli ;
 *  4. Explorer et recherche : seulement les catégories visibles qui ont un événement à venir ;
 *  5. nom court proposé, déplacement d'une ligne, formes de l'identifiant (code et base) ;
 *  6. photo : carré de 400 px, 40 Ko au plus même pour une image chargée, refus clairs, aucune métadonnée ;
 *  7. une image du rond en aperçu = même balisage que le rond de l'accueil ; aucune liste écrite en dur ne reste.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import sharp from 'sharp';
import { CategoryRow } from '../../app/_accueil/CategoryRow';
import { Rond } from '../../app/admin/categories/CategoryPreview';
import { categoryIcon } from '../../components/events/category-icons';
import {
    browsableCategories, CATEGORY_COLOR_IDS, CATEGORY_COLORS, CATEGORY_ICON_IDS, CATEGORY_ICONS, CATEGORY_ID_RE, CATEGORY_SHORT_NAME_MAX, categoryLabel,
    isCategoryColor, isCategoryIcon, moveTo, suggestedShortName, UNKNOWN_CATEGORY_LABEL,
} from '../../lib/events/event-categories';
import { CATEGORY_PHOTO_MAX_BYTES, CategoryPhotoError, encodeCategoryPhoto } from '../../lib/images/category-photo.server';
import { auditActionLabel } from '../../lib/labels/audit';
import { CATEGORIES_D_ORIGINE, SPORT, categorySection } from '../helpers/categories-evenement';

const ROOT = process.cwd();
const read = (rel: string): string => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const SQL = read('supabase/migrations/20270303000001_lcat_categories.sql');
const CSS = read('app/_accueil/accueil.css');

function luminance(hex: string): number {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

describe('1. reprise sans changement visible', () => {
    test('graine de la migration = catégories, photos, icônes et couleurs de l’accueil v3 ; chaque photo existe et tient dans 40 Ko', () => {
        const rows = Array.from(SQL.matchAll(/^ {4}\('([A-Z]+)',\s+'([^']+)',\s+'([^']+)',\s+(\d),\s+'([^']+)',\s+'([^']+)',\s+'([^']+)'\)/gm));
        assert.deepEqual(rows.map((m) => ({ id: m[1], name: m[2], shortName: m[3], visible: true, photoUrl: m[5], icon: m[6], color: m[7] })), CATEGORIES_D_ORIGINE);
        assert.deepEqual(rows.map((m) => Number(m[4])), [1, 2, 3, 4]);
        for (const c of CATEGORIES_D_ORIGINE) {
            assert.ok(fs.statSync(path.join(ROOT, 'public', c.photoUrl!)).size <= CATEGORY_PHOTO_MAX_BYTES, `${c.photoUrl} : 40 Ko au plus`);
        }
        assert.match(SQL, /WHERE NOT EXISTS \(SELECT 1 FROM public\.event_categories\);/, 'un rejeu ne fait pas revenir une catégorie supprimée');
    });
});

describe('2. palette fixe', () => {
    test('icône blanche à 4,5:1 au moins ; mêmes couleurs dans accueil.css ; aucune couleur de plus dans la feuille', () => {
        for (const id of CATEGORY_COLOR_IDS) {
            const { hex, label } = CATEGORY_COLORS[id];
            const contrast = 1.05 / (luminance(hex) + 0.05);
            assert.ok(contrast >= 4.5, `${label} (${hex}) : ${contrast.toFixed(2)}:1`);
        }
        // La première couleur est le fond par défaut du rond, sans attribut
        assert.match(CSS, new RegExp(`\\.ev-rond-fond \\{[^}]*${CATEGORY_COLORS.orange.hex}`, 'i'), 'orange : fond par défaut');
        const tons = Object.fromEntries(Array.from(CSS.matchAll(/\.ev-rond\[data-ton='([a-z]+)'\] \.ev-rond-fond \{ background-color: (#[0-9A-F]{6}); \}/gi)).map((m) => [m[1], m[2].toUpperCase()]));
        const attendu = Object.fromEntries(CATEGORY_COLOR_IDS.filter((id) => id !== 'orange').map((id) => [id, CATEGORY_COLORS[id].hex.toUpperCase()]));
        delete tons.orange;
        assert.deepEqual(tons, attendu);
        assert.equal(new Set(CATEGORY_COLOR_IDS.map((id) => CATEGORY_COLORS[id].hex)).size, CATEGORY_COLOR_IDS.length, 'couleurs distinctes');
        for (const id of CATEGORY_COLOR_IDS) assert.match(id, /^[a-z]{2,20}$/, 'forme acceptée par la base');
    });
});

describe('3. icônes', () => {
    test('chaque icône se dessine, a un nom français propre à elle et une forme acceptée par la base', () => {
        const drawings = CATEGORY_ICON_IDS.map((id) => {
            assert.match(id, /^[a-z][a-z0-9-]{1,39}$/);
            return renderToStaticMarkup(createElement(categoryIcon(id)));
        });
        for (const d of drawings) assert.match(d, /<svg[\s\S]*<(path|circle|line|rect|polyline|polygon)/);
        assert.equal(new Set(drawings).size, CATEGORY_ICON_IDS.length, 'aucun dessin en double (icône oubliée dans components/events/category-icons.ts)');
        assert.equal(new Set(Object.values(CATEGORY_ICONS)).size, CATEGORY_ICON_IDS.length, 'noms distincts');
        assert.equal(categoryIcon('n-existe-pas'), categoryIcon('ticket'), 'repli');
        assert.ok(isCategoryIcon('trophy') && !isCategoryIcon('constructor') && !isCategoryIcon(null));
        assert.ok(isCategoryColor('nuit') && !isCategoryColor('toString') && !isCategoryColor('#fff'));
    });
});

describe('4. aucun choix ne mène à une page vide', () => {
    const now = Date.parse('2026-12-20T12:00:00Z');
    const ev = (category: string | null, endsAt: string) => ({ category, endsAt });
    const catalog = [ev('SPORT', '2026-12-25T22:00:00Z'), ev('CONCERT', '2026-12-25T22:00:00Z'), ev('FOOD', '2026-12-19T22:00:00Z'), ev(null, '2026-12-25T22:00:00Z')];
    const all = [SPORT, ...CATEGORIES_D_ORIGINE];

    test('visibles avec un événement à venir, dans l’ordre choisi ; masquée absente ; catégorie déjà choisie gardée', () => {
        assert.deepEqual(browsableCategories(all, catalog, now), [{ id: 'SPORT', label: 'Sport' }, { id: 'CONCERT', label: 'Concerts & Musique' }]);
        assert.deepEqual(browsableCategories(all.map((c) => ({ ...c, visible: c.id !== 'SPORT' })), catalog, now, 'SPORT').map((c) => c.id), ['CONCERT']);
        assert.deepEqual(browsableCategories(all, catalog, now, 'FOOD').map((c) => c.id), ['SPORT', 'CONCERT', 'FOOD'], 'filtre actif : on peut le retirer');
        assert.deepEqual(browsableCategories(all, [], now), []);
    });
});

describe('5. petites règles', () => {
    test('nom court proposé : le nom s’il tient, sinon son premier mot, sinon rien', () => {
        assert.equal(suggestedShortName(' Sport '), 'Sport');
        assert.equal(suggestedShortName('Théâtre & Danse'), 'Théâtre');
        assert.equal(suggestedShortName('Conférences professionnelles'), 'Conférences');
        assert.equal(suggestedShortName('Développement personnel'), '');
        for (const c of CATEGORIES_D_ORIGINE) assert.ok(c.shortName.length <= CATEGORY_SHORT_NAME_MAX);
    });

    test('déplacer une ligne : autre place, hors de la liste, liste d’origine jamais modifiée', () => {
        const l = ['a', 'b', 'c', 'd'];
        assert.deepEqual(moveTo(l, 0, 2), ['b', 'c', 'a', 'd']);
        assert.deepEqual(moveTo(l, 3, 0), ['d', 'a', 'b', 'c']);
        assert.deepEqual(moveTo(l, 0, 9), l);
        assert.deepEqual(l, ['a', 'b', 'c', 'd']);
    });

    test('identifiant : même forme dans le code et en base ; libellé d’une catégorie illisible ; journal en français', () => {
        assert.ok(SQL.includes(`CHECK (id ~ '${CATEGORY_ID_RE.source}')`));
        assert.equal(categoryLabel(null), UNKNOWN_CATEGORY_LABEL);
        assert.equal(categoryLabel('Sport'), 'Sport');
        for (const a of Array.from(new Set(SQL.match(/EVENT_CATEGORY_(CREATED|UPDATED|SHOWN|HIDDEN|REORDERED|DELETED)/g)))) {
            assert.notEqual(auditActionLabel(a), a, `${a} sans libellé dans le journal`);
            assert.doesNotMatch(auditActionLabel(a), /_/, a);
        }
    });
});

describe('6. photo du rond', () => {
    const jpeg = (width: number, height: number): Promise<Buffer> => sharp({ create: { width, height, channels: 3, background: '#2f6f4f' } }).jpeg().withMetadata({ exif: { IFD0: { Copyright: 'Privé' } } }).toBuffer();

    test('rectangle → carré de 400 px, WebP, sans métadonnées ; plus petite que 400 px : jamais agrandie', async () => {
        const meta = await sharp(await encodeCategoryPhoto(await jpeg(1600, 900))).metadata();
        assert.deepEqual([meta.format, meta.width, meta.height, meta.exif], ['webp', 400, 400, undefined]);
        const small = await sharp(await encodeCategoryPhoto(await jpeg(500, 300))).metadata();
        assert.deepEqual([small.width, small.height], [300, 300]);
    });

    test('photo très détaillée : 40 Ko au plus, sinon refus clair ; trop petite, pas une image : refus clair', async () => {
        // Détail réaliste : bruit adouci (un bruit pur ne ressemble à aucune photo)
        const noisy = await sharp(randomBytes(900 * 900 * 3), { raw: { width: 900, height: 900, channels: 3 } }).blur(1.5).jpeg({ quality: 95 }).toBuffer();
        const webp = await encodeCategoryPhoto(noisy);
        assert.ok(webp.length <= CATEGORY_PHOTO_MAX_BYTES, `${webp.length} octets`);
        await assert.rejects(encodeCategoryPhoto(await jpeg(200, 900)), (e: Error) => e instanceof CategoryPhotoError && /Photo trop petite/.test(e.message));
        await assert.rejects(encodeCategoryPhoto(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"/>')), CategoryPhotoError);
        await assert.rejects(encodeCategoryPhoto(Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), randomBytes(64)])), CategoryPhotoError);
    });
});

describe('7. un seul dessin, une seule source', () => {
    test('aperçu du super-administrateur = rond de l’accueil (mêmes classes, même ordre), avec et sans photo', () => {
        const classes = (html: string): string[] => Array.from(html.matchAll(/class="([^"]*ev-rond[^"]*)"/g)).flatMap((m) => m[1].split(/\s+/).filter((x) => x.startsWith('ev-rond')))
            .filter((c) => !['ev-ronds', 'ev-rond-lien', 'ev-rond-texte', 'ev-rond-nom', 'ev-rond-nombre'].includes(c));
        for (const c of [CATEGORIES_D_ORIGINE[0], SPORT]) {
            const home = renderToStaticMarkup(createElement(CategoryRow, { categories: [categorySection(c, 3)] as never }));
            const preview = renderToStaticMarkup(createElement(Rond, { look: { shortName: c.shortName, photo: c.photoUrl, icon: c.icon, color: c.color } }));
            assert.deepEqual(classes(preview), classes(home), c.id);
            for (const html of [home, preview]) assert.ok(html.includes(`data-ton="${c.color}"`));
        }
    });

    test('plus de liste fixe dans le code ; les écrans publics et le formulaire lisent la table', () => {
        assert.ok(!fs.existsSync(path.join(ROOT, 'lib/constants/event-categories.ts')));
        const walk = (dir: string): string[] => fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${dir}/${e.name}`) : /\.tsx?$/.test(e.name) ? [`${dir}/${e.name}`] : []));
        const fixed = ['app', 'components', 'lib'].flatMap(walk).filter((f) => /['"](CONCERT|FESTIVAL)['"]/.test(read(f)));
        assert.deepEqual(fixed, [], 'identifiant de catégorie écrit en dur');
        assert.match(read('app/_accueil/data.server.ts'), /cachedEventCategories/);
        assert.match(read('app/explore/page.tsx'), /cachedEventCategories/);
        assert.match(read('app/api/partner/event-categories/route.ts'), /readEventCategories\(\)/, 'formulaire : lecture directe, un type ajouté est proposé aussitôt');
        assert.match(read('lib/events/event-categories.server.ts'), /noteTagInvalidated\(CATEGORIES_TAG\);\s*revalidateTag\(CATEGORIES_TAG, \{ expire: 0 \}\);/, 'cache invalidé aussitôt');
    });
});

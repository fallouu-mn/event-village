/**
 * Lot 12e-2 — plats du jour et recherche par plat, lus pour de bon dans la base LOCALE (la requête unique de la rangée,
 * ses filtres sur les tables jointes, et l'index de la recherche). Les règles pures sont dans
 * tests/schema/l12e2-plats-du-jour.test.ts.
 *  - plat du jour avec des portions aujourd'hui : montré, portions de la base, lien vers la carte, plat mis en avant ;
 *  - plat du jour sans portions aujourd'hui (comme un plat d'hier), à 0 portion, devenu réglementé, ou d'un établissement
 *    non validé : absent ; nombre de la pastille = plats montrés ;
 *  - recherche : nom sans accents ni majuscules ; produit réglementé jamais trouvé ; produit ordinaire trouvé.
 * Noms porteurs d'un repère unique : les autres suites qui écrivent dans la même base ne changent pas le résultat.
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { readDailyDishes, readDishIndex } from '../../lib/orders/daily-dishes.server';
import { dishMatches, dishesWithHref } from '../../lib/orders/daily-dishes';
import { newPartner, newProduct, newShop, openOrdersService, service, setPortions, type TestPartner } from './l12a-helpers';
import { newVenue } from './l11a-helpers';

const MARK = randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase();
const OPEN = { orders: true, tables: true };

let restore: () => Promise<void>;
let partner: TestPartner;
let shop: string;
let hidden: string;
const ids: Record<string, string> = {};

before(async () => {
    restore = await openOrdersService();
    partner = await newPartner(`l12e2-${MARK}`);
    shop = await newShop(partner);
    hidden = await newVenue(partner, { validate: false });
    ids.today = await newProduct(partner, shop, { price: 4500, daily: true, name: `Thiéboudienne ${MARK}` });
    ids.noRow = await newProduct(partner, shop, { price: 3000, daily: true, name: `Mafé hier ${MARK}` });
    ids.zero = await newProduct(partner, shop, { price: 3000, daily: true, name: `Yassa zéro ${MARK}` });
    ids.regulated = await newProduct(partner, shop, { price: 2000, daily: true, name: `Thiéb boisson ${MARK}` });
    ids.hidden = await newProduct(partner, hidden, { price: 2500, daily: true, name: `Thiéboudienne cachée ${MARK}` });
    ids.plain = await newProduct(partner, shop, { price: 3500, name: `Yassa poulet ${MARK}` });
    await setPortions(partner, ids.today, 20);
    await setPortions(partner, ids.zero, 0);
    await setPortions(partner, ids.regulated, 10);
    const { error } = await service.from('products').update({ is_regulated: true, regulated_kind: 'ALCOOL' }).eq('id', ids.regulated);
    assert.equal(error, null, `produit réglementé : ${error?.message}`);
});

after(async () => {
    await restore();
});

describe('plats du jour lus en base (une requête)', () => {
    test('seul le plat du jour d’aujourd’hui encore disponible, d’un établissement publié, est montré', async () => {
        const read = await readDailyDishes(new Date());
        const mine = read.dishes.filter((d) => d.name.includes(MARK));
        assert.deepEqual(mine.map((d) => d.id), [ids.today], JSON.stringify(mine.map((d) => d.name)));
        assert.equal(mine[0].price, 4500);
        assert.equal(mine[0].portionsLeft, 20);
        assert.equal(mine[0].portionsTotal, 20);
        assert.equal(mine[0].venue.id, shop);
        assert.equal(read.count, read.dishes.length, 'nombre exact de la pastille');
    });

    test('lien : carte des plats avec le plat mis en avant ; service fermé : aucun plat', async () => {
        const read = await readDailyDishes(new Date());
        const mine = read.dishes.filter((d) => d.id === ids.today);
        assert.equal(dishesWithHref(mine, OPEN)[0].href, `/restaurants/${shop}/menu?plat=${ids.today}`);
        assert.deepEqual(dishesWithHref(mine, { orders: false, tables: false }), []);
    });
});

describe('recherche par plat lue en base', () => {
    test('« thieboudienne <repère> » sans accent trouve le restaurant, plat nommé ; jamais le produit réglementé', async () => {
        const index = await readDishIndex();
        const found = dishMatches(index, `thieboudienne ${MARK.toLowerCase()}`, OPEN);
        assert.deepEqual(found.map((m) => m.venue.id), [shop]);
        assert.deepEqual(found[0].dishes.map((d) => d.name), [`Thiéboudienne ${MARK}`]);
        assert.deepEqual(dishMatches(index, `boisson ${MARK}`, OPEN), [], 'produit réglementé');
        assert.equal(index.some((e) => e.id === ids.regulated || e.id === ids.hidden), false);
    });

    test('« YASSA POULET <repère> » trouve un produit ordinaire de la carte', async () => {
        const index = await readDishIndex();
        const found = dishMatches(index, `YASSA POULET ${MARK}`, OPEN);
        assert.equal(found.length, 1);
        assert.deepEqual(found[0].dishes, [{ id: ids.plain, name: `Yassa poulet ${MARK}`, price: 3500 }]);
    });
});

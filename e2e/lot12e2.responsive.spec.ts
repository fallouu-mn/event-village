/**
 * Lot 12e-2 — preuve dans un vrai navigateur : plats du jour sur l'accueil, pastille de la porte « Restaurants »,
 * recherche par plat (job responsive, services des commandes et des tables ouverts par les compteurs partagés).
 *  - accueil : pastille « N plats du jour » (nombre = cartes de la rangée), nom de la porte pour les lecteurs d'écran,
 *    ondes du point en cours à l'apparition puis toutes arrêtées ; mise en page contrôlée à 390 et 1 440 px ;
 *  - « réduire les animations » : aucune onde ;
 *  - toucher la porte : liste des restaurants filtrée « Plats du jour » (puce enfoncée), le plat en tête ; toucher le plat :
 *    carte du restaurant, plat mis en avant ;
 *  - Explorer : « pizza <repère> » trouve le restaurant, plat nommé dessous.
 * L'accueil est régénéré au plus toutes les 60 s (cache) : la page est relue jusqu'à voir la pastille (3 min au plus).
 */
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import type { Page } from '@playwright/test';
import { test, expect, projectContextOptions } from './support/fixtures';
import { E2E_OUTPUT_DIR, readDemoIds } from './support/demo-ids';
import { partnerPosterOf, rpcOk, serviceClient, userIdByEmail } from './support/service';
import { runResponsiveChecks } from './support/responsive-checks';
import { openOrdersService, releaseOrdersService } from './support/orders-service';
import { openTablesService, releaseTablesService } from './support/tables-service';
import { FIXTURE_USERS } from '../tests/helpers/fixture-data';

test.describe.configure({ mode: 'serial' });

const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
const STAMP = randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase();
const WHO = 'du lot 12e-2';
const ALWAYS_OPEN = [1, 2, 3, 4, 5, 6, 7].map((weekday) => ({ weekday, opens_at: '00:00', closes_at: '24:00' }));

interface Seeded { venueId: string; venueName: string; dishId: string; dishName: string; pizzaName: string }

async function seed(superadmin: string): Promise<Seeded> {
    const owner = readDemoIds().accounts.organisateur3;
    const service = serviceClient();
    const { data: fiche, error: fErr } = await service.from('partners').select('id, status').eq('user_id', owner.userId).maybeSingle();
    if (fErr || !fiche) throw new Error(`[l12e2] fiche de organisateur3 : ${fErr?.message ?? 'absente'}`);
    const partnerId = String(fiche.id);
    const photo = await partnerPosterOf(owner.userId);
    const venueName = `Le Jardin ${STAMP}`;
    const { data: venue, error: vErr } = await service.from('venues').insert({
        partner_id: partnerId, kind: 'RESTAURANT', name: venueName, city: 'Dakar', address: 'Rue Carnot', photos: [photo],
        latitude: 14.6680, longitude: -17.4330,
    }).select('id').single();
    if (vErr || !venue) throw new Error(`[l12e2] établissement : ${vErr?.message}`);
    const venueId = String(venue.id);
    await rpcOk('venue_hours_set', { actor_id: owner.userId, venue_id: venueId, hours: ALWAYS_OPEN });
    await rpcOk('venue_validation_decide', { actor_id: superadmin, venue_id: venueId, decision: 'VALIDER', reason: null });
    await rpcOk('order_venue_settings_set', {
        actor_id: owner.userId, venue_id: venueId, orders_open: true, modes: ['RETRAIT', 'SUR_PLACE'],
        deposit_allowed: false, deposit_percent: null, pay_on_handover: false, prep_minutes: 20,
    });
    const dishName = `Yassa du jour ${STAMP}`;
    const pizzaName = `Pizza Margherita ${STAMP}`;
    const { data: dish, error: dErr } = await service.from('products').insert({
        partner_id: partnerId, venue_id: venueId, status: 'DISPONIBLE', name: dishName, price: 3_500, is_daily_special: true, images: [photo],
    }).select('id').single();
    if (dErr || !dish) throw new Error(`[l12e2] plat du jour : ${dErr?.message}`);
    await rpcOk('order_daily_portions_set', { actor_id: owner.userId, product_id: String(dish.id), portions: 3 });
    const { error: pErr } = await service.from('products').insert({ partner_id: partnerId, venue_id: venueId, status: 'DISPONIBLE', name: pizzaName, price: 5_000 });
    if (pErr) throw new Error(`[l12e2] pizza : ${pErr.message}`);
    return { venueId, venueName, dishId: String(dish.id), dishName, pizzaName };
}

async function settle(page: Page): Promise<void> {
    await page.evaluate(() => document.fonts.ready.then(() => true));
    await page.evaluate(() => new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); }));
    await page.waitForTimeout(350);
}

async function shot(page: Page, name: string, width: number): Promise<void> {
    fs.mkdirSync(SHOTS, { recursive: true });
    await page.screenshot({ path: path.join(SHOTS, `l12e2-${name}__${width}__clair.jpg`), type: 'jpeg', quality: 80, caret: 'hide', scale: 'css', fullPage: false });
}

/** Ondes du point de la pastille (animations CSS du pseudo-élément), avec leur état. */
async function waves(page: Page): Promise<string[]> {
    return page.evaluate(() => document.getAnimations()
        .filter((a) => (a as CSSAnimation).animationName === 'evDishWave')
        .map((a) => a.playState));
}

/** Accueil relu jusqu'à voir la pastille (cache de 60 s de l'accueil et des interrupteurs). */
async function homeWithPill(page: Page): Promise<void> {
    const t0 = Date.now();
    for (;;) {
        await page.goto('/', { waitUntil: 'load' });
        if (await page.locator('[data-ev-dish-pill]').count() > 0 && await page.getByText(new RegExp(STAMP)).count() > 0) return;
        if (Date.now() - t0 > 180_000) throw new Error('[l12e2] pastille et plat absents de l’accueil après 3 min');
        await page.waitForTimeout(8_000);
    }
}

let seeded: Seeded | null = null;
let superadmin = '';

test.beforeEach(async ({ servicesLock }) => { await servicesLock.enter('services'); });

test('accueil · pastille « plats du jour », ondes finies, rangée, filtre au toucher, plat mis en avant, recherche par plat (390 et 1 440 px)', async ({ page, browser }, testInfo) => {
    test.setTimeout(600_000);
    superadmin ||= await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email);
    await openOrdersService(WHO, superadmin);
    await openTablesService(WHO, superadmin);
    try {
        seeded ??= await seed(superadmin);
        const data = seeded;

        // 1. Accueil au téléphone : pastille, nombre exact, nom de la porte, ondes en cours puis arrêtées
        await page.setViewportSize({ width: 390, height: 844 });
        await homeWithPill(page);
        const pill = page.locator('[data-ev-dish-pill]');
        const pillText = (await pill.innerText()).trim();
        expect(pillText).toMatch(/^(1 plat du jour|\d+ plats du jour)$/);
        const count = Number(pillText.split(' ')[0]);
        const cards = await page.locator('#accueil-plats > li').count();
        expect(cards).toBe(Math.min(count, 12));
        const door = page.getByRole('link', { name: `Restaurants, ${pillText} aujourd’hui` });
        await expect(door).toBeVisible();
        expect(await door.getAttribute('href')).toBe('/tables?plats=1');
        expect((await waves(page)).length, 'ondes à l’apparition').toBeGreaterThan(0);
        await page.waitForTimeout(5_500); // 400 ms + 3 × 1,4 s
        expect(new Set(await waves(page)), 'ondes arrêtées après l’apparition').toEqual(new Set(['finished']));
        await settle(page);
        await shot(page, 'accueil-pastille', 390);

        // Rangée : carte du plat (photo, nom, restaurant, prix, « Plus que 3 portions »), mise en page à 390 et 1 440 px
        const card = page.getByRole('link', { name: new RegExp(`Plat du jour : ${data.dishName}`) });
        for (const width of [390, 1440]) {
            await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
            await card.scrollIntoViewIfNeeded();
            await expect(card).toContainText(data.venueName);
            await expect(card).toContainText('Plus que 3 portions');
            await settle(page);
            const r = await runResponsiveChecks(page, { width, phone: width === 390 });
            expect(r.blocking, `accueil ${width} px\n${r.blocking.join('\n')}`).toEqual([]);
            await shot(page, 'accueil-plats', width);
        }

        // 2. Toucher la porte : liste filtrée « Plats du jour », plat en tête ; toucher le plat : carte, plat mis en avant
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto('/', { waitUntil: 'load' });
        await page.getByRole('link', { name: /^Restaurants, \d+ plats? du jour aujourd’hui$/ }).click();
        await expect(page).toHaveURL(/\/tables\?plats=1$/);
        await expect(page.getByRole('button', { name: /^Plats du jour/ })).toHaveAttribute('aria-pressed', 'true');
        await expect(page.getByRole('heading', { level: 2, name: 'Plats du jour' })).toBeVisible();
        await settle(page);
        const listCheck = await runResponsiveChecks(page, { width: 390, phone: true });
        expect(listCheck.blocking, `liste filtrée\n${listCheck.blocking.join('\n')}`).toEqual([]);
        await shot(page, 'liste-plats', 390);
        await page.locator('#tables-plats').getByRole('link', { name: new RegExp(`Plat du jour : ${data.dishName}`) }).click();
        await expect(page).toHaveURL(new RegExp(`/restaurants/${data.venueId}/menu\\?plat=${data.dishId}$`));
        await expect(page.getByRole('button', { name: `Le plat que vous avez choisi, plat du jour : ${data.dishName}, Plus que 3 portions aujourd’hui` })).toBeVisible({ timeout: 30_000 });

        // 3. Recherche par plat (Explorer, sans accent ni majuscule) : le restaurant, le plat nommé dessous
        // (index de la recherche gardé 60 s : page relue jusqu'à voir le restaurant, 2 min au plus)
        const match = page.getByRole('link', { name: new RegExp(data.venueName) });
        const t0 = Date.now();
        for (;;) {
            await page.goto(`/explore?q=${encodeURIComponent(`pizza margherita ${STAMP.toLowerCase()}`)}`, { waitUntil: 'load' });
            if (await match.count() > 0 || Date.now() - t0 > 120_000) break;
            await page.waitForTimeout(8_000);
        }
        await expect(match).toBeVisible();
        await expect(match).toContainText(data.pizzaName);
        await settle(page);
        await shot(page, 'explorer-plat', 390);

        // 4. « Réduire les animations » : aucune onde
        const calm = await browser.newContext({ ...projectContextOptions(testInfo), reducedMotion: 'reduce', viewport: { width: 390, height: 844 } });
        try {
            const p2 = await calm.newPage();
            await p2.goto('/', { waitUntil: 'load' });
            await expect(p2.locator('[data-ev-dish-pill]')).toBeVisible();
            expect(await waves(p2), 'aucune onde en mouvement réduit').toEqual([]);
        } finally {
            await calm.close();
        }
    } finally {
        await releaseTablesService(WHO, superadmin);
        await releaseOrdersService(WHO, superadmin);
    }
});

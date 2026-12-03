/**
 * Lot « Glisser pour payer » — la barre de paiement dans un vrai navigateur, sur le serveur construit (job « responsive »
 * de la CI : nom en « …responsive.spec.ts »). Rapport : docs/glisser-payer-rapport.md.
 *
 * Données propres au spec : un événement publié de la partenaire de démonstration « organisateur2 » (catégorie
 * « Tribune », 15 000 F) et des clients neufs (aucun opérateur mémorisé sur leur navigateur).
 *
 *  A. 390 px, clair, animations normales : barre grisée tant que l'opérateur n'est pas choisi (raison écrite), un
 *     glissement complet sur la barre grisée ne fait rien ; puis demi-glissement → la poignée revient (ressort), rien ne
 *     part ; un appui seul ne paie pas ; DEUX glissements complets rapprochés et la touche Entrée pendant que le premier
 *     paiement est en route → UNE seule demande POST /api/checkout et UN seul paiement en base pour ce client.
 *  B. 390 px, sombre, animations réduites : trois flèches droites ne paient pas ; Entrée lance le paiement ; le service
 *     répond une erreur (simulée) → la poignée revient, message doux, on recommence par un glissement → paiement créé.
 *  C. 320 px clair et 1 440 px sombre : barre grisée puis prête, collée en bas de la fenêtre, contrôle responsive.
 * Captures : .e2e-captures/captures-responsive/glisser-<état>__<largeur>__<thème>.jpg (publiées sur ci-results).
 */
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import type { Browser, BrowserContext, Locator, Page, TestInfo } from '@playwright/test';
import { test, expect, projectContextOptions, type ThemeKey } from './support/fixtures';
import { E2E_OUTPUT_DIR, readDemoIds } from './support/demo-ids';
import { createClientAccount, createPublishedEvent, partnerPosterOf, serviceClient, userIdByEmail, type ControllerAccount } from './support/service';
import { acceptPaymentTerms } from './support/parcours';
import { runResponsiveChecks } from './support/responsive-checks';
import { TEST_PASSWORD } from './support/accounts';
import { APP_URL } from './support/env';
import { FIXTURE_USERS } from '../tests/helpers/fixture-data';

test.describe.configure({ mode: 'serial' });

const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
const STAMP = randomUUID().slice(0, 6);
const CATEGORY = 'Tribune';
let eventId = '';

async function settle(page: Page): Promise<void> {
    await page.evaluate(() => document.fonts.ready.then(() => true));
    await page.evaluate(() => new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); }));
    await page.waitForTimeout(500); // fin du ressort (420 ms)
}

async function shot(page: Page, name: string, width: number, theme: ThemeKey): Promise<void> {
    fs.mkdirSync(SHOTS, { recursive: true });
    await page.screenshot({ path: path.join(SHOTS, `glisser-${name}__${width}__${theme}.jpg`), type: 'jpeg', quality: 85, caret: 'hide', scale: 'css' });
}

async function checkLayout(page: Page, width: number, label: string): Promise<void> {
    const r = await runResponsiveChecks(page, { width, phone: width < 768 });
    expect(r.blocking, `${label} : défauts bloquants\n${r.blocking.join('\n')}`).toEqual([]);
}

async function themedContext(browser: Browser, testInfo: TestInfo, theme: ThemeKey, reducedMotion: 'reduce' | 'no-preference'): Promise<BrowserContext> {
    const scheme = theme === 'sombre' ? 'dark' : 'light';
    const context = await browser.newContext({ ...projectContextOptions(testInfo), colorScheme: scheme, reducedMotion });
    await context.addInitScript((value: string) => {
        try { window.localStorage.setItem('ev-theme', value); } catch { /* document opaque */ }
        document.cookie = `ev-theme=${value}; path=/`;
    }, scheme);
    context.on('page', (p) => { if (context.pages()[0] !== p) void p.close(); }); // page de paiement de l'opérateur (faux SamirPay)
    return context;
}

async function login(context: BrowserContext, email: string): Promise<void> {
    const res = await context.request.post(`${APP_URL}/api/auth/login`, { data: { identifier: email, password: TEST_PASSWORD } });
    expect(res.status(), `connexion de ${email} : ${await res.text()}`).toBe(200);
}

function dakar(at: Date): { date: string; time: string } {
    const iso = at.toISOString();
    return { date: iso.slice(0, 10), time: `${iso.slice(11, 16)}:00` };
}

/** Fiche de l'événement, un billet « Tribune », « Acheter » : la fenêtre de paiement ouverte. */
async function openPayment(page: Page, buyer: ControllerAccount): Promise<{ dialog: Locator; bar: Locator; handle: Locator }> {
    await page.goto(`/events/${eventId}`);
    await page.getByRole('button', { name: new RegExp(`ajouter un billet ${CATEGORY}`, 'i') }).click();
    await page.getByRole('button', { name: /^acheter/i }).first().click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    const bar = dialog.getByTestId('glisser-payer');
    const handle = bar.getByRole('button');
    await expect(handle).toBeVisible();
    const phone = dialog.getByLabel(/numéro/i);
    if ((await phone.inputValue()) === '') await phone.fill(buyer.local);
    return { dialog, bar, handle };
}

async function chooseWave(dialog: Locator): Promise<void> {
    const wave = dialog.getByRole('radio', { name: /^wave/i });
    await wave.dispatchEvent('click');
    await expect(wave).toBeChecked();
    await acceptPaymentTerms(dialog);
}

/** Glissement de la poignée à la souris, sur `ratio` de la course ; relâché sauf `hold`. */
async function drag(page: Page, handle: Locator, ratio: number, hold = false): Promise<void> {
    const track = handle.locator('xpath=..');
    const tb = await track.boundingBox();
    const hb = await handle.boundingBox();
    if (!tb || !hb) throw new Error('[glisser] barre non mesurable');
    const max = tb.width - hb.width - 2 * (hb.x - tb.x);
    const x0 = hb.x + hb.width / 2;
    const y = hb.y + hb.height / 2;
    await page.mouse.move(x0, y);
    await page.mouse.down();
    await page.mouse.move(x0 + max * ratio, y, { steps: 14 });
    if (!hold) await page.mouse.up();
}

/** Compte les demandes de paiement envoyées par la page (POST /api/checkout, jamais le devis). */
function countCheckouts(page: Page): () => number {
    let n = 0;
    page.on('request', (r) => { if (r.method() === 'POST' && new URL(r.url()).pathname === '/api/checkout') n++; });
    return () => n;
}

async function paymentsOf(userId: string): Promise<number> {
    const { count, error } = await serviceClient().from('payments').select('id', { count: 'exact', head: true }).eq('client_id', userId);
    if (error) throw new Error(`[glisser] paiements du client : ${error.message}`);
    return count ?? 0;
}

test.beforeAll(async () => {
    test.setTimeout(120_000);
    const superadmin = await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email);
    const owner = readDemoIds().accounts.organisateur2;
    const start = new Date(Date.now() + 26 * 3600_000);
    const end = new Date(start.getTime() + 4 * 3600_000);
    const s = dakar(start);
    const e = dakar(end);
    eventId = await createPublishedEvent({
        partnerUserId: owner.userId, superadminId: superadmin, title: `Combat de la barre ${STAMP}`,
        description: 'Spec du lot « Glisser pour payer ». Données fictives.',
        startDate: s.date, startTime: s.time, endDate: e.date, endTime: e.time,
        location: 'Arène nationale', city: 'Dakar', capacity: 300, imageUrl: await partnerPosterOf(owner.userId),
        categories: [{ name: CATEGORY, price: 15_000, total: 120, maxPerOrder: 6 }],
    });
});

test('A. 390 px clair : grisée sans opérateur, demi-geste sans effet, deux gestes rapprochés = un seul paiement', async ({ browser }, testInfo) => {
    test.setTimeout(180_000);
    const buyer = await createClientAccount(`glisser-a-${STAMP}`);
    const context = await themedContext(browser, testInfo, 'clair', 'no-preference');
    try {
        await login(context, buyer.email);
        const page = await context.newPage();
        await page.setViewportSize({ width: 390, height: 844 });
        const checkouts = countCheckouts(page);
        const { dialog, bar, handle } = await openPayment(page, buyer);

        // 1. Opérateur pas encore choisi : barre grisée, raison écrite, glissement complet sans effet
        await expect(handle).toHaveAttribute('aria-disabled', 'true');
        await expect(bar).toContainText('Choisissez Wave ou Orange Money pour payer.');
        await expect(bar).toBeInViewport();
        await settle(page);
        await checkLayout(page, 390, 'barre grisée');
        await shot(page, 'grisee', 390, 'clair');
        await drag(page, handle, 1);
        await page.waitForTimeout(600);
        expect(checkouts(), 'barre grisée : aucune demande de paiement').toBe(0);

        // 2. Wave choisi, conditions cochées : barre prête, nommée pour les lecteurs d'écran
        await chooseWave(dialog);
        await expect(handle).not.toHaveAttribute('aria-disabled', 'true');
        await expect(handle).toHaveAccessibleName(/^Payer 15\s000 francs avec Wave$/);
        await expect(bar).toContainText('Glisser pour payer');
        await expect(bar).toContainText(/15\s000\sF\sCFA/);
        await settle(page);
        await checkLayout(page, 390, 'barre prête');
        await shot(page, 'prete', 390, 'clair');

        // 3. Glissement en cours (60 %), capture, puis relâché sous le seuil : retour au début, rien ne part
        const home = (await handle.boundingBox())!.x;
        await drag(page, handle, 0.6, true);
        await page.waitForTimeout(120);
        await shot(page, 'glissement', 390, 'clair');
        await page.mouse.up();
        await page.waitForTimeout(700);
        expect(Math.abs((await handle.boundingBox())!.x - home), 'poignée revenue au début').toBeLessThan(2);
        await drag(page, handle, 0.8);
        await page.waitForTimeout(700);
        expect(Math.abs((await handle.boundingBox())!.x - home), 'poignée revenue au début (80 %)').toBeLessThan(2);
        // Un appui seul ne paie pas (il avance d'un tiers, puis la poignée revient)
        await handle.click();
        await page.waitForTimeout(400);
        expect(checkouts(), 'demi-geste, 80 % et appui seul : aucune demande de paiement').toBe(0);
        await page.waitForTimeout(2_900);
        expect(Math.abs((await handle.boundingBox())!.x - home), 'poignée revenue après l’appui').toBeLessThan(2);

        // 4. Double geste : la réponse du serveur est retardée ; deux glissements complets et Entrée pendant l'attente
        await page.route('**/api/checkout', async (route) => {
            await new Promise((r) => setTimeout(r, 2_500));
            await route.continue();
        });
        await drag(page, handle, 1);
        await expect(handle).toHaveAttribute('aria-busy', 'true');
        await expect(bar).toContainText('Paiement en cours…');
        await settle(page);
        await shot(page, 'en-cours', 390, 'clair');
        await drag(page, handle, 1);
        await handle.press('Enter');
        await page.waitForURL(/\/paiement\/[0-9a-f-]{36}/, { timeout: 30_000 });
        expect(checkouts(), 'deux gestes et Entrée rapprochés : une seule demande de paiement').toBe(1);
        expect(await paymentsOf(buyer.userId), 'un seul paiement en base pour ce client').toBe(1);
    } finally {
        await context.close();
    }
});

test('B. 390 px sombre, animations réduites : clavier, échec puis nouvel essai', async ({ browser }, testInfo) => {
    test.setTimeout(180_000);
    const buyer = await createClientAccount(`glisser-b-${STAMP}`);
    const context = await themedContext(browser, testInfo, 'sombre', 'reduce');
    try {
        await login(context, buyer.email);
        const page = await context.newPage();
        await page.setViewportSize({ width: 390, height: 844 });
        const checkouts = countCheckouts(page);
        const { dialog, bar, handle } = await openPayment(page, buyer);
        await chooseWave(dialog);
        await expect(handle).not.toHaveAttribute('aria-disabled', 'true');
        await settle(page);
        await shot(page, 'prete', 390, 'sombre');

        // Trois flèches droites : la poignée avance, rien ne part
        await handle.focus();
        for (let i = 0; i < 3; i++) await handle.press('ArrowRight');
        await page.waitForTimeout(300);
        expect(checkouts(), 'trois flèches droites : aucune demande').toBe(0);
        await shot(page, 'clavier', 390, 'sombre');
        await handle.press('ArrowLeft');

        // Entrée : paiement lancé ; le service répond une erreur (simulée) → retour au début, message, nouvel essai possible
        await page.route('**/api/checkout', (route) => route.fulfill({
            status: 503,
            contentType: 'application/json',
            body: JSON.stringify({ code: 'PAYMENT_PROVIDER_UNAVAILABLE', error: 'Le service de paiement ne répond pas pour le moment. Réessayez dans un instant.' }),
        }));
        await handle.press('Enter');
        await expect(bar).toContainText('Le paiement n’est pas parti.');
        await expect(dialog.getByRole('alert')).toContainText('Le service de paiement ne répond pas pour le moment.');
        await expect(handle).not.toHaveAttribute('aria-busy', 'true');
        await expect(handle).toHaveAccessibleName(/^Payer .* avec Wave$/);
        expect(checkouts()).toBe(1);
        await settle(page);
        await checkLayout(page, 390, 'après un échec');
        await shot(page, 'echec', 390, 'sombre');

        // Nouvel essai par le geste : vraie route, paiement créé
        await page.unroute('**/api/checkout');
        await drag(page, handle, 1);
        await page.waitForURL(/\/paiement\/[0-9a-f-]{36}/, { timeout: 30_000 });
        expect(checkouts()).toBe(2);
        expect(await paymentsOf(buyer.userId), 'paiement créé au nouvel essai').toBe(1);
    } finally {
        await context.close();
    }
});

test('C. 320 px clair et 1 440 px sombre : barre collée en bas de la fenêtre, contrôle responsive', async ({ browser }, testInfo) => {
    test.setTimeout(180_000);
    const viewer = await createClientAccount(`glisser-c-${STAMP}`);
    let cookies: Awaited<ReturnType<BrowserContext['cookies']>> | null = null;
    for (const v of [{ width: 320, height: 640, theme: 'clair' as const }, { width: 1440, height: 900, theme: 'sombre' as const }]) {
        const context = await themedContext(browser, testInfo, v.theme, 'reduce');
        try {
            if (cookies) await context.addCookies(cookies);
            else {
                await login(context, viewer.email);
                cookies = await context.cookies();
            }
            const page = await context.newPage();
            await page.setViewportSize({ width: v.width, height: v.height });
            const { dialog, bar, handle } = await openPayment(page, viewer);
            await expect(bar).toBeInViewport();
            await settle(page);
            await checkLayout(page, v.width, `barre grisée ${v.width} px`);
            await shot(page, 'grisee', v.width, v.theme);
            await chooseWave(dialog);
            await expect(handle).not.toHaveAttribute('aria-disabled', 'true');
            await expect(bar).toBeInViewport();
            const box = await handle.boundingBox();
            expect(box && box.width >= 48 && box.height >= 48, 'poignée de 48 px au moins').toBe(true);
            await settle(page);
            await checkLayout(page, v.width, `barre prête ${v.width} px`);
            await shot(page, 'prete', v.width, v.theme);
        } finally {
            await context.close();
        }
    }
});

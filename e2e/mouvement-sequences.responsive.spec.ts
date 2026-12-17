/**
 * Lot « Mouvement et retours » — séquences d'images de cinq moments, à 390 px, en clair : feuille, favori, transfert,
 * réservation d'une table, paiement réussi. Le même fichier tourne sur l'écran d'avant (branche design/mouvement-avant, code de
 * main) et sur celui du lot : il ne vérifie que l'arrivée au bon écran, jamais l'animation (voir mouvement.responsive.spec.ts).
 *
 * Temps ralenti : animations du navigateur à 1/6 (Chrome DevTools), minuteries de 100 à 1 200 ms allongées d'autant. Chaque
 * bande montre, de gauche à droite : avant le toucher, puis 0, 60, 140, 260, 500 et 900 ms après le résultat (temps normal).
 * Rien n'est écrit en base : les réponses du transfert et de la réservation sont simulées par le test, le favori est retiré.
 * Sortie : .e2e-captures/captures-responsive/mouvement-<moment>__390__clair.jpg (publiée sur ci-results).
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import type { Browser, CDPSession, Page, TestInfo } from '@playwright/test';
import { test, expect, openRoleContext } from './support/fixtures';
import { E2E_OUTPUT_DIR, readDemoIds } from './support/demo-ids';
import { openTablesService, releaseTablesService } from './support/tables-service';
import { userIdByEmail } from './support/service';
import { FIXTURE_USERS } from '../tests/helpers/fixture-data';

test.describe.configure({ mode: 'serial' });

const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
const SLOW = 6;
const MARKS = [0, 60, 140, 260, 500, 900];
const SERVICE_USER = 'mouvement-sequences';

async function open(browser: Browser, testInfo: TestInfo, url: string): Promise<{ page: Page; cdp: CDPSession; close: () => Promise<void> }> {
    const context = await openRoleContext(browser, testInfo, 'client', 'clair', { reducedMotion: 'no-preference', viewport: { width: 390, height: 844 } });
    await context.addInitScript(() => {
        const w = window as unknown as { __evRalenti?: number; setTimeout: (fn: TimerHandler, ms?: number, ...rest: unknown[]) => number };
        const original = window.setTimeout.bind(window) as (fn: TimerHandler, ms?: number, ...rest: unknown[]) => number;
        w.setTimeout = (fn, ms = 0, ...rest) => original(fn, ms >= 100 && ms <= 1_200 ? ms * (w.__evRalenti ?? 1) : ms, ...rest);
    });
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    await cdp.send('Animation.enable');
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready.then(() => true));
    return { page, cdp, close: () => context.close() };
}

async function speed(page: Page, cdp: CDPSession, slow: boolean): Promise<void> {
    await cdp.send('Animation.setPlaybackRate', { playbackRate: slow ? 1 / SLOW : 1 });
    await page.evaluate((k) => { (window as unknown as { __evRalenti?: number }).__evRalenti = k; }, slow ? SLOW : 1);
}

/** Joue `act` au ralenti et assemble la bande d'images. */
async function strip(page: Page, cdp: CDPSession, name: string, act: () => Promise<unknown>): Promise<void> {
    const frames: Buffer[] = [];
    const grab = async (): Promise<void> => { frames.push(await page.screenshot({ type: 'jpeg', quality: 80, caret: 'hide', scale: 'css', animations: 'allow' })); };
    await grab();
    await speed(page, cdp, true);
    await act();
    const start = Date.now();
    for (const mark of MARKS) {
        await page.waitForTimeout(Math.max(0, start + mark * SLOW - Date.now()));
        await grab();
    }
    await speed(page, cdp, false);
    const width = 260;
    const small = await Promise.all(frames.map((f) => sharp(f).resize({ width }).jpeg({ quality: 82 }).toBuffer()));
    const height = (await sharp(small[0]).metadata()).height ?? 563;
    fs.mkdirSync(SHOTS, { recursive: true });
    await sharp({ create: { width: small.length * (width + 8) - 8, height, channels: 3, background: '#8a8a8a' } })
        .composite(small.map((input, i) => ({ input, left: i * (width + 8), top: 0 })))
        .jpeg({ quality: 82 })
        .toFile(path.join(SHOTS, `mouvement-${name}__390__clair.jpg`));
}

let superadmin = '';
test.beforeAll(async () => {
    superadmin = await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email);
    await openTablesService(SERVICE_USER, superadmin);
});
test.afterAll(async () => { await releaseTablesService(SERVICE_USER, superadmin); });

test('feuille : ouverture et fermeture des filtres d’Explorer', async ({ browser }, testInfo) => {
    test.setTimeout(90_000);
    const { page, cdp, close } = await open(browser, testInfo, '/explore');
    try {
        const filters = page.getByRole('button', { name: /^filtres/i });
        await expect(filters).toBeVisible();
        const dialog = page.getByRole('dialog');
        await expect(async () => {
            await filters.click();
            await expect(dialog).toBeVisible({ timeout: 2_000 });
        }).toPass({ timeout: 20_000 });
        await page.keyboard.press('Escape');
        await expect(dialog).toBeHidden();
        await page.waitForTimeout(400);
        await strip(page, cdp, 'feuille-ouverture', async () => { await filters.click(); await dialog.waitFor(); });
        await strip(page, cdp, 'feuille-fermeture', async () => { await page.keyboard.press('Escape'); await dialog.waitFor({ state: 'hidden' }); });
    } finally {
        await close();
    }
});

test('favori : ajout depuis la fiche d’un événement', async ({ browser }, testInfo) => {
    test.setTimeout(90_000);
    const { page, cdp, close } = await open(browser, testInfo, `/events/${readDemoIds().events.publie.id}`);
    try {
        await page.waitForLoadState('networkidle');
        const heart = page.locator('button[aria-pressed][aria-label^="Mettre en favori"], button[aria-pressed][aria-label^="Retirer"]').first();
        await expect(heart).toBeVisible();
        if ((await heart.getAttribute('aria-pressed')) === 'true') {
            await heart.click();
            await expect(heart).toHaveAttribute('aria-pressed', 'false');
            await page.waitForTimeout(5_000); // message refermé
        }
        await strip(page, cdp, 'favori', async () => { await heart.click(); await expect(heart).toHaveAttribute('aria-pressed', 'true'); });
        await heart.click();
        await expect(heart).toHaveAttribute('aria-pressed', 'false');
        await page.waitForTimeout(800);
    } finally {
        await close();
    }
});

test('transfert : envoi d’un billet (réponse simulée)', async ({ browser }, testInfo) => {
    test.setTimeout(90_000);
    const { page, cdp, close } = await open(browser, testInfo, '/tickets?tab=a-venir');
    try {
        await page.route(/\/api\/tickets\/[^/]+\/transfer$/, async (route) => {
            await route.fulfill({
                status: 200, contentType: 'application/json',
                body: JSON.stringify({ success: true, transfer: { ticket_number: 'EV-DEMO', recipient: '+221771234567', expires_at: new Date(Date.now() + 48 * 3_600_000).toISOString() } }),
            });
        });
        await page.getByRole('button', { name: /^transférer$/i }).first().click();
        const dialog = page.getByRole('dialog', { name: /transférer ce billet/i });
        await dialog.getByLabel(/numéro de téléphone du destinataire/i).fill('77 123 45 67');
        await dialog.getByRole('button', { name: /vérifier le numéro/i }).click();
        const send = dialog.getByRole('button', { name: /confirmer et envoyer/i });
        await expect(send).toBeVisible();
        await page.waitForTimeout(400);
        await strip(page, cdp, 'transfert', async () => { await send.click(); await dialog.getByText('Transfert lancé').first().waitFor(); });
    } finally {
        await close();
    }
});

test('réservation : table confirmée (réponse simulée)', async ({ browser }, testInfo) => {
    test.setTimeout(90_000);
    const { tables } = readDemoIds();
    const day = tables.reservations.attentePaiement.date;
    const { page, cdp, close } = await open(browser, testInfo, `/tables/${tables.restaurant.id}?date=${day}&time=20%3A00&guests=4`);
    try {
        await page.route('**/api/restaurants/reserve-table', async (route) => {
            await new Promise((r) => setTimeout(r, 1_500));
            await route.fulfill({
                status: 200, contentType: 'application/json',
                body: JSON.stringify({ success: true, reservation: { id: '00000000-0000-4000-8000-000000000001', venueName: tables.restaurant.name, guests: 4, date: day, time: '20:00', totalToPay: 0 } }),
            });
        });
        const book = page.locator('#reserver').getByRole('button', { name: /^réserver|^envoyer la demande/i }).last();
        await expect(book).toBeEnabled({ timeout: 20_000 });
        await book.scrollIntoViewIfNeeded();
        await page.waitForTimeout(400);
        await strip(page, cdp, 'reservation', async () => { await book.click(); await book.waitFor({ state: 'detached' }); });
    } finally {
        await close();
    }
});

test('paiement réussi : la fête de Mes billets, inchangée', async ({ browser }, testInfo) => {
    test.setTimeout(90_000);
    const { page, cdp, close } = await open(browser, testInfo, '/tickets?tab=a-venir');
    try {
        await page.getByRole('button', { name: /^transférer$/i }).first().waitFor();
        // Même adresse que le retour d'un paiement réussi ; minuteries et animations ralenties dès le chargement
        await page.addInitScript((k) => { (window as unknown as { __evRalenti?: number }).__evRalenti = k; }, SLOW);
        await strip(page, cdp, 'paiement-reussi', async () => {
            await page.goto('/tickets?tab=a-venir&fete=1');
            await page.locator('canvas[data-ev-joie]').waitFor({ state: 'attached', timeout: 15_000 }).catch(() => undefined);
        });
    } finally {
        await close();
    }
});

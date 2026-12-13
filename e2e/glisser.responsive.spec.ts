/**
 * Lot « Glisser pour payer » — la barre de paiement dans un vrai navigateur, sur le serveur construit (job « responsive »
 * de la CI : nom en « …responsive.spec.ts »). Rapport : docs/glisser-payer-rapport.md.
 *
 * Données propres au spec : trois événements publiés de la partenaire de démonstration « organisateur2 » (catégorie
 * « Tribune », 15 000 F, un par scénario : un paiement en attente bloque un second achat du même événement). Client de
 * démonstration, session ouverte par la phase de connexion : AUCUNE connexion de plus (la route de connexion limite les
 * essais par adresse, partagés par tout le job responsive : run 1018). Opérateur mémorisé effacé ; numéro payeur neuf à
 * chaque paiement, pour compter en base les paiements créés par le scénario.
 *
 *  C. 320 px clair et 1 440 px sombre : barre grisée puis prête, collée en bas de la fenêtre, contrôle responsive.
 *  A. 390 px, clair, animations normales : barre grisée tant que l'opérateur n'est pas choisi (raison écrite), un
 *     glissement complet sur la barre grisée ne fait rien ; puis demi-glissement → la poignée revient (ressort), rien ne
 *     part ; un appui seul ne paie pas ; DEUX glissements complets rapprochés et la touche Entrée pendant que le premier
 *     paiement est en route → UNE seule demande POST /api/checkout et UN seul paiement en base pour ce client.
 *  B. 390 px, sombre, animations réduites : trois flèches droites ne paient pas ; Entrée lance le paiement ; le service
 *     répond une erreur (simulée) → la poignée revient, message doux, on recommence par un glissement → paiement créé.
 * Captures : .e2e-captures/captures-responsive/glisser-<état>__<largeur>__<thème>.jpg (publiées sur ci-results).
 */
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import type { Browser, BrowserContext, Locator, Page, TestInfo } from '@playwright/test';
import { test, expect, openRoleContext, type ThemeKey } from './support/fixtures';
import { E2E_OUTPUT_DIR, readDemoIds } from './support/demo-ids';
import { createPublishedEvent, partnerPosterOf, serviceClient, unusedPhone, userIdByEmail } from './support/service';
import { acceptPaymentTerms } from './support/parcours';
import { runResponsiveChecks } from './support/responsive-checks';
import { FIXTURE_USERS } from '../tests/helpers/fixture-data';

test.describe.configure({ mode: 'serial' });

const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
const STAMP = randomUUID().slice(0, 6);
const CATEGORY = 'Tribune';
const events = { a: '', b: '', c: '' };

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
    // Corps de la fenêtre remonté en haut : le contrôle compte comme chevauchement un texte défilé sous l'en-tête de la
    // fenêtre (run 1019, 320 px, après les cases des conditions) ; la barre, collée en bas, reste en place
    const body = page.getByRole('dialog').locator('div.overflow-y-auto').first();
    if ((await body.count()) > 0) await body.evaluate((el) => { el.scrollTop = 0; });
    await page.evaluate(() => new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); }));
    const r = await runResponsiveChecks(page, { width, phone: width < 768 });
    expect(r.blocking, `${label} : défauts bloquants\n${r.blocking.join('\n')}`).toEqual([]);
}

/** Client de démonstration (session de la phase de connexion), thème et mouvement choisis, opérateur mémorisé effacé. */
async function clientContext(browser: Browser, testInfo: TestInfo, theme: ThemeKey, reducedMotion: 'reduce' | 'no-preference'): Promise<BrowserContext> {
    const context = await openRoleContext(browser, testInfo, 'client', theme, { reducedMotion });
    await context.addInitScript(() => {
        try { window.localStorage.removeItem('event-village:appareil:paiement'); } catch { /* document opaque */ }
    });
    context.on('page', (p) => { if (context.pages()[0] !== p) void p.close(); }); // page de paiement de l'opérateur (faux SamirPay)
    return context;
}

/** Numéro payeur neuf (9 chiffres) : les paiements du scénario se comptent en base sur ce numéro. */
async function freshPayer(): Promise<string> {
    return (await unusedPhone('77')).replace(/^\+221/, '');
}

function dakar(at: Date): { date: string; time: string } {
    const iso = at.toISOString();
    return { date: iso.slice(0, 10), time: `${iso.slice(11, 16)}:00` };
}

/** Fiche de l'événement, un billet « Tribune », « Acheter » : la fenêtre de paiement ouverte. */
async function openPayment(page: Page, eventId: string, payer: string): Promise<{ dialog: Locator; bar: Locator; handle: Locator }> {
    await page.goto(`/events/${eventId}`);
    await page.getByRole('button', { name: new RegExp(`ajouter un billet ${CATEGORY}`, 'i') }).click();
    await page.getByRole('button', { name: /^acheter/i }).first().click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    const bar = dialog.getByTestId('glisser-payer');
    // Lot UX-B : la barre contient aussi le bouton de secours « Confirmer le paiement », et le nom de la poignée devient
    // « Paiement en cours » quand elle est verrouillée — la classe du composant désigne la même poignée dans tous les états.
    const handle = bar.locator('button.ev-swipe-knob');
    await expect(handle).toBeVisible();
    await dialog.getByLabel(/numéro/i).fill(payer);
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

/** Total à payer du récapitulatif (« 15 750 F CFA », frais de service compris), espaces ramenées à « ». */
async function recapTotal(dialog: Locator): Promise<string> {
    const dd = dialog.locator('dt', { hasText: 'Total à payer' }).locator('xpath=following-sibling::dd');
    await expect(dd).toHaveText(/\d/);
    return (await dd.innerText()).replace(/\s+/g, ' ').trim();
}

async function paymentsOf(payer: string): Promise<number> {
    const { count, error } = await serviceClient().from('payments').select('id', { count: 'exact', head: true }).eq('payer_phone', payer);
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
    const poster = await partnerPosterOf(owner.userId);
    for (const key of ['a', 'b', 'c'] as const) {
        events[key] = await createPublishedEvent({
            partnerUserId: owner.userId, superadminId: superadmin, title: `Combat de la barre ${key.toUpperCase()} ${STAMP}`,
            description: 'Spec du lot « Glisser pour payer ». Données fictives.',
            startDate: s.date, startTime: s.time, endDate: e.date, endTime: e.time,
            location: 'Arène nationale', city: 'Dakar', capacity: 300, imageUrl: poster,
            categories: [{ name: CATEGORY, price: 15_000, total: 120, maxPerOrder: 6 }],
        });
    }
});

test('C. 320 px clair et 1 440 px sombre : barre collée en bas de la fenêtre, contrôle responsive', async ({ browser }, testInfo) => {
    test.setTimeout(180_000);
    const payer = await freshPayer();
    for (const v of [{ width: 320, height: 640, theme: 'clair' as const }, { width: 1440, height: 900, theme: 'sombre' as const }]) {
        const context = await clientContext(browser, testInfo, v.theme, 'reduce');
        try {
            const page = await context.newPage();
            await page.setViewportSize({ width: v.width, height: v.height });
            const { dialog, bar, handle } = await openPayment(page, events.c, payer);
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

test('A. 390 px clair : grisée sans opérateur, demi-geste sans effet, deux gestes rapprochés = un seul paiement', async ({ browser }, testInfo) => {
    test.setTimeout(180_000);
    const payer = await freshPayer();
    const context = await clientContext(browser, testInfo, 'clair', 'no-preference');
    try {
        const page = await context.newPage();
        await page.setViewportSize({ width: 390, height: 844 });
        const checkouts = countCheckouts(page);
        const { dialog, bar, handle } = await openPayment(page, events.a, payer);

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
        // Montant de la barre = total du récapitulatif, frais de service compris (15 750 F au run 1018)
        const total = await recapTotal(dialog);
        await expect(bar).toContainText('Glisser pour payer');
        expect((await bar.innerText()).replace(/\s+/g, ' ')).toContain(total);
        const spoken = `Payer ${total.replace(/ F CFA$/, '')} francs avec Wave`;
        expect((await handle.getAttribute('aria-label'))?.replace(/\s+/g, ' ')).toBe(spoken);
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
        expect(await paymentsOf(payer), 'un seul paiement en base pour ce payeur').toBe(1);
    } finally {
        await context.close();
    }
});

test('B. 390 px sombre, animations réduites : clavier, échec puis nouvel essai', async ({ browser }, testInfo) => {
    test.setTimeout(180_000);
    const payer = await freshPayer();
    const context = await clientContext(browser, testInfo, 'sombre', 'reduce');
    try {
        const page = await context.newPage();
        await page.setViewportSize({ width: 390, height: 844 });
        const checkouts = countCheckouts(page);
        const { dialog, bar, handle } = await openPayment(page, events.b, payer);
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
        expect(await paymentsOf(payer), 'paiement créé au nouvel essai').toBe(1);
    } finally {
        await context.close();
    }
});

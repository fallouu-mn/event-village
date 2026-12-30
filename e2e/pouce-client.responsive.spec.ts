/**
 * Lot « Pouce », côté client — nouvelle place de chaque action, au téléphone (390 px) et sur ordinateur (1 440 px) : une action
 * principale dans une barre à portée du pouce, jamais cachée par le clavier, qui ne cache jamais la fin de la page ; le reste
 * sous « Plus », « Filtres », « Filtrer » ou « Autres moyens ». Aucune écriture en base (l'envoi du code est simulé).
 *
 * Panier et « Inviter à sa table » : e2e/lot12b.responsive.spec.ts et e2e/lot11cb.responsive.spec.ts (ils créent leurs données).
 * Captures : .e2e-captures/captures-responsive/pouce-client-*.jpg, en clair et en sombre.
 */
import fs from 'node:fs';
import path from 'node:path';
import type { Locator, Page } from '@playwright/test';
import { test, expect, type ThemeKey } from './support/fixtures';
import { E2E_OUTPUT_DIR, readDemoIds } from './support/demo-ids';
import { expectAboveKeyboard, expectEndReadable, moreRow, openMore } from './support/pouce';
import { runResponsiveChecks } from './support/responsive-checks';
import { keepHomeOutOfServicesWindow } from './support/services-switch';

const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
const PHONE = { width: 390, height: 844 };
const DESKTOP = { width: 1440, height: 900 };
const SIZES = [PHONE, DESKTOP];
const THEMES: ReadonlyArray<{ key: ThemeKey; colorScheme: 'light' | 'dark' }> = [
    { key: 'clair', colorScheme: 'light' },
    { key: 'sombre', colorScheme: 'dark' },
];

async function settle(page: Page): Promise<void> {
    await page.evaluate(() => document.fonts.ready.then(() => true));
    await page.waitForTimeout(400); // fin des entrées (300 ms au plus)
}

async function shot(page: Page, name: string, width: number, theme: ThemeKey): Promise<void> {
    await settle(page);
    fs.mkdirSync(SHOTS, { recursive: true });
    await page.screenshot({ path: path.join(SHOTS, `pouce-client-${name}__${width}__${theme}.jpg`), type: 'jpeg', quality: 80, caret: 'hide', scale: 'css' });
}

async function noBlocking(page: Page, width: number, what: string): Promise<void> {
    const r = await runResponsiveChecks(page, { width, phone: width <= 390 });
    expect(r.blocking, `${what} (${width} px) : défauts bloquants\n${r.blocking.join('\n')}`).toEqual([]);
}

/** Action dans la moitié basse de l'écran, sans défiler, 48 px et plus. */
async function expectThumb(page: Page, action: Locator, what: string): Promise<void> {
    await expect(action, `${what} : affichée`).toBeVisible({ timeout: 30_000 });
    await settle(page);
    const b = await action.boundingBox();
    const height = page.viewportSize()?.height ?? 0;
    expect(b, `${what} : a une place à l'écran`).not.toBeNull();
    if (!b) return;
    expect(b.y, `${what} : moitié basse de l'écran`).toBeGreaterThanOrEqual(height / 2);
    expect(b.y + b.height, `${what} : visible sans défiler`).toBeLessThanOrEqual(height);
    expect(b.height, `${what} : 48 px et plus`).toBeGreaterThanOrEqual(48);
}

/** Barre fixe du téléphone : seule en bas, entière à 320 px, et la page se lit jusqu'au bout au-dessus d'elle. */
async function expectBar(page: Page, bar: Locator, what: string): Promise<void> {
    await expectThumb(page, bar.locator('a, button').filter({ visible: true }).last(), what);
    await expect(page.getByRole('navigation', { name: 'Navigation rapide' }), `${what} : une seule barre en bas`).toBeHidden();
    await page.setViewportSize({ width: 320, height: 640 });
    await settle(page);
    const edges = await bar.locator('a, button').evaluateAll((els) => els.map((e) => e.getBoundingClientRect()).filter((r) => r.width > 0).map((r) => [r.left, r.right]));
    for (const [left, right] of edges) {
        expect(left, `${what} : bord gauche à 320 px`).toBeGreaterThanOrEqual(15);
        expect(right, `${what} : bord droit à 320 px`).toBeLessThanOrEqual(305);
    }
    await page.setViewportSize(PHONE);
    await expectEndReadable(page, bar, what);
}

for (const theme of THEMES) {
    test.describe(`pouce client · ${theme.key} · client`, () => {
        test.use({ colorScheme: theme.colorScheme, evTheme: theme.key, evRole: 'client' });

        test('points 1 et 2 — Mes billets : QR d’abord, « Transférer » et « Plus » ; « À venir » et « Passés »', async ({ page, servicesLock }) => {
            test.setTimeout(180_000);
            await servicesLock.enter('autres');
            for (const size of SIZES) {
                await page.setViewportSize(size);
                await page.goto('/tickets');
                const card = page.getByRole('article', { name: /^Billet pour / }).first();
                const transfer = card.getByRole('button', { name: /^transférer$/i });
                await expect(transfer).toBeVisible({ timeout: 30_000 });
                // Le QR est dans le bouton « Agrandir » : c'est lui qu'un lecteur d'écran (et ce test) nomme
                const code = card.getByRole('button', { name: /^agrandir le qr/i });
                await expect(code, 'QR affiché').toBeVisible({ timeout: 30_000 });
                const [qr, button] = [await code.boundingBox(), await transfer.boundingBox()];
                expect(qr && button && qr.y < button.y, 'le QR reste avant les actions').toBeTruthy();
                expect(button?.height ?? 0, '« Transférer » : 48 px et plus').toBeGreaterThanOrEqual(48);
                // Sous le QR : deux boutons, pas sept
                await expect(card.getByRole('button', { name: /agenda|whatsapp|pdf|partager/i }).filter({ visible: true }), 'les autres actions sont rangées').toHaveCount(0);
                const sheet = await openMore(page, { within: card });
                for (const row of [/whatsapp/i, /^partager le lien/i, /^télécharger le billet en pdf/i, /^ajouter à mon agenda/i, /^ajouter à google agenda/i, /^comment marche le transfert/i]) {
                    await expect(moreRow(sheet, row)).toBeVisible();
                }
                await noBlocking(page, size.width, 'billet, « Plus » ouvert');
                await shot(page, 'billet-plus', size.width, theme.key);
                await page.keyboard.press('Escape');
                await expect(sheet).toBeHidden();

                const tabs = page.getByRole('tab');
                await expect(tabs.nth(0)).toHaveText(/^À venir/);
                await expect(tabs.nth(1)).toHaveText(/^Passés/);
                await expect(page.getByRole('tab', { name: /^(tous|historique)/i })).toHaveCount(0);
                await tabs.nth(1).click();
                await expect(page).toHaveURL(/tab=historique/);
                await expect(page.getByRole('article', { name: /^Billet pour / }).first()).toBeVisible();
                await shot(page, 'billets-passes', size.width, theme.key);
            }
            // L'ancienne adresse « Tous », dans des messages déjà envoyés, ouvre « À venir »
            await page.goto('/tickets?tab=tous');
            await expect(page.getByRole('tab', { name: /^à venir/i }), 'ancienne adresse « Tous »').toHaveAttribute('aria-selected', 'true');
        });

        test('Mes billets — un billet attend d’être accepté : la page reste sur « À venir », le QR reste affiché, la pastille le dit', async ({ page, servicesLock }) => {
            test.setTimeout(120_000);
            await servicesLock.enter('autres');
            for (const size of SIZES) {
                await page.setViewportSize(size);
                await page.goto('/tickets');
                const upcoming = page.getByRole('tab', { name: /^à venir/i });
                const received = page.getByRole('tab', { name: /^billets reçus : \d+ à accepter$/i });
                const code = page.getByRole('article', { name: /^Billet pour / }).first().getByRole('button', { name: /^agrandir le qr/i });
                await expect(code, 'QR affiché').toBeVisible({ timeout: 30_000 });
                // La réponse « un billet attend » est arrivée : c'est là que la page changeait d'onglet
                await expect(received, 'pastille lue avec ses mots').toBeVisible({ timeout: 30_000 });
                await expect(page.locator('[data-ev-recus-annonce]'), 'annonce aux lecteurs d’écran').toHaveText(/^\d+ billets? reçus? à accepter dans l’onglet « Billets reçus »\.$/);
                await page.waitForTimeout(2_000);
                await expect(upcoming, 'onglet inchangé').toHaveAttribute('aria-selected', 'true');
                await expect(received).toHaveAttribute('aria-selected', 'false');
                await expect(code, 'le QR reste affiché').toBeVisible();
                expect(new URL(page.url()).searchParams.get('tab'), 'adresse inchangée').toBeNull();
                await noBlocking(page, size.width, 'mes billets, un billet attend');
                await shot(page, 'billet-en-attente', size.width, theme.key);
                // Pastille entière et non cachée, jusqu'au plus petit téléphone (la flèche de défilement couvre 32 px à droite)
                if (size === PHONE) {
                    for (const width of [390, 360, 320]) {
                        await page.setViewportSize({ width, height: 740 });
                        await settle(page);
                        const badge = await received.locator('[data-ev-attente]').boundingBox();
                        expect(badge, `pastille à ${width} px`).not.toBeNull();
                        expect((badge?.x ?? width) + (badge?.width ?? 0), `pastille entière à ${width} px`).toBeLessThanOrEqual(width - 32);
                    }
                    await page.setViewportSize(size);
                }
                // Toucher l'onglet mène au billet, et l'annonce se tait
                await received.click();
                await expect(received).toHaveAttribute('aria-selected', 'true');
                await expect(page.getByRole('button', { name: /^accepter le billet$/i }).first()).toBeVisible();
                await expect(page.locator('[data-ev-recus-annonce]')).toHaveText('');
            }
        });

        test('point 3 — salles et tables : recherche d’Explorer, filtres dans une feuille, nombre sur le bouton', async ({ page, servicesLock }) => {
            test.setTimeout(240_000);
            await servicesLock.enter('services');
            await keepHomeOutOfServicesWindow(page);
            const ids = readDemoIds();
            for (const size of SIZES) {
                await page.setViewportSize(size);

                await page.goto('/halls');
                await expect(page.getByRole('heading', { level: 3, name: ids.halls.validee.name, exact: true })).toBeVisible({ timeout: 30_000 });
                const filters = page.getByRole('button', { name: /^filtres/i });
                await expect(filters).toHaveAccessibleName(/^filtres$/i);
                // Le premier résultat se voit sans défiler (avant : six champs au-dessus)
                await expect(page.getByRole('link').filter({ has: page.getByRole('heading', { level: 3 }) }).first().or(page.getByRole('heading', { level: 3 }).first()).first()).toBeInViewport();
                await filters.click();
                let sheet = page.getByRole('dialog', { name: 'Filtres' });
                await expect(sheet).toBeVisible();
                await sheet.getByLabel(/^nombre d’invités/i).fill('1');
                await noBlocking(page, size.width, 'salles, filtres ouverts');
                await shot(page, 'salles-filtres', size.width, theme.key);
                if (size === PHONE) await expectThumb(page, sheet.getByRole('button', { name: /^voir les résultats$/i }), 'Voir les résultats');
                await sheet.getByRole('button', { name: /^voir les résultats$/i }).click();
                await expect(sheet).toBeHidden();
                await expect(filters).toHaveAccessibleName(/^filtres\s*1 actif$/i, { timeout: 30_000 });
                await expect(page.getByRole('heading', { level: 3, name: ids.halls.validee.name, exact: true })).toBeVisible();
                // Frappe : la liste suit sans bouton « Rechercher », le filtre est gardé
                await page.getByRole('searchbox').or(page.getByRole('textbox', { name: /nom de la salle/i })).first().fill('zzzz-introuvable');
                await expect(page.getByRole('heading', { level: 3, name: ids.halls.validee.name, exact: true })).toBeHidden({ timeout: 30_000 });
                await expect(filters).toHaveAccessibleName(/1 actif$/i);
                await filters.click();
                sheet = page.getByRole('dialog', { name: 'Filtres' });
                await sheet.getByRole('button', { name: /^tout effacer$/i }).click();
                await expect(page).toHaveURL(/\/halls$/, { timeout: 30_000 });
                await expect(filters).toHaveAccessibleName(/^filtres$/i);
                await expect(page.getByRole('heading', { level: 3, name: ids.halls.validee.name, exact: true })).toBeVisible({ timeout: 30_000 });
                await shot(page, 'salles', size.width, theme.key);

                await page.goto('/tables');
                await expect(page.getByRole('heading', { level: 3, name: ids.tables.restaurant.name, exact: true })).toBeVisible({ timeout: 30_000 });
                await shot(page, 'tables', size.width, theme.key);
                // La puce du moment ouvre la même feuille, sur le jour
                await page.getByRole('button', { name: /^aujourd’hui · \d+ personnes?$/i }).click();
                sheet = page.getByRole('dialog', { name: 'Filtres' });
                await expect(sheet).toBeVisible();
                await sheet.getByLabel(/^personnes/i).fill('4');
                await noBlocking(page, size.width, 'tables, filtres ouverts');
                await shot(page, 'tables-filtres', size.width, theme.key);
                await sheet.getByRole('button', { name: /^voir les résultats$/i }).click();
                await expect(page.getByRole('button', { name: /· 4 personnes$/i })).toBeVisible({ timeout: 30_000 });
                await expect(page.getByRole('button', { name: /^filtres\s*1 actif$/i })).toBeVisible();
            }
        });

        test('point 4 — réserver une salle, une table, payer ce qui reste : barre avec le montant et le bouton', async ({ page, servicesLock }) => {
            test.setTimeout(300_000);
            await servicesLock.enter('services');
            await keepHomeOutOfServicesWindow(page);
            const ids = readDemoIds();
            const pending = ids.tables.reservations.attentePaiement;
            for (const size of SIZES) {
                await page.setViewportSize(size);

                // Table : le bouton mène à l'heure tant qu'elle manque, puis réserve
                await page.goto(`/tables/${ids.tables.restaurant.id}?date=${pending.date}&guests=4`);
                const tableBar = page.getByRole('region', { name: 'Réservation de la table' });
                await expect(page.getByRole('heading', { level: 2, name: /^réserver une table$/i })).toBeVisible({ timeout: 30_000 });
                if (size === PHONE) {
                    await expectBar(page, tableBar, 'réserver une table, sans heure');
                    await tableBar.getByRole('button', { name: /^choisir l’heure$/i }).click();
                    await expect(page.getByRole('heading', { level: 3, name: /à quelle heure \?$/i })).toBeInViewport();
                }
                await page.goto(`/tables/${ids.tables.restaurant.id}?date=${pending.date}&time=20%3A00&guests=4`);
                await expect(page.getByText(/^total à payer$/i).first()).toBeVisible({ timeout: 30_000 });
                if (size === PHONE) {
                    await expectBar(page, tableBar, 'réserver une table');
                    await expect(tableBar.getByRole('button', { name: /^réserver et payer$/i })).toBeEnabled({ timeout: 30_000 });
                    await expect(tableBar).toContainText(/\d\s?F\sCFA/);
                } else {
                    await expect(tableBar).toBeHidden();
                    await expect(page.locator('#reserver').getByRole('button', { name: /^réserver et payer l’acompte$/i })).toBeVisible();
                }
                await noBlocking(page, size.width, 'réserver une table');
                await shot(page, 'reserver-table', size.width, theme.key);

                // Salle
                await page.goto(`/halls/${ids.halls.validee.id}`);
                const hallBar = page.getByRole('region', { name: 'Réservation de la salle' });
                await expect(page.getByRole('heading', { level: 1, name: ids.halls.validee.name })).toBeVisible({ timeout: 30_000 });
                if (size === PHONE) {
                    await expectBar(page, hallBar, 'réserver une salle');
                    await expect(hallBar).toContainText(/F\sCFA par (jour|heure)/);
                    await hallBar.getByRole('button', { name: /^choisir une date$/i }).click();
                    await expect(page.locator('#reserver-date')).toBeInViewport();
                } else {
                    await expect(hallBar).toBeHidden();
                    await expect(page.locator('#reserver').getByRole('button', { name: /^réserver et payer/i })).toBeVisible();
                }
                await noBlocking(page, size.width, 'réserver une salle');
                await shot(page, 'reserver-salle', size.width, theme.key);

                // Ce qui reste à payer : réservation de salle, réservation de table
                for (const [what, url] of [['salle', `/halls/reservations/${ids.halls.reservation.id}`], ['table', `/tables/reservations/${pending.id}`]] as const) {
                    await page.goto(url);
                    const pay = page.getByRole('region', { name: /^paiement de/i });
                    const button = page.getByRole('button', { name: /^payer/i }).filter({ visible: true });
                    await expect(button.first()).toBeVisible({ timeout: 30_000 });
                    if (size === PHONE) {
                        const main = pay.getByRole('button');
                        await expect(main, `${what} : un bouton dans la barre`).toHaveCount(1);
                        const label = (await main.innerText()).trim();
                        await expect(button.filter({ hasText: label }), `${what} : « ${label} » une seule fois à l'écran`).toHaveCount(1);
                        await expectBar(page, pay, `payer, réservation de ${what}`);
                        await expect(pay).toContainText(/\d\s?F\sCFA/);
                    } else {
                        await expect(pay).toBeHidden();
                    }
                    await noBlocking(page, size.width, `payer, réservation de ${what}`);
                    await shot(page, `payer-${what}`, size.width, theme.key);
                }
            }
        });

        test('point 5 — profil : barre dès qu’il y a quelque chose à enregistrer, au-dessus du clavier', async ({ page, servicesLock }) => {
            test.setTimeout(120_000);
            await servicesLock.enter('autres');
            for (const size of SIZES) {
                await page.setViewportSize(size);
                const save = page.getByRole('button', { name: /^enregistrer le profil$/i });
                const nav = page.getByRole('navigation', { name: 'Navigation rapide' });
                const first = page.getByLabel(/^prénom/i);
                // Le formulaire ne bouge pas quand la synthèse « Votre année » arrive au-dessus de lui (squelette à sa hauteur)
                let answer: () => void = () => {};
                const held = new Promise<void>((r) => { answer = r; });
                await page.route('**/api/account/activity', async (route) => { await held; await route.continue(); });
                await page.goto('/profile');
                await expect(first).toBeVisible({ timeout: 30_000 });
                await settle(page);
                const place = (await first.boundingBox())?.y ?? 0;
                answer();
                await expect(page.getByRole('heading', { name: /^votre année/i })).toBeVisible({ timeout: 30_000 });
                await settle(page);
                expect(Math.abs(((await first.boundingBox())?.y ?? 9_999) - place), 'le formulaire ne bouge pas').toBeLessThanOrEqual(2);
                await page.unroute('**/api/account/activity');
                await expect(save).toBeVisible({ timeout: 30_000 });
                if (size === PHONE) await expect(nav, 'rien à enregistrer : la barre du bas reste').toBeVisible();
                const before = await first.inputValue();
                await first.fill(`${before} Essai`);
                await expect(save).toBeInViewport({ ratio: 1 });
                await settle(page);
                const [field, action] = [await first.boundingBox(), await save.boundingBox()];
                expect((field?.y ?? 9_999) + (field?.height ?? 0), 'le champ modifié reste au-dessus du bouton').toBeLessThanOrEqual(action?.y ?? 0);
                expect(field?.y ?? 0, 'le champ modifié reste à l’écran').toBeGreaterThanOrEqual(60);
                if (size === PHONE) {
                    const bar = page.locator('[data-ev-barre]');
                    await expectBar(page, bar, 'enregistrer le profil');
                    await first.focus();
                    await expectAboveKeyboard(page, save, first, 'enregistrer le profil');
                }
                await noBlocking(page, size.width, 'profil modifié');
                await shot(page, 'profil', size.width, theme.key);
                await page.getByRole('button', { name: /^annuler$/i }).click();
                await expect(first).toHaveValue(before);
                if (size === PHONE) await expect(nav).toBeVisible();
            }
        });

        test('point 6 — fiche événement : un seul « Acheter », dans la barre au téléphone, dans le panneau sur ordinateur', async ({ page, servicesLock }) => {
            test.setTimeout(120_000);
            await servicesLock.enter('autres');
            for (const size of SIZES) {
                await page.setViewportSize(size);
                await page.goto(`/events/${readDemoIds().events.ceSoir.id}`);
                await page.getByRole('button', { name: /^ajouter un billet standard/i }).first().click({ timeout: 30_000 });
                const buy = page.getByRole('button', { name: /^acheter/i }).filter({ visible: true });
                await expect(buy).toHaveCount(1);
                const bar = page.getByRole('region', { name: 'Achat des billets' });
                if (size === PHONE) {
                    await expect(bar.getByRole('button', { name: /^acheter \(1\)$/i })).toBeVisible();
                    await expectBar(page, bar, 'acheter');
                } else {
                    await expect(bar).toBeHidden();
                    await expect(buy).toHaveAccessibleName(/^acheter 1 billet \(/i);
                }
                await noBlocking(page, size.width, 'fiche événement, un billet choisi');
                await shot(page, 'acheter', size.width, theme.key);
            }
        });

        test('30/12/2026 — fiche événement : le prix de la barre tient sur une ligne, de 320 à 768 px', async ({ page, servicesLock }) => {
            test.setTimeout(120_000);
            await servicesLock.enter('autres');
            await page.setViewportSize({ width: 320, height: 640 });
            await page.goto(`/events/${readDemoIds().events.ceSoir.id}`);
            const bar = page.getByRole('region', { name: 'Achat des billets' });
            await expect(bar.getByRole('button', { name: 'Choisir mes billets' })).toBeVisible({ timeout: 30_000 });
            for (const width of [320, 360, 390, 768]) {
                await page.setViewportSize({ width, height: 640 });
                await settle(page);
                const lines = await bar.locator('p').filter({ hasText: /F\sCFA/ }).evaluateAll((els) => els.map((el) => {
                    const range = document.createRange();
                    range.selectNodeContents(el);
                    return new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size;
                }));
                expect(lines, `prix sur une ligne à ${width} px`).toEqual([1]);
                await noBlocking(page, width, 'fiche événement, prix de la barre');
                await shot(page, 'barre-prix', width, theme.key);
            }
        });

        test('point 8 — parrainage : quatre exemples, un seul geste', async ({ page, servicesLock }) => {
            test.setTimeout(120_000);
            await servicesLock.enter('autres');
            for (const size of SIZES) {
                await page.setViewportSize(size);
                await page.goto('/wallet');
                const simulator = page.locator('[data-simulateur]');
                await expect(simulator).toBeVisible({ timeout: 30_000 });
                await expect(simulator.getByRole('button')).toHaveCount(4);
                const amount = simulator.locator('strong');
                const before = await amount.innerText();
                await simulator.getByRole('button', { name: /^concert/i }).click();
                await expect(simulator).toContainText(/vend 500 billets à 5\s000\sF\sCFA/);
                expect(await amount.innerText(), 'le gain change').not.toBe(before);
                await simulator.scrollIntoViewIfNeeded();
                await noBlocking(page, size.width, 'parrainage');
                await shot(page, 'parrainage', size.width, theme.key);
            }
        });

        test('point 9 — notifications : « Filtrer » et « Tout marquer comme lu » discret', async ({ page, servicesLock }) => {
            test.setTimeout(120_000);
            await servicesLock.enter('autres');
            for (const size of SIZES) {
                await page.setViewportSize(size);
                await page.goto('/notifications');
                const filter = page.getByRole('button', { name: /^filtrer : toutes$/i });
                await expect(filter).toBeVisible({ timeout: 30_000 });
                await expect(page.getByRole('tab')).toHaveCount(0);
                await expect(page.locator('[aria-busy="true"]')).toHaveCount(0, { timeout: 30_000 });
                await filter.click();
                const sheet = page.getByRole('dialog', { name: 'Filtrer mes notifications' });
                await expect(sheet.getByRole('button', { name: /^toutes$/i })).toHaveAttribute('aria-current', 'true');
                for (const row of [/^non lues/i, /^événements$/i, /^billets$/i, /^paiements et remboursements$/i, /^réservations et commandes$/i, /^compte$/i, /^alertes$/i, /^informations$/i]) {
                    await expect(sheet.getByRole('button', { name: row })).toHaveCount(1);
                }
                if (size === DESKTOP) {
                    await settle(page); // fin de l'ouverture
                    const [menu, button] = [await sheet.boundingBox(), await filter.boundingBox()];
                    expect(Math.abs((menu?.x ?? 0) - (button?.x ?? 9_999)), 'le menu s’ouvre sous « Filtrer »').toBeLessThanOrEqual(2);
                }
                await noBlocking(page, size.width, 'notifications, filtre ouvert');
                await shot(page, 'notifications-filtrer', size.width, theme.key);
                await sheet.getByRole('button', { name: /^billets$/i }).click();
                await expect(sheet).toBeHidden();
                await expect(page.getByRole('button', { name: /^filtrer : billets$/i })).toBeVisible();
                await expect(page).toHaveURL(/tab=ticket/);
                // Adresse d'avant : même filtre
                await page.goto('/notifications?tab=non-lues');
                await expect(page.getByRole('button', { name: /^filtrer : non lues$/i })).toBeVisible({ timeout: 30_000 });
            }
        });
    });

    test.describe(`pouce client · ${theme.key} · visiteur`, () => {
        test.use({ colorScheme: theme.colorScheme, evTheme: theme.key, evRole: 'anonyme' });

        test('point 5 — inscription : bouton toujours visible, clavier ouvert compris ; ce qui manque est dit sous le champ', async ({ page, servicesLock }) => {
            test.setTimeout(120_000);
            await servicesLock.enter('autres');
            await page.route(/\/api\/auth\/register\/start$/, (route) => route.fulfill({
                status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true, phone: '+221771234567', resend_after: 60 }),
            }));
            for (const size of SIZES) {
                await page.setViewportSize(size);
                await page.goto('/register');
                const phone = page.getByLabel(/^numéro de téléphone/i);
                const send = page.getByRole('button', { name: /^recevoir le code par sms$/i });
                await expect(phone).toBeVisible({ timeout: 30_000 });
                const bar = page.locator('[data-ev-barre]');
                if (size === PHONE) {
                    await expectBar(page, bar, 'recevoir le code');
                    await phone.focus();
                    await expectAboveKeyboard(page, send, phone, 'recevoir le code');
                }
                await phone.fill('77 123 45 67');
                await shot(page, 'inscription-numero', size.width, theme.key);
                await send.click();
                await expect(page.getByText(/^code reçu par sms$/i)).toBeVisible({ timeout: 30_000 });
                const create = page.getByRole('button', { name: /^créer mon compte$/i });
                if (size === PHONE) await expectBar(page, bar, 'créer mon compte');
                // Rien n'est grisé : le bouton dit ce qui manque et y mène
                await create.click();
                await expect(page.getByText('Saisissez le code à 6 chiffres reçu par SMS.')).toBeInViewport();
                await page.locator('#inscription-code input').first().click();
                await page.keyboard.type('123456');
                await create.click();
                await expect(page.getByText('Le prénom doit contenir au moins 2 caractères')).toBeInViewport();
                await expect(page.getByText('Acceptez les conditions générales pour créer votre compte.')).toBeVisible();
                const password = page.getByLabel(/^mot de passe/i).first();
                if (size === PHONE) {
                    await password.focus();
                    await expectAboveKeyboard(page, create, password, 'créer mon compte');
                }
                await noBlocking(page, size.width, 'inscription, étape 2');
                await shot(page, 'inscription-profil', size.width, theme.key);
            }
        });
    });
}

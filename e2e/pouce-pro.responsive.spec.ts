/**
 * Lot « Pouce » (partenaires, équipe et administration) — nouvelle place de chaque action, au téléphone (390 px) et sur
 * ordinateur (1 440 px) : action principale dans la moitié basse de l'écran au téléphone, dans la page sur ordinateur ; le
 * reste sous « Plus » ou « Gérer » ; sections repliées ; formulaires longs enregistrés sans défiler ; caméra prête en un
 * geste. Aucune écriture : les menus et les fenêtres sont ouverts puis refermés.
 *
 * Commandes du restaurant et zones de livraison : e2e/lot12c.responsive.spec.ts (elles ont besoin de son établissement).
 * Captures (téléphone, menus ouverts) : .e2e-captures/captures-responsive/pouce-*.jpg ; les écrans eux-mêmes sont capturés à
 * 360, 768 et 1 440 px, en clair et en sombre, par e2e/responsive.spec.ts.
 */
import fs from 'node:fs';
import path from 'node:path';
import type { Locator, Page } from '@playwright/test';
import { test, expect, type ThemeKey } from './support/fixtures';
import { E2E_OUTPUT_DIR, readDemoIds } from './support/demo-ids';
import { installFakeCamera } from './support/fake-camera';
import { expectPilotage, expectScanMode, moreRow, openMore, openPilotage } from './support/pouce';
import { runResponsiveChecks } from './support/responsive-checks';
import { keepHomeOutOfServicesWindow } from './support/services-switch';

const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
const PHONE = { width: 390, height: 844 };
const DESKTOP = { width: 1440, height: 900 };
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
    await page.screenshot({ path: path.join(SHOTS, `pouce-${name}__${width}__${theme}.jpg`), type: 'jpeg', quality: 80, caret: 'hide', scale: 'css' });
}

/** À portée du pouce : sans défiler, dans la moitié basse de l'écran, 48 px de haut et plus. */
async function expectThumb(page: Page, action: Locator, what: string): Promise<void> {
    await expect(action, `${what} : affichée`).toBeVisible({ timeout: 30_000 });
    await settle(page);
    const box = await action.boundingBox();
    const height = page.viewportSize()?.height ?? 0;
    expect(box, `${what} : a une place à l'écran`).not.toBeNull();
    const b = box as NonNullable<typeof box>;
    expect(b.y, `${what} : moitié basse de l'écran`).toBeGreaterThanOrEqual(height / 2);
    expect(b.y + b.height, `${what} : visible sans défiler`).toBeLessThanOrEqual(height);
    expect(b.height, `${what} : 48 px et plus`).toBeGreaterThanOrEqual(48);
}

/** Petit téléphone (320 px) : chaque bouton de la barre fixe reste entier dans l'écran, marge comprise. */
async function expectBarFits(page: Page, bar: Locator, what: string): Promise<void> {
    await page.setViewportSize({ width: 320, height: 640 });
    const edges = await bar.locator('a, button').evaluateAll((els) => els.map((e) => e.getBoundingClientRect()).filter((r) => r.width > 0).map((r) => ({ left: r.left, right: r.right })));
    expect(edges.length, `${what} : barre remplie`).toBeGreaterThan(0);
    for (const e of edges) {
        expect(e.left, `${what} : bord gauche à 320 px`).toBeGreaterThanOrEqual(15);
        expect(e.right, `${what} : bord droit à 320 px`).toBeLessThanOrEqual(305);
    }
    await page.setViewportSize(PHONE);
}

/** Une seule barre fixe à la fois : la barre d'actions remplace « Navigation rapide ». */
async function expectOneBar(page: Page, what: string): Promise<void> {
    await expect(page.getByRole('navigation', { name: 'Navigation rapide' }), `${what} : « Navigation rapide » effacée`).toBeHidden();
}

async function closeSheet(page: Page, sheet: Locator): Promise<void> {
    await page.keyboard.press('Escape');
    await expect(sheet).toBeHidden();
}

async function noBlocking(page: Page, width: number, what: string): Promise<void> {
    const r = await runResponsiveChecks(page, { width, phone: width <= 390 });
    expect(r.blocking, `${what} (${width} px) : défauts bloquants\n${r.blocking.join('\n')}`).toEqual([]);
}

for (const theme of THEMES) {
    const phoneOnly = theme.key === 'sombre';
    const sizes = phoneOnly ? [PHONE] : [PHONE, DESKTOP];

    test.describe(`pouce · ${theme.key} · organisatrice`, () => {
        test.use({ colorScheme: theme.colorScheme, evTheme: theme.key, evRole: 'organisateur' });

        test('points 1 et 4 — Mes événements : « Créer » en bas, une action par carte, le reste sous « Plus »', async ({ page, servicesLock }) => {
            test.setTimeout(180_000);
            await servicesLock.enter('autres');
            const ev = readDemoIds().events.publie;
            for (const size of sizes) {
                await page.setViewportSize(size);
                await page.goto('/partner/events');
                await expect(page.getByRole('heading', { level: 1, name: 'Mes événements' })).toBeVisible({ timeout: 30_000 });
                const create = page.locator('[data-ev-flottant] a');
                if (size === PHONE) {
                    await expectThumb(page, create, 'Créer un événement');
                    await expect(create).toHaveAttribute('href', '/partner/events/new');
                } else {
                    await expect(create).toBeHidden();
                    await expect(page.getByRole('link', { name: 'Créer un événement', exact: true })).toBeInViewport();
                }
                const card = page.getByRole('article', { name: ev.title, exact: true }).first();
                await expect(card).toBeVisible({ timeout: 30_000 });
                // Une action principale et « Plus », rien d'autre
                const buttons = card.locator('a[class*="min-h-12"], button').filter({ visible: true });
                await expect(buttons, 'une action principale et « Plus »').toHaveCount(2);
                const sheet = await openMore(page, { within: card });
                await expect(moreRow(sheet, /^modifier$/i)).toBeVisible();
                await expect(moreRow(sheet, /^annuler l[’']événement$/i)).toBeVisible();
                await noBlocking(page, size.width, 'carte, menu ouvert');
                await shot(page, 'evenement-plus', size.width, theme.key);
                await closeSheet(page, sheet);
            }
        });

        test('point 1 — fiche d’un événement : barre basse, cinq onglets, anciennes adresses gardées', async ({ page, servicesLock }) => {
            test.setTimeout(180_000);
            await servicesLock.enter('autres');
            const { publie, ceSoir } = readDemoIds().events;
            for (const size of sizes) {
                await page.setViewportSize(size);
                await page.goto(`/partner/events/${publie.id}`);
                await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible({ timeout: 30_000 });
                await expect(page.getByRole('tab')).toHaveText([/^Aperçu/, /^Ventes/, /^Invitations/, /^Entrées/, /^Caisse/]);
                const bar = page.getByRole('region', { name: 'Actions de l’événement' });
                const scope = size === PHONE ? bar : page.locator('main, body').first();
                if (size === PHONE) {
                    await expectThumb(page, bar.locator('a, button').first(), 'action principale de la fiche');
                    await expectOneBar(page, 'fiche d’un événement');
                    await expectBarFits(page, bar, 'fiche d’un événement');
                } else {
                    await expect(bar).toBeHidden();
                }
                const sheet = await openMore(page, { within: scope });
                await expect(moreRow(sheet, /^annuler l[’']événement$/i)).toBeVisible();
                await noBlocking(page, size.width, 'fiche, menu ouvert');
                await shot(page, 'fiche-plus', size.width, theme.key);
                await closeSheet(page, sheet);

                for (const tab of ['infos', 'ventes', 'invitations', 'entrees', 'equipe', 'caisse', 'cloture'] as const) {
                    await page.goto(`/partner/events/${ceSoir.id}?tab=${tab}`);
                    await expectPilotage(page, tab);
                }
                await openPilotage(page, 'apercu');
            }
        });

        test('point 4 — Équipe : « Inviter » en bas au téléphone, en tête sur ordinateur', async ({ page, servicesLock }) => {
            test.setTimeout(120_000);
            await servicesLock.enter('autres');
            for (const size of sizes) {
                await page.setViewportSize(size);
                await page.goto('/partner/team');
                const invite = page.getByRole('button', { name: /^inviter un contrôleur$/i });
                if (size === PHONE) await expectThumb(page, invite, 'Inviter un contrôleur');
                else await expect(invite).toBeInViewport({ timeout: 30_000 });
                const sheet = await openMore(page);
                await expect(moreRow(sheet, /^retirer de l’équipe$/i)).toBeVisible();
                await noBlocking(page, size.width, 'équipe, menu ouvert');
                await shot(page, 'equipe-plus', size.width, theme.key);
                await closeSheet(page, sheet);
            }
        });

        test('point 3 — salles, planning des tables, réservations : action suivante et « Plus »', async ({ page, servicesLock }) => {
            test.setTimeout(240_000);
            await servicesLock.enter('services');
            await keepHomeOutOfServicesWindow(page);
            const ids = readDemoIds();
            for (const size of sizes) {
                await page.setViewportSize(size);

                await page.goto('/partner/halls');
                const addHall = page.getByRole('link', { name: /^ajouter une salle$/i });
                if (size === PHONE) await expectThumb(page, addHall, 'Ajouter une salle');
                else await expect(addHall).toBeInViewport({ timeout: 30_000 });
                let sheet = await openMore(page, { about: ids.halls.validee.name });
                await expect(moreRow(sheet, /^supprimer$/i)).toBeVisible();
                await noBlocking(page, size.width, 'salles, menu ouvert');
                await shot(page, 'salles-plus', size.width, theme.key);
                await closeSheet(page, sheet);

                await page.goto(`/partner/halls/${ids.halls.validee.id}`);
                const hallBar = page.getByRole('region', { name: 'Actions de la salle' });
                if (size === PHONE) {
                    await expectThumb(page, hallBar.locator('a, button').first(), 'action principale de la salle');
                    await expectOneBar(page, 'fiche d’une salle');
                    await expectBarFits(page, hallBar, 'fiche d’une salle');
                } else {
                    await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible({ timeout: 30_000 });
                    await expect(hallBar).toBeHidden();
                }

                await page.goto(`/partner/halls/reservations/${ids.halls.reservation.id}`);
                const bookingBar = page.getByRole('region', { name: 'Actions de la réservation' });
                if (size === PHONE) {
                    await expectThumb(page, bookingBar.locator('a, button').first(), 'action principale de la réservation de salle');
                    await expectBarFits(page, bookingBar, 'réservation d’une salle');
                } else {
                    await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible({ timeout: 30_000 });
                    await expect(bookingBar).toBeHidden();
                }

                await page.goto('/partner/tables');
                const addVenue = page.getByRole('link', { name: /^ajouter un établissement$/i });
                if (size === PHONE) await expectThumb(page, addVenue, 'Ajouter un établissement');
                else await expect(addVenue).toBeInViewport({ timeout: 30_000 });
                sheet = await openMore(page, { about: ids.tables.restaurant.name });
                await expect(moreRow(sheet, /^plan de salle$/i)).toBeVisible();
                await closeSheet(page, sheet);

                // Planning : « Accepter » et « Refuser » sur la demande, le reste sous « Plus »
                await page.goto(`/partner/tables/${ids.tables.jardin.id}`);
                const request = page.locator('[id^="demande-"]').first();
                await expect(request.getByRole('button', { name: /^accepter$/i })).toBeVisible({ timeout: 30_000 });
                await expect(request.getByRole('button', { name: /^refuser$/i })).toBeVisible();
                sheet = await openMore(page, { within: request });
                await expect(moreRow(sheet, /^détail de la demande$/i)).toBeVisible();
                await noBlocking(page, size.width, 'planning, menu ouvert');
                await shot(page, 'planning-plus', size.width, theme.key);
                await closeSheet(page, sheet);

                await page.goto(`/partner/tables/reservations/${ids.tables.reservations.demande.id}`);
                const answer = page.getByRole('region', { name: 'Actions de la réservation' });
                if (size === PHONE) {
                    await expectThumb(page, answer.getByRole('button', { name: /^accepter/i }), 'Accepter la demande');
                    await expectOneBar(page, 'détail d’une demande');
                    await expectBarFits(page, answer, 'détail d’une demande');
                } else {
                    await expect(page.getByRole('button', { name: /^accepter/i }).filter({ visible: true }).first()).toBeInViewport({ timeout: 30_000 });
                    await expect(answer).toBeHidden();
                }
            }
        });

        test('point 6 — formulaires longs : « Enregistrer » toujours à l’écran', async ({ page, servicesLock }) => {
            test.setTimeout(240_000);
            await servicesLock.enter('services');
            await keepHomeOutOfServicesWindow(page);
            const ids = readDemoIds();
            const forms = [
                { what: 'profil', url: '/partner/profile' },
                { what: 'page publique', url: '/partner/page-publique' },
                { what: 'salle', url: `/partner/halls/${ids.halls.validee.id}/edit` },
                { what: 'nouvelle salle', url: '/partner/halls/new' },
                { what: 'établissement', url: `/partner/tables/edition/${ids.tables.restaurant.id}` },
                { what: 'nouvel établissement', url: '/partner/tables/edition/nouveau' },
            ];
            for (const size of sizes) {
                await page.setViewportSize(size);
                for (const form of forms) {
                    await page.goto(form.url);
                    const bar = page.getByRole('region', { name: 'Enregistrement' });
                    const save = bar.getByRole('button').last();
                    if (size === PHONE) {
                        await expectThumb(page, save, `${form.what} : enregistrer`);
                        await expectOneBar(page, form.what);
                        await expectBarFits(page, bar, form.what);
                    } else {
                        await expect(save, `${form.what} : enregistrer sans défiler`).toBeInViewport({ ratio: 1, timeout: 30_000 });
                    }
                    // Encore là au milieu du formulaire
                    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight / 2));
                    await expect(save, `${form.what} : enregistrer au milieu du formulaire`).toBeInViewport({ ratio: 1 });
                }
            }
        });
    });

    test.describe(`pouce · ${theme.key} · contrôleur`, () => {
        test.use({ colorScheme: theme.colorScheme, evTheme: theme.key, evRole: 'controleur' });

        test('point 5 — scanner : un geste, la caméra prête prend l’écran, le reste sous « Plus »', async ({ page, context, servicesLock }) => {
            test.setTimeout(180_000);
            await servicesLock.enter('autres');
            await context.addInitScript(installFakeCamera, { mode: 'barcode-detector' as const });
            for (const size of sizes) {
                await page.setViewportSize(size);
                await page.goto('/controller/scanner');
                // Premier passage : « Commencer le contrôle » ; ensuite, le contrôle en cours est repris (« Reprendre »)
                const start = page.getByRole('button', { name: /^commencer le contr[ôo]le$/i });
                const startOrResume = start.or(page.getByRole('button', { name: /^reprendre le contr[ôo]le$/i }));
                await expect(startOrResume).toBeVisible({ timeout: 30_000 });
                if (size === PHONE) await expectThumb(page, start, 'Commencer le contrôle');
                // UN SEUL geste : la caméra lit
                await startOrResume.click();
                await expectScanMode(page, 'camera', 'contrôleur');
                await page.waitForFunction(() => Array.from(document.querySelectorAll('video')).some((v) => v.readyState >= 2 && !v.paused), null, { timeout: 30_000 });
                const box = await page.locator('video').first().evaluate((v) => {
                    // Cadre visible de la caméra (la vidéo déborde de son cadre arrondi)
                    let el: HTMLElement | null = v as HTMLElement;
                    while (el && getComputedStyle(el).overflow === 'visible') el = el.parentElement;
                    const r = (el ?? (v as HTMLElement)).getBoundingClientRect();
                    return { width: r.width, height: r.height, bottom: r.bottom };
                });
                if (size === PHONE) {
                    expect(box.height, 'la caméra prend plus de la moitié de l’écran').toBeGreaterThanOrEqual(PHONE.height / 2);
                    expect(box.width, 'la caméra prend la largeur du téléphone').toBeGreaterThanOrEqual(PHONE.width - 40);
                    await expectThumb(page, page.getByRole('button', { name: /^saisie manuelle$/i }), 'Saisie manuelle');
                    expect(await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight), 'caméra et actions sans défiler').toBeLessThanOrEqual(1);
                }
                const sheet = await openMore(page);
                for (const row of [/^liste des invités/i, /^guichet/i, /^caisse/i, /^changer d’événement$/i, /^se déconnecter$/i]) {
                    await expect(moreRow(sheet, row)).toBeVisible();
                }
                await noBlocking(page, size.width, 'scanner, menu ouvert');
                await shot(page, 'scanner-plus', size.width, theme.key);
                await closeSheet(page, sheet);
                await expectScanMode(page, 'camera', 'après « Plus »');
            }
        });
    });

    test.describe(`pouce · ${theme.key} · administration`, () => {
        test.use({ colorScheme: theme.colorScheme, evTheme: theme.key, evRole: 'fumee-superadmin' });

        test('point 8 — comptes, abonnements, mises en avant, à la une : « Gérer » par ligne, sections repliées', async ({ page, servicesLock }) => {
            test.setTimeout(240_000);
            await servicesLock.enter('autres');
            await page.route(/\/api\/admin\/a-la-une(\?.*)?$/, (route) => (route.request().method() === 'GET'
                ? route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(A_LA_UNE) })
                : route.continue()));
            for (const size of sizes) {
                await page.setViewportSize(size);

                // Comptes : un menu par compte, « Créer un compte » à portée du pouce
                await page.goto('/admin/users');
                const create = page.getByRole('button', { name: /^créer un compte$/i });
                if (size === PHONE) await expectThumb(page, create, 'Créer un compte');
                else await expect(create).toBeInViewport({ timeout: 30_000 });
                await expect(page.getByRole('button', { name: /^gérer\s*: /i }).first()).toBeVisible({ timeout: 30_000 });
                await expect(page.getByRole('button', { name: /^(suspendre|réactiver|supprimer|changer le rôle|changer le numéro|permissions)$/i }).filter({ visible: true }), 'aucune de ces actions hors du menu').toHaveCount(0);
                let sheet = await openMore(page, { label: 'Gérer' });
                await noBlocking(page, size.width, 'comptes, menu ouvert');
                await shot(page, 'comptes-gerer', size.width, theme.key);
                await closeSheet(page, sheet);

                // Abonnements : les offres d'abord, le reste replié
                await page.goto('/admin/abonnements');
                await expect(page.getByRole('button', { name: /^modifier$/i }).first()).toBeVisible({ timeout: 30_000 });
                await expectFolded(page, ['Pour une fiche précise', 'Fins proches et récentes', 'Abonnement obligatoire', 'Essai gratuit', 'Page publique des offres', 'Modifications des offres', 'Périodes offertes']);
                await page.locator('summary').filter({ hasText: 'Essai gratuit' }).click();
                await expect(page.locator('details[open] summary').filter({ hasText: 'Essai gratuit' })).toBeVisible();
                await noBlocking(page, size.width, 'abonnements, section ouverte');

                // Mise en avant : « Gérer » par forfait
                await page.goto('/admin/mise-en-avant');
                sheet = await openMore(page, { label: 'Gérer' });
                await expect(moreRow(sheet, /^modifier ce forfait$/i)).toBeVisible();
                await expect(moreRow(sheet, /^retirer ce forfait$/i)).toBeVisible();
                await noBlocking(page, size.width, 'mise en avant, menu ouvert');
                await shot(page, 'forfait-gerer', size.width, theme.key);
                await closeSheet(page, sheet);
                await expectFolded(page, ['En cours et à venir', 'Offrir une mise en avant', 'Emplacements payants', 'Planning des 30 prochains jours', 'Journal']);

                // À la une : l'ordre reste à l'écran, les dates et le retrait sous « Gérer »
                await page.goto('/admin/a-la-une');
                if (size === PHONE) await expectThumb(page, page.getByRole('button', { name: /^ajouter un événement$/i }), 'Ajouter un événement à la une');
                sheet = await openMore(page, { label: 'Gérer', about: A_LA_UNE.active[0].title });
                await expect(moreRow(sheet, /^dates d’affichage$/i)).toBeVisible();
                await expect(moreRow(sheet, /^retirer de la une$/i)).toBeVisible();
                await noBlocking(page, size.width, 'à la une, menu ouvert');
                await shot(page, 'a-la-une-gerer', size.width, theme.key);
                await closeSheet(page, sheet);
                await expectFolded(page, ['Suivi']);
            }
        });
    });
}

/** Sections repliées à l'arrivée : leur titre se lit, leur contenu attend un toucher. */
async function expectFolded(page: Page, titles: string[]): Promise<void> {
    for (const title of titles) {
        const fold = page.locator('details').filter({ has: page.locator('summary').getByRole('heading', { name: title, exact: true }) });
        await expect(fold, `section « ${title} »`).toHaveCount(1, { timeout: 30_000 });
        await expect(fold, `section « ${title} » repliée`).not.toHaveAttribute('open', '');
    }
}

/** Deux événements à la une (réponse imposée : la démonstration n'en met aucun). */
const day = (n: number): string => new Date(Date.now() + n * 86_400_000).toISOString().slice(0, 10);
const featured = (n: number, title: string, city: string) => ({
    id: `00000000-0000-4000-8000-0000000000a${n}`, event_id: `00000000-0000-4000-8000-0000000000b${n}`, sort_order: n, label: 'A_LA_UNE',
    starts_at: null, ends_at: null, reason: 'Temps fort de la saison', created_at: `${day(-1)}T10:00:00.000Z`, created_by_name: 'Équipe Event Village',
    title, slug: null, start_date: day(5 + n), start_time: '20:00:00', city, image_url: null, event_status: 'PUBLIE', event_end_at: `${day(6 + n)}T02:00:00.000Z`, display_state: 'LIVE',
});
const A_LA_UNE = { active: [featured(1, 'Nuit du Sabar', 'Dakar'), featured(2, 'Festival des pirogues', 'Saint-Louis')], history: [], journal: [] };

/**
 * Lot « Catégories gérées par le super-admin » — le parcours complet, dans le navigateur, sur l'application construite :
 *  1. le super-administrateur crée « Sport » avec sa photo (recadrée et allégée, vue en direct en clair et en sombre), après
 *     son mot de passe et son code ;
 *  2. l'organisatrice trouve « Sport » dans le formulaire, crée son événement et l'envoie ; l'administration le valide ; elle
 *     le publie ;
 *  3. le rond « Sport » est sur l'accueil (photo, voile, icône) et mène à Explorer déjà filtré ; « Sport » est dans les puces
 *     d'Explorer et dans les raccourcis de la recherche ;
 *  4. ordre : au clavier puis en glissant, l'accueil suit ;
 *  5. suppression refusée tant qu'un événement l'utilise ; masquée à la place : le rond, la puce et le choix du formulaire
 *     disparaissent, la fiche de l'événement reste.
 * Contrôles responsive (320 à 1 440 px) de la liste et de la fenêtre de saisie ; captures clair et sombre dans
 * .e2e-captures/captures-responsive/categories-<vue>__<largeur>__<thème>.jpg.
 */
import fs from 'node:fs';
import path from 'node:path';
import type { Browser, BrowserContext, Locator, Page, TestInfo } from '@playwright/test';
import sharp from 'sharp';
import { test, expect, openAnonymousContext, openRoleContext, type ThemeKey } from './support/fixtures';
import { E2E_OUTPUT_DIR } from './support/demo-ids';
import { actionWithConfirm, cardOf, dakarParts, escapeRe, fillOtp, smsCode, smsSeen } from './support/parcours';
import { posterHtml, POSTER_SIZE } from './support/poster';
import { runResponsiveChecks } from './support/responsive-checks';
import { agePasswordConfirmations, serviceClient, userIdByEmail } from './support/service';
import { FIXTURE_USERS, TEST_PASSWORD } from '../tests/helpers/fixture-data';

test.describe.configure({ mode: 'serial' });

const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
const TITLE = `Grand tournoi de lutte ${new Date().toISOString().slice(11, 19).replace(/:/g, '.')}`;
const PHONE = { width: 390, height: 844 };
const SCREEN = { width: 1440, height: 900 };

async function shot(page: Page, name: string, theme: ThemeKey, fullPage = false): Promise<void> {
    await page.evaluate(() => document.fonts.ready.then(() => true));
    await page.waitForTimeout(350);
    fs.mkdirSync(SHOTS, { recursive: true });
    await page.screenshot({ path: path.join(SHOTS, `categories-${name}__${page.viewportSize()!.width}__${theme}.jpg`), type: 'jpeg', quality: 82, caret: 'hide', scale: 'css', fullPage });
}

/** Photo de 1 600 × 1 000 px, sujet décentré : le serveur la recadre sur le sujet. */
function sportPhoto(): Promise<Buffer> {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000">
        <defs><radialGradient id="b" cx="38%" cy="32%"><stop offset="0" stop-color="#FFF7ED"/><stop offset="1" stop-color="#D6A77A"/></radialGradient></defs>
        <rect width="1600" height="1000" fill="#2F6B3A"/>
        ${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 200}" width="100" height="1000" fill="#37793F"/>`).join('')}
        <path d="M0 720H1600" stroke="#E7F3E4" stroke-width="14"/>
        <circle cx="1080" cy="520" r="250" fill="url(#b)"/>
        <path d="M1080 400l112 82-43 132h-138l-43-132z" fill="#1C1917"/>
        <path d="M1080 400V270M1192 482l124-40M1149 614l77 106M1011 614l-77 106M968 482l-124-40" stroke="#1C1917" stroke-width="16" fill="none"/>
    </svg>`;
    return sharp(Buffer.from(svg)).jpeg({ quality: 92 }).toBuffer();
}

/** Mot de passe, puis code administrateur si le serveur le demande encore (moins de 10 minutes : il ne le demande pas). */
async function confirmIdentity(page: Page, done: Locator): Promise<void> {
    const phone = FIXTURE_USERS.SUPERADMIN.phone;
    const password = page.getByRole('dialog', { name: /confirmez votre mot de passe/i });
    const code = page.getByRole('dialog', { name: /^code administrateur$/i });
    await expect(password.or(code).or(done).first()).toBeVisible({ timeout: 30_000 });
    if (await password.isVisible()) {
        await password.getByLabel(/^mot de passe/i).fill(TEST_PASSWORD);
        await password.getByRole('button', { name: /^continuer$/i }).click();
        await expect(password).toBeHidden({ timeout: 15_000 });
    }
    await expect(code.or(done).first()).toBeVisible({ timeout: 30_000 });
    if (await code.isVisible()) {
        const seen = await smsSeen(phone);
        await code.getByRole('button', { name: /recevoir le code par sms/i }).click();
        await fillOtp(page, await smsCode(phone, seen, 'catégories'));
        await code.getByRole('button', { name: /valider le code/i }).click();
        await expect(code).toBeHidden({ timeout: 15_000 });
    }
    await expect(done).toBeVisible({ timeout: 30_000 });
}

/** Accueil lu jusqu'à l'état attendu : la page est en cache, invalidée à chaque changement (20 s au plus, jamais 60). */
async function homeUntil(page: Page, ready: () => Promise<boolean>, what: string): Promise<void> {
    await expect.poll(async () => {
        await page.goto('/', { waitUntil: 'load' });
        return ready();
    }, { message: what, timeout: 20_000, intervals: [500, 1_500, 3_000] }).toBe(true);
}

const ronds = (page: Page): Locator => page.locator('section[aria-labelledby="categories-titre"] a.ev-rond-lien');
const names = (page: Page): Promise<string[]> => ronds(page).locator('.ev-rond-nom').allTextContents();

/**
 * Contrôles d'une largeur, animations d'entrée finies. Une fenêtre de saisie se mesure sur un écran très haut (tall) : elle
 * montre alors tout son contenu, jusqu'au dernier champ, au lieu d'en laisser une partie défiler sous son pied.
 */
async function noResponsiveFault(page: Page, where: string, tall = false): Promise<void> {
    const size = page.viewportSize()!;
    const width = size.width;
    if (tall) await page.setViewportSize({ width, height: 2600 });
    await page.evaluate(() => Promise.all(document.getAnimations().filter((a) => a.effect?.getComputedTiming().iterations !== Infinity).map((a) => a.finished.catch(() => undefined))).then(() => true));
    const checks = await runResponsiveChecks(page, { width, phone: width < 640 });
    if (tall) await page.setViewportSize(size);
    expect(checks.blocking, `${where} à ${width} px\n${checks.blocking.join('\n')}`).toEqual([]);
}

test('« Sport » : créée avec sa photo, choisie par l’organisatrice, en rond sur l’accueil ; ordre, suppression refusée, masquée', async ({ browser }, testInfo) => {
    test.setTimeout(15 * 60_000);
    const contexts: BrowserContext[] = [];
    const open = async (b: Browser, t: TestInfo, role: 'fumee-superadmin' | 'fumee-organisateur' | null, theme: ThemeKey, viewport: { width: number; height: number }): Promise<Page> => {
        const context = role ? await openRoleContext(b, t, role, theme, { viewport }) : await openAnonymousContext(b, t, theme, { viewport });
        contexts.push(context);
        return context.newPage();
    };
    try {
        await agePasswordConfirmations(await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email));
        const admin = await open(browser, testInfo, 'fumee-superadmin', 'clair', SCREEN);
        const visitor = await open(browser, testInfo, null, 'clair', SCREEN);
        const row = admin.getByRole('button', { name: /^Modifier Sport\b/ });

        await test.step('0. avant : les catégories d’aujourd’hui, aucune « Sport »', async () => {
            await visitor.goto('/');
            expect(await names(visitor)).not.toContain('Sport');
            await admin.goto('/admin/categories');
            await expect(admin.getByRole('button', { name: /^Modifier Concerts & Musique\b/ })).toBeVisible({ timeout: 30_000 });
            await expect(admin.locator('ol li .ev-rond')).toHaveCount(4);
            expect(await admin.locator('ol li .ev-rond').evaluateAll((els) => els.map((el) => [(el as HTMLElement).offsetWidth, (el as HTMLElement).offsetHeight])), 'ronds entiers').toEqual(Array(4).fill([68, 68]));
            for (const width of [320, 390, 768, 1440]) {
                await admin.setViewportSize({ width, height: 900 });
                await noResponsiveFault(admin, 'liste des catégories');
            }
            await shot(admin, 'liste-avant', 'clair');
        });

        await test.step('1. le super-administrateur crée « Sport » avec sa photo', async () => {
            await admin.getByRole('button', { name: /^nouvelle catégorie$/i }).click();
            const dialog = admin.getByRole('dialog', { name: /nouvelle catégorie/i });
            await dialog.getByRole('textbox', { name: /^nom(?! court)/i }).fill('Sport');
            await expect(dialog.getByRole('textbox', { name: /^nom court/i }), 'nom court proposé').toHaveValue('Sport');
            await dialog.getByRole('radio', { name: 'Trophée', exact: true }).click();
            await dialog.getByRole('radio', { name: 'Vert', exact: true }).click();
            const preview = dialog.getByRole('img', { name: /aperçu du rond/i });
            const live = preview.locator('.ev-cat-vivant');
            await expect(live.locator('[data-ton="vert"]'), 'icône sur couleur, en clair et en sombre').toHaveCount(2);
            await shot(admin, 'saisie-sans-photo', 'clair');

            const prepared = admin.waitForResponse((r) => r.url().endsWith('/api/admin/categories/photo'));
            await dialog.locator('input[type="file"]').setInputFiles({ name: 'sport.jpg', mimeType: 'image/jpeg', buffer: await sportPhoto() });
            const reply = (await (await prepared).json()) as { photo?: string };
            const meta = await sharp(Buffer.from(String(reply.photo).split(',')[1], 'base64')).metadata();
            expect([meta.format, meta.width, meta.height]).toEqual(['webp', 400, 400]);
            expect(Buffer.from(String(reply.photo).split(',')[1], 'base64').length, 'photo de 40 Ko au plus').toBeLessThanOrEqual(40 * 1024);
            await expect(live.locator('img.ev-rond-photo'), 'photo dans l’aperçu, en clair et en sombre').toHaveCount(2);
            for (const viewport of [{ width: 320, height: 640 }, PHONE, { width: 768, height: 1024 }, SCREEN]) {
                await admin.setViewportSize(viewport);
                await noResponsiveFault(admin, 'fenêtre de saisie', true);
                if (viewport.width === 390 || viewport.width === 1440) await shot(admin, 'saisie-avec-photo', 'clair');
            }
            await dialog.getByRole('button', { name: /^créer la catégorie$/i }).click();
            await confirmIdentity(admin, row);
            await expect(dialog).toBeHidden();
            await expect(admin.getByText('Sur l’accueil dès le premier événement publié')).toBeVisible();
            await visitor.goto('/');
            expect(await names(visitor), 'aucun rond tant qu’aucun événement n’est publié').not.toContain('Sport');
        });

        const partner = await open(browser, testInfo, 'fumee-organisateur', 'clair', SCREEN);
        await test.step('2. l’organisatrice la choisit aussitôt, crée l’événement et l’envoie', async () => {
            const start = new Date(Date.now() + 3 * 86_400_000);
            start.setUTCHours(17, 0, 0, 0);
            const s = dakarParts(start);
            const e = dakarParts(new Date(start.getTime() + 4 * 3_600_000));
            await partner.goto('/partner/events/new');
            await partner.getByLabel(/^titre/i).fill(TITLE);
            await partner.getByRole('radio', { name: 'Sport', exact: true }).click();
            await shot(partner, 'formulaire', 'clair');
            await partner.getByLabel(/^description/i).fill('Les meilleurs lutteurs de la saison, au stade, de l’ouverture au dernier combat.');
            await partner.getByLabel(/date de début/i).fill(s.date);
            await partner.getByLabel(/heure de début/i).fill(s.time);
            await partner.getByLabel(/date de fin/i).fill(e.date);
            await partner.getByLabel(/heure de fin/i).fill(e.time);
            await partner.getByLabel(/^lieu/i).fill('Arène nationale');
            await partner.getByLabel(/^ville/i).selectOption({ label: 'Dakar' });
            await partner.getByLabel(/jauge/i).fill('100');
            const posterPage = await partner.context().newPage();
            await posterPage.setViewportSize(POSTER_SIZE);
            await posterPage.setContent(posterHtml({
                title: 'Grand tournoi', kicker: 'Lutte', dateLabel: s.date, venue: 'Arène nationale', city: 'Dakar', organizer: 'Organisateur de test', palette: 'savane', motif: 'bandes',
            }));
            const poster = await posterPage.screenshot({ type: 'png' });
            await posterPage.close();
            const upload = partner.waitForResponse((r) => r.url().includes('/api/partner/upload') && r.request().method() === 'POST');
            await partner.getByLabel(/affiche/i).setInputFiles({ name: 'affiche.png', mimeType: 'image/png', buffer: poster });
            expect((await upload).ok(), 'affiche déposée').toBe(true);
            const next = async (heading: RegExp): Promise<void> => {
                for (let i = 0; i < 6 && !(await partner.getByRole('heading', { name: heading }).isVisible()); i++) {
                    await partner.getByRole('button', { name: /^suivant/i }).click();
                }
                await expect(partner.getByRole('heading', { name: heading })).toBeVisible();
            };
            await next(/accès et informations pratiques/i);
            await partner.getByRole('region', { name: 'Carte du lieu' }).click();
            await expect(partner.getByText(/^Position choisie/)).toBeVisible();
            await next(/billetterie/i);
            await partner.getByRole('button', { name: /ajouter une catégorie/i }).click();
            await partner.getByLabel(/nom de la catégorie/i).fill('Gradins');
            await partner.getByLabel(/^prix/i).fill('3000');
            await partner.getByLabel(/quantité|quota|nombre de places/i).fill('50');
            await next(/^vérifier avant d.envoyer$/i);
            await partner.getByRole('button', { name: /^enregistrer le brouillon$/i }).click();
            await partner.waitForURL(/\/partner\/events(\?|$)/);
            await actionWithConfirm(partner, cardOf(partner, TITLE, /^soumettre/i), /^soumettre/i);
        });

        await test.step('2 bis. validée puis publiée', async () => {
            const review = await admin.context().newPage();
            await review.goto('/admin/events?status=EN_ATTENTE');
            await review.getByRole('link', { name: new RegExp(escapeRe(TITLE)) }).click();
            await review.waitForURL(/\/admin\/events\/[0-9a-f-]{36}/);
            await expect(review.locator('main').getByText('Sport', { exact: true }).first(), 'libellé lu dans la table').toBeVisible();
            await actionWithConfirm(review, review.locator('main'), /^valider/i);
            await expect(review.getByText(/^validé$/i).first()).toBeVisible();
            await review.close();
            await partner.goto('/partner/events');
            await actionWithConfirm(partner, cardOf(partner, TITLE, /^publier/i), /^publier/i);
        });

        const { data: ev } = await serviceClient().from('events').select('id, category, status').eq('title', TITLE).single();
        expect([ev?.category, ev?.status]).toEqual(['SPORT', 'PUBLIE']);

        await test.step('3. le rond « Sport » est sur l’accueil, dans Explorer et dans la recherche', async () => {
            await homeUntil(visitor, async () => (await names(visitor)).includes('Sport'), 'rond « Sport » sur l’accueil');
            const rond = ronds(visitor).filter({ hasText: 'Sport' });
            await expect(rond.locator('.ev-rond-nombre')).toHaveText('1 événement');
            await expect(rond.locator('img.ev-rond-photo')).toHaveCount(1);
            await expect(rond.locator('.ev-rond-voile svg')).toBeVisible();
            await rond.scrollIntoViewIfNeeded();
            await expect.poll(() => rond.locator('img').evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0), { message: 'photo chargée' }).toBe(true);
            expect(new Set(await names(visitor)).size, 'aucun rond en double').toBe(await ronds(visitor).count());
            for (const [theme, viewport] of [['clair', SCREEN], ['sombre', SCREEN], ['clair', PHONE], ['sombre', PHONE]] as const) {
                const page = await open(browser, testInfo, null, theme, viewport);
                await page.goto('/', { waitUntil: 'load' });
                const section = page.locator('section[aria-labelledby="categories-titre"]');
                await section.scrollIntoViewIfNeeded();
                await page.waitForLoadState('networkidle').catch(() => undefined);
                await noResponsiveFault(page, 'accueil');
                await section.scrollIntoViewIfNeeded();
                await shot(page, 'accueil', theme);
            }
            await rond.click();
            await visitor.waitForURL(/\/explore\?categorie=SPORT/);
            await expect(visitor.getByRole('link', { name: new RegExp(escapeRe(TITLE)) }).first()).toBeVisible();
            const chips = visitor.getByRole('group', { name: 'Catégorie', exact: true });
            await expect(chips.getByRole('button', { name: 'Sport', exact: true })).toHaveAttribute('aria-pressed', 'true');
            await shot(visitor, 'explorer', 'clair');
            await visitor.goto('/');
            await visitor.waitForLoadState('networkidle').catch(() => undefined);
            await visitor.locator('header [data-ev-search]').filter({ visible: true }).first().click();
            const shortcut = visitor.locator('section[aria-labelledby="recherche-categories-titre"]').getByRole('link', { name: 'Sport', exact: true });
            await expect(shortcut).toBeVisible({ timeout: 15_000 });
            await expect(shortcut).toHaveAttribute('href', '/explore?categorie=SPORT');
        });

        await test.step('4. ordre : au clavier, puis en glissant', async () => {
            const order = (): Promise<string[]> => admin.locator('ol li button .text-base').evaluateAll((els) => els.map((el) => (el.textContent ?? '').replace('Modifier ', '')));
            await admin.setViewportSize(SCREEN);
            await admin.reload();
            await expect(row).toBeVisible({ timeout: 30_000 });
            expect((await order()).at(-1)).toBe('Sport');
            const saved = admin.getByText('Ordre enregistré');
            const grip = admin.getByRole('button', { name: /^Déplacer Sport/ });
            await grip.focus();
            await admin.keyboard.press('ArrowUp');
            await confirmIdentity(admin, saved);
            expect((await order()).at(-2)).toBe('Sport');
            await expect(grip, 'le focus suit la ligne').toBeFocused();

            const from = (await grip.boundingBox())!;
            const first = (await admin.getByRole('button', { name: /^Déplacer Concerts/ }).boundingBox())!;
            await admin.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
            await admin.mouse.down();
            await admin.mouse.move(from.x + from.width / 2, from.y - 60, { steps: 6 });
            await shot(admin, 'glisser', 'clair');
            await admin.mouse.move(from.x + from.width / 2, first.y - 10, { steps: 10 });
            const posted = admin.waitForResponse((r) => r.url().endsWith('/api/admin/categories/ordre'));
            await admin.mouse.up();
            expect((await posted).status()).toBe(200);
            expect((await order())[0]).toBe('Sport');
            await homeUntil(visitor, async () => (await names(visitor))[0] === 'Sport', '« Sport » premier rond de l’accueil');
            await shot(admin, 'liste', 'clair', true);
            const dark = await open(browser, testInfo, 'fumee-superadmin', 'sombre', PHONE);
            await dark.goto('/admin/categories');
            await expect(dark.getByRole('button', { name: /^Modifier Sport\b/ })).toBeVisible({ timeout: 30_000 });
            await shot(dark, 'liste', 'sombre', true);
            await dark.getByRole('button', { name: /^Modifier Sport\b/ }).click();
            await expect(dark.getByRole('dialog', { name: /modifier « sport »/i })).toBeVisible();
            await noResponsiveFault(dark, 'fenêtre de modification, en sombre', true);
            await shot(dark, 'modifier', 'sombre');
        });

        await test.step('5. suppression refusée, « Sport » masquée à la place', async () => {
            await row.click();
            const dialog = admin.getByRole('dialog', { name: /modifier « sport »/i });
            await expect(dialog.getByText('Utilisée par 1 événement.')).toBeVisible();
            const writes: string[] = [];
            admin.on('request', (r) => { if (r.url().includes('/api/admin/categories/') && r.method() !== 'GET') writes.push(`${r.method()} ${r.url()}`); });
            await dialog.getByRole('button', { name: /^supprimer$/i }).click();
            const refusal = admin.getByRole('alertdialog').or(admin.getByRole('dialog', { name: /suppression impossible/i })).last();
            await expect(refusal).toContainText('Suppression impossible');
            await shot(admin, 'suppression-refusee', 'clair');
            expect(writes, 'ouvrir le refus n’enregistre rien').toEqual([]);
            await expect(dialog.getByRole('button', { name: /^enregistrer$/i, includeHidden: true })).toBeVisible();
            await refusal.getByRole('button', { name: /^masquer plutôt$/i }).click();
            await confirmIdentity(admin, admin.getByText('Masquée', { exact: true }));
            await homeUntil(visitor, async () => !(await names(visitor)).includes('Sport'), 'rond « Sport » retiré de l’accueil');
            await visitor.goto('/explore');
            await expect(visitor.getByRole('group', { name: 'Catégorie', exact: true }).getByRole('button', { name: 'Sport', exact: true })).toHaveCount(0);
            await visitor.goto(`/events/${ev!.id}`);
            await expect(visitor.getByRole('heading', { level: 1 })).toContainText(TITLE);
            await partner.goto('/partner/events/new');
            await expect(partner.getByRole('radio', { name: /^concerts/i })).toBeVisible();
            await expect(partner.getByRole('radio', { name: 'Sport', exact: true })).toHaveCount(0);
        });
    } finally {
        for (const c of contexts) await c.close();
    }
});

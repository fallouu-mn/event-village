/**
 * Accueil v3 (maquettes validées par Fallou le 16/12) — accueil SANS puis AVEC mise en avant, captures de page entière à poser
 * à côté des maquettes (390 et 1 440 px, clair et sombre). Le seed de capture n'a aucune promotion active : la spec prend
 * d'abord le bandeau de marque, puis crée 10 événements publiés (affiches paysage ET verticale alternées), pose 10 mises en
 * avant offertes actives (SQL direct local, comme l13b — le rôle de service ne lit que promotion_days), relit l'accueil jusqu'à
 * voir « À la une » et « Aussi à la une » (cache 60 s) et prouve : l'ordre des sections, l'absence de doublon, 5 vues au plus,
 * l'affiche entière à toutes les largeurs, le bouton « Réserver » visible sans défiler au téléphone, les flèches et les points
 * (halo et point suivent la vue). Salles et tables ouvertes pendant tout le test (la maquette montre « Réserver »). Contrôles responsive à 320, 360, 390, 768, 1 024 et 1 440 px. Puis retire les promotions.
 * Captures : .e2e-captures/captures-responsive/accueil-v3-<sans|avec>__<largeur>__<thème>.jpg (publiées sur ci-results).
 * Née au lot design 2c (nom de fichier gardé).
 */
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { Client } from 'pg';
import type { Browser, Page, TestInfo } from '@playwright/test';
import { test, expect, openAnonymousContext, type ThemeKey } from './support/fixtures';
import { E2E_OUTPUT_DIR, readDemoIds } from './support/demo-ids';
import { createPublishedEvent, partnerPosterOf, serviceClient, userIdByEmail } from './support/service';
import { runResponsiveChecks } from './support/responsive-checks';
import { e2eConfig } from './support/env';
import { FIXTURE_USERS } from '../tests/helpers/fixture-data';

test.describe.configure({ mode: 'serial' });

const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
const STAMP = randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase();
const COUNT = 10;
/** Deux portes (salles, tables) : « Réserver » complète. */
const RESERVER = 'section[aria-labelledby="reserver-titre"] ul[data-portes="2"]';

function day(offset: number): string {
    const d = new Date(Date.now() + offset * 86_400_000);
    return d.toISOString().slice(0, 10);
}

/** Connexion SQL locale vérifiée (même garde-fou que lot12d) : hôte local, URL de .env.e2e. */
async function withLocalSql<T>(fn: (c: Client) => Promise<T>): Promise<T> {
    e2eConfig();
    const url = process.env.SUPABASE_DB_URL;
    if (!url) throw new Error('[lot2c-promo] SUPABASE_DB_URL absente de .env.e2e');
    const host = new URL(url).hostname;
    if (!['localhost', '127.0.0.1', '::1'].includes(host)) throw new Error(`[lot2c-promo] SUPABASE_DB_URL non locale (${host})`);
    const c = new Client({ connectionString: url, application_name: 'ev-e2e-lot2c-promo' });
    await c.connect();
    try {
        return await fn(c);
    } finally {
        await c.end();
    }
}

/** Mises en avant offertes actives (3 jours dès aujourd'hui, emplacements 1..N) — même pose que l13b fill(). */
async function promote(partnerId: string, eventIds: string[]): Promise<string[]> {
    return withLocalSql(async (c) => {
        const orders: string[] = [];
        for (const [i, eventId] of eventIds.entries()) {
            const { rows } = await c.query<{ id: string }>(
                `INSERT INTO public.promotion_orders (partner_id, event_id, plan_code, days, start_day, end_day, kind, status, list_price, amount_paid, reason, activated_at)
                 VALUES ($1, $2, 'OFFERT', 3, current_date, current_date + 2, 'OFFERT', 'ACTIVE', 0, 0, 'Capture accueil v3 (mise en avant)', now())
                 RETURNING id`, [partnerId, eventId]);
            orders.push(rows[0].id);
            await c.query(
                `INSERT INTO public.promotion_days (day, slot, order_id, event_id)
                 SELECT g.day::date, $3, $1, $2 FROM generate_series(current_date, current_date + 2, interval '1 day') AS g(day)`,
                [rows[0].id, eventId, i + 1]);
        }
        return orders;
    });
}

async function unpromote(orderIds: string[]): Promise<void> {
    if (orderIds.length === 0) return;
    await withLocalSql(async (c) => {
        await c.query('DELETE FROM public.promotion_orders WHERE id = ANY($1::uuid[])', [orderIds]);
    });
}

/** Variante verticale (900 × 1350) de l'affiche du partenaire, déposée comme les affiches de la route : sert à
 *  prouver que le héros et les cartes montrent l'affiche entière, paysage comme verticale, jamais rognée. */
async function portraitPosterOf(partnerId: string, landscapeUrl: string): Promise<string> {
    const res = await fetch(landscapeUrl);
    if (!res.ok) throw new Error(`[lot2c-promo] affiche paysage illisible (${res.status})`);
    const { default: sharp } = await import('sharp');
    // Contenue entière sur fond orange de l'affiche (jamais recadrée : les lettres doivent rester entières aussi
    // dans l'image semée, sinon la capture ne prouverait rien).
    const image = await sharp(Buffer.from(await res.arrayBuffer())).rotate().resize({ width: 900, height: 1350, fit: 'contain', background: { r: 197, g: 99, b: 23, alpha: 1 } }).webp({ quality: 82 }).toBuffer();
    const target = `events/${partnerId}/${Date.now()}_${randomUUID().slice(0, 8)}.webp`;
    const { error } = await serviceClient().storage.from('public-images').upload(target, image, { contentType: 'image/webp', upsert: false });
    if (error) throw new Error(`[lot2c-promo] dépôt de l'affiche verticale impossible : ${error.message}`);
    return serviceClient().storage.from('public-images').getPublicUrl(target).data.publicUrl;
}

async function seed(partnerUserId: string, superadmin: string): Promise<{ partnerId: string; titles: Map<string, string>; eventIds: string[] }> {
    const service = serviceClient();
    const { data: fiche, error } = await service.from('partners').select('id').eq('user_id', partnerUserId).maybeSingle();
    if (error || !fiche) throw new Error(`[lot2c-promo] fiche partenaire : ${error?.message ?? 'absente'}`);
    const poster = await partnerPosterOf(partnerUserId);
    const portrait = await portraitPosterOf(String(fiche.id), poster);
    const titles = new Map<string, string>();
    const eventIds: string[] = [];
    for (let i = 0; i < COUNT; i++) {
        const title = `Concert mise en avant ${STAMP} ${i + 1}`;
        const id = await createPublishedEvent({
            partnerUserId, superadminId: superadmin, title,
            description: 'Une soirée au grand air avec les meilleurs musiciens de Dakar, de la première note au dernier rappel.',
            startDate: day(1 + i), startTime: '20:00:00', endDate: day(1 + i), endTime: '23:00:00',
            location: 'Théâtre de Verdure', city: 'Dakar', capacity: 200, imageUrl: i % 2 === 1 ? portrait : poster,
            category: { name: 'Standard', price: 5000, total: 100 },
        });
        titles.set(id, title);
        eventIds.push(id);
    }
    return { partnerId: String(fiche.id), titles, eventIds };
}

async function settle(page: Page): Promise<void> {
    await page.evaluate(() => document.fonts.ready.then(() => true));
    await page.evaluate(() => new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); }));
    await page.waitForTimeout(350);
}

/** Accueil relu jusqu'à l'état attendu (cache de 60 s de la page) : 3 minutes au plus. */
async function homeUntil(page: Page, selectors: string[]): Promise<void> {
    const t0 = Date.now();
    for (;;) {
        await page.goto('/', { waitUntil: 'load' });
        const counts = await Promise.all(selectors.map((s) => page.locator(s).count()));
        if (counts.every((n) => n > 0)) return;
        if (Date.now() - t0 > 180_000) throw new Error(`[accueil-v3] absent après 3 min : ${selectors.filter((_, i) => counts[i] === 0).join(', ')}`);
        await page.waitForTimeout(8_000);
    }
}

/** Page entière, photos différées chargées : la page est parcourue, puis remise en haut. */
async function fullShot(page: Page, name: string, width: number, theme: ThemeKey): Promise<void> {
    await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 500) {
            window.scrollTo({ top: y, behavior: 'instant' });
            await new Promise((r) => setTimeout(r, 120));
        }
        await Promise.all(Array.from(document.images).filter((i) => i.getClientRects().length > 0 && !i.complete).map((i) => new Promise((r) => { i.onload = r; i.onerror = r; setTimeout(r, 5_000); })));
        window.scrollTo({ top: 0, behavior: 'instant' });
    });
    // Barre du bas fixe : posée en bas de la page entière, comme sur la maquette (sinon photographiée au milieu)
    await page.evaluate(() => {
        const bar = document.querySelector<HTMLElement>('nav.ev-bottom-nav');
        if (bar) bar.style.transform = `translateY(${document.documentElement.scrollHeight - window.innerHeight}px)`;
    });
    await settle(page);
    fs.mkdirSync(SHOTS, { recursive: true });
    await page.screenshot({ path: path.join(SHOTS, `accueil-v3-${name}__${width}__${theme}.jpg`), type: 'jpeg', quality: 82, caret: 'hide', scale: 'css', fullPage: true });
}

/** Ordre de la page demandé par Fallou, toutes les sections présentes (services ouverts par le verrou). */
async function assertOrder(page: Page, first: string, promoted: boolean): Promise<void> {
    const order = [first, ...(promoted ? ['section[aria-labelledby="une-titre"]'] : []), 'section[aria-labelledby="categories-titre"]', '.ev-explorer', 'section[aria-labelledby="semaine-titre"]', 'section[aria-labelledby="reserver-titre"]', 'section[aria-labelledby="organisateurs-titre"]', '[data-site-footer]'];
    const ys = await page.evaluate((sels) => sels.map((sel) => {
        const el = document.querySelector(sel);
        return el ? el.getBoundingClientRect().top + window.scrollY : null;
    }), order);
    order.forEach((sel, i) => { expect(ys[i], `${sel} présent`).not.toBeNull(); });
    const seen = ys.filter((y): y is number => y !== null);
    expect(seen, `ordre de la page (${JSON.stringify(ys)})`).toEqual([...seen].sort((a, b) => a - b));
    for (const gone of ['Comment ça marche', 'Installer l’application']) await expect(page.getByRole('heading', { name: gone })).toHaveCount(0);
}

/** Aucun doublon : les titres d'« À la une » et les cartes « Aussi à la une » ne se recouvrent pas ; 5 vues au plus. */
async function assertNoDuplicate(page: Page, titles: Map<string, string>): Promise<void> {
    const heroTitles = await page.locator('#accueil-bandeau [data-ev-track] article').evaluateAll((els) => els.map((el) => el.getAttribute('data-title') ?? ''));
    expect(heroTitles.length, 'cinq vues').toBe(5);
    const listIds = await page.locator('section[aria-labelledby="une-titre"] a[href^="/events/"]').evaluateAll((els) => els.map((el) => (el.getAttribute('href') ?? '').replace('/events/', '')));
    const listTitles = listIds.map((id) => titles.get(id) ?? '?');
    expect(listTitles.length, 'cartes « Aussi à la une »').toBeGreaterThan(0);
    expect(heroTitles.filter((t) => listTitles.includes(t)), 'aucun doublon').toEqual([]);
    const week = await page.locator('section[aria-labelledby="semaine-titre"] article').count();
    expect(week, '« Cette semaine » : 6 cartes au plus').toBeLessThanOrEqual(6);
    expect(week).toBeGreaterThan(0);
}

/** Affiches jamais rognées (règle de Fallou), à toutes les largeurs ; au téléphone, « Réserver » visible sans défiler. */
async function assertPostersIntact(page: Page, phone: boolean): Promise<void> {
    const fits = await page.locator('.ev-accueil [data-ev-poster] img.ev-affiche').evaluateAll((els) => els.map((el) => getComputedStyle(el).objectFit));
    expect(fits.length, 'affiches présentes').toBeGreaterThan(5);
    expect(new Set(fits), 'affiches entières').toEqual(new Set(['contain']));
    if (!phone) return;
    const box = await page.locator('#accueil-bandeau article[data-on]').evaluate((el) => ({
        vh: window.innerHeight,
        cta: el.querySelector('.ev-une-bouton')?.getBoundingClientRect().bottom ?? Number.POSITIVE_INFINITY,
    }));
    // Visible sans défiler ET au-dessus de la barre du bas fixe (~64 px et zone sûre)
    expect(box.cta, `bouton « Réserver » au-dessus de la barre du bas (${Math.round(box.cta)} ≤ ${box.vh - 80})`).toBeLessThanOrEqual(box.vh - 80);
}

/** Flèche « suivante », flèche du clavier, points : une seule vue, un seul point et un seul halo affichés, au même rang. */
async function assertCarousel(page: Page): Promise<void> {
    const state = (): Promise<number[][]> => page.evaluate(() => ['slide', 'dot', 'halo'].map((k) => Array.from(document.querySelectorAll(`[data-ev-${k}]`)).flatMap((el, i) => el.hasAttribute('data-on') ? [i] : [])));
    await expect.poll(state).toEqual([[0], [0], [0]]);
    await page.locator('.ev-bandeau-scene').hover();
    const next = page.getByRole('button', { name: 'Sortie suivante' });
    await expect(next).toHaveCSS('opacity', '1');
    await next.click();
    await expect.poll(state, { message: 'flèche suivante' }).toEqual([[1], [1], [1]]);
    await page.keyboard.press('ArrowLeft');
    await expect.poll(state, { message: 'flèche gauche du clavier' }).toEqual([[0], [0], [0]]);
    const dot = await page.locator('[data-ev-dot]').nth(3).boundingBox();
    if (!dot) throw new Error('[accueil-v3] point absent');
    await page.mouse.click(dot.x + dot.width / 2, dot.y + dot.height / 2);
    await expect.poll(state, { message: 'quatrième point' }).toEqual([[3], [3], [3]]);
}

async function themedPage(browser: Browser, testInfo: TestInfo, theme: ThemeKey, width: number, height: number): Promise<{ context: Awaited<ReturnType<typeof openAnonymousContext>>; page: Page }> {
    const context = await openAnonymousContext(browser, testInfo, theme, { viewport: { width, height } });
    return { context, page: await context.newPage() };
}

const VIEWS: ReadonlyArray<{ width: number; height: number; theme: ThemeKey }> = [
    { width: 390, height: 844, theme: 'sombre' },
    { width: 390, height: 844, theme: 'clair' },
    { width: 1440, height: 900, theme: 'sombre' },
    { width: 1440, height: 900, theme: 'clair' },
    { width: 320, height: 640, theme: 'clair' },
    { width: 360, height: 800, theme: 'sombre' },
    { width: 768, height: 1024, theme: 'sombre' },
    { width: 1024, height: 768, theme: 'clair' },
];

test.beforeEach(async ({ servicesLock }) => { await servicesLock.enter('services'); });

test('accueil v3 : bandeau de marque sans mise en avant, puis À la une et Aussi à la une ; ordre, affiches entières, flèches et points, captures 390 et 1440 px', async ({ browser, servicesLock }, testInfo) => {
    test.setTimeout(1_200_000);
    const visit = async (selectors: string[], name: 'sans' | 'avec', check: (page: Page, view: (typeof VIEWS)[number]) => Promise<void>): Promise<void> => {
        for (const view of VIEWS) {
            const { context, page } = await themedPage(browser, testInfo, view.theme, view.width, view.height);
            try {
                await homeUntil(page, selectors);
                await settle(page);
                await check(page, view);
                await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
                // Recherche de l'en-tête : phrase entière dans sa pastille, « Commandes » affichée (services ouverts)
                if (view.width >= 1024) {
                    await expect(page.getByRole('navigation', { name: 'Rubriques' }).getByRole('link', { name: 'Commandes' })).toBeVisible();
                    const hint = await page.locator('header a[data-ev-search] > span:last-child').evaluate((el) => [el.scrollWidth, el.clientWidth]);
                    expect(hint[0], `recherche à ${view.width} px : texte entier`).toBeLessThanOrEqual(hint[1]);
                }
                const checks = await runResponsiveChecks(page, { width: view.width, phone: view.width < 640 });
                expect(checks.blocking, `${name} : contrôles responsive à ${view.width} px\n${checks.blocking.join('\n')}`).toEqual([]);
                await fullShot(page, name, view.width, view.theme);
            } finally {
                await context.close();
            }
        }
    };

    await visit(['section[aria-labelledby="marque-titre"]', RESERVER], 'sans', async (page) => {
        await expect(page.locator('#accueil-bandeau')).toHaveCount(0);
        await expect(page.locator('section[aria-labelledby="une-titre"]')).toHaveCount(0);
        await expect(page.getByRole('link', { name: 'Explorer les sorties' })).toBeInViewport();
        await assertOrder(page, 'section[aria-labelledby="marque-titre"]', false);
    });

    const superadmin = await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email);
    const owner = readDemoIds().accounts.organisateur3;
    const seeded = await seed(owner.userId, superadmin);
    const orders = await promote(seeded.partnerId, seeded.eventIds);
    try {
        await visit(['#accueil-bandeau', 'section[aria-labelledby="une-titre"]', RESERVER], 'avec', async (page, view) => {
            await expect(page.locator('#accueil-bandeau')).toBeVisible({ timeout: 30_000 });
            await expect(page.locator('section[aria-labelledby="marque-titre"]')).toHaveCount(0);
            await assertOrder(page, '#accueil-bandeau', true);
            await assertNoDuplicate(page, seeded.titles);
            await assertPostersIntact(page, view.width >= 360 && view.width < 640);
            if (view.width === 1440 && view.theme === 'sombre') {
                await assertCarousel(page);
                await page.reload({ waitUntil: 'load' });
                await settle(page);
            }
        });
    } finally {
        await unpromote(orders);
        // Accueil en cache (60 s) rendu aux autres tests sans les portes : interrupteurs remis, page relue jusqu'à 2 min
        await servicesLock.leave();
        const { context, page } = await themedPage(browser, testInfo, 'clair', 390, 844);
        try {
            const t0 = Date.now();
            do {
                await page.goto('/', { waitUntil: 'domcontentloaded' });
                if (await page.locator('section[aria-labelledby="reserver-titre"]').count() === 0) break;
                await page.waitForTimeout(8_000);
            } while (Date.now() - t0 < 120_000);
        } finally {
            await context.close();
        }
    }
});

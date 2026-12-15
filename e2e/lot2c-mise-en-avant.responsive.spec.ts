/**
 * Lot design 2c — capture DÉDIÉE de l'accueil AVEC mise en avant (décision de Fallou, avant fusion) : le seed de
 * capture n'a aucune promotion active, donc les captures ordinaires montrent l'accueil sans héros. Ici, la spec
 * crée 7 événements publiés (affiches paysage ET verticale alternées : jamais rognées, contenues sur fond flou —
 * décision de Fallou, vérifiée par les captures 390 sombre/clair et le contrôle object-fit ci-dessous), pose
 * 7 mises en avant offertes actives (SQL direct local, comme l13b — le rôle de service ne lit que promotion_days),
 * relit l'accueil jusqu'à voir le héros et « À la une » (cache 60 s), prouve l'ordre (héros → À la une →
 * catégories → portes) et l'absence de doublon, prend les captures demandées (390 px sombre ET clair — haut de
 * page envoyé à Fallou —, 360 px clair, 1440 px sombre ; + « À la une » défilée), puis retire les promotions.
 * Captures : .e2e-captures/captures-responsive/lot2c-mise-en-avant__<largeur>__<thème>.jpg (publiées sur ci-results).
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
const COUNT = 7;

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
                 VALUES ($1, $2, 'OFFERT', 3, current_date, current_date + 2, 'OFFERT', 'ACTIVE', 0, 0, 'Capture lot 2c (accueil avec mise en avant)', now())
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
            description: 'Événement de capture du lot 2c : accueil avec mise en avant (héros et À la une).',
            startDate: day(7 + i), startTime: '20:00:00', endDate: day(7 + i), endTime: '23:00:00',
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

/** Accueil relu jusqu'à voir le héros ET « À la une » (cache de 60 s de la page) : 3 minutes au plus. */
async function homeWithPromo(page: Page): Promise<void> {
    const t0 = Date.now();
    for (;;) {
        await page.goto('/', { waitUntil: 'load' });
        const hero = await page.locator('#accueil-bandeau').count();
        const une = await page.getByRole('heading', { name: /^À la une$/i }).count();
        if (hero > 0 && une > 0) return;
        if (Date.now() - t0 > 180_000) throw new Error('[lot2c-promo] héros ou « À la une » absents après 3 min');
        await page.waitForTimeout(8_000);
    }
}

async function shot(page: Page, name: string, width: number, theme: ThemeKey, full = false): Promise<void> {
    fs.mkdirSync(SHOTS, { recursive: true });
    await page.screenshot({ path: path.join(SHOTS, `lot2c-mise-en-avant-${name}__${width}__${theme}.jpg`), type: 'jpeg', quality: 82, caret: 'hide', scale: 'css', fullPage: full });
}

/** Positions verticales dans la page : héros < À la une < catégories < portes (ordre de Fallou). */
async function assertOrder(page: Page): Promise<void> {
    const ys = await page.evaluate(() => {
        const y = (sel: string): number => {
            const el = document.querySelector(sel);
            return el ? el.getBoundingClientRect().top + window.scrollY : -1;
        };
        return {
            hero: y('#accueil-bandeau'),
            une: y('section[aria-labelledby="une-titre"]'),
            categories: y('section[aria-labelledby="categories-titre"]'),
            doors: y('nav[aria-label="Portes d’entrée"]'),
        };
    });
    expect(ys.hero, `héros présent (${JSON.stringify(ys)})`).toBeGreaterThan(0);
    expect(ys.une, 'À la une après le héros').toBeGreaterThan(ys.hero);
    expect(ys.categories, 'catégories après À la une').toBeGreaterThan(ys.une);
    expect(ys.doors, 'portes après les catégories').toBeGreaterThan(ys.categories);
}

/** Aucun doublon : les titres du héros et les liens « À la une » ne se recouvrent pas ; héros ≤ 5 vues. */
async function assertNoDuplicate(page: Page, titles: Map<string, string>): Promise<void> {
    const heroTitles = await page.locator('#accueil-bandeau [data-ev-track] article').evaluateAll((els) => els.map((el) => el.getAttribute('data-title') ?? ''));
    expect(heroTitles.length, 'vues du héros').toBeGreaterThan(0);
    expect(heroTitles.length, 'héros ≤ 5 vues').toBeLessThanOrEqual(5);
    const listIds = await page.locator('section[aria-labelledby="une-titre"] a[href^="/events/"]').evaluateAll((els) => els.map((el) => (el.getAttribute('href') ?? '').replace('/events/', '')));
    const listTitles = listIds.map((id) => titles.get(id) ?? '?');
    expect(listTitles.length, 'cartes « À la une »').toBeGreaterThan(0);
    expect(heroTitles.filter((t) => listTitles.includes(t)), 'aucun doublon héros/liste').toEqual([]);
}

/** Affiches jamais rognées (décision de Fallou) : contenues au téléphone/tablette sur le héros, contenues
 *  partout sur les cartes « À la une » — paysage comme verticale. */
async function assertPostersIntact(page: Page, width: number): Promise<void> {
    const fits = await page.evaluate(() => {
        const fit = (sel: string): string[] => Array.from(document.querySelectorAll(sel)).map((el) => getComputedStyle(el).objectFit);
        return { hero: fit('.ev-hero-poster'), cards: fit('.ev-card-poster') };
    });
    expect(fits.cards.length, 'cartes « À la une » présentes').toBeGreaterThan(0);
    expect(fits.cards.every((f) => f === 'contain'), `cartes « À la une » : affiches contenues, jamais rognées (${fits.cards.join(',')})`).toBe(true);
    if (width < 1024) {
        expect(fits.hero.length, 'vues du héros présentes').toBeGreaterThan(0);
        expect(fits.hero.every((f) => f === 'contain'), `héros téléphone/tablette : affiches contenues, jamais rognées (${fits.hero.join(',')})`).toBe(true);
        // Hauteur bornée (décision de Fallou) : zone d'affiche à 42 % de la hauteur d'écran (mesuré : à 50 %, le panneau
        // en deux rangées laissait le bouton sous la barre du bas à 390 × 844), bouton visible sans défiler.
        const box = await page.locator('#accueil-bandeau article[data-on]').evaluate((el) => {
            const zone = el.querySelector('.ev-heros-photo');
            const cta = Array.from(el.querySelectorAll('span')).find((s) => s.textContent?.trim() === 'Réserver un billet');
            return {
                zoneH: zone?.getBoundingClientRect().height ?? 0,
                vh: window.innerHeight,
                ctaBottom: cta?.getBoundingClientRect().bottom ?? Number.POSITIVE_INFINITY,
            };
        });
        expect(box.zoneH, `zone d'affiche bornée (${Math.round(box.zoneH)} px sur ${box.vh} px d'écran)`).toBeLessThanOrEqual(box.vh * 0.52);
        // Visible sans défiler ET au-dessus de la barre du bas fixe (~64 px + zone sûre) : le bouton ne doit pas
        // être masqué par elle (capture 1212 : le bouton était caché derrière la barre du bas).
        expect(box.ctaBottom, `bouton « Réserver un billet » visible sans défiler ni passer sous la barre du bas (${Math.round(box.ctaBottom)} ≤ ${box.vh - 80})`).toBeLessThanOrEqual(box.vh - 80);
    }
}

async function themedPage(browser: Browser, testInfo: TestInfo, theme: ThemeKey, width: number, height: number): Promise<{ context: Awaited<ReturnType<typeof openAnonymousContext>>; page: Page }> {
    const context = await openAnonymousContext(browser, testInfo, theme, { viewport: { width, height } });
    return { context, page: await context.newPage() };
}

test.beforeEach(async ({ servicesLock }) => { await servicesLock.enter('autres'); });

test('accueil avec mise en avant : héros + À la une sans doublon, ordre, captures 390 sombre / 360 clair / 1440 sombre', async ({ browser }, testInfo) => {
    test.setTimeout(900_000);
    const superadmin = await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email);
    const owner = readDemoIds().accounts.organisateur3;
    const seeded = await seed(owner.userId, superadmin);
    const orders = await promote(seeded.partnerId, seeded.eventIds);
    try {
        const shots: Array<{ width: number; height: number; theme: ThemeKey; phone: boolean }> = [
            { width: 390, height: 844, theme: 'sombre', phone: true },
            { width: 390, height: 844, theme: 'clair', phone: true },
            { width: 360, height: 800, theme: 'clair', phone: true },
            { width: 1440, height: 900, theme: 'sombre', phone: false },
        ];
        for (const cfg of shots) {
            const { context, page } = await themedPage(browser, testInfo, cfg.theme, cfg.width, cfg.height);
            try {
                await homeWithPromo(page);
                await settle(page);
                await expect(page.locator('#accueil-bandeau')).toBeVisible({ timeout: 30_000 });
                await assertOrder(page);
                await assertNoDuplicate(page, seeded.titles);
                await assertPostersIntact(page, cfg.width);
                const checks = await runResponsiveChecks(page, { width: cfg.width, phone: cfg.phone });
                expect(checks.blocking, `contrôles responsive à ${cfg.width} px\n${checks.blocking.join('\n')}`).toEqual([]);
                await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
                await shot(page, 'accueil', cfg.width, cfg.theme);
                await page.locator('section[aria-labelledby="une-titre"]').scrollIntoViewIfNeeded();
                await settle(page);
                await shot(page, 'a-la-une', cfg.width, cfg.theme);
            } finally {
                await context.close();
            }
        }
    } finally {
        await unpromote(orders);
    }
});

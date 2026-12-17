/**
 * Correctif « badge En cours » (docs/badge-en-cours-rapport.md) — dans le navigateur, sur l'application construite.
 * Trois événements publiés neufs : un en cours (commencé il y a une heure), un qui commence dans trois jours, un en cours depuis
 * hier et jusqu'à demain. Dans Explorer (téléphone et ordinateur), seuls les deux événements en cours montrent « En cours » ; puis
 * la liste entière est relue : chaque badge visible est vrai à l'heure du moment, chaque badge faux est invisible. La page publique
 * de l'organisatrice (même carte) et la fiche disent la même chose. Page ouverte, le badge apparaît à l'heure du début.
 * Captures : .e2e-captures/captures-responsive/badge-en-cours__<largeur>__<thème>.jpg.
 */
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import type { Locator, Page } from '@playwright/test';
import { test, expect, openAnonymousContext, type ThemeKey } from './support/fixtures';
import { E2E_OUTPUT_DIR, readDemoIds } from './support/demo-ids';
import { dakarParts } from './support/parcours';
import { createPublishedEvent, partnerPosterOf, serviceClient, userIdByEmail } from './support/service';
import { FIXTURE_USERS } from '../tests/helpers/fixture-data';

test.describe.configure({ mode: 'serial' });

const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
const STAMP = randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase();
const HOUR = 3_600_000;
const BADGE = '[data-ev-live]';

interface Seeded { id: string; title: string; live: boolean; startsAt: Date }

const VIEWS: ReadonlyArray<{ width: number; height: number; theme: ThemeKey }> = [
    { width: 390, height: 1200, theme: 'clair' },
    { width: 390, height: 1200, theme: 'sombre' },
    { width: 1440, height: 900, theme: 'clair' },
];

let events: Seeded[] = [];
let slug = '';

/** Événement publié par les vraies étapes, à une date future, puis dates posées (même préparation que tests/seed/seed-demo.ts). */
async function seedEvent(ownerId: string, adminId: string, poster: string, name: string, startMs: number, endMs: number, live: boolean): Promise<Seeded> {
    const title = `Soirée ${STAMP} ${name}`;
    const day = dakarParts(new Date(Date.now() + 5 * 24 * HOUR)).date;
    const id = await createPublishedEvent({
        partnerUserId: ownerId, superadminId: adminId, title,
        description: 'Une soirée de musique et de danse au bord de la mer, avec les meilleurs artistes de Dakar.',
        startDate: day, startTime: '20:00:00', endDate: day, endTime: '23:00:00',
        location: 'Théâtre de Verdure', city: 'Dakar', capacity: 200, imageUrl: poster,
        category: { name: 'Standard', price: 5000, total: 100 },
    });
    const start = new Date(startMs);
    const s = dakarParts(start);
    const e = dakarParts(new Date(endMs));
    const { error } = await serviceClient().from('events')
        .update({ start_date: s.date, start_time: `${s.time}:00`, end_date: e.date, end_time: `${e.time}:00` }).eq('id', id);
    if (error) throw new Error(`[badge] dates de « ${title} » : ${error.message}`);
    return { id, title, live, startsAt: new Date(`${s.date}T${s.time}:00Z`) };
}

const cardOf = (page: Page, title: string): Locator => page.locator('article').filter({ has: page.getByRole('link', { name: title, exact: true }) });

/** Page relue jusqu'à montrer ces cartes (catalogue en cache 60 s) : 3 minutes au plus. */
async function openUntil(page: Page, url: string, expected: Seeded[]): Promise<void> {
    const t0 = Date.now();
    for (;;) {
        await page.goto(url, { waitUntil: 'load' });
        const counts = await Promise.all(expected.map((e) => cardOf(page, e.title).count()));
        if (counts.every((n) => n === 1)) return;
        if (Date.now() - t0 > 180_000) throw new Error(`[badge] ${url} : cartes absentes après 3 min (${counts.join(', ')})`);
        await page.waitForTimeout(8_000);
    }
}

/** Contrôles non interrompus (expect.soft) : toutes les vues sont photographiées et jugées, même après un premier écart. */
async function expectBadges(page: Page, where: string, expected: Seeded[]): Promise<void> {
    for (const e of expected) {
        const badge = cardOf(page, e.title).locator(BADGE);
        await expect.soft(badge, `${where} : badge présent dans la carte « ${e.title} »`).toHaveCount(1);
        if (e.live) await expect.soft(badge, `${where} : « En cours » sur « ${e.title} »`).toBeVisible();
        else await expect.soft(badge, `${where} : pas de « En cours » sur « ${e.title} »`).toBeHidden();
    }
}

test.beforeEach(async ({ servicesLock }) => { await servicesLock.enter('autres'); });

test.beforeAll(async () => {
    test.setTimeout(180_000);
    const adminId = await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email);
    const owner = readDemoIds().accounts.organisateur3;
    const poster = await partnerPosterOf(owner.userId);
    const now = Date.now();
    events = [
        await seedEvent(owner.userId, adminId, poster, 'du moment', now - HOUR, now + 4 * HOUR, true),
        await seedEvent(owner.userId, adminId, poster, 'de bientôt', now + 72 * HOUR, now + 76 * HOUR, false),
        await seedEvent(owner.userId, adminId, poster, 'de trois jours', now - 24 * HOUR, now + 24 * HOUR, true),
    ];
    const { data, error } = await serviceClient().from('partners').select('slug').eq('user_id', owner.userId).single();
    if (error || !data?.slug) throw new Error(`[badge] adresse de la page de l'organisatrice : ${error?.message ?? 'absente'}`);
    slug = String(data.slug);
});

test('Explorer : « En cours » seulement sur les événements en cours, téléphone et ordinateur', async ({ browser }, testInfo) => {
    test.setTimeout(600_000);
    fs.mkdirSync(SHOTS, { recursive: true });
    for (const view of VIEWS) {
        const context = await openAnonymousContext(browser, testInfo, view.theme, { viewport: { width: view.width, height: view.height } });
        const page = await context.newPage();
        try {
            await openUntil(page, `/explore?q=${STAMP}`, events);
            await page.waitForFunction(() => Array.from(document.images).every((i) => i.complete), undefined, { timeout: 10_000 }).catch(() => undefined);
            await page.waitForTimeout(600);
            await page.screenshot({ path: path.join(SHOTS, `badge-en-cours__${view.width}__${view.theme}.jpg`), type: 'jpeg', quality: 82, caret: 'hide', scale: 'css' });
            await expectBadges(page, `Explorer ${view.width} px`, events);

            // Liste entière : badge visible si et seulement si l'heure est entre le début et la fin de la carte
            await page.goto('/explore', { waitUntil: 'load' });
            await expect(page.locator(BADGE).first()).toBeAttached();
            const read = (): Promise<{ total: number; faux: string[] }> => page.locator(BADGE).evaluateAll((els) => {
                const now = Date.now();
                const faux = els.filter((el) => {
                    const visible = el.getClientRects().length > 0;
                    const live = Date.parse(el.getAttribute('data-starts') ?? '') <= now && now < Date.parse(el.getAttribute('data-ends') ?? '');
                    return visible !== live;
                }).map((el) => `${el.closest('article')?.querySelector('h3')?.textContent} (${el.getAttribute('data-starts')} → ${el.getAttribute('data-ends')})`);
                return { total: els.length, faux };
            });
            await expect.poll(async () => (await read()).faux, { message: `badges faux dans Explorer à ${view.width} px` }).toEqual([]);
            console.log(`[badge] Explorer ${view.width} px ${view.theme} : ${(await read()).total} cartes relues, aucun badge faux`);
        } finally {
            await context.close();
        }
    }
});

test('page de l’organisatrice et fiche : même réponse ; page ouverte, le badge apparaît au début', async ({ browser }, testInfo) => {
    test.setTimeout(600_000);
    const context = await openAnonymousContext(browser, testInfo, 'clair', { viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    try {
        // Douze événements au plus, du plus proche au plus lointain : ceux en cours y sont toujours ; les autres, tous sans badge
        const live = events.filter((e) => e.live);
        await openUntil(page, `/p/${slug}`, live);
        await expectBadges(page, 'page de l’organisatrice', live);
        const faux = await page.locator(BADGE).evaluateAll((els) => els.filter((el) => el.getClientRects().length > 0 && Date.parse(el.getAttribute('data-starts') ?? '') > Date.now()).length);
        expect(faux, 'page de l’organisatrice : badges sur un événement à venir').toBe(0);
        for (const e of events) {
            await page.goto(`/events/${e.id}`, { waitUntil: 'load' });
            await expect(page.getByRole('heading', { level: 1, name: e.title })).toBeVisible();
            const label = page.getByText(/^En cours · se termine vers/);
            if (e.live) await expect(label, `fiche « ${e.title} »`).toBeVisible();
            else await expect(label, `fiche « ${e.title} »`).toHaveCount(0);
        }

        // Heure du téléphone une seconde avant le début de l'événement à venir, page ouverte : rien, puis le badge
        const soon = events[1];
        await page.clock.install({ time: new Date(soon.startsAt.getTime() - 60_000) });
        await openUntil(page, `/explore?q=${STAMP}`, events);
        const badge = cardOf(page, soon.title).locator(BADGE);
        await expect(badge, 'une minute avant le début').toBeHidden();
        await page.clock.runFor(62_000);
        await expect(badge, 'deux secondes après le début').toBeVisible();
    } finally {
        await context.close();
    }
});

/**
 * Lot « tests intermittents » — deux défauts d'affichage passagers, cherchés EN CONTINU (à chaque mutation du document et à
 * chaque image) et non à un seul instant, qui rendaient deux autres tests rouges au hasard :
 *
 *  1. pilotage (écran `pilotage-apercu` des captures, axe `document-title`) : changer d'onglet lançait une navigation
 *     (`router.replace`) ; Next remplaçait alors l'en-tête du document, qui restait un moment sans titre. L'onglet du navigateur
 *     affichait l'adresse, et un lecteur d'écran n'avait plus de nom de page. Onglet choisi, le titre ne doit JAMAIS être vide ;
 *  2. « Catalogues et services » de l'administration (lot12d) : pendant l'arrivée de la page, le document peut contenir deux
 *     fois le lien « Ouvrir les commandes », la copie du serveur attendant dans un bloc caché (<div hidden>) que React la range.
 *     Permis, puisque personne ne la voit ; ce qui ne l'est pas : deux liens VISIBLES en même temps.
 */
import type { Page } from '@playwright/test';
import { test, expect, openRoleContext } from './support/fixtures';
import { readDemoIds } from './support/demo-ids';

const WIDTHS = [390, 1440] as const;
/** Morceaux des pages (sauf le gabarit racine), retardés pour élargir la fenêtre : e2e/explorer-recherche.responsive.spec.ts. */
const LATE_PAGE_CHUNK = /\/_next\/static\/chunks\/app\/(?!layout-)[^?]+\.js(\?|$)/;
/** Durée observée après chaque onglet : le vide mesuré allait jusqu'à 324 ms. L'observateur, lui, ne s'arrête jamais. */
const OBSERVED_MS = 450;

interface TitleMonitor { empties: number[]; since: number | null; samples: number }

/** Relève chaque période où le document n'a pas de titre (durées en millisecondes). */
async function watchTitle(page: Page): Promise<void> {
    await page.evaluate(() => {
        const state: TitleMonitor = { empties: [], since: null, samples: 0 };
        (window as unknown as { __evTitle: TitleMonitor }).__evTitle = state;
        const read = (): void => {
            state.samples += 1;
            const empty = document.title.trim() === '';
            if (empty && state.since === null) state.since = performance.now();
            if (!empty && state.since !== null) {
                state.empties.push(Math.round(performance.now() - state.since));
                state.since = null;
            }
        };
        new MutationObserver(read).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
        const loop = (): void => { read(); requestAnimationFrame(loop); };
        loop();
    });
}

/** Compte à tout instant les liens `lien-commandes` du document, et ceux que l'on voit. Sérialisé tel quel dans la page. */
function installLinkMonitor(): void {
    const state = { maxInDocument: 0, maxVisible: 0, samples: 0 };
    (window as unknown as { __evLinks: typeof state }).__evLinks = state;
    const read = (): void => {
        const links = Array.from(document.querySelectorAll<HTMLElement>('[data-testid="lien-commandes"]'));
        state.samples += 1;
        state.maxInDocument = Math.max(state.maxInDocument, links.length);
        state.maxVisible = Math.max(state.maxVisible, links.filter((el) => el.checkVisibility()).length);
    };
    new MutationObserver(read).observe(document, { childList: true, subtree: true, attributes: true });
    const loop = (): void => { read(); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
}

for (const width of WIDTHS) {
    test(`pilotage · ${width} px : changer d’onglet ne vide jamais le titre du document`, async ({ browser, servicesLock }, testInfo) => {
        test.setTimeout(180_000);
        await servicesLock.enter('autres');
        const context = await openRoleContext(browser, testInfo, 'organisateur', 'clair');
        try {
            const page = await context.newPage();
            await page.setViewportSize({ width, height: 900 });
            await page.goto(`/partner/events/${readDemoIds().events.ceSoir.id}`, { waitUntil: 'load' });
            const tabs = page.getByRole('tablist').first().getByRole('tab');
            await expect(page.getByRole('tab', { name: 'Aperçu', exact: true, selected: true })).toBeVisible({ timeout: 30_000 });
            await expect(page).toHaveTitle(/\S/);
            const names = (await tabs.allInnerTexts()).map((t) => t.trim().split('\n')[0]);
            expect(names.length, 'onglets du pilotage').toBeGreaterThan(2);
            await watchTitle(page);
            // Deux tours ; chaque onglet touché deux fois de suite : le vide le plus long venait de l'onglet DÉJÀ ouvert
            let clicks = 0;
            for (let round = 0; round < 2; round += 1) {
                for (let i = 0; i < names.length; i += 1) {
                    const tab = tabs.nth(i);
                    for (let twice = 0; twice < 2; twice += 1) {
                        await tab.click();
                        clicks += 1;
                        await expect(tab).toHaveAttribute('aria-selected', 'true');
                        await page.waitForTimeout(OBSERVED_MS);
                    }
                }
            }
            const seen = await page.evaluate(() => (window as unknown as { __evTitle: TitleMonitor }).__evTitle);
            console.log(`[stabilite-affichage] pilotage ${width}px : ${clicks} touchers, ${seen.samples} relevés, titre vide ${seen.empties.length} fois (ms : ${seen.empties.join(', ') || 'aucune'})`);
            expect(seen.samples).toBeGreaterThan(clicks);
            expect([seen.empties, seen.since], 'périodes sans titre (ms), puis période en cours').toEqual([[], null]);

            // L'adresse suit toujours l'onglet : partagée ou rechargée, la page rouvre le même
            await tabs.nth(1).click();
            await expect.poll(() => new URL(page.url()).searchParams.get('tab')).toBeTruthy();
            await page.reload({ waitUntil: 'load' });
            await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true', { timeout: 30_000 });
        } finally {
            await context.close();
        }
    });
}

test('administration · Catalogues et services : jamais deux liens « Ouvrir les commandes » visibles (morceaux retardés)', async ({ browser, servicesLock }, testInfo) => {
    test.setTimeout(180_000);
    await servicesLock.enter('autres');
    const context = await openRoleContext(browser, testInfo, 'admin', 'clair');
    try {
        await context.addInitScript(installLinkMonitor);
        let delayed = 0;
        let delayMs = 0;
        await context.route(LATE_PAGE_CHUNK, async (route) => {
            delayed += 1;
            await new Promise((r) => setTimeout(r, delayMs));
            await route.fallback();
        });
        const page = await context.newPage();
        for (const [index, ms] of [0, 300, 600, 2_000, 0, 300, 600, 2_000].entries()) {
            delayMs = ms;
            await page.setViewportSize({ width: WIDTHS[index % 2], height: 900 });
            await page.goto('/admin/services', { waitUntil: 'load' });
            await expect(page.getByRole('link', { name: 'Ouvrir les commandes', exact: true })).toBeVisible({ timeout: 30_000 });
            await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => undefined);
            const seen = await page.evaluate(() => (window as unknown as { __evLinks: { maxInDocument: number; maxVisible: number; samples: number } }).__evLinks);
            console.log(`[stabilite-affichage] services, chargement ${index + 1} (morceaux +${ms} ms) : au plus ${seen.maxInDocument} lien(s) dans le document, ${seen.maxVisible} visible(s), ${seen.samples} relevés`);
            expect(seen.maxVisible, `liens visibles en même temps (chargement ${index + 1})`).toBe(1);
        }
        expect(delayed, 'aucun morceau retardé : la fenêtre n’a pas été exercée').toBeGreaterThan(0);
    } finally {
        await context.close();
    }
});

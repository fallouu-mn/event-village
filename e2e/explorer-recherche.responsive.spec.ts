/**
 * Lot « Explorer, un seul champ de recherche » — preuve en continu, à tout instant du chargement d'Explorer,
 * qu'il n'existe qu'UN champ portant le nom accessible « Rechercher un événement » (recette acte 4 : runs 874,
 * 911, 972 ; relevés passagers aux runs 977 et 979 de docs/next16-rapport.md).
 *
 * Cause (docs/next16-rapport.md, docs/stabilite-rapport.md) : la page d'Explorer arrive dans un segment différé
 * du flux (<div hidden id="S:…">, révélation groupée $RC/$RV de React 19.3) ; quand le contexte racine annonce
 * la session pendant cette fenêtre, React rend l'écran au navigateur AVANT la révélation de la copie du serveur
 * (retrySuspenseComponentWithoutHydrating) : deux champs coexistaient alors, l'un visible, l'autre dans la
 * copie encore cachée. Le correctif monte le champ après l'hydratation (app/explore/ExploreView.tsx,
 * useIsClient) : la copie du serveur ne porte aucun champ, le doublon devient impossible.
 *
 * Preuve : un observateur posé avant le premier script compte, à chaque mutation du document et à chaque
 * image, les champs de ce nom et garde le maximum vu. Les morceaux de la page sont en plus retardés (2 000 ms
 * puis 600 ms) pour élargir la fenêtre — comme le groupe « page tardive » de e2e/hydratation.responsive.spec.ts —
 * et le test exige qu'au moins un morceau ait été retardé (sinon il ne prouverait rien). Visiteur et cliente,
 * clair et sombre, 390 et 1 440 px, chargement puis rechargements. Job responsive, à chaque run.
 */
import { test, expect, openAnonymousContext, openRoleContext, type ThemeKey } from './support/fixtures';
import { watchHydration } from './support/hydration';

const SEARCH_NAME = 'Rechercher un événement';
/** Morceaux des pages et gabarits de segment (sauf le gabarit racine), ceux de e2e/hydratation.responsive.spec.ts. */
const LATE_PAGE_CHUNK = /\/_next\/static\/chunks\/app\/(?!layout-)[^?]+\.js(\?|$)/;
const PASSES = [
    { width: 390, delayMs: 2_000 },
    { width: 1440, delayMs: 600 },
    { width: 390, delayMs: 2_000 },
] as const;

/** Compteur continu du document, sérialisé tel quel dans la page : aucune dépendance au code du spec. */
function installSearchMonitor(): void {
    const w = window as unknown as { __evSearchMonitor?: { max: number; samples: number } };
    const state = { max: 0, samples: 0 };
    w.__evSearchMonitor = state;
    const count = (): void => {
        let n = 0;
        for (const input of Array.from(document.querySelectorAll<HTMLInputElement>('input'))) {
            let name = input.getAttribute('aria-label') ?? '';
            if (!name && input.id) {
                const label = document.querySelector(`label[for="${CSS.escape(input.id)}"]`);
                name = label?.textContent ?? '';
            }
            if (name.trim().replace(/\s+/g, ' ') === 'Rechercher un événement') n += 1;
        }
        state.samples += 1;
        if (n > state.max) state.max = n;
    };
    new MutationObserver(count).observe(document, { childList: true, subtree: true, attributes: true });
    const loop = (): void => {
        count();
        requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
}

/** Page posée : le champ est là, unique et visible, le réseau est calme, deux images et un temps libre ensuite. */
async function attendreChampUnique(page: import('@playwright/test').Page): Promise<void> {
    const field = page.getByLabel(new RegExp(`^${SEARCH_NAME}$`));
    await expect.poll(() => field.count(), { message: 'un seul champ « Rechercher un événement »', timeout: 30_000 }).toBe(1);
    await expect(field).toBeVisible();
    await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => undefined);
    await page.evaluate(() => new Promise<void>((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => {
            if (typeof requestIdleCallback === 'function') requestIdleCallback(() => resolve(), { timeout: 2_000 });
            else resolve();
        }));
    }));
}

for (const theme of ['clair', 'sombre'] as ThemeKey[]) {
    for (const role of ['anonyme', 'client'] as const) {
        test(`explorer-recherche · ${role} · ${theme} : un seul champ « ${SEARCH_NAME} » à tout instant (morceaux retardés)`, async ({ browser, servicesLock }, testInfo) => {
            test.setTimeout(600_000);
            await servicesLock.enter('autres');
            const context = role === 'anonyme'
                ? await openAnonymousContext(browser, testInfo, theme)
                : await openRoleContext(browser, testInfo, role, theme);
            try {
                await context.addInitScript(installSearchMonitor);
                let delayed = 0;
                let delayMs: number = PASSES[0].delayMs;
                await context.route(LATE_PAGE_CHUNK, async (route) => {
                    delayed += 1;
                    await new Promise((r) => setTimeout(r, delayMs));
                    await route.fallback();
                });
                const page = await context.newPage();
                const watch = watchHydration(page);
                let first = true;
                for (const [index, pass] of PASSES.entries()) {
                    delayMs = pass.delayMs;
                    await page.setViewportSize({ width: pass.width, height: pass.width < 768 ? 800 : 900 });
                    const mark = watch.mark();
                    if (first) await page.goto('/explore', { waitUntil: 'load' });
                    else await page.reload({ waitUntil: 'load' });
                    first = false;
                    await attendreChampUnique(page);
                    const monitor = await page.evaluate(() => (window as unknown as { __evSearchMonitor?: { max: number; samples: number } }).__evSearchMonitor);
                    const errors = watch.since(mark);
                    console.log(`[explorer-recherche] ${role} · ${theme} · ${pass.width}px · passage ${index + 1}/${PASSES.length} (morceaux +${pass.delayMs} ms) : maximum vu ${monitor?.max} champ(s) en ${monitor?.samples} relevés, ${errors.length} erreur(s) d'hydratation`);
                    expect(errors, `erreurs d'hydratation (passage ${index + 1})`).toEqual([]);
                    expect(monitor, `observateur du passage ${index + 1}`).toBeTruthy();
                    expect(monitor!.samples, `relevés du passage ${index + 1}`).toBeGreaterThan(0);
                    expect(monitor!.max, `deux champs « ${SEARCH_NAME} » ont coexisté (passage ${index + 1}, ${pass.width}px, morceaux +${pass.delayMs} ms)`).toBeLessThanOrEqual(1);
                }
                expect(delayed, 'aucun morceau de page retardé (motif LATE_PAGE_CHUNK) : la fenêtre rapide n’a pas été exercée').toBeGreaterThan(0);
            } finally {
                await context.close();
            }
        });
    }
}

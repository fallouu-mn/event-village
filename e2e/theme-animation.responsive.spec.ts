/**
 * Lot « theme/animation » — bouton « Mode d'affichage », de bout en bout sur le serveur construit (job « responsive » de la
 * CI : nom en « …responsive.spec.ts »). Accueil, sans session, téléphone de 390 px.
 * Lot design 2c (décision de Fallou, dernier ajustement) : le bouton de thème est revenu dans l'en-tête du téléphone
 * (dès 360 px, à 390 px ici) en plus du pied du menu — chaque essai agit directement sur le bouton d'en-tête.
 *  - premier affichage, clair puis sombre : l'icône (position du disque d'ombre) correspond au mode dès la première image,
 *    avant toute action, et aucune transition de l'icône ne part au chargement (pas de soleil qui devient lune) ; nom annoncé
 *    « Mode d'affichage : passer en mode sombre » (ou clair) ; aucune erreur d'hydratation (n° 418) ;
 *  - toucher, animations permises : le mode change, l'icône s'anime (transitions de l'éclipse), le nom annoncé suit, le
 *    choix est mémorisé (cookie ev-theme, logique inchangée) ;
 *  - toucher, « réduire les animations » : le mode change, aucune transition de l'icône.
 */
import type { Browser, Page, TestInfo } from '@playwright/test';
import { test, expect, openAnonymousContext, type ThemeKey } from './support/fixtures';
import { watchHydration } from './support/hydration';

test.describe.configure({ mode: 'serial' });

const PHONE = { width: 390, height: 844 } as const;
/** Disque d'ombre en mode clair : hors du dessin (app/globals.css, .ev-theme-shadow) ; en mode sombre : posé sur le soleil. */
const SHADOW_LIGHT = 'matrix(1, 0, 0, 1, 10, -10)';
const SHADOW_DARK = ['none', 'matrix(1, 0, 0, 1, 0, 0)'];
const NAME: Record<ThemeKey, string> = {
    clair: 'Mode d\'affichage : passer en mode sombre',
    sombre: 'Mode d\'affichage : passer en mode clair',
};

interface FirstFrame { dark: boolean; shadow: string }
interface Probe { first: FirstFrame | null; transitions: number }

/** Relevé posé avant tout script de la page : état de l'icône à la première image où elle existe, transitions de l'icône. */
function installProbe(): void {
    const w = window as unknown as { __evTheme: Probe };
    w.__evTheme = { first: null, transitions: 0 };
    document.addEventListener('transitionrun', (e) => {
        const t = e.target;
        if (t instanceof Element && t.closest('.ev-theme-icon')) w.__evTheme.transitions += 1;
    }, true);
    const tick = (): void => {
        const shadow = document.querySelector('.ev-theme-shadow');
        if (shadow) {
            w.__evTheme.first = { dark: document.documentElement.classList.contains('dark'), shadow: getComputedStyle(shadow).transform };
            return;
        }
        requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
}

async function probe(page: Page): Promise<Probe> {
    return page.evaluate(() => (window as unknown as { __evTheme: Probe }).__evTheme);
}

async function shadowNow(page: Page): Promise<string> {
    return page.locator('.ev-theme-shadow').first().evaluate((el) => getComputedStyle(el).transform);
}

async function openHome(browser: Browser, testInfo: TestInfo, theme: ThemeKey, reducedMotion: 'reduce' | 'no-preference') {
    const context = await openAnonymousContext(browser, testInfo, theme, { viewport: PHONE, reducedMotion });
    await context.addInitScript(installProbe);
    const page = await context.newPage();
    const hydration = watchHydration(page);
    await page.goto('/', { waitUntil: 'load' });
    return { context, page, hydration };
}

/** Lot design 2c : le bouton de thème est dans l'en-tête dès 360 px (390 px ici) — visible directement, sans ouvrir le menu. */
async function themeButton(page: Page) {
    await page.waitForFunction(() => (window as unknown as { __evTheme?: Probe }).__evTheme?.first != null);
    const button = page.getByRole('button', { name: /^Mode d'affichage/ }).first();
    await expect(button).toBeVisible({ timeout: 30_000 });
    return button;
}

function expectShadow(value: string, theme: ThemeKey, when: string): void {
    if (theme === 'clair') expect(value, `${when} : disque d'ombre hors du soleil`).toBe(SHADOW_LIGHT);
    else expect(SHADOW_DARK, `${when} : disque d'ombre posé (croissant), lu ${value}`).toContain(value);
}

for (const theme of ['clair', 'sombre'] as const) {
    test(`premier affichage en mode ${theme} : icône juste dès la première image, aucune animation, aucune erreur 418`, async ({ browser }, testInfo) => {
        const { context, page, hydration } = await openHome(browser, testInfo, theme, 'no-preference');
        try {
            const button = await themeButton(page);
            const p = await probe(page);
            expect(p.first?.dark, 'classe dark de <html> à la première image').toBe(theme === 'sombre');
            expectShadow(p.first!.shadow, theme, 'première image');
            await expect(button).toHaveAccessibleName(NAME[theme]);
            const box = await button.boundingBox();
            expect(box && box.width >= 44 && box.height >= 44, `zone de toucher ${JSON.stringify(box)}`).toBe(true);
            await page.waitForTimeout(800);
            expect((await probe(page)).transitions, 'aucune transition de l\'icône au chargement').toBe(0);
            expectShadow(await shadowNow(page), theme, 'après le chargement');
            expect(hydration.errors, 'erreurs d\'hydratation').toEqual([]);
        } finally {
            await context.close();
        }
    });
}

test('toucher, animations permises : mode changé, éclipse animée, nom annoncé et choix mémorisé', async ({ browser }, testInfo) => {
    const { context, page, hydration } = await openHome(browser, testInfo, 'clair', 'no-preference');
    try {
        const button = await themeButton(page);
        await button.click();
        await expect(page.locator('html')).toHaveClass(/(^|\s)dark(\s|$)/);
        await expect(button).toHaveAccessibleName(NAME.sombre);
        await expect.poll(() => shadowNow(page), { timeout: 3_000 }).toMatch(/^(none|matrix\(1, 0, 0, 1, 0, 0\))$/);
        expect((await probe(page)).transitions, 'transitions de l\'éclipse').toBeGreaterThan(0);
        const cookie = (await context.cookies()).find((c) => c.name === 'ev-theme');
        expect(cookie?.value, 'choix mémorisé').toBe('dark');
        // Retour au clair au clavier (Entrée)
        await button.focus();
        await page.keyboard.press('Enter');
        await expect(page.locator('html')).not.toHaveClass(/(^|\s)dark(\s|$)/);
        await expect(button).toHaveAccessibleName(NAME.clair);
        await expect.poll(() => shadowNow(page), { timeout: 3_000 }).toBe(SHADOW_LIGHT);
        expect(hydration.errors, 'erreurs d\'hydratation').toEqual([]);
    } finally {
        await context.close();
    }
});

test('toucher, « réduire les animations » : mode changé d\'un coup, aucune transition de l\'icône', async ({ browser }, testInfo) => {
    const { context, page } = await openHome(browser, testInfo, 'sombre', 'reduce');
    try {
        const button = await themeButton(page);
        await button.click();
        await expect(page.locator('html')).not.toHaveClass(/(^|\s)dark(\s|$)/);
        expect(await shadowNow(page), 'icône changée tout de suite').toBe(SHADOW_LIGHT);
        await page.waitForTimeout(300);
        expect((await probe(page)).transitions, 'aucune transition de l\'icône').toBe(0);
    } finally {
        await context.close();
    }
});

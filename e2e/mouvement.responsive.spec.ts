/**
 * Lot « Mouvement et retours » — chaque brique de /vitrine-design dans un vrai navigateur, animations normales puis réduites.
 *  A. Animations normales : coche sur le bouton touché après la réussite, jamais après un échec, focus gardé ; ligne retirée :
 *     copie inerte puis rien ; feuille : fond assombri, focus rendu au bouton, copie inerte sans rôle ni identifiant.
 *  B. « Réduire les animations » (réglage du téléphone) : mêmes résultats, aucune copie, aucune animation de plus de 1 ms.
 *  C. Téléphone Android : la rangée tirée au-delà du bord résiste puis revient à sa place ; la page entière jamais.
 *  D. 320 et 1 440 px : contrôle responsive de la section.
 * Captures : .e2e-captures/captures-responsive/mouvement-vitrine-<état>__<largeur>__<thème>.jpg.
 */
import fs from 'node:fs';
import path from 'node:path';
import type { Page } from '@playwright/test';
import { test, expect, openAnonymousContext } from './support/fixtures';
import { E2E_OUTPUT_DIR } from './support/demo-ids';
import { MOBILE } from './support/devices';

const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');

async function shotSection(page: Page, name: string): Promise<void> {
    fs.mkdirSync(SHOTS, { recursive: true });
    await page.locator('section[aria-labelledby="v-mouvement"]').screenshot({ path: path.join(SHOTS, `mouvement-vitrine-${name}.jpg`), type: 'jpeg', quality: 82, caret: 'hide', scale: 'css' });
}

/** Note chaque copie inerte posée par les départs animés (150 ms : trop court pour un sondage). */
async function watchGhosts(page: Page): Promise<void> {
    await page.evaluate(() => {
        const w = window as unknown as { __copies: { inert: boolean; hidden: boolean; named: number }[] };
        w.__copies = [];
        new MutationObserver((records) => {
            for (const r of records) for (const n of r.addedNodes) {
                if (n instanceof HTMLElement && n.hasAttribute('data-ev-depart')) {
                    w.__copies.push({ inert: n.inert, hidden: n.getAttribute('aria-hidden') === 'true', named: n.querySelectorAll('[id],[role],[aria-modal]').length + (n.id || n.getAttribute('role') ? 1 : 0) });
                }
            }
        }).observe(document.body, { childList: true, subtree: true });
    });
}
const ghosts = (page: Page): Promise<{ inert: boolean; hidden: boolean; named: number }[]> =>
    page.evaluate(() => (window as unknown as { __copies: { inert: boolean; hidden: boolean; named: number }[] }).__copies);

for (const reduced of [false, true]) {
    test(reduced ? 'B. animations réduites : mêmes résultats, rien ne bouge' : 'A. animations normales : coche, liste, feuille', async ({ browser }, testInfo) => {
        test.setTimeout(90_000);
        const context = await openAnonymousContext(browser, testInfo, reduced ? 'sombre' : 'clair', { reducedMotion: reduced ? 'reduce' : 'no-preference', viewport: { width: 390, height: 844 } });
        try {
            const page = await context.newPage();
            await page.goto('/vitrine-design');
            await page.waitForLoadState('networkidle');
            await watchGhosts(page);

            // 1. Succès : la coche se pose sur le bouton touché, après la réponse ; il garde le focus et retrouve son texte
            const save = page.getByRole('button', { name: 'Enregistrer les modifications' });
            await save.click();
            await expect(save).toHaveAttribute('aria-busy', 'true');
            await expect(save).not.toHaveAttribute('data-ev-fait', '');
            await expect(save).toHaveAttribute('data-ev-fait', '', { timeout: 3_000 });
            await shotSection(page, `${reduced ? 'reduit' : 'normal'}__390__${reduced ? 'sombre' : 'clair'}`);
            await expect(save).not.toHaveAttribute('data-ev-fait', '', { timeout: 3_000 });
            await expect(save).toBeEnabled();

            // 2. Échec : jamais de coche
            const fail = page.getByRole('button', { name: 'Essayer un échec' });
            await fail.click();
            await expect(page.getByText('Enregistrement impossible. Vérifiez votre connexion.')).toBeVisible();
            await page.waitForTimeout(300);
            await expect(fail).not.toHaveAttribute('data-ev-fait', '');

            // 3. Liste : la ligne part, les autres restent, aucune trace ensuite
            const list = page.getByRole('list', { name: 'Liste de démonstration' });
            await expect(list.getByRole('listitem')).toHaveCount(3);
            await list.getByRole('button', { name: 'Retirer Nuit du Sabar' }).click();
            await expect(list.getByRole('listitem')).toHaveCount(2);
            await page.waitForTimeout(400);
            expect(await list.locator('[data-ev-depart]').count(), 'copie de la ligne retirée').toBe(0);

            // 4. Feuille : focus dedans, puis rendu au bouton
            const before = (await ghosts(page)).length;
            const opener = page.getByRole('button', { name: 'Ouvrir la feuille' });
            await opener.click();
            const dialog = page.getByRole('dialog', { name: 'Votre sélection' });
            await expect(dialog).toBeVisible();
            await page.keyboard.press('Escape');
            await expect(dialog).toBeHidden();
            await expect(opener).toBeFocused();
            await page.waitForTimeout(400);
            expect(await page.locator('[data-ev-depart]').count(), 'plus aucune copie').toBe(0);

            const seen = await ghosts(page);
            if (reduced) {
                expect(seen, 'animations réduites : aucune copie').toEqual([]);
                const long = await page.evaluate(() => document.getAnimations().filter((a) => Number(a.effect?.getComputedTiming().duration ?? 0) > 1).length);
                expect(long, 'aucune animation de plus de 1 ms').toBe(0);
            } else {
                expect(before, 'une copie pour la ligne retirée').toBe(1);
                expect(seen.length, 'une copie pour la feuille fermée').toBe(2);
                for (const g of seen) expect(g).toEqual({ inert: true, hidden: true, named: 0 });
            }
        } finally {
            await context.close();
        }
    });
}

test('C. Android : la rangée résiste au bout puis revient ; la page ne bouge pas', async ({ browser }, testInfo) => {
    test.setTimeout(90_000);
    const { browserName: _browserName, ...phone } = MOBILE;
    const context = await openAnonymousContext(browser, testInfo, 'clair', { ...phone, reducedMotion: 'no-preference' });
    try {
        const page = await context.newPage();
        await page.goto('/vitrine-design');
        await page.waitForLoadState('networkidle');
        const row = page.getByRole('group', { name: 'Rangée de démonstration' });
        await row.scrollIntoViewIfNeeded();
        const cdp = await context.newCDPSession(page);
        const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', x: number, y: number): Promise<unknown> =>
            cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
        const shift = (): Promise<number> => row.evaluate((el) => new DOMMatrixReadOnly(getComputedStyle(el).transform).m41);

        // Le module arrive quand le navigateur est libre : on recommence le geste jusqu'à ce qu'il soit là
        await expect(async () => {
            const box = (await row.boundingBox())!;
            const y = box.y + box.height / 2;
            await touch('touchStart', 120, y);
            for (let i = 1; i <= 10; i++) await touch('touchMove', 120 + i * 14, y);
            const pulled = await shift();
            await touch('touchEnd', 0, 0);
            expect(pulled, 'la rangée suit un peu').toBeGreaterThan(4);
            expect(pulled, '36 px au plus').toBeLessThanOrEqual(36);
        }).toPass({ timeout: 30_000 });
        await page.waitForTimeout(500);
        expect(await shift(), 'revenue à sa place').toBe(0);

        // Geste vertical au milieu de la page : ni <body> ni <main> ne reçoivent de transformation
        await touch('touchStart', 200, 300);
        for (let i = 1; i <= 10; i++) await touch('touchMove', 200, 300 + i * 20);
        const moved = await page.evaluate(() => [document.documentElement, document.body, document.querySelector('main')].map((el) => (el ? el.style.transform : '')));
        await touch('touchEnd', 0, 0);
        expect(moved, 'la page entière ne reçoit jamais le rebond').toEqual(['', '', '']);
    } finally {
        await context.close();
    }
});

test('D. 320 et 1 440 px : la section tient dans la largeur', async ({ browser }, testInfo) => {
    test.setTimeout(90_000);
    for (const [width, height, theme] of [[320, 640, 'sombre'], [1440, 900, 'clair']] as const) {
        const context = await openAnonymousContext(browser, testInfo, theme, { reducedMotion: 'reduce', viewport: { width, height } });
        try {
            const page = await context.newPage();
            await page.goto('/vitrine-design');
            const section = page.locator('section[aria-labelledby="v-mouvement"]');
            await section.scrollIntoViewIfNeeded();
            // Interrupteur de la vitrine : il pose et retire la règle pour toute la page
            const toggle = page.getByRole('switch', { name: /réduire les animations/i });
            await toggle.click();
            await expect(page.locator('html')).toHaveAttribute('data-ev-reduit', '');
            await toggle.click();
            await expect(page.locator('html')).not.toHaveAttribute('data-ev-reduit', '');
            const report = await section.evaluate((el) => {
                const limit = document.documentElement.clientWidth;
                const inRow = (n: Element): boolean => n.closest('.overflow-x-auto') !== null;
                return {
                    page: document.documentElement.scrollWidth <= limit,
                    out: [...el.querySelectorAll('*')].filter((n) => !inRow(n) && n.getBoundingClientRect().right > limit + 1).length,
                    small: [...el.querySelectorAll('button')].filter((b) => { const r = b.getBoundingClientRect(); return r.width > 0 && (r.width < 44 || r.height < 44); }).length,
                };
            });
            expect(report, `${width} px`).toEqual({ page: true, out: 0, small: 0 });
            await shotSection(page, `reduit__${width}__${theme}`);
        } finally {
            await context.close();
        }
    }
});

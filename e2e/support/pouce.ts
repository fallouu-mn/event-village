/**
 * Lot « Pouce » (partenaires, équipe, administration) — gestes communs des écrans à une action principale : menu « Plus » (ou
 * « Gérer »), espaces du scanner, rubriques d'un événement. Remplace les onglets et les boutons que ces écrans n'affichent
 * plus tous à la fois ; les vérifications des parcours ne changent pas.
 */
import { expect, type Locator, type Page } from '@playwright/test';

function escapeRe(s: string): string {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Ouvre le menu « Plus » (ou « Gérer ») de l'écran, ou celui de `about` quand il y en a un par carte ; rend sa feuille. */
export async function openMore(page: Page, opts: { label?: 'Plus' | 'Gérer'; about?: string; within?: Locator } = {}): Promise<Locator> {
    const label = opts.label ?? 'Plus';
    const name = opts.about ? new RegExp(`^${label}\\s*: ${escapeRe(opts.about)}`) : new RegExp(`^${label}\\s*: `);
    await (opts.within ?? page).getByRole('button', { name }).filter({ visible: true }).first().click();
    const sheet = page.getByRole('dialog', { name: label, exact: true });
    await expect(sheet, `menu « ${label} » ouvert`).toBeVisible();
    return sheet;
}

/** Ligne du menu : bouton ou lien. */
export function moreRow(sheet: Locator, action: RegExp): Locator {
    return sheet.getByRole('button', { name: action }).or(sheet.getByRole('link', { name: action })).first();
}

/** Ouvre le menu, touche une action ; la feuille se ferme d'elle-même. */
export async function chooseMore(page: Page, action: RegExp, opts: Parameters<typeof openMore>[1] = {}): Promise<void> {
    const sheet = await openMore(page, opts);
    await moreRow(sheet, action).click();
}

// ── Scanner ────────────────────────────────────────────────────────────────

/** Mode en cours du contrôle (caméra ou saisie), lu sur l'écran. */
export async function expectScanMode(page: Page, mode: 'camera' | 'manual', what = 'scanner'): Promise<void> {
    await expect(page.locator('[data-scan-mode]').first(), `${what} : mode ${mode === 'camera' ? 'caméra' : 'saisie manuelle'}`)
        .toHaveAttribute('data-scan-mode', mode, { timeout: 30_000 });
}

/** « Guichet » et « Caisse » s'ouvrent depuis « Plus » ; « Revenir au contrôle » ramène à la caméra. */
export async function openScannerArea(page: Page, area: 'guichet' | 'caisse' | 'contrôle'): Promise<void> {
    const back = page.getByRole('button', { name: /^revenir au contr[ôo]le$/i });
    if (area === 'contrôle') {
        if (await back.isVisible()) await back.click();
        await expectScanMode(page, 'camera', 'retour au contrôle');
        return;
    }
    await chooseMore(page, area === 'guichet' ? /^guichet/i : /^caisse/i);
    await expect(page.getByRole('heading', { level: 2, name: area === 'guichet' ? 'Guichet' : 'Caisse', exact: true }), `espace « ${area} »`).toBeVisible();
}

// ── Fiche d'un événement : cinq onglets, deux rubriques au plus par onglet ─────────────────────────────────

const PLACES: Readonly<Record<string, { tab: string; rubrique?: string }>> = {
    apercu: { tab: 'Aperçu', rubrique: 'Chiffres' },
    infos: { tab: 'Aperçu', rubrique: 'Infos' },
    ventes: { tab: 'Ventes' },
    tables: { tab: 'Ventes', rubrique: 'Tables' },
    invitations: { tab: 'Invitations' },
    entrees: { tab: 'Entrées', rubrique: 'Passages' },
    equipe: { tab: 'Entrées', rubrique: 'Équipe' },
    caisse: { tab: 'Caisse', rubrique: 'Caisses' },
    cloture: { tab: 'Caisse', rubrique: 'Clôture' },
};

export type Pilotage = 'apercu' | 'infos' | 'ventes' | 'tables' | 'invitations' | 'entrees' | 'equipe' | 'caisse' | 'cloture';

/** Rubrique affichée : son onglet est sélectionné, et son choix quand l'onglet en a deux. */
export async function expectPilotage(page: Page, where: Pilotage): Promise<void> {
    const place = PLACES[where];
    await expect(page.getByRole('tab', { name: place.tab, exact: true, selected: true })).toBeVisible({ timeout: 30_000 });
    if (place.rubrique) await expect(page.getByRole('radio', { name: place.rubrique, exact: true })).toHaveAttribute('aria-checked', 'true');
}

/** Ouvre une rubrique comme l'organisateur : l'onglet, puis le choix en tête. */
export async function openPilotage(page: Page, where: Pilotage): Promise<void> {
    const place = PLACES[where];
    await page.getByRole('tab', { name: place.tab, exact: true }).click();
    if (place.rubrique) await page.getByRole('radio', { name: place.rubrique, exact: true }).click();
    await expectPilotage(page, where);
}

// ── Côté client : barres fixes ─────────────────────────────────────────────

/** Fin de la page : tout ce qui se lit s'arrête au-dessus de la barre fixe, pied de page compris. */
export async function expectEndReadable(page: Page, bar: Locator, what: string): Promise<void> {
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(300);
    const top = (await bar.boundingBox())?.y ?? 0;
    const hidden = await page.evaluate((limit) => {
        const under: string[] = [];
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        for (let n = walker.nextNode(); n; n = walker.nextNode()) {
            const text = (n.textContent ?? '').trim();
            const el = n.parentElement;
            if (!text || !el || el.closest('script, style, noscript, [aria-hidden="true"], .sr-only')) continue;
            let fixed = false;
            for (let p: HTMLElement | null = el; p; p = p.parentElement) if (['fixed', 'sticky'].includes(getComputedStyle(p).position)) fixed = true;
            if (fixed) continue;
            const range = document.createRange();
            range.selectNodeContents(n);
            const r = range.getBoundingClientRect();
            if (r.width > 1 && r.height > 1 && r.bottom > limit + 1) under.push(`${text.slice(0, 60)} (${Math.round(r.bottom)} > ${Math.round(limit)})`);
        }
        return under;
    }, top);
    expect(hidden, `${what} : rien n'est caché sous la barre en fin de page`).toEqual([]);
    await page.evaluate(() => window.scrollTo(0, 0));
}

/**
 * Clavier du téléphone (320 px de haut) simulé : le navigateur réduit `visualViewport` sans réduire la page. L'action reste
 * au-dessus, le champ en cours de saisie aussi. Clavier refermé ensuite.
 */
export async function expectAboveKeyboard(page: Page, action: Locator, field: Locator, what: string): Promise<void> {
    const KEYBOARD = 320;
    const set = (covered: number): Promise<void> => page.evaluate((c) => {
        const view = window.visualViewport as VisualViewport;
        Object.defineProperty(view, 'height', { configurable: true, get: () => window.innerHeight - c });
        view.dispatchEvent(new Event('resize'));
    }, covered);
    await set(KEYBOARD);
    await page.waitForTimeout(300);
    const limit = (page.viewportSize()?.height ?? 0) - KEYBOARD;
    const [a, f] = [await action.boundingBox(), await field.boundingBox()];
    expect(a, `${what} : bouton affiché, clavier ouvert`).not.toBeNull();
    if (a) {
        expect(a.y + a.height, `${what} : bouton au-dessus du clavier`).toBeLessThanOrEqual(limit);
        expect(a.y, `${what} : bouton à l'écran`).toBeGreaterThanOrEqual(0);
        if (f) expect(f.y + f.height, `${what} : champ en cours de saisie au-dessus de la barre`).toBeLessThanOrEqual(a.y);
    }
    await set(0);
    await page.waitForTimeout(100);
}

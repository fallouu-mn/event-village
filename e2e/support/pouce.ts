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

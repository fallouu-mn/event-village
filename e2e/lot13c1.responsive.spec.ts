/**
 * Lot 13c-1 — parrainage des prestataires, de bout en bout sur le serveur construit (job « responsive » de la CI : nom en
 * « …responsive.spec.ts »).
 *  - portefeuille du client de démonstration (session déjà préparée) : carte « Inviter et gagner » avec les deux boutons
 *    côte à côte, simulateur, filleuls clients et prestataires (prénom et initiale) ;
 *  - inscription pro ouverte par le lien « Inviter un prestataire » (?ref=<code du client>) : code prérempli et bandeau
 *    « Invitée par Awa C. » (prénom et initiale du client de démonstration).
 * Données propres au spec : deux filleuls du client de démonstration (un client, un prestataire), créés par le rôle de
 * service ; la graine de démonstration n'est pas modifiée autrement.
 * AUCUNE connexion dans le spec (quota de connexions par adresse du job) : session préparée « client », inscription pro sans
 * session. Pour chaque thème (clair, sombre) et chaque largeur (390 et 1 440 px) : contrôle responsive (0 défaut bloquant)
 * et capture. Captures : .e2e-captures/captures-responsive/l13c1-<écran>__<largeur>__<thème>.jpg (publiées sur ci-results).
 */
import fs from 'node:fs';
import path from 'node:path';
import type { Browser, BrowserContext, Page, TestInfo } from '@playwright/test';
import { test, expect, projectContextOptions, type ThemeKey } from './support/fixtures';
import { E2E_OUTPUT_DIR } from './support/demo-ids';
import { createClientAccount, serviceClient, userIdByEmail } from './support/service';
import { runResponsiveChecks } from './support/responsive-checks';
import { requireStorageState, roleSpec } from './support/accounts';

test.describe.configure({ mode: 'serial' });

const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
const THEMES: ReadonlyArray<{ key: ThemeKey; scheme: 'light' | 'dark' }> = [{ key: 'clair', scheme: 'light' }, { key: 'sombre', scheme: 'dark' }];
const WIDTHS = [
    { width: 390, height: 844, phone: true },
    { width: 1440, height: 900, phone: false },
] as const;

interface Seeded { code: string; sponsorLabel: string }
let seeded: Seeded | null = null;

async function seed(): Promise<Seeded> {
    const admin = serviceClient();
    const sponsorId = await userIdByEmail(roleSpec('client').email());
    const { data: sponsor, error } = await admin.from('users').select('referral_code, first_name, last_name').eq('id', sponsorId).single();
    if (error || !sponsor?.referral_code) throw new Error(`[e2e] code du client de démonstration : ${error?.message ?? 'absent'}`);
    // Deux filleuls du client de démonstration, s'ils n'existent pas encore (spec rejoué)
    const { data: existing } = await admin.from('referral_relationships').select('referral_type').eq('sponsor_id', sponsorId);
    const types = new Set((existing ?? []).map((r) => String(r.referral_type)));
    const link = async (label: string, type: 'CLIENT_TO_CLIENT' | 'CLIENT_TO_PRESTATAIRE', rates: [number, number, number]) => {
        if (types.has(type)) return;
        const f = await createClientAccount(label);
        const expires = new Date(Date.now() + rates[2] * 30 * 24 * 3600_000).toISOString();
        const { error: relErr } = await admin.from('referral_relationships').insert({
            sponsor_id: sponsorId, referred_id: f.userId, referral_type: type, sponsor_status_at_creation: 'STANDARD',
            rate_n1_at_creation: rates[0], rate_n2_at_creation: rates[1], duration_months: rates[2], expires_at: expires, is_active: true,
        });
        if (relErr) throw new Error(`[e2e] relation ${type} : ${relErr.message}`);
    };
    await link('l13c1-filleul-client', 'CLIENT_TO_CLIENT', [5, 2, 12]);
    await link('l13c1-filleul-presta', 'CLIENT_TO_PRESTATAIRE', [7, 2, 24]);
    const first = String(sponsor.first_name ?? '').trim();
    const last = String(sponsor.last_name ?? '').trim();
    return { code: String(sponsor.referral_code), sponsorLabel: last ? `${first} ${last.charAt(0).toUpperCase()}.` : first };
}

/**
 * Lot « Next 16 » (run 972 : deux #partenaire-code-invitation, sombre) : la page est servie en flux sous app/partner/loading.tsx.
 * React 19.3 retarde la révélation du segment arrivé (`$RC` → état `$~`, `$RV` groupé jusqu'à 300 ms) ; si l'annonce de la
 * session arrive dans cette fenêtre, la page est rendue par le navigateur (frontière « en attente » mise à jour :
 * retrySuspenseComponentWithoutHydrating, sans erreur) et la copie du serveur, CACHÉE dans le segment (`<div hidden
 * id="S:…">`, section « 4. Invitation » vide), reste dans le DOM jusqu'à `$RV`. Rien de visible pour l'utilisatrice ; le
 * contrôle strict attend donc la fin du flux (plus aucun segment caché), puis compte les champs comme avant.
 */
async function streamRevealed(page: Page): Promise<void> {
    await page.waitForFunction(() => document.readyState !== 'loading' && !document.querySelector('div[hidden][id^="S:"]'), null, { timeout: 30_000 });
}

async function settle(page: Page): Promise<void> {
    await page.evaluate(() => document.fonts.ready.then(() => true));
    await page.waitForLoadState('networkidle', { timeout: 3_000 }).catch(() => undefined);
    await page.evaluate(() => new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); }));
    await page.waitForTimeout(400); // fin des transitions (≤ 300 ms)
}

async function shot(page: Page, name: string, width: number, theme: ThemeKey): Promise<void> {
    fs.mkdirSync(SHOTS, { recursive: true });
    await page.screenshot({ path: path.join(SHOTS, `l13c1-${name}__${width}__${theme}.jpg`), type: 'jpeg', quality: 80, caret: 'hide', scale: 'css', fullPage: true });
}

async function checkLayout(page: Page, width: number, phone: boolean, label: string): Promise<void> {
    const r = await runResponsiveChecks(page, { width, phone });
    expect(r.blocking, `${label} (${width} px) : défauts bloquants\n${r.blocking.join('\n')}`).toEqual([]);
}

async function themedContext(browser: Browser, testInfo: TestInfo, scheme: 'light' | 'dark', storageState?: string): Promise<BrowserContext> {
    const context = await browser.newContext({ ...projectContextOptions(testInfo), colorScheme: scheme, ...(storageState ? { storageState } : {}) });
    await context.addInitScript((value: string) => {
        try { window.localStorage.setItem('ev-theme', value); } catch { /* document opaque */ }
        document.cookie = `ev-theme=${value}; path=/`;
    }, scheme);
    return context;
}

for (const theme of THEMES) {
    test(`portefeuille (deux boutons) et inscription pro avec code · ${theme.key} (390 et 1 440 px)`, async ({ browser }, testInfo) => {
        test.setTimeout(300_000);
        seeded ??= await seed();
        const d = seeded;

        // ── Portefeuille ─────────────────────────────────────────────────────────────────────────────────────────────
        const cli = await themedContext(browser, testInfo, theme.scheme, requireStorageState('client'));
        const wp = await cli.newPage();
        for (const w of WIDTHS) {
            await wp.setViewportSize({ width: w.width, height: w.height });
            await wp.goto('/wallet');
            await expect(wp.getByRole('heading', { name: 'Inviter et gagner' })).toBeVisible({ timeout: 30_000 });
            const client = wp.getByRole('button', { name: 'Inviter un client', exact: true });
            const provider = wp.getByRole('button', { name: 'Inviter un prestataire', exact: true });
            await expect(client).toBeVisible();
            await expect(provider).toBeVisible();
            const [a, b] = [await client.boundingBox(), await provider.boundingBox()];
            expect(a && b && Math.abs(a.y - b.y) < 4, 'deux boutons côte à côte (même ligne)').toBeTruthy();
            await expect(wp.locator('[data-simulateur]')).toContainText('vous gagnez environ');
            // Filleuls en prénom et initiale (au moins un de chaque, créés par le spec s'il n'y en avait pas)
            await expect(wp.locator('[data-filleuls="prestataires"] li').first()).toBeVisible();
            await expect(wp.locator('[data-filleuls="clients"] li').first()).toBeVisible();
            // Jamais un numéro de filleul à l'écran (neuf chiffres d'un mobile sénégalais, avec ou sans indicatif)
            await expect(wp.locator('[data-filleuls]').first()).not.toContainText(/(\+?221)?\s?7[05-8](\s?\d){7}/);
            await settle(wp);
            await checkLayout(wp, w.width, w.phone, `portefeuille ${theme.key}`);
            await shot(wp, 'portefeuille', w.width, theme.key);
        }
        await cli.close();

        // ── Inscription pro par le lien « Inviter un prestataire » ──────────────────────────────────────────────────
        const anon = await themedContext(browser, testInfo, theme.scheme);
        const rp = await anon.newPage();
        for (const w of WIDTHS) {
            await rp.setViewportSize({ width: w.width, height: w.height });
            await rp.goto(`/partner/register?ref=${encodeURIComponent(d.code)}`);
            await streamRevealed(rp);
            await expect(rp.locator('#partenaire-code-invitation')).toHaveValue(d.code, { timeout: 30_000 });
            await expect(rp.locator('[data-invitee-par]')).toHaveText(`Invitée par ${d.sponsorLabel}`, { timeout: 15_000 });
            await settle(rp);
            await checkLayout(rp, w.width, w.phone, `inscription pro ${theme.key}`);
            await shot(rp, 'inscription-pro-invitee', w.width, theme.key);
        }
        await anon.close();
    });
}

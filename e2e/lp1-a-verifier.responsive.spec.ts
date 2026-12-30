/**
 * Lot P1 (D3) — écran du client quand l'argent est encaissé mais l'achat non confirmable, dans un vrai navigateur, sur le
 * serveur construit. Rapport : docs/audit/lot-p1.md. Le paiement en attente du client de démonstration est lu pour de vrai ;
 * seul le champ under_review de la réponse est posé (la base ne change pas : d'autres specs lisent ce paiement).
 * 320 px clair et 390 px sombre : texte exact, aucun bouton d'annulation, support à portée, contrôle responsive.
 * Captures : .e2e-captures/captures-responsive/lp1-a-verifier__<largeur>__<thème>.jpg
 */
import fs from 'node:fs';
import path from 'node:path';
import { test, expect, openRoleContext } from './support/fixtures';
import { E2E_OUTPUT_DIR, readDemoIds } from './support/demo-ids';
import { runResponsiveChecks } from './support/responsive-checks';

/** La référence du paiement est affichée entière, copiable. */
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');

for (const v of [{ width: 320, height: 640, theme: 'clair' as const }, { width: 390, height: 844, theme: 'sombre' as const }]) {
    test(`Paiement reçu, en cours de vérification — ${v.width} px ${v.theme}`, async ({ browser }, testInfo) => {
        test.setTimeout(90_000);
        const id = readDemoIds().payments.pending;
        const context = await openRoleContext(browser, testInfo, 'client', v.theme, { reducedMotion: 'reduce' });
        try {
            const page = await context.newPage();
            await page.setViewportSize({ width: v.width, height: v.height });
            let asked = 0;
            await page.route(`**/api/payments/${id}/status*`, async (route) => {
                asked++;
                const res = await route.fetch();
                await route.fulfill({ response: res, json: { ...(await res.json()), under_review: true } });
            });
            await page.goto(`/paiement/${id}`);
            await expect(page.locator('#payment-status-title')).toHaveText('Vérification en cours', { timeout: 30_000 });
            await expect(page.getByText('Paiement reçu, en cours de vérification. Nous vous contactons rapidement.')).toBeVisible();
            await expect(page.getByRole('link', { name: 'Contacter le support' })).toHaveAttribute('href', '/aide');
            await expect(page.getByRole('button', { name: /annuler/i })).toHaveCount(0);
            await expect(page.getByRole('link', { name: /réessayer/i })).toHaveCount(0);
            const after = asked;
            await page.waitForTimeout(6_000);
            expect(asked, 'la page n’interroge plus le serveur').toBe(after);
            await page.evaluate(() => document.fonts.ready.then(() => true));
            fs.mkdirSync(SHOTS, { recursive: true });
            await page.screenshot({ path: path.join(SHOTS, `lp1-a-verifier__${v.width}__${v.theme}.jpg`), type: 'jpeg', quality: 85, scale: 'css', fullPage: true });
            const r = await runResponsiveChecks(page, { width: v.width, phone: true, references: [UUID] });
            expect(r.blocking, r.blocking.join('\n')).toEqual([]);
        } finally {
            await context.close();
        }
    });
}

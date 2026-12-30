/**
 * Lot P1-bis — « Versements à reprendre » dans un vrai navigateur, sur le serveur construit. Rapport : docs/audit/lot-p1bis.md.
 * Liste imposée (identifiants inconnus de la base) et décisions imposées : aucun versement ni paiement réel n'est touché.
 * 320 px clair et 390 px sombre : versement bloqué par une seconde transaction, « Constater non versé » (texte à retaper),
 * versement marqué versé que SamirPay dit échoué (« Marquer vérifié », « Remettre à payer »), paiement à vérifier (« Livrer l'achat »,
 * « Rembourser »), contrôle responsive de l'écran et des boîtes.
 * Captures : .e2e-captures/captures-responsive/lp1bis-<écran>__<largeur>__<thème>.jpg
 */
import fs from 'node:fs';
import path from 'node:path';
import type { Page } from '@playwright/test';
import { test, expect, openRoleContext } from './support/fixtures';
import { E2E_OUTPUT_DIR } from './support/demo-ids';
import { runResponsiveChecks } from './support/responsive-checks';

const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
const SECOND = 'a1b8c4ba-28ef-43ab-9ed1-b0cfd23e4a01';
const UNSURE = 'a1b8c4ba-28ef-43ab-9ed1-b0cfd23e4a02';
const REVIEW = 'a1b8c4ba-28ef-43ab-9ed1-b0cfd23e4a03';
const WRONG = 'a1b8c4ba-28ef-43ab-9ed1-b0cfd23e4a04';
const NOTE = 'Vérifié dans le tableau de bord SamirPay';
const ITEMS = [
    {
        id: UNSURE, kind: 'WITHDRAWAL', kind_label: 'Retrait', state: 'INCERTAIN', state_label: 'Issue incertaine', since: '2026-12-29T18:30:00.000Z', amount: 48_500,
        beneficiary: '76 ••• •• 18', event_title: null, block_label: null, can_resend: false, can_mark_paid: true, can_mark_not_sent: true,
        advice: 'Vérifiez auprès du support SamirPay. Si le versement est parti, marquez-le versé avec sa référence.',
    },
    {
        id: SECOND, kind: 'TICKET_REFUND', kind_label: 'Remboursement d’un billet', state: 'BLOQUE', state_label: 'Bloqué', since: '2026-12-29T19:05:00.000Z', amount: 5_250,
        beneficiary: '77 ••• •• 34', event_title: 'Croisière musicale vers Gorée', block_label: 'Une seconde transaction a été reçue : une décision est attendue',
        can_resend: 'AFTER_CHECK', can_mark_paid: true, can_mark_not_sent: false, advice: 'L’argent est peut-être déjà parti : vérifiez dans SamirPay avant de décider.',
        resend_warning: 'SamirPay a annoncé une seconde transaction pour ce versement. Ne le renvoyez que si vous êtes sûr que l’argent n’est pas arrivé.',
    },
    {
        id: WRONG, kind: 'TICKET_REFUND', kind_label: 'Remboursement d’un billet', state: 'A_VERIFIER', state_label: 'Issue contraire chez SamirPay', since: '2026-12-29T21:40:00.000Z', amount: 7_350,
        beneficiary: '78 ••• •• 02', event_title: 'Croisière musicale vers Gorée', block_label: null, can_resend: false, can_mark_paid: false, can_mark_not_sent: false,
        advice: 'Ce versement est marqué versé, mais SamirPay dit qu’il a échoué : le bénéficiaire n’a peut-être rien reçu.',
        can_clear_alert: true, transaction_field: 'OPTIONAL', can_repay: true,
    },
    {
        id: REVIEW, kind: 'PAYMENT', kind_label: 'Paiement reçu, achat non confirmé', state: 'A_VERIFIER', state_label: 'À vérifier', since: '2026-12-30T08:10:00.000Z', amount: 10_500,
        beneficiary: '70 ••• •• 61', event_title: 'Nuit du Sabar — édition d’automne', block_label: null, can_resend: false, can_mark_paid: false, can_mark_not_sent: false,
        advice: 'Livrez l’achat ou remboursez le client.', can_close_review: true,
    },
];

for (const v of [{ width: 320, height: 640, theme: 'clair' as const }, { width: 390, height: 844, theme: 'sombre' as const }]) {
    test(`Versements à reprendre : décisions du lot P1-bis — ${v.width} px ${v.theme}`, async ({ browser }, testInfo) => {
        test.setTimeout(120_000);
        const context = await openRoleContext(browser, testInfo, 'fumee-superadmin', v.theme, { reducedMotion: 'reduce' });
        try {
            const page = await context.newPage();
            await page.setViewportSize({ width: v.width, height: v.height });
            let items = ITEMS;
            const sent: { url: string; body: Record<string, unknown> }[] = [];
            await page.route(/\/api\/admin\/refunds(\?.*)?$/, (route) => route.fulfill({ json: { items, total: items.length } }));
            await page.route(/\/api\/admin\/(payments|cashouts)\/[0-9a-f-]{36}\/[a-z-]+$/, (route) => {
                const body = route.request().postDataJSON() as Record<string, unknown>;
                sent.push({ url: new URL(route.request().url()).pathname, body });
                items = items.filter((i) => !route.request().url().includes(i.id));
                return route.fulfill({ json: { ok: true, decision: body.decision, refund_sent: true, status: 'ECHOUE', kind: 'WITHDRAWAL' } });
            });
            const check = async (name: string) => {
                await page.evaluate(() => document.fonts.ready.then(() => true));
                fs.mkdirSync(SHOTS, { recursive: true });
                await page.screenshot({ path: path.join(SHOTS, `lp1bis-${name}__${v.width}__${v.theme}.jpg`), type: 'jpeg', quality: 85, scale: 'css' });
                const r = await runResponsiveChecks(page, { width: v.width, phone: true });
                expect(r.blocking, `${name}\n${r.blocking.join('\n')}`).toEqual([]);
            };
            const visible = (p: Page, name: RegExp) => p.getByRole('button', { name }).filter({ visible: true });

            await page.goto('/admin/finance');
            await expect(page.getByRole('heading', { name: 'Versements à reprendre' })).toBeVisible({ timeout: 30_000 });
            await page.waitForLoadState('networkidle');
            await visible(page, /^Livrer l’achat payé/).scrollIntoViewIfNeeded();
            await page.waitForTimeout(800); // défilement terminé avant la capture
            await check('liste');

            // « Constater non versé » : avertissement, et rien ne s'active sans le texte retapé
            await visible(page, /^Constater non versé/).click();
            const dialog = page.getByRole('alertdialog');
            await expect(dialog.getByText('Un envoi a peut-être eu lieu'), 'avertissement à l’écran dès l’ouverture, sans défiler').toBeInViewport({ ratio: 1 });
            await expect(dialog.getByText(/faites chercher ce versement dans le journal du serveur/)).toBeInViewport({ ratio: 0.8 });
            await check('non-verse-avertissement');
            await dialog.getByLabel(/^Référence du support SamirPay/).fill('SUP-1');
            await dialog.getByLabel(/^Motif/).fill(NOTE);
            const confirm = dialog.getByRole('button', { name: 'Constater non versé' });
            await expect(confirm, 'motif et référence ne suffisent pas').toBeDisabled();
            await dialog.getByLabel(/écrivez « NON PARTI »/).fill('non');
            await expect(confirm).toBeDisabled();
            await dialog.getByLabel(/écrivez « NON PARTI »/).fill('NON PARTI');
            await expect(confirm).toBeEnabled();
            await check('non-verse');
            await dialog.getByRole('button', { name: 'Annuler' }).click();
            await expect(dialog).toBeHidden();
            expect(sent, 'rien n’est envoyé sans confirmation').toEqual([]);

            // « Renvoyer » sur une seconde transaction : le risque est dit
            await visible(page, /^Renvoyer le versement/).click();
            await expect(dialog.getByText('Risque de payer deux fois')).toBeVisible();
            await check('renvoyer');
            await dialog.getByRole('button', { name: 'Annuler' }).click();
            await expect(dialog).toBeHidden();

            // Marqué versé à tort : « Marquer vérifié » accepte l'identifiant d'une autre transaction ; « Remettre à payer » avertit d'abord
            await visible(page, /^Marquer vérifié le versement/).click();
            await expect(dialog.getByText(/L’alerte n’est close que s’il dit que ce versement a réussi/)).toBeVisible();
            await expect(dialog.getByLabel(/^Identifiant de la transaction SamirPay, facultatif/)).toBeVisible();
            await check('verifie');
            await dialog.getByRole('button', { name: 'Annuler' }).click();
            await expect(dialog).toBeHidden();
            await visible(page, /^Remettre à payer le versement/).click();
            await expect(dialog.getByText('Risque de payer deux fois'), 'avertissement à l’écran dès l’ouverture, sans défiler').toBeInViewport({ ratio: 1 });
            const repay = dialog.getByRole('button', { name: 'Remettre à payer' });
            await dialog.getByLabel(/^Justification/).fill(NOTE);
            await expect(repay, 'référence du support obligatoire').toBeDisabled();
            await dialog.getByLabel(/^Référence du support SamirPay/).fill('SUP-2');
            await check('remettre-a-payer');
            await repay.click();
            await expect(page.getByText('Versement envoyé')).toBeVisible();
            await expect(visible(page, /^Remettre à payer le versement/)).toHaveCount(0);
            expect(sent.splice(0)).toEqual([{ url: `/api/admin/cashouts/${WRONG}/repay`, body: { reason: NOTE, reference: 'SUP-2' } }]);

            // Paiement à vérifier : rembourser (la note est obligatoire), puis la ligne quitte la liste
            await visible(page, /^Livrer l’achat payé/).click();
            await expect(dialog.getByRole('button', { name: 'Livrer l’achat' }), 'note obligatoire').toBeDisabled();
            await check('livrer');
            await dialog.getByRole('button', { name: 'Annuler' }).click();
            await expect(dialog).toBeHidden();
            await visible(page, /^Rembourser le paiement/).click();
            await expect(dialog.getByText(/pas le montant reçu : comparez-le d’abord dans son tableau de bord/), 'M-4').toBeVisible();
            await dialog.getByRole('textbox').first().fill(NOTE);
            await check('rembourser');
            await dialog.getByRole('button', { name: 'Rembourser' }).click();
            await expect(page.getByText('Remboursement envoyé')).toBeVisible();
            await expect(visible(page, /^Livrer l’achat payé/)).toHaveCount(0);
            expect(sent).toEqual([{ url: `/api/admin/payments/${REVIEW}/review`, body: { decision: 'REFUND', note: NOTE } }]);
        } finally {
            await context.close();
        }
    });
}

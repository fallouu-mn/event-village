# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lp1bis-versements.responsive.spec.ts >> Versements à reprendre : décisions du lot P1-bis — 320 px clair
- Location: e2e/lp1bis-versements.responsive.spec.ts:48:9

# Error details

```
Error: liste
320 px : défilement horizontal (largeur du document 346 px, fenêtre 320 px)
320 px : texte hors de l’écran : span « Issue contraire chez SamirPay » de 165 à 337 px (fenêtre 320 px)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "320 px : défilement horizontal (largeur du document 346 px, fenêtre 320 px)",
+   "320 px : texte hors de l’écran : span « Issue contraire chez SamirPay » de 165 à 337 px (fenêtre 320 px)",
+ ]
```

# Test source

```ts
  1   | /**
  2   |  * Lot P1-bis — « Versements à reprendre » dans un vrai navigateur, sur le serveur construit. Rapport : docs/audit/lot-p1bis.md.
  3   |  * Liste imposée (identifiants inconnus de la base) et décisions imposées : aucun versement ni paiement réel n'est touché.
  4   |  * 320 px clair et 390 px sombre : versement bloqué par une seconde transaction, « Constater non versé » (texte à retaper),
  5   |  * versement marqué versé que SamirPay dit échoué (« Marquer vérifié », « Remettre à payer »), paiement à vérifier (« Livrer l'achat »,
  6   |  * « Rembourser »), contrôle responsive de l'écran et des boîtes.
  7   |  * Captures : .e2e-captures/captures-responsive/lp1bis-<écran>__<largeur>__<thème>.jpg
  8   |  */
  9   | import fs from 'node:fs';
  10  | import path from 'node:path';
  11  | import type { Page } from '@playwright/test';
  12  | import { test, expect, openRoleContext } from './support/fixtures';
  13  | import { E2E_OUTPUT_DIR } from './support/demo-ids';
  14  | import { runResponsiveChecks } from './support/responsive-checks';
  15  | 
  16  | const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
  17  | const SECOND = 'a1b8c4ba-28ef-43ab-9ed1-b0cfd23e4a01';
  18  | const UNSURE = 'a1b8c4ba-28ef-43ab-9ed1-b0cfd23e4a02';
  19  | const REVIEW = 'a1b8c4ba-28ef-43ab-9ed1-b0cfd23e4a03';
  20  | const WRONG = 'a1b8c4ba-28ef-43ab-9ed1-b0cfd23e4a04';
  21  | const NOTE = 'Vérifié dans le tableau de bord SamirPay';
  22  | const ITEMS = [
  23  |     {
  24  |         id: UNSURE, kind: 'WITHDRAWAL', kind_label: 'Retrait', state: 'INCERTAIN', state_label: 'Issue incertaine', since: '2026-12-29T18:30:00.000Z', amount: 48_500,
  25  |         beneficiary: '76 ••• •• 18', event_title: null, block_label: null, can_resend: false, can_mark_paid: true, can_mark_not_sent: true,
  26  |         advice: 'Vérifiez auprès du support SamirPay. Si le versement est parti, marquez-le versé avec sa référence.',
  27  |     },
  28  |     {
  29  |         id: SECOND, kind: 'TICKET_REFUND', kind_label: 'Remboursement d’un billet', state: 'BLOQUE', state_label: 'Bloqué', since: '2026-12-29T19:05:00.000Z', amount: 5_250,
  30  |         beneficiary: '77 ••• •• 34', event_title: 'Croisière musicale vers Gorée', block_label: 'Une seconde transaction a été reçue : une décision est attendue',
  31  |         can_resend: 'AFTER_CHECK', can_mark_paid: true, can_mark_not_sent: false, advice: 'L’argent est peut-être déjà parti : vérifiez dans SamirPay avant de décider.',
  32  |         resend_warning: 'SamirPay a annoncé une seconde transaction pour ce versement. Ne le renvoyez que si vous êtes sûr que l’argent n’est pas arrivé.',
  33  |     },
  34  |     {
  35  |         id: WRONG, kind: 'TICKET_REFUND', kind_label: 'Remboursement d’un billet', state: 'A_VERIFIER', state_label: 'Issue contraire chez SamirPay', since: '2026-12-29T21:40:00.000Z', amount: 7_350,
  36  |         beneficiary: '78 ••• •• 02', event_title: 'Croisière musicale vers Gorée', block_label: null, can_resend: false, can_mark_paid: false, can_mark_not_sent: false,
  37  |         advice: 'Ce versement est marqué versé, mais SamirPay dit qu’il a échoué : le bénéficiaire n’a peut-être rien reçu.',
  38  |         can_clear_alert: true, transaction_field: 'OPTIONAL', can_repay: true,
  39  |     },
  40  |     {
  41  |         id: REVIEW, kind: 'PAYMENT', kind_label: 'Paiement reçu, achat non confirmé', state: 'A_VERIFIER', state_label: 'À vérifier', since: '2026-12-30T08:10:00.000Z', amount: 10_500,
  42  |         beneficiary: '70 ••• •• 61', event_title: 'Nuit du Sabar — édition d’automne', block_label: null, can_resend: false, can_mark_paid: false, can_mark_not_sent: false,
  43  |         advice: 'Livrez l’achat ou remboursez le client.', can_close_review: true,
  44  |     },
  45  | ];
  46  | 
  47  | for (const v of [{ width: 320, height: 640, theme: 'clair' as const }, { width: 390, height: 844, theme: 'sombre' as const }]) {
  48  |     test(`Versements à reprendre : décisions du lot P1-bis — ${v.width} px ${v.theme}`, async ({ browser }, testInfo) => {
  49  |         test.setTimeout(120_000);
  50  |         const context = await openRoleContext(browser, testInfo, 'fumee-superadmin', v.theme, { reducedMotion: 'reduce' });
  51  |         try {
  52  |             const page = await context.newPage();
  53  |             await page.setViewportSize({ width: v.width, height: v.height });
  54  |             let items = ITEMS;
  55  |             const sent: { url: string; body: Record<string, unknown> }[] = [];
  56  |             await page.route(/\/api\/admin\/refunds(\?.*)?$/, (route) => route.fulfill({ json: { items, total: items.length } }));
  57  |             await page.route(/\/api\/admin\/(payments|cashouts)\/[0-9a-f-]{36}\/[a-z-]+$/, (route) => {
  58  |                 const body = route.request().postDataJSON() as Record<string, unknown>;
  59  |                 sent.push({ url: new URL(route.request().url()).pathname, body });
  60  |                 items = items.filter((i) => !route.request().url().includes(i.id));
  61  |                 return route.fulfill({ json: { ok: true, decision: body.decision, refund_sent: true, status: 'ECHOUE', kind: 'WITHDRAWAL' } });
  62  |             });
  63  |             const check = async (name: string) => {
  64  |                 await page.evaluate(() => document.fonts.ready.then(() => true));
  65  |                 fs.mkdirSync(SHOTS, { recursive: true });
  66  |                 await page.screenshot({ path: path.join(SHOTS, `lp1bis-${name}__${v.width}__${v.theme}.jpg`), type: 'jpeg', quality: 85, scale: 'css' });
  67  |                 const r = await runResponsiveChecks(page, { width: v.width, phone: true });
> 68  |                 expect(r.blocking, `${name}\n${r.blocking.join('\n')}`).toEqual([]);
      |                                                                         ^ Error: liste
  69  |             };
  70  |             const visible = (p: Page, name: RegExp) => p.getByRole('button', { name }).filter({ visible: true });
  71  | 
  72  |             await page.goto('/admin/finance');
  73  |             await expect(page.getByRole('heading', { name: 'Versements à reprendre' })).toBeVisible({ timeout: 30_000 });
  74  |             await page.waitForLoadState('networkidle');
  75  |             await visible(page, /^Livrer l’achat payé/).scrollIntoViewIfNeeded();
  76  |             await page.waitForTimeout(800); // défilement terminé avant la capture
  77  |             await check('liste');
  78  | 
  79  |             // « Constater non versé » : avertissement, et rien ne s'active sans le texte retapé
  80  |             await visible(page, /^Constater non versé/).click();
  81  |             const dialog = page.getByRole('alertdialog');
  82  |             await expect(dialog.getByText('Un envoi a peut-être eu lieu'), 'avertissement à l’écran dès l’ouverture, sans défiler').toBeInViewport({ ratio: 1 });
  83  |             await expect(dialog.getByText(/faites chercher ce versement dans le journal du serveur/)).toBeInViewport({ ratio: 0.8 });
  84  |             await check('non-verse-avertissement');
  85  |             await dialog.getByLabel(/^Référence du support SamirPay/).fill('SUP-1');
  86  |             await dialog.getByLabel(/^Motif/).fill(NOTE);
  87  |             const confirm = dialog.getByRole('button', { name: 'Constater non versé' });
  88  |             await expect(confirm, 'motif et référence ne suffisent pas').toBeDisabled();
  89  |             await dialog.getByLabel(/écrivez « NON PARTI »/).fill('non');
  90  |             await expect(confirm).toBeDisabled();
  91  |             await dialog.getByLabel(/écrivez « NON PARTI »/).fill('NON PARTI');
  92  |             await expect(confirm).toBeEnabled();
  93  |             await check('non-verse');
  94  |             await dialog.getByRole('button', { name: 'Annuler' }).click();
  95  |             await expect(dialog).toBeHidden();
  96  |             expect(sent, 'rien n’est envoyé sans confirmation').toEqual([]);
  97  | 
  98  |             // « Renvoyer » sur une seconde transaction : le risque est dit
  99  |             await visible(page, /^Renvoyer le versement/).click();
  100 |             await expect(dialog.getByText('Risque de payer deux fois')).toBeVisible();
  101 |             await check('renvoyer');
  102 |             await dialog.getByRole('button', { name: 'Annuler' }).click();
  103 |             await expect(dialog).toBeHidden();
  104 | 
  105 |             // Marqué versé à tort : « Marquer vérifié » accepte l'identifiant d'une autre transaction ; « Remettre à payer » avertit d'abord
  106 |             await visible(page, /^Marquer vérifié le versement/).click();
  107 |             await expect(dialog.getByText(/L’alerte n’est close que s’il dit que ce versement a réussi/)).toBeVisible();
  108 |             await expect(dialog.getByLabel(/^Identifiant de la transaction SamirPay, facultatif/)).toBeVisible();
  109 |             await check('verifie');
  110 |             await dialog.getByRole('button', { name: 'Annuler' }).click();
  111 |             await expect(dialog).toBeHidden();
  112 |             await visible(page, /^Remettre à payer le versement/).click();
  113 |             await expect(dialog.getByText('Risque de payer deux fois'), 'avertissement à l’écran dès l’ouverture, sans défiler').toBeInViewport({ ratio: 1 });
  114 |             const repay = dialog.getByRole('button', { name: 'Remettre à payer' });
  115 |             await dialog.getByLabel(/^Justification/).fill(NOTE);
  116 |             await expect(repay, 'référence du support obligatoire').toBeDisabled();
  117 |             await dialog.getByLabel(/^Référence du support SamirPay/).fill('SUP-2');
  118 |             await check('remettre-a-payer');
  119 |             await repay.click();
  120 |             await expect(page.getByText('Versement envoyé')).toBeVisible();
  121 |             await expect(visible(page, /^Remettre à payer le versement/)).toHaveCount(0);
  122 |             expect(sent.splice(0)).toEqual([{ url: `/api/admin/cashouts/${WRONG}/repay`, body: { reason: NOTE, reference: 'SUP-2' } }]);
  123 | 
  124 |             // Paiement à vérifier : rembourser (la note est obligatoire), puis la ligne quitte la liste
  125 |             await visible(page, /^Livrer l’achat payé/).click();
  126 |             await expect(dialog.getByRole('button', { name: 'Livrer l’achat' }), 'note obligatoire').toBeDisabled();
  127 |             await check('livrer');
  128 |             await dialog.getByRole('button', { name: 'Annuler' }).click();
  129 |             await expect(dialog).toBeHidden();
  130 |             await visible(page, /^Rembourser le paiement/).click();
  131 |             await expect(dialog.getByText(/pas le montant reçu : comparez-le d’abord dans son tableau de bord/), 'M-4').toBeVisible();
  132 |             await dialog.getByRole('textbox').first().fill(NOTE);
  133 |             await check('rembourser');
  134 |             await dialog.getByRole('button', { name: 'Rembourser' }).click();
  135 |             await expect(page.getByText('Remboursement envoyé')).toBeVisible();
  136 |             await expect(visible(page, /^Livrer l’achat payé/)).toHaveCount(0);
  137 |             expect(sent).toEqual([{ url: `/api/admin/payments/${REVIEW}/review`, body: { decision: 'REFUND', note: NOTE } }]);
  138 |         } finally {
  139 |             await context.close();
  140 |         }
  141 |     });
  142 | }
  143 | 
```
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: glisser.responsive.spec.ts >> C. 320 px clair et 1 440 px sombre : barre collée en bas de la fenêtre, contrôle responsive
- Location: e2e/glisser.responsive.spec.ts:150:5

# Error details

```
Error: barre prête 320 px : défauts bloquants
320 px : textes qui se chevauchent : p.font-semibold.text-foreground-strong « Pas de rétractation » sur h2.text-base.font-bold « Paiement sécurisé » (121×8 px) ; h2.text-base.font-bold « Paiement sécurisé » sur p.text-foreground « Remboursé si l’événement est annulé, reporté de pl » (136×8 px) ; p.text-foreground « Remboursé si l’événement est annulé, reporté de pl » sur p.mt-0.5.text-sm « Mobile Money, par SamirPay » (123×8 px) ; p.mt-0.5.text-sm « Mobile Money, par SamirPay » sur p.text-foreground « Remboursé si l’événement est annulé, reporté de pl » (123×9 px)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "320 px : textes qui se chevauchent : p.font-semibold.text-foreground-strong « Pas de rétractation » sur h2.text-base.font-bold « Paiement sécurisé » (121×8 px) ; h2.text-base.font-bold « Paiement sécurisé » sur p.text-foreground « Remboursé si l’événement est annulé, reporté de pl » (136×8 px) ; p.text-foreground « Remboursé si l’événement est annulé, reporté de pl » sur p.mt-0.5.text-sm « Mobile Money, par SamirPay » (123×8 px) ; p.mt-0.5.text-sm « Mobile Money, par SamirPay » sur p.text-foreground « Remboursé si l’événement est annulé, reporté de pl » (123×9 px)",
+ ]
```

# Test source

```ts
  1   | /**
  2   |  * Lot « Glisser pour payer » — la barre de paiement dans un vrai navigateur, sur le serveur construit (job « responsive »
  3   |  * de la CI : nom en « …responsive.spec.ts »). Rapport : docs/glisser-payer-rapport.md.
  4   |  *
  5   |  * Données propres au spec : trois événements publiés de la partenaire de démonstration « organisateur2 » (catégorie
  6   |  * « Tribune », 15 000 F, un par scénario : un paiement en attente bloque un second achat du même événement). Client de
  7   |  * démonstration, session ouverte par la phase de connexion : AUCUNE connexion de plus (la route de connexion limite les
  8   |  * essais par adresse, partagés par tout le job responsive : run 1018). Opérateur mémorisé effacé ; numéro payeur neuf à
  9   |  * chaque paiement, pour compter en base les paiements créés par le scénario.
  10  |  *
  11  |  *  C. 320 px clair et 1 440 px sombre : barre grisée puis prête, collée en bas de la fenêtre, contrôle responsive.
  12  |  *  A. 390 px, clair, animations normales : barre grisée tant que l'opérateur n'est pas choisi (raison écrite), un
  13  |  *     glissement complet sur la barre grisée ne fait rien ; puis demi-glissement → la poignée revient (ressort), rien ne
  14  |  *     part ; un appui seul ne paie pas ; DEUX glissements complets rapprochés et la touche Entrée pendant que le premier
  15  |  *     paiement est en route → UNE seule demande POST /api/checkout et UN seul paiement en base pour ce client.
  16  |  *  B. 390 px, sombre, animations réduites : trois flèches droites ne paient pas ; Entrée lance le paiement ; le service
  17  |  *     répond une erreur (simulée) → la poignée revient, message doux, on recommence par un glissement → paiement créé.
  18  |  * Captures : .e2e-captures/captures-responsive/glisser-<état>__<largeur>__<thème>.jpg (publiées sur ci-results).
  19  |  */
  20  | import fs from 'node:fs';
  21  | import path from 'node:path';
  22  | import { randomUUID } from 'node:crypto';
  23  | import type { Browser, BrowserContext, Locator, Page, TestInfo } from '@playwright/test';
  24  | import { test, expect, openRoleContext, type ThemeKey } from './support/fixtures';
  25  | import { E2E_OUTPUT_DIR, readDemoIds } from './support/demo-ids';
  26  | import { createPublishedEvent, partnerPosterOf, serviceClient, unusedPhone, userIdByEmail } from './support/service';
  27  | import { acceptPaymentTerms } from './support/parcours';
  28  | import { runResponsiveChecks } from './support/responsive-checks';
  29  | import { FIXTURE_USERS } from '../tests/helpers/fixture-data';
  30  | 
  31  | test.describe.configure({ mode: 'serial' });
  32  | 
  33  | const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
  34  | const STAMP = randomUUID().slice(0, 6);
  35  | const CATEGORY = 'Tribune';
  36  | const events = { a: '', b: '', c: '' };
  37  | 
  38  | async function settle(page: Page): Promise<void> {
  39  |     await page.evaluate(() => document.fonts.ready.then(() => true));
  40  |     await page.evaluate(() => new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); }));
  41  |     await page.waitForTimeout(500); // fin du ressort (420 ms)
  42  | }
  43  | 
  44  | async function shot(page: Page, name: string, width: number, theme: ThemeKey): Promise<void> {
  45  |     fs.mkdirSync(SHOTS, { recursive: true });
  46  |     await page.screenshot({ path: path.join(SHOTS, `glisser-${name}__${width}__${theme}.jpg`), type: 'jpeg', quality: 85, caret: 'hide', scale: 'css' });
  47  | }
  48  | 
  49  | async function checkLayout(page: Page, width: number, label: string): Promise<void> {
  50  |     const r = await runResponsiveChecks(page, { width, phone: width < 768 });
> 51  |     expect(r.blocking, `${label} : défauts bloquants\n${r.blocking.join('\n')}`).toEqual([]);
      |                                                                                  ^ Error: barre prête 320 px : défauts bloquants
  52  | }
  53  | 
  54  | /** Client de démonstration (session de la phase de connexion), thème et mouvement choisis, opérateur mémorisé effacé. */
  55  | async function clientContext(browser: Browser, testInfo: TestInfo, theme: ThemeKey, reducedMotion: 'reduce' | 'no-preference'): Promise<BrowserContext> {
  56  |     const context = await openRoleContext(browser, testInfo, 'client', theme, { reducedMotion });
  57  |     await context.addInitScript(() => {
  58  |         try { window.localStorage.removeItem('event-village:appareil:paiement'); } catch { /* document opaque */ }
  59  |     });
  60  |     context.on('page', (p) => { if (context.pages()[0] !== p) void p.close(); }); // page de paiement de l'opérateur (faux SamirPay)
  61  |     return context;
  62  | }
  63  | 
  64  | /** Numéro payeur neuf (9 chiffres) : les paiements du scénario se comptent en base sur ce numéro. */
  65  | async function freshPayer(): Promise<string> {
  66  |     return (await unusedPhone('77')).replace(/^\+221/, '');
  67  | }
  68  | 
  69  | function dakar(at: Date): { date: string; time: string } {
  70  |     const iso = at.toISOString();
  71  |     return { date: iso.slice(0, 10), time: `${iso.slice(11, 16)}:00` };
  72  | }
  73  | 
  74  | /** Fiche de l'événement, un billet « Tribune », « Acheter » : la fenêtre de paiement ouverte. */
  75  | async function openPayment(page: Page, eventId: string, payer: string): Promise<{ dialog: Locator; bar: Locator; handle: Locator }> {
  76  |     await page.goto(`/events/${eventId}`);
  77  |     await page.getByRole('button', { name: new RegExp(`ajouter un billet ${CATEGORY}`, 'i') }).click();
  78  |     await page.getByRole('button', { name: /^acheter/i }).first().click();
  79  |     const dialog = page.getByRole('dialog');
  80  |     await expect(dialog).toBeVisible();
  81  |     const bar = dialog.getByTestId('glisser-payer');
  82  |     const handle = bar.getByRole('button');
  83  |     await expect(handle).toBeVisible();
  84  |     await dialog.getByLabel(/numéro/i).fill(payer);
  85  |     return { dialog, bar, handle };
  86  | }
  87  | 
  88  | async function chooseWave(dialog: Locator): Promise<void> {
  89  |     const wave = dialog.getByRole('radio', { name: /^wave/i });
  90  |     await wave.dispatchEvent('click');
  91  |     await expect(wave).toBeChecked();
  92  |     await acceptPaymentTerms(dialog);
  93  | }
  94  | 
  95  | /** Glissement de la poignée à la souris, sur `ratio` de la course ; relâché sauf `hold`. */
  96  | async function drag(page: Page, handle: Locator, ratio: number, hold = false): Promise<void> {
  97  |     const track = handle.locator('xpath=..');
  98  |     const tb = await track.boundingBox();
  99  |     const hb = await handle.boundingBox();
  100 |     if (!tb || !hb) throw new Error('[glisser] barre non mesurable');
  101 |     const max = tb.width - hb.width - 2 * (hb.x - tb.x);
  102 |     const x0 = hb.x + hb.width / 2;
  103 |     const y = hb.y + hb.height / 2;
  104 |     await page.mouse.move(x0, y);
  105 |     await page.mouse.down();
  106 |     await page.mouse.move(x0 + max * ratio, y, { steps: 14 });
  107 |     if (!hold) await page.mouse.up();
  108 | }
  109 | 
  110 | /** Compte les demandes de paiement envoyées par la page (POST /api/checkout, jamais le devis). */
  111 | function countCheckouts(page: Page): () => number {
  112 |     let n = 0;
  113 |     page.on('request', (r) => { if (r.method() === 'POST' && new URL(r.url()).pathname === '/api/checkout') n++; });
  114 |     return () => n;
  115 | }
  116 | 
  117 | /** Total à payer du récapitulatif (« 15 750 F CFA », frais de service compris), espaces ramenées à « ». */
  118 | async function recapTotal(dialog: Locator): Promise<string> {
  119 |     const dd = dialog.locator('dt', { hasText: 'Total à payer' }).locator('xpath=following-sibling::dd');
  120 |     await expect(dd).toHaveText(/\d/);
  121 |     return (await dd.innerText()).replace(/\s+/g, ' ').trim();
  122 | }
  123 | 
  124 | async function paymentsOf(payer: string): Promise<number> {
  125 |     const { count, error } = await serviceClient().from('payments').select('id', { count: 'exact', head: true }).eq('payer_phone', payer);
  126 |     if (error) throw new Error(`[glisser] paiements du client : ${error.message}`);
  127 |     return count ?? 0;
  128 | }
  129 | 
  130 | test.beforeAll(async () => {
  131 |     test.setTimeout(120_000);
  132 |     const superadmin = await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email);
  133 |     const owner = readDemoIds().accounts.organisateur2;
  134 |     const start = new Date(Date.now() + 26 * 3600_000);
  135 |     const end = new Date(start.getTime() + 4 * 3600_000);
  136 |     const s = dakar(start);
  137 |     const e = dakar(end);
  138 |     const poster = await partnerPosterOf(owner.userId);
  139 |     for (const key of ['a', 'b', 'c'] as const) {
  140 |         events[key] = await createPublishedEvent({
  141 |             partnerUserId: owner.userId, superadminId: superadmin, title: `Combat de la barre ${key.toUpperCase()} ${STAMP}`,
  142 |             description: 'Spec du lot « Glisser pour payer ». Données fictives.',
  143 |             startDate: s.date, startTime: s.time, endDate: e.date, endTime: e.time,
  144 |             location: 'Arène nationale', city: 'Dakar', capacity: 300, imageUrl: poster,
  145 |             categories: [{ name: CATEGORY, price: 15_000, total: 120, maxPerOrder: 6 }],
  146 |         });
  147 |     }
  148 | });
  149 | 
  150 | test('C. 320 px clair et 1 440 px sombre : barre collée en bas de la fenêtre, contrôle responsive', async ({ browser }, testInfo) => {
  151 |     test.setTimeout(180_000);
```
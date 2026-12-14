# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: glisser.responsive.spec.ts >> C. 320 px clair et 1 440 px sombre : barre collée en bas de la fenêtre, contrôle responsive
- Location: e2e/glisser.responsive.spec.ts:157:5

# Error details

```
Error: barre grisée 320 px : défauts bloquants
320 px : texte coupé : span « Je comprends qu’il n’y a pas de droit de rétractat » dépasse de div.relative.z-10 «  » ; span.text-base.font-bold « Glisser pour payer » dépasse de div.relative.z-10 «  » ; span.text-sm.font-semibold « 15 750 F CFA » dépasse de div.relative.z-10 «  » ; span.min-w-0 « Confirmer le paiement » dépasse de div.relative.z-10 «  » ; span « Choisissez Wave ou Orange Money pour payer. » dépasse de div.relative.z-10 «  »
320 px : textes qui se chevauchent : span.text-sm.font-semibold « Total à payer » sur span.block.text-base « Wave » (21×13 px) ; span.block.text-sm « Mobile Money » sur p.font-semibold.text-foreground-strong « Pas de rétractation » (94×4 px) ; p.text-foreground « Remboursé si l’événement est annulé, reporté de pl » sur span.block.text-base « Orange Money » (115×11 px) ; span.block.text-base « Orange Money » sur p.text-foreground « Remboursé si l’événement est annulé, reporté de pl » (115×9 px) ; p.text-foreground « Remboursé si l’événement est annulé, reporté de pl » sur span.block.text-sm « Mobile Money » (94×7 px) ; span.block.text-sm « Mobile Money » sur p.text-foreground « Remboursé si l’événement est annulé, reporté de pl » (94×10 px) ; label.mb-1.5.block « Numéro Mobile Money du payeur * » sur p.text-foreground « Un remboursement arrive au plus tard 15 jours aprè » (14×17 px) ; span.text-primary-text « * » sur p.text-foreground « Un remboursement arrive au plus tard 15 jours aprè » (7×17 px) ; span.pointer-events-none.absolute « +221 » sur p.text-muted-foreground « Vendu par Saloum Culture (Sine-Saloum Culture & Lo » (7×15 px) ; p.mt-1.5.text-sm « Mobile sénégalais, avec ou sans +221. La demande d » sur p.text-muted-foreground « Vendu par Saloum Culture (Sine-Saloum Culture & Lo » (201×17 px) ; p.text-muted-foreground « Vendu par Saloum Culture (Sine-Saloum Culture & Lo » sur p.mt-1.5.text-sm « Mobile sénégalais, avec ou sans +221. La demande d » (202×16 px) ; a.inline-flex.min-h-11 « Voir les conditions » sur p.mt-2.rounded-xl « Le paiement sera demandé au +221 77 986 31 90. » (122×9 px)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "320 px : texte coupé : span « Je comprends qu’il n’y a pas de droit de rétractat » dépasse de div.relative.z-10 «  » ; span.text-base.font-bold « Glisser pour payer » dépasse de div.relative.z-10 «  » ; span.text-sm.font-semibold « 15 750 F CFA » dépasse de div.relative.z-10 «  » ; span.min-w-0 « Confirmer le paiement » dépasse de div.relative.z-10 «  » ; span « Choisissez Wave ou Orange Money pour payer. » dépasse de div.relative.z-10 «  »",
+   "320 px : textes qui se chevauchent : span.text-sm.font-semibold « Total à payer » sur span.block.text-base « Wave » (21×13 px) ; span.block.text-sm « Mobile Money » sur p.font-semibold.text-foreground-strong « Pas de rétractation » (94×4 px) ; p.text-foreground « Remboursé si l’événement est annulé, reporté de pl » sur span.block.text-base « Orange Money » (115×11 px) ; span.block.text-base « Orange Money » sur p.text-foreground « Remboursé si l’événement est annulé, reporté de pl » (115×9 px) ; p.text-foreground « Remboursé si l’événement est annulé, reporté de pl » sur span.block.text-sm « Mobile Money » (94×7 px) ; span.block.text-sm « Mobile Money » sur p.text-foreground « Remboursé si l’événement est annulé, reporté de pl » (94×10 px) ; label.mb-1.5.block « Numéro Mobile Money du payeur * » sur p.text-foreground « Un remboursement arrive au plus tard 15 jours aprè » (14×17 px) ; span.text-primary-text « * » sur p.text-foreground « Un remboursement arrive au plus tard 15 jours aprè » (7×17 px) ; span.pointer-events-none.absolute « +221 » sur p.text-muted-foreground « Vendu par Saloum Culture (Sine-Saloum Culture & Lo » (7×15 px) ; p.mt-1.5.text-sm « Mobile sénégalais, avec ou sans +221. La demande d » sur p.text-muted-foreground « Vendu par Saloum Culture (Sine-Saloum Culture & Lo » (201×17 px) ; p.text-muted-foreground « Vendu par Saloum Culture (Sine-Saloum Culture & Lo » sur p.mt-1.5.text-sm « Mobile sénégalais, avec ou sans +221. La demande d » (202×16 px) ; a.inline-flex.min-h-11 « Voir les conditions » sur p.mt-2.rounded-xl « Le paiement sera demandé au +221 77 986 31 90. » (122×9 px)",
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
  50  |     // Corps de la fenêtre remonté en haut : le contrôle compte comme chevauchement un texte défilé sous l'en-tête de la
  51  |     // fenêtre (run 1019, 320 px, après les cases des conditions) ; la barre, collée en bas, reste en place
  52  |     const body = page.getByRole('dialog').locator('div.overflow-y-auto').first();
  53  |     if ((await body.count()) > 0) await body.evaluate((el) => { el.scrollTop = 0; });
  54  |     await page.evaluate(() => new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); }));
  55  |     const r = await runResponsiveChecks(page, { width, phone: width < 768 });
> 56  |     expect(r.blocking, `${label} : défauts bloquants\n${r.blocking.join('\n')}`).toEqual([]);
      |                                                                                  ^ Error: barre grisée 320 px : défauts bloquants
  57  | }
  58  | 
  59  | /** Client de démonstration (session de la phase de connexion), thème et mouvement choisis, opérateur mémorisé effacé. */
  60  | async function clientContext(browser: Browser, testInfo: TestInfo, theme: ThemeKey, reducedMotion: 'reduce' | 'no-preference'): Promise<BrowserContext> {
  61  |     const context = await openRoleContext(browser, testInfo, 'client', theme, { reducedMotion });
  62  |     await context.addInitScript(() => {
  63  |         try { window.localStorage.removeItem('event-village:appareil:paiement'); } catch { /* document opaque */ }
  64  |     });
  65  |     context.on('page', (p) => { if (context.pages()[0] !== p) void p.close(); }); // page de paiement de l'opérateur (faux SamirPay)
  66  |     return context;
  67  | }
  68  | 
  69  | /** Numéro payeur neuf (9 chiffres) : les paiements du scénario se comptent en base sur ce numéro. */
  70  | async function freshPayer(): Promise<string> {
  71  |     return (await unusedPhone('77')).replace(/^\+221/, '');
  72  | }
  73  | 
  74  | function dakar(at: Date): { date: string; time: string } {
  75  |     const iso = at.toISOString();
  76  |     return { date: iso.slice(0, 10), time: `${iso.slice(11, 16)}:00` };
  77  | }
  78  | 
  79  | /** Fiche de l'événement, un billet « Tribune », « Acheter » : la fenêtre de paiement ouverte. */
  80  | async function openPayment(page: Page, eventId: string, payer: string): Promise<{ dialog: Locator; bar: Locator; handle: Locator }> {
  81  |     await page.goto(`/events/${eventId}`);
  82  |     await page.getByRole('button', { name: new RegExp(`ajouter un billet ${CATEGORY}`, 'i') }).click();
  83  |     await page.getByRole('button', { name: /^acheter/i }).first().click();
  84  |     const dialog = page.getByRole('dialog');
  85  |     await expect(dialog).toBeVisible();
  86  |     const bar = dialog.getByTestId('glisser-payer');
  87  |     // Lot UX-B : la barre contient aussi le bouton de secours « Confirmer le paiement », et le nom de la poignée devient
  88  |     // « Paiement en cours » quand elle est verrouillée — la classe du composant désigne la même poignée dans tous les états.
  89  |     const handle = bar.locator('button.ev-swipe-knob');
  90  |     await expect(handle).toBeVisible();
  91  |     await dialog.getByLabel(/numéro/i).fill(payer);
  92  |     return { dialog, bar, handle };
  93  | }
  94  | 
  95  | async function chooseWave(dialog: Locator): Promise<void> {
  96  |     const wave = dialog.getByRole('radio', { name: /^wave/i });
  97  |     await wave.dispatchEvent('click');
  98  |     await expect(wave).toBeChecked();
  99  |     await acceptPaymentTerms(dialog);
  100 | }
  101 | 
  102 | /** Glissement de la poignée à la souris, sur `ratio` de la course ; relâché sauf `hold`. */
  103 | async function drag(page: Page, handle: Locator, ratio: number, hold = false): Promise<void> {
  104 |     const track = handle.locator('xpath=..');
  105 |     const tb = await track.boundingBox();
  106 |     const hb = await handle.boundingBox();
  107 |     if (!tb || !hb) throw new Error('[glisser] barre non mesurable');
  108 |     const max = tb.width - hb.width - 2 * (hb.x - tb.x);
  109 |     const x0 = hb.x + hb.width / 2;
  110 |     const y = hb.y + hb.height / 2;
  111 |     await page.mouse.move(x0, y);
  112 |     await page.mouse.down();
  113 |     await page.mouse.move(x0 + max * ratio, y, { steps: 14 });
  114 |     if (!hold) await page.mouse.up();
  115 | }
  116 | 
  117 | /** Compte les demandes de paiement envoyées par la page (POST /api/checkout, jamais le devis). */
  118 | function countCheckouts(page: Page): () => number {
  119 |     let n = 0;
  120 |     page.on('request', (r) => { if (r.method() === 'POST' && new URL(r.url()).pathname === '/api/checkout') n++; });
  121 |     return () => n;
  122 | }
  123 | 
  124 | /** Total à payer du récapitulatif (« 15 750 F CFA », frais de service compris), espaces ramenées à « ». */
  125 | async function recapTotal(dialog: Locator): Promise<string> {
  126 |     const dd = dialog.locator('dt', { hasText: 'Total à payer' }).locator('xpath=following-sibling::dd');
  127 |     await expect(dd).toHaveText(/\d/);
  128 |     return (await dd.innerText()).replace(/\s+/g, ' ').trim();
  129 | }
  130 | 
  131 | async function paymentsOf(payer: string): Promise<number> {
  132 |     const { count, error } = await serviceClient().from('payments').select('id', { count: 'exact', head: true }).eq('payer_phone', payer);
  133 |     if (error) throw new Error(`[glisser] paiements du client : ${error.message}`);
  134 |     return count ?? 0;
  135 | }
  136 | 
  137 | test.beforeAll(async () => {
  138 |     test.setTimeout(120_000);
  139 |     const superadmin = await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email);
  140 |     const owner = readDemoIds().accounts.organisateur2;
  141 |     const start = new Date(Date.now() + 26 * 3600_000);
  142 |     const end = new Date(start.getTime() + 4 * 3600_000);
  143 |     const s = dakar(start);
  144 |     const e = dakar(end);
  145 |     const poster = await partnerPosterOf(owner.userId);
  146 |     for (const key of ['a', 'b', 'c'] as const) {
  147 |         events[key] = await createPublishedEvent({
  148 |             partnerUserId: owner.userId, superadminId: superadmin, title: `Combat de la barre ${key.toUpperCase()} ${STAMP}`,
  149 |             description: 'Spec du lot « Glisser pour payer ». Données fictives.',
  150 |             startDate: s.date, startTime: s.time, endDate: e.date, endTime: e.time,
  151 |             location: 'Arène nationale', city: 'Dakar', capacity: 300, imageUrl: poster,
  152 |             categories: [{ name: CATEGORY, price: 15_000, total: 120, maxPerOrder: 6 }],
  153 |         });
  154 |     }
  155 | });
  156 | 
```
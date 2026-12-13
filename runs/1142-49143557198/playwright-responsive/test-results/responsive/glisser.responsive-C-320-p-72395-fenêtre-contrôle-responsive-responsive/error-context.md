# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: glisser.responsive.spec.ts >> C. 320 px clair et 1 440 px sombre : barre collée en bas de la fenêtre, contrôle responsive
- Location: e2e/glisser.responsive.spec.ts:155:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('dialog').getByTestId('glisser-payer').getByRole('button')
Expected: visible
Error: strict mode violation: getByRole('dialog').getByTestId('glisser-payer').getByRole('button') resolved to 2 elements:
    1) <button type="button" aria-disabled="true" aria-label="Payer 15 750 francs" aria-describedby="_r_2_-aide _r_2_-raison" class="ev-swipe-knob absolute left-1 top-1 flex h-14 w-14 touch-pan-y items-center justify-center rounded-full will-change-transform focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring cursor-not-allowed border border-border bg-card text-muted-foreground">…</button> aka getByRole('button', { name: 'Payer 15 750 francs' })
    2) <button disabled type="button" data-testid="confirmer-paiement" class="inline-flex items-center justify-center gap-2 font-semibold cursor-pointer select-none transition-[background-color,border-color,color,filter,transform] duration-fast ease-standard motion-safe:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background min-h-11 px-4 text-sm rounded-xl bg-c…>…</button> aka getByTestId('confirmer-paiement')

Call log:
  - Expect "toBeVisible" getByRole('dialog').getByTestId('glisser-payer').getByRole('button') with timeout 15000ms
  - waiting for getByRole('dialog').getByTestId('glisser-payer').getByRole('button')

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
  56  |     expect(r.blocking, `${label} : défauts bloquants\n${r.blocking.join('\n')}`).toEqual([]);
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
  87  |     const handle = bar.getByRole('button');
> 88  |     await expect(handle).toBeVisible();
      |                          ^ Error: expect(locator).toBeVisible() failed
  89  |     await dialog.getByLabel(/numéro/i).fill(payer);
  90  |     return { dialog, bar, handle };
  91  | }
  92  | 
  93  | async function chooseWave(dialog: Locator): Promise<void> {
  94  |     const wave = dialog.getByRole('radio', { name: /^wave/i });
  95  |     await wave.dispatchEvent('click');
  96  |     await expect(wave).toBeChecked();
  97  |     await acceptPaymentTerms(dialog);
  98  | }
  99  | 
  100 | /** Glissement de la poignée à la souris, sur `ratio` de la course ; relâché sauf `hold`. */
  101 | async function drag(page: Page, handle: Locator, ratio: number, hold = false): Promise<void> {
  102 |     const track = handle.locator('xpath=..');
  103 |     const tb = await track.boundingBox();
  104 |     const hb = await handle.boundingBox();
  105 |     if (!tb || !hb) throw new Error('[glisser] barre non mesurable');
  106 |     const max = tb.width - hb.width - 2 * (hb.x - tb.x);
  107 |     const x0 = hb.x + hb.width / 2;
  108 |     const y = hb.y + hb.height / 2;
  109 |     await page.mouse.move(x0, y);
  110 |     await page.mouse.down();
  111 |     await page.mouse.move(x0 + max * ratio, y, { steps: 14 });
  112 |     if (!hold) await page.mouse.up();
  113 | }
  114 | 
  115 | /** Compte les demandes de paiement envoyées par la page (POST /api/checkout, jamais le devis). */
  116 | function countCheckouts(page: Page): () => number {
  117 |     let n = 0;
  118 |     page.on('request', (r) => { if (r.method() === 'POST' && new URL(r.url()).pathname === '/api/checkout') n++; });
  119 |     return () => n;
  120 | }
  121 | 
  122 | /** Total à payer du récapitulatif (« 15 750 F CFA », frais de service compris), espaces ramenées à « ». */
  123 | async function recapTotal(dialog: Locator): Promise<string> {
  124 |     const dd = dialog.locator('dt', { hasText: 'Total à payer' }).locator('xpath=following-sibling::dd');
  125 |     await expect(dd).toHaveText(/\d/);
  126 |     return (await dd.innerText()).replace(/\s+/g, ' ').trim();
  127 | }
  128 | 
  129 | async function paymentsOf(payer: string): Promise<number> {
  130 |     const { count, error } = await serviceClient().from('payments').select('id', { count: 'exact', head: true }).eq('payer_phone', payer);
  131 |     if (error) throw new Error(`[glisser] paiements du client : ${error.message}`);
  132 |     return count ?? 0;
  133 | }
  134 | 
  135 | test.beforeAll(async () => {
  136 |     test.setTimeout(120_000);
  137 |     const superadmin = await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email);
  138 |     const owner = readDemoIds().accounts.organisateur2;
  139 |     const start = new Date(Date.now() + 26 * 3600_000);
  140 |     const end = new Date(start.getTime() + 4 * 3600_000);
  141 |     const s = dakar(start);
  142 |     const e = dakar(end);
  143 |     const poster = await partnerPosterOf(owner.userId);
  144 |     for (const key of ['a', 'b', 'c'] as const) {
  145 |         events[key] = await createPublishedEvent({
  146 |             partnerUserId: owner.userId, superadminId: superadmin, title: `Combat de la barre ${key.toUpperCase()} ${STAMP}`,
  147 |             description: 'Spec du lot « Glisser pour payer ». Données fictives.',
  148 |             startDate: s.date, startTime: s.time, endDate: e.date, endTime: e.time,
  149 |             location: 'Arène nationale', city: 'Dakar', capacity: 300, imageUrl: poster,
  150 |             categories: [{ name: CATEGORY, price: 15_000, total: 120, maxPerOrder: 6 }],
  151 |         });
  152 |     }
  153 | });
  154 | 
  155 | test('C. 320 px clair et 1 440 px sombre : barre collée en bas de la fenêtre, contrôle responsive', async ({ browser }, testInfo) => {
  156 |     test.setTimeout(180_000);
  157 |     const payer = await freshPayer();
  158 |     for (const v of [{ width: 320, height: 640, theme: 'clair' as const }, { width: 1440, height: 900, theme: 'sombre' as const }]) {
  159 |         const context = await clientContext(browser, testInfo, v.theme, 'reduce');
  160 |         try {
  161 |             const page = await context.newPage();
  162 |             await page.setViewportSize({ width: v.width, height: v.height });
  163 |             const { dialog, bar, handle } = await openPayment(page, events.c, payer);
  164 |             await expect(bar).toBeInViewport();
  165 |             await settle(page);
  166 |             await checkLayout(page, v.width, `barre grisée ${v.width} px`);
  167 |             await shot(page, 'grisee', v.width, v.theme);
  168 |             await chooseWave(dialog);
  169 |             await expect(handle).not.toHaveAttribute('aria-disabled', 'true');
  170 |             await expect(bar).toBeInViewport();
  171 |             const box = await handle.boundingBox();
  172 |             expect(box && box.width >= 48 && box.height >= 48, 'poignée de 48 px au moins').toBe(true);
  173 |             await settle(page);
  174 |             await checkLayout(page, v.width, `barre prête ${v.width} px`);
  175 |             await shot(page, 'prete', v.width, v.theme);
  176 |         } finally {
  177 |             await context.close();
  178 |         }
  179 |     }
  180 | });
  181 | 
  182 | test('A. 390 px clair : grisée sans opérateur, demi-geste sans effet, deux gestes rapprochés = un seul paiement', async ({ browser }, testInfo) => {
  183 |     test.setTimeout(180_000);
  184 |     const payer = await freshPayer();
  185 |     const context = await clientContext(browser, testInfo, 'clair', 'no-preference');
  186 |     try {
  187 |         const page = await context.newPage();
  188 |         await page.setViewportSize({ width: 390, height: 844 });
```
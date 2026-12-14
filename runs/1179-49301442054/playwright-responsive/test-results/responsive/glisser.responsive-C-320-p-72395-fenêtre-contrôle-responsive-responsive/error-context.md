# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: glisser.responsive.spec.ts >> C. 320 px clair et 1 440 px sombre : barre collée en bas de la fenêtre, contrôle responsive
- Location: e2e/glisser.responsive.spec.ts:157:5

# Error details

```
Error: expect(locator).toBeInViewport() failed

Locator:  getByRole('dialog').getByTestId('glisser-payer')
Expected: in viewport
Received: viewport ratio 0
Timeout:  15000ms

Call log:
  - Expect "toBeInViewport" getByRole('dialog').getByTestId('glisser-payer') with timeout 15000ms
  - waiting for getByRole('dialog').getByTestId('glisser-payer')
    33 × locator resolved to <div class="" data-testid="glisser-payer">…</div>
       - unexpected value "viewport ratio 0"

```

```yaml
- button "Payer 15 750 francs" [disabled]
- button "Confirmer le paiement" [disabled]
- text: Faites glisser la flèche jusqu’au bout, touchez-la trois fois, utilisez le bouton « Confirmer le paiement », ou appuyez sur Entrée.
- paragraph: Choisissez Wave ou Orange Money pour payer.
```

# Test source

```ts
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
  157 | test('C. 320 px clair et 1 440 px sombre : barre collée en bas de la fenêtre, contrôle responsive', async ({ browser }, testInfo) => {
  158 |     test.setTimeout(180_000);
  159 |     const payer = await freshPayer();
  160 |     for (const v of [{ width: 320, height: 640, theme: 'clair' as const }, { width: 1440, height: 900, theme: 'sombre' as const }]) {
  161 |         const context = await clientContext(browser, testInfo, v.theme, 'reduce');
  162 |         try {
  163 |             const page = await context.newPage();
  164 |             await page.setViewportSize({ width: v.width, height: v.height });
  165 |             const { dialog, bar, handle } = await openPayment(page, events.c, payer);
> 166 |             await expect(bar).toBeInViewport();
      |                               ^ Error: expect(locator).toBeInViewport() failed
  167 |             await settle(page);
  168 |             await checkLayout(page, v.width, `barre grisée ${v.width} px`);
  169 |             await shot(page, 'grisee', v.width, v.theme);
  170 |             await chooseWave(dialog);
  171 |             await expect(handle).not.toHaveAttribute('aria-disabled', 'true');
  172 |             await expect(bar).toBeInViewport();
  173 |             const box = await handle.boundingBox();
  174 |             expect(box && box.width >= 48 && box.height >= 48, 'poignée de 48 px au moins').toBe(true);
  175 |             await settle(page);
  176 |             await checkLayout(page, v.width, `barre prête ${v.width} px`);
  177 |             await shot(page, 'prete', v.width, v.theme);
  178 |         } finally {
  179 |             await context.close();
  180 |         }
  181 |     }
  182 | });
  183 | 
  184 | test('A. 390 px clair : grisée sans opérateur, demi-geste sans effet, deux gestes rapprochés = un seul paiement', async ({ browser }, testInfo) => {
  185 |     test.setTimeout(180_000);
  186 |     const payer = await freshPayer();
  187 |     const context = await clientContext(browser, testInfo, 'clair', 'no-preference');
  188 |     try {
  189 |         const page = await context.newPage();
  190 |         await page.setViewportSize({ width: 390, height: 844 });
  191 |         const checkouts = countCheckouts(page);
  192 |         const { dialog, bar, handle } = await openPayment(page, events.a, payer);
  193 | 
  194 |         // 1. Opérateur pas encore choisi : barre grisée, raison écrite, glissement complet sans effet
  195 |         await expect(handle).toHaveAttribute('aria-disabled', 'true');
  196 |         await expect(bar).toContainText('Choisissez Wave ou Orange Money pour payer.');
  197 |         await expect(bar).toBeInViewport();
  198 |         await settle(page);
  199 |         await checkLayout(page, 390, 'barre grisée');
  200 |         await shot(page, 'grisee', 390, 'clair');
  201 |         await drag(page, handle, 1);
  202 |         await page.waitForTimeout(600);
  203 |         expect(checkouts(), 'barre grisée : aucune demande de paiement').toBe(0);
  204 | 
  205 |         // 2. Wave choisi, conditions cochées : barre prête, nommée pour les lecteurs d'écran
  206 |         await chooseWave(dialog);
  207 |         await expect(handle).not.toHaveAttribute('aria-disabled', 'true');
  208 |         // Montant de la barre = total du récapitulatif, frais de service compris (15 750 F au run 1018)
  209 |         const total = await recapTotal(dialog);
  210 |         await expect(bar).toContainText('Glisser pour payer');
  211 |         expect((await bar.innerText()).replace(/\s+/g, ' ')).toContain(total);
  212 |         const spoken = `Payer ${total.replace(/ F CFA$/, '')} francs avec Wave`;
  213 |         expect((await handle.getAttribute('aria-label'))?.replace(/\s+/g, ' ')).toBe(spoken);
  214 |         await settle(page);
  215 |         await checkLayout(page, 390, 'barre prête');
  216 |         await shot(page, 'prete', 390, 'clair');
  217 | 
  218 |         // 3. Glissement en cours (60 %), capture, puis relâché sous le seuil : retour au début, rien ne part
  219 |         const home = (await handle.boundingBox())!.x;
  220 |         await drag(page, handle, 0.6, true);
  221 |         await page.waitForTimeout(120);
  222 |         await shot(page, 'glissement', 390, 'clair');
  223 |         await page.mouse.up();
  224 |         await page.waitForTimeout(700);
  225 |         expect(Math.abs((await handle.boundingBox())!.x - home), 'poignée revenue au début').toBeLessThan(2);
  226 |         await drag(page, handle, 0.8);
  227 |         await page.waitForTimeout(700);
  228 |         expect(Math.abs((await handle.boundingBox())!.x - home), 'poignée revenue au début (80 %)').toBeLessThan(2);
  229 |         // Un appui seul ne paie pas (il avance d'un tiers, puis la poignée revient)
  230 |         await handle.click();
  231 |         await page.waitForTimeout(400);
  232 |         expect(checkouts(), 'demi-geste, 80 % et appui seul : aucune demande de paiement').toBe(0);
  233 |         await page.waitForTimeout(2_900);
  234 |         expect(Math.abs((await handle.boundingBox())!.x - home), 'poignée revenue après l’appui').toBeLessThan(2);
  235 | 
  236 |         // 4. Double geste : la réponse du serveur est retardée ; deux glissements complets et Entrée pendant l'attente
  237 |         await page.route('**/api/checkout', async (route) => {
  238 |             await new Promise((r) => setTimeout(r, 2_500));
  239 |             await route.continue();
  240 |         });
  241 |         await drag(page, handle, 1);
  242 |         await expect(handle).toHaveAttribute('aria-busy', 'true');
  243 |         await expect(bar).toContainText('Paiement en cours…');
  244 |         await settle(page);
  245 |         await shot(page, 'en-cours', 390, 'clair');
  246 |         await drag(page, handle, 1);
  247 |         await handle.press('Enter');
  248 |         await page.waitForURL(/\/paiement\/[0-9a-f-]{36}/, { timeout: 30_000 });
  249 |         expect(checkouts(), 'deux gestes et Entrée rapprochés : une seule demande de paiement').toBe(1);
  250 |         expect(await paymentsOf(payer), 'un seul paiement en base pour ce payeur').toBe(1);
  251 |     } finally {
  252 |         await context.close();
  253 |     }
  254 | });
  255 | 
  256 | test('B. 390 px sombre, animations réduites : clavier, échec puis nouvel essai', async ({ browser }, testInfo) => {
  257 |     test.setTimeout(180_000);
  258 |     const payer = await freshPayer();
  259 |     const context = await clientContext(browser, testInfo, 'sombre', 'reduce');
  260 |     try {
  261 |         const page = await context.newPage();
  262 |         await page.setViewportSize({ width: 390, height: 844 });
  263 |         const checkouts = countCheckouts(page);
  264 |         const { dialog, bar, handle } = await openPayment(page, events.b, payer);
  265 |         await chooseWave(dialog);
  266 |         await expect(handle).not.toHaveAttribute('aria-disabled', 'true');
```
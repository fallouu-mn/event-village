# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: glisser.responsive.spec.ts >> A. 390 px clair : grisée sans opérateur, demi-geste sans effet, deux gestes rapprochés = un seul paiement
- Location: e2e/glisser.responsive.spec.ts:141:5

# Error details

```
Error: expect(locator).toHaveAccessibleName(expected) failed

Locator: getByRole('dialog').getByTestId('glisser-payer').getByRole('button')
Expected pattern: /^Payer 15\s000 francs avec Wave$/
Received string:  "Payer 15 750 francs avec Wave"
Timeout: 15000ms

Call log:
  - Expect "toHaveAccessibleName" getByRole('dialog').getByTestId('glisser-payer').getByRole('button') with timeout 15000ms
  - waiting for getByRole('dialog').getByTestId('glisser-payer').getByRole('button')
    33 × locator resolved to <button type="button" aria-describedby="_r_2_-aide" aria-label="Payer 15 750 francs avec Wave" class="ev-swipe-knob absolute left-1 top-1 flex h-14 w-14 touch-pan-y items-center justify-center rounded-full will-change-transform focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring cursor-grab bg-background text-foreground-strong shadow-lg active:cursor-grabbing">…</button>
       - unexpected value "Payer 15 750 francs avec Wave"

```

```yaml
- button "Payer 15 750 francs avec Wave"
```

# Test source

```ts
  66  |     expect(res.status(), `connexion de ${email} : ${await res.text()}`).toBe(200);
  67  | }
  68  | 
  69  | function dakar(at: Date): { date: string; time: string } {
  70  |     const iso = at.toISOString();
  71  |     return { date: iso.slice(0, 10), time: `${iso.slice(11, 16)}:00` };
  72  | }
  73  | 
  74  | /** Fiche de l'événement, un billet « Tribune », « Acheter » : la fenêtre de paiement ouverte. */
  75  | async function openPayment(page: Page, buyer: ControllerAccount): Promise<{ dialog: Locator; bar: Locator; handle: Locator }> {
  76  |     await page.goto(`/events/${eventId}`);
  77  |     await page.getByRole('button', { name: new RegExp(`ajouter un billet ${CATEGORY}`, 'i') }).click();
  78  |     await page.getByRole('button', { name: /^acheter/i }).first().click();
  79  |     const dialog = page.getByRole('dialog');
  80  |     await expect(dialog).toBeVisible();
  81  |     const bar = dialog.getByTestId('glisser-payer');
  82  |     const handle = bar.getByRole('button');
  83  |     await expect(handle).toBeVisible();
  84  |     const phone = dialog.getByLabel(/numéro/i);
  85  |     if ((await phone.inputValue()) === '') await phone.fill(buyer.local);
  86  |     return { dialog, bar, handle };
  87  | }
  88  | 
  89  | async function chooseWave(dialog: Locator): Promise<void> {
  90  |     const wave = dialog.getByRole('radio', { name: /^wave/i });
  91  |     await wave.dispatchEvent('click');
  92  |     await expect(wave).toBeChecked();
  93  |     await acceptPaymentTerms(dialog);
  94  | }
  95  | 
  96  | /** Glissement de la poignée à la souris, sur `ratio` de la course ; relâché sauf `hold`. */
  97  | async function drag(page: Page, handle: Locator, ratio: number, hold = false): Promise<void> {
  98  |     const track = handle.locator('xpath=..');
  99  |     const tb = await track.boundingBox();
  100 |     const hb = await handle.boundingBox();
  101 |     if (!tb || !hb) throw new Error('[glisser] barre non mesurable');
  102 |     const max = tb.width - hb.width - 2 * (hb.x - tb.x);
  103 |     const x0 = hb.x + hb.width / 2;
  104 |     const y = hb.y + hb.height / 2;
  105 |     await page.mouse.move(x0, y);
  106 |     await page.mouse.down();
  107 |     await page.mouse.move(x0 + max * ratio, y, { steps: 14 });
  108 |     if (!hold) await page.mouse.up();
  109 | }
  110 | 
  111 | /** Compte les demandes de paiement envoyées par la page (POST /api/checkout, jamais le devis). */
  112 | function countCheckouts(page: Page): () => number {
  113 |     let n = 0;
  114 |     page.on('request', (r) => { if (r.method() === 'POST' && new URL(r.url()).pathname === '/api/checkout') n++; });
  115 |     return () => n;
  116 | }
  117 | 
  118 | async function paymentsOf(userId: string): Promise<number> {
  119 |     const { count, error } = await serviceClient().from('payments').select('id', { count: 'exact', head: true }).eq('client_id', userId);
  120 |     if (error) throw new Error(`[glisser] paiements du client : ${error.message}`);
  121 |     return count ?? 0;
  122 | }
  123 | 
  124 | test.beforeAll(async () => {
  125 |     test.setTimeout(120_000);
  126 |     const superadmin = await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email);
  127 |     const owner = readDemoIds().accounts.organisateur2;
  128 |     const start = new Date(Date.now() + 26 * 3600_000);
  129 |     const end = new Date(start.getTime() + 4 * 3600_000);
  130 |     const s = dakar(start);
  131 |     const e = dakar(end);
  132 |     eventId = await createPublishedEvent({
  133 |         partnerUserId: owner.userId, superadminId: superadmin, title: `Combat de la barre ${STAMP}`,
  134 |         description: 'Spec du lot « Glisser pour payer ». Données fictives.',
  135 |         startDate: s.date, startTime: s.time, endDate: e.date, endTime: e.time,
  136 |         location: 'Arène nationale', city: 'Dakar', capacity: 300, imageUrl: await partnerPosterOf(owner.userId),
  137 |         categories: [{ name: CATEGORY, price: 15_000, total: 120, maxPerOrder: 6 }],
  138 |     });
  139 | });
  140 | 
  141 | test('A. 390 px clair : grisée sans opérateur, demi-geste sans effet, deux gestes rapprochés = un seul paiement', async ({ browser }, testInfo) => {
  142 |     test.setTimeout(180_000);
  143 |     const buyer = await createClientAccount(`glisser-a-${STAMP}`);
  144 |     const context = await themedContext(browser, testInfo, 'clair', 'no-preference');
  145 |     try {
  146 |         await login(context, buyer.email);
  147 |         const page = await context.newPage();
  148 |         await page.setViewportSize({ width: 390, height: 844 });
  149 |         const checkouts = countCheckouts(page);
  150 |         const { dialog, bar, handle } = await openPayment(page, buyer);
  151 | 
  152 |         // 1. Opérateur pas encore choisi : barre grisée, raison écrite, glissement complet sans effet
  153 |         await expect(handle).toHaveAttribute('aria-disabled', 'true');
  154 |         await expect(bar).toContainText('Choisissez Wave ou Orange Money pour payer.');
  155 |         await expect(bar).toBeInViewport();
  156 |         await settle(page);
  157 |         await checkLayout(page, 390, 'barre grisée');
  158 |         await shot(page, 'grisee', 390, 'clair');
  159 |         await drag(page, handle, 1);
  160 |         await page.waitForTimeout(600);
  161 |         expect(checkouts(), 'barre grisée : aucune demande de paiement').toBe(0);
  162 | 
  163 |         // 2. Wave choisi, conditions cochées : barre prête, nommée pour les lecteurs d'écran
  164 |         await chooseWave(dialog);
  165 |         await expect(handle).not.toHaveAttribute('aria-disabled', 'true');
> 166 |         await expect(handle).toHaveAccessibleName(/^Payer 15\s000 francs avec Wave$/);
      |                              ^ Error: expect(locator).toHaveAccessibleName(expected) failed
  167 |         await expect(bar).toContainText('Glisser pour payer');
  168 |         await expect(bar).toContainText(/15\s000\sF\sCFA/);
  169 |         await settle(page);
  170 |         await checkLayout(page, 390, 'barre prête');
  171 |         await shot(page, 'prete', 390, 'clair');
  172 | 
  173 |         // 3. Glissement en cours (60 %), capture, puis relâché sous le seuil : retour au début, rien ne part
  174 |         const home = (await handle.boundingBox())!.x;
  175 |         await drag(page, handle, 0.6, true);
  176 |         await page.waitForTimeout(120);
  177 |         await shot(page, 'glissement', 390, 'clair');
  178 |         await page.mouse.up();
  179 |         await page.waitForTimeout(700);
  180 |         expect(Math.abs((await handle.boundingBox())!.x - home), 'poignée revenue au début').toBeLessThan(2);
  181 |         await drag(page, handle, 0.8);
  182 |         await page.waitForTimeout(700);
  183 |         expect(Math.abs((await handle.boundingBox())!.x - home), 'poignée revenue au début (80 %)').toBeLessThan(2);
  184 |         // Un appui seul ne paie pas (il avance d'un tiers, puis la poignée revient)
  185 |         await handle.click();
  186 |         await page.waitForTimeout(400);
  187 |         expect(checkouts(), 'demi-geste, 80 % et appui seul : aucune demande de paiement').toBe(0);
  188 |         await page.waitForTimeout(2_900);
  189 |         expect(Math.abs((await handle.boundingBox())!.x - home), 'poignée revenue après l’appui').toBeLessThan(2);
  190 | 
  191 |         // 4. Double geste : la réponse du serveur est retardée ; deux glissements complets et Entrée pendant l'attente
  192 |         await page.route('**/api/checkout', async (route) => {
  193 |             await new Promise((r) => setTimeout(r, 2_500));
  194 |             await route.continue();
  195 |         });
  196 |         await drag(page, handle, 1);
  197 |         await expect(handle).toHaveAttribute('aria-busy', 'true');
  198 |         await expect(bar).toContainText('Paiement en cours…');
  199 |         await settle(page);
  200 |         await shot(page, 'en-cours', 390, 'clair');
  201 |         await drag(page, handle, 1);
  202 |         await handle.press('Enter');
  203 |         await page.waitForURL(/\/paiement\/[0-9a-f-]{36}/, { timeout: 30_000 });
  204 |         expect(checkouts(), 'deux gestes et Entrée rapprochés : une seule demande de paiement').toBe(1);
  205 |         expect(await paymentsOf(buyer.userId), 'un seul paiement en base pour ce client').toBe(1);
  206 |     } finally {
  207 |         await context.close();
  208 |     }
  209 | });
  210 | 
  211 | test('B. 390 px sombre, animations réduites : clavier, échec puis nouvel essai', async ({ browser }, testInfo) => {
  212 |     test.setTimeout(180_000);
  213 |     const buyer = await createClientAccount(`glisser-b-${STAMP}`);
  214 |     const context = await themedContext(browser, testInfo, 'sombre', 'reduce');
  215 |     try {
  216 |         await login(context, buyer.email);
  217 |         const page = await context.newPage();
  218 |         await page.setViewportSize({ width: 390, height: 844 });
  219 |         const checkouts = countCheckouts(page);
  220 |         const { dialog, bar, handle } = await openPayment(page, buyer);
  221 |         await chooseWave(dialog);
  222 |         await expect(handle).not.toHaveAttribute('aria-disabled', 'true');
  223 |         await settle(page);
  224 |         await shot(page, 'prete', 390, 'sombre');
  225 | 
  226 |         // Trois flèches droites : la poignée avance, rien ne part
  227 |         await handle.focus();
  228 |         for (let i = 0; i < 3; i++) await handle.press('ArrowRight');
  229 |         await page.waitForTimeout(300);
  230 |         expect(checkouts(), 'trois flèches droites : aucune demande').toBe(0);
  231 |         await shot(page, 'clavier', 390, 'sombre');
  232 |         await handle.press('ArrowLeft');
  233 | 
  234 |         // Entrée : paiement lancé ; le service répond une erreur (simulée) → retour au début, message, nouvel essai possible
  235 |         await page.route('**/api/checkout', (route) => route.fulfill({
  236 |             status: 503,
  237 |             contentType: 'application/json',
  238 |             body: JSON.stringify({ code: 'PAYMENT_PROVIDER_UNAVAILABLE', error: 'Le service de paiement ne répond pas pour le moment. Réessayez dans un instant.' }),
  239 |         }));
  240 |         await handle.press('Enter');
  241 |         await expect(bar).toContainText('Le paiement n’est pas parti.');
  242 |         await expect(dialog.getByRole('alert')).toContainText('Le service de paiement ne répond pas pour le moment.');
  243 |         await expect(handle).not.toHaveAttribute('aria-busy', 'true');
  244 |         await expect(handle).toHaveAccessibleName(/^Payer .* avec Wave$/);
  245 |         expect(checkouts()).toBe(1);
  246 |         await settle(page);
  247 |         await checkLayout(page, 390, 'après un échec');
  248 |         await shot(page, 'echec', 390, 'sombre');
  249 | 
  250 |         // Nouvel essai par le geste : vraie route, paiement créé
  251 |         await page.unroute('**/api/checkout');
  252 |         await drag(page, handle, 1);
  253 |         await page.waitForURL(/\/paiement\/[0-9a-f-]{36}/, { timeout: 30_000 });
  254 |         expect(checkouts()).toBe(2);
  255 |         expect(await paymentsOf(buyer.userId), 'paiement créé au nouvel essai').toBe(1);
  256 |     } finally {
  257 |         await context.close();
  258 |     }
  259 | });
  260 | 
  261 | test('C. 320 px clair et 1 440 px sombre : barre collée en bas de la fenêtre, contrôle responsive', async ({ browser }, testInfo) => {
  262 |     test.setTimeout(180_000);
  263 |     const viewer = await createClientAccount(`glisser-c-${STAMP}`);
  264 |     let cookies: Awaited<ReturnType<BrowserContext['cookies']>> | null = null;
  265 |     for (const v of [{ width: 320, height: 640, theme: 'clair' as const }, { width: 1440, height: 900, theme: 'sombre' as const }]) {
  266 |         const context = await themedContext(browser, testInfo, v.theme, 'reduce');
```
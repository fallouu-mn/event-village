# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pouce-client.responsive.spec.ts >> pouce client · sombre · client >> point 5 — profil : barre dès qu’il y a quelque chose à enregistrer, au-dessus du clavier
- Location: e2e/pouce-client.responsive.spec.ts:237:13

# Error details

```
Error: expect(locator).toBeInViewport() failed

Locator:  getByRole('button', { name: /^enregistrer le profil$/i })
Expected: in viewport
Received: viewport ratio 0
Timeout:  15000ms

Call log:
  - Expect "toBeInViewport" getByRole('button', { name: /^enregistrer le profil$/i }) with timeout 15000ms
  - waiting for getByRole('button', { name: /^enregistrer le profil$/i })
    33 × locator resolved to <button type="submit" data-ev-action="" class="relative inline-flex items-center justify-center cursor-pointer select-none transition-[background-color,border-color,color,filter,transform] duration-fast ease-standard motion-safe:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background min-h-14 rounded-full gap-2.5 bg-primary hover:bg-primary-hover border b…>…</button>
       - unexpected value "viewport ratio 0"

```

```yaml
- button "Enregistrer le profil"
```

# Test source

```ts
  150 |                 await shot(page, 'salles', size.width, theme.key);
  151 | 
  152 |                 await page.goto('/tables');
  153 |                 await expect(page.getByRole('heading', { level: 3, name: ids.tables.restaurant.name, exact: true })).toBeVisible({ timeout: 30_000 });
  154 |                 await shot(page, 'tables', size.width, theme.key);
  155 |                 // La puce du moment ouvre la même feuille, sur le jour
  156 |                 await page.getByRole('button', { name: /^aujourd’hui · \d+ personnes?$/i }).click();
  157 |                 sheet = page.getByRole('dialog', { name: 'Filtres' });
  158 |                 await expect(sheet).toBeVisible();
  159 |                 await sheet.getByLabel(/^personnes/i).fill('4');
  160 |                 await noBlocking(page, size.width, 'tables, filtres ouverts');
  161 |                 await shot(page, 'tables-filtres', size.width, theme.key);
  162 |                 await sheet.getByRole('button', { name: /^voir les résultats$/i }).click();
  163 |                 await expect(page.getByRole('button', { name: /· 4 personnes$/i })).toBeVisible({ timeout: 30_000 });
  164 |                 await expect(page.getByRole('button', { name: /^filtres\s*1 actif$/i })).toBeVisible();
  165 |             }
  166 |         });
  167 | 
  168 |         test('point 4 — réserver une salle, une table, payer ce qui reste : barre avec le montant et le bouton', async ({ page, servicesLock }) => {
  169 |             test.setTimeout(300_000);
  170 |             await servicesLock.enter('services');
  171 |             await keepHomeOutOfServicesWindow(page);
  172 |             const ids = readDemoIds();
  173 |             const pending = ids.tables.reservations.attentePaiement;
  174 |             for (const size of SIZES) {
  175 |                 await page.setViewportSize(size);
  176 | 
  177 |                 // Table : le bouton mène à l'heure tant qu'elle manque, puis réserve
  178 |                 await page.goto(`/tables/${ids.tables.restaurant.id}?date=${pending.date}&guests=4`);
  179 |                 const tableBar = page.getByRole('region', { name: 'Réservation de la table' });
  180 |                 await expect(page.getByRole('heading', { level: 2, name: /^réserver une table$/i })).toBeVisible({ timeout: 30_000 });
  181 |                 if (size === PHONE) {
  182 |                     await expectBar(page, tableBar, 'réserver une table, sans heure');
  183 |                     await tableBar.getByRole('button', { name: /^choisir l’heure$/i }).click();
  184 |                     await expect(page.getByRole('heading', { level: 3, name: /à quelle heure \?$/i })).toBeInViewport();
  185 |                 }
  186 |                 await page.goto(`/tables/${ids.tables.restaurant.id}?date=${pending.date}&time=20%3A00&guests=4`);
  187 |                 await expect(page.getByText(/^total à payer$/i).first()).toBeVisible({ timeout: 30_000 });
  188 |                 if (size === PHONE) {
  189 |                     await expectBar(page, tableBar, 'réserver une table');
  190 |                     await expect(tableBar.getByRole('button', { name: /^réserver et payer$/i })).toBeEnabled({ timeout: 30_000 });
  191 |                     await expect(tableBar).toContainText(/\d\s?F\sCFA/);
  192 |                 } else {
  193 |                     await expect(tableBar).toBeHidden();
  194 |                     await expect(page.locator('#reserver').getByRole('button', { name: /^réserver et payer l’acompte$/i })).toBeVisible();
  195 |                 }
  196 |                 await noBlocking(page, size.width, 'réserver une table');
  197 |                 await shot(page, 'reserver-table', size.width, theme.key);
  198 | 
  199 |                 // Salle
  200 |                 await page.goto(`/halls/${ids.halls.validee.id}`);
  201 |                 const hallBar = page.getByRole('region', { name: 'Réservation de la salle' });
  202 |                 await expect(page.getByRole('heading', { level: 1, name: ids.halls.validee.name })).toBeVisible({ timeout: 30_000 });
  203 |                 if (size === PHONE) {
  204 |                     await expectBar(page, hallBar, 'réserver une salle');
  205 |                     await expect(hallBar).toContainText(/F\sCFA par (jour|heure)/);
  206 |                     await hallBar.getByRole('button', { name: /^choisir une date$/i }).click();
  207 |                     await expect(page.locator('#reserver-date')).toBeInViewport();
  208 |                 } else {
  209 |                     await expect(hallBar).toBeHidden();
  210 |                     await expect(page.locator('#reserver').getByRole('button', { name: /^réserver et payer/i })).toBeVisible();
  211 |                 }
  212 |                 await noBlocking(page, size.width, 'réserver une salle');
  213 |                 await shot(page, 'reserver-salle', size.width, theme.key);
  214 | 
  215 |                 // Ce qui reste à payer : réservation de salle, réservation de table
  216 |                 for (const [what, url] of [['salle', `/halls/reservations/${ids.halls.reservation.id}`], ['table', `/tables/reservations/${pending.id}`]] as const) {
  217 |                     await page.goto(url);
  218 |                     const pay = page.getByRole('region', { name: /^paiement de/i });
  219 |                     const button = page.getByRole('button', { name: /^payer/i }).filter({ visible: true });
  220 |                     await expect(button.first()).toBeVisible({ timeout: 30_000 });
  221 |                     if (size === PHONE) {
  222 |                         const main = pay.getByRole('button');
  223 |                         await expect(main, `${what} : un bouton dans la barre`).toHaveCount(1);
  224 |                         const label = (await main.innerText()).trim();
  225 |                         await expect(button.filter({ hasText: label }), `${what} : « ${label} » une seule fois à l'écran`).toHaveCount(1);
  226 |                         await expectBar(page, pay, `payer, réservation de ${what}`);
  227 |                         await expect(pay).toContainText(/\d\s?F\sCFA/);
  228 |                     } else {
  229 |                         await expect(pay).toBeHidden();
  230 |                     }
  231 |                     await noBlocking(page, size.width, `payer, réservation de ${what}`);
  232 |                     await shot(page, `payer-${what}`, size.width, theme.key);
  233 |                 }
  234 |             }
  235 |         });
  236 | 
  237 |         test('point 5 — profil : barre dès qu’il y a quelque chose à enregistrer, au-dessus du clavier', async ({ page, servicesLock }) => {
  238 |             test.setTimeout(120_000);
  239 |             await servicesLock.enter('autres');
  240 |             for (const size of SIZES) {
  241 |                 await page.setViewportSize(size);
  242 |                 await page.goto('/profile');
  243 |                 const save = page.getByRole('button', { name: /^enregistrer le profil$/i });
  244 |                 const nav = page.getByRole('navigation', { name: 'Navigation rapide' });
  245 |                 const first = page.getByLabel(/^prénom/i);
  246 |                 await expect(save).toBeVisible({ timeout: 30_000 });
  247 |                 if (size === PHONE) await expect(nav, 'rien à enregistrer : la barre du bas reste').toBeVisible();
  248 |                 const before = await first.inputValue();
  249 |                 await first.fill(`${before} Essai`);
> 250 |                 await expect(save).toBeInViewport({ ratio: 1 });
      |                                    ^ Error: expect(locator).toBeInViewport() failed
  251 |                 if (size === PHONE) {
  252 |                     const bar = page.locator('[data-ev-barre]');
  253 |                     await expectBar(page, bar, 'enregistrer le profil');
  254 |                     await first.focus();
  255 |                     await expectAboveKeyboard(page, save, first, 'enregistrer le profil');
  256 |                 }
  257 |                 await noBlocking(page, size.width, 'profil modifié');
  258 |                 await shot(page, 'profil', size.width, theme.key);
  259 |                 await page.getByRole('button', { name: /^annuler$/i }).click();
  260 |                 await expect(first).toHaveValue(before);
  261 |                 if (size === PHONE) await expect(nav).toBeVisible();
  262 |             }
  263 |         });
  264 | 
  265 |         test('point 6 — fiche événement : un seul « Acheter », dans la barre au téléphone, dans le panneau sur ordinateur', async ({ page, servicesLock }) => {
  266 |             test.setTimeout(120_000);
  267 |             await servicesLock.enter('autres');
  268 |             for (const size of SIZES) {
  269 |                 await page.setViewportSize(size);
  270 |                 await page.goto(`/events/${readDemoIds().events.ceSoir.id}`);
  271 |                 await page.getByRole('button', { name: /^ajouter un billet standard/i }).first().click({ timeout: 30_000 });
  272 |                 const buy = page.getByRole('button', { name: /^acheter/i }).filter({ visible: true });
  273 |                 await expect(buy).toHaveCount(1);
  274 |                 const bar = page.getByRole('region', { name: 'Achat des billets' });
  275 |                 if (size === PHONE) {
  276 |                     await expect(bar.getByRole('button', { name: /^acheter \(1\)$/i })).toBeVisible();
  277 |                     await expectBar(page, bar, 'acheter');
  278 |                 } else {
  279 |                     await expect(bar).toBeHidden();
  280 |                     await expect(buy).toHaveAccessibleName(/^acheter 1 billet \(/i);
  281 |                 }
  282 |                 await noBlocking(page, size.width, 'fiche événement, un billet choisi');
  283 |                 await shot(page, 'acheter', size.width, theme.key);
  284 |             }
  285 |         });
  286 | 
  287 |         test('point 8 — parrainage : quatre exemples, un seul geste', async ({ page, servicesLock }) => {
  288 |             test.setTimeout(120_000);
  289 |             await servicesLock.enter('autres');
  290 |             for (const size of SIZES) {
  291 |                 await page.setViewportSize(size);
  292 |                 await page.goto('/wallet');
  293 |                 const simulator = page.locator('[data-simulateur]');
  294 |                 await expect(simulator).toBeVisible({ timeout: 30_000 });
  295 |                 await expect(simulator.getByRole('button')).toHaveCount(4);
  296 |                 const amount = simulator.locator('strong');
  297 |                 const before = await amount.innerText();
  298 |                 await simulator.getByRole('button', { name: /^concert/i }).click();
  299 |                 await expect(simulator).toContainText(/vend 500 billets à 5\s000\sF\sCFA/);
  300 |                 expect(await amount.innerText(), 'le gain change').not.toBe(before);
  301 |                 await simulator.scrollIntoViewIfNeeded();
  302 |                 await noBlocking(page, size.width, 'parrainage');
  303 |                 await shot(page, 'parrainage', size.width, theme.key);
  304 |             }
  305 |         });
  306 | 
  307 |         test('point 9 — notifications : « Filtrer » et « Tout marquer comme lu » discret', async ({ page, servicesLock }) => {
  308 |             test.setTimeout(120_000);
  309 |             await servicesLock.enter('autres');
  310 |             for (const size of SIZES) {
  311 |                 await page.setViewportSize(size);
  312 |                 await page.goto('/notifications');
  313 |                 const filter = page.getByRole('button', { name: /^filtrer : toutes$/i });
  314 |                 await expect(filter).toBeVisible({ timeout: 30_000 });
  315 |                 await expect(page.getByRole('tab')).toHaveCount(0);
  316 |                 await expect(page.locator('[aria-busy="true"]')).toHaveCount(0, { timeout: 30_000 });
  317 |                 await filter.click();
  318 |                 const sheet = page.getByRole('dialog', { name: 'Filtrer mes notifications' });
  319 |                 await expect(sheet.getByRole('button', { name: /^toutes$/i })).toHaveAttribute('aria-current', 'true');
  320 |                 for (const row of [/^non lues/i, /^événements$/i, /^billets$/i, /^paiements et remboursements$/i, /^réservations et commandes$/i, /^compte$/i, /^alertes$/i, /^informations$/i]) {
  321 |                     await expect(sheet.getByRole('button', { name: row })).toHaveCount(1);
  322 |                 }
  323 |                 if (size === DESKTOP) {
  324 |                     await settle(page); // fin de l'ouverture
  325 |                     const [menu, button] = [await sheet.boundingBox(), await filter.boundingBox()];
  326 |                     expect(Math.abs((menu?.x ?? 0) - (button?.x ?? 9_999)), 'le menu s’ouvre sous « Filtrer »').toBeLessThanOrEqual(2);
  327 |                 }
  328 |                 await noBlocking(page, size.width, 'notifications, filtre ouvert');
  329 |                 await shot(page, 'notifications-filtrer', size.width, theme.key);
  330 |                 await sheet.getByRole('button', { name: /^billets$/i }).click();
  331 |                 await expect(sheet).toBeHidden();
  332 |                 await expect(page.getByRole('button', { name: /^filtrer : billets$/i })).toBeVisible();
  333 |                 await expect(page).toHaveURL(/tab=ticket/);
  334 |                 // Adresse d'avant : même filtre
  335 |                 await page.goto('/notifications?tab=non-lues');
  336 |                 await expect(page.getByRole('button', { name: /^filtrer : non lues$/i })).toBeVisible({ timeout: 30_000 });
  337 |             }
  338 |         });
  339 |     });
  340 | 
  341 |     test.describe(`pouce client · ${theme.key} · visiteur`, () => {
  342 |         test.use({ colorScheme: theme.colorScheme, evTheme: theme.key, evRole: 'anonyme' });
  343 | 
  344 |         test('point 5 — inscription : bouton toujours visible, clavier ouvert compris ; ce qui manque est dit sous le champ', async ({ page, servicesLock }) => {
  345 |             test.setTimeout(120_000);
  346 |             await servicesLock.enter('autres');
  347 |             await page.route(/\/api\/auth\/register\/start$/, (route) => route.fulfill({
  348 |                 status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true, phone: '+221771234567', resend_after: 60 }),
  349 |             }));
  350 |             for (const size of SIZES) {
```
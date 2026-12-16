# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lot2c-mise-en-avant.responsive.spec.ts >> accueil v3 : bandeau de marque sans mise en avant, puis À la une et Aussi à la une ; ordre, affiches entières, flèches et points, captures 390 et 1440 px
- Location: e2e/lot2c-mise-en-avant.responsive.spec.ts:224:5

# Error details

```
Error: sans : contrôles responsive à 390 px
390 px : 1 cible(s) < 44 px : a « Aide » 30×44

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "390 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+ ]
```

# Test source

```ts
  135 |     await page.evaluate(async () => {
  136 |         for (let y = 0; y < document.body.scrollHeight; y += 500) {
  137 |             window.scrollTo({ top: y, behavior: 'instant' });
  138 |             await new Promise((r) => setTimeout(r, 120));
  139 |         }
  140 |         await Promise.all(Array.from(document.images).filter((i) => i.getClientRects().length > 0 && !i.complete).map((i) => new Promise((r) => { i.onload = r; i.onerror = r; setTimeout(r, 5_000); })));
  141 |         window.scrollTo({ top: 0, behavior: 'instant' });
  142 |     });
  143 |     await settle(page);
  144 |     fs.mkdirSync(SHOTS, { recursive: true });
  145 |     await page.screenshot({ path: path.join(SHOTS, `accueil-v3-${name}__${width}__${theme}.jpg`), type: 'jpeg', quality: 82, caret: 'hide', scale: 'css', fullPage: true });
  146 | }
  147 | 
  148 | /** Ordre de la page demandé par Fallou ; « Cette semaine » et « Réserver » seulement si présentes (données, services). */
  149 | async function assertOrder(page: Page, first: string, promoted: boolean): Promise<void> {
  150 |     const order = [first, ...(promoted ? ['section[aria-labelledby="une-titre"]'] : []), 'section[aria-labelledby="categories-titre"]', '.ev-explorer', 'section[aria-labelledby="semaine-titre"]', 'section[aria-labelledby="reserver-titre"]', 'section[aria-labelledby="organisateurs-titre"]', '[data-site-footer]'];
  151 |     const ys = await page.evaluate((sels) => sels.map((sel) => {
  152 |         const el = document.querySelector(sel);
  153 |         return el ? el.getBoundingClientRect().top + window.scrollY : null;
  154 |     }), order);
  155 |     const optional = new Set(['section[aria-labelledby="reserver-titre"]']);
  156 |     order.forEach((sel, i) => { if (!optional.has(sel)) expect(ys[i], `${sel} présent`).not.toBeNull(); });
  157 |     const seen = ys.filter((y): y is number => y !== null);
  158 |     expect(seen, `ordre de la page (${JSON.stringify(ys)})`).toEqual([...seen].sort((a, b) => a - b));
  159 |     for (const gone of ['Comment ça marche', 'Installer l’application']) await expect(page.getByRole('heading', { name: gone })).toHaveCount(0);
  160 | }
  161 | 
  162 | /** Aucun doublon : les titres d'« À la une » et les cartes « Aussi à la une » ne se recouvrent pas ; 5 vues au plus. */
  163 | async function assertNoDuplicate(page: Page, titles: Map<string, string>): Promise<void> {
  164 |     const heroTitles = await page.locator('#accueil-bandeau [data-ev-track] article').evaluateAll((els) => els.map((el) => el.getAttribute('data-title') ?? ''));
  165 |     expect(heroTitles.length, 'cinq vues').toBe(5);
  166 |     const listIds = await page.locator('section[aria-labelledby="une-titre"] a[href^="/events/"]').evaluateAll((els) => els.map((el) => (el.getAttribute('href') ?? '').replace('/events/', '')));
  167 |     const listTitles = listIds.map((id) => titles.get(id) ?? '?');
  168 |     expect(listTitles.length, 'cartes « Aussi à la une »').toBeGreaterThan(0);
  169 |     expect(heroTitles.filter((t) => listTitles.includes(t)), 'aucun doublon').toEqual([]);
  170 |     const week = await page.locator('section[aria-labelledby="semaine-titre"] article').count();
  171 |     expect(week, '« Cette semaine » : 6 cartes au plus').toBeLessThanOrEqual(6);
  172 |     expect(week).toBeGreaterThan(0);
  173 | }
  174 | 
  175 | /** Affiches jamais rognées (règle de Fallou), à toutes les largeurs ; au téléphone, « Réserver » visible sans défiler. */
  176 | async function assertPostersIntact(page: Page, phone: boolean): Promise<void> {
  177 |     const fits = await page.locator('.ev-accueil [data-ev-poster] img.ev-affiche').evaluateAll((els) => els.map((el) => getComputedStyle(el).objectFit));
  178 |     expect(fits.length, 'affiches présentes').toBeGreaterThan(5);
  179 |     expect(new Set(fits), 'affiches entières').toEqual(new Set(['contain']));
  180 |     if (!phone) return;
  181 |     const box = await page.locator('#accueil-bandeau article[data-on]').evaluate((el) => ({
  182 |         vh: window.innerHeight,
  183 |         cta: el.querySelector('.ev-une-bouton')?.getBoundingClientRect().bottom ?? Number.POSITIVE_INFINITY,
  184 |     }));
  185 |     // Visible sans défiler ET au-dessus de la barre du bas fixe (~64 px et zone sûre)
  186 |     expect(box.cta, `bouton « Réserver » au-dessus de la barre du bas (${Math.round(box.cta)} ≤ ${box.vh - 80})`).toBeLessThanOrEqual(box.vh - 80);
  187 | }
  188 | 
  189 | /** Flèche « suivante », flèche du clavier, points : une seule vue, un seul point et un seul halo affichés, au même rang. */
  190 | async function assertCarousel(page: Page): Promise<void> {
  191 |     const state = (): Promise<number[][]> => page.evaluate(() => ['slide', 'dot', 'halo'].map((k) => Array.from(document.querySelectorAll(`[data-ev-${k}]`)).flatMap((el, i) => el.hasAttribute('data-on') ? [i] : [])));
  192 |     await expect.poll(state).toEqual([[0], [0], [0]]);
  193 |     await page.locator('.ev-bandeau-scene').hover();
  194 |     const next = page.getByRole('button', { name: 'Sortie suivante' });
  195 |     await expect(next).toHaveCSS('opacity', '1');
  196 |     await next.click();
  197 |     await expect.poll(state, { message: 'flèche suivante' }).toEqual([[1], [1], [1]]);
  198 |     await page.keyboard.press('ArrowLeft');
  199 |     await expect.poll(state, { message: 'flèche gauche du clavier' }).toEqual([[0], [0], [0]]);
  200 |     const dot = await page.locator('[data-ev-dot]').nth(3).boundingBox();
  201 |     if (!dot) throw new Error('[accueil-v3] point absent');
  202 |     await page.mouse.click(dot.x + dot.width / 2, dot.y + dot.height / 2);
  203 |     await expect.poll(state, { message: 'quatrième point' }).toEqual([[3], [3], [3]]);
  204 | }
  205 | 
  206 | async function themedPage(browser: Browser, testInfo: TestInfo, theme: ThemeKey, width: number, height: number): Promise<{ context: Awaited<ReturnType<typeof openAnonymousContext>>; page: Page }> {
  207 |     const context = await openAnonymousContext(browser, testInfo, theme, { viewport: { width, height } });
  208 |     return { context, page: await context.newPage() };
  209 | }
  210 | 
  211 | const VIEWS: ReadonlyArray<{ width: number; height: number; theme: ThemeKey }> = [
  212 |     { width: 390, height: 844, theme: 'sombre' },
  213 |     { width: 390, height: 844, theme: 'clair' },
  214 |     { width: 1440, height: 900, theme: 'sombre' },
  215 |     { width: 1440, height: 900, theme: 'clair' },
  216 |     { width: 320, height: 640, theme: 'clair' },
  217 |     { width: 360, height: 800, theme: 'sombre' },
  218 |     { width: 768, height: 1024, theme: 'sombre' },
  219 |     { width: 1024, height: 768, theme: 'clair' },
  220 | ];
  221 | 
  222 | test.beforeEach(async ({ servicesLock }) => { await servicesLock.enter('autres'); });
  223 | 
  224 | test('accueil v3 : bandeau de marque sans mise en avant, puis À la une et Aussi à la une ; ordre, affiches entières, flèches et points, captures 390 et 1440 px', async ({ browser }, testInfo) => {
  225 |     test.setTimeout(1_200_000);
  226 |     const visit = async (selectors: string[], name: 'sans' | 'avec', check: (page: Page, view: (typeof VIEWS)[number]) => Promise<void>): Promise<void> => {
  227 |         for (const view of VIEWS) {
  228 |             const { context, page } = await themedPage(browser, testInfo, view.theme, view.width, view.height);
  229 |             try {
  230 |                 await homeUntil(page, selectors);
  231 |                 await settle(page);
  232 |                 await check(page, view);
  233 |                 await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  234 |                 const checks = await runResponsiveChecks(page, { width: view.width, phone: view.width < 640 });
> 235 |                 expect(checks.blocking, `${name} : contrôles responsive à ${view.width} px\n${checks.blocking.join('\n')}`).toEqual([]);
      |                                                                                                                             ^ Error: sans : contrôles responsive à 390 px
  236 |                 await fullShot(page, name, view.width, view.theme);
  237 |             } finally {
  238 |                 await context.close();
  239 |             }
  240 |         }
  241 |     };
  242 | 
  243 |     await visit(['section[aria-labelledby="marque-titre"]'], 'sans', async (page) => {
  244 |         await expect(page.locator('#accueil-bandeau')).toHaveCount(0);
  245 |         await expect(page.locator('section[aria-labelledby="une-titre"]')).toHaveCount(0);
  246 |         await expect(page.getByRole('link', { name: 'Explorer les sorties' })).toBeInViewport();
  247 |         await assertOrder(page, 'section[aria-labelledby="marque-titre"]', false);
  248 |     });
  249 | 
  250 |     const superadmin = await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email);
  251 |     const owner = readDemoIds().accounts.organisateur3;
  252 |     const seeded = await seed(owner.userId, superadmin);
  253 |     const orders = await promote(seeded.partnerId, seeded.eventIds);
  254 |     try {
  255 |         await visit(['#accueil-bandeau', 'section[aria-labelledby="une-titre"]'], 'avec', async (page, view) => {
  256 |             await expect(page.locator('#accueil-bandeau')).toBeVisible({ timeout: 30_000 });
  257 |             await expect(page.locator('section[aria-labelledby="marque-titre"]')).toHaveCount(0);
  258 |             await assertOrder(page, '#accueil-bandeau', true);
  259 |             await assertNoDuplicate(page, seeded.titles);
  260 |             await assertPostersIntact(page, view.width >= 360 && view.width < 640);
  261 |             if (view.width === 1440 && view.theme === 'sombre') {
  262 |                 await assertCarousel(page);
  263 |                 await page.reload({ waitUntil: 'load' });
  264 |                 await settle(page);
  265 |             }
  266 |         });
  267 |     } finally {
  268 |         await unpromote(orders);
  269 |     }
  270 | });
  271 | 
```
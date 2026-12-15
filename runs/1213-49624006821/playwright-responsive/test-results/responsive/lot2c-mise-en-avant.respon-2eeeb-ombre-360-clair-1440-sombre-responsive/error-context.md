# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lot2c-mise-en-avant.responsive.spec.ts >> accueil avec mise en avant : héros + À la une sans doublon, ordre, captures 390 sombre / 360 clair / 1440 sombre
- Location: e2e/lot2c-mise-en-avant.responsive.spec.ts:206:5

# Error details

```
Error: bouton « Réserver un billet » visible sans défiler ni passer sous la barre du bas (803 ≤ 764)

expect(received).toBeLessThanOrEqual(expected)

Expected: <= 764
Received:    803
```

# Test source

```ts
  95  |     if (error || !fiche) throw new Error(`[lot2c-promo] fiche partenaire : ${error?.message ?? 'absente'}`);
  96  |     const poster = await partnerPosterOf(partnerUserId);
  97  |     const portrait = await portraitPosterOf(String(fiche.id), poster);
  98  |     const titles = new Map<string, string>();
  99  |     const eventIds: string[] = [];
  100 |     for (let i = 0; i < COUNT; i++) {
  101 |         const title = `Concert mise en avant ${STAMP} ${i + 1}`;
  102 |         const id = await createPublishedEvent({
  103 |             partnerUserId, superadminId: superadmin, title,
  104 |             description: 'Événement de capture du lot 2c : accueil avec mise en avant (héros et À la une).',
  105 |             startDate: day(7 + i), startTime: '20:00:00', endDate: day(7 + i), endTime: '23:00:00',
  106 |             location: 'Théâtre de Verdure', city: 'Dakar', capacity: 200, imageUrl: i % 2 === 1 ? portrait : poster,
  107 |             category: { name: 'Standard', price: 5000, total: 100 },
  108 |         });
  109 |         titles.set(id, title);
  110 |         eventIds.push(id);
  111 |     }
  112 |     return { partnerId: String(fiche.id), titles, eventIds };
  113 | }
  114 | 
  115 | async function settle(page: Page): Promise<void> {
  116 |     await page.evaluate(() => document.fonts.ready.then(() => true));
  117 |     await page.evaluate(() => new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); }));
  118 |     await page.waitForTimeout(350);
  119 | }
  120 | 
  121 | /** Accueil relu jusqu'à voir le héros ET « À la une » (cache de 60 s de la page) : 3 minutes au plus. */
  122 | async function homeWithPromo(page: Page): Promise<void> {
  123 |     const t0 = Date.now();
  124 |     for (;;) {
  125 |         await page.goto('/', { waitUntil: 'load' });
  126 |         const hero = await page.locator('#accueil-bandeau').count();
  127 |         const une = await page.getByRole('heading', { name: /^À la une$/i }).count();
  128 |         if (hero > 0 && une > 0) return;
  129 |         if (Date.now() - t0 > 180_000) throw new Error('[lot2c-promo] héros ou « À la une » absents après 3 min');
  130 |         await page.waitForTimeout(8_000);
  131 |     }
  132 | }
  133 | 
  134 | async function shot(page: Page, name: string, width: number, theme: ThemeKey, full = false): Promise<void> {
  135 |     fs.mkdirSync(SHOTS, { recursive: true });
  136 |     await page.screenshot({ path: path.join(SHOTS, `lot2c-mise-en-avant-${name}__${width}__${theme}.jpg`), type: 'jpeg', quality: 82, caret: 'hide', scale: 'css', fullPage: full });
  137 | }
  138 | 
  139 | /** Positions verticales dans la page : héros < À la une < catégories < portes (ordre de Fallou). */
  140 | async function assertOrder(page: Page): Promise<void> {
  141 |     const ys = await page.evaluate(() => {
  142 |         const y = (sel: string): number => {
  143 |             const el = document.querySelector(sel);
  144 |             return el ? el.getBoundingClientRect().top + window.scrollY : -1;
  145 |         };
  146 |         return {
  147 |             hero: y('#accueil-bandeau'),
  148 |             une: y('section[aria-labelledby="une-titre"]'),
  149 |             categories: y('section[aria-labelledby="categories-titre"]'),
  150 |             doors: y('nav[aria-label="Portes d’entrée"]'),
  151 |         };
  152 |     });
  153 |     expect(ys.hero, `héros présent (${JSON.stringify(ys)})`).toBeGreaterThan(0);
  154 |     expect(ys.une, 'À la une après le héros').toBeGreaterThan(ys.hero);
  155 |     expect(ys.categories, 'catégories après À la une').toBeGreaterThan(ys.une);
  156 |     expect(ys.doors, 'portes après les catégories').toBeGreaterThan(ys.categories);
  157 | }
  158 | 
  159 | /** Aucun doublon : les titres du héros et les liens « À la une » ne se recouvrent pas ; héros ≤ 5 vues. */
  160 | async function assertNoDuplicate(page: Page, titles: Map<string, string>): Promise<void> {
  161 |     const heroTitles = await page.locator('#accueil-bandeau [data-ev-track] article').evaluateAll((els) => els.map((el) => el.getAttribute('data-title') ?? ''));
  162 |     expect(heroTitles.length, 'vues du héros').toBeGreaterThan(0);
  163 |     expect(heroTitles.length, 'héros ≤ 5 vues').toBeLessThanOrEqual(5);
  164 |     const listIds = await page.locator('section[aria-labelledby="une-titre"] a[href^="/events/"]').evaluateAll((els) => els.map((el) => (el.getAttribute('href') ?? '').replace('/events/', '')));
  165 |     const listTitles = listIds.map((id) => titles.get(id) ?? '?');
  166 |     expect(listTitles.length, 'cartes « À la une »').toBeGreaterThan(0);
  167 |     expect(heroTitles.filter((t) => listTitles.includes(t)), 'aucun doublon héros/liste').toEqual([]);
  168 | }
  169 | 
  170 | /** Affiches jamais rognées (décision de Fallou) : contenues au téléphone/tablette sur le héros, contenues
  171 |  *  partout sur les cartes « À la une » — paysage comme verticale. */
  172 | async function assertPostersIntact(page: Page, width: number): Promise<void> {
  173 |     const fits = await page.evaluate(() => {
  174 |         const fit = (sel: string): string[] => Array.from(document.querySelectorAll(sel)).map((el) => getComputedStyle(el).objectFit);
  175 |         return { hero: fit('.ev-hero-poster'), cards: fit('.ev-card-poster') };
  176 |     });
  177 |     expect(fits.cards.length, 'cartes « À la une » présentes').toBeGreaterThan(0);
  178 |     expect(fits.cards.every((f) => f === 'contain'), `cartes « À la une » : affiches contenues, jamais rognées (${fits.cards.join(',')})`).toBe(true);
  179 |     if (width < 1024) {
  180 |         expect(fits.hero.length, 'vues du héros présentes').toBeGreaterThan(0);
  181 |         expect(fits.hero.every((f) => f === 'contain'), `héros téléphone/tablette : affiches contenues, jamais rognées (${fits.hero.join(',')})`).toBe(true);
  182 |         // Hauteur bornée (décision de Fallou) : zone d'affiche ≤ ~50 % de la hauteur d'écran, bouton visible sans défiler à 390 × 844.
  183 |         const box = await page.locator('#accueil-bandeau article[data-on]').evaluate((el) => {
  184 |             const zone = el.querySelector('.ev-heros-photo');
  185 |             const cta = Array.from(el.querySelectorAll('span')).find((s) => s.textContent?.trim() === 'Réserver un billet');
  186 |             return {
  187 |                 zoneH: zone?.getBoundingClientRect().height ?? 0,
  188 |                 vh: window.innerHeight,
  189 |                 ctaBottom: cta?.getBoundingClientRect().bottom ?? Number.POSITIVE_INFINITY,
  190 |             };
  191 |         });
  192 |         expect(box.zoneH, `zone d'affiche bornée (${Math.round(box.zoneH)} px sur ${box.vh} px d'écran)`).toBeLessThanOrEqual(box.vh * 0.52);
  193 |         // Visible sans défiler ET au-dessus de la barre du bas fixe (~64 px + zone sûre) : le bouton ne doit pas
  194 |         // être masqué par elle (capture 1212 : le bouton était caché derrière la barre du bas).
> 195 |         expect(box.ctaBottom, `bouton « Réserver un billet » visible sans défiler ni passer sous la barre du bas (${Math.round(box.ctaBottom)} ≤ ${box.vh - 80})`).toBeLessThanOrEqual(box.vh - 80);
      |                                                                                                                                                                    ^ Error: bouton « Réserver un billet » visible sans défiler ni passer sous la barre du bas (803 ≤ 764)
  196 |     }
  197 | }
  198 | 
  199 | async function themedPage(browser: Browser, testInfo: TestInfo, theme: ThemeKey, width: number, height: number): Promise<{ context: Awaited<ReturnType<typeof openAnonymousContext>>; page: Page }> {
  200 |     const context = await openAnonymousContext(browser, testInfo, theme, { viewport: { width, height } });
  201 |     return { context, page: await context.newPage() };
  202 | }
  203 | 
  204 | test.beforeEach(async ({ servicesLock }) => { await servicesLock.enter('autres'); });
  205 | 
  206 | test('accueil avec mise en avant : héros + À la une sans doublon, ordre, captures 390 sombre / 360 clair / 1440 sombre', async ({ browser }, testInfo) => {
  207 |     test.setTimeout(900_000);
  208 |     const superadmin = await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email);
  209 |     const owner = readDemoIds().accounts.organisateur3;
  210 |     const seeded = await seed(owner.userId, superadmin);
  211 |     const orders = await promote(seeded.partnerId, seeded.eventIds);
  212 |     try {
  213 |         const shots: Array<{ width: number; height: number; theme: ThemeKey; phone: boolean }> = [
  214 |             { width: 390, height: 844, theme: 'sombre', phone: true },
  215 |             { width: 390, height: 844, theme: 'clair', phone: true },
  216 |             { width: 360, height: 800, theme: 'clair', phone: true },
  217 |             { width: 1440, height: 900, theme: 'sombre', phone: false },
  218 |         ];
  219 |         for (const cfg of shots) {
  220 |             const { context, page } = await themedPage(browser, testInfo, cfg.theme, cfg.width, cfg.height);
  221 |             try {
  222 |                 await homeWithPromo(page);
  223 |                 await settle(page);
  224 |                 await expect(page.locator('#accueil-bandeau')).toBeVisible({ timeout: 30_000 });
  225 |                 await assertOrder(page);
  226 |                 await assertNoDuplicate(page, seeded.titles);
  227 |                 await assertPostersIntact(page, cfg.width);
  228 |                 const checks = await runResponsiveChecks(page, { width: cfg.width, phone: cfg.phone });
  229 |                 expect(checks.blocking, `contrôles responsive à ${cfg.width} px\n${checks.blocking.join('\n')}`).toEqual([]);
  230 |                 await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  231 |                 await shot(page, 'accueil', cfg.width, cfg.theme);
  232 |                 await page.locator('section[aria-labelledby="une-titre"]').scrollIntoViewIfNeeded();
  233 |                 await settle(page);
  234 |                 await shot(page, 'a-la-une', cfg.width, cfg.theme);
  235 |             } finally {
  236 |                 await context.close();
  237 |             }
  238 |         }
  239 |     } finally {
  240 |         await unpromote(orders);
  241 |     }
  242 | });
  243 | 
```
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: categories.responsive.spec.ts >> « Sport » : créée avec sa photo, choisie par l’organisatrice, en rond sur l’accueil ; ordre, suppression refusée, masquée
- Location: e2e/categories.responsive.spec.ts:94:5

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('dialog', { name: /nouvelle catégorie/i }).getByRole('radio', { name: 'Vert' }) resolved to 2 elements:
    1) <button role="radio" type="button" tabindex="-1" title="Couverts" aria-checked="false" aria-label="Couverts" class="flex h-11 w-11 flex-none cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-popover">…</button> aka getByRole('radio', { name: 'Couverts' })
    2) <button role="radio" title="Vert" type="button" tabindex="-1" aria-label="Vert" aria-checked="false" class="flex h-11 w-11 flex-none cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-popover">…</button> aka getByRole('radio', { name: 'Vert', exact: true })

Call log:
  - waiting for getByRole('dialog', { name: /nouvelle catégorie/i }).getByRole('radio', { name: 'Vert' })

```

# Test source

```ts
  27  | test.describe.configure({ mode: 'serial' });
  28  | 
  29  | const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
  30  | const TITLE = `Grand tournoi de lutte ${new Date().toISOString().slice(11, 19).replace(/:/g, '.')}`;
  31  | const PHONE = { width: 390, height: 844 };
  32  | const SCREEN = { width: 1440, height: 900 };
  33  | 
  34  | async function shot(page: Page, name: string, theme: ThemeKey, fullPage = false): Promise<void> {
  35  |     await page.evaluate(() => document.fonts.ready.then(() => true));
  36  |     await page.waitForTimeout(350);
  37  |     fs.mkdirSync(SHOTS, { recursive: true });
  38  |     await page.screenshot({ path: path.join(SHOTS, `categories-${name}__${page.viewportSize()!.width}__${theme}.jpg`), type: 'jpeg', quality: 82, caret: 'hide', scale: 'css', fullPage });
  39  | }
  40  | 
  41  | /** Photo de 1 600 × 1 000 px, sujet décentré : le serveur la recadre sur le sujet. */
  42  | function sportPhoto(): Promise<Buffer> {
  43  |     const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000">
  44  |         <defs><radialGradient id="b" cx="38%" cy="32%"><stop offset="0" stop-color="#FFF7ED"/><stop offset="1" stop-color="#D6A77A"/></radialGradient></defs>
  45  |         <rect width="1600" height="1000" fill="#2F6B3A"/>
  46  |         ${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 200}" width="100" height="1000" fill="#37793F"/>`).join('')}
  47  |         <path d="M0 720H1600" stroke="#E7F3E4" stroke-width="14"/>
  48  |         <circle cx="1080" cy="520" r="250" fill="url(#b)"/>
  49  |         <path d="M1080 400l112 82-43 132h-138l-43-132z" fill="#1C1917"/>
  50  |         <path d="M1080 400V270M1192 482l124-40M1149 614l77 106M1011 614l-77 106M968 482l-124-40" stroke="#1C1917" stroke-width="16" fill="none"/>
  51  |     </svg>`;
  52  |     return sharp(Buffer.from(svg)).jpeg({ quality: 92 }).toBuffer();
  53  | }
  54  | 
  55  | /** Mot de passe, puis code administrateur si le serveur le demande encore (moins de 10 minutes : il ne le demande pas). */
  56  | async function confirmIdentity(page: Page, done: Locator): Promise<void> {
  57  |     const phone = FIXTURE_USERS.SUPERADMIN.phone;
  58  |     const password = page.getByRole('dialog', { name: /confirmez votre mot de passe/i });
  59  |     const code = page.getByRole('dialog', { name: /^code administrateur$/i });
  60  |     await expect(password.or(code).or(done).first()).toBeVisible({ timeout: 30_000 });
  61  |     if (await password.isVisible()) {
  62  |         await password.getByLabel(/^mot de passe/i).fill(TEST_PASSWORD);
  63  |         await password.getByRole('button', { name: /^continuer$/i }).click();
  64  |         await expect(password).toBeHidden({ timeout: 15_000 });
  65  |     }
  66  |     await expect(code.or(done).first()).toBeVisible({ timeout: 30_000 });
  67  |     if (await code.isVisible()) {
  68  |         const seen = await smsSeen(phone);
  69  |         await code.getByRole('button', { name: /recevoir le code par sms/i }).click();
  70  |         await fillOtp(page, await smsCode(phone, seen, 'catégories'));
  71  |         await code.getByRole('button', { name: /valider le code/i }).click();
  72  |         await expect(code).toBeHidden({ timeout: 15_000 });
  73  |     }
  74  |     await expect(done).toBeVisible({ timeout: 30_000 });
  75  | }
  76  | 
  77  | /** Accueil lu jusqu'à l'état attendu : la page est en cache, invalidée à chaque changement (20 s au plus, jamais 60). */
  78  | async function homeUntil(page: Page, ready: () => Promise<boolean>, what: string): Promise<void> {
  79  |     await expect.poll(async () => {
  80  |         await page.goto('/', { waitUntil: 'load' });
  81  |         return ready();
  82  |     }, { message: what, timeout: 20_000, intervals: [500, 1_500, 3_000] }).toBe(true);
  83  | }
  84  | 
  85  | const ronds = (page: Page): Locator => page.locator('section[aria-labelledby="categories-titre"] a.ev-rond-lien');
  86  | const names = (page: Page): Promise<string[]> => ronds(page).locator('.ev-rond-nom').allTextContents();
  87  | 
  88  | async function noResponsiveFault(page: Page, where: string): Promise<void> {
  89  |     const width = page.viewportSize()!.width;
  90  |     const checks = await runResponsiveChecks(page, { width, phone: width < 640 });
  91  |     expect(checks.blocking, `${where} à ${width} px\n${checks.blocking.join('\n')}`).toEqual([]);
  92  | }
  93  | 
  94  | test('« Sport » : créée avec sa photo, choisie par l’organisatrice, en rond sur l’accueil ; ordre, suppression refusée, masquée', async ({ browser }, testInfo) => {
  95  |     test.setTimeout(15 * 60_000);
  96  |     const contexts: BrowserContext[] = [];
  97  |     const open = async (b: Browser, t: TestInfo, role: 'fumee-superadmin' | 'fumee-organisateur' | null, theme: ThemeKey, viewport: { width: number; height: number }): Promise<Page> => {
  98  |         const context = role ? await openRoleContext(b, t, role, theme, { viewport }) : await openAnonymousContext(b, t, theme, { viewport });
  99  |         contexts.push(context);
  100 |         return context.newPage();
  101 |     };
  102 |     try {
  103 |         await agePasswordConfirmations(await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email));
  104 |         const admin = await open(browser, testInfo, 'fumee-superadmin', 'clair', SCREEN);
  105 |         const visitor = await open(browser, testInfo, null, 'clair', SCREEN);
  106 |         const row = admin.getByRole('button', { name: 'Modifier Sport', exact: true });
  107 | 
  108 |         await test.step('0. avant : les catégories d’aujourd’hui, aucune « Sport »', async () => {
  109 |             await visitor.goto('/');
  110 |             expect(await names(visitor)).not.toContain('Sport');
  111 |             await admin.goto('/admin/categories');
  112 |             await expect(admin.getByRole('button', { name: 'Modifier Concerts & Musique', exact: true })).toBeVisible({ timeout: 30_000 });
  113 |             await expect(admin.locator('ol li .ev-rond')).toHaveCount(4);
  114 |             for (const width of [320, 390, 768, 1440]) {
  115 |                 await admin.setViewportSize({ width, height: 900 });
  116 |                 await noResponsiveFault(admin, 'liste des catégories');
  117 |             }
  118 |             await shot(admin, 'liste-avant', 'clair');
  119 |         });
  120 | 
  121 |         await test.step('1. le super-administrateur crée « Sport » avec sa photo', async () => {
  122 |             await admin.getByRole('button', { name: /^nouvelle catégorie$/i }).click();
  123 |             const dialog = admin.getByRole('dialog', { name: /nouvelle catégorie/i });
  124 |             await dialog.getByRole('textbox', { name: /^nom(?! court)/i }).fill('Sport');
  125 |             await expect(dialog.getByRole('textbox', { name: /^nom court/i }), 'nom court proposé').toHaveValue('Sport');
  126 |             await dialog.getByRole('radio', { name: 'Trophée' }).click();
> 127 |             await dialog.getByRole('radio', { name: 'Vert' }).click();
      |                                                               ^ Error: locator.click: Error: strict mode violation: getByRole('dialog', { name: /nouvelle catégorie/i }).getByRole('radio', { name: 'Vert' }) resolved to 2 elements:
  128 |             const preview = dialog.getByRole('img', { name: /aperçu du rond/i });
  129 |             const live = preview.locator('.ev-cat-vivant');
  130 |             await expect(live.locator('[data-ton="vert"]'), 'icône sur couleur, en clair et en sombre').toHaveCount(2);
  131 |             await shot(admin, 'saisie-sans-photo', 'clair');
  132 | 
  133 |             const prepared = admin.waitForResponse((r) => r.url().endsWith('/api/admin/categories/photo'));
  134 |             await dialog.locator('input[type="file"]').setInputFiles({ name: 'sport.jpg', mimeType: 'image/jpeg', buffer: await sportPhoto() });
  135 |             const reply = (await (await prepared).json()) as { photo?: string };
  136 |             const meta = await sharp(Buffer.from(String(reply.photo).split(',')[1], 'base64')).metadata();
  137 |             expect([meta.format, meta.width, meta.height]).toEqual(['webp', 400, 400]);
  138 |             expect(Buffer.from(String(reply.photo).split(',')[1], 'base64').length, 'photo de 40 Ko au plus').toBeLessThanOrEqual(40 * 1024);
  139 |             await expect(live.locator('img.ev-rond-photo'), 'photo dans l’aperçu, en clair et en sombre').toHaveCount(2);
  140 |             for (const viewport of [{ width: 320, height: 640 }, PHONE, { width: 768, height: 1024 }, SCREEN]) {
  141 |                 await admin.setViewportSize(viewport);
  142 |                 await noResponsiveFault(admin, 'fenêtre de saisie');
  143 |                 if (viewport.width === 390 || viewport.width === 1440) await shot(admin, 'saisie-avec-photo', 'clair');
  144 |             }
  145 |             await dialog.getByRole('button', { name: /^créer la catégorie$/i }).click();
  146 |             await confirmIdentity(admin, row);
  147 |             await expect(dialog).toBeHidden();
  148 |             await expect(admin.getByText('Sur l’accueil dès le premier événement publié')).toBeVisible();
  149 |             await visitor.goto('/');
  150 |             expect(await names(visitor), 'aucun rond tant qu’aucun événement n’est publié').not.toContain('Sport');
  151 |         });
  152 | 
  153 |         const partner = await open(browser, testInfo, 'fumee-organisateur', 'clair', SCREEN);
  154 |         await test.step('2. l’organisatrice la choisit aussitôt, crée l’événement et l’envoie', async () => {
  155 |             const start = new Date(Date.now() + 3 * 86_400_000);
  156 |             start.setUTCHours(17, 0, 0, 0);
  157 |             const s = dakarParts(start);
  158 |             const e = dakarParts(new Date(start.getTime() + 4 * 3_600_000));
  159 |             await partner.goto('/partner/events/new');
  160 |             await partner.getByLabel(/^titre/i).fill(TITLE);
  161 |             await partner.getByRole('radio', { name: 'Sport', exact: true }).click();
  162 |             await shot(partner, 'formulaire', 'clair');
  163 |             await partner.getByLabel(/^description/i).fill('Les meilleurs lutteurs de la saison, au stade, de l’ouverture au dernier combat.');
  164 |             await partner.getByLabel(/date de début/i).fill(s.date);
  165 |             await partner.getByLabel(/heure de début/i).fill(s.time);
  166 |             await partner.getByLabel(/date de fin/i).fill(e.date);
  167 |             await partner.getByLabel(/heure de fin/i).fill(e.time);
  168 |             await partner.getByLabel(/^lieu/i).fill('Arène nationale');
  169 |             await partner.getByLabel(/^ville/i).selectOption({ label: 'Dakar' });
  170 |             await partner.getByLabel(/jauge/i).fill('100');
  171 |             const posterPage = await partner.context().newPage();
  172 |             await posterPage.setViewportSize(POSTER_SIZE);
  173 |             await posterPage.setContent(posterHtml({
  174 |                 title: 'Grand tournoi', kicker: 'Lutte', dateLabel: s.date, venue: 'Arène nationale', city: 'Dakar', organizer: 'Organisateur de test', palette: 'savane', motif: 'bandes',
  175 |             }));
  176 |             const poster = await posterPage.screenshot({ type: 'png' });
  177 |             await posterPage.close();
  178 |             const upload = partner.waitForResponse((r) => r.url().includes('/api/partner/upload') && r.request().method() === 'POST');
  179 |             await partner.getByLabel(/affiche/i).setInputFiles({ name: 'affiche.png', mimeType: 'image/png', buffer: poster });
  180 |             expect((await upload).ok(), 'affiche déposée').toBe(true);
  181 |             const next = async (heading: RegExp): Promise<void> => {
  182 |                 for (let i = 0; i < 6 && !(await partner.getByRole('heading', { name: heading }).isVisible()); i++) {
  183 |                     await partner.getByRole('button', { name: /^suivant/i }).click();
  184 |                 }
  185 |                 await expect(partner.getByRole('heading', { name: heading })).toBeVisible();
  186 |             };
  187 |             await next(/accès et informations pratiques/i);
  188 |             await partner.getByRole('region', { name: 'Carte du lieu' }).click();
  189 |             await expect(partner.getByText(/^Position choisie/)).toBeVisible();
  190 |             await next(/billetterie/i);
  191 |             await partner.getByRole('button', { name: /ajouter une catégorie/i }).click();
  192 |             await partner.getByLabel(/nom de la catégorie/i).fill('Gradins');
  193 |             await partner.getByLabel(/^prix/i).fill('3000');
  194 |             await partner.getByLabel(/quantité|quota|nombre de places/i).fill('50');
  195 |             await next(/^vérifier avant d.envoyer$/i);
  196 |             await partner.getByRole('button', { name: /^enregistrer le brouillon$/i }).click();
  197 |             await partner.waitForURL(/\/partner\/events(\?|$)/);
  198 |             await actionWithConfirm(partner, cardOf(partner, TITLE, /^soumettre/i), /^soumettre/i);
  199 |         });
  200 | 
  201 |         await test.step('2 bis. validée puis publiée', async () => {
  202 |             const review = await admin.context().newPage();
  203 |             await review.goto('/admin/events?status=EN_ATTENTE');
  204 |             await review.getByRole('link', { name: new RegExp(escapeRe(TITLE)) }).click();
  205 |             await review.waitForURL(/\/admin\/events\/[0-9a-f-]{36}/);
  206 |             await expect(review.locator('main').getByText('Sport', { exact: true }).first(), 'libellé lu dans la table').toBeVisible();
  207 |             await actionWithConfirm(review, review.locator('main'), /^valider/i);
  208 |             await expect(review.getByText(/^validé$/i).first()).toBeVisible();
  209 |             await review.close();
  210 |             await partner.goto('/partner/events');
  211 |             await actionWithConfirm(partner, cardOf(partner, TITLE, /^publier/i), /^publier/i);
  212 |         });
  213 | 
  214 |         const { data: ev } = await serviceClient().from('events').select('id, category, status').eq('title', TITLE).single();
  215 |         expect([ev?.category, ev?.status]).toEqual(['SPORT', 'PUBLIE']);
  216 | 
  217 |         await test.step('3. le rond « Sport » est sur l’accueil, dans Explorer et dans la recherche', async () => {
  218 |             await homeUntil(visitor, async () => (await names(visitor)).includes('Sport'), 'rond « Sport » sur l’accueil');
  219 |             const rond = ronds(visitor).filter({ hasText: 'Sport' });
  220 |             await expect(rond.locator('.ev-rond-nombre')).toHaveText('1 événement');
  221 |             await expect(rond.locator('img.ev-rond-photo')).toHaveCount(1);
  222 |             await expect(rond.locator('.ev-rond-voile svg')).toBeVisible();
  223 |             await rond.scrollIntoViewIfNeeded();
  224 |             await expect.poll(() => rond.locator('img').evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0), { message: 'photo chargée' }).toBe(true);
  225 |             expect(new Set(await names(visitor)).size, 'aucun rond en double').toBe(await ronds(visitor).count());
  226 |             for (const [theme, viewport] of [['clair', SCREEN], ['sombre', SCREEN], ['clair', PHONE], ['sombre', PHONE]] as const) {
  227 |                 const page = await open(browser, testInfo, null, theme, viewport);
```
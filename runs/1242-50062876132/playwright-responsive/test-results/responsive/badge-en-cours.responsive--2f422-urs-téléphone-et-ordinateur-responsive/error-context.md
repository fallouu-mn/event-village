# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: badge-en-cours.responsive.spec.ts >> Explorer : « En cours » seulement sur les événements en cours, téléphone et ordinateur
- Location: e2e/badge-en-cours.responsive.spec.ts:99:5

# Error details

```
Error: Explorer 390 px : pas de « En cours » sur « Soirée BB3EE8 de bientôt »

expect(locator).toBeHidden() failed

Locator:  locator('article').filter({ has: getByRole('link', { name: 'Soirée BB3EE8 de bientôt', exact: true }) }).locator('[data-ev-live]')
Expected: hidden
Received: visible
Timeout:  15000ms

Call log:
  - Explorer 390 px : pas de « En cours » sur « Soirée BB3EE8 de bientôt » locator('article').filter({ has: getByRole('link', { name: 'Soirée BB3EE8 de bientôt', exact: true }) }).locator('[data-ev-live]') with timeout 15000ms
  - waiting for locator('article').filter({ has: getByRole('link', { name: 'Soirée BB3EE8 de bientôt', exact: true }) }).locator('[data-ev-live]')
    34 × locator resolved to <small hidden="" data-ev-live="" data-ends="2026-12-20T17:27:00.000Z" data-starts="2026-12-20T13:27:00.000Z" class="pointer-events-none absolute left-2.5 inline-flex items-center gap-1.5 rounded-full bg-black/80 px-2.5 py-1 text-caption font-bold text-white shadow-sm top-2.5">…</small>
       - unexpected value "visible"

```

```yaml
- text: En cours
```

```
Error: badges faux dans Explorer à 390 px

badges faux dans Explorer à 390 px

expect(received).toEqual(expected) // deep equality

- Expected  -  1
+ Received  + 12

- Array []
+ Array [
+   "Nuit du Sabar — édition d’automne (2026-12-17T14:15:00.000Z → 2026-12-17T19:15:00.000Z)",
+   "Concert des Lumières de Gorée (2026-12-18T09:30:00.000Z → 2026-12-18T13:30:00.000Z)",
+   "Nuit du slam de Kaolack (2026-12-18T21:00:00.000Z → 2026-12-19T00:00:00.000Z)",
+   "Soirée BB3EE8 de bientôt (2026-12-20T13:27:00.000Z → 2026-12-20T17:27:00.000Z)",
+   "Grand tournoi de lutte 13.27.28 (2026-12-20T17:00:00.000Z → 2026-12-20T21:00:00.000Z)",
+   "Marché gourmand de la Petite-Côte (2026-12-22T10:00:00.000Z → 2026-12-22T18:00:00.000Z)",
+   "Carte B arrêt de vente 72870569 (2026-12-23T20:00:00.000Z → 2026-12-23T23:00:00.000Z)",
+   "Dîner-spectacle au bord du Saloum (2026-12-25T20:00:00.000Z → 2026-12-26T00:00:00.000Z)",
+   "Festival Jazz sur le Fleuve (2026-12-29T18:00:00.000Z → 2026-12-30T00:00:00.000Z)",
+   "Soirée Kora & Lumières (2027-01-03T20:30:00.000Z → 2027-01-03T23:30:00.000Z)",
+ ]

Call Log:
- Timeout 15000ms exceeded while waiting on the predicate
```

# Test source

```ts
  24  | const BADGE = '[data-ev-live]';
  25  | 
  26  | interface Seeded { id: string; title: string; live: boolean; startsAt: Date }
  27  | 
  28  | const VIEWS: ReadonlyArray<{ width: number; height: number; theme: ThemeKey }> = [
  29  |     { width: 390, height: 844, theme: 'clair' },
  30  |     { width: 390, height: 844, theme: 'sombre' },
  31  |     { width: 1440, height: 900, theme: 'clair' },
  32  | ];
  33  | 
  34  | let events: Seeded[] = [];
  35  | let slug = '';
  36  | 
  37  | /** Événement publié par les vraies étapes, à une date future, puis dates posées (même préparation que tests/seed/seed-demo.ts). */
  38  | async function seedEvent(ownerId: string, adminId: string, poster: string, name: string, startMs: number, endMs: number, live: boolean): Promise<Seeded> {
  39  |     const title = `Soirée ${STAMP} ${name}`;
  40  |     const day = dakarParts(new Date(Date.now() + 5 * 24 * HOUR)).date;
  41  |     const id = await createPublishedEvent({
  42  |         partnerUserId: ownerId, superadminId: adminId, title,
  43  |         description: 'Une soirée de musique et de danse au bord de la mer, avec les meilleurs artistes de Dakar.',
  44  |         startDate: day, startTime: '20:00:00', endDate: day, endTime: '23:00:00',
  45  |         location: 'Théâtre de Verdure', city: 'Dakar', capacity: 200, imageUrl: poster,
  46  |         category: { name: 'Standard', price: 5000, total: 100 },
  47  |     });
  48  |     const start = new Date(startMs);
  49  |     const s = dakarParts(start);
  50  |     const e = dakarParts(new Date(endMs));
  51  |     const { error } = await serviceClient().from('events')
  52  |         .update({ start_date: s.date, start_time: `${s.time}:00`, end_date: e.date, end_time: `${e.time}:00` }).eq('id', id);
  53  |     if (error) throw new Error(`[badge] dates de « ${title} » : ${error.message}`);
  54  |     return { id, title, live, startsAt: new Date(`${s.date}T${s.time}:00Z`) };
  55  | }
  56  | 
  57  | const cardOf = (page: Page, title: string): Locator => page.locator('article').filter({ has: page.getByRole('link', { name: title, exact: true }) });
  58  | 
  59  | /** Page relue jusqu'à montrer ces cartes (catalogue en cache 60 s) : 3 minutes au plus. */
  60  | async function openUntil(page: Page, url: string, expected: Seeded[]): Promise<void> {
  61  |     const t0 = Date.now();
  62  |     for (;;) {
  63  |         await page.goto(url, { waitUntil: 'load' });
  64  |         const counts = await Promise.all(expected.map((e) => cardOf(page, e.title).count()));
  65  |         if (counts.every((n) => n === 1)) return;
  66  |         if (Date.now() - t0 > 180_000) throw new Error(`[badge] ${url} : cartes absentes après 3 min (${counts.join(', ')})`);
  67  |         await page.waitForTimeout(8_000);
  68  |     }
  69  | }
  70  | 
  71  | /** Contrôles non interrompus (expect.soft) : toutes les vues sont photographiées et jugées, même après un premier écart. */
  72  | async function expectBadges(page: Page, where: string, expected: Seeded[]): Promise<void> {
  73  |     for (const e of expected) {
  74  |         const badge = cardOf(page, e.title).locator(BADGE);
  75  |         await expect.soft(badge, `${where} : badge présent dans la carte « ${e.title} »`).toHaveCount(1);
  76  |         if (e.live) await expect.soft(badge, `${where} : « En cours » sur « ${e.title} »`).toBeVisible();
  77  |         else await expect.soft(badge, `${where} : pas de « En cours » sur « ${e.title} »`).toBeHidden();
  78  |     }
  79  | }
  80  | 
  81  | test.beforeEach(async ({ servicesLock }) => { await servicesLock.enter('autres'); });
  82  | 
  83  | test.beforeAll(async () => {
  84  |     test.setTimeout(180_000);
  85  |     const adminId = await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email);
  86  |     const owner = readDemoIds().accounts.organisateur3;
  87  |     const poster = await partnerPosterOf(owner.userId);
  88  |     const now = Date.now();
  89  |     events = [
  90  |         await seedEvent(owner.userId, adminId, poster, 'du moment', now - HOUR, now + 4 * HOUR, true),
  91  |         await seedEvent(owner.userId, adminId, poster, 'de bientôt', now + 72 * HOUR, now + 76 * HOUR, false),
  92  |         await seedEvent(owner.userId, adminId, poster, 'de trois jours', now - 24 * HOUR, now + 24 * HOUR, true),
  93  |     ];
  94  |     const { data, error } = await serviceClient().from('partners').select('slug').eq('user_id', owner.userId).single();
  95  |     if (error || !data?.slug) throw new Error(`[badge] adresse de la page de l'organisatrice : ${error?.message ?? 'absente'}`);
  96  |     slug = String(data.slug);
  97  | });
  98  | 
  99  | test('Explorer : « En cours » seulement sur les événements en cours, téléphone et ordinateur', async ({ browser }, testInfo) => {
  100 |     test.setTimeout(600_000);
  101 |     fs.mkdirSync(SHOTS, { recursive: true });
  102 |     for (const view of VIEWS) {
  103 |         const context = await openAnonymousContext(browser, testInfo, view.theme, { viewport: { width: view.width, height: view.height } });
  104 |         const page = await context.newPage();
  105 |         try {
  106 |             await openUntil(page, `/explore?q=${STAMP}`, events);
  107 |             await page.waitForFunction(() => Array.from(document.images).every((i) => i.complete), undefined, { timeout: 10_000 }).catch(() => undefined);
  108 |             await page.waitForTimeout(600);
  109 |             await page.screenshot({ path: path.join(SHOTS, `badge-en-cours__${view.width}__${view.theme}.jpg`), type: 'jpeg', quality: 82, caret: 'hide', scale: 'css' });
  110 |             await expectBadges(page, `Explorer ${view.width} px`, events);
  111 | 
  112 |             // Liste entière : badge visible si et seulement si l'heure est entre le début et la fin de la carte
  113 |             await page.goto('/explore', { waitUntil: 'load' });
  114 |             await expect(page.locator(BADGE).first()).toBeAttached();
  115 |             const read = (): Promise<{ total: number; faux: string[] }> => page.locator(BADGE).evaluateAll((els) => {
  116 |                 const now = Date.now();
  117 |                 const faux = els.filter((el) => {
  118 |                     const visible = el.getClientRects().length > 0;
  119 |                     const live = Date.parse(el.getAttribute('data-starts') ?? '') <= now && now < Date.parse(el.getAttribute('data-ends') ?? '');
  120 |                     return visible !== live;
  121 |                 }).map((el) => `${el.closest('article')?.querySelector('h3')?.textContent} (${el.getAttribute('data-starts')} → ${el.getAttribute('data-ends')})`);
  122 |                 return { total: els.length, faux };
  123 |             });
> 124 |             await expect.poll(async () => (await read()).faux, { message: `badges faux dans Explorer à ${view.width} px` }).toEqual([]);
      |                                                                                                                             ^ Error: badges faux dans Explorer à 390 px
  125 |             console.log(`[badge] Explorer ${view.width} px ${view.theme} : ${(await read()).total} cartes relues, aucun badge faux`);
  126 |         } finally {
  127 |             await context.close();
  128 |         }
  129 |     }
  130 | });
  131 | 
  132 | test('page de l’organisatrice et fiche : même réponse ; page ouverte, le badge apparaît au début', async ({ browser }, testInfo) => {
  133 |     test.setTimeout(600_000);
  134 |     const context = await openAnonymousContext(browser, testInfo, 'clair', { viewport: { width: 390, height: 844 } });
  135 |     const page = await context.newPage();
  136 |     try {
  137 |         // Douze événements au plus, du plus proche au plus lointain : ceux en cours y sont toujours ; les autres, tous sans badge
  138 |         const live = events.filter((e) => e.live);
  139 |         await openUntil(page, `/p/${slug}`, live);
  140 |         await expectBadges(page, 'page de l’organisatrice', live);
  141 |         const faux = await page.locator(BADGE).evaluateAll((els) => els.filter((el) => el.getClientRects().length > 0 && Date.parse(el.getAttribute('data-starts') ?? '') > Date.now()).length);
  142 |         expect(faux, 'page de l’organisatrice : badges sur un événement à venir').toBe(0);
  143 |         for (const e of events) {
  144 |             await page.goto(`/events/${e.id}`, { waitUntil: 'load' });
  145 |             await expect(page.getByRole('heading', { level: 1, name: e.title })).toBeVisible();
  146 |             const label = page.getByText(/^En cours · se termine vers/);
  147 |             if (e.live) await expect(label, `fiche « ${e.title} »`).toBeVisible();
  148 |             else await expect(label, `fiche « ${e.title} »`).toHaveCount(0);
  149 |         }
  150 | 
  151 |         // Heure du téléphone une seconde avant le début de l'événement à venir, page ouverte : rien, puis le badge
  152 |         const soon = events[1];
  153 |         await page.clock.install({ time: new Date(soon.startsAt.getTime() - 60_000) });
  154 |         await openUntil(page, `/explore?q=${STAMP}`, events);
  155 |         const badge = cardOf(page, soon.title).locator(BADGE);
  156 |         await expect(badge, 'une minute avant le début').toBeHidden();
  157 |         await page.clock.runFor(62_000);
  158 |         await expect(badge, 'deux secondes après le début').toBeVisible();
  159 |     } finally {
  160 |         await context.close();
  161 |     }
  162 | });
  163 | 
```
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: carte-b.responsive.spec.ts >> carte B · captures · sombre >> liste synchronisée et survol (1 440 px)
- Location: e2e/carte-b.responsive.spec.ts:241:13

# Error details

```
TimeoutError: locator.evaluate: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('[role="tablist"][aria-label="Affichage des événements"]').first()

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e3]:
    - banner [ref=e4]:
      - generic [ref=e5]:
        - link "Event Village, accueil" [ref=e7] [cursor=pointer]:
          - /url: /
          - generic [ref=e8]: Event Village
        - navigation "Rubriques" [ref=e13]:
          - link "Accueil" [ref=e14] [cursor=pointer]:
            - /url: /
          - link "Explorer" [ref=e15] [cursor=pointer]:
            - /url: /explore
          - link "Mes billets" [ref=e16] [cursor=pointer]:
            - /url: /tickets
          - link "Portefeuille" [ref=e17] [cursor=pointer]:
            - /url: /wallet
      - link "Rechercher un événement…" [ref=e19] [cursor=pointer]:
        - /url: /explore
      - generic [ref=e24]:
        - button "Notifications" [ref=e26] [cursor=pointer]
        - button "Mon compte" [ref=e31] [cursor=pointer]
    - main [ref=e39]:
      - generic [ref=e41]:
        - region "Recherche et filtres" [ref=e42]:
          - generic [ref=e43]:
            - generic [ref=e45]:
              - generic [ref=e46]: Rechercher un événement
              - searchbox "Rechercher un événement" [ref=e48]
            - button "Filtres" [ref=e49] [cursor=pointer]
          - generic [ref=e53]:
            - group "Date et prix" [ref=e54]:
              - button "Quand ?" [ref=e55] [cursor=pointer]
            - group "Catégorie" [ref=e58]:
              - button "Toutes" [pressed] [ref=e59] [cursor=pointer]
              - button "Concerts & Musique" [ref=e62] [cursor=pointer]
              - button "Festivals" [ref=e63] [cursor=pointer]
              - button "Gastronomie & Tables" [ref=e64] [cursor=pointer]
              - button "Salles & Réceptions" [ref=e65] [cursor=pointer]
            - link "Prestataires" [ref=e66] [cursor=pointer]:
              - /url: /explore/prestataires
        - region "Carte des événements" [ref=e72]:
          - generic [ref=e73]:
            - region [ref=e74]:
              - heading "1 événement dans cette zone" [level=2] [ref=e75]
              - list [ref=e78]:
                - listitem [ref=e79]:
                  - link "Festival Jazz sur le Fleuve sam. 26 déc. · 18:00 Dès 7 500 F" [ref=e80] [cursor=pointer]:
                    - /url: /events/17b4394f-ce3d-4b9f-a654-07f720705313
                    - generic [ref=e82]:
                      - generic [ref=e83]: Festival Jazz sur le Fleuve
                      - generic [ref=e84]: sam. 26 déc. · 18:00
                      - generic [ref=e85]: Dès 7 500 F
            - generic [ref=e87]:
              - generic [ref=e88]:
                - generic [ref=e89]:
                  - generic [ref=e90]: Aller à
                  - combobox "Aller à" [ref=e92] [cursor=pointer]:
                    - option "Ville ou quartier"
                    - option "Tout le Sénégal"
                    - option "Dakar"
                    - option "Almadies"
                    - option "Plateau"
                    - option "Ngor"
                    - option "Ouakam"
                    - option "Mermoz"
                    - option "Sacré-Cœur"
                    - option "Saly"
                    - option "Mbour"
                    - option "Thiès"
                    - option "Saint-Louis" [selected]
                    - option "Kaolack"
                    - option "Ziguinchor"
                - button "Autour de moi" [ref=e93] [cursor=pointer]
              - generic [ref=e99]:
                - region "Carte des événements" [ref=e100]:
                  - generic:
                    - generic:
                      - button "Nuit du Sabar — édition d’automne, lun. 14 déc. · 13:30, Dès 5 000 F":
                        - generic [ref=e101] [cursor=pointer]: Dès 5 000 F
                      - button "Concert des Lumières de Gorée, mar. 15 déc. · 08:45, Dès 6 000 F":
                        - generic [ref=e105] [cursor=pointer]: Dès 6 000 F
                      - button "Nuit du slam de Kaolack, mar. 15 déc. · 21:00, Dès 3 000 F":
                        - generic [ref=e109] [cursor=pointer]: Dès 3 000 F
                      - button "Marché gourmand de la Petite-Côte, sam. 19 déc. · 10:00, Dès 1 000 F":
                        - generic [ref=e113] [cursor=pointer]: Dès 1 000 F
                      - 'button "2 événements : agrandir"':
                        - generic [ref=e117] [cursor=pointer]: "2"
                      - button "Dîner-spectacle au bord du Saloum, mar. 22 déc. · 20:00, Dès 25 000 F":
                        - generic [ref=e120] [cursor=pointer]: Dès 25 000 F
                      - button "Festival Jazz sur le Fleuve, sam. 26 déc. · 18:00, Dès 7 500 F":
                        - generic [ref=e124] [cursor=pointer]: Dès 7 500 F
                      - 'button "2 événements : agrandir"':
                        - generic [ref=e128] [cursor=pointer]: "2"
                      - button "Gala des entrepreneurs du Saloum, lun. 4 janv. · 19:30, Dès 10 000 F":
                        - generic [ref=e131] [cursor=pointer]: Dès 10 000 F
                      - button "Festival des rythmes de Casamance, sam. 9 janv. · 17:00, Dès 5 000 F":
                        - generic [ref=e135] [cursor=pointer]: Dès 5 000 F
                      - button "Carnaval des enfants de Saly, mer. 13 janv. · 15:00, Dès 2 000 F":
                        - generic [ref=e139] [cursor=pointer]: Dès 2 000 F
                  - generic:
                    - generic [ref=e143]:
                      - button "Zoom avant" [ref=e144] [cursor=pointer]: +
                      - button "Zoom arrière" [ref=e145] [cursor=pointer]: −
                    - generic [ref=e146]:
                      - text: ©
                      - link "Stadia Maps" [ref=e147] [cursor=pointer]:
                        - /url: https://stadiamaps.com/
                      - text: ©
                      - link "OpenMapTiles" [ref=e148] [cursor=pointer]:
                        - /url: https://openmaptiles.org/
                      - text: ©
                      - link "contributeurs OpenStreetMap" [ref=e149] [cursor=pointer]:
                        - /url: https://www.openstreetmap.org/copyright
                - paragraph [ref=e150]: Les repères sont accessibles avec la touche Tabulation, puis Entrée. La vue Liste présente les mêmes événements.
                - button "Rechercher dans cette zone" [ref=e151] [cursor=pointer]
        - button "Liste" [pressed] [ref=e157] [cursor=pointer]
  - contentinfo [ref=e160]:
    - heading "Pied de page" [level=2] [ref=e161]
    - generic [ref=e162]:
      - generic [ref=e163]:
        - paragraph [ref=e164]: Event Village
        - paragraph [ref=e165]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e166]:
        - paragraph [ref=e167]: Sortir
        - list [ref=e168]:
          - listitem [ref=e169]:
            - link "Explorer les événements" [ref=e170] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e171]:
            - link "Aujourd’hui" [ref=e172] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e173]:
            - link "Ce week-end" [ref=e174] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e175]:
            - link "Événements gratuits" [ref=e176] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e177]:
        - paragraph [ref=e178]: Services
        - list [ref=e179]:
          - listitem [ref=e180]:
            - link "Billetterie" [ref=e181] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e182]:
            - link "Salles de fête" [ref=e183] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e184]:
            - link "Restaurants et tables" [ref=e185] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e186]:
        - paragraph [ref=e187]: Mon compte
        - list [ref=e188]:
          - listitem [ref=e189]:
            - link "Mes billets" [ref=e190] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e191]:
            - link "Mes commandes" [ref=e192] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e193]:
            - link "Notifications" [ref=e194] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e195]:
            - link "Mon profil" [ref=e196] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e197]:
        - paragraph [ref=e198]: Professionnels
        - list [ref=e199]:
          - listitem [ref=e200]:
            - link "Vendre mes billets" [ref=e201] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e202]:
            - link "Proposer ma salle ou mon restaurant" [ref=e203] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e204]:
        - paragraph [ref=e205]: Event Village
        - list [ref=e206]:
          - listitem [ref=e207]:
            - link "Aide et contact" [ref=e208] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e209]:
            - link "Conditions générales" [ref=e210] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e211]:
            - link "Confidentialité" [ref=e212] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e213]:
            - link "Mentions légales" [ref=e214] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e215]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e216]
```

# Test source

```ts
  47  |     const { data, error } = await serviceClient().from('ticket_categories').select('id').eq('event_id', id).single();
  48  |     if (error || !data) throw new Error(`[e2e] catégorie de ${id} : ${error?.message ?? 'introuvable'}`);
  49  |     return { id, categoryId: String(data.id) };
  50  | }
  51  | 
  52  | /** Attend que `check` soit vrai ; rend le temps écoulé (ms), ou lève après `timeoutMs`. */
  53  | async function waitUntil(label: string, check: () => Promise<boolean>, timeoutMs: number, stepMs = 250): Promise<number> {
  54  |     const t0 = Date.now();
  55  |     for (;;) {
  56  |         if (await check()) return Date.now() - t0;
  57  |         if (Date.now() - t0 > timeoutMs) throw new Error(`[e2e] ${label} : toujours faux après ${timeoutMs} ms`);
  58  |         await new Promise((r) => setTimeout(r, stepMs));
  59  |     }
  60  | }
  61  | 
  62  | /** HTML de l'Explorer filtré sur le titre (page serveur, catalogue en cache). */
  63  | async function exploreHtml(request: APIRequestContext, title: string): Promise<string> {
  64  |     const res = await request.get(`/explore?q=${encodeURIComponent(title)}`, { headers: { 'cache-control': 'no-cache' } });
  65  |     expect(res.status(), 'Explorer').toBe(200);
  66  |     return res.text();
  67  | }
  68  | 
  69  | /** Événements de la carte filtrés sur le titre (lecture publique, sous cache). */
  70  | async function mapEvents(request: APIRequestContext, title: string): Promise<Array<Record<string, unknown>>> {
  71  |     const res = await request.get(`/api/events/carte?q=${encodeURIComponent(title)}`);
  72  |     expect(res.status(), 'lecture de la carte').toBe(200);
  73  |     const body = await res.json() as { events: Array<Record<string, unknown>> };
  74  |     return body.events;
  75  | }
  76  | 
  77  | // Lot Carte B3 : la carte d'Explorer montre aussi les salles et les restaurants quand leurs services sont ouverts ; ces
  78  | // tests tournent interrupteurs à leur valeur d'origine (groupe « autres » du verrou des services, comme les pages qui ne
  79  | // sont pas des services), jamais pendant les tests des services
  80  | test.beforeEach(async ({ servicesLock }) => { await servicesLock.enter('autres'); });
  81  | 
  82  | test.describe('carte B · invalidation', () => {
  83  |     test.use({ evRole: 'organisateur' });
  84  | 
  85  |     test('arrêt de vente d’une catégorie : l’Explorer suit en moins de 5 s', async ({ page }) => {
  86  |         test.setTimeout(150_000);
  87  |         const title = `Carte B arrêt de vente ${STAMP}`;
  88  |         const ev = await publishDemoEvent(title, 4500);
  89  |         const priced = /4\s?500/;
  90  |         // L'événement entre dans le cache du catalogue (créé par la base, sans invalidation : jusqu'à 60 s)
  91  |         await waitUntil('événement visible avec son prix sur l’Explorer', async () => priced.test(await exploreHtml(page.request, title)), 75_000, 1_000);
  92  |         await waitUntil('événement sur la carte avec son prix', async () => (await mapEvents(page.request, title)).some((e) => e.id === ev.id && e.price === 4500), 75_000, 1_000);
  93  | 
  94  |         const res = await page.request.patch(`/api/partner/events/${ev.id}/categories/${ev.categoryId}`, { data: { is_active: false } });
  95  |         expect(res.status(), `arrêt de vente : ${await res.text()}`).toBe(200);
  96  |         const t0 = Date.now();
  97  |         const elapsed = await waitUntil('prix retiré de l’Explorer', async () => !priced.test(await exploreHtml(page.request, title)), 65_000);
  98  |         console.log(`[carte-b] arrêt de vente visible sur l'Explorer après ${elapsed} ms`);
  99  |         expect(elapsed, 'l’Explorer montre l’arrêt de vente en moins de 5 s').toBeLessThan(MAX_STALE_MS);
  100 |         await waitUntil('prix retiré de la carte', async () => (await mapEvents(page.request, title)).some((e) => e.id === ev.id && e.price === null), 65_000);
  101 |         const onMap = Date.now() - t0;
  102 |         console.log(`[carte-b] arrêt de vente visible sur la carte après ${onMap} ms`);
  103 |         expect(onMap, 'la carte montre l’arrêt de vente en moins de 5 s').toBeLessThan(MAX_STALE_MS);
  104 |     });
  105 | });
  106 | 
  107 | test.describe('carte B · suspension', () => {
  108 |     test.use({ evRole: 'admin' });
  109 | 
  110 |     test('suspension par l’administration : l’événement quitte la carte en moins de 5 s ; aucun champ en trop', async ({ page }) => {
  111 |         test.setTimeout(150_000);
  112 |         const title = `Carte B suspension ${STAMP}`;
  113 |         const ev = await publishDemoEvent(title, 3000, 14.8606, -15.8758);
  114 |         await waitUntil('événement sur la carte', async () => (await mapEvents(page.request, title)).some((e) => e.id === ev.id), 75_000, 1_000);
  115 |         const shown = (await mapEvents(page.request, title)).find((e) => e.id === ev.id);
  116 |         expect(Object.keys(shown ?? {}).sort(), 'champs publics seulement').toEqual(['blur', 'color', 'endsAt', 'highlight', 'id', 'lat', 'lng', 'price', 'startsAt', 'title']);
  117 | 
  118 |         const res = await page.request.post(`/api/admin/events/${ev.id}/transition`, { data: { to: 'SUSPENDU', reason: `Contrôle du lot Carte B ${STAMP}` } });
  119 |         expect(res.status(), `suspension : ${await res.text()}`).toBe(200);
  120 |         const elapsed = await waitUntil('événement retiré de la carte', async () => !(await mapEvents(page.request, title)).some((e) => e.id === ev.id), 65_000);
  121 |         console.log(`[carte-b] suspension visible sur la carte après ${elapsed} ms`);
  122 |         expect(elapsed, 'retiré de la carte en moins de 5 s').toBeLessThan(MAX_STALE_MS);
  123 |     });
  124 | });
  125 | 
  126 | /** Requêtes de tuiles Stadia vues par la page (servies par le verrou réseau : jamais Internet). */
  127 | function watchTiles(page: Page): string[] {
  128 |     const seen: string[] = [];
  129 |     page.on('request', (r) => {
  130 |         try {
  131 |             if (TILE_HOST.test(new URL(r.url()).hostname)) seen.push(r.url());
  132 |         } catch (err) {
  133 |             console.warn(`[carte-b] adresse illisible : ${err instanceof Error ? err.message : String(err)}`);
  134 |         }
  135 |     });
  136 |     return seen;
  137 | }
  138 | 
  139 | async function settle(page: Page): Promise<void> {
  140 |     await page.evaluate(() => document.fonts.ready.then(() => true));
  141 |     await page.waitForLoadState('networkidle', { timeout: 3_000 }).catch(() => undefined);
  142 |     await page.evaluate(() => new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); }));
  143 | }
  144 | 
  145 | /** Fait défiler jusqu'à un élément, placé en haut de l'écran sous l'en-tête (captures parlantes : la vue, pas les filtres). */
  146 | async function scrollToTop(page: Page, selector: string): Promise<void> {
> 147 |     await page.locator(selector).first().evaluate((el) => {
      |                                          ^ TimeoutError: locator.evaluate: Timeout 15000ms exceeded.
  148 |         window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'instant' as ScrollBehavior });
  149 |     });
  150 |     await page.evaluate(() => new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); }));
  151 | }
  152 | 
  153 | const VIEWS = '[role="tablist"][aria-label="Affichage des événements"]';
  154 | 
  155 | async function shot(page: Page, name: string, width: number, theme: ThemeKey): Promise<void> {
  156 |     fs.mkdirSync(SHOTS, { recursive: true });
  157 |     await page.waitForTimeout(350); // fin des transitions (≤ 300 ms)
  158 |     await page.screenshot({ path: path.join(SHOTS, `cb-${name}__${width}__${theme}.jpg`), type: 'jpeg', quality: 80, caret: 'hide', scale: 'css' });
  159 | }
  160 | 
  161 | test.describe('carte B · fond de carte', () => {
  162 |     test('aucune tuile avant la vue Carte ; mention visible ; tuiles en échec → Liste et message simple', async ({ page }) => {
  163 |         test.setTimeout(120_000);
  164 |         await page.setViewportSize({ width: 1024, height: 768 });
  165 |         const tiles = watchTiles(page);
  166 |         await page.goto('/explore', { waitUntil: 'load' });
  167 |         await settle(page);
  168 |         expect(tiles, 'Liste : aucune tuile demandée').toEqual([]);
  169 |         await expect(page.getByRole('tab', { name: 'Liste' })).toHaveAttribute('aria-selected', 'true');
  170 | 
  171 |         await page.getByRole('tab', { name: 'Carte' }).click();
  172 |         await expect(page).toHaveURL(/vue=carte/);
  173 |         await expect(page.getByRole('region', { name: 'Carte des événements' })).toBeVisible({ timeout: 30_000 });
  174 |         await expect(page.locator('.leaflet-control-attribution')).toContainText('Stadia Maps');
  175 |         await expect(page.locator('.leaflet-control-attribution')).toContainText('OpenMapTiles');
  176 |         await expect(page.locator('.leaflet-control-attribution')).toContainText('contributeurs OpenStreetMap');
  177 |         await waitUntil('tuiles demandées à l’ouverture de la carte', async () => tiles.length > 0, 15_000);
  178 | 
  179 |         // Tuiles refusées : la page revient sur la Liste, message simple, liste utilisable
  180 |         await page.route(/tiles\.stadiamaps\.com/, (route) => route.abort('failed'));
  181 |         await page.goto('/explore?vue=carte', { waitUntil: 'load' });
  182 |         await expect(page.getByText('La carte ne peut pas s’afficher pour le moment')).toBeVisible({ timeout: 30_000 });
  183 |         await expect(page.getByRole('tab', { name: 'Liste' })).toHaveAttribute('aria-selected', 'true');
  184 |         await expect(page).not.toHaveURL(/vue=carte/);
  185 |         await expect(page.getByRole('tabpanel').getByRole('heading', { level: 2 }).first()).toBeVisible();
  186 |     });
  187 | });
  188 | 
  189 | const THEMES: ReadonlyArray<{ key: ThemeKey; colorScheme: 'light' | 'dark' }> = [
  190 |     { key: 'clair', colorScheme: 'light' },
  191 |     { key: 'sombre', colorScheme: 'dark' },
  192 | ];
  193 | 
  194 | for (const theme of THEMES) {
  195 |     test.describe(`carte B · captures · ${theme.key}`, () => {
  196 |         test.use({ colorScheme: theme.colorScheme, evTheme: theme.key });
  197 |         test.beforeEach(async ({ context }) => {
  198 |             await context.addInitScript((value: string) => { document.cookie = `ev-theme=${value}; path=/`; }, theme.colorScheme);
  199 |         });
  200 | 
  201 |         test('Explorer Liste, Carte au Sénégal et zoomée, feuille du téléphone (360 px)', async ({ page }) => {
  202 |             test.setTimeout(180_000);
  203 |             await page.setViewportSize({ width: 360, height: 780 });
  204 |             await page.goto('/explore', { waitUntil: 'load' });
  205 |             await settle(page);
  206 |             await shot(page, 'explorer-liste', 360, theme.key);
  207 | 
  208 |             await page.getByRole('tab', { name: 'Carte' }).click();
  209 |             const map = page.getByRole('region', { name: 'Carte des événements' });
  210 |             await expect(map).toBeVisible({ timeout: 30_000 });
  211 |             // Le repère de Leaflet mesure 0 × 0 px : le billet visible est son enfant (.ev-repere), qui reçoit le toucher
  212 |             await expect(page.locator('.leaflet-marker-icon .ev-repere').first()).toBeVisible({ timeout: 30_000 });
  213 |             await settle(page);
  214 |             await scrollToTop(page, VIEWS);
  215 |             await shot(page, 'carte-senegal', 360, theme.key);
  216 | 
  217 |             await page.getByLabel('Aller à').selectOption('dakar');
  218 |             await settle(page);
  219 |             await scrollToTop(page, VIEWS);
  220 |             await shot(page, 'carte-zoomee', 360, theme.key);
  221 | 
  222 |             // Saint-Louis : un seul événement publié dans le jeu de démonstration (repère simple)
  223 |             await page.getByLabel('Aller à').selectOption('saint-louis');
  224 |             await settle(page);
  225 |             // Repère visé par son nom accessible (titre de l'événement) : les repères hors de la partie visible restent dans la page
  226 |             // (tout caractère autre qu'une lettre, un chiffre ou une espace devient un joker : aucune expression à échapper)
  227 |             const stLouis = readDemoIds().events.publie.title.replace(/[^\p{L}\p{N} ]/gu, '.');
  228 |             const single = page.getByRole('button', { name: new RegExp(`^${stLouis},`, 'u') });
  229 |             await expect(single.locator('.ev-repere')).toBeVisible({ timeout: 15_000 });
  230 |             await single.locator('.ev-repere').click();
  231 |             await expect(page.getByRole('dialog').getByRole('link', { name: /Voir l’événement/ })).toBeVisible();
  232 |             await scrollToTop(page, '[role="region"][aria-label="Carte des événements"]');
  233 |             await shot(page, 'feuille-telephone', 360, theme.key);
  234 |             // Clavier : un repère prend le focus et s'ouvre avec Entrée
  235 |             await page.getByRole('dialog').getByRole('button', { name: 'Fermer' }).click();
  236 |             await single.focus();
  237 |             await page.keyboard.press('Enter');
  238 |             await expect(page.getByRole('dialog').getByRole('link', { name: /Voir l’événement/ })).toBeVisible();
  239 |         });
  240 | 
  241 |         test('liste synchronisée et survol (1 440 px)', async ({ page }) => {
  242 |             test.setTimeout(150_000);
  243 |             await page.setViewportSize({ width: 1440, height: 900 });
  244 |             await page.goto('/explore?vue=carte', { waitUntil: 'load' });
  245 |             await expect(page.getByRole('region', { name: 'Carte des événements' })).toBeVisible({ timeout: 30_000 });
  246 |             await expect(page.locator('#carte-liste-titre')).toContainText(/dans cette zone/, { timeout: 30_000 });
  247 |             const before = await page.locator('[id^="carte-vignette-"]').count();
```
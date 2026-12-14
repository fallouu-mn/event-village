# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: carte-b.responsive.spec.ts >> carte B · fond de carte >> aucune tuile avant la vue Carte ; mention visible ; tuiles en échec → Liste et message simple
- Location: e2e/carte-b.responsive.spec.ts:162:9

# Error details

```
Error: expect(locator).toHaveAttribute(expected) failed

Locator: getByRole('tab', { name: 'Liste' })
Expected: "true"
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toHaveAttribute" getByRole('tab', { name: 'Liste' }) with timeout 15000ms
  - waiting for getByRole('tab', { name: 'Liste' })

```

```yaml
- banner:
  - link "Event Village, accueil":
    - /url: /
    - text: Event Village
  - navigation "Rubriques":
    - link "Accueil":
      - /url: /
    - link "Explorer":
      - /url: /explore
    - link "Mes billets":
      - /url: /tickets
    - link "Portefeuille":
      - /url: /wallet
  - button "Notifications"
  - button "Mon compte"
- main:
  - region "Recherche et filtres":
    - text: Rechercher un événement
    - searchbox "Rechercher un événement"
    - button "Filtres"
    - group "Date et prix":
      - button "Quand ?"
    - group "Catégorie":
      - button "Toutes" [pressed]
      - button "Concerts & Musique"
      - button "Festivals"
      - button "Gastronomie & Tables"
      - button "Salles & Réceptions"
    - link "Prestataires":
      - /url: /explore/prestataires
  - region "Liste des événements":
    - heading "12 sur 13 événements" [level=2]
    - list:
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Nuit du Sabar — édition d’automne"'
          - paragraph: Concerts & Musique
          - heading "Nuit du Sabar — édition d’automne" [level=3]:
            - link "Nuit du Sabar — édition d’automne":
              - /url: /events/ea7e007f-f780-4aca-a89c-07d21d1505eb
          - paragraph: lun. 14 déc. · 13:30
          - paragraph: Commence dans 45 min
          - paragraph: Dakar
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Concert des Lumières de Gorée"'
          - paragraph: Concerts & Musique
          - heading "Concert des Lumières de Gorée" [level=3]:
            - link "Concert des Lumières de Gorée":
              - /url: /events/dd15304c-8c2b-48de-8482-86a3bafbec7e
          - paragraph: mar. 15 déc. · 08:45
          - paragraph: Commence dans 20 h 00 min
          - paragraph: Gorée
          - paragraph: Dès 6 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Nuit du slam de Kaolack"'
          - paragraph: Concerts & Musique
          - heading "Nuit du slam de Kaolack" [level=3]:
            - link "Nuit du slam de Kaolack":
              - /url: /events/a9b72a9a-45c4-47dd-a285-82b3cb4c0a88
          - paragraph: mar. 15 déc. · 21:00
          - paragraph: Commence dans 1 j 8 h
          - paragraph: Kaolack
          - text: Dernières places
          - paragraph: Dès 3 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Marché gourmand de la Petite-Côte"'
          - paragraph: Gastronomie & Tables
          - heading "Marché gourmand de la Petite-Côte" [level=3]:
            - link "Marché gourmand de la Petite-Côte":
              - /url: /events/5cfa92b6-2fa9-4a0e-9e82-bd680a0a5976
          - paragraph: sam. 19 déc. · 10:00
          - paragraph: Commence dans 4 j 21 h
          - paragraph: Mbour
          - paragraph: Dès 1 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Carte B arrêt de vente 0a138edd"'
          - paragraph: Concerts & Musique
          - heading "Carte B arrêt de vente 0a138edd" [level=3]:
            - link "Carte B arrêt de vente 0a138edd":
              - /url: /events/d219dac1-52f2-432c-8392-999e50d77297
          - paragraph: dim. 20 déc. · 20:00
          - paragraph: Commence dans 6 j 7 h
          - paragraph: Dakar
          - paragraph: Billetterie Bientôt en vente
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Dîner-spectacle au bord du Saloum"'
          - paragraph: Salles & Réceptions
          - heading "Dîner-spectacle au bord du Saloum" [level=3]:
            - link "Dîner-spectacle au bord du Saloum":
              - /url: /events/f16fd05d-523d-47fb-ba61-70ce75347c0b
          - paragraph: mar. 22 déc. · 20:00
          - paragraph: Foundiougne
          - paragraph: Dès 25 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Festival Jazz sur le Fleuve"'
          - paragraph: Festivals
          - heading "Festival Jazz sur le Fleuve" [level=3]:
            - link "Festival Jazz sur le Fleuve":
              - /url: /events/17b4394f-ce3d-4b9f-a654-07f720705313
          - paragraph: sam. 26 déc. · 18:00
          - paragraph: Saint-Louis
          - paragraph: Dès 7 500 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Soirée Kora & Lumières"'
          - paragraph: Concerts & Musique
          - heading "Soirée Kora & Lumières" [level=3]:
            - link "Soirée Kora & Lumières":
              - /url: /events/97947702-560e-4fca-8b41-c7059414f097
          - paragraph: jeu. 31 déc. · 20:30
          - paragraph: Dakar
          - paragraph: Dès 6 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : TEST Spectacle B (publié, à venir)"'
          - paragraph: Concerts & Musique
          - heading "TEST Spectacle B (publié, à venir)" [level=3]:
            - link "TEST Spectacle B (publié, à venir)":
              - /url: /events/5eb1bee6-2840-4bd9-8bfa-b2403ac0fdd9
          - paragraph: dim. 3 janv. · 20:00
          - paragraph: Dakar
          - paragraph: Dès 4 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Gala des entrepreneurs du Saloum"'
          - paragraph: Salles & Réceptions
          - heading "Gala des entrepreneurs du Saloum" [level=3]:
            - link "Gala des entrepreneurs du Saloum":
              - /url: /events/dc08bdcb-bd9b-430d-9a4d-fdb6a47cdc76
          - paragraph: lun. 4 janv. · 19:30
          - paragraph: Kaolack
          - paragraph: Dès 10 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Festival des rythmes de Casamance"'
          - paragraph: Festivals
          - heading "Festival des rythmes de Casamance" [level=3]:
            - link "Festival des rythmes de Casamance":
              - /url: /events/f8e4ce9a-0d76-49c3-8e68-a90ce3dfd357
          - paragraph: sam. 9 janv. · 17:00
          - paragraph: Ziguinchor
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Carnaval des enfants de Saly"'
          - paragraph: Festivals
          - heading "Carnaval des enfants de Saly" [level=3]:
            - link "Carnaval des enfants de Saly":
              - /url: /events/ebc6f210-5ad2-4019-84fa-ee38ee4040bf
          - paragraph: mer. 13 janv. · 15:00
          - paragraph: Saly
          - paragraph: Dès 2 000 F CFA
    - link "Voir plus d’événements":
      - /url: /explore?page=2
  - button "Carte"
- contentinfo "Pied de page":
  - heading "Pied de page" [level=2]
  - paragraph: Event Village
  - paragraph: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
  - navigation "Sortir":
    - paragraph: Sortir
    - list:
      - listitem:
        - link "Explorer les événements":
          - /url: /explore
      - listitem:
        - link "Aujourd’hui":
          - /url: /explore?quand=aujourdhui
      - listitem:
        - link "Ce week-end":
          - /url: /explore?quand=weekend
      - listitem:
        - link "Événements gratuits":
          - /url: /explore?gratuit=1
  - navigation "Services":
    - paragraph: Services
    - list:
      - listitem:
        - link "Billetterie":
          - /url: /explore
      - listitem:
        - link "Salles de fête":
          - /url: /halls
      - listitem:
        - link "Restaurants et tables":
          - /url: /tables
  - navigation "Mon compte":
    - paragraph: Mon compte
    - list:
      - listitem:
        - link "Mes billets":
          - /url: /tickets
      - listitem:
        - link "Mes commandes":
          - /url: /orders
      - listitem:
        - link "Notifications":
          - /url: /notifications
      - listitem:
        - link "Mon profil":
          - /url: /profile
  - navigation "Professionnels":
    - paragraph: Professionnels
    - list:
      - listitem:
        - link "Vendre mes billets":
          - /url: /partner/register
      - listitem:
        - link "Proposer ma salle ou mon restaurant":
          - /url: /partner/register
  - navigation "Event Village":
    - paragraph: Event Village
    - list:
      - listitem:
        - link "Aide et contact":
          - /url: /aide
      - listitem:
        - link "Conditions générales":
          - /url: /conditions
      - listitem:
        - link "Confidentialité":
          - /url: /confidentialite
      - listitem:
        - link "Mentions légales":
          - /url: /mentions-legales
  - paragraph: Event Village, 2026. Tous droits réservés.
- alert
```

# Test source

```ts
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
  147 |     await page.locator(selector).first().evaluate((el) => {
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
> 169 |         await expect(page.getByRole('tab', { name: 'Liste' })).toHaveAttribute('aria-selected', 'true');
      |                                                                ^ Error: expect(locator).toHaveAttribute(expected) failed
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
  248 |             // Saint-Louis (zoom 13) : la liste suit la zone visible ; un seul événement publié du jeu de démonstration y est
  249 |             await page.getByLabel('Aller à').selectOption('saint-louis');
  250 |             await settle(page);
  251 |             const cards = page.locator('[id^="carte-vignette-"]');
  252 |             await expect.poll(async () => cards.count(), { timeout: 10_000, message: 'liste ramenée à la zone visible' }).toBeLessThan(before);
  253 |             const first = cards.locator('a').first();
  254 |             await expect(first).toBeVisible({ timeout: 15_000 });
  255 |             await first.hover();
  256 |             await expect(page.locator('.ev-repere--choisi'), 'survol : repère mis en évidence').toHaveCount(1, { timeout: 5_000 });
  257 |             await scrollToTop(page, VIEWS);
  258 |             await first.hover();
  259 |             await shot(page, 'liste-synchronisee', 1440, theme.key);
  260 |             await expect(page.getByRole('button', { name: 'Rechercher dans cette zone' })).toBeVisible();
  261 |         });
  262 | 
  263 |         test('Calendrier et feuille d’un jour (360 et 1 440 px)', async ({ page }) => {
  264 |             test.setTimeout(150_000);
  265 |             for (const w of [360, 1440] as const) {
  266 |                 await page.setViewportSize({ width: w, height: w === 360 ? 780 : 900 });
  267 |                 await page.goto('/explore?vue=calendrier', { waitUntil: 'load' });
  268 |                 const day = page.getByRole('button', { name: /^(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) \d{1,2} \S+, \d+ événements?$/ }).first();
  269 |                 await expect(day).toBeVisible({ timeout: 30_000 });
```
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: carte-b.responsive.spec.ts >> carte B · fond de carte >> aucune tuile avant la vue Carte ; mention visible ; tuiles en échec → Liste et message simple
- Location: e2e/carte-b.responsive.spec.ts:162:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('region', { name: 'Carte des événements' })
Expected: visible
Error: strict mode violation: getByRole('region', { name: 'Carte des événements' }) resolved to 2 elements:
    1) <div role="region" aria-label="Carte des événements">…</div> aka getByRole('region', { name: 'Carte des événements' }).first()
    2) <div role="region" aria-busy="true" aria-describedby="_r_2_" data-ev-carte="chargement" aria-label="Carte des événements" class="isolate h-[62vh] min-h-[20rem] w-full overflow-hidden rounded-xl border border-border bg-muted lg:h-[70vh]"></div> aka getByRole('region', { name: 'Carte des événements', description: 'Les repères sont accessibles avec la touche Tabulation, puis Entrée. La vue Liste présente les mêmes événements.' })

Call log:
  - Expect "toBeVisible" getByRole('region', { name: 'Carte des événements' }) with timeout 30000ms
  - waiting for getByRole('region', { name: 'Carte des événements' })

```

# Page snapshot

```yaml
- generic [ref=e1]:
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
      - generic [ref=e18]:
        - button "Notifications" [ref=e20] [cursor=pointer]
        - button "Mon compte" [ref=e25] [cursor=pointer]
    - main [ref=e33]:
      - generic [ref=e35]:
        - heading "Explorer les événements" [level=1] [ref=e36]
        - region "Recherche et filtres" [ref=e37]:
          - generic [ref=e38]:
            - generic [ref=e40]:
              - generic [ref=e41]: Rechercher un événement
              - searchbox "Rechercher un événement" [ref=e43]
            - button "Filtres" [ref=e44] [cursor=pointer]
          - generic [ref=e48]:
            - group "Date et prix" [ref=e49]:
              - button "Quand ?" [ref=e50] [cursor=pointer]
            - group "Catégorie" [ref=e53]:
              - button "Toutes" [pressed] [ref=e54] [cursor=pointer]
              - button "Concerts & Musique" [ref=e57] [cursor=pointer]
              - button "Festivals" [ref=e58] [cursor=pointer]
              - button "Gastronomie & Tables" [ref=e59] [cursor=pointer]
              - button "Salles & Réceptions" [ref=e60] [cursor=pointer]
            - link "Prestataires" [ref=e61] [cursor=pointer]:
              - /url: /explore/prestataires
        - region "Carte des événements" [ref=e67]:
          - generic [ref=e68]:
            - region [ref=e69]:
              - heading "13 événements dans cette zone" [level=2] [ref=e70]
              - list [ref=e73]:
                - listitem [ref=e74]:
                  - link "Nuit du Sabar — édition d’automne lun. 14 déc. · 15:30 Dès 5 000 F" [ref=e75] [cursor=pointer]:
                    - /url: /events/5ecb6817-03d1-49b7-8170-51136ddbe9a1
                    - generic [ref=e77]:
                      - generic [ref=e78]: Nuit du Sabar — édition d’automne
                      - generic [ref=e79]: lun. 14 déc. · 15:30
                      - generic [ref=e80]: Dès 5 000 F
                - listitem [ref=e82]:
                  - link "Concert des Lumières de Gorée mar. 15 déc. · 10:45 Dès 6 000 F" [ref=e83] [cursor=pointer]:
                    - /url: /events/c8e3b32f-183b-47b9-8414-deff15acd3bc
                    - generic [ref=e85]:
                      - generic [ref=e86]: Concert des Lumières de Gorée
                      - generic [ref=e87]: mar. 15 déc. · 10:45
                      - generic [ref=e88]: Dès 6 000 F
                - listitem [ref=e90]:
                  - link "Nuit du slam de Kaolack mar. 15 déc. · 21:00 Dès 3 000 F" [ref=e91] [cursor=pointer]:
                    - /url: /events/81f9323a-62a3-4b54-9ad8-c113e2bb8003
                    - generic [ref=e93]:
                      - generic [ref=e94]: Nuit du slam de Kaolack
                      - generic [ref=e95]: mar. 15 déc. · 21:00
                      - generic [ref=e96]: Dès 3 000 F
                - listitem [ref=e98]:
                  - link "Marché gourmand de la Petite-Côte sam. 19 déc. · 10:00 Dès 1 000 F" [ref=e99] [cursor=pointer]:
                    - /url: /events/61047d05-5f87-4289-b283-8e60e3bab9f3
                    - generic [ref=e101]:
                      - generic [ref=e102]: Marché gourmand de la Petite-Côte
                      - generic [ref=e103]: sam. 19 déc. · 10:00
                      - generic [ref=e104]: Dès 1 000 F
                - listitem [ref=e106]:
                  - link "Carte B arrêt de vente 5a58fa82 dim. 20 déc. · 20:00" [ref=e107] [cursor=pointer]:
                    - /url: /events/836fc48a-680b-43aa-a085-4cb457d632c0
                    - generic [ref=e109]:
                      - generic [ref=e110]: Carte B arrêt de vente 5a58fa82
                      - generic [ref=e111]: dim. 20 déc. · 20:00
                - listitem [ref=e112]:
                  - link "Dîner-spectacle au bord du Saloum mar. 22 déc. · 20:00 Dès 25 000 F" [ref=e113] [cursor=pointer]:
                    - /url: /events/5e8b5844-bb27-4ad8-92a4-ba22f404f4ed
                    - generic [ref=e115]:
                      - generic [ref=e116]: Dîner-spectacle au bord du Saloum
                      - generic [ref=e117]: mar. 22 déc. · 20:00
                      - generic [ref=e118]: Dès 25 000 F
                - listitem [ref=e120]:
                  - link "Festival Jazz sur le Fleuve sam. 26 déc. · 18:00 Dès 7 500 F" [ref=e121] [cursor=pointer]:
                    - /url: /events/501521d1-4c49-41dc-8654-c6eef7cc5a24
                    - generic [ref=e123]:
                      - generic [ref=e124]: Festival Jazz sur le Fleuve
                      - generic [ref=e125]: sam. 26 déc. · 18:00
                      - generic [ref=e126]: Dès 7 500 F
                - listitem [ref=e128]:
                  - link "Soirée Kora & Lumières jeu. 31 déc. · 20:30 Dès 6 000 F" [ref=e129] [cursor=pointer]:
                    - /url: /events/2e85d44a-e230-438f-a8a1-ac20a2e7e62f
                    - generic [ref=e131]:
                      - generic [ref=e132]: Soirée Kora & Lumières
                      - generic [ref=e133]: jeu. 31 déc. · 20:30
                      - generic [ref=e134]: Dès 6 000 F
                - listitem [ref=e136]:
                  - link "TEST Spectacle B (publié, à venir) dim. 3 janv. · 20:00 Dès 4 000 F" [ref=e137] [cursor=pointer]:
                    - /url: /events/f0fd26f4-0f6c-4629-abfd-f8781e348caa
                    - generic [ref=e139]:
                      - generic [ref=e140]: TEST Spectacle B (publié, à venir)
                      - generic [ref=e141]: dim. 3 janv. · 20:00
                      - generic [ref=e142]: Dès 4 000 F
                - listitem [ref=e144]:
                  - link "Gala des entrepreneurs du Saloum lun. 4 janv. · 19:30 Dès 10 000 F" [ref=e145] [cursor=pointer]:
                    - /url: /events/bd857360-bb2d-490f-b3ba-33fab95e75bb
                    - generic [ref=e147]:
                      - generic [ref=e148]: Gala des entrepreneurs du Saloum
                      - generic [ref=e149]: lun. 4 janv. · 19:30
                      - generic [ref=e150]: Dès 10 000 F
                - listitem [ref=e152]:
                  - link "Festival des rythmes de Casamance sam. 9 janv. · 17:00 Dès 5 000 F" [ref=e153] [cursor=pointer]:
                    - /url: /events/8e27f389-4f62-41a6-90c1-2af4670a497d
                    - generic [ref=e155]:
                      - generic [ref=e156]: Festival des rythmes de Casamance
                      - generic [ref=e157]: sam. 9 janv. · 17:00
                      - generic [ref=e158]: Dès 5 000 F
                - listitem [ref=e160]:
                  - link "Carnaval des enfants de Saly mer. 13 janv. · 15:00 Dès 2 000 F" [ref=e161] [cursor=pointer]:
                    - /url: /events/eb17912c-79ea-4e7a-984b-43693254d985
                    - generic [ref=e163]:
                      - generic [ref=e164]: Carnaval des enfants de Saly
                      - generic [ref=e165]: mer. 13 janv. · 15:00
                      - generic [ref=e166]: Dès 2 000 F
                - listitem [ref=e168]:
                  - link "TEST Concert A (publié, à venir) mer. 13 janv. · 20:00 Dès 5 000 F" [ref=e169] [cursor=pointer]:
                    - /url: /events/29a14dd6-c8a8-4262-9480-6522429ec834
                    - generic [ref=e171]:
                      - generic [ref=e172]: TEST Concert A (publié, à venir)
                      - generic [ref=e173]: mer. 13 janv. · 20:00
                      - generic [ref=e174]: Dès 5 000 F
            - generic [ref=e176]:
              - generic [ref=e177]:
                - generic [ref=e178]:
                  - generic [ref=e179]: Aller à
                  - combobox "Aller à" [ref=e181] [cursor=pointer]:
                    - option "Ville ou quartier" [selected]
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
                    - option "Saint-Louis"
                    - option "Kaolack"
                    - option "Ziguinchor"
                - button "Autour de moi" [ref=e182] [cursor=pointer]
              - generic [ref=e188]:
                - region "Carte des événements" [ref=e189]:
                  - generic:
                    - generic:
                      - 'button "6 événements : agrandir"':
                        - generic [ref=e190] [cursor=pointer]: "6"
                      - 'button "2 événements : agrandir"':
                        - generic [ref=e193] [cursor=pointer]: "2"
                      - 'button "2 événements : agrandir"':
                        - generic [ref=e196] [cursor=pointer]: "2"
                      - button "Dîner-spectacle au bord du Saloum, mar. 22 déc. · 20:00, Dès 25 000 F":
                        - generic [ref=e199] [cursor=pointer]: Dès 25 000 F
                      - button "Festival Jazz sur le Fleuve, sam. 26 déc. · 18:00, Dès 7 500 F":
                        - generic [ref=e203] [cursor=pointer]: Dès 7 500 F
                      - button "Festival des rythmes de Casamance, sam. 9 janv. · 17:00, Dès 5 000 F":
                        - generic [ref=e207] [cursor=pointer]: Dès 5 000 F
                  - generic:
                    - generic [ref=e211]:
                      - button "Zoom avant" [ref=e212] [cursor=pointer]: +
                      - button "Zoom arrière" [ref=e213] [cursor=pointer]: −
                    - generic [ref=e214]:
                      - text: ©
                      - link "Stadia Maps" [ref=e215] [cursor=pointer]:
                        - /url: https://stadiamaps.com/
                      - text: ©
                      - link "OpenMapTiles" [ref=e216] [cursor=pointer]:
                        - /url: https://openmaptiles.org/
                      - text: ©
                      - link "contributeurs OpenStreetMap" [ref=e217] [cursor=pointer]:
                        - /url: https://www.openstreetmap.org/copyright
                - paragraph [ref=e218]: Les repères sont accessibles avec la touche Tabulation, puis Entrée. La vue Liste présente les mêmes événements.
        - button "Liste" [active] [pressed] [ref=e219] [cursor=pointer]
  - contentinfo [ref=e222]:
    - heading "Pied de page" [level=2] [ref=e223]
    - generic [ref=e224]:
      - generic [ref=e225]:
        - paragraph [ref=e226]: Event Village
        - paragraph [ref=e227]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e228]:
        - paragraph [ref=e229]: Sortir
        - list [ref=e230]:
          - listitem [ref=e231]:
            - link "Explorer les événements" [ref=e232] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e233]:
            - link "Aujourd’hui" [ref=e234] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e235]:
            - link "Ce week-end" [ref=e236] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e237]:
            - link "Événements gratuits" [ref=e238] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e239]:
        - paragraph [ref=e240]: Services
        - list [ref=e241]:
          - listitem [ref=e242]:
            - link "Billetterie" [ref=e243] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e244]:
            - link "Salles de fête" [ref=e245] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e246]:
            - link "Restaurants et tables" [ref=e247] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e248]:
        - paragraph [ref=e249]: Mon compte
        - list [ref=e250]:
          - listitem [ref=e251]:
            - link "Mes billets" [ref=e252] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e253]:
            - link "Mes commandes" [ref=e254] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e255]:
            - link "Notifications" [ref=e256] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e257]:
            - link "Mon profil" [ref=e258] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e259]:
        - paragraph [ref=e260]: Professionnels
        - list [ref=e261]:
          - listitem [ref=e262]:
            - link "Vendre mes billets" [ref=e263] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e264]:
            - link "Proposer ma salle ou mon restaurant" [ref=e265] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e266]:
        - paragraph [ref=e267]: Event Village
        - list [ref=e268]:
          - listitem [ref=e269]:
            - link "Aide et contact" [ref=e270] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e271]:
            - link "Conditions générales" [ref=e272] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e273]:
            - link "Confidentialité" [ref=e274] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e275]:
            - link "Mentions légales" [ref=e276] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e277]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e278]: Explorer les événements
```

# Test source

```ts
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
  153 | const TOP_ANCHOR = 'section[aria-label="Recherche et filtres"]';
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
  169 |         await expect(page.getByRole('button', { name: /^carte$/i })).toBeVisible();
  170 | 
  171 |         await page.getByRole('button', { name: /^carte$/i }).click();
  172 |         await expect(page).toHaveURL(/vue=carte/);
> 173 |         await expect(page.getByRole('region', { name: 'Carte des événements' })).toBeVisible({ timeout: 30_000 });
      |                                                                                  ^ Error: expect(locator).toBeVisible() failed
  174 |         await expect(page.locator('.leaflet-control-attribution')).toContainText('Stadia Maps');
  175 |         await expect(page.locator('.leaflet-control-attribution')).toContainText('OpenMapTiles');
  176 |         await expect(page.locator('.leaflet-control-attribution')).toContainText('contributeurs OpenStreetMap');
  177 |         await waitUntil('tuiles demandées à l’ouverture de la carte', async () => tiles.length > 0, 15_000);
  178 | 
  179 |         // Tuiles refusées : la page revient sur la Liste, message simple, liste utilisable
  180 |         await page.route(/tiles\.stadiamaps\.com/, (route) => route.abort('failed'));
  181 |         await page.goto('/explore?vue=carte', { waitUntil: 'load' });
  182 |         await expect(page.getByText('La carte ne peut pas s’afficher pour le moment')).toBeVisible({ timeout: 30_000 });
  183 |         await expect(page.getByRole('button', { name: /^carte$/i })).toBeVisible();
  184 |         await expect(page).not.toHaveURL(/vue=carte/);
  185 |         await expect(page.getByRole('region', { name: 'Liste des événements' }).getByRole('heading', { level: 2 }).first()).toBeVisible();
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
  208 |             await page.getByRole('button', { name: /^carte$/i }).click();
  209 |             const map = page.getByRole('region', { name: 'Carte des événements' });
  210 |             await expect(map).toBeVisible({ timeout: 30_000 });
  211 |             // Le repère de Leaflet mesure 0 × 0 px : le billet visible est son enfant (.ev-repere), qui reçoit le toucher
  212 |             await expect(page.locator('.leaflet-marker-icon .ev-repere').first()).toBeVisible({ timeout: 30_000 });
  213 |             await settle(page);
  214 |             await scrollToTop(page, TOP_ANCHOR);
  215 |             await shot(page, 'carte-senegal', 360, theme.key);
  216 | 
  217 |             await page.getByLabel('Aller à').selectOption('dakar');
  218 |             await settle(page);
  219 |             await scrollToTop(page, TOP_ANCHOR);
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
  257 |             await scrollToTop(page, TOP_ANCHOR);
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
  270 |                 await settle(page);
  271 |                 await scrollToTop(page, TOP_ANCHOR);
  272 |                 await shot(page, 'calendrier', w, theme.key);
  273 |                 await day.click();
```
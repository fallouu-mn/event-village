# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: carte-b.responsive.spec.ts >> carte B · captures · clair >> Explorer Liste, Carte au Sénégal et zoomée, feuille du téléphone (360 px)
- Location: e2e/carte-b.responsive.spec.ts:201:13

# Error details

```
TimeoutError: locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for getByRole('tab', { name: 'Carte' })

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - button "Ouvrir le menu" [ref=e6] [cursor=pointer]
          - link "Event Village, accueil" [ref=e10] [cursor=pointer]:
            - /url: /
        - generic [ref=e13]:
          - button "Notifications" [ref=e15] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode sombre" [ref=e20] [cursor=pointer]':
            - generic [ref=e21]: "Mode d'affichage :"
            - generic [ref=e22]: passer en mode sombre
          - link "Se connecter" [ref=e28] [cursor=pointer]:
            - /url: /login
      - main [ref=e32]:
        - generic [ref=e34]:
          - region "Recherche et filtres" [ref=e35]:
            - generic [ref=e36]:
              - generic [ref=e38]:
                - generic [ref=e39]: Rechercher un événement
                - searchbox "Rechercher un événement" [ref=e41]
              - button "Filtres" [ref=e42] [cursor=pointer]
            - generic [ref=e46]:
              - group "Date et prix" [ref=e47]:
                - button "Quand ?" [ref=e48] [cursor=pointer]
              - group "Catégorie" [ref=e51]:
                - button "Toutes" [pressed] [ref=e52] [cursor=pointer]
                - button "Concerts & Musique" [ref=e55] [cursor=pointer]
                - button "Festivals" [ref=e56] [cursor=pointer]
                - button "Gastronomie & Tables" [ref=e57] [cursor=pointer]
                - button "Salles & Réceptions" [ref=e58] [cursor=pointer]
              - link "Prestataires" [ref=e59] [cursor=pointer]:
                - /url: /explore/prestataires
          - region "Liste des événements" [ref=e65]:
            - heading "12 sur 13 événements" [level=2] [ref=e67]
            - list [ref=e68]:
              - listitem [ref=e69]:
                - article [ref=e70]:
                  - generic [ref=e71]:
                    - generic: En cours
                    - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=e72] [cursor=pointer]'
                  - generic [ref=e75]:
                    - paragraph [ref=e76]: Concerts & Musique
                    - heading [level=3] [ref=e77]:
                      - link "Nuit du Sabar — édition d’automne" [ref=e78] [cursor=pointer]:
                        - /url: /events/ea7e007f-f780-4aca-a89c-07d21d1505eb
                    - paragraph [ref=e79]:
                      - generic [ref=e82]: lun. 14 déc. · 13:30
                    - paragraph [ref=e83]: Commence dans 45 min
                    - paragraph [ref=e84]: Dakar
                    - paragraph [ref=e85]:
                      - generic [ref=e86]:
                        - generic [ref=e87]: Dès
                        - generic [ref=e88]: 5 000 F CFA
              - listitem [ref=e89]:
                - article [ref=e90]:
                  - generic [ref=e91]:
                    - generic: En cours
                    - 'button "Mettre en favori : Concert des Lumières de Gorée" [ref=e92] [cursor=pointer]'
                  - generic [ref=e95]:
                    - paragraph [ref=e96]: Concerts & Musique
                    - heading [level=3] [ref=e97]:
                      - link "Concert des Lumières de Gorée" [ref=e98] [cursor=pointer]:
                        - /url: /events/dd15304c-8c2b-48de-8482-86a3bafbec7e
                    - paragraph [ref=e99]:
                      - generic [ref=e102]: mar. 15 déc. · 08:45
                    - paragraph [ref=e103]: Commence dans 20 h 00 min
                    - paragraph [ref=e104]: Gorée
                    - paragraph [ref=e105]:
                      - generic [ref=e106]:
                        - generic [ref=e107]: Dès
                        - generic [ref=e108]: 6 000 F CFA
              - listitem [ref=e109]:
                - article [ref=e110]:
                  - generic [ref=e111]:
                    - generic: En cours
                    - 'button "Mettre en favori : Nuit du slam de Kaolack" [ref=e112] [cursor=pointer]'
                  - generic [ref=e115]:
                    - paragraph [ref=e116]: Concerts & Musique
                    - heading [level=3] [ref=e117]:
                      - link "Nuit du slam de Kaolack" [ref=e118] [cursor=pointer]:
                        - /url: /events/a9b72a9a-45c4-47dd-a285-82b3cb4c0a88
                    - paragraph [ref=e119]:
                      - generic [ref=e122]: mar. 15 déc. · 21:00
                    - paragraph [ref=e123]: Commence dans 1 j 8 h
                    - paragraph [ref=e124]: Kaolack
                    - generic [ref=e125]: Dernières places
                    - paragraph [ref=e128]:
                      - generic [ref=e129]:
                        - generic [ref=e130]: Dès
                        - generic [ref=e131]: 3 000 F CFA
              - listitem [ref=e132]:
                - article [ref=e133]:
                  - generic [ref=e134]:
                    - generic: En cours
                    - 'button "Mettre en favori : Marché gourmand de la Petite-Côte" [ref=e135] [cursor=pointer]'
                  - generic [ref=e138]:
                    - paragraph [ref=e139]: Gastronomie & Tables
                    - heading [level=3] [ref=e140]:
                      - link "Marché gourmand de la Petite-Côte" [ref=e141] [cursor=pointer]:
                        - /url: /events/5cfa92b6-2fa9-4a0e-9e82-bd680a0a5976
                    - paragraph [ref=e142]:
                      - generic [ref=e145]: sam. 19 déc. · 10:00
                    - paragraph [ref=e146]: Commence dans 4 j 21 h
                    - paragraph [ref=e147]: Mbour
                    - paragraph [ref=e148]:
                      - generic [ref=e149]:
                        - generic [ref=e150]: Dès
                        - generic [ref=e151]: 1 000 F CFA
              - listitem [ref=e152]:
                - article [ref=e153]:
                  - generic [ref=e154]:
                    - generic: En cours
                    - 'button "Mettre en favori : Carte B arrêt de vente 0a138edd" [ref=e155] [cursor=pointer]'
                  - generic [ref=e158]:
                    - paragraph [ref=e159]: Concerts & Musique
                    - heading [level=3] [ref=e160]:
                      - link "Carte B arrêt de vente 0a138edd" [ref=e161] [cursor=pointer]:
                        - /url: /events/d219dac1-52f2-432c-8392-999e50d77297
                    - paragraph [ref=e162]:
                      - generic [ref=e165]: dim. 20 déc. · 20:00
                    - paragraph [ref=e166]: Commence dans 6 j 7 h
                    - paragraph [ref=e167]: Dakar
                    - paragraph [ref=e168]:
                      - generic [ref=e169]:
                        - generic [ref=e170]: Billetterie
                        - generic [ref=e171]: Bientôt en vente
              - listitem [ref=e172]:
                - article [ref=e173]:
                  - generic [ref=e174]:
                    - generic: En cours
                    - 'button "Mettre en favori : Dîner-spectacle au bord du Saloum" [ref=e175] [cursor=pointer]'
                  - generic [ref=e178]:
                    - paragraph [ref=e179]: Salles & Réceptions
                    - heading [level=3] [ref=e180]:
                      - link "Dîner-spectacle au bord du Saloum" [ref=e181] [cursor=pointer]:
                        - /url: /events/f16fd05d-523d-47fb-ba61-70ce75347c0b
                    - paragraph [ref=e182]:
                      - generic [ref=e185]: mar. 22 déc. · 20:00
                    - paragraph [ref=e186]: Foundiougne
                    - paragraph [ref=e187]:
                      - generic [ref=e188]:
                        - generic [ref=e189]: Dès
                        - generic [ref=e190]: 25 000 F CFA
              - listitem [ref=e191]:
                - article [ref=e192]:
                  - generic [ref=e193]:
                    - generic: En cours
                    - 'button "Mettre en favori : Festival Jazz sur le Fleuve" [ref=e194] [cursor=pointer]'
                  - generic [ref=e197]:
                    - paragraph [ref=e198]: Festivals
                    - heading [level=3] [ref=e199]:
                      - link "Festival Jazz sur le Fleuve" [ref=e200] [cursor=pointer]:
                        - /url: /events/17b4394f-ce3d-4b9f-a654-07f720705313
                    - paragraph [ref=e201]:
                      - generic [ref=e204]: sam. 26 déc. · 18:00
                    - paragraph [ref=e205]: Saint-Louis
                    - paragraph [ref=e206]:
                      - generic [ref=e207]:
                        - generic [ref=e208]: Dès
                        - generic [ref=e209]: 7 500 F CFA
              - listitem [ref=e210]:
                - article [ref=e211]:
                  - generic [ref=e212]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée Kora & Lumières" [ref=e213] [cursor=pointer]'
                  - generic [ref=e216]:
                    - paragraph [ref=e217]: Concerts & Musique
                    - heading [level=3] [ref=e218]:
                      - link "Soirée Kora & Lumières" [ref=e219] [cursor=pointer]:
                        - /url: /events/97947702-560e-4fca-8b41-c7059414f097
                    - paragraph [ref=e220]:
                      - generic [ref=e223]: jeu. 31 déc. · 20:30
                    - paragraph [ref=e224]: Dakar
                    - paragraph [ref=e225]:
                      - generic [ref=e226]:
                        - generic [ref=e227]: Dès
                        - generic [ref=e228]: 6 000 F CFA
              - listitem [ref=e229]:
                - article [ref=e230]:
                  - generic [ref=e231]:
                    - generic: En cours
                    - 'button "Mettre en favori : TEST Spectacle B (publié, à venir)" [ref=e232] [cursor=pointer]'
                  - generic [ref=e235]:
                    - paragraph [ref=e236]: Concerts & Musique
                    - heading [level=3] [ref=e237]:
                      - link "TEST Spectacle B (publié, à venir)" [ref=e238] [cursor=pointer]:
                        - /url: /events/5eb1bee6-2840-4bd9-8bfa-b2403ac0fdd9
                    - paragraph [ref=e239]:
                      - generic [ref=e242]: dim. 3 janv. · 20:00
                    - paragraph [ref=e243]: Dakar
                    - paragraph [ref=e244]:
                      - generic [ref=e245]:
                        - generic [ref=e246]: Dès
                        - generic [ref=e247]: 4 000 F CFA
              - listitem [ref=e248]:
                - article [ref=e249]:
                  - generic [ref=e250]:
                    - generic: En cours
                    - 'button "Mettre en favori : Gala des entrepreneurs du Saloum" [ref=e251] [cursor=pointer]'
                  - generic [ref=e254]:
                    - paragraph [ref=e255]: Salles & Réceptions
                    - heading [level=3] [ref=e256]:
                      - link "Gala des entrepreneurs du Saloum" [ref=e257] [cursor=pointer]:
                        - /url: /events/dc08bdcb-bd9b-430d-9a4d-fdb6a47cdc76
                    - paragraph [ref=e258]:
                      - generic [ref=e261]: lun. 4 janv. · 19:30
                    - paragraph [ref=e262]: Kaolack
                    - paragraph [ref=e263]:
                      - generic [ref=e264]:
                        - generic [ref=e265]: Dès
                        - generic [ref=e266]: 10 000 F CFA
              - listitem [ref=e267]:
                - article [ref=e268]:
                  - generic [ref=e269]:
                    - generic: En cours
                    - 'button "Mettre en favori : Festival des rythmes de Casamance" [ref=e270] [cursor=pointer]'
                  - generic [ref=e273]:
                    - paragraph [ref=e274]: Festivals
                    - heading [level=3] [ref=e275]:
                      - link "Festival des rythmes de Casamance" [ref=e276] [cursor=pointer]:
                        - /url: /events/f8e4ce9a-0d76-49c3-8e68-a90ce3dfd357
                    - paragraph [ref=e277]:
                      - generic [ref=e280]: sam. 9 janv. · 17:00
                    - paragraph [ref=e281]: Ziguinchor
                    - paragraph [ref=e282]:
                      - generic [ref=e283]:
                        - generic [ref=e284]: Dès
                        - generic [ref=e285]: 5 000 F CFA
              - listitem [ref=e286]:
                - article [ref=e287]:
                  - generic [ref=e288]:
                    - generic: En cours
                    - 'button "Mettre en favori : Carnaval des enfants de Saly" [ref=e289] [cursor=pointer]'
                  - generic [ref=e292]:
                    - paragraph [ref=e293]: Festivals
                    - heading [level=3] [ref=e294]:
                      - link "Carnaval des enfants de Saly" [ref=e295] [cursor=pointer]:
                        - /url: /events/ebc6f210-5ad2-4019-84fa-ee38ee4040bf
                    - paragraph [ref=e296]:
                      - generic [ref=e299]: mer. 13 janv. · 15:00
                    - paragraph [ref=e300]: Saly
                    - paragraph [ref=e301]:
                      - generic [ref=e302]:
                        - generic [ref=e303]: Dès
                        - generic [ref=e304]: 2 000 F CFA
            - link "Voir plus d’événements" [ref=e306] [cursor=pointer]:
              - /url: /explore?page=2
          - button "Carte" [ref=e308] [cursor=pointer]
    - navigation "Navigation rapide":
      - generic [ref=e311]:
        - link "Accueil" [ref=e312] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e317] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e322] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e326] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e330] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e336]:
    - heading "Pied de page" [level=2] [ref=e337]
    - generic [ref=e338]:
      - generic [ref=e339]:
        - paragraph [ref=e340]: Event Village
        - paragraph [ref=e341]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e342]:
        - paragraph [ref=e343]: Sortir
        - list [ref=e344]:
          - listitem [ref=e345]:
            - link "Explorer les événements" [ref=e346] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e347]:
            - link "Aujourd’hui" [ref=e348] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e349]:
            - link "Ce week-end" [ref=e350] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e351]:
            - link "Événements gratuits" [ref=e352] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e353]:
        - paragraph [ref=e354]: Services
        - list [ref=e355]:
          - listitem [ref=e356]:
            - link "Billetterie" [ref=e357] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e358]:
            - link "Salles de fête" [ref=e359] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e360]:
            - link "Restaurants et tables" [ref=e361] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e362]:
        - paragraph [ref=e363]: Mon compte
        - list [ref=e364]:
          - listitem [ref=e365]:
            - link "Mes billets" [ref=e366] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e367]:
            - link "Mes commandes" [ref=e368] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e369]:
            - link "Notifications" [ref=e370] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e371]:
            - link "Mon profil" [ref=e372] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e373]:
        - paragraph [ref=e374]: Professionnels
        - list [ref=e375]:
          - listitem [ref=e376]:
            - link "Vendre mes billets" [ref=e377] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e378]:
            - link "Proposer ma salle ou mon restaurant" [ref=e379] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e380]:
        - paragraph [ref=e381]: Event Village
        - list [ref=e382]:
          - listitem [ref=e383]:
            - link "Aide et contact" [ref=e384] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e385]:
            - link "Conditions générales" [ref=e386] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e387]:
            - link "Confidentialité" [ref=e388] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e389]:
            - link "Mentions légales" [ref=e390] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e391]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e392]
```

# Test source

```ts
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
> 208 |             await page.getByRole('tab', { name: 'Carte' }).click();
      |                                                            ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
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
  270 |                 await settle(page);
  271 |                 await scrollToTop(page, VIEWS);
  272 |                 await shot(page, 'calendrier', w, theme.key);
  273 |                 await day.click();
  274 |                 const sheet = page.getByRole('dialog');
  275 |                 await expect(sheet.getByRole('link', { name: /Acheter/ }).first()).toBeVisible();
  276 |                 await shot(page, 'calendrier-jour', w, theme.key);
  277 |                 await page.keyboard.press('Escape');
  278 |             }
  279 |         });
  280 | 
  281 |         test('aperçu de la carte sur l’accueil (360 et 1 440 px)', async ({ page }) => {
  282 |             test.setTimeout(150_000);
  283 |             for (const w of [360, 1440] as const) {
  284 |                 await page.setViewportSize({ width: w, height: w === 360 ? 780 : 900 });
  285 |                 const tiles = watchTiles(page);
  286 |                 await page.goto('/', { waitUntil: 'load' });
  287 |                 await settle(page);
  288 |                 expect(tiles, 'accueil : aucune tuile avant que l’aperçu soit visible').toEqual([]);
  289 |                 const heading = page.getByRole('heading', { name: 'Partout au Sénégal' });
  290 |                 await heading.scrollIntoViewIfNeeded({ timeout: 30_000 });
  291 |                 await expect(page.getByRole('region', { name: 'Aperçu de la carte des événements' })).toBeVisible({ timeout: 30_000 });
  292 |                 await settle(page);
  293 |                 await scrollToTop(page, 'section[aria-labelledby="senegal-titre"]');
  294 |                 await shot(page, 'accueil-apercu', w, theme.key);
  295 |                 await expect(page.getByRole('link', { name: 'Ouvrir la carte' })).toHaveAttribute('href', '/explore?vue=carte');
  296 |             }
  297 |         });
  298 |     });
  299 | }
  300 | 
```
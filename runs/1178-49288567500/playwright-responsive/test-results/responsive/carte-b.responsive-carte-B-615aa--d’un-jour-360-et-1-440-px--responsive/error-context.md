# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: carte-b.responsive.spec.ts >> carte B · captures · clair >> Calendrier et feuille d’un jour (360 et 1 440 px)
- Location: e2e/carte-b.responsive.spec.ts:263:13

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('button', { name: /^(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) \d{1,2} \S+, \d+ événements?$/ }).first()
Expected: visible
Timeout: 30000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('button', { name: /^(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) \d{1,2} \S+, \d+ événements?$/ }).first() with timeout 30000ms
  - waiting for getByRole('button', { name: /^(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) \d{1,2} \S+, \d+ événements?$/ }).first()

```

```yaml
- banner:
  - button "Ouvrir le menu"
  - link "Event Village, accueil":
    - /url: /
  - button "Notifications"
  - 'button "Mode d''affichage : passer en mode sombre"'
  - link "Se connecter":
    - /url: /login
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
          - paragraph: Commence dans 44 min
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
          - paragraph: Commence dans 19 h 59 min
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
- navigation "Navigation rapide":
  - link "Accueil":
    - /url: /
  - link "Explorer":
    - /url: /explore
  - link "Billets":
    - /url: /tickets
  - link "Favoris":
    - /url: /profile/favoris
  - link "Portefeuille":
    - /url: /wallet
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
> 269 |                 await expect(day).toBeVisible({ timeout: 30_000 });
      |                                   ^ Error: expect(locator).toBeVisible() failed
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
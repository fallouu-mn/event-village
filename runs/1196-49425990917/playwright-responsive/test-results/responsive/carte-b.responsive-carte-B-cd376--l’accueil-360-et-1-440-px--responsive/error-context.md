# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: carte-b.responsive.spec.ts >> carte B · captures · sombre >> aperçu de la carte sur l’accueil (360 et 1 440 px)
- Location: e2e/carte-b.responsive.spec.ts:281:13

# Error details

```
TimeoutError: locator.scrollIntoViewIfNeeded: Timeout 30000ms exceeded.
Call log:
  - waiting for getByRole('heading', { name: 'Partout au Sénégal' })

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
          - 'button "Ville : Sénégal" [ref=e13] [cursor=pointer]':
            - generic [ref=e14]:
              - text: "Ville :"
              - generic [ref=e15]: Sénégal
            - generic [aria-hidden] [ref=e19]: Sénégal
          - 'button "Ville : Sénégal" [ref=e23] [cursor=pointer]':
            - generic [ref=e24]:
              - text: "Ville :"
              - generic [ref=e25]: Sénégal
            - generic [aria-hidden] [ref=e29]: Sénégal
        - generic [ref=e32]:
          - button "Rechercher" [ref=e33] [cursor=pointer]
          - button "Notifications" [ref=e38] [cursor=pointer]
          - link "Se connecter" [ref=e42] [cursor=pointer]:
            - /url: /login
      - main [ref=e46]:
        - generic [ref=e48]:
          - navigation "Portes d’entrée" [ref=e49]:
            - list [ref=e50]:
              - listitem [ref=e51]:
                - link "Événements Concerts, festivals, soirées" [ref=e52] [cursor=pointer]:
                  - /url: /explore
                  - generic [ref=e53]:
                    - generic [ref=e54]: Événements
                    - generic [ref=e55]: Concerts, festivals, soirées
          - region [ref=e56]:
            - heading "Catégories" [level=2] [ref=e57]
            - list [ref=e58]:
              - listitem [ref=e59]:
                - link "Concerts & Musique 7 sorties" [ref=e60] [cursor=pointer]:
                  - /url: /explore?categorie=CONCERT
                  - generic [ref=e61]:
                    - generic [ref=e62]: Concerts & Musique
                    - generic [ref=e63]: 7 sorties
              - listitem [ref=e64]:
                - link "Festivals 3 sorties" [ref=e65] [cursor=pointer]:
                  - /url: /explore?categorie=FESTIVAL
                  - generic [ref=e66]:
                    - generic [ref=e67]: Festivals
                    - generic [ref=e68]: 3 sorties
              - listitem [ref=e69]:
                - link "Gastronomie & Tables 1 sortie" [ref=e70] [cursor=pointer]:
                  - /url: /explore?categorie=FOOD
                  - generic [ref=e71]:
                    - generic [ref=e72]: Gastronomie & Tables
                    - generic [ref=e73]: 1 sortie
              - listitem [ref=e74]:
                - link "Salles & Réceptions 2 sorties" [ref=e75] [cursor=pointer]:
                  - /url: /explore?categorie=SALLE
                  - generic [ref=e76]:
                    - generic [ref=e77]: Salles & Réceptions
                    - generic [ref=e78]: 2 sorties
          - link "Tout explorer" [ref=e80] [cursor=pointer]:
            - /url: /explore
          - region [ref=e85]:
            - heading "Comment ça marche" [level=2] [ref=e86]
            - list [ref=e88]:
              - listitem [ref=e89]:
                - paragraph [ref=e94]:
                  - generic [ref=e95]: "Étape 1 :"
                  - text: Choisissez votre événement et vos billets
              - listitem [ref=e96]:
                - paragraph [ref=e100]:
                  - generic [ref=e101]: "Étape 2 :"
                  - text: Payez par Wave ou Orange Money
              - listitem [ref=e102]:
                - paragraph [ref=e110]:
                  - generic [ref=e111]: "Étape 3 :"
                  - text: Présentez votre QR à l’entrée (dans Mes billets)
          - generic [ref=e112]:
            - region [ref=e113]:
              - generic [ref=e115]:
                - paragraph [ref=e116]: Organisateurs
                - heading "Vous organisez un événement ?" [level=2] [ref=e117]
                - paragraph [ref=e118]: Vendez vos billets avec Event Village.
                - list [ref=e119]:
                  - listitem [ref=e120]:
                    - generic [ref=e124]: "Publiez vos événements : notre équipe les vérifie avant leur mise en ligne"
                  - listitem [ref=e125]:
                    - generic [ref=e129]: Vendez en ligne et au guichet, contrôlez les entrées avec votre équipe
                  - listitem [ref=e130]:
                    - generic [ref=e134]: Retirez vos recettes sur Wave ou Orange Money dès qu’elles sont disponibles
                - link "Vendre mes billets" [ref=e136] [cursor=pointer]:
                  - /url: /partner/register
            - region [ref=e141]:
              - generic [ref=e148]:
                - heading "Parrainez vos amis" [level=2] [ref=e149]
                - paragraph [ref=e150]:
                  - text: "Partagez votre lien : vous recevez"
                  - strong [ref=e151]: 5 %
                  - text: de ce que gagne Event Village sur chaque achat en ligne de vos filleuls, pendant
                  - strong [ref=e152]: 12 mois
                  - text: ", et"
                  - strong [ref=e153]: 2 %
                  - text: sur ceux des personnes qu’ils invitent.
              - link "Obtenir mon lien" [ref=e155] [cursor=pointer]:
                - /url: /wallet
    - navigation "Navigation rapide":
      - generic [ref=e160]:
        - link "Accueil" [ref=e161] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e166] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e171] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e175] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e179] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e185]:
    - heading "Pied de page" [level=2] [ref=e186]
    - generic [ref=e187]:
      - generic [ref=e188]:
        - paragraph [ref=e189]: Event Village
        - paragraph [ref=e190]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e191]:
        - paragraph [ref=e192]: Sortir
        - list [ref=e193]:
          - listitem [ref=e194]:
            - link "Explorer les événements" [ref=e195] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e196]:
            - link "Aujourd’hui" [ref=e197] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e198]:
            - link "Ce week-end" [ref=e199] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e200]:
            - link "Événements gratuits" [ref=e201] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e202]:
        - paragraph [ref=e203]: Services
        - list [ref=e204]:
          - listitem [ref=e205]:
            - link "Billetterie" [ref=e206] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e207]:
            - link "Salles de fête" [ref=e208] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e209]:
            - link "Restaurants et tables" [ref=e210] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e211]:
        - paragraph [ref=e212]: Mon compte
        - list [ref=e213]:
          - listitem [ref=e214]:
            - link "Mes billets" [ref=e215] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e216]:
            - link "Mes commandes" [ref=e217] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e218]:
            - link "Notifications" [ref=e219] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e220]:
            - link "Mon profil" [ref=e221] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e222]:
        - paragraph [ref=e223]: Professionnels
        - list [ref=e224]:
          - listitem [ref=e225]:
            - link "Vendre mes billets" [ref=e226] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e227]:
            - link "Proposer ma salle ou mon restaurant" [ref=e228] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e229]:
        - paragraph [ref=e230]: Event Village
        - list [ref=e231]:
          - listitem [ref=e232]:
            - link "Aide et contact" [ref=e233] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e234]:
            - link "Conditions générales" [ref=e235] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e236]:
            - link "Confidentialité" [ref=e237] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e238]:
            - link "Mentions légales" [ref=e239] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e240]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e241]
```

# Test source

```ts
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
> 290 |                 await heading.scrollIntoViewIfNeeded({ timeout: 30_000 });
      |                               ^ TimeoutError: locator.scrollIntoViewIfNeeded: Timeout 30000ms exceeded.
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
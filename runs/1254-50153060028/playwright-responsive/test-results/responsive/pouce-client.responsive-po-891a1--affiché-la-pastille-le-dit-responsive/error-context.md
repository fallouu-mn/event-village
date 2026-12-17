# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pouce-client.responsive.spec.ts >> pouce client · clair · client >> Mes billets — un billet attend d’être accepté : la page reste sur « À venir », le QR reste affiché, la pastille le dit
- Location: e2e/pouce-client.responsive.spec.ts:115:13

# Error details

```
Error: pastille lue avec ses mots

expect(locator).toBeVisible() failed

Locator: getByRole('tab', { name: /^billets reçus, \d+ à accepter$/i })
Expected: visible
Timeout: 30000ms
Error: element(s) not found

Call log:
  - pastille lue avec ses mots getByRole('tab', { name: /^billets reçus, \d+ à accepter$/i }) with timeout 30000ms
  - waiting for getByRole('tab', { name: /^billets reçus, \d+ à accepter$/i })

```

```yaml
- banner:
  - button "Ouvrir le menu"
  - link "Event Village, accueil":
    - /url: /
    - text: Event Village
  - button "Ouvrir la recherche"
  - 'button "Mode d''affichage : passer en mode sombre"'
  - button "Notifications, 13 non lues"
  - link "Mon profil (Fatou Mbaye)":
    - /url: /profile
- main:
  - heading "Mes billets" [level=1]
  - paragraph: "Présentez le QR à l’entrée : il se renouvelle tout seul."
  - link "Mes billets sans réseau":
    - /url: /billet/hors-ligne
  - button "Comment marche le transfert ?"
  - link "Réserver un billet":
    - /url: /explore
  - tablist "Filtrer mes billets":
    - tab "À venir , 3" [selected]
    - tab "Passés"
    - tab "Billets reçus , 1 à accepter"
  - status: 1 billet reçu à accepter dans l’onglet « Billets reçus ».
  - tabpanel "À venir , 3":
    - region "Billets à venir":
      - paragraph: Billet 1 sur 3
      - button "Billet précédent" [disabled]
      - button "Billet suivant"
      - 'list "Billets à venir : glissez ou utilisez les flèches pour passer d’un billet à l’autre"':
        - listitem:
          - article "Billet pour Nuit du Sabar — édition d’automne":
            - paragraph: "Catégorie : Standard"
            - heading "Nuit du Sabar — édition d’automne" [level=2]
            - paragraph: Baobab Scène
            - text: Valable Dans 31 min
            - term: Date
            - definition: 17 DÉC 2026
            - term: Heure d’accès
            - definition: 21:30
            - term: Lieu
            - definition: Esplanade de la Corniche Ouest
            - term: Prix
            - definition: 5 000 F CFA
            - term: Frais de service
            - definition: 250 F CFA
            - link "Reçu":
              - /url: /recu/2e793a84-22d7-4d78-96e1-c8bc295afdc0
            - button "Agrandir le QR code en plein écran":
              - img "QR d’entrée dynamique"
            - paragraph: "Numéro du billet : TCK-20261217-F96F7E5313"
            - paragraph: Touchez le QR pour l’agrandir.
            - text: Code renouvelé toutes les 20 s Nouveau code dans 12 secondes
            - paragraph: Une capture d’écran n’est pas acceptée au contrôle.
            - paragraph: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
            - status: Ouvrez ce billet avec du réseau avant d’arriver
            - paragraph: Billet authentique, émis par Event Village
            - button "Transférer"
            - 'button "Plus : billet TCK-20261217-F96F7E5313"'
        - listitem:
          - article "Billet pour Concert des Lumières de Gorée":
            - 'button "Catégorie : Entrée Concert des Lumières de Gorée 18 DÉC 2026 · 16:45 · Place du Gouvernement Numéro du billet : TCK-20261217-3290BABB7A Afficher le billet"'
        - listitem:
          - article "Billet pour Festival Jazz sur le Fleuve":
            - 'button "Catégorie : Pass soirée Festival Jazz sur le Fleuve 29 DÉC 2026 · 18:00 · Quai des Pêcheurs Numéro du billet : TCK-20261217-38492E6163 Afficher le billet"'
  - status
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
  - navigation "Aide":
    - list:
      - listitem:
        - link "Aide":
          - /url: /aide
      - listitem:
        - link "Conditions":
          - /url: /conditions
      - listitem:
        - link "Confidentialité":
          - /url: /confidentialite
      - listitem:
        - link "Mentions légales":
          - /url: /mentions-legales
  - paragraph: © Event Village 2026
- alert
```

# Test source

```ts
  26  | 
  27  | async function settle(page: Page): Promise<void> {
  28  |     await page.evaluate(() => document.fonts.ready.then(() => true));
  29  |     await page.waitForTimeout(400); // fin des entrées (300 ms au plus)
  30  | }
  31  | 
  32  | async function shot(page: Page, name: string, width: number, theme: ThemeKey): Promise<void> {
  33  |     await settle(page);
  34  |     fs.mkdirSync(SHOTS, { recursive: true });
  35  |     await page.screenshot({ path: path.join(SHOTS, `pouce-client-${name}__${width}__${theme}.jpg`), type: 'jpeg', quality: 80, caret: 'hide', scale: 'css' });
  36  | }
  37  | 
  38  | async function noBlocking(page: Page, width: number, what: string): Promise<void> {
  39  |     const r = await runResponsiveChecks(page, { width, phone: width <= 390 });
  40  |     expect(r.blocking, `${what} (${width} px) : défauts bloquants\n${r.blocking.join('\n')}`).toEqual([]);
  41  | }
  42  | 
  43  | /** Action dans la moitié basse de l'écran, sans défiler, 48 px et plus. */
  44  | async function expectThumb(page: Page, action: Locator, what: string): Promise<void> {
  45  |     await expect(action, `${what} : affichée`).toBeVisible({ timeout: 30_000 });
  46  |     await settle(page);
  47  |     const b = await action.boundingBox();
  48  |     const height = page.viewportSize()?.height ?? 0;
  49  |     expect(b, `${what} : a une place à l'écran`).not.toBeNull();
  50  |     if (!b) return;
  51  |     expect(b.y, `${what} : moitié basse de l'écran`).toBeGreaterThanOrEqual(height / 2);
  52  |     expect(b.y + b.height, `${what} : visible sans défiler`).toBeLessThanOrEqual(height);
  53  |     expect(b.height, `${what} : 48 px et plus`).toBeGreaterThanOrEqual(48);
  54  | }
  55  | 
  56  | /** Barre fixe du téléphone : seule en bas, entière à 320 px, et la page se lit jusqu'au bout au-dessus d'elle. */
  57  | async function expectBar(page: Page, bar: Locator, what: string): Promise<void> {
  58  |     await expectThumb(page, bar.locator('a, button').filter({ visible: true }).last(), what);
  59  |     await expect(page.getByRole('navigation', { name: 'Navigation rapide' }), `${what} : une seule barre en bas`).toBeHidden();
  60  |     await page.setViewportSize({ width: 320, height: 640 });
  61  |     await settle(page);
  62  |     const edges = await bar.locator('a, button').evaluateAll((els) => els.map((e) => e.getBoundingClientRect()).filter((r) => r.width > 0).map((r) => [r.left, r.right]));
  63  |     for (const [left, right] of edges) {
  64  |         expect(left, `${what} : bord gauche à 320 px`).toBeGreaterThanOrEqual(15);
  65  |         expect(right, `${what} : bord droit à 320 px`).toBeLessThanOrEqual(305);
  66  |     }
  67  |     await page.setViewportSize(PHONE);
  68  |     await expectEndReadable(page, bar, what);
  69  | }
  70  | 
  71  | for (const theme of THEMES) {
  72  |     test.describe(`pouce client · ${theme.key} · client`, () => {
  73  |         test.use({ colorScheme: theme.colorScheme, evTheme: theme.key, evRole: 'client' });
  74  | 
  75  |         test('points 1 et 2 — Mes billets : QR d’abord, « Transférer » et « Plus » ; « À venir » et « Passés »', async ({ page, servicesLock }) => {
  76  |             test.setTimeout(180_000);
  77  |             await servicesLock.enter('autres');
  78  |             for (const size of SIZES) {
  79  |                 await page.setViewportSize(size);
  80  |                 await page.goto('/tickets');
  81  |                 const card = page.getByRole('article', { name: /^Billet pour / }).first();
  82  |                 const transfer = card.getByRole('button', { name: /^transférer$/i });
  83  |                 await expect(transfer).toBeVisible({ timeout: 30_000 });
  84  |                 // Le QR est dans le bouton « Agrandir » : c'est lui qu'un lecteur d'écran (et ce test) nomme
  85  |                 const code = card.getByRole('button', { name: /^agrandir le qr/i });
  86  |                 await expect(code, 'QR affiché').toBeVisible({ timeout: 30_000 });
  87  |                 const [qr, button] = [await code.boundingBox(), await transfer.boundingBox()];
  88  |                 expect(qr && button && qr.y < button.y, 'le QR reste avant les actions').toBeTruthy();
  89  |                 expect(button?.height ?? 0, '« Transférer » : 48 px et plus').toBeGreaterThanOrEqual(48);
  90  |                 // Sous le QR : deux boutons, pas sept
  91  |                 await expect(card.getByRole('button', { name: /agenda|whatsapp|pdf|partager/i }).filter({ visible: true }), 'les autres actions sont rangées').toHaveCount(0);
  92  |                 const sheet = await openMore(page, { within: card });
  93  |                 for (const row of [/whatsapp/i, /^partager le lien/i, /^télécharger le billet en pdf/i, /^ajouter à mon agenda/i, /^ajouter à google agenda/i, /^comment marche le transfert/i]) {
  94  |                     await expect(moreRow(sheet, row)).toBeVisible();
  95  |                 }
  96  |                 await noBlocking(page, size.width, 'billet, « Plus » ouvert');
  97  |                 await shot(page, 'billet-plus', size.width, theme.key);
  98  |                 await page.keyboard.press('Escape');
  99  |                 await expect(sheet).toBeHidden();
  100 | 
  101 |                 const tabs = page.getByRole('tab');
  102 |                 await expect(tabs.nth(0)).toHaveText(/^À venir/);
  103 |                 await expect(tabs.nth(1)).toHaveText(/^Passés/);
  104 |                 await expect(page.getByRole('tab', { name: /^(tous|historique)/i })).toHaveCount(0);
  105 |                 await tabs.nth(1).click();
  106 |                 await expect(page).toHaveURL(/tab=historique/);
  107 |                 await expect(page.getByRole('article', { name: /^Billet pour / }).first()).toBeVisible();
  108 |                 await shot(page, 'billets-passes', size.width, theme.key);
  109 |             }
  110 |             // L'ancienne adresse « Tous », dans des messages déjà envoyés, ouvre « À venir »
  111 |             await page.goto('/tickets?tab=tous');
  112 |             await expect(page.getByRole('tab', { name: /^à venir/i }), 'ancienne adresse « Tous »').toHaveAttribute('aria-selected', 'true');
  113 |         });
  114 | 
  115 |         test('Mes billets — un billet attend d’être accepté : la page reste sur « À venir », le QR reste affiché, la pastille le dit', async ({ page, servicesLock }) => {
  116 |             test.setTimeout(120_000);
  117 |             await servicesLock.enter('autres');
  118 |             for (const size of SIZES) {
  119 |                 await page.setViewportSize(size);
  120 |                 await page.goto('/tickets');
  121 |                 const upcoming = page.getByRole('tab', { name: /^à venir/i });
  122 |                 const received = page.getByRole('tab', { name: /^billets reçus, \d+ à accepter$/i });
  123 |                 const code = page.getByRole('article', { name: /^Billet pour / }).first().getByRole('button', { name: /^agrandir le qr/i });
  124 |                 await expect(code, 'QR affiché').toBeVisible({ timeout: 30_000 });
  125 |                 // La réponse « un billet attend » est arrivée : c'est là que la page changeait d'onglet
> 126 |                 await expect(received, 'pastille lue avec ses mots').toBeVisible({ timeout: 30_000 });
      |                                                                      ^ Error: pastille lue avec ses mots
  127 |                 await expect(page.locator('[data-ev-recus-annonce]'), 'annonce aux lecteurs d’écran').toHaveText(/^\d+ billets? reçus? à accepter dans l’onglet « Billets reçus »\.$/);
  128 |                 await page.waitForTimeout(2_000);
  129 |                 await expect(upcoming, 'onglet inchangé').toHaveAttribute('aria-selected', 'true');
  130 |                 await expect(received).toHaveAttribute('aria-selected', 'false');
  131 |                 await expect(code, 'le QR reste affiché').toBeVisible();
  132 |                 expect(new URL(page.url()).searchParams.get('tab'), 'adresse inchangée').toBeNull();
  133 |                 await noBlocking(page, size.width, 'mes billets, un billet attend');
  134 |                 await shot(page, 'billet-en-attente', size.width, theme.key);
  135 |                 // Pastille entière et non cachée, jusqu'au plus petit téléphone (la flèche de défilement couvre 32 px à droite)
  136 |                 if (size === PHONE) {
  137 |                     for (const width of [390, 360, 320]) {
  138 |                         await page.setViewportSize({ width, height: 740 });
  139 |                         await settle(page);
  140 |                         const badge = await received.locator('[data-ev-attente]').boundingBox();
  141 |                         expect(badge, `pastille à ${width} px`).not.toBeNull();
  142 |                         expect((badge?.x ?? width) + (badge?.width ?? 0), `pastille entière à ${width} px`).toBeLessThanOrEqual(width - 32);
  143 |                     }
  144 |                     await page.setViewportSize(size);
  145 |                 }
  146 |                 // Toucher l'onglet mène au billet, et l'annonce se tait
  147 |                 await received.click();
  148 |                 await expect(received).toHaveAttribute('aria-selected', 'true');
  149 |                 await expect(page.getByRole('button', { name: /^accepter le billet$/i }).first()).toBeVisible();
  150 |                 await expect(page.locator('[data-ev-recus-annonce]')).toHaveText('');
  151 |             }
  152 |         });
  153 | 
  154 |         test('point 3 — salles et tables : recherche d’Explorer, filtres dans une feuille, nombre sur le bouton', async ({ page, servicesLock }) => {
  155 |             test.setTimeout(240_000);
  156 |             await servicesLock.enter('services');
  157 |             await keepHomeOutOfServicesWindow(page);
  158 |             const ids = readDemoIds();
  159 |             for (const size of SIZES) {
  160 |                 await page.setViewportSize(size);
  161 | 
  162 |                 await page.goto('/halls');
  163 |                 await expect(page.getByRole('heading', { level: 3, name: ids.halls.validee.name, exact: true })).toBeVisible({ timeout: 30_000 });
  164 |                 const filters = page.getByRole('button', { name: /^filtres/i });
  165 |                 await expect(filters).toHaveAccessibleName(/^filtres$/i);
  166 |                 // Le premier résultat se voit sans défiler (avant : six champs au-dessus)
  167 |                 await expect(page.getByRole('link').filter({ has: page.getByRole('heading', { level: 3 }) }).first().or(page.getByRole('heading', { level: 3 }).first()).first()).toBeInViewport();
  168 |                 await filters.click();
  169 |                 let sheet = page.getByRole('dialog', { name: 'Filtres' });
  170 |                 await expect(sheet).toBeVisible();
  171 |                 await sheet.getByLabel(/^nombre d’invités/i).fill('1');
  172 |                 await noBlocking(page, size.width, 'salles, filtres ouverts');
  173 |                 await shot(page, 'salles-filtres', size.width, theme.key);
  174 |                 if (size === PHONE) await expectThumb(page, sheet.getByRole('button', { name: /^voir les résultats$/i }), 'Voir les résultats');
  175 |                 await sheet.getByRole('button', { name: /^voir les résultats$/i }).click();
  176 |                 await expect(sheet).toBeHidden();
  177 |                 await expect(filters).toHaveAccessibleName(/^filtres\s*1 actif$/i, { timeout: 30_000 });
  178 |                 await expect(page.getByRole('heading', { level: 3, name: ids.halls.validee.name, exact: true })).toBeVisible();
  179 |                 // Frappe : la liste suit sans bouton « Rechercher », le filtre est gardé
  180 |                 await page.getByRole('searchbox').or(page.getByRole('textbox', { name: /nom de la salle/i })).first().fill('zzzz-introuvable');
  181 |                 await expect(page.getByRole('heading', { level: 3, name: ids.halls.validee.name, exact: true })).toBeHidden({ timeout: 30_000 });
  182 |                 await expect(filters).toHaveAccessibleName(/1 actif$/i);
  183 |                 await filters.click();
  184 |                 sheet = page.getByRole('dialog', { name: 'Filtres' });
  185 |                 await sheet.getByRole('button', { name: /^tout effacer$/i }).click();
  186 |                 await expect(page).toHaveURL(/\/halls$/, { timeout: 30_000 });
  187 |                 await expect(filters).toHaveAccessibleName(/^filtres$/i);
  188 |                 await expect(page.getByRole('heading', { level: 3, name: ids.halls.validee.name, exact: true })).toBeVisible({ timeout: 30_000 });
  189 |                 await shot(page, 'salles', size.width, theme.key);
  190 | 
  191 |                 await page.goto('/tables');
  192 |                 await expect(page.getByRole('heading', { level: 3, name: ids.tables.restaurant.name, exact: true })).toBeVisible({ timeout: 30_000 });
  193 |                 await shot(page, 'tables', size.width, theme.key);
  194 |                 // La puce du moment ouvre la même feuille, sur le jour
  195 |                 await page.getByRole('button', { name: /^aujourd’hui · \d+ personnes?$/i }).click();
  196 |                 sheet = page.getByRole('dialog', { name: 'Filtres' });
  197 |                 await expect(sheet).toBeVisible();
  198 |                 await sheet.getByLabel(/^personnes/i).fill('4');
  199 |                 await noBlocking(page, size.width, 'tables, filtres ouverts');
  200 |                 await shot(page, 'tables-filtres', size.width, theme.key);
  201 |                 await sheet.getByRole('button', { name: /^voir les résultats$/i }).click();
  202 |                 await expect(page.getByRole('button', { name: /· 4 personnes$/i })).toBeVisible({ timeout: 30_000 });
  203 |                 await expect(page.getByRole('button', { name: /^filtres\s*1 actif$/i })).toBeVisible();
  204 |             }
  205 |         });
  206 | 
  207 |         test('point 4 — réserver une salle, une table, payer ce qui reste : barre avec le montant et le bouton', async ({ page, servicesLock }) => {
  208 |             test.setTimeout(300_000);
  209 |             await servicesLock.enter('services');
  210 |             await keepHomeOutOfServicesWindow(page);
  211 |             const ids = readDemoIds();
  212 |             const pending = ids.tables.reservations.attentePaiement;
  213 |             for (const size of SIZES) {
  214 |                 await page.setViewportSize(size);
  215 | 
  216 |                 // Table : le bouton mène à l'heure tant qu'elle manque, puis réserve
  217 |                 await page.goto(`/tables/${ids.tables.restaurant.id}?date=${pending.date}&guests=4`);
  218 |                 const tableBar = page.getByRole('region', { name: 'Réservation de la table' });
  219 |                 await expect(page.getByRole('heading', { level: 2, name: /^réserver une table$/i })).toBeVisible({ timeout: 30_000 });
  220 |                 if (size === PHONE) {
  221 |                     await expectBar(page, tableBar, 'réserver une table, sans heure');
  222 |                     await tableBar.getByRole('button', { name: /^choisir l’heure$/i }).click();
  223 |                     await expect(page.getByRole('heading', { level: 3, name: /à quelle heure \?$/i })).toBeInViewport();
  224 |                 }
  225 |                 await page.goto(`/tables/${ids.tables.restaurant.id}?date=${pending.date}&time=20%3A00&guests=4`);
  226 |                 await expect(page.getByText(/^total à payer$/i).first()).toBeVisible({ timeout: 30_000 });
```
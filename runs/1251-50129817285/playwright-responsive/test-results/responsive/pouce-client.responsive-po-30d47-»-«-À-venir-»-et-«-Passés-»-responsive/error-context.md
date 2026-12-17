# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pouce-client.responsive.spec.ts >> pouce client · clair · client >> points 1 et 2 — Mes billets : QR d’abord, « Transférer » et « Plus » ; « À venir » et « Passés »
- Location: e2e/pouce-client.responsive.spec.ts:75:13

# Error details

```
TimeoutError: locator.boundingBox: Timeout 15000ms exceeded.
Call log:
  - waiting for getByRole('article', { name: /^Billet pour / }).first().getByRole('img', { name: /QR/i }).first()

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - generic [ref=e6]:
            - button "Ouvrir le menu" [ref=e7] [cursor=pointer]
            - link "Event Village, accueil" [ref=e17] [cursor=pointer]:
              - /url: /
              - generic [ref=e18]: Event Village
          - generic [ref=e21]:
            - button "Ouvrir la recherche" [ref=e22] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode sombre" [ref=e27] [cursor=pointer]':
              - generic [ref=e28]: "Mode d'affichage :"
              - generic [ref=e29]: passer en mode sombre
            - button "Notifications, 13 non lues" [ref=e36] [cursor=pointer]:
              - generic [aria-hidden] [ref=e40]: "13"
            - link "Mon profil (Fatou Mbaye)" [ref=e41] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e42]: FM
      - main [ref=e44]:
        - generic [ref=e46]:
          - generic [ref=e48]:
            - generic [ref=e49]:
              - heading "Mes billets" [level=1] [ref=e50]
              - paragraph [ref=e51]: "Présentez le QR à l’entrée : il se renouvelle tout seul."
            - generic [ref=e52]:
              - link "Mes billets sans réseau" [ref=e53] [cursor=pointer]:
                - /url: /billet/hors-ligne
              - button "Comment marche le transfert ?" [ref=e61] [cursor=pointer]
              - link "Réserver un billet" [ref=e68] [cursor=pointer]:
                - /url: /explore
          - tablist "Filtrer mes billets" [ref=e75]:
            - tab "À venir , 3" [ref=e76] [cursor=pointer]:
              - generic [ref=e77]: À venir
              - generic [ref=e78]:
                - generic [ref=e79]: ","
                - text: "3"
            - tab "Passés , 3" [ref=e80] [cursor=pointer]:
              - generic [ref=e81]: Passés
              - generic [ref=e82]:
                - generic [ref=e83]: ","
                - text: "3"
            - tab "Billets reçus , 1" [selected] [ref=e84] [cursor=pointer]:
              - generic [ref=e85]: Billets reçus
              - generic [ref=e86]:
                - generic [ref=e87]: ","
                - text: "1"
          - tabpanel "Billets reçus , 1" [ref=e88]:
            - list [ref=e90]:
              - listitem [ref=e91]:
                - article [ref=e92]:
                  - generic [ref=e97]:
                    - heading "Festival Jazz sur le Fleuve" [level=3] [ref=e98]
                    - paragraph [ref=e99]: Envoyé par Marième N.
                  - generic [ref=e103]:
                    - generic [ref=e104]:
                      - term [ref=e105]: Date
                      - definition [ref=e106]:
                        - generic [ref=e111]: mar. 29 déc. 2026 à 18:00
                    - generic [ref=e112]:
                      - term [ref=e113]: Lieu
                      - definition [ref=e114]:
                        - generic [ref=e118]: Quai des Pêcheurs, Saint-Louis
                    - generic [ref=e119]:
                      - term [ref=e120]: Billet
                      - definition [ref=e121]:
                        - generic [ref=e124]: Pass soirée · 7 500 F CFA
                    - generic [ref=e125]:
                      - term [ref=e126]: Délai
                      - definition [ref=e127]:
                        - generic [ref=e131]: À accepter avant le sam. 19 déc. 2026 à 18:48
                  - generic [ref=e132]:
                    - button "Accepter le billet" [ref=e133] [cursor=pointer]
                    - button "Refuser le billet pour Festival Jazz sur le Fleuve" [ref=e141] [cursor=pointer]:
                      - generic [ref=e147]: Refuser
          - status [ref=e148]
    - navigation "Navigation rapide":
      - generic [ref=e149]:
        - link "Accueil" [ref=e150] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e155] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e160] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e164] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e168] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e174]:
    - heading "Pied de page" [level=2] [ref=e175]
    - navigation "Aide" [ref=e177]:
      - list [ref=e178]:
        - listitem [ref=e179]:
          - link "Aide" [ref=e180] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e182]:
          - link "Conditions" [ref=e183] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e184]:
          - link "Confidentialité" [ref=e185] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e186]:
          - link "Mentions légales" [ref=e187] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e188]:
      - generic [ref=e189]: © Event Village 2026
  - alert [ref=e190]: Mes billets
```

# Test source

```ts
  1   | /**
  2   |  * Lot « Pouce », côté client — nouvelle place de chaque action, au téléphone (390 px) et sur ordinateur (1 440 px) : une action
  3   |  * principale dans une barre à portée du pouce, jamais cachée par le clavier, qui ne cache jamais la fin de la page ; le reste
  4   |  * sous « Plus », « Filtres », « Filtrer » ou « Autres moyens ». Aucune écriture en base (l'envoi du code est simulé).
  5   |  *
  6   |  * Panier et « Inviter à sa table » : e2e/lot12b.responsive.spec.ts et e2e/lot11cb.responsive.spec.ts (ils créent leurs données).
  7   |  * Captures : .e2e-captures/captures-responsive/pouce-client-*.jpg, en clair et en sombre.
  8   |  */
  9   | import fs from 'node:fs';
  10  | import path from 'node:path';
  11  | import type { Locator, Page } from '@playwright/test';
  12  | import { test, expect, type ThemeKey } from './support/fixtures';
  13  | import { E2E_OUTPUT_DIR, readDemoIds } from './support/demo-ids';
  14  | import { expectAboveKeyboard, expectEndReadable, moreRow, openMore } from './support/pouce';
  15  | import { runResponsiveChecks } from './support/responsive-checks';
  16  | import { keepHomeOutOfServicesWindow } from './support/services-switch';
  17  | 
  18  | const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
  19  | const PHONE = { width: 390, height: 844 };
  20  | const DESKTOP = { width: 1440, height: 900 };
  21  | const SIZES = [PHONE, DESKTOP];
  22  | const THEMES: ReadonlyArray<{ key: ThemeKey; colorScheme: 'light' | 'dark' }> = [
  23  |     { key: 'clair', colorScheme: 'light' },
  24  |     { key: 'sombre', colorScheme: 'dark' },
  25  | ];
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
> 84  |                 const [qr, button] = [await card.getByRole('img', { name: /QR/i }).first().boundingBox(), await transfer.boundingBox()];
      |                                                                                            ^ TimeoutError: locator.boundingBox: Timeout 15000ms exceeded.
  85  |                 expect(qr && button && qr.y < button.y, 'le QR reste avant les actions').toBeTruthy();
  86  |                 expect(button?.height ?? 0, '« Transférer » : 48 px et plus').toBeGreaterThanOrEqual(48);
  87  |                 // Sous le QR : deux boutons, pas sept
  88  |                 await expect(card.getByRole('button', { name: /agenda|whatsapp|pdf|partager/i }).filter({ visible: true }), 'les autres actions sont rangées').toHaveCount(0);
  89  |                 const sheet = await openMore(page, { within: card });
  90  |                 for (const row of [/whatsapp/i, /^partager le lien/i, /^télécharger le billet en pdf/i, /^ajouter à mon agenda/i, /^ajouter à google agenda/i, /^comment marche le transfert/i]) {
  91  |                     await expect(moreRow(sheet, row)).toBeVisible();
  92  |                 }
  93  |                 await noBlocking(page, size.width, 'billet, « Plus » ouvert');
  94  |                 await shot(page, 'billet-plus', size.width, theme.key);
  95  |                 await page.keyboard.press('Escape');
  96  |                 await expect(sheet).toBeHidden();
  97  | 
  98  |                 const tabs = page.getByRole('tab');
  99  |                 await expect(tabs.nth(0)).toHaveText(/^À venir/);
  100 |                 await expect(tabs.nth(1)).toHaveText(/^Passés/);
  101 |                 await expect(page.getByRole('tab', { name: /^(tous|historique)/i })).toHaveCount(0);
  102 |                 await tabs.nth(1).click();
  103 |                 await expect(page).toHaveURL(/tab=historique/);
  104 |                 await expect(page.getByRole('article', { name: /^Billet pour / }).first()).toBeVisible();
  105 |                 await shot(page, 'billets-passes', size.width, theme.key);
  106 |             }
  107 |             // Aucun billet hors des deux onglets : le nombre écrit sur les onglets est celui de tous les billets
  108 |             await page.goto('/tickets?tab=tous');
  109 |             await expect(page.getByRole('tab', { name: /^à venir/i }), 'ancienne adresse « Tous »').toHaveAttribute('aria-selected', 'true');
  110 |         });
  111 | 
  112 |         test('point 3 — salles et tables : recherche d’Explorer, filtres dans une feuille, nombre sur le bouton', async ({ page, servicesLock }) => {
  113 |             test.setTimeout(240_000);
  114 |             await servicesLock.enter('services');
  115 |             await keepHomeOutOfServicesWindow(page);
  116 |             const ids = readDemoIds();
  117 |             for (const size of SIZES) {
  118 |                 await page.setViewportSize(size);
  119 | 
  120 |                 await page.goto('/halls');
  121 |                 await expect(page.getByRole('heading', { level: 3, name: ids.halls.validee.name, exact: true })).toBeVisible({ timeout: 30_000 });
  122 |                 const filters = page.getByRole('button', { name: /^filtres/i });
  123 |                 await expect(filters).toHaveAccessibleName(/^filtres$/i);
  124 |                 // Le premier résultat se voit sans défiler (avant : six champs au-dessus)
  125 |                 await expect(page.getByRole('link').filter({ has: page.getByRole('heading', { level: 3 }) }).first().or(page.getByRole('heading', { level: 3 }).first()).first()).toBeInViewport();
  126 |                 await filters.click();
  127 |                 let sheet = page.getByRole('dialog', { name: 'Filtres' });
  128 |                 await expect(sheet).toBeVisible();
  129 |                 await sheet.getByLabel(/^nombre d’invités/i).fill('1');
  130 |                 await noBlocking(page, size.width, 'salles, filtres ouverts');
  131 |                 await shot(page, 'salles-filtres', size.width, theme.key);
  132 |                 if (size === PHONE) await expectThumb(page, sheet.getByRole('button', { name: /^voir les résultats$/i }), 'Voir les résultats');
  133 |                 await sheet.getByRole('button', { name: /^voir les résultats$/i }).click();
  134 |                 await expect(sheet).toBeHidden();
  135 |                 await expect(filters).toHaveAccessibleName(/^filtres\s*1 actif$/i, { timeout: 30_000 });
  136 |                 await expect(page.getByRole('heading', { level: 3, name: ids.halls.validee.name, exact: true })).toBeVisible();
  137 |                 // Frappe : la liste suit sans bouton « Rechercher », le filtre est gardé
  138 |                 await page.getByRole('searchbox').or(page.getByRole('textbox', { name: /nom de la salle/i })).first().fill('zzzz-introuvable');
  139 |                 await expect(page.getByRole('heading', { level: 3, name: ids.halls.validee.name, exact: true })).toBeHidden({ timeout: 30_000 });
  140 |                 await expect(filters).toHaveAccessibleName(/1 actif$/i);
  141 |                 await filters.click();
  142 |                 sheet = page.getByRole('dialog', { name: 'Filtres' });
  143 |                 await sheet.getByRole('button', { name: /^tout effacer$/i }).click();
  144 |                 await expect(page).toHaveURL(/\/halls$/, { timeout: 30_000 });
  145 |                 await expect(filters).toHaveAccessibleName(/^filtres$/i);
  146 |                 await expect(page.getByRole('heading', { level: 3, name: ids.halls.validee.name, exact: true })).toBeVisible({ timeout: 30_000 });
  147 |                 await shot(page, 'salles', size.width, theme.key);
  148 | 
  149 |                 await page.goto('/tables');
  150 |                 await expect(page.getByRole('heading', { level: 3, name: ids.tables.restaurant.name, exact: true })).toBeVisible({ timeout: 30_000 });
  151 |                 await shot(page, 'tables', size.width, theme.key);
  152 |                 // La puce du moment ouvre la même feuille, sur le jour
  153 |                 await page.getByRole('button', { name: /^aujourd’hui · \d+ personnes?$/i }).click();
  154 |                 sheet = page.getByRole('dialog', { name: 'Filtres' });
  155 |                 await expect(sheet).toBeVisible();
  156 |                 await sheet.getByLabel(/^personnes/i).fill('4');
  157 |                 await noBlocking(page, size.width, 'tables, filtres ouverts');
  158 |                 await shot(page, 'tables-filtres', size.width, theme.key);
  159 |                 await sheet.getByRole('button', { name: /^voir les résultats$/i }).click();
  160 |                 await expect(page.getByRole('button', { name: /· 4 personnes$/i })).toBeVisible({ timeout: 30_000 });
  161 |                 await expect(page.getByRole('button', { name: /^filtres\s*1 actif$/i })).toBeVisible();
  162 |             }
  163 |         });
  164 | 
  165 |         test('point 4 — réserver une salle, une table, payer ce qui reste : barre avec le montant et le bouton', async ({ page, servicesLock }) => {
  166 |             test.setTimeout(300_000);
  167 |             await servicesLock.enter('services');
  168 |             await keepHomeOutOfServicesWindow(page);
  169 |             const ids = readDemoIds();
  170 |             const pending = ids.tables.reservations.attentePaiement;
  171 |             for (const size of SIZES) {
  172 |                 await page.setViewportSize(size);
  173 | 
  174 |                 // Table : le bouton mène à l'heure tant qu'elle manque, puis réserve
  175 |                 await page.goto(`/tables/${ids.tables.restaurant.id}?date=${pending.date}&guests=4`);
  176 |                 const tableBar = page.getByRole('region', { name: 'Réservation de la table' });
  177 |                 await expect(page.getByRole('heading', { level: 2, name: /^réserver une table$/i })).toBeVisible({ timeout: 30_000 });
  178 |                 if (size === PHONE) {
  179 |                     await expectBar(page, tableBar, 'réserver une table, sans heure');
  180 |                     await tableBar.getByRole('button', { name: /^choisir l’heure$/i }).click();
  181 |                     await expect(page.getByRole('heading', { level: 3, name: /à quelle heure \?$/i })).toBeInViewport();
  182 |                 }
  183 |                 await page.goto(`/tables/${ids.tables.restaurant.id}?date=${pending.date}&time=20%3A00&guests=4`);
  184 |                 await expect(page.getByText(/^total à payer$/i).first()).toBeVisible({ timeout: 30_000 });
```
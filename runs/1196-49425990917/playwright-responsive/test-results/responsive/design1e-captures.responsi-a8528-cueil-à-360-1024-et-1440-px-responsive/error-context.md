# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: design1e-captures.responsive.spec.ts >> design 1e · captures · sombre >> anonyme >> accueil à 360, 1024 et 1440 px
- Location: e2e/design1e-captures.responsive.spec.ts:61:21

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { level: 1 }).first()
Expected: visible
Timeout: 30000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { level: 1 }).first() with timeout 30000ms
  - waiting for getByRole('heading', { level: 1 }).first()

```

```yaml
- banner:
  - button "Ouvrir le menu"
  - link "Event Village, accueil":
    - /url: /
  - 'button "Ville : Sénégal"'
  - 'button "Ville : Sénégal"'
  - button "Rechercher"
  - button "Notifications"
  - link "Se connecter":
    - /url: /login
- main:
  - navigation "Portes d’entrée":
    - list:
      - listitem:
        - link "Événements Concerts, festivals, soirées":
          - /url: /explore
  - region "Catégories":
    - heading "Catégories" [level=2]
    - list:
      - listitem:
        - link "Concerts & Musique 12 sorties":
          - /url: /explore?categorie=CONCERT
      - listitem:
        - link "Festivals 3 sorties":
          - /url: /explore?categorie=FESTIVAL
      - listitem:
        - link "Gastronomie & Tables 1 sortie":
          - /url: /explore?categorie=FOOD
      - listitem:
        - link "Salles & Réceptions 2 sorties":
          - /url: /explore?categorie=SALLE
  - link "Tout explorer":
    - /url: /explore
  - region "Comment ça marche":
    - heading "Comment ça marche" [level=2]
    - list:
      - listitem:
        - paragraph: "Étape 1 : Choisissez votre événement et vos billets"
      - listitem:
        - paragraph: "Étape 2 : Payez par Wave ou Orange Money"
      - listitem:
        - paragraph: "Étape 3 : Présentez votre QR à l’entrée (dans Mes billets)"
  - region "Vous organisez un événement ?":
    - paragraph: Organisateurs
    - heading "Vous organisez un événement ?" [level=2]
    - paragraph: Vendez vos billets avec Event Village.
    - list:
      - listitem: "Publiez vos événements : notre équipe les vérifie avant leur mise en ligne"
      - listitem: Vendez en ligne et au guichet, contrôlez les entrées avec votre équipe
      - listitem: Retirez vos recettes sur Wave ou Orange Money dès qu’elles sont disponibles
    - link "Vendre mes billets":
      - /url: /partner/register
  - region "Parrainez vos amis":
    - heading "Parrainez vos amis" [level=2]
    - paragraph:
      - text: "Partagez votre lien : vous recevez"
      - strong: 5 %
      - text: de ce que gagne Event Village sur chaque achat en ligne de vos filleuls, pendant
      - strong: 12 mois
      - text: ", et"
      - strong: 2 %
      - text: sur ceux des personnes qu’ils invitent.
    - link "Obtenir mon lien":
      - /url: /wallet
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
  1   | /**
  2   |  * Design 1e — captures avant / après du rapport (docs/design-1e-rapport.md, section « Captures »), dans le job
  3   |  * « responsive » de la CI (projet responsive : nom en « …responsive.spec.ts »). Accueil, fiche, Mes billets, menu ouvert,
  4   |  * barre du bas, en-tête de l'ordinateur (survol d'une rubrique, menu du compte ouvert), panneau des notifications, tableau
  5   |  * de bord de l'organisatrice avec la barre latérale ouverte puis repliée ; 360, 1024 et 1440 px, clair et sombre.
  6   |  * Quelques contrôles de comportement au passage (bloquants) : menu en dialogue et page inerte, Échap qui le referme et
  7   |  * rend le focus au bouton, barre latérale repliée gardée après rechargement, puis dépliée.
  8   |  * Captures : .e2e-captures/captures-responsive/d1e-<écran>__<largeur>__<thème>.jpg (publiées sur ci-results).
  9   |  */
  10  | import fs from 'node:fs';
  11  | import path from 'node:path';
  12  | import type { Page } from '@playwright/test';
  13  | import { test, expect, type CaptureRole, type ThemeKey } from './support/fixtures';
  14  | import { readDemoIds, E2E_OUTPUT_DIR } from './support/demo-ids';
  15  | 
  16  | const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
  17  | const THEMES: ReadonlyArray<{ key: ThemeKey; colorScheme: 'light' | 'dark' }> = [
  18  |     { key: 'clair', colorScheme: 'light' },
  19  |     { key: 'sombre', colorScheme: 'dark' },
  20  | ];
  21  | const WIDTHS = [360, 1024, 1440] as const;
  22  | const HEIGHT: Record<number, number> = { 360: 780, 1024: 768, 1440: 900 };
  23  | 
  24  | async function settle(page: Page): Promise<void> {
  25  |     await page.evaluate(() => document.fonts.ready.then(() => true));
  26  |     await page.waitForLoadState('networkidle', { timeout: 3_000 }).catch(() => undefined);
  27  |     await page.evaluate(() => new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); }));
  28  | }
  29  | 
  30  | async function shot(page: Page, name: string, width: number, theme: ThemeKey): Promise<void> {
  31  |     fs.mkdirSync(SHOTS, { recursive: true });
  32  |     await page.waitForTimeout(350); // fin des transitions (≤ 300 ms)
  33  |     await page.screenshot({ path: path.join(SHOTS, `d1e-${name}__${width}__${theme}.jpg`), type: 'jpeg', quality: 80, caret: 'hide', scale: 'css' });
  34  | }
  35  | 
  36  | async function open(page: Page, url: string, width: number): Promise<void> {
  37  |     await page.setViewportSize({ width, height: HEIGHT[width] });
  38  |     await page.goto(url, { waitUntil: 'load' });
> 39  |     await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible({ timeout: 30_000 });
      |                                                                   ^ Error: expect(locator).toBeVisible() failed
  40  |     await settle(page);
  41  | }
  42  | 
  43  | const SCREENS: Array<{ id: string; role: CaptureRole; url: () => string }> = [
  44  |     { id: 'accueil', role: 'anonyme', url: () => '/' },
  45  |     { id: 'fiche', role: 'anonyme', url: () => `/events/${readDemoIds().events.ceSoir.id}` },
  46  |     { id: 'mes-billets', role: 'client', url: () => '/tickets?tab=a-venir' },
  47  | ];
  48  | 
  49  | for (const theme of THEMES) {
  50  |     test.describe(`design 1e · captures · ${theme.key}`, () => {
  51  |         test.use({ colorScheme: theme.colorScheme, evTheme: theme.key });
  52  |         // L'état de connexion enregistré porte un cookie « ev-theme » clair, qui l'emporte sur le thème du test (captures
  53  |         // « sombre » des comptes connectés en clair, déjà sur main) : le cookie du thème voulu est posé avant chaque page
  54  |         test.beforeEach(async ({ context }) => {
  55  |             await context.addInitScript((value: string) => { document.cookie = `ev-theme=${value}; path=/`; }, theme.colorScheme);
  56  |         });
  57  | 
  58  |         for (const s of SCREENS) {
  59  |             test.describe(s.role, () => {
  60  |                 test.use({ evRole: s.role });
  61  |                 test(`${s.id} à 360, 1024 et 1440 px`, async ({ page }) => {
  62  |                     test.setTimeout(180_000);
  63  |                     for (const w of WIDTHS) {
  64  |                         await open(page, s.url(), w);
  65  |                         await shot(page, s.id, w, theme.key);
  66  |                     }
  67  |                 });
  68  |             });
  69  |         }
  70  | 
  71  |         test.describe('client', () => {
  72  |             test.use({ evRole: 'client' });
  73  |             test('menu ouvert et barre du bas (360 px) : dialogue, page inerte, Échap rend le focus', async ({ page }) => {
  74  |                 test.setTimeout(120_000);
  75  |                 await open(page, '/', 360);
  76  |                 const bar = page.getByRole('navigation', { name: /^navigation rapide$/i });
  77  |                 await expect(bar).toBeVisible();
  78  |                 await bar.screenshot({ path: path.join(SHOTS, `d1e-barre-du-bas__360__${theme.key}.jpg`), type: 'jpeg', quality: 85, scale: 'css' });
  79  |                 const button = page.getByRole('button', { name: 'Ouvrir le menu' });
  80  |                 await button.click();
  81  |                 const menu = page.getByRole('dialog', { name: 'Menu' });
  82  |                 await expect(menu).toBeVisible();
  83  |                 await expect(page.locator('.ev-push-page')).toHaveAttribute('inert', '');
  84  |                 await shot(page, 'menu-ouvert', 360, theme.key);
  85  |                 await page.keyboard.press('Escape');
  86  |                 await expect(page.locator('.ev-push-page')).not.toHaveAttribute('inert', '');
  87  |                 await expect(button).toBeFocused({ timeout: 2_000 });
  88  |             });
  89  | 
  90  |             test('en-tête de l’ordinateur : survol d’une rubrique, menu du compte, panneau des notifications', async ({ page }) => {
  91  |                 test.setTimeout(150_000);
  92  |                 for (const w of [1024, 1440] as const) {
  93  |                     await open(page, '/', w);
  94  |                     await page.getByRole('navigation', { name: 'Rubriques' }).getByRole('link', { name: 'Explorer' }).hover();
  95  |                     await shot(page, 'entete-survol', w, theme.key);
  96  |                     await page.mouse.move(w / 2, 600);
  97  |                     const account = page.locator('header [data-ev-account]');
  98  |                     await account.click();
  99  |                     await shot(page, 'menu-du-compte', w, theme.key);
  100 |                     await page.keyboard.press('Escape');
  101 |                 }
  102 |                 for (const w of WIDTHS) {
  103 |                     await open(page, '/tickets?tab=a-venir', w);
  104 |                     await page.getByRole('button', { name: /^Notifications/ }).click();
  105 |                     await expect(page.getByRole('dialog', { name: 'Notifications' })).toBeVisible();
  106 |                     await shot(page, 'notifications', w, theme.key);
  107 |                     await page.keyboard.press('Escape');
  108 |                 }
  109 |             });
  110 |         });
  111 | 
  112 |         test.describe('organisateur', () => {
  113 |             test.use({ evRole: 'organisateur' });
  114 |             test('tableau de bord : barre latérale ouverte puis repliée (gardée au rechargement)', async ({ page }) => {
  115 |                 test.setTimeout(150_000);
  116 |                 for (const w of [1024, 1440] as const) {
  117 |                     await open(page, '/partner/dashboard', w);
  118 |                     await shot(page, 'org-barre-ouverte', w, theme.key);
  119 |                     await page.getByRole('button', { name: 'Replier la barre latérale' }).click();
  120 |                     await expect(page.locator('html')).toHaveAttribute('data-sidebar', 'replie');
  121 |                     await page.locator('aside nav a').first().hover();
  122 |                     await shot(page, 'org-barre-repliee', w, theme.key);
  123 |                     await page.reload({ waitUntil: 'load' });
  124 |                     await expect(page.locator('html')).toHaveAttribute('data-sidebar', 'replie');
  125 |                     await page.getByRole('button', { name: 'Déplier la barre latérale' }).click();
  126 |                     await expect(page.locator('html')).not.toHaveAttribute('data-sidebar', 'replie');
  127 |                 }
  128 |                 await open(page, '/partner/dashboard', 360);
  129 |                 await shot(page, 'org-tableau-de-bord', 360, theme.key);
  130 |             });
  131 |         });
  132 |     });
  133 | }
  134 | 
```
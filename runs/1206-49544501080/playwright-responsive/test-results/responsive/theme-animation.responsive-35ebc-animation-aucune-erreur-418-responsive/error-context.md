# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: theme-animation.responsive.spec.ts >> premier affichage en mode clair : icône juste dès la première image, aucune animation, aucune erreur 418
- Location: e2e/theme-animation.responsive.spec.ts:81:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('button', { name: /^Mode d'affichage/ }).first()
Expected: visible
Timeout: 30000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('button', { name: /^Mode d'affichage/ }).first() with timeout 30000ms
  - waiting for getByRole('button', { name: /^Mode d'affichage/ }).first()

```

```yaml
- banner:
  - button "Ouvrir le menu"
  - link "Event Village, accueil":
    - /url: /
  - button "Ouvrir la recherche"
  - button "Notifications"
  - link "Se connecter":
    - /url: /login
- main:
  - heading "Accueil" [level=1]
  - region "Catégories":
    - heading "Catégories" [level=2]
    - list:
      - listitem:
        - link "Concerts & Musique 28 sorties":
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
  - navigation "Portes d’entrée":
    - list:
      - listitem:
        - link "Événements Concerts, festivals, soirées":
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
  2   |  * Lot « theme/animation » — bouton « Mode d'affichage », de bout en bout sur le serveur construit (job « responsive » de la
  3   |  * CI : nom en « …responsive.spec.ts »). Accueil, sans session, téléphone de 390 px.
  4   |  * Lot design 2c (décision de Fallou, dernier ajustement) : le bouton de thème est revenu dans l'en-tête du téléphone
  5   |  * (dès 360 px, à 390 px ici) en plus du pied du menu — chaque essai agit directement sur le bouton d'en-tête.
  6   |  *  - premier affichage, clair puis sombre : l'icône (position du disque d'ombre) correspond au mode dès la première image,
  7   |  *    avant toute action, et aucune transition de l'icône ne part au chargement (pas de soleil qui devient lune) ; nom annoncé
  8   |  *    « Mode d'affichage : passer en mode sombre » (ou clair) ; aucune erreur d'hydratation (n° 418) ;
  9   |  *  - toucher, animations permises : le mode change, l'icône s'anime (transitions de l'éclipse), le nom annoncé suit, le
  10  |  *    choix est mémorisé (cookie ev-theme, logique inchangée) ;
  11  |  *  - toucher, « réduire les animations » : le mode change, aucune transition de l'icône.
  12  |  */
  13  | import type { Browser, Page, TestInfo } from '@playwright/test';
  14  | import { test, expect, openAnonymousContext, type ThemeKey } from './support/fixtures';
  15  | import { watchHydration } from './support/hydration';
  16  | 
  17  | test.describe.configure({ mode: 'serial' });
  18  | 
  19  | const PHONE = { width: 390, height: 844 } as const;
  20  | /** Disque d'ombre en mode clair : hors du dessin (app/globals.css, .ev-theme-shadow) ; en mode sombre : posé sur le soleil. */
  21  | const SHADOW_LIGHT = 'matrix(1, 0, 0, 1, 10, -10)';
  22  | const SHADOW_DARK = ['none', 'matrix(1, 0, 0, 1, 0, 0)'];
  23  | const NAME: Record<ThemeKey, string> = {
  24  |     clair: 'Mode d\'affichage : passer en mode sombre',
  25  |     sombre: 'Mode d\'affichage : passer en mode clair',
  26  | };
  27  | 
  28  | interface FirstFrame { dark: boolean; shadow: string }
  29  | interface Probe { first: FirstFrame | null; transitions: number }
  30  | 
  31  | /** Relevé posé avant tout script de la page : état de l'icône à la première image où elle existe, transitions de l'icône. */
  32  | function installProbe(): void {
  33  |     const w = window as unknown as { __evTheme: Probe };
  34  |     w.__evTheme = { first: null, transitions: 0 };
  35  |     document.addEventListener('transitionrun', (e) => {
  36  |         const t = e.target;
  37  |         if (t instanceof Element && t.closest('.ev-theme-icon')) w.__evTheme.transitions += 1;
  38  |     }, true);
  39  |     const tick = (): void => {
  40  |         const shadow = document.querySelector('.ev-theme-shadow');
  41  |         if (shadow) {
  42  |             w.__evTheme.first = { dark: document.documentElement.classList.contains('dark'), shadow: getComputedStyle(shadow).transform };
  43  |             return;
  44  |         }
  45  |         requestAnimationFrame(tick);
  46  |     };
  47  |     requestAnimationFrame(tick);
  48  | }
  49  | 
  50  | async function probe(page: Page): Promise<Probe> {
  51  |     return page.evaluate(() => (window as unknown as { __evTheme: Probe }).__evTheme);
  52  | }
  53  | 
  54  | async function shadowNow(page: Page): Promise<string> {
  55  |     return page.locator('.ev-theme-shadow').first().evaluate((el) => getComputedStyle(el).transform);
  56  | }
  57  | 
  58  | async function openHome(browser: Browser, testInfo: TestInfo, theme: ThemeKey, reducedMotion: 'reduce' | 'no-preference') {
  59  |     const context = await openAnonymousContext(browser, testInfo, theme, { viewport: PHONE, reducedMotion });
  60  |     await context.addInitScript(installProbe);
  61  |     const page = await context.newPage();
  62  |     const hydration = watchHydration(page);
  63  |     await page.goto('/', { waitUntil: 'load' });
  64  |     return { context, page, hydration };
  65  | }
  66  | 
  67  | /** Lot design 2c : le bouton de thème est dans l'en-tête dès 360 px (390 px ici) — visible directement, sans ouvrir le menu. */
  68  | async function themeButton(page: Page) {
  69  |     await page.waitForFunction(() => (window as unknown as { __evTheme?: Probe }).__evTheme?.first != null);
  70  |     const button = page.getByRole('button', { name: /^Mode d'affichage/ }).first();
> 71  |     await expect(button).toBeVisible({ timeout: 30_000 });
      |                          ^ Error: expect(locator).toBeVisible() failed
  72  |     return button;
  73  | }
  74  | 
  75  | function expectShadow(value: string, theme: ThemeKey, when: string): void {
  76  |     if (theme === 'clair') expect(value, `${when} : disque d'ombre hors du soleil`).toBe(SHADOW_LIGHT);
  77  |     else expect(SHADOW_DARK, `${when} : disque d'ombre posé (croissant), lu ${value}`).toContain(value);
  78  | }
  79  | 
  80  | for (const theme of ['clair', 'sombre'] as const) {
  81  |     test(`premier affichage en mode ${theme} : icône juste dès la première image, aucune animation, aucune erreur 418`, async ({ browser }, testInfo) => {
  82  |         const { context, page, hydration } = await openHome(browser, testInfo, theme, 'no-preference');
  83  |         try {
  84  |             const button = await themeButton(page);
  85  |             const p = await probe(page);
  86  |             expect(p.first?.dark, 'classe dark de <html> à la première image').toBe(theme === 'sombre');
  87  |             expectShadow(p.first!.shadow, theme, 'première image');
  88  |             await expect(button).toHaveAccessibleName(NAME[theme]);
  89  |             const box = await button.boundingBox();
  90  |             expect(box && box.width >= 44 && box.height >= 44, `zone de toucher ${JSON.stringify(box)}`).toBe(true);
  91  |             await page.waitForTimeout(800);
  92  |             expect((await probe(page)).transitions, 'aucune transition de l\'icône au chargement').toBe(0);
  93  |             expectShadow(await shadowNow(page), theme, 'après le chargement');
  94  |             expect(hydration.errors, 'erreurs d\'hydratation').toEqual([]);
  95  |         } finally {
  96  |             await context.close();
  97  |         }
  98  |     });
  99  | }
  100 | 
  101 | test('toucher, animations permises : mode changé, éclipse animée, nom annoncé et choix mémorisé', async ({ browser }, testInfo) => {
  102 |     const { context, page, hydration } = await openHome(browser, testInfo, 'clair', 'no-preference');
  103 |     try {
  104 |         const button = await themeButton(page);
  105 |         await button.click();
  106 |         await expect(page.locator('html')).toHaveClass(/(^|\s)dark(\s|$)/);
  107 |         await expect(button).toHaveAccessibleName(NAME.sombre);
  108 |         await expect.poll(() => shadowNow(page), { timeout: 3_000 }).toMatch(/^(none|matrix\(1, 0, 0, 1, 0, 0\))$/);
  109 |         expect((await probe(page)).transitions, 'transitions de l\'éclipse').toBeGreaterThan(0);
  110 |         const cookie = (await context.cookies()).find((c) => c.name === 'ev-theme');
  111 |         expect(cookie?.value, 'choix mémorisé').toBe('dark');
  112 |         // Retour au clair au clavier (Entrée)
  113 |         await button.focus();
  114 |         await page.keyboard.press('Enter');
  115 |         await expect(page.locator('html')).not.toHaveClass(/(^|\s)dark(\s|$)/);
  116 |         await expect(button).toHaveAccessibleName(NAME.clair);
  117 |         await expect.poll(() => shadowNow(page), { timeout: 3_000 }).toBe(SHADOW_LIGHT);
  118 |         expect(hydration.errors, 'erreurs d\'hydratation').toEqual([]);
  119 |     } finally {
  120 |         await context.close();
  121 |     }
  122 | });
  123 | 
  124 | test('toucher, « réduire les animations » : mode changé d\'un coup, aucune transition de l\'icône', async ({ browser }, testInfo) => {
  125 |     const { context, page } = await openHome(browser, testInfo, 'sombre', 'reduce');
  126 |     try {
  127 |         const button = await themeButton(page);
  128 |         await button.click();
  129 |         await expect(page.locator('html')).not.toHaveClass(/(^|\s)dark(\s|$)/);
  130 |         expect(await shadowNow(page), 'icône changée tout de suite').toBe(SHADOW_LIGHT);
  131 |         await page.waitForTimeout(300);
  132 |         expect((await probe(page)).transitions, 'aucune transition de l\'icône').toBe(0);
  133 |     } finally {
  134 |         await context.close();
  135 |     }
  136 | });
  137 | 
```
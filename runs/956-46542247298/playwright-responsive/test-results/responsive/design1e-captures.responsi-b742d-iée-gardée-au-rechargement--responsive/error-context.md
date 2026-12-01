# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: design1e-captures.responsive.spec.ts >> design 1e · captures · clair >> organisateur >> tableau de bord : barre latérale ouverte puis repliée (gardée au rechargement)
- Location: e2e/design1e-captures.responsive.spec.ts:114:17

# Error details

```
Error: expect(locator).toHaveAttribute(expected) failed

Locator:  locator('html')
Expected: "replie"
Received: ""
Timeout:  15000ms

Call log:
  - Expect "toHaveAttribute" locator('html') with timeout 15000ms
  - waiting for locator('html')
    33 × locator resolved to <html lang="fr" class="__variable_a8fb83" data-theme-choice="light">…</html>
       - unexpected value "null"

```

```yaml
- document:
  - complementary
  - banner
  - main
  - alert
```

# Test source

```ts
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
  39  |     await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible({ timeout: 30_000 });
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
> 124 |                     await expect(page.locator('html')).toHaveAttribute('data-sidebar', 'replie');
      |                                                        ^ Error: expect(locator).toHaveAttribute(expected) failed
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
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pouce-pro.responsive.spec.ts >> pouce · clair · organisatrice >> point 3 — salles, planning des tables, réservations : action suivante et « Plus »
- Location: e2e/pouce-pro.responsive.spec.ts:153:13

# Error details

```
Error: Ajouter une salle : affichée

expect(locator).toBeVisible() failed

Locator: getByRole('link', { name: /^ajouter une salle$/i })
Expected: visible
Error: strict mode violation: getByRole('link', { name: /^ajouter une salle$/i }) resolved to 2 elements:
    1) <a href="/partner/halls/new" class="relative inline-flex items-center justify-center gap-2 font-semibold cursor-pointer select-none transition-[background-color,border-color,color,filter,transform] duration-fast ease-standard motion-safe:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background min-h-11 px-5 text-sm rounded-full bg-primary text-primary…>…</a> aka getByRole('link', { name: 'Ajouter une salle' }).first()
    2) <a href="/partner/halls/new" class="relative inline-flex items-center justify-center cursor-pointer select-none transition-[background-color,border-color,color,filter,transform] duration-fast ease-standard motion-safe:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background min-h-14 px-7 rounded-full gap-2.5 bg-primary hover:bg-primary-hover border bo…>…</a> aka getByRole('link', { name: 'Ajouter une salle' }).nth(1)

Call log:
  - Ajouter une salle : affichée getByRole('link', { name: /^ajouter une salle$/i }) with timeout 30000ms
  - waiting for getByRole('link', { name: /^ajouter une salle$/i })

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
          - generic [ref=e20]:
            - button "Ouvrir la recherche" [ref=e21] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode sombre" [ref=e26] [cursor=pointer]':
              - generic [ref=e27]: "Mode d'affichage :"
              - generic [ref=e28]: passer en mode sombre
            - button "Notifications, 37 non lues" [ref=e35] [cursor=pointer]:
              - generic [aria-hidden] [ref=e39]: "37"
            - link "Mon profil (Mariama Ndiaye)" [ref=e40] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e41]: MN
      - main [ref=e43]:
        - generic [ref=e45]:
          - generic [ref=e47]:
            - generic [ref=e48]:
              - heading "Mes salles" [level=1] [ref=e49]
              - paragraph [ref=e50]: 6 salles, dont 1 avec des réservations à venir.
            - generic [ref=e51]:
              - link "Recettes" [ref=e52] [cursor=pointer]:
                - /url: /partner/halls/recettes
              - link "Ajouter une salle" [ref=e58] [cursor=pointer]:
                - /url: /partner/halls/new
          - generic [ref=e62]:
            - article [ref=e63]:
              - generic [ref=e64]: Aucune photo
              - generic [ref=e71]:
                - generic [ref=e72]:
                  - generic [ref=e73]: Suspendue
                  - generic [ref=e75]: Retirée de la vente
                - generic [ref=e77]:
                  - heading "Salle B3 4e5b2f32" [level=2] [ref=e78]
                  - paragraph [ref=e79]: Dakar · 250 personnes · 150 000 F CFA par jour
                  - paragraph [ref=e80]:
                    - generic [ref=e84]: Villa 4e5b2f32, rue des Cocotiers
                - paragraph [ref=e85]: La salle n’est plus visible. Les réservations déjà payées sont maintenues.
                - status [ref=e86]:
                  - generic [ref=e91]:
                    - paragraph [ref=e92]: Motif de l’équipe d’Event Village
                    - generic [ref=e93]: Contrôle du lot Carte B3 4e5b2f32
                - paragraph [ref=e95]: Aucune réservation à venir
                - generic [ref=e98]:
                  - link "Modifier" [ref=e99] [cursor=pointer]:
                    - /url: /partner/halls/6a35c381-eb2d-4368-ada5-2c7d93214c30/edit
                  - 'button "Plus : Salle B3 4e5b2f32" [ref=e106] [cursor=pointer]':
                    - generic [ref=e113]:
                      - text: Plus
                      - generic [ref=e114]: ": Salle B3 4e5b2f32"
            - article [ref=e115]:
              - generic [ref=e116]: Aucune photo
              - generic [ref=e123]:
                - generic [ref=e124]:
                  - generic [ref=e125]: Validée
                  - generic [ref=e127]: Retirée de la vente
                - generic [ref=e129]:
                  - heading "Salle Les Rails 4e5b2f32" [level=2] [ref=e130]
                  - paragraph [ref=e131]: Thiès · 250 personnes · 150 000 F CFA par jour
                  - paragraph [ref=e132]:
                    - generic [ref=e136]: Avenue de la Gare 4e5b2f32, Thiès
                - paragraph [ref=e137]: La salle est visible et peut être réservée.
                - paragraph [ref=e138]: Aucune réservation à venir
                - generic [ref=e141]:
                  - link "Modifier" [ref=e142] [cursor=pointer]:
                    - /url: /partner/halls/e7bd90b5-6983-44af-8139-125850348d96/edit
                  - 'button "Plus : Salle Les Rails 4e5b2f32" [ref=e149] [cursor=pointer]':
                    - generic [ref=e156]:
                      - text: Plus
                      - generic [ref=e157]: ": Salle Les Rails 4e5b2f32"
            - article [ref=e158]:
              - generic [ref=e159]: Aucune photo
              - generic [ref=e166]:
                - generic [ref=e167]:
                  - generic [ref=e168]: Validée
                  - generic [ref=e170]: Retirée de la vente
                - generic [ref=e172]:
                  - heading "Salle Teranga 4e5b2f32" [level=2] [ref=e173]
                  - paragraph [ref=e174]: Thiès · 250 personnes · 150 000 F CFA par jour
                  - paragraph [ref=e175]:
                    - generic [ref=e179]: Villa 4e5b2f32, quartier Randoulène
                - paragraph [ref=e180]: La salle est visible et peut être réservée.
                - paragraph [ref=e181]: Aucune réservation à venir
                - generic [ref=e184]:
                  - link "Modifier" [ref=e185] [cursor=pointer]:
                    - /url: /partner/halls/ee95007a-d24f-4af6-ab6a-ef54ded20cca/edit
                  - 'button "Plus : Salle Teranga 4e5b2f32" [ref=e192] [cursor=pointer]':
                    - generic [ref=e199]:
                      - text: Plus
                      - generic [ref=e200]: ": Salle Teranga 4e5b2f32"
            - article [ref=e201]:
              - generic [ref=e202]: Aucune photo
              - generic [ref=e209]:
                - generic [ref=e210]: Refusée
                - generic [ref=e213]:
                  - heading "Jardin de Ngor" [level=2] [ref=e214]
                  - paragraph [ref=e215]: Dakar · 120 personnes · 150 000 F CFA par jour
                  - paragraph [ref=e216]:
                    - generic [ref=e220]: Village de Ngor, près de l’embarcadère
                - paragraph [ref=e221]: Corrigez la salle puis renvoyez-la en validation.
                - status [ref=e222]:
                  - generic [ref=e227]:
                    - paragraph [ref=e228]: "Salle refusée : motif de l’équipe d’Event Village"
                    - generic [ref=e229]: Ajoutez au moins une photo de la salle et précisez l’accès des véhicules depuis la route de Ngor.
                - paragraph [ref=e231]: Aucune réservation à venir
                - generic [ref=e234]:
                  - link "Corriger et renvoyer" [ref=e235] [cursor=pointer]:
                    - /url: /partner/halls/74dbaed5-3827-4242-8d45-292618202779/edit
                  - 'button "Plus : Jardin de Ngor" [ref=e242] [cursor=pointer]':
                    - generic [ref=e249]:
                      - text: Plus
                      - generic [ref=e250]: ": Jardin de Ngor"
            - article [ref=e251]:
              - generic [ref=e254]:
                - generic [ref=e255]: En attente de validation
                - generic [ref=e258]:
                  - heading "Espace Corniche Ouest" [level=2] [ref=e259]
                  - paragraph [ref=e260]: Dakar · 180 personnes · 280 000 F CFA par jour
                  - paragraph [ref=e261]:
                    - generic [ref=e265]: Route de la Corniche Ouest, Fann
                - paragraph [ref=e266]: L’équipe d’Event Village vérifie la salle avant de la rendre visible.
                - paragraph [ref=e267]: Aucune réservation à venir
                - generic [ref=e270]:
                  - link "Modifier" [ref=e271] [cursor=pointer]:
                    - /url: /partner/halls/454f08eb-b50d-460c-a289-93f1b75c7179/edit
                  - 'button "Plus : Espace Corniche Ouest" [ref=e278] [cursor=pointer]':
                    - generic [ref=e285]:
                      - text: Plus
                      - generic [ref=e286]: ": Espace Corniche Ouest"
            - article [ref=e287]:
              - generic [ref=e290]:
                - generic [ref=e291]: Validée
                - generic [ref=e294]:
                  - heading "Salle des Fromagers" [level=2] [ref=e295]
                  - paragraph [ref=e296]: Dakar · 350 personnes · 450 000 F CFA par jour
                  - paragraph [ref=e297]:
                    - generic [ref=e301]: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau
                - paragraph [ref=e302]: La salle est visible et peut être réservée.
                - paragraph [ref=e303]: 1 réservation à venir
                - generic [ref=e306]:
                  - link "Voir le calendrier" [ref=e307] [cursor=pointer]:
                    - /url: /partner/halls/ae4c1860-f570-4786-a09e-a90334e62018#calendrier
                  - 'button "Plus : Salle des Fromagers" [ref=e313] [cursor=pointer]':
                    - generic [ref=e320]:
                      - text: Plus
                      - generic [ref=e321]: ": Salle des Fromagers"
            - paragraph [ref=e322]: Les coordonnées d’un client s’affichent dans le détail d’une réservation, une fois l’acompte payé.
          - link "Ajouter une salle" [ref=e329] [cursor=pointer]:
            - /url: /partner/halls/new
            - generic [ref=e332]:
              - text: Ajouter
              - generic [ref=e333]: une salle
    - navigation "Navigation rapide":
      - generic [ref=e334]:
        - link "Accueil" [ref=e335] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e342] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e346] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e354] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e358] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e363]
```

# Test source

```ts
  1   | /**
  2   |  * Lot « Pouce » (partenaires, équipe et administration) — nouvelle place de chaque action, au téléphone (390 px) et sur
  3   |  * ordinateur (1 440 px) : action principale dans la moitié basse de l'écran au téléphone, dans la page sur ordinateur ; le
  4   |  * reste sous « Plus » ou « Gérer » ; sections repliées ; formulaires longs enregistrés sans défiler ; caméra prête en un
  5   |  * geste. Aucune écriture : les menus et les fenêtres sont ouverts puis refermés.
  6   |  *
  7   |  * Commandes du restaurant et zones de livraison : e2e/lot12c.responsive.spec.ts (elles ont besoin de son établissement).
  8   |  * Captures (téléphone, menus ouverts) : .e2e-captures/captures-responsive/pouce-*.jpg ; les écrans eux-mêmes sont capturés à
  9   |  * 360, 768 et 1 440 px, en clair et en sombre, par e2e/responsive.spec.ts.
  10  |  */
  11  | import fs from 'node:fs';
  12  | import path from 'node:path';
  13  | import type { Locator, Page } from '@playwright/test';
  14  | import { test, expect, type ThemeKey } from './support/fixtures';
  15  | import { E2E_OUTPUT_DIR, readDemoIds } from './support/demo-ids';
  16  | import { installFakeCamera } from './support/fake-camera';
  17  | import { expectPilotage, expectScanMode, moreRow, openMore, openPilotage } from './support/pouce';
  18  | import { runResponsiveChecks } from './support/responsive-checks';
  19  | import { keepHomeOutOfServicesWindow } from './support/services-switch';
  20  | 
  21  | const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
  22  | const PHONE = { width: 390, height: 844 };
  23  | const DESKTOP = { width: 1440, height: 900 };
  24  | const THEMES: ReadonlyArray<{ key: ThemeKey; colorScheme: 'light' | 'dark' }> = [
  25  |     { key: 'clair', colorScheme: 'light' },
  26  |     { key: 'sombre', colorScheme: 'dark' },
  27  | ];
  28  | 
  29  | async function settle(page: Page): Promise<void> {
  30  |     await page.evaluate(() => document.fonts.ready.then(() => true));
  31  |     await page.waitForTimeout(400); // fin des entrées (300 ms au plus)
  32  | }
  33  | 
  34  | async function shot(page: Page, name: string, width: number, theme: ThemeKey): Promise<void> {
  35  |     await settle(page);
  36  |     fs.mkdirSync(SHOTS, { recursive: true });
  37  |     await page.screenshot({ path: path.join(SHOTS, `pouce-${name}__${width}__${theme}.jpg`), type: 'jpeg', quality: 80, caret: 'hide', scale: 'css' });
  38  | }
  39  | 
  40  | /** À portée du pouce : sans défiler, dans la moitié basse de l'écran, 48 px de haut et plus. */
  41  | async function expectThumb(page: Page, action: Locator, what: string): Promise<void> {
> 42  |     await expect(action, `${what} : affichée`).toBeVisible({ timeout: 30_000 });
      |                                                ^ Error: Ajouter une salle : affichée
  43  |     await settle(page);
  44  |     const box = await action.boundingBox();
  45  |     const height = page.viewportSize()?.height ?? 0;
  46  |     expect(box, `${what} : a une place à l'écran`).not.toBeNull();
  47  |     const b = box as NonNullable<typeof box>;
  48  |     expect(b.y, `${what} : moitié basse de l'écran`).toBeGreaterThanOrEqual(height / 2);
  49  |     expect(b.y + b.height, `${what} : visible sans défiler`).toBeLessThanOrEqual(height);
  50  |     expect(b.height, `${what} : 48 px et plus`).toBeGreaterThanOrEqual(48);
  51  | }
  52  | 
  53  | /** Une seule barre fixe à la fois : la barre d'actions remplace « Navigation rapide ». */
  54  | async function expectOneBar(page: Page, what: string): Promise<void> {
  55  |     await expect(page.getByRole('navigation', { name: 'Navigation rapide' }), `${what} : « Navigation rapide » effacée`).toBeHidden();
  56  | }
  57  | 
  58  | async function closeSheet(page: Page, sheet: Locator): Promise<void> {
  59  |     await page.keyboard.press('Escape');
  60  |     await expect(sheet).toBeHidden();
  61  | }
  62  | 
  63  | async function noBlocking(page: Page, width: number, what: string): Promise<void> {
  64  |     const r = await runResponsiveChecks(page, { width, phone: width <= 390 });
  65  |     expect(r.blocking, `${what} (${width} px) : défauts bloquants\n${r.blocking.join('\n')}`).toEqual([]);
  66  | }
  67  | 
  68  | for (const theme of THEMES) {
  69  |     const phoneOnly = theme.key === 'sombre';
  70  |     const sizes = phoneOnly ? [PHONE] : [PHONE, DESKTOP];
  71  | 
  72  |     test.describe(`pouce · ${theme.key} · organisatrice`, () => {
  73  |         test.use({ colorScheme: theme.colorScheme, evTheme: theme.key, evRole: 'organisateur' });
  74  | 
  75  |         test('points 1 et 4 — Mes événements : « Créer » en bas, une action par carte, le reste sous « Plus »', async ({ page, servicesLock }) => {
  76  |             test.setTimeout(180_000);
  77  |             await servicesLock.enter('autres');
  78  |             const ev = readDemoIds().events.publie;
  79  |             for (const size of sizes) {
  80  |                 await page.setViewportSize(size);
  81  |                 await page.goto('/partner/events');
  82  |                 await expect(page.getByRole('heading', { level: 1, name: 'Mes événements' })).toBeVisible({ timeout: 30_000 });
  83  |                 const create = page.locator('[data-ev-flottant] a');
  84  |                 if (size === PHONE) {
  85  |                     await expectThumb(page, create, 'Créer un événement');
  86  |                     await expect(create).toHaveAttribute('href', '/partner/events/new');
  87  |                 } else {
  88  |                     await expect(create).toBeHidden();
  89  |                     await expect(page.getByRole('link', { name: 'Créer un événement', exact: true })).toBeInViewport();
  90  |                 }
  91  |                 const card = page.getByRole('article', { name: ev.title, exact: true }).first();
  92  |                 await expect(card).toBeVisible({ timeout: 30_000 });
  93  |                 // Une action principale et « Plus », rien d'autre
  94  |                 const buttons = card.locator('a[class*="min-h-12"], button').filter({ visible: true });
  95  |                 await expect(buttons, 'une action principale et « Plus »').toHaveCount(2);
  96  |                 const sheet = await openMore(page, { within: card });
  97  |                 await expect(moreRow(sheet, /^modifier$/i)).toBeVisible();
  98  |                 await expect(moreRow(sheet, /^annuler l[’']événement$/i)).toBeVisible();
  99  |                 await noBlocking(page, size.width, 'carte, menu ouvert');
  100 |                 await shot(page, 'evenement-plus', size.width, theme.key);
  101 |                 await closeSheet(page, sheet);
  102 |             }
  103 |         });
  104 | 
  105 |         test('point 1 — fiche d’un événement : barre basse, cinq onglets, anciennes adresses gardées', async ({ page, servicesLock }) => {
  106 |             test.setTimeout(180_000);
  107 |             await servicesLock.enter('autres');
  108 |             const { publie, ceSoir } = readDemoIds().events;
  109 |             for (const size of sizes) {
  110 |                 await page.setViewportSize(size);
  111 |                 await page.goto(`/partner/events/${publie.id}`);
  112 |                 await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible({ timeout: 30_000 });
  113 |                 await expect(page.getByRole('tab')).toHaveText([/^Aperçu/, /^Ventes/, /^Invitations/, /^Entrées/, /^Caisse/]);
  114 |                 const bar = page.getByRole('region', { name: 'Actions de l’événement' });
  115 |                 const scope = size === PHONE ? bar : page.locator('main, body').first();
  116 |                 if (size === PHONE) {
  117 |                     await expectThumb(page, bar.locator('a, button').first(), 'action principale de la fiche');
  118 |                     await expectOneBar(page, 'fiche d’un événement');
  119 |                 } else {
  120 |                     await expect(bar).toBeHidden();
  121 |                 }
  122 |                 const sheet = await openMore(page, { within: scope });
  123 |                 await expect(moreRow(sheet, /^annuler l[’']événement$/i)).toBeVisible();
  124 |                 await noBlocking(page, size.width, 'fiche, menu ouvert');
  125 |                 await shot(page, 'fiche-plus', size.width, theme.key);
  126 |                 await closeSheet(page, sheet);
  127 | 
  128 |                 for (const tab of ['infos', 'ventes', 'invitations', 'entrees', 'equipe', 'caisse', 'cloture'] as const) {
  129 |                     await page.goto(`/partner/events/${ceSoir.id}?tab=${tab}`);
  130 |                     await expectPilotage(page, tab);
  131 |                 }
  132 |                 await openPilotage(page, 'apercu');
  133 |             }
  134 |         });
  135 | 
  136 |         test('point 4 — Équipe : « Inviter » en bas au téléphone, en tête sur ordinateur', async ({ page, servicesLock }) => {
  137 |             test.setTimeout(120_000);
  138 |             await servicesLock.enter('autres');
  139 |             for (const size of sizes) {
  140 |                 await page.setViewportSize(size);
  141 |                 await page.goto('/partner/team');
  142 |                 const invite = page.getByRole('button', { name: /^inviter un contrôleur$/i });
```
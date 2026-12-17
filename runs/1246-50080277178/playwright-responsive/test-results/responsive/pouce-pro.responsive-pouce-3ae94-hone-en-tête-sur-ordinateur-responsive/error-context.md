# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pouce-pro.responsive.spec.ts >> pouce · clair · organisatrice >> point 4 — Équipe : « Inviter » en bas au téléphone, en tête sur ordinateur
- Location: e2e/pouce-pro.responsive.spec.ts:136:13

# Error details

```
Error: Inviter un contrôleur : affichée

expect(locator).toBeVisible() failed

Locator: getByRole('button', { name: /^inviter un contrôleur$/i })
Expected: visible
Error: strict mode violation: getByRole('button', { name: /^inviter un contrôleur$/i }) resolved to 2 elements:
    1) <button data-ev-action="" class="relative inline-flex items-center justify-center gap-2 font-semibold cursor-pointer select-none transition-[background-color,border-color,color,filter,transform] duration-fast ease-standard motion-safe:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background min-h-11 px-5 text-sm rounded-full bg-primary text-primary-foregro…>…</button> aka getByRole('button', { name: 'Inviter un contrôleur' }).first()
    2) <button data-ev-action="" class="relative inline-flex items-center justify-center cursor-pointer select-none transition-[background-color,border-color,color,filter,transform] duration-fast ease-standard motion-safe:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background min-h-14 px-7 rounded-full gap-2.5 bg-primary hover:bg-primary-hover border border-tra…>…</button> aka getByRole('button', { name: 'Inviter un contrôleur' }).nth(1)

Call log:
  - Inviter un contrôleur : affichée getByRole('button', { name: /^inviter un contrôleur$/i }) with timeout 30000ms
  - waiting for getByRole('button', { name: /^inviter un contrôleur$/i })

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
          - generic [ref=e48]:
            - heading "Équipe de contrôle" [level=1] [ref=e49]
            - paragraph [ref=e50]: "Les personnes qui scannent les billets à l’entrée de vos événements : leur état, leur porte et leurs espèces, événement par événement."
          - region [ref=e51]:
            - generic [ref=e52]:
              - generic [ref=e53]:
                - heading "Vos contrôleurs" [level=2] [ref=e54]
                - paragraph [ref=e55]: 4 contrôleurs · 4 prêts · 1 en attente
                - status [ref=e56]: Mis à jour à 15:02
              - generic [ref=e58]:
                - button "Actualiser" [ref=e59] [cursor=pointer]
                - button "Inviter un contrôleur" [ref=e68] [cursor=pointer]
            - status [ref=e75]:
              - generic [ref=e80]:
                - paragraph [ref=e81]: "« Grande soirée du Monument de la Renaissance » : porte sans contrôleur"
                - generic [ref=e82]: "Accès carré, Porte Sud : personne ne contrôle cette porte. Choisissez-la pour un contrôleur avec « Modifier »."
              - link "Modifier les portes et les couleurs" [ref=e84] [cursor=pointer]:
                - /url: /partner/events/27e654ca-ce08-4efe-9f57-52909d2583e4/edit?etape=controle
            - group [ref=e86]:
              - generic "Portes et couleurs" [ref=e87] [cursor=pointer]
            - generic [ref=e88]:
              - generic [ref=e89]:
                - generic [ref=e90]:
                  - generic [ref=e91]: Rechercher
                  - textbox "Rechercher" [ref=e97]:
                    - /placeholder: Nom ou numéro
                - generic [ref=e98]:
                  - generic [ref=e99]: Événement
                  - combobox "Événement" [ref=e102] [cursor=pointer]:
                    - option "Tous les événements" [selected]
                    - option "Brunch électro des Almadies · 13 déc. 2026 à 12:00 (passé)"
                    - option "Soirée en cours 4919bb9c · 17 déc. 2026 à 14:35"
                    - option "Soirée en cours bc7561c1 · 17 déc. 2026 à 14:35"
                    - option "Soirée en cours c5c976bb · 17 déc. 2026 à 14:35"
                    - option "Nuit du Sabar — édition d’automne · 17 déc. 2026 à 15:45"
                    - option "Croisière musicale vers Gorée · 17 déc. 2026 à 19:00 (passé)"
                    - option "Concert des Lumières de Gorée · 18 déc. 2026 à 11:00"
                    - option "Grande soirée du Monument de la Renaissance · 20 déc. 2026 à 20:00"
                    - option "Carte B arrêt de vente ee6ae8f8 · 23 déc. 2026 à 20:00"
                    - option "Carte B suspension 6e169292 · 23 déc. 2026 à 20:00"
                    - option "Festival Jazz sur le Fleuve · 29 déc. 2026 à 18:00"
                    - option "Soirée Kora & Lumières · 3 janv. 2027 à 20:30"
                    - option "Matinée gospel et chorales · 10 janv. 2027 à 10:00"
                    - option "Concert acoustique au jardin · 26 janv. 2027 à 19:00"
              - group "Filtrer l’équipe" [ref=e103]:
                - button "Tous" [pressed] [ref=e104] [cursor=pointer]
                - button "Prêts" [ref=e105] [cursor=pointer]
                - button "En attente" [ref=e106] [cursor=pointer]
                - button "Sans porte" [ref=e107] [cursor=pointer]
                - button "À relancer" [ref=e108] [cursor=pointer]
            - generic [ref=e109]:
              - generic [ref=e110]:
                - paragraph [ref=e111]: Vous (organisatrice) — toutes les portes
                - paragraph [ref=e112]: Vous scannez vos événements dont le contrôle est ouvert, à toutes les portes ou à une porte choisie, et vous vendez au guichet.
              - link "Scanner les billets" [ref=e113] [cursor=pointer]:
                - /url: /partner/scan
            - list "Contrôleurs de l’équipe" [ref=e116]:
              - listitem [ref=e117]:
                - generic [ref=e118]:
                  - generic [ref=e119]:
                    - generic [ref=e120]:
                      - paragraph [ref=e121]: Ibrahima Gueye
                      - paragraph [ref=e122]: Actif depuis le 17 déc. 2026
                    - generic [ref=e123]: Prêt
                  - generic [ref=e125]:
                    - paragraph [ref=e126]: 70 000 01 06
                    - generic [ref=e127]:
                      - link "Appeler Ibrahima Gueye" [ref=e128] [cursor=pointer]:
                        - /url: tel:+221700000106
                        - generic [ref=e131]: Appeler
                      - link "Écrire à Ibrahima Gueye sur WhatsApp" [ref=e132] [cursor=pointer]:
                        - /url: https://wa.me/221700000106?text=Bonjour%20Ibrahima%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Nuit%20du%20Sabar%20%E2%80%94%20%C3%A9dition%20d%E2%80%99automne%20%C2%BB%20le%2017%20d%C3%A9c.%202026%20%C3%A0%2015%3A45%2C%20Entr%C3%A9e%20principale.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                        - generic [ref=e135]: WhatsApp
                  - list "Événements de Ibrahima Gueye" [ref=e138]:
                    - listitem [ref=e139]:
                      - paragraph [ref=e140]: Nuit du Sabar — édition d’automne · 17 déc. 2026 à 15:45
                      - paragraph [ref=e141]: "Point d’entrée : Entrée principale"
                      - paragraph [ref=e142]: "Laisse entrer : toutes les catégories"
                      - generic [ref=e143]:
                        - generic [ref=e144]: Espèces autorisées
                        - generic [ref=e146]:
                          - link "Caisse ouverte" [ref=e147] [cursor=pointer]:
                            - /url: /partner/events/8f6a3e0a-f6c4-4629-bbcc-111b7e909240?tab=caisse
                          - link "32 entrées · dernier scan à 14:48" [ref=e148] [cursor=pointer]:
                            - /url: /partner/events/8f6a3e0a-f6c4-4629-bbcc-111b7e909240?tab=entrees
                      - button "Modifier" [ref=e150] [cursor=pointer]
                  - 'button "Plus : Ibrahima Gueye" [ref=e159] [cursor=pointer]':
                    - generic [ref=e166]:
                      - text: Plus
                      - generic [ref=e167]: ": Ibrahima Gueye"
              - listitem [ref=e168]:
                - generic [ref=e169]:
                  - generic [ref=e170]:
                    - generic [ref=e171]:
                      - paragraph [ref=e172]: Lamine Cissé
                      - paragraph [ref=e173]: Actif depuis le 17 déc. 2026
                    - generic [ref=e174]: Prêt
                  - generic [ref=e176]:
                    - paragraph [ref=e177]: 70 000 01 08
                    - generic [ref=e178]:
                      - link "Appeler Lamine Cissé" [ref=e179] [cursor=pointer]:
                        - /url: tel:+221700000108
                        - generic [ref=e182]: Appeler
                      - link "Écrire à Lamine Cissé sur WhatsApp" [ref=e183] [cursor=pointer]:
                        - /url: https://wa.me/221700000108?text=Bonjour%20Lamine%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Nuit%20du%20Sabar%20%E2%80%94%20%C3%A9dition%20d%E2%80%99automne%20%C2%BB%20le%2017%20d%C3%A9c.%202026%20%C3%A0%2015%3A45%2C%20Entr%C3%A9e%20principale.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                        - generic [ref=e186]: WhatsApp
                  - generic [ref=e188]:
                    - list "Événements de Lamine Cissé" [ref=e189]:
                      - listitem [ref=e190]:
                        - paragraph [ref=e191]: Nuit du Sabar — édition d’automne · 17 déc. 2026 à 15:45
                        - paragraph [ref=e192]: "Point d’entrée : Entrée principale"
                        - paragraph [ref=e193]: "Laisse entrer : toutes les catégories"
                        - generic [ref=e194]:
                          - generic [ref=e195]: Espèces autorisées
                          - link "21 entrées · dernier scan à 14:44" [ref=e198] [cursor=pointer]:
                            - /url: /partner/events/8f6a3e0a-f6c4-4629-bbcc-111b7e909240?tab=entrees
                        - button "Modifier" [ref=e200] [cursor=pointer]
                    - group [ref=e207]:
                      - generic "Événements passés" [ref=e208] [cursor=pointer]
                  - 'button "Plus : Lamine Cissé" [ref=e211] [cursor=pointer]':
                    - generic [ref=e218]:
                      - text: Plus
                      - generic [ref=e219]: ": Lamine Cissé"
              - listitem [ref=e220]:
                - generic [ref=e221]:
                  - generic [ref=e222]:
                    - generic [ref=e223]:
                      - paragraph [ref=e224]: Mamadou Sall
                      - paragraph [ref=e225]: Actif depuis le 17 déc. 2026
                    - generic [ref=e226]: Prêt
                  - generic [ref=e228]:
                    - paragraph [ref=e229]: 70 000 01 10
                    - generic [ref=e230]:
                      - link "Appeler Mamadou Sall" [ref=e231] [cursor=pointer]:
                        - /url: tel:+221700000110
                        - generic [ref=e234]: Appeler
                      - link "Écrire à Mamadou Sall sur WhatsApp" [ref=e235] [cursor=pointer]:
                        - /url: https://wa.me/221700000110?text=Bonjour%20Mamadou%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Grande%20soir%C3%A9e%20du%20Monument%20de%20la%20Renaissance%20%C2%BB%20le%2020%20d%C3%A9c.%202026%20%C3%A0%2020%3A00%2C%20porte%20Porte%20Nord.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                        - generic [ref=e238]: WhatsApp
                  - list "Événements de Mamadou Sall" [ref=e241]:
                    - listitem [ref=e242]:
                      - paragraph [ref=e243]: Grande soirée du Monument de la Renaissance · 20 déc. 2026 à 20:00
                      - paragraph [ref=e244]: "Porte : Porte Nord · Entrée générale"
                      - generic [ref=e245]:
                        - generic [ref=e246]: "Laisse entrer :"
                        - generic [ref=e247]:
                          - generic [ref=e249]: SIMPLE
                          - generic [ref=e250]: ", pastille blanc"
                        - generic [ref=e251]:
                          - generic [ref=e253]: VIP
                          - generic [ref=e254]: ", pastille or"
                        - generic [ref=e255]:
                          - generic [ref=e257]: VVIP
                          - generic [ref=e258]: ", pastille violet"
                      - generic [ref=e259]:
                        - generic [ref=e260]: Sans espèces
                        - generic [ref=e262]: Aucune entrée
                      - button "Modifier" [ref=e265] [cursor=pointer]
                  - 'button "Plus : Mamadou Sall" [ref=e274] [cursor=pointer]':
                    - generic [ref=e281]:
                      - text: Plus
                      - generic [ref=e282]: ": Mamadou Sall"
              - listitem [ref=e283]:
                - generic [ref=e284]:
                  - generic [ref=e285]:
                    - generic [ref=e286]:
                      - paragraph [ref=e287]: Seynabou Ba
                      - paragraph [ref=e288]: Actif depuis le 17 déc. 2026
                    - generic [ref=e289]: Prêt
                  - generic [ref=e291]:
                    - paragraph [ref=e292]: 70 000 01 07
                    - generic [ref=e293]:
                      - link "Appeler Seynabou Ba" [ref=e294] [cursor=pointer]:
                        - /url: tel:+221700000107
                        - generic [ref=e297]: Appeler
                      - link "Écrire à Seynabou Ba sur WhatsApp" [ref=e298] [cursor=pointer]:
                        - /url: https://wa.me/221700000107?text=Bonjour%20Seynabou%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Nuit%20du%20Sabar%20%E2%80%94%20%C3%A9dition%20d%E2%80%99automne%20%C2%BB%20le%2017%20d%C3%A9c.%202026%20%C3%A0%2015%3A45%2C%20Entr%C3%A9e%20VIP.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                        - generic [ref=e301]: WhatsApp
                  - list "Événements de Seynabou Ba" [ref=e304]:
                    - listitem [ref=e305]:
                      - paragraph [ref=e306]: Nuit du Sabar — édition d’automne · 17 déc. 2026 à 15:45
                      - paragraph [ref=e307]: "Point d’entrée : Entrée VIP"
                      - paragraph [ref=e308]: "Laisse entrer : toutes les catégories"
                      - generic [ref=e309]:
                        - generic [ref=e310]: Espèces autorisées
                        - link "10 entrées · dernier scan à 14:40" [ref=e313] [cursor=pointer]:
                          - /url: /partner/events/8f6a3e0a-f6c4-4629-bbcc-111b7e909240?tab=entrees
                      - button "Modifier" [ref=e315] [cursor=pointer]
                  - 'button "Plus : Seynabou Ba" [ref=e324] [cursor=pointer]':
                    - generic [ref=e331]:
                      - text: Plus
                      - generic [ref=e332]: ": Seynabou Ba"
            - region [ref=e333]:
              - heading "Invitations" [level=3] [ref=e334]
              - list "Invitations" [ref=e335]:
                - listitem [ref=e336]:
                  - generic [ref=e337]:
                    - generic [ref=e338]:
                      - paragraph [ref=e339]: Fa*** M***
                      - generic [ref=e340]: Invitation envoyée
                    - paragraph [ref=e342]: "Envoyée le jeu. 17 déc. 2026 à 14:51. Fa*** M*** doit accepter avant le dim. 20 déc. 2026 à 14:51. Événements : « Festival Jazz sur le Fleuve »."
                  - generic [ref=e344]:
                    - button "Renvoyer l’invitation" [ref=e345] [cursor=pointer]
                    - 'button "Plus : Fa*** M***" [ref=e348] [cursor=pointer]':
                      - generic [ref=e355]:
                        - text: Plus
                        - generic [ref=e356]: ": Fa*** M***"
            - button "Inviter un contrôleur" [ref=e358] [cursor=pointer]:
              - generic [ref=e364]:
                - text: Inviter
                - generic [ref=e365]: un contrôleur
    - navigation "Navigation rapide":
      - generic [ref=e366]:
        - link "Accueil" [ref=e367] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e374] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e378] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e386] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e390] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e395]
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
      |                                                ^ Error: Inviter un contrôleur : affichée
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
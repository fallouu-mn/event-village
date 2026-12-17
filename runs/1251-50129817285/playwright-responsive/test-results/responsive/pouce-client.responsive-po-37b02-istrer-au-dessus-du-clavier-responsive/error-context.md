# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pouce-client.responsive.spec.ts >> pouce client · sombre · client >> point 5 — profil : barre dès qu’il y a quelque chose à enregistrer, au-dessus du clavier
- Location: e2e/pouce-client.responsive.spec.ts:234:13

# Error details

```
Error: enregistrer le profil : bord droit à 320 px

expect(received).toBeLessThanOrEqual(expected)

Expected: <= 305
Received:    332
```

# Page snapshot

```yaml
- generic [ref=e1]:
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
          - button "Notifications, 13 non lues" [ref=e27] [cursor=pointer]:
            - generic [aria-hidden] [ref=e31]: "13"
          - link "Mon profil (Fatou Mbaye)" [ref=e32] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e33]: FM
    - main [ref=e35]:
      - generic [ref=e37]:
        - generic [ref=e40]:
          - heading "Mon profil" [level=1] [ref=e41]
          - paragraph [ref=e42]: Vos coordonnées, vos préférences et la sécurité de votre compte.
        - region [ref=e43]:
          - generic [ref=e44]:
            - generic [aria-hidden] [ref=e45]: FM
            - button "Choisir une photo" [ref=e47] [cursor=pointer]
            - paragraph [ref=e54]: JPEG, PNG ou WebP, 2 Mo au plus.
          - generic [ref=e55]:
            - heading "Fatou Mbaye" [level=2] [ref=e56]
            - generic [ref=e57]:
              - generic [ref=e58]:
                - term [ref=e59]:
                  - generic [ref=e62]: Téléphone
                - definition [ref=e63]: +221 70 000 01 05
              - generic [ref=e64]:
                - term [ref=e65]:
                  - generic [ref=e69]: Email
                - definition [ref=e70]: fatou.mbaye@demo.eventvillage.local
              - generic [ref=e71]:
                - term [ref=e72]:
                  - generic [ref=e76]: "Rôle :"
                - definition [ref=e77]: Client
              - generic [ref=e78]:
                - term [ref=e79]:
                  - generic [ref=e83]: Statut du compte
                - definition [ref=e84]: Compte actif
        - region [ref=e85]:
          - heading "Votre année 2026" [level=2] [ref=e86]
          - generic [ref=e87]:
            - generic [ref=e88]:
              - term [ref=e89]: Ce mois-ci
              - definition [ref=e90]: 40 425 F CFA
              - definition [ref=e91]: dépensés
            - generic [ref=e92]:
              - term [ref=e93]: Cette année
              - definition [ref=e94]: 40 425 F CFA
              - definition [ref=e95]: dépensés
            - generic [ref=e96]:
              - term [ref=e97]: Sorties cette année
              - definition [ref=e98]: 2 sorties
        - region [ref=e99]:
          - heading "Mes informations" [level=2] [ref=e100]
          - generic [ref=e101]:
            - generic [ref=e102]:
              - generic [ref=e103]:
                - generic [ref=e104]: Prénom
                - textbox "Prénom" [active] [ref=e106]: Fatou Essai
              - generic [ref=e107]:
                - generic [ref=e108]: Nom
                - textbox "Nom" [ref=e110]: Mbaye
            - generic [ref=e111]:
              - generic [ref=e112]: Adresse email
              - textbox "Adresse email" [ref=e114]: fatou.mbaye.pro@demo.eventvillage.local
              - paragraph [ref=e115]: "Recommandé : recevez vos billets et confirmations par email"
            - status [ref=e116]:
              - generic [ref=e122]:
                - paragraph [ref=e123]: Adresse email non vérifiée
                - generic [ref=e124]: "fatou.mbaye.pro@demo.eventvillage.local : ouvrez le lien reçu par email pour la vérifier. En attendant, connectez-vous avec votre numéro."
              - button "Recevoir le lien de vérification" [ref=e126] [cursor=pointer]
            - generic [ref=e134]:
              - button "Enregistrer le profil" [ref=e135] [cursor=pointer]
              - button "Annuler" [ref=e143] [cursor=pointer]
          - generic [ref=e145]:
            - generic [ref=e146]:
              - paragraph [ref=e147]: Numéro de téléphone
              - paragraph [ref=e148]: Un code envoyé au nouveau numéro confirme le changement.
            - button "Changer de numéro" [ref=e149] [cursor=pointer]
          - generic [ref=e151]:
            - generic [ref=e152]:
              - paragraph [ref=e153]: Mot de passe
              - paragraph [ref=e154]: Les autres appareils seront déconnectés.
            - button "Changer de mot de passe" [ref=e155] [cursor=pointer]
        - region [ref=e157]:
          - heading "Mon activité" [level=2] [ref=e158]
          - list [ref=e159]:
            - listitem [ref=e160]:
              - link "Mes billets Vos billets, leur QR code et vos transferts" [ref=e161] [cursor=pointer]:
                - /url: /tickets
                - generic [ref=e166]:
                  - generic [ref=e167]: Mes billets
                  - generic [ref=e168]: Vos billets, leur QR code et vos transferts
            - listitem [ref=e171]:
              - link "Mes favoris Les événements que vous avez gardés avec le cœur" [ref=e172] [cursor=pointer]:
                - /url: /profile/favoris
                - generic [ref=e177]:
                  - generic [ref=e178]: Mes favoris
                  - generic [ref=e179]: Les événements que vous avez gardés avec le cœur
            - listitem [ref=e182]:
              - link "Mes paiements L’historique de vos paiements et de vos remboursements" [ref=e183] [cursor=pointer]:
                - /url: /profile/payments
                - generic [ref=e188]:
                  - generic [ref=e189]: Mes paiements
                  - generic [ref=e190]: L’historique de vos paiements et de vos remboursements
            - listitem [ref=e193]:
              - link "Portefeuille de parrainage Vos gains de parrainage et vos demandes de retrait" [ref=e194] [cursor=pointer]:
                - /url: /wallet
                - generic [ref=e200]:
                  - generic [ref=e201]: Portefeuille de parrainage
                  - generic [ref=e202]: Vos gains de parrainage et vos demandes de retrait
        - region [ref=e205]:
          - heading "Préférences" [level=2] [ref=e206]
          - link "Préférences de notification Rappels, changements d’événement, SMS et notifications sur cet appareil" [ref=e207] [cursor=pointer]:
            - /url: /profile/notifications
            - generic [ref=e213]:
              - generic [ref=e214]: Préférences de notification
              - generic [ref=e215]: Rappels, changements d’événement, SMS et notifications sur cet appareil
          - generic [ref=e218]:
            - heading "Affichage" [level=3] [ref=e219]
            - group "Affichage" [ref=e220]:
              - button "Clair" [ref=e221] [cursor=pointer]
              - button "Sombre" [pressed] [ref=e229] [cursor=pointer]
              - button "Système" [ref=e233] [cursor=pointer]
        - region [ref=e237]:
          - generic [ref=e243]:
            - heading "Sécurité" [level=2] [ref=e244]
            - paragraph [ref=e245]: « Se déconnecter » ferme seulement cet appareil.
          - button "Se déconnecter" [ref=e246] [cursor=pointer]
          - button "Déconnecter tous mes appareils" [ref=e253] [cursor=pointer]
          - button "Supprimer mon compte" [ref=e260] [cursor=pointer]
  - contentinfo [ref=e268]:
    - heading "Pied de page" [level=2] [ref=e269]
    - navigation "Aide" [ref=e271]:
      - list [ref=e272]:
        - listitem [ref=e273]:
          - link "Aide" [ref=e274] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e276]:
          - link "Conditions" [ref=e277] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e278]:
          - link "Confidentialité" [ref=e279] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e280]:
          - link "Mentions légales" [ref=e281] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e282]:
      - generic [ref=e283]: © Event Village 2026
  - alert [ref=e284]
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
> 65  |         expect(right, `${what} : bord droit à 320 px`).toBeLessThanOrEqual(305);
      |                                                        ^ Error: enregistrer le profil : bord droit à 320 px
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
  84  |                 const [qr, button] = [await card.getByRole('img', { name: /QR/i }).first().boundingBox(), await transfer.boundingBox()];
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
```
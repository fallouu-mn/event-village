# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · fumee-superadmin >> adm-etablissement — Fiche d’un établissement en attente de validation
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Le Comptoir de la Médina', exact: true, level: 1 })
Expected: visible
Timeout: 30000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: 'Le Comptoir de la Médina', exact: true, level: 1 }) with timeout 30000ms
  - waiting for getByRole('heading', { name: 'Le Comptoir de la Médina', exact: true, level: 1 })

```

```yaml
- banner:
  - button "Ouvrir le menu"
  - link "Event Village, accueil":
    - /url: /
  - button "Ouvrir la recherche"
  - 'button "Mode d''affichage : passer en mode clair"'
  - button "Notifications"
  - link "Mon profil (Elhadji SuperAdmin)":
    - /url: /profile
- main:
  - link "Retour aux établissements":
    - /url: /admin/venues
  - heading "Fiche de l’établissement" [level=1]
  - alert:
    - heading "Fiche indisponible" [level=3]
    - paragraph: Par sécurité, saisissez de nouveau votre mot de passe pour continuer dans l’administration.
    - button "Réessayer"
- navigation "Navigation rapide":
  - link "Accueil":
    - /url: /admin/dashboard
  - link "Validation":
    - /url: /admin/events
  - link "Comptes":
    - /url: /admin/users
  - link "Finance":
    - /url: /admin/finance
  - link "Audit":
    - /url: /admin/audit
- alert
- alertdialog "Confirmez votre mot de passe":
  - heading "Confirmez votre mot de passe" [level=2]
  - paragraph: Par sécurité, votre mot de passe est redemandé toutes les 12 heures dans l’administration.
  - button "Fermer"
  - text: Mot de passe (obligatoire)
  - textbox "Mot de passe (obligatoire)"
  - button "Continuer"
  - button "Se déconnecter"
```

# Test source

```ts
  45  |     path: (ids: DemoIds | null) => string;
  46  |     /** Contenu utile affiché (défaut : un titre de niveau 1 visible). */
  47  |     ready?: (page: Page) => Promise<void>;
  48  |     /** État à contrôler (onglet, fenêtre ouverte…), rejoué après chaque chargement. */
  49  |     actions?: (page: Page) => Promise<void>;
  50  |     /** Caméra simulée (scanner démarré). */
  51  |     fakeCamera?: boolean;
  52  |     /** Contrôle aussi en paysage (scanner). */
  53  |     paysage?: boolean;
  54  |     /** Statut HTTP attendu du document (404 de la page introuvable). */
  55  |     expectStatus?: number;
  56  |     /** Références légitimes à ne pas lire comme des valeurs techniques (même mécanisme que les captures, lot UX-B : référence de paiement). */
  57  |     references?: readonly RegExp[];
  58  |     /** Requêtes en échec attendues (404 d'une page introuvable). */
  59  |     allowFailures?: RegExp[];
  60  |     /**
  61  |      * Lot 10b, généralisé au lot 11b (ancien champ `salles`) : page des services, salles de fête (app/halls,
  62  |      * app/partner/halls) ou tables (app/tables, app/partner/tables, app/admin/venues), en 404 pour une partie d'entre elles
  63  |      * tant que l'interrupteur de leur service est fermé : features.halls_enabled et features.tables_enabled ouverts le temps
  64  |      * du test, sous le verrou entre les workers (e2e/support/services-switch.ts).
  65  |      */
  66  |     services?: boolean;
  67  | }
  68  | 
  69  | /** Largeurs contrôlées, et hauteur de la fenêtre à chaque largeur (téléphones, tablette portrait, tablette paysage, ordinateur). */
  70  | export const RESPONSIVE_WIDTHS = [
  71  |     { width: 320, height: 568 },
  72  |     { width: 360, height: 800 },
  73  |     { width: 390, height: 844 },
  74  |     { width: 768, height: 1024 },
  75  |     { width: 1024, height: 768 },
  76  |     { width: 1440, height: 900 },
  77  | ] as const;
  78  | 
  79  | /** Largeurs capturées (en clair et en sombre). */
  80  | export const RESPONSIVE_CAPTURE_WIDTHS: readonly number[] = [360, 768, 1440];
  81  | 
  82  | /** Paysage du scanner : téléphone tenu en largeur (petit et moyen). */
  83  | export const RESPONSIVE_LANDSCAPE = [
  84  |     { width: 640, height: 360 },
  85  |     { width: 844, height: 390 },
  86  | ] as const;
  87  | 
  88  | /** Au plus cette largeur : téléphone (tableaux interdits, cartes attendues). */
  89  | export const PHONE_MAX_WIDTH = 390;
  90  | 
  91  | function ids(i: DemoIds | null): DemoIds {
  92  |     if (!i) throw new Error('[e2e] page dépendant du seed de démonstration appelée sans identifiants');
  93  |     return i;
  94  | }
  95  | 
  96  | async function title(page: Page): Promise<void> {
  97  |     await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible({ timeout: 30_000 });
  98  | }
  99  | 
  100 | function pilotage(key: keyof DemoIds['events'], tab?: string) {
  101 |     return (i: DemoIds | null) => `/partner/events/${ids(i).events[key].id}${tab ? `?tab=${tab}` : ''}`;
  102 | }
  103 | 
  104 | async function tabSelected(page: Page, name: RegExp): Promise<void> {
  105 |     await title(page);
  106 |     await expect(page.getByRole('tab', { name, selected: true })).toBeVisible({ timeout: 30_000 });
  107 | }
  108 | 
  109 | async function scannerStart(page: Page): Promise<void> {
  110 |     await expect(page.getByRole('heading', { level: 1, name: /^commencer le contr[ôo]le$/i })).toBeVisible({ timeout: 30_000 });
  111 | }
  112 | 
  113 | async function scannerStarted(page: Page): Promise<void> {
  114 |     // Rechargé à chaque largeur : le scanner reprend le contrôle déjà démarré (reprise du lot 7, A10) ; l'écran de départ
  115 |     // n'apparaît qu'au premier chargement (run 439 : attente de l'écran de départ à 360 px, jamais affiché).
  116 |     const start = page.getByRole('heading', { level: 1, name: /^commencer le contr[ôo]le$/i });
  117 |     const camera = page.getByRole('button', { name: /^caméra$/i });
  118 |     await expect(start.or(camera).first()).toBeVisible({ timeout: 30_000 });
  119 |     if (await start.isVisible()) await page.getByRole('button', { name: /^commencer le contr[ôo]le$/i }).click();
  120 |     // Reprise : la caméra attend le geste « Reprendre le contrôle » (A10)
  121 |     const resume = page.getByRole('button', { name: /^reprendre le contr[ôo]le$/i });
  122 |     const needsResume = await resume.waitFor({ state: 'visible', timeout: 3_000 }).then(() => true, () => false); // absent : caméra déjà relancée
  123 |     if (needsResume) await resume.click();
  124 |     await expect(page.getByRole('button', { name: /^caméra$/i })).toHaveAttribute('aria-pressed', 'true');
  125 |     await page.waitForFunction(() => Array.from(document.querySelectorAll('video')).some((v) => v.readyState >= 2), null, { timeout: 30_000 });
  126 | }
  127 | 
  128 | // ── Lot 10b : salles de fête (salles et réservation du seed de démonstration, DemoIds.halls) ──────────────
  129 | 
  130 | /**
  131 |  * Préchargement de « Voir le détail » de la notification « Réservation demandée » du client (graine v5) : 404 tant que
  132 |  * l'interrupteur des salles est fermé. Même motif que HALL_RESERVATION_PREFETCH de screens.ts (recopié : ce module reste
  133 |  * sans dépendance vers les écrans, il est lu par tests/schema/design1c-responsive.test.ts).
  134 |  */
  135 | const HALL_RESERVATION_PREFETCH = /\/halls\/reservations\/[0-9a-f-]{36}(\?_rsc=[^/]*)?$/;
  136 | 
  137 | function hallOf(i: DemoIds | null, key: DemoHallKey): DemoIds['halls'][DemoHallKey] {
  138 |     return ids(i).halls[key];
  139 | }
  140 | 
  141 | async function titled(page: Page, name: RegExp | string): Promise<void> {
  142 |     const heading = typeof name === 'string'
  143 |         ? page.getByRole('heading', { level: 1, name, exact: true })
  144 |         : page.getByRole('heading', { level: 1, name });
> 145 |     await expect(heading).toBeVisible({ timeout: 30_000 });
      |                           ^ Error: expect(locator).toBeVisible() failed
  146 | }
  147 | 
  148 | /** Titre de niveau 1 : nom d'une salle du seed (lu dans demo-ids.json, comme l'adresse de la page). */
  149 | function hallTitle(key: DemoHallKey) {
  150 |     return async (page: Page): Promise<void> => { await titled(page, readDemoIds().halls[key].name); };
  151 | }
  152 | 
  153 | async function hallsCatalogReady(page: Page): Promise<void> {
  154 |     await titled(page, /^salles de fête$/i);
  155 |     const name = readDemoIds().halls.validee.name;
  156 |     await expect(page.getByRole('heading', { level: 3, name, exact: true }), `salle « ${name} » au catalogue`).toBeVisible();
  157 | }
  158 | 
  159 | async function myHallReservationsReady(page: Page): Promise<void> {
  160 |     await titled(page, /^mes réservations$/i);
  161 |     await expect(page.getByRole('tab', { name: /^à venir/i, selected: true })).toBeVisible();
  162 |     const name = readDemoIds().halls.validee.name;
  163 |     await expect(page.getByRole('heading', { level: 3, name, exact: true }), `réservation de « ${name} » en attente de paiement`).toBeVisible();
  164 | }
  165 | 
  166 | async function partnerHallsReady(page: Page): Promise<void> {
  167 |     await titled(page, /^mes salles$/i);
  168 |     const { validee, enAttente, refusee } = readDemoIds().halls;
  169 |     for (const h of [validee, enAttente, refusee]) {
  170 |         await expect(page.getByRole('heading', { level: 2, name: h.name, exact: true }), `salle « ${h.name} » (${h.validationStatus})`).toBeVisible();
  171 |     }
  172 | }
  173 | 
  174 | async function partnerHallSheetReady(page: Page): Promise<void> {
  175 |     await hallTitle('validee')(page);
  176 |     const calendar = page.locator('#calendrier');
  177 |     await expect(calendar.getByRole('heading', { level: 2, name: /^calendrier des réservations$/i })).toBeVisible();
  178 |     await expect(calendar.locator('[aria-busy="true"]'), 'réservations du mois chargées').toHaveCount(0, { timeout: 30_000 });
  179 | }
  180 | 
  181 | async function adminHallsReady(page: Page): Promise<void> {
  182 |     await titled(page, /^salles à valider$/i);
  183 |     const name = readDemoIds().halls.enAttente.name;
  184 |     await expect(page.getByRole('link', { name, exact: true }).filter({ visible: true }).first(), `salle « ${name} » en attente de validation`).toBeVisible();
  185 | }
  186 | 
  187 | // ── Lot 11b : tables (établissements, réservations et fermeture du seed de démonstration, DemoIds.tables) ──────
  188 | 
  189 | function venueOf(i: DemoIds | null, key: DemoVenueKey): DemoIds['tables'][DemoVenueKey] {
  190 |     return ids(i).tables[key];
  191 | }
  192 | 
  193 | function tableReservationOf(i: DemoIds | null, key: DemoTableReservationKey): DemoIds['tables']['reservations'][DemoTableReservationKey] {
  194 |     return ids(i).tables.reservations[key];
  195 | }
  196 | 
  197 | /** Titre de niveau 1 : nom d'un établissement du seed (lu dans demo-ids.json, comme l'adresse de la page). */
  198 | function venueTitle(key: DemoVenueKey) {
  199 |     return async (page: Page): Promise<void> => { await titled(page, readDemoIds().tables[key].name); };
  200 | }
  201 | 
  202 | /**
  203 |  * Fiche du restaurant, choix dans l'adresse (booking-choice) : jour de la réservation en attente de paiement du seed, 20:00,
  204 |  * 4 personnes ; plan de salle au créneau (table de la réservation du seed prise) et devis de la base.
  205 |  */
  206 | function venueChoicePath(i: DemoIds | null): string {
  207 |     const day = tableReservationOf(i, 'attentePaiement').date;
  208 |     return `/tables/${venueOf(i, 'restaurant').id}?${new URLSearchParams({ date: day, time: '20:00', guests: '4' }).toString()}`;
  209 | }
  210 | 
  211 | async function tablesSearchReady(page: Page): Promise<void> {
  212 |     await titled(page, /^réserver une table$/i);
  213 |     const name = readDemoIds().tables.restaurant.name;
  214 |     await expect(page.getByRole('heading', { level: 3, name, exact: true }), `établissement « ${name} » dans la recherche`).toBeVisible({ timeout: 30_000 });
  215 | }
  216 | 
  217 | async function venueSheetReady(page: Page): Promise<void> {
  218 |     await venueTitle('restaurant')(page);
  219 |     await expect(page.getByRole('heading', { level: 2, name: /^réserver une table$/i })).toBeVisible();
  220 | }
  221 | 
  222 | async function venueSheetPlanReady(page: Page): Promise<void> {
  223 |     await venueSheetReady(page);
  224 |     const name = readDemoIds().tables.restaurant.name;
  225 |     await expect(page.getByRole('group', { name: `Plan de salle de ${name} à 20 h`, exact: true }), 'plan de salle au créneau choisi').toBeVisible({ timeout: 30_000 });
  226 |     await expect(page.getByText(/^total à payer$/i).first(), 'devis de la base (acompte de 4 personnes)').toBeVisible({ timeout: 30_000 });
  227 | }
  228 | 
  229 | async function myTableReservationsReady(page: Page): Promise<void> {
  230 |     await titled(page, /^mes réservations$/i);
  231 |     await expect(page.getByRole('tab', { name: /^à venir/i, selected: true })).toBeVisible();
  232 |     const { restaurant, jardin } = readDemoIds().tables;
  233 |     for (const v of [restaurant, jardin]) {
  234 |         await expect(page.getByRole('heading', { level: 3, name: v.name, exact: true }).first(), `réservation à « ${v.name} »`).toBeVisible();
  235 |     }
  236 | }
  237 | 
  238 | async function reminderReady(page: Page): Promise<void> {
  239 |     await venueTitle('jardin')(page);
  240 |     await expect(page.getByRole('heading', { level: 2, name: /^votre table vous attend à /i }), 'carte du rappel').toBeVisible();
  241 | }
  242 | 
  243 | async function partnerVenuesReady(page: Page): Promise<void> {
  244 |     await titled(page, /^mes établissements$/i);
  245 |     const t = readDemoIds().tables;
```
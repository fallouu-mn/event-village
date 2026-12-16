# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · fumee-superadmin >> adm-salles — Salles à valider
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: salle « Espace Corniche Ouest » en attente de validation

expect(locator).toBeVisible() failed

Locator: getByRole('link', { name: 'Espace Corniche Ouest', exact: true }).visible().first()
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - salle « Espace Corniche Ouest » en attente de validation getByRole('link', { name: 'Espace Corniche Ouest', exact: true }).visible().first() with timeout 15000ms
  - waiting for getByRole('link', { name: 'Espace Corniche Ouest', exact: true }).visible().first()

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
  - heading "Salles à valider" [level=1]
  - paragraph: "Examinez les salles de fête envoyées par les partenaires : validez-les pour les rendre réservables, refusez-les avec un motif, ou suspendez une salle déjà validée."
  - link "Établissements à valider":
    - /url: /admin/venues
  - search "Rechercher une salle":
    - text: Rechercher par nom ou ville
    - searchbox "Rechercher par nom ou ville"
  - tablist "Statut des salles":
    - tab "En attente de validation" [selected]
    - tab "Validée"
    - tab "Refusée"
    - tab "Suspendue"
  - tabpanel "En attente de validation":
    - paragraph: Salles envoyées par les partenaires, les plus anciennes d’abord. Elles restent invisibles des clients tant qu’elles ne sont pas validées.
    - alert:
      - heading "Salles indisponibles" [level=3]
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
  145 |     await expect(heading).toBeVisible({ timeout: 30_000 });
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
> 184 |     await expect(page.getByRole('link', { name, exact: true }).filter({ visible: true }).first(), `salle « ${name} » en attente de validation`).toBeVisible();
      |                                                                                                                                                 ^ Error: salle « Espace Corniche Ouest » en attente de validation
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
  246 |     for (const v of [t.restaurant, t.bar, t.espace, t.jardin]) {
  247 |         await expect(page.getByRole('heading', { level: 2, name: v.name, exact: true }), `établissement « ${v.name} » (${v.validationStatus})`).toBeVisible({ timeout: 30_000 });
  248 |     }
  249 | }
  250 | 
  251 | /** Planning du jour : nom de l'établissement, puis la frise du jour chargée (et la demande à accepter du Petit Jardin). */
  252 | function planningReady(key: DemoVenueKey, withRequest = false) {
  253 |     return async (page: Page): Promise<void> => {
  254 |         await venueTitle(key)(page);
  255 |         await expect(page.locator('#planning-frise'), 'frise du jour').toBeVisible({ timeout: 30_000 });
  256 |         if (withRequest) await expect(page.getByRole('heading', { level: 2, name: /^une demande à accepter$/i }), 'demande du client').toBeVisible({ timeout: 30_000 });
  257 |     };
  258 | }
  259 | 
  260 | /** Détail d'une réservation côté établissement : « 2 personnes à 19 h 30 » (personnes et heure de la réservation du seed). */
  261 | function partnerReservationReady(key: DemoTableReservationKey, guests: number) {
  262 |     return async (page: Page): Promise<void> => {
  263 |         const [h, m] = readDemoIds().tables.reservations[key].time.split(':');
  264 |         const hm = m === '00' ? `${Number(h)} h` : `${Number(h)} h ${m}`;
  265 |         await titled(page, `${guests} personne${guests > 1 ? 's' : ''} à ${hm}`);
  266 |     };
  267 | }
  268 | 
  269 | async function planEditorReady(page: Page): Promise<void> {
  270 |     await titled(page, /^plan de salle$/i);
  271 |     const name = readDemoIds().tables.restaurant.name;
  272 |     await expect(page.getByRole('group', { name: `Plan de salle de ${name}`, exact: true }), 'plan de salle placé').toBeVisible({ timeout: 30_000 });
  273 | }
  274 | 
  275 | async function closuresReady(page: Page): Promise<void> {
  276 |     await titled(page, /^fermetures exceptionnelles$/i);
  277 |     await expect(page.getByRole('heading', { name: /^fermetures à venir$/i })).toBeVisible({ timeout: 30_000 });
  278 | }
  279 | 
  280 | async function adminVenuesReady(page: Page): Promise<void> {
  281 |     await titled(page, /^établissements à valider$/i);
  282 |     const name = readDemoIds().tables.bar.name;
  283 |     await expect(page.getByRole('link', { name, exact: true }).filter({ visible: true }).first(), `établissement « ${name} » en attente de validation`).toBeVisible({ timeout: 30_000 });
  284 | }
```
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · fumee-superadmin >> adm-etablissements — Établissements à valider
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: établissement « Le Comptoir de la Médina » en attente de validation

expect(locator).toBeVisible() failed

Locator: getByRole('link', { name: 'Le Comptoir de la Médina', exact: true }).visible().first()
Expected: visible
Timeout: 30000ms
Error: element(s) not found

Call log:
  - établissement « Le Comptoir de la Médina » en attente de validation getByRole('link', { name: 'Le Comptoir de la Médina', exact: true }).visible().first() with timeout 30000ms
  - waiting for getByRole('link', { name: 'Le Comptoir de la Médina', exact: true }).visible().first()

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
  - heading "Établissements à valider" [level=1]
  - paragraph: "Examinez les restaurants, bars et espaces envoyés par les partenaires pour la réservation de tables : validez-les pour les rendre réservables, refusez-les avec un motif, ou suspendez un établissement déjà validé."
  - link "Salles à valider":
    - /url: /admin/halls
  - search "Rechercher un établissement":
    - text: Rechercher par nom ou ville
    - searchbox "Rechercher par nom ou ville"
  - tablist "Statut des établissements":
    - tab "En attente de validation" [selected]
    - tab "Validé"
    - tab "Refusé"
    - tab "Suspendu"
  - tabpanel "En attente de validation":
    - paragraph: Établissements envoyés par les partenaires, les plus anciens d’abord. Ils restent invisibles des clients tant qu’ils ne sont pas validés.
    - alert:
      - heading "Établissements indisponibles" [level=3]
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
> 283 |     await expect(page.getByRole('link', { name, exact: true }).filter({ visible: true }).first(), `établissement « ${name} » en attente de validation`).toBeVisible({ timeout: 30_000 });
      |                                                                                                                                                         ^ Error: établissement « Le Comptoir de la Médina » en attente de validation
  284 | }
  285 | 
  286 | const P = (p: Omit<ResponsivePage, 'groupe'>): Omit<ResponsivePage, 'groupe'> => p;
  287 | 
  288 | /** Finition 5 (point 2) : identifiant qu'aucun objet ne porte, pour contrôler la page « Cet élément n'est plus disponible ». */
  289 | const OBJET_ABSENT = '00000000-0000-4000-8000-000000000f05';
  290 | const pagePlusDisponible = async (page: Page): Promise<void> => {
  291 |     await expect(page.getByRole('heading', { level: 1, name: 'Cet élément n’est plus disponible' })).toBeVisible({ timeout: 30_000 });
  292 | };
  293 | 
  294 | const PUBLIQUES: Array<Omit<ResponsivePage, 'groupe'>> = [
  295 |     P({ id: 'accueil', titre: 'Accueil', role: 'anonyme', path: () => '/' }),
  296 |     // Lot design 2c (décision 7) : l'accueil connecté aussi (le bloc « Comment ça marche » y est masqué) ;
  297 |     // avec ou sans mise en avant selon le seed de démonstration de la CI.
  298 |     P({ id: 'accueil-connecte', titre: 'Accueil (connecté)', role: 'client', path: () => '/' }),
  299 |     P({ id: 'explorer', titre: 'Explorer', role: 'anonyme', path: () => '/explore' }),
  300 |     P({ id: 'fiche', titre: 'Fiche d’un événement publié', role: 'anonyme', needsIds: true, path: (i) => `/events/${ids(i).events.publie.id}` }),
  301 |     P({ id: 'fiche-en-cours', titre: 'Fiche d’un événement en cours', role: 'anonyme', needsIds: true, path: (i) => `/events/${ids(i).events.ceSoir.id}` }),
  302 |     P({
  303 |         id: 'fiche-introuvable', titre: 'Événement introuvable', role: 'anonyme', path: () => '/events/00000000-0000-4000-8000-000000000404',
  304 |         expectStatus: 404, allowFailures: [/\/api\/events\/[0-9a-f-]{36}(\?.*)?$/, /\/events\/[0-9a-f-]{36}$/],
  305 |     }),
  306 |     // Lot 13f-1 : désabonnement en un clic depuis un message de campagne (lien inconnu ici : la page dit qu'il n'est plus valable)
  307 |     P({ id: 'desabonnement', titre: 'Désabonnement en un clic', role: 'anonyme', path: () => '/d/Ab3De6Gh9K', allowFailures: [/\/api\/d\/[A-Za-z0-9]{10}$/] }),
  308 |     P({ id: 'connexion', titre: 'Connexion', role: 'anonyme', path: () => '/login' }),
  309 |     P({ id: 'inscription', titre: 'Inscription', role: 'anonyme', path: () => '/register' }),
  310 |     P({ id: 'mot-de-passe-oublie', titre: 'Mot de passe oublié', role: 'anonyme', path: () => '/forgot-password' }),
  311 |     P({ id: 'inscription-partenaire', titre: 'Inscription de l’organisatrice', role: 'anonyme', path: () => '/partner/register' }),
  312 |     P({ id: 'aide', titre: 'Aide', role: 'anonyme', path: () => '/aide' }),
  313 |     // Lot 13a-1 : page publique des offres (cartes en défilement horizontal sur téléphone)
  314 |     P({ id: 'offres', titre: 'Offres pour les professionnels', role: 'anonyme', path: () => '/offres' }),
  315 |     // Lot 13e : recherche des prestataires, ouverture d'un espace professionnel depuis un compte client, avis sur un billet utilisé
  316 |     P({ id: 'prestataires', titre: 'Prestataires — recherche', role: 'anonyme', path: () => '/explore/prestataires' }),
  317 |     P({ id: 'pro-ouvrir', titre: 'Ouvrir mon espace professionnel (compte client)', role: 'client', path: () => '/pro/ouvrir' }),
  318 |     P({ id: 'avis-billet', titre: 'Donner mon avis (billet utilisé)', role: 'client', needsIds: true, path: (i) => `/avis/${ids(i).tickets.clientUtilise}` }),
  319 |     // Lot « Légal A » : pages légales publiques (pied de page commun compris), versions, signalement, reçu, encadré avant paiement
  320 |     P({ id: 'conditions', titre: 'Conditions générales', role: 'anonyme', path: () => '/conditions' }),
  321 |     P({ id: 'confidentialite', titre: 'Politique de confidentialité', role: 'anonyme', path: () => '/confidentialite' }),
  322 |     P({ id: 'mentions-legales', titre: 'Mentions légales', role: 'anonyme', path: () => '/mentions-legales' }),
  323 |     P({ id: 'conditions-versions', titre: 'Conditions générales — versions publiées', role: 'anonyme', path: () => '/conditions/versions' }),
  324 |     P({ id: 'conditions-version', titre: 'Conditions générales — version 1.0', role: 'anonyme', path: () => '/conditions/versions/1.0' }),
  325 |     P({ id: 'signaler', titre: 'Signaler un contenu', role: 'client', needsIds: true, path: (i) => `/signaler?type=EVENT&id=${ids(i).events.publie.id}` }),
  326 |     P({ id: 'recu', titre: 'Reçu d’un paiement', role: 'client', needsIds: true, path: (i) => `/recu/${ids(i).payments.success}` }),
  327 |     P({
  328 |         id: 'paiement-encadre', titre: 'Paiement de billets — encadré avant paiement (pas de rétractation, cases)', role: 'client', needsIds: true,
  329 |         path: (i) => `/events/${ids(i).events.ceSoir.id}`,
  330 |         ready: async (page) => { await expect(page.getByRole('button', { name: /^ajouter un billet standard/i }).first()).toBeVisible({ timeout: 30_000 }); },
  331 |         actions: async (page) => {
  332 |             await page.getByRole('button', { name: /^ajouter un billet standard/i }).first().click();
  333 |             await page.getByRole('button', { name: /^acheter \d+ billets? \(/i }).click();
  334 |             const dialog = page.getByRole('dialog').or(page.getByRole('alertdialog'));
  335 |             await expect(dialog.getByTestId('payment-terms')).toBeVisible({ timeout: 30_000 });
  336 |         },
  337 |     }),
  338 |     P({ id: 'hors-ligne', titre: 'Page hors ligne', role: 'anonyme', path: () => '/hors-ligne' }),
  339 |     P({ id: 'mes-billets', titre: 'Mes billets', role: 'client', path: () => '/tickets?tab=a-venir' }),
  340 |     P({ id: 'billet-hors-ligne', titre: 'Billet hors ligne', role: 'client', needsIds: true, path: (i) => `/billet/hors-ligne?id=${encodeURIComponent(ids(i).tickets.clientVeille)}`, ready: async (page) => { await expect(page.locator('main').first()).toBeVisible(); } }),
  341 |     P({ id: 'paiement', titre: 'Suivi d’un paiement', role: 'client', needsIds: true, references: [/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/], path: (i) => `/paiement/${ids(i).payments.pending}` }),
  342 |     // Finition 5 (point 2) : pages d'arrivée des avis (un billet du compte ; objet absent, d'autrui ou deviné)
  343 |     P({ id: 'billet-arrivee-avis', titre: 'Mon billet (arrivée d’un avis)', role: 'client', needsIds: true, path: (i) => `/tickets/${ids(i).tickets.clientValide}` }),
  344 |     P({ id: 'retrait-plus-disponible', titre: 'Retrait plus disponible (portefeuille)', role: 'client', path: () => `/wallet/retraits/${OBJET_ABSENT}`, ready: pagePlusDisponible }),
  345 |     P({ id: 'profil', titre: 'Profil', role: 'client', path: () => '/profile' }),
  346 |     P({ id: 'profil-paiements', titre: 'Mes paiements', role: 'client', path: () => '/profile/payments' }),
  347 |     P({ id: 'profil-notifications', titre: 'Réglages des notifications', role: 'client', path: () => '/profile/notifications' }),
  348 |     P({ id: 'profil-soirees', titre: 'Mes événements', role: 'client', path: () => '/profile/soirees' }),
  349 |     // Design 1d (point 8) : Mes favoris
  350 |     P({ id: 'profil-favoris', titre: 'Mes favoris', role: 'client', path: () => '/profile/favoris' }),
  351 |     // Lot 10b : notification de la réservation de salle du seed, lien vers une page fermée (HALL_RESERVATION_PREFETCH)
  352 |     P({ id: 'notifications', titre: 'Notifications', role: 'client', path: () => '/notifications', allowFailures: [HALL_RESERVATION_PREFETCH] }),
  353 |     P({ id: 'invitations', titre: 'Invitations du contrôleur', role: 'client', path: () => '/invitations' }),
  354 |     // Lot 10b : salles de fête du client (interrupteur ouvert le temps du test)
  355 |     P({ id: 'salles-catalogue', titre: 'Salles de fête — catalogue', role: 'client', services: true, path: () => '/halls', ready: hallsCatalogReady }),
  356 |     P({ id: 'salles-fiche', titre: 'Fiche d’une salle validée', role: 'client', services: true, needsIds: true, path: (i) => `/halls/${hallOf(i, 'validee').id}`, ready: hallTitle('validee') }),
  357 |     P({ id: 'salles-reservations', titre: 'Mes réservations de salle', role: 'client', services: true, path: () => '/halls/reservations', ready: myHallReservationsReady }),
  358 |     P({ id: 'salles-reservation', titre: 'Ma réservation de salle (en attente de paiement)', role: 'client', services: true, needsIds: true, path: (i) => `/halls/reservations/${ids(i).halls.reservation.id}`, ready: hallTitle('validee') }),
  359 |     // Lot 11b : tables du client (interrupteurs ouverts le temps du test)
  360 |     P({ id: 'tables-recherche', titre: 'Tables — recherche des établissements', role: 'client', services: true, needsIds: true, path: () => '/tables', ready: tablesSearchReady }),
  361 |     P({ id: 'tables-fiche', titre: 'Fiche d’un établissement validé', role: 'client', services: true, needsIds: true, path: (i) => `/tables/${venueOf(i, 'restaurant').id}`, ready: venueSheetReady }),
  362 |     P({ id: 'tables-fiche-plan', titre: 'Fiche d’un établissement : créneau choisi, plan de salle et devis', role: 'client', services: true, needsIds: true, path: venueChoicePath, ready: venueSheetPlanReady }),
  363 |     P({ id: 'tables-reservations', titre: 'Mes réservations de table', role: 'client', services: true, needsIds: true, path: () => '/tables/reservations', ready: myTableReservationsReady }),
  364 |     P({ id: 'tables-reservation', titre: 'Ma réservation de table (en attente de paiement)', role: 'client', services: true, needsIds: true, path: (i) => `/tables/reservations/${tableReservationOf(i, 'attentePaiement').id}`, ready: venueTitle('restaurant') }),
  365 |     P({ id: 'tables-reservation-rappel', titre: 'Ma réservation de table confirmée, ouverte depuis le rappel', role: 'client', services: true, needsIds: true, path: (i) => `/tables/reservations/${tableReservationOf(i, 'confirmee').id}?rappel=1`, ready: reminderReady }),
  366 | ];
  367 | 
  368 | const ORGANISATRICE: Array<Omit<ResponsivePage, 'groupe'>> = [
  369 |     P({ id: 'org-tableau-de-bord', titre: 'Tableau de bord', role: 'organisateur', path: () => '/partner/dashboard' }),
  370 |     P({ id: 'org-premiers-pas', titre: 'Tableau de bord sans événement', role: 'partenaire-premiers-pas', path: () => '/partner/dashboard' }),
  371 |     P({ id: 'org-evenements', titre: 'Mes événements', role: 'organisateur', path: () => '/partner/events' }),
  372 |     P({ id: 'org-creation', titre: 'Création d’un événement', role: 'organisateur', path: () => '/partner/events/new' }),
  373 |     P({ id: 'org-modification', titre: 'Modification d’un événement', role: 'organisateur', needsIds: true, path: (i) => `/partner/events/${ids(i).events.publie.id}/edit` }),
  374 |     P({ id: 'org-pilotage-apercu', titre: 'Pilotage — Aperçu', role: 'organisateur', needsIds: true, path: pilotage('ceSoir'), ready: (p) => tabSelected(p, /^aperçu/i) }),
  375 |     P({ id: 'org-pilotage-infos', titre: 'Pilotage — Infos', role: 'organisateur', needsIds: true, path: pilotage('ceSoir', 'infos'), ready: (p) => tabSelected(p, /^infos/i) }),
  376 |     P({ id: 'org-pilotage-ventes', titre: 'Pilotage — Ventes', role: 'organisateur', needsIds: true, path: pilotage('ceSoir', 'ventes'), ready: (p) => tabSelected(p, /^ventes/i) }),
  377 |     P({ id: 'org-pilotage-invitations', titre: 'Pilotage — Invitations', role: 'organisateur', needsIds: true, path: pilotage('ceSoir', 'invitations'), ready: (p) => tabSelected(p, /^invitations/i) }),
  378 |     P({ id: 'org-pilotage-entrees', titre: 'Pilotage — Entrées', role: 'organisateur', needsIds: true, path: pilotage('ceSoir', 'entrees'), ready: (p) => tabSelected(p, /^entrées/i) }),
  379 |     P({ id: 'org-pilotage-equipe', titre: 'Pilotage — Équipe', role: 'organisateur', needsIds: true, path: pilotage('ceSoir', 'equipe'), ready: (p) => tabSelected(p, /^équipe/i) }),
  380 |     P({ id: 'org-pilotage-caisse', titre: 'Pilotage — Caisse', role: 'organisateur', needsIds: true, path: pilotage('ceSoir', 'caisse'), ready: (p) => tabSelected(p, /^caisse/i) }),
  381 |     P({ id: 'org-pilotage-cloture', titre: 'Pilotage — Clôture', role: 'organisateur', needsIds: true, path: pilotage('termine', 'cloture'), ready: (p) => tabSelected(p, /^clôture/i) }),
  382 |     P({ id: 'org-equipe-evenement', titre: 'Équipe d’un événement', role: 'organisateur', needsIds: true, path: (i) => `/partner/events/${ids(i).events.ceSoir.id}/team` }),
  383 |     P({ id: 'org-caisse-evenement', titre: 'Caisse d’un événement', role: 'organisateur', needsIds: true, path: (i) => `/partner/events/${ids(i).events.ceSoir.id}/caisse` }),
```
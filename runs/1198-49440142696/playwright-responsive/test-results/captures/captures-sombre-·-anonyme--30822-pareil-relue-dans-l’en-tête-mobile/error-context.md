# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · anonyme >> accueil-ville — Accueil — ville gardée sur l’appareil, relue dans l’en-tête
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: nom de la ville dans le bouton de l’en-tête

expect(locator).toContainText(expected) failed

Locator: getByRole('button', { name: /^Ville\s*:/ }).visible()
Expected substring: "Dakar"
Error: strict mode violation: getByRole('button', { name: /^Ville\s*:/ }).visible() resolved to 2 elements:
    1) <button type="button" class="flex min-h-11 min-w-11 flex-shrink-0 items-center gap-1.5 rounded-full px-2 text-sm font-semibold text-foreground-strong transition-colors duration-fast hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring max-xs:hidden">…</button> aka getByRole('button', { name: 'Ville : Dakar' }).first()
    2) <button type="button" class="flex min-h-11 min-w-11 flex-shrink-0 items-center gap-1.5 rounded-full px-2 text-sm font-semibold text-foreground-strong transition-colors duration-fast hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ">…</button> aka getByRole('button', { name: 'Ville : Dakar' }).nth(1)

Call log:
  - nom de la ville dans le bouton de l’en-tête getByRole('button', { name: /^Ville\s*:/ }).visible() with timeout 15000ms
  - waiting for getByRole('button', { name: /^Ville\s*:/ }).visible()

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - button "Ouvrir le menu" [ref=e6] [cursor=pointer]
          - link "Event Village, accueil" [ref=e10] [cursor=pointer]:
            - /url: /
          - 'button "Ville : Dakar" [ref=e13] [cursor=pointer]':
            - generic [ref=e14]:
              - text: "Ville :"
              - generic [ref=e15]: Dakar
            - generic [aria-hidden] [ref=e19]: Dakar
          - 'button "Ville : Dakar" [ref=e23] [cursor=pointer]':
            - generic [ref=e24]:
              - text: "Ville :"
              - generic [ref=e25]: Dakar
            - generic [aria-hidden] [ref=e29]: Dakar
        - generic [ref=e32]:
          - button "Rechercher" [ref=e33] [cursor=pointer]
          - button "Notifications" [ref=e38] [cursor=pointer]
          - link "Se connecter" [ref=e42] [cursor=pointer]:
            - /url: /login
      - main [ref=e46]:
        - generic [ref=e48]:
          - heading "Accueil" [level=1] [ref=e49]
          - navigation "Portes d’entrée" [ref=e50]:
            - list [ref=e51]:
              - listitem [ref=e52]:
                - link "Événements Concerts, festivals, soirées" [ref=e53] [cursor=pointer]:
                  - /url: /explore
                  - generic [ref=e54]:
                    - generic [ref=e55]: Événements
                    - generic [ref=e56]: Concerts, festivals, soirées
          - region [ref=e57]:
            - heading "Catégories" [level=2] [ref=e58]
            - list [ref=e59]:
              - listitem [ref=e60]:
                - link "Concerts & Musique 24 sorties" [ref=e61] [cursor=pointer]:
                  - /url: /explore?categorie=CONCERT&ville=DAKAR
                  - generic [ref=e62]:
                    - generic [ref=e63]: Concerts & Musique
                    - generic [ref=e64]: 24 sorties
              - listitem [ref=e65]:
                - link "Festivals 3 sorties" [ref=e66] [cursor=pointer]:
                  - /url: /explore?categorie=FESTIVAL&ville=DAKAR
                  - generic [ref=e67]:
                    - generic [ref=e68]: Festivals
                    - generic [ref=e69]: 3 sorties
              - listitem [ref=e70]:
                - link "Gastronomie & Tables 1 sortie" [ref=e71] [cursor=pointer]:
                  - /url: /explore?categorie=FOOD&ville=DAKAR
                  - generic [ref=e72]:
                    - generic [ref=e73]: Gastronomie & Tables
                    - generic [ref=e74]: 1 sortie
              - listitem [ref=e75]:
                - link "Salles & Réceptions 2 sorties" [ref=e76] [cursor=pointer]:
                  - /url: /explore?categorie=SALLE&ville=DAKAR
                  - generic [ref=e77]:
                    - generic [ref=e78]: Salles & Réceptions
                    - generic [ref=e79]: 2 sorties
          - link "Tout explorer" [ref=e81] [cursor=pointer]:
            - /url: /explore?ville=DAKAR
          - region [ref=e86]:
            - heading "Comment ça marche" [level=2] [ref=e87]
            - list [ref=e89]:
              - listitem [ref=e90]:
                - paragraph [ref=e95]:
                  - generic [ref=e96]: "Étape 1 :"
                  - text: Choisissez votre événement et vos billets
              - listitem [ref=e97]:
                - paragraph [ref=e101]:
                  - generic [ref=e102]: "Étape 2 :"
                  - text: Payez par Wave ou Orange Money
              - listitem [ref=e103]:
                - paragraph [ref=e111]:
                  - generic [ref=e112]: "Étape 3 :"
                  - text: Présentez votre QR à l’entrée (dans Mes billets)
          - generic [ref=e113]:
            - region [ref=e114]:
              - generic [ref=e116]:
                - paragraph [ref=e117]: Organisateurs
                - heading "Vous organisez un événement ?" [level=2] [ref=e118]
                - paragraph [ref=e119]: Vendez vos billets avec Event Village.
                - list [ref=e120]:
                  - listitem [ref=e121]:
                    - generic [ref=e125]: "Publiez vos événements : notre équipe les vérifie avant leur mise en ligne"
                  - listitem [ref=e126]:
                    - generic [ref=e130]: Vendez en ligne et au guichet, contrôlez les entrées avec votre équipe
                  - listitem [ref=e131]:
                    - generic [ref=e135]: Retirez vos recettes sur Wave ou Orange Money dès qu’elles sont disponibles
                - link "Vendre mes billets" [ref=e137] [cursor=pointer]:
                  - /url: /partner/register
            - region [ref=e142]:
              - generic [ref=e149]:
                - heading "Parrainez vos amis" [level=2] [ref=e150]
                - paragraph [ref=e151]:
                  - text: "Partagez votre lien : vous recevez"
                  - strong [ref=e152]: 5 %
                  - text: de ce que gagne Event Village sur chaque achat en ligne de vos filleuls, pendant
                  - strong [ref=e153]: 12 mois
                  - text: ", et"
                  - strong [ref=e154]: 2 %
                  - text: sur ceux des personnes qu’ils invitent.
              - link "Obtenir mon lien" [ref=e156] [cursor=pointer]:
                - /url: /wallet
    - navigation "Navigation rapide":
      - generic [ref=e161]:
        - link "Accueil" [ref=e162] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e167] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e172] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e176] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e180] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e186]:
    - heading "Pied de page" [level=2] [ref=e187]
    - generic [ref=e188]:
      - generic [ref=e189]:
        - paragraph [ref=e190]: Event Village
        - paragraph [ref=e191]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e192]:
        - paragraph [ref=e193]: Sortir
        - list [ref=e194]:
          - listitem [ref=e195]:
            - link "Explorer les événements" [ref=e196] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e197]:
            - link "Aujourd’hui" [ref=e198] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e199]:
            - link "Ce week-end" [ref=e200] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e201]:
            - link "Événements gratuits" [ref=e202] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e203]:
        - paragraph [ref=e204]: Services
        - list [ref=e205]:
          - listitem [ref=e206]:
            - link "Billetterie" [ref=e207] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e208]:
            - link "Salles de fête" [ref=e209] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e210]:
            - link "Restaurants et tables" [ref=e211] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e212]:
        - paragraph [ref=e213]: Mon compte
        - list [ref=e214]:
          - listitem [ref=e215]:
            - link "Mes billets" [ref=e216] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e217]:
            - link "Mes commandes" [ref=e218] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e219]:
            - link "Notifications" [ref=e220] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e221]:
            - link "Mon profil" [ref=e222] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e223]:
        - paragraph [ref=e224]: Professionnels
        - list [ref=e225]:
          - listitem [ref=e226]:
            - link "Vendre mes billets" [ref=e227] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e228]:
            - link "Proposer ma salle ou mon restaurant" [ref=e229] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e230]:
        - paragraph [ref=e231]: Event Village
        - list [ref=e232]:
          - listitem [ref=e233]:
            - link "Aide et contact" [ref=e234] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e235]:
            - link "Conditions générales" [ref=e236] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e237]:
            - link "Confidentialité" [ref=e238] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e239]:
            - link "Mentions légales" [ref=e240] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e241]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e242]
```

# Test source

```ts
  2447 |         expectStatus: 200, allowFailures: [/\/halls(\?.*)?$/],
  2448 |         ready: async ({ page }) => { await expectHeading(page, /^ce service ouvre bientôt$/i); },
  2449 |     },
  2450 |     {
  2451 |         id: 'page-masquee-commandes', titre: 'Commandes (trois interrupteurs fermés) : « Ce service ouvre bientôt »', role: 'client', needsIds: true, path: () => '/orders',
  2452 |         expectStatus: 200, allowFailures: [/\/orders(\?.*)?$/],
  2453 |         ready: async ({ page }) => { await expectHeading(page, /^ce service ouvre bientôt$/i); },
  2454 |     },
  2455 |     // ── Lot 7 : restes d'interface du lot 6 (7.0 f, E1) ─────────────────────
  2456 |     {
  2457 |         id: 'controleur-activation', titre: 'Activation d’un compte contrôleur (lien de l’invitation)', role: 'anonyme', needsIds: false,
  2458 |         path: () => '/controller/setup?phone=%2B221700000199', views: DARK_VIEWS,
  2459 |         ready: async ({ page }) => { await expectHeading(page, /^activer votre compte contrôleur$/i); },
  2460 |     },
  2461 |     {
  2462 |         id: 'controleur-profil', titre: 'Profil du contrôleur (événements assignés, mot de passe)', role: 'controleur', needsIds: true, path: () => '/controller/profile', views: DARK_VIEWS,
  2463 |         ready: async ({ page }) => { await expectHeading(page, /^mon profil$/i); },
  2464 |     },
  2465 |     {
  2466 |         // Finition 1 (complément 13) : historique des soirées du contrôleur, depuis son profil (réponse imposée : trois
  2467 |         // soirées types, caisse clôturée, écart en attente, événement annulé sans caisse)
  2468 |         id: 'controleur-soirees', titre: 'Historique des contrôles du contrôleur (entrées et caisse, lecture seule)', role: 'controleur', needsIds: true,
  2469 |         path: () => '/profile/soirees',
  2470 |         stubResponses: [{
  2471 |             url: /\/api\/account\/evenings(\?|$)/, method: 'GET', status: 200, body: { items: [
  2472 |                 { event_id: '00000000-0000-4000-8000-0000000000a1', title: 'Nuit du Sabar — édition d’automne', status: 'TERMINE', start_at: '2026-11-07T20:00:00.000Z',
  2473 |                   organizer: 'Teranga Events', gate: 'Porte VIP', zone: 'Carré VIP', entry_point: null, entries: 214,
  2474 |                   cash: { collected: 36000, gap: 0, state: 'CLOSED' } },
  2475 |                 { event_id: '00000000-0000-4000-8000-0000000000a2', title: 'Gala de la Teranga', status: 'TERMINE', start_at: '2026-10-24T19:30:00.000Z',
  2476 |                   organizer: 'Teranga Events', gate: null, zone: null, entry_point: 'Entrée principale', entries: 87,
  2477 |                   cash: { collected: 12000, gap: -2000, state: 'GAP_PENDING' } },
  2478 |                 { event_id: '00000000-0000-4000-8000-0000000000a3', title: 'Festival du Fleuve', status: 'ANNULE', start_at: '2026-10-10T18:00:00.000Z',
  2479 |                   organizer: 'Saint-Louis Live', gate: null, zone: null, entry_point: null, entries: 0, cash: null },
  2480 |             ] },
  2481 |         }],
  2482 |         ready: async ({ page }) => { await expectHeading(page, /^mes événements$/i); }, // lot UX-A : Mes événements (glossaire)
  2483 |     },
  2484 |     {
  2485 |         id: 'admin-campagnes', titre: 'Administration — campagnes de communication', role: 'admin', needsIds: true, path: () => '/admin/communications',
  2486 |         ready: async ({ page }) => { await expectHeading(page, /^campagnes de communication$/i); },
  2487 |     },
  2488 |     {
  2489 |         id: 'aide-transfert', titre: 'Mes billets — aide « Comment marche le transfert ? »', role: 'client', needsIds: true, path: () => '/tickets',
  2490 |         actions: async ({ page }) => {
  2491 |             await page.getByRole('button', { name: /^comment marche le transfert/i }).click();
  2492 |             await expect(page.getByRole('dialog')).toBeVisible();
  2493 |         },
  2494 |         masks: (page) => [page.getByRole('img', { name: /QR/i })],
  2495 |     },
  2496 |     { id: 'portefeuille', titre: 'Portefeuille du client (solde, parrainage)', role: 'client', needsIds: true, path: () => '/wallet', ready: async ({ page }) => expectPageTitle(page) },
  2497 |     // ── Lot 9 : invitations, découverte, compte (contrat section 7) ─────────
  2498 |     {
  2499 |         id: 'invitations-onglet', titre: 'Pilotage — Invitations (catégorie, numéros, liste)', role: 'organisateur', needsIds: true,
  2500 |         path: (i) => `/partner/events/${ids(i).events.ceSoir.id}?tab=invitations`,
  2501 |         ready: async ({ page }) => invitationsReady(page),
  2502 |     },
  2503 |     {
  2504 |         id: 'invitations-confirmation', titre: 'Pilotage — Invitations : confirmation de l’envoi', role: 'organisateur', needsIds: true,
  2505 |         path: (i) => `/partner/events/${ids(i).events.ceSoir.id}?tab=invitations`,
  2506 |         ready: async ({ page }) => invitationsReady(page),
  2507 |         actions: async ({ page }) => {
  2508 |             const category = page.getByRole('tabpanel').getByLabel(/^catégorie/i);
  2509 |             const value = await category.locator('option:not([value=""]):not([disabled])').first().getAttribute('value');
  2510 |             if (!value) throw new Error('[e2e] aucune catégorie proposée dans le champ Catégorie des invitations');
  2511 |             await category.selectOption(value);
  2512 |             await page.getByLabel(/^numéro 1(?!\d)/i).fill('771234567'); // lot 9 ter (9t.17) : lignes numéro et nom
  2513 |             await page.getByRole('button', { name: /^envoyer les invitations$/i }).click();
  2514 |             await expect(page.getByRole('alertdialog', { name: /^confirmer l.envoi/i })).toBeVisible();
  2515 |         },
  2516 |     },
  2517 |     {
  2518 |         id: 'mes-paiements', titre: 'Mes paiements (date, événement, montant, opérateur, statut, totaux)', role: 'client', needsIds: true,
  2519 |         path: () => '/profile/payments', expectStatus: 200,
  2520 |         ready: async ({ page }) => {
  2521 |             await expectHeading(page, /^mes paiements$/i);
  2522 |             await expect(page.locator('a[href^="/paiement/"]').first()).toBeVisible();
  2523 |         },
  2524 |     },
  2525 |     {
  2526 |         id: 'profil', titre: 'Profil du client (identité, photo, numéro)', role: 'client', needsIds: true, path: () => '/profile',
  2527 |         ready: async ({ page }) => {
  2528 |             await expect(page.getByRole('button', { name: /^enregistrer le profil$/i })).toBeVisible();
  2529 |             await expect(page.getByRole('button', { name: /^changer de numéro$/i })).toBeVisible();
  2530 |             await expect(page.getByRole('button', { name: /^choisir une photo$/i })).toBeVisible();
  2531 |         },
  2532 |     },
  2533 |     {
  2534 |         id: 'changement-numero', titre: 'Profil du client — changement de numéro (boîte ouverte)', role: 'client', needsIds: true, path: () => '/profile',
  2535 |         actions: async ({ page }) => {
  2536 |             await page.getByRole('button', { name: /^changer de numéro$/i }).click();
  2537 |             await expect(page.getByRole('dialog')).toBeVisible();
  2538 |         },
  2539 |     },
  2540 |     {
  2541 |         id: 'accueil-ville', titre: 'Accueil — ville gardée sur l’appareil, relue dans l’en-tête', role: 'anonyme', needsIds: false, path: () => '/',
  2542 |         initStorage: { 'ev-city': 'DAKAR' },
  2543 |         ready: async ({ page }) => {
  2544 |             // Lot design 2c (nouvelle direction) : plus de section « Près de chez vous » ; la ville gardée est posée
  2545 |             // sur <html> avant le premier affichage et portée par le bouton de ville de l'en-tête.
  2546 |             await expect(page.locator('html'), 'ville relue sur l’appareil avant le premier affichage').toHaveAttribute('data-ev-ville', 'dakar', { timeout: 30_000 });
> 2547 |             await expect(cityButton(page), 'nom de la ville dans le bouton de l’en-tête').toContainText('Dakar');
       |                                                                                           ^ Error: nom de la ville dans le bouton de l’en-tête
  2548 |             await revealCenter(cityButton(page));
  2549 |         },
  2550 |     },
  2551 |     // Design 1b : « accueil-populaires-erreur » retiré : « Populaires » est rendu par le serveur (cache de 60 s, dernière page
  2552 |     // réussie gardée en cas de panne), le navigateur ne le lit plus.
  2553 |     // ── Lot 9 bis : versements, droits, transferts, email (contrat 7.3, T9) ──
  2554 |     // Rouges jusqu'à leurs écrans (vague E) et aux données du seed (fix(9b.seed)) ; aucune boîte n'est confirmée.
  2555 |     {
  2556 |         id: 'admin-versements-marquer-verse', titre: 'Administration — versements à reprendre : boîte « Marquer versé » (justification, référence ; réponses imposées)',
  2557 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance',
  2558 |         stubResponses: CASHOUTS_STUBS,
  2559 |         ready: async ({ page }) => { await cashoutsReady(page); },
  2560 |         actions: async ({ page }) => {
  2561 |             // Ligne incertaine sans identifiant SamirPay : « Marquer versé » seul, avec la référence (B2)
  2562 |             const row = page.locator('tr, li, article').filter({ hasText: 'Festival Jazz sur le Fleuve' });
  2563 |             await row.getByRole('button', { name: /^marquer versé/i }).filter({ visible: true }).first().click();
  2564 |             const dialog = anyDialog(page, /marquer/i);
  2565 |             await expect(dialog).toBeVisible();
  2566 |             await expect(dialog.getByLabel(/justification/i), 'justification obligatoire (contrat 5.1)').toBeVisible();
  2567 |             await expect(dialog.getByLabel(/référence/i), 'référence SamirPay du versement (contrat 4.1, REFERENCE_REQUIRED)').toBeVisible();
  2568 |         },
  2569 |     },
  2570 |     {
  2571 |         id: 'pilotage-especes-a-rembourser', titre: 'Événement annulé — espèces à rembourser par l’organisateur (ventes au guichet)', role: 'organisateur', needsIds: true,
  2572 |         path: pilotage('annule'),
  2573 |         ready: async ({ page }) => {
  2574 |             const heading = page.getByRole('heading', { name: /^espèces à rembourser par l[’']organisateur/i });
  2575 |             await expect(heading, 'section des ventes au guichet d’un événement annulé (R20)').toBeVisible({ timeout: 30_000 });
  2576 |             await expect(page.getByRole('checkbox', { name: /remboursé/i }).first(), 'case « Remboursé » d’une vente au guichet du seed').toBeVisible();
  2577 |             await revealCenter(heading);
  2578 |         },
  2579 |     },
  2580 |     {
  2581 |         id: 'admin-fiche-partenaire-suspendre', titre: 'Administration — fiche d’un partenaire validé : boîte « Suspendre » (motif)', role: 'fumee-superadmin', needsIds: true,
  2582 |         path: (i) => `/admin/partners?partenaires=ALL&dossier=${encodeURIComponent(partnerIdOf(i, 'organisateur'))}`,
  2583 |         ready: async ({ page }) => {
  2584 |             await expect(page.getByRole('dialog', { name: /^dossier du partenaire/i }), 'fiche ouverte par le lien profond ?dossier= (R6)').toBeVisible({ timeout: 30_000 });
  2585 |         },
  2586 |         actions: async ({ page }) => {
  2587 |             const dossier = page.getByRole('dialog', { name: /^dossier du partenaire/i });
  2588 |             // Partenaire VALIDE : « Valider » et « Refuser » réservés à un dossier en attente, « Réactiver » à un suspendu (5.15)
  2589 |             await expect(dossier.getByRole('button', { name: /^valider/i }), '« Valider » sur un partenaire validé').toHaveCount(0);
  2590 |             await expect(dossier.getByRole('button', { name: /^refuser/i }), '« Refuser » sur un partenaire validé').toHaveCount(0);
  2591 |             await expect(dossier.getByRole('button', { name: /^réactiver/i }), '« Réactiver » sur un partenaire validé').toHaveCount(0);
  2592 |             await dossier.getByRole('button', { name: /^suspendre/i }).click();
  2593 |             const box = anyDialog(page, /^suspendre/i);
  2594 |             await expect(box).toBeVisible();
  2595 |             await expect(box.getByLabel(/^motif/i), 'motif obligatoire de la suspension (R55)').toBeVisible();
  2596 |         },
  2597 |     },
  2598 |     {
  2599 |         // Lot 9 quinquies (B5 ; modification signalée au rapport) : bandeau « Adresse email non vérifiée » et bouton
  2600 |         // « Recevoir le lien de vérification » à la place du badge « Email non vérifié » et de « Renvoyer le lien »
  2601 |         id: 'profil-email-non-verifie', titre: 'Profil du client — adresse email en attente de vérification (Recevoir le lien de vérification)', role: 'client', needsIds: true, path: () => '/profile',
  2602 |         ready: async ({ page }) => {
  2603 |             await expect(page.getByText('Adresse email non vérifiée', { exact: true }).first(), 'adresse en attente du client du seed (email_pending, R87)').toBeVisible();
  2604 |             const resend = page.getByRole('button', { name: /^recevoir le lien de vérification$/i });
  2605 |             await expect(resend).toBeVisible();
  2606 |             await revealCenter(resend);
  2607 |         },
  2608 |     },
  2609 |     {
  2610 |         id: 'profil-mot-de-passe', titre: 'Profil du client — « Changer de mot de passe » ouvert (trois champs, règle)', role: 'client', needsIds: true, path: () => '/profile',
  2611 |         ready: async ({ page }) => {
  2612 |             await expect(page.getByText('Les autres appareils seront déconnectés.', { exact: true }), 'bloc « Mot de passe » du profil (5.42)').toBeVisible();
  2613 |         },
  2614 |         actions: async ({ page }) => {
  2615 |             await page.getByRole('button', { name: /^changer de mot de passe$/i }).click();
  2616 |             const dialog = anyDialog(page, /mot de passe/i);
  2617 |             await expect(dialog).toBeVisible();
  2618 |             await expect(dialog.locator('input[type="password"]'), 'mot de passe actuel, nouveau et confirmation (R85)').toHaveCount(3);
  2619 |             await expect(dialog.getByText(PASSWORD_RULES_HELP, { exact: true })).toBeVisible();
  2620 |         },
  2621 |     },
  2622 |     {
  2623 |         id: 'confirmation-mot-de-passe', titre: 'Mes billets — transfert : boîte « mot de passe » avant l’envoi (réponse imposée, rien ne part)', role: 'client', needsIds: true,
  2624 |         path: () => '/tickets?tab=a-venir', // A10 (R45) : la carte et son bouton « Transférer » sont dans « À venir »
  2625 |         // Le transfert ne part jamais au serveur : réponse 403 du contrat 4.2 imposée (le seed reste intact)
  2626 |         stubResponses: [{ url: TRANSFER_URL, method: 'POST', status: 403, body: PASSWORD_CONFIRMATION_REQUIRED }],
  2627 |         allowFailures: [TRANSFER_URL],
  2628 |         actions: async ({ page }) => {
  2629 |             await page.getByRole('button', { name: /^transférer$/i }).filter({ visible: true }).first().click();
  2630 |             const transfer = page.getByRole('dialog', { name: /^transférer ce billet$/i });
  2631 |             await expect(transfer).toBeVisible();
  2632 |             await transfer.getByLabel(/^numéro de téléphone du destinataire/i).fill('771234567');
  2633 |             await transfer.getByRole('button', { name: /^vérifier le numéro$/i }).click();
  2634 |             // Lot UX-B : écran de vérification du numéro destinataire avant l’envoi qui verrouille 48 h
  2635 |             await expect(transfer.getByText(/Vous envoyez ce billet au/)).toBeVisible();
  2636 |             await transfer.getByRole('button', { name: /^confirmer et envoyer le billet$/i }).click();
  2637 |             const confirm = anyDialog(page, /mot de passe/i);
  2638 |             await expect(confirm, 'boîte « mot de passe » ouverte par PASSWORD_CONFIRMATION_REQUIRED (R57)').toBeVisible();
  2639 |             await expect(confirm.locator('input[type="password"]'), 'un seul champ : le mot de passe du compte').toHaveCount(1);
  2640 |         },
  2641 |         masks: (page) => [page.getByRole('img', { name: /QR/i })],
  2642 |     },
  2643 |     {
  2644 |         id: 'invitation-controleur', titre: 'Invitations — invitation de contrôleur en attente (Accepter, Refuser)', role: 'client', needsIds: true,
  2645 |         path: () => '/invitations', expectStatus: 200,
  2646 |         ready: async ({ page }) => {
  2647 |             await expectPageTitle(page);
```
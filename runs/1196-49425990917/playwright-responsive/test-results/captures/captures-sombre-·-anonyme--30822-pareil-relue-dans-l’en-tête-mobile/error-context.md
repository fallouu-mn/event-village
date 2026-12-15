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

Locator: getByRole('button', { name: /^Ville\s*:/ })
Expected substring: "Dakar"
Error: strict mode violation: getByRole('button', { name: /^Ville\s*:/ }) resolved to 2 elements:
    1) <button type="button" class="flex min-h-11 min-w-11 flex-shrink-0 items-center gap-1.5 rounded-full px-2 text-sm font-semibold text-foreground-strong transition-colors duration-fast hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring max-[399px]:hidden">…</button> aka getByRole('button', { name: 'Ville : Dakar' }).first()
    2) <button type="button" class="flex min-h-11 min-w-11 flex-shrink-0 items-center gap-1.5 rounded-full px-2 text-sm font-semibold text-foreground-strong transition-colors duration-fast hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ">…</button> aka getByRole('button', { name: 'Ville : Dakar' }).nth(1)

Call log:
  - nom de la ville dans le bouton de l’en-tête getByRole('button', { name: /^Ville\s*:/ }) with timeout 15000ms
  - waiting for getByRole('button', { name: /^Ville\s*:/ })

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
          - navigation "Portes d’entrée" [ref=e49]:
            - list [ref=e50]:
              - listitem [ref=e51]:
                - link "Événements Concerts, festivals, soirées" [ref=e52] [cursor=pointer]:
                  - /url: /explore
                  - generic [ref=e53]:
                    - generic [ref=e54]: Événements
                    - generic [ref=e55]: Concerts, festivals, soirées
          - region [ref=e56]:
            - heading "Catégories" [level=2] [ref=e57]
            - list [ref=e58]:
              - listitem [ref=e59]:
                - link "Concerts & Musique 24 sorties" [ref=e60] [cursor=pointer]:
                  - /url: /explore?categorie=CONCERT&ville=DAKAR
                  - generic [ref=e61]:
                    - generic [ref=e62]: Concerts & Musique
                    - generic [ref=e63]: 24 sorties
              - listitem [ref=e64]:
                - link "Festivals 3 sorties" [ref=e65] [cursor=pointer]:
                  - /url: /explore?categorie=FESTIVAL&ville=DAKAR
                  - generic [ref=e66]:
                    - generic [ref=e67]: Festivals
                    - generic [ref=e68]: 3 sorties
              - listitem [ref=e69]:
                - link "Gastronomie & Tables 1 sortie" [ref=e70] [cursor=pointer]:
                  - /url: /explore?categorie=FOOD&ville=DAKAR
                  - generic [ref=e71]:
                    - generic [ref=e72]: Gastronomie & Tables
                    - generic [ref=e73]: 1 sortie
              - listitem [ref=e74]:
                - link "Salles & Réceptions 2 sorties" [ref=e75] [cursor=pointer]:
                  - /url: /explore?categorie=SALLE&ville=DAKAR
                  - generic [ref=e76]:
                    - generic [ref=e77]: Salles & Réceptions
                    - generic [ref=e78]: 2 sorties
          - link "Tout explorer" [ref=e80] [cursor=pointer]:
            - /url: /explore?ville=DAKAR
          - region [ref=e85]:
            - heading "Comment ça marche" [level=2] [ref=e86]
            - list [ref=e88]:
              - listitem [ref=e89]:
                - paragraph [ref=e94]:
                  - generic [ref=e95]: "Étape 1 :"
                  - text: Choisissez votre événement et vos billets
              - listitem [ref=e96]:
                - paragraph [ref=e100]:
                  - generic [ref=e101]: "Étape 2 :"
                  - text: Payez par Wave ou Orange Money
              - listitem [ref=e102]:
                - paragraph [ref=e110]:
                  - generic [ref=e111]: "Étape 3 :"
                  - text: Présentez votre QR à l’entrée (dans Mes billets)
          - generic [ref=e112]:
            - region [ref=e113]:
              - generic [ref=e115]:
                - paragraph [ref=e116]: Organisateurs
                - heading "Vous organisez un événement ?" [level=2] [ref=e117]
                - paragraph [ref=e118]: Vendez vos billets avec Event Village.
                - list [ref=e119]:
                  - listitem [ref=e120]:
                    - generic [ref=e124]: "Publiez vos événements : notre équipe les vérifie avant leur mise en ligne"
                  - listitem [ref=e125]:
                    - generic [ref=e129]: Vendez en ligne et au guichet, contrôlez les entrées avec votre équipe
                  - listitem [ref=e130]:
                    - generic [ref=e134]: Retirez vos recettes sur Wave ou Orange Money dès qu’elles sont disponibles
                - link "Vendre mes billets" [ref=e136] [cursor=pointer]:
                  - /url: /partner/register
            - region [ref=e141]:
              - generic [ref=e148]:
                - heading "Parrainez vos amis" [level=2] [ref=e149]
                - paragraph [ref=e150]:
                  - text: "Partagez votre lien : vous recevez"
                  - strong [ref=e151]: 5 %
                  - text: de ce que gagne Event Village sur chaque achat en ligne de vos filleuls, pendant
                  - strong [ref=e152]: 12 mois
                  - text: ", et"
                  - strong [ref=e153]: 2 %
                  - text: sur ceux des personnes qu’ils invitent.
              - link "Obtenir mon lien" [ref=e155] [cursor=pointer]:
                - /url: /wallet
    - navigation "Navigation rapide":
      - generic [ref=e160]:
        - link "Accueil" [ref=e161] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e166] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e171] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e175] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e179] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e185]:
    - heading "Pied de page" [level=2] [ref=e186]
    - generic [ref=e187]:
      - generic [ref=e188]:
        - paragraph [ref=e189]: Event Village
        - paragraph [ref=e190]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e191]:
        - paragraph [ref=e192]: Sortir
        - list [ref=e193]:
          - listitem [ref=e194]:
            - link "Explorer les événements" [ref=e195] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e196]:
            - link "Aujourd’hui" [ref=e197] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e198]:
            - link "Ce week-end" [ref=e199] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e200]:
            - link "Événements gratuits" [ref=e201] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e202]:
        - paragraph [ref=e203]: Services
        - list [ref=e204]:
          - listitem [ref=e205]:
            - link "Billetterie" [ref=e206] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e207]:
            - link "Salles de fête" [ref=e208] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e209]:
            - link "Restaurants et tables" [ref=e210] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e211]:
        - paragraph [ref=e212]: Mon compte
        - list [ref=e213]:
          - listitem [ref=e214]:
            - link "Mes billets" [ref=e215] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e216]:
            - link "Mes commandes" [ref=e217] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e218]:
            - link "Notifications" [ref=e219] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e220]:
            - link "Mon profil" [ref=e221] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e222]:
        - paragraph [ref=e223]: Professionnels
        - list [ref=e224]:
          - listitem [ref=e225]:
            - link "Vendre mes billets" [ref=e226] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e227]:
            - link "Proposer ma salle ou mon restaurant" [ref=e228] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e229]:
        - paragraph [ref=e230]: Event Village
        - list [ref=e231]:
          - listitem [ref=e232]:
            - link "Aide et contact" [ref=e233] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e234]:
            - link "Conditions générales" [ref=e235] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e236]:
            - link "Confidentialité" [ref=e237] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e238]:
            - link "Mentions légales" [ref=e239] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e240]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e241]
```

# Test source

```ts
  2441 |         expectStatus: 200, allowFailures: [/\/halls(\?.*)?$/],
  2442 |         ready: async ({ page }) => { await expectHeading(page, /^ce service ouvre bientôt$/i); },
  2443 |     },
  2444 |     {
  2445 |         id: 'page-masquee-commandes', titre: 'Commandes (trois interrupteurs fermés) : « Ce service ouvre bientôt »', role: 'client', needsIds: true, path: () => '/orders',
  2446 |         expectStatus: 200, allowFailures: [/\/orders(\?.*)?$/],
  2447 |         ready: async ({ page }) => { await expectHeading(page, /^ce service ouvre bientôt$/i); },
  2448 |     },
  2449 |     // ── Lot 7 : restes d'interface du lot 6 (7.0 f, E1) ─────────────────────
  2450 |     {
  2451 |         id: 'controleur-activation', titre: 'Activation d’un compte contrôleur (lien de l’invitation)', role: 'anonyme', needsIds: false,
  2452 |         path: () => '/controller/setup?phone=%2B221700000199', views: DARK_VIEWS,
  2453 |         ready: async ({ page }) => { await expectHeading(page, /^activer votre compte contrôleur$/i); },
  2454 |     },
  2455 |     {
  2456 |         id: 'controleur-profil', titre: 'Profil du contrôleur (événements assignés, mot de passe)', role: 'controleur', needsIds: true, path: () => '/controller/profile', views: DARK_VIEWS,
  2457 |         ready: async ({ page }) => { await expectHeading(page, /^mon profil$/i); },
  2458 |     },
  2459 |     {
  2460 |         // Finition 1 (complément 13) : historique des soirées du contrôleur, depuis son profil (réponse imposée : trois
  2461 |         // soirées types, caisse clôturée, écart en attente, événement annulé sans caisse)
  2462 |         id: 'controleur-soirees', titre: 'Historique des contrôles du contrôleur (entrées et caisse, lecture seule)', role: 'controleur', needsIds: true,
  2463 |         path: () => '/profile/soirees',
  2464 |         stubResponses: [{
  2465 |             url: /\/api\/account\/evenings(\?|$)/, method: 'GET', status: 200, body: { items: [
  2466 |                 { event_id: '00000000-0000-4000-8000-0000000000a1', title: 'Nuit du Sabar — édition d’automne', status: 'TERMINE', start_at: '2026-11-07T20:00:00.000Z',
  2467 |                   organizer: 'Teranga Events', gate: 'Porte VIP', zone: 'Carré VIP', entry_point: null, entries: 214,
  2468 |                   cash: { collected: 36000, gap: 0, state: 'CLOSED' } },
  2469 |                 { event_id: '00000000-0000-4000-8000-0000000000a2', title: 'Gala de la Teranga', status: 'TERMINE', start_at: '2026-10-24T19:30:00.000Z',
  2470 |                   organizer: 'Teranga Events', gate: null, zone: null, entry_point: 'Entrée principale', entries: 87,
  2471 |                   cash: { collected: 12000, gap: -2000, state: 'GAP_PENDING' } },
  2472 |                 { event_id: '00000000-0000-4000-8000-0000000000a3', title: 'Festival du Fleuve', status: 'ANNULE', start_at: '2026-10-10T18:00:00.000Z',
  2473 |                   organizer: 'Saint-Louis Live', gate: null, zone: null, entry_point: null, entries: 0, cash: null },
  2474 |             ] },
  2475 |         }],
  2476 |         ready: async ({ page }) => { await expectHeading(page, /^mes événements$/i); }, // lot UX-A : Mes événements (glossaire)
  2477 |     },
  2478 |     {
  2479 |         id: 'admin-campagnes', titre: 'Administration — campagnes de communication', role: 'admin', needsIds: true, path: () => '/admin/communications',
  2480 |         ready: async ({ page }) => { await expectHeading(page, /^campagnes de communication$/i); },
  2481 |     },
  2482 |     {
  2483 |         id: 'aide-transfert', titre: 'Mes billets — aide « Comment marche le transfert ? »', role: 'client', needsIds: true, path: () => '/tickets',
  2484 |         actions: async ({ page }) => {
  2485 |             await page.getByRole('button', { name: /^comment marche le transfert/i }).click();
  2486 |             await expect(page.getByRole('dialog')).toBeVisible();
  2487 |         },
  2488 |         masks: (page) => [page.getByRole('img', { name: /QR/i })],
  2489 |     },
  2490 |     { id: 'portefeuille', titre: 'Portefeuille du client (solde, parrainage)', role: 'client', needsIds: true, path: () => '/wallet', ready: async ({ page }) => expectPageTitle(page) },
  2491 |     // ── Lot 9 : invitations, découverte, compte (contrat section 7) ─────────
  2492 |     {
  2493 |         id: 'invitations-onglet', titre: 'Pilotage — Invitations (catégorie, numéros, liste)', role: 'organisateur', needsIds: true,
  2494 |         path: (i) => `/partner/events/${ids(i).events.ceSoir.id}?tab=invitations`,
  2495 |         ready: async ({ page }) => invitationsReady(page),
  2496 |     },
  2497 |     {
  2498 |         id: 'invitations-confirmation', titre: 'Pilotage — Invitations : confirmation de l’envoi', role: 'organisateur', needsIds: true,
  2499 |         path: (i) => `/partner/events/${ids(i).events.ceSoir.id}?tab=invitations`,
  2500 |         ready: async ({ page }) => invitationsReady(page),
  2501 |         actions: async ({ page }) => {
  2502 |             const category = page.getByRole('tabpanel').getByLabel(/^catégorie/i);
  2503 |             const value = await category.locator('option:not([value=""]):not([disabled])').first().getAttribute('value');
  2504 |             if (!value) throw new Error('[e2e] aucune catégorie proposée dans le champ Catégorie des invitations');
  2505 |             await category.selectOption(value);
  2506 |             await page.getByLabel(/^numéro 1(?!\d)/i).fill('771234567'); // lot 9 ter (9t.17) : lignes numéro et nom
  2507 |             await page.getByRole('button', { name: /^envoyer les invitations$/i }).click();
  2508 |             await expect(page.getByRole('alertdialog', { name: /^confirmer l.envoi/i })).toBeVisible();
  2509 |         },
  2510 |     },
  2511 |     {
  2512 |         id: 'mes-paiements', titre: 'Mes paiements (date, événement, montant, opérateur, statut, totaux)', role: 'client', needsIds: true,
  2513 |         path: () => '/profile/payments', expectStatus: 200,
  2514 |         ready: async ({ page }) => {
  2515 |             await expectHeading(page, /^mes paiements$/i);
  2516 |             await expect(page.locator('a[href^="/paiement/"]').first()).toBeVisible();
  2517 |         },
  2518 |     },
  2519 |     {
  2520 |         id: 'profil', titre: 'Profil du client (identité, photo, numéro)', role: 'client', needsIds: true, path: () => '/profile',
  2521 |         ready: async ({ page }) => {
  2522 |             await expect(page.getByRole('button', { name: /^enregistrer le profil$/i })).toBeVisible();
  2523 |             await expect(page.getByRole('button', { name: /^changer de numéro$/i })).toBeVisible();
  2524 |             await expect(page.getByRole('button', { name: /^choisir une photo$/i })).toBeVisible();
  2525 |         },
  2526 |     },
  2527 |     {
  2528 |         id: 'changement-numero', titre: 'Profil du client — changement de numéro (boîte ouverte)', role: 'client', needsIds: true, path: () => '/profile',
  2529 |         actions: async ({ page }) => {
  2530 |             await page.getByRole('button', { name: /^changer de numéro$/i }).click();
  2531 |             await expect(page.getByRole('dialog')).toBeVisible();
  2532 |         },
  2533 |     },
  2534 |     {
  2535 |         id: 'accueil-ville', titre: 'Accueil — ville gardée sur l’appareil, relue dans l’en-tête', role: 'anonyme', needsIds: false, path: () => '/',
  2536 |         initStorage: { 'ev-city': 'DAKAR' },
  2537 |         ready: async ({ page }) => {
  2538 |             // Lot design 2c (nouvelle direction) : plus de section « Près de chez vous » ; la ville gardée est posée
  2539 |             // sur <html> avant le premier affichage et portée par le bouton de ville de l'en-tête.
  2540 |             await expect(page.locator('html'), 'ville relue sur l’appareil avant le premier affichage').toHaveAttribute('data-ev-ville', 'dakar', { timeout: 30_000 });
> 2541 |             await expect(cityButton(page), 'nom de la ville dans le bouton de l’en-tête').toContainText('Dakar');
       |                                                                                           ^ Error: nom de la ville dans le bouton de l’en-tête
  2542 |             await revealCenter(cityButton(page));
  2543 |         },
  2544 |     },
  2545 |     // Design 1b : « accueil-populaires-erreur » retiré : « Populaires » est rendu par le serveur (cache de 60 s, dernière page
  2546 |     // réussie gardée en cas de panne), le navigateur ne le lit plus.
  2547 |     // ── Lot 9 bis : versements, droits, transferts, email (contrat 7.3, T9) ──
  2548 |     // Rouges jusqu'à leurs écrans (vague E) et aux données du seed (fix(9b.seed)) ; aucune boîte n'est confirmée.
  2549 |     {
  2550 |         id: 'admin-versements-marquer-verse', titre: 'Administration — versements à reprendre : boîte « Marquer versé » (justification, référence ; réponses imposées)',
  2551 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance',
  2552 |         stubResponses: CASHOUTS_STUBS,
  2553 |         ready: async ({ page }) => { await cashoutsReady(page); },
  2554 |         actions: async ({ page }) => {
  2555 |             // Ligne incertaine sans identifiant SamirPay : « Marquer versé » seul, avec la référence (B2)
  2556 |             const row = page.locator('tr, li, article').filter({ hasText: 'Festival Jazz sur le Fleuve' });
  2557 |             await row.getByRole('button', { name: /^marquer versé/i }).filter({ visible: true }).first().click();
  2558 |             const dialog = anyDialog(page, /marquer/i);
  2559 |             await expect(dialog).toBeVisible();
  2560 |             await expect(dialog.getByLabel(/justification/i), 'justification obligatoire (contrat 5.1)').toBeVisible();
  2561 |             await expect(dialog.getByLabel(/référence/i), 'référence SamirPay du versement (contrat 4.1, REFERENCE_REQUIRED)').toBeVisible();
  2562 |         },
  2563 |     },
  2564 |     {
  2565 |         id: 'pilotage-especes-a-rembourser', titre: 'Événement annulé — espèces à rembourser par l’organisateur (ventes au guichet)', role: 'organisateur', needsIds: true,
  2566 |         path: pilotage('annule'),
  2567 |         ready: async ({ page }) => {
  2568 |             const heading = page.getByRole('heading', { name: /^espèces à rembourser par l[’']organisateur/i });
  2569 |             await expect(heading, 'section des ventes au guichet d’un événement annulé (R20)').toBeVisible({ timeout: 30_000 });
  2570 |             await expect(page.getByRole('checkbox', { name: /remboursé/i }).first(), 'case « Remboursé » d’une vente au guichet du seed').toBeVisible();
  2571 |             await revealCenter(heading);
  2572 |         },
  2573 |     },
  2574 |     {
  2575 |         id: 'admin-fiche-partenaire-suspendre', titre: 'Administration — fiche d’un partenaire validé : boîte « Suspendre » (motif)', role: 'fumee-superadmin', needsIds: true,
  2576 |         path: (i) => `/admin/partners?partenaires=ALL&dossier=${encodeURIComponent(partnerIdOf(i, 'organisateur'))}`,
  2577 |         ready: async ({ page }) => {
  2578 |             await expect(page.getByRole('dialog', { name: /^dossier du partenaire/i }), 'fiche ouverte par le lien profond ?dossier= (R6)').toBeVisible({ timeout: 30_000 });
  2579 |         },
  2580 |         actions: async ({ page }) => {
  2581 |             const dossier = page.getByRole('dialog', { name: /^dossier du partenaire/i });
  2582 |             // Partenaire VALIDE : « Valider » et « Refuser » réservés à un dossier en attente, « Réactiver » à un suspendu (5.15)
  2583 |             await expect(dossier.getByRole('button', { name: /^valider/i }), '« Valider » sur un partenaire validé').toHaveCount(0);
  2584 |             await expect(dossier.getByRole('button', { name: /^refuser/i }), '« Refuser » sur un partenaire validé').toHaveCount(0);
  2585 |             await expect(dossier.getByRole('button', { name: /^réactiver/i }), '« Réactiver » sur un partenaire validé').toHaveCount(0);
  2586 |             await dossier.getByRole('button', { name: /^suspendre/i }).click();
  2587 |             const box = anyDialog(page, /^suspendre/i);
  2588 |             await expect(box).toBeVisible();
  2589 |             await expect(box.getByLabel(/^motif/i), 'motif obligatoire de la suspension (R55)').toBeVisible();
  2590 |         },
  2591 |     },
  2592 |     {
  2593 |         // Lot 9 quinquies (B5 ; modification signalée au rapport) : bandeau « Adresse email non vérifiée » et bouton
  2594 |         // « Recevoir le lien de vérification » à la place du badge « Email non vérifié » et de « Renvoyer le lien »
  2595 |         id: 'profil-email-non-verifie', titre: 'Profil du client — adresse email en attente de vérification (Recevoir le lien de vérification)', role: 'client', needsIds: true, path: () => '/profile',
  2596 |         ready: async ({ page }) => {
  2597 |             await expect(page.getByText('Adresse email non vérifiée', { exact: true }).first(), 'adresse en attente du client du seed (email_pending, R87)').toBeVisible();
  2598 |             const resend = page.getByRole('button', { name: /^recevoir le lien de vérification$/i });
  2599 |             await expect(resend).toBeVisible();
  2600 |             await revealCenter(resend);
  2601 |         },
  2602 |     },
  2603 |     {
  2604 |         id: 'profil-mot-de-passe', titre: 'Profil du client — « Changer de mot de passe » ouvert (trois champs, règle)', role: 'client', needsIds: true, path: () => '/profile',
  2605 |         ready: async ({ page }) => {
  2606 |             await expect(page.getByText('Les autres appareils seront déconnectés.', { exact: true }), 'bloc « Mot de passe » du profil (5.42)').toBeVisible();
  2607 |         },
  2608 |         actions: async ({ page }) => {
  2609 |             await page.getByRole('button', { name: /^changer de mot de passe$/i }).click();
  2610 |             const dialog = anyDialog(page, /mot de passe/i);
  2611 |             await expect(dialog).toBeVisible();
  2612 |             await expect(dialog.locator('input[type="password"]'), 'mot de passe actuel, nouveau et confirmation (R85)').toHaveCount(3);
  2613 |             await expect(dialog.getByText(PASSWORD_RULES_HELP, { exact: true })).toBeVisible();
  2614 |         },
  2615 |     },
  2616 |     {
  2617 |         id: 'confirmation-mot-de-passe', titre: 'Mes billets — transfert : boîte « mot de passe » avant l’envoi (réponse imposée, rien ne part)', role: 'client', needsIds: true,
  2618 |         path: () => '/tickets?tab=a-venir', // A10 (R45) : la carte et son bouton « Transférer » sont dans « À venir »
  2619 |         // Le transfert ne part jamais au serveur : réponse 403 du contrat 4.2 imposée (le seed reste intact)
  2620 |         stubResponses: [{ url: TRANSFER_URL, method: 'POST', status: 403, body: PASSWORD_CONFIRMATION_REQUIRED }],
  2621 |         allowFailures: [TRANSFER_URL],
  2622 |         actions: async ({ page }) => {
  2623 |             await page.getByRole('button', { name: /^transférer$/i }).filter({ visible: true }).first().click();
  2624 |             const transfer = page.getByRole('dialog', { name: /^transférer ce billet$/i });
  2625 |             await expect(transfer).toBeVisible();
  2626 |             await transfer.getByLabel(/^numéro de téléphone du destinataire/i).fill('771234567');
  2627 |             await transfer.getByRole('button', { name: /^vérifier le numéro$/i }).click();
  2628 |             // Lot UX-B : écran de vérification du numéro destinataire avant l’envoi qui verrouille 48 h
  2629 |             await expect(transfer.getByText(/Vous envoyez ce billet au/)).toBeVisible();
  2630 |             await transfer.getByRole('button', { name: /^confirmer et envoyer le billet$/i }).click();
  2631 |             const confirm = anyDialog(page, /mot de passe/i);
  2632 |             await expect(confirm, 'boîte « mot de passe » ouverte par PASSWORD_CONFIRMATION_REQUIRED (R57)').toBeVisible();
  2633 |             await expect(confirm.locator('input[type="password"]'), 'un seul champ : le mot de passe du compte').toHaveCount(1);
  2634 |         },
  2635 |         masks: (page) => [page.getByRole('img', { name: /QR/i })],
  2636 |     },
  2637 |     {
  2638 |         id: 'invitation-controleur', titre: 'Invitations — invitation de contrôleur en attente (Accepter, Refuser)', role: 'client', needsIds: true,
  2639 |         path: () => '/invitations', expectStatus: 200,
  2640 |         ready: async ({ page }) => {
  2641 |             await expectPageTitle(page);
```
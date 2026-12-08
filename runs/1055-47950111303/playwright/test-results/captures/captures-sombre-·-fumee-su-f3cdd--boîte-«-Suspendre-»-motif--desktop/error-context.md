# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · fumee-superadmin >> admin-fiche-partenaire-suspendre — Administration — fiche d’un partenaire validé : boîte « Suspendre » (motif)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: fiche ouverte par le lien profond ?dossier= (R6)

expect(locator).toBeVisible() failed

Locator: getByRole('dialog', { name: /^dossier du partenaire/i })
Expected: visible
Timeout: 30000ms
Error: element(s) not found

Call log:
  - fiche ouverte par le lien profond ?dossier= (R6) getByRole('dialog', { name: /^dossier du partenaire/i }) with timeout 30000ms
  - waiting for getByRole('dialog', { name: /^dossier du partenaire/i })

```

```yaml
- complementary:
  - link "Event Village, accueil":
    - /url: /
    - text: Event Village
  - button "Replier la barre latérale" [expanded]
  - navigation "Navigation principale":
    - text: Administration
    - link "Tableau de bord":
      - /url: /admin/dashboard
    - paragraph: Gestion
    - link "Événements":
      - /url: /admin/events
    - link "Comptes":
      - /url: /admin/users
    - link "Catalogues et services":
      - /url: /admin/services
    - link "Salles à valider":
      - /url: /admin/halls
    - link "Produits à vérifier":
      - /url: /admin/products
    - link "Commandes":
      - /url: /admin/orders
    - link "Signalements":
      - /url: /admin/signalements
    - paragraph: Finances
    - link "Finance":
      - /url: /admin/finance
    - link "Abonnements":
      - /url: /admin/abonnements
    - link "Mise en avant":
      - /url: /admin/mise-en-avant
    - paragraph: Engagement
    - link "Parrainage":
      - /url: /admin/referral
    - link "Campagnes":
      - /url: /admin/communications
    - link "À la une":
      - /url: /admin/a-la-une
    - paragraph: Système
    - link "Réglages":
      - /url: /admin/finance-settings
    - link "Informations légales":
      - /url: /admin/informations-legales
    - link "Journal d’audit":
      - /url: /admin/audit
    - link "Notifications":
      - /url: /admin/notifications
    - link "Scanner":
      - /url: /scan
    - link "Sécurité du compte":
      - /url: /admin/securite
    - link "Retour au site":
      - /url: /
  - link "Elhadji SuperAdmin Super-administrateur":
    - /url: /profile
  - button "Se déconnecter"
  - 'button "Mode d''affichage : passer en mode clair"'
- banner:
  - link "Rechercher un événement…":
    - /url: /explore
  - button "Notifications, 65 non lues": "65"
  - button "Elhadji SuperAdmin"
- main:
  - heading "Tableau de bord" [level=1]
  - paragraph: Dossiers à traiter et vue d’ensemble de la plateforme.
  - status: Mis à jour à 00:28
  - button "Actualiser"
  - region "À faire aujourd’hui":
    - heading "À faire aujourd’hui" [level=2]
    - list:
      - listitem:
        - paragraph: "Argent qui attend : 2 versements à reprendre, aucune créance"
        - paragraph: 28 350 F CFA attendus par des clients ou des partenaires depuis plus de 30 minutes.
        - link "Voir l’argent qui attend":
          - /url: "#argent-qui-attend"
      - listitem:
        - paragraph: 4 événements à valider
        - paragraph: Le plus ancien attend depuis moins d’une heure.
        - link "Examiner les événements":
          - /url: /admin/events?status=EN_ATTENTE
      - listitem:
        - paragraph: 1 événement suspendu à décider
        - paragraph: "1 à venir : réactivez-le ou annulez-le."
        - link "Voir les événements suspendus":
          - /url: /admin/events?status=SUSPENDU
      - listitem:
        - paragraph: 1 écart de caisse à valider
        - paragraph: "Événement : « Nuit du Sabar — édition d’automne ». Recomptez l’argent avec le contrôleur avant de valider."
        - link "Voir la caisse":
          - /url: /partner/events/c79021a2-efa5-4689-9476-eabbb32bde42?tab=caisse
      - listitem:
        - paragraph: 1 envoi en échec aujourd’hui
        - paragraph: SMS, emails ou notifications qui ne sont pas partis.
        - link "Voir les envois en échec":
          - /url: /admin/notifications?status=FAILED
    - list "À jour":
      - listitem: "Candidatures de partenaires : aucune"
      - listitem: "SMS optionnels : sous le seuil d’alerte"
  - region "Argent qui attend":
    - heading "Argent qui attend" [level=2]
    - list:
      - listitem:
        - paragraph: 2 versements à reprendre
        - paragraph: 28 350 F CFA que des clients ou des partenaires attendent depuis plus de 30 minutes.
        - link "Traiter les versements":
          - /url: /admin/finance#versements-a-reprendre
      - listitem:
        - paragraph: 4 remboursements à verser
        - paragraph: 75 600 F CFA demandés et pas encore reçus par les clients.
        - link "Voir les remboursements":
          - /url: /admin/finance#remboursements-a-verser
    - list "À jour":
      - listitem: "Créances : aucune"
  - region "Indicateurs":
    - heading "Indicateurs" [level=2]
    - paragraph: Gagné par Event Village
    - paragraph: 59 201,84 F CFA
    - paragraph: Ce mois-ci, du 1er au 8 décembre 2026. Détail sur la page Finance.
    - paragraph: Encaissé ce mois-ci
    - paragraph: 2 053 875 F CFA
    - paragraph: Paiements en ligne, frais de service compris.
    - paragraph: Partenaires validés
    - paragraph: "6"
    - paragraph: sur 6 inscrits
    - paragraph: Utilisateurs inscrits
    - paragraph: "43"
    - paragraph: 0 ambassadeur(s) actif(s)
  - region "Candidatures des partenaires":
    - heading "Candidatures des partenaires" [level=2]
    - paragraph: Validez ou refusez les organisateurs, restaurants et gestionnaires de salles après examen de leur dossier.
    - tablist "Statut des candidatures":
      - tab "En attente"
      - tab "Validés"
      - tab "Refusés"
      - tab "Tous" [selected]
    - tabpanel "Tous":
      - alert:
        - heading "Candidatures indisponibles" [level=3]
        - paragraph: Impossible de charger les partenaires pour le moment.
        - button "Réessayer"
  - region "Raccourcis":
    - heading "Raccourcis" [level=2]
    - link "Parrainage et ambassadeurs":
      - /url: /admin/referral
    - link "Journal d’audit":
      - /url: /admin/audit
    - link "Catalogues et services":
      - /url: /admin/services
- alert:
  - paragraph: Erreur
  - paragraph: Impossible d'actualiser les données du tableau de bord d'administration.
  - button "Réessayer"
  - button "Fermer le message"
- alert
```

# Test source

```ts
  2411 |         }],
  2412 |         ready: async ({ page }) => { await expectHeading(page, /^mes soirées$/i); },
  2413 |     },
  2414 |     {
  2415 |         id: 'admin-campagnes', titre: 'Administration — campagnes de communication', role: 'admin', needsIds: true, path: () => '/admin/communications',
  2416 |         ready: async ({ page }) => { await expectHeading(page, /^campagnes de communication$/i); },
  2417 |     },
  2418 |     {
  2419 |         id: 'aide-transfert', titre: 'Mes billets — aide « Comment marche le transfert ? »', role: 'client', needsIds: true, path: () => '/tickets',
  2420 |         actions: async ({ page }) => {
  2421 |             await page.getByRole('button', { name: /^comment marche le transfert/i }).click();
  2422 |             await expect(page.getByRole('dialog')).toBeVisible();
  2423 |         },
  2424 |         masks: (page) => [page.getByRole('img', { name: /QR/i })],
  2425 |     },
  2426 |     { id: 'portefeuille', titre: 'Portefeuille du client (solde, parrainage)', role: 'client', needsIds: true, path: () => '/wallet', ready: async ({ page }) => expectPageTitle(page) },
  2427 |     // ── Lot 9 : invitations, découverte, compte (contrat section 7) ─────────
  2428 |     {
  2429 |         id: 'invitations-onglet', titre: 'Pilotage — Invitations (catégorie, numéros, liste)', role: 'organisateur', needsIds: true,
  2430 |         path: (i) => `/partner/events/${ids(i).events.ceSoir.id}?tab=invitations`,
  2431 |         ready: async ({ page }) => invitationsReady(page),
  2432 |     },
  2433 |     {
  2434 |         id: 'invitations-confirmation', titre: 'Pilotage — Invitations : confirmation de l’envoi', role: 'organisateur', needsIds: true,
  2435 |         path: (i) => `/partner/events/${ids(i).events.ceSoir.id}?tab=invitations`,
  2436 |         ready: async ({ page }) => invitationsReady(page),
  2437 |         actions: async ({ page }) => {
  2438 |             const category = page.getByRole('tabpanel').getByLabel(/^catégorie/i);
  2439 |             const value = await category.locator('option:not([value=""]):not([disabled])').first().getAttribute('value');
  2440 |             if (!value) throw new Error('[e2e] aucune catégorie proposée dans le champ Catégorie des invitations');
  2441 |             await category.selectOption(value);
  2442 |             await page.getByLabel(/^numéro 1(?!\d)/i).fill('771234567'); // lot 9 ter (9t.17) : lignes numéro et nom
  2443 |             await page.getByRole('button', { name: /^envoyer les invitations$/i }).click();
  2444 |             await expect(page.getByRole('alertdialog', { name: /^confirmer l.envoi/i })).toBeVisible();
  2445 |         },
  2446 |     },
  2447 |     {
  2448 |         id: 'mes-paiements', titre: 'Mes paiements (date, événement, montant, opérateur, statut, totaux)', role: 'client', needsIds: true,
  2449 |         path: () => '/profile/payments', expectStatus: 200,
  2450 |         ready: async ({ page }) => {
  2451 |             await expectHeading(page, /^mes paiements$/i);
  2452 |             await expect(page.locator('a[href^="/paiement/"]').first()).toBeVisible();
  2453 |         },
  2454 |     },
  2455 |     {
  2456 |         id: 'profil', titre: 'Profil du client (identité, photo, numéro)', role: 'client', needsIds: true, path: () => '/profile',
  2457 |         ready: async ({ page }) => {
  2458 |             await expect(page.getByRole('button', { name: /^enregistrer le profil$/i })).toBeVisible();
  2459 |             await expect(page.getByRole('button', { name: /^changer de numéro$/i })).toBeVisible();
  2460 |             await expect(page.getByRole('button', { name: /^choisir une photo$/i })).toBeVisible();
  2461 |         },
  2462 |     },
  2463 |     {
  2464 |         id: 'changement-numero', titre: 'Profil du client — changement de numéro (boîte ouverte)', role: 'client', needsIds: true, path: () => '/profile',
  2465 |         actions: async ({ page }) => {
  2466 |             await page.getByRole('button', { name: /^changer de numéro$/i }).click();
  2467 |             await expect(page.getByRole('dialog')).toBeVisible();
  2468 |         },
  2469 |     },
  2470 |     {
  2471 |         id: 'accueil-ville', titre: 'Accueil — Près de chez vous, ville gardée sur l’appareil', role: 'anonyme', needsIds: false, path: () => '/',
  2472 |         initStorage: { 'ev-city': 'DAKAR' },
  2473 |         ready: async ({ page }) => {
  2474 |             await expect(nearbySection(page).getByRole('combobox'), 'ville du visiteur relue sur l’appareil').toHaveValue('DAKAR', { timeout: 30_000 });
  2475 |             await revealCenter(nearbySection(page).getByRole('combobox'));
  2476 |         },
  2477 |     },
  2478 |     // Design 1b : « accueil-populaires-erreur » retiré : « Populaires » est rendu par le serveur (cache de 60 s, dernière page
  2479 |     // réussie gardée en cas de panne), le navigateur ne le lit plus.
  2480 |     // ── Lot 9 bis : versements, droits, transferts, email (contrat 7.3, T9) ──
  2481 |     // Rouges jusqu'à leurs écrans (vague E) et aux données du seed (fix(9b.seed)) ; aucune boîte n'est confirmée.
  2482 |     {
  2483 |         id: 'admin-versements-marquer-verse', titre: 'Administration — versements à reprendre : boîte « Marquer versé » (justification, référence ; réponses imposées)',
  2484 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance',
  2485 |         stubResponses: CASHOUTS_STUBS,
  2486 |         ready: async ({ page }) => { await cashoutsReady(page); },
  2487 |         actions: async ({ page }) => {
  2488 |             // Ligne incertaine sans identifiant SamirPay : « Marquer versé » seul, avec la référence (B2)
  2489 |             const row = page.locator('tr, li, article').filter({ hasText: 'Festival Jazz sur le Fleuve' });
  2490 |             await row.getByRole('button', { name: /^marquer versé/i }).filter({ visible: true }).first().click();
  2491 |             const dialog = anyDialog(page, /marquer/i);
  2492 |             await expect(dialog).toBeVisible();
  2493 |             await expect(dialog.getByLabel(/justification/i), 'justification obligatoire (contrat 5.1)').toBeVisible();
  2494 |             await expect(dialog.getByLabel(/référence/i), 'référence SamirPay du versement (contrat 4.1, REFERENCE_REQUIRED)').toBeVisible();
  2495 |         },
  2496 |     },
  2497 |     {
  2498 |         id: 'pilotage-especes-a-rembourser', titre: 'Événement annulé — espèces à rembourser par l’organisateur (ventes au guichet)', role: 'organisateur', needsIds: true,
  2499 |         path: pilotage('annule'),
  2500 |         ready: async ({ page }) => {
  2501 |             const heading = page.getByRole('heading', { name: /^espèces à rembourser par l[’']organisateur/i });
  2502 |             await expect(heading, 'section des ventes au guichet d’un événement annulé (R20)').toBeVisible({ timeout: 30_000 });
  2503 |             await expect(page.getByRole('checkbox', { name: /remboursé/i }).first(), 'case « Remboursé » d’une vente au guichet du seed').toBeVisible();
  2504 |             await revealCenter(heading);
  2505 |         },
  2506 |     },
  2507 |     {
  2508 |         id: 'admin-fiche-partenaire-suspendre', titre: 'Administration — fiche d’un partenaire validé : boîte « Suspendre » (motif)', role: 'fumee-superadmin', needsIds: true,
  2509 |         path: (i) => `/admin/dashboard?partenaires=ALL&dossier=${encodeURIComponent(partnerIdOf(i, 'organisateur'))}`,
  2510 |         ready: async ({ page }) => {
> 2511 |             await expect(page.getByRole('dialog', { name: /^dossier du partenaire/i }), 'fiche ouverte par le lien profond ?dossier= (R6)').toBeVisible({ timeout: 30_000 });
       |                                                                                                                                             ^ Error: fiche ouverte par le lien profond ?dossier= (R6)
  2512 |         },
  2513 |         actions: async ({ page }) => {
  2514 |             const dossier = page.getByRole('dialog', { name: /^dossier du partenaire/i });
  2515 |             // Partenaire VALIDE : « Valider » et « Refuser » réservés à un dossier en attente, « Réactiver » à un suspendu (5.15)
  2516 |             await expect(dossier.getByRole('button', { name: /^valider/i }), '« Valider » sur un partenaire validé').toHaveCount(0);
  2517 |             await expect(dossier.getByRole('button', { name: /^refuser/i }), '« Refuser » sur un partenaire validé').toHaveCount(0);
  2518 |             await expect(dossier.getByRole('button', { name: /^réactiver/i }), '« Réactiver » sur un partenaire validé').toHaveCount(0);
  2519 |             await dossier.getByRole('button', { name: /^suspendre/i }).click();
  2520 |             const box = anyDialog(page, /^suspendre/i);
  2521 |             await expect(box).toBeVisible();
  2522 |             await expect(box.getByLabel(/^motif/i), 'motif obligatoire de la suspension (R55)').toBeVisible();
  2523 |         },
  2524 |     },
  2525 |     {
  2526 |         // Lot 9 quinquies (B5 ; modification signalée au rapport) : bandeau « Adresse email non vérifiée » et bouton
  2527 |         // « Recevoir le lien de vérification » à la place du badge « Email non vérifié » et de « Renvoyer le lien »
  2528 |         id: 'profil-email-non-verifie', titre: 'Profil du client — adresse email en attente de vérification (Recevoir le lien de vérification)', role: 'client', needsIds: true, path: () => '/profile',
  2529 |         ready: async ({ page }) => {
  2530 |             await expect(page.getByText('Adresse email non vérifiée', { exact: true }).first(), 'adresse en attente du client du seed (email_pending, R87)').toBeVisible();
  2531 |             const resend = page.getByRole('button', { name: /^recevoir le lien de vérification$/i });
  2532 |             await expect(resend).toBeVisible();
  2533 |             await revealCenter(resend);
  2534 |         },
  2535 |     },
  2536 |     {
  2537 |         id: 'profil-mot-de-passe', titre: 'Profil du client — « Changer de mot de passe » ouvert (trois champs, règle)', role: 'client', needsIds: true, path: () => '/profile',
  2538 |         ready: async ({ page }) => {
  2539 |             await expect(page.getByText('Les autres appareils seront déconnectés.', { exact: true }), 'bloc « Mot de passe » du profil (5.42)').toBeVisible();
  2540 |         },
  2541 |         actions: async ({ page }) => {
  2542 |             await page.getByRole('button', { name: /^changer de mot de passe$/i }).click();
  2543 |             const dialog = anyDialog(page, /mot de passe/i);
  2544 |             await expect(dialog).toBeVisible();
  2545 |             await expect(dialog.locator('input[type="password"]'), 'mot de passe actuel, nouveau et confirmation (R85)').toHaveCount(3);
  2546 |             await expect(dialog.getByText(PASSWORD_RULES_HELP, { exact: true })).toBeVisible();
  2547 |         },
  2548 |     },
  2549 |     {
  2550 |         id: 'confirmation-mot-de-passe', titre: 'Mes billets — transfert : boîte « mot de passe » avant l’envoi (réponse imposée, rien ne part)', role: 'client', needsIds: true,
  2551 |         path: () => '/tickets?tab=a-venir', // A10 (R45) : la carte et son bouton « Transférer » sont dans « À venir »
  2552 |         // Le transfert ne part jamais au serveur : réponse 403 du contrat 4.2 imposée (le seed reste intact)
  2553 |         stubResponses: [{ url: TRANSFER_URL, method: 'POST', status: 403, body: PASSWORD_CONFIRMATION_REQUIRED }],
  2554 |         allowFailures: [TRANSFER_URL],
  2555 |         actions: async ({ page }) => {
  2556 |             await page.getByRole('button', { name: /^transférer$/i }).filter({ visible: true }).first().click();
  2557 |             const transfer = page.getByRole('dialog', { name: /^transférer ce billet$/i });
  2558 |             await expect(transfer).toBeVisible();
  2559 |             await transfer.getByLabel(/^numéro de téléphone du destinataire/i).fill('771234567');
  2560 |             await transfer.getByRole('button', { name: /^envoyer le billet$/i }).click();
  2561 |             const confirm = anyDialog(page, /mot de passe/i);
  2562 |             await expect(confirm, 'boîte « mot de passe » ouverte par PASSWORD_CONFIRMATION_REQUIRED (R57)').toBeVisible();
  2563 |             await expect(confirm.locator('input[type="password"]'), 'un seul champ : le mot de passe du compte').toHaveCount(1);
  2564 |         },
  2565 |         masks: (page) => [page.getByRole('img', { name: /QR/i })],
  2566 |     },
  2567 |     {
  2568 |         id: 'invitation-controleur', titre: 'Invitations — invitation de contrôleur en attente (Accepter, Refuser)', role: 'client', needsIds: true,
  2569 |         path: () => '/invitations', expectStatus: 200,
  2570 |         ready: async ({ page }) => {
  2571 |             await expectPageTitle(page);
  2572 |             await expect(page.getByRole('button', { name: /^accepter/i }).first(), 'invitation en attente du seed (R37)').toBeVisible();
  2573 |             await expect(page.getByRole('button', { name: /^refuser/i }).first()).toBeVisible();
  2574 |         },
  2575 |     },
  2576 |     {
  2577 |         id: 'mes-billets-recus-refuser', titre: 'Mes billets — Reçus : confirmation « Refuser » d’un transfert entrant', role: 'client', needsIds: true,
  2578 |         path: () => '/tickets?tab=recus',
  2579 |         ready: async ({ page }) => {
  2580 |             await expect(page.getByRole('tab', { name: /^reçus/i })).toHaveAttribute('aria-selected', 'true');
  2581 |             await expect(page.getByRole('button', { name: /^accepter le billet$/i }).first()).toBeVisible();
  2582 |         },
  2583 |         actions: async ({ page }) => {
  2584 |             await page.getByRole('button', { name: /^refuser/i }).filter({ visible: true }).first().click();
  2585 |             const confirm = anyDialog(page);
  2586 |             await expect(confirm, 'confirmation du refus (R46)').toBeVisible();
  2587 |             await expect(confirm.getByRole('button', { name: /^refuser/i })).toBeVisible();
  2588 |         },
  2589 |     },
  2590 |     withExtraActions(
  2591 |         scanResultScreen('scanner-transfert-en-cours', 'Scanner — billet en cours de transfert (plein écran « Transfert en cours »)', {
  2592 |             result: 'transfer_pending', scan_id: 'c6e1f2a3-b4c5-4d6e-8f70-81a2b3c4d5e6', ticket: SCAN_TICKET,
  2593 |         }),
  2594 |         async ({ page }) => {
  2595 |             await expect(page.locator('[data-scan-state="result"]').getByText(/^transfert en cours/i).first(), 'libellé du résultat transfer_pending (R19)').toBeVisible();
  2596 |         },
  2597 |     ),
  2598 |     {
  2599 |         id: 'verification-email', titre: 'Vérification d’une adresse email — « Confirmer mon adresse » (rien n’est validé au chargement)', role: 'anonyme', needsIds: false,
  2600 |         path: () => `/verify-email?t=${VERIFY_EMAIL_TOKEN}`, expectStatus: 200,
  2601 |         ready: async ({ page }) => {
  2602 |             await expectHeading(page, /^vérifier mon adresse email$/i);
  2603 |             await expect(page.getByRole('button', { name: /^confirmer mon adresse$/i })).toBeVisible();
  2604 |         },
  2605 |         actions: async ({ page }) => {
  2606 |             await expect.poll(() => new URL(page.url()).searchParams.has('t'), { message: 'jeton effacé de l’adresse (history.replaceState, contrat 4.6)' }).toBe(false);
  2607 |             const referrers = await page.evaluate(() => Array.from(document.querySelectorAll('meta[name="referrer"]'), (m) => m.getAttribute('content')));
  2608 |             expect(referrers, 'politique de référent de la page (contrat 4.6)').toEqual(['no-referrer']);
  2609 |             expect(await requestsTo(page, VERIFY_EMAIL_API), `aucun appel à ${VERIFY_EMAIL_API} au chargement (contrat 4.6)`).toBe(0);
  2610 |         },
  2611 |     },
```
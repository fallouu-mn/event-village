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
    - link "Partenaires":
      - /url: /admin/partners
    - link "Support billets":
      - /url: /admin/support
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
    - link "Avis":
      - /url: /admin/avis
    - paragraph: Finances
    - link "Finance":
      - /url: /admin/finance
    - link "Retraits":
      - /url: /admin/retraits
    - link "Abonnements":
      - /url: /admin/abonnements
    - link "Mise en avant":
      - /url: /admin/mise-en-avant
    - paragraph: Engagement
    - link "Parrainage":
      - /url: /admin/referral
    - link "Commissions":
      - /url: /admin/commissions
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
  - status: Mis à jour à 01:22
  - button "Actualiser"
  - region "À faire maintenant":
    - heading "À faire maintenant" [level=2]
    - list:
      - listitem:
        - paragraph: "Argent qui attend : 2 versements à reprendre, aucune créance"
        - paragraph: 50 400 F CFA attendus par des clients ou des partenaires depuis plus de 30 minutes.
        - link "Voir les versements à reprendre":
          - /url: /admin/finance#versements-a-reprendre
      - listitem:
        - paragraph: 4 événements à valider
        - paragraph: Le plus ancien attend depuis moins d’une heure.
        - link "Examiner les événements":
          - /url: /admin/events?status=EN_ATTENTE
      - listitem:
        - paragraph: 1 salle à valider
        - paragraph: La plus ancienne attend depuis moins d’une heure.
        - link "Examiner les salles":
          - /url: /admin/halls
      - listitem:
        - paragraph: 1 établissement à valider
        - paragraph: Le plus ancien attend depuis moins d’une heure.
        - link "Examiner les établissements":
          - /url: /admin/venues
      - listitem:
        - paragraph: 1 événement suspendu à décider
        - paragraph: "1 à venir : réactivez-le ou annulez-le."
        - link "Voir les événements suspendus":
          - /url: /admin/events?status=SUSPENDU
      - listitem:
        - paragraph: 1 écart de caisse à valider
        - paragraph: "Événement : « Nuit du Sabar — édition d’automne ». Recomptez l’argent avec le contrôleur avant de valider."
        - link "Voir la caisse":
          - /url: /partner/events/42a534ff-f2b7-48e7-99ac-d69eaa10a2c2?tab=caisse
      - listitem:
        - paragraph: 1 envoi en échec aujourd’hui
        - paragraph: SMS, emails ou notifications qui ne sont pas partis.
        - link "Voir les envois en échec":
          - /url: /admin/notifications?status=FAILED
  - region "Indicateurs":
    - heading "Indicateurs" [level=2]
    - group "Période des indicateurs":
      - button "7 jours"
      - button "30 jours"
      - button "Ce mois-ci" [pressed]
    - paragraph: Ce mois-ci — du 1er au 13 décembre 2026. Chaque variation compare à la période précédente comparable (du 1er au 13 novembre 2026).
    - paragraph: Frais encaissés
    - paragraph: 68 158,21 F CFA
    - paragraph: 0 sur la période précédente.
    - paragraph: Billets vendus
    - paragraph: "267"
    - paragraph: 0 sur la période précédente.
    - paragraph: Nouveaux comptes
    - paragraph: "43"
    - paragraph: 0 sur la période précédente.
    - paragraph: Nouveaux partenaires
    - paragraph: "6"
    - paragraph: 0 sur la période précédente.
    - region "Ventes par jour":
      - heading "Ventes par jour" [level=3]
      - paragraph: Billets créés chaque jour de la période (heure de Dakar).
      - 'img "Ventes par jour : 267 billets du 2026-12-01 au 2026-12-13"'
      - text: 2026-12-01 267 billet(s) 2026-12-13
    - region "Activité récente":
      - heading "Activité récente" [level=3]
      - list:
        - listitem:
          - text: Envoi de notification en échec
          - time: dim. 13 déc. 2026 à 00:57
        - listitem:
          - text: Versement au statut incertain
          - time: dim. 13 déc. 2026 à 00:57
        - listitem:
          - text: Versement au statut incertain
          - time: dim. 13 déc. 2026 à 00:57
        - listitem:
          - text: Événement soumis à validation
          - time: dim. 13 déc. 2026 à 00:56
        - listitem:
          - text: Événement soumis à validation
          - time: dim. 13 déc. 2026 à 00:56
        - listitem:
          - text: Événement soumis à validation
          - time: dim. 13 déc. 2026 à 00:56
        - listitem:
          - text: Événement soumis à validation
          - time: dim. 13 déc. 2026 à 00:56
        - listitem:
          - text: Événement soumis à validation
          - time: dim. 13 déc. 2026 à 00:56
        - listitem:
          - text: Événement soumis à validation
          - time: dim. 13 déc. 2026 à 00:56
        - listitem:
          - text: Événement soumis à validation
          - time: dim. 13 déc. 2026 à 00:56
  - region "Raccourcis":
    - heading "Raccourcis" [level=2]
    - link "Parrainage et ambassadeurs":
      - /url: /admin/referral
    - link "Journal d’audit":
      - /url: /admin/audit
    - link "Catalogues et services":
      - /url: /admin/services
- alert
```

# Test source

```ts
  2463 |         }],
  2464 |         ready: async ({ page }) => { await expectHeading(page, /^mes soirées$/i); },
  2465 |     },
  2466 |     {
  2467 |         id: 'admin-campagnes', titre: 'Administration — campagnes de communication', role: 'admin', needsIds: true, path: () => '/admin/communications',
  2468 |         ready: async ({ page }) => { await expectHeading(page, /^campagnes de communication$/i); },
  2469 |     },
  2470 |     {
  2471 |         id: 'aide-transfert', titre: 'Mes billets — aide « Comment marche le transfert ? »', role: 'client', needsIds: true, path: () => '/tickets',
  2472 |         actions: async ({ page }) => {
  2473 |             await page.getByRole('button', { name: /^comment marche le transfert/i }).click();
  2474 |             await expect(page.getByRole('dialog')).toBeVisible();
  2475 |         },
  2476 |         masks: (page) => [page.getByRole('img', { name: /QR/i })],
  2477 |     },
  2478 |     { id: 'portefeuille', titre: 'Portefeuille du client (solde, parrainage)', role: 'client', needsIds: true, path: () => '/wallet', ready: async ({ page }) => expectPageTitle(page) },
  2479 |     // ── Lot 9 : invitations, découverte, compte (contrat section 7) ─────────
  2480 |     {
  2481 |         id: 'invitations-onglet', titre: 'Pilotage — Invitations (catégorie, numéros, liste)', role: 'organisateur', needsIds: true,
  2482 |         path: (i) => `/partner/events/${ids(i).events.ceSoir.id}?tab=invitations`,
  2483 |         ready: async ({ page }) => invitationsReady(page),
  2484 |     },
  2485 |     {
  2486 |         id: 'invitations-confirmation', titre: 'Pilotage — Invitations : confirmation de l’envoi', role: 'organisateur', needsIds: true,
  2487 |         path: (i) => `/partner/events/${ids(i).events.ceSoir.id}?tab=invitations`,
  2488 |         ready: async ({ page }) => invitationsReady(page),
  2489 |         actions: async ({ page }) => {
  2490 |             const category = page.getByRole('tabpanel').getByLabel(/^catégorie/i);
  2491 |             const value = await category.locator('option:not([value=""]):not([disabled])').first().getAttribute('value');
  2492 |             if (!value) throw new Error('[e2e] aucune catégorie proposée dans le champ Catégorie des invitations');
  2493 |             await category.selectOption(value);
  2494 |             await page.getByLabel(/^numéro 1(?!\d)/i).fill('771234567'); // lot 9 ter (9t.17) : lignes numéro et nom
  2495 |             await page.getByRole('button', { name: /^envoyer les invitations$/i }).click();
  2496 |             await expect(page.getByRole('alertdialog', { name: /^confirmer l.envoi/i })).toBeVisible();
  2497 |         },
  2498 |     },
  2499 |     {
  2500 |         id: 'mes-paiements', titre: 'Mes paiements (date, événement, montant, opérateur, statut, totaux)', role: 'client', needsIds: true,
  2501 |         path: () => '/profile/payments', expectStatus: 200,
  2502 |         ready: async ({ page }) => {
  2503 |             await expectHeading(page, /^mes paiements$/i);
  2504 |             await expect(page.locator('a[href^="/paiement/"]').first()).toBeVisible();
  2505 |         },
  2506 |     },
  2507 |     {
  2508 |         id: 'profil', titre: 'Profil du client (identité, photo, numéro)', role: 'client', needsIds: true, path: () => '/profile',
  2509 |         ready: async ({ page }) => {
  2510 |             await expect(page.getByRole('button', { name: /^enregistrer le profil$/i })).toBeVisible();
  2511 |             await expect(page.getByRole('button', { name: /^changer de numéro$/i })).toBeVisible();
  2512 |             await expect(page.getByRole('button', { name: /^choisir une photo$/i })).toBeVisible();
  2513 |         },
  2514 |     },
  2515 |     {
  2516 |         id: 'changement-numero', titre: 'Profil du client — changement de numéro (boîte ouverte)', role: 'client', needsIds: true, path: () => '/profile',
  2517 |         actions: async ({ page }) => {
  2518 |             await page.getByRole('button', { name: /^changer de numéro$/i }).click();
  2519 |             await expect(page.getByRole('dialog')).toBeVisible();
  2520 |         },
  2521 |     },
  2522 |     {
  2523 |         id: 'accueil-ville', titre: 'Accueil — Près de chez vous, ville gardée sur l’appareil', role: 'anonyme', needsIds: false, path: () => '/',
  2524 |         initStorage: { 'ev-city': 'DAKAR' },
  2525 |         ready: async ({ page }) => {
  2526 |             await expect(nearbySection(page).getByRole('combobox'), 'ville du visiteur relue sur l’appareil').toHaveValue('DAKAR', { timeout: 30_000 });
  2527 |             await revealCenter(nearbySection(page).getByRole('combobox'));
  2528 |         },
  2529 |     },
  2530 |     // Design 1b : « accueil-populaires-erreur » retiré : « Populaires » est rendu par le serveur (cache de 60 s, dernière page
  2531 |     // réussie gardée en cas de panne), le navigateur ne le lit plus.
  2532 |     // ── Lot 9 bis : versements, droits, transferts, email (contrat 7.3, T9) ──
  2533 |     // Rouges jusqu'à leurs écrans (vague E) et aux données du seed (fix(9b.seed)) ; aucune boîte n'est confirmée.
  2534 |     {
  2535 |         id: 'admin-versements-marquer-verse', titre: 'Administration — versements à reprendre : boîte « Marquer versé » (justification, référence ; réponses imposées)',
  2536 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance',
  2537 |         stubResponses: CASHOUTS_STUBS,
  2538 |         ready: async ({ page }) => { await cashoutsReady(page); },
  2539 |         actions: async ({ page }) => {
  2540 |             // Ligne incertaine sans identifiant SamirPay : « Marquer versé » seul, avec la référence (B2)
  2541 |             const row = page.locator('tr, li, article').filter({ hasText: 'Festival Jazz sur le Fleuve' });
  2542 |             await row.getByRole('button', { name: /^marquer versé/i }).filter({ visible: true }).first().click();
  2543 |             const dialog = anyDialog(page, /marquer/i);
  2544 |             await expect(dialog).toBeVisible();
  2545 |             await expect(dialog.getByLabel(/justification/i), 'justification obligatoire (contrat 5.1)').toBeVisible();
  2546 |             await expect(dialog.getByLabel(/référence/i), 'référence SamirPay du versement (contrat 4.1, REFERENCE_REQUIRED)').toBeVisible();
  2547 |         },
  2548 |     },
  2549 |     {
  2550 |         id: 'pilotage-especes-a-rembourser', titre: 'Événement annulé — espèces à rembourser par l’organisateur (ventes au guichet)', role: 'organisateur', needsIds: true,
  2551 |         path: pilotage('annule'),
  2552 |         ready: async ({ page }) => {
  2553 |             const heading = page.getByRole('heading', { name: /^espèces à rembourser par l[’']organisateur/i });
  2554 |             await expect(heading, 'section des ventes au guichet d’un événement annulé (R20)').toBeVisible({ timeout: 30_000 });
  2555 |             await expect(page.getByRole('checkbox', { name: /remboursé/i }).first(), 'case « Remboursé » d’une vente au guichet du seed').toBeVisible();
  2556 |             await revealCenter(heading);
  2557 |         },
  2558 |     },
  2559 |     {
  2560 |         id: 'admin-fiche-partenaire-suspendre', titre: 'Administration — fiche d’un partenaire validé : boîte « Suspendre » (motif)', role: 'fumee-superadmin', needsIds: true,
  2561 |         path: (i) => `/admin/dashboard?partenaires=ALL&dossier=${encodeURIComponent(partnerIdOf(i, 'organisateur'))}`,
  2562 |         ready: async ({ page }) => {
> 2563 |             await expect(page.getByRole('dialog', { name: /^dossier du partenaire/i }), 'fiche ouverte par le lien profond ?dossier= (R6)').toBeVisible({ timeout: 30_000 });
       |                                                                                                                                             ^ Error: fiche ouverte par le lien profond ?dossier= (R6)
  2564 |         },
  2565 |         actions: async ({ page }) => {
  2566 |             const dossier = page.getByRole('dialog', { name: /^dossier du partenaire/i });
  2567 |             // Partenaire VALIDE : « Valider » et « Refuser » réservés à un dossier en attente, « Réactiver » à un suspendu (5.15)
  2568 |             await expect(dossier.getByRole('button', { name: /^valider/i }), '« Valider » sur un partenaire validé').toHaveCount(0);
  2569 |             await expect(dossier.getByRole('button', { name: /^refuser/i }), '« Refuser » sur un partenaire validé').toHaveCount(0);
  2570 |             await expect(dossier.getByRole('button', { name: /^réactiver/i }), '« Réactiver » sur un partenaire validé').toHaveCount(0);
  2571 |             await dossier.getByRole('button', { name: /^suspendre/i }).click();
  2572 |             const box = anyDialog(page, /^suspendre/i);
  2573 |             await expect(box).toBeVisible();
  2574 |             await expect(box.getByLabel(/^motif/i), 'motif obligatoire de la suspension (R55)').toBeVisible();
  2575 |         },
  2576 |     },
  2577 |     {
  2578 |         // Lot 9 quinquies (B5 ; modification signalée au rapport) : bandeau « Adresse email non vérifiée » et bouton
  2579 |         // « Recevoir le lien de vérification » à la place du badge « Email non vérifié » et de « Renvoyer le lien »
  2580 |         id: 'profil-email-non-verifie', titre: 'Profil du client — adresse email en attente de vérification (Recevoir le lien de vérification)', role: 'client', needsIds: true, path: () => '/profile',
  2581 |         ready: async ({ page }) => {
  2582 |             await expect(page.getByText('Adresse email non vérifiée', { exact: true }).first(), 'adresse en attente du client du seed (email_pending, R87)').toBeVisible();
  2583 |             const resend = page.getByRole('button', { name: /^recevoir le lien de vérification$/i });
  2584 |             await expect(resend).toBeVisible();
  2585 |             await revealCenter(resend);
  2586 |         },
  2587 |     },
  2588 |     {
  2589 |         id: 'profil-mot-de-passe', titre: 'Profil du client — « Changer de mot de passe » ouvert (trois champs, règle)', role: 'client', needsIds: true, path: () => '/profile',
  2590 |         ready: async ({ page }) => {
  2591 |             await expect(page.getByText('Les autres appareils seront déconnectés.', { exact: true }), 'bloc « Mot de passe » du profil (5.42)').toBeVisible();
  2592 |         },
  2593 |         actions: async ({ page }) => {
  2594 |             await page.getByRole('button', { name: /^changer de mot de passe$/i }).click();
  2595 |             const dialog = anyDialog(page, /mot de passe/i);
  2596 |             await expect(dialog).toBeVisible();
  2597 |             await expect(dialog.locator('input[type="password"]'), 'mot de passe actuel, nouveau et confirmation (R85)').toHaveCount(3);
  2598 |             await expect(dialog.getByText(PASSWORD_RULES_HELP, { exact: true })).toBeVisible();
  2599 |         },
  2600 |     },
  2601 |     {
  2602 |         id: 'confirmation-mot-de-passe', titre: 'Mes billets — transfert : boîte « mot de passe » avant l’envoi (réponse imposée, rien ne part)', role: 'client', needsIds: true,
  2603 |         path: () => '/tickets?tab=a-venir', // A10 (R45) : la carte et son bouton « Transférer » sont dans « À venir »
  2604 |         // Le transfert ne part jamais au serveur : réponse 403 du contrat 4.2 imposée (le seed reste intact)
  2605 |         stubResponses: [{ url: TRANSFER_URL, method: 'POST', status: 403, body: PASSWORD_CONFIRMATION_REQUIRED }],
  2606 |         allowFailures: [TRANSFER_URL],
  2607 |         actions: async ({ page }) => {
  2608 |             await page.getByRole('button', { name: /^transférer$/i }).filter({ visible: true }).first().click();
  2609 |             const transfer = page.getByRole('dialog', { name: /^transférer ce billet$/i });
  2610 |             await expect(transfer).toBeVisible();
  2611 |             await transfer.getByLabel(/^numéro de téléphone du destinataire/i).fill('771234567');
  2612 |             await transfer.getByRole('button', { name: /^envoyer le billet$/i }).click();
  2613 |             const confirm = anyDialog(page, /mot de passe/i);
  2614 |             await expect(confirm, 'boîte « mot de passe » ouverte par PASSWORD_CONFIRMATION_REQUIRED (R57)').toBeVisible();
  2615 |             await expect(confirm.locator('input[type="password"]'), 'un seul champ : le mot de passe du compte').toHaveCount(1);
  2616 |         },
  2617 |         masks: (page) => [page.getByRole('img', { name: /QR/i })],
  2618 |     },
  2619 |     {
  2620 |         id: 'invitation-controleur', titre: 'Invitations — invitation de contrôleur en attente (Accepter, Refuser)', role: 'client', needsIds: true,
  2621 |         path: () => '/invitations', expectStatus: 200,
  2622 |         ready: async ({ page }) => {
  2623 |             await expectPageTitle(page);
  2624 |             await expect(page.getByRole('button', { name: /^accepter/i }).first(), 'invitation en attente du seed (R37)').toBeVisible();
  2625 |             await expect(page.getByRole('button', { name: /^refuser/i }).first()).toBeVisible();
  2626 |         },
  2627 |     },
  2628 |     {
  2629 |         id: 'mes-billets-recus-refuser', titre: 'Mes billets — Reçus : confirmation « Refuser » d’un transfert entrant', role: 'client', needsIds: true,
  2630 |         path: () => '/tickets?tab=recus',
  2631 |         ready: async ({ page }) => {
  2632 |             await expect(page.getByRole('tab', { name: /^reçus/i })).toHaveAttribute('aria-selected', 'true');
  2633 |             await expect(page.getByRole('button', { name: /^accepter le billet$/i }).first()).toBeVisible();
  2634 |         },
  2635 |         actions: async ({ page }) => {
  2636 |             await page.getByRole('button', { name: /^refuser/i }).filter({ visible: true }).first().click();
  2637 |             const confirm = anyDialog(page);
  2638 |             await expect(confirm, 'confirmation du refus (R46)').toBeVisible();
  2639 |             await expect(confirm.getByRole('button', { name: /^refuser/i })).toBeVisible();
  2640 |         },
  2641 |     },
  2642 |     withExtraActions(
  2643 |         scanResultScreen('scanner-transfert-en-cours', 'Scanner — billet en cours de transfert (plein écran « Transfert en cours »)', {
  2644 |             result: 'transfer_pending', scan_id: 'c6e1f2a3-b4c5-4d6e-8f70-81a2b3c4d5e6', ticket: SCAN_TICKET,
  2645 |         }),
  2646 |         async ({ page }) => {
  2647 |             await expect(page.locator('[data-scan-state="result"]').getByText(/^transfert en cours/i).first(), 'libellé du résultat transfer_pending (R19)').toBeVisible();
  2648 |         },
  2649 |     ),
  2650 |     {
  2651 |         id: 'verification-email', titre: 'Vérification d’une adresse email — « Confirmer mon adresse » (rien n’est validé au chargement)', role: 'anonyme', needsIds: false,
  2652 |         path: () => `/verify-email?t=${VERIFY_EMAIL_TOKEN}`, expectStatus: 200,
  2653 |         ready: async ({ page }) => {
  2654 |             await expectHeading(page, /^vérifier mon adresse email$/i);
  2655 |             await expect(page.getByRole('button', { name: /^confirmer mon adresse$/i })).toBeVisible();
  2656 |         },
  2657 |         actions: async ({ page }) => {
  2658 |             await expect.poll(() => new URL(page.url()).searchParams.has('t'), { message: 'jeton effacé de l’adresse (history.replaceState, contrat 4.6)' }).toBe(false);
  2659 |             const referrers = await page.evaluate(() => Array.from(document.querySelectorAll('meta[name="referrer"]'), (m) => m.getAttribute('content')));
  2660 |             expect(referrers, 'politique de référent de la page (contrat 4.6)').toEqual(['no-referrer']);
  2661 |             expect(await requestsTo(page, VERIFY_EMAIL_API), `aucun appel à ${VERIFY_EMAIL_API} au chargement (contrat 4.6)`).toBe(0);
  2662 |         },
  2663 |     },
```
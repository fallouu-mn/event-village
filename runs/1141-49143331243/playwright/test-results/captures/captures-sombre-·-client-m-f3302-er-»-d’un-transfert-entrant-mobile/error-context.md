# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> mes-billets-recus-refuser — Mes billets — Reçus : confirmation « Refuser » d’un transfert entrant
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: expect(locator).toHaveAttribute(expected) failed

Locator: getByRole('tab', { name: /^reçus/i })
Expected: "true"
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toHaveAttribute" getByRole('tab', { name: /^reçus/i }) with timeout 15000ms
  - waiting for getByRole('tab', { name: /^reçus/i })

```

```yaml
- banner:
  - button "Ouvrir le menu"
  - link "Event Village, accueil":
    - /url: /
  - button "Notifications, 13 non lues": "13"
  - 'button "Mode d''affichage : passer en mode clair"'
  - link "Mon profil (Fatou Mbaye)":
    - /url: /profile
- main:
  - status: En direct
  - heading "Mes billets" [level=1]
  - paragraph: "Présentez le QR code à l’entrée : il se renouvelle tout seul. Glissez d’un billet à l’autre, et touchez le QR pour l’afficher en grand."
  - link "Mes billets sans réseau":
    - /url: /billet/hors-ligne
  - button "Comment marche le transfert ?"
  - link "Réserver un billet":
    - /url: /explore
  - tablist "Filtrer mes billets":
    - tab "À venir"
    - tab "Tous mes billets"
    - tab "Historique"
    - tab "Billets reçus , 1" [selected]
  - tabpanel "Billets reçus , 1":
    - list:
      - listitem:
        - article "Festival Jazz sur le Fleuve":
          - heading "Festival Jazz sur le Fleuve" [level=3]
          - paragraph: Envoyé par Marième N.
          - term: Date
          - definition: ven. 25 déc. 2026 à 18:00
          - term: Lieu
          - definition: Quai des Pêcheurs, Saint-Louis
          - term: Billet
          - definition: Pass soirée · 7 500 F CFA
          - term: Délai
          - definition: À accepter avant le mar. 15 déc. 2026 à 17:56
          - button "Accepter le billet"
          - button "Refuser le billet pour Festival Jazz sur le Fleuve": Refuser
  - status
- navigation "Navigation rapide":
  - link "Accueil":
    - /url: /
  - link "Explorer":
    - /url: /explore
  - link "Billets":
    - /url: /tickets
  - link "Notifications (13 nouvelles notifications)":
    - /url: /notifications
  - link "Portefeuille":
    - /url: /wallet
- contentinfo "Pied de page":
  - heading "Pied de page" [level=2]
  - paragraph: Event Village
  - paragraph: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
  - navigation "Sortir":
    - paragraph: Sortir
    - list:
      - listitem:
        - link "Explorer les événements":
          - /url: /explore
      - listitem:
        - link "Aujourd’hui":
          - /url: /explore?quand=aujourdhui
      - listitem:
        - link "Ce week-end":
          - /url: /explore?quand=weekend
      - listitem:
        - link "Événements gratuits":
          - /url: /explore?gratuit=1
  - navigation "Services":
    - paragraph: Services
    - list:
      - listitem:
        - link "Billetterie":
          - /url: /explore
      - listitem:
        - link "Salles de fête":
          - /url: /halls
      - listitem:
        - link "Restaurants et tables":
          - /url: /tables
  - navigation "Mon compte":
    - paragraph: Mon compte
    - list:
      - listitem:
        - link "Mes billets":
          - /url: /tickets
      - listitem:
        - link "Mes commandes":
          - /url: /orders
      - listitem:
        - link "Notifications":
          - /url: /notifications
      - listitem:
        - link "Mon profil":
          - /url: /profile
  - navigation "Professionnels":
    - paragraph: Professionnels
    - list:
      - listitem:
        - link "Vendre mes billets":
          - /url: /partner/register
      - listitem:
        - link "Proposer ma salle ou mon restaurant":
          - /url: /partner/register
  - navigation "Event Village":
    - paragraph: Event Village
    - list:
      - listitem:
        - link "Aide et contact":
          - /url: /aide
      - listitem:
        - link "Conditions générales":
          - /url: /conditions
      - listitem:
        - link "Confidentialité":
          - /url: /confidentialite
      - listitem:
        - link "Mentions légales":
          - /url: /mentions-legales
  - paragraph: Event Village, 2026. Tous droits réservés.
- alert
```

# Test source

```ts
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
  2561 |         path: (i) => `/admin/partners?partenaires=ALL&dossier=${encodeURIComponent(partnerIdOf(i, 'organisateur'))}`,
  2562 |         ready: async ({ page }) => {
  2563 |             await expect(page.getByRole('dialog', { name: /^dossier du partenaire/i }), 'fiche ouverte par le lien profond ?dossier= (R6)').toBeVisible({ timeout: 30_000 });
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
> 2632 |             await expect(page.getByRole('tab', { name: /^reçus/i })).toHaveAttribute('aria-selected', 'true');
       |                                                                      ^ Error: expect(locator).toHaveAttribute(expected) failed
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
  2664 |     // ── Lot 9 ter : zones, portes, liste des invités (C.6) ───────────────────
  2665 |     // Rouges jusqu'aux écrans d'E-C (fix(9t.15e), fix(9t.16e), fix(9t.17e)) ; partenaire-zones et partenaire-equipe-portes
  2666 |     // aussi jusqu'à la graine v4 (événement à zones VALIDE, fix(9t.seed)).
  2667 |     withExtraActions(
  2668 |         scanResultScreen('scanner-accepte-consigne', 'Scanner — entrée validée : bande de catégorie, consigne, zone et porte, badge Invitation', {
  2669 |             result: 'valid', scan_id: 'd3f8a1b2-4c5d-4e6f-8a7b-9c0d1e2f3a41',
  2670 |             ticket: { ...SCAN_TICKET_VIP, category_color: 'OR', entry_instruction: ENTRY_INSTRUCTION_VIP, origin: 'INVITATION' },
  2671 |             zone: ZONE_ENTREE_VIP, gate: GATE_VIP,
  2672 |         }),
  2673 |         async ({ page }) => expectScanLines(page, 'accepte', ['Entrée validée', ENTRY_INSTRUCTION_VIP, 'Zone : Entrée VIP · Porte VIP', 'Invitation']),
  2674 |     ),
  2675 |     withExtraActions(
  2676 |         scanResultScreen('scanner-mauvaise-zone', 'Scanner — mauvaise zone (plein écran orange, zone où se présenter)', {
  2677 |             result: 'wrong_zone', scan_id: 'd3f8a1b2-4c5d-4e6f-8a7b-9c0d1e2f3a42', message: 'Accès refusé : billet VIP',
  2678 |             ticket: SCAN_TICKET_VIP, redirect_zones: ['Entrée VIP'], zone: ZONE_ENTREE_GENERALE, gate: GATE_NORD,
  2679 |         }),
  2680 |         async ({ page }) => expectScanLines(page, 'oriente', ['Accès refusé : billet VIP', 'Présentez-vous à : Entrée VIP']),
  2681 |     ),
  2682 |     withExtraActions(
  2683 |         scanResultScreen('scanner-pas-encore-entre', 'Scanner — pas encore entré (contrôle de zone, plein écran orange)', {
  2684 |             result: 'not_entered', scan_id: 'd3f8a1b2-4c5d-4e6f-8a7b-9c0d1e2f3a43',
  2685 |             ticket: SCAN_TICKET_VIP, redirect_zones: ['Entrée VIP'], zone: ZONE_CARRE_VIP, gate: GATE_ACCES_CARRE,
  2686 |         }),
  2687 |         async ({ page }) => expectScanLines(page, 'oriente', ['Pas encore entré', 'Passez d’abord par : Entrée VIP']),
  2688 |     ),
  2689 |     withExtraActions(
  2690 |         scanResultScreen('scanner-zone-ok', 'Scanner — contrôle de zone accepté (heure et porte de l’entrée)', {
  2691 |             result: 'zone_ok', scan_id: 'd3f8a1b2-4c5d-4e6f-8a7b-9c0d1e2f3a44',
  2692 |             ticket: { ...SCAN_TICKET_VIP, category_color: 'VIOLET', checked_in_at: '2026-11-04T19:42:00.000Z', checked_in_gate: 'Porte VIP' },
  2693 |             zone: ZONE_CARRE_VIP, gate: GATE_ACCES_CARRE,
  2694 |         }),
  2695 |         async ({ page }) => expectScanLines(page, 'accepte', ['Accès autorisé', 'Zone : Carré VIP', 'Entré à 19:42, Porte VIP']),
  2696 |     ),
  2697 |     {
  2698 |         // 409 GATE_REQUIRED : incident technique (scan-client.ts, échec 'gate'), jamais un refus du billet
  2699 |         id: 'scanner-porte-absente', titre: 'Scanner — aucune porte affectée (incident technique, rien n’est validé)', role: 'controleur', needsIds: true,
  2700 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: 'barcode-detector', initStorage: SCANNER_STORAGE, slowTimers: SCANNER_TIMERS,
  2701 |         stubResponses: [{ url: SCAN_URL, method: 'POST', status: 409, body: { error: GATE_REQUIRED_MESSAGE, code: 'GATE_REQUIRED' } }],
  2702 |         allowFailures: [SCAN_URL],
  2703 |         ready: async ({ page }) => startScanner(page),
  2704 |         actions: async (c) => {
  2705 |             await presentToFakeDetector(c.page, demoPayload(c));
  2706 |             await expectScanResult(c.page, 'server_error');
  2707 |             await expectScanLines(c.page, 'technique', ['Aucune porte affectée', 'Demandez à l’organisateur de vous attribuer une porte. Rien n’a été validé.']);
  2708 |         },
  2709 |     },
  2710 |     {
  2711 |         id: 'scanner-liste-invites', titre: 'Scanner — liste des invités : recherche par les 4 derniers chiffres (réponse imposée)', role: 'controleur', needsIds: true,
  2712 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: true,
  2713 |         stubResponses: [{ url: GUESTS_URL, method: 'POST', status: 200, body: GUEST_SEARCH_STUB }],
  2714 |         ready: async ({ page }) => startScanner(page),
  2715 |         actions: async ({ page }) => searchGuestList(page),
  2716 |     },
  2717 |     {
  2718 |         id: 'scanner-liste-invites-resultat', titre: 'Scanner — liste des invités : invité choisi, pièce d’identité à vérifier (rien n’est validé)', role: 'controleur', needsIds: true,
  2719 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: true,
  2720 |         stubResponses: [{ url: GUESTS_URL, method: 'POST', status: 200, body: GUEST_SEARCH_STUB }],
  2721 |         ready: async ({ page }) => startScanner(page),
  2722 |         actions: async ({ page }) => {
  2723 |             await searchGuestList(page);
  2724 |             await page.getByRole('button', { name: /^choisir/i }).click();
  2725 |             await expect(page.getByText('Vérifiez la pièce d’identité', { exact: true }), 'bandeau de vérification de l’identité (C.3.5)').toBeVisible();
  2726 |             const verified = page.getByRole('checkbox', { name: /^j.ai vérifié la pièce d.identité/i });
  2727 |             await expect(verified, 'case décochée à chaque personne (C.3.5)').not.toBeChecked();
  2728 |             // Jamais cliqué : la capture montre la confirmation, aucune entrée n'est validée
  2729 |             const validate = page.getByRole('button', { name: /^valider l.entrée d.une personne$/i });
  2730 |             await expect(validate, '« Valider » désactivé tant que la pièce n’est pas vérifiée (C.3.5)').toBeDisabled();
  2731 |             await revealCenter(verified);
  2732 |         },
```
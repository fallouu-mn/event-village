# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · anonyme >> accueil-dernieres-places — Explorer — badge « Dernières places » d’un événement presque complet
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: carte de « Nuit du slam de Kaolack » à l’accueil

expect(locator).toBeVisible() failed

Locator: locator('article').filter({ has: getByRole('heading', { name: 'Nuit du slam de Kaolack', exact: true }) }).first()
Expected: visible
Timeout: 30000ms
Error: element(s) not found

Call log:
  - carte de « Nuit du slam de Kaolack » à l’accueil locator('article').filter({ has: getByRole('heading', { name: 'Nuit du slam de Kaolack', exact: true }) }).first() with timeout 30000ms
  - waiting for locator('article').filter({ has: getByRole('heading', { name: 'Nuit du slam de Kaolack', exact: true }) }).first()

```

```yaml
- banner:
  - button "Ouvrir le menu"
  - link "Event Village, accueil":
    - /url: /
  - button "Rechercher"
  - button "Notifications"
  - link "Se connecter":
    - /url: /login
- main:
  - heading "Explorer les événements" [level=1]
  - region "Recherche et filtres":
    - text: Rechercher un événement
    - searchbox "Rechercher un événement"
    - button "Filtres"
    - group "Date et prix":
      - button "Quand ?"
    - group "Catégorie":
      - button "Toutes" [pressed]
      - button "Concerts & Musique"
      - button "Festivals"
      - button "Gastronomie & Tables"
      - button "Salles & Réceptions"
    - link "Prestataires":
      - /url: /explore/prestataires
  - region "Liste des événements":
    - heading "12 sur 30 événements" [level=2]
    - list:
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Soirée en cours 9d99384c"'
          - paragraph: Concerts & Musique
          - heading "Soirée en cours 9d99384c" [level=3]:
            - link "Soirée en cours 9d99384c":
              - /url: /events/4dad67d7-7091-4afc-b674-a97ad21c0cca
          - paragraph: Ce soir · 00:39
          - paragraph: Dakar
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Soirée en cours 3c2af69d"'
          - paragraph: Concerts & Musique
          - heading "Soirée en cours 3c2af69d" [level=3]:
            - link "Soirée en cours 3c2af69d":
              - /url: /events/e4b65f9d-4516-47d9-8e28-a183d8a658af
          - paragraph: Ce soir · 00:39
          - paragraph: Dakar
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Soirée en cours 492e5161"'
          - paragraph: Concerts & Musique
          - heading "Soirée en cours 492e5161" [level=3]:
            - link "Soirée en cours 492e5161":
              - /url: /events/089616e4-dcba-4b48-9421-bab2d437aefe
          - paragraph: Ce soir · 00:40
          - paragraph: Dakar
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Soirée en cours 8304cc20"'
          - paragraph: Concerts & Musique
          - heading "Soirée en cours 8304cc20" [level=3]:
            - link "Soirée en cours 8304cc20":
              - /url: /events/fbe24aef-e328-4326-9ee7-fb55c807952d
          - paragraph: Ce soir · 00:40
          - paragraph: Dakar
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Soirée en cours 093b0a8a"'
          - paragraph: Concerts & Musique
          - heading "Soirée en cours 093b0a8a" [level=3]:
            - link "Soirée en cours 093b0a8a":
              - /url: /events/d0a39ea8-6cc7-49e7-b173-b17da5e7bedc
          - paragraph: Ce soir · 00:41
          - paragraph: Dakar
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Soirée en cours 0acbac79"'
          - paragraph: Concerts & Musique
          - heading "Soirée en cours 0acbac79" [level=3]:
            - link "Soirée en cours 0acbac79":
              - /url: /events/1ab71ef0-f2f4-498e-b405-7f5db72b3c21
          - paragraph: Ce soir · 00:42
          - paragraph: Dakar
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Nuit du Sabar — édition d’automne"'
          - paragraph: Concerts & Musique
          - heading "Nuit du Sabar — édition d’automne" [level=3]:
            - link "Nuit du Sabar — édition d’automne":
              - /url: /events/76b4f2c5-29fd-4e6a-98d1-6113528a1b89
          - paragraph: Ce soir · 01:45
          - paragraph: Commence dans 25 min
          - paragraph: Dakar
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Nuit des tables 9f34bd"'
          - paragraph: Concerts & Musique
          - heading "Nuit des tables 9f34bd" [level=3]:
            - link "Nuit des tables 9f34bd":
              - /url: /events/18057068-c5c7-4dc5-b245-03d397cd9fc4
          - paragraph: Ce soir · 02:03
          - paragraph: Commence dans 43 min
          - paragraph: Dakar
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Concert des Lumières de Gorée"'
          - paragraph: Concerts & Musique
          - heading "Concert des Lumières de Gorée" [level=3]:
            - link "Concert des Lumières de Gorée":
              - /url: /events/61741334-d5da-4505-b7a7-8e05d62950ff
          - paragraph: Aujourd’hui · 21:00
          - paragraph: Commence dans 19 h 40 min
          - paragraph: Gorée
          - paragraph: Dès 6 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Combat de la barre A 4f3371"'
          - paragraph: Concerts & Musique
          - heading "Combat de la barre A 4f3371" [level=3]:
            - link "Combat de la barre A 4f3371":
              - /url: /events/73464237-d652-4000-b903-acd2d5298cd3
          - paragraph: Demain · 02:59
          - paragraph: Commence dans 1 j 1 h
          - paragraph: Dakar
          - paragraph: Dès 15 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Combat de la barre C 4f3371"'
          - paragraph: Concerts & Musique
          - heading "Combat de la barre C 4f3371" [level=3]:
            - link "Combat de la barre C 4f3371":
              - /url: /events/7f759525-0c3c-4654-8e7b-1d6da3eacdcf
          - paragraph: Demain · 02:59
          - paragraph: Commence dans 1 j 1 h
          - paragraph: Dakar
          - paragraph: Dès 15 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Combat de la barre B 4f3371"'
          - paragraph: Concerts & Musique
          - heading "Combat de la barre B 4f3371" [level=3]:
            - link "Combat de la barre B 4f3371":
              - /url: /events/ee2ba125-39c6-4905-b0d0-f6b5854efd22
          - paragraph: Demain · 02:59
          - paragraph: Commence dans 1 j 1 h
          - paragraph: Dakar
          - paragraph: Dès 15 000 F CFA
    - link "Voir plus d’événements":
      - /url: /explore?page=2
  - button "Carte"
- navigation "Navigation rapide":
  - link "Accueil":
    - /url: /
  - link "Explorer":
    - /url: /explore
  - link "Billets":
    - /url: /tickets
  - link "Favoris":
    - /url: /profile/favoris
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
  2714 |         async ({ page }) => expectScanLines(page, 'accepte', ['Accès autorisé', 'Zone : Carré VIP', 'Entré à 19:42, Porte VIP']),
  2715 |     ),
  2716 |     {
  2717 |         // 409 GATE_REQUIRED : incident technique (scan-client.ts, échec 'gate'), jamais un refus du billet
  2718 |         id: 'scanner-porte-absente', titre: 'Scanner — aucune porte affectée (incident technique, rien n’est validé)', role: 'controleur', needsIds: true,
  2719 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: 'barcode-detector', initStorage: SCANNER_STORAGE, slowTimers: SCANNER_TIMERS,
  2720 |         stubResponses: [{ url: SCAN_URL, method: 'POST', status: 409, body: { error: GATE_REQUIRED_MESSAGE, code: 'GATE_REQUIRED' } }],
  2721 |         allowFailures: [SCAN_URL],
  2722 |         ready: async ({ page }) => startScanner(page),
  2723 |         actions: async (c) => {
  2724 |             await presentToFakeDetector(c.page, demoPayload(c));
  2725 |             await expectScanResult(c.page, 'server_error');
  2726 |             await expectScanLines(c.page, 'technique', ['Aucune porte affectée', 'Demandez à l’organisateur de vous attribuer une porte. Rien n’a été validé.']);
  2727 |         },
  2728 |     },
  2729 |     {
  2730 |         id: 'scanner-liste-invites', titre: 'Scanner — liste des invités : recherche par les 4 derniers chiffres (réponse imposée)', role: 'controleur', needsIds: true,
  2731 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: true,
  2732 |         stubResponses: [{ url: GUESTS_URL, method: 'POST', status: 200, body: GUEST_SEARCH_STUB }],
  2733 |         ready: async ({ page }) => startScanner(page),
  2734 |         actions: async ({ page }) => searchGuestList(page),
  2735 |     },
  2736 |     {
  2737 |         id: 'scanner-liste-invites-resultat', titre: 'Scanner — liste des invités : invité choisi, pièce d’identité à vérifier (rien n’est validé)', role: 'controleur', needsIds: true,
  2738 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: true,
  2739 |         stubResponses: [{ url: GUESTS_URL, method: 'POST', status: 200, body: GUEST_SEARCH_STUB }],
  2740 |         ready: async ({ page }) => startScanner(page),
  2741 |         actions: async ({ page }) => {
  2742 |             await searchGuestList(page);
  2743 |             await page.getByRole('button', { name: /^choisir/i }).click();
  2744 |             await expect(page.getByText('Vérifiez la pièce d’identité', { exact: true }), 'bandeau de vérification de l’identité (C.3.5)').toBeVisible();
  2745 |             const verified = page.getByRole('checkbox', { name: /^j.ai vérifié la pièce d.identité/i });
  2746 |             await expect(verified, 'case décochée à chaque personne (C.3.5)').not.toBeChecked();
  2747 |             // Jamais cliqué : la capture montre la confirmation, aucune entrée n'est validée
  2748 |             const validate = page.getByRole('button', { name: /^valider l.entrée d.une personne$/i });
  2749 |             await expect(validate, '« Valider » désactivé tant que la pièce n’est pas vérifiée (C.3.5)').toBeDisabled();
  2750 |             await revealCenter(verified);
  2751 |         },
  2752 |     },
  2753 |     {
  2754 |         id: 'partenaire-zones', titre: 'Modifier l’événement — Contrôle à l’entrée : zones et portes (éditeur)', role: 'organisateur', needsIds: true,
  2755 |         path: zonesStepPath,
  2756 |         ready: async ({ page }) => { await revealCenter(await zonesEditorReady(page)); },
  2757 |     },
  2758 |     {
  2759 |         id: 'partenaire-equipe-portes', titre: 'Pilotage — Équipe : porte d’un contrôleur et droit de changer de porte', role: 'organisateur', needsIds: true,
  2760 |         path: zonesTeamPath,
  2761 |         ready: async ({ page }) => { await teamTabReady(page); },
  2762 |         // Finition 1 (E-14) : la porte se règle dans la fenêtre « Modifier » (un seul « Enregistrer ») ; la ligne en donne le
  2763 |         // résumé « Porte : Porte Nord · Entrée générale » (capture recalée, signalée au rapport)
  2764 |         actions: async ({ page }) => {
  2765 |             await expect(page.getByText('Porte : Porte Nord · Entrée générale').filter({ visible: true }).first(), 'résumé de la porte sur la ligne').toBeVisible({ timeout: 30_000 });
  2766 |             await page.getByRole('button', { name: /^modifier$/i }).filter({ visible: true }).first().click();
  2767 |             const dialog = page.getByRole('dialog');
  2768 |             const gate = dialog.getByLabel(/^porte$/i);
  2769 |             await expect(gate, 'champ « Porte » de la fenêtre « Modifier »').toBeVisible();
  2770 |             await expect(gate.locator('option:checked'), 'porte posée par la graine v4').toHaveText('Porte Nord · Entrée générale');
  2771 |             const canChange = dialog.getByRole('switch', { name: /^peut changer de porte/i });
  2772 |             await expect(canChange, 'interrupteur « Peut changer de porte », fermé dans la graine v4').toHaveAttribute('aria-checked', 'false');
  2773 |         },
  2774 |     },
  2775 |     {
  2776 |         id: 'partenaire-equipe-inviter', titre: 'Équipe — fenêtre « Inviter un contrôleur »', role: 'organisateur', needsIds: true,
  2777 |         path: () => '/partner/team',
  2778 |         ready: async ({ page }) => expectPageTitle(page),
  2779 |         actions: async ({ page }) => {
  2780 |             await page.getByRole('button', { name: /^inviter un contrôleur$/i }).click();
  2781 |             await expect(page.getByRole('dialog', { name: /^inviter un contrôleur$/i }), 'fenêtre d’invitation').toBeVisible();
  2782 |         },
  2783 |     },
  2784 |     {
  2785 |         id: 'partenaire-equipe-retirer', titre: 'Équipe — fenêtre « Retirer de l’équipe » (ce qui se passe, dit vrai)', role: 'organisateur', needsIds: true,
  2786 |         path: () => '/partner/team',
  2787 |         ready: async ({ page }) => expectPageTitle(page),
  2788 |         actions: async ({ page }) => {
  2789 |             await page.getByRole('button', { name: /^retirer de l’équipe$/i }).filter({ visible: true }).first().click();
  2790 |             await expect(page.getByRole('alertdialog').or(page.getByRole('dialog')).filter({ hasText: /de votre équipe\s\?/ }).first(), 'fenêtre de retrait').toBeVisible();
  2791 |         },
  2792 |     },
  2793 |     // ── Lot 9 ter : pilotage et stock (D.3.1) ───────────────────────────────
  2794 |     {
  2795 |         id: 'pilotage-entrees-zones', titre: 'Pilotage — Entrées par zone et par porte, alerte de refus', role: 'organisateur', needsIds: true,
  2796 |         path: (i) => `/partner/events/${seedEvent(i, 'zones').id}?tab=entrees`,
  2797 |         stubResponses: [{ url: ENTRIES_URL, method: 'GET', status: 200, body: ENTRIES_ZONES_STUB }],
  2798 |         ready: async ({ page }) => {
  2799 |             const alert = page.getByText('Beaucoup de refus à Porte Sud', { exact: true });
  2800 |             await expect(alert, 'alerte de refus de la porte Sud (D.1.4)').toBeVisible({ timeout: 30_000 });
  2801 |             await expect(page.getByRole('heading', { name: 'Par zone', exact: true })).toBeVisible();
  2802 |             await expect(page.getByRole('heading', { name: 'Validations par la liste des invités', exact: true })).toBeVisible();
  2803 |             await revealCenter(alert);
  2804 |         },
  2805 |     },
  2806 |     {
  2807 |         // Lot design 2c (nouvelle direction) : l'accueil ne montre que les mises en avant ; la carte de cet
  2808 |         // événement vit sur Explorer — la preuve du badge s'y prend (idem, article + badge).
  2809 |         id: 'accueil-dernieres-places', titre: 'Explorer — badge « Dernières places » d’un événement presque complet', role: 'anonyme', needsIds: true,
  2810 |         path: () => '/explore',
  2811 |         ready: async (c) => {
  2812 |             const { title } = seedEvent(c.ids, 'dernieresPlaces');
  2813 |             const card = c.page.locator('article').filter({ has: c.page.getByRole('heading', { name: title, exact: true }) }).first();
> 2814 |             await expect(card, `carte de « ${title} » à l’accueil`).toBeVisible({ timeout: 30_000 });
       |                                                                     ^ Error: carte de « Nuit du slam de Kaolack » à l’accueil
  2815 |             await expect(card.getByText('Dernières places', { exact: true }), 'badge de stock bas (D.2.4)').toBeVisible();
  2816 |             await revealCenter(card);
  2817 |         },
  2818 |     },
  2819 |     // ── Lot 9 ter : versements, retraits retardés, clôture, édition (A.2.6, B.6) ──
  2820 |     {
  2821 |         id: 'admin-versements-constater-non-verse', titre: 'Administration — versements à reprendre : boîte « Constater non versé » (référence, motif ; réponses imposées)',
  2822 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance',
  2823 |         stubResponses: CASHOUTS_STUBS,
  2824 |         ready: async ({ page }) => { await cashoutsReady(page); },
  2825 |         actions: async ({ page }) => {
  2826 |             // Ligne incertaine sans identifiant SamirPay : seule ligne où can_mark_not_sent est vrai (A.2.3)
  2827 |             const row = page.locator('tr, li, article').filter({ hasText: 'Festival Jazz sur le Fleuve' });
  2828 |             await row.getByRole('button', { name: /^constater non versé/i }).filter({ visible: true }).first().click();
  2829 |             const dialog = anyDialog(page, /^constater que ce versement n.est pas parti/i);
  2830 |             await expect(dialog).toBeVisible();
  2831 |             await expect(dialog.getByLabel(/^référence du support samirpay/i), 'référence du support, 100 caractères au plus (A.2.4)').toHaveAttribute('maxlength', '100');
  2832 |             await expect(dialog.getByLabel(/^motif/i).first(), 'motif obligatoire (A.2.4)').toBeVisible();
  2833 |             // Jamais confirmé : bouton désactivé tant que le motif et la référence manquent
  2834 |             await expect(dialog.getByRole('button', { name: /^constater non versé$/i }), 'confirmation désactivée sans motif ni référence (A.2.4)').toBeDisabled();
  2835 |         },
  2836 |     },
  2837 |     {
  2838 |         id: 'partenaire-finances-retrait-retarde', titre: 'Partenaire — finances : retrait retardé (badge « Retardé » ; réponse imposée)', role: 'organisateur', needsIds: true,
  2839 |         path: () => '/partner/finance',
  2840 |         stubResponse: { url: /\/api\/finance\/balance\?account=ORGANISATEUR$/, status: 200, body: delayedWithdrawalBalance('ORGANISATEUR') },
  2841 |         ready: async ({ page }) => delayedWithdrawalReady(page),
  2842 |     },
  2843 |     {
  2844 |         id: 'portefeuille-retrait-retarde', titre: 'Portefeuille du client : retrait retardé (badge « Retardé » ; réponse imposée)', role: 'client', needsIds: true,
  2845 |         path: () => '/wallet',
  2846 |         stubResponse: { url: /\/api\/finance\/balance\?account=PARRAINAGE$/, status: 200, body: delayedWithdrawalBalance('PARRAINAGE') },
  2847 |         ready: async ({ page }) => delayedWithdrawalReady(page),
  2848 |     },
  2849 |     {
  2850 |         id: 'admin-cloture-motif', titre: 'Administration — clôture d’un événement suspendu : champ « Motif de la clôture » (fiche imposée, rien n’est envoyé)',
  2851 |         allowFailures: [fakeEventPrefetch('00000000-0000-4000-8000-000000000931')],
  2852 |         role: 'fumee-superadmin', needsIds: true, path: (i) => `/admin/events/${ids(i).events.termine.id}`,
  2853 |         // Lot 11c-c (ajout signalé au rapport) : la fiche lit aussi les tables de l'événement ; événement imposé, inconnu de
  2854 |         // la base : sa lecture des tables est imposée elle aussi (aucune table, section absente)
  2855 |         stubResponses: [
  2856 |             { url: new RegExp(`/api/admin/events/${UUID}$`), method: 'GET', status: 200, body: CLOSING_SHEET },
  2857 |             { url: new RegExp(`/api/admin/events/${UUID}/tables$`), method: 'GET', status: 200, body: { success: true, ok: true, types: [], bookings: [] } },
  2858 |         ],
  2859 |         ready: async ({ page }) => { await expectHeading(page, /^festival des lumières de saint-louis$/i); },
  2860 |         actions: async ({ page }) => {
  2861 |             await page.getByRole('button', { name: /^clore l.événement$/i }).click();
  2862 |             const dialog = anyDialog(page);
  2863 |             await expect(dialog).toBeVisible();
  2864 |             await expect(dialog.getByLabel(/^motif de la clôture/i), 'libellé du motif à la clôture (0.9, B-D24)').toBeVisible();
  2865 |         },
  2866 |     },
  2867 |     {
  2868 |         id: 'edition-quitter-sans-enregistrer', titre: 'Édition d’un événement — quitter sans enregistrer (fenêtre de confirmation)', role: 'organisateur', needsIds: true,
  2869 |         path: (i) => `/partner/events/${ids(i).events.publie.id}/edit`,
  2870 |         actions: async ({ page }) => {
  2871 |             await openTicketingStep(page);
  2872 |             const quantity = page.getByLabel(/^quantité mise en vente/i).first();
  2873 |             await expect(quantity, 'quantité d’une catégorie modifiable').toBeEditable();
  2874 |             const current = Number(await quantity.inputValue());
  2875 |             if (!Number.isInteger(current)) throw new Error(`[e2e] quantité mise en vente illisible : « ${await quantity.inputValue()} »`);
  2876 |             await quantity.fill(String(current + 1)); // jamais enregistrée
  2877 |             await page.getByRole('link', { name: /^retour à mes événements$/i }).click();
  2878 |             const dialog = anyDialog(page, /^quitter sans enregistrer/i);
  2879 |             await expect(dialog, 'garde avant de quitter avec des modifications (R93)').toBeVisible();
  2880 |             await expect(dialog.getByRole('button', { name: /^rester sur la page$/i })).toBeVisible();
  2881 |         },
  2882 |     },
  2883 |     // ── Lot 10b : salles de fête (graine v5 ; `services` : interrupteurs ouverts le temps de la capture) ──
  2884 |     {
  2885 |         id: 'salles-catalogue', titre: 'Salles de fête — catalogue (salle validée de la démonstration)', role: 'client', needsIds: true, services: true,
  2886 |         path: () => '/halls',
  2887 |         ready: async ({ page, ids: i }) => {
  2888 |             await expectHeading(page, /^salles de fête$/i);
  2889 |             const name = demoHall(i, 'validee').name;
  2890 |             await expect(page.getByRole('heading', { level: 3, name, exact: true }), `salle « ${name} » au catalogue`).toBeVisible();
  2891 |         },
  2892 |     },
  2893 |     {
  2894 |         id: 'salles-fiche', titre: 'Fiche d’une salle validée (photo, équipements, conditions, disponibilités)', role: 'client', needsIds: true, services: true,
  2895 |         path: (i) => `/halls/${demoHall(i, 'validee').id}`,
  2896 |         ready: async ({ page, ids: i }) => hallHeading(page, demoHall(i, 'validee').name),
  2897 |     },
  2898 |     {
  2899 |         id: 'salles-mes-reservations', titre: 'Mes réservations de salle — à venir (réservation en attente de paiement)', role: 'client', needsIds: true, services: true,
  2900 |         path: () => '/halls/reservations',
  2901 |         ready: async ({ page, ids: i }) => {
  2902 |             await expectHeading(page, /^mes réservations$/i);
  2903 |             await expect(page.getByRole('tab', { name: /^à venir/i })).toHaveAttribute('aria-selected', 'true');
  2904 |             const name = demoHall(i, 'validee').name;
  2905 |             await expect(page.getByRole('heading', { level: 3, name, exact: true }), `réservation de « ${name} »`).toBeVisible();
  2906 |         },
  2907 |     },
  2908 |     {
  2909 |         id: 'salles-ma-reservation', titre: 'Ma réservation de salle (en attente de paiement de l’acompte)', role: 'client', needsIds: true, services: true,
  2910 |         path: (i) => `/halls/reservations/${ids(i).halls.reservation.id}`,
  2911 |         ready: async ({ page, ids: i }) => hallHeading(page, demoHall(i, 'validee').name),
  2912 |     },
  2913 |     {
  2914 |         id: 'salles-partenaire-liste', titre: 'Partenaire — mes salles (validée, en attente, refusée avec son motif)', role: 'organisateur', needsIds: true, services: true,
```
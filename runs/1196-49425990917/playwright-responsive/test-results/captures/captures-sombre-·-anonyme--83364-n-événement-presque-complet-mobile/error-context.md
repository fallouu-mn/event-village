# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · anonyme >> accueil-dernieres-places — Accueil — badge « Dernières places » d’un événement presque complet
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
  - 'button "Ville : Sénégal"'
  - 'button "Ville : Sénégal"'
  - button "Rechercher"
  - button "Notifications"
  - link "Se connecter":
    - /url: /login
- main:
  - navigation "Portes d’entrée":
    - list:
      - listitem:
        - link "Événements Concerts, festivals, soirées":
          - /url: /explore
  - region "Catégories":
    - heading "Catégories" [level=2]
    - list:
      - listitem:
        - link "Concerts & Musique 24 sorties":
          - /url: /explore?categorie=CONCERT
      - listitem:
        - link "Festivals 3 sorties":
          - /url: /explore?categorie=FESTIVAL
      - listitem:
        - link "Gastronomie & Tables 1 sortie":
          - /url: /explore?categorie=FOOD
      - listitem:
        - link "Salles & Réceptions 2 sorties":
          - /url: /explore?categorie=SALLE
  - link "Tout explorer":
    - /url: /explore
  - region "Comment ça marche":
    - heading "Comment ça marche" [level=2]
    - list:
      - listitem:
        - paragraph: "Étape 1 : Choisissez votre événement et vos billets"
      - listitem:
        - paragraph: "Étape 2 : Payez par Wave ou Orange Money"
      - listitem:
        - paragraph: "Étape 3 : Présentez votre QR à l’entrée (dans Mes billets)"
  - region "Vous organisez un événement ?":
    - paragraph: Organisateurs
    - heading "Vous organisez un événement ?" [level=2]
    - paragraph: Vendez vos billets avec Event Village.
    - list:
      - listitem: "Publiez vos événements : notre équipe les vérifie avant leur mise en ligne"
      - listitem: Vendez en ligne et au guichet, contrôlez les entrées avec votre équipe
      - listitem: Retirez vos recettes sur Wave ou Orange Money dès qu’elles sont disponibles
    - link "Vendre mes billets":
      - /url: /partner/register
  - region "Parrainez vos amis":
    - heading "Parrainez vos amis" [level=2]
    - paragraph:
      - text: "Partagez votre lien : vous recevez"
      - strong: 5 %
      - text: de ce que gagne Event Village sur chaque achat en ligne de vos filleuls, pendant
      - strong: 12 mois
      - text: ", et"
      - strong: 2 %
      - text: sur ceux des personnes qu’ils invitent.
    - link "Obtenir mon lien":
      - /url: /wallet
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
  2711 |             zone: ZONE_CARRE_VIP, gate: GATE_ACCES_CARRE,
  2712 |         }),
  2713 |         async ({ page }) => expectScanLines(page, 'accepte', ['Accès autorisé', 'Zone : Carré VIP', 'Entré à 19:42, Porte VIP']),
  2714 |     ),
  2715 |     {
  2716 |         // 409 GATE_REQUIRED : incident technique (scan-client.ts, échec 'gate'), jamais un refus du billet
  2717 |         id: 'scanner-porte-absente', titre: 'Scanner — aucune porte affectée (incident technique, rien n’est validé)', role: 'controleur', needsIds: true,
  2718 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: 'barcode-detector', initStorage: SCANNER_STORAGE, slowTimers: SCANNER_TIMERS,
  2719 |         stubResponses: [{ url: SCAN_URL, method: 'POST', status: 409, body: { error: GATE_REQUIRED_MESSAGE, code: 'GATE_REQUIRED' } }],
  2720 |         allowFailures: [SCAN_URL],
  2721 |         ready: async ({ page }) => startScanner(page),
  2722 |         actions: async (c) => {
  2723 |             await presentToFakeDetector(c.page, demoPayload(c));
  2724 |             await expectScanResult(c.page, 'server_error');
  2725 |             await expectScanLines(c.page, 'technique', ['Aucune porte affectée', 'Demandez à l’organisateur de vous attribuer une porte. Rien n’a été validé.']);
  2726 |         },
  2727 |     },
  2728 |     {
  2729 |         id: 'scanner-liste-invites', titre: 'Scanner — liste des invités : recherche par les 4 derniers chiffres (réponse imposée)', role: 'controleur', needsIds: true,
  2730 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: true,
  2731 |         stubResponses: [{ url: GUESTS_URL, method: 'POST', status: 200, body: GUEST_SEARCH_STUB }],
  2732 |         ready: async ({ page }) => startScanner(page),
  2733 |         actions: async ({ page }) => searchGuestList(page),
  2734 |     },
  2735 |     {
  2736 |         id: 'scanner-liste-invites-resultat', titre: 'Scanner — liste des invités : invité choisi, pièce d’identité à vérifier (rien n’est validé)', role: 'controleur', needsIds: true,
  2737 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: true,
  2738 |         stubResponses: [{ url: GUESTS_URL, method: 'POST', status: 200, body: GUEST_SEARCH_STUB }],
  2739 |         ready: async ({ page }) => startScanner(page),
  2740 |         actions: async ({ page }) => {
  2741 |             await searchGuestList(page);
  2742 |             await page.getByRole('button', { name: /^choisir/i }).click();
  2743 |             await expect(page.getByText('Vérifiez la pièce d’identité', { exact: true }), 'bandeau de vérification de l’identité (C.3.5)').toBeVisible();
  2744 |             const verified = page.getByRole('checkbox', { name: /^j.ai vérifié la pièce d.identité/i });
  2745 |             await expect(verified, 'case décochée à chaque personne (C.3.5)').not.toBeChecked();
  2746 |             // Jamais cliqué : la capture montre la confirmation, aucune entrée n'est validée
  2747 |             const validate = page.getByRole('button', { name: /^valider l.entrée d.une personne$/i });
  2748 |             await expect(validate, '« Valider » désactivé tant que la pièce n’est pas vérifiée (C.3.5)').toBeDisabled();
  2749 |             await revealCenter(verified);
  2750 |         },
  2751 |     },
  2752 |     {
  2753 |         id: 'partenaire-zones', titre: 'Modifier l’événement — Contrôle à l’entrée : zones et portes (éditeur)', role: 'organisateur', needsIds: true,
  2754 |         path: zonesStepPath,
  2755 |         ready: async ({ page }) => { await revealCenter(await zonesEditorReady(page)); },
  2756 |     },
  2757 |     {
  2758 |         id: 'partenaire-equipe-portes', titre: 'Pilotage — Équipe : porte d’un contrôleur et droit de changer de porte', role: 'organisateur', needsIds: true,
  2759 |         path: zonesTeamPath,
  2760 |         ready: async ({ page }) => { await teamTabReady(page); },
  2761 |         // Finition 1 (E-14) : la porte se règle dans la fenêtre « Modifier » (un seul « Enregistrer ») ; la ligne en donne le
  2762 |         // résumé « Porte : Porte Nord · Entrée générale » (capture recalée, signalée au rapport)
  2763 |         actions: async ({ page }) => {
  2764 |             await expect(page.getByText('Porte : Porte Nord · Entrée générale').filter({ visible: true }).first(), 'résumé de la porte sur la ligne').toBeVisible({ timeout: 30_000 });
  2765 |             await page.getByRole('button', { name: /^modifier$/i }).filter({ visible: true }).first().click();
  2766 |             const dialog = page.getByRole('dialog');
  2767 |             const gate = dialog.getByLabel(/^porte$/i);
  2768 |             await expect(gate, 'champ « Porte » de la fenêtre « Modifier »').toBeVisible();
  2769 |             await expect(gate.locator('option:checked'), 'porte posée par la graine v4').toHaveText('Porte Nord · Entrée générale');
  2770 |             const canChange = dialog.getByRole('switch', { name: /^peut changer de porte/i });
  2771 |             await expect(canChange, 'interrupteur « Peut changer de porte », fermé dans la graine v4').toHaveAttribute('aria-checked', 'false');
  2772 |         },
  2773 |     },
  2774 |     {
  2775 |         id: 'partenaire-equipe-inviter', titre: 'Équipe — fenêtre « Inviter un contrôleur »', role: 'organisateur', needsIds: true,
  2776 |         path: () => '/partner/team',
  2777 |         ready: async ({ page }) => expectPageTitle(page),
  2778 |         actions: async ({ page }) => {
  2779 |             await page.getByRole('button', { name: /^inviter un contrôleur$/i }).click();
  2780 |             await expect(page.getByRole('dialog', { name: /^inviter un contrôleur$/i }), 'fenêtre d’invitation').toBeVisible();
  2781 |         },
  2782 |     },
  2783 |     {
  2784 |         id: 'partenaire-equipe-retirer', titre: 'Équipe — fenêtre « Retirer de l’équipe » (ce qui se passe, dit vrai)', role: 'organisateur', needsIds: true,
  2785 |         path: () => '/partner/team',
  2786 |         ready: async ({ page }) => expectPageTitle(page),
  2787 |         actions: async ({ page }) => {
  2788 |             await page.getByRole('button', { name: /^retirer de l’équipe$/i }).filter({ visible: true }).first().click();
  2789 |             await expect(page.getByRole('alertdialog').or(page.getByRole('dialog')).filter({ hasText: /de votre équipe\s\?/ }).first(), 'fenêtre de retrait').toBeVisible();
  2790 |         },
  2791 |     },
  2792 |     // ── Lot 9 ter : pilotage et stock (D.3.1) ───────────────────────────────
  2793 |     {
  2794 |         id: 'pilotage-entrees-zones', titre: 'Pilotage — Entrées par zone et par porte, alerte de refus', role: 'organisateur', needsIds: true,
  2795 |         path: (i) => `/partner/events/${seedEvent(i, 'zones').id}?tab=entrees`,
  2796 |         stubResponses: [{ url: ENTRIES_URL, method: 'GET', status: 200, body: ENTRIES_ZONES_STUB }],
  2797 |         ready: async ({ page }) => {
  2798 |             const alert = page.getByText('Beaucoup de refus à Porte Sud', { exact: true });
  2799 |             await expect(alert, 'alerte de refus de la porte Sud (D.1.4)').toBeVisible({ timeout: 30_000 });
  2800 |             await expect(page.getByRole('heading', { name: 'Par zone', exact: true })).toBeVisible();
  2801 |             await expect(page.getByRole('heading', { name: 'Validations par la liste des invités', exact: true })).toBeVisible();
  2802 |             await revealCenter(alert);
  2803 |         },
  2804 |     },
  2805 |     {
  2806 |         id: 'accueil-dernieres-places', titre: 'Accueil — badge « Dernières places » d’un événement presque complet', role: 'anonyme', needsIds: true,
  2807 |         path: () => '/',
  2808 |         ready: async (c) => {
  2809 |             const { title } = seedEvent(c.ids, 'dernieresPlaces');
  2810 |             const card = c.page.locator('article').filter({ has: c.page.getByRole('heading', { name: title, exact: true }) }).first();
> 2811 |             await expect(card, `carte de « ${title} » à l’accueil`).toBeVisible({ timeout: 30_000 });
       |                                                                     ^ Error: carte de « Nuit du slam de Kaolack » à l’accueil
  2812 |             await expect(card.getByText('Dernières places', { exact: true }), 'badge de stock bas (D.2.4)').toBeVisible();
  2813 |             await revealCenter(card);
  2814 |         },
  2815 |     },
  2816 |     // ── Lot 9 ter : versements, retraits retardés, clôture, édition (A.2.6, B.6) ──
  2817 |     {
  2818 |         id: 'admin-versements-constater-non-verse', titre: 'Administration — versements à reprendre : boîte « Constater non versé » (référence, motif ; réponses imposées)',
  2819 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance',
  2820 |         stubResponses: CASHOUTS_STUBS,
  2821 |         ready: async ({ page }) => { await cashoutsReady(page); },
  2822 |         actions: async ({ page }) => {
  2823 |             // Ligne incertaine sans identifiant SamirPay : seule ligne où can_mark_not_sent est vrai (A.2.3)
  2824 |             const row = page.locator('tr, li, article').filter({ hasText: 'Festival Jazz sur le Fleuve' });
  2825 |             await row.getByRole('button', { name: /^constater non versé/i }).filter({ visible: true }).first().click();
  2826 |             const dialog = anyDialog(page, /^constater que ce versement n.est pas parti/i);
  2827 |             await expect(dialog).toBeVisible();
  2828 |             await expect(dialog.getByLabel(/^référence du support samirpay/i), 'référence du support, 100 caractères au plus (A.2.4)').toHaveAttribute('maxlength', '100');
  2829 |             await expect(dialog.getByLabel(/^motif/i).first(), 'motif obligatoire (A.2.4)').toBeVisible();
  2830 |             // Jamais confirmé : bouton désactivé tant que le motif et la référence manquent
  2831 |             await expect(dialog.getByRole('button', { name: /^constater non versé$/i }), 'confirmation désactivée sans motif ni référence (A.2.4)').toBeDisabled();
  2832 |         },
  2833 |     },
  2834 |     {
  2835 |         id: 'partenaire-finances-retrait-retarde', titre: 'Partenaire — finances : retrait retardé (badge « Retardé » ; réponse imposée)', role: 'organisateur', needsIds: true,
  2836 |         path: () => '/partner/finance',
  2837 |         stubResponse: { url: /\/api\/finance\/balance\?account=ORGANISATEUR$/, status: 200, body: delayedWithdrawalBalance('ORGANISATEUR') },
  2838 |         ready: async ({ page }) => delayedWithdrawalReady(page),
  2839 |     },
  2840 |     {
  2841 |         id: 'portefeuille-retrait-retarde', titre: 'Portefeuille du client : retrait retardé (badge « Retardé » ; réponse imposée)', role: 'client', needsIds: true,
  2842 |         path: () => '/wallet',
  2843 |         stubResponse: { url: /\/api\/finance\/balance\?account=PARRAINAGE$/, status: 200, body: delayedWithdrawalBalance('PARRAINAGE') },
  2844 |         ready: async ({ page }) => delayedWithdrawalReady(page),
  2845 |     },
  2846 |     {
  2847 |         id: 'admin-cloture-motif', titre: 'Administration — clôture d’un événement suspendu : champ « Motif de la clôture » (fiche imposée, rien n’est envoyé)',
  2848 |         allowFailures: [fakeEventPrefetch('00000000-0000-4000-8000-000000000931')],
  2849 |         role: 'fumee-superadmin', needsIds: true, path: (i) => `/admin/events/${ids(i).events.termine.id}`,
  2850 |         // Lot 11c-c (ajout signalé au rapport) : la fiche lit aussi les tables de l'événement ; événement imposé, inconnu de
  2851 |         // la base : sa lecture des tables est imposée elle aussi (aucune table, section absente)
  2852 |         stubResponses: [
  2853 |             { url: new RegExp(`/api/admin/events/${UUID}$`), method: 'GET', status: 200, body: CLOSING_SHEET },
  2854 |             { url: new RegExp(`/api/admin/events/${UUID}/tables$`), method: 'GET', status: 200, body: { success: true, ok: true, types: [], bookings: [] } },
  2855 |         ],
  2856 |         ready: async ({ page }) => { await expectHeading(page, /^festival des lumières de saint-louis$/i); },
  2857 |         actions: async ({ page }) => {
  2858 |             await page.getByRole('button', { name: /^clore l.événement$/i }).click();
  2859 |             const dialog = anyDialog(page);
  2860 |             await expect(dialog).toBeVisible();
  2861 |             await expect(dialog.getByLabel(/^motif de la clôture/i), 'libellé du motif à la clôture (0.9, B-D24)').toBeVisible();
  2862 |         },
  2863 |     },
  2864 |     {
  2865 |         id: 'edition-quitter-sans-enregistrer', titre: 'Édition d’un événement — quitter sans enregistrer (fenêtre de confirmation)', role: 'organisateur', needsIds: true,
  2866 |         path: (i) => `/partner/events/${ids(i).events.publie.id}/edit`,
  2867 |         actions: async ({ page }) => {
  2868 |             await openTicketingStep(page);
  2869 |             const quantity = page.getByLabel(/^quantité mise en vente/i).first();
  2870 |             await expect(quantity, 'quantité d’une catégorie modifiable').toBeEditable();
  2871 |             const current = Number(await quantity.inputValue());
  2872 |             if (!Number.isInteger(current)) throw new Error(`[e2e] quantité mise en vente illisible : « ${await quantity.inputValue()} »`);
  2873 |             await quantity.fill(String(current + 1)); // jamais enregistrée
  2874 |             await page.getByRole('link', { name: /^retour à mes événements$/i }).click();
  2875 |             const dialog = anyDialog(page, /^quitter sans enregistrer/i);
  2876 |             await expect(dialog, 'garde avant de quitter avec des modifications (R93)').toBeVisible();
  2877 |             await expect(dialog.getByRole('button', { name: /^rester sur la page$/i })).toBeVisible();
  2878 |         },
  2879 |     },
  2880 |     // ── Lot 10b : salles de fête (graine v5 ; `services` : interrupteurs ouverts le temps de la capture) ──
  2881 |     {
  2882 |         id: 'salles-catalogue', titre: 'Salles de fête — catalogue (salle validée de la démonstration)', role: 'client', needsIds: true, services: true,
  2883 |         path: () => '/halls',
  2884 |         ready: async ({ page, ids: i }) => {
  2885 |             await expectHeading(page, /^salles de fête$/i);
  2886 |             const name = demoHall(i, 'validee').name;
  2887 |             await expect(page.getByRole('heading', { level: 3, name, exact: true }), `salle « ${name} » au catalogue`).toBeVisible();
  2888 |         },
  2889 |     },
  2890 |     {
  2891 |         id: 'salles-fiche', titre: 'Fiche d’une salle validée (photo, équipements, conditions, disponibilités)', role: 'client', needsIds: true, services: true,
  2892 |         path: (i) => `/halls/${demoHall(i, 'validee').id}`,
  2893 |         ready: async ({ page, ids: i }) => hallHeading(page, demoHall(i, 'validee').name),
  2894 |     },
  2895 |     {
  2896 |         id: 'salles-mes-reservations', titre: 'Mes réservations de salle — à venir (réservation en attente de paiement)', role: 'client', needsIds: true, services: true,
  2897 |         path: () => '/halls/reservations',
  2898 |         ready: async ({ page, ids: i }) => {
  2899 |             await expectHeading(page, /^mes réservations$/i);
  2900 |             await expect(page.getByRole('tab', { name: /^à venir/i })).toHaveAttribute('aria-selected', 'true');
  2901 |             const name = demoHall(i, 'validee').name;
  2902 |             await expect(page.getByRole('heading', { level: 3, name, exact: true }), `réservation de « ${name} »`).toBeVisible();
  2903 |         },
  2904 |     },
  2905 |     {
  2906 |         id: 'salles-ma-reservation', titre: 'Ma réservation de salle (en attente de paiement de l’acompte)', role: 'client', needsIds: true, services: true,
  2907 |         path: (i) => `/halls/reservations/${ids(i).halls.reservation.id}`,
  2908 |         ready: async ({ page, ids: i }) => hallHeading(page, demoHall(i, 'validee').name),
  2909 |     },
  2910 |     {
  2911 |         id: 'salles-partenaire-liste', titre: 'Partenaire — mes salles (validée, en attente, refusée avec son motif)', role: 'organisateur', needsIds: true, services: true,
```
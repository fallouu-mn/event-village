# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · anonyme >> accueil-dernieres-places — Explorer — badge « Dernières places » d’un événement presque complet
- Location: e2e/captures.spec.ts:203:9

# Error details

```
TimeoutError: locator.scrollIntoViewIfNeeded: Timeout 30000ms exceeded.
Call log:
  - waiting for locator('article').filter({ has: getByRole('heading', { name: 'Nuit du slam de Kaolack', exact: true }) }).first()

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
        - generic [ref=e13]:
          - button "Rechercher" [ref=e14] [cursor=pointer]
          - button "Notifications" [ref=e19] [cursor=pointer]
          - link "Se connecter" [ref=e23] [cursor=pointer]:
            - /url: /login
      - main [ref=e27]:
        - generic [ref=e29]:
          - heading "Explorer les événements" [level=1] [ref=e30]
          - region "Recherche et filtres" [ref=e31]:
            - generic [ref=e32]:
              - generic [ref=e34]:
                - generic [ref=e35]: Rechercher un événement
                - searchbox "Rechercher un événement" [ref=e37]
              - button "Filtres" [ref=e38] [cursor=pointer]
            - generic [ref=e42]:
              - group "Date et prix" [ref=e43]:
                - button "Quand ?" [ref=e44] [cursor=pointer]
              - group "Catégorie" [ref=e47]:
                - button "Toutes" [pressed] [ref=e48] [cursor=pointer]
                - button "Concerts & Musique" [ref=e51] [cursor=pointer]
                - button "Festivals" [ref=e52] [cursor=pointer]
                - button "Gastronomie & Tables" [ref=e53] [cursor=pointer]
                - button "Salles & Réceptions" [ref=e54] [cursor=pointer]
              - link "Prestataires" [ref=e55] [cursor=pointer]:
                - /url: /explore/prestataires
          - region "Liste des événements" [ref=e61]:
            - heading "12 sur 30 événements" [level=2] [ref=e63]
            - list [ref=e64]:
              - listitem [ref=e65]:
                - article [ref=e66]:
                  - generic [ref=e67]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours c19e9267" [ref=e68] [cursor=pointer]'
                  - generic [ref=e71]:
                    - paragraph [ref=e72]: Concerts & Musique
                    - heading [level=3] [ref=e73]:
                      - link "Soirée en cours c19e9267" [ref=e74] [cursor=pointer]:
                        - /url: /events/aff96ab7-c8f0-43f5-b609-98eb85369993
                    - paragraph [ref=e75]:
                      - generic [ref=e78]: Ce soir · 01:25
                    - paragraph [ref=e79]: Dakar
                    - paragraph [ref=e80]:
                      - generic [ref=e81]:
                        - generic [ref=e82]: Dès
                        - generic [ref=e83]: 5 000 F CFA
              - listitem [ref=e84]:
                - article [ref=e85]:
                  - generic [ref=e86]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours 0af69576" [ref=e87] [cursor=pointer]'
                  - generic [ref=e90]:
                    - paragraph [ref=e91]: Concerts & Musique
                    - heading [level=3] [ref=e92]:
                      - link "Soirée en cours 0af69576" [ref=e93] [cursor=pointer]:
                        - /url: /events/de6f3102-411f-4823-a888-61c6a40068b3
                    - paragraph [ref=e94]:
                      - generic [ref=e97]: Ce soir · 01:25
                    - paragraph [ref=e98]: Dakar
                    - paragraph [ref=e99]:
                      - generic [ref=e100]:
                        - generic [ref=e101]: Dès
                        - generic [ref=e102]: 5 000 F CFA
              - listitem [ref=e103]:
                - article [ref=e104]:
                  - generic [ref=e105]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours d26aea1d" [ref=e106] [cursor=pointer]'
                  - generic [ref=e109]:
                    - paragraph [ref=e110]: Concerts & Musique
                    - heading [level=3] [ref=e111]:
                      - link "Soirée en cours d26aea1d" [ref=e112] [cursor=pointer]:
                        - /url: /events/ec72a988-cf45-4267-b6cf-dc0cb9177bb9
                    - paragraph [ref=e113]:
                      - generic [ref=e116]: Ce soir · 01:25
                    - paragraph [ref=e117]: Dakar
                    - paragraph [ref=e118]:
                      - generic [ref=e119]:
                        - generic [ref=e120]: Dès
                        - generic [ref=e121]: 5 000 F CFA
              - listitem [ref=e122]:
                - article [ref=e123]:
                  - generic [ref=e124]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours a5c5cb23" [ref=e125] [cursor=pointer]'
                  - generic [ref=e128]:
                    - paragraph [ref=e129]: Concerts & Musique
                    - heading [level=3] [ref=e130]:
                      - link "Soirée en cours a5c5cb23" [ref=e131] [cursor=pointer]:
                        - /url: /events/5b427801-4848-439c-a0f9-26628e76c724
                    - paragraph [ref=e132]:
                      - generic [ref=e135]: Ce soir · 01:26
                    - paragraph [ref=e136]: Dakar
                    - paragraph [ref=e137]:
                      - generic [ref=e138]:
                        - generic [ref=e139]: Dès
                        - generic [ref=e140]: 5 000 F CFA
              - listitem [ref=e141]:
                - article [ref=e142]:
                  - generic [ref=e143]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours b40f07ca" [ref=e144] [cursor=pointer]'
                  - generic [ref=e147]:
                    - paragraph [ref=e148]: Concerts & Musique
                    - heading [level=3] [ref=e149]:
                      - link "Soirée en cours b40f07ca" [ref=e150] [cursor=pointer]:
                        - /url: /events/1b28d307-d15d-4c3b-807a-9752c691b84b
                    - paragraph [ref=e151]:
                      - generic [ref=e154]: Ce soir · 01:27
                    - paragraph [ref=e155]: Dakar
                    - paragraph [ref=e156]:
                      - generic [ref=e157]:
                        - generic [ref=e158]: Dès
                        - generic [ref=e159]: 5 000 F CFA
              - listitem [ref=e160]:
                - article [ref=e161]:
                  - generic [ref=e162]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours c3ebaef2" [ref=e163] [cursor=pointer]'
                  - generic [ref=e166]:
                    - paragraph [ref=e167]: Concerts & Musique
                    - heading [level=3] [ref=e168]:
                      - link "Soirée en cours c3ebaef2" [ref=e169] [cursor=pointer]:
                        - /url: /events/2f1ce451-3ea7-4484-a155-7679c22deb11
                    - paragraph [ref=e170]:
                      - generic [ref=e173]: Ce soir · 01:28
                    - paragraph [ref=e174]: Dakar
                    - paragraph [ref=e175]:
                      - generic [ref=e176]:
                        - generic [ref=e177]: Dès
                        - generic [ref=e178]: 5 000 F CFA
              - listitem [ref=e179]:
                - article [ref=e180]:
                  - generic [ref=e181]:
                    - generic: En cours
                    - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=e182] [cursor=pointer]'
                  - generic [ref=e185]:
                    - paragraph [ref=e186]: Concerts & Musique
                    - heading [level=3] [ref=e187]:
                      - link "Nuit du Sabar — édition d’automne" [ref=e188] [cursor=pointer]:
                        - /url: /events/8477f0c8-1302-41c0-b731-0b23c344727e
                    - paragraph [ref=e189]:
                      - generic [ref=e192]: Ce soir · 02:30
                    - paragraph [ref=e193]: Commence dans 26 min
                    - paragraph [ref=e194]: Dakar
                    - paragraph [ref=e195]:
                      - generic [ref=e196]:
                        - generic [ref=e197]: Dès
                        - generic [ref=e198]: 5 000 F CFA
              - listitem [ref=e199]:
                - article [ref=e200]:
                  - generic [ref=e201]:
                    - generic: En cours
                    - 'button "Mettre en favori : Nuit des tables e8d636" [ref=e202] [cursor=pointer]'
                  - generic [ref=e205]:
                    - paragraph [ref=e206]: Concerts & Musique
                    - heading [level=3] [ref=e207]:
                      - link "Nuit des tables e8d636" [ref=e208] [cursor=pointer]:
                        - /url: /events/96fe0489-39d1-4d60-8500-79d92211784c
                    - paragraph [ref=e209]:
                      - generic [ref=e212]: Ce soir · 02:49
                    - paragraph [ref=e213]: Commence dans 45 min
                    - paragraph [ref=e214]: Dakar
                    - paragraph [ref=e215]:
                      - generic [ref=e216]:
                        - generic [ref=e217]: Dès
                        - generic [ref=e218]: 5 000 F CFA
              - listitem [ref=e219]:
                - article [ref=e220]:
                  - generic [ref=e221]:
                    - generic: En cours
                    - 'button "Mettre en favori : Concert des Lumières de Gorée" [ref=e222] [cursor=pointer]'
                  - generic [ref=e225]:
                    - paragraph [ref=e226]: Concerts & Musique
                    - heading [level=3] [ref=e227]:
                      - link "Concert des Lumières de Gorée" [ref=e228] [cursor=pointer]:
                        - /url: /events/4f0b4f6b-05ad-420c-8b18-383bb4881ed4
                    - paragraph [ref=e229]:
                      - generic [ref=e232]: Aujourd’hui · 21:45
                    - paragraph [ref=e233]: Commence dans 19 h 41 min
                    - paragraph [ref=e234]: Gorée
                    - paragraph [ref=e235]:
                      - generic [ref=e236]:
                        - generic [ref=e237]: Dès
                        - generic [ref=e238]: 6 000 F CFA
              - listitem [ref=e239]:
                - article [ref=e240]:
                  - generic [ref=e241]:
                    - generic: En cours
                    - 'button "Mettre en favori : Combat de la barre B 7f9ab4" [ref=e242] [cursor=pointer]'
                  - generic [ref=e245]:
                    - paragraph [ref=e246]: Concerts & Musique
                    - heading [level=3] [ref=e247]:
                      - link "Combat de la barre B 7f9ab4" [ref=e248] [cursor=pointer]:
                        - /url: /events/3a2f3237-b41b-4a9d-8c2b-600947f2f062
                    - paragraph [ref=e249]:
                      - generic [ref=e252]: Demain · 03:45
                    - paragraph [ref=e253]: Commence dans 1 j 1 h
                    - paragraph [ref=e254]: Dakar
                    - paragraph [ref=e255]:
                      - generic [ref=e256]:
                        - generic [ref=e257]: Dès
                        - generic [ref=e258]: 15 000 F CFA
              - listitem [ref=e259]:
                - article [ref=e260]:
                  - generic [ref=e261]:
                    - generic: En cours
                    - 'button "Mettre en favori : Combat de la barre C 7f9ab4" [ref=e262] [cursor=pointer]'
                  - generic [ref=e265]:
                    - paragraph [ref=e266]: Concerts & Musique
                    - heading [level=3] [ref=e267]:
                      - link "Combat de la barre C 7f9ab4" [ref=e268] [cursor=pointer]:
                        - /url: /events/ae2db3eb-bf5a-498f-a5aa-f354b766f30c
                    - paragraph [ref=e269]:
                      - generic [ref=e272]: Demain · 03:45
                    - paragraph [ref=e273]: Commence dans 1 j 1 h
                    - paragraph [ref=e274]: Dakar
                    - paragraph [ref=e275]:
                      - generic [ref=e276]:
                        - generic [ref=e277]: Dès
                        - generic [ref=e278]: 15 000 F CFA
              - listitem [ref=e279]:
                - article [ref=e280]:
                  - generic [ref=e281]:
                    - generic: En cours
                    - 'button "Mettre en favori : Combat de la barre A 7f9ab4" [ref=e282] [cursor=pointer]'
                  - generic [ref=e285]:
                    - paragraph [ref=e286]: Concerts & Musique
                    - heading [level=3] [ref=e287]:
                      - link "Combat de la barre A 7f9ab4" [ref=e288] [cursor=pointer]:
                        - /url: /events/b07f32d5-a039-46c7-baa3-93bf0eeac280
                    - paragraph [ref=e289]:
                      - generic [ref=e292]: Demain · 03:45
                    - paragraph [ref=e293]: Commence dans 1 j 1 h
                    - paragraph [ref=e294]: Dakar
                    - paragraph [ref=e295]:
                      - generic [ref=e296]:
                        - generic [ref=e297]: Dès
                        - generic [ref=e298]: 15 000 F CFA
            - link "Voir plus d’événements" [ref=e300] [cursor=pointer]:
              - /url: /explore?page=2
          - button "Carte" [ref=e302] [cursor=pointer]
    - navigation "Navigation rapide":
      - generic [ref=e305]:
        - link "Accueil" [ref=e306] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e311] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e316] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e320] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e324] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e330]:
    - heading "Pied de page" [level=2] [ref=e331]
    - generic [ref=e332]:
      - generic [ref=e333]:
        - paragraph [ref=e334]: Event Village
        - paragraph [ref=e335]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e336]:
        - paragraph [ref=e337]: Sortir
        - list [ref=e338]:
          - listitem [ref=e339]:
            - link "Explorer les événements" [ref=e340] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e341]:
            - link "Aujourd’hui" [ref=e342] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e343]:
            - link "Ce week-end" [ref=e344] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e345]:
            - link "Événements gratuits" [ref=e346] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e347]:
        - paragraph [ref=e348]: Services
        - list [ref=e349]:
          - listitem [ref=e350]:
            - link "Billetterie" [ref=e351] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e352]:
            - link "Salles de fête" [ref=e353] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e354]:
            - link "Restaurants et tables" [ref=e355] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e356]:
        - paragraph [ref=e357]: Mon compte
        - list [ref=e358]:
          - listitem [ref=e359]:
            - link "Mes billets" [ref=e360] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e361]:
            - link "Mes commandes" [ref=e362] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e363]:
            - link "Notifications" [ref=e364] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e365]:
            - link "Mon profil" [ref=e366] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e367]:
        - paragraph [ref=e368]: Professionnels
        - list [ref=e369]:
          - listitem [ref=e370]:
            - link "Vendre mes billets" [ref=e371] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e372]:
            - link "Proposer ma salle ou mon restaurant" [ref=e373] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e374]:
        - paragraph [ref=e375]: Event Village
        - list [ref=e376]:
          - listitem [ref=e377]:
            - link "Aide et contact" [ref=e378] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e379]:
            - link "Conditions générales" [ref=e380] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e381]:
            - link "Confidentialité" [ref=e382] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e383]:
            - link "Mentions légales" [ref=e384] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e385]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e386]
```

# Test source

```ts
  2719 |         async ({ page }) => expectScanLines(page, 'accepte', ['Accès autorisé', 'Zone : Carré VIP', 'Entré à 19:42, Porte VIP']),
  2720 |     ),
  2721 |     {
  2722 |         // 409 GATE_REQUIRED : incident technique (scan-client.ts, échec 'gate'), jamais un refus du billet
  2723 |         id: 'scanner-porte-absente', titre: 'Scanner — aucune porte affectée (incident technique, rien n’est validé)', role: 'controleur', needsIds: true,
  2724 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: 'barcode-detector', initStorage: SCANNER_STORAGE, slowTimers: SCANNER_TIMERS,
  2725 |         stubResponses: [{ url: SCAN_URL, method: 'POST', status: 409, body: { error: GATE_REQUIRED_MESSAGE, code: 'GATE_REQUIRED' } }],
  2726 |         allowFailures: [SCAN_URL],
  2727 |         ready: async ({ page }) => startScanner(page),
  2728 |         actions: async (c) => {
  2729 |             await presentToFakeDetector(c.page, demoPayload(c));
  2730 |             await expectScanResult(c.page, 'server_error');
  2731 |             await expectScanLines(c.page, 'technique', ['Aucune porte affectée', 'Demandez à l’organisateur de vous attribuer une porte. Rien n’a été validé.']);
  2732 |         },
  2733 |     },
  2734 |     {
  2735 |         id: 'scanner-liste-invites', titre: 'Scanner — liste des invités : recherche par les 4 derniers chiffres (réponse imposée)', role: 'controleur', needsIds: true,
  2736 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: true,
  2737 |         stubResponses: [{ url: GUESTS_URL, method: 'POST', status: 200, body: GUEST_SEARCH_STUB }],
  2738 |         ready: async ({ page }) => startScanner(page),
  2739 |         actions: async ({ page }) => searchGuestList(page),
  2740 |     },
  2741 |     {
  2742 |         id: 'scanner-liste-invites-resultat', titre: 'Scanner — liste des invités : invité choisi, pièce d’identité à vérifier (rien n’est validé)', role: 'controleur', needsIds: true,
  2743 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: true,
  2744 |         stubResponses: [{ url: GUESTS_URL, method: 'POST', status: 200, body: GUEST_SEARCH_STUB }],
  2745 |         ready: async ({ page }) => startScanner(page),
  2746 |         actions: async ({ page }) => {
  2747 |             await searchGuestList(page);
  2748 |             await page.getByRole('button', { name: /^choisir/i }).click();
  2749 |             await expect(page.getByText('Vérifiez la pièce d’identité', { exact: true }), 'bandeau de vérification de l’identité (C.3.5)').toBeVisible();
  2750 |             const verified = page.getByRole('checkbox', { name: /^j.ai vérifié la pièce d.identité/i });
  2751 |             await expect(verified, 'case décochée à chaque personne (C.3.5)').not.toBeChecked();
  2752 |             // Jamais cliqué : la capture montre la confirmation, aucune entrée n'est validée
  2753 |             const validate = page.getByRole('button', { name: /^valider l.entrée d.une personne$/i });
  2754 |             await expect(validate, '« Valider » désactivé tant que la pièce n’est pas vérifiée (C.3.5)').toBeDisabled();
  2755 |             await revealCenter(verified);
  2756 |         },
  2757 |     },
  2758 |     {
  2759 |         id: 'partenaire-zones', titre: 'Modifier l’événement — Contrôle à l’entrée : zones et portes (éditeur)', role: 'organisateur', needsIds: true,
  2760 |         path: zonesStepPath,
  2761 |         ready: async ({ page }) => { await revealCenter(await zonesEditorReady(page)); },
  2762 |     },
  2763 |     {
  2764 |         id: 'partenaire-equipe-portes', titre: 'Pilotage — Équipe : porte d’un contrôleur et droit de changer de porte', role: 'organisateur', needsIds: true,
  2765 |         path: zonesTeamPath,
  2766 |         ready: async ({ page }) => { await teamTabReady(page); },
  2767 |         // Finition 1 (E-14) : la porte se règle dans la fenêtre « Modifier » (un seul « Enregistrer ») ; la ligne en donne le
  2768 |         // résumé « Porte : Porte Nord · Entrée générale » (capture recalée, signalée au rapport)
  2769 |         actions: async ({ page }) => {
  2770 |             await expect(page.getByText('Porte : Porte Nord · Entrée générale').filter({ visible: true }).first(), 'résumé de la porte sur la ligne').toBeVisible({ timeout: 30_000 });
  2771 |             await page.getByRole('button', { name: /^modifier$/i }).filter({ visible: true }).first().click();
  2772 |             const dialog = page.getByRole('dialog');
  2773 |             const gate = dialog.getByLabel(/^porte$/i);
  2774 |             await expect(gate, 'champ « Porte » de la fenêtre « Modifier »').toBeVisible();
  2775 |             await expect(gate.locator('option:checked'), 'porte posée par la graine v4').toHaveText('Porte Nord · Entrée générale');
  2776 |             const canChange = dialog.getByRole('switch', { name: /^peut changer de porte/i });
  2777 |             await expect(canChange, 'interrupteur « Peut changer de porte », fermé dans la graine v4').toHaveAttribute('aria-checked', 'false');
  2778 |         },
  2779 |     },
  2780 |     {
  2781 |         id: 'partenaire-equipe-inviter', titre: 'Équipe — fenêtre « Inviter un contrôleur »', role: 'organisateur', needsIds: true,
  2782 |         path: () => '/partner/team',
  2783 |         ready: async ({ page }) => expectPageTitle(page),
  2784 |         actions: async ({ page }) => {
  2785 |             await page.getByRole('button', { name: /^inviter un contrôleur$/i }).click();
  2786 |             await expect(page.getByRole('dialog', { name: /^inviter un contrôleur$/i }), 'fenêtre d’invitation').toBeVisible();
  2787 |         },
  2788 |     },
  2789 |     {
  2790 |         id: 'partenaire-equipe-retirer', titre: 'Équipe — fenêtre « Retirer de l’équipe » (ce qui se passe, dit vrai)', role: 'organisateur', needsIds: true,
  2791 |         path: () => '/partner/team',
  2792 |         ready: async ({ page }) => expectPageTitle(page),
  2793 |         actions: async ({ page }) => {
  2794 |             await page.getByRole('button', { name: /^retirer de l’équipe$/i }).filter({ visible: true }).first().click();
  2795 |             await expect(page.getByRole('alertdialog').or(page.getByRole('dialog')).filter({ hasText: /de votre équipe\s\?/ }).first(), 'fenêtre de retrait').toBeVisible();
  2796 |         },
  2797 |     },
  2798 |     // ── Lot 9 ter : pilotage et stock (D.3.1) ───────────────────────────────
  2799 |     {
  2800 |         id: 'pilotage-entrees-zones', titre: 'Pilotage — Entrées par zone et par porte, alerte de refus', role: 'organisateur', needsIds: true,
  2801 |         path: (i) => `/partner/events/${seedEvent(i, 'zones').id}?tab=entrees`,
  2802 |         stubResponses: [{ url: ENTRIES_URL, method: 'GET', status: 200, body: ENTRIES_ZONES_STUB }],
  2803 |         ready: async ({ page }) => {
  2804 |             const alert = page.getByText('Beaucoup de refus à Porte Sud', { exact: true });
  2805 |             await expect(alert, 'alerte de refus de la porte Sud (D.1.4)').toBeVisible({ timeout: 30_000 });
  2806 |             await expect(page.getByRole('heading', { name: 'Par zone', exact: true })).toBeVisible();
  2807 |             await expect(page.getByRole('heading', { name: 'Validations par la liste des invités', exact: true })).toBeVisible();
  2808 |             await revealCenter(alert);
  2809 |         },
  2810 |     },
  2811 |     {
  2812 |         // Lot design 2c (nouvelle direction) : l'accueil ne montre que les mises en avant ; la carte de cet
  2813 |         // événement vit sur Explorer — la preuve du badge s'y prend (idem, article + badge).
  2814 |         id: 'accueil-dernieres-places', titre: 'Explorer — badge « Dernières places » d’un événement presque complet', role: 'anonyme', needsIds: true,
  2815 |         path: () => '/explore',
  2816 |         ready: async (c) => {
  2817 |             const { title } = seedEvent(c.ids, 'dernieresPlaces');
  2818 |             const card = c.page.locator('article').filter({ has: c.page.getByRole('heading', { name: title, exact: true }) }).first();
> 2819 |             await card.scrollIntoViewIfNeeded({ timeout: 30_000 });
       |                        ^ TimeoutError: locator.scrollIntoViewIfNeeded: Timeout 30000ms exceeded.
  2820 |             await expect(card, `carte de « ${title} » à l’accueil`).toBeVisible({ timeout: 30_000 });
  2821 |             await expect(card.getByText('Dernières places', { exact: true }), 'badge de stock bas (D.2.4)').toBeVisible();
  2822 |             await revealCenter(card);
  2823 |         },
  2824 |     },
  2825 |     // ── Lot 9 ter : versements, retraits retardés, clôture, édition (A.2.6, B.6) ──
  2826 |     {
  2827 |         id: 'admin-versements-constater-non-verse', titre: 'Administration — versements à reprendre : boîte « Constater non versé » (référence, motif ; réponses imposées)',
  2828 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance',
  2829 |         stubResponses: CASHOUTS_STUBS,
  2830 |         ready: async ({ page }) => { await cashoutsReady(page); },
  2831 |         actions: async ({ page }) => {
  2832 |             // Ligne incertaine sans identifiant SamirPay : seule ligne où can_mark_not_sent est vrai (A.2.3)
  2833 |             const row = page.locator('tr, li, article').filter({ hasText: 'Festival Jazz sur le Fleuve' });
  2834 |             await row.getByRole('button', { name: /^constater non versé/i }).filter({ visible: true }).first().click();
  2835 |             const dialog = anyDialog(page, /^constater que ce versement n.est pas parti/i);
  2836 |             await expect(dialog).toBeVisible();
  2837 |             await expect(dialog.getByLabel(/^référence du support samirpay/i), 'référence du support, 100 caractères au plus (A.2.4)').toHaveAttribute('maxlength', '100');
  2838 |             await expect(dialog.getByLabel(/^motif/i).first(), 'motif obligatoire (A.2.4)').toBeVisible();
  2839 |             // Jamais confirmé : bouton désactivé tant que le motif et la référence manquent
  2840 |             await expect(dialog.getByRole('button', { name: /^constater non versé$/i }), 'confirmation désactivée sans motif ni référence (A.2.4)').toBeDisabled();
  2841 |         },
  2842 |     },
  2843 |     {
  2844 |         id: 'partenaire-finances-retrait-retarde', titre: 'Partenaire — finances : retrait retardé (badge « Retardé » ; réponse imposée)', role: 'organisateur', needsIds: true,
  2845 |         path: () => '/partner/finance',
  2846 |         stubResponse: { url: /\/api\/finance\/balance\?account=ORGANISATEUR$/, status: 200, body: delayedWithdrawalBalance('ORGANISATEUR') },
  2847 |         ready: async ({ page }) => delayedWithdrawalReady(page),
  2848 |     },
  2849 |     {
  2850 |         id: 'portefeuille-retrait-retarde', titre: 'Portefeuille du client : retrait retardé (badge « Retardé » ; réponse imposée)', role: 'client', needsIds: true,
  2851 |         path: () => '/wallet',
  2852 |         stubResponse: { url: /\/api\/finance\/balance\?account=PARRAINAGE$/, status: 200, body: delayedWithdrawalBalance('PARRAINAGE') },
  2853 |         ready: async ({ page }) => delayedWithdrawalReady(page),
  2854 |     },
  2855 |     {
  2856 |         id: 'admin-cloture-motif', titre: 'Administration — clôture d’un événement suspendu : champ « Motif de la clôture » (fiche imposée, rien n’est envoyé)',
  2857 |         allowFailures: [fakeEventPrefetch('00000000-0000-4000-8000-000000000931')],
  2858 |         role: 'fumee-superadmin', needsIds: true, path: (i) => `/admin/events/${ids(i).events.termine.id}`,
  2859 |         // Lot 11c-c (ajout signalé au rapport) : la fiche lit aussi les tables de l'événement ; événement imposé, inconnu de
  2860 |         // la base : sa lecture des tables est imposée elle aussi (aucune table, section absente)
  2861 |         stubResponses: [
  2862 |             { url: new RegExp(`/api/admin/events/${UUID}$`), method: 'GET', status: 200, body: CLOSING_SHEET },
  2863 |             { url: new RegExp(`/api/admin/events/${UUID}/tables$`), method: 'GET', status: 200, body: { success: true, ok: true, types: [], bookings: [] } },
  2864 |         ],
  2865 |         ready: async ({ page }) => { await expectHeading(page, /^festival des lumières de saint-louis$/i); },
  2866 |         actions: async ({ page }) => {
  2867 |             await page.getByRole('button', { name: /^clore l.événement$/i }).click();
  2868 |             const dialog = anyDialog(page);
  2869 |             await expect(dialog).toBeVisible();
  2870 |             await expect(dialog.getByLabel(/^motif de la clôture/i), 'libellé du motif à la clôture (0.9, B-D24)').toBeVisible();
  2871 |         },
  2872 |     },
  2873 |     {
  2874 |         id: 'edition-quitter-sans-enregistrer', titre: 'Édition d’un événement — quitter sans enregistrer (fenêtre de confirmation)', role: 'organisateur', needsIds: true,
  2875 |         path: (i) => `/partner/events/${ids(i).events.publie.id}/edit`,
  2876 |         actions: async ({ page }) => {
  2877 |             await openTicketingStep(page);
  2878 |             const quantity = page.getByLabel(/^quantité mise en vente/i).first();
  2879 |             await expect(quantity, 'quantité d’une catégorie modifiable').toBeEditable();
  2880 |             const current = Number(await quantity.inputValue());
  2881 |             if (!Number.isInteger(current)) throw new Error(`[e2e] quantité mise en vente illisible : « ${await quantity.inputValue()} »`);
  2882 |             await quantity.fill(String(current + 1)); // jamais enregistrée
  2883 |             await page.getByRole('link', { name: /^retour à mes événements$/i }).click();
  2884 |             const dialog = anyDialog(page, /^quitter sans enregistrer/i);
  2885 |             await expect(dialog, 'garde avant de quitter avec des modifications (R93)').toBeVisible();
  2886 |             await expect(dialog.getByRole('button', { name: /^rester sur la page$/i })).toBeVisible();
  2887 |         },
  2888 |     },
  2889 |     // ── Lot 10b : salles de fête (graine v5 ; `services` : interrupteurs ouverts le temps de la capture) ──
  2890 |     {
  2891 |         id: 'salles-catalogue', titre: 'Salles de fête — catalogue (salle validée de la démonstration)', role: 'client', needsIds: true, services: true,
  2892 |         path: () => '/halls',
  2893 |         ready: async ({ page, ids: i }) => {
  2894 |             await expectHeading(page, /^salles de fête$/i);
  2895 |             const name = demoHall(i, 'validee').name;
  2896 |             await expect(page.getByRole('heading', { level: 3, name, exact: true }), `salle « ${name} » au catalogue`).toBeVisible();
  2897 |         },
  2898 |     },
  2899 |     {
  2900 |         id: 'salles-fiche', titre: 'Fiche d’une salle validée (photo, équipements, conditions, disponibilités)', role: 'client', needsIds: true, services: true,
  2901 |         path: (i) => `/halls/${demoHall(i, 'validee').id}`,
  2902 |         ready: async ({ page, ids: i }) => hallHeading(page, demoHall(i, 'validee').name),
  2903 |     },
  2904 |     {
  2905 |         id: 'salles-mes-reservations', titre: 'Mes réservations de salle — à venir (réservation en attente de paiement)', role: 'client', needsIds: true, services: true,
  2906 |         path: () => '/halls/reservations',
  2907 |         ready: async ({ page, ids: i }) => {
  2908 |             await expectHeading(page, /^mes réservations$/i);
  2909 |             await expect(page.getByRole('tab', { name: /^à venir/i })).toHaveAttribute('aria-selected', 'true');
  2910 |             const name = demoHall(i, 'validee').name;
  2911 |             await expect(page.getByRole('heading', { level: 3, name, exact: true }), `réservation de « ${name} »`).toBeVisible();
  2912 |         },
  2913 |     },
  2914 |     {
  2915 |         id: 'salles-ma-reservation', titre: 'Ma réservation de salle (en attente de paiement de l’acompte)', role: 'client', needsIds: true, services: true,
  2916 |         path: (i) => `/halls/reservations/${ids(i).halls.reservation.id}`,
  2917 |         ready: async ({ page, ids: i }) => hallHeading(page, demoHall(i, 'validee').name),
  2918 |     },
  2919 |     {
```
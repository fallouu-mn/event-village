# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> partenaire-equipe-inviter — Équipe — fenêtre « Inviter un contrôleur »
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('button', { name: /^inviter un contrôleur$/i }) resolved to 2 elements:
    1) <button data-ev-action="" class="relative inline-flex items-center justify-center gap-2 font-semibold cursor-pointer select-none transition-[background-color,border-color,color,filter,transform] duration-fast ease-standard motion-safe:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background min-h-11 px-5 text-sm rounded-full bg-primary text-primary-foregro…>…</button> aka getByRole('button', { name: 'Inviter un contrôleur' }).first()
    2) <button data-ev-action="" class="relative inline-flex items-center justify-center cursor-pointer select-none transition-[background-color,border-color,color,filter,transform] duration-fast ease-standard motion-safe:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background min-h-14 px-7 rounded-full gap-2.5 bg-primary hover:bg-primary-hover border border-tra…>…</button> aka getByRole('button', { name: 'Inviter un contrôleur' }).nth(1)

Call log:
  - waiting for getByRole('button', { name: /^inviter un contrôleur$/i })

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - generic [ref=e6]:
            - button "Ouvrir le menu" [ref=e7] [cursor=pointer]
            - link "Event Village, accueil" [ref=e17] [cursor=pointer]:
              - /url: /
          - generic [ref=e20]:
            - button "Ouvrir la recherche" [ref=e21] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode clair" [ref=e26] [cursor=pointer]':
              - generic [ref=e27]: "Mode d'affichage :"
              - generic [ref=e28]: passer en mode clair
            - button "Notifications, 37 non lues" [ref=e35] [cursor=pointer]:
              - generic [aria-hidden] [ref=e39]: "37"
            - link "Mon profil (Mariama Ndiaye)" [ref=e40] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e41]: MN
      - main [ref=e43]:
        - generic [ref=e45]:
          - generic [ref=e48]:
            - heading "Équipe de contrôle" [level=1] [ref=e49]
            - paragraph [ref=e50]: "Les personnes qui scannent les billets à l’entrée de vos événements : leur état, leur porte et leurs espèces, événement par événement."
          - region [ref=e51]:
            - generic [ref=e52]:
              - generic [ref=e53]:
                - heading "Vos contrôleurs" [level=2] [ref=e54]
                - paragraph [ref=e55]: 4 contrôleurs · 4 prêts · 1 en attente
                - status [ref=e56]: Mis à jour à 15:17
              - generic [ref=e58]:
                - button "Actualiser" [ref=e59] [cursor=pointer]
                - button "Inviter un contrôleur" [ref=e68] [cursor=pointer]
            - status [ref=e75]:
              - generic [ref=e80]:
                - paragraph [ref=e81]: "« Grande soirée du Monument de la Renaissance » : porte sans contrôleur"
                - generic [ref=e82]: "Accès carré, Porte Sud : personne ne contrôle cette porte. Choisissez-la pour un contrôleur avec « Modifier »."
              - link "Modifier les portes et les couleurs" [ref=e84] [cursor=pointer]:
                - /url: /partner/events/27e654ca-ce08-4efe-9f57-52909d2583e4/edit?etape=controle
            - group [ref=e86]:
              - generic "Portes et couleurs" [ref=e87] [cursor=pointer]
            - generic [ref=e88]:
              - generic [ref=e89]:
                - generic [ref=e90]:
                  - generic [ref=e91]: Rechercher
                  - textbox "Rechercher" [ref=e97]:
                    - /placeholder: Nom ou numéro
                - generic [ref=e98]:
                  - generic [ref=e99]: Événement
                  - combobox "Événement" [ref=e102] [cursor=pointer]:
                    - option "Tous les événements" [selected]
                    - option "Brunch électro des Almadies · 13 déc. 2026 à 12:00 (passé)"
                    - option "Soirée en cours 4919bb9c · 17 déc. 2026 à 14:35"
                    - option "Soirée en cours bc7561c1 · 17 déc. 2026 à 14:35"
                    - option "Soirée en cours c5c976bb · 17 déc. 2026 à 14:35"
                    - option "Nuit du Sabar — édition d’automne · 17 déc. 2026 à 15:45"
                    - option "Croisière musicale vers Gorée · 17 déc. 2026 à 19:00 (passé)"
                    - option "Concert des Lumières de Gorée · 18 déc. 2026 à 11:00"
                    - option "Grande soirée du Monument de la Renaissance · 20 déc. 2026 à 20:00"
                    - option "Carte B arrêt de vente ee6ae8f8 · 23 déc. 2026 à 20:00"
                    - option "Carte B suspension 6e169292 · 23 déc. 2026 à 20:00"
                    - option "Festival Jazz sur le Fleuve · 29 déc. 2026 à 18:00"
                    - option "Soirée Kora & Lumières · 3 janv. 2027 à 20:30"
                    - option "Matinée gospel et chorales · 10 janv. 2027 à 10:00"
                    - option "Concert acoustique au jardin · 26 janv. 2027 à 19:00"
              - group "Filtrer l’équipe" [ref=e103]:
                - button "Tous" [pressed] [ref=e104] [cursor=pointer]
                - button "Prêts" [ref=e105] [cursor=pointer]
                - button "En attente" [ref=e106] [cursor=pointer]
                - button "Sans porte" [ref=e107] [cursor=pointer]
                - button "À relancer" [ref=e108] [cursor=pointer]
            - generic [ref=e109]:
              - generic [ref=e110]:
                - paragraph [ref=e111]: Vous (organisatrice) — toutes les portes
                - paragraph [ref=e112]: Vous scannez vos événements dont le contrôle est ouvert, à toutes les portes ou à une porte choisie, et vous vendez au guichet.
              - link "Scanner les billets" [ref=e113] [cursor=pointer]:
                - /url: /partner/scan
            - list "Contrôleurs de l’équipe" [ref=e116]:
              - listitem [ref=e117]:
                - generic [ref=e118]:
                  - generic [ref=e119]:
                    - generic [ref=e120]:
                      - paragraph [ref=e121]: Ibrahima Gueye
                      - paragraph [ref=e122]: Actif depuis le 17 déc. 2026
                    - generic [ref=e123]: Prêt
                  - generic [ref=e125]:
                    - paragraph [ref=e126]: 70 000 01 06
                    - generic [ref=e127]:
                      - link "Appeler Ibrahima Gueye" [ref=e128] [cursor=pointer]:
                        - /url: tel:+221700000106
                        - generic [ref=e131]: Appeler
                      - link "Écrire à Ibrahima Gueye sur WhatsApp" [ref=e132] [cursor=pointer]:
                        - /url: https://wa.me/221700000106?text=Bonjour%20Ibrahima%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Nuit%20du%20Sabar%20%E2%80%94%20%C3%A9dition%20d%E2%80%99automne%20%C2%BB%20le%2017%20d%C3%A9c.%202026%20%C3%A0%2015%3A45%2C%20Entr%C3%A9e%20principale.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                        - generic [ref=e135]: WhatsApp
                  - list "Événements de Ibrahima Gueye" [ref=e138]:
                    - listitem [ref=e139]:
                      - paragraph [ref=e140]: Nuit du Sabar — édition d’automne · 17 déc. 2026 à 15:45
                      - paragraph [ref=e141]: "Point d’entrée : Entrée principale"
                      - paragraph [ref=e142]: "Laisse entrer : toutes les catégories"
                      - generic [ref=e143]:
                        - generic [ref=e144]: Espèces autorisées
                        - generic [ref=e146]:
                          - link "Caisse ouverte" [ref=e147] [cursor=pointer]:
                            - /url: /partner/events/8f6a3e0a-f6c4-4629-bbcc-111b7e909240?tab=caisse
                          - link "32 entrées · dernier scan à 14:48" [ref=e148] [cursor=pointer]:
                            - /url: /partner/events/8f6a3e0a-f6c4-4629-bbcc-111b7e909240?tab=entrees
                      - button "Modifier" [ref=e150] [cursor=pointer]
                  - 'button "Plus : Ibrahima Gueye" [ref=e159] [cursor=pointer]':
                    - generic [ref=e166]:
                      - text: Plus
                      - generic [ref=e167]: ": Ibrahima Gueye"
              - listitem [ref=e168]:
                - generic [ref=e169]:
                  - generic [ref=e170]:
                    - generic [ref=e171]:
                      - paragraph [ref=e172]: Lamine Cissé
                      - paragraph [ref=e173]: Actif depuis le 17 déc. 2026
                    - generic [ref=e174]: Prêt
                  - generic [ref=e176]:
                    - paragraph [ref=e177]: 70 000 01 08
                    - generic [ref=e178]:
                      - link "Appeler Lamine Cissé" [ref=e179] [cursor=pointer]:
                        - /url: tel:+221700000108
                        - generic [ref=e182]: Appeler
                      - link "Écrire à Lamine Cissé sur WhatsApp" [ref=e183] [cursor=pointer]:
                        - /url: https://wa.me/221700000108?text=Bonjour%20Lamine%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Nuit%20du%20Sabar%20%E2%80%94%20%C3%A9dition%20d%E2%80%99automne%20%C2%BB%20le%2017%20d%C3%A9c.%202026%20%C3%A0%2015%3A45%2C%20Entr%C3%A9e%20principale.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                        - generic [ref=e186]: WhatsApp
                  - generic [ref=e188]:
                    - list "Événements de Lamine Cissé" [ref=e189]:
                      - listitem [ref=e190]:
                        - paragraph [ref=e191]: Nuit du Sabar — édition d’automne · 17 déc. 2026 à 15:45
                        - paragraph [ref=e192]: "Point d’entrée : Entrée principale"
                        - paragraph [ref=e193]: "Laisse entrer : toutes les catégories"
                        - generic [ref=e194]:
                          - generic [ref=e195]: Espèces autorisées
                          - link "21 entrées · dernier scan à 14:44" [ref=e198] [cursor=pointer]:
                            - /url: /partner/events/8f6a3e0a-f6c4-4629-bbcc-111b7e909240?tab=entrees
                        - button "Modifier" [ref=e200] [cursor=pointer]
                    - group [ref=e207]:
                      - generic "Événements passés" [ref=e208] [cursor=pointer]
                  - 'button "Plus : Lamine Cissé" [ref=e211] [cursor=pointer]':
                    - generic [ref=e218]:
                      - text: Plus
                      - generic [ref=e219]: ": Lamine Cissé"
              - listitem [ref=e220]:
                - generic [ref=e221]:
                  - generic [ref=e222]:
                    - generic [ref=e223]:
                      - paragraph [ref=e224]: Mamadou Sall
                      - paragraph [ref=e225]: Actif depuis le 17 déc. 2026
                    - generic [ref=e226]: Prêt
                  - generic [ref=e228]:
                    - paragraph [ref=e229]: 70 000 01 10
                    - generic [ref=e230]:
                      - link "Appeler Mamadou Sall" [ref=e231] [cursor=pointer]:
                        - /url: tel:+221700000110
                        - generic [ref=e234]: Appeler
                      - link "Écrire à Mamadou Sall sur WhatsApp" [ref=e235] [cursor=pointer]:
                        - /url: https://wa.me/221700000110?text=Bonjour%20Mamadou%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Grande%20soir%C3%A9e%20du%20Monument%20de%20la%20Renaissance%20%C2%BB%20le%2020%20d%C3%A9c.%202026%20%C3%A0%2020%3A00%2C%20porte%20Porte%20Nord.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                        - generic [ref=e238]: WhatsApp
                  - list "Événements de Mamadou Sall" [ref=e241]:
                    - listitem [ref=e242]:
                      - paragraph [ref=e243]: Grande soirée du Monument de la Renaissance · 20 déc. 2026 à 20:00
                      - paragraph [ref=e244]: "Porte : Porte Nord · Entrée générale"
                      - generic [ref=e245]:
                        - generic [ref=e246]: "Laisse entrer :"
                        - generic [ref=e247]:
                          - generic [ref=e249]: SIMPLE
                          - generic [ref=e250]: ", pastille blanc"
                        - generic [ref=e251]:
                          - generic [ref=e253]: VIP
                          - generic [ref=e254]: ", pastille or"
                        - generic [ref=e255]:
                          - generic [ref=e257]: VVIP
                          - generic [ref=e258]: ", pastille violet"
                      - generic [ref=e259]:
                        - generic [ref=e260]: Sans espèces
                        - generic [ref=e262]: Aucune entrée
                      - button "Modifier" [ref=e265] [cursor=pointer]
                  - 'button "Plus : Mamadou Sall" [ref=e274] [cursor=pointer]':
                    - generic [ref=e281]:
                      - text: Plus
                      - generic [ref=e282]: ": Mamadou Sall"
              - listitem [ref=e283]:
                - generic [ref=e284]:
                  - generic [ref=e285]:
                    - generic [ref=e286]:
                      - paragraph [ref=e287]: Seynabou Ba
                      - paragraph [ref=e288]: Actif depuis le 17 déc. 2026
                    - generic [ref=e289]: Prêt
                  - generic [ref=e291]:
                    - paragraph [ref=e292]: 70 000 01 07
                    - generic [ref=e293]:
                      - link "Appeler Seynabou Ba" [ref=e294] [cursor=pointer]:
                        - /url: tel:+221700000107
                        - generic [ref=e297]: Appeler
                      - link "Écrire à Seynabou Ba sur WhatsApp" [ref=e298] [cursor=pointer]:
                        - /url: https://wa.me/221700000107?text=Bonjour%20Seynabou%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Nuit%20du%20Sabar%20%E2%80%94%20%C3%A9dition%20d%E2%80%99automne%20%C2%BB%20le%2017%20d%C3%A9c.%202026%20%C3%A0%2015%3A45%2C%20Entr%C3%A9e%20VIP.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                        - generic [ref=e301]: WhatsApp
                  - list "Événements de Seynabou Ba" [ref=e304]:
                    - listitem [ref=e305]:
                      - paragraph [ref=e306]: Nuit du Sabar — édition d’automne · 17 déc. 2026 à 15:45
                      - paragraph [ref=e307]: "Point d’entrée : Entrée VIP"
                      - paragraph [ref=e308]: "Laisse entrer : toutes les catégories"
                      - generic [ref=e309]:
                        - generic [ref=e310]: Espèces autorisées
                        - link "10 entrées · dernier scan à 14:40" [ref=e313] [cursor=pointer]:
                          - /url: /partner/events/8f6a3e0a-f6c4-4629-bbcc-111b7e909240?tab=entrees
                      - button "Modifier" [ref=e315] [cursor=pointer]
                  - 'button "Plus : Seynabou Ba" [ref=e324] [cursor=pointer]':
                    - generic [ref=e331]:
                      - text: Plus
                      - generic [ref=e332]: ": Seynabou Ba"
            - region [ref=e333]:
              - heading "Invitations" [level=3] [ref=e334]
              - list "Invitations" [ref=e335]:
                - listitem [ref=e336]:
                  - generic [ref=e337]:
                    - generic [ref=e338]:
                      - paragraph [ref=e339]: Fa*** M***
                      - generic [ref=e340]: Invitation envoyée
                    - paragraph [ref=e342]: "Envoyée le jeu. 17 déc. 2026 à 14:51. Fa*** M*** doit accepter avant le dim. 20 déc. 2026 à 14:51. Événements : « Festival Jazz sur le Fleuve »."
                  - generic [ref=e344]:
                    - button "Renvoyer l’invitation" [ref=e345] [cursor=pointer]
                    - 'button "Plus : Fa*** M***" [ref=e348] [cursor=pointer]':
                      - generic [ref=e355]:
                        - text: Plus
                        - generic [ref=e356]: ": Fa*** M***"
            - button "Inviter un contrôleur" [ref=e358] [cursor=pointer]:
              - generic [ref=e364]:
                - text: Inviter
                - generic [ref=e365]: un contrôleur
    - navigation "Navigation rapide":
      - generic [ref=e366]:
        - link "Accueil" [ref=e367] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e374] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e378] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e386] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e390] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e395]
```

# Test source

```ts
  2696 |             expect(await requestsTo(page, VERIFY_EMAIL_API), `aucun appel à ${VERIFY_EMAIL_API} au chargement (contrat 4.6)`).toBe(0);
  2697 |         },
  2698 |     },
  2699 |     // ── Lot 9 ter : zones, portes, liste des invités (C.6) ───────────────────
  2700 |     // Rouges jusqu'aux écrans d'E-C (fix(9t.15e), fix(9t.16e), fix(9t.17e)) ; partenaire-zones et partenaire-equipe-portes
  2701 |     // aussi jusqu'à la graine v4 (événement à zones VALIDE, fix(9t.seed)).
  2702 |     withExtraActions(
  2703 |         scanResultScreen('scanner-accepte-consigne', 'Scanner — entrée validée : bande de catégorie, consigne, zone et porte, badge Invitation', {
  2704 |             result: 'valid', scan_id: 'd3f8a1b2-4c5d-4e6f-8a7b-9c0d1e2f3a41',
  2705 |             ticket: { ...SCAN_TICKET_VIP, category_color: 'OR', entry_instruction: ENTRY_INSTRUCTION_VIP, origin: 'INVITATION' },
  2706 |             zone: ZONE_ENTREE_VIP, gate: GATE_VIP,
  2707 |         }),
  2708 |         async ({ page }) => expectScanLines(page, 'accepte', ['Entrée validée', ENTRY_INSTRUCTION_VIP, 'Zone : Entrée VIP · Porte VIP', 'Invitation']),
  2709 |     ),
  2710 |     withExtraActions(
  2711 |         scanResultScreen('scanner-mauvaise-zone', 'Scanner — mauvaise zone (plein écran orange, zone où se présenter)', {
  2712 |             result: 'wrong_zone', scan_id: 'd3f8a1b2-4c5d-4e6f-8a7b-9c0d1e2f3a42', message: 'Accès refusé : billet VIP',
  2713 |             ticket: SCAN_TICKET_VIP, redirect_zones: ['Entrée VIP'], zone: ZONE_ENTREE_GENERALE, gate: GATE_NORD,
  2714 |         }),
  2715 |         async ({ page }) => expectScanLines(page, 'oriente', ['Accès refusé : billet VIP', 'Présentez-vous à : Entrée VIP']),
  2716 |     ),
  2717 |     withExtraActions(
  2718 |         scanResultScreen('scanner-pas-encore-entre', 'Scanner — pas encore entré (contrôle de zone, plein écran orange)', {
  2719 |             result: 'not_entered', scan_id: 'd3f8a1b2-4c5d-4e6f-8a7b-9c0d1e2f3a43',
  2720 |             ticket: SCAN_TICKET_VIP, redirect_zones: ['Entrée VIP'], zone: ZONE_CARRE_VIP, gate: GATE_ACCES_CARRE,
  2721 |         }),
  2722 |         async ({ page }) => expectScanLines(page, 'oriente', ['Pas encore entré', 'Passez d’abord par : Entrée VIP']),
  2723 |     ),
  2724 |     withExtraActions(
  2725 |         scanResultScreen('scanner-zone-ok', 'Scanner — contrôle de zone accepté (heure et porte de l’entrée)', {
  2726 |             result: 'zone_ok', scan_id: 'd3f8a1b2-4c5d-4e6f-8a7b-9c0d1e2f3a44',
  2727 |             ticket: { ...SCAN_TICKET_VIP, category_color: 'VIOLET', checked_in_at: '2026-11-04T19:42:00.000Z', checked_in_gate: 'Porte VIP' },
  2728 |             zone: ZONE_CARRE_VIP, gate: GATE_ACCES_CARRE,
  2729 |         }),
  2730 |         async ({ page }) => expectScanLines(page, 'accepte', ['Accès autorisé', 'Zone : Carré VIP', 'Entré à 19:42, Porte VIP']),
  2731 |     ),
  2732 |     {
  2733 |         // 409 GATE_REQUIRED : incident technique (scan-client.ts, échec 'gate'), jamais un refus du billet
  2734 |         id: 'scanner-porte-absente', titre: 'Scanner — aucune porte affectée (incident technique, rien n’est validé)', role: 'controleur', needsIds: true,
  2735 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: 'barcode-detector', initStorage: SCANNER_STORAGE, slowTimers: SCANNER_TIMERS,
  2736 |         stubResponses: [{ url: SCAN_URL, method: 'POST', status: 409, body: { error: GATE_REQUIRED_MESSAGE, code: 'GATE_REQUIRED' } }],
  2737 |         allowFailures: [SCAN_URL],
  2738 |         ready: async ({ page }) => startScanner(page),
  2739 |         actions: async (c) => {
  2740 |             await presentToFakeDetector(c.page, demoPayload(c));
  2741 |             await expectScanResult(c.page, 'server_error');
  2742 |             await expectScanLines(c.page, 'technique', ['Aucune porte affectée', 'Demandez à l’organisateur de vous attribuer une porte. Rien n’a été validé.']);
  2743 |         },
  2744 |     },
  2745 |     {
  2746 |         id: 'scanner-liste-invites', titre: 'Scanner — liste des invités : recherche par les 4 derniers chiffres (réponse imposée)', role: 'controleur', needsIds: true,
  2747 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: true,
  2748 |         stubResponses: [{ url: GUESTS_URL, method: 'POST', status: 200, body: GUEST_SEARCH_STUB }],
  2749 |         ready: async ({ page }) => startScanner(page),
  2750 |         actions: async ({ page }) => searchGuestList(page),
  2751 |     },
  2752 |     {
  2753 |         id: 'scanner-liste-invites-resultat', titre: 'Scanner — liste des invités : invité choisi, pièce d’identité à vérifier (rien n’est validé)', role: 'controleur', needsIds: true,
  2754 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: true,
  2755 |         stubResponses: [{ url: GUESTS_URL, method: 'POST', status: 200, body: GUEST_SEARCH_STUB }],
  2756 |         ready: async ({ page }) => startScanner(page),
  2757 |         actions: async ({ page }) => {
  2758 |             await searchGuestList(page);
  2759 |             await page.getByRole('button', { name: /^choisir/i }).click();
  2760 |             await expect(page.getByText('Vérifiez la pièce d’identité', { exact: true }), 'bandeau de vérification de l’identité (C.3.5)').toBeVisible();
  2761 |             const verified = page.getByRole('checkbox', { name: /^j.ai vérifié la pièce d.identité/i });
  2762 |             await expect(verified, 'case décochée à chaque personne (C.3.5)').not.toBeChecked();
  2763 |             // Jamais cliqué : la capture montre la confirmation, aucune entrée n'est validée
  2764 |             const validate = page.getByRole('button', { name: /^valider l.entrée d.une personne$/i });
  2765 |             await expect(validate, '« Valider » désactivé tant que la pièce n’est pas vérifiée (C.3.5)').toBeDisabled();
  2766 |             await revealCenter(verified);
  2767 |         },
  2768 |     },
  2769 |     {
  2770 |         id: 'partenaire-zones', titre: 'Modifier l’événement — Contrôle à l’entrée : zones et portes (éditeur)', role: 'organisateur', needsIds: true,
  2771 |         path: zonesStepPath,
  2772 |         ready: async ({ page }) => { await revealCenter(await zonesEditorReady(page)); },
  2773 |     },
  2774 |     {
  2775 |         id: 'partenaire-equipe-portes', titre: 'Pilotage — Équipe : porte d’un contrôleur et droit de changer de porte', role: 'organisateur', needsIds: true,
  2776 |         path: zonesTeamPath,
  2777 |         ready: async ({ page }) => { await teamTabReady(page); },
  2778 |         // Finition 1 (E-14) : la porte se règle dans la fenêtre « Modifier » (un seul « Enregistrer ») ; la ligne en donne le
  2779 |         // résumé « Porte : Porte Nord · Entrée générale » (capture recalée, signalée au rapport)
  2780 |         actions: async ({ page }) => {
  2781 |             await expect(page.getByText('Porte : Porte Nord · Entrée générale').filter({ visible: true }).first(), 'résumé de la porte sur la ligne').toBeVisible({ timeout: 30_000 });
  2782 |             await page.getByRole('button', { name: /^modifier$/i }).filter({ visible: true }).first().click();
  2783 |             const dialog = page.getByRole('dialog');
  2784 |             const gate = dialog.getByLabel(/^porte$/i);
  2785 |             await expect(gate, 'champ « Porte » de la fenêtre « Modifier »').toBeVisible();
  2786 |             await expect(gate.locator('option:checked'), 'porte posée par la graine v4').toHaveText('Porte Nord · Entrée générale');
  2787 |             const canChange = dialog.getByRole('switch', { name: /^peut changer de porte/i });
  2788 |             await expect(canChange, 'interrupteur « Peut changer de porte », fermé dans la graine v4').toHaveAttribute('aria-checked', 'false');
  2789 |         },
  2790 |     },
  2791 |     {
  2792 |         id: 'partenaire-equipe-inviter', titre: 'Équipe — fenêtre « Inviter un contrôleur »', role: 'organisateur', needsIds: true,
  2793 |         path: () => '/partner/team',
  2794 |         ready: async ({ page }) => expectPageTitle(page),
  2795 |         actions: async ({ page }) => {
> 2796 |             await page.getByRole('button', { name: /^inviter un contrôleur$/i }).click();
       |                                                                                  ^ Error: locator.click: Error: strict mode violation: getByRole('button', { name: /^inviter un contrôleur$/i }) resolved to 2 elements:
  2797 |             await expect(page.getByRole('dialog', { name: /^inviter un contrôleur$/i }), 'fenêtre d’invitation').toBeVisible();
  2798 |         },
  2799 |     },
  2800 |     {
  2801 |         id: 'partenaire-equipe-retirer', titre: 'Équipe — fenêtre « Retirer de l’équipe » (ce qui se passe, dit vrai)', role: 'organisateur', needsIds: true,
  2802 |         path: () => '/partner/team',
  2803 |         ready: async ({ page }) => expectPageTitle(page),
  2804 |         actions: async ({ page }) => {
  2805 |             await chooseMore(page, /^retirer de l’équipe$/i);
  2806 |             await expect(page.getByRole('alertdialog').or(page.getByRole('dialog')).filter({ hasText: /de votre équipe\s\?/ }).first(), 'fenêtre de retrait').toBeVisible();
  2807 |         },
  2808 |     },
  2809 |     // ── Lot 9 ter : pilotage et stock (D.3.1) ───────────────────────────────
  2810 |     {
  2811 |         id: 'pilotage-entrees-zones', titre: 'Pilotage — Entrées par zone et par porte, alerte de refus', role: 'organisateur', needsIds: true,
  2812 |         path: (i) => `/partner/events/${seedEvent(i, 'zones').id}?tab=entrees`,
  2813 |         stubResponses: [{ url: ENTRIES_URL, method: 'GET', status: 200, body: ENTRIES_ZONES_STUB }],
  2814 |         ready: async ({ page }) => {
  2815 |             const alert = page.getByText('Beaucoup de refus à Porte Sud', { exact: true });
  2816 |             await expect(alert, 'alerte de refus de la porte Sud (D.1.4)').toBeVisible({ timeout: 30_000 });
  2817 |             await expect(page.getByRole('heading', { name: 'Par zone', exact: true })).toBeVisible();
  2818 |             await expect(page.getByRole('heading', { name: 'Validations par la liste des invités', exact: true })).toBeVisible();
  2819 |             await revealCenter(alert);
  2820 |         },
  2821 |     },
  2822 |     {
  2823 |         // Lot design 2c (nouvelle direction) : l'accueil ne montre que les mises en avant ; la carte de cet
  2824 |         // événement vit sur Explorer — la preuve du badge s'y prend (idem, article + badge).
  2825 |         id: 'accueil-dernieres-places', titre: 'Explorer — badge « Dernières places » d’un événement presque complet', role: 'anonyme', needsIds: true,
  2826 |         path: () => '/explore',
  2827 |         ready: async (c) => {
  2828 |             const { title } = seedEvent(c.ids, 'dernieresPlaces');
  2829 |             // Recherche ciblée : la carte n'est pas forcément dans la première page d'Explorer (tri par date).
  2830 |             await c.page.goto(`/explore?q=${encodeURIComponent(title)}`);
  2831 |             const card = c.page.locator('article').filter({ has: c.page.getByRole('heading', { name: title, exact: true }) }).first();
  2832 |             await card.scrollIntoViewIfNeeded({ timeout: 30_000 });
  2833 |             await expect(card, `carte de « ${title} » à l’accueil`).toBeVisible({ timeout: 30_000 });
  2834 |             await expect(card.getByText('Dernières places', { exact: true }), 'badge de stock bas (D.2.4)').toBeVisible();
  2835 |             await revealCenter(card);
  2836 |         },
  2837 |     },
  2838 |     // ── Lot 9 ter : versements, retraits retardés, clôture, édition (A.2.6, B.6) ──
  2839 |     {
  2840 |         id: 'admin-versements-constater-non-verse', titre: 'Administration — versements à reprendre : boîte « Constater non versé » (référence, motif ; réponses imposées)',
  2841 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance',
  2842 |         stubResponses: CASHOUTS_STUBS,
  2843 |         ready: async ({ page }) => { await cashoutsReady(page); },
  2844 |         actions: async ({ page }) => {
  2845 |             // Ligne incertaine sans identifiant SamirPay : seule ligne où can_mark_not_sent est vrai (A.2.3)
  2846 |             const row = page.locator('tr, li, article').filter({ hasText: 'Festival Jazz sur le Fleuve' });
  2847 |             await row.getByRole('button', { name: /^constater non versé/i }).filter({ visible: true }).first().click();
  2848 |             const dialog = anyDialog(page, /^constater que ce versement n.est pas parti/i);
  2849 |             await expect(dialog).toBeVisible();
  2850 |             await expect(dialog.getByLabel(/^référence du support samirpay/i), 'référence du support, 100 caractères au plus (A.2.4)').toHaveAttribute('maxlength', '100');
  2851 |             await expect(dialog.getByLabel(/^motif/i).first(), 'motif obligatoire (A.2.4)').toBeVisible();
  2852 |             // Jamais confirmé : bouton désactivé tant que le motif et la référence manquent
  2853 |             await expect(dialog.getByRole('button', { name: /^constater non versé$/i }), 'confirmation désactivée sans motif ni référence (A.2.4)').toBeDisabled();
  2854 |         },
  2855 |     },
  2856 |     {
  2857 |         id: 'partenaire-finances-retrait-retarde', titre: 'Partenaire — finances : retrait retardé (badge « Retardé » ; réponse imposée)', role: 'organisateur', needsIds: true,
  2858 |         path: () => '/partner/finance',
  2859 |         stubResponse: { url: /\/api\/finance\/balance\?account=ORGANISATEUR$/, status: 200, body: delayedWithdrawalBalance('ORGANISATEUR') },
  2860 |         ready: async ({ page }) => delayedWithdrawalReady(page),
  2861 |     },
  2862 |     {
  2863 |         id: 'portefeuille-retrait-retarde', titre: 'Portefeuille du client : retrait retardé (badge « Retardé » ; réponse imposée)', role: 'client', needsIds: true,
  2864 |         path: () => '/wallet',
  2865 |         stubResponse: { url: /\/api\/finance\/balance\?account=PARRAINAGE$/, status: 200, body: delayedWithdrawalBalance('PARRAINAGE') },
  2866 |         ready: async ({ page }) => delayedWithdrawalReady(page),
  2867 |     },
  2868 |     {
  2869 |         id: 'admin-cloture-motif', titre: 'Administration — clôture d’un événement suspendu : champ « Motif de la clôture » (fiche imposée, rien n’est envoyé)',
  2870 |         allowFailures: [fakeEventPrefetch('00000000-0000-4000-8000-000000000931')],
  2871 |         role: 'fumee-superadmin', needsIds: true, path: (i) => `/admin/events/${ids(i).events.termine.id}`,
  2872 |         // Lot 11c-c (ajout signalé au rapport) : la fiche lit aussi les tables de l'événement ; événement imposé, inconnu de
  2873 |         // la base : sa lecture des tables est imposée elle aussi (aucune table, section absente)
  2874 |         stubResponses: [
  2875 |             { url: new RegExp(`/api/admin/events/${UUID}$`), method: 'GET', status: 200, body: CLOSING_SHEET },
  2876 |             { url: new RegExp(`/api/admin/events/${UUID}/tables$`), method: 'GET', status: 200, body: { success: true, ok: true, types: [], bookings: [] } },
  2877 |         ],
  2878 |         ready: async ({ page }) => { await expectHeading(page, /^festival des lumières de saint-louis$/i); },
  2879 |         actions: async ({ page }) => {
  2880 |             await page.getByRole('button', { name: /^clore l.événement$/i }).click();
  2881 |             const dialog = anyDialog(page);
  2882 |             await expect(dialog).toBeVisible();
  2883 |             await expect(dialog.getByLabel(/^motif de la clôture/i), 'libellé du motif à la clôture (0.9, B-D24)').toBeVisible();
  2884 |         },
  2885 |     },
  2886 |     {
  2887 |         id: 'edition-quitter-sans-enregistrer', titre: 'Édition d’un événement — quitter sans enregistrer (fenêtre de confirmation)', role: 'organisateur', needsIds: true,
  2888 |         path: (i) => `/partner/events/${ids(i).events.publie.id}/edit`,
  2889 |         actions: async ({ page }) => {
  2890 |             await openTicketingStep(page);
  2891 |             const quantity = page.getByLabel(/^quantité mise en vente/i).first();
  2892 |             await expect(quantity, 'quantité d’une catégorie modifiable').toBeEditable();
  2893 |             const current = Number(await quantity.inputValue());
  2894 |             if (!Number.isInteger(current)) throw new Error(`[e2e] quantité mise en vente illisible : « ${await quantity.inputValue()} »`);
  2895 |             await quantity.fill(String(current + 1)); // jamais enregistrée
  2896 |             await page.getByRole('link', { name: /^retour à mes événements$/i }).click();
```
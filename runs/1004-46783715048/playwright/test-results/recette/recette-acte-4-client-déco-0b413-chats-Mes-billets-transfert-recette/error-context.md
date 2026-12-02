# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: recette.spec.ts >> acte 4 [client] : découverte, fiche, refus direct, inscription depuis l’achat, achats, Mes billets, transfert
- Location: e2e/recette.spec.ts:564:5

# Error details

```
Error: locator.fill: Error: strict mode violation: getByLabel(/^rechercher un événement/i) resolved to 2 elements:
    1) <input value="" type="search" maxlength="120" id="champ-_r_0_" inputmode="search" autocomplete="off" enterkeyhint="search" placeholder="Titre, lieu, organisateur…" class="w-full rounded-xl border border-input bg-card px-3.5 py-2.5 text-base text-foreground-strong placeholder:text-muted-foreground transition-colors duration-fast focus-visible:outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-70 aria-[in…/> aka getByRole('searchbox', { name: 'Rechercher un événement' })
    2) <input value="" type="search" maxlength="120" inputmode="search" autocomplete="off" enterkeyhint="search" id="champ-_R_4lav5ukudb_" placeholder="Titre, lieu, organisateur…" class="w-full rounded-xl border border-input bg-card px-3.5 py-2.5 text-base text-foreground-strong placeholder:text-muted-foreground transition-colors duration-fast focus-visible:outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-70…/> aka getByPlaceholder('Titre, lieu, organisateur…').nth(1)

Call log:
  - waiting for getByLabel(/^rechercher un événement/i)

```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - generic [ref=f2e2]:
    - complementary [ref=f2e4]:
      - generic [ref=f2e5]:
        - link "Event Village, accueil" [ref=f2e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f2e8]: Event Village
        - button "Replier la barre latérale" [expanded] [ref=f2e11] [cursor=pointer]
      - navigation "Navigation principale" [ref=f2e16]:
        - generic [ref=f2e17]: Administration
        - link "Tableau de bord" [ref=f2e22] [cursor=pointer]:
          - /url: /admin/dashboard
        - generic [ref=f2e29]:
          - paragraph [ref=f2e30]: Gestion
          - generic [ref=f2e31]:
            - link "Événements" [ref=f2e32] [cursor=pointer]:
              - /url: /admin/events
            - link "Comptes" [ref=f2e36] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=f2e43] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=f2e49] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=f2e55] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=f2e60] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=f2e65] [cursor=pointer]:
              - /url: /admin/signalements
        - generic [ref=f2e69]:
          - paragraph [ref=f2e70]: Finances
          - generic [ref=f2e71]:
            - link "Finance" [ref=f2e72] [cursor=pointer]:
              - /url: /admin/finance
            - link "Abonnements" [ref=f2e76] [cursor=pointer]:
              - /url: /admin/abonnements
        - generic [ref=f2e80]:
          - paragraph [ref=f2e81]: Engagement
          - generic [ref=f2e82]:
            - link "Parrainage" [ref=f2e83] [cursor=pointer]:
              - /url: /admin/referral
            - link "Campagnes" [ref=f2e88] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=f2e93] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=f2e97]:
          - paragraph [ref=f2e98]: Système
          - generic [ref=f2e99]:
            - link "Réglages" [ref=f2e100] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=f2e105] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=f2e111] [cursor=pointer]:
              - /url: /admin/audit
            - link "Notifications" [ref=f2e116] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Scanner" [ref=f2e123] [cursor=pointer]:
              - /url: /scan
            - link "Sécurité du compte" [ref=f2e131] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=f2e137] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e142]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=f2e143] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e145]: ES
          - generic [ref=f2e146]:
            - generic [ref=f2e147]: Elhadji SuperAdmin
            - generic [ref=f2e148]: Super-administrateur
        - generic [ref=f2e149]:
          - button "Se déconnecter" [ref=f2e150] [cursor=pointer]
          - button "Basculer le thème" [ref=f2e155] [cursor=pointer]
    - generic [ref=f2e159]:
      - banner [ref=f2e160]:
        - link "Rechercher un événement…" [ref=f2e162] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f2e167]:
          - button "Notifications, 70 non lues" [ref=f2e169] [cursor=pointer]:
            - generic [ref=f2e173]: "70"
          - button "Elhadji SuperAdmin" [ref=f2e175] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e176]: ES
      - main [ref=f2e178]:
        - generic [ref=f2e180]:
          - generic [ref=f2e181]:
            - link "Retour aux événements" [ref=f2e183] [cursor=pointer]:
              - /url: /admin/events
            - generic [ref=f2e188]:
              - generic [ref=f2e189]:
                - generic [ref=f2e190]:
                  - 'generic "Accepté par l’équipe Event Village : l’organisateur peut maintenant le publier." [ref=f2e191]': Validé
                  - generic [ref=f2e194]: Concerts & Musique
                - heading "Recette — Nuit de Ngor 01.37.00" [level=1] [ref=f2e195]
                - paragraph [ref=f2e196]: Recette Productions 01.37.00 · mer. 2 déc. 2026 à 21:40
              - generic [ref=f2e197]:
                - button "Publier" [ref=f2e198] [cursor=pointer]
                - button "Annuler l’événement" [ref=f2e200] [cursor=pointer]
                - link "Ouvrir le pilotage" [ref=f2e202] [cursor=pointer]:
                  - /url: /partner/events/3e60c038-0a3e-4fa8-af13-06a07313f17d
                - link "Équipe de cet événement" [ref=f2e208] [cursor=pointer]:
                  - /url: /partner/events/3e60c038-0a3e-4fa8-af13-06a07313f17d?tab=equipe
          - generic [ref=f2e216]:
            - generic [ref=f2e217]:
              - region [ref=f2e218]:
                - heading "Dates et lieu" [level=2] [ref=f2e219]
                - generic [ref=f2e220]:
                  - generic [ref=f2e221]:
                    - term [ref=f2e222]: Début
                    - definition [ref=f2e226]: mer. 2 déc. 2026 à 21:40
                  - generic [ref=f2e227]:
                    - term [ref=f2e228]: Fin
                    - definition [ref=f2e233]: jeu. 3 déc. 2026 à 01:40
                  - generic [ref=f2e234]:
                    - term [ref=f2e235]: Lieu
                    - definition [ref=f2e240]: Corniche de Ngor, Dakar
                  - generic [ref=f2e241]:
                    - term [ref=f2e242]: Jauge déclarée
                    - definition [ref=f2e249]: 100 personnes
                - generic [ref=f2e250]:
                  - 'region "Carte : Corniche de Ngor" [ref=f2e251]':
                    - generic:
                      - 'img "Emplacement : Corniche de Ngor" [ref=f2e252] [cursor=pointer]'
                      - generic [ref=f2e253]:
                        - strong [ref=f2e256]: Corniche de Ngor
                        - button "Fermer la bulle" [ref=f2e258] [cursor=pointer]: ×
                    - generic:
                      - generic [ref=f2e259]:
                        - button "Zoom avant" [ref=f2e260] [cursor=pointer]: +
                        - button "Zoom arrière" [ref=f2e261] [cursor=pointer]: −
                      - generic [ref=f2e262]:
                        - text: ©
                        - link "Stadia Maps" [ref=f2e263] [cursor=pointer]:
                          - /url: https://stadiamaps.com/
                        - text: ©
                        - link "OpenMapTiles" [ref=f2e264] [cursor=pointer]:
                          - /url: https://openmaptiles.org/
                        - text: ©
                        - link "contributeurs OpenStreetMap" [ref=f2e265] [cursor=pointer]:
                          - /url: https://www.openstreetmap.org/copyright
                  - link "Voir l’itinéraire" [ref=f2e266] [cursor=pointer]:
                    - /url: https://www.google.com/maps/dir/?api=1&destination=14.693036,-17.446632
                - generic [ref=f2e276]:
                  - generic [ref=f2e277]:
                    - term [ref=f2e278]: Adresse
                    - definition [ref=f2e279]: 12, route de la Corniche, Ngor
                  - generic [ref=f2e280]:
                    - term [ref=f2e281]: Accès
                    - definition [ref=f2e282]: Entrée principale par la plage de Ngor.
                  - generic [ref=f2e283]:
                    - term [ref=f2e284]: Stationnement
                    - definition [ref=f2e285]: Parking surveillé devant le site.
                  - generic [ref=f2e286]:
                    - term [ref=f2e287]: Règlement
                    - definition [ref=f2e288]: Billet présenté sur téléphone, sans objet en verre.
              - region [ref=f2e289]:
                - heading "Description" [level=2] [ref=f2e290]
                - paragraph [ref=f2e291]: "Soirée de la recette : vente en ligne et au guichet, scan, annulation et finance. Données fictives."
              - region [ref=f2e292]:
                - heading "Programme" [level=2] [ref=f2e293]
                - list [ref=f2e294]:
                  - listitem [ref=f2e295]:
                    - generic [ref=f2e296]: 20:30
                    - generic [ref=f2e297]:
                      - generic [ref=f2e298]:
                        - generic [ref=f2e299]: Grand cercle de recette
                        - generic [ref=f2e300]: Artiste
                      - paragraph [ref=f2e302]: Ensemble des Almadies
              - region [ref=f2e303]:
                - heading "Catégories et prix" [level=2] [ref=f2e304]
                - region "Catégories de billets, tous canaux et inactives comprises" [ref=f2e306]:
                  - table [ref=f2e307]:
                    - caption [ref=f2e308]: Catégories de billets, tous canaux et inactives comprises
                    - rowgroup [ref=f2e309]:
                      - row [ref=f2e310]:
                        - columnheader "Catégorie" [ref=f2e311]
                        - columnheader "Prix" [ref=f2e312]
                        - columnheader "Quota" [ref=f2e313]
                        - columnheader "Période de vente" [ref=f2e314]
                        - columnheader "Par commande" [ref=f2e315]
                        - columnheader "Au contrôle" [ref=f2e316]
                        - columnheader "Canaux et état" [ref=f2e317]
                    - rowgroup [ref=f2e318]:
                      - row [ref=f2e319]:
                        - cell "Standard" [ref=f2e320]
                        - cell "6 000 F CFA" [ref=f2e323]
                        - cell "50" [ref=f2e324]
                        - cell "Dès la publication · jusqu’à l’événement" [ref=f2e325]
                        - cell "10 au plus" [ref=f2e327]
                        - cell "Blanc Aucune consigne" [ref=f2e328]:
                          - generic [ref=f2e329]:
                            - generic [ref=f2e330]: Blanc
                            - generic [ref=f2e333]: Aucune consigne
                        - cell "En ligne et au guichet Active" [ref=f2e334]:
                          - generic [ref=f2e335]:
                            - generic [ref=f2e336]: En ligne et au guichet
                            - generic [ref=f2e338]: Active
                      - row [ref=f2e340]:
                        - cell "Sur place" [ref=f2e341]
                        - cell "5 000 F CFA" [ref=f2e344]
                        - cell "20" [ref=f2e345]
                        - cell "Dès la publication · jusqu’à l’événement" [ref=f2e346]
                        - cell "10 au plus" [ref=f2e348]
                        - cell "Noir Aucune consigne" [ref=f2e349]:
                          - generic [ref=f2e350]:
                            - generic [ref=f2e351]: Noir
                            - generic [ref=f2e354]: Aucune consigne
                        - cell "Sur place uniquement Active" [ref=f2e355]:
                          - generic [ref=f2e356]:
                            - generic [ref=f2e357]: Sur place uniquement
                            - generic [ref=f2e359]: Active
                      - row [ref=f2e361]:
                        - cell "Invitations" [ref=f2e362]
                        - cell "Gratuit" [ref=f2e365]
                        - cell "10" [ref=f2e366]
                        - cell "Dès la publication · jusqu’à l’événement" [ref=f2e367]
                        - cell "10 au plus" [ref=f2e369]
                        - cell "Violet Aucune consigne" [ref=f2e370]:
                          - generic [ref=f2e371]:
                            - generic [ref=f2e372]: Violet
                            - generic [ref=f2e375]: Aucune consigne
                        - cell "Invitations seulement Active" [ref=f2e376]:
                          - generic [ref=f2e377]:
                            - generic [ref=f2e378]: Invitations seulement
                            - generic [ref=f2e380]: Active
                      - row [ref=f2e382]:
                        - cell "Découverte" [ref=f2e383]
                        - cell "Gratuit" [ref=f2e386]
                        - cell "20" [ref=f2e387]
                        - cell "Dès la publication · jusqu’à l’événement" [ref=f2e388]
                        - cell "10 au plus" [ref=f2e390]
                        - cell "Rose Aucune consigne" [ref=f2e391]:
                          - generic [ref=f2e392]:
                            - generic [ref=f2e393]: Rose
                            - generic [ref=f2e396]: Aucune consigne
                        - cell "En ligne uniquement Active" [ref=f2e397]:
                          - generic [ref=f2e398]:
                            - generic [ref=f2e399]: En ligne uniquement
                            - generic [ref=f2e401]: Active
              - region [ref=f2e403]:
                - heading "Contrôle à l’entrée" [level=2] [ref=f2e404]
                - paragraph [ref=f2e405]: "Une seule entrée : chaque contrôleur laisse entrer toutes les catégories."
            - generic [ref=f2e406]:
              - region [ref=f2e407]:
                - heading "Affiche" [level=2] [ref=f2e408]
                - img "Affiche de « Recette — Nuit de Ngor 01.37.00 »" [ref=f2e409]
              - region [ref=f2e410]:
                - heading "Organisateur" [level=2] [ref=f2e411]
                - generic [ref=f2e412]:
                  - generic [ref=f2e413]:
                    - term [ref=f2e414]: Structure
                    - definition [ref=f2e420]:
                      - text: Recette Productions 01.37.00
                      - generic [ref=f2e421]: Recette Productions 01.37.00 (enseigne)
                      - generic [ref=f2e422]: Compte validé
                  - generic [ref=f2e425]:
                    - term [ref=f2e426]: Responsable
                    - definition [ref=f2e433]: Mame Recette
                  - generic [ref=f2e434]:
                    - term [ref=f2e435]: Téléphone
                    - definition [ref=f2e439]:
                      - link "+221775420772" [ref=f2e440] [cursor=pointer]:
                        - /url: tel:+221775420772
                  - generic [ref=f2e441]:
                    - term [ref=f2e442]: Email
                    - definition [ref=f2e447]:
                      - link "p1.5420772@recette.eventvillage.local" [ref=f2e448] [cursor=pointer]:
                        - /url: mailto:p1.5420772@recette.eventvillage.local
                  - generic [ref=f2e449]:
                    - term [ref=f2e450]: Ville
                    - definition [ref=f2e455]: Dakar
              - region [ref=f2e456]:
                - heading "Historique des statuts" [level=2] [ref=f2e457]
                - list [ref=f2e458]:
                  - listitem [ref=f2e459]:
                    - paragraph [ref=f2e461]: En attente de validation → Validé
                    - paragraph [ref=f2e462]: Elhadji SuperAdmin (Administration) · Changement de statut
                    - paragraph [ref=f2e463]:
                      - time [ref=f2e464]: mer. 2 déc. 2026 à 01:37
                  - listitem [ref=f2e465]:
                    - paragraph [ref=f2e467]: Brouillon → En attente de validation
                    - paragraph [ref=f2e468]: Mame Recette (Partenaire) · Changement de statut
                    - paragraph [ref=f2e469]:
                      - time [ref=f2e470]: mer. 2 déc. 2026 à 01:37
                  - listitem [ref=f2e471]:
                    - paragraph [ref=f2e473]: "Création : Brouillon"
                    - paragraph [ref=f2e474]: Mame Recette (Partenaire) · Création
                    - paragraph [ref=f2e475]:
                      - time [ref=f2e476]: mer. 2 déc. 2026 à 01:37
  - alert [ref=f2e477]
```

# Test source

```ts
  470 |         await expect(partner.getByRole('heading', { level: 2, name: /^billetterie$/i })).toBeVisible();
  471 |         for (let i = 0; i < CATEGORIES.length; i++) await addCategory(partner, i, CATEGORIES[i]);
  472 |         // Finition 2b (B, C) : étapes « Contrôle à l'entrée » (une seule entrée) puis « Vérifier avant d'envoyer », où se trouve
  473 |         // « Enregistrer le brouillon » (parcours recalé, signalé au rapport) ; la soumission reste celle de la liste
  474 |         await partner.getByRole('button', { name: /^suivant/i }).click();
  475 |         await expect(partner.getByRole('heading', { level: 2, name: /^contrôle à l.entrée \(facultatif\)$/i })).toBeVisible();
  476 |         await partner.getByRole('button', { name: /^suivant/i }).click();
  477 |         await expect(partner.getByRole('heading', { level: 2, name: /^vérifier avant d.envoyer$/i })).toBeVisible();
  478 |         await partner.getByRole('button', { name: /^enregistrer le brouillon$/i }).click();
  479 |         await partner.waitForURL(/\/partner\/events(\?|$)/);
  480 |         await expect(partner.getByText(r.e1.title, { exact: true })).toBeVisible();
  481 | 
  482 |         const { data: ev, error } = await serviceClient().from('events').select('id').eq('title', r.e1.title).single();
  483 |         if (error || !ev) throw new Error(`[e2e] événement E1 : ${error?.message ?? 'introuvable'}`);
  484 |         r.e1.id = String(ev.id);
  485 |         const { data: cats, error: catErr } = await serviceClient().from('ticket_categories').select('id, name, sale_online, sale_counter, is_visible').eq('event_id', r.e1.id);
  486 |         if (catErr) throw new Error(`[e2e] catégories de E1 : ${catErr.message}`);
  487 |         for (const c of cats ?? []) r.e1.categories[String(c.name)] = String(c.id);
  488 |         expect((cats ?? []).map((c) => `${String(c.name)} ${String(c.sale_online)} ${String(c.sale_counter)} ${String(c.is_visible)}`).sort(), 'canaux enregistrés, is_visible en miroir')
  489 |             .toEqual(CATEGORIES.map((c) => `${c.name} ${c.online} ${c.counter} ${c.online}`).sort());
  490 |     });
  491 | 
  492 |     await test.step('soumission par P1, validation par le SUPERADMIN, publication par P1', async () => {
  493 |         await actionWithConfirm(partner, cardOf(partner, r.e1.title, /^soumettre/i), /^soumettre/i);
  494 |         await expect(partner.locator('li, article, tr, section, div').filter({ has: partner.getByText(r.e1.title, { exact: true }) }).last()).toContainText(/en attente de validation/i);
  495 | 
  496 |         await admin.goto('/admin/events?status=EN_ATTENTE');
  497 |         await admin.getByRole('link', { name: new RegExp(escapeRe(r.e1.title)) }).click();
  498 |         await admin.waitForURL(/\/admin\/events\/[0-9a-f-]{36}/);
  499 |         await actionWithConfirm(admin, admin.locator('main'), /^valider/i);
  500 |         await expect(admin.getByText(/^validé$/i).first()).toBeVisible();
  501 | 
  502 |         await partner.goto('/partner/events');
  503 |         await actionWithConfirm(partner, cardOf(partner, r.e1.title, /^publier/i), /^publier/i);
  504 |         await expect(partner.locator('li, article, tr, section, div').filter({ has: partner.getByText(r.e1.title, { exact: true }) }).last()).toContainText(/publié/i);
  505 |     });
  506 | 
  507 |     await test.step('E2 de P1 à J+2 (RPC du lot 5), Standard 3 000 F : l’annulation de l’acte 7 ne touche pas E1', async () => {
  508 |         const day = dakarDayFrom(new Date(), 2);
  509 |         r.e2.id = await createPublishedEvent({
  510 |             partnerUserId: r.p1.userId,
  511 |             superadminId: await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email),
  512 |             title: r.e2.title,
  513 |             description: 'Concert de la recette destiné à être annulé : remboursement automatique. Données fictives.',
  514 |             startDate: day, startTime: '20:00:00', endDate: day, endTime: '23:00:00',
  515 |             location: 'Corniche de Ngor', city: 'Dakar', capacity: 100,
  516 |             imageUrl: await eventImageUrl(r.e1.id),
  517 |             category: { name: 'Standard', price: 3000, total: 50 },
  518 |         });
  519 |     });
  520 | });
  521 | 
  522 | test('acte 3 [partenaire] : invitation de K1, permission espèces, point d’entrée, PIN régisseur', async () => {
  523 |     const partner = known('P1');
  524 |     await partner.goto(`/partner/events/${r.e1.id}`);
  525 |     await openTab(partner, /^équipe/i);
  526 | 
  527 |     await test.step('invitation de K1 avec la permission espèces, SMS d’activation', async () => {
  528 |         // Finition 1 (E-14) : l'invitation passe dans la fenêtre « Inviter un contrôleur » (étape recalée, signalée)
  529 |         await partner.getByRole('button', { name: /^inviter un contrôleur$/i }).click();
  530 |         const inviteDialog = partner.getByRole('dialog', { name: /^inviter un contrôleur$/i });
  531 |         await inviteDialog.getByLabel(/^prénom/i).fill(r.k1.firstName);
  532 |         await inviteDialog.getByLabel(/^nom/i).first().fill('Controle');
  533 |         await inviteDialog.getByLabel(/^numéro de téléphone/i).fill(r.k1.local);
  534 |         await inviteDialog.getByRole('switch', { name: /^encaisser les espèces/i }).click();
  535 |         const invited = await expectRoute(partner, 'POST', '/api/partner/team/invite', () => inviteDialog.getByRole('button', { name: /^inviter$/i }).click(), 201, 'invitation du contrôleur');
  536 |         expect(String(invited.message ?? ''), 'SMS d’activation parti').toMatch(/^Invitation envoyée à .+ par SMS : code d’activation valable jusqu’au /);
  537 |     });
  538 | 
  539 |     await test.step('point d’entrée et permission espèces lus sur la fiche du contrôleur', async () => {
  540 |         // Finition 1 (E-14) : réglages dans la fenêtre « Modifier », un seul « Enregistrer » (étape recalée, signalée)
  541 |         const card = partner.getByRole('table', { name: /^contrôleurs de l’équipe$/i }).getByRole('row').filter({ hasText: r.k1.firstName }).first();
  542 |         await expect(card.getByText('Espèces autorisées').first(), 'espèces autorisées sur cet événement').toBeVisible();
  543 |         await card.getByRole('button', { name: /^modifier$/i }).first().click();
  544 |         const settings = partner.getByRole('dialog');
  545 |         await expect(settings.getByRole('switch', { name: /^encaisser les espèces/i }), 'permission espèces de cet événement').toHaveAttribute('aria-checked', 'true');
  546 |         await settings.getByLabel(/^point d.entrée/i).fill('Porte Ngor');
  547 |         await expectRoute(partner, 'PATCH', '/api/partner/team/settings', () => settings.getByRole('button', { name: /^enregistrer$/i }).click(), 200, 'point d’entrée');
  548 |         await expect(card.getByText('Point d’entrée : Porte Ngor').first(), 'résumé exact de la ligne').toBeVisible();
  549 |     });
  550 | 
  551 |     await test.step('PIN régisseur généré, affiché une fois', async () => {
  552 |         await openTab(partner, /^caisse/i);
  553 |         await partner.getByRole('button', { name: /^générer le code pin$/i }).click();
  554 |         await expectRoute(partner, 'POST', `/api/partner/events/${r.e1.id}/regisseur-pin`, () => partner.getByRole('alertdialog').getByRole('button', { name: /^générer le code$/i }).click(), 200, 'génération du PIN');
  555 |         const dialog = partner.getByRole('dialog', { name: /^nouveau code pin régisseur$/i });
  556 |         await expect(dialog).toBeVisible();
  557 |         r.pin = (await dialog.getByLabel(/^code pin/i).innerText()).trim();
  558 |         expect(r.pin, 'PIN affiché à sa génération').toMatch(/^\d{4,8}$/);
  559 |         await dialog.getByRole('button', { name: /^j’ai noté le code$/i }).click();
  560 |         await expect(partner.getByText(/un code est en place/i)).toBeVisible();
  561 |     });
  562 | });
  563 | 
  564 | test('acte 4 [client] : découverte, fiche, refus direct, inscription depuis l’achat, achats, Mes billets, transfert', async ({ browser }, testInfo) => {
  565 |     const client = await asNew(browser, testInfo, 'C1');
  566 |     const standard = (): RegExp => /ajouter un billet standard/i;
  567 | 
  568 |     await test.step('visiteur : recherche, ville, fiche avec programme et infos pratiques (A15), catégories hors ligne absentes', async () => {
  569 |         await client.goto('/explore');
> 570 |         await client.getByLabel(/^rechercher un événement/i).fill(r.e1.title);
      |                                                              ^ Error: locator.fill: Error: strict mode violation: getByLabel(/^rechercher un événement/i) resolved to 2 elements:
  571 |         await client.getByLabel(/^ville/i).selectOption({ label: 'Dakar' });
  572 |         await expect(client.getByRole('link', { name: /Nuit du Sabar/ }), 'recherche : un autre événement de Dakar disparaît').toHaveCount(0);
  573 |         // Design 1b : catalogue d'Explorer en cache 60 s (servi périmé une fois puis renouvelé) : l'événement publié à l'acte
  574 |         // précédent peut manquer au plus une minute ; la page est rechargée (filtres gardés dans l'adresse) jusqu'à 90 s.
  575 |         const e1Link = client.getByRole('link', { name: new RegExp(escapeRe(r.e1.title)) }).first();
  576 |         await expect(async () => {
  577 |             if (await e1Link.count() === 0) await client.reload();
  578 |             await expect(e1Link).toBeVisible({ timeout: 5_000 });
  579 |         }, 'recherche : l’événement publié apparaît (cache de 60 s)').toPass({ timeout: 90_000, intervals: [5_000, 10_000, 15_000] });
  580 |         await e1Link.click();
  581 |         await client.waitForURL(new RegExp(`/events/${r.e1.id}`));
  582 |         await expect(client.getByRole('heading', { level: 1, name: r.e1.title })).toBeVisible();
  583 | 
  584 |         await expect(client.getByRole('heading', { name: /^programme$/i }), 'A15 : section Programme').toBeVisible();
  585 |         await expect(client.getByText(PROGRAM.title, { exact: true }), 'A15 : ligne du programme').toBeVisible();
  586 |         await expect(client.getByText(PROGRAM.participant), 'A15 : artiste du programme').toBeVisible();
  587 |         await expect(client.getByRole('heading', { name: /^lieu et accès$/i }), 'A15 : section des infos pratiques').toBeVisible();
  588 |         // Design 1b : l'adresse est affichée avec la ville (« 12, route de la Corniche, Ngor · Dakar ») : texte contenu
  589 |         await expect(client.getByText(PRACTICAL.address).first(), `A15 : info pratique « ${PRACTICAL.address} »`).toBeVisible();
  590 |         for (const text of [PRACTICAL.access, PRACTICAL.parking, PRACTICAL.rules]) {
  591 |             await expect(client.getByText(text, { exact: true }), `A15 : info pratique « ${text} »`).toBeVisible();
  592 |         }
  593 | 
  594 |         await expect(client.getByRole('button', { name: standard() }), 'Standard en vente en ligne').toBeVisible();
  595 |         await expect(client.getByRole('button', { name: /ajouter un billet découverte/i }), 'Découverte en vente en ligne').toBeVisible();
  596 |         await expect(client.getByRole('button', { name: /ajouter un billet sur place/i }), 'Sur place absente de la vente en ligne').toHaveCount(0);
  597 |         await expect(client.getByRole('button', { name: /ajouter un billet invitations/i }), 'Invitations absente de la vente en ligne').toHaveCount(0);
  598 |         await expect(client.getByRole('heading', { name: 'Sur place', exact: true }), 'Sur place absente de la fiche').toHaveCount(0);
  599 |     });
  600 | 
  601 |     await test.step('inscription depuis l’achat : numéro, code, profil, retour sur la fiche', async () => {
  602 |         await client.getByRole('button', { name: standard() }).click();
  603 |         await client.getByRole('button', { name: /^acheter 1 billet \(/i }).click();
  604 |         await client.waitForURL(/\/login\?redirect=/);
  605 |         await client.getByRole('link', { name: /^créer un compte client$/i }).click();
  606 |         await client.waitForURL(/\/register\?redirect=/);
  607 |         const seen = await smsSeen(r.c1.phone);
  608 |         await client.locator('#inscription-telephone').fill(r.c1.local);
  609 |         await client.getByRole('button', { name: /^recevoir le code par sms$/i }).click();
  610 |         await expect(client.getByText(/^code reçu par sms$/i)).toBeVisible();
  611 |         await fillOtp(client, await smsCode(r.c1.phone, seen, 'inscription du client'));
  612 |         await client.getByLabel(/^prénom/i).fill(r.c1.firstName);
  613 |         await client.getByLabel(/^nom/i).fill('Recette');
  614 |         await client.getByLabel(/^mot de passe/i).first().fill(TEST_PASSWORD);
  615 |         await acceptSignupTerms(client, 'client'); // lot « Légal A »
  616 |         await client.getByRole('button', { name: /^créer mon compte$/i }).click();
  617 |         await client.waitForURL(new RegExp(`/events/${r.e1.id}`), { timeout: 30_000 });
  618 |     });
  619 | 
  620 |     await test.step('appel direct de l’API sur une catégorie non vendue en ligne : refus 400', async () => {
  621 |         const { data, error } = await serviceClient().from('users').select('id').in('phone', [r.c1.phone, r.c1.phone.slice(1)]).single();
  622 |         if (error || !data) throw new Error(`[e2e] compte de C1 : ${error?.message ?? 'introuvable'}`);
  623 |         r.c1.userId = String(data.id);
  624 |         const refused = await client.evaluate(async ({ eventId, categoryId, phone, key }) => {
  625 |             const res = await fetch('/api/checkout', {
  626 |                 method: 'POST',
  627 |                 headers: { 'Content-Type': 'application/json', 'Idempotency-Key': key },
  628 |                 body: JSON.stringify({ eventId, items: [{ categoryId, quantity: 1 }], operator: 'WAVE', payerPhone: phone, legal: { conditionsVersion: '1.0', noWithdrawal: true } }), // lot « Légal A »
  629 |             });
  630 |             return { status: res.status, body: (await res.json()) as { code?: string; problems?: Array<{ code?: string }> } };
  631 |         }, { eventId: r.e1.id, categoryId: r.e1.categories['Sur place'], phone: r.c1.local, key: `recette-${randomUUID()}` });
  632 |         expect(refused.status, `achat direct refusé : ${JSON.stringify(refused.body)}`).toBe(400);
  633 |         expect(refused.body.problems?.map((p) => p.code), `motif du refus : ${JSON.stringify(refused.body)}`).toEqual(['CATEGORY_NOT_SOLD_ONLINE']);
  634 |     });
  635 | 
  636 |     await test.step('achat de 2 Standard, puis achat gratuit', async () => {
  637 |         const [std1, std2] = await buyThroughUi(client, r.e1.id, 'Standard', 2, r.c1.local);
  638 |         r.tickets.std1 = std1;
  639 |         r.tickets.std2 = std2;
  640 | 
  641 |         await Promise.all([client.waitForResponse((res) => pathOf(res.url()) === '/api/auth/me'), client.goto(`/events/${r.e1.id}`)]); // session lue : sinon « Réserver » renvoie à la connexion (app/events/[id]/page.tsx:619)
  642 |         await client.getByRole('button', { name: /ajouter un billet découverte/i }).click();
  643 |         await client.getByRole('button', { name: /^réserver 1 billet gratuit$/i }).click();
  644 |         await client.waitForURL(/\/tickets(\?|$)/);
  645 |         const free = await ticketsOf(r.e1.id, r.c1.userId, r.e1.categories['Découverte']);
  646 |         expect(free.length, 'un billet gratuit émis').toBe(1);
  647 |         r.tickets.free = free[0];
  648 |     });
  649 | 
  650 |     await test.step('Mes billets, service worker autorisé : codes de la veille enregistrés, lot relevé avant le transfert', async () => {
  651 |         const context = await openAnonymousContext(browser, testInfo, 'clair', { storageState: await client.context().storageState(), serviceWorkers: 'allow' });
  652 |         const sw = adopt('C1-hors-ligne', context, await context.newPage());
  653 |         const [n1, n2, nFree] = await ticketNumbers([r.tickets.std1, r.tickets.std2, r.tickets.free]);
  654 |         Object.assign(r.numbers, { std1: n1, std2: n2, free: nFree });
  655 |         await sw.goto('/tickets');
  656 |         for (const number of [n1, n2, nFree]) {
  657 |             const card = sw.locator('li, article').filter({ hasText: number }).last();
  658 |             await expect(card, `carte du billet ${number} dans Mes billets`).toBeVisible({ timeout: 45_000 });
  659 |             await expect(card.locator('[data-ev-offline-state]'), `billet ${number} : « Disponible hors ligne »`).toHaveAttribute('data-ev-offline-state', 'available', { timeout: 60_000 });
  660 |         }
  661 |         const lots = await readStoredLots(sw, r.tickets.std2);
  662 |         expect(lots.length, 'lot du billet à transférer dans IndexedDB').toBe(1);
  663 |         r.oldLot = lots[0];
  664 |     });
  665 | 
  666 |     await test.step('transfert du 2e billet au second client, acceptation', async () => {
  667 |         const recipient = verifyHolderPhone('client-bis');
  668 |         console.log(`[e2e][recette] numéro du second client ${recipient.changed ? 'marqué vérifié' : 'déjà vérifié'}`);
  669 |         await client.goto('/tickets');
  670 |         const card = client.locator('li, article').filter({ hasText: r.numbers.std2 }).last();
```
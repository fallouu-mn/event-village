# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: recette.spec.ts >> acte 8 [admin] : supervision et relance d’une notification, remboursement bloqué relancé (A3), événement et partenaire suspendus
- Location: e2e/recette.spec.ts:1076:5

# Error details

```
TimeoutError: page.waitForURL: Timeout 45000ms exceeded.
=========================== logs ===========================
waiting for navigation until "load"
  navigated to "http://localhost:3000/admin/partners?partenaires=ALL&dossier=c14c846e-314d-4294-85f0-d785eccf113c"
============================================================
```

# Page snapshot

```yaml
- generic [ref=f5e1]:
  - generic [ref=f5e2]:
    - complementary [ref=f5e4]:
      - generic [ref=f5e5]:
        - link "Event Village, accueil" [ref=f5e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f5e8]: Event Village
        - button "Replier la barre latérale" [expanded] [ref=f5e11] [cursor=pointer]
      - navigation "Navigation principale" [ref=f5e16]:
        - generic [ref=f5e17]: Administration
        - link "Tableau de bord" [ref=f5e22] [cursor=pointer]:
          - /url: /admin/dashboard
        - generic [ref=f5e29]:
          - paragraph [ref=f5e30]: Gestion
          - generic [ref=f5e31]:
            - link "Événements" [ref=f5e32] [cursor=pointer]:
              - /url: /admin/events
            - link "Partenaires" [ref=f5e36] [cursor=pointer]:
              - /url: /admin/partners
            - link "Support billets" [ref=f5e42] [cursor=pointer]:
              - /url: /admin/support
            - link "Comptes" [ref=f5e46] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=f5e53] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=f5e59] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=f5e65] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=f5e70] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=f5e75] [cursor=pointer]:
              - /url: /admin/signalements
            - link "Avis" [ref=f5e79] [cursor=pointer]:
              - /url: /admin/avis
        - generic [ref=f5e83]:
          - paragraph [ref=f5e84]: Finances
          - generic [ref=f5e85]:
            - link "Finance" [ref=f5e86] [cursor=pointer]:
              - /url: /admin/finance
            - link "Retraits" [ref=f5e90] [cursor=pointer]:
              - /url: /admin/retraits
            - link "Abonnements" [ref=f5e95] [cursor=pointer]:
              - /url: /admin/abonnements
            - link "Mise en avant" [ref=f5e99] [cursor=pointer]:
              - /url: /admin/mise-en-avant
        - generic [ref=f5e104]:
          - paragraph [ref=f5e105]: Engagement
          - generic [ref=f5e106]:
            - link "Parrainage" [ref=f5e107] [cursor=pointer]:
              - /url: /admin/referral
            - link "Commissions" [ref=f5e112] [cursor=pointer]:
              - /url: /admin/commissions
            - link "Campagnes" [ref=f5e120] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=f5e125] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=f5e129]:
          - paragraph [ref=f5e130]: Système
          - generic [ref=f5e131]:
            - link "Réglages" [ref=f5e132] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=f5e137] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=f5e143] [cursor=pointer]:
              - /url: /admin/audit
            - link "Notifications" [ref=f5e148] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Sécurité du compte" [ref=f5e155] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=f5e161] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e166]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=f5e167] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e169]: ES
          - generic [ref=f5e170]:
            - generic [ref=f5e171]: Elhadji SuperAdmin
            - generic [ref=f5e172]: Super-administrateur
        - generic [ref=f5e173]:
          - button "Se déconnecter" [ref=f5e174] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f5e179] [cursor=pointer]':
            - generic [ref=f5e180]: "Mode d'affichage :"
            - generic [ref=f5e181]: passer en mode sombre
    - generic [ref=f5e187]:
      - banner [ref=f5e188]:
        - link "Rechercher un événement…" [ref=f5e190] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f5e195]:
          - button "Notifications, 99+ non lues" [ref=f5e197] [cursor=pointer]:
            - generic [ref=f5e201]: 99+
          - button "Elhadji SuperAdmin" [ref=f5e203] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e204]: ES
      - main [ref=f5e206]:
        - generic [ref=f5e208]:
          - generic [ref=f5e210]:
            - generic [ref=f5e211]:
              - heading "Partenaires" [level=1] [ref=f5e212]
              - paragraph [ref=f5e213]: Candidatures et dossiers des organisateurs, restaurants et gestionnaires de salles.
            - button "Actualiser" [ref=f5e215] [cursor=pointer]
          - region [ref=f5e223]:
            - generic [ref=f5e224]:
              - heading "Candidatures des partenaires" [level=2] [ref=f5e225]
              - paragraph [ref=f5e226]: Validez ou refusez les organisateurs, restaurants et gestionnaires de salles après examen de leur dossier.
            - tablist "Statut des candidatures" [ref=f5e228]:
              - tab "En attente , 0" [ref=f5e229] [cursor=pointer]:
                - generic [ref=f5e230]: En attente
                - generic [ref=f5e231]:
                  - generic [ref=f5e232]: ","
                  - text: "0"
              - tab "Validés , 7" [ref=f5e233] [cursor=pointer]:
                - generic [ref=f5e234]: Validés
                - generic [ref=f5e235]:
                  - generic [ref=f5e236]: ","
                  - text: "7"
              - tab "Refusés , 0" [ref=f5e237] [cursor=pointer]:
                - generic [ref=f5e238]: Refusés
                - generic [ref=f5e239]:
                  - generic [ref=f5e240]: ","
                  - text: "0"
              - tab "Tous , 7" [selected] [ref=f5e241] [cursor=pointer]:
                - generic [ref=f5e242]: Tous
                - generic [ref=f5e243]:
                  - generic [ref=f5e244]: ","
                  - text: "7"
            - tabpanel "Tous , 7" [ref=f5e245]:
              - region "Candidatures des partenaires" [ref=f5e247]:
                - table [ref=f5e248]:
                  - caption [ref=f5e249]: Candidatures des partenaires
                  - rowgroup [ref=f5e250]:
                    - row [ref=f5e251]:
                      - columnheader "Partenaire" [ref=f5e252]
                      - columnheader "Responsable" [ref=f5e253]
                      - columnheader "Statut" [ref=f5e254]
                      - columnheader "Inscrit le" [ref=f5e255]
                      - columnheader "Actions" [ref=f5e256]
                  - rowgroup [ref=f5e257]:
                    - row [ref=f5e258]:
                      - cell "Recette Productions 02.41.43 Recette Productions 02.41.43 (enseigne) Organisateur" [ref=f5e259]:
                        - generic [ref=f5e260]:
                          - generic [ref=f5e261]: Recette Productions 02.41.43
                          - generic [ref=f5e262]: Recette Productions 02.41.43 (enseigne)
                          - generic [ref=f5e263]: Organisateur
                      - cell "Mame Recette +221779703343 Dakar" [ref=f5e266]:
                        - generic [ref=f5e267]:
                          - generic [ref=f5e268]: Mame Recette
                          - generic [ref=f5e269]: "+221779703343"
                          - generic [ref=f5e270]: Dakar
                      - cell "Validé" [ref=f5e271]
                      - cell [ref=f5e274]:
                        - time [ref=f5e275]: dim. 13 déc. 2026 à 02:41
                      - cell [ref=f5e276]:
                        - button "Dossier" [ref=f5e278] [cursor=pointer]
                    - row [ref=f5e284]:
                      - cell "Teranga Découvertes Organisateur" [ref=f5e285]:
                        - generic [ref=f5e286]:
                          - generic [ref=f5e287]: Teranga Découvertes
                          - generic [ref=f5e288]: Organisateur
                      - cell "Ndèye Gning +221700000109 Rufisque" [ref=f5e291]:
                        - generic [ref=f5e292]:
                          - generic [ref=f5e293]: Ndèye Gning
                          - generic [ref=f5e294]: "+221700000109"
                          - generic [ref=f5e295]: Rufisque
                      - cell "Validé" [ref=f5e296]
                      - cell [ref=f5e299]:
                        - time [ref=f5e300]: dim. 13 déc. 2026 à 02:11
                      - cell [ref=f5e301]:
                        - button "Dossier" [ref=f5e303] [cursor=pointer]
                    - row [ref=f5e309]:
                      - cell "Atelier Petite-Côte Petite-Côte Événements Organisateur" [ref=f5e310]:
                        - generic [ref=f5e311]:
                          - generic [ref=f5e312]: Atelier Petite-Côte
                          - generic [ref=f5e313]: Petite-Côte Événements
                          - generic [ref=f5e314]: Organisateur
                      - cell "Khady Sarr +221700000103 Mbour" [ref=f5e317]:
                        - generic [ref=f5e318]:
                          - generic [ref=f5e319]: Khady Sarr
                          - generic [ref=f5e320]: "+221700000103"
                          - generic [ref=f5e321]: Mbour
                      - cell "Validé" [ref=f5e322]
                      - cell [ref=f5e325]:
                        - time [ref=f5e326]: dim. 13 déc. 2026 à 02:11
                      - cell [ref=f5e327]:
                        - button "Dossier" [ref=f5e329] [cursor=pointer]
                    - row [ref=f5e335]:
                      - cell "Sine-Saloum Culture & Loisirs Saloum Culture Organisateur" [ref=f5e336]:
                        - generic [ref=f5e337]:
                          - generic [ref=f5e338]: Sine-Saloum Culture & Loisirs
                          - generic [ref=f5e339]: Saloum Culture
                          - generic [ref=f5e340]: Organisateur
                      - cell "Ousmane Faye +221700000102 Kaolack" [ref=f5e343]:
                        - generic [ref=f5e344]:
                          - generic [ref=f5e345]: Ousmane Faye
                          - generic [ref=f5e346]: "+221700000102"
                          - generic [ref=f5e347]: Kaolack
                      - cell "Validé" [ref=f5e348]
                      - cell [ref=f5e351]:
                        - time [ref=f5e352]: dim. 13 déc. 2026 à 02:11
                      - cell [ref=f5e353]:
                        - button "Dossier" [ref=f5e355] [cursor=pointer]
                    - row [ref=f5e361]:
                      - cell "Baobab Scène Productions Baobab Scène Organisateur" [ref=f5e362]:
                        - generic [ref=f5e363]:
                          - generic [ref=f5e364]: Baobab Scène Productions
                          - generic [ref=f5e365]: Baobab Scène
                          - generic [ref=f5e366]: Organisateur
                      - cell "Mariama Ndiaye +221700000101 Dakar" [ref=f5e369]:
                        - generic [ref=f5e370]:
                          - generic [ref=f5e371]: Mariama Ndiaye
                          - generic [ref=f5e372]: "+221700000101"
                          - generic [ref=f5e373]: Dakar
                      - cell "Validé" [ref=f5e374]
                      - cell [ref=f5e377]:
                        - time [ref=f5e378]: dim. 13 déc. 2026 à 02:11
                      - cell [ref=f5e379]:
                        - button "Dossier" [ref=f5e381] [cursor=pointer]
                    - row [ref=f5e387]:
                      - cell "TEST Organisateur B Orga B (test) Organisateur" [ref=f5e388]:
                        - generic [ref=f5e389]:
                          - generic [ref=f5e390]: TEST Organisateur B
                          - generic [ref=f5e391]: Orga B (test)
                          - generic [ref=f5e392]: Organisateur
                      - cell "Bassirou OrgaB +221700000004 Thiès" [ref=f5e395]:
                        - generic [ref=f5e396]:
                          - generic [ref=f5e397]: Bassirou OrgaB
                          - generic [ref=f5e398]: "+221700000004"
                          - generic [ref=f5e399]: Thiès
                      - cell "Validé" [ref=f5e400]
                      - cell [ref=f5e403]:
                        - time [ref=f5e404]: dim. 13 déc. 2026 à 02:10
                      - cell [ref=f5e405]:
                        - button "Dossier" [ref=f5e407] [cursor=pointer]
                    - row [ref=f5e413]:
                      - cell "TEST Organisateur A Orga A (test) Organisateur" [ref=f5e414]:
                        - generic [ref=f5e415]:
                          - generic [ref=f5e416]: TEST Organisateur A
                          - generic [ref=f5e417]: Orga A (test)
                          - generic [ref=f5e418]: Organisateur
                      - cell "Aïssatou OrgaA +221700000003 Dakar" [ref=f5e421]:
                        - generic [ref=f5e422]:
                          - generic [ref=f5e423]: Aïssatou OrgaA
                          - generic [ref=f5e424]: "+221700000003"
                          - generic [ref=f5e425]: Dakar
                      - cell "Validé" [ref=f5e426]
                      - cell [ref=f5e429]:
                        - time [ref=f5e430]: dim. 13 déc. 2026 à 02:10
                      - cell [ref=f5e431]:
                        - button "Dossier" [ref=f5e433] [cursor=pointer]
  - alert [ref=f5e439]
  - dialog [ref=f5e442]:
    - generic [ref=f5e443]:
      - generic [ref=f5e450]:
        - heading "Dossier du partenaire" [level=2] [ref=f5e451]
        - paragraph [ref=f5e452]: Recette Productions 02.41.43
      - button "Fermer" [ref=f5e453] [cursor=pointer]
    - generic [ref=f5e459]:
      - generic [ref=f5e460]:
        - generic [ref=f5e461]: Validé
        - generic [ref=f5e463]: Organisateur
      - region [ref=f5e465]:
        - heading "Structure" [level=3] [ref=f5e466]
        - generic [ref=f5e467]:
          - generic [ref=f5e468]:
            - term [ref=f5e469]: Raison sociale
            - definition [ref=f5e470]: Recette Productions 02.41.43
          - generic [ref=f5e471]:
            - term [ref=f5e472]: Nom commercial
            - definition [ref=f5e473]: Recette Productions 02.41.43 (enseigne)
          - generic [ref=f5e474]:
            - term [ref=f5e475]: Ville
            - definition [ref=f5e476]: Dakar
          - generic [ref=f5e480]:
            - term [ref=f5e481]: Adresse
            - definition [ref=f5e482]: 12, route de la Corniche, Ngor
          - generic [ref=f5e483]:
            - term [ref=f5e484]: NINEA
            - definition [ref=f5e485]: Non renseigné
          - generic [ref=f5e486]:
            - term [ref=f5e487]: RCCM
            - definition [ref=f5e488]: Non renseigné
      - region [ref=f5e489]:
        - heading "Responsable du compte" [level=3] [ref=f5e490]
        - generic [ref=f5e491]:
          - generic [ref=f5e492]:
            - term [ref=f5e493]: Nom
            - definition [ref=f5e494]: Mame Recette
          - generic [ref=f5e495]:
            - term [ref=f5e496]:
              - text: Téléphone
              - generic [ref=f5e497]: Numéro vérifié
            - definition [ref=f5e503]:
              - link "+221779703343" [active] [ref=f5e504] [cursor=pointer]:
                - /url: tel:+221779703343
          - generic [ref=f5e507]:
            - term [ref=f5e508]: Email
            - definition [ref=f5e509]:
              - link "p1.9703343@recette.eventvillage.local" [ref=f5e510] [cursor=pointer]:
                - /url: mailto:p1.9703343@recette.eventvillage.local
      - region [ref=f5e514]:
        - heading "Présentation de l’activité" [level=3] [ref=f5e515]
        - paragraph [ref=f5e516]: Organisateur de la recette de la billetterie. Données fictives.
      - region [ref=f5e517]:
        - heading "Pièces justificatives" [level=3] [ref=f5e518]
        - generic [ref=f5e519]:
          - generic [ref=f5e520]:
            - generic [ref=f5e526]:
              - paragraph [ref=f5e527]: Pièce d’identité
              - paragraph [ref=f5e528]: Document téléversé
            - button "Ouvrir la pièce d’identité dans un nouvel onglet" [ref=f5e529] [cursor=pointer]:
              - generic [ref=f5e530]: Ouvrir
          - generic [ref=f5e536]:
            - generic [ref=f5e542]:
              - paragraph [ref=f5e543]: NINEA ou RCCM
              - paragraph [ref=f5e544]: Document téléversé
            - button "Ouvrir le NINEA ou le RCCM dans un nouvel onglet" [ref=f5e545] [cursor=pointer]:
              - generic [ref=f5e546]: Ouvrir
    - generic [ref=f5e552]:
      - button "Fermer" [ref=f5e553] [cursor=pointer]
      - button "Suspendre" [ref=f5e555] [cursor=pointer]
```

# Test source

```ts
  1066 |         await videoPlaying(controller, 'retour au contrôle après la clôture de caisse');
  1067 |         await expectScan(controller, await livePayload(invitee, ticketId), 'invitation réclamée', 'valid');
  1068 |         expect(await ticketStatus(ticketId), 'invitation compostée').toBe('UTILISE');
  1069 |     });
  1070 | 
  1071 |     await test.step('invariants (a) à (t)', async () => {
  1072 |         await assertInvariants('recette-invitation');
  1073 |     });
  1074 | });
  1075 | 
  1076 | test('acte 8 [admin] : supervision et relance d’une notification, remboursement bloqué relancé (A3), événement et partenaire suspendus', async ({ browser }, testInfo) => {
  1077 |     const partner = known('P1');
  1078 |     const superadmin = await asRole(browser, testInfo, 'fumee-superadmin');
  1079 |     const admin = await asRole(browser, testInfo, 'admin');
  1080 |     const { failedId } = readDemoIds().notifications;
  1081 | 
  1082 |     await test.step('supervision /admin/notifications, ligne en échec, relance', async () => {
  1083 |         await admin.goto('/admin/notifications?status=FAILED');
  1084 |         await expect(admin.getByRole('link', { name: /^voir le détail/i }).first(), 'ligne en échec dans la liste').toBeVisible();
  1085 |         await admin.goto(`/admin/notifications/${failedId}`);
  1086 |         await admin.getByRole('button', { name: /^relancer$/i }).click();
  1087 |         const confirm = admin.getByRole('alertdialog');
  1088 |         await expect(confirm).toBeVisible();
  1089 |         await expectRoute(admin, 'POST', `/api/admin/notifications/${failedId}/retry`, () => confirm.getByRole('button', { name: /^relancer$/i }).click(), 200, 'relance de la notification');
  1090 |         const { data, error } = await serviceClient().from('notification_outbox').select('status').eq('id', failedId).single();
  1091 |         if (error || !data) throw new Error(`[e2e] ligne ${failedId} : ${error?.message ?? 'introuvable'}`);
  1092 |         expect(String(data.status), 'ligne relancée, plus en échec').not.toBe('FAILED');
  1093 |     });
  1094 | 
  1095 |     await test.step('A3 : solde du faux SamirPay à 0, remboursement bloqué à l’écran du partenaire', async () => {
  1096 |         const emptied = await fakeServices('/__test/samirpay/balance', { solde: 0 });
  1097 |         expect(emptied.status, `solde vidé : ${JSON.stringify(emptied.json)}`).toBe(200);
  1098 |         await refundOnScreen(partner, r.numbers.refundBlocked, `Recette ${STAMP} : solde insuffisant`, /^remboursement enregistré, versement en attente$/i);
  1099 |         expect(await ticketStatus(r.tickets.refundBlocked), 'billet en attente du versement').toBe('REMBOURSEMENT_EN_COURS');
  1100 |     });
  1101 | 
  1102 |     await test.step('A3 : solde rétabli, « Renvoyer » avec justification sur /admin/finance, billet remboursé', async () => {
  1103 |         const restored = await fakeServices('/__test/samirpay/balance', { solde: FAKE_BALANCE });
  1104 |         expect(restored.status, `solde rétabli : ${JSON.stringify(restored.json)}`).toBe(200);
  1105 |         await superadmin.goto('/admin/finance');
  1106 |         // Lot 9 bis (R1, R9, R10, B1 à B4) : « Versements à reprendre », renvoi justifié par la route resend (retry supprimée)
  1107 |         const panel = superadmin.locator('section').filter({ has: superadmin.getByRole('heading', { name: /^versements à reprendre$/i }) });
  1108 |         const row = panel.locator('tr').filter({ hasText: r.e1.title });
  1109 |         await expect(row, 'versement bloqué dans la liste').toBeVisible();
  1110 |         await expect(row, 'motif en français').toContainText(/solde du compte partenaire samirpay insuffisant/i);
  1111 |         await row.getByRole('button', { name: /^renvoyer le versement/i }).click();
  1112 |         const confirm = superadmin.getByRole('alertdialog', { name: /^renvoyer ce versement/i });
  1113 |         await expect(confirm).toBeVisible();
  1114 |         await confirm.getByLabel(/^justification/i).fill(`Recette ${STAMP} : solde SamirPay rétabli, versement renvoyé`);
  1115 |         const resent = await expectRoute(superadmin, 'POST', /^\/api\/admin\/cashouts\/[^/]+\/resend$/, () => confirm.getByRole('button', { name: /^renvoyer$/i }).click(), 200, 'renvoi du versement');
  1116 |         expect(resent.ok, `réponse du renvoi : ${JSON.stringify(resent)}`).toBe(true);
  1117 |         await expect(panel.getByText(/^versement (confirmé|envoyé)$/i).first(), 'renvoi annoncé').toBeVisible();
  1118 |         await expect(row, 'la ligne quitte la liste').toHaveCount(0);
  1119 |         await expect.poll(() => ticketStatus(r.tickets.refundBlocked), { message: 'billet remboursé après le renvoi', timeout: 15_000 }).toBe('REMBOURSE');
  1120 |         const { data: audit, error: auditErr } = await serviceClient().from('audit_logs').select('metadata').eq('action', 'CASHOUT_RESENT')
  1121 |             .filter('metadata->>reason', 'eq', `Recette ${STAMP} : solde SamirPay rétabli, versement renvoyé`);
  1122 |         if (auditErr) throw new Error(`[e2e] journal du renvoi : ${auditErr.message}`);
  1123 |         expect((audit ?? []).length, 'renvoi journalisé avec sa justification (CASHOUT_RESENT)').toBe(1);
  1124 |     });
  1125 | 
  1126 |     await test.step('E3 de P1 publié à J+3 (RPC du lot 5) : la cascade de la suspension de P1 le suspendra (R5)', async () => {
  1127 |         const day = dakarDayFrom(new Date(), 3);
  1128 |         r.e3.id = await createPublishedEvent({
  1129 |             partnerUserId: r.p1.userId,
  1130 |             superadminId: await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email),
  1131 |             title: r.e3.title,
  1132 |             description: 'Concert de la recette publié, suspendu avec son organisateur puis jamais rouvert. Données fictives.',
  1133 |             startDate: day, startTime: '20:00:00', endDate: day, endTime: '23:00:00',
  1134 |             location: 'Corniche de Ngor', city: 'Dakar', capacity: 100,
  1135 |             imageUrl: await eventImageUrl(r.e1.id),
  1136 |             category: { name: 'Standard', price: 3000, total: 50 },
  1137 |         });
  1138 |     });
  1139 | 
  1140 |     await test.step('suspension de E1 sur sa fiche, avec motif : plus de vente, bandeau public', async () => {
  1141 |         await superadmin.goto(`/admin/events/${r.e1.id}`);
  1142 |         await superadmin.getByRole('button', { name: /^suspendre/i }).click();
  1143 |         const dialog = superadmin.getByRole('dialog', { name: /^suspendre l’événement$/i });
  1144 |         await expect(dialog).toBeVisible();
  1145 |         await dialog.getByLabel(/^motif de la suspension/i).fill(`Recette ${STAMP} : contrôle de l’organisateur`);
  1146 |         await expectRoute(superadmin, 'POST', /^\/api\/admin\/events\/[^/]+\/transition$/, () => dialog.getByRole('button', { name: /^suspendre/i }).click(), 200, 'suspension de E1');
  1147 |         const { data, error } = await serviceClient().from('events').select('status').eq('id', r.e1.id).single();
  1148 |         if (error || !data) throw new Error(`[e2e] statut de E1 : ${error?.message ?? 'introuvable'}`);
  1149 |         expect(String(data.status), 'E1 suspendu').toBe('SUSPENDU');
  1150 |         const visitor = known('visiteur');
  1151 |         await visitor.goto(`/events/${r.e1.id}`);
  1152 |         await expect(visitor.getByText(/n’est plus disponible/i).first(), 'page neutre (carte B3, décision du client du 25/11)').toBeVisible();
  1153 |         await expect(visitor.getByRole('button', { name: /ajouter un billet/i }), 'plus aucune vente').toHaveCount(0);
  1154 |     });
  1155 | 
  1156 |     await test.step('suspension de P1 depuis sa fiche partenaire, avec motif : cascade sur E3, session refusée', async () => {
  1157 |         // Lot 9 bis (R6, R55) : /admin/users renvoie vers la fiche partenaire, seule à suspendre une partenaire, avec un motif
  1158 |         await superadmin.goto('/admin/users');
  1159 |         await superadmin.getByPlaceholder(/rechercher par nom/i).fill(r.p1.local);
  1160 |         const row = superadmin.locator('li, article, tr, section, div')
  1161 |             .filter({ has: superadmin.getByText(r.p1.phone, { exact: true }) })
  1162 |             .filter({ has: superadmin.getByRole('link', { name: /^voir la fiche partenaire$/i }) })
  1163 |             .last();
  1164 |         await expect(row.getByRole('button', { name: /^suspendre$/i }), 'aucune suspension d’une partenaire depuis la liste des comptes').toHaveCount(0);
  1165 |         await row.getByRole('link', { name: /^voir la fiche partenaire$/i }).click();
> 1166 |         await superadmin.waitForURL(/\/admin\/dashboard\?.*dossier=/);
       |                          ^ TimeoutError: page.waitForURL: Timeout 45000ms exceeded.
  1167 |         const dossier = superadmin.getByRole('dialog', { name: /^dossier du partenaire/i });
  1168 |         await expect(dossier, 'fiche de P1 ouverte par le lien profond').toBeVisible({ timeout: 30_000 });
  1169 |         await dossier.getByRole('button', { name: /^suspendre$/i }).click();
  1170 |         const box = superadmin.getByRole('dialog', { name: /^suspendre le partenaire$/i }).or(superadmin.getByRole('alertdialog', { name: /^suspendre le partenaire$/i }));
  1171 |         await expect(box).toBeVisible();
  1172 |         await box.getByLabel(/^motif de la suspension/i).fill(`Recette ${STAMP} : contrôle de l’organisateur`);
  1173 |         await expectRoute(superadmin, 'PATCH', /^\/api\/admin\/partners\/[^/]+\/status$/, () => box.getByRole('button', { name: /^suspendre le partenaire$/i }).click(), 200, 'suspension de P1');
  1174 | 
  1175 |         const { data: fiche, error: ficheErr } = await serviceClient().from('partners').select('id, status').eq('user_id', r.p1.userId).single();
  1176 |         if (ficheErr || !fiche) throw new Error(`[e2e] fiche de P1 : ${ficheErr?.message ?? 'introuvable'}`);
  1177 |         expect(String(fiche.status), 'fiche de P1').toBe('SUSPENDU');
  1178 |         const { data, error } = await serviceClient().from('users').select('status').eq('id', r.p1.userId).single();
  1179 |         if (error || !data) throw new Error(`[e2e] compte de P1 : ${error?.message ?? 'introuvable'}`);
  1180 |         expect(String(data.status), 'compte de P1').toBe('SUSPENDU');
  1181 |         // R5 : la cascade suspend les événements publiés (E3) et en garde la trace ; E1, suspendu avant par l'admin, n'en a pas
  1182 |         const { data: events, error: eventsErr } = await serviceClient().from('events').select('id, status').in('id', [r.e1.id, r.e3.id]);
  1183 |         if (eventsErr) throw new Error(`[e2e] événements de P1 : ${eventsErr.message}`);
  1184 |         expect((events ?? []).map((e) => `${e.id === r.e3.id ? 'E3' : 'E1'} ${String(e.status)}`).sort(), 'E1 et E3 suspendus').toEqual(['E1 SUSPENDU', 'E3 SUSPENDU']);
  1185 |         const { data: traces, error: tracesErr } = await serviceClient().from('partner_suspension_cascades').select('event_id, closed_at').eq('partner_id', String(fiche.id));
  1186 |         if (tracesErr) throw new Error(`[e2e] traces de cascade de P1 : ${tracesErr.message}`);
  1187 |         expect((traces ?? []).map((t) => `${t.event_id === r.e3.id ? 'E3' : String(t.event_id)} ${t.closed_at === null ? 'ouverte' : 'fermée'}`),
  1188 |             'une trace de cascade ouverte, sur E3 seul').toEqual(['E3 ouverte']);
  1189 |         await expect.poll(async () => String((await partner.request.get('/api/partner/events', { maxRedirects: 0 })).status()),
  1190 |             { message: 'P1 suspendu : route partenaire refusée', timeout: 15_000 }).toMatch(/^40[13]$/);
  1191 |     });
  1192 | 
  1193 |     await test.step('invariants (a) à (t)', async () => {
  1194 |         await assertInvariants('recette-admin');
  1195 |     });
  1196 | });
  1197 | 
  1198 | // ── Lot 9 ter : acte 10 « grande soirée » (contrat D.3.3, consigne 6, tâche 9t.20 ; commit fix(9t.e2e)) ─────────────────
  1199 | 
  1200 | /** Consigne d'entrée de VIP posée à l'écran à l'étape 1 et lue en grand au scanner (C.2.4). */
  1201 | const GRANDE_SOIREE_VIP_INSTRUCTION = 'Remettre bracelet doré — orienter vers le carré VIP';
  1202 | /** Refus QUOTA_ABOVE_CAPACITY de SIMPLE portée à 4 avec une jauge de 27 (contrat 9t.19, texte du serveur mot pour mot). */
  1203 | const GRANDE_SOIREE_QUOTA_REFUSAL = 'Les quantités mises en vente des catégories actives totaliseraient 29 places. Augmentez d’abord la capacité totale de l’événement (actuellement 27).';
  1204 | const CATEGORY_ROUTE = /^\/api\/partner\/events\/[^/]+\/categories\/[^/]+$/;
  1205 | 
  1206 | /**
  1207 |  * Lot 9 ter (contrat D.3.3, consigne 6, tâche 9t.20, X5, X6, X7 ; commit fix(9t.e2e)) — acte 10, dernier du fichier, après
  1208 |  * l'acte 8 (mode serial : un acte 8 rouge le saute). Partenaire fumee-organisateur (PARTNER_A, jamais P1 que l'acte 8
  1209 |  * suspend) ; événement publié par les RPC du lot 5, début dans ≈ 2 h (fenêtre de contrôle de 24 h posée à l'acte 1) :
  1210 |  * SIMPLE 5 000 F ×2, VIP 15 000 F ×20, VVIP 30 000 F ×5, jauge 27. Contrôleurs : fumee-controleur, déjà de l'équipe de
  1211 |  * PARTNER_A, affecté par le formulaire de l'équipe ; K2, compte établi inconnu de PARTNER_A (createControllerAccount), invité
  1212 |  * à l'écran et qui accepte lui-même (0.5, x5 : aucune insertion directe). Étapes (textes lus à l'écran) :
  1213 |  *  1. couleur Or et consigne de VIP ; « Entrée générale » (Entrée ; SIMPLE, VIP, VVIP ; Porte Nord, Porte Sud) et « Carré VIP »
  1214 |  *     (Contrôle de zone ; VIP, VVIP ; Accès carré) ; fumee-controleur à la Porte Nord, K2 à la Porte Sud avec « Peut changer
  1215 |  *     de porte » ;
  1216 |  *  2. fumee-client achète 2 SIMPLE et 1 VIP ; invitation VIP nommée « Awa Diop » à un numéro sans compte ;
  1217 |  *  3. SIMPLE épuisée : fiche « Complet », carte « À partir de 15 000 F CFA » ; SIMPLE à 4 refusée (jauge 27, texte exact) ;
  1218 |  *     jauge à 29 puis SIMPLE à 4 ; sans recharger : « Plus que 2 places », « À partir de 5 000 F CFA », aucun badge (X6) ;
  1219 |  *  4. double entrée : SIMPLE#1 vert à la Porte Nord (catégorie, zone), puis « Déjà utilisé à {HH:MM}, Porte Nord » (X5) ;
  1220 |  *  5. K2 passe à « Accès carré » : SIMPLE#1 orange « Accès refusé : billet SIMPLE » et vibration [250, 100, 250] ; VIP jamais
  1221 |  *     entré « Pas encore entré » ; VIP vert à la Porte Nord avec la consigne ; VIP « Accès autorisé » à l'accès du carré ;
  1222 |  *  6. Porte Nord, liste des invités : 4 derniers chiffres, « Awa Diop », VIP, pièce vérifiée, vert ; plus rien ensuite ;
  1223 |  *  7. pilotage, onglet Entrées : par zone, porte, catégorie, origine ; 1 validation par la liste ; refus par motif ;
  1224 |  *  8. invariants (a) à (w) et x1 à x13.
  1225 |  * Le vert du scanner est tenu 3 s (réglage de l'appareil, ev_scanner_auto_return_ms) le temps de lire ses lignes. Durée
  1226 |  * estimée : 3 à 5 min.
  1227 |  */
  1228 | test('acte 10 [partenaire] [contrôleur] [client] : grande soirée, deux zones, trois portes, liste des invités, mauvaise zone, double entrée, catégorie épuisée puis réouverte', async ({ browser }, testInfo) => {
  1229 |     test.setTimeout(10 * 60_000);
  1230 |     const partner = await asRole(browser, testInfo, 'fumee-organisateur');
  1231 |     const client = await asRole(browser, testInfo, 'fumee-client');
  1232 |     const controllerA = FIXTURE_USERS.CONTROLLER_A;
  1233 |     const partnerUserId = await userIdByEmail(FIXTURE_USERS.PARTNER_A.email);
  1234 |     const title = `Recette — Grande soirée ${STAMP}`;
  1235 |     const start = new Date(Date.now() + 2 * 3600_000);
  1236 |     start.setUTCSeconds(0, 0);
  1237 |     start.setUTCMinutes(Math.ceil(start.getUTCMinutes() / 5) * 5);
  1238 |     const s = dakarParts(start);
  1239 |     const e = dakarParts(new Date(start.getTime() + 4 * 3600_000));
  1240 |     const eventId = await createPublishedEvent({
  1241 |         partnerUserId,
  1242 |         superadminId: await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email),
  1243 |         title,
  1244 |         description: 'Grande soirée de la recette : deux zones, trois portes, liste des invités. Données fictives.',
  1245 |         startDate: s.date, startTime: `${s.time}:00`, endDate: e.date, endTime: `${e.time}:00`,
  1246 |         location: 'Esplanade du Monument', city: 'Dakar', capacity: 27,
  1247 |         imageUrl: await partnerPosterOf(partnerUserId),
  1248 |         categories: [{ name: 'SIMPLE', price: 5000, total: 2 }, { name: 'VIP', price: 15000, total: 20 }, { name: 'VVIP', price: 30000, total: 5 }],
  1249 |     });
  1250 |     const editUrl = `/partner/events/${eventId}/edit`;
  1251 |     const k2 = await createControllerAccount('grande-soiree');
  1252 |     const guestPhone = await unusedPhone('70');
  1253 |     const guestDigits = guestPhone.slice(-4);
  1254 |     let simple: string[] = [];
  1255 |     let vip = '';
  1256 |     let guestTicket = '';
  1257 | 
  1258 |     const north = await scannerPage(browser, testInfo, 'fumee-controleur');
  1259 |     const k2Page = await scannerPage(browser, testInfo, null);
  1260 | 
  1261 |     await test.step('1. partenaire : couleur et consigne de VIP ; deux zones et trois portes ; équipe à ses portes', async () => {
  1262 |         await partner.goto(editUrl);
  1263 |         await openTicketing(partner);
  1264 |         const vipSection = categorySection(partner, 'VIP');
  1265 |         // Finition 2b (A, E-22) : couleur en pastilles nommées (groupe de boutons radio) au lieu d'une liste (recalé, signalé)
  1266 |         // Contre-vérification 2b (2b) : OR n'est plus choisissable ; Rose au lieu d'Or (recalé, signalé)
```
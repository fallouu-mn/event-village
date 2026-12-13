# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: recette.spec.ts >> acte 9 [partenaire] [client] [contrôleur] : invitation d’un numéro sans compte, inscription, réclamation, entrée
- Location: e2e/recette.spec.ts:968:5

# Error details

```
Error: « Reçus » ouvert d’office (R45)

expect(locator).toHaveAttribute(expected) failed

Locator: getByRole('tab', { name: /^reçus/i })
Expected: "true"
Timeout: 30000ms
Error: element(s) not found

Call log:
  - « Reçus » ouvert d’office (R45) getByRole('tab', { name: /^reçus/i }) with timeout 30000ms
  - waiting for getByRole('tab', { name: /^reçus/i })

```

```yaml
- banner:
  - link "Event Village, accueil":
    - /url: /
    - text: Event Village
  - navigation "Rubriques":
    - link "Accueil":
      - /url: /
    - link "Explorer":
      - /url: /explore
    - link "Mes billets":
      - /url: /tickets
    - link "Portefeuille":
      - /url: /wallet
  - link "Rechercher un événement…":
    - /url: /explore
  - button "Notifications"
  - button "Fatou Recette"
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
        - article "Recette — Nuit de Ngor 18.27.16":
          - heading "Recette — Nuit de Ngor 18.27.16" [level=3]
          - paragraph: Invitation de l’organisateur
          - term: Date
          - definition: lun. 14 déc. 2026 à 14:30
          - term: Lieu
          - definition: Corniche de Ngor, Dakar
          - term: Billet
          - definition: Invitations · Invitation
          - term: Délai
          - definition: À accepter avant le lun. 14 déc. 2026 à 18:30
          - button "Accepter le billet"
          - button "Refuser l’invitation pour Recette — Nuit de Ngor 18.27.16": Refuser
  - status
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
- alert: Mes billets
```

# Test source

```ts
  945  |         await expect.poll(() => ticketStatus(r.tickets.e2), { message: 'billet de E2 remboursé par l’annulation', timeout: 30_000 }).toBe('REMBOURSE');
  946  |         await drainOutbox('après l’annulation de E2');
  947  |         const lines = (await outboxOfEvent(r.e2.id, ['EVENT_CANCELLED', 'REFUND_PAID'])).filter((l) => l.channel === 'SMS' && (l.recipient_user_id === r.c1.userId || l.recipient_phone === r.c1.phone));
  948  |         expect(lines.map((l) => `${l.type} ${l.status}`).sort(), `avis du client : ${JSON.stringify(lines.map((l) => ({ type: l.type, status: l.status, reason: l.reason })))}`)
  949  |             .toEqual(['EVENT_CANCELLED SENT', 'REFUND_PAID SENT']);
  950  |     });
  951  | 
  952  |     await test.step('Mes billets : billet Remboursé', async () => {
  953  |         await client.goto('/tickets?tab=tous');
  954  |         const card = client.locator('li, article').filter({ hasText: r.e2.title }).last();
  955  |         await expect(card, 'billet de E2 dans Mes billets').toBeVisible({ timeout: 30_000 });
  956  |         await expect(card, 'statut affiché').toContainText(/remboursé/i);
  957  |     });
  958  | 
  959  |     await test.step('page publique de E2 : bandeau et avis de l’organisateur', async () => {
  960  |         const visitor = await asNew(browser, testInfo, 'visiteur');
  961  |         const res = await visitor.goto(`/events/${r.e2.id}`);
  962  |         expect(res?.status(), 'page d’un événement annulé').toBe(200);
  963  |         await expect(visitor.getByText(NOTICE_E2), 'avis public').toBeVisible();
  964  |         await expect(visitor.getByRole('button', { name: /ajouter un billet/i }), 'plus aucune vente').toHaveCount(0);
  965  |     });
  966  | });
  967  | 
  968  | test('acte 9 [partenaire] [client] [contrôleur] : invitation d’un numéro sans compte, inscription, réclamation, entrée', async ({ browser }, testInfo) => {
  969  |     // Placé avant l'acte 8 (AR8), qui suspend E1 et P1 : une invitation exige un événement publié et un partenaire actif.
  970  |     const partner = known('P1');
  971  |     const controller = known('K1');
  972  |     const invite = { local: local('70'), phone: `+221${local('70')}`, firstName: 'Fatou' };
  973  |     const categoryId = r.e1.categories['Invitations'];
  974  |     const soldOfCategory = async (): Promise<number> => {
  975  |         const { data, error } = await serviceClient().from('ticket_categories').select('sold_quantity').eq('id', categoryId).single();
  976  |         if (error || !data) throw new Error(`[e2e] stock de la catégorie Invitations : ${error?.message ?? 'introuvable'}`);
  977  |         return Number(data.sold_quantity);
  978  |     };
  979  |     const soldBefore = await soldOfCategory();
  980  |     let ticketId = '';
  981  | 
  982  |     await test.step('P1 invite un numéro neuf sur la catégorie Invitations', async () => {
  983  |         await partner.goto(`/partner/events/${r.e1.id}?tab=invitations`);
  984  |         await expect(partner.getByRole('tab', { name: /^invitations/i }), 'onglet Invitations du pilotage ouvert par ?tab=invitations').toHaveAttribute('aria-selected', 'true');
  985  |         const panel = partner.getByRole('tabpanel');
  986  |         const category = panel.getByLabel(/^catégorie/i);
  987  |         // Le libellé de l'option porte aussi le restant (contrat 5.1) : l'option est repérée par le début du nom
  988  |         const value = await category.locator('option', { hasText: /^Invitations/ }).getAttribute('value');
  989  |         if (!value) throw new Error('[e2e] option « Invitations » sans valeur dans le champ Catégorie');
  990  |         await category.selectOption(value);
  991  |         await panel.getByLabel(/^numéro 1(?!\d)/i).fill(invite.local);
  992  |         await panel.getByLabel(/^billets par numéro/i).selectOption('1');
  993  |         await panel.getByRole('button', { name: /^envoyer les invitations$/i }).click();
  994  |         const confirm = partner.getByRole('alertdialog', { name: /^confirmer l.envoi/i });
  995  |         await expect(confirm, 'boîte de confirmation de l’envoi').toBeVisible();
  996  |         const sent = await expectRoute(partner, 'POST', `/api/partner/events/${r.e1.id}/invitations`, () => confirm.getByRole('button', { name: /^confirmer$/i }).click(), 200, 'envoi de l’invitation');
  997  |         expect(sent, 'réponse de l’envoi, identique avec ou sans compte').toMatchObject({ ok: true, ticket_count: 1, phone_count: 1 });
  998  |         await expect(partner.getByText(/invitations envoyées/i).first(), 'envoi annoncé à l’écran').toBeVisible();
  999  |     });
  1000 | 
  1001 |     await test.step('en base : billet d’invitation à 0 F sans porteur, stock décrémenté, transfert en attente vers le numéro', async () => {
  1002 |         const { data, error } = await serviceClient().from('tickets').select('id, sale_channel, price, user_id, status, transfer_locked, sale_decision').eq('event_id', r.e1.id).eq('category_id', categoryId);
  1003 |         if (error) throw new Error(`[e2e] billets de la catégorie Invitations : ${error.message}`);
  1004 |         expect((data ?? []).length, `un seul billet d’invitation : ${JSON.stringify(data)}`).toBe(1);
  1005 |         const ticket = data![0];
  1006 |         ticketId = String(ticket.id);
  1007 |         expect(ticket.sale_channel, 'canal du billet').toBe('INVITATION');
  1008 |         expect(Number(ticket.price), 'prix du billet').toBe(0);
  1009 |         expect(ticket.user_id, 'aucun porteur avant la réclamation').toBeNull();
  1010 |         expect(ticket.status, 'statut du billet').toBe('VALIDE');
  1011 |         expect(ticket.transfer_locked, 'billet verrouillé pendant l’attente').toBe(true);
  1012 |         expect((ticket.sale_decision as { source?: unknown }).source, 'source de la décision figée').toBe('INVITATION');
  1013 |         expect(await soldOfCategory(), 'stock décrémenté comme une vente').toBe(soldBefore + 1);
  1014 |         const { data: transfers, error: transferError } = await serviceClient().from('ticket_transfers').select('status, to_phone_or_email, from_user_id').eq('ticket_id', ticketId);
  1015 |         if (transferError) throw new Error(`[e2e] transfert de l’invitation : ${transferError.message}`);
  1016 |         expect(transfers, 'un transfert en attente, sans expéditeur').toEqual([{ status: 'PENDING', to_phone_or_email: invite.phone, from_user_id: null }]);
  1017 |     });
  1018 | 
  1019 |     await test.step('boîte d’envoi vidée par la vraie route : un SMS au numéro, lien vers Mes billets, aucun code', async () => {
  1020 |         await drainOutbox('après l’envoi de l’invitation');
  1021 |         const received = await fakeSmsTo(invite.phone);
  1022 |         expect(received.length, `SMS reçus par le numéro invité : ${JSON.stringify(received.map((m) => m.message))}`).toBe(1);
  1023 |         expect(received[0].message, 'lien vers Mes billets').toContain('/tickets');
  1024 |         expect(received[0].message, 'aucun code dans le SMS d’invitation').not.toMatch(/(?<!\d)\d{6}(?!\d)/);
  1025 |     });
  1026 | 
  1027 |     const invitee = await asNew(browser, testInfo, 'invité');
  1028 | 
  1029 |     await test.step('inscription à l’écran avec le numéro invité, invitation retrouvée dans Reçus et acceptée', async () => {
  1030 |         await invitee.goto('/register');
  1031 |         const seen = await smsSeen(invite.phone);
  1032 |         await invitee.locator('#inscription-telephone').fill(invite.local);
  1033 |         await invitee.getByRole('button', { name: /^recevoir le code par sms$/i }).click();
  1034 |         await expect(invitee.getByText(/^code reçu par sms$/i)).toBeVisible();
  1035 |         await fillOtp(invitee, await smsCode(invite.phone, seen, 'inscription de l’invité'));
  1036 |         await invitee.getByLabel(/^prénom/i).fill(invite.firstName);
  1037 |         await invitee.getByLabel(/^nom/i).fill('Recette');
  1038 |         await invitee.getByLabel(/^mot de passe/i).first().fill(TEST_PASSWORD);
  1039 |         await acceptSignupTerms(invitee, 'client'); // lot « Légal A »
  1040 |         await invitee.getByRole('button', { name: /^créer mon compte$/i }).click();
  1041 |         await invitee.waitForURL((url) => !url.pathname.startsWith('/register'), { timeout: 30_000 });
  1042 | 
  1043 |         // Lot 9 bis (R45, A10) : sans onglet demandé, Mes billets ouvre « Reçus » quand un billet attend
  1044 |         await invitee.goto('/tickets');
> 1045 |         await expect(invitee.getByRole('tab', { name: /^reçus/i }), '« Reçus » ouvert d’office (R45)').toHaveAttribute('aria-selected', 'true', { timeout: 30_000 });
       |                                                                                                        ^ Error: « Reçus » ouvert d’office (R45)
  1046 |         const offer = invitee.locator('li, article, section').filter({ hasText: r.e1.title }).filter({ has: invitee.getByRole('button', { name: /^accepter le billet$/i }) }).last();
  1047 |         await expect(offer, 'invitation dans l’onglet Reçus').toBeVisible({ timeout: 30_000 });
  1048 |         // Design 1b (point 8, run 385) : expéditeur d'une invitation écrit « Invitation de l’organisateur » partout côté client
  1049 |         // (senderLine, components/tickets/wallet.ts : seule source), au lieu de « l’organisateur de l’événement »
  1050 |         await expect(offer, 'expéditeur affiché').toContainText(/Invitation de l.organisateur/i);
  1051 |         await offer.getByRole('button', { name: /^accepter le billet$/i }).click();
  1052 |         const confirm = invitee.getByRole('dialog').or(invitee.getByRole('alertdialog'));
  1053 |         await expect(confirm).toBeVisible();
  1054 |         await expectRoute(invitee, 'POST', /^\/api\/tickets\/transfers\/[^/]+\/claim$/, () => confirm.getByRole('button', { name: /^accepter le billet$/i }).click(), 200, 'réclamation de l’invitation');
  1055 | 
  1056 |         const { data: account, error: accountError } = await serviceClient().from('users').select('id').in('phone', [invite.phone, invite.phone.slice(1)]).single();
  1057 |         if (accountError || !account) throw new Error(`[e2e] compte de l’invité : ${accountError?.message ?? 'introuvable'}`);
  1058 |         const { data: claimed, error: claimedError } = await serviceClient().from('tickets').select('user_id').eq('id', ticketId).single();
  1059 |         if (claimedError || !claimed) throw new Error(`[e2e] billet réclamé : ${claimedError?.message ?? 'introuvable'}`);
  1060 |         expect(String(claimed.user_id), 'billet au compte de l’invité').toBe(String(account.id));
  1061 |     });
  1062 | 
  1063 |     await test.step('K1 scanne le billet réclamé : entrée validée, sans caisse', async () => {
  1064 |         // K1 est resté sur le scanner de E1 depuis l'acte 5 ; openScanner attendrait l'écran de départ, que la reprise de session (A10) n'affiche pas
  1065 |         await openTab(controller, /^contrôle$/i);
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
```
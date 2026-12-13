# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: recette.spec.ts >> acte 6 [partenaire] : pilotage, rapport de clôture, export, retrait, remboursement d’un billet à l’écran
- Location: e2e/recette.spec.ts:848:5

# Error details

```
Error: section « Par canal »

expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: /^par canal$/i })
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - section « Par canal » getByRole('heading', { name: /^par canal$/i }) with timeout 15000ms
  - waiting for getByRole('heading', { name: /^par canal$/i })

```

```yaml
- complementary:
  - link "Event Village, accueil":
    - /url: /
    - text: Event Village
  - button "Replier la barre latérale" [expanded]
  - navigation "Navigation principale":
    - paragraph: Gestion
    - link "Tableau de bord":
      - /url: /partner/dashboard
    - link "Événements":
      - /url: /partner/events
    - link "Équipe":
      - /url: /partner/team
    - paragraph: Outils
    - link "Finances":
      - /url: /partner/finance
    - link "Statistiques":
      - /url: /partner/stats
    - link "Écrire à mes clients":
      - /url: /partner/campagnes
    - link "Scanner les billets":
      - /url: /partner/scan
    - link "Calendrier":
      - /url: /partner/calendar
    - link "Abonnement":
      - /url: /partner/subscription
    - link "Ma page publique":
      - /url: /partner/page-publique
    - link "Avis clients":
      - /url: /partner/avis
    - link "Profil partenaire":
      - /url: /partner/profile
    - link "Retour au site":
      - /url: /
  - link "Mame Recette Partenaire":
    - /url: /profile
  - button "Se déconnecter"
  - 'button "Mode d''affichage : passer en mode sombre"'
- banner:
  - link "Rechercher un événement…":
    - /url: /explore
  - button "Notifications, 7 non lues": "7"
  - button "Mame Recette"
- main:
  - link "Mes événements":
    - /url: /partner/events
  - text: Publié
  - status: Mis à jour à 17:34
  - heading "Recette — Nuit de Ngor 17.33.48" [level=1]
  - paragraph: lun. 14 déc. 2026 à 13:35 Corniche de Ngor, Dakar
  - link "Mettre en avant":
    - /url: /partner/mise-en-avant/e4188873-1e1f-4859-9c10-0813b8a193bd
  - link "Modifier":
    - /url: /partner/events/e4188873-1e1f-4859-9c10-0813b8a193bd/edit
  - button "Annuler l’événement"
  - tablist "Rubriques du pilotage":
    - tab "Aperçu"
    - tab "Infos"
    - tab "Ventes" [selected]
    - tab "Invitations"
    - tab "Entrées"
    - tab "Équipe"
    - tab "Caisse"
    - tab "Clôture"
  - tabpanel "Ventes":
    - region "Par catégorie":
      - heading "Par catégorie" [level=2]
      - paragraph: Restants = quantité mise en vente de la catégorie moins les ventes, les invitations et les paiements en cours. Une catégorie inactive n’a plus de place en vente. Recettes nettes = billets payés en ligne encore valables, remboursements exclus.
      - region "Ventes par catégorie de billets":
        - table "Ventes par catégorie de billets":
          - caption: Ventes par catégorie de billets
          - rowgroup:
            - row "Catégorie Prix Vendus En cours de paiement Invitations Restants Recettes nettes":
              - columnheader "Catégorie"
              - columnheader "Prix"
              - columnheader "Vendus"
              - columnheader "En cours de paiement"
              - columnheader "Invitations"
              - columnheader "Restants"
              - columnheader "Recettes nettes"
          - rowgroup:
            - row "Découverte En ligne uniquement 0 F CFA 1 0 0 19 / 20 0 F CFA":
              - cell "Découverte En ligne uniquement"
              - cell "0 F CFA"
              - cell "1"
              - cell "0"
              - cell "0"
              - cell "19 / 20"
              - cell "0 F CFA"
            - row "Invitations Invitations seulement 0 F CFA 0 0 0 10 / 10 0 F CFA":
              - cell "Invitations Invitations seulement"
              - cell "0 F CFA"
              - cell "0"
              - cell "0"
              - cell "0"
              - cell "10 / 10"
              - cell "0 F CFA"
            - row "Standard En ligne et au guichet 6 000 F CFA 4 0 0 46 / 50 24 000 F CFA":
              - cell "Standard En ligne et au guichet"
              - cell "6 000 F CFA"
              - cell "4"
              - cell "0"
              - cell "0"
              - cell "46 / 50"
              - cell "24 000 F CFA"
            - row "Sur place Sur place uniquement 5 000 F CFA 1 0 0 19 / 20 0 F CFA":
              - cell "Sur place Sur place uniquement"
              - cell "5 000 F CFA"
              - cell "1"
              - cell "0"
              - cell "0"
              - cell "19 / 20"
              - cell "0 F CFA"
    - region "Par origine":
      - heading "Par origine" [level=2]
      - paragraph: "Billets valables ou déjà utilisés, comptés par le serveur : vendus en ligne, gratuits pris en ligne, vendus au guichet et invitations."
      - region "Ventes par origine":
        - table "Ventes par origine":
          - caption: Ventes par origine
          - rowgroup:
            - row "Canal Billets Montant":
              - columnheader "Canal"
              - columnheader "Billets"
              - columnheader "Montant"
          - rowgroup:
            - row "En ligne 4 24 000 F CFA":
              - cell "En ligne"
              - cell "4"
              - cell "24 000 F CFA"
            - row "En ligne, gratuits 1 0 F CFA":
              - cell "En ligne, gratuits"
              - cell "1"
              - cell "0 F CFA"
            - row "Au guichet 1 5 000 F CFA":
              - cell "Au guichet"
              - cell "1"
              - cell "5 000 F CFA"
            - row "Invitations 0 0 F CFA":
              - cell "Invitations"
              - cell "0"
              - cell "0 F CFA"
    - region "Évolution jour par jour":
      - heading "Évolution jour par jour" [level=2]
      - paragraph: Billets vendus chaque jour, à l’heure de Dakar.
      - list "Ventes par jour":
        - listitem:
          - time: 13 déc. 2026
          - text: 6 billetsdont 1 en espèces
    - region "Remboursement d’un billet":
      - heading "Remboursement d’un billet" [level=2]
      - paragraph: Retrouvez le billet par le numéro imprimé dessus. Rien n’est remboursé avant votre confirmation.
      - text: Numéro du billet
      - textbox "Numéro du billet":
        - /placeholder: TCK-20261101-XXXXXXXXXX
      - button "Rechercher le billet"
- alert: Recette — Nuit de Ngor 17.33.48
```

# Test source

```ts
  763 |         expect(await ticketStatus(r.tickets.free), 'billet gratuit composté').toBe('UTILISE');
  764 |     });
  765 | 
  766 |     await test.step('téléphone du client hors ligne : QR accepté', async () => {
  767 |         await sw.context().setOffline(true);
  768 |         byWho.get('C1-hors-ligne')?.guard.freeze(); // passage hors ligne volontaire : la collecte d'erreurs s'arrête
  769 |         const res = await sw.goto(`/billet/hors-ligne?id=${encodeURIComponent(r.tickets.std1)}`);
  770 |         expect(res?.fromServiceWorker(), '/billet/hors-ligne hors ligne : réponse servie par le service worker').toBe(true);
  771 |         const qr = sw.locator('[data-ev-qr-payload]');
  772 |         await expect(qr, 'QR du billet affiché hors ligne').toBeVisible({ timeout: 20_000 });
  773 |         const payload = String(await qr.getAttribute('data-ev-qr-payload'));
  774 |         expect(payload, 'payload affiché hors ligne : <préfixe>:<billet>:<6 chiffres>').toMatch(new RegExp(`:${r.tickets.std1}:\\d{6}$`));
  775 |         await expectScan(page, payload, 'billet présenté hors ligne', 'valid');
  776 |         await sw.context().setOffline(false);
  777 |         expect(await ticketStatus(r.tickets.std1), 'billet hors ligne composté').toBe('UTILISE');
  778 |     });
  779 | 
  780 |     await test.step('ancien code du billet transféré : refusé', async () => {
  781 |         if (!r.oldLot) throw new Error('lot d’avant le transfert absent (acte 4)');
  782 |         await expectScan(page, payloadFromLot(r.oldLot).payload, 'ancien code du billet transféré', 'qr_expired');
  783 |     });
  784 | 
  785 |     await test.step('saisie manuelle du billet transféré, pièce conforme', async () => {
  786 |         // Le transfert renumérote le billet (ticket_transfer_accept) : l'ancien numéro ne vaut plus rien
  787 |         [r.numbers.std2] = await ticketNumbers([r.tickets.std2]);
  788 |         await page.getByRole('button', { name: /^saisie manuelle$/i }).click();
  789 |         await page.getByLabel(/^numéro du billet/i).fill(r.numbers.std2);
  790 |         await page.getByRole('button', { name: /^vérifier le billet$/i }).click();
  791 |         await expect(page.getByRole('heading', { name: new RegExp(`billet ${escapeRe(r.numbers.std2)}`, 'i') })).toBeVisible();
  792 |         await page.getByRole('checkbox', { name: /^pièce d.identité conforme au titulaire/i }).check();
  793 |         await page.getByRole('button', { name: /^pièce conforme, valider l.entrée$/i }).click();
  794 |         await expect(page.locator('[data-scan-result="valid"]').first(), 'saisie manuelle : entrée validée').toBeVisible();
  795 |         await resultClosed(page);
  796 |         expect(await ticketStatus(r.tickets.std2), 'billet saisi à la main composté').toBe('UTILISE');
  797 |         await page.getByRole('button', { name: /^caméra$/i }).click();
  798 |         await videoPlaying(page, 'retour à la caméra');
  799 |     });
  800 | 
  801 |     await test.step('guichet : Sur place avec sa mention, Invitations et Découverte absentes, vente, reçu', async () => {
  802 |         await openTab(page, /^guichet$/i);
  803 |         const list = page.getByRole('list', { name: /^catégories en vente$/i });
  804 |         const onSite = list.getByRole('listitem').filter({ hasText: 'Sur place' });
  805 |         await expect(onSite.getByText('Sur place uniquement', { exact: true }), 'mention de la catégorie vendue au guichet seulement').toBeVisible();
  806 |         await expect(list.getByRole('listitem'), 'guichet : seules les catégories vendues au guichet').toHaveCount(2);
  807 |         await page.getByRole('button', { name: /^ajouter un billet sur place$/i }).click();
  808 |         await expect(page.getByRole('region', { name: /^total à encaisser$/i })).toContainText(/5\s000/);
  809 |         // Lot 9 bis (R12) : le numéro de l'acheteur sert aussi à le prévenir d'un changement ou d'une annulation
  810 |         await expect(page.getByText('Pour être prévenu en cas de changement ou d’annulation. Le billet n’est rattaché à aucun compte.', { exact: true }),
  811 |             'aide du numéro de l’acheteur au guichet (R12)').toBeVisible();
  812 |         await page.getByLabel(/^numéro de l.acheteur/i).fill(receiptTo);
  813 |         const sold = await expectRoute(page, 'POST', '/api/controller/counter-sale', () => page.getByRole('button', { name: /^j.ai reçu .*valider la vente$/i }).click(), 200, 'vente au guichet');
  814 |         expect(sold.receipt_queued, `reçu SMS mis en file : ${JSON.stringify(sold)}`).toBe(true);
  815 |         await expect(page.getByText(/reçu sms envoyé à l.acheteur/i), 'vente et reçu annoncés').toBeVisible();
  816 |     });
  817 | 
  818 |     await test.step('reprise de session : sortie puis retour, même événement, « Reprendre le contrôle »', async () => {
  819 |         await openTab(page, /^contrôle$/i);
  820 |         await videoPlaying(page, 'retour au contrôle après le guichet');
  821 |         await page.goto('/controller/profile');
  822 |         await expect(page.getByRole('heading', { level: 1 }).first(), 'page du profil du contrôleur ouverte').toBeVisible({ timeout: 30_000 });
  823 |         await page.goBack();
  824 |         await expectResumed(page, r.e1.title, 'camera', 'retour depuis le profil');
  825 |         await page.getByRole('button', { name: /^reprendre le contr[ôo]le$/i }).click();
  826 |         await videoPlaying(page, '« Reprendre le contrôle »');
  827 |     });
  828 | 
  829 |     await test.step('clôture de caisse sans écart, récapitulatif de caisse', async () => {
  830 |         await openTab(page, /^caisse$/i);
  831 |         await page.getByRole('button', { name: /^clôturer ma caisse$/i }).click();
  832 |         const dialog = page.getByRole('dialog', { name: /^clôturer ma caisse$/i });
  833 |         await expect(dialog).toBeVisible();
  834 |         await dialog.getByLabel(/^espèces encaissées comptées/i).fill('5000');
  835 |         await expectRoute(page, 'POST', '/api/controller/shifts/close', () => dialog.getByRole('button', { name: /^clôturer la caisse$/i }).click(), 200, 'clôture sans écart');
  836 |         const z = page.getByRole('dialog', { name: /^caisse clôturée$/i });
  837 |         await expect(z).toBeVisible();
  838 |         await z.getByRole('button', { name: /^terminé$/i }).click();
  839 |     });
  840 | 
  841 |     await test.step('invariants (a) à (t), puis reçu du guichet arrivé au faux MTarget', async () => {
  842 |         await assertInvariants('recette-controleur');
  843 |         const receipts = await fakeSmsTo(`+221${receiptTo}`);
  844 |         expect(receipts.length, 'reçu de la vente au guichet envoyé par la boîte d’envoi').toBe(1);
  845 |     });
  846 | });
  847 | 
  848 | test('acte 6 [partenaire] : pilotage, rapport de clôture, export, retrait, remboursement d’un billet à l’écran', async () => {
  849 |     const partner = known('P1');
  850 | 
  851 |     await test.step('pilotage : vendus, entrées, espèces, caisse clôturée', async () => {
  852 |         await partner.goto(`/partner/events/${r.e1.id}`);
  853 |         await openTab(partner, /^aperçu/i);
  854 |         const panel = partner.getByRole('tabpanel');
  855 |         // 2 Standard de C1, 2 du second client, 1 gratuit, 1 au guichet ; entrées : gratuit, hors ligne, saisie manuelle, guichet
  856 |         await expect(kpi(panel, /billets vendus/i)).toContainText(/(^|\D)6(\D|$)/);
  857 |         await expect(kpi(panel, /^entrées/i)).toContainText(/(^|\D)4(\D|$)/);
  858 |         await openTab(partner, /^caisse/i);
  859 |         await expect(kpi(partner.getByRole('tabpanel'), /^espèces encaissées/i)).toContainText(/5\s000/);
  860 |         await expect(kpi(partner.getByRole('tabpanel'), /^caisses clôturées/i)).toContainText(/(^|\D)1(\D|$)/);
  861 |         // Lot 9 bis (R50, B66) : ventes par canal comptées par le serveur ; au guichet, le billet « Sur place » de l'acte 5
  862 |         await openTab(partner, /^ventes/i);
> 863 |         await expect(partner.getByRole('heading', { name: /^par canal$/i }), 'section « Par canal »').toBeVisible();
      |                                                                                                       ^ Error: section « Par canal »
  864 |         const counter = partner.getByRole('table', { name: /^ventes par canal$/i }).getByRole('row').filter({ hasText: /^\s*au guichet/i });
  865 |         await expect(counter, 'ligne « Au guichet » : 1 billet, 5 000 F CFA').toContainText(/au guichet\s+1\s+5\s000\sF\sCFA/i, { useInnerText: true });
  866 |     });
  867 | 
  868 |     await test.step('export des participants, journalisé', async () => {
  869 |         await openTab(partner, /^clôture/i);
  870 |         const exported = partner.waitForResponse((res) => pathOf(res.url()) === `/api/partner/events/${r.e1.id}/participants-export`);
  871 |         const [download] = await Promise.all([partner.waitForEvent('download'), partner.getByRole('button', { name: /^exporter les participants$/i }).click()]);
  872 |         const res = await exported;
  873 |         expect(res.status(), 'export des participants').toBe(200);
  874 |         expect(fs.readFileSync(await download.path(), 'utf8'), 'export : le fichier reçu porte les billets de l’événement').toContain('Standard');
  875 |         const { data, error } = await serviceClient().from('participant_exports').select('event_id').eq('id', String(res.headers()['x-export-id'])).maybeSingle();
  876 |         if (error) throw new Error(`[e2e] journal des exports : ${error.message}`);
  877 |         expect(data?.event_id, 'export écrit au journal').toBe(r.e1.id);
  878 |     });
  879 | 
  880 |     await test.step('rapport de clôture du tableau de bord : libellés, PDF', async () => {
  881 |         await partner.goto('/partner/dashboard');
  882 |         await partner.locator('tr').filter({ hasText: r.e1.title }).getByRole('button', { name: /^clôture$/i }).click();
  883 |         const dialog = partner.getByRole('dialog', { name: /^rapport de clôture$/i });
  884 |         await expect(dialog).toBeVisible();
  885 |         await expect(dialog.getByText(/^généré le/i)).toBeVisible();
  886 |         await expect(dialog.getByText('Entrées (dont guichet)', { exact: true })).toBeVisible();
  887 |         await expectRoute(partner, 'GET', '/api/partner/reports/closing/pdf', () => dialog.getByRole('button', { name: /^télécharger le pdf$/i }).click(), 200, 'rapport PDF');
  888 |         await dialog.getByRole('button', { name: /^fermer$/i }).click();
  889 |         await expect(dialog).toBeHidden();
  890 |     });
  891 | 
  892 |     await test.step('/partner/finance : code SMS, retrait de 6 000 F, frais de 60 F, envoi au faux SamirPay', async () => {
  893 |         await partner.goto('/partner/finance');
  894 |         const wave = partner.getByRole('radio', { name: /^wave/i });
  895 |         await wave.dispatchEvent('click');
  896 |         await expect(wave).toBeChecked();
  897 |         await partner.getByLabel(/qui reçoit le retrait/i).fill(r.p1.local);
  898 |         await partner.getByLabel(/^montant à retirer/i).fill('6000');
  899 |         // Lot 9 bis (R62, B27) : minimum, frais et montant reçu dits AVANT l'envoi du code
  900 |         await expect(partner.getByText(/^Minimum de retrait : \d[\d\s]*\sF\sCFA\. Frais : .+ \(60\sF\sCFA\)\. Vous recevrez 5\s940\sF\sCFA\.$/),
  901 |             'devis avant le code : minimum, taux, frais et « Vous recevrez 5 940 F CFA »').toBeVisible();
  902 |         const seen = await smsSeen(r.p1.phone);
  903 |         await expectRoute(partner, 'POST', '/api/withdrawals/otp', () => partner.getByRole('button', { name: /^recevoir le code de confirmation$/i }).click(), 200, 'code de confirmation du retrait');
  904 |         await fillOtp(partner, await smsCode(r.p1.phone, seen, 'code du retrait'));
  905 |         await expectRoute(partner, 'POST', '/api/withdrawals/request', () => partner.getByRole('button', { name: /^confirmer le retrait$/i }).click(), 200, 'demande de retrait');
  906 |         await expect(partner.getByText('Retrait versé', { exact: true })).toBeVisible();
  907 |         const summary = partner.locator('dl').filter({ hasText: 'Montant versé' });
  908 |         await expect(summary, 'frais de retrait').toContainText(/60\sF/);
  909 |         await expect(summary, 'montant versé').toContainText(/5\s940/);
  910 |         const res = await fetch(`${e2eConfig().fakeServicesUrl}/__test/samirpay/transactions`);
  911 |         const { transactions } = (await res.json()) as { transactions: Array<{ kind: string; amount: number; status: string }> };
  912 |         expect(transactions.filter((t) => t.kind === 'CASHOUT' && t.amount === 5940 && t.status === 'SUCCESS').length, 'envoi de 5 940 F au faux SamirPay').toBeGreaterThan(0);
  913 |     });
  914 | 
  915 |     await test.step('A4 : remboursement d’un billet à l’écran, double confirmation', async () => {
  916 |         await refundOnScreen(partner, r.numbers.refundShown, `Recette ${STAMP} : client empêché`, /^remboursement versé$/i);
  917 |         await expect.poll(() => ticketStatus(r.tickets.refundShown), { message: 'billet remboursé', timeout: 15_000 }).toBe('REMBOURSE');
  918 |     });
  919 | 
  920 |     await test.step('invariants (a) à (t)', async () => {
  921 |         await assertInvariants('recette-partenaire');
  922 |     });
  923 | });
  924 | 
  925 | test('acte 7 [client] [partenaire] : annulation de E2, envoyeur par la vraie route, billet remboursé, avis, bandeau public', async ({ browser }, testInfo) => {
  926 |     const partner = known('P1');
  927 |     const client = known('C1');
  928 | 
  929 |     await test.step('annulation par P1 dans la modale', async () => {
  930 |         await partner.goto(`/partner/events/${r.e2.id}`);
  931 |         await partner.getByRole('button', { name: /annuler l[’']événement/i }).click();
  932 |         const dialog = partner.getByRole('dialog').or(partner.getByRole('alertdialog'));
  933 |         await expect(dialog).toBeVisible();
  934 |         await expect(dialog.getByText(/acheteurs à prévenir/i)).toBeVisible();
  935 |         // Lot 9 bis (R20, B22) : ventes au guichet dites (aucune pour E2) ; (R48) E2 à J+2 : aucun avertissement « en cours »
  936 |         await expect(definition(dialog, 'Ventes au guichet'), 'ventes au guichet de E2').toHaveText(/^0 billet, 0\sF\sCFA$/);
  937 |         await expect(dialog.getByText(/^l.événement a commencé/i), 'aucun avertissement d’annulation en cours').toHaveCount(0);
  938 |         await expect(dialog.getByRole('checkbox', { name: /j.ai compris/i }), 'aucune case « J’ai compris »').toHaveCount(0);
  939 |         await dialog.getByLabel(/^avis public aux participants/i).fill(NOTICE_E2);
  940 |         await dialog.getByLabel(/^motif interne/i).fill('Recette de la billetterie, lot 8.');
  941 |         await dialog.getByLabel(/pour confirmer, saisissez le titre exact/i).fill(r.e2.title);
  942 |         const cancelled = partner.waitForResponse((res) => pathOf(res.url()) === `/api/partner/events/${r.e2.id}/cancel` && res.request().method() === 'POST', { timeout: 60_000 });
  943 |         await dialog.getByRole('button', { name: /^confirmer l[’']annulation$/i }).click();
  944 |         const res = await cancelled;
  945 |         expect(res.status(), `annulation de E2 : ${(await res.text()).slice(0, 300)}`).toBe(200);
  946 |         await expect(dialog).toBeHidden();
  947 |     });
  948 | 
  949 |     await test.step('vraie route de l’envoyeur : avis d’annulation et de remboursement partis', async () => {
  950 |         await expect.poll(() => ticketStatus(r.tickets.e2), { message: 'billet de E2 remboursé par l’annulation', timeout: 30_000 }).toBe('REMBOURSE');
  951 |         await drainOutbox('après l’annulation de E2');
  952 |         const lines = (await outboxOfEvent(r.e2.id, ['EVENT_CANCELLED', 'REFUND_PAID'])).filter((l) => l.channel === 'SMS' && (l.recipient_user_id === r.c1.userId || l.recipient_phone === r.c1.phone));
  953 |         expect(lines.map((l) => `${l.type} ${l.status}`).sort(), `avis du client : ${JSON.stringify(lines.map((l) => ({ type: l.type, status: l.status, reason: l.reason })))}`)
  954 |             .toEqual(['EVENT_CANCELLED SENT', 'REFUND_PAID SENT']);
  955 |     });
  956 | 
  957 |     await test.step('Mes billets : billet Remboursé', async () => {
  958 |         await client.goto('/tickets?tab=tous');
  959 |         const card = client.locator('li, article').filter({ hasText: r.e2.title }).last();
  960 |         await expect(card, 'billet de E2 dans Mes billets').toBeVisible({ timeout: 30_000 });
  961 |         await expect(card, 'statut affiché').toContainText(/remboursé/i);
  962 |     });
  963 | 
```
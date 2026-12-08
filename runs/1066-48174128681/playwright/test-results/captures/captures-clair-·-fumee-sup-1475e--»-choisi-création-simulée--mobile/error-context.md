# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> clair · fumee-superadmin >> admin-droits-apres-creation — Administration — après la création d’un administrateur : ses droits, profil « Validation » choisi (création simulée)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
TimeoutError: locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for getByRole('dialog', { name: /^créer un compte/i }).or(getByRole('alertdialog', { name: /^créer un compte/i })).getByRole('button', { name: /^administrateur/i })

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - button "Ouvrir le menu" [ref=e6] [cursor=pointer]
          - link "Event Village, accueil" [ref=e10] [cursor=pointer]:
            - /url: /
        - generic [ref=e13]:
          - button "Notifications, 65 non lues" [ref=e15] [cursor=pointer]:
            - generic [ref=e19]: "65"
          - 'button "Mode d''affichage : passer en mode sombre" [ref=e21] [cursor=pointer]':
            - generic [ref=e22]: "Mode d'affichage :"
            - generic [ref=e23]: passer en mode sombre
          - link "Mon profil (Elhadji SuperAdmin)" [ref=e29] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e30]: ES
      - main [ref=e32]:
        - generic [ref=e34]:
          - generic [ref=e35]:
            - link "Accueil de l’administration" [ref=e37] [cursor=pointer]:
              - /url: /admin/dashboard
            - generic [ref=e42]:
              - generic [ref=e43]:
                - heading "Comptes et administrateurs" [level=1] [ref=e44]
                - paragraph [ref=e45]: Créez un compte, donnez ses droits à un administrateur, suspendez ou supprimez un compte.
              - generic [ref=e46]:
                - button "Actualiser" [ref=e47] [cursor=pointer]
                - button "Créer un compte" [ref=e55] [cursor=pointer]
          - generic [ref=e61]:
            - searchbox "Rechercher un compte" [ref=e63]
            - group "Filtrer par rôle" [ref=e64]:
              - button "Tous" [pressed] [ref=e65] [cursor=pointer]:
                - generic [aria-hidden] [ref=e66]: ✓
                - text: Tous
              - button "Super-administrateur" [ref=e67] [cursor=pointer]
              - button "Administrateur" [ref=e68] [cursor=pointer]
              - button "Partenaire" [ref=e69] [cursor=pointer]
              - button "Contrôleur" [ref=e70] [cursor=pointer]
              - button "Client" [ref=e71] [cursor=pointer]
          - generic [ref=e72]:
            - heading "Aucun compte" [level=3] [ref=e79]
            - paragraph [ref=e80]: Aucun compte ne correspond à cette recherche. Changez le texte ou le rôle choisi.
    - navigation "Navigation rapide":
      - generic [ref=e81]:
        - link "Accueil" [ref=e83] [cursor=pointer]:
          - /url: /admin/dashboard
        - link "Validation" [ref=e91] [cursor=pointer]:
          - /url: /admin/events
        - link "Comptes" [ref=e96] [cursor=pointer]:
          - /url: /admin/users
        - link "Finance" [ref=e104] [cursor=pointer]:
          - /url: /admin/finance
        - link "Audit" [ref=e109] [cursor=pointer]:
          - /url: /admin/audit
  - alert [ref=e114]
  - dialog [ref=e117]:
    - generic [ref=e118]:
      - generic [ref=e124]:
        - heading "Créer un compte" [level=2] [ref=e125]
        - paragraph [ref=e126]: Le compte est actif tout de suite ; le titulaire choisit lui-même son mot de passe.
      - button "Fermer" [ref=e127] [cursor=pointer]
    - generic [ref=e133]:
      - generic [ref=e134]:
        - generic [ref=e135]:
          - generic [ref=e137]:
            - text: Prénom*
            - generic [ref=e138]: (obligatoire)
          - textbox "Prénom (obligatoire)" [active] [ref=e139]:
            - /placeholder: "Ex : Moussa"
        - generic [ref=e140]:
          - generic [ref=e142]:
            - text: Nom*
            - generic [ref=e143]: (obligatoire)
          - textbox "Nom (obligatoire)" [ref=e144]:
            - /placeholder: "Ex : Diop"
      - generic [ref=e145]:
        - generic [ref=e147]:
          - text: Numéro de téléphone (Sénégal)*
          - generic [ref=e148]: (obligatoire)
        - textbox "Numéro de téléphone (Sénégal) (obligatoire)" [ref=e149]:
          - /placeholder: 77 123 45 67
      - generic [ref=e150]:
        - generic [ref=e151]: Email (facultatif)
        - textbox "Email (facultatif)" [ref=e153]:
          - /placeholder: contact@domaine.sn
      - generic [ref=e154]:
        - paragraph [ref=e155]: Mot de passe choisi par le titulaire
        - paragraph [ref=e156]: Le titulaire reçoit par SMS un lien d’activation valable 24 heures pour choisir son mot de passe.
      - group "Rôle" [ref=e157]:
        - generic [ref=e159]:
          - button "Contrôleur Scanne les billets des événements où un partenaire l’affecte." [pressed] [ref=e160] [cursor=pointer]:
            - generic [ref=e167]:
              - generic [ref=e168]: Contrôleur
              - generic [ref=e169]: Scanne les billets des événements où un partenaire l’affecte.
          - button "Client Achète des billets, sans accès professionnel." [ref=e170] [cursor=pointer]:
            - generic [ref=e174]:
              - generic [ref=e175]: Client
              - generic [ref=e176]: Achète des billets, sans accès professionnel.
      - paragraph [ref=e177]: "Pour nommer un administrateur : créez le compte comme client avec son adresse e-mail ; une fois l’adresse vérifiée par son titulaire, « Changer le rôle » sur sa ligne."
      - paragraph [ref=e178]:
        - generic [ref=e181]: À sa connexion, il arrive sur son scanner. Il ne contrôle qu’après avoir été affecté à un événement par un partenaire.
      - generic [ref=e182]:
        - button "Annuler" [ref=e183] [cursor=pointer]
        - button "Créer le compte Contrôleur" [ref=e185] [cursor=pointer]
```

# Test source

```ts
  530 |         lines: [
  531 |             { key: 'to_resume', count: 2, amount: 17850 },
  532 |             { key: 'events_to_validate', count: 3, oldest_at: '2026-11-14T09:00:00.000Z' },
  533 |             { key: 'partners_to_validate', count: 2, resubmitted: 1 },
  534 |             { key: 'events_suspended', count: 2, past: 1, upcoming: 1 },
  535 |             { key: 'cash_discrepancies', count: 1, amount: 2500, events_count: 1, events: [{ event_id: '00000000-0000-4000-8000-00000000f3b1', title: 'Soirée Gorée', count: 1 }] },
  536 |             { key: 'debts', count: 3, amount: 12450 },
  537 |         ],
  538 |         upToDate: ['failed_sends', 'sms_cap'], allowed: F3B_ALL_LINES, partial: false, computedAt: '2026-11-16T14:32:00.000Z',
  539 |     },
  540 | };
  541 | const F3B_TODO_EMPTY: StubResponse = {
  542 |     url: F3B_TODO_URL, method: 'GET', status: 200,
  543 |     body: { lines: [], upToDate: F3B_ALL_LINES, allowed: F3B_ALL_LINES, partial: false, computedAt: '2026-11-16T14:32:00.000Z' },
  544 | };
  545 | /** ADMIN qui n'a que « Consulter » et « Gérer les événements » : menu et « Mes droits » (le serveur garde la vraie session). */
  546 | const F3B_LIMITED_ADMIN_ME: StubResponse = {
  547 |     url: /\/api\/auth\/me(\?.*)?$/, method: 'GET', status: 200,
  548 |     body: {
  549 |         authenticated: true,
  550 |         user: { id: '00000000-0000-4000-8000-00000000f3b2', email: null },
  551 |         profile: { id: '00000000-0000-4000-8000-00000000f3b2', first_name: 'Awa', last_name: 'Ndiaye', phone: '+221770000032', status: 'ACTIF', role: 'ADMIN', roles: ['ADMIN'] },
  552 |         roles: ['ADMIN'], partner: null, admin_permissions: ['events.read', 'events.write'],
  553 |     },
  554 | };
  555 | const F3B_TODO_LIMITED: StubResponse = {
  556 |     url: F3B_TODO_URL, method: 'GET', status: 200,
  557 |     body: {
  558 |         lines: [{ key: 'events_to_validate', count: 3, oldest_at: '2026-11-14T09:00:00.000Z' }],
  559 |         upToDate: ['events_suspended', 'cash_discrepancies'], allowed: ['events_to_validate', 'events_suspended', 'cash_discrepancies'],
  560 |         partial: true, computedAt: '2026-11-16T14:32:00.000Z',
  561 |     },
  562 | };
  563 | const F3B_NEW_ADMIN_ID = '00000000-0000-4000-8000-00000000f3b3';
  564 | const F3B_USERS_EMPTY: StubResponse = { url: /\/api\/admin\/users(\?.*)?$/, method: 'GET', status: 200, body: { users: [] } };
  565 | const F3B_CREATE_ADMIN: StubResponse = {
  566 |     url: /\/api\/admin\/users(\?.*)?$/, method: 'POST', status: 200,
  567 |     body: { success: true, userId: F3B_NEW_ADMIN_ID, activation: 'SENT', message: 'Compte créé. Le titulaire reçoit par SMS un lien pour choisir son mot de passe (valable 24 heures). Il n’a encore aucun droit : choisissez-les maintenant.' },
  568 | };
  569 | const F3B_NEW_ADMIN_RIGHTS: StubResponse = {
  570 |     url: /\/api\/admin\/permissions\?adminId=/, method: 'GET', status: 200, body: { success: true, adminId: F3B_NEW_ADMIN_ID, assignedPermissions: [] },
  571 | };
  572 | /**
  573 |  * Design 1c (administration, point 4) : liste des comptes imposée (un administrateur, une contrôleuse, un client), pour
  574 |  * capturer la liste remplie et la fenêtre « Changer le rôle » ; aucune écriture (la fenêtre est fermée sans valider).
  575 |  */
  576 | const D1C_USERS: StubResponse = {
  577 |     url: /\/api\/admin\/users(\?.*)?$/, method: 'GET', status: 200,
  578 |     body: {
  579 |         users: [
  580 |             { id: '00000000-0000-4000-8000-00000000d1c1', first_name: 'Ousmane', last_name: 'Faye', phone: '+221 77 000 00 41', email: 'ousmane.faye@exemple.sn', role: 'ADMIN', status: 'ACTIF', referral_status: 'STANDARD', created_at: '2026-11-02T09:00:00.000Z', activation: null },
  581 |             { id: '00000000-0000-4000-8000-00000000d1c2', first_name: 'Khadija', last_name: 'Sarr', phone: '+221 76 000 00 42', email: '', role: 'CONTROLEUR', status: 'SUSPENDU', referral_status: 'STANDARD', created_at: '2026-11-05T09:00:00.000Z', activation: 'PENDING' },
  582 |             { id: '00000000-0000-4000-8000-00000000d1c3', first_name: 'Mamadou', last_name: 'Kébé', phone: '+221 78 000 00 43', email: 'mamadou.kebe@exemple.sn', role: 'CLIENT', status: 'ACTIF', referral_status: 'AMBASSADEUR', created_at: '2026-11-07T09:00:00.000Z', activation: null },
  583 |         ],
  584 |     },
  585 | };
  586 | 
  587 | // ── Finition 3d : réponses imposées (aucune écriture réelle : codes, numéro et étape de sécurité simulés) ─────────
  588 | const F3D_BACKUP_URL = /\/api\/admin\/security\/backup-codes(\?.*)?$/;
  589 | const F3D_BACKUP_STATUS: StubResponse = { url: F3D_BACKUP_URL, method: 'GET', status: 200, body: { remaining: 7, generated_at: '2026-11-02T09:15:00.000Z' } };
  590 | const F3D_BACKUP_NONE: StubResponse = { url: F3D_BACKUP_URL, method: 'GET', status: 200, body: { remaining: 0, generated_at: null } };
  591 | const F3D_BACKUP_CREATED: StubResponse = {
  592 |     url: F3D_BACKUP_URL, method: 'POST', status: 200,
  593 |     body: {
  594 |         ok: true, remaining: 10, generated_at: '2026-11-17T10:00:00.000Z',
  595 |         codes: ['K7M2Q-R9XWT', 'B4NHP-3ZC8D', 'TQ6W2-MV9KA', 'H3RX7-PE5NJ', 'Z8CFA-2LUQ6', 'D5VKM-W7T3R', 'P2JE9-XN4HC', 'U6GQ3-B8ZMW', 'A9TRL-5KD2F', 'M3WX8-HQ7PV'],
  596 |     },
  597 | };
  598 | const F3D_PHONE_START: StubResponse = {
  599 |     url: /\/api\/admin\/(security|users\/[^/]+)\/phone\/start(\?.*)?$/, method: 'POST', status: 200,
  600 |     body: { ok: true, request_id: '00000000-0000-4000-8000-00000000f3d1', expires_at: '2026-11-17T10:10:00.000Z' },
  601 | };
  602 | /** Fenêtre du code administrateur (nouvel appareil) : le serveur garde la vraie session, seul l'état lu est imposé. */
  603 | const F3D_STEP_UP_SMS: StubResponse = {
  604 |     url: /\/api\/admin\/step-up(\?.*)?$/, method: 'GET', status: 200,
  605 |     body: { required: 'ADMIN_SMS_REQUIRED', reason: null, idleMinutes: 30, phone: '+221 77 *** ** 67' },
  606 | };
  607 | /** Caisse de « ce soir » : une caisse fermée avec un écart de 2 500 F en attente de validation (point 4c). */
  608 | const F3D_CASH: StubResponse = {
  609 |     url: /\/api\/partner\/events\/[^/]+\/pilotage\/cash(\?.*)?$/, method: 'GET', status: 200,
  610 |     body: {
  611 |         shifts: [{
  612 |             id: '00000000-0000-4000-8000-00000000f3d4', controller_id: '00000000-0000-4000-8000-00000000f3d5', controller_name: 'Moussa Ndiaye',
  613 |             status: 'CLOTURE', opened_at: '2026-11-16T18:00:00.000Z', closed_at: '2026-11-16T23:40:00.000Z', opening_float: 20000,
  614 |             cash_collected: 147500, expected: 167500, declared: 165000, difference: -2500, justification: 'Monnaie rendue en trop à la porte Nord',
  615 |             pin_cosigned: true, discrepancy_validated_at: null, scan_count: 12, scan_amount: 126000, counter_count: 2, counter_amount: 21500,
  616 |         }],
  617 |         by_controller: [{ controller_id: '00000000-0000-4000-8000-00000000f3d5', name: 'Moussa Ndiaye', cash_collected: 147500, shifts: 1, open_shifts: 0 }],
  618 |         totals: { cash_collected: 147500, open: 0, closed: 1, difference: -2500 },
  619 |         pin: { hasPin: true, updatedAt: '2026-11-16T17:30:00.000Z' },
  620 |         computed_at: '2026-11-16T23:45:00.000Z',
  621 |     },
  622 | };
  623 | 
  624 | /** Ouvre la fenêtre de création d'un compte et choisit « Administrateur ». */
  625 | async function f3bOpenCreateAdmin(page: Page): Promise<void> {
  626 |     await expectHeading(page, /^comptes et administrateurs$/i);
  627 |     await page.getByRole('button', { name: /^créer un compte$/i }).click();
  628 |     const dialog = anyDialog(page, /^créer un compte/i);
  629 |     await expect(dialog).toBeVisible();
> 630 |     await dialog.getByRole('button', { name: /^administrateur/i }).click();
      |                                                                    ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  631 |     await expect(dialog.getByText(/aucun droit tant que vous ne lui en donnez pas/i)).toBeVisible();
  632 | }
  633 | 
  634 | /** Chiffres en place (plus aucun squelette « Chargement : … »). */
  635 | async function f3aFiguresReady(page: Page): Promise<void> {
  636 |     await expectHeading(page, /^finance$/i);
  637 |     await expect(page.getByRole('heading', { name: /^gagné par event village$/i })).toBeVisible();
  638 |     await expect(page.locator('[aria-busy="true"][aria-label^="Chargement :"]')).toHaveCount(0);
  639 | }
  640 | 
  641 | /**
  642 |  * Lot 9 bis : « Versements à reprendre » de /admin/finance (RefundsToRetry, contrat 5.1) chargé : titre exact, ligne
  643 |  * « Retrait » (retraits compris, R10), conseil exact d'un versement incertain sans identifiant (B2), puis un bouton
  644 |  * « Renvoyer » par ligne où can_resend n'est pas faux et un « Marquer versé » par ligne où can_mark_paid est vrai
  645 |  * (R51 : boutons conditionnés), et plus aucun « Relancer » (route retry supprimée, B4). Lot 9 ter (A.2.6) : un
  646 |  * « Constater non versé » par ligne où can_mark_not_sent est vrai (jamais grisé, absent ailleurs).
  647 |  */
  648 | async function cashoutsReady(page: Page): Promise<{ resend: Locator; markPaid: Locator; markNotSent: Locator }> {
  649 |     await expect(page.getByRole('heading', { name: /^versements à reprendre$/i })).toBeVisible();
  650 |     await expect(page.getByText(/^retrait$/i).filter({ visible: true }).first(), 'ligne « Retrait » (retraits compris, R10)').toBeVisible();
  651 |     await expect(page.getByText(ADVICE_UNCERTAIN_NO_ID).filter({ visible: true }).first(), 'conseil d’un versement incertain sans identifiant (B2)').toBeVisible();
  652 |     const resend = page.getByRole('button', { name: /^renvoyer/i }).filter({ visible: true });
  653 |     const markPaid = page.getByRole('button', { name: /^marquer versé/i }).filter({ visible: true });
  654 |     await expect(resend, 'un bouton « Renvoyer » par ligne où can_resend n’est pas faux').toHaveCount(CASHOUTS_RESENDABLE);
  655 |     await expect(markPaid, 'un bouton « Marquer versé » par ligne où can_mark_paid est vrai').toHaveCount(CASHOUTS_MARKABLE);
  656 |     await expect(page.getByRole('button', { name: /^relancer/i }), 'plus aucun « Relancer » (B4)').toHaveCount(0);
  657 |     const markNotSent = page.getByRole('button', { name: /^constater non versé/i }).filter({ visible: true });
  658 |     await expect(markNotSent, 'un bouton « Constater non versé » par ligne où can_mark_not_sent est vrai (lot 9 ter, A.2.4)').toHaveCount(CASHOUTS_NOT_SENT);
  659 |     return { resend, markPaid, markNotSent };
  660 | }
  661 | 
  662 | // ── Lot 9 : invitations, découverte, compte ─────────────────────────────────
  663 | 
  664 | /** Onglet « Invitations » du pilotage ouvert par ?tab=invitations (libellés figés, contrat 5.1). */
  665 | async function invitationsReady(page: Page): Promise<void> {
  666 |     await expect(page.getByRole('tab', { name: /^invitations/i })).toHaveAttribute('aria-selected', 'true');
  667 |     await expect(page.getByRole('button', { name: /^envoyer les invitations$/i })).toBeVisible();
  668 | }
  669 | 
  670 | /** Section « Près de chez vous » de l'accueil (contrat 5.2). */
  671 | function nearbySection(page: Page): Locator {
  672 |     return page.locator('section').filter({ has: page.getByRole('heading', { name: /^près de chez vous/i }) });
  673 | }
  674 | 
  675 | // ── Lot 9 bis : versements, droits, transferts, email (contrat 7.3) ─────────
  676 | 
  677 | const TRANSFER_URL = /\/api\/tickets\/[^/]+\/transfer$/;
  678 | /** Contrat 4.2 : refus d'une action sensible sans mot de passe saisi depuis moins de 10 minutes (R57). */
  679 | const PASSWORD_CONFIRMATION_REQUIRED = {
  680 |     error: 'Par sécurité, saisissez votre mot de passe pour continuer.', code: 'PASSWORD_CONFIRMATION_REQUIRED',
  681 | };
  682 | /** Aide exacte de PasswordChangeDialog (contrat 5.42). */
  683 | // Lot 9 quinquies (A7 : AUTH-11 ; modification signalée au rapport) : règle commune, 10 caractères, sans composition imposée
  684 | // (PASSWORD_HINT de lib/auth/password-rules.ts)
  685 | const PASSWORD_RULES_HELP = '10 caractères au moins. Une phrase de plusieurs mots est idéale ; majuscules et caractères spéciaux sont facultatifs.';
  686 | /** Jeton factice de /verify-email : la page ne valide rien au chargement (contrat 4.6), il n'est jamais envoyé. */
  687 | const VERIFY_EMAIL_TOKEN = 'e2e-jeton-factice-jamais-envoye-0123456789abcdef';
  688 | const VERIFY_EMAIL_API = '/api/account/email/verify';
  689 | 
  690 | /** Boîte de dialogue ouverte, modale simple ou de confirmation (ConfirmDialog). */
  691 | function anyDialog(page: Page, name?: RegExp): Locator {
  692 |     return name
  693 |         ? page.getByRole('dialog', { name }).or(page.getByRole('alertdialog', { name }))
  694 |         : page.getByRole('dialog').or(page.getByRole('alertdialog'));
  695 | }
  696 | 
  697 | /** Fiche partenaire d'un compte organisateur du seed de démonstration (erreur explicite si le seed ne l'a pas écrite). */
  698 | function partnerIdOf(i: DemoIds | null, key: DemoAccountKey): string {
  699 |     const id = ids(i).accounts[key].partnerId;
  700 |     if (!id) throw new Error(`[e2e] demo-ids.json : accounts.${key}.partnerId absent (fiche partenaire du seed de démonstration)`);
  701 |     return id;
  702 | }
  703 | 
  704 | /** Écran existant prolongé d'un contrôle après ses propres actions. */
  705 | function withExtraActions(screen: Screen, extra: (c: ScreenContext) => Promise<void>): Screen {
  706 |     return {
  707 |         ...screen,
  708 |         actions: async (c) => {
  709 |             if (screen.actions) await screen.actions(c);
  710 |             await extra(c);
  711 |         },
  712 |     };
  713 | }
  714 | 
  715 | /** Requêtes déjà parties vers un chemin d'API, lues dans le minutage des ressources de la page. */
  716 | async function requestsTo(page: Page, pathname: string): Promise<number> {
  717 |     return page.evaluate((p) => performance.getEntriesByType('resource').filter((e) => new URL(e.name).pathname === p).length, pathname);
  718 | }
  719 | 
  720 | // ── Lot 9 ter : zones, portes, liste des invités, stock, versements (contrat 7.1 à 7.4) ──
  721 | 
  722 | /** Clés de la graine v4 (D.3.2, fix(9t.seed), vague F). */
  723 | type Lot9terEventKey = Extract<DemoEventKey, 'zones' | 'dernieresPlaces'>;
  724 | 
  725 | /** Événement de la graine v4 lu par sa clé ; erreur explicite si le seed ne l'a pas écrit (capture rouge). */
  726 | function seedEvent(i: DemoIds | null, key: Lot9terEventKey): DemoEvent {
  727 |     const event: DemoEvent | undefined = ids(i).events[key];
  728 |     if (!event?.id) throw new Error(`[e2e] demo-ids.json : events.${key} absent (graine v4 du lot 9 ter, fix(9t.seed))`);
  729 |     return event;
  730 | }
```
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · fumee-superadmin >> admin-creation-administrateur — Administration — créer un compte : client ou contrôleur ; pour nommer un administrateur, adresse vérifiée puis « Changer le rôle »
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('button', { name: /^créer un compte$/i }) resolved to 2 elements:
    1) <button data-ev-action="" class="relative inline-flex items-center justify-center font-semibold cursor-pointer select-none transition-[background-color,border-color,color,filter,transform] duration-fast ease-standard motion-safe:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background min-h-11 px-4 text-sm rounded-full gap-1.5 bg-primary text-primary-foreg…>…</button> aka getByRole('button', { name: 'Créer un compte' }).first()
    2) <button data-ev-action="" class="relative inline-flex items-center justify-center cursor-pointer select-none transition-[background-color,border-color,color,filter,transform] duration-fast ease-standard motion-safe:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background min-h-14 px-7 rounded-full gap-2.5 bg-primary hover:bg-primary-hover border border-tra…>…</button> aka getByRole('button', { name: 'Créer un compte' }).nth(1)

Call log:
  - waiting for getByRole('button', { name: /^créer un compte$/i })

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
            - button "Notifications, 65 non lues" [ref=e35] [cursor=pointer]:
              - generic [aria-hidden] [ref=e39]: "65"
            - link "Mon profil (Elhadji SuperAdmin)" [ref=e40] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e41]: ES
      - main [ref=e43]:
        - generic [ref=e45]:
          - generic [ref=e46]:
            - link "Accueil de l’administration" [ref=e48] [cursor=pointer]:
              - /url: /admin/dashboard
            - generic [ref=e53]:
              - generic [ref=e54]:
                - heading "Comptes et administrateurs" [level=1] [ref=e55]
                - paragraph [ref=e56]: Créez un compte, donnez ses permissions à un administrateur, suspendez ou supprimez un compte.
              - generic [ref=e57]:
                - button "Actualiser" [ref=e58] [cursor=pointer]
                - button "Créer un compte" [ref=e67] [cursor=pointer]
          - button "Créer un compte" [ref=e75] [cursor=pointer]
          - generic [ref=e82]:
            - searchbox "Rechercher un compte" [ref=e84]
            - group "Filtrer par rôle" [ref=e85]:
              - button "Tous" [pressed] [ref=e86] [cursor=pointer]
              - button "Super-administrateur" [ref=e91] [cursor=pointer]
              - button "Administrateur" [ref=e93] [cursor=pointer]
              - button "Partenaire" [ref=e95] [cursor=pointer]
              - button "Contrôleur" [ref=e97] [cursor=pointer]
              - button "Client" [ref=e99] [cursor=pointer]
          - generic [ref=e101]:
            - heading "Aucun compte" [level=3] [ref=e108]
            - paragraph [ref=e109]: Aucun compte ne correspond à cette recherche. Changez le texte ou le rôle choisi.
    - navigation "Navigation rapide":
      - generic [ref=e110]:
        - link "Accueil" [ref=e111] [cursor=pointer]:
          - /url: /admin/dashboard
        - link "Validation" [ref=e118] [cursor=pointer]:
          - /url: /admin/events
        - link "Comptes" [ref=e122] [cursor=pointer]:
          - /url: /admin/users
        - link "Finance" [ref=e129] [cursor=pointer]:
          - /url: /admin/finance
        - link "Audit" [ref=e133] [cursor=pointer]:
          - /url: /admin/audit
  - alert [ref=e137]
```

# Test source

```ts
  528 | const F3B_TODO: StubResponse = {
  529 |     url: F3B_TODO_URL, method: 'GET', status: 200,
  530 |     body: {
  531 |         lines: [
  532 |             { key: 'to_resume', count: 2, amount: 17850 },
  533 |             { key: 'events_to_validate', count: 3, oldest_at: '2026-11-14T09:00:00.000Z' },
  534 |             { key: 'partners_to_validate', count: 2, resubmitted: 1 },
  535 |             { key: 'events_suspended', count: 2, past: 1, upcoming: 1 },
  536 |             { key: 'cash_discrepancies', count: 1, amount: 2500, events_count: 1, events: [{ event_id: '00000000-0000-4000-8000-00000000f3b1', title: 'Soirée Gorée', count: 1 }] },
  537 |             { key: 'debts', count: 3, amount: 12450 },
  538 |         ],
  539 |         upToDate: ['failed_sends', 'sms_cap'], allowed: F3B_ALL_LINES, partial: false, computedAt: '2026-11-16T14:32:00.000Z',
  540 |     },
  541 | };
  542 | const F3B_TODO_EMPTY: StubResponse = {
  543 |     url: F3B_TODO_URL, method: 'GET', status: 200,
  544 |     body: { lines: [], upToDate: F3B_ALL_LINES, allowed: F3B_ALL_LINES, partial: false, computedAt: '2026-11-16T14:32:00.000Z' },
  545 | };
  546 | /** ADMIN qui n'a que « Consulter » et « Gérer les événements » : menu et « Mes droits » (le serveur garde la vraie session). */
  547 | const F3B_LIMITED_ADMIN_ME: StubResponse = {
  548 |     url: /\/api\/auth\/me(\?.*)?$/, method: 'GET', status: 200,
  549 |     body: {
  550 |         authenticated: true,
  551 |         user: { id: '00000000-0000-4000-8000-00000000f3b2', email: null },
  552 |         profile: { id: '00000000-0000-4000-8000-00000000f3b2', first_name: 'Awa', last_name: 'Ndiaye', phone: '+221770000032', status: 'ACTIF', role: 'ADMIN', roles: ['ADMIN'] },
  553 |         roles: ['ADMIN'], partner: null, admin_permissions: ['events.read', 'events.write'],
  554 |     },
  555 | };
  556 | const F3B_TODO_LIMITED: StubResponse = {
  557 |     url: F3B_TODO_URL, method: 'GET', status: 200,
  558 |     body: {
  559 |         lines: [{ key: 'events_to_validate', count: 3, oldest_at: '2026-11-14T09:00:00.000Z' }],
  560 |         upToDate: ['events_suspended', 'cash_discrepancies'], allowed: ['events_to_validate', 'events_suspended', 'cash_discrepancies'],
  561 |         partial: true, computedAt: '2026-11-16T14:32:00.000Z',
  562 |     },
  563 | };
  564 | const F3B_NEW_ADMIN_ID = '00000000-0000-4000-8000-00000000f3b3';
  565 | const F3B_USERS_EMPTY: StubResponse = { url: /\/api\/admin\/users(\?.*)?$/, method: 'GET', status: 200, body: { users: [] } };
  566 | const F3B_NEW_ADMIN_RIGHTS: StubResponse = {
  567 |     url: /\/api\/admin\/permissions\?adminId=/, method: 'GET', status: 200, body: { success: true, adminId: F3B_NEW_ADMIN_ID, assignedPermissions: [] },
  568 | };
  569 | /**
  570 |  * Design 1c (administration, point 4) : liste des comptes imposée (un administrateur, une contrôleuse, un client), pour
  571 |  * capturer la liste remplie et la fenêtre « Changer le rôle » ; aucune écriture (la fenêtre est fermée sans valider).
  572 |  */
  573 | const D1C_USERS: StubResponse = {
  574 |     url: /\/api\/admin\/users(\?.*)?$/, method: 'GET', status: 200,
  575 |     body: {
  576 |         users: [
  577 |             { id: '00000000-0000-4000-8000-00000000d1c1', first_name: 'Ousmane', last_name: 'Faye', phone: '+221 77 000 00 41', email: 'ousmane.faye@exemple.sn', role: 'ADMIN', status: 'ACTIF', referral_status: 'STANDARD', created_at: '2026-11-02T09:00:00.000Z', activation: null },
  578 |             { id: '00000000-0000-4000-8000-00000000d1c2', first_name: 'Khadija', last_name: 'Sarr', phone: '+221 76 000 00 42', email: '', role: 'CONTROLEUR', status: 'SUSPENDU', referral_status: 'STANDARD', created_at: '2026-11-05T09:00:00.000Z', activation: 'PENDING' },
  579 |             { id: '00000000-0000-4000-8000-00000000d1c3', first_name: 'Mamadou', last_name: 'Kébé', phone: '+221 78 000 00 43', email: 'mamadou.kebe@exemple.sn', role: 'CLIENT', status: 'ACTIF', referral_status: 'AMBASSADEUR', created_at: '2026-11-07T09:00:00.000Z', activation: null },
  580 |         ],
  581 |     },
  582 | };
  583 | 
  584 | // ── Finition 3d : réponses imposées (aucune écriture réelle : codes, numéro et étape de sécurité simulés) ─────────
  585 | const F3D_BACKUP_URL = /\/api\/admin\/security\/backup-codes(\?.*)?$/;
  586 | const F3D_BACKUP_STATUS: StubResponse = { url: F3D_BACKUP_URL, method: 'GET', status: 200, body: { remaining: 7, generated_at: '2026-11-02T09:15:00.000Z' } };
  587 | const F3D_BACKUP_NONE: StubResponse = { url: F3D_BACKUP_URL, method: 'GET', status: 200, body: { remaining: 0, generated_at: null } };
  588 | const F3D_BACKUP_CREATED: StubResponse = {
  589 |     url: F3D_BACKUP_URL, method: 'POST', status: 200,
  590 |     body: {
  591 |         ok: true, remaining: 10, generated_at: '2026-11-17T10:00:00.000Z',
  592 |         codes: ['K7M2Q-R9XWT', 'B4NHP-3ZC8D', 'TQ6W2-MV9KA', 'H3RX7-PE5NJ', 'Z8CFA-2LUQ6', 'D5VKM-W7T3R', 'P2JE9-XN4HC', 'U6GQ3-B8ZMW', 'A9TRL-5KD2F', 'M3WX8-HQ7PV'],
  593 |     },
  594 | };
  595 | const F3D_PHONE_START: StubResponse = {
  596 |     url: /\/api\/admin\/(security|users\/[^/]+)\/phone\/start(\?.*)?$/, method: 'POST', status: 200,
  597 |     body: { ok: true, request_id: '00000000-0000-4000-8000-00000000f3d1', expires_at: '2026-11-17T10:10:00.000Z' },
  598 | };
  599 | /** Fenêtre du code administrateur (nouvel appareil) : le serveur garde la vraie session, seul l'état lu est imposé. */
  600 | const F3D_STEP_UP_SMS: StubResponse = {
  601 |     url: /\/api\/admin\/step-up(\?.*)?$/, method: 'GET', status: 200,
  602 |     body: { required: 'ADMIN_SMS_REQUIRED', reason: null, idleMinutes: 30, phone: '+221 77 *** ** 67' },
  603 | };
  604 | /** Caisse de « ce soir » : une caisse fermée avec un écart de 2 500 F en attente de validation (point 4c). */
  605 | const F3D_CASH: StubResponse = {
  606 |     url: /\/api\/partner\/events\/[^/]+\/pilotage\/cash(\?.*)?$/, method: 'GET', status: 200,
  607 |     body: {
  608 |         shifts: [{
  609 |             id: '00000000-0000-4000-8000-00000000f3d4', controller_id: '00000000-0000-4000-8000-00000000f3d5', controller_name: 'Moussa Ndiaye',
  610 |             status: 'CLOTURE', opened_at: '2026-11-16T18:00:00.000Z', closed_at: '2026-11-16T23:40:00.000Z', opening_float: 20000,
  611 |             cash_collected: 147500, expected: 167500, declared: 165000, difference: -2500, justification: 'Monnaie rendue en trop à la porte Nord',
  612 |             pin_cosigned: true, discrepancy_validated_at: null, scan_count: 12, scan_amount: 126000, counter_count: 2, counter_amount: 21500,
  613 |         }],
  614 |         by_controller: [{ controller_id: '00000000-0000-4000-8000-00000000f3d5', name: 'Moussa Ndiaye', cash_collected: 147500, shifts: 1, open_shifts: 0 }],
  615 |         totals: { cash_collected: 147500, open: 0, closed: 1, difference: -2500 },
  616 |         pin: { hasPin: true, updatedAt: '2026-11-16T17:30:00.000Z' },
  617 |         computed_at: '2026-11-16T23:45:00.000Z',
  618 |     },
  619 | };
  620 | 
  621 | /**
  622 |  * Ouvre la fenêtre de création d'un compte. Lot « administrateurs par e-mail » (modification signalée au rapport) : plus
  623 |  * de choix « Administrateur » (un compte neuf n'a pas d'adresse vérifiée) ; la phrase dit le chemin (client, adresse
  624 |  * vérifiée, puis « Changer le rôle »).
  625 |  */
  626 | async function f3bOpenCreateAccount(page: Page): Promise<void> {
  627 |     await expectHeading(page, /^comptes et administrateurs$/i);
> 628 |     await page.getByRole('button', { name: /^créer un compte$/i }).click();
      |                                                                    ^ Error: locator.click: Error: strict mode violation: getByRole('button', { name: /^créer un compte$/i }) resolved to 2 elements:
  629 |     const dialog = anyDialog(page, /^créer un compte/i);
  630 |     await expect(dialog).toBeVisible();
  631 |     await expect(dialog.getByRole('button', { name: /^administrateur/i }), 'plus de création directe d’un administrateur').toHaveCount(0);
  632 |     await expect(dialog.getByText(/pour nommer un administrateur : créez le compte comme client avec son adresse e-mail/i)).toBeVisible();
  633 | }
  634 | 
  635 | /**
  636 |  * Lot « administrateurs par e-mail » : liste avec un administrateur et un client sans adresse vérifiée (mention
  637 |  * « E-mail non vérifié », bandeau du nombre) ; aucune écriture.
  638 |  */
  639 | const LADMEL_USERS: StubResponse = {
  640 |     url: /\/api\/admin\/users(\?.*)?$/, method: 'GET', status: 200,
  641 |     body: {
  642 |         users: [
  643 |             { id: '00000000-0000-4000-8000-00000000ad01', first_name: 'Ousmane', last_name: 'Faye', phone: '+221 77 000 00 41', email: 'ousmane.faye@exemple.sn', email_verified: false, role: 'ADMIN', status: 'ACTIF', referral_status: 'STANDARD', created_at: '2026-11-02T09:00:00.000Z', activation: null },
  644 |             { id: '00000000-0000-4000-8000-00000000ad02', first_name: 'Mamadou', last_name: 'Kébé', phone: '+221 78 000 00 43', email: '', email_verified: false, role: 'CLIENT', status: 'ACTIF', referral_status: 'STANDARD', created_at: '2026-11-07T09:00:00.000Z', activation: null },
  645 |         ],
  646 |         admins_without_email: 1,
  647 |     },
  648 | };
  649 | /** Promotion simulée (aucune écriture) : réponse de « Changer le rôle » pour Mamadou Kébé (D1C_USERS, adresse vérifiée). */
  650 | const LADMEL_PROMOTE: StubResponse = {
  651 |     url: /\/api\/admin\/users\/00000000-0000-4000-8000-00000000d1c3\/role$/, method: 'POST', status: 200,
  652 |     body: { ok: true, role_after: 'ADMIN', roles: ['ADMIN', 'CLIENT'] },
  653 | };
  654 | 
  655 | /** Chiffres en place (plus aucun squelette « Chargement : … »). */
  656 | async function f3aFiguresReady(page: Page): Promise<void> {
  657 |     await expectHeading(page, /^finance$/i);
  658 |     await expect(page.getByRole('heading', { name: /^gagné par event village$/i })).toBeVisible();
  659 |     await expect(page.locator('[aria-busy="true"][aria-label^="Chargement :"]')).toHaveCount(0);
  660 | }
  661 | 
  662 | /**
  663 |  * Lot 9 bis : « Versements à reprendre » de /admin/finance (RefundsToRetry, contrat 5.1) chargé : titre exact, ligne
  664 |  * « Retrait » (retraits compris, R10), conseil exact d'un versement incertain sans identifiant (B2), puis un bouton
  665 |  * « Renvoyer » par ligne où can_resend n'est pas faux et un « Marquer versé » par ligne où can_mark_paid est vrai
  666 |  * (R51 : boutons conditionnés), et plus aucun « Relancer » (route retry supprimée, B4). Lot 9 ter (A.2.6) : un
  667 |  * « Constater non versé » par ligne où can_mark_not_sent est vrai (jamais grisé, absent ailleurs).
  668 |  */
  669 | async function cashoutsReady(page: Page): Promise<{ resend: Locator; markPaid: Locator; markNotSent: Locator }> {
  670 |     await expect(page.getByRole('heading', { name: /^versements à reprendre$/i })).toBeVisible();
  671 |     await expect(page.getByText(/^retrait$/i).filter({ visible: true }).first(), 'ligne « Retrait » (retraits compris, R10)').toBeVisible();
  672 |     await expect(page.getByText(ADVICE_UNCERTAIN_NO_ID).filter({ visible: true }).first(), 'conseil d’un versement incertain sans identifiant (B2)').toBeVisible();
  673 |     const resend = page.getByRole('button', { name: /^renvoyer/i }).filter({ visible: true });
  674 |     const markPaid = page.getByRole('button', { name: /^marquer versé/i }).filter({ visible: true });
  675 |     await expect(resend, 'un bouton « Renvoyer » par ligne où can_resend n’est pas faux').toHaveCount(CASHOUTS_RESENDABLE);
  676 |     await expect(markPaid, 'un bouton « Marquer versé » par ligne où can_mark_paid est vrai').toHaveCount(CASHOUTS_MARKABLE);
  677 |     await expect(page.getByRole('button', { name: /^relancer/i }), 'plus aucun « Relancer » (B4)').toHaveCount(0);
  678 |     const markNotSent = page.getByRole('button', { name: /^constater non versé/i }).filter({ visible: true });
  679 |     await expect(markNotSent, 'un bouton « Constater non versé » par ligne où can_mark_not_sent est vrai (lot 9 ter, A.2.4)').toHaveCount(CASHOUTS_NOT_SENT);
  680 |     return { resend, markPaid, markNotSent };
  681 | }
  682 | 
  683 | // ── Lot 9 : invitations, découverte, compte ─────────────────────────────────
  684 | 
  685 | /** Onglet « Invitations » du pilotage ouvert par ?tab=invitations (libellés figés, contrat 5.1). */
  686 | async function invitationsReady(page: Page): Promise<void> {
  687 |     await expect(page.getByRole('tab', { name: /^invitations/i })).toHaveAttribute('aria-selected', 'true');
  688 |     await expect(page.getByRole('button', { name: /^envoyer les invitations$/i })).toBeVisible();
  689 | }
  690 | 
  691 | /** Déclencheur de recherche visible selon la largeur : loupe sous lg, champ dès lg (les deux sont dans le DOM). */
  692 | function searchTrigger(page: Page): Locator {
  693 |     return page.locator('[data-ev-search]').filter({ visible: true }).first();
  694 | }
  695 | 
  696 | // ── Lot 9 bis : versements, droits, transferts, email (contrat 7.3) ─────────
  697 | 
  698 | const TRANSFER_URL = /\/api\/tickets\/[^/]+\/transfer$/;
  699 | /** Contrat 4.2 : refus d'une action sensible sans mot de passe saisi depuis moins de 10 minutes (R57). */
  700 | const PASSWORD_CONFIRMATION_REQUIRED = {
  701 |     error: 'Par sécurité, saisissez votre mot de passe pour continuer.', code: 'PASSWORD_CONFIRMATION_REQUIRED',
  702 | };
  703 | /** Aide exacte de PasswordChangeDialog (contrat 5.42). */
  704 | // Lot 9 quinquies (A7 : AUTH-11 ; modification signalée au rapport) : règle commune, 10 caractères, sans composition imposée
  705 | // (PASSWORD_HINT de lib/auth/password-rules.ts)
  706 | const PASSWORD_RULES_HELP = '10 caractères au moins. Une phrase de plusieurs mots est idéale ; majuscules et caractères spéciaux sont facultatifs.';
  707 | /** Jeton factice de /verify-email : la page ne valide rien au chargement (contrat 4.6), il n'est jamais envoyé. */
  708 | const VERIFY_EMAIL_TOKEN = 'e2e-jeton-factice-jamais-envoye-0123456789abcdef';
  709 | const VERIFY_EMAIL_API = '/api/account/email/verify';
  710 | 
  711 | /** Boîte de dialogue ouverte, modale simple ou de confirmation (ConfirmDialog). */
  712 | function anyDialog(page: Page, name?: RegExp): Locator {
  713 |     return name
  714 |         ? page.getByRole('dialog', { name }).or(page.getByRole('alertdialog', { name }))
  715 |         : page.getByRole('dialog').or(page.getByRole('alertdialog'));
  716 | }
  717 | 
  718 | /** Fiche partenaire d'un compte organisateur du seed de démonstration (erreur explicite si le seed ne l'a pas écrite). */
  719 | function partnerIdOf(i: DemoIds | null, key: DemoAccountKey): string {
  720 |     const id = ids(i).accounts[key].partnerId;
  721 |     if (!id) throw new Error(`[e2e] demo-ids.json : accounts.${key}.partnerId absent (fiche partenaire du seed de démonstration)`);
  722 |     return id;
  723 | }
  724 | 
  725 | /** Écran existant prolongé d'un contrôle après ses propres actions. */
  726 | function withExtraActions(screen: Screen, extra: (c: ScreenContext) => Promise<void>): Screen {
  727 |     return {
  728 |         ...screen,
```
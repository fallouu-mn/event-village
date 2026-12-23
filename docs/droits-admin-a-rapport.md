# Lot « Droits admin — A » : rapport

Branche `securite/droits-admin-a`, partie de `main` `06b7905440`. **Non fusionnée.**
Référence : `docs/audit/droits-admin-partenaires.md` (22/12/2026). Lecteurs : Fallou, et la session de contre-vérification.

**Règle appliquée** : l'administration surveille, modère et aide. Toute action qui touche un partenaire laisse un motif, une ligne
au journal avec l'auteur, et un message au partenaire qui dit que l'administration a agi et pourquoi.

## 1. État

| Point | État |
|---|---|
| Corrections du périmètre (C2 à C8, I1, I2, M1 à M8, Q3, Q9, Q10) | faites, à l'écran, à l'API et en base quand la base intervient |
| Hors lot | C1 (lot B), I3 (après le lancement) |
| Migrations | 4, **appliquées sur dev par Fallou** ; script de vérification : 43 lignes « OK » |
| Manifeste des migrations | complété **dans le commit de fusion** (règle de `CLAUDE.md` § 4) |
| Contre-vérification du 23/12 (`docs/audit/cv-droits-admin-a.md`) | I-1 à I-3 et mineurs 1 à 7 et 9 corrigés ; I-4 au § 8 ; mineur 8 signalé au § 7 |
| Runs | runs complets : 2/2, runs rapides : 6/6 (détail au § 6) |

## 2. Avant → après, par action

« Admin » : compte ADMIN avec le droit cité. « Super-admin » : compte SUPERADMIN.

| Action | Avant | Après | Le partenaire est prévenu par |
|---|---|---|---|
| Publier un événement (I1) | Admin, bouton et route | Refusé : 403 `ADMIN_CANNOT_PILOT`, transition retirée de la base | sans objet |
| Terminer un événement (I1) | Admin, bouton et route | Refusé, de même. L'automate termine toujours l'événement à la fin | sans objet |
| Réactiver un événement (I1) | Sans motif | Motif obligatoire | `EVENT_REACTIVATED`, avec le motif |
| Annuler un événement (M7) | Avis public et motif interne | Plus un motif destiné au partenaire (10 caractères au moins). Le motif interne n'est pas envoyé | `EVENT_CANCELLED_BY_ADMIN`, avec ce motif |
| Valider un écart de caisse (C2) | Admin `events.write` | Admin : refusé, 403, et `ADMIN_CANNOT_VALIDATE` en base ; la vue reste | sans objet |
| Valider l'écart d'un partenaire **suspendu** (C2, décision du 23/12) | Admin `events.write` | Super-admin seul, si la fiche est suspendue (vérifié en base), motif et mot de passe récent | `SHIFT_DISCREPANCY_VALIDATED_BY_ADMIN`, avec le motif |
| Renvoyer un retrait bloqué, le marquer versé (C3) | Admin `refunds.manage` | Super-admin, mot de passe récent, motif | `WITHDRAWAL_DECIDED_BY_ADMIN` |
| Constater un retrait non versé (C3) | Super-admin, mot de passe | Inchangé, plus l'avis | `WITHDRAWAL_DECIDED_BY_ADMIN` |
| Remboursement bloqué d'un client | Admin `refunds.manage` | Inchangé | inchangé |
| Rembourser un billet (Q3) | Admin, par la route du partenaire | Nouvelle route `/api/admin/tickets/[id]/refund` : `refunds.manage`, raison d'une liste fermée, commentaire. La route du partenaire lui est fermée | `TICKET_REFUNDED_BY_ADMIN` |
| Annuler une réservation de salle ou de table (Q3) | Admin, motif libre | `refunds.manage`, raison d'une liste fermée, commentaire | avis d'annulation existant, avec la raison |
| Annuler une commande, juger une absence (C8a) | Payeur coché d'avance, faute de l'établissement supposée | Aucun choix d'avance ; `PAYER_REQUIRED` si une somme est à rendre et que rien n'est choisi ; à l'annulation, `FAULT_REQUIRED` si la faute n'est pas dite | avis existant, avec le motif et le lien vers le support |
| Déclarer des espèces rendues (C8b) | Admin `refunds.manage` | Super-admin ; organisatrice suspendue (vérifié en base) ou injoignable (case cochée) ; motif | `CASH_REFUND_MARKED_BY_ADMIN` |
| Donner ou retirer les rôles Partenaire et Contrôleur (C4) | Admin `users.write`, par appel direct | Refusé : 409 `PARTNER_ROLE_FOLLOWS_SHEET` ou `CONTROLLER_ROLE_FOLLOWS_INVITATION`, à la route et en base | sans objet |
| Annuler une prestation par `/api/admin/services` (C5) | Admin, motif ajouté par le serveur | Écriture retirée ; la liste reste | sans objet |
| Ouvrir le PDF d'un billet ou d'un justificatif de salle (C6) | Tout admin, sans trace | Route du client réservée au client. Route d'administration : `payments.read`, motif, ligne `CLIENT_DOCUMENT_OPENED` | non : aide à un client |
| Supprimer le compte d'un partenaire (C7) | Super-admin, sans contrôle | Super-admin, motif, mot de passe ; 409 `ACCOUNT_NOT_FREE` tant que quelque chose est en cours | message de suppression du compte, avec le motif |
| Compte partenaire supprimé, par l'administration ou par le titulaire (I-1) | Fiche encore VALIDE, salles, tables et produits toujours en vente | Dans la même opération : fiche SUSPENDU, salles et établissements retirés, commandes fermées, produits indisponibles, ligne `PARTNER_CLOSED_WITH_ACCOUNT`. Si cette étape échoue, le compte n'est pas supprimé | message de suppression du compte (l'avis de suspension est annulé) |
| Suspendre la campagne d'un partenaire (mineur 4) | Motif au journal seulement | Inchangé, plus l'avis | `CAMPAIGN_SUSPENDED_BY_ADMIN`, avec le motif |
| Supprimer le compte d'un contrôleur (C7) | Admin `users.write`, sans contrôle | Mêmes contrôles, motif et mot de passe | de même, au contrôleur |
| Exporter les participants avec leurs contacts (Q9) | Admin `events.read` | Super-admin, finalité obligatoire | `PARTICIPANTS_EXPORTED_BY_ADMIN` |
| Exporter les participants sans contacts (décision du 23/12) | Admin `events.read`, sans ligne au journal | Inchangé, plus une ligne `PARTICIPANTS_EXPORTED` au journal. L'export avec contacts l'écrit aussi | non : aucun contact ne sort |
| Voir les finances globales (Q10) | Admin `payments.read` | Super-admin. L'admin garde la recherche d'un client dans Support | sans objet |
| Masquer un avis ou une réponse (M3) | Partenaire non prévenu | Prévenu | `REVIEW_HIDDEN_BY_ADMIN`, avec le motif |
| Ouvrir le pilotage d'un partenaire (I2, M1) | Écrans et boutons du partenaire | Bandeau « Lecture seule — vue de supervision », aucun bouton d'action | sans objet |
| Lire les invités, l'équipe, les absents (M6) | Sans trace | Ligne `PARTNER_DATA_VIEWED`, une par liste et par lecteur en 10 minutes | non |

## 3. Preuve et test, par constat

### Corrections de la contre-vérification

| N° | Correction | Test |
|---|---|---|
| I-1 | `account_partner_close` (nouvelle, `20270310000004_ldroa_comptes.sql`), appelée par `lib/admin/admin.service.ts` avant la fermeture du compte de connexion, pour les deux chemins | `ldroa-droits-admin` (4) : supprimé par l'administration, puis par le titulaire ; salle, table et commande refusées ; une salle déjà refusée ne revient pas en file de validation |
| I-2 | `partnerId` obligatoire pour l'administration (`400 PARTNER_SCOPE_REQUIRED`) et lecture au journal dans `app/api/partner/team/all/route.ts` et `team/[eventId]/route.ts` | `ldroa-droits-admin` (M6), `droits-partenaire-9bis` |
| I-3 | `lib/notifications/catalog.ts` : chaque décision de l'administration la nomme, sur chaque canal. Quand le même avis peut venir du partenaire, la base écrit `by: ADMIN` | `tests/schema/ldroa-avis-administration.test.ts` : 75 variantes de décision, cloche, téléphone, e-mail et SMS, un segment au pire cas. L'en-tête « Event Village : » du SMS ne compte pas. Un type nouveau au nom de décision doit être classé |
| Mineur 1 | `ticket_refund_request` : un administrateur qui demande pour son propre billet reporté suit la règle du porteur | `ldroa-droits-admin`, `lot9bis-report` |
| Mineur 2 | `order_admin_cancel` et la route : faute non dite, refus `FAULT_REQUIRED` | `ldroa-droits-admin`, `l12d-livreur-admin` |
| Mineur 3 | `order_cancel` : `refunds.manage` seul, plus `events.write` | `ldroa-droits-admin` |
| Mineur 4 | `campaign_control` prévient l'organisateur | `l13f1-campagnes` |
| Mineurs 5 et 6 | `admin_account_deletion_check` : un brouillon ne bloque plus ; des espèces encore à rendre bloquent (`CASH_REFUND_DUE`) | `ldroa-droits-admin` (4) |
| Mineurs 7 et 9 | raison de `tests/helpers/routes-ecriture.ts` et commentaire de `table_reservation_cancel` corrigés | texte seulement |

Le script `03-verification.sql` est maintenant lancé par `ldroa-droits-admin` sur la base des tests.

### Constats de l'audit

Chaque preuve de l'audit a été relue sur `main` avant de corriger ; toutes étaient encore exactes.

| N° | Correction | Test |
|---|---|---|
| C2 | `lib/auth/admin-boundary.ts`, `shift_discrepancy_validate`, `components/partner/pilotage/CashTab.tsx` | `tests/parcours/f2acv-ecart-caisse.test.ts` (c), `tests/schema/l13g1-admin.test.ts` |
| C2, partenaire suspendu | `app/api/admin/shifts/[id]/validate-discrepancy/route.ts` (nouvelle), `components/admin/SuspendedPartnerDiscrepancies.tsx`, `shift_discrepancy_validate` | `f2acv-ecart-caisse` (d), `ldroa-statique`, scène de navigateur `admin-ecart-partenaire-suspendu` |
| C3, Q2 | `lib/payments/cashout-decision-guard.ts`, `cashout_admin_decide`, `cashout_admin_not_sent` | `tests/parcours/ldroa-droits-admin.test.ts` (5), `versements-reprise`, `argent9ter-non-verse` |
| C4 | `app/api/admin/users/route.ts`, `user_roles_set` | `ldroa-droits-admin` (3), `attribution-roles`, `changement-role-admin`, `droits-admin-9bis` |
| C5 | `app/api/admin/services/route.ts` | `tests/schema/ldroa-statique.test.ts`, `dette-admin-services` |
| C6 | `app/api/tickets/[id]/pdf`, `app/api/halls/reservations/[id]/pdf`, les deux routes `app/api/admin/…/pdf`, `admin_document_open` | `ldroa-droits-admin` (2), `salles-justificatif` |
| C7 | `lib/admin/admin.service.ts`, `lib/admin/account-deletion.ts`, `admin_account_deletion_check` | `ldroa-droits-admin` (4) |
| C8a, Q4 | `order_admin_cancel`, `order_absence_decide`, `components/orders/admin/AdminOrderMoneyActions.tsx` | `l12d-livreur-admin`, `cv12d-2-gardes`, `ldroa-statique` |
| C8b, Q5 | `event_cash_refund_mark_admin`, `components/partner/pilotage/CashRefundsList.tsx` | `f3d-suppleance`, `cvf3d-4-especes`, `ldroa-statique` |
| I1, Q6 | table `event_status_transitions`, `app/api/admin/events/[id]/transition/route.ts` | `ldroa-droits-admin` (6), `admin-evenements`, `cycle-transitions` |
| I2, M1 | `components/partner/SupervisionBanner.tsx`, `useSupervision.ts`, onglets du pilotage | `ldroa-statique` (9), scène de navigateur `admin-ecart-a-valider` |
| M2 | `app/api/admin/promotions/route.ts` supprimée | `ldroa-statique` |
| M3 | `private.review_hidden_notice` et les trois fonctions de masquage | `lfin-avis`, `ldroa-statique` |
| M4 | `lib/admin/permission-labels.ts` ; lignes existantes recopiées au journal, puis retirées | `ldroa-statique`, `droits-boutons-9bis`, `f3b-droits` |
| M5 | `has_admin_permission`, `campaign_is_manager`, `notif_admin_recipients` passent par `admin_can` | `ldroa-statique` |
| M6 | `admin_consultation_log`, `lib/admin/consultation-log.ts` | `ldroa-droits-admin` (M6) |
| M7 | `event_cancel`, `notif_event_status_changed`, `components/events/EventCancelDialog.tsx` | `messages-acteurs-9bis`, `admin-evenements` |
| M8 | `private.audit_actor`, `audit_log_changes`, en-tête `x-ev-actor` | `ldroa-droits-admin` (M8) |
| Q3 | `lib/admin/refund-motives.ts`, `ticket_refund_request`, `hall_reservation_cancel`, `table_reservation_cancel` | `ldroa-droits-admin` (Q3), `ldroa-statique`, `finance-remboursement-billet` |
| Q9 | `participants_export` | `ldroa-droits-admin` (Q9), `droits-partenaire-9bis` |
| Q10 | `app/api/admin/finance/*`, `withdrawals`, `commissions`, `metrics` | `f3a-routes`, `versements-frais` |

**Tests manquants de l'audit** : n° 2 à 6 dans `tests/parcours/ldroa-droits-admin.test.ts`, n° 7 dans
`tests/audit/ldroa-inventaire-ecritures.test.ts`, n° 9 dans `tests/schema/ldroa-statique.test.ts`. Les n° 1 et 8 dépendent de C1
et d'I3, hors lot.

**Inventaire (n° 7)** : 255 écritures lues dans les fichiers `route.ts`. 149 sont permises, chacune avec sa raison dans
`tests/helpers/routes-ecriture.ts` ; 106 sont refusées à l'admin comme au super-admin. Une route nouvelle non classée fait échouer
le test. L'inventaire a déjà trouvé trois routes (`/api/admin/communications/emetteurs`, `quotas`, `reglages`) qui lisaient la
demande avant de vérifier le rôle : un admin recevait 400 au lieu de 403. Aucune écriture n'était possible. Corrigé.

## 4. Pour la contre-vérification : l'argent

Montants, calculs et ordre des verrous sont inchangés. Seuls changent : qui peut agir, ce qui est exigé, et qui est prévenu.

**Ajouts après la contre-vérification** : `order_cancel` (droit seulement) et `admin_subscription_grant` (une donnée d'avis) ; aucun
montant, aucune écriture ne change.

**Migration `20270310000003_ldroa_argent.sql`** : `cashout_admin_decide`, `cashout_admin_not_sent`, `ticket_refund_request`,
`hall_reservation_cancel`, `table_reservation_cancel`, `order_cancel`, `order_admin_cancel`, `order_absence_decide`,
`event_cash_refund_mark_admin`.
**Migration `20270310000002_ldroa_evenements.sql`** : `event_cancel`, `admin_subscription_grant`.

**TypeScript** :
- `lib/payments/cashout.service.ts`, `lib/payments/cashout-decision-guard.ts` ;
- `lib/events/event-cancellation.service.ts` ;
- `lib/halls/booking.ts`, `lib/tables/booking.ts`, `lib/orders/booking.ts` ;
- `app/api/admin/cashouts/[id]/{resend,mark-paid}/route.ts`, `app/api/admin/refunds/route.ts` ;
- `app/api/admin/tickets/[id]/refund/route.ts` (nouvelle), `app/api/partner/events/[id]/tickets/[ticketId]/refund/route.ts` ;
- `app/api/admin/{halls,tables}/reservations/[id]/cancel/route.ts`, `app/api/admin/orders/[id]/{cancel,absence}/route.ts` ;
- `app/api/admin/events/[id]/cancel/route.ts`, `app/api/admin/events/[id]/cash-refunds/[paymentId]/route.ts` ;
- `app/api/admin/services/route.ts` (écriture retirée ; `tests/helpers/inventaire-ecritures-ts.ts` baissé d'autant).

### Registres

| Registre | Entrées |
|---|---|
| `REDEFINITIONS_ARGENT` (11) | `public.event_cancel`, `public.admin_subscription_grant` (`20270310000002_ldroa_evenements.sql`) ; `public.cashout_admin_decide`, `public.cashout_admin_not_sent`, `public.ticket_refund_request`, `public.hall_reservation_cancel`, `public.table_reservation_cancel`, `public.order_cancel`, `public.order_admin_cancel`, `public.order_absence_decide`, `public.event_cash_refund_mark_admin` (`20270310000003_ldroa_argent.sql`) |
| `ecritures-argent.ts` (7) | `public.cashout_admin_decide` : `cashouts`, `refunds` ; `public.cashout_admin_not_sent` : `cashouts` ; `public.ticket_refund_request` : `refunds`, `cashouts` ; `public.event_cash_refund_mark_admin` : `event_cash_refund_marks` (toutes dans `20270310000003_ldroa_argent.sql`) ; `public.admin_subscription_grant` : `partner_subscriptions` (`20270310000002_ldroa_evenements.sql`) |
| `recopies-declarees.ts` (52) | `20270310000001_ldroa_droits.sql` : `public.has_admin_permission` (13), `private.campaign_is_manager` (3), `public.notif_admin_recipients` (1) |
| | `20270310000002_ldroa_evenements.sql` : `public.shift_discrepancy_validate` (5), `public.participants_export` (3), `public.notif_event_status_changed` (2), `public.admin_subscription_grant` (1) |
| | `20270310000003_ldroa_argent.sql` : `public.event_cash_refund_mark_admin` (5), `public.table_reservation_cancel` (4), `public.cashout_admin_decide` (3), `public.hall_reservation_cancel` (3), `public.order_admin_cancel` (4), `public.order_absence_decide` (2), `public.order_cancel` (2), `public.ticket_refund_request` (1) |

Redéfinies par ajouts seuls, hors argent, donc sans entrée : `user_roles_set`, `audit_log_changes`, `admin_partner_review_hide`,
`admin_venue_review_hide`, `admin_review_reply_hide`, `campaign_control`, `order_notify`. Aucune table créée ; une colonne ajoutée,
`event_cancellations.partner_reason`. Aucun `EXECUTE` dynamique, aucun déclencheur nouveau, aucun `ALTER FUNCTION`.

`20270310000004_ldroa_comptes.sql` crée `admin_account_deletion_check`, qui lit l'argent et n'en écrit pas, et
`account_partner_close`, qui n'y touche pas.

## 5. Tests changés

Aucun test retiré. Un test qui prouvait un droit retiré prouve maintenant le refus.

| Test | Ancienne valeur | Nouvelle valeur |
|---|---|---|
| `f2acv-ecart-caisse` | l'admin valide l'écart : 200 ; admin sans droit : `SHIFT_NOT_FOUND` | 403, et `ADMIN_CANNOT_VALIDATE` en base pour les deux ; test (d) ajouté pour le super-admin et le partenaire suspendu |
| `l13g1-admin` | l'exemption de l'écart de caisse existe | elle n'existe plus |
| `admin-evenements` | publier et terminer : 200 ; réactiver sans motif : 200 | 403 `ADMIN_CANNOT_PILOT` ; sans motif : 400 ; annuler sans motif pour le partenaire : 400 |
| `cycle-transitions` | 17 couples permis ; un admin termine ; annulé → publié : 409 | 15 couples ; l'automate termine ; 403 |
| `notif-pros`, `messages-admin-9ter` | l'admin publie, l'avis part ; SMS de réactivation sans motif | publication refusée, aucun avis ; le SMS donne le motif |
| `droits-partenaire-9bis` | l'admin change le statut, annule, rembourse et exporte les contacts par les routes du partenaire | lecture seule ; contacts : super-admin seul |
| `droits-admin-9bis`, `attribution-roles`, `changement-role-admin`, `revocation-sessions`, `dette-roles-otp` | rôle Partenaire ou Contrôleur donné ou retiré : 200 | 409 |
| `cb3-position-obligatoire` | un admin publie sans position : `POSITION_REQUIRED` | `TRANSITION_NOT_ALLOWED` ; la partenaire garde `POSITION_REQUIRED` |
| `anonymisation-debogage` | un contrôleur supprimé sans motif ni mot de passe : 200 | motif et mot de passe donnés : 200 |
| `pilotage-acces` | export avec contacts : 200 avec `events.read` et `partners.read` | 403 `SUPERADMIN_ONLY` ; super-admin : 200 |
| `messages-detenteur-9ter` | remboursement de l'admin par la route du partenaire | par `/api/admin/tickets/[id]/refund` |
| `audit-transactionnel`, `fiche-partenaire-9bis`, `acces-caisse-pin` | mise en place par un rôle ou un geste d'administration retiré | même vérification, par le chemin permis |
| `salles-justificatif`, `salles-justificatif-pur` | l'admin reçoit le PDF par la route du client : 200 | 404 ; route d'administration avec motif : 200 |
| `versements-reprise` | `can_mark_paid` vrai pour l'admin | faux ; vrai pour le super-admin ; décision de l'admin : 403 |
| `argent9ter-non-verse` | aucun avis propre à la décision | avis `WITHDRAWAL_DECIDED_BY_ADMIN` attendu |
| `finance-remboursement-billet`, `lot9bis-remboursement-fin` | remboursement par la route du partenaire | par `/api/admin/tickets/[id]/refund` |
| `l10a-annulation`, `l11a-annulation`, `essai-simule`, `l11c-tables`, `paiement-remboursement`, `cv10a-helpers`, `cv11a-helpers` | motif libre | raison de la liste et commentaire |
| `l12d-livreur-admin`, `l12e1-statistiques`, `cv12d-2-gardes` | payeur par défaut | payeur obligatoire, sinon `PAYER_REQUIRED` |
| `f3d-suppleance`, `cvf3d-4-especes` | l'admin `refunds.manage` déclare les espèces : 200 | super-admin avec la situation ; admin : 403 |
| `dette-admin-services` | `PATCH` : 200 | 405 |
| `f3a-routes`, `lot9quater-droits`, `versements-frais`, `f3b-droits`, `f3b-securite`, `droits-boutons-9bis` | finances ouvertes à `payments.read` ; deux droits de plus dans la grille | 403 pour un admin ; deux droits de moins |
| `finition1-equipe` | `can_manage` vrai pour un admin | faux |
| `lfin-avis` | masquage sans avis | avis avec motif (vérification ajoutée) |
| `messages-acteurs-9bis` | le SMS du partenaire reprend l'avis public | il donne le motif qui lui est destiné |
| `notif-modeles`, `notif-outbox` | types d'avis d'avant | six types de plus ; `EVENT_REACTIVATED` avec motif |
| `r3-fonctions-rpc` | liste des fonctions réservées au serveur | quatre de plus |
| `l12d-statique` | « avant le lot » : tout fichier absent du lot | tout fichier daté avant le lot |
| `f3b-ecrans`, `f3d-ecrans`, `f3b-confirmations`, `design1b-billets`, `l11a-textes`, `messages-bruts`, `pilotage-entrees-ecran` | anciens textes et emplacements d'écran | nouveaux |
| `cycle-helpers`, `cycle-annulation`, `cycle9bis-carte-billet`, `cvavis2-1-trous`, `cvavis2-2-gardes`, `argent9ter-parrainage-gel`, `avis2-cv-correctifs`, `avis2-titulaires-table`, `dette-suspendu-temps-reel`, `messages-annulation-9bis`, `textes-base-9bis` | réactivation sans motif, annulation sans motif pour le partenaire, fin par un admin | mêmes vérifications, avec les motifs exigés et la fin par l'automate |
| `lot9bis-fonds-suspension` | réactivation refusée (`PARTNER_SUSPENDED`), par la route du partenaire | même refus, par la route d'administration, avec motif |
| Navigateur : `e2e/support/screens.ts`, `e2e/lot12d.responsive.spec.ts` | espèces déclarées depuis le pilotage ; écart validé par l'admin ; payeur coché | depuis la fiche d'administration ; bandeau de supervision sans bouton ; aucun payeur coché |

**Après la contre-vérification** :

| Test | Ancienne valeur | Nouvelle valeur |
|---|---|---|
| `notif-modeles`, `notif-pros`, `notif-canaux`, `messages-comptes-9bis`, `cycle9bis-cloture-admin`, `f2b-message-validation`, `f4-textes`, `avis2-parrainage-paiement` | textes exacts sans auteur : « … est validé », « … suspendu », « par notre équipe », « supprimé par l'équipe » | mêmes textes, avec « par Event Village » ou « par l'administration » |
| de même, SMS à motif long | motif coupé à 40 caractères (événement refusé ou suspendu), 34 (demande refusée), 33 (compte suspendu) | coupé à 35, 34, 26 et 32, pour rester à un segment ; le motif entier reste dans la cloche et l'e-mail |
| `f4-textes` | « Dossier déjà complété une fois », « Complétez votre dossier » | « Dossier déjà complété », « Complétez-la » |
| `f5-liens-avis` | exceptions d'avant | une de plus : une campagne n'a pas de page propre |
| `droits-partenaire-9bis` | l'administration lit `team/all` et `team/[eventId]` sans `partnerId` : 200 | avec `partnerId` : 200 (sans : 400, prouvé dans `ldroa-droits-admin`) |
| `l12d-livreur-admin` | deux annulations sans `partnerFault` : 200 | `partnerFault: true` ajouté |
| `messages-annulation-9bis` | acheteur au guichet, annulation par l'administration : « {titre} … est annulé. Remboursement par l'organisateur. » | « {titre, 14 caractères} … est annulé par Event Village. Remboursement par l'organisateur. » |
| `l13f1-campagnes`, `lot9bis-report` | rien sur ces deux points | avis de campagne suspendue ; porteur qui est aussi administrateur |

L'audit (§ 5) citait aussi trois passages laissés tels quels, parce qu'ils relèvent de C1 (`lot9quinquies-cv-admin-rest`) et
d'I3 (`lot9quater-droits:250`, `droits-partenaire-9bis:598`).

## 6. Runs

| Run | Type | Commit | Résultat |
|---|---|---|---|
| 1261 | rapide 1/6 | `4560265e33` | arrêté sans rien tester : liste de suites vide (mon erreur) |
| 1262 | rapide 2/6 | `3078080402` | coupé à 60 minutes : 170 suites sur 291, trop pour une seule base. Écarts réels corrigés |
| 1263 | rapide 3/6 | `8dd636b8ac` | responsive vert ; 103 suites, 8 tests rouges, tous dans les tests |
| 1264 | **complet 1/2** | `2b12269459` | **752 suites vertes sur 754** ; navigateur, responsive, budgets JS et mesure mobile verts |
| 1265 | rapide 4/6 | `21446d908d` | **vert** : 6 suites, 86 tests |
| 1266 | rapide 5/6 | `5f915257de` | **vert** : 97 suites sur 97, types et lint ; responsive vert ; écran « Valider cet écart de caisse ? » relu sur capture |
| 1267 | **complet 2/2** | `d2667cded1` | **753 suites vertes sur 755** ; types, lint, navigateur, responsive, budgets JS et mesure mobile verts |
| 1268 | rapide 6/6 | `382c895028` | **vert** : les deux suites rouges du run 1267 (25 et 5 tests), types et lint |

**Runs complets : 2/2, runs rapides : 6/6.**

Dans le run complet 1264, toutes les suites d'argent, de billets, de transfert, de remboursement et de hors ligne sont vertes.
Mesure mobile (seuil 90) : accueil 99, fiche d'un événement et « Mes billets » entre 99 et 100 ; 0 défaut d'affichage sur 258 contrôles
de page, de 320 à 1 440 px. Aucun seuil baissé, aucun budget JS relevé.

Les deux rouges du run 1264 venaient des tests : `cb3-position-obligatoire` attendait encore qu'un admin puisse tenter de publier, et
l'inventaire laissait en base un code SMS que `migration-lot9-rejouable`, qui rejoue une ancienne migration, refusait. Entre ce
run et le run 1265, seuls ces deux fichiers de test changent.

**Run complet 1267** (décisions du 23/12 et corrections de la contre-vérification) : les quatre migrations s'appliquent sur une base
neuve ; les suites d'argent, de billets, de transfert, de remboursement et de hors ligne sont vertes. Mesure mobile : 99 à 100 sur les
trois pages. Responsive : 0 défaut sur 258 contrôles de page.

Les deux rouges de ce run viennent des tests ; le produit se comporte comme voulu :
- `ldroa-droits-admin` (deux tests d'I-1) : fiche suspendue, ventes fermées et réservations refusées étaient bien vérifiées. Le test
  exigeait ensuite l'état `CANCELLED` pour chaque canal de l'avis de suspension ; l'e-mail était `SKIPPED`, donc jamais envoyé non plus.
- `messages-annulation-9bis` : un texte exact de SMS attendait encore l'ancienne phrase, sans « par Event Village » (I-3).

Les deux attentes sont corrigées et vertes au run 1268. Aucun fichier de l'application ni aucune migration n'a changé depuis le run
1267. À la demande de Fallou, le test d'I-1 prouve maintenant qu'aucun avis de suspension ne part, au lieu de lire seulement un statut :
après un vrai passage de l'envoyeur, zéro essai et aucun envoi sur les quatre canaux ; rien reçu par SMS, e-mail (adresse vérifiée) et
cloche ; et, comme témoin, l'avis de suppression arrive bien au même numéro et à la même adresse quand l'administration supprime le
compte. Pour la notification du téléphone, la preuve est « zéro essai » dans la file : le partenaire de test n'a pas d'appareil abonné.

## 7. À savoir

**Décidé par Fallou le 23/12/2026** : points 2 à 6 acceptés ; points 1 et 3 changés comme écrit ci-dessous.
1. **Écart de caisse d'un partenaire suspendu.** Le super-admin peut le valider, seulement si la fiche est suspendue (vérifié en
   base), avec motif et mot de passe ; le partenaire est prévenu. Le geste se fait sur la fiche d'administration de l'événement ;
   le pilotage reste sans bouton. Si le partenaire est actif, la base répond `PARTNER_NOT_SUSPENDED`.
2. **« Clore » un événement suspendu reste permis à l'administration.** Q6 retire « Terminer » un événement publié. J'ai gardé la
   clôture d'un événement suspendu, qui est une suite de la modération.
3. **Un admin peut encore exporter la liste des participants sans contacts** (`events.read`), depuis la fiche d'administration. Q9
   ne vise que les contacts. Cet export est désormais inscrit au journal, avec l'auteur et le nombre de lignes.
4. **Un admin `refunds.manage` garde la page Finance**, limitée aux remboursements à traiter, sans aucun chiffre global.
5. **Supprimer un compte est plus strict pour l'administration que pour le titulaire** : les réservations et commandes encore à
   honorer, et les espèces encore à rendre, bloquent aussi. Le titulaire garde ses refus actuels ; ses ventes sont fermées pareil.
6. **« Injoignable » (C8b) repose sur la parole du super-admin** : la base vérifie la suspension, elle ne peut pas vérifier cela.

**Hors périmètre, à signaler (mineur 8)** : `components/events/EventCancelDialog.tsx` change aussi une dizaine de classes de couleur
(`text-fg` → `text-foreground-strong`, `bg-surface-sunken` → `bg-background`…), sans lien avec les droits.

**Limites connues**
- SMS d'un événement annulé par l'administration : le titre est coupé à 14 caractères, pour nommer Event Village en un segment.
- Une fiche fermée par la suppression du compte peut encore être remise VALIDE par `partner_status_set` ; ses salles,
  établissements et produits restent retirés.
- L'inventaire des écritures appelle les routes « propre compte » avec un identifiant au hasard, et ne verrait pas une route `GET`
  qui écrirait.
- En base, `event_controller_set_cash` et les autres fonctions d'I3 accepteraient encore un admin ; la garde de l'application
  refuse. Cinq lectures directes d'`admin_permissions` restent dans ces fonctions.
- Le partenaire peut lire le motif **interne** d'une annulation en interrogeant directement la base (règle
  `event_cancellations_select`). C'était déjà le cas ; **passé au lot B** (décision du 23/12).
- La liste des tables à l'entrée, lue par un admin, n'est pas journalisée.
- L'avis `EVENT_PUBLISHED_BY_ADMIN` ne peut plus partir ; son texte reste au catalogue pour les anciens avis.
- Supprimer un partenaire n'est toujours pas proposé à l'écran ; la route l'accepte.

## 8. Appliquer les migrations (Fallou)

**Dossier** : `C:\Users\DELL\Documents\event-village-droits-admin`. Dans **Git Bash** :

```bash
cd /c/Users/DELL/Documents/event-village-droits-admin
mkdir -p supabase/.temp && cp -r ../event-village/supabase/.temp/. supabase/.temp/

env -u SUPABASE_ACCESS_TOKEN npx -y supabase@3.4.0 config validate
env -u SUPABASE_ACCESS_TOKEN npx -y supabase@3.4.0 migration list --remote
env -u SUPABASE_ACCESS_TOKEN npx -y supabase@3.4.0 db push --remote --dry-run
```

La copie de `.temp` relie ce dossier au projet de dev. Le dry-run doit citer **exactement** ces quatre fichiers, rien d'autre :

1. `20270310000001_ldroa_droits.sql`
2. `20270310000002_ldroa_evenements.sql`
3. `20270310000003_ldroa_argent.sql`
4. `20270310000004_ldroa_comptes.sql`

**Arrêt ici** : envoyer la sortie du dry-run, attendre la validation, puis :

```bash
env -u SUPABASE_ACCESS_TOKEN npx -y supabase@3.4.0 db push --remote
env -u SUPABASE_ACCESS_TOKEN npx -y supabase@3.4.0 migration list --remote
```

Enfin, coller `supabase/hotfix/2026-12-22-droits-admin-a/03-verification.sql` dans l'éditeur SQL : **43 lignes**, toutes « OK ». Ce
script ne fait que lire.

### Quand les appliquer

**Juste avant la fusion, le même jour** (décision du 23/12). Entre les deux, la base applique déjà les nouvelles règles avec les anciens
écrans. Les parcours des clients et des partenaires ne changent pas ; ceux de l'administration, si.

**À ne pas faire d'ici la mise en ligne du nouveau code** :

| Geste | Ce qui arriverait |
|---|---|
| Créer un compte contrôleur (« Nouveau compte ») | Compte de connexion créé, puis rôle refusé : erreur 500, compte incomplet, numéro pris |
| Masquer un avis ou une réponse | Masqué, mais le partenaire n'est jamais prévenu |
| Exporter les participants avec leurs contacts | Même chose : avis perdu |
| Constater un retrait non versé | Même chose : avis perdu |
| Suspendre la campagne d'un partenaire | Même chose : avis perdu |

L'ancien code ne connaît pas ces nouveaux avis : il les classe en échec définitif, sans nouvel essai.

**Refusés pendant ce temps, sans dégât** : réactiver ou annuler un événement, annuler une réservation de salle ou de table, annuler une
commande, rembourser un billet, déclarer des espèces rendues, décider d'un retrait bloqué.

**Contrôle après la mise en ligne**, dans l'éditeur SQL (lecture seule ; doit rendre zéro ligne) :

```sql
SELECT type, channel, recipient_user_id, created_at, reason
  FROM public.notification_outbox
 WHERE reason LIKE 'TEMPLATE_ERROR%'
   AND created_at > now() - interval '2 days'
 ORDER BY created_at DESC;
```

Une ligne rendue est un avis perdu : m'envoyer le résultat, le partenaire sera prévenu autrement.

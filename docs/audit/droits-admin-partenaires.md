# Ce que le super-admin et l'admin peuvent faire chez les partenaires

Vérification du 22/12/2026 sur `main` (`6b1bb00857`). Lecture du code seulement : aucun fichier corrigé, aucun test ni run lancé, aucune base interrogée. Les constats décrivent donc ce que le code permet ; ils n'ont pas été rejoués en direct.

## L'essentiel

- **Le pilotage est fermé, sauf « Publier » et « Terminer » un événement (I1).** Depuis le lot 13g-1, ni le super-admin ni l'admin ne peuvent créer ou modifier un événement, une salle, une carte, un produit, un prix ou un quota, inviter, scanner, vendre au guichet ou gérer une équipe. Une garde unique le refuse (`lib/auth/admin-boundary.ts:48-59`, appelée par `lib/auth/session.ts:100`).
- **Huit écarts critiques restent**, dont quatre touchent à l'argent. Aucun ne crée de billet ni d'invitation.
- **Le plus large** : un admin sans aucun droit coché peut lire toute la base des clients, des paiements, des retraits et des pièces d'identité en interrogeant directement Supabase, sans laisser de trace (C1).
- **Il n'y a pas d'impersonation, et le mode assistance n'existe pas.**
- Dix points demandent une décision de Fallou (partie 4).

## Comment lire ce rapport

- **Droit** : un admin n'agit que si le super-admin lui a coché le droit (`events.write`, `refunds.manage`…). Le super-admin les a tous. « Oui (`droit`) » veut dire « oui, avec ce droit ».
- **Garde** : `lib/auth/admin-boundary.ts`. Elle refuse à un compte d'administration toute écriture sous `/api/partner/*` et `/api/controller/*` (403 `ADMIN_PARTNER_READ_ONLY`), sauf les neuf exemptions des lignes 31-39.
- **Migrations** : `20270303000002:295` désigne le fichier `supabase/migrations/20270303000002_*.sql`, ligne 295 (dernière définition en vigueur).
- **Niveau** : l'endroit où la décision se prend. « API » seul, pour une action permise, signale qu'aucun bouton ne l'appelle.
- Les fonctions sensibles de la base ne sont exécutables que par le serveur (`20261031000002:139-140`), jamais directement par un compte connecté.

---

## 1. Tableaux par domaine

### 1.1 Événements

| Action | Super-admin | Admin | Niveau | Conforme ? | Journalisé ? |
|---|---|---|---|---|---|
| Voir tous les événements | Oui, `app/api/admin/events/route.ts:30` | Oui (`events.read`), même preuve | Écran, API | Oui | Sans objet |
| Créer au nom d'un partenaire | Non, garde `:58` | Non, idem | API | Oui | Sans objet |
| Modifier titre, description, affiche, photos | Non, `event_update` rend `ADMIN_CANNOT_EDIT`, `20270303000002:295` | Non, idem | Base | Oui | Sans objet |
| Catégories, prix, quotas | Non, `ticket_category_guard`, `20261116000001:112` | Non, idem | Base | Oui | Sans objet |
| Zones et tables de l'événement | Non, `event_zones_save` `20261119000005:327` ; `private.event_table_edit_refusal` `20261215000002:53` | Non, idem | Base | Oui | Sans objet |
| Valider une demande | Oui, `20261102000003:53` | Oui (`events.write`), `app/api/admin/events/[id]/transition/route.ts:26` | Écran, API, base | Oui | Oui, historique des statuts |
| Refuser, suspendre | Oui, motif obligatoire, `20261102000003:52,56` | Oui (`events.write`) | Écran, API, base | Oui, motif envoyé au partenaire (`20261230000001:501`) | Oui |
| **Publier** à la place du partenaire | Oui, sans motif, `20261102000003:55` | Oui (`events.write`) | Écran, API, base | **Non** (I1) | Oui, sans motif |
| **Terminer** un événement publié | Oui, sans motif, `20261102000003:65` | Oui (`events.write`) | Écran, API, base | **Non** (I1) | Oui, sans motif |
| Réactiver après suspension | Oui, sans motif, `20261102000003:57` | Oui (`events.write`) | Écran, API, base | En partie : fin de modération, mais sans motif (I1) | Oui, sans motif |
| Clore un événement suspendu | Oui, motif obligatoire, `20261109000008:203-204` | Oui (`events.write`) | API, base | Oui, motif envoyé | Oui |
| Annuler | Oui, avec remboursements, `event_cancel` `20261116000001:1050` | Oui (`events.write`), `app/api/admin/events/[id]/cancel/route.ts:27` | Écran, API, base | Oui ; le partenaire reçoit l'avis public, pas le motif interne (M7) | Oui |
| Supprimer | Non, propriétaire seul et brouillon jamais soumis (`event_actions`, `20261109000008:367`) | Non, idem | Base | Oui | Sans objet |
| Inviter, offrir un billet, annuler ou renommer une invitation | Non, garde `:58` | Non, idem | API ; **la base l'accepterait** (I3) | Oui aujourd'hui | Sans objet |
| Voir la liste des invités | Oui, `app/api/partner/events/[id]/invitations/route.ts:20` | Oui (`events.read`) | Écran, API | Oui (supervision) | Non |
| Gérer les contrôleurs | Non, garde | Non, garde | API ; **la base l'accepterait** (I3) | Oui aujourd'hui | Sans objet |
| Scanner, valider une entrée | Non : pages fermées `middleware.ts:371-378`, garde pour l'API | Non, idem | Écran, API ; **la base l'accepterait** (I3) | Oui aujourd'hui | Sans objet |
| Pilotage et « En direct » en lecture | Oui, `middleware.ts:402-407`, lien `app/admin/events/[id]/page.tsx:613` | Oui (`events.read`), `pilotage_access` | Écran, API | Oui (supervision) | Non |
| Export des participants | Oui, `participants_export` `20261110000010:963` | Oui (`events.read` ; contacts : `partners.read` en plus, et une finalité) | Écran, API, base | Oui, à confirmer (Q9) | Oui, `participant_exports`, visible du partenaire |
| Campagnes SMS du partenaire | Suspendre seulement, avec motif, `campaign_control` `20270212000002:878` | Non | Écran, API, base | Oui | Oui |
| Statistiques | Oui, lecture | Oui (`statistics.read`, `events.read`) | Écran, API | Oui | Sans objet |

### 1.2 Billets et ventes

| Action | Super-admin | Admin | Niveau | Conforme ? | Journalisé ? |
|---|---|---|---|---|---|
| Retrouver les billets d'un client par numéro | Oui, `app/api/admin/support/tickets-by-phone/route.ts:24` | Oui (`payments.read`), identité masquée sans `users.read` | Écran, API | Oui (aide) | Oui |
| Rembourser un billet | Oui, motif, exemption `admin-boundary.ts:32` | Oui (`refunds.manage`), `ticket_refund_request` `20261201000005:20` | Écran, API, base | Oui ; initiative à préciser (Q3) | Oui |
| **Télécharger le PDF du billet d'un client** | Oui, `app/api/tickets/[id]/pdf/route.ts:53` | **Oui, sans aucun droit** | API, sans bouton | **Non** (C6) | **Non** |
| Transférer le billet d'un client | Non, aucune route d'administration | Non | API | Oui | Sans objet |
| Modifier un billet vendu | Non, aucune route ; aucune écriture directe (RLS) | Non | API, base | Oui | Sans objet |
| Relancer un message non parti | Oui, `app/api/admin/notifications/[id]/retry/route.ts:23` | Oui (`notifications.write`) | Écran, API | Oui (aide) | Oui, `NOTIFICATION_RETRY` |
| Vendre au guichet (espèces, Wave, OM) | Non, garde | Non, garde | API | Oui | Sans objet |
| Ouvrir ou fermer une caisse, créer le code PIN | Non, garde | Non, garde | API ; boutons encore visibles (M1) | Oui | Sans objet |
| **Valider un écart de caisse** | Oui, sans motif, exemption `admin-boundary.ts:35` | Oui (`events.write`), `shift_discrepancy_validate` `20261116000005:15` | Écran, API, base | **Non** (C2) | Oui, sans motif |
| Marquer des espèces rendues à la place de l'organisatrice | Oui, motif, `20261120000002:21` | Oui (`refunds.manage`), `app/api/admin/events/[id]/cash-refunds/[paymentId]/route.ts:39` | Écran, API, base | **À trancher** (C8, Q5) | Oui, partenaire prévenu |

### 1.3 Salles

| Action | Super-admin | Admin | Niveau | Conforme ? | Journalisé ? |
|---|---|---|---|---|---|
| Modifier fiche, photos, prix, acompte, calendrier | Non, garde ; aucune route sous `app/api/admin/halls` | Non, idem | API | Oui | Sans objet |
| Valider, refuser, suspendre une salle | Oui, motif pour refuser ou suspendre | Oui (`halls.validate`), `app/api/admin/halls/[id]/validation/route.ts:20` | Écran, API, base | Oui, motif envoyé | Oui |
| Annuler une réservation payée | Oui, motif, `hall_reservation_cancel` `20261126000004:83` | Oui (`refunds.manage`), `app/api/admin/halls/reservations/[id]/cancel/route.ts:16` | **API, sans bouton** | **À trancher** (Q3) | Oui |
| **Annuler une demande non payée** | Oui, `app/api/admin/services/route.ts:104` | Oui (`events.write`) | **API, sans bouton** | **Non** (C5) | Oui, avec un motif automatique |
| **Télécharger le justificatif d'un client** | Oui, `app/api/halls/reservations/[id]/pdf/route.ts:24` | **Oui, sans aucun droit** | API, sans bouton | **Non** (C6) | **Non** |
| Encaisser ou modifier le solde | Non, garde ; aucune route | Non | API | Oui | Sans objet |

### 1.4 Restaurants et tables

| Action | Super-admin | Admin | Niveau | Conforme ? | Journalisé ? |
|---|---|---|---|---|---|
| Modifier fiche, carte, plats du jour, produits, prix, plan de salle, acompte, mode de confirmation | Non, garde ; aucune route d'administration | Non, idem | API | Oui | Sans objet |
| Valider, refuser, suspendre un établissement | Oui, motif | Oui (`halls.validate`), `app/api/admin/venues/[id]/validation/route.ts:21` | Écran, API, base | Oui, motif envoyé | Oui |
| Contrôler un produit réglementé | Oui, motif, `20261224000001:329` | Oui (`partners.validate`), `app/api/admin/products/[id]/regulation/route.ts:18` | Écran, API, base | Oui, partenaire prévenu | Oui |
| Annuler une réservation de table payée | Oui, motif, `table_reservation_cancel` `20261129000007:78` | Oui (`refunds.manage`), `app/api/admin/tables/reservations/[id]/cancel/route.ts:16` | **API, sans bouton** | **À trancher** (Q3) | Oui |
| **Annuler ou refuser une demande non payée** | Oui, `app/api/admin/services/route.ts:104` | Oui (`events.write`) | **API, sans bouton** | **Non** (C5) | Oui, avec un motif automatique |

### 1.5 Commandes et livraison

| Action | Super-admin | Admin | Niveau | Conforme ? | Journalisé ? |
|---|---|---|---|---|---|
| Voir les commandes | Oui, `20261228000004:21,102` | Oui ; coordonnées du client avec `users.read` seulement | Écran, API, base | Oui | Non |
| Accepter, préparer, changer le statut | Non, garde | Non | API | Oui | Sans objet |
| Gérer les livreurs | Non, garde | Non | API | Oui | Sans objet |
| **Annuler et rembourser, en choisissant qui paie** | Oui, motif, `order_admin_cancel` `20261228000007:25` | Oui (`refunds.manage`), `app/api/admin/orders/[id]/cancel/route.ts:18` | Écran, API, base | **À trancher** (C8, Q4) | Oui |
| **Décider après l'absence du client** | Oui, motif, `order_absence_decide` `20261228000003:240` | Oui (`refunds.manage`), `app/api/admin/orders/[id]/absence/route.ts:20` | Écran, API, base | **À trancher** (C8, Q4) | Oui |
| **Annuler une commande non payée** | Oui, `app/api/admin/services/route.ts:104` | Oui (`events.write`) | **API, sans bouton** | **Non** (C5) | Oui, avec un motif automatique |

### 1.6 Argent

| Action | Super-admin | Admin | Niveau | Conforme ? | Journalisé ? |
|---|---|---|---|---|---|
| Voir retraits, paiements, créances, commissions | Oui | Oui (`payments.read` ou `refunds.manage`), `app/api/admin/withdrawals/route.ts:35-38` | Écran, API | Oui ; la règle réserve les « finances globales » au super-admin (Q10) | Exports oui, lectures non |
| Demander un retrait pour un partenaire | Non, `withdrawal_request` `20261109000006:649` ne sert que le compte connecté | Non | API, base | Oui | Sans objet |
| Changer le numéro de retrait | Non : changement de numéro réservé aux comptes d'administration (`TARGET_NOT_ADMIN`, `lib/admin/phone-change.ts:39`) | Non | API, base | Oui | Sans objet |
| **Renvoyer un retrait bloqué, le marquer versé** | Oui, motif, `cashout_admin_decide` `20261109000007:155` | Oui (`refunds.manage`), `app/api/admin/cashouts/[id]/resend/route.ts:23`, `mark-paid/route.ts:22` | Écran, API, base | **Non selon la règle, à trancher** (C3, Q2) | Oui |
| **Constater un retrait non versé** | Oui, mot de passe et motif, `20261110000005:54` | Non, `not-sent/route.ts:34` | Écran, API, base | **Non selon la règle, à trancher** (C3, Q2) | Oui |
| Modifier un solde à la main | Non, aucune route | Non | API, base | Oui | Sans objet |
| Offrir ou prolonger un abonnement, changer les forfaits | Oui, identité et motif, `20270125000004:184` | Non | Écran, API, base | À confirmer (Q7) | Oui |
| Offrir, prolonger, retirer une mise en avant | Oui, identité et motif, `20270206000003:261` | Non | Écran, API, base | Oui ; gratuité à confirmer (Q7) | Oui |
| Ancienne validation des mises en avant | Oui, `app/api/admin/promotions/route.ts:30` | Oui (`events.write`) | API, sans bouton | **Non** : ni motif exigé, ni journal (M2) | **Non** |
| Commissions et taux de parrainage | Lecture ; statut ambassadeur modifiable (`app/api/admin/users/route.ts:367-374`) | Lecture (`referrals.manage`) | Écran, API | Oui | Oui |

### 1.7 Équipe

| Action | Super-admin | Admin | Niveau | Conforme ? | Journalisé ? |
|---|---|---|---|---|---|
| Voir l'équipe et ses numéros | Oui, `app/api/partner/team/route.ts:81` | Oui (`events.read`) | Écran, API | Oui (supervision) | Non |
| Inviter, régler, retirer un contrôleur | Non, garde | Non, garde | API ; boutons encore visibles (M1) | Oui | Sans objet |
| **Donner ou retirer les rôles Partenaire et Contrôleur** | Oui, `app/api/admin/users/route.ts:343` | **Oui (`users.write`)**, `user_roles_set` `20270220000001:16` | **API, sans bouton** | **Non** (C4) | Oui, sans motif |
| Donner ou retirer Admin, Super-admin | Oui, identité et motif, `app/api/admin/users/[id]/role/route.ts:58-64` | Non | Écran, API, base | Oui | Oui |
| Suspendre un partenaire | Oui, motif, `partner_status_set` `20261117000001:25` | Non | Écran, API, base | Oui, partenaire prévenu | Oui |
| Valider, refuser un partenaire | Oui | Oui (`partners.validate`) | Écran, API, base | Oui | Oui |
| Suspendre le compte d'un contrôleur | Oui, motif | Oui (`users.write`), `20261109000004:456` | Écran, API, base | Oui (modération) | Oui |
| **Supprimer le compte d'un partenaire** | **Oui, sans motif ni contrôle**, `lib/admin/admin.service.ts:374` | Non, réservé au super-admin | Écran, API | **Non** (C7) | Oui, sans motif |
| **Supprimer le compte d'un contrôleur** | Oui, sans motif | Oui (`users.write`), `app/api/admin/users/[id]/anonymize/route.ts:17` | Écran, API | **Non** (C7) | Oui, sans motif |

### 1.8 Avis

| Action | Super-admin | Admin | Niveau | Conforme ? | Journalisé ? |
|---|---|---|---|---|---|
| Masquer ou remettre un avis, une réponse | Oui, motif pour masquer, `20270215000002:529`, `20270224000002:356,396` | Oui (`partners.validate`) | Écran, API, base | En partie : **le partenaire n'est pas prévenu** (M3) | Oui |
| Modifier ou supprimer un avis, une réponse | Non, aucune route ni fonction | Non | API, base | Oui | Sans objet |
| Répondre à la place du partenaire | Non, garde | Non | API | Oui | Sans objet |

### 1.9 Données personnelles

| Action | Super-admin | Admin | Niveau | Conforme ? | Journalisé ? |
|---|---|---|---|---|---|
| Voir la fiche des comptes | Oui | Oui (`users.read`) | Écran, API | Oui | Non |
| **Lire toute la base par l'API de Supabase** | Oui, `is_admin()` `20261112000011:73` | **Oui, sans aucun droit** | **Base** | **Non** (C1) | **Non** |
| Voir les pièces d'identité par l'écran | Oui, `app/api/partner/documents/signed-url/route.ts:77` | Oui (`partners.read`) | Écran, API | Oui | Oui |
| Voir les noms des absents d'un événement clos | Oui, `pilotage_closing` `20261110000010:767` | Oui (`events.read`) | Écran, API | Oui (supervision) | Non (M6) |

### 1.10 Impersonation et mode assistance

| Action | Super-admin | Admin | Niveau | Conforme ? | Journalisé ? |
|---|---|---|---|---|---|
| Se connecter à la place d'un partenaire | Non : aucune fonction trouvée. Le seul `generateLink` sert à la connexion du titulaire par SMS (`app/api/auth/verify-otp/route.ts:176`) | Non | API | Oui | Sans objet |
| Mode assistance autorisé par le partenaire | **N'existe pas** | **N'existe pas** | Aucun | À décider (Q8) | Sans objet |
| Cumuler administration et rôle de partenaire | Non, interdit en base, `20270220000001:144,171` | Non | Base | Oui (Q1) | Sans objet |

### 1.11 Journal d'audit

| Action | Super-admin | Admin | Niveau | Conforme ? | Journalisé ? |
|---|---|---|---|---|---|
| Lire le journal | Oui, `app/api/admin/audit/route.ts:18` ; règle `audit_logs_superadmin_read` `20261108000001:712` | Non, réservé au super-admin | Écran, API, base | Oui | Sans objet |
| Modifier ou effacer le journal | Non, aucune écriture ouverte aux comptes connectés | Non | Base | Oui | Sans objet |

**Enregistré avec motif** : refus, suspension et annulation d'événement, décisions sur salles, établissements et produits, annulations de commandes et de réservations, reprises de versements, espèces rendues, suspension de compte, abonnements, mises en avant, campagnes.

**Enregistré sans motif** : publier, terminer, réactiver, écart de caisse, rôles Partenaire et Contrôleur, suppression de compte.

**Non enregistré** : PDF de billet et justificatif de salle, lecture directe de la base, ancienne route des mises en avant, consultation des invités, de l'équipe et des absents.

---

## 2. Écarts par gravité

### Critique

Critères de la consigne : l'action touche à l'argent, crée des billets ou des invitations, ou passe par l'API ou la base même sans bouton.

**C1. Un admin sans aucun droit peut lire toute la base, sans trace.**
- *Problème* : les règles de lecture de la base demandent seulement « compte d'administration actif, code du jour saisi ». Elles ignorent les droits cochés. Avec sa session, un admin peut interroger Supabase directement et lire les comptes, paiements, remboursements, retraits, réservations, billets, dossiers partenaires et pièces d'identité.
- *Preuve* : `is_admin()` `20261112000011:73-83` ; règles `users_select_policy` `20261110000001:181`, `payments_read` et `refunds_read` `20261129000010:17,24`, `withdrawals_read` `0003_rls.sql:329`, `partners_select_owner_admin` `20261102000001:30`, `hall_reservations_read` et `table_reservations_read` `20261126000004:72,76`, `tickets_read` `20261112000013:67`, `partner_documents_select_own_or_admin` `0005_storage_and_auth.sql:57`. Le test `lot9quinquies-cv-admin-rest.test.ts:94` confirme qu'un admin lit les comptes des autres après le code.
- *Limites actuelles* : le secret et le code QR des billets, ainsi que le nom de l'invité, ne sont pas lisibles. Rien n'est modifiable.
- *Correction* : retirer `is_admin()` des tables de données personnelles et d'argent, ou exiger le droit correspondant ; garder les lectures par les routes d'administration. Vérifier d'abord quels écrans utilisent le temps réel.
- *Taille* : **gros**.

**C2. L'admin valide l'écart de caisse d'un partenaire.**
- *Problème* : c'est une décision sur l'argent du partenaire. Aucun motif n'est demandé et seul le contrôleur est prévenu, pas l'organisatrice.
- *Preuve* : exemption `admin-boundary.ts:35` ; `shift_discrepancy_validate` `20261116000005:15` ; avis au contrôleur seul `20261230000002:145-178` ; bouton `components/partner/pilotage/CashTab.tsx:169,302`.
- *Correction* : retirer le bouton, l'exemption et la branche admin en base. L'admin garde la vue des écarts.
- *Taille* : **petit** à **moyen**.

**C3. L'admin décide du sort des retraits bloqués des partenaires.**
- *Problème* : les boutons prévus pour les remboursements bloqués agissent aussi sur les retraits. Un admin peut renvoyer un retrait ou le déclarer versé ; le super-admin peut le déclarer non versé, ce qui rend l'argent au solde. L'admin ne choisit ni le montant ni le numéro. Le partenaire reçoit le message habituel (« payé » ou « refusé »), qui ne dit pas que l'administration a décidé.
- *Preuve* : `cashout_admin_decide` `20261109000007:155`, qui traite `WITHDRAWAL` ; `cashout_admin_not_sent` `20261110000005:54` ; liste `app/api/admin/refunds/route.ts:51` ; boutons `components/admin/RefundsToRetry.tsx:250-255`.
- *Attention* : retirer ces actions sans remplacement laisserait un retrait bloqué sans issue.
- *Correction* : réserver les retraits au super-admin avec mot de passe, dire au partenaire qui a décidé et pourquoi, garder le motif et la référence (Q2).
- *Taille* : **moyen**.

**C4. Un admin peut retirer ou donner le rôle Partenaire, sans bouton ni motif.**
- *Problème* : avec `users.write`, un appel direct retire à un partenaire l'accès à son espace. Cela contourne la suspension, réservée au super-admin et motivée. Le partenaire n'est pas prévenu. L'écran n'envoie que le statut du compte.
- *Preuve* : `app/api/admin/users/route.ts:343-540` ; `user_roles_set` `20270220000001:16`, qui ne protège que Admin et Super-admin ; écran `app/admin/users/page.tsx:273`.
- *Correction* : refuser Partenaire et Contrôleur dans cette route. Le rôle Partenaire suit la fiche ; le rôle Contrôleur suit l'invitation du partenaire.
- *Taille* : **petit** à **moyen**.

**C5. Des réservations et commandes non payées s'annulent par une route sans bouton.**
- *Problème* : le motif est facultatif. S'il manque, le serveur écrit « Annulation par la modération » à la place.
- *Preuve* : `app/api/admin/services/route.ts:104` et le motif de remplacement dans chaque branche ; l'écran ne fait que lire (`app/admin/services/page.tsx:179`).
- *Correction* : retirer cette écriture. Si elle doit rester, exiger un motif réel et l'envoyer.
- *Taille* : **petit**.

**C6. Tout admin peut télécharger le billet ou le justificatif d'un client.**
- *Problème* : aucun droit n'est exigé et rien n'est enregistré. Le billet montre le nom et le numéro ou l'e-mail du client. Il faut connaître l'identifiant du billet, que C1 permet d'obtenir. Pour le justificatif de salle, l'accès de l'administrateur est voulu et testé ; ce qui manque est le droit et le journal. Le PDF ne contient pas le code QR d'entrée.
- *Preuve* : `app/api/tickets/[id]/pdf/route.ts:53,83-111` ; `app/api/halls/reservations/[id]/pdf/route.ts:24` ; `lib/halls/queries.ts:404`.
- *Correction* : réserver ces deux routes au client. Pour l'aide, créer un accès d'administration avec droit, motif et journal.
- *Taille* : **petit**.

**C7. Supprimer le compte d'un partenaire ne vérifie rien.**
- *Problème* : le super-admin supprime définitivement le compte sans motif et sans contrôle des événements à venir, des ventes, de l'argent à retirer ou d'un retrait en cours. Le compte devient inaccessible. Le code ne touche ni à la fiche ni aux événements publiés, qui restent donc en vente, et plus personne ne peut se connecter pour retirer l'argent. Un admin muni de `users.write` peut faire de même avec un contrôleur, ce qui le retire des équipes.
- *Preuve* : `lib/admin/admin.service.ts:374-622` ; `app/api/admin/users/[id]/anonymize/route.ts:17` ; les contrôles existent mais ne servent qu'à la suppression par le titulaire (`lib/account/deletion-preconditions.ts`, appelé par `app/api/account/deletion/route.ts:6`).
- *Correction* : appliquer les mêmes contrôles, exiger motif et mot de passe, et refuser tant que des ventes ou de l'argent sont en cours.
- *Taille* : **moyen**.

**C8. L'admin engage l'argent du partenaire dans deux cas.**
- *Problème* : (a) en annulant une commande ou en jugeant une absence, il choisit si l'établissement paie le remboursement ; pour une annulation, « l'établissement paie » est coché d'avance. (b) Il peut déclarer rendues des espèces que l'organisatrice devait rendre.
- *Preuve* : (a) `order_admin_cancel` `20261228000007:25`, `order_absence_decide` `20261228000003:240`, `components/orders/admin/AdminOrderMoneyActions.tsx:78` ; (b) `event_cash_refund_mark_admin` `20261120000002:21`, `components/partner/pilotage/CashRefundsList.tsx:106`.
- *Déjà en place* : droit `refunds.manage`, motif et journal dans les deux cas. Ce sont des décisions antérieures du projet, que la nouvelle règle remet en question.
- *Correction* : selon Q4 et Q5.
- *Taille* : **moyen**.

### Important

**I1. L'admin publie, termine ou réactive un événement sans motif.**
- *Problème* : publier et terminer relèvent du pilotage. Pour « Terminer », l'organisatrice reçoit le même message que lors d'une fin normale, sans savoir que l'administration a agi.
- *Preuve* : `20261102000003:55,57,65` ; avis `20261230000001:501` et suivantes (`EVENT_PUBLISHED_BY_ADMIN`, `EVENT_REACTIVATED`, `EVENT_FINISHED`) ; boutons dans l'administration et dans le pilotage (`app/partner/events/[id]/page.tsx:141,225`).
- *Correction* : retirer « Publier » et « Terminer » à l'admin ; garder « Réactiver » avec un motif envoyé (Q6).
- *Taille* : **moyen**.

**I2. L'admin ouvre le vrai pilotage du partenaire.**
- *Problème* : trois liens mènent l'admin dans l'espace professionnel, avec les écrans et les boutons du partenaire. C'est de la lecture, mais la limite entre surveiller et piloter ne se voit pas.
- *Preuve* : `app/admin/events/[id]/page.tsx:613,619` ; `components/admin/TodoToday.tsx:184` ; `middleware.ts:380-407`.
- *Correction* : créer une vue de supervision en lecture seule dans l'administration, ou afficher un bandeau « Lecture seule » et masquer toute action.
- *Taille* : **moyen**.

**I3. Pour les invitations, le scan, la caisse et l'équipe, une seule barrière tient.**
- *Problème* : la garde de l'application refuse, mais les fonctions de la base accepteraient encore un admin. Une nouvelle route placée hors de `/api/partner` ou une exemption de trop suffirait à rouvrir l'accès. **Ce n'est pas exploitable aujourd'hui** : ces fonctions ne répondent qu'au serveur.
- *Preuve* : `ticket_invitation_create`, `_cancel`, `_guest_name_set` `20261116000001:1205,1405,1511` ; `scan_scanner_authorized` `20261115000004:14` ; `shift_can_handle_cash` `20261115000007:12` ; `shift_close` `20261111000005:965` ; `event_controller_settings_set`, `event_controller_set_cash` `20261116000004:44,238` ; `controller_invitation_actor_check` `20261115000010:10`.
- *Correction* : retirer la branche admin de chaque fonction. `shift_close` et les fonctions qui écrivent de l'argent suivent les registres de `CLAUDE.md` § 1 et 2.
- *Taille* : **gros**.

### Mineur

| N° | Problème | Preuve | Correction | Taille |
|---|---|---|---|---|
| M1 | Boutons visibles dans le pilotage mais refusés : « Fermer cette caisse », « Générer le code PIN », « Inviter par SMS », « Annuler l'invitation », gestion de l'équipe | `CashTab.tsx:166,267` ; `InvitationsTab.tsx:272,507-526` ; `app/api/partner/team/route.ts:81` (`can_manage` vrai avec `events.write`) | Masquer pour un compte d'administration | Petit |
| M2 | Ancienne route des mises en avant encore active : ni motif exigé, ni journal. Elle ne pilote plus la mise en avant actuelle, mais peut encore écrire et prévenir le partenaire | `app/api/admin/promotions/route.ts:30-93` ; système neuf indépendant `20261123000001:3` | Supprimer la route | Petit |
| M3 | Avis ou réponse masqué sans prévenir le partenaire | `20270215000002:529-566` ; `20270224000002:356,396` | Envoyer un avis avec le motif | Petit |
| M4 | Libellé trompeur : « Contrôler les entrées et tenir une caisse » ne donne plus rien. « Suspendre les partenaires » ne suffit pas à un admin, ce que l'aide précise déjà | `lib/admin/permission-labels.ts:13,25,39,49` | Retirer ces deux droits de la grille | Petit |
| M5 | Deux façons de lire les droits : une fonction lit encore l'ancienne colonne du rôle | `has_admin_permission` `0007_superadmin_complete.sql:74` ; `admin_can` `20261109000004:73` | Tout passer par `admin_can` | Moyen |
| M6 | Consultations sensibles non enregistrées : invités, numéros de l'équipe, absents | `invitations/route.ts:20` ; `pilotage_team` `20261102000005:704` ; `pilotage_closing` `20261110000010:767` | Enregistrer, ou masquer les numéros | Moyen |
| M7 | À l'annulation, le partenaire reçoit l'avis public mais pas le motif interne | `20261230000001:501`, branche `EVENT_CANCELLED_BY_ADMIN` | Ajouter le motif destiné au partenaire | Petit |
| M8 | Le journal automatique de la base n'indique pas l'auteur quand le serveur écrit ; l'auteur figure dans une seconde ligne quand la fonction l'ajoute | `audit_log_changes` `20260906000004:313` | Transmettre l'auteur | Moyen |

---

## 3. Déjà conforme

- Aucune création ni modification du contenu d'un partenaire : événement, catégories, prix, quotas, salle, carte, produits, page publique.
- Aucune suppression d'événement par l'administration ; l'annulation passe par les remboursements.
- Aucun billet gratuit ni invitation, aucun scan, aucune vente au guichet, aucune gestion d'équipe.
- Aucune écriture directe dans les tables des partenaires par la base.
- Aucun retrait demandé pour un partenaire, aucun changement de son numéro de retrait, aucun solde modifiable.
- Refus et suspensions motivés, enregistrés et envoyés, pour les événements, salles, établissements et partenaires.
- Campagnes : le super-admin peut seulement suspendre. Avis : masqués, jamais réécrits.
- Rôles d'administration, abonnements et mises en avant : super-admin seul, avec mot de passe, code et motif.
- Pas d'impersonation, et aucun compte ne peut être à la fois administrateur et partenaire.

---

## 4. À trancher par Fallou

| N° | Question | Situation actuelle | Proposition |
|---|---|---|---|
| Q1 | Le super-admin peut-il aussi organiser, y compris pour des événements d'Event Village ? | La base interdit le cumul. Aucun type « événement de la plateforme » n'existe | Un second compte partenaire, avec un autre numéro |
| Q2 | Qui débloque un retrait en erreur ? | Admin (`refunds.manage`), super-admin pour « non versé » | Super-admin seul, partenaire informé de la décision et du motif |
| Q3 | L'admin peut-il rembourser de sa propre initiative, et annuler une réservation payée ? | Oui, avec droit et motif | Oui, seulement sur demande du client ou en modération, avec la raison choisie dans une liste |
| Q4 | Qui décide que l'établissement paie un remboursement ? | L'admin, établissement coché d'avance à l'annulation | Aucun choix coché d'avance ; droit de contestation du partenaire |
| Q5 | L'admin peut-il déclarer des espèces rendues ? | Oui, avec motif, organisatrice prévenue | Seulement si l'organisatrice est suspendue ou injoignable |
| Q6 | L'admin garde-t-il « Publier », « Terminer » et « Réactiver » ? | Oui, sans motif | Seulement « Réactiver », avec motif |
| Q7 | Le super-admin peut-il offrir un abonnement ou une mise en avant ? L'admin doit-il gérer la mise en avant, comme le dit la règle ? | Super-admin seul, avec motif | Garder ainsi |
| Q8 | Faut-il créer le mode assistance ? | Il n'existe pas | Pas avant le lancement ; c'est un gros lot |
| Q9 | L'admin peut-il exporter la liste des participants avec leurs contacts ? | Oui, avec deux droits et une finalité | Super-admin seul, partenaire prévenu |
| Q10 | Un admin peut-il voir les finances globales ? | Oui, avec `payments.read` | Super-admin seul, sauf recherche d'un paiement pour l'aide |

---

## 5. Tests

### Tests existants

| Règle couverte | Fichier |
|---|---|
| Admin en lecture seule chez les partenaires, et exemptions | `tests/schema/l13g1-admin.test.ts` |
| Pas de cumul administration et partenaire | `tests/parcours/l13g1-roles-separation.test.ts` |
| Droits admin sur les routes partenaires | `tests/parcours/droits-partenaire-9bis.test.ts`, `droits-boutons-9bis.test.ts` |
| Routes d'administration refusées sans le droit | `tests/parcours/f3b-securite.test.ts`, `f3d-securite.test.ts` |
| Suppression d'un partenaire réservée au super-admin | `tests/parcours/lot9quater-droits.test.ts` |
| Décisions sur les versements et les retraits bloqués | `tests/parcours/versements-reprise.test.ts`, `argent9ter-non-verse.test.ts`, `admin-remboursements.test.ts` |
| Transitions d'événement permises à l'admin | `tests/parcours/admin-evenements.test.ts`, `cycle-transitions.test.ts` |
| Écart de caisse, espèces rendues | `tests/parcours/f2acv-ecart-caisse.test.ts`, `f3d-suppleance.test.ts` |
| Route des services limitée à trois tables | `tests/parcours/dette-admin-services.test.ts` |
| Aucune écriture directe en base, fonctions fermées | `tests/schema/rls-ecritures.test.ts`, `fonctions-privileges.test.ts` |
| Lecture directe refusée sans le code administrateur | `tests/parcours/lot9quinquies-cv-admin-rest.test.ts` |
| PDF refusé à un tiers | `tests/parcours/legacy-billet-pdf.test.ts` |
| Journal réservé au super-admin | `tests/parcours/audit-logs-rls.test.ts` |

### Tests à changer avec les corrections

Ils vérifient aujourd'hui un comportement que la règle interdit :
- `f2acv-ecart-caisse.test.ts:76` : l'admin valide un écart (C2).
- `lot9quinquies-cv-admin-rest.test.ts:94` : l'admin lit les comptes des autres (C1).
- `lot9quater-droits.test.ts:250` : la base autorise l'admin à scanner et à tenir une caisse (I3).
- `droits-partenaire-9bis.test.ts:598` : la base accepte qu'un admin règle les espèces d'un contrôleur (I3).
- `admin-evenements.test.ts:277-282` : l'admin publie, termine et réactive sans motif (I1).
- `salles-justificatif.test.ts:106` : l'admin reçoit le justificatif d'un client (C6).
- `droits-admin-9bis.test.ts:163` : un admin muni de `users.write` donne le rôle Contrôleur (C4).
- `versements-reprise.test.ts:435`, `argent9ter-non-verse.test.ts:422` : décisions de l'administration sur un retrait, selon Q2 (C3).
- `l13g1-admin.test.ts:140` : l'exemption de l'écart de caisse reste ouverte (C2).

### Tests manquants

Recherche faite par nom et par contenu des suites citées ; aucun test trouvé pour :
1. Un admin sans droit qui lit la base directement : rien ne doit sortir (C1).
2. Le PDF d'un billet demandé par un admin sans droit, et la trace laissée au journal (C6).
3. Le retrait du rôle Partenaire par un admin (C4).
4. La suppression d'un partenaire qui a des ventes, un événement à venir ou de l'argent (C7).
5. Le message au partenaire qui nomme l'administration et le motif, après une décision sur son retrait (C3).
6. Le motif exigé pour publier, terminer et réactiver (I1).
7. Un inventaire automatique : chaque route d'écriture appelée par un admin et un super-admin, refusée sauf liste écrite. C'est le plus utile, car il protège aussi les prochains lots.
8. Le refus en base, fonction par fonction, pour un compte d'administration (I3).
9. L'absence des boutons d'action dans le pilotage vu par un admin (M1).

---

## 6. Ordre de correction proposé

1. **Vite fait, sans décision** : C5, C6, C4, M1, M2, M4.
2. **Après décision** : C2, C3, C7, C8, I1.
3. **Lots séparés** : C1, puis I3 et I2.

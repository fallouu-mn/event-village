# C1 : lecture directe de la base par un administrateur

Vérification du 23/12/2026, en lecture seule. Aucun code changé, aucune base interrogée, runs complets : 0.

- **Base lue** : `main` à `06b7905440` (335 migrations), et la branche `securite/droits-admin-a` à `d2667cded1` (339 migrations, non fusionnée), appelée ici « lot A ».
- **Référence** : `docs/audit/droits-admin-partenaires.md`, constat C1 (ligne 173).
- **Méthode** : toutes les migrations ont été rejouées dans l'ordre, sur le texte, pour garder seulement la dernière définition de chaque règle, fonction, vue et droit. Le code de `app/`, `components/`, `hooks/`, `lib/`, `middleware.ts` et `tests/` a ensuite été relu.
- **Notation** : `20261110000001:181` = fichier `supabase/migrations/20261110000001_*.sql`, ligne 181.
- **« Lecture directe »** : une requête faite avec la session de la personne à l'API de Supabase (REST, GraphQL, stockage, temps réel), sans passer par une route `/api/…` du site.

## En bref

1. **C1 est confirmé.** Un compte ADMIN sans aucun droit coché, une fois son code de connexion saisi, lit directement les clients, les paiements, les remboursements, les retraits, les dossiers et pièces des partenaires, les billets et les réservations. Rien n'est enregistré.
2. **Cause** : 37 règles de lecture s'ouvrent à l'administration. 36 passent par `is_admin()` (`20261112000011:73`), qui vérifie le rôle, le compte actif et le code, mais jamais les droits cochés. La 37e, sur `audit_logs`, demande le super-admin.
3. **Le lot A ne corrige pas C1** : il ne change aucune règle de lecture. Il corrige les routes et les fonctions.
4. **C1 ne permet que de lire.** Aucune écriture directe n'est ouverte dans le schéma `public` (`20261110000001`, garde finale ligne 133), ni dans le stockage (`20261031000007:43-45`).
5. **Fermer coûte peu à l'écran** : aucun écran d'administration ne lit une table en direct. Seuls des signaux de temps réel en dépendent, sur 6 tables.
6. **Recommandation** : plus aucune lecture directe pour l'administration, sauf ces 6 tables, avec le droit coché correspondant.

**Nuance sur le constat d'origine.** « Toute la base » est un peu trop large. Ne sortent pas en direct pour un admin : `orders` et `order_items` (fermées depuis le lot 12d, `20261228000001:163`), `cashouts`, `finance_ledger`, `finance_debts`, `campaigns`, `otp_codes`, `partner_controllers`, les tables légales, ni `audit_logs` (super-admin seul).

---

## 1. Tableau des règles

### 1.1 Les fonctions qui ouvrent l'accès

| Fonction | Définition en vigueur | Ce qu'elle vérifie | Ce qu'elle ne vérifie pas |
|---|---|---|---|
| `is_admin()` | `20261112000011:73` | ADMIN ou SUPERADMIN, compte ACTIF, code valide | **Les droits cochés** |
| `is_superadmin()` | `20261112000011:60` | SUPERADMIN, compte ACTIF, code valide | |
| `admin_session_code_valid()` | `20261120000008:94` | Code de moins de 12 h, session existante, pas d'inactivité trop longue | |
| `ticket_category_private_read()` | `20261105000003:33` | Propriétaire, ou `is_admin()` | Les droits cochés |
| `product_owner_or_admin()` | `20261226000002:214` | Propriétaire, ou `is_admin()` | Les droits cochés |
| `admin_can(personne, droit)` | `20261109000004:73` | SUPERADMIN, ou ADMIN avec le droit coché | Compte actif et code. Réservée au serveur |
| `has_admin_permission()` | `0007:74` sur `main` ; le lot A la fait passer par `admin_can` (`20270310000001:41`) | | Réservée au serveur, aucune règle de lecture ne l'utilise |

Aucune règle de lecture en vigueur ne s'appuie sur la colonne `users.role`.

### 1.2 Les 37 règles ouvertes à l'administration

Toutes sont des règles de **lecture** (`SELECT`). Dans « Condition admin », la règle a aussi une branche pour le propriétaire ou le client, qui n'est pas en cause ici.

**Droit recommandé** :
- **Serveur** : jamais en direct, seulement par les routes du serveur (on retire la branche admin de la règle).
- **un droit nommé** : lecture directe gardée, seulement avec ce droit coché.

#### Données personnelles des clients — sensibilité très forte

| Table | Règle | Condition admin | Ce qui sort | Recommandé | Raison |
|---|---|---|---|---|---|
| `users` | `users_select_policy` `20261110000001:181` | `is_admin()` | Nom, prénom, téléphone, e-mail, e-mail en attente, ville, statut, rôle, parrainage, de **tous** les comptes | **Serveur** | La route des utilisateurs demande déjà `users.read` |
| `user_roles` | `user_roles_select_own` `20261031000006:20` | `is_admin()` | Qui est admin ou super-admin | **Serveur** | Liste des comptes à attaquer |
| `ticket_transfers` | `ticket_transfers_select` `20260908000001:90` | `is_admin()` | Téléphone ou e-mail du destinataire, empreinte du code de réception | **Serveur** | Aucun écran d'administration ne la lit |
| `referral_relationships` | `referral_relationships_read` `0003:306` | `is_admin()` | Qui a parrainé qui, taux | **Serveur** | Route réservée au super-admin |

#### Argent — sensibilité très forte

| Table | Règle | Condition admin | Ce qui sort | Recommandé | Raison |
|---|---|---|---|---|---|
| `payments` | `payments_read` `20261129000010:17` | `is_admin()` | Téléphone du payeur, montant, frais, revenu net, part du partenaire, réponse du prestataire, empreinte du jeton de rappel | **Serveur** | Voir la note 1 |
| `refunds` | `refunds_read` `20261129000010:24` | `is_admin()` | Montant, motif, auteur, partage des frais | **Serveur** | Les routes demandent `refunds.manage` |
| `withdrawals` | `withdrawals_read` `0003:329` | `is_admin()` | Téléphone et détails de versement, montants, motif de refus, auteur | **Serveur** | Super-admin seul par les routes |
| `referral_commissions` | `referral_commissions_read` `0003:316` | `is_admin()` | Montants, revenu net retenu | **Serveur** | Super-admin seul par les routes |
| `controller_shifts` | `controller_shifts_admin_select` `20261103000001:86` | `is_admin()` | Caisses de porte : montants, écarts, justification | **`events.read`** | Temps réel du pilotage (décision 2) |
| `platform_settings` | `platform_settings_read` `20261111000003:280` | `is_admin()` | Tous les réglages, dont ceux de l'argent et des SMS | **Serveur** | Les routes demandent `settings.read` |
| `referral_config` | `referral_config_read` `0003:300` | `is_admin()` | Seulement les lignes inactives en plus | **Serveur** | Peu sensible, inutile en direct |
| `subscription_plans` | `subscription_plans_read_active` `0003:99` | `is_admin()` | Seulement les formules inactives en plus | **Serveur** | Peu sensible, inutile en direct |

**Note 1.** Ne pas remplacer `is_admin()` par « droit `payments.read` » sur `payments`. Depuis le lot A, ce droit veut dire « chercher un paiement précis pour aider un client », et les finances globales sont réservées au super-admin. Une règle de lecture ne sait pas limiter à « un paiement précis » : elle rouvrirait toute la table.

#### Pièces d'identité et dossiers des partenaires — sensibilité très forte

| Table | Règle | Condition admin | Ce qui sort | Recommandé | Raison |
|---|---|---|---|---|---|
| `storage.objects`, dossier privé `partner_documents` | `partner_documents_select_own_or_admin` `0005:57` | `is_admin()` | **Les pièces elles-mêmes** : lister, télécharger, créer un lien | **Serveur** | La route `signed-url` demande `partners.read` (lot A) et enregistre l'ouverture |
| `partners` | `partners_select_owner_admin` `20261102000001:30` | `is_admin()` | Téléphone, e-mail, adresse, NINEA, RCCM, chemins des pièces, motifs de refus et de suspension | **Serveur** | Les routes demandent `partners.read` |
| `partner_activities` | `partner_activities_read` `0003:121` | `is_admin()` | Seulement les lignes inactives en plus | **Serveur** | Peu sensible |

Les deux autres dossiers de stockage, `public-images` et `avatars`, sont publics par choix.

#### Billets, réservations et événements — sensibilité forte

| Table | Règle | Condition admin | Ce qui sort | Recommandé | Raison |
|---|---|---|---|---|---|
| `tickets` | `tickets_read` `20261112000013:67` | `is_admin()` | Client, événement, numéro, prix, statut, entrée. **Pas** le code QR ni le secret : colonnes non accordées (`20261102000006:493`) | **Serveur** | Aucun écran d'administration n'y est abonné |
| `hall_reservations` | `hall_reservations_read` `20261126000004:72` | `is_admin()` | Client, notes, montants, commission, motif d'annulation | **Serveur** | |
| `table_reservations` | `table_reservations_read` `20261126000004:76` | `is_admin()` | Client, demandes particulières, montants, motif | **Serveur** | |
| `ticket_scans` | `ticket_scans_owner_admin_select` `20261103000001:36` | `is_admin()` | Chaque passage à la porte, contrôleur, somme due | **`events.read`** | Temps réel du pilotage |
| `scan_incidents` | `scan_incidents_owner_admin_select` `20261103000001:50` | `is_admin()` | Incidents de porte | **`events.read`** | Temps réel du pilotage |
| `event_status_history` | `event_status_history_read` `20261103000001:96` | `is_admin()` | Changements d'état, motif, auteur | **`events.read`** | Temps réel des événements |
| `ticket_categories` | `ticket_categories_read_public` `20261106000001:1289` | par `ticket_category_private_read()` | Catégories non publiques, brouillons | **`events.read`** | Temps réel du pilotage |
| `events` | `events_read_public` `20261110000007:221` | `is_admin()` | Brouillons et événements non publiés | **Serveur** | Les routes demandent `events.read` |
| `event_cancellations` | `event_cancellations_select` `20261031000005:34` | `is_admin()` | **Motif interne**, auteur, message public | **Serveur** | Voir aussi § 3 |
| `participant_exports` | `participant_exports_owner_admin_select` `20261102000005:51` | `is_admin()` | Qui a exporté une liste, et pourquoi | **Serveur** | |

#### Journal, messages, campagnes

| Table | Règle | Condition admin | Ce qui sort | Recommandé | Raison |
|---|---|---|---|---|---|
| `audit_logs` | `audit_logs_superadmin_read` `20261108000001:712` | `is_superadmin()` | Anciennes et nouvelles valeurs, adresse IP, appareil | **Serveur** | L'écran du journal passe déjà par une route (décision 1) |
| `admin_signals` | `admin_signals_admin_read` `20261103000001:108` | `is_admin()` | Type, identifiant, date. Aucune donnée personnelle | **un droit par type** | Temps réel, voir § 2.2 |

Les campagnes, la file des messages et les codes de connexion n'ont aucune règle de lecture : ils ne sortent pas en direct. `notifications` ne montre que ses propres lignes, admin compris.

#### Public ou sans risque

Ces tables sont déjà lisibles par tous. La branche admin ajoute seulement les lignes inactives ou non validées. **Recommandé partout : serveur** (nettoyage, non urgent).

| Table | Règle |
|---|---|
| `products`, `product_options`, `product_daily_portions` | `20261226000002:239`, `:245`, `:251` |
| `product_categories` | `0003:231` |
| `restaurant_zones`, `restaurant_tables`, `venue_opening_hours`, `order_delivery_zones` | `20261210000001:68`, `:74`, `:80`, `:86` |
| `venues` | `20261210000001:101`, une seule colonne accordée : `id` (`:98`) |
| `halls` | `20261126000004:37`, sans effet : lecture retirée (`20261210000001:90`) |

### 1.3 Ce qui n'ouvre rien à l'administration

- **15 règles sans branche admin** : `admin_permissions` (les siennes), `controller_shifts` (deux règles : contrôleur, partenaire), `event_controllers` (deux), `event_status_transitions`, `notifications`, `orders`, `order_items`, `order_state_history`, `partner_subscriptions`, `promotion_orders`, `sponsored_promotions`, `public_category_stock`, `public_event_state`. Total avec les 37 : **52 règles en vigueur**.
- **Les autres tables**, environ 90 : protection active et aucune règle, donc rien ne sort.
- **Vues** : `events_public_status` (`20261110000007:203`), `platform_settings_public` (`20261111000003:284`) et `public_partners` (`20261210000001:1043`) ne contiennent que des données publiques.
- **Fonctions** : un connecté peut appeler 12 aides (`is_admin`, `has_role`, `product_public`…). Elles répondent oui ou non, ou donnent son propre rôle. **Aucune ne renvoie de données** ; toutes les autres sont fermées (`20261031000002:107`, `:139-140`).

### 1.4 Deux portes à ne pas oublier

- **GraphQL** : le schéma `graphql_public` est exposé (`supabase/config.toml`). S'il est actif sur le projet hébergé, il donne les mêmes données que REST. Corriger les règles ferme les deux.
- **La limite de 1 000 lignes** par requête ne protège pas : il suffit de demander page par page.

---

## 2. Ce qui casserait, écran par écran

### 2.1 Lectures de table

**Aucun écran d'administration ne lit une table en direct.** Tous passent par une route.

| Fichier | Lecture | Après correction |
|---|---|---|
| `components/auth/LoginForm.tsx:313-314` | `users`, `user_roles` | Rien à faire : sa propre ligne, qui reste lisible |
| `middleware.ts:333` et `:382` | `user_roles`, `users.status` | Rien à faire : sa propre ligne |

La branche « ma propre ligne » de `users` et de `user_roles` **doit absolument rester** : sans elle, plus personne ne se connecte.

### 2.2 Temps réel

Les écrans reçoivent un simple signal, puis relisent les données par une route (`hooks/useRealtimeRefresh.ts`). Sans signal, l'écran marche mais ne se met plus à jour seul.

| Écran | Tables écoutées | Si on ferme sans précaution | Correction proposée |
|---|---|---|---|
| Tableau de bord `app/admin/dashboard/page.tsx:137-143` | `admin_signals` (événement soumis, partenaire inscrit) | Plus de mise à jour immédiate. Le bloc « À traiter » se relit déjà toutes les 60 s (`components/admin/TodoToday.tsx:235`) | Règle par type de signal |
| Événements `app/admin/events/page.tsx:171-180` | `admin_signals`, `event_status_history` | Liste figée jusqu'au rechargement | `events.read` |
| Notifications `app/admin/notifications/page.tsx:331-333` | `admin_signals` (échec d'envoi, seuils SMS) | Idem | `notifications.read` |
| Partenaires à valider `components/admin/PartnerCandidates.tsx:222-224` | `admin_signals` (partenaire inscrit) | Idem | `partners.read` |
| Pilotage vu par l'admin `app/partner/events/[id]/page.tsx:118-131` | `ticket_scans`, `scan_incidents`, `controller_shifts`, `event_status_history`, `ticket_categories` | Compteurs de porte figés **le soir de l'événement** | `events.read` sur les 5 tables |
| Équipe vue par l'admin `app/partner/team/page.tsx:39` | `event_status_history` | Liste figée | `events.read` |
| Événements du partenaire `app/partner/events/page.tsx:142` | `event_status_history` | Le lot A ferme cette page à l'admin | Rien à faire |
| Scanner `app/controller/scanner/page.tsx:594-595` | `tickets` | Un admin non affecté à l'événement ne reçoit plus le signal | Rien à faire, cet écran n'est pas pour lui |
| Cloche `components/notifications/NotificationBell.tsx:183`, `app/notifications/page.tsx:226`, Mes billets `app/tickets/TicketsView.tsx:684` | Ses propres lignes | Rien | Rien à faire |
| Explorer, accueil, page d'un événement, tables | `public_event_state`, `public_category_stock` | Rien | Rien à faire |

**Droit proposé par type de signal** (types : `20261105000002:53-55`) :

| Signal | Droit |
|---|---|
| `EVENT_SUBMITTED` | `events.read` |
| `PARTNER_REGISTERED` | `partners.read` |
| `NOTIFICATION_FAILED`, `SMS_DAILY_THRESHOLD`, `SMS_OPTIONAL_80`, `SMS_FORECAST` | `notifications.read` |
| `REFUND_TO_RETRY` | `refunds.manage` (aucun écran ne l'écoute) |
| `CASHOUT_UNCERTAIN` | Super-admin seul, comme les finances depuis le lot A (aucun écran ne l'écoute) |

### 2.3 Tables publiées en temps réel

Le temps réel respecte les règles de lecture. Un admin sans aucun droit peut donc aujourd'hui s'abonner aux événements de **tous** les partenaires sur 7 tables.

| Table publiée | Qui reçoit | Admin sans droit aujourd'hui |
|---|---|---|
| `tickets` | Client, partenaire, contrôleur affecté, admin | **Oui** |
| `ticket_scans`, `scan_incidents`, `event_status_history` | Partenaire, admin | **Oui** |
| `controller_shifts` | Contrôleur, partenaire, admin | **Oui** |
| `ticket_categories` | Tous pour les catégories publiques ; partenaire et admin pour les autres | **Oui** |
| `admin_signals` | Admin | **Oui** |
| `orders` | Client seul | Non |
| `notifications` | Ses propres lignes | Non |
| `public_event_state`, `public_category_stock` | Tous | Données publiques |

`payments` (`20261102000001:102`), `hall_reservations` et `table_reservations` (`20261103000001:266`) ne sont plus publiées.

---

## 3. Fuites voisines

Ici, ce n'est plus l'admin qui lit trop, mais un partenaire ou un client qui lit une colonne interne en direct. Aucun écran ne montre ces colonnes, sauf mention contraire.

| N° | Table | Qui lit | Ce qui fuit | Gravité | Correction proposée |
|---|---|---|---|---|---|
| F1 | `event_cancellations` `20261031000005:34` | Partenaire propriétaire | **`internal_reason`** (motif interne de l'admin) et `cancelled_by`. Le lot A ajoute `partner_reason` (`20270310000002:122`), destiné au partenaire | Forte | Retirer toute la règle : aucun écran ne lit la table en direct, l'admin passe par `lib/admin/admin-events.service.ts:39` |
| F2 | `payments` `20261129000010:17` | Client, pour ses paiements | Frais du prestataire, revenu net d'Event Village, part du partenaire, réponse brute du prestataire, `callback_token_hash` | Forte | Retirer la règle : aucun écran ne lit la table en direct |
| F3 | `refunds` `20261129000010:24` | Client | Auteur, revenu net annulé, partage des frais | Moyenne | Idem |
| F4 | `orders.cancel_reason` et `order_state_history.note` | Client | Le texte « remboursement à la charge de l'établissement » (ou « d'Event Village ») est collé au motif (`20261228000003:321-324`, `20261228000007:49-50` ; lot A `20270310000003:934-935`, `:1035-1036`). Le lot 12d avait pourtant caché cette information au client. **La vue du client la passe aussi** (`20261228000002:126`) | Moyenne | Écrire le payeur dans la colonne prévue, plus dans le motif. Ce sont des fonctions d'argent : suivre la règle des recopies |
| F5 | `hall_reservations`, `table_reservations` `20261126000004:72`, `:76` | Client, partenaire | Taux de commission, auteur de l'annulation, agent qui a encaissé sur place | Moyenne | Retirer ces colonnes de la lecture directe |
| F6 | `products` `20261226000002:239` | **Tout le monde**, visiteur compris | `regulated_checked_by` (identifiant de l'admin), `regulated_checked_at`, `regulated_admin` ; oubliés quand `review_*` a été caché (`20261224000005:571-581`) | Moyenne | Retirer ces trois colonnes |
| F7 | `ticket_transfers` `20260908000001:90` | Expéditeur et destinataire | `claim_token_hash`, empreinte du code de réception | Moyenne | Retirer la colonne |
| F8 | `event_status_history` `20261103000001:96` | Partenaire | `actor_id`, identifiant de l'admin. Le motif lui est destiné ; le motif interne d'annulation n'y est pas copié | Faible | Retirer la colonne |
| F9 | `withdrawals` `0003:329`, `referral_commissions` `0003:316` | Titulaire | Auteur du traitement ; revenu net, qui laisse deviner l'achat du filleul | Faible | Retirer ces colonnes |
| F10 | `partner_subscriptions` `20270125000001:100`, `promotion_orders` `20270206000002:124` | Partenaire | `granted_by`, identifiant du super-admin. Le motif d'un abonnement est déjà affiché au partenaire | Faible | Retirer `granted_by` |
| F11 | `sponsored_promotions` `20260902000003:26` | Partenaire | `admin_notes`, `reviewed_by`. La route `app/api/partner/events/[id]/promotion/route.ts:54` rend aussi `admin_notes` | Faible, anciennes lignes seulement | Fermer la règle, retirer le champ de la route |

`participant_exports` est lisible par le partenaire propriétaire **exprès** (testé par `pilotage-acces.test.ts`).

---

## 4. Plan de correction

### Principe

1. **Retirer la branche admin** de 31 règles, dont celle du stockage et celle du journal.
2. **La remplacer par un droit précis** sur les 6 tables du temps réel : `admin_signals`, `event_status_history`, `ticket_scans`, `scan_incidents`, `controller_shifts`, `ticket_categories`.
3. Pour cela, **une seule fonction nouvelle**, par exemple `admin_session_can(droit)` : compte ACTIF, code valide, puis `admin_can(auth.uid(), droit)`. `admin_can` seule ne suffit pas, car elle ne vérifie ni le compte ni le code. La fonction ne renvoie que oui ou non pour la personne connectée.

### Étapes

| Étape | Contenu | Taille | Dépend du lot A |
|---|---|---|---|
| **0** | Fusionner le lot A | | |
| **1. Tests d'abord** | Remplacer les tests qui utilisent la lecture directe d'un admin comme témoin (§ 6.1). Écrire le test « admin sans droit » : il doit être rouge avant l'étape 3 | **Moyen** | Oui |
| **2. Temps réel** | Migration : `admin_session_can`, puis les 6 règles avec leur droit | **Petit** | Oui, pour l'ordre des migrations et le sens de `events.read` |
| **3. Fermeture de C1** | Migration : retirer la branche admin sur les données personnelles, l'argent, les dossiers, **le stockage**, les billets, les réservations et le journal | **Moyen** (surtout les tests) | Oui, pour l'ordre |
| **4. Pièces** | Route `signed-url` : si le journal ne s'écrit pas, ne pas servir la pièce (§ 4.3) | **Petit** | Oui, la route change dans le lot A |
| **5. Fuites voisines** | Migration : F1 à F3 (règles retirées), F5 à F11 (colonnes). F4 à part, car elle touche des fonctions d'argent | **Moyen** | Oui, pour F1 et F4 |
| **6. Nettoyage** | Migration : branche admin sur les tables publiques, règle sans effet de `halls`. Test qui interdit toute nouvelle règle avec `is_admin()` | **Petit** | Non |

Les étapes 2 et 3 peuvent partir dans le même lot, mais **la 2 avant la 3**. L'étape 1 et l'étape 3 se fusionnent ensemble.

**Code à changer avant les migrations : aucun écran.** Les écrans écoutent les mêmes tables avec les mêmes filtres. Seule exception, à l'étape 5 : retirer `admin_notes` de la route des promotions.

### 4.1 Points d'attention pour le lot

- **Numérotation** : au-dessus de `20270310000004` et du plus grand numéro du manifeste au moment de la fusion.
- **Registres** : toute règle ou tout droit qui nomme `payments`, `refunds`, `withdrawals`, `referral_commissions`, `subscription_plans`, `platform_settings`, `orders` ou `sponsored_promotions` s'inscrit dans `DDL_ARGENT`. Un `EXECUTE` s'inscrit dans `EXECUTE_DECLARES`.
- **Recopies** : `ticket_category_private_read` et `product_owner_or_admin` partent de leur dernière définition, avec la ligne changée déclarée.
- **Vitesse** : écrire `(SELECT public.admin_session_can('…'))` pour que la base ne calcule qu'une fois par requête. Le coût de ces règles sur le temps réel est déjà connu (`20261110000001:172-181`).
- **Colonnes** : retirer une colonne fait échouer un `select('*')` direct. Retirer la règle entière rend une liste vide, sans erreur. C'est pourquoi la règle est retirée en F1, F2 et F3.
- **Nouvelle fonction** : à ajouter à la liste autorisée de `tests/schema/fonctions-privileges.test.ts:25`. Son texte doit lire `status` (`tests/audit/aud-00-catalogue.test.ts:166`).

### 4.2 Retour arrière

Les migrations ne touchent que des règles et des droits, aucune donnée. En cas de problème, une migration nouvelle remet la règle précédente.

### 4.3 Traces

**La base ne peut pas enregistrer une lecture directe.** Une lecture ne déclenche aucun déclencheur, et l'API exécute les lectures dans une transaction où rien ne peut s'écrire (la fonction `securite.db_pre_request`, `20261121000001:32`, est dans ce cas). Il faut donc fermer la lecture directe et enregistrer dans les routes.

| Consultation | Enregistrée aujourd'hui | Après le lot A | Proposition |
|---|---|---|---|
| Pièce d'un partenaire | Oui, mais **si le journal échoue, la pièce est servie quand même** (`app/api/partner/documents/signed-url/route.ts:92-102`) | Même point à reprendre | Refuser si le journal échoue |
| Recherche de billets par téléphone | Oui | Oui | Rien |
| Exports des retraits et commissions | Oui | Oui | Rien |
| Équipe, participants, invitations d'un partenaire | Non | Oui (`PARTNER_DATA_VIEWED`, `PARTICIPANTS_EXPORTED`) | Rien |
| Document d'un client | Non | Oui (`CLIENT_DOCUMENT_OPENED`) | Rien |
| Listes des utilisateurs, partenaires, commandes, services, paiements | Non | Non | Décision 4 |

---

## 5. Décisions pour Fallou

1. **Le super-admin passe-t-il aussi par les routes ?** Recommandé : **oui**, journal compris. Il ne perd aucun écran, et ses lectures peuvent être enregistrées.
2. **Un admin avec `events.read` voit-il les caisses de porte en direct, montants compris ?** Recommandé : **oui**. Le lot A décrit déjà ce droit comme « voir les événements, leur pilotage, leurs équipes, leurs caisses ».
3. **Garde-t-on le temps réel pour l'administration ?** Recommandé : **oui**, avec un droit par table. L'autre choix est une relecture toutes les 30 à 60 secondes : règles plus simples, mais pilotage moins vif le soir d'un événement.
4. **Enregistre-t-on l'ouverture des listes de clients et de partenaires ?** Recommandé : **oui**, une ligne par personne, par liste et par tranche de 10 minutes, comme dans le lot A. Pas pour les listes de produits ou d'événements.
5. **Le client doit-il voir qui paie son remboursement (F4) ?** Recommandé : **non**. Il voit le motif et le montant.
6. **Fermer aussi la lecture directe des paiements et remboursements pour le client (F2, F3) ?** Recommandé : **oui**. Le site n'en a pas besoin. À confirmer seulement si une application mobile lit Supabase en direct ; aucune n'est dans ce dépôt.
7. **Quand ?** Recommandé : étapes 1 à 4 **avant le lancement**, et avant de créer d'autres comptes ADMIN. Étapes 5 et 6 ensuite, sauf F1 et F2, à prendre avec l'étape 3.

---

## 6. Tests

Liste établie par lecture ; aucun test n'a été lancé.

### 6.1 À changer

| Test | Ce qu'il fait aujourd'hui | Changement |
|---|---|---|
| `tests/parcours/lot9quinquies-cv-admin-rest.test.ts:94-111` (cas b et c) | b : un admin avec code **lit les comptes des autres**. c : avec un code trop ancien, rien | b : inverser, rien ne sort même avec le code. c : nouveau témoin (ligne ci-dessous), sinon il ne prouve plus rien |
| Même fichier, à partir de `:112` (cas d) | Admin témoin qui reçoit `admin_signals` | Lui donner le droit du signal |
| `tests/audit/cvf3d-helpers.ts:130` (`othersSeen`), utilisé par `cvf3d-1-numero-admin`, `cvf3d-2-codes-secours`, `cvf3d-6-inactivite` et `tests/parcours/cvf2b-cumul-3d` | Compte les comptes d'autrui lus, pour prouver que le code est actif | Nouveau témoin : appel de `is_admin()`. **Sinon ces tests passeraient au vert sans rien prouver** quand ils attendent zéro |
| `tests/parcours/securite-ecritures-services-9ter.test.ts:283-312` | Admin sans droit lit clients, partenaires et une pièce ; super-admin lit le journal | Inverser |
| `tests/parcours/temps-reel-prives.test.ts:310`, `:337`, `:395`, `:410`, `:433` | Admin abonné aux signaux. Le compte de test n'a que `settings.read` et `access.operate` (`tests/seed/seed-test.ts:160`) | Donner les droits, et ajouter le cas sans droit |
| `tests/parcours/dette-suspendu-temps-reel.test.ts:515-560`, `:719-772` | Admin témoin sur 6 tables ; contrôle le texte des règles | Droit `events.read` ; retirer `tickets` du témoin ; mettre à jour la liste |
| `tests/security/r10`, `r12`, `r15`, `r16`, `r17`, `r20`, `r22`, `r23` | L'admin relit la valeur en direct (rôles, réglages, comptes, brouillons, billets) | Relire avec la clé du serveur |
| `tests/parcours/audit-logs-rls.test.ts`, `f3d-cv-rest-mesure.test.ts` | Le super-admin lit le journal en direct | À inverser si la décision 1 est « oui » |
| `tests/schema/fonctions-privileges.test.ts:25-39`, `tests/security/r3-fonctions-rpc.test.ts:351` | Liste fermée des 12 fonctions autorisées | Ajouter la nouvelle |
| `tests/schema/migration-lot12b-rejouable.test.ts:161-186` | Attend `is_admin` dans les règles des produits | Étape 6 seulement |

### 6.2 À vérifier avec l'étape 5

- `tests/audit/aud-06-partenaire-suspendu.test.ts:59` fait `select('*')` sur `payments` : il casserait si on retirait des colonnes, pas si on retire la règle.
- `tests/security/r9-partenaire-ecritures.test.ts:83-92` lit `event_cancellations` : il reste vert avec une liste vide, mais ne prouve plus rien. Le remplacer par le test n° 4 ci-dessous.

### 6.3 Manquants, dans l'ordre

1. **Admin sans aucun droit, avec son code : rien de sensible ne sort.** Parcourir automatiquement toutes les tables et vues exposées, et vérifier qu'il ne voit rien de plus qu'un client ordinaire. Ajouter le stockage (lister, télécharger, créer un lien) et le temps réel.
2. Admin avec **un seul** droit, pour chacun : seulement les tables prévues.
3. **Garde permanente** : liste fermée des règles qui ouvrent à l'administration. Toute nouvelle règle avec `is_admin()` rend le test rouge.
4. Partenaire : `internal_reason` et `cancelled_by` ne sortent pas (F1).
5. Client : aucune colonne interne de `payments`, `refunds`, ni le payeur du remboursement (F2 à F4).
6. Droit retiré pendant un abonnement en temps réel : plus rien n'arrive.
7. Pilotage vu par un admin avec `events.read` : toujours en direct.
8. Journal en panne : la pièce n'est pas servie.
9. GraphQL : même résultat que le n° 1.
10. Chacun lit encore sa propre ligne de `users` et `user_roles` (connexion).

---

## 7. Limites de cette vérification

- **Aucune base n'a été interrogée.** Une règle ajoutée à la main sur le projet hébergé ne se voit pas ici. Pour le vérifier, Fallou peut lancer cette requête, qui ne fait que lire, dans l'éditeur SQL :

  ```sql
  select schemaname, tablename, policyname, cmd, roles, qual
    from pg_policies
   where schemaname in ('public', 'storage')
   order by 1, 2, 3;
  ```

  Résultat attendu si toutes les migrations de `main` sont appliquées : 52 lignes, dont une seule dans `storage`, toutes en `SELECT`. Une ligne de plus est à examiner.
- Les droits de lecture donnés par défaut par Supabase aux nouvelles tables sont supposés présents quand aucune migration ne les retire. Les tests existants le confirment pour les tables qu'ils lisent.
- Le lot A peut encore bouger avant sa fusion. À revérifier alors : les numéros de ligne cités, et que ses migrations n'ajoutent aucune règle.

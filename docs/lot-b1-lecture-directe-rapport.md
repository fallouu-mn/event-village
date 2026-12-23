# Lot B1 (C1) : fermer la lecture directe de la base à l'administration — rapport

Branche `securite/c1-lecture`, partie de `main` `62f48b6011`, puis mise à jour avec `main` `e8f98ba19a` (lot B2 compris). **Fusionnée
dans `main` le 23/12/2026** (feu vert de Fallou). Référence : `docs/audit/c1-lecture-directe.md` (23/12/2026). Contre-vérification : `docs/audit/cv-b1-lecture-directe.md`,
ses huit constats sont corrigés (§ 10). Lecteurs : Fallou, et la session de contre-vérification.

**Règle appliquée** : l'administration, super-admin compris, lit les données par les routes du site, qui vérifient le droit de
chacun. En direct (API REST, GraphQL, stockage, temps réel avec la session de la personne), il ne lui reste que six tables du
temps réel, chacune avec un droit précis.

> ### À relire en priorité : la règle des catégories de billets (M1)
>
> **`ticket_categories_read_public`, dans `20270312000001_lc1_temps_reel.sql` § 4.** C'est la seule règle publique que ce lot
> réécrit après la contre-vérification : une erreur y changerait ce que **tout visiteur** voit au catalogue.
>
> - **Bonne version de départ : le lot 8**, `20261106000001_lot8_canaux.sql:1289`. La branche publique y lit **`sale_online`**.
> - **Erreur commise puis corrigée** : une première écriture partait du lot 7 (`20261105000003_lot7_securite.sql:61`), qui lit
>   `is_visible`. Corrigée avant tout envoi : cette écriture n'est dans aucun commit.
> - **Pourquoi les gardes ne l'ont pas vue** : le registre des recopies compare les fonctions, pas les règles. C'est la relecture de
>   `migration-lot8-rejouable` qui l'a montrée.
> - **Ce qui la surveille maintenant** : la garde permanente exige `is_active AND sale_online`, et le script de vérification a un
>   contrôle pour la branche publique et un pour celle du propriétaire.
>
> | Branche | Avant (lot 8) | Après |
> |---|---|---|
> | Public | `is_active AND sale_online AND` événement public | **identique** |
> | Administration | dans l'aide, `is_admin()`, à chaque ligne | dans la règle, `(SELECT admin_session_can('events.read'))`, une fois par requête |
> | Propriétaire | `ticket_category_private_read(event_id)` | **identique** ; l'aide ne garde que lui, avec la même condition de compte |
>
> Les autres règles du lot ont été recomparées à leur dernière définition par la contre-vérification : identiques, branche
> d'administration mise à part.

## 1. État

| Point | État |
|---|---|
| Règles de lecture | 52 → **47** (46 dans `public`, 1 dans `storage`) ; ouvertes à l'administration : 37 → **6** |
| F1, F2, F3 | faits : plus aucune lecture directe de `event_cancellations`, `payments`, `refunds` |
| Migrations | 2, **appliquées sur dev par Fallou le 23/12/2026**, script de vérification : 41 lignes OK : `20270312000001_lc1_temps_reel.sql` puis `20270312000002_lc1_fermeture.sql` |
| Données | aucune ligne touchée ; aucun privilège d'écriture changé |
| Code du site | **aucune ligne exécutée changée** dans `app/`, `components/`, `lib/` (un seul commentaire, dans `lib/events/event-cancellation.service.ts`) : aucun écran ne lisait ces tables en direct |
| Manifeste des migrations | complété dans le commit de fusion (`CLAUDE.md` § 4) |
| Runs | runs complets : 2/2, runs rapides : 7, dont un hors budget autorisé par Fallou (détail au § 9) |

## 2. Relecture de l'audit sur `main`

- Les migrations du lot A (`20270310000001` à `20270310000004`) n'ajoutent, ne changent et ne retirent aucune règle de lecture.
- Rejeu de toutes les migrations sur le texte : 52 règles, 37 ouvertes à l'administration, comme le dit l'audit.
- Lectures de ces tables avec la session d'une personne, dans le code du site : deux seulement,
  `components/auth/LoginForm.tsx` et `middleware.ts`, chacune sur la **propre ligne** de la personne (`users`, `user_roles`).
  Tous les accès à `payments`, `refunds` et `event_cancellations` passent par la clé du serveur.

## 3. Règles, avant → après

### 3.1 Temps réel : six règles, un droit par table (`20270312000001_lc1_temps_reel.sql`)

Avant : toute session d'administration avec son code. Après : le droit ci-dessous, vérifié par la fonction nouvelle
`admin_session_can(droit)` (compte ACTIF, code administrateur valide pour cette session, puis `admin_can`).

| Table | Règle | Droit demandé |
|---|---|---|
| `admin_signals` | `admin_signals_admin_read` | par type de signal : `EVENT_SUBMITTED` → `events.read` ; `PARTNER_REGISTERED` → `partners.read` ; `NOTIFICATION_FAILED`, `SMS_DAILY_THRESHOLD`, `SMS_OPTIONAL_80`, `SMS_FORECAST` → `notifications.read` ; `REFUND_TO_RETRY` → `refunds.manage` ; `CASHOUT_UNCERTAIN` → super-admin. **Un type nouveau n'est lu par personne** tant que la règle ne le nomme pas |
| `event_status_history` | `event_status_history_read` | `events.read` |
| `ticket_scans` | `ticket_scans_owner_admin_select` | `events.read` (caisses de porte et montants compris, décision 2) |
| `scan_incidents` | `scan_incidents_owner_admin_select` | `events.read` |
| `controller_shifts` | `controller_shifts_admin_select` | `events.read` |
| `ticket_categories` | `ticket_categories_read_public` (dans la règle ; l'aide `ticket_category_private_read` ne garde que le propriétaire) | `events.read` (sans lui : les seules catégories publiques, comme tout le monde) |

Dans les six règles, le droit est demandé sous la forme `(SELECT …)` : une évaluation par requête, jamais une par ligne.

Le super-admin a tous les droits : il garde ces six tables en direct, pour le temps réel (décision 3). Il ne lit plus aucune autre table.

### 3.2 Fermeture : 31 règles (`20270312000002_lc1_fermeture.sql`)

| Groupe | Tables | Après |
|---|---|---|
| Comptes | `users`, `user_roles` | sa propre ligne, et elle seule (la connexion en dépend) |
| Dossiers | `partners`, `partner_activities`, **stockage `partner_documents`** | le titulaire ; les activités actives restent publiques |
| Argent | `withdrawals`, `referral_commissions`, `referral_relationships` | la personne concernée |
| Argent, sans plus aucune règle | `payments` (F2), `refunds` (F3), `platform_settings` | personne en direct |
| Réglages publics | `subscription_plans`, `referral_config` | ce qui est actif |
| Journal | `audit_logs` | personne en direct, super-admin compris (décision 1) |
| Billets | `tickets`, `ticket_transfers`, `participant_exports` | le porteur, l'organisateur, le contrôleur affecté ; expéditeur et destinataire ; l'organisateur |
| Événements | `events` | public et propriétaire |
| Annulations (F1) | `event_cancellations` | personne en direct : l'organisateur y lisait le motif interne |
| Réservations | `hall_reservations`, `table_reservations` | le client |
| Lieux | `halls`, `venues`, `restaurant_zones`, `restaurant_tables`, `venue_opening_hours`, `order_delivery_zones` | public et propriétaire, comme avant |
| Carte des plats | `products`, `product_categories`, `product_options`, `product_daily_portions` | public et propriétaire (les deux dernières par l'aide `product_owner_or_admin`) |

Soit 24 règles modifiées sur place, 2 fermées par leur aide, 5 retirées. L'audit plaçait les lieux et la carte des plats à son
étape 6 ; ils sont dans les « 31 autres règles » demandées, donc fermés ici. Rien d'autre n'en dépend.

Une lecture fermée rend une **liste vide, sans erreur** : les droits SELECT des tables ne changent pas.

## 4. Pour la contre-vérification

### 4.1 Fonctions

| Fonction | Fichier | Nature | Registre |
|---|---|---|---|
| `admin_session_can` | `20270312000001_lc1_temps_reel.sql` | nouvelle, SQL, STABLE, `SECURITY DEFINER`, lecture seule ; ne répond que pour l'appelant | aucun (elle n'écrit rien). Ajoutée aux aides autorisées de `fonctions-privileges` et `r3-fonctions-rpc` |
| `ticket_category_private_read` | `20270312000001_lc1_temps_reel.sql` | redéfinie : branche `is_admin()` retirée, il ne reste que le propriétaire ; la branche administration est dans la règle `ticket_categories_read_public`, reprise de sa dernière version (`20261106000001_lot8_canaux.sql`, avec `sale_online`) | `recopies-declarees.ts`, 2 entrées |
| `product_owner_or_admin` | `20270312000002_lc1_fermeture.sql` | redéfinie : branche `is_admin()` retirée ; le nom reste, deux règles l'appellent | `recopies-declarees.ts`, 2 entrées |

`admin_session_can` est exécutable par `anon` : le groupe des aides de règles l'exige (sinon une lecture anonyme de
`ticket_categories` échouerait au lieu de rendre les catégories publiques). Sans compte, elle répond toujours faux.

### 4.2 Tables d'argent (`DDL_ARGENT`)

Aucune écriture d'argent, aucun `EXECUTE`, aucun privilège. Sept entrées dans `tests/helpers/registres-gardes.ts` :

| Fichier | Table | Instruction |
|---|---|---|
| `20270312000001_lc1_temps_reel.sql` | `refunds` | `ALTER POLICY "admin_signals_admin_read"` : la table n'est pas touchée, la garde voit le mot dans le droit `refunds.manage` |
| `20270312000002_lc1_fermeture.sql` | `refunds` | `DROP POLICY "refunds_read"` |
| `20270312000002_lc1_fermeture.sql` | `payments` | `DROP POLICY "payments_read"` |
| `20270312000002_lc1_fermeture.sql` | `withdrawals` | `ALTER POLICY "withdrawals_read"` |
| `20270312000002_lc1_fermeture.sql` | `referral_commissions` | `ALTER POLICY "referral_commissions_read"` |
| `20270312000002_lc1_fermeture.sql` | `subscription_plans` | `ALTER POLICY "subscription_plans_read_active"` |
| `20270312000002_lc1_fermeture.sql` | `platform_settings` | `DROP POLICY "platform_settings_read"` |

### 4.3 À relire à la main

1. **`is_controller()` répond aussi vrai pour ADMIN et SUPERADMIN.** `tickets_read` l'appelle encore. Ce n'est pas une ouverture :
   la même branche exige une affectation nominative et active à l'événement (`controller_assignment_active`). La garde
   permanente et le script de vérification comptent `is_controller()` parmi les fonctions d'administration ; seule cette règle est
   exemptée, pour cette condition exacte.
2. Un administrateur qui est aussi client, organisateur ou parrain lit toujours **ses propres** lignes, comme tout le monde.
3. Les vues `platform_settings_public`, `events_public_status` et `public_partners` ne changent pas : elles sont publiques.
4. Aucune base hébergée n'a été interrogée par cette session. Une règle ajoutée à la main sur le projet se verrait au script de
   vérification (compte exact des règles).

## 5. Preuves

| N° (§ 6.3 de l'audit) | Ce qui est prouvé | Où |
|---|---|---|
| 1 | Admin sans aucun droit, avec son code : sur **toutes** les tables et vues exposées, rien de plus qu'un client ordinaire (lecture, identifiant connu, comptage, tables liées, pagination) ; stockage : ni liste, ni téléchargement, ni lien ; temps réel : rien. Super-admin : ses six tables seulement | `tests/parcours/lc1-lecture-directe.test.ts` |
| 1, tables vides | 23 tables n'ont aucune ligne sur la base des tests (`withdrawals`, `refunds`, réservations…) : la lecture n'y prouve rien. Chaque règle des 47 est donc aussi évaluée par Postgres, avec les vrais jetons, sur une ligne fabriquée qui appartient à une cliente. Témoins : la cliente lit la sienne ; avec `OR is_admin()` ajouté, chaque règle s'ouvrirait. Le test exige 47 règles, et exactement trois tables ouvertes à toute personne connectée : `event_status_transitions`, `public_category_stock`, `public_event_state` | `lc1-lecture-directe` (n° 1 e) |
| 2 | Un droit à la fois, pour chaque droit de la grille : seulement les tables prévues | même suite |
| 3 | **Garde permanente** : liste fermée des six règles, compte 46 + 1, droit exigé par chacune ; sept règles fictives la rendent rouge, dont une aide qui appelle `is_controller()` et `tickets_read` sans son affectation ; migrations rejouables ; script de vérification lancé, et « ÉCHEC » si une règle est rouverte ou si un signal change de droit | `tests/schema/lc1-regles-administration.test.ts` |
| 4 (F1) | Le motif interne d'une annulation ne sort plus, ni pour l'organisateur propriétaire, ni pour un admin | `tests/security/r9-partenaire-ecritures.test.ts` |
| 6 | Droit retiré pendant un abonnement : plus rien n'arrive | `lc1-lecture-directe` |
| 7 | Pilotage vu par un admin `events.read` : toujours en direct | `lc1-lecture-directe`, `dette-suspendu-temps-reel` |
| 9 | GraphQL : même résultat que le n° 1 | `lc1-lecture-directe` |
| 10 | Client, partenaire, contrôleur, admin, super-admin : chacun lit sa ligne de `users` et ses rôles | `lc1-lecture-directe` |

Le n° 5 est couvert pour `payments` et `refunds` (plus aucune ligne pour le client, `l12a-commandes` et
`l11b-cv-paiements-partenaire`) ; le payeur affiché ailleurs relève de B3. Le n° 8 relève de B2. **Rouge avant** : run 1270, sur les tests seuls, sans les migrations : les sept suites sont
rouges, 19 tests en échec. Un admin sans aucun droit y lit 14 tables (12 comptes, 3 paiements, 4 billets, 87 réglages…), y
liste, télécharge et partage par lien une pièce de partenaire, et reçoit les signaux et les scans en temps réel.

GraphQL (`pg_graphql`) est **inactif** sur la base des tests : aucune donnée servie. S'il était activé un jour, il suivrait les
mêmes règles, et le test le comparerait à la REST.

## 6. Tests changés

Aucun test retiré, aucun seuil baissé. Un test qui prouvait une lecture ouverte prouve maintenant le refus, avec un témoin.

| Test | Ancienne valeur | Nouvelle valeur |
|---|---|---|
| `cvf3d-helpers` (`othersSeen`), `cvf3d-1-numero-admin`, `cvf3d-2-codes-secours`, `cvf3d-6-inactivite`, `cvf2b-cumul-3d` | code actif = l'admin lit les comptes d'autrui ; code perdu = zéro | code actif = `is_admin()` vrai ; perdu = faux, ou session refusée (`adminPower`). Une erreur d'un autre genre fait échouer le test |
| `lot9quinquies-cv-admin-rest` | b : l'admin avec son code lit les comptes des autres | b : rien, même avec son code ; c : témoin `is_admin()` ; d : signal reçu avec `partners.read` |
| `securite-ecritures-services-9ter` | l'admin sans droit lit clients, partenaires et une pièce ; le super-admin lit le journal | rien pour les deux |
| `audit-logs-rls` | le super-admin lit le journal | liste vide pour tous |
| `f3d-cv-rest-mesure` | durée d'une lecture REST de 1 000 lignes du journal, dont la règle appelait `admin_session_code_valid()` à chaque ligne | plus aucune règle ne l'appelle ligne par ligne : durée de **1 000 appels SQL de `is_superadmin()`**, la fonction que cette règle appelait et qui appelle `admin_session_code_valid()` à chaque fois, avec un vrai jeton. Même borne (le double, plus 25 ms). Témoin : une version ralentie de 2 ms par appel dépasse la borne |
| `temps-reel-prives` | tout admin reçoit les signaux | il faut le droit du signal ; admin sans droit : rien ; `CASHOUT_UNCERTAIN` : super-admin |
| `dette-suspendu-temps-reel` | admin témoin sur six tables, dont `tickets` | témoins `events.read` et `partners.read` ; `tickets` : témoin porteur |
| `securite-admin-lot7` | signal de partenaire avec `events.read` | avec `partners.read` |
| `dette-incidents`, `dette-categories-publiques` | l'admin sans droit lit incidents et catégories privées | `events.read` : lues ; sans droit : rien |
| `l12a-commandes` | le client lit 2 paiements et au moins 1 remboursement en direct | 0 et 0 |
| `l11b-cv-paiements-partenaire` | le client lit 4 paiements et au moins 1 remboursement | 0 et 0 ; témoin : `GET /api/account/payments` les rend |
| `r9-partenaire-ecritures` | aucune annulation lue (liste vide, sans preuve) | l'annulation existe en base et reste illisible pour les deux organisateurs, l'admin et le super-admin |
| `r10-user-roles` | l'admin lit les rôles des autres | personne |
| `r12`, `r15`, `r16`, `r17`, `r20`, `r22`, `r23` | valeur relue par l'admin en direct ; « erreur ou 0 ligne » | valeur relue en base ; refus exigé : `42501` |
| `r30-salles-lecture`, `r31-tables-lecture` | l'admin, avec son code, lit les réservations de salle et de table | rien, ni pour l'admin `events.read`, ni pour le super-admin ; témoin `is_admin()` |
| `r30-salles-lecture`, `r31-tables-lecture`, `cv10a-4-droits`, `cv11a-4-droits` | cas « administrateur sans code » : prouvait le rôle du code | toujours vrai, mais ne prouve plus que le refus : l'admin ne lit rien, avec ou sans code. Commentaire ajouté dans les quatre. Le rôle du code reste prouvé par `lot9quinquies-cv-admin-rest` et `cvf3d-6-inactivite` |
| `r19-categories-transferts` | nettoyage par l'admin | nettoyage en base |
| `r3-fonctions-rpc`, `fonctions-privileges` | 12 aides de règles autorisées | 13, avec `admin_session_can` |
| `supabase/hotfix/2026-10-31-lot1a/03-verification.sql` (lancé par `hotfix-scripts` et `cv11cc-2-gardes`) | 12 aides autorisées | 13, avec `admin_session_can` |
| `docs/recette-billetterie.md` (vérifié par `recette-matrice`) | lignes 27, 97 et 131 de `r15` et `fonctions-privileges` | 37, 100 et 134 : mêmes tests, décalés |
| `migration-lot12b-rejouable` | `is_admin` attendu dans les règles des produits | absent |

## 7. Pour le développeur de l'application mobile

- **`payments` et `refunds` ne se lisent plus en direct**, même pour ses propres lignes. Une requête rend `[]`, sans erreur :
  un écran qui les lirait encore paraîtrait vide.
- À la place, par les routes du site : `GET /api/account/payments` (liste paginée, remboursements compris dans le statut) et
  `GET /api/payments/[transactionId]/status` (un paiement).
- `event_cancellations`, `platform_settings` et `audit_logs` : même chose. L'avis public d'annulation vient avec l'événement ;
  les réglages d'affichage restent dans la vue `platform_settings_public`.
- Rien ne change pour le client, l'organisateur et le contrôleur sur ses billets, transferts, réservations, événements,
  retraits, commissions, son compte et ses rôles.
- Une application d'administration ne peut lire aucune table en direct : elle passe par `/api/admin/…`. Ses abonnements au temps
  réel ne reçoivent que ce que ses droits ouvrent (§ 3.1).

## 8. Application par Fallou, juste avant la fusion

Après la contre-vérification. Dans **Git Bash**, depuis le dossier `C:\Users\DELL\Documents\event-village-c1` :

```bash
cd /c/Users/DELL/Documents/event-village-c1
mkdir -p supabase/.temp && cp -r ../event-village/supabase/.temp/. supabase/.temp/
env -u SUPABASE_ACCESS_TOKEN npx -y supabase@3.4.0 config validate
env -u SUPABASE_ACCESS_TOKEN npx -y supabase@3.4.0 migration list --remote
env -u SUPABASE_ACCESS_TOKEN npx -y supabase@3.4.0 db push --remote --dry-run
```

Le dernier résultat doit citer **deux fichiers seulement**, dans cet ordre : `20270312000001_lc1_temps_reel.sql`, puis
`20270312000002_lc1_fermeture.sql`. Si un autre fichier apparaît, s'arrêter et envoyer la sortie. Sinon :

```bash
env -u SUPABASE_ACCESS_TOKEN npx -y supabase@3.4.0 db push --remote
```

Puis, dans l'éditeur SQL du projet, coller `supabase/hotfix/2026-12-23-c1-lecture/03-verification.sql` : **41 lignes, toutes
« OK »**. Ce script ne fait que lire. Une ligne « ÉCHEC » : ne pas fusionner, envoyer la ligne.

Aucune interruption : les règles changent sur place, et le site actuel fonctionne avec elles, avant comme après la fusion.

**À éviter entre l'application et la fusion** :

1. ajouter ou modifier une règle, une fonction ou un droit dans le tableau de bord Supabase ;
2. appliquer une migration d'un autre dossier ou d'une autre branche ;
3. lancer `db push` depuis `main` : le CLI n'y trouverait pas les deux fichiers et refuserait ; ne pas suivre son conseil de
   `migration repair` ;
4. fusionner une autre branche qui porte des migrations : elles devraient être renumérotées au-dessus de `20270312000002` ;
5. changer un de ces deux fichiers : toute correction passerait par une migration nouvelle.

**Contrôle à l'œil après l'application** : se connecter en super-admin, ouvrir Utilisateurs, Journal et un paiement dans
Support ; puis ouvrir le pilotage d'un événement avec un admin `events.read`.

## 9. Runs

| Run | Type | Commit | Résultat |
|---|---|---|---|
| 1270 | rapide 1/6 | `fed5add597` | **rouge attendu** : tests seuls, sans migration ; 7 suites, 19 tests en échec |
| 1271 | rapide 2/6 | `fe8998dd87` | 112 suites vertes sur 118. La fermeture est verte partout. Quatre suites à adapter (`r30`, `r31`, `hotfix-scripts`, `cv11cc-2-gardes`), adaptées ensuite. `notif-admin` et `admin-remboursements` comptent toute une table : l'ordre où je les avais mises laissait des lignes d'autres suites avant elles |
| 1273 | rapide 3/6 | `956d94b4ed` | **vert** : 11 suites sur 11, types et lint ; les six suites rouges du run 1271 comprises |
| 1275 | **complet 1/2** | `963af732e8` | **vert** : **757 suites sur 757**, types, lint, navigateur, responsive, budgets JS et mesures mobiles |
| 1276 | rapide 4/6 | `6a246640d8` | **vert** : 23 suites sur 23, corrections de la contre-vérification et lot B2 compris ; script à 41 points |
| 1277 | rapide 5/6 | `8964270e20` | **rouge** : `f3d-cv-rest-mesure` seule, 83,2 ms pour une borne de 83,0 ms (voir § 10, I1) |
| 1278 | rapide 6/6 | `b8cc8dd081` | **vert de justesse** : même suite, 559,0 ms pour une borne de 563,8 ms |
| 1279 | rapide 7, hors budget, autorisé par Fallou | `0daedd2768` | **vert** : même suite, mesure par `is_superadmin()`, 539,1 ms pour une borne de 604,8 ms |
| 1280 | **complet 2/2** | `d79e25dfbc` | **vert** : **759 suites sur 759**, types, lint, navigateur, responsive, budgets JS et mesures mobiles ; lot B2 et corrections compris |

**Runs complets : 2/2. Runs rapides : 7, soit les 6 du budget et un hors budget, autorisé par Fallou.**

Dans le run complet 1280 : argent, billets, transfert, remboursement, hors ligne et connexion verts. Mesures mobiles (Lighthouse,
médiane de 5) : accueil 99, fiche événement 99, Mes billets 96 ; réaction au toucher 72 ms. Budgets JS inchangés et tenus sur les
sept routes. L'outil a noté la machine plus rapide que la référence et a gardé la mesure, comptée comme plus sévère.
Mesure I1 : 469,2 ms → 818,8 ms, rapport 1,75, pour une borne de 963,4 ms. Le dernier commit de la branche ne change que ce
rapport, sans run.

## 10. Suites de la contre-vérification

| Constat | Correction |
|---|---|
| B1 | `main` `e8f98ba19a` (lot B2) fusionnée dans la branche, sans conflit ; le run complet éprouve les deux lots ensemble |
| I1 | `f3d-cv-rest-mesure` mesure 1 000 appels SQL de `is_superadmin()`, seuil inchangé, avec un témoin ralenti (décision de Fallou, ci-dessous) |
| M1 | la branche administration de `ticket_categories` est dans la règle. La migration `20270312000001_lc1_temps_reel.sql` a été corrigée sur place : elle n'était ni appliquée, ni au manifeste |
| M2 | `is_controller()` compte parmi les fonctions d'administration ; seule `tickets_read` est exemptée ; trois cas fictifs ajoutés au test d. Même règle dans le script de vérification |
| M3 | le test « ligne d'autrui » exige 47 règles et exactement les trois tables ouvertes à tous |
| M4 | une ligne de contrôle par droit sur `admin_signals`, avec la liste exacte des types qu'il ouvre |
| M5 | commentaire dans les quatre tests |
| M6 | `lib/events/event-cancellation.service.ts` et `docs/apres-lancement.md` corrigés |

**Script de vérification : 35 → 41 contrôles.** Quatre pour M4, et deux pour la règle `ticket_categories_read_public`, que ce lot
modifie maintenant directement : la branche publique (`sale_online`) et celle du propriétaire.

Cette règle est à relire en priorité : voir l'encadré en tête du rapport.

### I1 : pourquoi `is_superadmin()` et non la fonction seule

Le seuil (le double, plus 25 ms) a été choisi quand la règle du journal appelait `is_superadmin()`, qui appelle
`admin_session_code_valid()`. La lecture des rôles, égale dans les deux versions, faisait partie de la durée. Mesurée seule, la
version corrigée coûte plus du double de l'ancienne, sans aucune régression : c'est le coût connu des correctifs T2 et T3.

| Mesure | Run | Avant | Après | Rapport | Borne |
|---|---|---|---|---|---|
| Lecture du journal, par `is_superadmin()` | 1274 | 208,3 ms | 345,8 ms | 1,66 | 441,6 ms |
| 1 000 appels directs dans une requête | 1276 | 18,8 ms | 54,0 ms | 2,87 | 62,7 ms |
| 1 000 appels directs dans une requête | 1277 | 29,0 ms | 83,2 ms | 2,87 | 83,0 ms |
| 1 000 appels directs, un par requête | 1278 | 269,4 ms | 559,0 ms | 2,07 | 563,8 ms |
| **1 000 appels de `is_superadmin()`** (retenue) | 1279 | 289,9 ms | 539,1 ms | 1,86 | 604,8 ms |
| La même, dans le run complet | 1280 | 469,2 ms | 818,8 ms | 1,75 | 963,4 ms |

Au-dessus de 2, le résultat dépend de la vitesse de la machine de CI. La mesure retenue est sous 2 : elle n'en dépend plus.

# Contre-vérification du lot B1 : fermeture de la lecture directe (C1)

23/12/2026. Branche `securite/c1-lecture` à `f04e4e4883`, comparée à `main` `e8f98ba19a`.

**Verdict : fusionnable après corrections.** La fermeture elle-même est juste : aucune lecture sensible ne reste ouverte à l'administration. Il manque la mise à jour avec `main` (B1), et un test ne prouve plus rien (I1).

**Méthode**
- Toutes les migrations rejouées sur le texte avec un script écrit pour cette vérification, sans reprendre celui du lot ; chaque règle comparée avant et après.
- Les 42 fichiers modifiés de la branche relus, dont chaque test changé.
- Journaux publiés des runs 1273, 1274 et 1275 relus.
- Aucun run lancé, aucune base interrogée, aucune migration appliquée.

---

## Bloquants

### B1. La branche ne contient pas le lot B2

**Preuve**
- `git merge-base main securite/c1-lecture` rend `62f48b6011`, le commit d'avant le lot B2. `e8f98ba19a` (fusion du B2) n'est pas dans la branche.
- La branche distante est au même point : il n'existe pas de version plus récente.
- Le rapport du lot le dit lui-même : « partie de `main` `62f48b6011` » (`docs/lot-b1-lecture-directe-rapport.md:3`).

**Scénario.** Le run complet 1275 a éprouvé B1 sans B2, et le run 1274 a éprouvé B2 sans B1. Le commit de fusion du B2 porte `[skip ci]`. Aucun run n'a donc jamais vu les deux ensemble, alors qu'ils touchent le même sujet : pièces des partenaires, journal, écrans d'administration.

**Risque réel : faible.** Les deux lots n'ont aucun fichier en commun, et une fusion simulée passe sans conflit. Les tests du B2 lisent la base avec la clé du serveur : la fermeture ne les touche pas.

**Correction proposée**
1. Fusionner `main` dans la branche.
2. Corriger I1 dans le même commit.
3. Lancer le run complet qui reste au budget (2/2).
4. Mettre à jour l'en-tête et le § 9 du rapport du lot.

---

## Importants

### I1. `f3d-cv-rest-mesure` reste vert sans plus rien mesurer

**Preuve**

| Run | Table lue | Ancienne fonction | Fonction corrigée | Écart |
|---|---|---|---|---|
| 1274 (sans B1) | `audit_logs` | 208,3 ms | 345,8 ms | **+137,5 ms** |
| 1275 (avec B1) | `admin_signals` | 4,8 ms | 4,7 ms | **−0,1 ms** |

- Ce test surveille le coût de `admin_session_code_valid()` sur 1 000 lignes. L'ancienne règle d'`audit_logs` appelait la fonction **à chaque ligne** (`docs/finition-3d-rapport.md`, « Pourquoi par ligne »).
- La nouvelle table lue, `admin_signals` (`tests/parcours/f3d-cv-rest-mesure.test.ts:49`, `:59`), a une règle écrite `(SELECT …)` : la fonction n'est appelée qu'**une fois** par requête.
- Le seuil est « le double, plus 25 ms » (`:115`), soit environ 35 ms pour une lecture de 5 ms.
- Le rapport du lot annonce « même mesure, sur 1 000 signaux » (`:139`). Ce n'est pas la même mesure.

**Scénario.** Une migration future rend `admin_session_code_valid()` dix fois plus lente. Le test reste vert, alors que la fonction est encore appelée ligne par ligne pour `ticket_categories` (M1).

**Correction proposée.** Lire 1 000 catégories de billets non publiques avec un admin `events.read` : c'est la seule règle où la fonction est encore appelée à chaque ligne. Garder le seuil. Corriger la ligne 139 du rapport.

**Si M1 est corrigé aussi**, plus aucune règle n'appelle la fonction par ligne. Le test doit alors mesurer la fonction directement en SQL (1 000 appels), et non par une lecture de table.

---

## Mineurs

### M1. `ticket_categories` : la forme `(SELECT …)` n'y sert à rien

**Preuve.** Le `(SELECT public.admin_session_can('events.read'))` est à l'intérieur de `ticket_category_private_read` (`20270312000001:124`), que la règle appelle pour chaque ligne non publique. Il est donc recalculé à chaque ligne. La garde permanente annonce pourtant « une évaluation par requête » pour les six règles (`tests/schema/lc1-regles-administration.test.ts:14`, `:108`).

**Scénario.** Une lecture directe d'un grand nombre de catégories non publiques est lente. En pratique l'effet est faible : les écrans passent par les routes, et le temps réel juge une ligne à la fois. Ce n'est pas une régression, l'ancienne règle faisait pareil.

**Correction proposée**, au choix :
- corriger seulement le texte de la garde et du rapport ;
- ou sortir la branche dans la règle : `… OR (SELECT admin_session_can('events.read')) OR ticket_category_private_read(event_id)`, l'aide ne gardant que le propriétaire. C'est possible dans la migration actuelle tant qu'elle n'est ni appliquée ni au manifeste.

### M2. La garde permanente a un angle mort avec `is_controller()`

**Preuve.** `is_controller()` répond vrai pour tout ADMIN, même sans code. La garde l'exempte partout (`lc1-regles-administration.test.ts:49`, `:75`, `:79`), puis vérifie seulement les règles qui l'appellent **directement** (`:125`). Le script de vérification ne la cherche pas non plus.

**Scénario.** Un lot futur crée une aide `peut_scanner()` qui appelle `is_controller()`, et l'ajoute à une règle existante. Le nombre de règles ne change pas et la liste fermée ne la voit pas : cette garde reste verte. Le test n° 1 e de `lc1-lecture-directe` la verrait, puisqu'il évalue chaque règle avec un vrai jeton d'admin. La protection n'est donc pas nulle, mais elle repose sur un seul test.

**Correction proposée.** Compter `is_controller` parmi les fonctions d'administration, et exempter la seule règle `tickets_read`, pas la fonction. Ajouter ce cas aux cas fictifs (test d).

### M3. Le test « ligne d'autrui » n'exige ni les 47 règles, ni la liste des règles ouvertes à tous

**Preuve.** Dans `tests/parcours/lc1-lecture-directe.test.ts:350-352`, le nombre de règles et la liste « toute personne connectée » sont affichés, jamais vérifiés. Le run 1275 affiche bien 47 règles, et trois tables ouvertes à tous : `event_status_transitions`, `public_category_stock`, `public_event_state`.

**Scénario.** Une règle est remplacée par `USING (TRUE)`. Elle entre dans la liste « ouverte à tous », et ce test la retire du contrôle au lieu de rougir.

**Correction proposée.** Vérifier que le total vaut 47 et que cette liste contient exactement ces trois tables.

### M4. Le script de vérification ne contrôle qu'un droit sur `admin_signals`

**Preuve.** `supabase/hotfix/2026-12-23-c1-lecture/03-verification.sql:27` cherche seulement `partners.read`, plus `CASHOUT_UNCERTAIN` réservé au super-admin. Les autres couples type et droit ne sont pas lus.

**Scénario.** Sur le projet hébergé, `REFUND_TO_RETRY` est ouvert avec un autre droit : le script dit « OK ». C'est peu probable, car la migration y est appliquée telle quelle, et les tests vérifient chaque couple.

**Correction proposée.** Une ligne de contrôle par droit (`events.read`, `notifications.read`, `refunds.manage`). Mettre à jour le nombre 35 dans le test et dans le rapport.

### M5. Quatre cas « administrateur sans code » ne prouvent plus le rôle du code

**Preuve.** `r30-salles-lecture.test.ts:99`, `r31-tables-lecture.test.ts:104`, `cv10a-4-droits.test.ts:69` et `cv11a-4-droits.test.ts:62`. L'admin ne lit plus rien, **avec ou sans** code : ces cas restent vrais, mais ne distinguent plus les deux situations.

**Scénario.** Si le contrôle du code disparaissait, ces quatre cas resteraient verts. D'autres rougiraient : `lot9quinquies-cv-admin-rest` (a, b, c, d) et `cvf3d-6-inactivite`. Aucune protection n'est perdue.

**Correction proposée.** Une phrase au rapport du lot, ou un commentaire dans les quatre tests.

### M6. Deux textes à remettre à jour

- `lib/events/event-cancellation.service.ts:12` dit que le motif interne est dans `event_cancellations` « (propriétaire et admins) ». Depuis F1, plus personne ne le lit en direct.
- `docs/apres-lancement.md:108` demande d'écrire les règles sous la forme `(select …)` avant la production. C'est fait pour l'administration, sauf M1 ; il reste `is_partner_owner()`.

---

## Conforme

**1. Fermeture**
- 47 règles après le lot (46 et 1), dont 6 ouvertes à l'administration. Compte retrouvé par mon propre rejeu.
- Les 47 règles sont **identiques à avant, branche d'administration mise à part**. Aucune condition de propriétaire, de client ou de contrôleur n'a changé. Cinq règles retirées, aucune ajoutée.
- `is_controller()` dans `tickets_read` : fermé. Il faut une affectation nominative, et la base refuse d'en donner une à un compte d'administration ; une promotion retire les anciennes (`20261115000013`, `20261115000014`).
- Fonctions appelables : 13 aides, qui répondent oui ou non, ou rendent le rôle de l'appelant. Vues : trois, publiques.
- Stockage : dossier privé, une seule règle, limitée à son propre dossier. Liste, téléchargement et liens signés refusés, avec témoin.
- GraphQL : mêmes règles que la REST. Il est inactif sur la base des tests, donc non éprouvé en réel.

**2. Temps réel**
- Les droits suivent le tableau du § 2.2 de l'audit. Un type de signal inconnu n'est lu par personne.
- `admin_session_can` vérifie le compte ACTIF, **puis** le code valide, **puis** le droit. Elle ne répond que pour l'appelant.
- La forme `(SELECT …)` est efficace sur cinq tables sur six (M1).
- Un admin qui a un droit d'écriture reçoit toujours le droit de lecture qui va avec (`lib/admin/permission-profiles.ts:10`) : aucun écran ne perd son signal.

**3. Rien de cassé**
- Avec la session d'une personne, le site ne lit que `users` et `user_roles`, chacun sa ligne (`LoginForm.tsx`, `middleware.ts`).
- Aucun écran ni route ne lisait `payments`, `refunds` ou `event_cancellations` en direct.
- Le pilotage est prouvé en direct sur ses cinq tables avec `events.read`.

**4. Migrations**
- Bon ordre, aucune donnée touchée, aucun `EXECUTE`, rejouables. Elles se défont par une migration nouvelle.
- Registres exacts : 7 entrées `DDL_ARGENT`, 3 recopies, toutes citées au rapport. Les fonctions redéfinies partent de leur dernière version.
- Manifeste non complété : normal, cela se fait dans le commit de fusion.
- Script : 35 contrôles. Une règle oubliée ou ajoutée à la main change le compte et donne « ÉCHEC ».

**5. Tests**
- Aucun retiré ni mis de côté ; 18 ajoutés. Les refus d'écriture sont plus stricts qu'avant : `42501` exigé, là où une réponse vide suffisait.
- `othersSeen` est bien remplacé par `is_admin()` partout, avec un témoin avant et après.
- Runs vérifiés à la source : 1270 et 1271 rouges, 1273 et 1275 verts, **757 suites sur 757** au run 1275.

**6. Périmètre.** Seuls `tests/`, `docs/` et `supabase/` changent. Aucun fichier du site.

---

## Limites

- Le projet hébergé n'a pas été interrogé. Le script des 35 contrôles, lancé par Fallou après l'application, reste la seule preuve sur cette base.
- F4 à F11 (colonnes internes lues par un client ou un partenaire) restent ouvertes : hors de ce lot, prévues au lot B3.

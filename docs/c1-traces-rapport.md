# Lot B2 : traces des consultations sensibles

Branche `securite/c1-traces`, partie de `main` à `62f48b6011`. Référence : `docs/audit/c1-lecture-directe.md`, § 4.3 et décision 4.
**Aucune migration, aucune règle de la base touchée.** Aucune entrée de registre : le journal (`audit_logs`) n'est pas une table d'argent.

Runs : voir la dernière partie.

## 1. En bref

1. **Pièce d'un partenaire** : si le journal ne s'écrit pas, la pièce n'est pas servie (503, « Réessayez dans un instant »), pour l'administration comme pour le titulaire.
2. **Listes** : 15 listes de clients, de partenaires, de commandes, de services et de paiements écrivent une ligne à l'ouverture, pour un administrateur comme pour un super-administrateur.
3. **Fiches** : ouvrir le dossier d'un partenaire, ou un écran qui montre un client précis, écrit une ligne.
4. **Partenaire supprimé** : sa fiche est fermée avant le nettoyage du journal ; plus aucun numéro, e-mail ni nom n'y reste.
5. Partout : **sans journal, rien n'est servi**, comme dans le lot A.

## 2. Ce qui est écrit au journal

| Action | Quand | Contenu |
|---|---|---|
| `ADMIN_LIST_VIEWED` | Ouverture d'une liste | Auteur, liste, filtres, nombre de résultats |
| `PARTNER_RECORD_VIEWED` | Dossier ou contacts d'un partenaire | Auteur, partenaire, écran (`via`) |
| `CLIENT_RECORD_VIEWED` | Client précis | Auteur, compte, commande ou envoi, écran (`via`) |
| `PARTNER_DOCUMENT_VIEWED` | Pièce (existait déjà) | Désormais obligatoire |

**Une ligne par personne, par liste (ou fiche et écran) et par tranche de 10 minutes.** La fonction du lot A (`admin_consultation_log`) n'accepte que trois listes, et l'élargir demandait une migration. La ligne est donc écrite par `lib/admin/consultation-log.ts`, avec un identifiant calculé à partir de la personne, de la liste et de la tranche : deux lectures en même temps donnent une seule ligne. Les tranches sont fixes (10 h 00, 10 h 10…), alors que le lot A compte 10 minutes depuis la dernière ligne.

**Recherche masquée** : un numéro devient `77*****67`, un nom `A… N…`. Sinon, le nom d'un compte supprimé resterait au journal dans la recherche d'un administrateur.

## 3. Routes concernées

Tests : `P` = `tests/parcours/lb2-traces.test.ts`, `D` = `tests/parcours/documents-inscription.test.ts`. Le test sans base `tests/schema/lb2-statique.test.ts` vérifie chaque ligne de ce tableau.

### Listes

| Route (`/api/admin/…`) | Liste au journal | Test |
|---|---|---|
| `users` | `USERS` | P 1, P 3 |
| `partners` | `PARTNERS` | P 1, P 3 |
| `orders` | `ORDERS` | P 1, P 3 |
| `services?type=halls` | `HALLS_CATALOG` | P 1, P 3 |
| `services?type=tables` | `TABLES_CATALOG` | P 1 |
| `halls` | `HALLS_REVIEW` | P 1 |
| `venues` | `VENUES_REVIEW` | P 1 |
| `refunds` | `CASHOUTS_TO_RESUME` | P 1, P 3 |
| `finance/refunds-to-pay` | `REFUNDS_TO_PAY` | P 1 |
| `finance/payments` | `PAYMENTS` | P 1 |
| `finance/reconciliation` | `RECONCILIATION` | P 1 |
| `finance/owed` | `OWED` | P 1 |
| `finance/debts` | `DEBTS` | P 1 |
| `withdrawals` | `WITHDRAWALS` (l'export garde sa propre ligne) | P 1 |
| `commissions` | `COMMISSIONS` (l'export garde sa propre ligne) | P 1 |

### Fiches et pièces

| Route | Trace | Test |
|---|---|---|
| `admin/partners/[id]` (**nouvelle**) | Partenaire, `DOSSIER` | P 2, P 3 |
| `admin/halls/[id]`, `admin/venues/[id]` | Partenaire, `SALLE` ou `ETABLISSEMENT`, seulement si les contacts sont servis | P 2 |
| `admin/events/[id]` | Partenaire, `EVENEMENT` : la fiche montre les contacts de l'organisateur | Statique |
| `admin/orders/[id]` | Client, `COMMANDE` | P 2, P 3 |
| `admin/users` | Client, `RECHERCHE` : recherche qui ne laisse qu'un compte | P 2 |
| `admin/notifications/[id]` | Client, `ENVOI` : numéro, e-mail et message complets | P 2 bis |
| `partner/documents/signed-url` | Pièce, refusée si le journal est en panne | D |

Déjà tracés par les lots précédents, sans changement : recherche par téléphone du support, billets et justificatifs ouverts, exports, listes d'invités, d'équipe et d'absents.

### Routes sans trace

Chaque autre route de lecture de l'administration est inscrite avec sa raison dans `tests/schema/lb2-statique.test.ts` (nombres seulement, réglages, listes d'événements ou de produits, noms publics). **Une route nouvelle non classée rend ce test rouge.**

## 4. Changements d'écran

- **Partenaires** : le bouton « Dossier » demande la fiche au serveur, avec un état d'attente. Avant, la fiche s'ouvrait depuis la liste déjà chargée : rien ne pouvait être enregistré. En cas d'échec, elle ne s'ouvre pas et un message le dit.
- **Utilisateurs** : cet écran chargeait toute la liste des partenaires pour faire des liens. Il ne reçoit plus que deux identifiants (`?vue=liens`) : moins de données, et pas de fausse ligne « liste des partenaires ouverte ».
- **Journal** : les nouvelles lignes ont leur libellé français et sont proposées au filtre. Liste, filtres et nombre sont sous « Examiner ».

## 5. Partenaire supprimé (décision 4)

`closePartnerSales` passe avant `audit_logs_pseudonymize`. Changer l'ordre ne suffisait pas : le nettoyage ne connaissait que le numéro et l'e-mail **du compte**, alors que la fiche peut en avoir d'autres. Il couvre maintenant aussi, pour la fiche : numéros et e-mails, nom, adresse, quartier, NINEA et RCCM.

Conséquence : si le nettoyage échoue, les ventes sont déjà fermées mais le compte existe encore. Relancer la suppression la termine.

## 6. Points à connaître, et décisions pour Fallou

1. **Une seule ligne par tranche, celle de la première ouverture.** Si quelqu'un ouvre une liste filtrée (3 résultats), puis toute la liste dans les 10 minutes, le journal ne montre que la première. C'est la règle décidée. Recommandé : la garder ; l'alternative est une ligne par filtre différent.
2. **Aucun écran « fiche client » n'existe.** Une recherche qui ne laisse qu'un compte en tient lieu. La liste des utilisateurs montre déjà nom, numéro et e-mail de chacun : c'est la ligne de la liste qui en garde trace.
3. **La liste des partenaires contient encore NINEA, RCCM et adresse** de chaque fiche. Maintenant que le dossier a sa route, on pourrait les retirer de la liste. Non fait : hors consigne, et un test existant les attend.
4. **Numéros de versement** : un retrait vers un numéro différent de ceux du compte et de la fiche reste au journal après la suppression, dans les lignes d'argent. Non touché : ce sont des preuves de paiement.
5. **Noms très courts** : un nom contenu dans « true », « false » ou « null » (par exemple « Fal ») ne peut pas être effacé du journal par la fonction actuelle, et faisait échouer la suppression. Il est maintenant laissé, avec un avertissement au journal du serveur. Le corriger vraiment demande une migration.
6. **Défaut ancien corrigé : la liste des utilisateurs tombait en erreur quand il y a beaucoup d'administrateurs.** `app/api/admin/users/route.ts` comptait les administrateurs sans adresse vérifiée en écrivant l'identifiant de chacun dans l'adresse de la requête. Vu au run 1269, où 91 suites partagent une base : l'adresse devient trop longue, la route répond 500. La base compte maintenant elle-même. Test : `P`, partie 2 ter (nombre exact).

## 7. Tests

- Nouveaux : `tests/parcours/lb2-traces.test.ts`, `tests/schema/lb2-statique.test.ts`, aide `tests/helpers/journal-refuse.ts`.
- Complété : `tests/parcours/documents-inscription.test.ts` (un test ajouté, aucun changé).
- Aucun test retiré, aucun seuil baissé, aucun budget JS relevé.

## 8. Runs

Runs complets : 1/1. Runs rapides : 2/4.

| Run | Mode | Résultat |
|---|---|---|
| 1269 | rapide 1/4 | Rouge : 88 suites sur 92 ; une seule cause, le défaut ancien du § 6, point 6 |
| 1272 | rapide 2/4 | Vert : 93 suites sur 93, typecheck et lint compris |
| 1274 | complet 1/1 | Vert : 757 suites sur 757, parcours dans le navigateur, écrans aux quatre largeurs, poids des pages |

Mesures mobiles du run 1274 (médianes, seuil 90) : accueil 99, fiche d'un événement 99, Mes billets 97. Réaction au toucher : 88 ms.

## 9. Décisions de Fallou du 23/12/2026

1. **Une ligne par tranche de 10 minutes** : gardé.
2. **Journal en panne, données non servies** : gardé (la sécurité avant tout côté administration).
3. **Notés pour le lot B3**, non faits ici : retirer NINEA, RCCM et adresse de la liste des partenaires (§ 6, point 3) ; effacer aussi un nom très court du journal (§ 6, point 5, demande une migration).

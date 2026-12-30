# Lot P1 — trois défauts de paiement corrigés (D1, D2, D3)

Branche `fix/paiement-p1`, 30/12/2026. Lot d'argent : **contre-vérification obligatoire avant toute fusion**.
Source : [paiement-preparation.md](paiement-preparation.md), sections 4.1, 6.2 et 7.1.

## 1. À regarder en premier (contre-vérification)

1. **`cashout_settle`** (`20270316000001_lp1_versements.sql`) : issue et effets dans une transaction. Vérifier les deux refus
   (`ALREADY_FINAL`, `NOT_SENT`) et qu'aucun champ du prestataire n'est inventé quand il manque.
2. **`cashouts_effects_resume`** (même fichier) : la condition qui choisit les lignes à reprendre. Une condition trop large
   solderait un versement qui ne doit pas l'être. Regarder surtout un remboursement renvoyé après un échec (`refunds.cashout_id`).
3. **`CashoutService.send`** (`lib/payments/cashout.service.ts`) : dès que SamirPay rend un identifiant, la ligne n'est plus jamais
   `INCERTAIN` ; un refus dont l'écriture échoue est marqué `REFUS_A_APPLIQUER`, et l'étape « envois interrompus » de la tâche ne le
   prend pas.
4. **Issue contraire** : un administrateur constate « non versé » pendant que l'envoi aboutit. Rien n'est réécrit, le conflit est
   au journal (`CASHOUT_OUTCOME_CONFLICT`), sans avis envoyé.
5. **Un paiement « à vérifier » ne bouge plus tout seul**, par aucun chemin (webhook, écran, annulation, tâche). C'est voulu, mais
   il n'existe pas encore d'écran pour le clore (§ 7).
6. **Ordre de mise en ligne** : migrations d'abord, code ensuite. Le nouveau code appelle des fonctions qui n'existent pas avant.

## 2. Ce qui a changé, et pourquoi

### D1 — un paiement en erreur ne bloque plus rien

Avant, une erreur sur un seul paiement arrêtait toute la tâche ; les paiements suivants, les succès tardifs, les versements et les
alertes attendaient, et le même paiement repassait en tête cinq minutes plus tard.

- **Chaque paiement est traité à part** : l'erreur est journalisée, comptée (`pending_error`, `late_error`), puis le suivant passe.
- **Chaque étape tourne dans son propre bloc.** Si une étape entière tombe en panne, les autres tournent et la tâche répond 500 avec
  son nom (`failed_steps`). Un paiement isolé en erreur laisse la réponse à 200.
- **Le passage s'arrête avant 45 s** (`lib/payments/pass-budget.ts`). Rien n'est coupé en plein travail : une opération ne démarre que
  si sa durée maximale tient dans le temps restant. Une lecture est limitée à 4 s pendant la tâche ; un envoi d'argent garde son délai
  entier. Le reste part au passage suivant (`payments_deferred`, `cashouts_deferred`, `steps_deferred`).
- **Attente croissante** : 4, 9, 19, puis 29 minutes (5, 10, 20, 30 moins une minute, car la tâche passe toutes les 5 minutes). La
  file se range aussi par dernière tentative la plus ancienne.
- **Alerte après 3 échecs de suite** (`ADMIN_PAYMENTS_STUCK` : cloche, notification, email, droit `refunds.manage`). Un seul avis pour
  tous les paiements du passage : une panne de SamirPay en touche beaucoup à la fois. Un statut illisible compte comme un échec.

### D2 — un versement ne reste jamais à moitié fait

**Choix : une seule transaction**, par une fonction nouvelle, `cashout_settle`, qui écrit l'issue puis appelle `cashout_finalize`
**sans la modifier**. C'est la première solution demandée, et elle ne redéfinit aucune fonction d'argent. Si un effet échoue, l'issue
n'est pas écrite non plus.

Une reprise reste nécessaire pour deux cas, `cashouts_effects_resume`, à chaque passage de la tâche :

- les versements laissés à moitié faits **avant** ce lot ;
- un refus de SamirPay dont l'écriture a échoué.

| Moment de la panne | Avant | Maintenant |
|---|---|---|
| Envoi réussi, écriture en échec | à moitié fait, ou `INCERTAIN` | `ENVOYE` avec l'identifiant, soldé au passage suivant |
| Envoi refusé, écriture en échec | partenaire jamais recrédité | marqué `REFUS_A_APPLIQUER`, soldé et recrédité au passage suivant |
| Statut relu plus tard, écriture en échec | à moitié fait | reste `ENVOYE`, relu |
| Serveur arrêté pendant l'envoi | `INCERTAIN` | `INCERTAIN` (inchangé : l'issue est vraiment inconnue) |

Pas de double effet : un remboursement déjà clos et un retrait déjà clos sont ignorés, et le crédit du partenaire est unique
(`RETRAIT-ANN-<retrait>`). Une reprise qui échoue garde l'état de la ligne et prévient les administrateurs une fois.

### D3 — argent encaissé, achat non confirmable

- Le paiement passe **« à vérifier »** (`payment_review_mark`), avec un avis `ADMIN_PAYMENT_TO_REVIEW` et une ligne du journal
  `PAYMENT_TO_REVIEW`, le tout dans la même transaction, une seule fois.
- **Rien n'est livré, rien n'est remboursé.** Le paiement n'est plus ni expiré, ni annulé automatiquement.
- **Écran du client** : « Paiement reçu, en cours de vérification. Nous vous contactons rapidement. », sans annulation ni nouvel essai,
  avec un bouton « Contacter le support ».
- **Administration** : ces paiements, et ceux en échec trois fois ou plus, apparaissent dans « Versements à reprendre », là où mènent les
  avis.

Le statut du paiement en base ne change pas. « À vérifier » vit dans une table à part, `payment_watch`, car un client peut lire ses
propres paiements avec sa session.

## 3. Migrations

| Fichier | Contenu |
|---|---|
| `20270316000001_lp1_versements.sql` | `cashout_settle`, `cashouts_effects_resume` |
| `20270316000002_lp1_suivi_paiements.sql` | table `payment_watch`, deux types d'avis, `payments_reconcile_due`, `payment_reconcile_failed`, `payment_reconcile_ok`, `payments_reconcile_alert`, `payment_review_mark` |

Non appliquées : aucun `db push` lancé. Après application, exécuter
`supabase/hotfix/2026-12-30-paiement-p1/03-verification.sql`. Le point 5 (versements à moitié faits) peut dire ÉCHEC tant que le nouveau
code n'a pas tourné ; tous les autres doivent dire OK tout de suite.

**Manifeste** : `CLAUDE.md` § 4 demande d'ajouter les fichiers dans le commit de fusion, jamais avant. Lignes à recopier à ce moment-là :

```
    '20270316000001_lp1_versements.sql': '87c3770e611a6f284230772108c4a925b0a26c52f7fb5e26480bbec911e9caaa',
    '20270316000002_lp1_suivi_paiements.sql': 'ea9b83d49d74650d8a2fc2ae4a58a5a5d209979c122f82f76ee85c9458662e4d',
```

## 4. Registres

- `ecritures-argent.ts` : `cashout_settle` et `cashouts_effects_resume`, table `cashouts`, fichier `20270316000001_lp1_versements.sql`.
- `APPELS_ECRIVAINS` : `cashout_settle` appelle `cashout_finalize` ; `cashouts_effects_resume` appelle `cashout_settle` (même fichier).
- `TABLES_CLASSEES` : `payment_watch`, non argent (aucun montant), fichier `20270316000002_lp1_suivi_paiements.sql`.
- `REDEFINITIONS_ARGENT` et `DDL_ARGENT` : **rien à inscrire**. Aucune fonction existante n'est redéfinie, aucune table d'argent n'est
  modifiée.
- Écritures TypeScript : inventaire inchangé.

## 5. Tests

| Suite | Ce qu'elle prouve |
|---|---|
| `tests/parcours/lp1-rapprochement.test.ts` | D1 : isolement, ordre, attente, alerte au 3e échec, étape en panne, passage sous 45 s avec un SamirPay lent |
| `tests/parcours/lp1-versements.test.ts` | D2 : tout ou rien, coupure d'un remboursement versé et d'un retrait refusé, refus direct, sans double effet ni second envoi |
| `tests/parcours/lp1-a-verifier.test.ts` | D3 : à vérifier, avis unique, rien livré, écran et annulation |
| `tests/schema/lp1-statique.test.ts` | durée d'un passage, texte exact de l'écran |
| `tests/schema/migration-lp1-rejouable.test.ts` | rejeu, droits, script de vérification |
| `e2e/lp1-a-verifier.responsive.spec.ts` | l'écran dans un vrai navigateur, à 320 et 390 px |

Suites existantes complétées, aucun contrôle retiré : `notif-modeles`, `notif-outbox` et `f5-liens-avis` reçoivent les deux types d'avis.
`docs/recette-billetterie.md` cite une ligne de `notif-modeles` qui s'est décalée : 647 devient 652.

## 6. Exécutions

**Runs complets : 2/4.** Deux runs rapides en plus.

| Run | Type | Commit | Résultat |
|---|---|---|---|
| 1289 | rapide, 174 suites | `a6a73c1a16` | rouge : 2 suites (droit d'écriture oublié sur `payment_watch`, titres d'avis mal recopiés dans un test), corrigées |
| 1290 | complet | `ee1a0278d1` | rouge : 3 suites statiques (messages SQL avec un nom de fonction, filtre interpolé, ligne citée par la recette), corrigées ; et le test intermittent du § 7, point 6 |
| 1291 | rapide, 13 suites | `50dba741b9` | vert |
| 1292 | **complet** | `fbc880c761` | **vert** |

Sortie du run 1292 :

```
job_status=success   build=success   js_budget=success   e2e=success
responsive=success   perf_mobile=success   controle_lots=ok
TOTAL : 768 suite(s) — 768 réussie(s), 0 en échec, 0 expirée(s)
[JS-BUDGET] toutes les routes budgétées sont dans leur budget.
VERDICT : OK — tous les seuils sont tenus
```

`main` était à `96b6318498` (lot du logo compris, branche rebasée dessus). Seul ce rapport a changé après le run 1292.

Rien n'a été lancé en local contre une base : Docker n'y tourne pas. Aucun appel au vrai SamirPay : les pannes sont simulées avec le faux
service des tests.

## 7. Ce qui reste ouvert

1. **Clore un paiement « à vérifier »** : aucun écran ne permet de rembourser ou de livrer. Il faut passer par la base. À prévoir en P2.
2. **« Mes paiements »** du client affiche encore « En attente » pour ces paiements ; seul l'écran de suivi porte le nouveau texte.
3. **Accueil de l'administration** : le total « Argent qui attend » ne compte pas ces paiements.
4. **45 s** : la limite suppose que la base répond. Une requête qui reste bloquée n'est pas interrompue par la tâche ; l'hébergeur coupe
   à 60 s (`maxDuration`).
5. **Conflit d'issue** (§ 1, point 4) : au journal seulement, sans avis.
6. **Test intermittent d'un autre lot**, laissé tel quel : `e2e/lot12b.responsive.spec.ts:367` vérifie que le code à 4 chiffres n'est
   pas dans l'adresse, qui contient aussi l'identifiant de la commande. Il échoue quand le hasard y met les mêmes chiffres (run 1290 :
   code 4650, commande `c974650e-…`).
7. **Un achat valide dont la confirmation plante à chaque fois** relève de D1, pas de D3 : l'avis part après 3 échecs, et l'écran du
   client reste « en attente ».

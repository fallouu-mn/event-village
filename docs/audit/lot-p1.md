# Lot P1 — trois défauts de paiement corrigés (D1, D2, D3)

Branche `fix/paiement-p1`, 30/12/2026. Lot d'argent. Source : [paiement-preparation.md](paiement-preparation.md), sections 4.1, 6.2
et 7.1. Contre-vérifié ([cv-lot-p1.md](cv-lot-p1.md), « fusionnable après corrections ») ; B-1, I-1, I-2, I-3, M-1 et M-7 sont corrigés
dans les mêmes fichiers (§ 2 bis). **État : fusionné, migrations appliquées sur dev le 30/12/2026** (main `51662b547f`). Suite : [lot-p1bis.md](lot-p1bis.md).

## 1. À regarder en premier (contre-vérification)

1. **`cashout_settle`** (`20270316000001_lp1_versements.sql`) : issue et effets dans une transaction. Vérifier les trois refus
   (`STALE_ATTEMPT`, `ALREADY_FINAL`, `NOT_SENT`), la comparaison de l'envoi sous verrou (`p_attempt`), et qu'aucun champ du prestataire
   n'est inventé quand il manque.
2. **`cashouts_effects_resume`** (même fichier) : la condition qui choisit les lignes à reprendre. Une condition trop large
   solderait un versement qui ne doit pas l'être. Regarder surtout un remboursement renvoyé après un échec (`refunds.cashout_id`).
3. **`CashoutService.send`** (`lib/payments/cashout.service.ts`) : dès que SamirPay rend un identifiant, il est écrit avec l'issue, sinon
   par `recordSent`, en trois essais, le dernier réduit au statut et à l'identifiant. **Si la base refuse aussi ces trois essais, la ligne
   reste réservée sans identifiant et passe `INCERTAIN` après 5 minutes** : l'identifiant est alors au journal d'erreurs, dans l'erreur
   levée, et dans le message de l'administrateur s'il a cliqué « Renvoyer ». Un refus dont l'écriture échoue est marqué
   `REFUS_A_APPLIQUER`, et l'étape « envois interrompus » de la tâche ne le prend pas.
4. **`cashout_second_transaction`** (même fichier) : quand dire que SamirPay a envoyé deux fois. Rien n'est signalé si l'identifiant ou la
   référence reçue est celle que la ligne connaît déjà, y compris celle saisie en marquant « versé ».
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
  tous les paiements : une panne de SamirPay en touche beaucoup à la fois. **Au plus un avis par heure** ; les paiements qui atteignent
  3 échecs entre-temps sont groupés dans l'avis suivant. Un statut illisible compte comme un échec.

### D2 — un versement ne reste jamais à moitié fait

**Choix : une seule transaction**, par une fonction nouvelle, `cashout_settle`, qui écrit l'issue puis appelle `cashout_finalize`
**sans la modifier**. C'est la première solution demandée, et elle ne redéfinit aucune fonction d'argent. Si un effet échoue, l'issue
n'est pas écrite non plus.

Une reprise reste nécessaire pour deux cas, `cashouts_effects_resume`, à chaque passage de la tâche :

- les versements laissés à moitié faits **avant** ce lot ;
- un refus de SamirPay dont l'écriture a échoué.

| Moment de la panne | Avant | Maintenant |
|---|---|---|
| Envoi réussi, écriture de l'issue en échec | à moitié fait, ou `INCERTAIN` | `ENVOYE` avec l'identifiant (trois essais), soldé au passage suivant |
| Envoi réussi ou « en attente », et les trois essais en échec aussi | `INCERTAIN`, identifiant perdu | `INCERTAIN` après 5 minutes ; identifiant au journal et dans l'erreur, à régler à la main |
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

## 2 bis. Corrections après la contre-vérification

| Constat | Correction | Test |
|---|---|---|
| **B-1** issue d'un ancien envoi écrite sur le nouveau | `cashout_settle` reçoit l'envoi concerné, obligatoire : identifiant SamirPay quand la tâche relit, heure de réservation quand l'envoi répond. Comparé sous verrou ; sinon `STALE_ATTEMPT`, rien n'est écrit. La tâche le compte à part (`cashouts_confirm_stale`). | `lp1-cv` : retrait et remboursement renvoyés pendant la lecture ; aucun crédit, nouvel envoi intact |
| **I-1** une alerte à chaque passage | Au plus un avis par heure (`payment_watch.last_alerted_at`, que la guérison d'un paiement n'efface pas) ; les suivants sont groupés. | `lp1-rapprochement` 2 ter |
| **I-2** identifiant perdu | `recordSent` : trois essais, puis identifiant au journal et dans l'erreur. « Renvoyer » ne dit plus « il repartira automatiquement » que si c'est vrai ; sinon `CASHOUT_SENT_NOT_RECORDED` (avec l'identifiant) ou `CASHOUT_SEND_UNKNOWN`. | `lp1-cv` : deux, puis trois écritures en panne ; frais négatifs |
| **I-3** transaction perdue, ou issue effacée | Toute écriture qui suit un envoi exige que la ligne soit encore `A_ENVOYER` et sur cet envoi. Transaction inconnue d'une ligne close : `CASHOUT_OUTCOME_CONFLICT` au journal et avis `ADMIN_CASHOUT_SECOND_TRANSACTION`. | `lp1-cv` : marqué versé pendant l'envoi, cinq réponses de SamirPay |
| **M-1** reprise arrêtée par un avis en échec | Second bloc protégé autour du signalement. | `lp1-versements` 4 c |
| **M-7** test qui annonçait plus qu'il ne prouvait | Effets cassés sur une seule ligne ; l'autre est vérifiée. | `lp1-versements` 4 b |

Deux choix à relire :

- **L'ancien envoi finit par réussir après un « Renvoyer ».** SamirPay se contredit et l'argent est parti deux fois. Le nouvel envoi
  n'est pas touché, mais la transaction est signalée comme en I-3. Un ancien envoi échoué, lui, ne laisse qu'une ligne au journal du
  serveur : ni échec, ni alerte.
- **L'avis de seconde transaction** mène à « Versements à reprendre », où un versement clos n'apparaît pas. L'identifiant
  est au journal d'audit, réservé aux super-administrateurs ; l'avis le dit. Une règle du dépôt (`design1b-mots`) interdit un
  identifiant dans un avis. Le message affiché après un « Renvoyer » non enregistré, lui, le montre : c'est ce qu'il faut recopier pour
  marquer le versement versé.

## 3. Migrations

| Fichier | Contenu |
|---|---|
| `20270316000001_lp1_versements.sql` | un type d'avis, `cashout_second_transaction`, `cashout_settle`, `cashouts_effects_resume` |
| `20270316000002_lp1_suivi_paiements.sql` | table `payment_watch`, deux types d'avis, `payments_reconcile_due`, `payment_reconcile_failed`, `payment_reconcile_ok`, `payments_reconcile_alert`, `payment_review_mark` |

Non appliquées : aucun `db push` lancé. Après application, exécuter
`supabase/hotfix/2026-12-30-paiement-p1/03-verification.sql`. Le point 5 (versements à moitié faits) peut dire ÉCHEC tant que le nouveau
code n'a pas tourné ; tous les autres doivent dire OK tout de suite.

**Manifeste** (empreintes recalculées après les corrections) : `CLAUDE.md` § 4 demande d'ajouter les fichiers dans le commit de fusion, jamais avant. Lignes à recopier à ce moment-là :

```
    '20270316000001_lp1_versements.sql': '0b8ed70d027a761703368f169e7808c742b351ae94f12c8051e2fe2ebcc54d0f',
    '20270316000002_lp1_suivi_paiements.sql': '0e251880c28c1af6e5d32f7269170962c8b7b43520f901fad5f0db76d4c1c3a3',
```

## 4. Registres

- `ecritures-argent.ts` : `cashout_settle` et `cashouts_effects_resume`, table `cashouts`, fichier `20270316000001_lp1_versements.sql`.
- `APPELS_ECRIVAINS` : `cashout_settle` appelle `cashout_finalize` ; `cashouts_effects_resume` appelle `cashout_settle` (même fichier).
- `TABLES_CLASSEES` : `payment_watch`, non argent (aucun montant), fichier `20270316000002_lp1_suivi_paiements.sql`.
- `REDEFINITIONS_ARGENT` et `DDL_ARGENT` : **rien à inscrire**. Aucune fonction existante n'est redéfinie, aucune table d'argent n'est
  modifiée.
- `cashout_second_transaction` : rien à inscrire. Elle lit et verrouille le versement, puis n'écrit que le journal et un avis.
- Écritures TypeScript : inventaire inchangé.

## 5. Tests

| Suite | Ce qu'elle prouve |
|---|---|
| `tests/parcours/lp1-rapprochement.test.ts` | D1 : isolement, ordre, attente, alerte au 3e échec, étape en panne, passage sous 45 s avec un SamirPay lent |
| `tests/parcours/lp1-versements.test.ts` | D2 : tout ou rien, coupure d'un remboursement versé et d'un retrait refusé, refus direct, sans double effet ni second envoi |
| `tests/parcours/lp1-cv.test.ts` | contre-vérification : B-1, I-2, I-3 (renvoi pendant la lecture, base en panne après l'envoi, versement clos pendant l'envoi) |
| `tests/parcours/lp1-a-verifier.test.ts` | D3 : à vérifier, avis unique, rien livré, écran et annulation |
| `tests/schema/lp1-statique.test.ts` | durée d'un passage, texte exact de l'écran |
| `tests/schema/migration-lp1-rejouable.test.ts` | rejeu, droits, script de vérification |
| `e2e/lp1-a-verifier.responsive.spec.ts` | l'écran dans un vrai navigateur, à 320 et 390 px |

Suites existantes complétées, aucun contrôle retiré : `notif-modeles`, `notif-outbox` et `f5-liens-avis` reçoivent les trois types d'avis.
`docs/recette-billetterie.md` cite une ligne de `notif-modeles` qui s'est décalée : 647 devient 653.

## 6. Exécutions

**Runs complets : 3/4.** Quatre runs rapides en plus.

| Run | Type | Commit | Résultat |
|---|---|---|---|
| 1289 | rapide, 174 suites | `a6a73c1a16` | rouge : 2 suites (droit d'écriture oublié sur `payment_watch`, titres d'avis mal recopiés dans un test), corrigées |
| 1290 | complet | `ee1a0278d1` | rouge : 3 suites statiques (messages SQL avec un nom de fonction, filtre interpolé, ligne citée par la recette), corrigées ; et le test intermittent du § 7, point 5 |
| 1291 | rapide, 13 suites | `50dba741b9` | vert |
| 1292 | **complet** | `fbc880c761` | **vert**, avant la contre-vérification |
| 1293 | rapide, 180 suites | `b5c792740d` | rouge : 2 suites (identifiant technique dans un avis, interdit ; liste attendue du script de vérification à compléter), corrigées |
| 1294 | rapide, 17 suites | `032fb80a83` | vert |
| 1295 | **complet** | `654b3cdc58` | **vert** |

Sortie du run 1295 :

```
job_status=success   build=success   js_budget=success   e2e=success
responsive=success   perf_mobile=success   controle_lots=ok
TOTAL : 769 suite(s) — 769 réussie(s), 0 en échec, 0 expirée(s)
[JS-BUDGET] toutes les routes budgétées sont dans leur budget.
VERDICT : OK — tous les seuils sont tenus
```

`main` était à `96b6318498` (lot du logo compris, branche rebasée dessus). Seul ce rapport a changé après le run 1295.

Rien n'a été lancé en local contre une base : Docker n'y tourne pas. Aucun appel au vrai SamirPay : les pannes sont simulées avec le faux
service des tests.

## 7. Ce qui reste ouvert

1. **Clore un paiement « à vérifier »** : aucun écran ne permet de rembourser ou de livrer. Il faut passer par la base. À prévoir en P2.
2. **« Mes paiements »** du client affiche encore « En attente » pour ces paiements ; seul l'écran de suivi porte le nouveau texte.
3. **Accueil de l'administration** : le total « Argent qui attend » ne compte pas ces paiements.
4. **45 s** : la limite suppose que la base répond. Une requête qui reste bloquée n'est pas interrompue par la tâche ; l'hébergeur coupe
   à 60 s (`maxDuration`).
5. **Test intermittent d'un autre lot**, laissé tel quel : `e2e/lot12b.responsive.spec.ts:367` vérifie que le code à 4 chiffres n'est
   pas dans l'adresse, qui contient aussi l'identifiant de la commande. Il échoue quand le hasard y met les mêmes chiffres (run 1290 :
   code 4650, commande `c974650e-…`).
6. **Un achat valide dont la confirmation plante à chaque fois** relève de D1, pas de D3 : l'avis part après 3 échecs, et l'écran du
   client reste « en attente ».

## 8. Pour P2

Constats de la contre-vérification laissés tels quels, sur décision de Fallou :

- **M-2. Avis sans ligne à ouvrir** : une reprise en échec prévient les administrateurs, mais la liste ne montre ni un `CONFIRME` ni un
  retrait `ECHOUE`, et un refus à appliquer seulement après 30 minutes. L'avis de seconde transaction est dans le même cas.
- **M-3. `INCERTAIN` avec identifiant** (laissé par l'ancien code) : ni la tâche, ni la reprise, ni le script ne le comptent. « Renvoyer »
  le règle sans risque, car il relit SamirPay.
- **M-4. Issue contraire** (`ALREADY_FINAL`) : au journal seulement, sans avis.
- **M-5. Paiement « à vérifier » encore annulable** si l'annulation du client et le webhook se croisent : relire `isUnderReview` juste avant
  de libérer.
- **M-6. `SAMIRPAY_TIMEOUT_MS` sans plafond** : au-delà de 39 s, plus aucun versement n'est repris et la tâche répond 200.
- **M-8. Aucun test de simultanéité** entre deux reprises.
- **Deux administrateurs qui cliquent « Renvoyer » ensemble** : le statut lu pour un premier envoi peut être appliqué au second.
  `cashout_admin_decide` devrait recevoir l'identifiant que le serveur a relu.

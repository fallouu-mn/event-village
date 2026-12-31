# Lot P1-bis — les points d'argent laissés par P1

Branche `fix/paiement-p1bis`, 30/12/2026, partie de `main` `51662b547f`. Lot d'argent : contre-vérification obligatoire. Source :
[cv-lot-p1.md](cv-lot-p1.md) (M-2 à M-8, R-1 à R-4, « Hors lot ») et [lot-p1.md](lot-p1.md) § 7 et § 8.
**Non fusionné, aucune migration appliquée.** Contre-vérifié ([cv-lot-p1bis.md](cv-lot-p1bis.md) : fusionnable après corrections), puis
corrigé dans les mêmes fichiers : § 2 bis. Ces corrections ont été relues (« fusionnable »), et les points R-1, m-2 et m-3 de la relecture sont
corrigés à leur tour, sur place : § 2 ter.

## 1. À regarder en premier (contre-vérification)

0. **Nouveau depuis la relecture, relu par personne d'autre** (§ 2 ter) : `private.cashout_transaction_taken` (à qui est une transaction), son
   emploi dans `cashout_admin_decide`, `cashout_alert_clear` et `cashouts_known_transactions`, et l'ordre des verrous de
   `private.payment_review_restore_items`.
1. **`payment_review_close`** (`20270317000002_lp1bis_paiements.sql`) : fait sortir de l'argent, comme `cashout_admin_repay`. Vérifier
   que « Livrer » annule tout ce qui a été écrit quand l'achat n'est pas livré, que « Rembourser » ne peut pas partir deux fois, et
   qu'elle refuse sans statut `SUCCESS` relu chez SamirPay pour **cette** transaction.
2. **`private.payment_review_restore_items`** (même fichier) : quand les réservations d'un paiement de billets n'existent plus, elles
   sont refaites depuis le panier gardé sur le paiement. Refusé si le total ne retombe pas exactement sur les montants payés.
   C'est le code le plus nouveau du lot.
3. **`cashout_admin_decide`** (`20270317000001_lp1bis_versements.sql`) : place du refus `STALE_ATTEMPT`, sous verrou, après
   `ALREADY_FINAL` et avant toute écriture. Il compare le nombre d'envois (`attempt_count`) et l'identifiant SamirPay relu.
4. **`trg_cashouts_second_transaction_guard`** (même fichier) : déclencheur posé sur `cashouts`, table d'argent. Il ne doit toucher que
   `blocked_reason`. Vérifier qu'aucun chemin autre que `cashout_admin_decide` ne pose le réglage `event_village.cashout_decision`.
5. **`payment_release`** (`20270317000002_lp1bis_paiements.sql`) : le contrôle « à vérifier » est lu **après** le verrou du paiement, le
   même que prend `payment_review_mark`.
6. **`finance_admin_waiting`** (même fichier) : un paiement ou un versement ne doit être compté qu'une fois.
7. **Ordre de mise en ligne** (§ 7), et la fenêtre entre les migrations et le code.

## 2. Ce qui a changé

| Point | Avant | Maintenant |
|---|---|---|
| **R-4** seconde transaction, versement pas encore parti | l'avis partait, le versement aussi | ligne bloquée aussitôt (`SECONDE_TRANSACTION`) ; un déclencheur empêche tout autre code de lever ce motif |
| **Double « Renvoyer »** | le statut lu pour le premier envoi pouvait servir au second | la décision porte sur l'envoi relu ; sinon refus, rien n'est écrit |
| **M-4** issue contraire, **R-3** marqué versé puis aucune réponse | journal seulement | avis aux administrateurs, une fois par cause et par transaction (`cashout_alerts`) |
| **M-5** paiement « à vérifier » annulable | possible si l'annulation croisait le webhook | refusé par la base, sous verrou, pour les trois statuts |
| **M-6** délai SamirPay sans plafond | au-delà de 39 s, plus aucun versement ne partait | 15 000 ms au plus, refusé au démarrage ; alerte après 3 passages incomplets de suite |
| **M-2** avis sans ligne | reprise en échec, issue contraire et seconde transaction absentes de la liste | chaque avis a sa ligne ; un client payé, ou peut-être payé, ne lit plus « retardé » |
| **M-3** `INCERTAIN` avec identifiant | relu par personne | relu par la tâche, à tour de rôle avec les `ENVOYE` ; « réussi » le solde, « échoué » attend une décision humaine |
| **R-1** « Constater non versé » | un clic, un motif, une référence | avertissement, journal du serveur à vérifier, « NON PARTI » à retaper ; interdit si une transaction est connue |
| **R-2** référence `TX…` | pas de test, l'avis ne parlait que de l'identifiant | test avec référence ; l'avis dit de comparer l'identifiant **et** la référence |
| **Clore un paiement « à vérifier »** | aucun écran | « Livrer l'achat » ou « Rembourser », super-administrateur, mot de passe récent, note, journal |
| **Affichage** | « En attente » au client ; absent de l'accueil de l'administration | « Paiement reçu, en cours de vérification » ; compté dans « Argent qui attend » |

### Pourquoi 15 000 ms

Au pire des lectures lentes, la relecture des versements démarre une dernière fois à 17 s et dure 6 s. Un envoi demande ensuite 4 s
(solde), son délai entier, et 2 s d'écritures : à 15 s, il finit à 44 s, sous la limite de 45 s. Au-delà de 16 s, ce ne serait plus vrai.
15 s est aussi la valeur par défaut : rien ne change pour une installation qui ne règle pas cette variable.

### L'écran

Les décisions nouvelles sont dans « Versements à reprendre » (`/admin/finance`), pas dans un écran à part : c'est là que mènent les
avis, et les paiements à vérifier y étaient déjà. Un administrateur voit la ligne d'un paiement à vérifier, sans les boutons.

**Un bouton ajouté, non demandé mot pour mot : « Marquer vérifié ».** Une ligne « issue contraire » ou « seconde transaction » sur un
versement déjà clos ne sortirait sinon jamais de la liste. Il demande une note, écrit au journal, et ne bouge aucun argent. Sur un versement
marqué versé, il exige « réussi » chez SamirPay (I-1).

### Choix à connaître

- **« Livrer » un achat devenu impossible** (événement annulé, plus de place) ne rembourse pas tout seul : rien n'est écrit, l'écran dit
  pourquoi, et le super-administrateur choisit « Rembourser ».
- **« Rembourser »** : si l'envoi n'aboutit pas tout de suite, la décision est gardée et le versement suit le chemin ordinaire.
- Pour une salle, une table ou une commande, le client reçoit l'avis du versement, mais pas d'avis au moment de la décision.
- **« Marquer versé »** un versement incertain avec la référence de son alerte ne ferme pas l'alerte : il reste « Marquer vérifié ».

## 2 bis. Corrections de la contre-vérification

Décision de Fallou : versement `INCERTAIN` dit « échoué » = décision humaine. Rien n'est recrédité automatiquement.

| Constat | Maintenant | Test qui échoue sans la correction |
|---|---|---|
| **B-1, points 1 et 2** | la tâche solde un `INCERTAIN` réussi ; dit « échoué », elle garde la réponse sur la ligne (« SamirPay dit « échoué » ») et ne rend rien | `lp1bis-versements` 4, `lp1bis-cv` B-1 |
| **B-1, point 3** | « Renvoyer » relit **toutes** les transactions connues du versement, même remplacées : une réussie le confirme sans renvoi, une en cours ou illisible refuse. Retrait déjà rendu et maintenant « réussi » : refus et avis | `lp1bis-cv` B-1 |
| **B-1, point 4** | les deux scénarios rejoués, « réussi » après « échoué » compris | mêmes suites |
| **M-6** | la règle x3 est identique à celle de `main` ; son essai exige que « échoué » sans constat soit détecté | `lot9ter-invariant` |
| **I-1** | « Marquer vérifié » sur un `CONFIRME` : refusé sans « réussi » relu pour une transaction de ce versement ; la ligne reste. « Remettre à payer » : super-administrateur, mot de passe récent, référence du support | `lp1bis-cv` I-1, e2e |
| **I-2** | nouvel envoi en échec alors qu'une seconde transaction est signalée : rien n'est rendu, ligne bloquée sur la transaction payée. L'alerte ne se ferme pas tant que l'envoi en vol n'a pas son issue | `lp1bis-cv` I-2 |
| **M-1** | une cause ou une transaction nouvelle rouvre une alerte et un avis ; la plus grave passe devant | `lp1bis-cv` M-1 |
| **M-2** | le script compare l'empreinte du texte des 20 fonctions, leurs droits (internes comprises) et la définition du déclencheur | `migration-lp1bis-rejouable` : les six défauts de la contre-vérification, et quatre de plus |
| **M-3** | « déjà remboursé, ou en cours de remboursement : relisez la liste » | `lp1bis-paiements` 2 |
| **M-4** | la fenêtre « Rembourser » dit que SamirPay ne donne pas le montant reçu | `lp1bis-statique`, e2e |
| **M-7** | `payment_review_close` verrouille le paiement avant le suivi, comme `payment_review_mark` | `lp1bis-paiements` 2 |

**Constaté, pas supposé** : les nouvelles suites ont été lancées sur le code d'avant correction (`f3c4716d87`). Les 15 essais de `lp1bis-cv`
y échouent, comme les essais modifiés de `lp1bis-versements`, `lp1bis-paiements`, `lot9ter-invariant` et `migration-lp1bis-rejouable`.

**Choix à connaître sur ces corrections**

- **« Remettre à payer » exige toujours la référence du support SamirPay** : c'est la seule preuve quand aucune transaction n'est connue.
- Le grand livre ne bouge pas : la vente a été reprise, ou le retrait débité, à la demande et non au versement. Des **frais SamirPay déjà imputés**
  au partenaire (annulation décidée par lui) restent, et ne sont pas comptés deux fois. Si le second envoi coûte un autre montant, l'écart n'est
  pas corrigé tout seul.
- Défaire un billet « remboursé » remet son paiement à « réussi », ce qui réveille les déclencheurs de vente et de parrainage. Ils n'écrivent rien pour un
  paiement déjà compté. Si l'un d'eux écrivait quand même au grand livre (parrainage créé après l'achat), toute la remise à payer est annulée.
- Le client a déjà reçu « Remboursement versé » : il ne le reçoit pas une seconde fois après la remise à payer.
- **Inchangé, comme dans `main`** : un retrait `ENVOYE` (pas `INCERTAIN`) dit « échoué » est encore rendu tout seul. La décision ne le couvre pas ;
  s'il redevient « réussi », rien ne repart, mais personne ne le relit.

## 2 ter. Corrections de la relecture

| Constat | Maintenant | Test qui échoue sans la correction |
|---|---|---|
| **R-1, point 1** | « Marquer vérifié » essaie « appartient à un autre » pour **toute** transaction qui sert de preuve, connue ou non. Exception : celles que SamirPay a données pour ce versement | `lp1bis-cv` R-1 |
| **R-1, point 2** | les identifiants gardés au journal seul (envoi remplacé) et ceux déjà acceptés par un « Marquer vérifié » ou un « Marquer versé » comptent. Une transaction ne prouve qu'un versement | `lp1bis-cv` R-1 |
| **R-1, point 3** | une référence saisie qui appartient à un autre versement ou à un paiement n'est plus une transaction connue : « Remettre à payer » n'en tient pas compte, « Renvoyer » non plus | `lp1bis-cv` R-1 |
| **R-1, point 4** | l'identifiant d'un autre est refusé dès « Marquer versé » (`TRANSACTION_TAKEN`), rien n'est écrit. Même identifiant saisi pour deux versements au même instant : le second attend, puis est refusé | `lp1bis-cv` R-1 : les quatre étapes, pour un remboursement et pour un retrait |
| **m-2** | « Renvoyer » refuse (503) si l'envoi en cours est illisible, même quand une autre transaction a réussi ; la ligne ne change pas | `lp1bis-cv` m-2 |
| **m-3** | l'événement puis le paiement sont verrouillés avant de refaire les réservations ; le second « Livrer » reçoit `NOT_UNDER_REVIEW` | `lp1bis-paiements` m-3 |

**Constaté** : ces 7 essais échouent sur le code d'avant (`27da591b9d`). Les trois contrôles de R-1, retirés un par un, font chacun échouer la suite.

**À qui est une transaction** : à celui pour qui SamirPay l'a donnée ; à défaut, au premier pour qui une personne l'a saisie.

**Choix à connaître**

- La règle porte sur les identifiants complets. Une référence courte `TX…` recopiée d'un autre versement reste acceptée par « Marquer versé » :
  elle ne sert jamais de preuve ensuite, la ligne reste donc à traiter si SamirPay dit « échoué ».
- Un versement réglé depuis le tableau de bord, dont l'identifiant a d'abord été saisi par erreur pour un autre, se marque versé avec sa
  référence courte.

## 3. Migrations

| Fichier | Contenu |
|---|---|
| `20270317000001_lp1bis_versements.sql` | table `cashout_alerts`, un type d'avis, garde du blocage, `cashout_second_transaction`, `cashout_unanswered`, `cashout_settle`, `cashouts_effects_resume`, `notif_cashouts_notify`, `cashouts_to_check`, `private.cashout_transaction_taken`, `cashouts_known_transactions`, `cashout_alert_clear`, `cashout_admin_decide`, `cashout_admin_not_sent`, `cashout_admin_repay` |
| `20270317000002_lp1bis_paiements.sql` | un type d'avis, `payment_release`, quatre colonnes de `payment_watch`, `payment_review_close`, `finance_admin_waiting`, table `task_watch`, `task_deferred_record` |

Aucun `db push` lancé. Après application, exécuter `supabase/hotfix/2026-12-30-paiement-p1bis/03-verification.sql` : toutes les lignes
doivent dire OK. Il compare le texte entier des fonctions : si un lot suivant en redéfinit une, il ne sert plus. Le point 6 ne fait qu'informer : il compte les versements incertains avec identifiant et les paiements à vérifier.

**Manifeste** : à compléter dans le commit de fusion, jamais avant (`CLAUDE.md` § 4). Lignes à recopier :

```
    // Lot P1-bis (points d'argent laissés par P1)
    '20270317000001_lp1bis_versements.sql': 'e182cc3f985fbb3269b6cf6e5e936393c0a278541fc02eb69cf6a11b1bcf5161',
    '20270317000002_lp1bis_paiements.sql': '06b482889d57d798e2d87253366159a89f4eaa0b35ff26f91c28ce3e9c990bbe',
```

## 4. Registres

**`REDEFINITIONS_ARGENT`** : une seule redéfinition de chaque fonction dans le lot.

| Fonction | Fichier | Ce qui change |
|---|---|---|
| `cashout_second_transaction` | `20270317000001_lp1bis_versements.sql` | alerte gardée, versement à envoyer bloqué, avis qui dit s'il l'est |
| `cashout_settle` | même fichier | une issue contraire prévient les administrateurs ; « échoué » ne solde ni un incertain (B-1), ni un envoi dont une autre transaction est réussie (I-2) |
| `cashouts_effects_resume` | même fichier | avis propre à la reprise, à la place du drapeau de retard |
| `cashout_admin_decide` | même fichier | refus `STALE_ATTEMPT`, déblocage annoncé au déclencheur, alertes closes ; confirmation sans renvoi par une transaction réussie, refus `ALREADY_PAID_BACK` (B-1) ; « Marquer versé » refuse l'identifiant d'un autre versement (R-1) |
| `cashout_admin_not_sent` | même fichier | refus si une alerte connaît une transaction |
| `payment_release` | `20270317000002_lp1bis_paiements.sql` | refus `UNDER_REVIEW` |

**`recopies-declarees.ts`**, six lignes changées :

- `cashout_second_transaction` : les données de l'avis reçoivent `blocked` (`20270317000001_lp1bis_versements.sql`) ;
- `cashouts_effects_resume` : `delay_flagged_at` n'est plus posé (même fichier) ;
- `finance_admin_waiting`, quatre lignes : la source du compte, la condition des paiements non confirmés, le total et le détail
  (`20270317000002_lp1bis_paiements.sql`).

**`ecritures-argent.ts`** : `cashout_second_transaction`, `cashout_settle`, `cashouts_effects_resume`, `cashout_admin_decide` et
`cashout_admin_not_sent` sur `cashouts`, plus `cashout_admin_decide` sur `refunds`, et `cashout_admin_repay` sur `cashouts`, `refunds`, `payments` et
`withdrawals` (`20270317000001_lp1bis_versements.sql`) ; `payment_release` et
`payment_review_close` sur `payments` (`20270317000002_lp1bis_paiements.sql`). Sont nouvelles : le motif de blocage d'un versement, le passage
d'un paiement en « remboursement en cours », les deux ajouts de `cashout_settle` et celui de `cashout_admin_decide`, et les quatre de `cashout_admin_repay`.
Les autres sont des recopies.

**`APPELS_ECRIVAINS`** : `payment_review_close` appelle `payment_confirm`, `hall_payment_confirm`, `table_payment_confirm`,
`order_payment_confirm`, `subscription_payment_confirm`, `promotion_payment_confirm` et `refund_request`
(`20270317000002_lp1bis_paiements.sql`). **Une entrée porte sur un fichier de P1**, `20270316000001_lp1_versements.sql` : `cashout_settle` y appelait déjà
`cashout_second_transaction`, qui devient un écrivain dans ce lot. Le fichier de P1 n'est pas modifié.

**`TABLES_CLASSEES`** : `cashout_alerts` (`20270317000001_lp1bis_versements.sql`) et `task_watch` (`20270317000002_lp1bis_paiements.sql`), non argent :
aucun montant, RLS active, aucune règle, lecture par le serveur seul.

**`DDL_ARGENT`** : retrait puis création du déclencheur `trg_cashouts_second_transaction_guard` sur `cashouts`
(`20270317000001_lp1bis_versements.sql`).

Aucun `EXECUTE`, aucun `ALTER FUNCTION`, aucune règle RLS changée. Écritures TypeScript : inventaire inchangé. Trois routes nouvelles sont inscrites dans
`routes-ecriture.ts` : `admin/cashouts/[id]/clear-alert`, `admin/cashouts/[id]/repay` et `admin/payments/[id]/review`.

## 5. Tests

| Suite | Ce qu'elle prouve |
|---|---|
| `tests/parcours/lp1bis-versements.test.ts` | R-4, M-4, R-3, M-2, M-3, R-1, R-2 |
| `tests/parcours/lp1bis-cv.test.ts` | corrections de la contre-vérification et de sa relecture : B-1, I-1, I-2, M-1, R-1, m-2 |
| `tests/parcours/lp1bis-simultane.test.ts` | M-8 : deux reprises, reprise et envoi direct, deux « Renvoyer », décision pendant la tâche |
| `tests/parcours/lp1bis-paiements.test.ts` | M-5, livrer ou rembourser, refus, deux décisions et deux « Livrer » en même temps, « Mes paiements », « Argent qui attend », M-6 |
| `tests/schema/lp1bis-statique.test.ts` | plafond du délai, libellés, textes de l'avis et de l'écran |
| `tests/schema/migration-lp1bis-rejouable.test.ts` | rejeu, droits, script de vérification |
| `e2e/lp1bis-versements.responsive.spec.ts` | l'écran dans un vrai navigateur, à 320 px clair et 390 px sombre |

**Suites existantes modifiées.** Aucun test retiré, aucun seuil baissé :

| Fichier | Changement | Raison |
|---|---|---|
| `lp1-versements` (4 b, 4 c) | `delay_flagged_at` reste vide ; panne posée sur la file des avis | la reprise en échec ne passe plus par le drapeau de retard (M-2) |
| `lp1-a-verifier` (nettoyage) | la marque « à vérifier » est retirée avant de libérer | la base refuse désormais de libérer (M-5) |
| `migration-lp1-rejouable` | les migrations de ce lot sont rejouées après celles de P1 | elles redéfinissent trois de ses fonctions |
| `notif-modeles`, `notif-outbox`, `f5-liens-avis` | deux types d'avis et leurs états ajoutés | avis nouveaux |
| `lot9ter-invariant` (essai de la règle x3) | un cas de plus : `INCERTAIN` devenu `ECHOUE` sans constat, doit être détecté | M-6 ; `lot9ter-invariants.ts` est identique à `main` |
| `design1b-mots` | nom du fichier qui définit `payment_release` | fonction redéfinie ici |
| `docs/recette-billetterie.md` (A29) | ligne citée : 653 devient 692 | le test cité s'est déplacé |

## 6. Exécutions

**Runs complets : 3/4** (deux avant la contre-vérification, un après les corrections), trois runs rapides.

| Run | Type | Commit | Résultat |
|---|---|---|---|
| 1296 | rapide, 202 suites | `665bc8e570` | rouge : 12 suites. Les suites du lot sont vertes du premier coup. 4 rouges : la règle x3 ne connaissait pas M-3, corrigée. 8 rouges : `notification_outbox_claim` a dépassé 8 s pendant deux minutes, sur la base unique du run rapide où la file des avis était devenue énorme ; pas revenu au run suivant |
| 1297 | **complet** | `ea83c62243` | 774 suites sur 774, construction, budgets, e2e et mesure mobile verts. Rouge : un essai responsive sur 399, `lot12d` ligne 413 (`/admin/services`), test intermittent déjà inscrit à `docs/audit-final-intermittents.md`, écran non touché par ce lot |
| 1298 | **complet** | `b1d55b26e9` | **vert** |
| 1299 | rapide, 74 suites, après les corrections | `412ffd71a1` | rouge, deux causes. Un vrai défaut : à 320 px, « Issue contraire chez SamirPay » sortait de l'écran ; corrigé, la rangée passe à la ligne. Et `admin-remboursements` (3 tests) : je l'avais placée après les suites `lp1*`, qui laissent des alertes ouvertes sur la base unique du run rapide ; verte sur une base fraîche |
| 1300 | rapide, 9 suites et tous les écrans | `4f20eeb90c` | vert : 399 essais d'écran, les deux causes du run 1299 levées |
| 1301 | **complet**, version corrigée | `3eed7da4c7` | **vert** |
| 1302 | rapide, 74 suites, après R-1, m-2 et m-3 | `8046d62e04` | vert, 74 sur 74 |

Sortie du run 1301 :

```
job_status=success   build=success   js_budget=success   e2e=success
responsive=success   perf_mobile=success   controle_lots=ok
TOTAL : 775 suite(s) — 775 réussie(s), 0 en échec, 0 expirée(s)
[JS-BUDGET] toutes les routes budgétées sont dans leur budget.
VERDICT : OK — tous les seuils sont tenus
```

`main` était à `f2507ab25d` (vidéo comprise, fusionnée dans la branche). Seul ce rapport a changé après le run 1301. Les captures du run
1297 ont montré qu'à 320 px l'avertissement de « Constater non versé » pouvait défiler hors de vue à l'ouverture : corrigé, et vérifié par l'e2e.

Pour les corrections, les suites ont d'abord tourné en local sur un Postgres 17 jetable (les vraies migrations, le vrai code, faux SamirPay).
Aucun appel au vrai SamirPay, rien contre le projet distant.

## 7. Ordre de mise en ligne

1. **Vérifier `SAMIRPAY_TIMEOUT_MS`** chez l'hébergeur : au-delà de 15000, le nouveau code refuse de démarrer. Absente, tout va bien.
2. Appliquer les deux migrations, dans l'ordre.
3. Exécuter le script de vérification.
4. Déployer le code **aussitôt après**. Entre les deux, avec l'ancien code :
   - « Renvoyer » et « Marquer versé » sont **refusés** (l'ancien code ne dit pas quel envoi il a relu) ; rien n'est écrit ;
   - l'avis d'une reprise en échec ne trouve pas son texte et reste en échec dans la file. La ligne, elle, est soldée par la tâche ;
   - les paiements, les envois et la tâche des 5 minutes continuent normalement.
5. Ouvrir « Versements à reprendre » : les paiements déjà « à vérifier » s'y closent.

Dans l'autre sens (code avant migrations), les fonctions nouvelles manquent : la liste et la tâche tombent en erreur. Ne pas inverser.

## 8. Ce qui reste ouvert

1. **Identifiant perdu si la base refuse trois écritures de suite** : toujours au journal du serveur seulement. L'écran le rappelle et demande
   de le chercher, il ne peut pas le vérifier.
2. **Les alertes ne remontent pas dans le passé** : une issue contraire ou une seconde transaction arrivée avant ce lot est au journal
   d'audit, sans ligne dans la liste.
3. **Achat valide dont la confirmation plante à chaque fois** : comme après P1, l'avis part après 3 échecs et l'écran du client reste
   « en attente ». Il n'est pas « à vérifier », donc pas closable ici.
4. **45 s** : une requête bloquée dans la base n'est pas interrompue par la tâche ; l'hébergeur coupe à 60 s.
5. **Textes de l'écran** : ajoutés pour ce lot, à relire par Fallou.

## 9. Pour P2

Constats de la contre-vérification et de sa relecture laissés à P2 par décision de Fallou. **Rien n'y a été touché.**

- **m-1 de la relecture** : un renvoi différé faute de solde (« Renvoyer » ou « Remettre à payer ») part ensuite tout seul, par la tâche, sans relire la première
  transaction. Si elle est devenue « réussie » entre-temps, l'argent part deux fois, sans avis. Il faut un solde vide **et** un « échoué » qui
  change. Déjà dans `main` pour « Renvoyer », nouveau pour « Remettre à payer ». Proposé : dans la tâche, relire les transactions connues
  d'une ligne déjà envoyée une fois.
- **M-5** : un client dont le paiement est « à vérifier » ne peut plus acheter pour cet événement tant que personne ne décide, puisque le paiement
  n'expire plus. Proposé : le dire dans le guide, et un rappel quotidien des paiements à vérifier.
- **Hors lot, déjà dans `main`** : « Marquer versé » est accepté alors que SamirPay dit « en attente ». Si l'envoi échoue plus tard, la ligne
  `CONFIRME` n'est plus relue : ni avis, ni ligne. Proposé : refuser « Marquer versé » tant que c'est « en attente ».

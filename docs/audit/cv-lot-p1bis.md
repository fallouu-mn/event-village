# Contre-vérification du lot P1-bis (points d'argent laissés par P1)

30/12/2026. Branche `fix/paiement-p1bis` à `8d0a22b489`, comparée à `main` à `f2507ab25d`. Lecteurs : Fallou, et la session du lot
P1-bis. Lecture seule : aucun code modifié, rien de commité, aucune base réelle interrogée, aucune migration appliquée, aucun run lancé
(complets : 0, rapides : 0).

## Résumé

1. **Verdict : fusionnable après corrections.** Un bloquant, deux importants, sept mineurs.
2. **Bloquant (point 3).** Un versement `INCERTAIN` est recrédité dès la **première** lecture « échoué », sans délai. Si SamirPay dit
   ensuite « réussi », le partenaire touche 20 000 F pour 10 000 F dus, sans aucun avis. `main` ne le permet pas.
3. **Important (point 2).** « Marquer vérifié » ne peut jamais faire sortir un **paiement** de la liste. Il peut faire sortir le
   **remboursement** d'un client qui n'a rien reçu.
4. **Important.** Un retrait bloqué pour « seconde transaction » est quand même recrédité si le nouvel envoi échoue.
5. **`payment_review_close` tient** : 30 paiements, 4 décisions simultanées chacun, jamais livré et remboursé, jamais deux fois.
6. Tiennent aussi : place de quelqu'un d'autre jamais prise, double « Renvoyer », paiement à vérifier jamais annulé, ordre de mise en
   ligne, registres, empreintes.

**Méthode.** Lecture du diff et de la dernière définition de chaque fonction d'argent appelée. Puis essai hors du dépôt : un vrai Postgres 17
jetable, **les 348 vraies migrations**, le vrai `CashoutService` et le vrai `confirmation.service`, sur l'ancien code et sur le nouveau.
Seuls SamirPay et l'accès réseau à la base sont simulés. Les tests de parcours du lot n'ont pas été relancés : ils demandent un Supabase
local. Leur résultat vient du run 1298, relu sur GitHub.

Abréviations : `versements.sql` = `20270317000001_lp1bis_versements.sql` ; `paiements.sql` = `20270317000002_lp1bis_paiements.sql` ;
`service` = `lib/payments/cashout.service.ts`. T1 : premier envoi. T2 : envoi suivant.

---

## Bloquant

### B-1. Un versement incertain est recrédité sur une seule lecture « échoué » : deux paiements possibles

**Preuve**

- `confirmSent` relit maintenant les `INCERTAIN` qui ont un identifiant (`service:285`). Un seul `FAILED` ou `CANCELLED` suffit à écrire
  `ECHOUE` (`service:848`), à tout moment. Pour un retrait, le montant est rendu dans la même transaction.
- Une ligne `ECHOUE` n'est plus jamais relue : `toConfirm` ne prend que `ENVOYE` et `INCERTAIN` (`service:285`).
- « Renvoyer » ne relit SamirPay que pour `INCERTAIN` et `ENVOYE` (`service:710`). Une ligne passée à `ECHOUE` repart donc sans relire T1,
  dont l'identifiant est pourtant encore sur la ligne.
- Le dépôt se méfie déjà d'un `FAILED` pour les **paiements** : il n'est définitif qu'après 2 h, parce qu'il « peut redevenir un succès »
  (`lib/payments/confirmation.service.ts:54-58`, `212`). Rien de tel pour les versements.

**Scénario 1, retrait de 10 000 F (rejoué)**

| Étape | `main` | Lot P1-bis |
|---|---|---|
| T1 incertaine, SamirPay dit « échoué » une fois | reste `INCERTAIN`, solde 0 F | `ECHOUE`, retrait `REJECTED`, **10 000 F rendus** |
| T1 passe à « réussi », la tâche passe deux fois | reste dans la liste | rien : aucun avis, aucune ligne |
| Le partenaire redemande 10 000 F | refusé, solde insuffisant | **accepté et versé** |
| Total sorti pour 10 000 F dus | 10 000 F | **20 000 F** |

**Scénario 2, remboursement de 5 250 F (rejoué).** T1 est incertaine, dite « échouée », puis « réussie ». Un administrateur clique « Renvoyer ».

- `main` : T1 est relue, trouvée réussie, la ligne est confirmée. Un seul envoi.
- Lot : T1 n'est pas relue, T2 part. **Le client reçoit 10 500 F au lieu de 5 250 F**, sans avis.

**Ce qu'il faut dire honnêtement**

- Le cas est rare. Les lignes concernées viennent surtout de l'ancien code : aujourd'hui, un envoi devient `INCERTAIN` quand son
  identifiant manque. Le point 6 du script de vérification les compte.
- Qu'un **versement** « échoué » devienne « réussi » est une hypothèse. La documentation du dépôt ne l'établit que pour les paiements. Mais
  tout le mécanisme « seconde transaction » du lot repose sur cette hypothèse.
- Le même risque existe **déjà dans `main` pour les lignes `ENVOYE`** (rejoué : recrédit immédiat, et deux envois après « Renvoyer »).
  Le lot ne le crée pas là ; il l'étend aux lignes que `main` protégeait, les plus douteuses.

**Pourquoi bloquant.** Le lot doit fermer les doubles paiements ; ici il en ouvre un, sans intervention humaine et sans trace visible.

**Correction proposée**

1. **`INCERTAIN` + « réussi »** : solder automatiquement, comme maintenant. C'est tout le bénéfice de M-3, sans risque.
2. **`INCERTAIN` + « échoué »** : ne rien solder. Garder la ligne dans la liste avec la réponse lue (« SamirPay dit échoué »). Une personne
   décide : « Renvoyer » relit T1 juste avant et paie une seule fois. La règle x3 reprend alors son texte d'origine.
3. **« Renvoyer » une ligne `ECHOUE` qui a un identifiant** : relire T1 d'abord. Si elle est réussie : remboursement confirmé sans renvoi ;
   retrait déjà recrédité refusé, avec un avis. Cela ferme aussi le cas `ENVOYE` de `main` pour les remboursements.
4. **Tests** : les deux scénarios ci-dessus, « réussi » après « échoué » compris.

Les points 1 et 2 ne touchent que le TypeScript et les tests. Le point 3 demande aussi `cashout_admin_decide`, donc une nouvelle empreinte.

---

## Importants

### I-1. « Marquer vérifié » peut faire disparaître un client payé par personne

**Preuve**

- Une alerte « issue contraire » sur un remboursement `CONFIRME` ne propose que « Marquer vérifié ». « Renvoyer » est refusé par la base
  (`ALREADY_FINAL`). `cashout_alert_clear` n'exige alors que le droit `refunds.manage` et une note (`versements.sql:765-789`) : ni
  super-administrateur, ni mot de passe récent, ni relecture chez SamirPay.
- Le test du lot fixe ce comportement (`lp1bis-versements.test.ts:149`).

**Scénario (rejoué), deux billets à 5 000 F, 10 500 F payés**

1. Paiement encaissé, « à vérifier ». Un super-administrateur choisit « Rembourser » ; l'envoi reste « en attente » chez SamirPay.
2. Un administrateur le marque versé pendant que la tâche le relit. La base l'accepte malgré « en attente » : `CONFIRME`, paiement `REFUNDED`.
3. SamirPay répond « échoué ». La ligne « issue contraire » apparaît, avec pour seul bouton « Marquer vérifié ».
4. L'administrateur clique. **La ligne disparaît. Le client a payé 10 500 F, n'a ni billet ni argent**, et aucun écran ne permet de le payer.

La ligne « Envoi resté sans réponse » (R-3) a la même issue. Le cas est rare : il faut un « Marquer versé » à tort.

**Correction proposée.** Pour une alerte sur un versement `CONFIRME`, le serveur relit T1 chez SamirPay avant de clore :

- « réussi » : la ligne se ferme ;
- « échoué », ou transaction inconnue : refus, la ligne **reste**, et un super-administrateur, mot de passe récent, peut le remettre à payer ;
- « en attente » ou illisible : refus, réessayer plus tard.

Au minimum avant la fusion : le refus et la ligne qui reste. Le bouton de remise à payer peut suivre, si Fallou l'accepte.

### I-2. Un retrait bloqué pour « seconde transaction » est quand même recrédité

**Preuve.** `cashout_second_transaction` bloque la ligne seulement tant qu'elle est `A_ENVOYER` (`versements.sql:128`).
`cashout_settle('ECHOUE')` ne regarde pas l'alerte ouverte (`versements.sql:232-245`) : il solde, retire le blocage et rend l'argent.

**Scénario (rejoué), retrait de 10 000 F**

1. T1 est dite échouée. Un super-administrateur clique « Renvoyer » : T2 est en cours d'envoi.
2. T1 réussit. La ligne se bloque (`SECONDE_TRANSACTION`) et l'avis part.
3. L'opérateur refuse T2. La ligne passe `ECHOUE`, le retrait `REJECTED`, **10 000 F sont rendus alors que T1 a payé**.
4. Le partenaire peut redemander 10 000 F avant que quelqu'un lise l'avis. Total : 20 000 F (étape 4 par lecture, le solde de 10 000 F est constaté).

Même résultat si T2 était déjà « envoyée » puis échoue. `main` fait pareil ; le lot y ajoute l'avis et la ligne, donc c'est mieux qu'avant.
Mais la promesse « un administrateur décide » n'est pas tenue.

**Correction proposée.** Dans `cashout_settle`, si l'issue est `ECHOUE` et qu'une alerte « seconde transaction » est ouverte : ne rien
rendre, garder la ligne bloquée avec l'identifiant de T1, et laisser un administrateur la marquer versée. Tester T2 refusée et T2 échouée.

---

## Mineurs

| N° | Constat et preuve | Proposition |
|---|---|---|
| M-1 | **Une seule alerte « issue contraire » par versement, pour toujours** (`versements.sql:39`, `160`). Rejoué : « sans réponse », puis « Marquer vérifié », puis SamirPay dit « réussi » sur un retrait déjà recrédité : ni avis, ni ligne, identifiant non gardé. « Constater non versé » ne le verra pas non plus. | Une alerte par cause et par transaction ; rouvrir si une cause plus grave arrive |
| M-2 | **`03-verification.sql` cherche des mots, pas un effet.** 23 lignes OK avec le lot, 13 ÉCHEC sans lui. Mais 6 défauts posés exprès restent « OK » partout : mot de passe retiré et statut SamirPay retiré de `payment_review_close`, `STALE_ATTEMPT` et `UNDER_REVIEW` coupés, avis de `cashout_settle` retiré, aide interne `payment_review_restore_items` ouverte aux sessions. | Comparer l'empreinte `md5(prosrc)` de chaque fonction du lot, y compris `notif_cashouts_notify`, et les droits des quatre fonctions `private` |
| M-3 | **« Livrer » croisé avec un remboursement parti par un autre chemin** : le message dit « l'achat d'origine est introuvable. Remboursez plutôt » (`paiements.sql:201`). Rien n'est écrit, un second remboursement est refusé, mais le conseil est faux. Par lecture. | Répondre `NOT_UNDER_REVIEW` : « déjà remboursé, relisez la liste » |
| M-4 | **« Ce qui a été reçu » est le montant demandé**, `payments.amount`. SamirPay ne rend aucun montant à la relecture, donc il n'est pas comparé. Rejoué : 10 500 F payés, 10 500 F rendus. | Le dire dans la fenêtre de confirmation |
| M-5 | **Un client dont le paiement est « à vérifier » ne peut plus acheter pour cet événement** tant que personne ne décide, puisque le paiement ne s'expire plus. Par lecture. | Le dire dans le guide ; rappel quotidien des paiements à vérifier |
| M-6 | **La règle x3 a été assouplie** (`lot9ter-invariants.ts`) pour laisser passer B-1. Elle accepte « échoué » sans délai ni seconde lecture. | Remettre l'ancien texte avec la correction de B-1 |
| M-7 | **Interblocage possible** entre `payment_review_close` et `payment_review_mark` (verrous en ordre inverse), annoncé par le lot. Rejoué 20 fois sans en voir un ; Postgres annulerait un des deux, sans rien d'à moitié écrit. | Verrouiller le paiement d'abord dans les deux |

**Hors lot, déjà dans `main`.** « Marquer versé » est accepté alors que SamirPay dit « en attente ». Si l'envoi échoue **plus tard**, la ligne
`CONFIRME` n'est plus relue : ni avis, ni ligne (rejoué). Proposition pour P2 : refuser « Marquer versé » tant que c'est « en attente ».

---

## Réponses claires aux points 2 et 3

**Point 2. Peut-il sortir de la liste un paiement encaissé, ni livré ni remboursé ? Non pour la ligne du paiement, oui pour celle de son remboursement.**

- « Marquer vérifié » n'agit que sur `cashout_alerts`, donc sur des **versements** : « seconde transaction », « issue contraire », « envoi resté sans
  réponse ». Il ne touche jamais `payment_watch`. Avec l'identifiant d'un paiement, il répond « Versement introuvable » et rien ne change (rejoué).
- Seule `payment_review_close` retire la marque « à vérifier » (`paiements.sql:231`), après une livraison ou un remboursement. La relecture
  normale peut aussi livrer entre-temps ; le paiement sort alors parce qu'il est réglé.
- Il est refusé sur une ligne encore bloquée (`DECISION_REQUIRED`, `versements.sql:780`).
- Le trou est I-1.

**Point 3. L'assouplissement est-il acceptable ? Non, pas tel quel.**

- Risque réel : B-1, 10 000 F perdus par retrait touché, sans trace visible.
- Garde conseillée : **la décision humaine** pour « échoué », l'automatisme pour « réussi ». Le délai de 2 h et une seconde lecture réduisent
  le risque sans le fermer ; ils ne valent que comme complément.
- Aucun test retiré, aucun seuil baissé. Mais une **règle de contrôle** a été élargie pour que le changement passe. Les trois cas fautifs ajoutés
  sont justes ; il en manque un, celui de B-1.

---

## Les points demandés

| Point | Résultat | Preuve |
|---|---|---|
| **1.** Droits de `payment_review_close` | ✔ | Super-administrateur actif et mot de passe de cette session, contrôlés par la route **et** par la base ; refusé sans statut `SUCCESS` relu pour cette transaction |
| **1.** Une seule décision | ✔ | 30 paiements × 4 décisions en parallèle, 2 personnes : 11 livrés, 19 remboursés, 90 refus `NOT_UNDER_REVIEW` ; 0 les deux, 0 rien, 0 double ; places vendues exactes |
| **1.** Livraison impossible | ✔ | Événement annulé, plus de place, panier déjà racheté : refus qui dit pourquoi, rien d'écrit, remboursement possible ensuite |
| **1.** Journal d'audit | ✔ | Dans la même transaction (`paiements.sql:234`) |
| **4.** Réservations refaites | ✔ | Seulement si aucune n'existe et si le total retombe juste ; elles naissent « échues », donc ne prennent aucune place. 20 essais contre une autre vente de la dernière place : 0 survente. Place retenue par un autre client : refus, réservation intacte |
| **4.** Salles, tables, commandes | ✔ par lecture | La confirmation existante revérifie sous verrou ; après « Rembourser », la retenue expire seule (`hall_reservations_tick`, `table_expire_hold`, `order_expire_hold`) |
| **5.** R-4 | ✔, sauf I-2 | Ni la tâche, ni l'envoi direct, ni l'ancien code n'envoient une ligne bloquée |
| **5.** Double « Renvoyer » | ✔ | 50 versements, 4 clics simultanés chacun : un seul renvoi. Garde retirée : 15 doubles envois sur 15 ; garde en place : 0 sur 15 |
| **5.** `cashout_admin_decide` | ✔ | Comparée en base avec `20270310000003` : ajouts seuls, une seule redéfinition, inscrite à `REDEFINITIONS_ARGENT` |
| **5.** Paiement à vérifier non annulable | ✔ | Contrôle après le verrou (`paiements.sql:38`, `47`). `main` : annulé, échoué et expiré acceptés ; lot : trois fois `UNDER_REVIEW` |
| **6.** Ordre de mise en ligne | ✔ | Ancien code sur base migrée : achat et retrait normaux ; « Renvoyer » et « Marquer versé » refusés, ligne inchangée. L'écran montrera alors une erreur générique (500), pas le motif. L'ordre inverse est interdit, et écrit |
| **7.** Registres, numérotation, empreintes | ✔ | Huit fonctions changées en base, toutes déclarées quand il le faut ; empreintes `65c9fd32…` et `2d0ea600…` recalculées et égales ; manifeste pas encore complété, comme le veut la règle |
| **7.** Script de vérification | partiel | M-2 |
| **8.** Tests qui échoueraient sans la correction | ✔ | Constaté sur l'ancien code pour R-4, M-3 et M-5, et garde retirée pour le double « Renvoyer » ; par lecture pour les autres. Les témoins et les essais M-8 sur la reprise passaient déjà : ils couvrent un manque, pas un défaut |
| **8.** Vraie simultanéité | ✔ | Connexions séparées, attente constatée du verrou (`waitForLockWaiters`) et rendez-vous ; le mutant ci-dessus confirme le scénario du double « Renvoyer » |
| **8.** Run 1298 | ✔ | Complet, vert sur GitHub, commit `b1d55b26e9` ; seul le rapport du lot a changé depuis |

**Gardes relancées hors du dépôt** : recopies, argent, manifeste, registres, règles RLS, `lp1bis-statique`, `design1b-mots`, rejeu des
migrations de P1 et de P1-bis, et les deux suites qui posent des fautes exprès (`lot13-0-bornes`, `cv13-0-trous`) : 212 tests, tous verts.

---

## Verdict

**Fusionnable après corrections.**

- **Avant d'appliquer les migrations et de fusionner** : B-1, I-1 (au moins le refus et la ligne qui reste), I-2, chacun avec son test. M-6 part
  avec B-1. M-1 et M-2 vont avec, dans les mêmes fichiers : les migrations ne sont pas appliquées, donc à corriger sur place.
- **Peuvent attendre, avec l'accord de Fallou** : M-3, M-4, M-5, M-7 et le point « hors lot ».
- **Ensuite** : nouvelles empreintes au rapport du lot, relecture de `cashout_settle`, `cashout_alert_clear` et `confirmSent`, puis un run
  complet (2 sur 4 déjà utilisés).
- **Décision à prendre par Fallou** : pour un versement incertain que SamirPay dit « échoué », décision humaine (conseillée) ou recrédit
  automatique après 2 h et deux lectures.

---

# Relecture des corrections

30/12/2026. Diff relu de `8d0a22b489` à `06f76b67fe`. Même méthode, même Postgres jetable, reconstruit avec les 348 migrations à jour et le
vrai service. Lecture seule : aucun code modifié, rien de commité, aucun run lancé, aucune base réelle.

## Verdict : fusionnable

1. **Les quatre scénarios sont fermés** (B-1, I-1, I-2, M-1), rejoués un par un. M-2 et M-6 aussi.
2. **`cashout_admin_repay` tient** : aucun double paiement en simultané, grand livre inchangé dans neuf cycles, refus propres.
3. **Un point important reste, R-1** : si « Marquer versé » a reçu par erreur l'identifiant d'un **autre** versement, « Marquer vérifié » accepte encore,
   et « Remettre à payer » refuse. Le client non payé disparaît de la liste.
4. **Trois points mineurs**, dont un renvoi automatique qui ne relit pas SamirPay.
5. **Pourquoi R-1 ne bloque pas** : il ne fait rien sortir deux fois, il n'est pas pire que `main` (où cette ligne n'apparaît jamais), et il
   demande trois événements rares ensemble. **Le corriger avant d'appliquer les migrations reste le moins coûteux** : une condition à changer
   sur place, au lieu d'une migration de plus ensuite. Mais il ne reste qu'un run complet sur quatre.

## 1. `cashout_admin_repay` (`versements.sql:1266`)

| Contrôle | Résultat | Constaté |
|---|---|---|
| Droits | ✔ | Refusés : client, administrateur simple, super-administrateur suspendu, session absente ou d'une autre personne, mot de passe saisi il y a 11 minutes. `anon` et `authenticated` n'ont pas le droit d'appel |
| Verrou | ✔ | `FOR UPDATE` sur le versement (`:1304`), puis remboursement, puis paiement : même ordre que `cashout_finalize` |
| Deux super-administrateurs | ✔ | 25 remboursements et 25 retraits, 4 clics simultanés chacun : un seul accepté à chaque fois, 75 `NOTHING_TO_REPAY` par série, 0 envoi en trop |
| Contre la tâche et l'envoi direct | ✔ | 25 essais : 0 envoi en trop |
| Contre « Marquer vérifié » | ✔ | 25 essais, SamirPay changeant de réponse entre les deux lectures : jamais les deux acceptés |
| L'essai voit-il le défaut ? | ✔ | Contrôles retirés : 10 doubles envois sur 10 |
| Statut SamirPay | ✔ | Réussi : `ALREADY_PAID`. En cours : `PROVIDER_PENDING`. Vide ou inconnu : erreur, rien d'écrit. Transaction non relue : `STALE_ATTEMPT` |
| Grand livre | ✔ | Inchangé dans neuf cycles « versé, remis à payer, payé » : panier d'un billet, 1 billet sur 3, le même avec un autre billet déjà remboursé, panier entier après un billet remboursé, billet après le reste du panier, panier entier, annulation avec 105 F de frais, parrainage, retrait. Le second « versé » donne exactement le même état que le premier |
| Remis à payer, puis refusé par l'opérateur | ✔ | Retrait de 10 000 F rendu une seule fois |

**Précision, sans effet constaté.** Le commentaire dit « exact inverse ». Pour un panier entier demandé par un administrateur, ou une annulation, le
paiement était « réussi » avant le versement et revient à « remboursement en cours ». C'est plus juste ainsi ; seul le commentaire est inexact.

**Limite voulue.** Sans aucune transaction connue, la référence du support est la seule preuve. La fenêtre le dit : « Risque de payer deux fois ».

## 2. Les scénarios de la première contre-vérification

| Point | Avant | Maintenant (rejoué) |
|---|---|---|
| **B-1**, retrait de 10 000 F | 20 000 F sortis | Fermé. Dit « échoué » : reste `INCERTAIN`, solde 0 F, second retrait refusé. Devenu « réussi » : confirmé, un envoi |
| **B-1**, remboursement de 5 250 F | 10 500 F reçus | Fermé. « Renvoyer » relit T1, confirme, un seul envoi de 5 250 F |
| **I-1**, client jamais payé | la ligne disparaissait | Fermé, sauf R-1. « Marquer vérifié » : `NOT_PAID`, la ligne reste. « Remettre à payer » : le client est payé |
| **I-2**, T2 refusée, ou partie puis échouée | 10 000 F rendus en trop | Fermé dans les deux cas. Rien n'est rendu, ligne bloquée sur T1 ; ni la tâche ni l'envoi direct ne la relancent ; « Renvoyer » confirme T1 |
| **M-1** | une alerte pour toujours | Fermé. Nouvelle cause : nouvelle ligne, nouvel avis, une seule fois |

**Inchangé, et écrit au rapport du lot** : un retrait `ENVOYE` dit « échoué » est encore rendu tout seul, comme dans `main`. S'il redevient
« réussi », personne ne le relit. « Renvoyer » le refuse désormais (`ALREADY_PAID_BACK`) et prévient, mais un retrait refusé n'est plus dans la
liste : ce contrôle ne servira presque jamais. À garder pour P2.

## 3. Les ajouts

- **Sorties « retenu » de `cashout_settle`** (`:299`, `:316`) : ✔. Aucun argent ne bouge, la réponse est gardée. 70 incertains « échoué » n'empêchent
  pas un envoi normal d'être soldé dans le même passage.
- **Refus de `cashout_alert_clear`** : ✔, sauf R-1.
- **`cashouts_known_transactions`** : ✔ pour les envois remplacés et les alertes. Elle mélange aussi des identifiants **tapés à la main** : R-1.
- **`readKnown`** (`service:345`) : ✔, sauf m-2.

## 4. Ce qui reste

### R-1, important. L'identifiant d'un autre versement, recopié dans « Marquer versé », sert de preuve

**Preuve.** `cashouts_known_transactions` rend aussi la référence saisie dans « Marquer versé » (`versements.sql:89`), et « Marquer versé » ne vérifie pas à
qui elle appartient. Le refus `TRANSACTION_TAKEN` n'est essayé que si la transaction n'est **pas** connue (`:889`) : cette référence y échappe.

**Scénario (rejoué), remboursement de 5 250 F**

1. L'envoi T1 du client A est « en attente ». Un administrateur le marque versé en collant l'identifiant du versement du client B, qui a réussi.
2. T1 échoue pendant la relecture : la ligne « issue contraire » apparaît.
3. « Remettre à payer » est refusé : `ALREADY_PAID`. SamirPay dit bien « réussi », mais pour B.
4. « Marquer vérifié », sans rien saisir, est **accepté**. **La ligne disparaît, A n'a rien reçu.** Même résultat avec un retrait.

Le même identifiant tapé dans « Marquer vérifié » est, lui, refusé. Une référence courte `TX…` ne crée pas ce cas.

**Même famille, rejoué.** Une transaction réussie que la base ne connaît pas est acceptée comme preuve pour **deux** versements. Celle d'un envoi
remplacé d'un autre versement, gardée au journal seulement, est acceptée aussi.

**Correction proposée**

- Essayer « appartient à un autre » pour **toute** transaction qui sert de preuve, sauf celles que SamirPay a données pour ce versement (ligne, alertes).
- Y ajouter les identifiants du journal d'audit, et ceux déjà acceptés par un « Marquer vérifié ».
- Dans « Remettre à payer », ne pas compter une référence saisie qui appartient à un autre versement ou paiement.
- Au mieux, refuser cet identifiant dès « Marquer versé ». Test : les quatre étapes ci-dessus.

### Mineurs

| N° | Constat (rejoué) | Proposition |
|---|---|---|
| m-1 | **Un renvoi différé ne relit pas SamirPay.** « Renvoyer » ou « Remettre à payer » sans solde suffisant : la ligne attend, puis la tâche l'envoie seule (`service:737`). Si T1 est devenue « réussie » entre-temps : 10 500 F envoyés au lieu de 5 250 F, ni avis ni ligne. Déjà dans `main` pour « Renvoyer » ; nouveau pour « Remettre à payer ». Il faut un solde vide **et** un « échoué » qui change | Dans la tâche, relire les transactions connues d'une ligne déjà envoyée une fois |
| m-2 | **« Renvoyer » accepte une lecture manquante** si une autre transaction est réussie (`service:352`). T1 réussie, T2 illisible : confirmé sur T1. Si T2 a aussi réussi, 20 000 F sont sortis pour 10 000 F, sans avis. L'argent était déjà parti, mais la version précédente refusait (503) et gardait la ligne | Refuser si l'envoi **en cours** est illisible |
| m-3 | **Deux « Livrer » au même instant** sur un paiement dont les réservations n'existent plus : le second reçoit une panne générique (erreur `23505`), 35 fois sur 35. Aucun effet : une seule livraison, billets et places justes. Vient du nouvel ordre des verrous : les réservations sont refaites (`paiements.sql:188`) avant le verrou du paiement | Verrouiller le paiement avant de les refaire, ou rendre `NOT_UNDER_REVIEW` |

## 5. M-2, script de vérification

**Les six défauts sont détectés.** 28 lignes OK avec le lot, y compris après deux rejeux. Cinq défauts de plus, détectés aussi : contrôle `ALREADY_PAID` retiré de
`cashout_admin_repay`, recrédit de B-1 remis, journal retiré de `cashouts_known_transactions`, déclencheur coupé, `cashout_admin_repay` ouverte aux sessions.

## 6. Failles, registres, empreintes, tests

- **`payment_review_close`, réécrite** (M-3, M-7) : rejouée. 30 paiements avec 4 décisions au même instant (« Rembourser » gagne 30 fois), puis 48 avec des départs
  décalés (« Livrer » gagne 47 fois) : 0 livré et remboursé, 0 oublié, 0 interblocage, 94 billets pour 94 places vendues. 20 courses à la dernière
  place : 0 survente. Seul défaut : m-3.
- **Empreintes** recalculées et égales au rapport : `20c6f9e1…` et `46c2bb0c…`. Manifeste non complété, comme le veut la règle.
- **Règle x3** : `lot9ter-invariants.ts` est identique à `main`, sans aucune différence.
- **Registres** relus : quatre écritures de `cashout_admin_repay`, deux raisons complétées, une route. Exacts et cités au rapport du lot. Aucun `EXECUTE`, aucune règle RLS.
- **Gardes relancées hors du dépôt** : 215 tests, tous verts. Recopies, argent, manifeste, registres, règles RLS,
  `lp1bis-statique`, `design1b-mots`, rejeu des migrations de P1 et de P1-bis, et les deux suites à fautes posées exprès (`lot13-0-bornes`, `cv13-0-trous`).
- **Run 1301** : complet, vert sur GitHub, commit `3eed7da4c7` ; seul le rapport du lot a changé depuis. Les tests de parcours du lot n'ont pas été relancés
  ici (Supabase local nécessaire).

## 7. À décider par Fallou

**R-1 maintenant ou dans P2 ?** Conseil : maintenant, tant que les migrations ne sont pas appliquées, avec le dernier run complet. m-3 est dans le même
lot de fichiers et peut partir avec. Sinon, fusionner et mettre R-1 en tête de P2, à côté de « Marquer versé » accepté pendant « en attente » : c'est le
même geste qui crée les deux cas.

# Contre-vérification du lot 12e-1 — statistiques des commandes

Branche auditée : `origin/lot12e/statistiques` (36cf8d791, rapport `docs/lot12e1-rapport.md`), migration
`20270105000001_l12e1_statistiques.sql`, routes `/api/partner/orders/stats(/export)` et `/api/admin/orders/stats(/export)`,
relevé `.xlsx`. Branche de la contre-vérification : `lot12e/cv-rouges` (jamais fusionnée), tests dans `tests/audit/cv12e1-*`.
Base locale de la CI seulement ; aucun appel au projet distant ; `.env.local` et `.private/` non lus ; branche du lot non
modifiée. Le rapport du lot n'a servi qu'à repérer ses affirmations : chacune est revérifiée dans le code et par un test.

## 1. Verdict

**Livrable après correction de T1a et T1b (moyens), sans urgence de sécurité.** Aucun trou critique ni élevé. Deux écarts d'argent moyens
(T1a, T1b) : une colonne de l'écran et du relevé annonce à la partenaire une reprise sur ses ventes qui n'a pas eu lieu (T1a) ou
qui est partie en créance sans le dire (T1b). Trois faibles (T2-T4). Tout le reste éprouvé (égalité avec la finance sur des
données mêlées, minuit, accès, vie privée, relevé piégé, charge, droits des fonctions, gardes du 13-0) est vert.

| N° | Gravité | Trou | Test rouge |
|----|---------|------|------------|
| T1a | Moyenne | Un paiement de commande arrivé trop tard (ou en double) est remboursé sans avoir été une vente ; les statistiques annoncent sa part faciale « reprise sur les ventes de l'établissement » alors que rien n'a été repris, pour une commande que l'établissement n'a jamais reçue. | `cv12e1-1-trous` T1a |
| T1b | Moyenne | Après un retrait, la reprise d'un remboursement part en créance : les statistiques annoncent la part entière « reprise sur les ventes », le grand livre n'en a rien débité, la créance n'apparaît nulle part et les « ventes en ligne nettes » sont trop hautes. | `cv12e1-1-trous` T1b |
| T2 | Faible | Le relevé « toutes les lignes » est coupé à 500 plats et à 1 000 établissements (et 200 livreurs, 500 plats jamais commandés, 500 partenaires dans les filtres) sans le dire. | `cv12e1-3-statique` T2a, T2b |
| T3 | Faible | Aucune limite de débit sur les quatre routes : un relevé de 366 jours se redemande sans fin. | `cv12e1-1-trous` T3 |
| T4 | Faible (préexistant, rendu visible par le lien du lot) | « Statistiques de ventes » (`/api/partner/stats`), reliée par le lot à « Statistiques des commandes », compte la commande non payée (2 commandes contre 1) et la met dans son panier moyen (2 100 contre 2 000). | `cv12e1-1-trous` T4 |

Aucun trou critique ni élevé : aucune fuite entre partenaires, aucun droit contourné, aucune donnée de client servie,
aucune formule possible dans le relevé, aucune écriture. L'égalité avec la finance (`GET /api/partner/finance`,
`GET /api/partner/stats`, grand livre) tient au franc près sur des données mêlées ; les deux écarts T1 viennent de ce que
la colonne « dont repris sur les ventes de l'établissement » est lue dans `refunds.facial_part` et non dans le grand livre.

## 2. Runs

| Run | Commit | Mode | Résultat |
|-----|--------|------|----------|
| 890 (46260727946) | 5024883bb | rapide : 3 suites cv12e1 + `lot13-0-recopies-generales`, `lot13-0-argent-general`, `hotfix-scripts` | typecheck OK, lint OK ; 4 suites vertes, 2 rouges (seuls les trous) |

Récapitulatif brut (`runs/890-46260727946/verify.log`) :

```
Suite                                           Statut   Durée     Code  Journal
tests/audit/cv12e1-1-trous.test.ts              FAIL     5.1s      1     .test-logs/tests__audit__cv12e1-1-trous.test.ts.log
tests/audit/cv12e1-2-gardes.test.ts             PASS     7.8s      0     .test-logs/tests__audit__cv12e1-2-gardes.test.ts.log
tests/audit/cv12e1-3-statique.test.ts           FAIL     810ms     1     .test-logs/tests__audit__cv12e1-3-statique.test.ts.log
tests/audit/lot13-0-recopies-generales.test.ts  PASS     1.0s      0     .test-logs/tests__audit__lot13-0-recopies-generales.test.ts.log
tests/audit/lot13-0-argent-general.test.ts      PASS     832ms     0     .test-logs/tests__audit__lot13-0-argent-general.test.ts.log
tests/schema/hotfix-scripts.test.ts             PASS     774ms     0     .test-logs/tests__schema__hotfix-scripts.test.ts.log
──────────────────────────────────────────────────────
TOTAL : 6 suite(s) — 4 réussie(s), 2 en échec, 0 expirée(s)
```

Un seul run rapide : chaque test a donné du premier coup le résultat attendu (trous rouges pour la raison écrite dans leur
message, garde-fous verts) ; aucun run complet lancé (consigne).

## 3. Trous

### T1a — paiement trop tard remboursé : reprise annoncée qui n'existe pas (moyenne)

Chaîne (lue dans le code) :

1. `order_payment_confirm` (`20261130000005_l12a_paiement.sql:324`) : commande expirée, déjà payée ou montant différent →
   le paiement passe en `REFUND_PENDING` (jamais `SUCCESS`) et `refund_request` est appelé.
2. `fin_payment_sale_credit` (`20261101000004_lot3_grand_livre.sql:272`) ne crédite qu'un paiement `SUCCESS` : aucune
   écriture VENTE.
3. `refund_request_withheld` (`20261111000005_lot9quater_argent.sql:133`) écrit `facial_part = montant − frais de service`
   (4 000 F pour une commande à 4 000 F).
4. `fin_refund_apply` (`20261101000005_lot3_remboursements.sql:64`) ne débite l'organisateur « que si la vente lui avait
   été créditée » : rien au grand livre.
5. `order_stats_figures` (`20270105000001_l12e1_statistiques.sql:182-188, 199`) additionne `refunds.facial_part` sans
   regarder le grand livre : `refunded_taken_back` = 4 000, `taken_back` = 0, `orders` = 0.

Écran et relevé de la partenaire : « Remboursements aux clients 4 200 F, dont repris sur les ventes de l'établissement
4 000 F », sur une période où elle n'a reçu aucune commande ni rien perdu. Le cas est courant : paiement mobile confirmé après
le délai d'attente de la commande (éprouvé par le test) ; même chemin, lu dans le code (`order_payment_confirm`, branches
« commande déjà payée » et « montant différent »), pour un client qui paie deux fois. Le test du lot (`l12e1-statistiques` C) affirme
`refunded_taken_back = taken_back` mais sa graine ne contient aucun paiement bloqué.

Sortie brute :

```
T1a faits : {"payment":{"status":"REFUNDED","amount":4200},"refunds":[{"amount":4200,"facial_part":4000,"service_part":200}],"ledger_of_payment":0,"figures":{"cash":0,"basket":0,"handed":0,"orders":0,"refunds":1,"refunded":4200,"online_net":0,"taken_back":0,"online_sales":0,"refunded_taken_back":4000,"refunded_by_event_village":200}}
    not ok 1 - T1a — paiement arrivé après le délai : remboursé sans avoir été une vente ; les statistiques annoncent une reprise sur les ventes
      ---
      duration_ms: 411.704064
      type: 'test'
      location: '/home/runner/work/event-village/event-village/tests/audit/cv12e1-1-trous.test.ts:2:2577'
      failureType: 'testCodeFailure'
      error: |-
        « dont repris sur les ventes de l’établissement » (4000) ≠ « Repris sur les ventes » du grand livre (0) : une reprise annoncée sur une commande jamais reçue, que rien n’a reprise
        
        4000 !== 0
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: 0
      actual: 4000
```

Correctif proposé (dans la migration du lot, fonction neuve : aucune recopie) : lire la part reprise dans le grand livre,
remboursement par remboursement, et ne compter comme « remboursement d'une commande » que ceux d'un paiement qui a été
une vente :

```sql
SELECT count(*) AS n, COALESCE(sum(r.amount), 0) AS amount,
       COALESCE(sum(-l.amount), 0) AS facial            -- écriture REMB-<refund> du grand livre (0 si aucune)
  FROM public.refunds r
  JOIN public.payments py ON py.id = r.payment_id AND py.payment_target::text = 'ORDER'
  LEFT JOIN public.finance_ledger l ON l.source_key = 'REMB-' || r.id::text
 WHERE r.created_at >= p_from AND r.created_at < p_to
   AND EXISTS (SELECT 1 FROM public.finance_ledger v WHERE v.source_key = 'VENTE-' || py.id::text)   -- jamais une vente : à part
   ...
```

et montrer à part, à l'administration seulement, « paiements remboursés sans commande (trop tard, en double) ».

### T1b — reprise partie en créance après un retrait (moyenne)

`fin_ledger_debit` (`20261101000004_lot3_grand_livre.sql:192`) ne débite que `LEAST(montant, solde)` ; le reste devient
une créance (`finance_debts`, `REMB-<refund>-CREANCE`) compensée plus tard sur d'autres gains, par des écritures qui ne
sont ni VENTE ni REMBOURSEMENT. Une partenaire qui a retiré ses recettes (retenue désactivée, ou recettes déjà
disponibles) puis refuse ou se voit annuler une commande : les statistiques annoncent la part faciale entière « reprise
sur les ventes », le grand livre n'a rien débité, la créance n'est montrée nulle part et les « ventes en ligne nettes »
restent celles d'avant le remboursement. La route Finances (`breakdown.orders`) dit la même chose que les statistiques :
l'égalité avec la finance tient, mais les deux sont trop hautes du montant de la créance.

Sortie brute :

```
T1b faits : {"refunds":[{"amount":4200,"facial_part":4000}],"debts":[{"amount":"4000.00","source_key":"REMB-55f2d624-1507-48ce-a2a5-4760c4631cab-CREANCE"}],"figures":{"cash":0,"basket":0,"handed":0,"orders":1,"refunds":1,"refunded":4200,"online_net":4000,"taken_back":0,"online_sales":4000,"refunded_taken_back":4000,"refunded_by_event_village":200},"finance_orders":{"grossRevenue":4000,"refunded":0,"netRevenue":4000}}
    not ok 2 - T1b — remboursement après un retrait : la reprise part en créance ; les statistiques annoncent la part entière reprise sur les ventes
      ---
      duration_ms: 692.672369
      type: 'test'
      location: '/home/runner/work/event-village/event-village/tests/audit/cv12e1-1-trous.test.ts:2:5198'
      failureType: 'testCodeFailure'
      error: |-
        « dont repris sur les ventes de l’établissement » (4000) ≠ « Repris sur les ventes » (0) ; créance de 4000.00 F invisible, « Ventes en ligne nettes » = 4000
        
        4000 !== 0
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: 0
      actual: 4000
```

Correctif proposé : ajouter aux chiffres `taken_back_debt` = somme des créances `REMB-<refund>-CREANCE` des remboursements
de la période (lecture de `finance_debts`) ; « Repris sur les ventes » = grand livre + créance ; ligne à part « dont en
créance, à compenser sur vos prochains gains ». Même ajout dans `finance_partner_summary` (lot finance, à décider).

### T2 — relevé coupé en silence (faible)

`order_stats_detail` coupe le relevé à 500 plats (`:221`), 200 livreurs (`:222`, `:349`), 500 plats jamais commandés
(`:397-398`) ; `order_stats_watch` à 1 000 établissements (`:630`) ; les filtres de l'administration à 500 partenaires
(`:612`). Le relevé est annoncé « toutes les lignes » (`:205`, `stats-workbook.ts`) et n'avertit jamais ; le nombre total
est pourtant servi pour les plats (`products.sold`) et les établissements (`watch.venues`). Sur toute la plateforme et
366 jours, 500 plats vendus seront vite dépassés.

Sortie brute :

```
T2a faits : feuille Plats, 503 lignes, « 650 » présent : false
T2b faits : feuille Établissements, « 1200 » ou « 1 200 » présent : false
    not ok 1 - T2a — 650 plats vendus, 500 servis : la feuille « Plats » le dit
      ---
      duration_ms: 20.801738
      type: 'test'
      location: '/home/runner/work/event-village/event-village/tests/audit/cv12e1-3-statique.test.ts:2:4161'
      failureType: 'testCodeFailure'
      error: 'le relevé ne dit pas que 150 plats vendus manquent (500 lignes écrites sur 650 plats vendus)'
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: true
      actual: false
    not ok 2 - T2b — 1 200 établissements, 1 000 servis : la feuille « Établissements » le dit
      ---
      duration_ms: 9.891045
      type: 'test'
      location: '/home/runner/work/event-village/event-village/tests/audit/cv12e1-3-statique.test.ts:2:4808'
      failureType: 'testCodeFailure'
      error: 'le relevé ne dit pas que 200 établissements manquent (1 000 lignes écrites sur 1 200)'
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: true
      actual: false
```

Correctif proposé : `stats-workbook.ts` (`products`, ligne 87 ; `venues`, ligne 122) ajoute une note « 500 premiers plats
sur 650 vendus (les plus vendus d'abord) » quand `top.length < products.sold`, idem pour `watch.items.length <
watch.venues` ; la base sert `couriers_total`, `unsold` (déjà servi) et `filters_total` ; l'écran de l'administration
remplace la liste des partenaires par une recherche au-delà de 500.

### T3 — aucune limite de débit (faible)

Aucune des quatre routes ne limite les appels (`lib/orders/stats-server.ts`, routes `app/api/*/orders/stats*`), alors que
le projet a déjà des quotas par compte sur d'autres routes (connexion, scanner, réservations : `lib/auth/login-guard.ts`,
`app/api/controller/scan/route.ts`, `lib/orders/booking.ts`). Un relevé de 366 jours
coûte environ 0,35 s de base pour une partenaire et 0,85 s pour la plateforme (rapport du lot, 120 000 commandes) ; une
boucle de navigateur suffit à occuper la base.

Sortie brute :

```
T3 faits : {"statuses":[200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200],"ms":774}
    not ok 1 - T3 — relevé de 366 jours demandé 25 fois de suite par la même partenaire : jamais freiné
      ---
      duration_ms: 775.340628
      type: 'test'
      location: '/home/runner/work/event-village/event-village/tests/audit/cv12e1-1-trous.test.ts:2:8407'
      failureType: 'testCodeFailure'
      error: 'aucune limite de débit : 25 relevés de 366 jours servis (200)'
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: true
      actual: false
```

Correctif proposé : quota par compte (par exemple 30 statistiques et 10 relevés par minute), même mécanisme que les
quotas existants, refus 429 « Trop de demandes : réessayez dans une minute. ».

### T4 — deux écrans reliés, deux comptes (faible, préexistant)

`app/api/partner/stats/route.ts:109-113` compte toutes les lignes de `orders` créées dans la période, commandes jamais
payées comprises, et calcule son panier moyen sur `total_amount` de toutes ces lignes (frais de service compris). Les
« terminées » concordent (`order_status` passe bien à `LIVREE` à la remise). Le lot ajoute un lien de cet écran vers
« Statistiques des commandes » : la partenaire voit « Commandes 2, panier moyen 2 100 F » d'un côté et « Commandes
reçues 1, panier moyen 2 000 F » de l'autre pour la même journée.

Sortie brute :

```
T4 faits : {"old_orders":{"total":2,"completed":1,"revenue":2000,"avgBasket":2100,"byStatus":{"EN_ATTENTE":1,"LIVREE":1}},"new_figures":{"orders":1,"handed":1,"basket":2000},"rows":[{"order_state":"REMISE","order_status":"LIVREE"},{"order_state":"EN_ATTENTE_PAIEMENT","order_status":"EN_ATTENTE"}]}
    not ok 1 - T4 — « Statistiques de ventes » (/api/partner/stats) et « Statistiques des commandes » sur la même journée
      ---
      duration_ms: 912.964515
      type: 'test'
      location: '/home/runner/work/event-village/event-village/tests/audit/cv12e1-1-trous.test.ts:2:9255'
      failureType: 'testCodeFailure'
      error: |-
        « Statistiques de ventes » : [commandes, terminées] ≠ « Statistiques des commandes » : [reçues, remises] sur la même journée
        + actual - expected
        
          [
        +   2,
            1,
        -   1
          ]
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected:
        0: 1
        1: 1
      actual:
        0: 2
        1: 1
```

Correctif proposé : la carte « Commandes » de `/partner/stats` lit `order_stats_partner` (mêmes chiffres, une seule
définition) ou disparaît au profit du lien.

## 4. Garde-fous verts

Toutes vertes au run 890 (`tests/audit/cv12e1-2-gardes.test.ts`, `cv12e1-3-statique.test.ts`, gardes du 13-0, 03).

| Garde | Ce qui est éprouvé | Résultat |
|-------|--------------------|----------|
| G1 égalité | Partenaire neuve, deux établissements, dix commandes : retrait payé et remis ; acompte en ligne + solde en espèces ; sur place payée à la remise ; refusée ; annulée par l'équipe à la charge d'Event Village (P1) ; annulée par l'équipe à la charge de l'établissement (P1) ; acompte annulé par l'établissement (remboursement partiel) ; jamais payée ; paiement échoué puis non payée à temps ; annulée par le client (livraison). Ventes, reprises, net = `GET /api/partner/finance` et grand livre ; remboursements (5) = table `refunds` ; espèces = `orders.onsite_amount` ; reçues 8 (les deux non payées exclues), remises 3 ; issues et paiements comptés à la main ; M1 + M2 = M pour les 10 totaux additifs ; courbe = totaux ; administration filtrée (partenaire, établissement) = partenaire. | vert |
| G2 minuit | Commande reçue la veille à 23 h 59 min 30 s et remise le jour ; commande reçue et remise la veille à 23 h 59 min 59,999 s : veille + jour = les deux jours pour chaque total ; 30 jours = deux derniers jours + 28 jours d'avant. | vert |
| G3 accès | Établissement d'autrui (seul, en majuscules, en double paramètre dans les deux ordres, en liste à virgules) ; `partenaire=` et `actor_id=` d'autrui ajoutés à l'adresse (ignorés) ; livreur, client, anonyme sur les quatre routes ; partenaire sur l'administration ; administration sans `payments.read` (route et base) ; acteurs absurdes ; comptes suspendus (administration et partenaire, transaction annulée) ; REST directe des fonctions publiques et privées ; administration avec un établissement d'une autre partenaire. | vert |
| G4 vie privée | Écran partenaire, administration filtrée, administration plateforme, deux relevés : aucun prénom, nom, courriel, numéro, identifiant, adresse, étiquette de table ni numéro de commande des dix clients ; livreur jamais par son nom de famille. | vert |
| G5 relevé piégé | Plats « =1+2 Yassa <b>&amp;</b> », « +SUM(A1) Thiéb + caractère de contrôle U+0007 "cv" », « @cmd\|calc Dibi », « -2-3 … », établissement « =HYPERLINK(…) » : chaînes en ligne, aucun `<f>`, caractère de contrôle retiré, XML échappé ; montants du relevé = réponse de la route. | vert |
| G6 paramètres | 14 adresses absurdes (an 1, an 9999, mois 13, 30 février, dates vides, injection SQL, 5 000 caractères, deux périodes, 766 jours) sur les deux routes : 200, 400 ou 404, jamais 500 ; relevé de 366 jours de toute la plateforme servi. | vert |
| G7 fonctions | 8 fonctions : `search_path=public`, propriétaire `postgres`, STABLE ou IMMUTABLE ; publiques SECURITY DEFINER au seul rôle de service ; private à personne (ni `service_role`), ni PUBLIC ; schéma `private` fermé à anon et authenticated ; écran et relevé ne changent aucune ligne d'argent. | vert |
| S1 écrivain | `=`, `+`, `-`, `@`, contrôle, `<>&"`, demi-caractère isolé ; noms de feuille interdits, trop longs, en double. | vert |
| S2 gardes du 13-0 | Migration dans la fenêtre (≥ 20261231), lot `l12e1`, 8 fonctions lues avec leur corps, aucune n'existait avant ni n'est redéfinie après (rien à déclarer : la garde des recopies est verte parce qu'il n'y a aucune recopie, pas parce qu'elle ne lit pas le fichier), aucune écriture d'argent, aucun SQL dynamique, aucune boucle ; 8 noms d'index neufs. | vert |
| S3 routes | L'acteur vient de la session ; le détail (écran, relevé) est fixé par la route. | vert |
| 13-0 | `lot13-0-recopies-generales` et `lot13-0-argent-general`, cas réels compris. | vert |
| 03-verification | 20 points sur 20 OK avec la migration du lot. | vert |

Sorties brutes (extraits) :

```
G1 états : [["m1","REMISE",true],["m2","REMISE",true],["m3","REMISE",true],["m7","ANNULEE_PARTENAIRE",true],["m4","REFUSEE",true],["m5","ANNULEE_EV",true],["m8","EN_ATTENTE_PAIEMENT",false],["m6","ANNULEE_EV",true],["m10","ANNULEE_CLIENT",true],["m9","EXPIREE",false]]
G1 chiffres : {"cash":8500,"basket":5333,"handed":3,"orders":8,"refunds":5,"refunded":16538,"online_net":10500,"taken_back":12750,"online_sales":23250,"refunded_taken_back":12750,"refunded_by_event_village":3788}
ok 1 - G1 — égalité au franc près sur des données mêlées
G2 veille {"cash":5000,"basket":5500,"handed":2,"orders":2,"refunds":0,"refunded":0,"online_net":0,"taken_back":0,"online_sales":0,"refunded_taken_back":0,"refunded_by_event_village":0} jour {"cash":3500,"basket":5000,"handed":1,"orders":6,"refunds":5,"refunded":16538,"online_net":10500,"taken_back":12750,"online_sales":23250,"refunded_taken_back":12750,"refunded_by_event_village":3788} deux {"cash":8500,"basket":5333,"handed":3,"orders":8,"refunds":5,"refunded":16538,"online_net":10500,"taken_back":12750,"online_sales":23250,"refunded_taken_back":12750,"refunded_by_event_village":3788}
ok 2 - G2 — à cheval sur minuit et sur la fin d’une période
ok 3 - G3 — accès
ok 4 - G4 — vie privée
ok 5 - G5 — relevé : noms piégés
ok 6 - G6 — paramètres absurdes et charge
G7 fonctions : [{"name":"order_stats_admin(jsonb)","nsp":"public","definer":true,"config":"search_path=public","owner":"postgres","volatile":"s","anon":false,"auth":false,"svc":true,"pub":false},{"name":"order_stats_partner(jsonb)","nsp":"public","definer":true,"config":"search_path=public","owner":"postgres","volatile":"s","anon":false,"auth":false,"svc":true,"pub":false},{"name":"private.order_stats_change(numeric,numeric)","nsp":"private","definer":false,"config":"search_path=public","owner":"postgres","volatile":"i","anon":false,"auth":false,"svc":false,"pub":false},{"name":"private.order_ …
ok 7 - G7 — fonctions
    ok 1 - texte en ligne, jamais une formule ; contrôle retiré ; XML échappé ; noms de feuille valides
ok 3 - S2 — migration du lot devant les gardes du 13-0, index, boucles
ok 4 - S3 — routes
    ok 3 - toutes les migrations à partir de 20261231 : recopies conformes au registre
ok 2 - lot 13-0 — garde générale des recopies : migrations réelles
    ok 3 - toutes les migrations à partir de 20261231 : écritures d’argent toutes inscrites au registre
ok 2 - lot 13-0 — garde générale de l’argent : migrations réelles
OK    1A.1 handle_new_user : search_path fixé — search_path=public
OK    1A.1 handle_new_user : téléphone vide ramené à NULL — NULLIF(TRIM(NEW.phone), '')
OK    1A.1 handle_new_user ne lit plus le rôle ni le téléphone des métadonnées — corps de public.handle_new_user
OK    1A.2 otp_codes : aucun privilège pour anon ni authenticated — has_table_privilege
OK    1A.2 otp_codes : aucune politique — aucune
OK    1A.2 otp_codes : RLS activée — pg_class.relrowsecurity
OK    1A.3 aides RLS exécutables par anon et authenticated, STABLE, search_path fixé — is_partner_owner:exec:s, has_role:exec:s, auth_user_role:exec:s, is_superadmin:exec:s, is_admin:exec:s, is_controller:exec:s, ticket_category_private_read:exec:s, controller_assignment_active:exec:s, partner_listed:exec:s, listed_venue:exec:s, product_public:exec:s, product_owner_or_admin:exec:s
OK    1A.3 aucune fonction d'exécution de SQL arbitraire (exec_sql…) — aucune
OK    1A.3 aucune fonction hors liste blanche exécutable par anon / authenticated — aucune
OK    1A.3 privilèges par défaut : EXECUTE retiré à PUBLIC (global) et à anon / authenticated (public) — pg_default_acl
OK    1A.3 RPC métier exécutables par service_role — toutes
OK    1A.3 toute SECURITY DEFINER a un search_path — aucune manquante
OK    1A.3 validate_and_check_in_ticket supprimée — pg_proc
OK    1A.4 aucune politique INSERT / ALL restante sur tickets et payments pour les rôles API — aucune
OK    1A.4 audit_logs : ni INSERT, ni UPDATE, ni DELETE pour anon / authenticated — has_table_privilege
OK    1A.4 politiques d'écriture directe supprimées — aucune
OK    1A.5 event_regisseur_pins : RLS activée, aucun privilège pour anon / authenticated — pg_class / has_table_privilege
OK    1A.5 events sans colonnes regisseur_pin_* — information_schema.columns
OK    1A.5 users_select_policy sans branche « partenaire validé » — users_select_policy: ((id = ( SELECT auth.uid() AS uid)) OR ( SELECT is_admin() AS is_admin))
OK    1A.6 toutes les tables de public ont la RLS — toutes
```

## 5. Points vérifiés et écartés

- **Injection de formule** : l'écrivain n'écrit que des chaînes en ligne (`t="inlineStr"`), jamais `<f>` ; un nom qui
  commence par `=`, `+`, `-`, `@` reste du texte dans Excel, LibreOffice et Google Sheets (G5, S1). Le risque ne
  revient que si l'utilisateur réenregistre le fichier en CSV : hors du lot.
- **Textes très longs** : plats 80 caractères (`20261130000002_l12a_catalogue.sql:221`), établissements 120
  (`20261123000102_l11a_etablissements.sql:86`), partenaires 150 (`app/api/partner/profile/route.ts:61`) : la limite de
  32 767 caractères d'une cellule n'est pas atteignable.
- **Petits nombres** : un créneau de la carte des heures à « 1 commande » ne désigne un client que pour qui voit déjà
  les commandes (la partenaire voit ses commandes ; l'administration avec `payments.read` voit déjà les paiements). Aucune
  donnée nouvelle. À revoir seulement si les statistiques sont un jour ouvertes à un rôle qui ne voit pas les commandes
  (seuil d'affichage, par exemple masquer les cases sous 3).
- **Fuseau et minuit** : Dakar est en UTC toute l'année ; bornes demi-ouvertes partout ; veille + jour = les deux jours (G2).
  Les trois dates de référence (réception, paiement, remise) sont documentées et ne comptent jamais deux fois une commande.
- **Commandes sans établissement** (commandes de billets et anciennes commandes, `venue_id` nul) : leurs paiements ORDER
  éventuels entrent dans les ventes de la partenaire mais pas dans les comptes ; c'est aussi ce que fait la finance ; aucune
  sur un projet neuf.
- **Remboursement en échec** (`refunds.status = FAILED`, renvoyé ensuite) : compté comme remboursement de la période,
  comme le grand livre (écriture REMBOURSEMENT gardée) : cohérent.
- **Index non concurrents** : `CREATE INDEX` sur `orders`, `finance_ledger`, `refunds` bloque les écritures le temps de
  la construction (migration dans une transaction, `CONCURRENTLY` impossible) ; quelques secondes sur un projet neuf ou
  sur les volumes actuels. À planifier hors des heures de service si la migration est appliquée sur un projet chargé.
- **Membres de l'équipe d'une partenaire** : refusés (`FORBIDDEN`) — `order_stats_partner` ne connaît que le
  propriétaire (`partners.user_id`). Pas une fuite ; un besoin peut-être (gérant d'établissement), à décider.
- **Tests modifiés par le lot** (point 7) : seuls `tests/helpers/design-files.ts` (+4 fichiers soumis aux contrôles de la
  charte : plus strict) et `e2e/support/responsive-pages.ts` (+1 page contrôlée, +1 exclusion déléguée à
  `e2e/lot12e1.responsive.spec.ts`, verte aux runs 872 et 883) ; aucune assertion retirée ni affaiblie
  (`git diff 19cff4991...36cf8d791 -- tests e2e`).

## 6. Idées pour les statistiques

1. **Argent vrai de la partenaire** : une ligne « Ce que vous avez touché » = ventes nettes − créances + espèces, avec la
   créance en cours et sa compensation (suite naturelle de T1b), et le même chiffre sur l'écran Finances.
2. **Paiements sans commande** (administration) : paiements arrivés trop tard ou en double, montants rendus, délai
   moyen de remboursement, par opérateur (Wave, Orange Money) : le coût réel des délais d'attente du paiement mobile.
3. **Marge par plat** : la partenaire saisit un coût de revient facultatif ; les statistiques montrent la marge par plat
   et les plats vendus à perte.
4. **Comparaison anonyme** : position de l'établissement par rapport à la médiane de sa ville (temps de réponse, part de
   refus) sans nommer les autres, à partir de 5 établissements comparables.
5. **Prévision du jour** : commandes attendues par heure d'après les mêmes jours des 8 dernières semaines, pour préparer
   les portions et les livreurs.

## 7. Corrections (lot 12e-1, 29/11)

Correctifs sur `lot12e/statistiques` selon les décisions de Fallou du 29/11 (`35b619278`, `f68bb4836`, `690598fbc`,
`1a74b7900`, `b9af1eb43`) ; détail et preuves dans `docs/lot12e1-rapport.md`, section « Correctifs après
contre-vérification ». Les suites de cette contre-vérification sont reprises **sans aucun changement**
(`git diff origin/lot12e/cv-rouges HEAD -- tests/audit/` vide) et passent au vert par le code.

| Trou | Correctif | Résultat |
|---|---|---|
| T1a | remboursements des seules ventes (`VENTE-<paiement>`) ; « dont repris » = écritures `REMB-<remboursement>` du grand livre, plus jamais `refunds.facial_part` ; « Paiements remboursés sans commande » à part, administration seulement | vert (run 914) ; nouveaux tests : paiement en double (`l12e1-statistiques` H), paiement trop tard (J) |
| T1b | part devenue créance à part : « À reprendre sur vos prochaines ventes » ; net = vendu − repris − à reprendre ; Finances corrigé à la même source (`finance_partner_summary` recopiée), tableau de bord et export comptable alignés | vert (run 914) ; `l12e1-statistiques` I : statistiques = Finances = tableau de bord = grand livre + créance |
| T2a, T2b | relevé jusqu'à 10 000 lignes, phrase en tête au-delà, compte sous chaque liste coupée ; « X plats sur Y » et « Voir plus » à l'écran ; recherche de partenaires dans les filtres | vert (run 914) ; `l12e1-statique` S7, `l12e1-statistiques` K et L |
| T3 | quota par compte, mécanisme existant : 20 relevés et 300 consultations par heure ; 429 et « Trop de demandes en peu de temps. Réessayez dans quelques minutes. » | vert (run 914) ; `l12e1-statistiques` M |
| T4 | carte « Commandes » de « Statistiques de ventes » gardée, lue par la même fonction (`order_partner_period_figures` → `order_stats_figures`) | vert (run 914) ; `l12e1-statistiques` N |

Run complet 914 (`923221dae`, `main` à jour) : 684 suites sur 684, dont `cv12e1-1-trous` (T1a, T1b, T3, T4),
`cv12e1-2-gardes` (G1 à G7) et `cv12e1-3-statique` (T2a, T2b et ses 8 contrôles statiques), toutes **vertes sans changement
d'assertion** ; gardes du 13-0 (recopies, argent, bornes) et `03-verification` (`hotfix-scripts`) vertes ; e2e et
responsive verts. Mesure mobile faussée au run 914 (machine de la CI trop rapide, aucune page du lot en cause), refaite au
run 919 : **valide à la première tentative, tous les seuils tenus** : accueil 94 [89 ; 94 ; 93 ; 96 ; 94], fiche 94 [94 ; 94 ; 93 ; 95 ; 94], Mes billets 94 [93 ; 92 ; 94 ; 96 ; 96] (médianes sur 5 passages, seuil ≥ 90).

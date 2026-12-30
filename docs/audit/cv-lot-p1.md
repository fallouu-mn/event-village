# Contre-vérification du lot P1 (paiements : D1, D2, D3)

30/12/2026. Branche `fix/paiement-p1` à `a950daaa53`, comparée à `main` à `96b6318498`. Lecteurs : Fallou, et la session du lot P1.
Lecture seule : aucun code modifié, rien de commité, aucune base interrogée, aucune migration appliquée, aucun run lancé (complets : 0,
rapides : 0).

## Résumé

1. **Verdict : fusionnable après corrections.** Un bloquant, trois importants, huit mineurs.
2. **Bloquant.** Si un administrateur clique « Renvoyer » pendant que la tâche relit les versements, la tâche peut écrire l'échec de
   l'**ancien** envoi sur le **nouveau**. Le partenaire est alors payé et recrédité. Le défaut existait déjà dans `main` ;
   `cashout_settle`, écrite pour ce genre de cas, le laisse passer.
3. **Importants.** Pendant une panne, l'alerte « 3 échecs » peut partir à presque chaque passage de 5 minutes. L'identifiant SamirPay
   d'un envoi réussi peut encore être perdu. Une transaction reçue sur un versement déjà clos ne laisse plus de trace.
4. **Ce qui tient.** Issue et effets dans une seule transaction, crédit unique du partenaire, choix des lignes à reprendre, droits et
   RLS, registres, numérotation, empreintes, ordre de mise en ligne.
5. Les deux migrations ne sont pas appliquées : **corriger dans les mêmes fichiers**, puis recalculer les empreintes du rapport.

**Méthode.** Lecture de tout le diff et de la dernière définition de chaque fonction d'argent appelée. Essai hors du dépôt, dans un
Postgres en mémoire : vraies `cashout_settle`, `cashouts_effects_resume`, `cashout_finalize`, `cashout_admin_decide` et
`fin_ledger_credit`, sur des tables réduites ; frais, avis, mot de passe et droits d'administrateur simplifiés. L'alerte (I-1) a été
chiffrée par un modèle du passage, sans base.

Abréviations : `versements.sql` = `20270316000001_lp1_versements.sql` ; `suivi.sql` = `20270316000002_lp1_suivi_paiements.sql` ;
`service` = `lib/payments/cashout.service.ts` ; `tâche` = `app/api/cron/payments-reconcile/route.ts`.

---

## Bloquant

### B-1. L'échec d'un ancien envoi s'écrit sur le nouveau : partenaire payé **et** recrédité

**Preuve**

- `confirmSent` lit d'un coup jusqu'à 50 lignes (`service:651`), puis les relit une à une chez SamirPay avec l'identifiant **de cette
  première lecture** (`service:659`). Plusieurs secondes peuvent passer entre les deux.
- `cashout_settle` verrouille la ligne, mais ne vérifie que son statut et `send_started_at` (`versements.sql:42-47`). Elle ne sait pas
  **de quel envoi** on lui parle.
- « Renvoyer » remet la ligne à envoyer et efface l'identifiant (`20270310000003_ldroa_argent.sql:193-199`), puis l'envoi repart
  aussitôt. Il n'est permis que si SamirPay dit « échoué » : exactement ce que la tâche s'apprête à lire.

**Scénario (retrait de 10 000 F)**

1. La tâche charge la ligne : `ENVOYE`, transaction T1.
2. Un super-administrateur clique « Renvoyer ». SamirPay dit T1 échouée. T2 part, la ligne est `ENVOYE` avec T2.
3. La tâche arrive à cette ligne, interroge T1, lit « échoué » et appelle `cashout_settle('ECHOUE')`.
4. Réponse `ok`. Retrait `REJECTED`, 10 000 F rendus au solde.
5. T2 réussit. La ligne `ECHOUE` n'est plus jamais relue. Si la réponse de T2 arrive après, elle est refusée (`ALREADY_FINAL`) et ne
   laisse qu'une ligne au journal.

**Résultat de l'essai**

| Cas | Résultat |
|---|---|
| Retrait, T2 déjà enregistrée | `ok: true`, retrait `REJECTED`, crédit `RETRAIT-ANN-…` de 10 000 F, alors que T2 est en route |
| Retrait, T2 encore en vol (`A_ENVOYER` réservé) | même résultat |
| Remboursement | `ECHOUE`, et « Renvoyer » repart **sans relire SamirPay** : client remboursé deux fois |

La fenêtre est courte (quelques secondes, une quinzaine au plus), mais l'administrateur et la tâche visent la même ligne au même
moment. Aucun test du lot ne couvre une décision d'administrateur pendant la tâche.

**Correction proposée**

- `cashout_settle` reçoit l'envoi concerné et refuse sans rien écrire (`STALE_ATTEMPT`) si la ligne, sous verrou, n'est plus sur
  celui-là : `samirpay_transaction_id` attendu pour `confirmSent`, `send_started_at` de la réservation pour `send`.
- `confirmSent` compte ce refus à part : ni échec, ni alerte.
- Un test : ligne lue avec T1, renvoi en T2, puis issue de T1. Attendu : ligne inchangée, aucun crédit.

---

## Importants

### I-1. L'alerte « 3 échecs » peut partir à presque chaque passage pendant une panne

**Preuve**

- Le signalement est unique **par paiement** (`failures_alerted_at`, `suivi.sql:134`), pas par panne.
- La référence de l'avis contient l'heure (`suivi.sql:150`) : deux avis ne sont jamais regroupés.
- Les paiements n'arrivent pas tous à 3 échecs au même passage. Avec un SamirPay qui ne répond pas (4 s par lecture), un passage n'en
  vérifie qu'une dizaine.

**Résultat du modèle, sur 2 heures de panne (24 passages)**

| Situation | Avis envoyés |
|---|---|
| 30 paiements en attente | 4, sur 4 passages de suite |
| 60 paiements en attente | 7, sur 7 passages de suite |
| 1 vente par minute, statut illisible, délai dépassé à chaque lecture | 12 |
| 1 vente par minute, erreur immédiate | **20, à chaque passage dès le 5e** |

Chaque avis est une cloche, une notification et un e-mail, par administrateur. C'est le cas que la demande voulait exclure. Le risque
pour l'argent : une vraie alerte « paiement à vérifier » noyée dans la série. Le test (`lp1-rapprochement.test.ts`, cas 2) ne suit
qu'un seul paiement et ne peut pas le voir.

**Correction proposée.** Un délai global dans `payments_reconcile_alert` : pas de nouvel avis si le précédent a moins d'une heure (ou
plus, au choix de Fallou). Les paiements en attente d'avis restent non signalés et partent groupés dans le suivant. Un test avec un
second paiement qui atteint 3 échecs au passage d'après.

### I-2. Un envoi réussi peut encore perdre son identifiant et redevenir `INCERTAIN`

Le rapport du lot affirme le contraire (§ 1 point 3, et le tableau du § 2).

**Preuve**

- Si `cashout_settle` échoue, une seule écriture de secours est tentée (`service:381`), sans nouvel essai. Si elle échoue aussi, `send`
  lève une erreur. La ligne reste réservée, **sans identifiant**, et passe `INCERTAIN` au bout de 5 minutes (`tâche:144-146`).
- Quand SamirPay répond « en attente », il n'y a que cette écriture. L'erreur levée ne contient pas l'identifiant : il n'est **nulle
  part**, ni en base, ni au journal.
- « Renvoyer » répond alors à l'administrateur « il repartira automatiquement » (`service:599`). C'est faux, et l'argent est parti.
- Le test 3 b ne met en panne que `cashout_settle`, jamais l'écriture de secours.

**Scénario.** La base ne répond plus pendant quelques secondes juste après l'envoi d'un retrait. L'identifiant disparaît. La
protection qui interdit « Constater non versé » quand l'identifiant est connu (`PROVIDER_ID_KNOWN`) ne joue plus : une erreur de
lecture au support, et le partenaire est payé et recrédité.

**Seconde cause possible, vérifiée par l'essai.** Des frais négatifs font échouer les deux écritures (contrainte
`cashouts_samirpay_amounts_chk`). Le client SamirPay rend `netAmount` positif, mais pas `fees`. Rien ne dit que SamirPay en renvoie.

**Correction proposée.** Réessayer l'écriture de secours (3 essais espacés), le dernier avec le statut et l'identifiant seuls. En cas
d'échec final : identifiant dans le journal d'erreurs **et** dans l'erreur levée. Un message honnête dans `adminDecide`. Un test avec
les deux écritures en panne.

### I-3. Versement déjà clos : la transaction reçue ensuite est perdue, ou l'issue est effacée

**Preuve**

- **Trace perdue.** Si la ligne est déjà `CONFIRME`, `cashout_settle` répond `ok: true, already: true` et n'écrit rien
  (`versements.sql:48`, `:65`). `settle` n'y voit aucun conflit. Essai : la transaction T9 n'apparaît nulle part. **Recul par rapport à
  `main`**, où l'identifiant était écrit dans tous les cas.
- **Issue effacée.** Le lot a créé `onlyFrom` pour qu'une issue ne soit « jamais effacée » (`service:168`), mais deux écritures de
  `notSent` ne l'utilisent pas : le blocage (`service:399`) et `INCERTAIN` (`service:414`).

**Scénario.** Un versement bloqué est dans la liste. L'administrateur A clique « Renvoyer », l'envoi dure jusqu'à 15 s. L'administrateur
B, liste déjà ouverte, clique « Marquer versé » : c'est accepté, car seul « Renvoyer » contrôle un envoi en cours
(`20270310000003_ldroa_argent.sql:170` et `:213-221`). Ensuite :

- SamirPay répond « réussi » : le bénéficiaire est payé deux fois, sans aucune trace de la seconde transaction ;
- SamirPay ne répond pas : `CONFIRME` redevient `INCERTAIN`, alors que le remboursement est clos.

**Correction proposée.** Dans la branche « déjà écrite », comparer l'identifiant reçu à celui de la ligne. S'ils diffèrent, ou si la
ligne n'en a pas : journal `CASHOUT_OUTCOME_CONFLICT` et avis aux administrateurs. Ajouter `'A_ENVOYER'` aux deux écritures de `notSent`.

---

## Mineurs

| N° | Constat et preuve | Correction proposée |
|---|---|---|
| M-1 | **La reprise n'isole pas tout.** Le bloc d'erreur fait lui-même un `UPDATE` qui déclenche un avis (`versements.sql:122-126`). Si cet avis échoue, toute la reprise s'annule, à chaque passage. Essai : une ligne malade, la ligne saine n'est jamais reprise. Peu probable, mais plus aucun partenaire ne serait recrédité. | Second bloc protégé autour de cet `UPDATE` |
| M-2 | **Avis sans ligne à ouvrir.** Une reprise en échec prévient les administrateurs, mais la liste exclut `CONFIRME` et les retraits `ECHOUE` (`20261109000007_lot9bis_versements.sql:106-112`), et ne montre un refus à appliquer qu'après 30 min. Si la ligne avait déjà été signalée en retard, aucun avis ne part. Un client déjà remboursé peut recevoir « Remboursement retardé ». | Ajouter ces lignes à la liste, avec un avis propre à la reprise |
| M-3 | **Oubli de la reprise.** L'ancien code laissait un envoi réussi en `INCERTAIN` **avec** identifiant (`main`, `cashout.service.ts:336-359`). Ni `confirmSent` ni la reprise ne le relisent, et le point 5 du script dit OK. Un administrateur peut le régler sans risque : « Renvoyer » relit SamirPay. | Relire aussi `INCERTAIN` avec identifiant, ou compter ces lignes dans le script |
| M-4 | **Issue contraire au journal seulement**, alors qu'elle peut vouloir dire « payé et recrédité ». B-1 montre qu'elle peut arriver. | Avis aux administrateurs |
| M-5 | **Un paiement « à vérifier » peut encore être annulé** : le client clique « Annuler », SamirPay répond « en attente », le webhook le met à vérifier, puis l'annulation s'écrit (`cancel/route.ts:97`). `payment_release` ne lit pas `payment_watch`. Ni livraison ni remboursement ; il reste dans la liste. | Relire `isUnderReview` juste avant de libérer |
| M-6 | **Délai SamirPay réglable sans garde-fou.** Au-delà de 39 s pour `SAMIRPAY_TIMEOUT_MS`, `sendReserveMs` dépasse 45 s : plus aucun versement n'est repris, et la tâche répond 200. Avec 15 s (défaut), l'envoi doit démarrer avant 24 s ; des statuts lents peuvent le repousser à chaque passage. | Plafond dans `lib/env.ts` ; `steps_deferred` répété signalé |
| M-7 | **Le test 4 b annonce plus qu'il ne prouve.** « Les autres versements repris » : dans ce test, les effets sont cassés pour **toutes** les lignes. Il passerait avec M-1. | Casser les effets d'une seule ligne et vérifier l'autre |
| M-8 | **Aucun test de simultanéité** : ni deux reprises en même temps, ni reprise et envoi direct, ni décision d'un administrateur. Le code tient par lecture, sauf B-1 et I-3. | Au moins deux `cashouts_effects_resume` en parallèle |

**Hors lot, à garder pour P2.** Même famille que B-1, dans une fonction que P1 ne touche pas : deux administrateurs qui cliquent
« Renvoyer » ensemble. Le statut lu pour T1 par le second peut être appliqué à T2, envoyée entre-temps par le premier.
`cashout_admin_decide` devrait recevoir l'identifiant que le serveur a relu.

---

## Les dix points demandés

| Point | Résultat |
|---|---|
| 1. `cashout_settle` | Tout ou rien ✔ ; `FOR UPDATE` ✔ ; `NOT_SENT` et `ALREADY_FINAL` ✔ ; aucun champ inventé ✔ ; `SECURITY DEFINER`, `search_path`, `service_role` seul ✔. **Ne vérifie pas l'envoi concerné : B-1** |
| 2. `cashouts_effects_resume` | Aucune ligne soldée à tort. Un remboursement garde toujours le même versement ; « Renvoyer » change les deux dans la même transaction. `INCERTAIN` et bloqué jamais pris ; ligne verrouillée sautée puis relue. Oubli : M-3. Isolement : M-1 |
| 3. Double effet | Deux passages de suite : un seul crédit, vérifié par l'essai (clé unique `RETRAIT-ANN-…`). Deux passages en parallèle : protégés par le verrou, par lecture. Décision d'un administrateur en même temps : **B-1, I-3** |
| 4. `REFUS_A_APPLIQUER` | Valeur de `provider_status`, texte libre sans contrainte. Aucun DDL : « rien à inscrire » est exact |
| 5. `CashoutService.send` | Pas de second envoi automatique. « Jamais `INCERTAIN` » : faux si l'écriture de secours échoue, **I-2** |
| 6. D1 | Paiements et étapes isolés ✔ ; un envoi garde son délai entier ✔ ; attente 4, 9, 19, 29 min ✔. **Alerte répétée : I-1** |
| 7. D3 et `payment_watch` | RLS active, aucune règle, aucun droit client ou partenaire ; `service_role` en lecture seule ✔. Webhook, écran, tâche et succès tardif s'arrêtent ✔. L'annulation d'un événement ne rembourse que `SUCCESS` et `PARTIAL` ✔. Reste M-5 |
| 8. Règles du dépôt | Quatre registres exacts ; aucune fonction d'argent redéfinie ; clé étrangère vers `payments` hors règle (la garde le teste) ; numéros au-dessus de `20270314000003` ✔. Empreintes recalculées : égales à celles du rapport ✔. Le manifeste ne contient pas encore les fichiers, comme le veut la règle. Script exact, sauf M-3 |
| 9. Tests | Aucun retiré, aucune ligne supprimée dans une suite existante, aucun seuil touché ✔. Les essais de base échoueraient sans la correction. Limites : M-7, M-8, I-1, I-2 |
| 10. Mise en ligne | Migrations d'abord : l'ancien code n'est pas touché ✔. **Code d'abord : aucun paiement ne se confirme**, car chaque vérification lit `payment_watch`. L'ordre du rapport est obligatoire |

**Run 1292** relu sur GitHub : complet, `success`, commit `fbc880c761`. Seul le rapport du lot a changé depuis.

---

## Verdict

**Fusionnable après corrections.**

- **Avant d'appliquer les migrations et de fusionner** : B-1, I-1, I-2, I-3, chacun avec son test. M-1 et M-7 vont avec, dans les mêmes
  fichiers.
- **Peuvent attendre P2, avec l'accord de Fallou** : M-2, M-3, M-4, M-5, M-6, M-8.
- **Ensuite** : nouvelles empreintes au rapport du lot, relecture de `cashout_settle` et de `payments_reconcile_alert`, puis un run
  complet (2 sur 4 déjà utilisés par P1).

---

## Relecture des corrections

30/12/2026. Corrections relues de `a950daaa53` à `c6c1411dac` ; run 1295 relu sur GitHub. Lecture seule : aucun code modifié, rien de
commité, aucun run lancé, aucune base réelle interrogée.

### Verdict : **fusionnable**

- **B-1, I-1, I-2, I-3, M-1 et M-7 sont corrigés.** Aucun nouveau bloquant, aucun nouvel important. Quatre mineurs, tous possibles en P2.
- **Ordre obligatoire** : les deux migrations, le script `03-verification.sql`, puis le code. Les deux lignes du manifeste entrent dans le
  commit de fusion.
- **Une consigne avant de « Constater non versé »** un versement incertain : chercher d'abord sa clé dans le journal du serveur (R-1).

**Méthode.** Le vrai `CashoutService` et les vraies fonctions SQL, sur un Postgres en mémoire hors du dépôt, avec les mêmes scénarios sur
l'ancien code puis sur le nouveau. Tables réduites ; frais, avis, mot de passe et droits d'administrateur simplifiés ; réponses de
SamirPay simulées. Les tests du lot, eux, n'ont pas été relancés ici : ils demandent un Supabase local. Leur résultat vient du run 1295.

### 1. Les corrections ferment-elles les scénarios ?

| Constat | Ancien code | Nouveau code | Le test échouerait-il sans la correction ? |
|---|---|---|---|
| **B-1** T1 échoue, T2 en attente | retrait `REJECTED`, 10 000 F rendus alors que T2 est en route | ligne inchangée sur T2, aucun crédit | Oui : il exige `ENVOYE`, aucun crédit et `STALE_ATTEMPT` |
| **B-1** T1 échoue, T2 encore en vol | recrédité ; le succès de T2 est refusé ensuite | rien d'écrit, puis T2 se solde : `PAID`, aucun crédit | Oui, même test |
| **B-1** remboursement | `FAILED`, renvoyable sans relire SamirPay | reste `PENDING` sur T2 | Oui, avec le vrai « Renvoyer » |
| **I-3** marqué versé, puis autre transaction réussie ou en attente | aucune trace | `CONFIRME` gardé, identifiant au journal, un avis | Oui, dans les deux cas |
| **I-3** marqué versé, puis aucune réponse | `CONFIRME` redevient `INCERTAIN` | `CONFIRME` gardé | Oui |
| **I-2** une ou deux écritures en panne | identifiant perdu | identifiant enregistré | Oui |
| **I-2** les trois en panne | identifiant perdu, « il repartira automatiquement » | identifiant au journal du serveur et dans le message | Oui |
| **I-2** frais négatifs | identifiant perdu | identifiant enregistré, sans les frais | Oui |
| **I-1** panne de 2 h, 1 vente par minute, erreur immédiate | 21 avis | **2 avis**, à une heure d'écart | Oui : il attend 0 avis au passage suivant |
| **M-1** ligne malade dont l'avis échoue aussi | toute la reprise s'annule | 1 en échec, 1 reprise | Oui (4 c) |
| **M-7** | effets cassés pour toutes les lignes | une seule ligne cassée, l'autre vérifiée | Oui (4 b) |

La colonne « test » vient de la lecture de chaque assertion, comparée à ce que l'ancien code a donné dans l'essai.

### 2. Les ajouts

- **`cashout_settle`, `p_attempt`** ✔. Comparé sous verrou (`versements.sql:95-108`), avant tout autre contrôle ; absent, la fonction lève
  une erreur. L'heure de réservation est relue de la base, donc comparée à l'identique. La reprise passe celle de la ligne qu'elle a
  verrouillée. `STALE_ATTEMPT` n'est compté ni comme échec, ni comme alerte.
- **`payments_reconcile_alert`** ✔. Verrou, puis une heure depuis le dernier avis (`suivi.sql:137-140`). La guérison d'un paiement
  n'efface pas cette heure. Ceux qui attendent partent groupés : 60 dans le second avis de l'essai. Les avis « paiement à vérifier » ne
  sont pas freinés.
- **`cashout_second_transaction`** ✔, sauf R-2. Ne modifie aucun versement. Résultats de l'essai :

| Versement « marqué versé » | Signalé ? |
|---|---|
| même transaction, référence `TX…` rendue par SamirPay (réussie ou en attente) | non ✔ |
| même transaction, identifiant saisi en majuscules | non ✔ |
| marqué versé pendant la relecture de la tâche, puis réussi | non ✔ |
| écriture faite mais réponse de la base perdue, puis nouvel essai | non ✔ |
| autre transaction | oui, une fois ✔ |
| même transaction, référence `TX…` saisie, mais **non rendue** par SamirPay | **oui, à tort** : R-2 |

### 3. Nouvelles failles, registres, empreintes

- **Droits** ✔ : les fonctions du lot restent `SECURITY DEFINER`, `search_path` fixé, `service_role` seul.
- **Registres** ✔ : entrées exactes et citées au rapport. `cashout_second_transaction` n'écrit aucune table d'argent et n'appelle aucun
  écrivain : rien à inscrire. Aucun `EXECUTE`, aucun déclencheur, inventaire TypeScript inchangé.
- **Gardes relancées hors du dépôt** : recopies, argent, manifeste, registres, règles RLS et `lp1-statique`, 128 tests, tous verts.
- **Empreintes** ✔ recalculées sur le contenu commité : `0b8ed70d…` et `0e251880…`, égales à celles du rapport. Manifeste pas encore
  complété, comme le veut la règle.
- **Run 1295** ✔ : complet, tous ses jobs verts, commit `654b3cdc58`. Seul le rapport du lot a changé depuis.

### Mineurs restants (P2)

| N° | Constat et preuve | Proposition |
|---|---|---|
| R-1 | **Identifiant au journal du serveur seulement** quand les trois écritures échouent hors d'un « Renvoyer » (tâche, annulation, remboursement direct). L'administrateur ne voit qu'un versement `INCERTAIN`, et « Constater non versé » reste permis : sans lire ce journal, il pourrait recréditer un partenaire déjà payé. C'est la limite connue d'I-2, écrite au rapport du lot. | Consigne ci-dessus ; en P2, la rappeler sur l'écran |
| R-2 | **Faux avis possible** : si l'administrateur saisit la référence `TX…` et que SamirPay ne la rend pas, la même transaction passe pour une seconde. Le client la traite comme facultative (`http-client.ts:323`). L'avis dit « peut-être », aucun argent ne bouge. Le cas où la référence est rendue n'a pas de test : `cv-meme` ne couvre que l'identifiant. | Un test avec référence ; dire dans l'avis de comparer aussi la référence |
| R-3 | **Marqué versé, puis aucune réponse de SamirPay** : l'argent est peut-être parti deux fois, mais seul le journal le dit, sans avis (`service:498-499`). Même famille que M-4. | Le traiter avec M-4 |
| R-4 | **T1 réussit après un « Renvoyer » alors que T2 n'est pas encore partie** (solde illisible ou insuffisant) : l'avis part, mais rien ne retient T2, envoyée à un passage suivant. Par lecture. Il faut que SamirPay ait d'abord dit T1 échouée. | Bloquer la ligne quand une seconde transaction arrive sur un versement encore à envoyer |

M-2, M-3, M-4, M-5, M-6, M-8 et le double « Renvoyer » restent ouverts, comme convenu ; ils sont bien repris au § 8 du rapport du lot.

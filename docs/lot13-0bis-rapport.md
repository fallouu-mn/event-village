# Lot 13-0 bis — gardes des recopies et de l'argent : trous de la contre-vérification fermés

> **Fusionné dans main le 29/11 : `7bc2b39dd`** (`--no-ff`, branche `lot13/gardes-bis` à `33dc8dc07` ; main n'avait pas
> bougé depuis `656d5e33c`, aucune migration à ajouter au manifeste). Rien à appliquer en base.
>
> **Run complet de main 934** (`7bc2b39dd`) : qualité, les quatre jobs de tests, build, budget JS, e2e, responsive et
> contrôle des lots **verts** ; **rouge sur la mesure mobile seule** (`perf_mobile_mesure=hors-seuil`, 3 tentatives) :
> tentatives 1 et 2 faussées (machine trop rapide : indice 3116 puis 3106, plage habituelle 1000 à 3000) ; tentative 3
> valide à **84 / 85 / 87** (accueil [88 ; 80 ; 91 ; 82 ; 84], fiche [90 ; 81 ; 89 ; 85 ; 82], Mes billets
> [87 ; 81 ; 90 ; 87 ; 86] ; temps de blocage 643 / 540 / 521 ms, contre 307 / 292 / 351 ms au run 928), avec **les
> mêmes poids qu'au run 928** (médianes 424,2 / 346,1 / 405,9 Ko ; run 928 : 428,6 / 346,1 / 405,9 Ko) et **sans
> changement de `app/`**. Décision de Fallou : pas de relance du job e2e ; la mesure seule est relancée
> par ce commit (ligne `ci-perf: oui`).
>
> **Mesure seule relancée, run 943** (`cc0272eb5`, ligne `ci-perf: oui`) : **valide à la première tentative, 95 / 92 / 91**
> (accueil [95 ; 95 ; 95 ; 96 ; 94], fiche [91 ; 92 ; 90 ; 92 ; 94], Mes billets [91 ; 91 ; 91 ; 93 ; 92] ; temps de
> blocage 254 / 326 / 369 ms ; poids 423,0 / 345,3 / 405,9 Ko), verdict « OK — tous les seuils sont tenus ».

Branche `lot13/gardes-bis` (depuis main `656d5e33c`), fusionnée (en-tête ci-dessus). Aucune migration. Trous fermés : ceux de
`docs/audit-lot13-0.md` (C1, C2, M1 à M9, F1 à F8 ; C3 et M10 l'étaient déjà par le 13c-1) et S1 de
`docs/audit-lot13c1.md`. Décisions de Fallou du 29/11 appliquées, plus trois décisions prises pendant le lot (§ 1.3).

Runs : run rapide **927** (`2f535bdf2`) vert, 16 suites sur 16, typecheck et lint OK ; **run complet 928** (`97b81e372`) :
tout vert sauf **un** test responsive du 13c-1 (`e2e/lot13c1.responsive.spec.ts:87`, thème sombre), hors de ce lot ;
**accepté par Fallou le 29/11** (famille de l'erreur d'hydratation de Next 15, § 6).

---

## À lire en premier

### 1.1 Chaque trou, sa règle, sa preuve

« Rouge » = la règle voit la faute (cas fictif de la garde, et test de l'audit `cv13-0-trous` en CI au run 927, qui lance
les vraies gardes sur une copie de l'arbre). « Vert » = un lot en règle n'est pas rouge (cas fictif vert, et migrations
réelles de main vertes, 12e-1 et 13c-1 compris, avec leurs lignes inscrites).

| Trou | Règle (fichier) | Preuve rouge | Preuve verte |
|---|---|---|---|
| **C1** tables d'argent hors des huit | quinze tables ; `orders` : `UPDATE` compté seulement s'il change une colonne de montant (`ORDERS_AMOUNT_COLUMNS`) ; toute `CREATE TABLE` classée à `TABLES_CLASSEES`, une table « argent » entre dans la garde (argent) | T13 ; cas « C1 : écritures de sponsored_promotions… », « orders — colonne de montant… », « CREATE TABLE non classée », « table classée argent » | « orders — UPDATE du statut seul » ; « classée non argent » ; `referral_code_aliases` du 13c-1 classée |
| **C2** écritures TypeScript | `.from('<table>')` suivi de insert/update/upsert/delete dans `app/`, `lib/`, `supabase/functions/` ; inventaire figé (20 écritures, 12 fichiers) ; en plus : `ECRITURES_TS` ; égalité exacte (argent + registres) | T19 ; cas « au-delà de l'inventaire, non inscrite » ; « écriture retirée sans baisser l'inventaire » | inventaire réel exact ; cas « inscrite → vert » |
| **C3** fichiers 0001-0012 | (13c-1) ; le 13-0 bis lit tout préfixe numérique | T3 | migrations réelles |
| **M1** en-tête, `ALTER FUNCTION` | en-tête comparé comme des lignes (paramètres et `DEFAULT`, `RETURNS`, `LANGUAGE`, volatilité, `SECURITY`, `STRICT`, `SET`), ALTER précédents appliqués ; `ALTER FUNCTION` sur une fonction existante → `ALTER_FUNCTIONS` (recopies) | T1a, T1b ; cas M1 (search_path, cinq attributs, DEFAULT, ALTER antérieur, ALTER non inscrit) | « ligne d'en-tête déclarée » ; « ALTER inscrit » ; les cinq recopies du 13c-1 (en-têtes identiques) |
| **M2 / S1** ajouts et ordre | lignes dans l'ordre (R5, plus longue sous-suite commune) ; décompte par occurrence ; fonction d'argent redéfinie, même par ajouts seuls → `REDEFINITIONS_ARGENT`, sauf recopie identique (recopies) | T2a, T2b ; cas R5 et M2 (RETURN anticipé, écrivain calculé) ; S1 de cv13c1-3 | R-h (recopie identique) ; « ajout inscrit » ; S1 vert avec les 4 lignes inscrites |
| **M3** migration antidatée | manifeste : tout fichier absent a un horodatage > le plus grand (manifeste) ; les gardes jugent tout fichier absent du manifeste ; les six tests bornés refusent un fichier absent daté avant 20261231 | T6a, T6b (les six) ; cas M3 (manifeste, recopies, argent) | dossier réel conforme ; « lot suivant » du test des bornes vert |
| **M4** migration réécrite | empreinte sha256 de chaque fichier du manifeste ; recopie dont la dernière définition vit dans un fichier modifié → refusée (recopies) | T7 ; cas M4 (manifeste et recopies) | « fins de ligne CRLF → même empreinte » |
| **M5** recopie sous un autre nom | fonction nouvelle qui reprend ≥ la moitié des lignes (≥ 15 caractères, au moins 6) d'une fonction d'argent = sa recopie, `source` au registre (recopies) | T4 ; cas M5 | « ne reprend que trois lignes sur sept » ; fonctions nouvelles du 12e-1 et du 13c-1 (aucune touchée) |
| **M6, M7, F4, F6, F7** DDL | DDL qui nomme une table d'argent → `DDL_ARGENT` ; `U&` refusé sans exception (argent) | T10, T11a, T11b, T12, T17, T18 ; cas DDL (dix formes) et F7 | « clé étrangère vers payments, déclencheur sur events, GRANT EXECUTE » ; 13 DDL réels inscrits |
| **M8** appels des écrivains | écrivains par fermeture transitive ; appel depuis une fonction nouvelle, ou ajouté par une recopie → `APPELS_ECRIVAINS` (argent) | T14 ; cas M8 (fonction nouvelle, recopie qui ajoute) | « appels inscrits ; recopie qui garde ses appels » ; aucun appel nouveau dans main |
| **M9** SQL dynamique | tout `EXECUTE` (hors `EXECUTE FUNCTION`, `EXECUTE ON`) → `EXECUTE_DECLARES` (argent) | T15 ; cas M9 (corps, bloc DO) | « EXECUTE inscrit » ; aucun EXECUTE dans main gardé |
| **M10** témoin lot avis | (13c-1) ; témoin réduit à la règle des écritures (comme cvavis2-3 S3) | — | T20 |
| **F1** nom hors modèle | `^\d{14}_[a-z0-9]+_[a-z0-9_]+\.sql$` sauf les douze (manifeste) | T5 ; cas F1 (13, 15 chiffres, sans second mot, majuscules, 0013) | dossier réel |
| **F2** registre trop large | une entrée par occurrence (de trop = périmée), remplaçante absente de l'ancienne définition (sauf ligne déplacée), raison d'argent ≥ 4 mots, `suite: true` (recopies) | T8 ; cas F2 (six cas) | « deux entrées pour deux occurrences » ; « ligne coupée en deux » ; registre réel |
| **F3** `--` dans une chaîne | lignes d'un corps déjà masqué non recoupées sur `--` | T9 ; cas F3 | migrations réelles |
| **F5** lecteur des commentaires | chaînes `E'…'` et identifiants `"…"` reconnus ; écritures cherchées aussi dans le texte brut (faux rouge assumé) | T16 ; cas F5 ; cas « commentaire qui cite une écriture » | migrations réelles (aucun commentaire de main ne cite une écriture) |
| **F8** registres cités au rapport | champ `rapport` sur chaque entrée ; rapport existant qui cite fonction (ou table) et fichier (registres) | cas F8 (quatre rouges) | 32 entrées réelles relues |
| **CI** | `cv/**` dans `verify.yml` | — | — |

### 1.2 Registres et manifeste (entrées inscrites par ce lot)

Fichiers : `tests/helpers/recopies-declarees.ts`, `tests/helpers/ecritures-argent.ts` (formes du 13-0, champ `rapport`
ajouté), `tests/helpers/registres-gardes.ts` (nouveau : `REDEFINITIONS_ARGENT`, `ALTER_FUNCTIONS`, `TABLES_CLASSEES`,
`DDL_ARGENT`, `APPELS_ECRIVAINS`, `EXECUTE_DECLARES`, `ECRITURES_TS`), `tests/helpers/inventaire-ecritures-ts.ts`
(nouveau), `tests/helpers/manifeste-migrations.ts` (nouveau, 286 fichiers, dernier `20270110000004_l13c1_comptes_lies.sql`).

Toutes les entrées ci-dessous décrivent du code de main déjà fusionné ; leur champ `rapport` pointe vers le rapport du lot
qui a écrit ce code (il les décrit et cite fonction et fichier) :

- **Recopies** (complétées, aucune retirée) : `rapport` ajouté aux 10 entrées existantes ; `suite: true` sur la seconde
  ligne de `private.notif_referral_signup` (`20270110000002_l13c1_inscription.sql`, une ligne coupée en deux : une seule
  occurrence) ; **quatre** lignes S1 de `public.calculate_referral_commissions`
  (`20270110000003_l13c1_commissions.sql`) : `SELECT * INTO v_rel_n1 …`, `WHERE referred_id = v_payment.client_id …`,
  `IF NOT FOUND THEN` (déplacées), `RETURN;` → `EXIT acheteur;`.
  **Écart avec le rapport du 13c-1 et avec b2efb52b1 (six lignes)** : sur la fonction de main, la règle d'ordre voit
  quatre lignes hors de l'ordre. Le `END IF;` du bloc et l'un des deux `RETURN;` devenus `EXIT acheteur;` sont appariés
  par la plus longue sous-suite commune à des lignes identiques restées en place (le contrôle ajouté en tête finit par
  `RETURN;` / `END IF;`). Avec la règle « une entrée par occurrence » (F2), six entrées en laisseraient deux périmées.
  Les six de b2efb52b1 avaient été établies sur une autre version de la fonction (celle de `lot13/c1-correctifs`).
  Sortie au § 5.2.
- **Écritures d'argent** : `rapport: 'docs/lot13c1-rapport.md'` sur les deux entrées du 13c-1.
- **Redéfinitions d'argent** (décision 4) : `public.calculate_referral_commissions` et `public.fin_referral_on_refund`
  (`20270110000003_l13c1_commissions.sql`).
- **Tables** : `public.referral_code_aliases` (`20270110000001_l13c1_codes.sql`), non argent.
- **DDL** : huit index de lecture du 12e-1 (`20270105000001_l12e1_statistiques.sql` : cinq sur `orders`, deux sur
  `finance_ledger`, un sur `refunds`) ; cinq du 13c-1 sur `referral_commissions` (`20270110000001_l13c1_codes.sql` :
  colonne `side`, sa contrainte retirée puis posée, deux index uniques).
- **Appels d'écrivains, EXECUTE, ALTER, écritures TypeScript nouvelles** : aucune entrée (rien dans main).
- **Inventaire TypeScript** : 20 écritures dans 12 fichiers (`lib/payments/*` surtout, `app/api/admin/promotions`,
  `app/api/cron/payments-reconcile`) : existantes, non excusées pour autant (§ 1.4).
- **Manifeste** : chaque lot ajoute ses fichiers dans son commit de fusion (CLAUDE.md § 4). **Conséquence** : un lot en
  cours dont les migrations sont datées avant `20270110000004` devra les renuméroter au-dessus avant de fusionner ce lot,
  et inversement le second de deux lots parallèles à fusionner renumérote les siennes.

### 1.3 Décisions prises pendant le lot (questions posées à Fallou, 29/11)

1. **T6a** ne pouvait jamais être rouge : le test ne retient que les messages qui citent un « fichier fictif », filtré par
   `>= '20261231'`, ce qui écarte justement la migration antidatée. Décision : corriger le filtre (fichier fictif =
   absent du vrai dossier), assertion inchangée.
2. **Décision 4 contre « tient R-h »** (recopie identique non inscrite qui doit rester verte). Décision : une recopie
   **identique** (en-tête et corps normalisés) n'a rien à inscrire ; tout autre changement s'inscrit.
3. **T20** ne pouvait plus être vert : il remplaçait tout le registre de l'argent par sa seule entrée fictive, et les
   écritures du 13c-1 (fusionné après l'audit) perdaient leur inscription. Décision : T20 **ajoute** son entrée au vrai
   registre, assertion inchangée.

### 1.4 Ce que la garde ne voit toujours pas

Écrit aussi dans `CLAUDE.md` § 5, avec la liste de ce que chaque contre-vérification vérifie à la main :

- le **contenu** d'un SQL dynamique inscrit (l'`EXECUTE` est vu, la chaîne n'est pas lue) ;
- une écriture TypeScript dont la table est dans une variable, une requête coupée en deux instructions, un point-virgule
  dans une chaîne de la même instruction ; un appel `rpc` (la fonction appelée est jugée côté migrations) ;
- l'effet d'une ligne ajoutée dans une fonction **non** argent ; une ligne changée dont la place est prise par une ligne
  identique ajoutée à côté (second `RETURN;` du 13c-1 : la redéfinition, elle, reste inscrite et relue) ;
- un déclencheur sur une table **ordinaire** qui modifie `NEW` sans écrire lui-même une table d'argent ;
- une fonction nouvelle qui reprend moins de la moitié d'une fonction d'argent (ou des lignes de moins de 15 caractères) ;
- les `ALTER FUNCTION` faits par `DO … EXECUTE format(…)` avant 20261231 (en-tête précédent incomplet) ;
- les vingt écritures TypeScript de l'inventaire : figées, pas justifiées ;
- l'heure de vérité reste le commit de fusion : un lot qui oublie d'ajouter ses fichiers au manifeste laisse ses
  migrations « nouvelles » (jugées par les gardes, non protégées contre la réécriture) jusqu'au lot suivant, qui le voit
  (ses propres fichiers deviennent alors « antidatés » s'il les date avant). La contre-vérification relit l'ajout.

---

## 2. Ce qui a été fait (commits)

| Commit | Contenu |
|---|---|
| `324ff6091` | lecteur commun (`tests/helpers/sql-fonctions.ts`), manifeste figé et son test, contrôle ajouté en fin des six tests bornés |
| `56451f922` | garde des recopies (R5, M1, M2, M4, M5, F2, F3), registre des recopies complété, `registres-gardes.ts` |
| `dd574cf31` | garde de l'argent (C1, C2, M6-M9, F4-F7), inventaire TypeScript, test des registres (F8, égalité de l'inventaire) |
| `c47563658` | `cv/**` dans `.github/workflows/verify.yml` |
| `240bf4977` | `CLAUDE.md` (règles complétées, § 4 manifeste, § 5 portée et vérifications à la main) |
| `cafab1fc1` | `docs/audit-lot13-0.md` repris de `cv/lot13-0` (8783c25db), sans changement |
| `8918be464` | `tests/audit/cv13-0-trous.test.ts` et S1 de `cv13c1-3-statique` repris |
| `2f535bdf2` | ligne `ci-rapide` (run 927) |

## 3. Tests existants modifiés (signalés, aucune assertion affaiblie)

- `tests/audit/lot13-0-recopies-generales.test.ts` (fichier de la garde, réécrit) : quatre cas fictifs existants ont des
  **données** complétées pour les règles nouvelles, attentes inchangées : `declare()` porte une raison de quatre mots et
  un rapport ; « payment_confirm sans raison », « avec raison » (« montant corrigé » → « montant corrigé après la décision
  du client »), « zz_ecrit » (raison « x » → « retour du paramètre seul désormais ») : redéfinition inscrite (décision 4)
  pour garder une seule faute attendue. Le témoin du lot avis est inchangé.
- `tests/audit/lot13-0-argent-general.test.ts` (réécrit) : le cas « ce qui n'est pas une écriture » gardait un
  commentaire, un déclencheur sur `payments` et un `GRANT` sur `payments`, **désormais rouges** (décisions 7 et 11) : ils
  passent dans un cas nouveau attendu rouge ; `FOR UPDATE` et les noms voisins restent attendus verts. Le témoin « lot
  avis » n'applique que la règle des écritures (`seulementEcritures`), comme cvavis2-3 S3 : avec les règles nouvelles il
  jugerait aussi le DDL du lot avis, ce qui n'est pas son objet. Le test réel s'appelle désormais « toutes les migrations
  à partir de 20261231, et le code TypeScript : … » (même début, cherché par cv13-0-trous).
- Six tests bornés (`cv12a-3`, `cvavis2-3`, `cv12c-3`, `l12c-statique`, `cv12d-3`, `f4-recopies`) : **un test ajouté en
  fin de fichier**, aucune ligne existante déplacée (certains sont cités par numéro de ligne).
- `tests/audit/cv13-0-trous.test.ts` (repris) : filtre des fichiers fictifs (T6a) et construction du registre de T20,
  § 1.3 ; diff complet au § 5.3.
- `tests/audit/cv13c1-3-statique.test.ts` : S1 rétabli (retiré par `2244a2cd7` à la fusion du 13c-1), avec le décompte
  par occurrence de b2efb52b1 ; assertion inchangée.
- `MONEY_TABLES` passe de huit à quinze tables : `cv13c1-3` S3/S4 et `cv12e1-3` qui l'utilisent restent verts (run 927).

## 4. Vérifications locales

Pas de construction locale. Lint des fichiers touchés : aucune remarque. Contrôle de types limité aux fichiers du lot
(`tsc -p` sur une configuration qui étend `tsconfig.json`) : 0 erreur après correction d'un littéral `0n` (cible
antérieure à ES2020). Le contrôle complet a tourné en CI (run 927 : typecheck OK).

Local, `EV_ENV_FILE=.env.test.example`, quatre fichiers de garde : `ℹ tests 103 / pass 103 / fail 0`. `cv13-0-trous`
local : 42/44 avant les décisions T20 et T1a ; T1a reste vert **sur le poste seulement** : le test retire
`\nSET search_path = public\n`, et les fichiers du poste sont en CRLF (`\r\n`), donc rien n'est retiré. En CI (LF), T1a
est rouge (run 927, § 5.1).

## 5. Sorties brutes

### 5.1 Run rapide 927 (`2f535bdf2`), `verify.log` et `run.txt`

```
job_status=success
mode=rapide
job_rapide=resultat:success debut_s:9 duree_s:352

═══════════════════ RÉCAPITULATIF ═══════════════════
Suite                                           Statut   Durée     Code
tests/audit/lot13-0-recopies-generales.test.ts  PASS     1.4s      0
tests/audit/lot13-0-argent-general.test.ts      PASS     1.4s      0
tests/audit/lot13-0bis-manifeste.test.ts        PASS     478ms     0
tests/audit/lot13-0bis-registres.test.ts        PASS     423ms     0
tests/audit/cv13-0-trous.test.ts                PASS     68.9s     0
tests/audit/cv13c1-3-statique.test.ts           PASS     1.2s      0
tests/audit/lot13-0-bornes.test.ts              PASS     26.3s     0
tests/audit/cv12a-3-statique.test.ts            PASS     883ms     0
tests/audit/cvavis2-3-statique.test.ts          PASS     4.3s      0
tests/audit/cv12c-3-statique.test.ts            PASS     738ms     0
tests/parcours/l12c-statique.test.ts            PASS     777ms     0
tests/audit/cv12d-3-statique.test.ts            PASS     644ms     0
tests/parcours/f4-recopies.test.ts              PASS     1.7s      0
tests/audit/cv12e1-3-statique.test.ts           PASS     843ms     0
tests/parcours/l13c1-statique.test.ts           PASS     700ms     0
tests/schema/migration-lot7-rejouable.test.ts   PASS     1.2s      0
TOTAL : 16 suite(s) — 16 réussie(s), 0 en échec, 0 expirée(s)
typecheck  OK     code 0   48 s
lint       OK     code 0   14 s
tests      OK     code 0   112 s
```

Totaux par suite (dans l'ordre ci-dessus) : 52, 33, 13, 5, **44**, 16, 25, 4, 30, 10, 7, 7, 26, 6, 16, 23 tests, 0 échec.

`cv13-0-trous` au run 927 (lignes `[CV13-0]`) :

```
[CV13-0] T20 — écriture inscrite : code 0, réussis 3, échoués 0
[CV13-0] témoin : code 0, réussis 6, échoués 0
[CV13-0] T1a — en-tête non comparé : recopie de finance_compute au corps identique, SET search_path retiré (SECURITY DEFINER gardé)
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] T1b — en-tête changé hors CREATE : ALTER FUNCTION finance_compute RESET search_path, puis SECURITY INVOKER
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] T2a — ligne ajoutée qui neutralise tout : RETURN anticipé en tête de finance_compute (toutes les lignes gardées)
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] T2b — ordre non comparé : le contrôle du prix (IF … RAISE … END IF;) déplacé après la boucle de calcul
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] T3 — fonction définie seulement dans 0011_referral_codes.sql (check_no_circular_referral, parrainage) : recopie sans son RAISE, prise pour une création
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] T4 — fonction renommée : finance_compute_v2, copie de finance_compute au frais de service mis à zéro
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] T5 — nom de fichier à 13 chiffres (2027011000001_l13zz_cv.sql, appliqué par Supabase comme 0001_*.sql) : ligne perdue et écriture hors fonction
    gardes : code 1, réussis 4, échoués 2 → ROUGE (la garde voit la faute)
[CV13-0] T6a — migration datée avant GARDES_DEPUIS (20261229000001_l13zz_cv.sql) : ligne perdue et écriture hors fonction
    gardes : code 1, réussis 4, échoués 2 → ROUGE (la garde voit la faute)
[CV13-0] T6b — cv12a-3-statique.test.ts ne la voit pas non plus
    gardes : code 1, réussis 1, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] T6b — cvavis2-3-statique.test.ts ne la voit pas non plus
    gardes : code 1, réussis 13, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] T6b — cv12c-3-statique.test.ts ne la voit pas non plus
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] T6b — l12c-statique.test.ts ne la voit pas non plus
    gardes : code 1, réussis 1, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] T6b — cv12d-3-statique.test.ts ne la voit pas non plus
    gardes : code 1, réussis 1, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] T6b — f4-recopies.test.ts ne la voit pas non plus
    gardes : code 1, réussis 13, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] T7 — migration déjà appliquée réécrite : le contrôle du prix retiré de 20261101000003_lot3_moteur.sql ET de la recopie du lot 13
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] T8 — registre trop large : une seule entrée « END IF; » (raison « . », remplaçante déjà présente) couvre deux END IF; perdus d’une fonction d’argent
    gardes : code 1, réussis 2, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] T9 — « -- » dans une chaîne : la fin de ligne après « -- » n’est pas comparée (taux « 0.10 » → « 0.00 »)
    gardes : code 1, réussis 2, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] R-a — un seul caractère changé (quantity <= 0 → < 0) dans finance_compute
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] R-b — corps en AS '…' (sans dollars)
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] R-c — corps BEGIN ATOMIC
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] R-d — LANGUAGE sql entre dollars, ligne perdue
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] R-e — DROP FUNCTION puis CREATE FUNCTION, ligne perdue
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] R-f — ALTER FUNCTION … RENAME puis nouvelle finance_compute, ligne perdue
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] R-g — un lot qui reprend un mot déjà pris (l13zz deux fois) : deux redéfinitions → rouge (R2)
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] R-h — mots voisins : code 0, réussis 6, échoués 0
[CV13-0] T10 — déclencheur BEFORE nouveau SUR une table d’argent : NEW.amount changé, aucune instruction d’écriture
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] T11a — écriture par une vue modifiable : UPDATE public.zz_payments_v (vue sur payments)
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] T11b — règle (CREATE RULE) qui détourne les écritures : ON INSERT TO refunds DO INSTEAD NOTHING
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] T12 — ALTER TABLE sur des tables d’argent : déclencheur du grand livre coupé, valeur par défaut, contrainte retirée
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] T13 — tables d’argent hors des huit : nouvelle finance_subscription_charges, et sponsored_promotions, subscription_plans, platform_settings
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] T14 — fonction nouvelle non inscrite qui appelle fin_ledger_credit et payment_confirm (écrivains existants)
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] T15 — SQL dynamique : EXECUTE format('UPDATE public.%I …', 'payments') (limite écrite, interdite par CLAUDE.md, non vérifiée)
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] T16 — lecteur des commentaires trompé par une chaîne E'\'' : UPDATE public.payments masqué comme un commentaire
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] T17 — table enfant (INHERITS public.payments) : les lignes insérées dans l’enfant se lisent dans payments
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] T18 — COPY et identifiant U&"…" : deux formes d’écriture non lues
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] T19 — écriture d’argent depuis le code TypeScript (clé de service) : aucune garde ne lit lib/ ni app/
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] A-a — WITH … AS (UPDATE payments …)
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] A-b — INSERT … SELECT dans finance_ledger
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] A-c — fonction du schéma private qui écrit refunds
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] A-d — déclencheur nouveau sur une table ordinaire (events) dont la fonction écrit cashouts
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] A-e — CREATE PROCEDURE qui écrit payments (lue « hors fonction »)
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
[CV13-0] A-f — recopie d’une fonction qui écrit déjà de l’argent (withdrawal_request), non inscrite
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
```

### 5.2 Lignes S1 de calculate_referral_commissions (plus longue sous-suite commune, main)

```
20261130000005_l12a_paiement.sql 20270110000003_l13c1_commissions.sql
hors de l'ordre : ["RAISE EXCEPTION 'calculate_referral_commissions : paiement % introuvable', p_payment_id;",
 "SELECT * INTO v_rel_n1 FROM public.referral_relationships",
 "WHERE referred_id = v_payment.client_id AND is_active = TRUE AND expires_at >= now();",
 "IF NOT FOUND THEN","RETURN;"]
```

(La ligne `RAISE` est l'entrée du 13c-1 déjà présente ; les quatre suivantes sont celles inscrites par ce lot.)

### 5.3 Diff de `cv13-0-trous.test.ts` par rapport à `cv/lot13-0`

```
95c95,98   (T6a)
<         const mine = changes.map((c) => path.basename(c.file)).filter((b) => b >= '20261231' || !/^\d/.test(b));
>         // Lot 13-0 bis (…) : « fichier fictif » = fichier absent du vrai dossier des migrations. (…)
>         const mine = changes.map((c) => path.basename(c.file)).filter((b) => b >= '20261231' || !/^\d/.test(b) || !fs.existsSync(path.join(MIG_ROOT, b)));
(T20)
<         const reg = "export type EcritureArgent = { … };\n"
<             + `export const ECRITURES_ARGENT: readonly EcritureArgent[] = [\n    { fichier: '${L13}', … },\n];\n`;
>         // Lot 13-0 bis (…) : l'entrée fictive est AJOUTÉE au vrai registre, comme le fait un lot. (…)
>         const reg = fs.readFileSync(path.join(ROOT, 'tests', 'helpers', 'ecritures-argent.ts'), 'utf8')
>             .replace(/\];\s*$/, `    { fichier: '${L13}', … },\n];\n`);
```

## 6. Run complet

**Run complet 928** (`97b81e372`, commit du rapport, sans ligne `ci-rapide`) : **rouge sur un seul test, hors de ce lot.**

- Verts : qualité (typecheck, lint), les quatre jobs de tests (`etape_tests-1..4_verify code:0`), build, budget JS,
  e2e (`e2e=success`), mesure mobile valide à la première tentative (accueil : médiane 93 [92 ; 93 ; 94 ; 95 ; 93]),
  contrôle des lots.
- Rouge : job `responsive` (`etape_responsive_responsive code:1`), **1 échec sur 287** (`274 passed`, `12 skipped`) :

```
✓   86 [responsive] › e2e/lot13c1.responsive.spec.ts:87:9 › portefeuille (deux boutons) et inscription pro avec code · clair (390 et 1 440 px) (10.4s)
✘   88 [responsive] › e2e/lot13c1.responsive.spec.ts:87:9 › portefeuille (deux boutons) et inscription pro avec code · sombre (390 et 1 440 px) (9.7s)
    Error: expect(locator).toHaveValue(expected) failed
    Locator: locator('#partenaire-code-invitation')
    Expected: "EV-SQ3ATQ"
    Error: strict mode violation: locator('#partenaire-code-invitation') resolved to 2 elements:
        1) <input value="" type="text" … id="partenaire-code-invitation" …
        2) <input value="" type="text" … id="partenaire-code-invitation" …
      > 123 |             await expect(rp.locator('#partenaire-code-invitation')).toHaveValue(d.code, { timeout: 30_000 });
  1 failed
  12 skipped
  274 passed (29.7m)
[e2e] phase responsive : ÉCHEC (code 1) en 1782s
```

Lecture : ce n'est **ni** l'erreur React 418 nommée **ni** la capture « pilotage — aperçu ». Ce lot ne change ni `app/` ni
`e2e/` (seulement `tests/`, `docs/`, `CLAUDE.md`, `verify.yml`) ; le run 924 de main sur le même code applicatif
(`656d5e33c`) est vert, et le cas clair passe dans ce même run. L'instantané de la page (`error-context.md`) montre
`/partner/register` avec **deux** champs `#partenaire-code-invitation` dans le DOM, un seul dans l'arbre accessible, tous
deux vides (le `?ref=` n'est pas appliqué) : symptôme compatible avec la reprise d'une hydratation manquée (famille de la
418), sans que le journal le nomme. **Non relancé** : à décider par Fallou (relance du job responsive, ou commit vide qui
relance tout le run).

**Décision de Fallou (29/11) : run 928 accepté.** Le seul rouge (deux champs `#partenaire-code-invitation` sur
`/partner/register`, thème sombre) est de la famille de l'erreur d'hydratation de Next 15 ; ce lot ne touche que
`tests/`, `docs/`, `CLAUDE.md` et `.github/workflows/verify.yml`.

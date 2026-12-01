# Lot 13-0 — préparation des lots 13 : gardes des recopies et de l'argent rendues durables, deux textes corrigés

> **Fusionné dans main (`28e428dab`), run complet de main 875 vert** du premier coup, le 29/11 : 667 suites sur 667,
> e2e, responsive sans défaut (198 résultats), mesure mobile 94/91/92, budgets JS OK. La fusion est faite au-dessus de
> `525d4a114` (en-tête du rapport avis, documentation seule), sans fusionner main dans la branche. **Rien à appliquer sur
> la base** : le lot n'a aucune migration.
>
> Décisions de Fallou du 29/11 sur les points ouverts (§ 8) :
> 1. gardes à partir de `20261231` : acceptées, la constante `GARDES_DEPUIS` reste telle quelle ;
> 2. encadré « Le changement d’offre se fait avec l’équipe Event Village… Contacter le support » : laissé tel quel,
>    repris par le lot 13a ;
> 3. titre « Page professionnelle » : gardé ;
> 4. SQL dynamique : phrase ajoutée à `CLAUDE.md` (`4e2d65e91`, run rapide 873 vert) : « Toute écriture d'argent
>    construite en SQL dynamique (EXECUTE) est interdite dans les lots ; si elle est indispensable, elle est déclarée au
>    registre et signalée en tête du rapport. »
>
> Une contre-vérification en lecture seule suivra sur main.

Branche `lot13/preparation`, partie de `main` à `e916d008c`. Aucune migration, aucune construction
locale, aucun appel au projet distant, aucune lecture de `.env.local` ni de `.private/`. Source : état des lieux des lots
13 (`docs/lot13-etat-des-lieux.md` sur `etat/lot13`, `b9776ecf3`, § 1). Accord de Fallou du 28/11 pour modifier les
tests d'audit, à condition de ne perdre aucune protection.

## À lire en premier

1. **Les six tests sont bornés à leur lot. Aucune assertion ne change, seule la fenêtre des fichiers change.** Tous les
   intervalles ont été relevés dans `supabase/migrations` :

   | Test | Ligne avant | Ligne après | Intervalle réel du lot |
   |---|---|---|---|
   | `tests/audit/cv12a-3-statique.test.ts:74` | `defs.filter((d) => d.file >= FIRST_12A)` | `… >= FIRST_12A && d.file < '20261201'` | 12a : `20261130000001` à `008` |
   | `tests/audit/cvavis2-3-statique.test.ts:29` (S2, S3) | `LOT = f >= '20261230'` | `LOT = f >= '20261230' && f < '20261231'` | avis : `20261230000001` à `007` |
   | `tests/audit/cvavis2-3-statique.test.ts:201` (S2) | `before = defs.filter((d) => !LOT(d.file))` | `before = defs.filter((d) => d.file < '20261230')` | idem |
   | `tests/audit/cv12c-3-statique.test.ts:68` | `previous = all.filter((d) => !LOT(d.file)).at(-1)` | `previous = all.filter((d) => d.file < '20261224000001').at(-1)` | 12c : `20261224000001` à `005` |
   | `tests/parcours/l12c-statique.test.ts:76` | `defs.filter((d) => d.file >= FIRST_12C)` | `… >= FIRST_12C && d.file < '20261226'` | 12c : `20261224000001` à `005` |
   | `tests/audit/cv12d-3-statique.test.ts:107` | `before = defs.filter((f) => !f.includes('_l12d_'))` | `before = defs.filter((f) => f < lot[0])` | 12d : `20261228000001` à `007` |
   | `tests/parcours/f4-recopies.test.ts:121`, `:130`, `:163` | `>= FIRST_F4` | `>= FIRST_F4 && < END_F4` (`'20261126'`) | finition 4 : `20261125000001` à `006` |

   Pour trois tests, borner le lot ne suffisait pas : la « définition d'avant le lot » était prise par `!LOT(…)` ou
   `!_l12d_`, donc **aussi après le lot**. Une recopie d'un lot 13 serait devenue « la définition d'avant » et le test
   aurait échoué quand même. Ces lignes `before` / `previous` sont bornées au premier fichier du lot. C'est la même fenêtre,
   vue de l'autre côté (§ 1.2).

   **La section 2 de f4 (le corps en base est celui de la dernière migration) garde sa fenêtre entière.** La borner
   l'aurait fait juger les lots suivants : Carte B3 a déjà changé une ligne de `notif_tickets_scanned`. `versions()`
   prend donc une borne facultative : les sections 1 et 1 bis la passent, la section 2 non (ligne `:180` inchangée).

   Pour `cv12c-3`, la fenêtre du lot était déjà bornée (`< '20261228'`, contre-vérification du 12c). Je l'ai gardée : elle
   inclut le 12b (`20261226000001` à `003`), qui ne redéfinit aucune des quatre fonctions.

2. **Preuve rouge/vert de chaque test, durable et relancée par la CI** (`tests/audit/lot13-0-bornes.test.ts`, § 2). Le
   vrai test tourne sur une copie temporaire de l'arbre ; rien n'est écrit dans `supabase/migrations` du dépôt :
   - copie intacte : **vert** ;
   - faute simulée dans l'intervalle du lot (seconde recopie, ligne perdue, écriture d'argent) : **rouge**, avec le
     message de l'assertion du test ;
   - recopie d'un lot suivant (`20270110000001_l13zz_simulation.sql`) qui change une ligne, plus une écriture d'argent
     pour S3 : **vert**. Avec les six tests de `main` (avant ce lot), ce même cas est **rouge pour les six** (§ 2.2).

3. **Deux gardes générales prennent le relais des fenêtres retirées.** Elles s'appliquent à toute migration à partir de
   `20261231` (§ 3) :
   - `tests/audit/lot13-0-recopies-generales.test.ts`, registre `tests/helpers/recopies-declarees.ts`. Chaque
     redéfinition part de la dernière définition et en garde chaque ligne, sauf les lignes déclarées. Une seule
     redéfinition par fonction et par lot. Une raison est obligatoire pour les fonctions d'argent. Une entrée périmée est
     refusée. **20 cas fictifs**, plus un témoin sur le vrai lot avis.
   - `tests/audit/lot13-0-argent-general.test.ts`, registre `tests/helpers/ecritures-argent.ts`. Une écriture sur les
     huit tables d'argent n'est permise que dans une fonction inscrite au registre, jamais hors fonction. **11 cas
     fictifs**, plus deux témoins sur les vraies migrations.
   - Les deux registres **partent vides**.

4. **Écart à la consigne, à trancher : les gardes partent de `20261231`, pas de `20270110`.** Avec `20270110`, rien ne
   garderait plus les migrations de `20261231` à `20270109` :
   - le 12e-1 (`20270105000001_l12e1_statistiques.sql`, branche `lot12e/statistiques`) ;
   - les jours réservés aux correctifs urgents (`20270106` à `20270109`).

   Aujourd'hui, ces migrations sont gardées par accident, par les fenêtres sans borne. Les retirer sans relais aurait
   ouvert un trou de neuf jours. J'ai vérifié en lecture seule la migration actuelle du 12e-1 : elle crée huit fonctions
   nouvelles (`private.order_stats_*`, `public.order_stats_partner/admin`), sans aucune redéfinition ni écriture d'argent.
   Elle passe donc les deux gardes. Revenir à `20270110` se fait en changeant une seule constante :
   `GARDES_DEPUIS` dans `tests/helpers/sql-fonctions.ts`.

5. **Textes.**
   - `app/partner/profile/page.tsx` : « Ce que les clients voient de vous : votre nom et votre logo sur vos événements,
     salles et établissements. » Le titre « Page professionnelle » est gardé (§ 4).
   - `app/partner/subscription/page.tsx` : le bandeau devient « Votre essai est terminé. » / « Rien ne change pour vos
     ventes ; les offres arrivent bientôt. », ton « info ».
   - Les deux textes de l'accueil signalés (« Programme Ambassadeur — Touchez jusqu'à 15 % par billet », « #1
     Billetterie au Sénégal ») : **absents du code** (§ 4.3).

6. **Tests modifiés :** les six tests ci-dessus (fenêtres seules), et `tests/parcours/partenaire-lot7.test.ts`, où un test
   a été ajouté, dans un bloc à lui en fin de fichier, sans rien changer d'autre (aucune ligne existante décalée : run
   858, § 7.2). Dans `tests/audit/` et `tests/audit-auth/`, aucune
   autre ligne n'est modifiée. Les nouveaux fichiers de `tests/audit/` sont les trois tests du lot.

7. **Runs :** run rapide 857 vert (tête `218e80dd6` : typecheck, lint, 11 suites sur 11, dont les 25 cas de la preuve) ; run complet 858 rouge (une faute du lot, corrigée, et l'erreur React 418 connue, hors lot) ; **run complet 866 entièrement vert** (tête `18ef5fef2` : 667 suites sur 667, e2e, responsive sans défaut, mesure mobile 93/92/91, budgets JS OK).

---

## 1. Les six bornes

### 1.1 Diff exact (`git diff -U0`, sortie brute)

```
+++ b/tests/audit/cv12a-3-statique.test.ts
-            const lotDefs = defs.filter((d) => d.file >= FIRST_12A);
+            const lotDefs = defs.filter((d) => d.file >= FIRST_12A && d.file < '20261201'); // lot 13-0 : borne haute, fin du 12a (20261130000001 à 008)
+++ b/tests/audit/cv12c-3-statique.test.ts
-            const previous = all.filter((d) => !LOT(d.file)).at(-1)!;
+            const previous = all.filter((d) => d.file < '20261224000001').at(-1)!; // lot 13-0 : définitions d'avant le lot seulement (12c : 20261224000001 à 005)
+++ b/tests/audit/cv12d-3-statique.test.ts
-            const before = defs.filter((f) => !f.includes('_l12d_'));
+            const before = defs.filter((f) => f < lot[0]); // lot 13-0 : définitions d'avant le premier fichier du 12d seulement (12d : 20261228000001 à 007)
+++ b/tests/audit/cvavis2-3-statique.test.ts
-const LOT = (f: string): boolean => f >= '20261230';
+const LOT = (f: string): boolean => f >= '20261230' && f < '20261231'; // lot 13-0 : borne haute, fin du lot avis (20261230000001 à 007)
-            const before = defs.filter((d) => !LOT(d.file));
+            const before = defs.filter((d) => d.file < '20261230'); // lot 13-0 : définitions d'avant le lot seulement (plus celles des lots suivants)
+++ b/tests/parcours/f4-recopies.test.ts
+const END_F4 = '20261126'; // lot 13-0 : borne haute des sections 1 et 1 bis, fin de la finition 4 (20261125000001 à 006)
-function versions(name: string): { main: { file: string; body: string }; f4: { file: string; body: string } } {
+function versions(name: string, end?: string): { main: { file: string; body: string }; f4: { file: string; body: string } } {
-    const f4 = defs.filter((d) => d.file >= FIRST_F4).at(-1);
+    const f4 = defs.filter((d) => d.file >= FIRST_F4 && (end === undefined || d.file < end)).at(-1); // sans borne : section 2 (la dernière migration a gagné)
-            const { main, f4 } = versions(name);
+            const { main, f4 } = versions(name, END_F4);
-        const f4defs = definitions(name).filter((d) => d.file >= FIRST_F4);
+        const f4defs = definitions(name).filter((d) => d.file >= FIRST_F4 && d.file < END_F4);
+++ b/tests/parcours/l12c-statique.test.ts
-            const lotDefs = defs.filter((d) => d.file >= FIRST_12C);
+            const lotDefs = defs.filter((d) => d.file >= FIRST_12C && d.file < '20261226'); // lot 13-0 : borne haute de lotFiles (12c : 20261224000001 à 005)
```

Chaque commentaire est sur la ligne même de la borne : aucune autre ligne des fichiers d'audit n'est touchée.

### 1.2 Pourquoi `before` et `previous` changent aussi

Exemple, `cvavis2-3` S2 : `assert.equal(before.at(-1)?.file, from)`. Si l'on borne `LOT` à `20261231` en laissant
`before = !LOT`, une recopie de `notification_outbox_claim` en `20270115` tombe dans `before`. Elle en devient le dernier
élément, et l'assertion échoue. Le test jugerait donc encore le lot 13. Le cas « lot suivant » du § 2.2 le montre pour
`cv12d-3` (« dernière définition avant le lot ») et pour `cv12c-3` (« lignes de 20270110000001_l13zz_simulation.sql
absentes de la recopie »).

### 1.3 Les six tests restent verts sur la branche (local, `EV_ENV_FILE=.env.test.example`, sans base)

```
=== tests/audit/cv12a-3-statique.test.ts
ℹ tests 3
ℹ pass 3
ℹ fail 0
=== tests/audit/cv12c-3-statique.test.ts
ℹ tests 9
ℹ pass 9
ℹ fail 0
=== tests/audit/cv12d-3-statique.test.ts
ℹ tests 6
ℹ pass 6
ℹ fail 0
=== tests/parcours/l12c-statique.test.ts
ℹ tests 6
ℹ pass 6
ℹ fail 0
=== cvavis2 (S2 S3)
✔ S2 — recopies : une seule, depuis la dernière définition, aucune ligne perdue (9236.7904ms)
✔ S3 — aucune écriture d’argent nouvelle (22.0797ms)
ℹ tests 13
ℹ pass 13
ℹ fail 0
=== f4-recopies (sections 1 et 1 bis ; la section 2 demande la base, vue par la CI)
✔ 1. recopies de la finition 4 : tout le code de la dernière version de main (6658.185ms)
✔ 1 bis. recopies successives de la branche : la dernière garde tout de la précédente (5.0497ms)
ℹ tests 13
ℹ pass 13
ℹ fail 0
```

Les autres tests de `cvavis2-3` (T5, T6, T7, S1) et la section 2 de `f4` tournent dans les runs de la CI (§ 7).

---

## 2. Preuve rouge/vert (`tests/audit/lot13-0-bornes.test.ts`)

### 2.1 Après le lot : 25 cas, sortie brute (local, 2 min 52 s)

Chaque ligne donne le cas, le code de sortie du vrai test, et le nombre de tests réussis et échoués :

```
cv12a-3 S1 — copie intacte → vert : code 0, réussis 1, échoués 0
cv12a-3 S1 — seconde recopie de calculate_referral_commissions dans le 12a (20261130000099) → rouge : code 1, réussis 0, échoués 1
      AssertionError [ERR_ASSERTION]: calculate_referral_commissions : une seule recopie dans le lot (20261130000005_l12a_paiement.sql, 20261130000099_l12a_zz_simulation.sql)
cv12a-3 S1 — ligne perdue dans la recopie de finance_admin_earned du 12a → rouge : code 1, réussis 0, échoués 1
      (message attendu trouvé : « finance_admin_earned (… → …) : ligne perdue »)
cv12a-3 S1 — recopie d’un lot suivant (20270110) qui change une ligne → vert : code 0, réussis 1, échoués 0
cvavis2-3 S2 et S3 — copie intacte → vert : code 0, réussis 13, échoués 0
cvavis2-3 S2 et S3 — seconde recopie de notification_outbox_claim dans le lot avis (20261230000099) → rouge : code 1, réussis 12, échoués 1
      AssertionError [ERR_ASSERTION]: public.notification_outbox_claim : une seule recopie dans le lot (20261230000001_avis_titulaires_table.sql,20261230000099_avis_zz_simulation.sql)
cvavis2-3 S2 et S3 — ligne perdue dans la recopie de notification_daily_checks du lot avis → rouge : code 1, réussis 12, échoués 1
      AssertionError [ERR_ASSERTION]: public.notification_daily_checks : lignes perdues
cvavis2-3 S2 et S3 — écriture d’argent dans une migration du lot avis (20261230000099) → rouge : code 1, réussis 12, échoués 1
      (message attendu trouvé : « 20261230000099_avis_zz_argent.sql:1 UPDATE public.payments »)
cvavis2-3 S2 et S3 — lot suivant (20270110) : recopie de notification_outbox_claim qui change une ligne, et écriture d’argent → vert : code 0, réussis 13, échoués 0
cv12c-3 S1 — copie intacte → vert : code 0, réussis 5, échoués 0
cv12c-3 S1 — seconde recopie d’order_quote_compute dans le 12c (20261224000099) → rouge : code 1, réussis 4, échoués 1
      AssertionError [ERR_ASSERTION]: 2 recopies dans le lot
cv12c-3 S1 — ligne perdue dans la recopie de products_order_guard du 12c → rouge : code 1, réussis 4, échoués 1
      AssertionError [ERR_ASSERTION]: products_order_guard : lignes de 20261130000002_l12a_catalogue.sql absentes de la recopie
cv12c-3 S1 — recopie d’order_quote_compute par un lot suivant (20270110) qui change une ligne → vert   ✔ (8510 ms)
l12c-statique S1 — copie intacte → vert : code 0, réussis 1, échoués 0
l12c-statique S1 — seconde recopie d’order_daily_portions_set dans le 12c (20261224000099) → rouge : code 1, réussis 0, échoués 1
      AssertionError [ERR_ASSERTION]: order_daily_portions_set : une seule recopie dans le lot (20261224000005_l12c_cv_correctifs.sql, 20261224000099_l12c_zz_simulation.sql)
l12c-statique S1 — ligne perdue dans la recopie d’order_product_regulation_decide du 12c → rouge : code 1, réussis 0, échoués 1
      (message attendu trouvé : « order_product_regulation_decide (… → …) : ligne perdue »)
l12c-statique S1 — recopie de products_order_guard par un lot suivant (20270110) qui change une ligne → vert : code 0, réussis 1, échoués 0
cv12d-3 S2 — copie intacte → vert : code 0, réussis 1, échoués 0
cv12d-3 S2 — seconde recopie d’order_quote dans le 12d (20261228000099_l12d_) → rouge : code 1, réussis 0, échoués 1
      AssertionError [ERR_ASSERTION]: public.order_quote : une seule recopie (20261228000005_l12d_fermetures_pause.sql, 20261228000099_l12d_zz_simulation.sql)
cv12d-3 S2 — ligne perdue dans la recopie d’order_payable_refusal du 12d → rouge : code 1, réussis 0, échoués 1
      AssertionError [ERR_ASSERTION]: public.order_payable_refusal : lignes perdues ["    SELECT ve.is_active, ve.validation_status, ve.orders_open, pa.status::text AS partner_status INTO v…"]
cv12d-3 S2 — recopie d’order_view par un lot suivant (20270110) qui change une ligne → vert : code 0, réussis 1, échoués 0
f4-recopies 1 et 1 bis — copie intacte → vert : code 0, réussis 13, échoués 0
f4-recopies 1 et 1 bis — ligne perdue dans la recopie de payment_confirm de la finition 4 → rouge (section 1) : code 1, réussis 12, échoués 1
      AssertionError [ERR_ASSERTION]: payment_confirm : lignes de 20261111000005_lot9quater_argent.sql perdues dans 20261125000003_f4_ventes.sql
f4-recopies 1 et 1 bis — seconde recopie de notification_outbox_claim dans la finition 4 (20261125000099) qui perd une ligne → rouge (section 1 bis) : code 1, réussis 11, échoués 2
      ✖ notification_outbox_claim : 20261125000006_f4_evenement_proche.sql → 20261125000099_f4_zz_simulation.sql
f4-recopies 1 et 1 bis — recopie de payment_confirm par un lot suivant (20270110) qui change une ligne → vert : code 0, réussis 13, échoués 0
```

Une correction pendant le lot : le premier essai du cas « lot suivant » de `cv12c-3` visait `product_regulated`. Cette
fonction tient en une ligne, et le 12c l'a changée : il n'existe aucune ligne commune à reprendre, et le banc a refusé de
simuler (« aucune ligne commune à toutes ses définitions »). Le cas vise maintenant `order_quote_compute`, vert ci-dessus.
Le run de la CI rejoue les 25 cas (§ 7).

### 2.2 Avant le lot : les six tests de `main`, cas « lot suivant » (sortie brute)

Les six fichiers ont été remis pour un moment dans leur version de `origin/main`, le temps de lancer le même banc
(`--test-name-pattern="lot suivant"`), puis remis à l'identique : le diff est le même avant et après.

```
cv12a-3 S1 — recopie d’un lot suivant (20270110) qui change une ligne → vert : code 1, réussis 0, échoués 1
      AssertionError [ERR_ASSERTION]: calculate_referral_commissions : une seule recopie dans le lot (20261130000005_l12a_paiement.sql, 20270110000001_l13zz_simulation.sql)
cvavis2-3 S2 et S3 — lot suivant (20270110) : recopie de notification_outbox_claim qui change une ligne, et écriture d’argent → vert : code 1, réussis 11, échoués 2
      AssertionError [ERR_ASSERTION]: public.notification_outbox_claim : une seule recopie dans le lot (20261230000001_avis_titulaires_table.sql,20270110000001_l13zz_simulation.sql)
      (et S3 : 20270110000001_l13zz_simulation.sql:416 UPDATE public.payments SET status = status WHERE false;)
cv12c-3 S1 — recopie d’order_quote_compute par un lot suivant (20270110) qui change une ligne → vert : code 1, réussis 4, échoués 1
      AssertionError [ERR_ASSERTION]: order_quote_compute : lignes de 20270110000001_l13zz_simulation.sql absentes de la recopie
l12c-statique S1 — recopie de products_order_guard par un lot suivant (20270110) qui change une ligne → vert : code 1, réussis 0, échoués 1
      AssertionError [ERR_ASSERTION]: products_order_guard : une seule recopie dans le lot (20261224000001_l12c_verification.sql, 20270110000001_l13zz_simulation.sql)
cv12d-3 S2 — recopie d’order_view par un lot suivant (20270110) qui change une ligne → vert : code 1, réussis 0, échoués 1
      AssertionError [ERR_ASSERTION]: public.order_view : dernière définition avant le lot
f4-recopies 1 et 1 bis — recopie de payment_confirm par un lot suivant (20270110) qui change une ligne → vert : code 1, réussis 15, échoués 2
      AssertionError [ERR_ASSERTION]: payment_confirm : lignes de 20261111000005_lot9quater_argent.sql perdues dans 20270110000001_l13zz_simulation.sql
ℹ pass 0
ℹ fail 6
```

Sans le lot, une recopie faite par un lot 13 rend donc rouges les six tests, et S3 refuse toute écriture d'argent.
C'est le blocage décrit par l'état des lieux.

### 2.3 Comment les fautes sont fabriquées

Le banc lit les définitions de la copie avec `tests/helpers/sql-fonctions.ts` :
- **seconde recopie** : la définition du lot est recopiée telle quelle dans un fichier du même intervalle
  (`…99_<lot>_zz_simulation.sql`) ;
- **ligne perdue** : une ligne présente une seule fois dans chaque définition de la fonction est retirée de la recopie du
  lot ;
- **lot suivant** : la dernière définition est recopiée en `20270110000001_l13zz_simulation.sql`, la même ligne étant
  remplacée par `PERFORM 13;`. Il y a donc à la fois une ligne perdue et une ligne ajoutée.

---

## 3. Les deux gardes générales

### 3.1 Lecture des migrations (`tests/helpers/sql-fonctions.ts`)

- Les commentaires (`--`, `/* */`) sont effacés avant toute recherche, positions gardées. Un `$$` ou un
  `UPDATE public.payments` écrit en commentaire ne compte donc pas.
- Une fonction est repérée par `CREATE [OR REPLACE] FUNCTION schéma.nom(`, le schéma absent valant `public`. Son corps
  est lu entre `AS $étiquette$` et la même étiquette fermante.
- Un corps sans dollars (`BEGIN ATOMIC`, `AS '…'`) est signalé, pas cru vide. Il n'y en a aucun aujourd'hui : 1 085
  définitions lues, 649 fonctions, 0 sans corps (sonde du 28/11).
- Le lot d'un fichier est le premier mot après l'horodatage : `20270110000001_l13c1_x.sql` → `l13c1`.
- Une fonction est identifiée par son schéma et son nom, pas par ses arguments. Deux fonctions du dépôt ont plusieurs
  signatures (`atomic_partner_remove_controller`, `scan_log`) ; aucun lot 13 prévu n'y touche.

### 3.2 Garde des recopies (`tests/audit/lot13-0-recopies-generales.test.ts`) — sortie brute

```
[LOT13-0-RECOPIES] recopie de la dernière définition qui ajoute seulement des lignes → vert
    aucune faute
[LOT13-0-RECOPIES] recopie identique, espaces et commentaires changés → vert (espaces normalisés)
    aucune faute
[LOT13-0-RECOPIES] ligne perdue non déclarée → rouge
    20270110000001_l13zz_a.sql : public.zz_calc — ligne de 20261102000001_l4_suite.sql perdue sans être déclarée : "PERFORM 1;"
[LOT13-0-RECOPIES] ligne remplacée déclarée au registre, remplaçante présente → vert
    aucune faute
[LOT13-0-RECOPIES] ligne remplacée déclarée, remplaçante absente → rouge
    20270110000001_l13zz_a.sql : public.zz_calc — remplaçante déclarée absente de la recopie : "PERFORM 3;"
[LOT13-0-RECOPIES] deux recopies de la même fonction dans un lot (sans ligne perdue) → rouge
    public.zz_calc | l13zz : 2 redéfinitions dans le même lot (20270110000001_l13zz_a.sql, 20270110000002_l13zz_b.sql) ; une seule par lot
[LOT13-0-RECOPIES] une recopie dans chacun de deux lots, chacune depuis la précédente → vert
    aucune faute
[LOT13-0-RECOPIES] recopie faite depuis une définition qui n’est pas la dernière (V1 au lieu de V2) → rouge
    20270110000001_l13zz_a.sql : public.zz_calc — ligne de 20261102000001_l4_suite.sql perdue sans être déclarée : "PERFORM 1;"
[LOT13-0-RECOPIES] recopie d’un lot plus ancien qui part de la définition du lot l13zz, pas de la dernière (l13yy) → rouge
    20270115000001_l13xx_a.sql : public.zz_calc — ligne de 20270112000001_l13yy_a.sql perdue sans être déclarée : "PERFORM 4;"
[LOT13-0-RECOPIES] ligne présente deux fois, une seule gardée → rouge (chaque occurrence compte)
    20270110000001_l13zz_a.sql : public.zz_calc — ligne de 20261103000001_l5_double.sql perdue sans être déclarée : "RETURN v;"
[LOT13-0-RECOPIES] fonction d’argent de la liste (payment_confirm), ligne remplacée déclarée sans raison → rouge
    20270110000001_l13zz_a.sql : public.payment_confirm — fonction d'argent : la ligne remplacée "v := p + 1;" n'a pas de raison
[LOT13-0-RECOPIES] fonction d’argent de la liste, ligne remplacée déclarée avec raison → vert
    aucune faute
[LOT13-0-RECOPIES] fonction hors liste qui écrit une table d’argent (refunds), ligne retirée sans raison → rouge
    20270110000001_l13zz_a.sql : public.zz_ecrit — fonction d'argent : la ligne remplacée "v := p + 1;" n'a pas de raison
[LOT13-0-RECOPIES] fonction ordinaire, ligne retirée déclarée sans raison → vert (raison exigée pour l’argent seulement)
    aucune faute
[LOT13-0-RECOPIES] entrée du registre qui ne correspond à aucune ligne perdue → rouge (registre périmé)
    registre périmé : 20270110000001_l13zz_a.sql public.zz_calc "RETURN v;" ne correspond à aucune ligne perdue
[LOT13-0-RECOPIES] fonction créée dans le lot puis redéfinie une fois dans le même lot → vert (la création n’est pas une redéfinition)
    aucune faute
[LOT13-0-RECOPIES] même nom dans un autre schéma (private.zz_calc) : fonction distincte, création → vert
    aucune faute
[LOT13-0-RECOPIES] schéma non écrit = public : CREATE FUNCTION zz_calc( … ) qui perd une ligne → rouge
    20270110000001_l13zz_a.sql : public.zz_calc — ligne de 20261102000001_l4_suite.sql perdue sans être déclarée : "PERFORM 1;"
[LOT13-0-RECOPIES] « $$ » dans un commentaire avant la fonction : corps lu correctement, ligne perdue → rouge
    20270110000001_l13zz_a.sql : public.zz_calc — ligne de 20261102000001_l4_suite.sql perdue sans être déclarée : "PERFORM 1;"
[LOT13-0-RECOPIES] migration antérieure à GARDES_DEPUIS qui perd une ligne : hors de cette garde (son lot a son propre test) → vert
    aucune faute
[LOT13-0-RECOPIES] témoin lot avis :
    20261230000006_avis_mots.sql : public.cashouts_simulation_guard — ligne de 20261106000002_lot8_essai.sql perdue sans être déclarée : "RAISE EXCEPTION USING ERRCODE = 'EV403', MESSAGE = 'SIMULATION_MISMATCH';"
[LOT13-0-RECOPIES] fichiers gardés : aucun ; entrées du registre : 0
ℹ tests 23
ℹ pass 23
ℹ fail 0
```

Les quatre cas demandés par la consigne :
- ajout seul → vert ;
- ligne perdue non déclarée → rouge ;
- deux recopies dans un lot → rouge ;
- recopie depuis une définition qui n'est pas la dernière → rouge, deux fois : V1 au lieu de V2, et recopie d'un lot
  plus ancien.

Le témoin lancé sur le vrai lot avis trouve exactement **une** faute. C'est la ligne que `cvavis2-3` S2 déclare
remplacée : sur des migrations réelles, la garde dit la même chose que le test d'audit.

Fonctions d'argent écrites dans le test (le test vérifie que chaque nom existe) :
`calculate_referral_commissions`, `finance_compute`, `fin_payment_sale_credit`, `fin_refund_apply`,
`fin_referral_on_refund`, `finance_setting_set`, `fin_setting_valid`, `platform_settings_defaults`,
`finance_admin_earned`, `finance_admin_payments`, `payment_confirm`, `withdrawal_request`. S'y ajoutent les six `order_*`
recopiées par le 12d (`order_view`, `order_close_apply`, `order_payable_refusal`, `order_quote`, `order_create_checked`,
`order_venue_menu`), puis `notification_outbox_claim` et `notification_daily_checks`. Toute fonction dont l'ancienne ou la
nouvelle définition écrit une table d'argent compte aussi.

Une précision : une correction après contre-vérification qui doit redéfinir encore une fonction prend son propre mot de
lot, par exemple `l13c1cv`. Sinon, elle compte comme une seconde redéfinition du lot (`CLAUDE.md`, § 1).

### 3.3 Garde de l'argent (`tests/audit/lot13-0-argent-general.test.ts`) — sortie brute

```
[LOT13-0-ARGENT] écriture dans une fonction hors registre → rouge
    20270115000001_l13zz_a.sql:8 public.zz_payer écrit payments (UPDATE public.payments) sans être inscrite au registre
[LOT13-0-ARGENT] écriture dans une fonction inscrite (fichier, fonction, table, raison) → vert
    aucune faute
[LOT13-0-ARGENT] fonction inscrite pour une autre table → rouge pour la table non inscrite
    20270115000001_l13zz_a.sql:9 public.zz_payer écrit finance_ledger (INSERT INTO public.finance_ledger) sans être inscrite au registre
[LOT13-0-ARGENT] inscrite dans un autre fichier → rouge (et entrée périmée)
    20270115000001_l13zz_a.sql:8 public.zz_payer écrit payments (UPDATE public.payments) sans être inscrite au registre
    registre périmé : 20270116000001_l13zz_b.sql public.zz_payer payments ne correspond à aucune écriture trouvée
[LOT13-0-ARGENT] entrée inscrite sans raison → rouge
    registre : 20270115000001_l13zz_a.sql public.zz_payer payments sans raison
[LOT13-0-ARGENT] entrée qui ne correspond à aucune écriture → rouge (registre périmé)
    registre périmé : 20270115000001_l13zz_a.sql public.zz_payer payments ne correspond à aucune écriture trouvée
[LOT13-0-ARGENT] écriture hors fonction (instruction directe de la migration) → rouge, même inscrite
    20270115000001_l13zz_a.sql:1 écriture d'argent hors fonction (UPDATE public.withdrawals) : refusée
    registre périmé : 20270115000001_l13zz_a.sql public.zz_payer withdrawals ne correspond à aucune écriture trouvée
[LOT13-0-ARGENT] écriture dans un bloc DO → rouge (hors fonction)
    20270115000001_l13zz_a.sql:3 écriture d'argent hors fonction (DELETE FROM public.finance_debts) : refusée
[LOT13-0-ARGENT] formes détournées : sans schéma, guillemets, ONLY, sur deux lignes, minuscules → rouge chacune
    20270115000001_l13zz_a.sql:8 public.zz_payer écrit payments (UPDATE payments) sans être inscrite au registre
    20270115000001_l13zz_a.sql:9 public.zz_payer écrit refunds (insert into "public"."refunds") sans être inscrite au registre
    20270115000001_l13zz_a.sql:10 public.zz_payer écrit cashouts (DELETE FROM ONLY public.cashouts) sans être inscrite au registre
    20270115000001_l13zz_a.sql:11 public.zz_payer écrit referral_commissions (INSERT INTO public.referral_commissions) sans être inscrite au registre
    20270115000001_l13zz_a.sql:13 public.zz_payer écrit referral_commission_payouts (update referral_commission_payouts) sans être inscrite au registre
[LOT13-0-ARGENT] ce qui n’est pas une écriture : commentaire, FOR UPDATE, déclencheur, droits, autre table au nom voisin → vert
    aucune faute
[LOT13-0-ARGENT] écriture dans une migration antérieure à GARDES_DEPUIS → hors de cette garde → vert
    aucune faute
[LOT13-0-ARGENT] témoin depuis 20261101 : 180 écritures hors registre, dont :
    20261101000003_lot3_moteur.sql:27 écriture d'argent hors fonction (UPDATE public.payments) : refusée
    20261101000003_lot3_moteur.sql:221 public.checkout_create_payment écrit payments (INSERT INTO public.payments) sans être inscrite au registre
    20261101000003_lot3_moteur.sql:324 public.payment_confirm écrit payments (UPDATE public.payments) sans être inscrite au registre
    20261101000003_lot3_moteur.sql:354 public.payment_confirm écrit payments (UPDATE public.payments) sans être inscrite au registre
    20261101000004_lot3_grand_livre.sql:149 public.fin_ledger_credit écrit finance_ledger (INSERT INTO public.finance_ledger) sans être inscrite au registre
[LOT13-0-ARGENT] fichiers gardés : aucun ; entrées du registre : 0
ℹ tests 14
ℹ pass 14
ℹ fail 0
```

La garde de l'argent est **plus large que S3**. S3 ne reconnaissait que `public.<table>` sur une seule ligne. Elle
reconnaît aussi :
- la table sans schéma (`UPDATE payments`, avec `search_path = public`) ;
- les guillemets, `ONLY`, `MERGE` et `TRUNCATE` ;
- une instruction écrite sur deux lignes.

Sur le lot avis, elle rend le même verdict que S3 (aucune écriture). **Limite connue :** une écriture construite en SQL
dynamique (`EXECUTE format(…)`) n'est pas lue ; la contre-vérification de chaque lot doit la chercher.

Une recopie d'une fonction qui écrit déjà de l'argent (par exemple `payment_confirm`) doit aussi s'inscrire au registre.
Cela suit la consigne : toute écriture sur les tables d'argent, sans l'exception « lignes recopiées » de S3.

---

## 4. Textes

### 4.1 Page pro (`app/partner/profile/page.tsx:177`)

- avant : « Votre présentation publique sur Event Village : nom, activités, contact et visuels. »
- après : « Ce que les clients voient de vous : votre nom et votre logo sur vos événements, salles et établissements. »

Le titre « Page professionnelle » est **gardé**. C'est le nom de l'écran dans l'espace pro (titre, message
« Page professionnelle enregistrée. »), et il ne promet pas de page publique à lui seul. Si tu veux lever toute ambiguïté,
je propose « Profil professionnel ». Le menu dit déjà « Profil partenaire » (`components/layout/AppLayout.tsx:203`) et
« Profil » (`:210`).

### 4.2 Fin d'essai (`app/partner/subscription/page.tsx:157-160`)

- avant : bandeau « warning », titre « Période d’essai terminée », texte « Terminée le {date}. Contactez le support pour
  choisir une offre. », avec un lien vers `/aide` ;
- après : bandeau « info », titre « Votre essai est terminé. », texte « Rien ne change pour vos ventes ; les offres
  arrivent bientôt. ».

Le lien vers le support et l'import `Link`, devenu inutile, sont retirés. Le ton passe en « info » parce que le texte
annonce que rien ne change pour les ventes ; un bandeau d'alerte l'aurait contredit. La date de fin d'essai reste affichée
plus haut sur la même page (« Fin : … », `:132`).

**Reste une promesse du même genre, hors des deux textes validés, donc non touchée :** `:229-237`, sous la liste des
offres, « Le changement d’offre se fait avec l’équipe Event Village : il n’est pas encore possible en ligne », avec un
bouton « Contacter le support ». Le support n'a aucun écran pour attribuer une offre. Cet encadré ne s'affiche que si des
offres sont publiées : à reprendre au lot 13a, ou par un texte que le client validera.

### 4.3 Accueil mobile : « Programme Ambassadeur — Touchez jusqu'à 15 % par billet » et « #1 Billetterie au Sénégal »

**Absent du code.** Ces deux textes ne se trouvent que dans les maquettes Stitch de la phase de design 0 (commit
`3e7944ccd`) :
- `docs/design/stitch/accueil-mobile.html:21` et `:249-253` ;
- `docs/design/stitch/landing-desktop.html:64` et `:516-521` (« Gagnez jusqu'à 15% de commission »).

`docs/design/direction.md:6-8` dit déjà qu'« aucun de leurs chiffres ni de leurs promesses (« #1 », « 45 000
festivaliers », « 0 % frais »…) n'est repris ». Ce qui a été vérifié :
- recherche dans `app`, `components`, `lib`, `public`, `scripts`, `supabase` (migrations, `seed.sql`) : aucun résultat ;
- recherche sur toutes les branches locales et distantes (sauf `ci-results`), dans `app`, `components`, `lib`, `public`
  et `supabase` : aucun résultat ;
- historique (`git log -S`) : ces textes n'ont été ajoutés que par les deux commits des maquettes, jamais dans
  l'application.

L'accueil réel (`app/page.tsx:282-306`) dit « Parrainez vos proches ». Le taux y est lu en base (`referral_config`), il
est « de la part d’Event Village », et le bloc disparaît sans ligne active. Le pied de page (`:354`) dit « Billetterie et
événements au Sénégal. ». Selon ta précision, je n'ai rien modifié : ni les maquettes, ni l'accueil.

### 4.4 Tests des textes

- Aucun test ne citait les anciens textes. Les lignes 837-850 de `tests/parcours/partenaire-lot7.test.ts` contrôlent la
  structure de la page d'abonnement (pourcentage servi, offres, état vide, `ErrorState`) et restent vertes sans changement.
- **Ajout**, dans un bloc à lui en fin de fichier (`describe('lot 13-0 — textes de l’espace pro')`) : le test « abonnement : fin d’essai sans renvoi au support pour choisir une offre ; page
  pro sans « présentation publique » ». Il vérifie que les nouveaux textes sont présents et que les anciennes promesses
  ont disparu. Vert avec les nouveaux textes, rouge avec les anciens (pages remises pour un moment dans leur état de
  `main`) :

```
  ✔ abonnement : fin d’essai sans renvoi au support pour choisir une offre ; page pro sans « présentation publique » (110.6043ms)
--- pages de main :
  AssertionError [ERR_ASSERTION]: titre « Votre essai est terminé. » absent
```

  En local, ce fichier échoue en plus au niveau du fichier sur `connect ECONNREFUSED 127.0.0.1:54322` : ses autres tests
  demandent la base locale, absente du poste. La CI, elle, l'a.
- Garde-fou des mots (`tests/schema/design1b-mots.test.ts`), local : `ℹ tests 7 / ℹ pass 7 / ℹ fail 0`.

---

## 5. `CLAUDE.md`

Le dépôt n'avait ni `CLAUDE.md` ni document des règles des lots (`AGENTS.md` ne porte que les consignes de design). J'ai
donc créé `CLAUDE.md` à la racine, avec les deux règles en mots simples :
- registre des recopies déclarées ;
- registre des écritures d'argent ;
- pour les deux, chaque lot cite ses entrées dans son rapport, et sa contre-vérification les relit.

Ce fichier est lu à l'ouverture de chaque session dans le dépôt.

---

## 6. Fichiers du lot

| Fichier | Nature |
|---|---|
| `tests/audit/cv12a-3-statique.test.ts`, `cvavis2-3-statique.test.ts`, `cv12c-3-statique.test.ts`, `cv12d-3-statique.test.ts` | bornes (§ 1.1) |
| `tests/parcours/l12c-statique.test.ts`, `f4-recopies.test.ts` | bornes (§ 1.1) |
| `tests/audit/lot13-0-bornes.test.ts` | nouveau : preuve rouge/vert des bornes |
| `tests/audit/lot13-0-recopies-generales.test.ts`, `tests/helpers/recopies-declarees.ts` | nouveaux : garde et registre des recopies |
| `tests/audit/lot13-0-argent-general.test.ts`, `tests/helpers/ecritures-argent.ts` | nouveaux : garde et registre de l'argent |
| `tests/helpers/sql-fonctions.ts` | nouveau : lecture des fonctions et des écritures d'argent des migrations |
| `app/partner/profile/page.tsx`, `app/partner/subscription/page.tsx` | textes |
| `tests/parcours/partenaire-lot7.test.ts` | un test ajouté |
| `CLAUDE.md` | règles |

Aucun fichier des sessions parallèles n'est touché. Ni `lot12e/statistiques` ni `poids/lot2` ne modifient ces fichiers
(`git diff --name-only main...<branche>`). Le 12e-1 touche `tests/helpers/design-files.ts`, qui n'est pas dans ce lot.

## 7. Runs

### 7.1 Run rapide 857 (id 46202027628, tête `218e80dd6`) — vert

Fichiers bruts : `ci-results/runs/857-46202027628/run.txt` et `verify.log`, lus par `raw.githubusercontent.com`.

```
mode=rapide
job_status=success
etape_rapide_verify-rapide=debut_s:200 duree_s:88 code:0

Suite                                           Statut   Durée     Code
tests/audit/cv12a-3-statique.test.ts            PASS     579ms     0
tests/audit/cvavis2-3-statique.test.ts          PASS     3.2s      0
tests/audit/cv12c-3-statique.test.ts            PASS     546ms     0
tests/parcours/l12c-statique.test.ts            PASS     550ms     0
tests/audit/cv12d-3-statique.test.ts            PASS     486ms     0
tests/parcours/f4-recopies.test.ts              PASS     1.4s      0
tests/audit/lot13-0-bornes.test.ts              PASS     20.0s     0
tests/audit/lot13-0-recopies-generales.test.ts  PASS     837ms     0
tests/audit/lot13-0-argent-general.test.ts      PASS     672ms     0
tests/parcours/partenaire-lot7.test.ts          PASS     6.4s      0
tests/schema/design1b-mots.test.ts              PASS     2.3s      0
TOTAL : 11 suite(s) — 11 réussie(s), 0 en échec, 0 expirée(s)
typecheck  OK     code 0   39 s
lint       OK     code 0   12 s
tests      OK     code 0   37 s
```

La preuve des bornes en CI : 25 lignes `[LOT13-0-BORNES]`. Douze sont vertes (`code 0`) : 6 copies intactes et 6
« lot suivant ». Treize sont rouges (`code 1`) : les fautes simulées dans l'intervalle de chaque lot. C'est le même
partage qu'en local (§ 2.1). Avec la base de la CI, `f4-recopies` (section 2 comprise) et `partenaire-lot7` passent en
entier.

### 7.2 Run complet

#### Run complet 858 (id 46203164935, tête `d080410dc`) — rouge, deux causes

```
job_status=failure
build=success
js_budget=success
e2e_seed=success
e2e=success
perf_mobile=success
controle_lots=echec
responsive=failure
perf_mobile_mesure=ok
job_tests-1=resultat:failure   job_tests-2/3/4=resultat:success
TOTAL : 667 suite(s) — 666 réussie(s), 1 en échec, 0 expirée(s)
tests/schema/recette-matrice.test.ts                          FAIL     453ms     1
```

1. **`recette-matrice` (8.3 a), faute du lot :**
   `"la ligne n'ouvre pas un test : tests/parcours/partenaire-lot7.test.ts:899"`. Mon test, inséré après la ligne 850,
   décalait les lignes que `docs/recette-billetterie.md` cite par leur numéro. Je ne l'avais pas lancé en local. Correctif
   `18ef5fef2` : le test est déplacé dans un bloc à lui en fin de fichier, et aucune ligne existante ne bouge (diff avec
   `main` : 14 lignes ajoutées, aucune retirée). `recette-matrice` local : `ℹ pass 21 / ℹ fail 0`.
2. **Responsive, hors lot :**
   `erreur d'hydratation sur org-tables-modification à 768 px : exception sur /partner/tables/edition/… : Error: Minified React error #418`
   (thème sombre, 1 défaut sur 198 résultats). C'est le défaut React connu de Next 15.5, laissé au lot Next 16 (rapport
   du lot stabilité) ; il est intermittent. Ce lot ne touche ni cette page ni ses composants.

#### Run complet 866 (id 46207856839, tête `18ef5fef2`)

Fichiers bruts : `ci-results/runs/866-46207856839/run.txt`, `verify.log`, `responsive.txt`, `perf-mobile.log`,
`js-budget.tsv`.

```
job_status=success
build=success
js_budget=success
e2e_seed=success
e2e=success
perf_mobile=success
controle_lots=ok
lots=4
responsive=success
perf_mobile_mesure=ok
perf_mobile_tentatives=1
mode=complet
job_elapsed_s=3078
TOTAL : 667 suite(s) — 667 réussie(s), 0 en échec, 0 expirée(s)
tests/audit/lot13-0-argent-general.test.ts                    PASS     855ms     0
tests/audit/lot13-0-bornes.test.ts                            PASS     25.0s     0
tests/audit/lot13-0-recopies-generales.test.ts                PASS     757ms     0
tests/parcours/f4-recopies.test.ts                            PASS     1.6s      0
tests/parcours/partenaire-lot7.test.ts                        PASS     9.8s      0
tests/schema/recette-matrice.test.ts                          PASS     605ms     0
Contrôle responsive : 198 résultat(s) (page × thème), 0 défaut(s) bloquant(s).
  OK — score Lighthouse mobile : médiane 93 sur 5 passage(s) [91 ; 93 ; 93 ; 91 ; 95] (seuil ≥ 90)
  OK — score Lighthouse mobile : médiane 92 sur 5 passage(s) [90 ; 94 ; 93 ; 91 ; 92] (seuil ≥ 90)
  OK — score Lighthouse mobile : médiane 91 sur 5 passage(s) [89 ; 94 ; 90 ; 91 ; 93] (seuil ≥ 90)
  OK — réaction au toucher (mesure témoin : de l'appui à l'image qui suit le clic) : 95 ms (seuil < 200 ms)
route	fichiers	octets_gzip	octets_bruts	budget	statut
/	18	215768	729739	226342	OK
/events/[id]	18	225640	761354	233316	OK
/tickets	19	240684	811579	250417	OK
/controller/scanner	16	225483	765371	234911	OK
/billet/hors-ligne	15	214382	731131	224268	OK
/explore	19	226395	760245	235712	OK
```

Poids : les pages budgétées n'ont pas bougé de façon notable par rapport au run 834 de `main` (/ 215 741 → 215 768 ;
fiche 225 589 → 225 640). Le lot ne touche aucune page budgétée.

## 8. Points ouverts

1. **Départ des gardes à `20261231` au lieu de `20270110`** (À lire en premier, point 4) : à confirmer, ou à remettre à
   `20270110` (une constante).
2. **Encadré « Le changement d’offre se fait avec l’équipe Event Village… Contacter le support »** de la page
   d'abonnement : promesse du même genre, non touchée (§ 4.2).
3. **Titre « Page professionnelle »** : gardé, « Profil professionnel » proposé (§ 4.1).
4. **SQL dynamique** non lu par la garde de l'argent (§ 3.3) : à chercher à chaque contre-vérification d'un lot d'argent.
5. **Fusion avec le 12e-1** : si le 12e-1 ajoute avant sa fusion une redéfinition de fonction ou une écriture d'argent,
   la garde le demandera dans le registre. Sa migration actuelle passe les deux gardes.
6. Contrôle des types complet impossible en local (`tsc --noEmit` : mémoire épuisée à 2 Go, sortie dans la session).
   Contrôle ciblé des fichiers nouveaux sans erreur, lint des fichiers touchés sans remarque. Le contrôle complet est
   fait par la CI.

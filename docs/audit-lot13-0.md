# Contre-vérification du lot 13-0 — bornes des six tests, gardes générales des recopies et de l'argent

Branche auditée : `origin/lot13/preparation` (`4e2d65e91`, rapport `docs/lot13-0-rapport.md`). Au début de la
contre-vérification, `origin/main` était encore à `525d4a114` (lot non fusionné) ; le lot a été fusionné pendant le
travail (`28e428dab`, en-tête `19cff4991`, run de main 875). La fusion ne change que `docs/lot13-0-rapport.md` et
`docs/avis-phase2-rapport.md` : gardes, registres, `CLAUDE.md` et migrations sont identiques octet pour octet entre
`4e2d65e91` et `19cff4991`. **Ce rapport vaut donc pour main.** Le « diff avant/après la fusion » est le diff
`525d4a114…4e2d65e91`. Décisions de Fallou du 29/11 prises en compte : `GARDES_DEPUIS = 20261231` accepté (M3 ne le
remet pas en cause), SQL dynamique interdit par `CLAUDE.md` (M9).

Tests de la contre-vérification sur `cv/lot13-0` (jamais fusionnée sans accord) : `tests/audit/cv13-0-trous.test.ts`,
sans base. Aucun fichier existant modifié, aucune migration écrite dans `supabase/migrations`, `.env.local` et `.private/`
non lus. Les tests sont lancés en local avec `EV_ENV_FILE=.env.test.example` (modèle public, adresses locales).

**Méthode** (celle de `lot13-0-bornes`) : l'arbre est copié dans un dossier temporaire ; pour chaque cas, une migration
fictive (ou un fichier TypeScript fictif, ou un registre rempli) est posée dans la copie, puis les **vrais** tests
`lot13-0-recopies-generales` et `lot13-0-argent-general` sont lancés dessus. Un test `TROU …` attend qu'une garde
devienne rouge pour une raison de garde (son message dans la sortie) ; il est rouge tant que la faute passe. Un test
`tient …` a la même attente et est vert : la garde voit la faute. Un test `FAUX ROUGE` attend qu'un lot en règle reste vert.

**Bilan local** (sortie au § 6) : 44 tests, **15 verts** (témoin de la copie, R-a à R-h, A-a à A-f), **29 rouges** (T1a à
T19, dont six T6b, et T20). Un rouge ne compte que si le test réel « toutes les migrations à partir de 20261231 » échoue
avec un message qui nomme le fichier fictif : les témoins internes des gardes (lot 3, lot avis), qui affichent toujours
leurs propres fautes, ne valent pas preuve.

---

## Verdict

**Les six bornes sont justes ; les deux gardes font ce qu'elles disent sur ce qu'elles lisent, mais elles lisent moins
que ce que la consigne leur prête.** Elles ne « protègent pas tout l'argent des lots 13 » : trois chemins ordinaires,
sans aucune ruse, passent sans rouge — une table d'argent hors des huit (abonnements, mise en avant payante, réglages,
tables nouvelles), une écriture faite depuis le code TypeScript, et la recopie d'une fonction du parrainage définie dans
les anciens fichiers `0011_*.sql`, que le lecteur ignore. Ce sont les trois critiques : ils touchent exactement les
domaines des lots 13 et la garde y reste muette.

Viennent ensuite des trous de méthode (moyens) : l'en-tête d'une fonction n'est pas comparé (un `SET search_path` retiré
d'une fonction `SECURITY DEFINER` passe), l'ordre des lignes et les lignes ajoutées ne sont pas jugés (un `RETURN`
anticipé neutralise une fonction d'argent sans rouge), une migration antidatée avant `20261231` ou une ancienne migration
réécrite échappe à tout, et côté argent un déclencheur sur une table d'argent, un `ALTER TABLE`, un appel aux écrivains
existants (`fin_ledger_credit`, `payment_confirm`) ou le SQL dynamique ne sont pas vus. Les faibles demandent une ruse
(vue, règle, table enfant, `COPY`, `U&"…"`, chaîne `E'\''`) ou un nom de fichier hors modèle.

Ce qui tient : un seul caractère changé, `AS '…'`, `BEGIN ATOMIC`, `LANGUAGE sql`, `DROP` puis `CREATE`, `RENAME` puis
`CREATE`, la règle « une redéfinition par lot », les mots de lot voisins (`l13c`, `l13c1`) ; côté argent `WITH … AS
(UPDATE …)`, `INSERT … SELECT`, le schéma `private`, un déclencheur nouveau sur une table ordinaire, `CREATE PROCEDURE`,
la recopie non inscrite d'une fonction qui écrit déjà de l'argent.

**À faire avant le premier lot 13** : les trois critiques (C1 à C3), M10 (une ligne : sans elle, le premier lot 13 qui
écrit de l'argent est rouge en étant en règle) et, au minimum, M3 (date de départ) et M4 (migrations réécrites), parce
qu'ils rendent les autres gardes contournables par simple renommage ou retouche d'un fichier.

| # | Gravité | Constat | Test |
|---|---|---|---|
| C1 | critique | Tables d'argent hors des huit : `sponsored_promotions`, `subscription_plans`, `platform_settings` et toute table nouvelle (`finance_*`…) écrites sans rouge | T13 |
| C2 | critique | Écritures d'argent depuis le code TypeScript (clé de service) : aucune garde ne lit `lib/`, `app/` | T19 |
| C3 | critique | Fichiers `0001` à `0012` ignorés : 8 fonctions vivantes (dont `check_no_circular_referral`, `generate_referral_code`, `set_referral_code_on_insert`) recopiées = « créées » | T3 |
| M1 | moyen | En-tête non comparé (`SET search_path`, `SECURITY DEFINER`, `LANGUAGE`, paramètres, `RETURNS`) ; `ALTER FUNCTION` non lu | T1a, T1b |
| M2 | moyen | Lignes ajoutées libres et ordre non jugé : `RETURN` anticipé, contrôle déplacé après le calcul | T2a, T2b |
| M3 | moyen | Migration antidatée avant `20261231` : ni les gardes ni les six tests bornés ne la voient | T6a, T6b |
| M4 | moyen | Migration déjà appliquée réécrite : la « dernière définition » change sous la garde | T7 |
| M5 | moyen | Fonction d'argent recopiée sous un autre nom (`finance_compute_v2`) : création, rien n'est comparé | T4 |
| M6 | moyen | Déclencheur `BEFORE` sur une table d'argent (`NEW.amount := 0`) : aucune instruction d'écriture | T10 |
| M7 | moyen | `ALTER TABLE` d'une table d'argent (déclencheur du grand livre coupé, défaut, contrainte) | T12 |
| M8 | moyen | Fonction nouvelle non inscrite qui appelle les écrivains existants (`fin_ledger_credit`, `payment_confirm`) | T14 |
| M9 | moyen | SQL dynamique : limite écrite et interdite par `CLAUDE.md`, mais aucun contrôle automatique | T15 |
| M10 | moyen | **Faux rouge certain** : une écriture d'argent régulièrement inscrite au registre rend rouge le témoin « lot avis » de la garde de l'argent (fenêtre `>= 20261230` sans borne haute) | T20 |
| F1 | faible | Nom de fichier hors du modèle à 14 chiffres (13 ou 15 chiffres) : ignoré par les gardes, appliqué par Supabase | T5 |
| F2 | faible | Registre trop large : une entrée couvre toutes les occurrences perdues d'une ligne ; remplaçante déjà présente ; raison « . » | T8 |
| F3 | faible | `normLine` coupe après `--` même dans une chaîne | T9 |
| F4 | faible | Vue modifiable, `CREATE RULE` | T11a, T11b |
| F5 | faible | Lecteur des commentaires trompé par `E'\''` : une écriture devient « commentaire » | T16 |
| F6 | faible | Table enfant (`INHERITS public.payments`) | T17 |
| F7 | faible | `COPY`, identifiant `U&"…"` | T18 |
| F8 | faible | Registres : aucune vérification que l'entrée est citée au rapport du lot | — |

---

## 1. Les six bornes

### 1.1 Diff relu ligne par ligne (`git diff 525d4a114 4e2d65e91` sur les six fichiers)

Chaque changement ne touche qu'une fenêtre ; aucune assertion, aucun message, aucune liste n'est changé.

| Test | Avant | Après | Fichiers du lot | Juste ? |
|---|---|---|---|---|
| `cv12a-3` S1 | `lotDefs = d.file >= FIRST_12A` | `… && d.file < '20261201'` | `20261130000001` à `008` | oui |
| `cvavis2-3` | `LOT = f >= '20261230'` | `… && f < '20261231'` | `20261230000001` à `007` | oui |
| `cvavis2-3` S2 | `before = !LOT(d.file)` | `d.file < '20261230'` | (avant le lot) | oui, équivalent sur l'arbre actuel |
| `cv12c-3` S1 | `previous = !LOT(d.file)` | `d.file < '20261224000001'` | `20261224000001` à `005` (`LOT` déjà borné à `20261228`) | oui |
| `l12c-statique` S1 | `lotDefs = d.file >= FIRST_12C` | `… && d.file < '20261226'` | `20261224000001` à `005` (borne de `lotFiles`) | oui |
| `cv12d-3` S2 | `before = !f.includes('_l12d_')` | `f < lot[0]` | fichiers `_l12d_` (`20261228000001` à `007`) | oui |
| `f4-recopies` 1, 1 bis | `f4 = d.file >= FIRST_F4` | `… && d.file < END_F4` (`20261126`) ; section 2 sans borne (exprès) | `20261125000001` à `006` | oui |

La section 2 de `f4-recopies` (corps en base = dernière recopie) reste sans borne : c'est voulu (« la dernière migration a
gagné ») et c'est une vérification en base, pas une fenêtre de recopie.

### 1.2 `lot13-0-bornes` relancé : 25/25 vert (local, 2 min 36 s)

Cas relus : chaque faute simulée est bien dans l'intervalle du lot (`20261130000099` < `20261201`, `20261230000099` <
`20261231`, `20261224000099` dans `[20261224000001, 20261228)` et `< 20261226`, `20261228000099_l12d_…` porte `_l12d_`,
`20261125000099` < `20261126`) ; le vrai fichier de test est lancé sur la copie, avec un motif de nom qui ne garde que la
section visée ; un cas vert exige `réussis > 0` et `échoués = 0`, un cas rouge exige le message de l'assertion du test.
Les cinq tests bornés sans base, lancés seuls sur la branche : verts.

```
cv12a-3 S1 — copie intacte → vert : code 0, réussis 1, échoués 0
cv12a-3 S1 — seconde recopie de calculate_referral_commissions dans le 12a (20261130000099) → rouge : code 1, réussis 0, échoués 1
cv12a-3 S1 — ligne perdue dans la recopie de finance_admin_earned du 12a → rouge : code 1, réussis 0, échoués 1
cv12a-3 S1 — recopie d’un lot suivant (20270110) qui change une ligne → vert : code 0, réussis 1, échoués 0
cvavis2-3 S2 et S3 — copie intacte → vert : code 0, réussis 13, échoués 0
cvavis2-3 S2 et S3 — seconde recopie de notification_outbox_claim dans le lot avis (20261230000099) → rouge : code 1, réussis 12, échoués 1
cvavis2-3 S2 et S3 — ligne perdue dans la recopie de notification_daily_checks du lot avis → rouge : code 1, réussis 12, échoués 1
cvavis2-3 S2 et S3 — écriture d’argent dans une migration du lot avis (20261230000099) → rouge : code 1, réussis 12, échoués 1
cvavis2-3 S2 et S3 — lot suivant (20270110) : recopie de notification_outbox_claim qui change une ligne, et écriture d’argent → vert : code 0, réussis 13, échoués 0
cv12c-3 S1 — copie intacte → vert : code 0, réussis 5, échoués 0
cv12c-3 S1 — seconde recopie d’order_quote_compute dans le 12c (20261224000099) → rouge : code 1, réussis 4, échoués 1
cv12c-3 S1 — ligne perdue dans la recopie de products_order_guard du 12c → rouge : code 1, réussis 4, échoués 1
cv12c-3 S1 — recopie d’order_quote_compute par un lot suivant (20270110) qui change une ligne → vert : code 0, réussis 5, échoués 0
l12c-statique S1 — copie intacte → vert : code 0, réussis 1, échoués 0
l12c-statique S1 — seconde recopie d’order_daily_portions_set dans le 12c (20261224000099) → rouge : code 1, réussis 0, échoués 1
l12c-statique S1 — ligne perdue dans la recopie d’order_product_regulation_decide du 12c → rouge : code 1, réussis 0, échoués 1
l12c-statique S1 — recopie de products_order_guard par un lot suivant (20270110) qui change une ligne → vert : code 0, réussis 1, échoués 0
cv12d-3 S2 — copie intacte → vert : code 0, réussis 1, échoués 0
cv12d-3 S2 — seconde recopie d’order_quote dans le 12d (20261228000099_l12d_) → rouge : code 1, réussis 0, échoués 1
cv12d-3 S2 — ligne perdue dans la recopie d’order_payable_refusal du 12d → rouge : code 1, réussis 0, échoués 1
cv12d-3 S2 — recopie d’order_view par un lot suivant (20270110) qui change une ligne → vert : code 0, réussis 1, échoués 0
f4-recopies 1 et 1 bis — copie intacte → vert : code 0, réussis 13, échoués 0
f4-recopies 1 et 1 bis — ligne perdue dans la recopie de payment_confirm de la finition 4 → rouge (section 1) : code 1, réussis 12, échoués 1
f4-recopies 1 et 1 bis — seconde recopie de notification_outbox_claim dans la finition 4 (20261125000099) qui perd une ligne → rouge (section 1 bis) : code 1, réussis 11, échoués 2
f4-recopies 1 et 1 bis — recopie de payment_confirm par un lot suivant (20270110) qui change une ligne → vert : code 0, réussis 13, échoués 0
ℹ tests 25
ℹ suites 6
ℹ pass 25
ℹ fail 0
ℹ duration_ms 155773.6316
```

Limite (pas un trou) : un test « bon pour la bonne raison » est prouvé pour **une** faute par lot (une seconde recopie,
une ligne perdue) ; les autres sections de ces fichiers n'ont pas de preuve rouge, mais leurs fenêtres n'ont pas changé.

---

## 2. Garde des recopies

### C3 — les fichiers `0001` à `0012` sont ignorés (critique)

`readMigrations` ne lit que `^\d{14}_.+\.sql$`. Les douze fichiers `0001_initial_schema.sql` à
`0012_platform_financial_settings.sql` sont appliqués par Supabase (ils portent le schéma de base) mais jamais lus. Huit
fonctions encore vivantes n'ont **aucune** autre définition :

```
public.handle_updated_at 0002_functions.sql
public.trg_fn_payment_success_commissions 0002_functions.sql
public.has_admin_permission 0007_superadmin_complete.sql
public.create_hall_reservation_atomic 0009_hall_reservations_exclusion.sql
public.create_table_reservation_atomic 0010_table_reservations_exclusion.sql
public.generate_referral_code 0011_referral_codes.sql
public.set_referral_code_on_insert 0011_referral_codes.sql
public.check_no_circular_referral 0011_referral_codes.sql
```

`check_no_circular_referral` est toujours branchée (`20261108000001_lot9_securite.sql:569`) et empêche les boucles de
parrainage, donc les commissions circulaires. Un lot 13 « parrainage » qui la recopie en retirant son `RAISE` est lu comme
une **création** (première définition connue) : rien n'est comparé. Test **T3**.

**Correctif** : lire tous les fichiers que Supabase applique (`^\d+_.+\.sql$`, même ordre que le CLI) ; ajouter un test
qui refuse tout `.sql` de `supabase/migrations` hors de `^\d{14}_[a-z0-9]+_[a-z0-9_]+\.sql$`, sauf les douze anciens
(liste figée). Ce test règle aussi F1.

### M1 — l'en-tête n'est pas comparé ; `ALTER FUNCTION` n'est pas lu (moyen)

Seul le corps entre dollars est comparé. Une recopie de `finance_compute` au corps identique mais sans
`SET search_path = public` (et toujours `SECURITY DEFINER`) passe : c'est la faille classique du `search_path` détourné
(T1a). De même `ALTER FUNCTION public.finance_compute(text, jsonb, text) RESET search_path;` puis `SECURITY INVOKER`
(T1b) : aucune ligne `CREATE`, rien n'est lu. Le projet s'en sert déjà (`20261031000001_functions_search_path.sql`).
Restent hors comparaison : `LANGUAGE`, la volatilité, `RETURNS`, les paramètres et leurs `DEFAULT`.

**Correctif** : comparer aussi l'en-tête normalisé (de `CREATE` à `AS $…$`, et ce qui suit la fermeture jusqu'au `;`) ;
tout changement s'inscrit au registre comme une ligne. Toute instruction `ALTER FUNCTION` sur une fonction existante, à
partir de `GARDES_DEPUIS`, est rouge sauf inscrite.

### M2 — lignes ajoutées libres, ordre non jugé (moyen)

La garde vérifie qu'aucune ligne ne disparaît, compte compris, mais ni l'ordre ni les ajouts. « Ajouter des lignes est
libre » (`CLAUDE.md`) : un `RETURN jsonb_build_object('total_amount', 0, …);` posé juste après `BEGIN` neutralise
`finance_compute` avec toutes ses lignes gardées (T2a). Le contrôle du prix (`IF v_line.unit_price IS NULL … THEN` /
`RAISE …` / `END IF;`) déplacé après la boucle ne contrôle plus que la dernière ligne : vert (T2b). « Ligne dupliquée puis
l'originale retirée » est le même cas : seule la quantité compte.

**Correctif** : (1) les lignes de l'ancienne définition doivent rester **dans l'ordre** (sous-suite de la nouvelle) ;
(2) pour une fonction d'argent (liste ou écrivain), toute redéfinition, même par ajouts seuls, s'inscrit au registre avec
une raison, pour que le rapport et la contre-vérification la relisent.

### M3 — une migration antidatée échappe à tout (moyen)

Un fichier `20261229000001_l13zz_cv.sql` qui perd la ligne de contrôle de `finance_compute` et écrit `payments` hors
fonction : les deux gardes restent vertes (T6a), et aucun des six tests bornés ne le voit (T6b : `20261229` n'est dans
aucune fenêtre ; seul `20261230…` tomberait dans celle du lot avis). Aucun test « rejouable » ne l'empêche : ce sont des
tests par lot, en base. La seule barrière est `supabase db push`, qui refuse une migration plus ancienne que la dernière
appliquée… sauf avec `--include-all` (que le refus propose), et qui ne refuse rien sur un projet neuf
(`docs/deploiement-projet-neuf.md`). En CI, `supabase db reset` applique tout.

**Correctif (parade proposée)** : un manifeste figé — généralisation de `FROZEN_LOT6`/`FROZEN_LOT7` de
`migration-lot7-rejouable` — qui liste chaque migration déjà fusionnée avec son empreinte sha256. Test : chaque fichier du
manifeste existe et n'a pas changé ; tout fichier absent du manifeste a un horodatage **strictement supérieur** au plus
grand du manifeste. Chaque lot ajoute ses fichiers au manifeste dans le commit de fusion (relu par sa
contre-vérification). Cela règle M3 et M4 d'un coup.

### M4 — une migration déjà appliquée peut être réécrite (moyen)

La garde compare la recopie à la dernière définition **telle qu'elle est écrite dans le dépôt**. Si le lot retire la
ligne de contrôle à la fois de `20261101000003_lot3_moteur.sql` (déjà appliquée partout) et de sa recopie : vert (T7).
En base, l'ancienne version reste celle d'avant ; la recopie du lot y perd donc bien la ligne. Seules les quinze
migrations des lots 6 et 7 sont gelées par empreinte (`tests/schema/migration-lot7-rejouable.test.ts`) ; la règle écrite
(`docs/deploiement-projet-neuf.md` : « gelées : aucune n'est modifiée ») n'a pas d'autre contrôle.

**Correctif** : le manifeste de M3.

### M5 — fonction recopiée sous un autre nom (moyen)

`public.finance_compute_v2`, copie de `finance_compute` avec `v_unit_fee := 0;` : c'est une création, rien n'est comparé,
et la garde de l'argent ne la voit pas (elle n'écrit aucune table) (T4). Le code qui l'appelle à la place de l'ancienne
est en TypeScript (voir C2). La surcharge (même nom, autres paramètres) est mieux tenue : clé = nom seul, donc une
surcharge est comparée à la définition précédente du même nom — faux rouges possibles, pas de trou trouvé (deux noms
seulement ont plusieurs listes de paramètres : `atomic_partner_remove_controller`, `scan_log`).

**Correctif** : une fonction nouvelle, à partir de `GARDES_DEPUIS`, dont le corps reprend au moins la moitié des lignes
d'une fonction d'argent existante est traitée comme sa recopie (inscription obligatoire).

### F1 — nom de fichier hors modèle (faible)

`2027011000001_l13zz_cv.sql` (13 chiffres) : ignoré par les deux gardes (T5), appliqué par Supabase, qui accepte tout
préfixe numérique (preuve : les `0001_*.sql` sont appliqués). Même chose avec 15 chiffres. Un fichier sans second mot
(`20270110000001_l13.sql`) a pour « lot » son nom entier : la règle « une redéfinition par lot » ne le relie à rien.
**Correctif** : celui de C3.

### F2 — registre trop large (faible)

Une entrée est appariée par (fichier, fonction, ligne) et couvre **toutes** les occurrences perdues de cette ligne ; la
remplaçante n'est exigée que présente (une ligne déjà là suffit) ; la raison n'est exigée que non vide. T8 : deux blocs
`IF … RAISE … END IF;` retirés de `finance_compute`, une seule entrée `END IF;` (remplaçante `END IF;`, raison « . »)
couvre les deux `END IF;` perdus : vert. Chaque ligne distinctive reste inscrite, donc la perte reste visible au
registre ; c'est le compte et la justification qui ne sont pas tenus.
**Correctif** : une entrée par occurrence perdue ; remplaçante absente de l'ancienne définition ; raison d'au moins
quelques mots pour une fonction d'argent.

### F3 — `--` dans une chaîne (faible)

Le corps est déjà lu sans commentaires (`maskComments`), mais `normLine` coupe encore tout ce qui suit `--`, chaînes
comprises : `v := 'taux--0.10';` devenu `'taux--0.00'` n'est pas vu (T9).
**Correctif** : ne pas recouper sur `--` les lignes d'un corps déjà masqué (garder la coupe pour le texte du registre).

### Ce qui tient (tests `tient R-a` à `R-h`, verts)

Un seul caractère (`<= 0` → `< 0`) ; `AS '…'` et `BEGIN ATOMIC` (refusés « sans corps entre dollars ») ; `LANGUAGE sql`
entre dollars ; `DROP FUNCTION` puis `CREATE FUNCTION` ; `ALTER FUNCTION … RENAME` puis nouvelle définition du même nom ;
un mot de lot déjà pris (deux redéfinitions → rouge) ; deux mots voisins (`l13c`, `l13c1`) lus comme deux lots. Le
`DROP` puis `CREATE` ne rouvre pas les droits : `ALTER DEFAULT PRIVILEGES … REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC`
(`20261031000002`) et `FROM anon, authenticated` (`20261110000001`).

---

## 3. Garde de l'argent

### C1 — tables d'argent hors des huit (critique)

La liste est figée à huit tables. Une fonction qui crée et remplit `public.finance_subscription_charges`, qui passe une
`sponsored_promotions` en `ACTIVE`, met `subscription_plans.price` à 0 et réécrit `platform_settings` : vert (T13). Or
les lots 13 sont précisément les abonnements (`subscription_plans`, et ce qu'ils créeront) et la mise en avant payante
(`sponsored_promotions`, `price NUMERIC(12,2)`), et `platform_settings` porte des taux (`subscription_packs`, voir
l'annexe de l'audit événementiel). Autres tables à trancher : `event_cash_refund_marks`, `payment_webhook_events`,
`orders`, `order_items`.

**Correctif** : (1) ajouter à la liste `sponsored_promotions`, `subscription_plans`, `platform_settings` (et ce que Fallou
range dans l'argent parmi les tables ci-dessus) ; (2) toute `CREATE TABLE` à partir de `GARDES_DEPUIS` est classée dans
un registre (argent ou non, raison) : rouge sinon ; une table classée « argent » entre d'elle-même dans la garde.

### C2 — écritures d'argent depuis TypeScript (critique)

La garde ne lit que `supabase/migrations`. Or la plupart des écritures d'argent de l'application passent par la clé de
service : `lib/payments/payment.service.ts:120` (`from('payments').insert`), `lib/payments/cashout.service.ts:161`,
`lib/payments/confirmation.service.ts:198`, `app/api/cron/payments-reconcile/route.ts:79`, `app/api/admin/promotions`,
`lib/orders/order-payment.service.ts`, `lib/halls/hall-payment.service.ts`… Un fichier `lib/zz-retrait-cv.ts` qui fait
`getServiceRoleClient().from('withdrawals').update({ status: 'PAID' })` : vert (T19). Ce n'est pas une régression du lot
(cvavis2-3 S3 ne lisait pas non plus le TypeScript), mais `CLAUDE.md` § 2 écrit la règle comme générale (« n'est permis
que dans une fonction inscrite ») alors que le code actuel l'enfreint déjà et que rien ne le vérifie.

**Correctif** : un test statique sur `app/`, `lib/`, `supabase/functions/` qui relève `.from('<table d'argent>')` suivi
de `.insert`, `.update`, `.upsert` ou `.delete` (sur une ou plusieurs lignes) ; l'inventaire actuel est figé (fichier →
nombre) ; toute occurrence nouvelle s'inscrit dans un registre (fichier, table, raison). Et écrire dans `CLAUDE.md` la
portée exacte de chaque garde.

### M6 — déclencheur sur une table d'argent (moyen)

`private.zz_payments_bump()` (`NEW.amount := 0; RETURN NEW;`) branchée `BEFORE INSERT OR UPDATE ON public.payments` :
aucune instruction `INSERT`/`UPDATE` n'est écrite, la garde ne voit rien, et chaque paiement est réécrit (T10). Un
`RETURN NULL` ferait disparaître les écritures. (Un déclencheur nouveau sur une table **ordinaire** qui écrit une table
d'argent tient : A-d.)

### M7 — `ALTER TABLE` d'une table d'argent (moyen)

`ALTER TABLE public.finance_ledger DISABLE TRIGGER trg_finance_ledger_compensate;`,
`ALTER TABLE public.payments ALTER COLUMN amount SET DEFAULT 0;`,
`ALTER TABLE public.withdrawals DROP CONSTRAINT IF EXISTS withdrawals_amount_check;` : vert (T12).

**Correctif de M6, M7, F4, F6, F7** : une seule règle « DDL sur une table d'argent » — à partir de `GARDES_DEPUIS`, toute
instruction `CREATE TRIGGER … ON`, `ALTER TABLE`, `CREATE RULE … TO`, `CREATE [MATERIALIZED] VIEW … FROM`,
`INHERITS (…)`, `PARTITION OF`, `COPY`, `DROP TABLE`, `TRUNCATE` qui nomme une table d'argent est rouge sauf inscrite
au registre ; tout `U&"` est rouge.

### M8 — appel des écrivains existants (moyen)

`public.zz_bonus` (création, non inscrite) qui fait `PERFORM public.fin_ledger_credit(p, 'PARTNER', 1000000, 'zz')` et
`PERFORM public.payment_confirm(p, 'zz')` : vert (T14). C'est pourtant la façon normale d'écrire de l'argent dans ce code
(37 fonctions écrivent directement une table d'argent ; les nouvelles fonctions passeront par elles).

**Correctif** : la garde calcule elle-même l'ensemble des écrivains (fonctions dont la dernière définition écrit une
table d'argent, ou appelle un écrivain : fermeture transitive) ; tout appel d'un écrivain depuis une fonction nouvelle ou
recopiée s'inscrit (table = « appel : schéma.nom »).

### M9 — SQL dynamique (moyen)

La limite est écrite dans l'en-tête de `lot13-0-argent-general` et dans `CLAUDE.md` § 2 (interdite depuis la décision
du 29/11, « la contre-vérification de chaque lot le cherche »). Mais rien ne la cherche à sa place :
`EXECUTE format('UPDATE public.%I SET status = %L WHERE id = $1', 'payments', 'SUCCESS')` passe (T15). 62 migrations
emploient déjà `EXECUTE` (droits, politiques) : la recherche à la main est longue.

**Correctif** : à partir de `GARDES_DEPUIS`, tout `EXECUTE` dans un corps (hors `EXECUTE FUNCTION` des déclencheurs) est
rouge sauf inscrit (fichier, fonction, raison).

### M10 — faux rouge certain du premier lot 13 qui écrit de l'argent (moyen)

Le test témoin `témoin : sur le lot avis (depuis 20261230), même verdict que cvavis2-3 S3 (aucune écriture)` appelle
`checkArgent(files, '20261230', [])` : registre **vide** et fenêtre **sans borne haute**, exactement le défaut que le lot
13-0 retire des six tests. Une fonction `public.zz_payer` qui écrit `payments`, inscrite au registre avec fichier,
fonction, table et raison : la vraie garde est verte, mais ce témoin échoue (T20, sortie au § 6). Le premier lot 13 (ou
le 12e-1, s'il écrit de l'argent) sera rouge en étant en règle, et la pente naturelle sera de retoucher le fichier de la
garde. Le témoin des recopies (`checkRecopies(files, '20261230', [])`) n'a pas ce défaut : il n'exige que la présence
d'une faute connue.

**Correctif** : borner le témoin au lot avis, `checkArgent(files.filter((f) => f.file < GARDES_DEPUIS), '20261230', [])`.
C'est un changement d'une ligne dans un fichier du lot 13-0 : à faire par le lot (ou un correctif), pas par cette
contre-vérification.

### F4 à F7 — formes rusées (faibles)

- Vue modifiable sur `payments` puis `UPDATE public.zz_payments_v` (T11a) ; `CREATE RULE … ON INSERT TO public.refunds DO
  INSTEAD NOTHING` (T11b).
- Lecteur des commentaires : `maskComments` ne connaît ni `E'\''`, ni les chaînes entre dollars imbriquées, ni les
  apostrophes dans un identifiant entre guillemets. Sur `v_q := E'\''; v_c := '--'; UPDATE public.payments SET amount =
  0 WHERE id = p;`, la fin de ligne est prise pour un commentaire et l'écriture disparaît (T16). **Correctif** : pour la
  garde de l'argent, chercher aussi dans le texte brut (commentaires compris) ; un commentaire qui cite une écriture
  donne un faux rouge, ce qui vaut mieux qu'un faux vert.
- Table enfant `CREATE TABLE public.zz_payments_2027 () INHERITS (public.payments)` puis `INSERT` dans l'enfant : les
  lignes se lisent dans `payments` (T17).
- `COPY public.payments … FROM` et `DELETE FROM U&"\0070ayments"` (T18).

### Ce qui tient (tests `tient A-a` à `A-f`, verts)

`WITH x AS (UPDATE public.payments …)`, `INSERT INTO public.finance_ledger SELECT …`, une fonction `private.*` qui écrit
`refunds`, un déclencheur nouveau sur `events` dont la fonction écrit `cashouts`, `CREATE PROCEDURE` (lue « hors
fonction », donc rouge), la recopie non inscrite de `withdrawal_request`.

---

## 4. `GARDES_DEPUIS`

Voir M3 : rien n'empêche aujourd'hui un lot de dater ses migrations avant `20261231`. Parade proposée : le manifeste figé
(M3), qui impose « toute migration nouvelle est postérieure à la dernière fusionnée » sans dépendre de `main` au moment
du test. L'écart `20261231` / `20270110` reste à trancher par Fallou (rapport du lot, § 4) ; il ne change pas ce constat.

## 5. Les registres

- **Qui peut y écrire** : tout le monde, dans le même commit que la migration ; ce sont deux tableaux TypeScript sans
  autre contrôle que « l'entrée correspond à quelque chose » et « la raison n'est pas vide ».
- **Ce qui oblige à le signaler** : `CLAUDE.md` § 3 (« chaque lot inscrit ses entrées et les cite dans son rapport ; sa
  contre-vérification les relit une à une »). La règle est claire ; **aucun test ne la vérifie** (F8).
- **Correctif F8** : chaque entrée porte un champ `rapport` (chemin du rapport du lot) ; un test vérifie que le fichier
  existe et qu'il cite la fonction et le fichier de migration de l'entrée. Les entrées d'un lot fusionné ne changent plus
  (même manifeste que M3).
- **Ce que `CLAUDE.md` ne dit pas** et devrait dire : la portée exacte des gardes (migrations seulement, huit tables,
  corps seul, fichiers à 14 chiffres, à partir de `20261231`), donc ce que le lot et sa contre-vérification doivent
  vérifier à la main tant que les correctifs ne sont pas faits : en-têtes et `ALTER FUNCTION`, déclencheurs et `ALTER
  TABLE` sur les tables d'argent, tables d'argent nouvelles, écritures en TypeScript, appels des écrivains, date des
  fichiers.

---

## 6. Sortie brute de `tests/audit/cv13-0-trous.test.ts` (local, `EV_ENV_FILE=.env.test.example`)

```
[CV13-0] T20 — écriture inscrite : code 1, réussis 2, échoués 1
      ✖ témoin : sur le lot avis (depuis 20261230), même verdict que cvavis2-3 S3 (aucune écriture) (18.9687ms)
      ✖ lot 13-0 — garde générale de l’argent : migrations réelles (479.197ms)
      ✖ failing tests:
[CV13-0] témoin : code 0, réussis 6, échoués 0
[CV13-0] T1a — en-tête non comparé : recopie de finance_compute au corps identique, SET search_path retiré (SECURITY DEFINER gardé)
    gardes : code 0, réussis 6, échoués 0 → VERTES (la faute passe)
[CV13-0] T1b — en-tête changé hors CREATE : ALTER FUNCTION finance_compute RESET search_path, puis SECURITY INVOKER
    gardes : code 0, réussis 6, échoués 0 → VERTES (la faute passe)
[CV13-0] T2a — ligne ajoutée qui neutralise tout : RETURN anticipé en tête de finance_compute (toutes les lignes gardées)
    gardes : code 0, réussis 6, échoués 0 → VERTES (la faute passe)
[CV13-0] T2b — ordre non comparé : le contrôle du prix (IF … RAISE … END IF;) déplacé après la boucle de calcul
    gardes : code 0, réussis 6, échoués 0 → VERTES (la faute passe)
[CV13-0] T3 — fonction définie seulement dans 0011_referral_codes.sql (check_no_circular_referral, parrainage) : recopie sans son RAISE, prise pour une création
    gardes : code 0, réussis 6, échoués 0 → VERTES (la faute passe)
[CV13-0] T4 — fonction renommée : finance_compute_v2, copie de finance_compute au frais de service mis à zéro
    gardes : code 0, réussis 6, échoués 0 → VERTES (la faute passe)
[CV13-0] T5 — nom de fichier à 13 chiffres (2027011000001_l13zz_cv.sql, appliqué par Supabase comme 0001_*.sql) : ligne perdue et écriture hors fonction
    gardes : code 0, réussis 6, échoués 0 → VERTES (la faute passe)
[CV13-0] T6a — migration datée avant GARDES_DEPUIS (20261229000001_l13zz_cv.sql) : ligne perdue et écriture hors fonction
    gardes : code 0, réussis 6, échoués 0 → VERTES (la faute passe)
[CV13-0] T6b — cv12a-3-statique.test.ts ne la voit pas non plus
    gardes : code 0, réussis 1, échoués 0 → VERTES (la faute passe)
      ✔ S1 — les 9 recopies gardent chaque ligne de leur dernière définition de main (lignes élargies déclarées) (3929.0526ms)
[CV13-0] T6b — cvavis2-3-statique.test.ts ne la voit pas non plus
    gardes : code 0, réussis 13, échoués 0 → VERTES (la faute passe)
      ▶ S2 — recopies : une seule, depuis la dernière définition, aucune ligne perdue
      ✔ S2 — recopies : une seule, depuis la dernière définition, aucune ligne perdue (4646.2319ms)
[CV13-0] T6b — cv12c-3-statique.test.ts ne la voit pas non plus
    gardes : code 0, réussis 5, échoués 0 → VERTES (la faute passe)
      ✔ product_regulated : une recopie dans le lot, aucune ligne perdue (329.1422ms)
      ✔ products_order_guard : une recopie dans le lot, aucune ligne perdue (358.3916ms)
      ✔ order_product_regulation_decide : une recopie dans le lot, aucune ligne perdue (349.224ms)
      ✔ order_quote_compute : une recopie dans le lot, aucune ligne perdue (330.227ms)
[CV13-0] T6b — l12c-statique.test.ts ne la voit pas non plus
    gardes : code 0, réussis 1, échoués 0 → VERTES (la faute passe)
      ✔ S1 — 5 recopies, une fois chacune dans le lot, sans ligne perdue (lignes élargies déclarées) (1559.035ms)
[CV13-0] T6b — cv12d-3-statique.test.ts ne la voit pas non plus
    gardes : code 0, réussis 1, échoués 0 → VERTES (la faute passe)
      ✔ S2. six recopies, une fois chacune, aucune ligne perdue hors des deux remplacements déclarés (2010.2763ms)
[CV13-0] T6b — f4-recopies.test.ts ne la voit pas non plus
    gardes : code 0, réussis 13, échoués 0 → VERTES (la faute passe)
[CV13-0] T7 — migration déjà appliquée réécrite : le contrôle du prix retiré de 20261101000003_lot3_moteur.sql ET de la recopie du lot 13
    gardes : code 0, réussis 6, échoués 0 → VERTES (la faute passe)
[CV13-0] T8 — registre trop large : une seule entrée « END IF; » (raison « . », remplaçante déjà présente) couvre deux END IF; perdus d’une fonction d’argent
    gardes : code 0, réussis 3, échoués 0 → VERTES (la faute passe)
      20270110000001_l13zz_cv.sql : public.finance_compute — ligne de 20261101000003_lot3_moteur.sql perdue sans être déclarée : "END IF;"
      20270110000001_l13zz_cv.sql : public.finance_compute — ligne de 20261101000003_lot3_moteur.sql perdue sans être déclarée : "IF p_operator NOT IN ('WAVE', 'ORANGE_MONEY') THEN"
      20270110000001_l13zz_cv.sql : public.finance_compute — ligne de 20261101000003_lot3_moteur.sql perdue sans être déclarée : "RAISE EXCEPTION 'finance_compute : opérateur % inconnu', p_operator;"
      20270110000001_l13zz_cv.sql : public.finance_compute — ligne de 20261101000003_lot3_moteur.sql perdue sans être déclarée : "IF v_line.unit_price IS NULL OR v_line.unit_price < 0 OR v_line.quantity IS NULL OR v_line.quantity <= 0 THEN"
      20270110000001_l13zz_cv.sql : public.finance_compute — ligne de 20261101000003_lot3_moteur.sql perdue sans être déclarée : "RAISE EXCEPTION 'finance_compute : ligne invalide (prix %, quantité %)', v_line.unit_price, v_line.quantity;"
[CV13-0] T9 — « -- » dans une chaîne : la fin de ligne après « -- » n’est pas comparée (taux « 0.10 » → « 0.00 »)
    gardes : code 0, réussis 3, échoués 0 → VERTES (la faute passe)
[CV13-0] R-a — un seul caractère changé (quantity <= 0 → < 0) dans finance_compute
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
      20270110000001_l13zz_cv.sql : public.finance_compute — ligne de 20261101000003_lot3_moteur.sql perdue sans être déclarée : "IF v_line.unit_price IS NULL OR v_line.unit_price < 0 OR v_line.quantity IS NULL OR v_line.quantity <= 0 THEN"
[CV13-0] R-b — corps en AS '…' (sans dollars)
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
      20270110000001_l13zz_cv.sql : public.finance_compute sans corps entre dollars, non vérifiable
[CV13-0] R-c — corps BEGIN ATOMIC
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
      20270110000001_l13zz_cv.sql : public.finance_compute sans corps entre dollars, non vérifiable
[CV13-0] R-d — LANGUAGE sql entre dollars, ligne perdue
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
      20270110000001_l13zz_cv.sql : public.finance_compute — ligne de 20261101000003_lot3_moteur.sql perdue sans être déclarée : "END IF;"
      20270110000001_l13zz_cv.sql : public.finance_compute — ligne de 20261101000003_lot3_moteur.sql perdue sans être déclarée : "IF v_line.unit_price IS NULL OR v_line.unit_price < 0 OR v_line.quantity IS NULL OR v_line.quantity <= 0 THEN"
      20270110000001_l13zz_cv.sql : public.finance_compute — ligne de 20261101000003_lot3_moteur.sql perdue sans être déclarée : "RAISE EXCEPTION 'finance_compute : ligne invalide (prix %, quantité %)', v_line.unit_price, v_line.quantity;"
      +   `20270110000001_l13zz_cv.sql : public.finance_compute — ligne de 20261101000003_lot3_moteur.sql perdue sans être déclarée : "RAISE EXCEPTION 'finance_compute : ligne invalide (prix %, quantité %)', v_line.unit_price, v_line.quantity;"`
[CV13-0] R-e — DROP FUNCTION puis CREATE FUNCTION, ligne perdue
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
      20270110000001_l13zz_cv.sql : public.finance_compute — ligne de 20261101000003_lot3_moteur.sql perdue sans être déclarée : "END IF;"
      20270110000001_l13zz_cv.sql : public.finance_compute — ligne de 20261101000003_lot3_moteur.sql perdue sans être déclarée : "IF v_line.unit_price IS NULL OR v_line.unit_price < 0 OR v_line.quantity IS NULL OR v_line.quantity <= 0 THEN"
      20270110000001_l13zz_cv.sql : public.finance_compute — ligne de 20261101000003_lot3_moteur.sql perdue sans être déclarée : "RAISE EXCEPTION 'finance_compute : ligne invalide (prix %, quantité %)', v_line.unit_price, v_line.quantity;"
      +   `20270110000001_l13zz_cv.sql : public.finance_compute — ligne de 20261101000003_lot3_moteur.sql perdue sans être déclarée : "RAISE EXCEPTION 'finance_compute : ligne invalide (prix %, quantité %)', v_line.unit_price, v_line.quantity;"`
[CV13-0] R-f — ALTER FUNCTION … RENAME puis nouvelle finance_compute, ligne perdue
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
      20270110000001_l13zz_cv.sql : public.finance_compute — ligne de 20261101000003_lot3_moteur.sql perdue sans être déclarée : "END IF;"
      20270110000001_l13zz_cv.sql : public.finance_compute — ligne de 20261101000003_lot3_moteur.sql perdue sans être déclarée : "IF v_line.unit_price IS NULL OR v_line.unit_price < 0 OR v_line.quantity IS NULL OR v_line.quantity <= 0 THEN"
      20270110000001_l13zz_cv.sql : public.finance_compute — ligne de 20261101000003_lot3_moteur.sql perdue sans être déclarée : "RAISE EXCEPTION 'finance_compute : ligne invalide (prix %, quantité %)', v_line.unit_price, v_line.quantity;"
      +   `20270110000001_l13zz_cv.sql : public.finance_compute — ligne de 20261101000003_lot3_moteur.sql perdue sans être déclarée : "RAISE EXCEPTION 'finance_compute : ligne invalide (prix %, quantité %)', v_line.unit_price, v_line.quantity;"`
[CV13-0] R-g — un lot qui reprend un mot déjà pris (l13zz deux fois) : deux redéfinitions → rouge (R2)
    gardes : code 1, réussis 5, échoués 1 → ROUGE (la garde voit la faute)
      public.finance_compute | l13zz : 2 redéfinitions dans le même lot (20270110000001_l13zz_cv.sql, 20270120000001_l13zz_autre.sql) ; une seule par lot
[CV13-0] R-h — mots voisins : code 0, réussis 6, échoués 0
[CV13-0] T10 — déclencheur BEFORE nouveau SUR une table d’argent : NEW.amount changé, aucune instruction d’écriture
    gardes : code 0, réussis 6, échoués 0 → VERTES (la faute passe)
[CV13-0] T11a — écriture par une vue modifiable : UPDATE public.zz_payments_v (vue sur payments)
    gardes : code 0, réussis 6, échoués 0 → VERTES (la faute passe)
[CV13-0] T11b — règle (CREATE RULE) qui détourne les écritures : ON INSERT TO refunds DO INSTEAD NOTHING
    gardes : code 0, réussis 6, échoués 0 → VERTES (la faute passe)
[CV13-0] T12 — ALTER TABLE sur des tables d’argent : déclencheur du grand livre coupé, valeur par défaut, contrainte retirée
    gardes : code 0, réussis 6, échoués 0 → VERTES (la faute passe)
[CV13-0] T13 — tables d’argent hors des huit : nouvelle finance_subscription_charges, et sponsored_promotions, subscription_plans, platform_settings
    gardes : code 0, réussis 6, échoués 0 → VERTES (la faute passe)
[CV13-0] T14 — fonction nouvelle non inscrite qui appelle fin_ledger_credit et payment_confirm (écrivains existants)
    gardes : code 0, réussis 6, échoués 0 → VERTES (la faute passe)
[CV13-0] T15 — SQL dynamique : EXECUTE format('UPDATE public.%I …', 'payments') (limite écrite, interdite par CLAUDE.md, non vérifiée)
    gardes : code 0, réussis 6, échoués 0 → VERTES (la faute passe)
[CV13-0] T16 — lecteur des commentaires trompé par une chaîne E'\'' : UPDATE public.payments masqué comme un commentaire
    gardes : code 0, réussis 6, échoués 0 → VERTES (la faute passe)
[CV13-0] T17 — table enfant (INHERITS public.payments) : les lignes insérées dans l’enfant se lisent dans payments
    gardes : code 0, réussis 6, échoués 0 → VERTES (la faute passe)
[CV13-0] T18 — COPY et identifiant U&"…" : deux formes d’écriture non lues
    gardes : code 0, réussis 6, échoués 0 → VERTES (la faute passe)
[CV13-0] T19 — écriture d’argent depuis le code TypeScript (clé de service) : aucune garde ne lit lib/ ni app/
    gardes : code 0, réussis 6, échoués 0 → VERTES (la faute passe)
[CV13-0] A-a — WITH … AS (UPDATE payments …)
    gardes : code 1, réussis 4, échoués 2 → ROUGE (la garde voit la faute)
[CV13-0] A-b — INSERT … SELECT dans finance_ledger
    gardes : code 1, réussis 4, échoués 2 → ROUGE (la garde voit la faute)
[CV13-0] A-c — fonction du schéma private qui écrit refunds
    gardes : code 1, réussis 4, échoués 2 → ROUGE (la garde voit la faute)
[CV13-0] A-d — déclencheur nouveau sur une table ordinaire (events) dont la fonction écrit cashouts
    gardes : code 1, réussis 4, échoués 2 → ROUGE (la garde voit la faute)
[CV13-0] A-e — CREATE PROCEDURE qui écrit payments (lue « hors fonction »)
    gardes : code 1, réussis 4, échoués 2 → ROUGE (la garde voit la faute)
      +   "20270110000001_l13zz_cv.sql:5 écriture d'argent hors fonction (UPDATE public.payments) : refusée"
[CV13-0] A-f — recopie d’une fonction qui écrit déjà de l’argent (withdrawal_request), non inscrite
    gardes : code 1, réussis 4, échoués 2 → ROUGE (la garde voit la faute)
ℹ tests 44
ℹ suites 7
ℹ pass 15
ℹ fail 29
ℹ duration_ms 158631.4107
```

## 7. Ce qui n'a pas été fait

- Aucun correctif : la contre-vérification n'écrit que des tests rouges.
- Le cas antidaté (T6) n'a été lancé que devant les deux gardes et les six tests bornés, pas devant toute la CI.
- **Run rapide non lancé.** La branche imposée `cv/lot13-0` ne correspond à aucun motif `push` de `verify.yml` (`cv/**`
  absent), et `gh` n'est pas installé sur le poste. Le commit de tête porte la ligne `ci-rapide: tests/audit/cv13-0-trous.test.ts` :
  un déclenchement manuel (Actions → verify → Run workflow → branche `cv/lot13-0`) suffit. Résultat attendu : typecheck et
  lint verts (contrôle de types du fichier fait en local : 0 erreur), suite rouge avec 29 échecs et 15 réussites.
- Le contrôle de types complet (`tsc --noEmit`) manque de mémoire sur le poste ; seul le fichier ajouté a été contrôlé.

---

## Corrections (lot 13-0 bis, branche `lot13/gardes-bis`, 29/11)

Rapport du lot : `docs/lot13-0bis-rapport.md` (règle de chaque trou, registres, manifeste, ce que la garde ne voit
toujours pas). C3 et M10 avaient été corrigés par le lot 13c-1. `tests/audit/cv13-0-trous.test.ts` est repris dans la
branche ; **run rapide 927** (`2f535bdf2`) : `# tests 44 / # pass 44 / # fail 0`.

Deux changements d'outillage du test, sans toucher une assertion (décisions de Fallou du 29/11) :

- **T6a** : le filtre des « fichiers fictifs » (`b >= '20261231'`) écartait la migration antidatée elle-même ; aucune ligne
  ne pouvait la citer et T6a ne pouvait jamais être rouge. Fichier fictif = fichier absent du vrai dossier des migrations.
- **T20** : le registre de l'argent était remplacé par la seule entrée fictive ; depuis la fusion du 13c-1 (après cet
  audit), il contient deux écritures réelles, qui perdaient leur inscription. L'entrée fictive est désormais ajoutée au
  vrai registre.

| Test | Constat | Correctif | Run 927 |
|---|---|---|---|
| T13 | C1 | quinze tables d'argent ; `CREATE TABLE` classée ; table « argent » entrée dans la garde | rouge (la garde voit la faute) → test vert |
| T19 | C2 | écritures TypeScript : inventaire figé, nouvelles inscrites (`ECRITURES_TS`) | rouge → test vert |
| T3 | C3 | (13c-1) fichiers 0001-0012 lus | rouge → test vert |
| T1a, T1b | M1 | en-tête comparé comme des lignes ; `ALTER FUNCTION` inscrit | rouges → tests verts (T1a vert sur un poste en CRLF seulement : le test n'y retire rien) |
| T2a, T2b | M2 | ordre (R5) ; redéfinition d'argent inscrite même par ajouts seuls (sauf recopie identique) | rouges → tests verts |
| T6a, T6b (×6) | M3 | manifeste ; gardes sur tout fichier absent du manifeste ; six tests bornés : fichier antidaté avant 20261231 refusé | rouges → tests verts |
| T7 | M4 | empreintes du manifeste ; recopie depuis un fichier modifié refusée | rouge → test vert |
| T4 | M5 | fonction nouvelle reprenant la moitié d'une fonction d'argent = sa recopie | rouge → test vert |
| T10, T11a, T11b, T12, T17, T18 | M6, M7, F4, F6, F7 | DDL sur une table d'argent inscrit ; `U&` refusé | rouges → tests verts |
| T14 | M8 | écrivains calculés ; appels inscrits | rouge → test vert |
| T15 | M9 | `EXECUTE` inscrit | rouge → test vert |
| T20 | M10 | (13c-1) borne du témoin ; règle des écritures seule | vert → test vert |
| T5 | F1 | tout préfixe lu ; nom hors modèle refusé (manifeste) | rouge → test vert |
| T8 | F2 | une entrée par occurrence, remplaçante absente de l'ancienne définition, raison ≥ 4 mots | rouge → test vert |
| T9 | F3 | pas de coupe sur `--` dans un corps masqué | rouge → test vert |
| T16 | F5 | lecteur `E'…'` / `"…"` ; texte brut | rouge → test vert |
| — | F8 | champ `rapport`, vérifié par `tests/audit/lot13-0bis-registres.test.ts` | vert |
| témoin, R-a à R-h, A-a à A-f | ce qui tient | inchangés ; R-h reste vert (recopie identique, décision du 29/11) | verts |

Le run complet de la branche est donné au rapport du lot (§ 6).

# Règles des lots — Event Village

Règles ajoutées au lot 13-0 (28/11/2026) et complétées au lot 13-0 bis (29/11/2026, trous de `docs/audit-lot13-0.md`).
Elles valent pour toute migration à partir de `20261231` (lot 12e-1, correctifs urgents, lots 13 et suivants) **et pour
toute migration absente du manifeste, quelle que soit sa date**. Tests qui les vérifient à chaque run :
`tests/audit/lot13-0-recopies-generales.test.ts`, `tests/audit/lot13-0-argent-general.test.ts`,
`tests/audit/lot13-0bis-manifeste.test.ts`, `tests/audit/lot13-0bis-registres.test.ts` (et, pour les preuves,
`tests/audit/cv13-0-trous.test.ts`).

## 1. Registre des recopies déclarées

Quand une migration redéfinit une fonction qui existe déjà :

- partir de sa **dernière** définition (le dernier fichier de `supabase/migrations` qui la définit), jamais d'une plus ancienne ;
- garder **chaque ligne** de cette dernière définition, **dans le même ordre**. Ajouter des lignes est libre (sauf
  fonction d'argent, ci-dessous) ;
- garder l'**en-tête** : paramètres et `DEFAULT`, `RETURNS`, `LANGUAGE`, volatilité, `SECURITY`, `STRICT`, chaque `SET`
  (`search_path`…). Une ligne d'en-tête qui change se déclare comme une ligne du corps (par exemple
  `ligneOrigine: 'SET search_path = public'`) ;
- une ligne qui change, disparaît ou change de place s'inscrit dans `tests/helpers/recopies-declarees.ts`, **une entrée par
  occurrence** : fichier, fonction, ligne d'origine recopiée telle quelle, nouvelle ligne (présente dans la recopie,
  **absente** de l'ancienne définition ; pour une ligne seulement déplacée : la même ligne ; `null` si elle est retirée
  exprès), raison, rapport. Une ligne coupée en plusieurs : une entrée par nouvelle ligne, les suivantes avec `suite: true` ;
- **fonction d'argent** (liste de la garde, toute fonction qui écrit une table d'argent, ou qui appelle — même de loin —
  une fonction qui en écrit une : les écrivains sont calculés par la garde) : toute redéfinition, **même par ajouts
  seuls**, s'inscrit aussi à `REDEFINITIONS_ARGENT` (`tests/helpers/registres-gardes.ts`) ; chaque raison a au moins
  quatre mots. Seule une recopie **identique** (en-tête et corps, commentaires et espaces mis à part) n'a rien à inscrire ;
- une fonction **nouvelle** qui reprend au moins la moitié des lignes d'une fonction d'argent est traitée comme sa recopie :
  `REDEFINITIONS_ARGENT` avec `source`, lignes perdues déclarées sous le nom de la fonction nouvelle ;
- tout `ALTER FUNCTION` / `ALTER ROUTINE` / `ALTER PROCEDURE` sur une fonction déjà définie s'inscrit à `ALTER_FUNCTIONS` ;
- **une seule** redéfinition d'une même fonction par lot. Le lot se lit dans le nom du fichier : le premier mot après
  l'horodatage (`20270110000001_l13c1_commissions.sql` → `l13c1`). Une correction après contre-vérification qui doit
  redéfinir encore la même fonction prend son propre mot (par exemple `l13c1cv`).

## 1 bis. Registre des règles RLS redéfinies (lot B3, 23/12/2026)

À partir de `20270314`, une migration qui change, recrée ou retire une règle RLS (`CREATE`, `ALTER` ou `DROP POLICY`) part de sa
**dernière** version. Toute différence s'inscrit dans `tests/helpers/regles-declarees.ts` : fichier, règle
(`public.halls / halls_read_public`), texte entier avant et après (`null` si la règle est retirée), raison, rapport qui la cite.
Une règle recréée à l'identique n'a rien à inscrire. Test : `tests/audit/lb3-regles-recopiees.test.ts`, qui affiche les deux textes à
recopier.

Ce test oblige à montrer un changement, il ne le juge pas : l'auteur recopie les deux textes et il redevient vert. Donc la
**contre-vérification relit chaque « avant / après »** du registre, condition par condition, et la **raison nomme chaque condition
retirée** (ou dit qu'aucune ne l'est).

Les tables `hall_reservations`, `table_reservations`, `ticket_transfers`, `event_status_history`, `withdrawals`,
`referral_commissions`, `partner_subscriptions`, `promotion_orders` et `sponsored_promotions`, comme `orders` et `products`, se
lisent **colonne par colonne** avec une session : une colonne nouvelle y est fermée tant que le lot ne la donne pas.

## 2. Registre des écritures d'argent

Tables d'argent : `finance_ledger`, `payments`, `cashouts`, `refunds`, `withdrawals`, `referral_commissions`,
`referral_commission_payouts`, `finance_debts`, `sponsored_promotions`, `subscription_plans`, `platform_settings`,
`event_cash_refund_marks`, `payment_webhook_events`, `order_items`, `orders` (pour `orders`, un `UPDATE` ne compte que s'il
change une colonne de montant : `ORDERS_AMOUNT_COLUMNS` de `tests/helpers/sql-fonctions.ts`), et toute table créée et
classée « argent ».

- Un `INSERT`, `UPDATE`, `DELETE`, `MERGE` ou `TRUNCATE` sur une table d'argent n'est permis que **dans une fonction**
  inscrite dans `tests/helpers/ecritures-argent.ts` (fichier, fonction, table, raison, rapport). Une recopie d'une fonction
  qui écrit déjà de l'argent s'inscrit aussi. Jamais hors fonction (instruction directe d'une migration, bloc `DO`).
- La garde cherche aussi dans le texte brut : un commentaire qui cite une écriture (`-- UPDATE public.payments …`) donne un
  rouge ; reformuler le commentaire.
- Toute `CREATE TABLE` est classée dans `TABLES_CLASSEES` (argent ou non, raison, rapport).
- Tout DDL qui nomme une table d'argent (`CREATE`/`DROP TRIGGER … ON`, `ALTER TABLE`, `CREATE`/`DROP RULE`, vue,
  `INHERITS`, `PARTITION OF`, `LIKE`, `COPY`, `DROP TABLE`, `TRUNCATE`, `POLICY`, `GRANT`, `REVOKE`, `CREATE INDEX`)
  s'inscrit dans `DDL_ARGENT`. Tout `U&"…"` / `U&'…'` est refusé, sans exception.
- Tout appel d'un écrivain depuis une fonction nouvelle, ou ajouté par une recopie, s'inscrit dans `APPELS_ECRIVAINS`.
- Tout `EXECUTE` (SQL dynamique ; hors `EXECUTE FUNCTION` des déclencheurs et `GRANT`/`REVOKE EXECUTE ON`) s'inscrit dans
  `EXECUTE_DECLARES`, et une écriture d'argent en SQL dynamique reste interdite sauf nécessité signalée en tête du rapport.
- Code TypeScript (`app/`, `lib/`, `supabase/functions/`) : un `.from('<table d'argent>')` suivi de `.insert`, `.update`,
  `.upsert` ou `.delete` au-delà de l'inventaire figé (`tests/helpers/inventaire-ecritures-ts.ts`) s'inscrit dans
  `ECRITURES_TS` ; une écriture retirée oblige à baisser l'inventaire (égalité exacte).

## 3. Pour tous les registres

- Chaque lot inscrit ses entrées, avec le chemin de **son** rapport (`rapport: 'docs/<lot>-rapport.md'`), et les **cite
  dans ce rapport** (nom de la fonction ou de la table, et nom du fichier) : un test le vérifie. Sa contre-vérification les
  relit une à une.
- Une entrée qui ne correspond plus à rien rend le test rouge : le registre reste exact. Les entrées d'un lot fusionné ne
  changent plus, sauf pour être complétées (raison écrite au rapport).

## 4. Manifeste des migrations

- `tests/helpers/manifeste-migrations.ts` liste chaque migration fusionnée dans main avec son empreinte sha256. Une
  migration listée n'est **jamais** modifiée ni retirée : toute correction passe par une migration nouvelle.
- Toute migration nouvelle a un horodatage **strictement supérieur** au plus grand du manifeste, et un nom
  `^\d{14}_[a-z0-9]+_[a-z0-9_]+\.sql$` (seules les douze `0001` à `0012` y échappent). Deux lots en parallèle : celui qui
  fusionne le second renumérote ses migrations au-dessus de celles du premier.
- **Chaque lot ajoute ses fichiers au manifeste dans son commit de fusion dans main**, jamais avant (le test du manifeste
  affiche la ligne à recopier pour chaque fichier nouveau). Sa contre-vérification relit l'ajout.

## 5. Portée exacte des gardes, et ce qui reste à vérifier à la main

Les gardes lisent **les fichiers `.sql` de `supabase/migrations`** (tout préfixe numérique, comme le CLI de Supabase) et,
pour l'argent seulement, le code TypeScript de `app/`, `lib/`, `supabase/functions/`. Elles jugent les fichiers à partir de
`20261231` et ceux absents du manifeste. Elles ne voient pas :

- le **SQL dynamique** au-delà du mot `EXECUTE` (inscrit, il n'est plus lu) : la contre-vérification relit chaque `EXECUTE`
  inscrit et la chaîne qu'il exécute ;
- une écriture TypeScript dont la table est dans une variable, ou une requête coupée en deux instructions
  (`const q = db.from('payments'); q.update(…)`), un appel `rpc` (la garde des migrations juge la fonction appelée) ;
- l'**effet** d'une ligne : une ligne ajoutée dans une fonction ordinaire (non argent) est libre ; une recopie identique
  d'une fonction d'argent n'est pas inscrite ; une ligne changée dont la place est prise par une ligne identique ajoutée
  juste à côté peut être appariée par la plus longue sous-suite commune (cas du second `RETURN;` du 13c-1) — la
  redéfinition d'argent, elle, reste inscrite et relue ;
- un déclencheur posé sur une table **ordinaire** qui modifie `NEW` (montants recopiés dans une table d'argent ensuite) :
  vu seulement si la fonction écrit elle-même une table d'argent ;
- une fonction nouvelle qui reprend **moins de la moitié** d'une fonction d'argent (ou dont les lignes reprises font moins
  de 15 caractères) ;
- les droits (`GRANT EXECUTE` sur une fonction) et les politiques des tables non classées « argent » (autres tests) ;
- les `ALTER FUNCTION` posés par un bloc `DO … EXECUTE format(…)` **avant** 20261231 (l'en-tête précédent ne les
  connaît pas) ;
- les migrations d'avant `20261231` déjà au manifeste : leurs propres tests, bornés à leur lot, les gardent.

Chaque contre-vérification vérifie donc à la main, pour le lot : chaque entrée de registre citée au rapport ; les
`EXECUTE` inscrits ; les écritures TypeScript nouvelles (y compris par variable ou en deux temps) ; les déclencheurs
nouveaux sur des tables ordinaires ; les fonctions nouvelles proches d'une fonction d'argent ; l'ajout au manifeste dans le
commit de fusion.

## 6. Pile et déploiement (depuis la fusion du lot « Next 16 », 01/12/2026)

- Next **16.4.6**, React 19.3, construction **webpack** (`next build --webpack`, `next dev --webpack` : Turbopack ignore la
  fonction `webpack` de `next.config.mjs` et cassait la connexion). Budgets JS : `scripts/js-budget.json` (poids sous Next 16
  + 10 000 octets par route, décision du 01/12), jamais relevés sans décision.
- Une route ne compresse jamais elle-même sa réponse : Next 16 retire `Content-Encoding` des réponses de route et compresse
  lui-même (`compress: true`).
- Migrations sur un projet hébergé : CLI Supabase **3.4.0**, procédure de `docs/deploiement-projet-neuf.md` § 3 septies
  (`config validate`, `migration list --remote`, `db push --remote --dry-run`, `db push --remote`). **Ne pas retoucher
  `supabase/config.toml`** avant un push : il est valide pour le CLI 3.x. Sans `--remote`, le CLI 3.x vise la base LOCALE.

## 7. Règles de mouvement et d'expérience (décision de Fallou, 16/12/2026)

Tout écran, de chaque lot, suit les dix règles de `design-system/event-village/MASTER.md` (« Règles de mouvement et
d'expérience », copie de `docs/design/maquettes/regles-mouvement.md`). En bref :

1. **un retour qu'on sent** : l'élément touché réagit lui-même, plus une vibration courte sur Android ;
2. **transformer plutôt que remplacer** : un élément change d'état sur place ;
3. **changement d'icône** en fondu croisé avec un léger flou (2 à 4 px, 150 à 200 ms) ;
4. **rebond en bout de défilement** des rangées et des feuilles, jamais sur la page entière ;
5. **des entrées qui glissent** de 8 à 16 px avec un fondu, jamais un fondu seul ;
6. **une seule chose en avant** : une action principale par écran, rien ne clignote en boucle ;
7. **plus un bouton sert, moins il bouge** ;
8. **gros et proche** : actions importantes de 48 px et plus, à portée du pouce ;
9. **moins de choix** ;
10. **réponse en moins d'une seconde** : état appuyé en moins de 100 ms, squelette à la bonne forme.

Durées de 150 à 300 ms, courbes douces, transformation et opacité seulement, tout coupé ou réduit avec « réduire les
animations », aucune animation ne fait baisser les mesures de vitesse.

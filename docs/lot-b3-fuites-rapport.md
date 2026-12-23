# Lot B3 (C1) : fuites internes et nettoyage — rapport

Branche `securite/c1-fuites`, partie de `main` `b10ea09d90`. **Fusionnée dans `main` le 23/12/2026**
(feu vert de Fallou), ses trois migrations appliquées sur dev avant la fusion (script : 27 lignes OK). Références : `docs/audit/c1-lecture-directe.md` (§ 3, F4 à F11 ; étape 6),
`docs/lot-b1-lecture-directe-rapport.md`, `docs/c1-traces-rapport.md` (§ 9). Contre-vérification :
`docs/audit/cv-b3-fuites.md`, ses cinq constats sont traités (§ 10). Lecteurs : Fallou, et la session de contre-vérification.

## 1. En bref

- **Le client ne voit plus qui paie son remboursement.** Il voit le motif et le montant. L'établissement et l'administration le
  voient toujours.
- **Vingt colonnes internes** ne se lisent plus en direct : taux de commission, faute retenue contre l'établissement, qui a annulé,
  qui a encaissé, qui a traité un retrait, notes de l'administration…
- **La liste des partenaires** ne porte plus NINEA, RCCM ni adresse. Ils restent dans le dossier, dont l'ouverture est au journal.
- **Un nom très court** (« Fal », « Ba ») est maintenant effacé du journal quand le compte est supprimé.
- **Une règle de lecture recopiée de travers se voit tout de suite** : un nouveau test la compare à sa dernière version.
- Seul écran changé : la fiche d'une commande, côté établissement, dit en une ligne qui prend le remboursement en charge (l'information
  était dans le motif).
- Trois migrations, aucune donnée perdue. **Elles s'appliquent AVANT la fusion** (§ 8).

## 2. F4 : le payeur d'un remboursement

| Endroit | Avant | Après |
|---|---|---|
| `orders.cancel_reason` (client et vue du client) | « Retard du réseau (remboursement à la charge d'Event Village) » | « Retard du réseau » |
| `order_state_history.note` (client) | même texte | « Retard du réseau » |
| Avis du client, texte et copie (`notifications.metadata`, `notification_outbox.template_data`) | motif avec le payeur, plus `payer` et `partner_amount` | motif seul, sans ces deux champs |
| `orders.refund_payer` (déjà fermée au client) | rempli | rempli, seule source |
| Journal de l'administration, à la clôture | dans le motif | champ `payer` à part |
| Avis de l'établissement | dans le motif | une phrase : « Le remboursement est à la charge d'Event Village : vos ventes ne changent pas. », ou la somme reprise |
| Fiche de commande de l'établissement (`GET /api/partner/orders/[id]`) | dans le motif | champ `refundPayer`, et sa ligne à l'écran |

**Lignes déjà écrites.** `private.order_payer_cleanup`, lancée une fois puis supprimée par la migration, enlève la mention des
commandes annulées par Event Village, de leur historique et des avis du client. La mention est reconnue entière, ou **coupée** par la
limite de 300 caractères du motif (`private.order_payer_strip`, supprimée aussi). Elle reporte le payeur dans `refund_payer` s'il
y manque et qu'une somme a été rendue. Aucun montant n'est touché. Si rien n'a été rendu, `refund_payer` reste vide ; le choix
de l'équipe reste au journal. Le motif saisi par un établissement n'est jamais modifié, même s'il contient ces mots.

## 3. F5 à F11 : colonnes fermées à la lecture directe

Chacun lit toujours ses lignes, moins ces colonnes. Avant d'écrire la migration, j'ai cherché chaque lecture avec la session d'une
personne : aucun écran, aucune route ne lit ces tables ainsi.

| Fuite | Table | Colonnes fermées |
|---|---|---|
| F5 | `hall_reservations` | `commission_rate`, `cancelled_by` |
| F5 | `table_reservations` | `commission_rate`, `cancelled_by`, `onsite_recorded_by` |
| F5, même nature | `orders` | `commission_rate`, `partner_fault`, `code_hash` (non citées par l'audit ; le client les lisait aussi, comme le fixait le test du lot 12d) |
| F6 | `products` | `regulated_admin`, `regulated_checked_by`, `regulated_checked_at` |
| F7 | `ticket_transfers` | `claim_token_hash` |
| F8 | `event_status_history` | `actor_id`, en lecture et en temps réel |
| F9 | `withdrawals` | `processed_by` |
| F9 | `referral_commissions` | `eligible_net_revenue`, `uncapped_amount` |
| F10 | `partner_subscriptions`, `promotion_orders` | `granted_by` |
| F11 | `sponsored_promotions` | `admin_notes`, `reviewed_by` ; `admin_notes` retiré aussi de la route `partner/events/[id]/promotion` |

**Comment.** Un droit sur la table entière l'emporte sur un retrait par colonne. Le droit de table est donc retiré, puis rendu
colonne par colonne. Deux conséquences :

- une colonne ajoutée plus tard à l'une de ces tables est **fermée** tant qu'un lot ne l'ouvre pas ;
- pour l'application mobile : `select=*` sur ces tables avec une session répond `42501`. Il faut nommer les colonnes.

## 4. Règles, liste des partenaires, journal, garde

**Étape 6.** Le lot B1 avait déjà retiré la branche administration des règles des tables publiques. Il restait
`public.halls / halls_read_public`, sans effet puisque personne n'a de droit de lecture directe sur `halls`. Avant :
`(active ET validée ET partenaire listée) OU propriétaire`. Après : plus de règle, RLS active, donc aucune ligne.
Règles dans `public` : 46 → 45.

**Liste des partenaires.** `PARTNER_LIST_COLUMNS` (liste) et `PARTNER_SHEET_COLUMNS` (dossier) sont séparées dans
`lib/admin/partner-sheet.ts`.

**Noms courts.** Le remplacement portait sur le texte entier de la ligne ; il se fait maintenant valeur par valeur, dans les chaînes
seulement. `true`, `false`, `null` et les montants ne peuvent plus être abîmés. Jusqu'à trois lettres, seul le mot entier est
remplacé : « Fal » n'abîme pas « Falilou ». Une seule lettre et un nombre court restent écartés.

**Garde des règles recopiées.** `tests/audit/lb3-regles-recopiees.test.ts` relit toutes les migrations et reconstitue la dernière
version de chaque règle. À partir de `20270314`, toute règle changée ou retirée s'inscrit dans `tests/helpers/regles-declarees.ts`,
avec son texte avant et après. Le test est éprouvé sur l'erreur réelle du lot B1 (`sale_online` oublié) et la voit. Règle écrite
dans `CLAUDE.md`, § 1 bis.

**Point facultatif (`is_partner_owner()`) : non fait.** La fonction dépend de la ligne lue ; l'écrire `(SELECT …)` ne la ferait
pas évaluer moins souvent. `docs/apres-lancement.md` le dit déjà.

## 5. Pour la contre-vérification : argent, registres, fonctions

| Migration | Contenu |
|---|---|
| `20270314000001_lb3_payeur.sql` | `public.order_admin_cancel`, `public.order_absence_decide`, `private.order_close_apply`, `public.order_notify`, `private.order_payer_strip` et `private.order_payer_cleanup` (créées, lancées, supprimées) |
| `20270314000002_lb3_colonnes.sql` | droits de lecture des onze tables ci-dessus ; `DROP POLICY` de `halls_read_public` |
| `20270314000003_lb3_journal.sql` | `private.journal_term_text`, `private.journal_term_pattern`, `private.journal_scrub`, `public.audit_logs_pseudonymize` |

| Fonction | Dernière définition recopiée | Ce qui change |
|---|---|---|
| `public.order_admin_cancel` | `20270310000003_ldroa_argent.sql` | le bloc de quatre lignes qui ajoutait le payeur au motif est retiré |
| `public.order_absence_decide` | `20270310000003_ldroa_argent.sql` | `v_motive` sans le `CASE` du payeur |
| `private.order_close_apply` | `20261228000003_l12d_absence_signalement.sql` | le journal gagne `payer` |
| `public.order_notify` | `20270310000003_ldroa_argent.sql` | `payer` et `partner_amount` retirés, sauf vers `OWNER` |
| `public.audit_logs_pseudonymize` | `20261111000003_lot9quater_droits.sql` | remplacement par `private.journal_scrub`, noms dès deux lettres |

Entrées de registre, toutes au nom de ce rapport :

- `tests/helpers/recopies-declarees.ts` : 9 entrées pour `20270314000001_lb3_payeur.sql`, 9 pour `20270314000003_lb3_journal.sql` ;
- `tests/helpers/registres-gardes.ts`, `REDEFINITIONS_ARGENT` : `public.order_admin_cancel`, `public.order_absence_decide`,
  `private.order_close_apply` ;
- `tests/helpers/registres-gardes.ts`, `DDL_ARGENT` : 11 entrées de `20270314000002_lb3_colonnes.sql`, des `GRANT` et `REVOKE` de
  lecture seulement (`orders`, `withdrawals`, `referral_commissions`, `partner_subscriptions`, `promotion_orders`,
  `sponsored_promotions`) ;
- `tests/helpers/ecritures-argent.ts` : `private.order_close_apply` et `private.order_payer_cleanup`, table `orders` ;
- `tests/helpers/regles-declarees.ts` (nouveau) : `public.halls / halls_read_public`.

**À relire en priorité** : `private.order_payer_cleanup`, seule fonction du lot qui écrit sur des lignes existantes. Aucun
`EXECUTE`, aucun déclencheur nouveau, aucune écriture TypeScript nouvelle. Le manifeste n'est pas touché : il l'est au commit de
fusion.

## 6. Tests

Nouveaux : `lb3-fuites` (ce que lisent un client, un établissement, un visiteur, par la REST et en temps réel ; lignes d'avant le
lot), `lb3-colonnes-fermees` (listes exactes, rejeu, script de vérification qui dit ÉCHEC quand on défait une fermeture),
`lb3-regles-recopiees`.

| Test modifié | Ancienne valeur | Nouvelle valeur |
|---|---|---|
| `l12d-livreur-admin` | motif contient « remboursement à la charge de l'établissement » | motif égal à « Client absent : Client injoignable » |
| `l12d-livreur-admin` | motif contient « remboursement à la charge d'Event Village » | motif égal à « Client gêné par un retard du réseau », `refund_payer` = `EVENT_VILLAGE` |
| `l12d-livreur-admin` | 7 colonnes refusées au client ; `code_hash` lue | 10, avec `commission_rate`, `partner_fault` et `code_hash` |
| `cv12a-2-gardes` | témoin : le client lit `id, code_hash` | témoin : le client lit `id, order_state` |
| `migration-lot12d-rejouable` | 15 colonnes de `orders` fermées | 18, avec `commission_rate`, `partner_fault` et `code_hash` |
| `dossier-partenaire-9bis` | NINEA et RCCM servis par la liste | absents de la liste, comme l'adresse ; servis par le dossier |
| `lb2-statique` | « Fal », « rue » écartés du journal ; 3 caractères au moins | « Fal », « rue », « Ba » cherchés ; « A » et « 221 » écartés |
| `lb2-traces` | — | un cas ajouté : « Fal » et « Ba » effacés, le reste intact |
| `lc1-regles-administration` | 46 règles dans `public` | 45 ; le rejeu remet puis retire la règle de `halls` |
| `lc1-lecture-directe` | 47 règles évaluées | 46 |
| `migration-lot13a1-rejouable`, `migration-lot13b-rejouable` | droit de lecture sur la table entière | droit par colonne, `granted_by` fermé |
| `supabase/hotfix/2026-12-23-c1-lecture/03-verification.sql` | 46 règles attendues | 45 |

Aucun test retiré, aucun seuil baissé, aucun budget JS relevé.

## 7. Ce qui reste, à connaître

1. `referral_commissions` garde `commission_rate` et `amount` lisibles par le parrain : ce sont son taux et son gain. Leur
   division redonne le revenu net tant que le plafond ne joue pas. Fermer l'un des deux casserait le sens de la ligne.
2. **Un nom court qui est aussi un mot courant abîme des phrases du journal** (contre-vérification, M-3). Avec un compte au nom de
   « Par », « Vu par Fal » devient « Vu [anonymisé] Fal ». Un quartier ou une enseigne de deux ou trois lettres fait de même.
   Seules les lignes du compte supprimé sont touchées ; actions, montants, codes et `true`, `false`, `null` restent intacts.
   Rien à corriger : effacer le nom compte plus que garder la phrase.
3. Colonnes au nom interne laissées ouvertes, relues une à une : `controller_shifts.closed_by` et `discrepancy_validated_by`,
   `event_controllers.created_by`, `tickets.checked_in_by`, `participant_exports.actor_id`, et
   `admin_permissions.granted_by` (un administrateur y lit qui lui a donné ses propres droits). Une liste fermée dans
   `lb3-colonnes-fermees` signale toute nouvelle.
4. Le journal et `refunds.reason` gardent les anciens motifs avec le payeur : le client ne les lit pas, et ce sont des preuves.
5. Un e-mail ou un SMS déjà parti ne se rappelle pas.
6. Un ancien motif de 286 à 299 caractères garde un début de mot, comme « (rembours ». Il ne dit rien du payeur, et rien ne permet
   de le distinguer à coup sûr d'un texte de l'équipe.
7. La fiche d'un produit et le catalogue (`GET /api/partner/products/[id]`, `GET /api/partner/catalog`) rendent toujours à
   l'établissement la décision, les mots et la note de vérification, par des champs choisis au lot 12c. Ni l'auteur ni la date de
   la décision n'y sont.

## 8. Application par Fallou, juste avant la fusion

Après la contre-vérification et ton feu vert. Dans **PowerShell** :

```powershell
Set-Location C:\Users\DELL\Documents\event-village-c1f
New-Item -ItemType Directory -Force supabase\.temp | Out-Null
Copy-Item ..\event-village\supabase\.temp\* supabase\.temp\ -Recurse -Force
Remove-Item Env:SUPABASE_ACCESS_TOKEN -ErrorAction SilentlyContinue
npx -y supabase@3.4.0 config validate
npx -y supabase@3.4.0 migration list --remote
npx -y supabase@3.4.0 db push --remote --dry-run
```

La dernière commande doit citer **trois fichiers seulement**, dans cet ordre : `20270314000001_lb3_payeur.sql`,
`20270314000002_lb3_colonnes.sql`, `20270314000003_lb3_journal.sql`. Un autre fichier apparaît : s'arrêter et envoyer la sortie.
Sinon, dans la même fenêtre :

```powershell
npx -y supabase@3.4.0 db push --remote
```

Puis, dans l'éditeur SQL du projet, coller `supabase/hotfix/2026-12-23-c1-fuites/03-verification.sql` : **27 lignes, toutes
« OK »**. Ce script ne fait que lire. Une ligne « ÉCHEC » : ne pas fusionner, envoyer la ligne.

**L'ordre compte : migrations d'abord, fusion ensuite.** Le site actuel marche avec les nouvelles migrations. L'inverse n'est pas
vrai : avec le nouveau code et l'ancienne base, supprimer un compte dont le nom est très court pourrait échouer.

**À éviter entre l'application et la fusion** :

1. annuler ou rembourser une commande depuis l'administration : tant que le site n'est pas à jour, la fiche et l'avis de
   l'établissement ne disent pas qu'Event Village paie (rien n'est perdu, le payeur est en base) ;
2. changer une règle, une fonction ou un droit dans le tableau de bord Supabase ;
3. relancer l'ancien script `2026-12-23-c1-lecture/03-verification.sql` depuis `main` : il attend 46 règles et dirait ÉCHEC. La
   version de cette branche en attend 45 ;
4. lancer `db push` depuis `main` ou un autre dossier : le CLI n'y trouverait pas les trois fichiers et refuserait. Ne pas suivre
   son conseil de `migration repair` ;
5. fusionner une autre branche qui porte des migrations : elles devraient être renumérotées au-dessus de `20270314000003` ;
6. changer un de ces trois fichiers : toute correction passerait par une migration nouvelle.

**Contrôle à l'œil après la fusion** : annuler une commande d'essai en choisissant « Event Village » ; la page du client montre le
motif seul, la fiche de l'établissement dit qui paie. Ouvrir ensuite la liste des partenaires, puis un dossier.

## 9. Runs

| Run | Type | Commit | Résultat |
|---|---|---|---|
| 1281 | rapide 1/6 | `9398860809` | **rouge attendu** : tests seuls, sans migration ni code ; 7 suites sur 7 en échec, chaque fuite montrée. Une erreur de type dans `dossier-partenaire-9bis` et une colonne oubliée de ma liste, corrigées ensuite |
| 1282 | rapide 2/6 | `d3ddab3bc1` | 241 suites vertes sur 243. Deux tests à corriger, aucun défaut du code : `migration-lot12d-rejouable` attendait `orders.commission_rate` lisible ; `lb3-fuites` ne retrouvait pas l'avis du client, resté dans la file derrière ceux des autres suites |
| 1283 | rapide 3/6 | `b141b47e00` | **vert** : 6 suites sur 6, types et lint ; les deux suites rouges du run 1282 comprises |
| 1284 | **complet 1/2** | `9b6705cb4b` | **vert** : **762 suites sur 762**, types, lint, navigateur, responsive, budgets JS et mesures mobiles |
| 1285 | rapide 4/6 | `a6a3685a58` | corrections de la contre-vérification : 28 suites vertes sur 29. `lb3-colonnes-fermees` rouge : `lb3-fuites` laissait trois motifs coupés dans la base de test, et le script de vérification les y a trouvés |
| 1286 | rapide 5/6 | `70f2f54b76` | **vert** : 5 suites sur 5 ; le test nettoie la base derrière lui |
| 1287 | **complet 2/2** | `4e9128c86c` | **vert** : **762 suites sur 762**, types, lint, navigateur, responsive, budgets JS et mesures mobiles ; corrections de la contre-vérification comprises |

**Runs complets : 2/2. Runs rapides : 5/6.** Le dernier commit de la branche ne change que ce rapport, sans run.

Dans le run complet 1287 : argent, commandes, remboursement, billets, salles, tables et hors ligne verts. Mesures mobiles
(Lighthouse, médiane de 5) : accueil 99, fiche événement 100, Mes billets 100 ; réaction au toucher 88 ms. Budgets JS inchangés et
tenus sur les sept routes.

## 10. Suites de la contre-vérification

| Constat | Correction |
|---|---|
| I-1 | la mention coupée est retirée des commandes, de l'historique et des avis (`content`, `metadata.reason`, `template_data.reason`), directement dans `20270314000001_lb3_payeur.sql`, non appliquée. Quatre points ajoutés au script : 23 → **27**. Test sur l'état réel, produit par `order_cancel` : 262 caractères, deux payeurs, et 272. Autre test : 122 textes, de 240 à 300 caractères |
| I-2 | `partner_fault` et `code_hash` fermées avec `commission_rate` dans `20270314000002_lb3_colonnes.sql`. `DDL_ARGENT`, `FERMEES`, `ORDERS_CLOSED`, le script et `l12d-livreur-admin` mis à jour. `cv12a-2-gardes` lisait aussi `code_hash` en client : adapté |
| M-1 | `GET /api/partner/products` et les réponses de création, modification, statut et remise en vente ne rendent que `PARTNER_PRODUCT_COLUMNS` (`lib/products/product.service.ts`). Retirés : `regulated_admin`, `regulated_checked_by`, `regulated_checked_at`, `review_note`, `review_cleared_words`. `review_state`, `review_words` et `review_requested_at` restent : c'est l'état « à vérifier » que l'établissement voit déjà sur la fiche |
| M-2 | `CLAUDE.md`, § 1 bis |
| M-3 | signalé au § 7, point 2 |

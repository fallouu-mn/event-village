# Lot 12e-1 — Statistiques des commandes

**Fusionné dans main (`7da90e3b3`), run complet de main 921** (29/11) : 684 suites sur 684, e2e, responsive (0 défaut), budgets JS et mesure mobile verts (valide à la première tentative : accueil 92, fiche 94, Mes billets 94). Avant la fusion : run complet de la branche 914 (même code, `main` 3ccbf9fab compris) et mesure refaite seule au run 919 ; détail dans la section « Correctifs après contre-vérification ». Le texte ci-dessous, jusqu'à cette section, décrit la livraison du lot (run 883).

**Migrations à appliquer sur event-village-dev, dans cet ordre** (aucune n'est appliquée) : `20270105000001_l12e1_statistiques.sql`, `20270105000002_l12e1cv_correctifs.sql`, puis celles du lot 13c-1 : `20270110000001_l13c1_codes.sql`, `20270110000002_l13c1_inscription.sql`, `20270110000003_l13c1_commissions.sql`, `20270110000004_l13c1_comptes_lies.sql`.

**Livré, non fusionné.** Run complet final **883** (`c424aff80`, `main` à jour : `19cff4991`, lots avis phase 2 et 13-0
compris) : **671 suites sur 671**, budgets JS OK, mesure mobile valide à la première tentative (accueil 93, fiche 93,
Mes billets 92), contrôle responsive 0 défaut bloquant (dont le spec du lot, vert en clair et en sombre), e2e 782 sur 783.
Le run est rouge sur **deux défauts intermittents hors du lot**, aucun fichier commun :

- capture `pilotage-apercu` (organisatrice, mobile, clair) : « Documents must have <title> element » (axe) — même échec
  aux runs 870 et 874 de la branche `poids/lot2`, qui ne contient pas ce lot, et au run 872 ;
- contrôle d'hydratation « stress » d'Explorer (sombre, 1 440 px, fuseau Asia/Tokyo) : erreur n° 418 de React, défaut
  connu de Next 15 (`docs/stabilite-rapport.md`, montée Next 16 à part).

**Action demandée** : relancer les jobs en échec du run 883 (« Re-run failed jobs ») pour un verdict entièrement vert ;
je ne peux pas relancer un job moi-même.

Branche `lot12e/statistiques` (worktree `event-village-lot12e`), partie de `main` à `7fd5f0de1` (lots 12a à 12d fusionnés).
**Non fusionnée. Aucune migration appliquée** (ni sur event-village-dev, ni ailleurs). Le service reste fermé par
`features.orders_enabled` ; les tests l'ouvrent le temps de leur passage.

---

## Correctifs après contre-vérification (29/11)

**Livrés, non fusionnés.** Run complet final **914** (`923221dae`, `main` à jour : `3ccbf9fab`, lot 13c-1 compris) :
**684 suites sur 684**, typecheck et lint, budgets JS OK, e2e vert, contrôle responsive 0 défaut bloquant (dont le spec du
lot, en clair et en sombre). Seule la **mesure mobile** n'a pas conclu : « mesure faussée, à relancer » — la machine de la
CI est restée trop rapide aux trois tentatives (indice 3 260 à 3 710, plage du téléphone de référence 1 000 à 3 000),
seule la page Mes billets (que le lot ne touche pas) est sortie à 87 ; ce n'est pas un défaut des pages. Mesure refaite
seule, sur le même code (commit de documentation seulement), au run 919 (ligne `ci-perf: oui`) : **valide à la première tentative, tous les seuils tenus** : accueil 94 [89 ; 94 ; 93 ; 96 ; 94], fiche 94 [94 ; 94 ; 93 ; 95 ; 94], Mes billets 94 [93 ; 92 ; 94 ; 96 ; 96] (médianes sur 5 passages, seuil ≥ 90).

Contre-vérification : `docs/audit-lot12e1.md` (branche `lot12e/cv-rouges`, `acec3c59b`), aucun trou critique ni élevé ;
T1a et T1b moyens, T2 à T4 faibles. Décisions de Fallou du 29/11 appliquées telles quelles. Les suites
`tests/audit/cv12e1-*` sont reprises **sans aucun changement** : `git diff origin/lot12e/cv-rouges HEAD -- tests/audit/`
est vide. Aucune ligne de préparation n'est devenue impossible.

Commits de cette passe : `35b619278` (base), `f68bb4836` (écrans, routes, relevé, quotas), `690598fbc` (tests),
`1a74b7900` (S7, run 901), `b9af1eb43` (tableau de bord partenaire, voir T1b). Une première passe (`f6bcf371c` à
`5ff8ba205`) suivait une consigne remplacée depuis (créance comptée dans « repris », quota par minute, carte retirée) :
tout ce qu'elle avait de contraire aux décisions du 29/11 est défait par `35b619278` et `f68bb4836`.

### Trous fermés

| Trou | Correctif | Preuve |
|---|---|---|
| **T1a** (moyen) : paiement jamais devenu une vente (payé après l'échéance, payé deux fois, remboursé d'office) compté comme remboursement d'une commande, avec une « reprise » tirée de `refunds.facial_part` | `order_stats_figures` : un remboursement ne compte que pour un paiement qui a été une vente (écriture `VENTE-<paiement>` du grand livre) ; « dont repris sur les ventes de l'établissement » = écritures `REMB-<remboursement>` réellement passées, **plus jamais `refunds.facial_part`**. Un paiement qui n'a jamais été une vente n'est ni dans les ventes ni dans « repris ». Administration seulement : ligne à part « Paiements remboursés sans commande (payés trop tard ou deux fois) » (nombre, montant rendu aux clients), écran et relevé ; jamais servie à la partenaire | `cv12e1-1-trous` T1a ; **nouveau** `l12e1-statistiques` H (paiement en double : 1 commande, 3 000 vendus, aucun remboursement de commande, rien de repris ; Finances identique) et J (paiement arrivé après l'échéance : administration 1 paiement et son montant, aucun remboursement de commande ni reprise ; rien dans la réponse de la partenaire) |
| **T1b** (moyen) : reprise partie en créance après un retrait, invisible | la part devenue créance (`finance_debts`, clé `REMB-<remboursement>-CREANCE`) est **à part** : « À reprendre sur vos prochaines ventes : X F CFA » (onglet Argent et relevé), jamais comptée comme déjà reprise ; ventes nettes = vendu − repris − à reprendre (courbe comprise). **Écran Finances corrigé à la même source** : `finance_partner_summary` recopiée, son net (total et par activité) déduit les créances ; « remboursé » reste le grand livre ; deux clés ajoutées (`refunded_debt`, `debt_by_target`), servies par `GET /api/partner/finance` (`toTakeBack`). **Signalé** : la même source alimente le tableau de bord partenaire (« Recettes nettes »), `GET /api/partner/metrics` et la synthèse de l'export comptable ; leur net baisse donc aussi de la créance. Pour que le compte tombe juste à l'écran, l'indication de la carte devient « Ventes en ligne moins X de remboursements et Y à reprendre sur vos prochaines ventes. » (seulement s'il y a une créance) et l'export comptable reçoit la ligne « Remboursements à reprendre sur les prochaines ventes (part organisateur) » (seulement s'il y a une créance) | `cv12e1-1-trous` T1b ; `cv12e1-2-gardes` G1 ; **nouveau** `l12e1-statistiques` I : vente 4 000, retrait, vente 3 000, refus de la première → grand livre 3 000 repris + créance 1 000. Statistiques : vendu 7 000, repris 3 000, à reprendre 1 000, net 3 000 ; « dont repris » 3 000, « dont à reprendre » 1 000. Finances (commandes) : 7 000 / 3 000 / 1 000 / 3 000. Tableau de bord, indicateurs et export comptable : mêmes quatre montants. Courbe = net ; administration filtrée = partenaire ; « Statistiques de ventes » : 3 000 |
| **T2** (faible) : listes coupées en silence | rien n'est coupé en silence. **Relevé** : toutes les lignes jusqu'à 10 000 par liste ; au-delà, en tête du Résumé : « Relevé limité aux 10 000 premières lignes : choisissez une période plus courte. », et sous chaque liste coupée « N premiers plats sur M vendus… » (plats, plats jamais commandés, livreurs, établissements ; totaux servis par la base). **Écrans** : « 5 plats sur 1 240 » avec « Voir plus » (jusqu'à 500, puis « … : le relevé les donne toutes ») ; même chose pour les livreurs et la surveillance des établissements. **Filtres de l'administration** : un champ de recherche de partenaires (nom, 20 résultats, droit `payments.read`) au lieu d'une liste coupée ; les établissements proposés sont ceux de la partenaire choisie | `cv12e1-3-statique` T2a, T2b ; **nouveau** `l12e1-statique` S7 (phrase en tête du Résumé, rien quand rien n'est coupé) ; `l12e1-statistiques` K (« Voir plus » : 5 puis tous) et L (recherche : droits, résultats, filtres) ; captures e2e de la recherche |
| **T3** (faible) : aucune limite de débit | mécanisme existant (`reserveQuota` → `public.quota_reserve`), par compte : **20 relevés par heure, 300 consultations par heure** ; au-delà, 429 et « Trop de demandes en peu de temps. Réessayez dans quelques minutes. » (avec `Retry-After`) ; une demande refusée par la base (période invalide, établissement d'autrui) rend son unité ; garde indisponible : 503 (refus, jamais d'accès par défaut) | `cv12e1-1-trous` T3 ; **nouveau** `l12e1-statistiques` M (21 relevés : le 21e refusé avec la phrase ; constantes 20, 300, 3 600 s) |
| **T4** (faible) : deux écrans, deux comptes | la carte « Commandes » et le panneau « Commandes par statut » de « Statistiques de ventes » sont **gardés** et lisent la même fonction que les statistiques des commandes : `GET /api/partner/stats` appelle `order_partner_period_figures` (→ `private.order_stats_figures`) pour le nombre de commandes, les remises, le panier moyen et les ventes nettes des commandes ; la répartition par statut ne compte que les commandes transmises (payées), datées de leur réception | `cv12e1-1-trous` T4 ; **nouveau** `l12e1-statistiques` N (carte = statistiques, au franc) |

**PREMIUM (§ 27)** : rien à faire dans ce lot (décision du 29/11). Les statistiques des commandes restent ouvertes à toutes
les partenaires jusqu'au lot 13a.

### Migrations à appliquer (dans l'ordre, après un run de `main` vert)

| # | Fichier | Contenu |
|---|---|---|
| 1 | `supabase/migrations/20270105000001_l12e1_statistiques.sql` | migration du lot, **modifiée en place** (jamais appliquée) : T1a, T1b (`order_stats_figures`), créances dans la courbe, `couriers_total`, « Voir plus » (`order_stats_detail`, paramètre `p_more`), paiements sans commande et filtres de la partenaire choisie (`order_stats_admin`) ; fonctions nouvelles seulement |
| 2 | `supabase/migrations/20270105000002_l12e1cv_correctifs.sql` | **nouvelle** : recopie de `public.finance_partner_summary` (dernière définition `20261102000005_lot5_pilotage.sql:1184-1244`) ; nouvelles `public.order_partners_search` (recherche de partenaires, T2) et `public.order_partner_period_figures` (carte « Commandes », T4), rôle de service seul (`REVOKE … FROM PUBLIC, anon, authenticated` ; `GRANT EXECUTE … TO service_role`) |

Lecture seule, aucune écriture d'argent, aucun SQL dynamique. Rejouables (`migration-lot12e1-rejouable` : deux replays,
droits vérifiés). `03-verification.sql` entièrement OK (run 914, `hotfix-scripts`).

### Registres du lot 13-0 (`CLAUDE.md`)

- **Recopies déclarées** (`tests/helpers/recopies-declarees.ts`) : **une entrée** — fichier
  `20270105000002_l12e1cv_correctifs.sql`, fonction `public.finance_partner_summary`, ligne d'origine
  `'cash_tickets', v_cash_count);` remplacée par `'cash_tickets', v_cash_count,` (la réponse continue avec
  `'refunded_debt', v_debt, 'debt_by_target', v_debt_target);`) ; raison : T1b, décision du 29/11. Toutes les autres
  lignes de la dernière définition sont gardées ; les ajouts (créances, par activité, `v_ledger.net := v_ledger.net - v_debt`)
  sont des lignes nouvelles. Lot de la recopie : `l12e1cv`, une seule redéfinition. Les fonctions de
  `20270105000001` restent nouvelles (jamais définies avant).
- **Écritures d'argent** (`tests/helpers/ecritures-argent.ts`) : **aucune entrée** — rien n'écrit dans une table d'argent.
- Gardes `lot13-0-recopies-generales`, `lot13-0-argent-general` et `lot13-0-bornes` vertes (run 914).

### Tests existants modifiés (preuve : aucune assertion affaiblie)

- `tests/audit/` et `tests/audit-auth/` : **aucun changement** par rapport à `lot12e/cv-rouges`.
- Hors de ces dossiers, `git diff 36cf8d791 HEAD -- tests e2e` ne retire que 5 lignes, toutes remplacées (liste élargie ou contrôle plus strict) :

```
-export const RECOPIES_DECLAREES: readonly RecopieDeclaree[] = [];
-        for (const f of ['app/api/admin/orders/stats/route.ts', 'app/api/admin/orders/stats/export/route.ts']) {
-    orderBody, partnerAct, payOrder, placed, service, shiftOrder, tick, toReady, userClient, type Buyer, type Row, type TestPartner,
-                return { st, sums };
-        assert.deepEqual([n(allFig.online_sales), n(allFig.taken_back)], [Number(snap.sums.v), Number(snap.sums.r)]);
```

| Fichier | Changement | Raison |
|---|---|---|
| `tests/helpers/recopies-declarees.ts` | + une entrée | registre du lot 13-0 |
| `tests/parcours/l12e1-statique.test.ts` (mon test) | la nouvelle route de recherche ajoutée à la liste des routes d'administration contrôlées ; + S7 | T2 |
| `tests/parcours/l12e1-statistiques.test.ts` (mon test) | import élargi ; C « plateforme » : repris comparé au grand livre, créances comparées à `finance_debts`, net = vendu − les deux ; + sections H à N | un test par correctif ; règle T1a/T1b (plus strict) |
| `tests/schema/migration-lot12e1-rejouable.test.ts` (mon test) | + contrôle de la migration 20270105000002 (recopie, deux fonctions nouvelles, droits) | nouvelle migration |

### Runs des correctifs

| Run | Commit | Contenu | Résultat |
|---|---|---|---|
| 901 | `690598fbc` | rapide : 26 suites (audit, mes suites, gardes du 13-0, finance, pilotage, `hotfix-scripts`) + responsive + captures sombres | 25/26 : seul `l12e1-statique` S7 rouge (mon test découpait l'archive sur un nom de fichier qui apparaît d'abord dans la liste des types) ; responsive 0 défaut |
| 907 | `1a74b7900` | rapide : `l12e1-statique`, `cv12e1-3-statique` | vert |
| 908 | `b9af1eb43` | rapide : 18 suites qui lisent le tableau de bord, les indicateurs ou l'export comptable + responsive | vert (18/18, responsive 0 défaut) |
| **914** | `923221dae` | **complet**, après fusion de `main` (lot 13c-1) | 684/684, e2e, responsive, budgets verts ; mesure mobile faussée (machine trop rapide) |
| 919 | `07982467c` (documentation) | rapide : mesure mobile seule (`ci-perf: oui`) | **valide à la première tentative, tous les seuils tenus** : accueil 94 [89 ; 94 ; 93 ; 96 ; 94], fiche 94 [94 ; 94 ; 93 ; 95 ; 94], Mes billets 94 [93 ; 92 ; 94 ; 96 ; 96] (médianes sur 5 passages, seuil ≥ 90). |

Conflits de la fusion de `main` (`923221dae`) : ajouts seulement (registre des recopies : entrée du 12e-1 et entrées du
13c-1 ; liste des fichiers d'écran ; `docs/apres-lancement.md`). Aucune migration du 13c-1 ne redéfinit une fonction du
12e-1.

---

## À lire en premier

### Ce que dit le cahier des charges (passages exacts)

Le cahier des charges V3.0 (`docs/CDC-V3.md`) n'a pas de « section 12e » : le découpage 12a à 12e vient de l'état des
lieux (`docs/lot12-etat-des-lieux.md`, branche `etat/lot12`, § 1 : « Le dépôt ne découpe pas les lots 12b à 12e. Ni le
cahier des charges, ni les rapports ne les nomment : le seul »…). Passages du cahier sur les statistiques :

> **§ 73. STATISTIQUES** (partie IX, commandes) — commandes ; ventes ; panier moyen ; produits populaires ; livraisons ; annulations ; paiements.

> **§ 159. COMMANDES** (partie XVIII, statistiques) — nombre ; ventes ; panier moyen ; produits populaires ; livraisons ; annulations.

> **§ 158. PARTENAIRE** — événements ; tickets ; réservations ; commandes ; produits ; chiffre d'affaires ; paiements.

> **§ 29. TABLEAU DE BORD** — ventes ; réservations ; commandes ; tickets ; revenus ; paiements ; statistiques ; abonnement.

> **§ 163. SUPERADMINISTRATEUR** — Dashboard global : UTILISATEURS, PARTENAIRES, ÉVÉNEMENTS, TICKETS, RÉSERVATIONS, COMMANDES, FINANCE, PARRAINAGE, COMMUNICATION.

> **§ 129. PARTENAIRES** (back-office) — validation ; suspension ; abonnement ; activités ; statistiques.

> **§ 27. TARIFICATION** — STARTER : … statistiques de base. BUSINESS : … statistiques ; outils de gestion. PREMIUM : … statistiques avancées ; outils marketing.

> **§ 180. PARCOURS PARTENAIRE** — … RECEVOIR / LIVRER → STATISTIQUES.

État des lieux, § 5 (lot 12e) : « §73 et §159 (commandes, ventes, panier moyen, produits populaires, livraisons,
annulations, paiements) ; §29 tableau de bord ; §16 recherche par produit ; §17 plats du jour… » ; § 5.3 « Ce qui manque :
Agrégats propres aux commandes (panier moyen, produits populaires, part payée en ligne et à la remise séparées,
annulations par origine) pour la partenaire et l'administration » ; § 5.4 « Fonctions d'agrégats nouvelles (aucune
recopie) … Lectures d'argent seulement : contre-vérification recommandée (aucune commande non payée, aucune donnée
personnelle dans les agrégats). Aucun avis. »

Chaque mot des § 73 et § 159 a son chiffre : commandes et nombre (« Commandes »), ventes (« Ventes en ligne », net du
grand livre), panier moyen, produits populaires (« Plats » : plus et moins vendus, jamais commandés), livraisons (mode
« Livraison », résultats des livreurs, temps de livraison, retards), annulations (par le client, l'établissement, Event
Village ; refus ; sans réponse ; clients absents), paiements (en ligne, acompte, à la remise ; espèces reçues ;
remboursements et part reprise). **Ce que le cahier demande de plus et que ce lot ne tranche pas** : le § 27 réserve les
« statistiques avancées » au pack PREMIUM et laisse des « statistiques de base » au pack STARTER. Les abonnements ne
filtrent aucun écran aujourd'hui ; l'écran est ouvert à toute partenaire. **Décision attendue du client** : quels blocs
réserver à quel pack (proposition : chiffres clés et plats pour tous ; heures de pointe, livreurs et relevé tableur à
partir de BUSINESS).

### Ce qui existait déjà (revérifié dans le code)

- `app/partner/stats` + `GET /api/partner/stats` (lot 3, design 1c) : recettes nettes par activité lues au grand livre
  (`finance_ledger`, écritures VENTE et REMBOURSEMENT) ; pour les commandes, un compte par **ancien** statut
  (`order_status`) de **toutes** les commandes créées dans la période, y compris celles jamais payées, et un « panier
  moyen » sur ces mêmes commandes (`app/api/partner/stats/route.ts:55-57`, `:109-111`). **Constat** (pas une faille) :
  ce panier moyen compte des commandes non payées ; l'écran reste tel quel (hors du lot), et renvoie désormais vers les
  statistiques des commandes (lien « Statistiques des commandes »).
- « Ma journée » de l'écran des commandes (lot 12c, `order_partner_day`) : comptes du jour seulement.
- Finance de la partenaire (`GET /api/partner/finance` : ventilation `breakdown.orders`) et de l'administration
  (`finance_admin_earned`, `finance_admin_payments`) : sommes sans période par activité, ou revenus d'Event Village ; rien
  sur les commandes elles-mêmes (plats, heures, issues, livreurs).
- Pilotage (billetterie) : hors du lot.

### Migration

| # | Fichier | Contenu |
|---|---|---|
| 1 | `supabase/migrations/20270105000001_l12e1_statistiques.sql` | 8 index partiels ; aides `private.order_stats_pct`, `order_stats_change`, `order_stats_period`, `order_stats_figures`, `order_stats_detail`, `order_stats_watch` (à aucun rôle de l'API) ; `public.order_stats_partner(jsonb)`, `public.order_stats_admin(jsonb)` (rôle de service seul) |

**Aucune fonction recopiée** : toutes les fonctions sont nouvelles (contrôlé par `migration-lot12e1-rejouable` : aucune
n'existe dans une migration antérieure ; `order_quote_compute` jamais citée). Lecture seule : aucune donnée, colonne,
règle ni droit de table changés ; aucun `set_config`, aucune écriture dans les corps de fonctions. Sans BEGIN ni COMMIT,
rejouable (rejouée deux fois de plus dans une transaction annulée). `03-verification.sql` : aucune fonction ouverte à
`anon` ni `authenticated`, chaque `SECURITY DEFINER` fixe `search_path` (les fonctions d'agrégat fixent aussi
`plan_cache_mode = force_custom_plan` : un plan par appel, avec les vraies valeurs du périmètre). À appliquer après les
migrations de `main` (`…20261228000007` est la dernière) et, si le lot avis phase 2 fusionne avant, après ses
`20261230…` (l'horodatage `20270105` est déjà au-dessus).

### Registres du lot 13-0 (`CLAUDE.md`, fusionné dans `main` pendant le lot)

- **Recopies déclarées** (`tests/helpers/recopies-declarees.ts`) : **aucune entrée** — la migration ne redéfinit aucune
  fonction existante (garde `tests/audit/lot13-0-recopies-generales.test.ts`, verte).
- **Écritures d'argent** (`tests/helpers/ecritures-argent.ts`) : **aucune entrée** — aucune fonction du lot n'écrit dans
  `finance_ledger`, `payments`, `cashouts`, `refunds`, `withdrawals`, `referral_commissions`, `referral_commission_payouts`
  ni `finance_debts` ; aucun SQL dynamique (`EXECUTE`) (garde `tests/audit/lot13-0-argent-general.test.ts`, verte). Seul
  le test de performance écrit ces tables, dans une transaction annulée (hors migration).

### Failles

**Aucune faille trouvée** pendant le lot (les fonctions sont des lectures nouvelles au seul rôle de service ; la
partenaire n'a pas de paramètre « partenaire » : elle est déduite du compte en base ; un établissement d'autrui ou mal formé
est refusé en base ; l'administration est contrôlée deux fois, route et base). Deux **constats** sans risque de sécurité :

- `GET /api/partner/stats` (lot 3) compte dans « Commandes par statut » et dans son « panier moyen » les commandes jamais
  payées (voir ci-dessus) ; non modifié (hors du lot), signalé pour la suite.
- **Paliers arbitraires de Tailwind non produits** : `tailwind.config.ts:31-36` déclare un palier brut (`paysage`), ce qui
  empêche Tailwind de produire les variantes `min-[…]` (le commentaire de la configuration le dit pour le palier `xs`).
  Mes premières classes `min-[340px]`/`min-[400px]` étaient donc sans effet (vu sur les captures du run 862, corrigé par
  `xs:` et une grille `auto-fit`). **D'autres écrans du dépôt emploient encore `min-[…]`** (`grep -rhoE "min-\[[0-9]+px\]:" app components` :
  `min-[360px]:grid-cols-` ×8, `min-[360px]:col-span-`, `min-[375px]:whitespace-nowrap`, `min-[380px]:grid-cols-`,
  `min-[390px]:flex-row`…) : ces règles ne s'appliquent pas ; non touchés (hors du lot), à reprendre par un lot d'interface.

### Tests existants modifiés

Aucune assertion d'un test existant n'est modifiée ; `tests/audit/` et `tests/audit-auth/` ne sont pas touchés.
Listes de données complétées (signalées) :

| Fichier | Changement |
|---|---|
| `tests/helpers/design-files.ts` | + 4 écrans du lot (règles du système de design) |
| `e2e/support/responsive-pages.ts` | + `/admin/orders/stats` au contrôle responsive général ; `/partner/orders/stats` exclue de ce contrôle (derrière l'interrupteur), contrôlée par `e2e/lot12e1.responsive.spec.ts` |

### Fichiers partagés touchés

- `components/orders/partner/orders/OrdersBoard.tsx` : bouton « Statistiques » dans l'en-tête des commandes (après
  « Livreurs ») ;
- `components/orders/admin/AdminOrdersListView.tsx` : bouton « Statistiques » dans l'en-tête ;
- `app/partner/stats/page.tsx` : lien « Statistiques des commandes » dans le panneau des commandes ;
- `docs/apres-lancement.md` : section « Commandes : statistiques (lot 12e-1) ».
- Aucune dépendance ajoutée, `package.json` et `package-lock.json` non touchés (lot Next 16) ; aucun avis nouveau
  (catalogue du lot avis) ; pages budgétées (`/`, `/events/[id]`, `/tickets`, `/controller/scanner`, `/billet/hors-ligne`,
  `/explore`) non touchées.

---

## Écrans livrés

**Partenaire — `/partner/orders/stats`** (lien « Statistiques » de l'écran des commandes et de « Statistiques de
ventes »). Pensé pour une restauratrice sur son téléphone entre deux services :

- **En haut, quatre chiffres clés en grand** : *Ventes en ligne* (net du grand livre, avec « Après X repris pour des
  remboursements » s'il y a lieu), *Commandes* (« N remises au client »), *Panier moyen*, *Espèces à la remise* (« Hors
  Event Village »). Chacun avec une flèche (verte vers le haut, rouge vers le bas, neutre) et une phrase simple :
  « 12 % de plus que les 7 jours précédents », « 3 % de moins qu'hier », « Autant que le mois dernier à la même date »,
  « Rien sur la période précédente pour comparer ». Les chiffres comptent jusqu'à leur valeur en 300 ms (rien si
  « réduire les animations »).
- **Période en un geste** : puces *Aujourd'hui · 7 jours · 30 jours · Ce mois-ci · Dates* (défilement horizontal au
  téléphone) ; *Dates* ouvre deux champs « Du / Au » (« Un an au plus » ; la base refuse au-delà de 366 jours avec
  « Choisissez une période d'un an au plus (366 jours). »). Choix de l'établissement (« Tous les établissements » ou un
  seul) quand la partenaire en a plusieurs. L'adresse garde le choix (lien partageable, retour arrière).
- **Onglets** :
  - *Vue d'ensemble* : courbe heure par heure (aujourd'hui), jour par jour (jusqu'à 62 jours), semaine par semaine ou mois
    par mois, en *Commandes* ou en *Ventes*, avec la phrase « Votre meilleur moment : vendredi 21 novembre 2026,
    12 commandes. » ; valeur lue au toucher, à la souris ou aux flèches ; **Nos conseils** (trois au plus, voir plus
    bas) ; *Issue des commandes* (« 86 % des commandes ont été remises au client », annulées, refusées, sans réponse,
    client absent, en nombre et en part) ; *Répartition* (livraison / à emporter / sur place ; payées en ligne / acompte /
    en espèces à la remise) ; *Temps moyens* (réponse, préparation, livraison, remises en retard) ; *Argent* (ventes en
    ligne, reprises, net, espèces, remboursés aux clients dont repris sur vos ventes et dont pris en charge par Event
    Village).
  - *Plats* : « Votre plat star : Yassa poulet, 18 vendus. », plus vendus (quantité, montant, barre), moins vendus,
    « Jamais commandés sur la période » avec « Ouvrir le catalogue ».
  - *Heures de pointe* : carte de chaleur jours × heures (« Votre heure la plus chargée : vendredi 20 h. », légende
    moins → plus, case choisie au toucher ou aux flèches), par heure, par jour de la semaine.
  - *Livreurs* : livraisons, en retard (plus de 10 minutes après l'heure prévue), temps moyen, clients absents, espèces
    encaissées, remises, à remettre (prénom et initiale du livreur).
- **Conseils concrets tirés des chiffres** (seuils simples, jamais un montant recalculé) : « 3 commandes sans réponse
  cette semaine : quand vous êtes débordé, pensez à la pause de 15 minutes. » (lien vers les commandes) ; « Moussa D. a
  encore 8 000 F CFA en espèces à vous remettre : confirmez la remise dès réception. » ; refus fréquents → « mettez-le en
  rupture en un geste » ; retards → temps de préparation ; clients absents → paiement en ligne ; réponse lente ; plats
  jamais commandés ; heure de pointe → « prévoyez du renfort en cuisine ».
- **État vide accueillant** : « Vos premières commandes apparaîtront ici », avec « Voir les 30 derniers jours » pour une
  période courte. **Chargement en squelettes** du même gabarit (aucun saut). Bouton **« Télécharger le relevé »**.

**Administration — `/admin/orders/stats`** (lien « Statistiques » des commandes de l'administration ; droit
`payments.read`) : mêmes chiffres pour toute la plateforme, filtres *Partenaire* puis *Établissement*, onglet **« À
surveiller »** en deuxième position avec le nombre d'établissements signalés : tableau (cartes au téléphone) des
établissements, ceux qui posent problème en tête (refus ou annulations par l'établissement, sans réponse, clients absents,
signalements, en nombre et en part ; motifs écrits « Beaucoup de commandes sans réponse »…), seuils rappelés sous le
tableau ; plats avec le nom de l'établissement.

**Relevé tableur** (`.xlsx`, partenaire et administration) : feuilles *Résumé* (période, période précédente, chiffres et
issues, répartitions, temps, note sur les dates), *Par jour* (ou *Par heure* pour un jour), *Plats* (et jamais
commandés), *Heures* (jours × heures), *Livreurs*, et pour l'administration *Établissements* (motifs en mots). Libellés en
français, montants au format « 12 500 F CFA » (cellules numériques), jamais un code, un identifiant ni une donnée de
client. Écrit sans dépendance (`lib/orders/xlsx-writer.ts` : classeur Office Open XML, archive ZIP stockée, CRC-32).

### Si je manquais d'idées : deux versions proposées

- *Heures de pointe au téléphone* : la carte de chaleur garde 24 colonnes étroites (lisible, mais petite). Version B :
  « créneaux » (matin, midi, après-midi, soir) × jours, 4 colonnes larges, avec le détail par heure en dessous.
- *Vue d'ensemble de l'administration* : version A (livrée) = mêmes blocs que la partenaire ; version B = tableau des
  partenaires classées par ventes et par problèmes, chiffres clés au-dessus.

---

## Serveur ajouté

| Élément | Rôle |
|---|---|
| `order_stats_partner(p)` | `actor_id` (session), `venue_id` (un de ses établissements, sinon `VENUE_NOT_FOUND`), `period` (`AUJOURDHUI`, `7J`, `30J`, `MOIS`, `DATES` + `from`/`to`), `detail` (`ECRAN` ou `RELEVE`) ; partenaire = `partners.user_id` du compte actif (même règle que `order_partner_day`) |
| `order_stats_admin(p)` | `private.order_admin_allowed(actor, ['payments.read'])` ; filtres `partner_id`, `venue_id` (l'établissement doit être à la partenaire choisie) ; ajoute `watch` (à surveiller) et `filters` (partenaires et établissements qui prennent des commandes) |
| `private.order_stats_period` | jours de Dakar ; période précédente de même longueur (mois : mêmes jours du mois précédent) ; refus `INVALID_PERIOD` (format, date inexistante, inversée, début après aujourd'hui, période inconnue) et `PERIOD_TOO_LONG` (> 366 jours) ; découpage heure / jour / semaine / mois |
| `private.order_stats_figures` | chiffres clés d'une période (et de la précédente) |
| `private.order_stats_detail` | courbe, issues, répartitions, temps, carte de chaleur, heure et jour de pointe, plats, livreurs, signalements |
| `private.order_stats_watch` | établissements à surveiller (à partir de 5 commandes ; refus ou annulations par l'établissement ≥ 15 %, sans réponse ≥ 10 %, absences ≥ 10 %, signalements ≥ 10 %) |
| `GET /api/partner/orders/stats`, `…/export` | session active, puis interrupteur des commandes (404 service fermé), puis rôle partenaire ; paramètres `periode`, `du`, `au`, `etablissement` ; période inconnue transmise à la base (refusée, jamais remplacée en silence) |
| `GET /api/admin/orders/stats`, `…/export` | `verifyAdminAuth(req, { requiredPermission: 'payments.read' })` (et la base le revérifie) ; `partenaire`, `etablissement` en plus |

Définitions (identiques dans la base, l'écran et le relevé) :

- **commandes de la période** : commandes d'un établissement *transmises* (`received_at` : payées, ou payables à la
  remise ; jamais une commande non payée), reçues dans la période, heure de Dakar ;
- **ventes en ligne** : écritures VENTE du grand livre de la partenaire (compte ORGANISATEUR) des paiements de commande,
  datées de la période ; **reprises** : écritures REMBOURSEMENT des mêmes paiements ; **net** = ventes − reprises (calculé
  en base) ;
- **remboursements aux clients** : `refunds` des paiements de commande créés dans la période ; part reprise sur
  l'établissement = `facial_part` (égale aux écritures REMBOURSEMENT), part d'Event Village = le reste ;
- **espèces reçues à la remise** : `orders.onsite_amount` des commandes remises dans la période (hors Event Village) ;
- **panier moyen** : moyenne arrondie au franc de `goods_total` (plats, suppléments, livraison) des commandes remises ;
- **en retard** : remise plus de 10 minutes après l'heure prévue (`scheduled_for`) ; **temps de réponse** : de la
  réception à l'acceptation (ou au refus) ; **préparation** : du début de la préparation (ou de l'acceptation) à « prête » ;
  **livraison** : du départ du livreur à la remise.

Vie privée : les fonctions ne lisent ni `client_id`, ni nom, numéro, courriel ou adresse de client, ni numéro de
commande (contrôlé par `l12e1-statique` S3 sur le texte de la migration, et par `l12e1-statistiques` B et G sur les
réponses et le fichier) ; le seul nom de personne servi est le prénom + initiale du livreur (`private.order_person_short`) ;
aucun classement de clients.

---

## Égalité avec la finance (preuve)

`tests/parcours/l12e1-statistiques.test.ts`, section C, sur une graine réelle (commandes passées, payées, refusées, sans
réponse, annulées par l'équipe, livrées par un livreur ; montants calculés à la main dans l'en-tête du test) :

| Total des statistiques | Comparé à | Égalité |
|---|---|---|
| ventes en ligne, reprises, net (partenaire) | `GET /api/partner/finance` → `breakdown.orders` (`grossRevenue`, `refunded`, `netRevenue`) | au franc près |
| net (période) | `GET /api/partner/stats?from&to` → `revenue.orders` (écran « Statistiques de ventes ») | au franc près |
| ventes, reprises (période) | somme du grand livre (ORGANISATEUR, paiements de commande, mêmes bornes de Dakar) | au franc près |
| remboursements, part reprise, part d'Event Village | somme des `refunds` des paiements de commande ; `facial_part` = écritures REMBOURSEMENT | au franc près |
| espèces | somme de `onsite_amount` des commandes remises | au franc près |
| courbe (commandes, net, espèces) | totaux de la période | égalité |
| administration filtrée sur la partenaire | chiffres de la partenaire | identiques |
| administration, toute la plateforme | grand livre de toutes les partenaires, lu dans la même photo de la base (transaction REPEATABLE READ) | au franc près |

Chiffres attendus de la graine (vérifiés) : ventes en ligne 22 000, reprises 9 500 (refus 3 500 + sans réponse 6 000),
net 12 500, espèces 10 000, 6 commandes, 3 remises, panier moyen 6 000. **P1** (section D) : l'annulation par l'équipe
« à la charge d'Event Village » d'une commande payée 4 500 (remboursée 4 725 avec les frais) laisse ventes, reprises et
net **inchangés** ; « dont pris en charge par Event Village » augmente du montant remboursé. Le test de performance
refait l'égalité ventes/reprises = grand livre sur la graine de 120 000 commandes.

Sortie brute : section C verte aux runs 841 (rapide), 862 (complet) et 869 (rapide) ; égalité sur la graine de
120 000 commandes verte aux runs 841, 862 et 869.

---

## Performance (temps mesurés)

`tests/parcours/l12e1-perf.test.ts`, base locale de la CI (run 841, sortie brute `[PERF-L12E1]`), dans une transaction
annulée : 120 000 commandes sur un an (partenaire mesurée : 2 établissements, 24 000 commandes ≈ 66 par jour ; une autre
partenaire : 96 000), 240 000 lignes, 71 833 paiements, 78 289 écritures au grand livre, 6 456 remboursements ; graine
écrite en 18 s, statistiques du planificateur recalculées. Temps de la fonction en base, médiane de 3 appels (tous les
blocs de l'écran : chiffres clés, période précédente, courbe, issues, répartitions, temps, carte de chaleur, plats,
livreurs, signalements ; plus la liste à surveiller pour l'administration) :

```
[PERF-L12E1] graine : 120000 commandes, 240000 lignes, 71833 paiements, 78289 écritures, 6456 remboursements, écrite en 18 s
[PERF-L12E1] partenaire, un an, tous les établissements : médiane 341 ms (essais 352, 341, 339 ms) — 24000 commandes, ventes nettes 148424500
[PERF-L12E1] partenaire, un an, un établissement : médiane 317 ms (essais 325, 317, 316 ms) — 12000 commandes, ventes nettes 73827500
[PERF-L12E1] partenaire, 30 jours : médiane 88 ms (essais 89, 88, 87 ms) — 2037 commandes, ventes nettes 12631500
[PERF-L12E1] partenaire, relevé d’un an (fichier tableur) : médiane 344 ms (essais 359, 344, 341 ms) — 24000 commandes, ventes nettes 148424500
[PERF-L12E1] administration, un an, toute la plateforme : médiane 849 ms (essais 857, 849, 832 ms) — 120009 commandes, ventes nettes 743049000
[PERF-L12E1] administration, un an, une partenaire : médiane 358 ms (essais 358, 359, 355 ms) — 24000 commandes, ventes nettes 148424500
[PERF-L12E1] administration, relevé d’un an : médiane 836 ms (essais 839, 836, 836 ms) — 120009 commandes, ventes nettes 743049000
```

**Défaut trouvé et corrigé pendant le lot (administration)** : sur la base remplie du run complet (des dizaines
d'établissements sans commande), les fonctions de l'administration prenaient 1,3 à 3,0 s alors que celles de la partenaire
restaient à 0,3-0,5 s (runs 862 et 872). Le plan de la liste des filtres (partenaires et établissements qui prennent des
commandes) montrait un parcours de **toutes** les commandes pour chaque établissement sans commande (run 872) :

```
->  Seq Scan on venues ve (actual rows=16 loops=1)
      Filter: (orders_open OR EXISTS(SubPlan 1))
      SubPlan 1
        ->  Seq Scan on orders o (actual rows=0 loops=69)
              Filter: (venue_id = ve.id)
              Rows Removed by Filter: 120033
Execution Time: 1536.896 ms
```

Correctif (`d36bf3b8b`) : les établissements déjà commandés sont lus par un parcours « en sauts » de l'index
`idx_orders_venue_id` (une recherche par établissement distinct), dans la liste des filtres et dans celle des
établissements de la partenaire ; le test crée 30 établissements sans commande et exige un plan sans parcours complet des
commandes et moins de 200 ms. Run 876 : **0,144 ms** ; administration filtrée sur une partenaire 417 ms (partenaire seule
399 ms) ; toute la plateforme 1 020 ms :

```
[PERF-L12E1] partenaire, un an, tous les établissements : médiane 399 ms (essais 443, 399, 397 ms) — 24000 commandes, ventes nettes 148051500
[PERF-L12E1] partenaire, 30 jours : médiane 99 ms (essais 99, 99, 101 ms) — 1951 commandes, ventes nettes 12233000
[PERF-L12E1] administration, un an, toute la plateforme : médiane 1020 ms (essais 1015, 1020, 1020 ms) — 120000 commandes, ventes nettes 748292500
[PERF-L12E1] administration, un an, une partenaire : médiane 417 ms (essais 421, 417, 417 ms) — 24000 commandes, ventes nettes 148051500
[PERF-L12E1] plan — filtres de l’administration (partenaires et établissements qui prennent des commandes) : Execution Time: 0.144 ms
[PERF-L12E1] établissements à surveiller, plateforme, un an : 115 ms
[PERF-L12E1] chiffres clés, plateforme, un an : 227 ms
[PERF-L12E1] détail, plateforme, un an : 678 ms
```

Seuils du test : 3 s (partenaire, administration filtrée), 6 s (toute la plateforme) ; marge de 4 à 7 fois. Sur la même
graine, ventes et reprises de la partenaire sur l'année = somme du grand livre (égalité vérifiée). Aucune lecture ligne
par ligne : chaque bloc est une agrégation en base (une seule réponse JSON par écran) ; les lignes de commande ne sont lues
que pour les commandes remises de la période (plats).

**Plans d'exécution** (extraits bruts, `EXPLAIN (ANALYZE, BUFFERS)`) — périodes courantes, les index du lot servent :

```
commandes de la partenaire sur 30 jours : Bitmap Index Scan on idx_orders_stats_partner (actual rows=2043) — Execution Time: 1.152 ms
commandes d’un établissement sur 30 jours : Bitmap Index Scan on idx_orders_stats_venue (actual rows=1006) — Execution Time: 0.501 ms
grand livre de la partenaire sur 30 jours : Bitmap Index Scan on idx_finance_ledger_stats_partner (actual rows=1337) — Execution Time: 0.667 ms
```

Sur un an (20 % de la table pour cette partenaire), le planificateur préfère l'index existant `idx_orders_partner_id`
(8,2 ms) pour les commandes, un parcours parallèle pour toute la plateforme (20,4 ms) et, pour le grand livre joint aux
paiements, un parcours des paiements de commande avec l'index `idx_finance_ledger_payment` (70,5 ms) : choix du
planificateur sur une sélectivité forte, temps faibles. Index ajoutés (tous partiels) : `idx_orders_stats_partner`,
`idx_orders_stats_venue`, `idx_orders_stats_received`, `idx_orders_stats_handover_partner`, `idx_orders_stats_handover`,
`idx_finance_ledger_stats_partner`, `idx_finance_ledger_stats`, `idx_refunds_created`. Les fonctions d'agrégat fixent
`plan_cache_mode = force_custom_plan` : un plan par appel avec le vrai périmètre (partenaire, établissement ou plateforme),
jamais un plan générique figé.

---

## Tests et accès

| Suite | Contenu |
|---|---|
| `tests/parcours/l12e1-statistiques.test.ts` | A accès (anon 401 ; client 403 ; établissement d'une autre partenaire et identifiant mal formé 404 ; administrateur sans `payments.read` 403 ; partenaire sur la route de l'administration refusée ; refus aussi en base ; REST directe refusée ; 8 fonctions fermées à `anon` et `authenticated`) ; B chiffres, issues, répartitions, plats, livreur, temps, un établissement seul, aucune donnée de client ni de la partenaire B ; C égalité avec la finance ; D P1 ; E fuseau de Dakar (23 h 30 la veille, 0 h 30 le jour même ; même réponse avec une session de base à Tokyo et à Los Angeles) ; F périodes (vide, 366 jours acceptés, 367 refusés, inversée, future, date inexistante, inconnue ; aujourd'hui en 24 heures ; 7 jours) ; G relevé (vrai .xlsx relu : archive, CRC, feuilles ; français, F CFA ; ni nom, numéro, courriel ou adresse de client, ni numéro de commande, ni identifiant, ni code) |
| `tests/parcours/l12e1-statique.test.ts` | S1 aucune lecture REST ni calcul de montant dans les écrans et routes ; gardes des routes ; S2 aucune bibliothèque de graphiques ni de tableur ; S3 fonctions sans donnée de client ; S4 design-files et responsive ; S5 phrases et conseils ; S6 écriture du tableur (CRC de référence, échappement, aucune formule) |
| `tests/parcours/l12e1-perf.test.ts` | graine de 120 000 commandes dans une transaction annulée ; temps et plans |
| `tests/schema/migration-lot12e1-rejouable.test.ts` | ordre, rejouable, fonctions nouvelles seulement, lecture seule, droits, index |
| `e2e/lot12e1.responsive.spec.ts` | partenaire (vue d'ensemble, plats, heures de pointe, livreurs) et administration (vue d'ensemble filtrée, à surveiller), 390 et 1 440 px, clair et sombre, 0 défaut bloquant, captures ; aucune connexion (sessions préparées) ; interrupteur par le compteur partagé |

Runs complets : 862 (667/668 : l12e1-perf, voir Performance), 872 (668/668 ; e2e : capture pilotage-apercu), 878
(670/671 : somme de contrôle de l12e1-perf non bornée ; mesure « faussée », machine trop rapide ; n° 418 sur
`/halls/[id]`), **883** (671/671 ; voir l'état en tête). Suites du lot vertes à chacun de ces runs sauf l12e1-perf aux
runs 862 et 878 (défauts du test, corrigés et signalés ci-dessous).

**Mes propres tests modifiés pendant le lot (signalés)** :

| Test | Changement | Raison |
|---|---|---|
| `tests/parcours/l12e1-statique.test.ts` S6 | contrôle du caractère de contrôle sur le texte de la cellule (et non sur toute l'archive) ; nom de feuille à trois espaces | l'en-tête binaire du ZIP peut contenir l'octet 0x07 (run 841) |
| `tests/parcours/l12e1-perf.test.ts` | plan : « un index sert, aucun parcours complet » au lieu du nom exact de l'index ; temps des requêtes de l'administration à part ; filtres sans parcours complet et < 200 ms ; 30 établissements sans commande ; égalité avec le grand livre sur la même période | le planificateur choisit selon les statistiques tirées (run 862) ; défaut de l'administration trouvé (runs 862, 872) ; somme de contrôle non bornée (run 878) |
| `e2e/lot12e1.responsive.spec.ts` | espace insécable dans l'heure ; élément visible seulement pour « À surveiller » ; graine plus dense | runs 847 et 855 |

---

## Poids JS et mesure mobile

| Route (gzip, octets) | Avant (`main`, run 852) | Après (run 883) | Budget |
|---|---|---|---|
| `/` | 215 771 | 215 876 | 226 342 |
| `/events/[id]` | 225 643 | 225 748 | 233 316 |
| `/tickets` | 240 689 | 240 792 | 250 417 |
| `/controller/scanner` | 225 486 | 225 591 | 234 911 |
| `/billet/hors-ligne` | 214 385 | 214 490 | 224 268 |
| `/explore` | 226 398 | 226 503 | 235 712 |

+103 à +105 octets par route, **entièrement dus aux fusions de `main`** (lots avis phase 2 et 13-0) : les pages budgétées
ne chargent aucun fichier du lot (les écrans du lot sont des routes à part, `/partner/orders/stats` et
`/admin/orders/stats`) ; budgets jamais relevés. Mesure mobile (médiane de 5, seuil 90) : avant (`main`, run 852) accueil
94, fiche 94, Mes billets 90 ; après (run 883, valide à la première tentative) accueil 93, fiche 93, Mes billets 92 (run
872 : 96 / 94 / 94 ; run 878 : « faussée », machine trop rapide, non concluant). Réaction au toucher < 200 ms.

---

## Captures

Run complet 883 : `ci-results/runs/<run>/captures-responsive/` — 24 captures du spec du lot (`l12e1-<écran>__<largeur>__<thème>.jpg`) :

| Écran | Téléphone (390 px) | Ordinateur (1 440 px) |
|---|---|---|
| Partenaire, vue d'ensemble | `l12e1-partenaire-ensemble__390__clair.jpg`, `…__sombre.jpg` | `l12e1-partenaire-ensemble__1440__clair.jpg`, `…__sombre.jpg` |
| Partenaire, plats | `l12e1-partenaire-plats__390__…` | `l12e1-partenaire-plats__1440__…` |
| Partenaire, heures de pointe | `l12e1-partenaire-heures__390__…` | `l12e1-partenaire-heures__1440__…` |
| Partenaire, livreurs | `l12e1-partenaire-livreurs__390__…` | `l12e1-partenaire-livreurs__1440__…` |
| Administration, vue d'ensemble (une partenaire, un établissement) | `l12e1-admin-ensemble__390__…` | `l12e1-admin-ensemble__1440__…` |
| Administration, à surveiller | `l12e1-admin-surveiller__390__…` | `l12e1-admin-surveiller__1440__…` |

et 6 captures du contrôle responsive général (`adm-commandes-stats__360|768|1440__clair|sombre.jpg`, données des autres
specs). Relecture des captures du run 862 : courbe, carte de chaleur (clair et sombre), plats classés, « À surveiller » en
cartes au téléphone (motifs en rouge avec un pictogramme, pas la couleur seule) ; défaut vu et corrigé : chiffres clés sur
une colonne au téléphone (paliers `min-[…]` non produits, voir « Failles »).

---

## Essais pour un non-développeur

Sur event-village-dev, une fois la migration appliquée et le service des commandes ouvert :

1. Connectez-vous avec un compte partenaire qui a déjà reçu des commandes. Ouvrez **Commandes**, puis le bouton
   **Statistiques** (en haut). Vous devez voir quatre grands chiffres avec une petite flèche et une phrase
   (« … de plus que les 7 jours précédents »).
2. Touchez **Aujourd'hui**, **30 jours**, **Ce mois-ci** : les chiffres changent en un geste, l'adresse de la page aussi.
   Touchez **Dates**, mettez « Du » le 1er janvier 2025 et « Au » le 2 janvier 2026, puis **Afficher** : un message en
   rouge doit dire « Choisissez une période d'un an au plus (366 jours). ».
3. Ouvrez **Finances** dans un autre onglet : la ligne des commandes doit montrer les mêmes ventes, remboursements et net
   que l'onglet *Argent* des statistiques sur **30 jours** (si toutes vos commandes ont moins de 30 jours).
4. Onglet **Plats** : votre plat le plus vendu est en premier ; un plat jamais commandé apparaît dans « Jamais commandés ».
   Onglet **Heures de pointe** : touchez une case de la grille, la phrase au-dessus dit le jour, l'heure et le nombre de
   commandes. Onglet **Livreurs** : vos livreurs, leurs livraisons et les espèces encore à vous remettre.
5. **Télécharger le relevé** : un fichier `releve-commandes-…xlsx` s'ouvre dans Excel ou Google Sheets ; cherchez le nom
   ou le numéro d'un client : il ne doit apparaître nulle part.
6. Avec un compte de l'équipe qui a le droit « voir les paiements », ouvrez **Commandes** de l'administration puis
   **Statistiques** : choisissez une partenaire, puis un établissement ; l'onglet **À surveiller** met en tête les
   établissements avec beaucoup de refus, de sans-réponse, d'absences ou de signalements. Sans ce droit, la page
   refuse l'accès.
7. Sur votre téléphone, mettez le mode sombre et « réduire les animations » : tout reste lisible, rien ne bouge.

---

## Idées (classées par valeur)

1. **Résumé de la semaine en avis** (lundi 8 h, cloche + SMS court) : « Semaine du 17 au 23 novembre : 84 commandes
   (+12 %), plat star : Yassa poulet. Votre heure la plus chargée : vendredi 20 h. » — avis nouveau, **proposé** (le
   catalogue des avis bouge) : type `ORDER_WEEKLY_SUMMARY_PRO`, canaux cloche, notification, SMS (un segment GSM-7 au pire
   cas : « Event Village : 84 commandes cette semaine (+12 %). Plat star : Yassa poulet. Détail dans vos statistiques. »).
2. **Alerte de l'équipe sur un établissement à surveiller** (une fois par jour, au premier signal) : « Le Fromager : 3
   commandes sans réponse sur 6 cette semaine. » — avis nouveau, **proposé** (`ADMIN_VENUE_WATCH`, cloche et email).
3. **Objectifs** : la restauratrice fixe un objectif du mois (ventes ou commandes) ; jauge sous les chiffres clés et
   phrase « Encore 45 000 F CFA pour atteindre votre objectif ».
4. **Comparaison entre établissements** d'une même partenaire (côte à côte : commandes, panier, sans-réponse).
5. **Plats à mettre en avant** : croiser « jamais commandés » et heures de pointe pour proposer un plat du jour au bon
   moment (lien avec le lot 12e-2, plats du jour sur l'accueil).
6. **Prévision du coup de feu** : à partir des quatre derniers vendredis, « Vendredi soir, attendez-vous à environ 15
   commandes entre 19 h et 21 h ».
7. **Taux de retour des clients** (sans aucun nom : part des commandes passées par un client qui avait déjà commandé) —
   à valider avec le client au regard de la vie privée.
8. **Statistiques par pack** (§ 27 du cahier) : réserver certains blocs aux packs BUSINESS et PREMIUM (décision
   attendue, voir « À lire en premier »).

---

## Runs du lot

| Run | Commit | Mode | Résultat |
|---|---|---|---|
| 841 | `025bd9ff0` | rapide (25 suites) + responsive + captures | 23/25 (l12e1-statique S6, design-systeme tabular-nums) ; libellés d'axe qui se chevauchent ; n° 418 `/tables` |
| 847 | `d36c5dfb9` | rapide (3) + responsive + captures | suites vertes ; responsive général 0 défaut sur le lot ; spec : expression de l'heure ; n° 418 `/tickets/[id]` |
| 854 | `a3b75be9f` | — | annulé (poussée suivante) |
| 855 | `89f54833e` | rapide (2) + responsive + captures | suites vertes, responsive général 0 défaut ; spec : sélecteur de la vue « À surveiller » au téléphone |
| 860 | `1246ce680` | complet | annulé volontairement : deux runs complets déjà en cours (852 `main`, 858 lot 13) |
| 861 | `0075262c7` | rapide (1) | vert |
| 862 | `f6135258e` | **complet** | 667/668 (l12e1-perf) ; e2e, responsive, poids, mesure 94/92/91 verts |
| 869 | `c831c7eef` | rapide (4) | vert |
| 872 | `fe0a4e828` | **complet** | 668/668 ; responsive vert ; mesure 96/94/94 ; e2e 782/783 (pilotage-apercu) |
| 876 | `d36bf3b8b` | rapide (4) | vert (filtres de l'administration 0,144 ms) |
| 878 | `62e016e07` | **complet** | 670/671 (l12e1-perf : somme non bornée) ; mesure faussée ; n° 418 `/halls/[id]` |
| **883** | `c424aff80` | **complet** | **671/671** ; poids OK ; mesure 93/93/92 ; responsive 0 défaut ; e2e 782/783 (pilotage-apercu) ; stress d'hydratation n° 418 |

Résultats : `ci-results/runs/883-46226120559/` (fichiers bruts ; jamais récupérés par git).

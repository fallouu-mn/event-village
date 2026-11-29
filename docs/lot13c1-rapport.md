# Lot 13c-1 — Parrainage des prestataires (avant le lancement)

Branche `lot13/parrainage-prestataire` (depuis `main` 28e428dab, `main` 19cff4991 fusionné), worktree
`event-village-lot13c1`. Non fusionnée, aucune migration appliquée. Ce lot aura une contre-vérification.

**État au 29/11 :**
- run rapide 882 : 31/31 ;
- runs complets 886 et 887 : 673/673 suites, e2e et captures sans échec, poids JS dans le budget, mesure mobile OK ;
- dans chacun, une seule ligne rouge : l'erreur React 418 connue de Next 15.5, chaque fois sur une page différente que
  le lot ne touche pas (« Ma réservation de table », puis « Fiche d'une salle »).

**À décider par toi :** relancer le job responsive du run 887 (je ne peux pas le faire), ou accepter ces deux runs.
Preuve rouge de la faille F1 : run 881.

## À lire en premier

### Failles et trous trouvés (tests rouges, correctifs)

| # | Constat | Gravité | Preuve rouge | Correctif |
|---|---|---|---|---|
| F1 | **Code de parrainage tiré du numéro.** Le code d'un compte était `EV-` + les 6 derniers chiffres de son téléphone (`M/0011_referral_codes.sql:18-45`). Chaque lien partagé publiquement donnait 6 chiffres du numéro du parrain ; un numéro suffisait à deviner le code, et l'inscription répondait « code inconnu » ou non : on savait si ce numéro avait un compte. | moyenne (vie privée) | `tests/parcours/l13c1-faille-code-numero.test.ts` sur `lot13c1/rouges` (443fa59d2 = main + ce test seul), **run 881 rouge** : `[L13C1-FAILLE] numéro …773291 → code EV-773291` / `not ok 1 - le code d’un nouveau compte ne contient rien de son numéro`. | Migration 1 : codes tirés au hasard ; anciens codes remplacés et gardés en alias. Vert au run 882. |
| F2 | **Garde des recopies du 13-0 aveugle aux migrations d'origine.** `readMigrations` (`tests/helpers/sql-fonctions.ts`) ne lisait que les fichiers à 14 chiffres : une recopie d'une fonction née dans `0001`-`0012` (par exemple `set_referral_code_on_insert`) n'avait aucune définition précédente et passait sans contrôle. | trou de garde | Avant la correction, la garde ne nommait pas ma recopie de `set_referral_code_on_insert` (0 mention dans sa sortie) ; après : `20270110000001_l13c1_codes.sql : public.set_referral_code_on_insert — ligne de 0011_referral_codes.sql perdue sans être déclarée : "NEW.referral_code := generate_referral_code(NEW.id, COALESCE(NEW.phone, ''));"` | Le lecteur lit aussi les fichiers à 4 chiffres (b1b087e04). La ligne est déclarée au registre. |
| F3 | **Témoin sans borne haute dans la garde de l'argent du 13-0** (`tests/audit/lot13-0-argent-general.test.ts:111-113`, « lot avis ») : il exigeait zéro écriture d'argent après le 30/12 avec un registre vide, donc il rendait rouge tout lot 13 qui écrit de l'argent, même déclaré. | trou de garde | Sortie locale avant : `✖ témoin : sur le lot avis (depuis 20261230), même verdict que cvavis2-3 S3 (aucune écriture)`. | **Fenêtre seule** bornée à `< 20261231`, comme les six filtres du 13-0 ; **assertion inchangée**. |
| F4 | Risque que le lot pouvait créer (évité) : au remboursement, deux commissions N1 de côtés différents auraient été traitées dans l'ordre de leur identifiant (aléatoire). Le budget restant aurait donc coupé tantôt l'une, tantôt l'autre. | évité | — | `fin_referral_on_refund` traite les lignes dans l'ordre de priorité du calcul (cas 9 du run 882). |

Aucune faille trouvée dans le calcul existant du côté acheteur. Ses montants sont inchangés : 5 suites de commissions
existantes sont vertes au run 882.

### Migrations (`20270110000001` à `20270110000003`, préfixe `_l13c1_`, sans BEGIN ni COMMIT, rejouables)

| Fichier | Contenu |
|---|---|
| `20270110000001_l13c1_codes.sql` | `referral_commissions.side` (`BUYER` par défaut, `SELLER`). Deux clés d'unicité sur les commissions d'origine : `uq_referral_commissions_side` (paiement, côté, niveau) et `uq_referral_commissions_sponsor` (paiement, parrain : jamais deux commissions au même parrain). Table `referral_code_aliases` (RLS, aucune règle). `referral_code_new()`, recopie de `set_referral_code_on_insert`. Bloc `DO` : anciens codes `EV-<chiffres>` mis en alias, nouveaux codes donnés (table `users`, pas d'argent). `referral_code_resolve()`, `private.referral_person_label()`. |
| `20270110000002_l13c1_inscription.sql` | Recopie de `partner_register_finalize` : la relation `CLIENT_TO_PRESTATAIRE` est créée dans la même transaction que la fiche. Recopie de `private.notif_referral_signup` (variante prestataire). Type `REFERRAL_PROVIDER_VALIDATED`, avec `private.notif_referral_provider_validated` et le déclencheur `trg_referral_provider_validated_notify` sur `partners`. |
| `20270110000003_l13c1_commissions.sql` | Recopies de `calculate_referral_commissions` (côté vendeur, plafond commun) et de `fin_referral_on_refund` (ordre de priorité, côté recopié). `referral_provider_simulation()` (lecture seule). |

Droits (vérifiés par `tests/schema/migration-lot13c1-rejouable.test.ts`, vert au run 882) :
- fonctions publiques nouvelles et recopiées : rôle de service seul ;
- fonctions `private` : aucun rôle de l'API ;
- `hotfix-scripts` (03-verification) : vert, tous les points OK.

**Je ne recopie aucune fonction des réglages.**

### Recopies et lignes déclarées (`tests/helpers/recopies-declarees.ts`)

Chaque recopie part de sa **dernière** définition :

| Fonction | Recopiée depuis | Lignes déclarées |
|---|---|---|
| `public.set_referral_code_on_insert` | `0011_referral_codes.sql:50-58` (seule définition ; `search_path` de `20261031000001:20` gardé) | 1 : `generate_referral_code(NEW.id, …)` → `public.referral_code_new()` |
| `public.partner_register_finalize` | `20261109000004_lot9bis_droits.sql:559-630` | 0 : lignes ajoutées seulement |
| `private.notif_referral_signup` | `20261230000005_avis_parrainage_paiement.sql:48-65` | 1 ligne coupée en 2 entrées : `'data', '{}'` → `'data', CASE … 'PROVIDER' … ELSE '{}' END` |
| `public.calculate_referral_commissions` | `20261130000005_l12a_paiement.sql:429-534` | 1 : message « paiement introuvable » écrit en phrase (sinon `design1b-mots` est rouge) |
| `public.fin_referral_on_refund` | `20261106000004_lot8_commissions.sql:123-192` | 5 : `ORDER BY` (ordre de priorité), puis colonne et valeur `side` dans les deux INSERT |

**À relire en particulier par la contre-vérification.** Dans `calculate_referral_commissions`, deux `RETURN;` du côté
acheteur (relation absente) deviennent `EXIT acheteur;`, et la date de disponibilité est calculée avant le bloc (lignes
déplacées). La garde compte les lignes : le côté vendeur ajoute trois `RETURN;`, si bien que ces deux changements ne sont
**pas** des « lignes perdues » pour elle, et je ne peux pas les déclarer (une entrée sans ligne perdue rend le registre
périmé). Ils sont écrits dans l'en-tête de la migration (point 1).

### Écritures d'argent déclarées (`tests/helpers/ecritures-argent.ts`)

| Fichier | Fonction | Table | Raison |
|---|---|---|---|
| `20270110000003_l13c1_commissions.sql` | `public.calculate_referral_commissions` | `referral_commissions` | 4 INSERT : acheteur N1 et N2 (lignes d'origine), vendeur N1 et N2 (nouveaux). Grand livre par `fin_ledger_credit`. |
| `20270110000003_l13c1_commissions.sql` | `public.fin_referral_on_refund` | `referral_commissions` | UPDATE (annulation), 2 INSERT (prorata, régularisation). Grand livre par `fin_ledger_credit` et `fin_ledger_debit`. |

Aucune écriture d'argent hors fonction, **aucun `EXECUTE`** dans les trois migrations. Ces deux points sont contrôlés
par `l13c1-statique` (« aucun EXECUTE », « écritures d'argent : … seules »). Les droits des recopies sont réaffirmés par
des `REVOKE` et `GRANT` écrits en clair, sans bloc dynamique.

### Ordre de priorité du plafond commun

Budget = revenu net d'Event Village sur le paiement. Il est consommé dans cet ordre, chaque ligne bornée par le reste :

**1. acheteur N1 → 2. acheteur N2 → 3. vendeur N1 → 4. vendeur N2.**

- Le côté acheteur passe d'abord : ses montants sont exactement ceux d'avant le lot.
- Le même ordre sert au remboursement : le budget restant y est consommé dans cet ordre.
- Un parrain déjà servi pour ce paiement ne reçoit rien de l'autre côté.

Tests : cas 4 (vente) et cas 9 (remboursement) de `l13c1-commissions`.

### Tests existants modifiés (tous signalés)

| Fichier | Changement | Pourquoi |
|---|---|---|
| `tests/helpers/sql-fonctions.ts` | lecteur des migrations : fichiers à 4 chiffres lus | F2 |
| `tests/audit/lot13-0-argent-general.test.ts:111-115` | **fenêtre seule** (`< 20261231`), assertion inchangée | F3 |
| `tests/helpers/recopies-declarees.ts`, `tests/helpers/ecritures-argent.ts` | entrées du lot (registres prévus pour cela) | règle des lots |
| `tests/parcours/notif-modeles.test.ts` (fin de la table) | `ess('REFERRAL_PROVIDER_VALIDATED', …)` ajouté | nouveau type d'avis |
| `tests/parcours/notif-outbox.test.ts` (registre attendu) | même ajout | nouveau type d'avis |
| `tests/parcours/email-regle-envoi.test.ts:88` | type ajouté **sur la ligne existante**, pour que les lignes citées par `docs/recette-billetterie.md:74` ne bougent pas | petite étape sans email (règle G.49) |
| `tests/helpers/design-files.ts` | deux composants ajoutés | système de design |

Aucun autre fichier de `tests/audit/` ni de `tests/audit-auth/` n'est touché.

### Fichiers partagés avec d'autres lots

- `app/api/partner/register/route.ts`, `app/partner/register/page.tsx`, `partner_register_finalize` : les mêmes que **13e-1**
  (ne pas les mener en parallèle) ;
- `middleware.ts` (une ligne) ;
- `lib/notifications/catalog.ts`, `catalog-types.ts`, `outbox-labels.ts` ;
- `app/api/auth/register/route.ts` ;
- `app/wallet/page.tsx` : page non budgétée.

Pages budgétées : aucune touchée ; le bloc des taux de l'accueil n'est pas touché.

### Changements de comportement à connaître

- L'inscription **client** refuse maintenant le code d'un compte suspendu ou supprimé (« code inconnu »). Elle reconnaît
  les anciens codes par leurs alias.
- Le code affiché à un compte dont l'ancien code venait de son numéro **change** (nouveau code au hasard) ; l'ancien lien
  reste reconnu.
- Le titre de la section du portefeuille devient « Inviter et gagner ».

## Écrans

**Portefeuille** (`app/wallet/page.tsx`, section 4, composant `components/referral/ReferralInvite.tsx`) :
- **Deux boutons côte à côte, téléphone compris** : « Inviter un client » et « Inviter un prestataire ».
  - Chaque bouton ouvre le partage du téléphone (WhatsApp, SMS…) avec un message prêt et le bon lien.
  - Sans partage possible, le message et le lien sont copiés.
  - « Copier le lien » sous chaque bouton.
- Le taux d'une invitation faite aujourd'hui est dit précisément : « 7 % de la part d'Event Village sur ses ventes en
  ligne, pendant 24 mois ». Il ne s'applique pas au prix du billet.
- **Simulateur** : « Si votre prestataire vend 100 billets à 5 000 F, vous gagnez environ 1 199 F » (chiffre du run 882).
  On choisit le nombre de billets (50, 100 ou 500) et le prix (2 000 à 20 000 F).
- **Filleuls séparés** : « Clients invités (n) » et « Prestataires invités (n) ».
  - Chaque filleul apparaît en prénom et initiale (« Khady F. »), avec sa date et le taux **réel de sa relation**.
  - Le dossier d'une prestataire est « validé » ou « en vérification ».
- Les dernières commissions d'une vente disent « Commission sur les ventes d'un prestataire invité ».

**Inscription pro** (`app/partner/register/page.tsx`, composant `components/referral/InviteCodeField.tsx`) :
- Le `?ref=` du lien est lu et le code se remplit seul.
- Le code est vérifié en direct : bandeau « **Invitée par Awa D.** ».
  - Un ancien code donne « Code d'invitation reconnu », sans prénom.
- Sans lien, le champ facultatif est en fin de formulaire, section « 4. Invitation ».
- Code inconnu : « Ce code n'existe pas. Vérifiez-le ou laissez le champ vide. », sous le champ.

Animations de 200 ms (opacité et translation), coupées par « réduire les animations » (`motion-reduce:animate-none`,
contrôlé par `l13c1-statique`). Seuls les jetons du système de design sont utilisés : `design-systeme` et
`design1b-mots` sont verts.

## Serveur

- `POST /api/partner/register` : `referralCode` facultatif. Un code inconnu est refusé (400 `REFERRAL_CODE_UNKNOWN`) :
  - **avant tout SMS** à l'appel 1 ;
  - **avant la consommation du code SMS** à l'appel 2.

  Le code est ensuite revérifié dans la transaction. En cas de course, la réponse est `REFERRAL_CODE_UNKNOWN` et rien
  n'est écrit.
- `GET /api/referrals/code?code=` (public, quota de 30 par heure et par adresse) :
  - réponse `{ valid, sponsor: « Awa D. » | null }` ;
  - jamais de numéro, d'identifiant ni de nom complet ;
  - 887 millions de codes possibles.
- `GET /api/referrals/my-stats` : champs ajoutés, aucun retiré : `providerLink`, `inviteRates`, `referrals` (clients et
  prestataires, prénom et initiale, taux réels), `simulation`, `recentCommissions[].side`. Les filleuls ne sont lus que
  par prénom et nom (contrôle statique).
- Calcul, côté vendeur :
  - parrain de la propriétaire de `payments.partner_id`, **seulement par une relation `CLIENT_TO_PRESTATAIRE`**, aux taux
    figés de cette relation ;
  - aucune commission pour un achat de la propriétaire (son compte, son numéro, ou un numéro qu'elle a déjà utilisé) ;
  - aucune commission pour un parrain qui achète lui-même, ni pour un parrain déjà servi ;
  - même date de disponibilité que le côté acheteur, donc même report par `referral_commissions_realign`, que je n'ai
    pas eu à recopier.

## Avis et textes

| Avis | Canaux | Texte |
|---|---|---|
| `REFERRAL_SIGNUP` (variante `kind: PROVIDER`) | cloche, notification | « Nouveau filleul prestataire » — « Un prestataire s'est inscrit avec votre lien. Vous gagnerez une commission sur ses ventes dès la validation de son dossier. » |
| `REFERRAL_PROVIDER_VALIDATED` (nouveau, nuit reportée) | cloche, notification | « Prestataire invité validé » — « Le dossier du prestataire que vous avez invité est validé. Vous gagnez désormais une commission sur ses ventes en ligne. » Une fois par relation. Données vides : jamais le nom. |

Messages à partager, sans pourcentage ni chiffre (contrôlé par `l13c1-statique`) :
- client : « Je t'invite sur Event Village : soirées, concerts et sorties, avec des billets payés par Wave ou Orange
  Money. Inscris-toi avec mon lien : » ;
- prestataire : « Tu organises des événements, tu as une salle ou un établissement ? Vends tes billets et tes
  réservations sur Event Village, payés par Wave ou Orange Money. Inscris-toi avec mon lien : ».

## Exemples chiffrés (montants réels du run 882, frais de la base de test : service 5 %, Wave 1,5 %)

**Un billet de 10 000 F**, acheteur parrainé (5/2) chez une prestataire parrainée (7/2) :
- service 500 F, total 10 500 F, Wave 157,50 F, **revenu net 342,50 F** ;
- acheteur : N1 **17,13 F** et N2 **6,85 F** ; vendeur : N1 **23,98 F** et N2 **6,85 F** ;
- total 54,81 F ; Event Village garde 287,69 F.
- Si le parrain de la prestataire est Ambassadeur : 10 % et 3 %, soit 34,25 F et 10,28 F (cas 2).

**Un abonnement de 25 000 F** payé par la prestataire parrainée :
- Wave 375 F, **net 24 625 F** ;
- son parrain : **1 723,75 F** (7 %, taux de sa relation), le parrain de celui-ci : **492,50 F** (2 %) ;
- rien côté vendeur : c'est son propre achat.

**Plafond**, billet de 1 000 F (net 34,25 F), taux d'essai 50/0 côté acheteur et 40/20 côté vendeur :
- 17,13 + 13,70 + **3,42** (calculé 6,85, coupé) = 34,25 F, jamais plus.

**Remboursements** :
- **Total**, billet de 10 000 F : les quatre commissions sont annulées et les quatre soldes PARRAINAGE reviennent à 0.
- **Partiel**, panier 1 000 F + 100 F (net 37,67 F), taux 50/0 et 40/10 :
  - commissions 18,84 + 15,07 + 3,76 F ;
  - billet de 100 F rendu : revenu net restant **32,67 F** ;
  - remplaçantes : acheteur N1 17,13, vendeur N1 13,70, vendeur N2 **1,84** (prorata 3,42 coupé) ;
  - somme 32,67 F, chaque remplaçante du même côté que sa commission.

## Tests et accès

Run rapide **882** (4e1ba1830), sortie brute :

```
tests/parcours/l13c1-commissions.test.ts          PASS     17.4s     0
tests/parcours/l13c1-inscription.test.ts          PASS     4.2s      0
tests/parcours/l13c1-codes.test.ts                PASS     3.2s      0
tests/parcours/l13c1-statique.test.ts             PASS     1.3s      0
tests/parcours/l13c1-faille-code-numero.test.ts   PASS     1.5s      0
tests/schema/migration-lot13c1-rejouable.test.ts  PASS     410ms     0
tests/audit/lot13-0-recopies-generales.test.ts    PASS     913ms     0
tests/audit/lot13-0-argent-general.test.ts        PASS     754ms     0
tests/audit/lot13-0-bornes.test.ts                PASS     23.3s     0
… (31 suites : notif-modeles, notif-outbox, email-regle-envoi, parrainage-lien, parrainage-gardes,
   inscription-numero-dabord, commissions-plafond, finance-commissions, commissions-fin-evenement,
   avis2-parrainage-paiement, ecritures-ignorees, design1b-mots, design-systeme, fonctions-privileges,
   rls-toutes-tables, hotfix-scripts, r3-fonctions-rpc, r13-parrainage-relations, cvavis2-2-gardes,
   finance-invariant, recette-invariant, cv11cc-2-gardes)
TOTAL : 31 suite(s) — 31 réussie(s), 0 en échec, 0 expirée(s)
typecheck  OK     code 0   43 s
lint       OK     code 0   13 s
tests      OK     code 0   129 s
```

Comptes : commissions 13/13, inscription 8/8, codes 7/7, statique 16/16, aucun test sauté. Invariants :

```
[INVARIANT-RECETTE] l13c1-commissions — (r)(s)(t) : 0 violation(s)
[INVARIANT-PARRAINAGE] l13c1-commissions — (p1)-(p5) : 0 violation(s)
[INVARIANT-RECETTE] l13c1-inscription — (r)(s)(t) : 0 violation(s)
[INVARIANT-PARRAINAGE] l13c1-inscription — (p1)-(p5) : 0 violation(s)
[INVARIANT-RECETTE] l13c1-codes — (r)(s)(t) : 0 violation(s)
[INVARIANT-PARRAINAGE] l13c1-codes — (p1)-(p5) : 0 violation(s)
```

Invariant du parrainage, nouveau (`tests/parcours/l13c1-helpers.ts`), vérifié en plus des invariants a à t :
- (p1) jamais deux commissions d'origine au même parrain pour un paiement ;
- (p2) une commission vendeur passe par une relation `CLIENT_TO_PRESTATAIRE` de la propriétaire de la fiche ;
- (p3) aucune commission vendeur sur un achat de la propriétaire ;
- (p4) les remplaçantes et les régularisations gardent leur côté ;
- (p5) aucune commission vendeur sans fiche.

Ce que couvre chaque suite :
- **commissions** : grille, Ambassadeur 10/3, Q3, plafond, même parrain, achats pour soi-même (3 cas), abonnement,
  remboursements total et partiel, report, rejeu ;
- **inscription** : relation et taux figés (7/2/24 et 10/3/36), code inconnu sans aucun SMS, refus avant la consommation
  du code SMS puis reprise, échec sans relation, concurrence (`["INVALID_DOCUMENT_UPLOAD","ok"]` : une fiche, une
  relation), avis de validation une seule fois ;
- **codes** : 300 tirages distincts, migration des anciens codes rejouée, alias, recherche (« Awa D. », rien d'autre,
  compte suspendu refusé, 429 au 31e essai), my-stats sans numéro ni nom de filleul et aux taux réels, simulateur égal
  au calcul de la base.

Runs complets **884** (bdf8a1625) et **886** (5bcaa6eec, correctif des pastilles) : voir la fin du rapport.

## Poids JS et mesure mobile

Aucune page budgétée n'est touchée. Le composant du portefeuille n'est importé que par `/wallet`, celui du code que par
`/partner/register`. Poids JavaScript du run 886 (`js-budget.tsv`, sortie brute), identique au run 884 :

```
route	fichiers	octets_gzip	octets_bruts	budget	statut
/	18	215774	729752	226342	OK
/events/[id]	18	225646	761367	233316	OK
/tickets	19	240692	811592	250417	OK
/controller/scanner	16	225489	765384	234911	OK
/billet/hors-ligne	15	214388	731144	224268	OK
/explore	19	226401	760258	235712	OK
```

Mesure mobile du run 886 (`perf-mobile.log`) :

```
OK — Accueil
  OK — score Lighthouse mobile : médiane 94 sur 5 passage(s) [92 ; 94 ; 94 ; 94 ; 89] (seuil ≥ 90)
OK — Fiche événement (« ce soir »)
  OK — score Lighthouse mobile : médiane 94 sur 5 passage(s) [89 ; 88 ; 94 ; 95 ; 94] (seuil ≥ 90)
OK — Mes billets (client connecté)
  OK — score Lighthouse mobile : médiane 92 sur 5 passage(s) [91 ; 88 ; 92 ; 93 ; 95] (seuil ≥ 90)
VERDICT : OK — tous les seuils sont tenus
```

## Captures

`e2e/lot13c1.responsive.spec.ts`, sans aucune connexion (sessions préparées « client », inscription sans session) :
- `l13c1-portefeuille__{390,1440}__{clair,sombre}.jpg` : deux boutons sur une même ligne (contrôlé), simulateur,
  filleuls ;
- `l13c1-inscription-pro-invitee__{390,1440}__{clair,sombre}.jpg` : code prérempli (`EV-5A8XMN` au run 886), « Invitée par Fatou M. » (client de démonstration) ;
- 0 défaut bloquant exigé sur chaque écran.

Captures publiées sur `ci-results` par le run 886 (`runs/886-46231418294/captures-responsive/l13c1-*.jpg`, huit
fichiers). Relecture humaine (390 px, portefeuille clair et inscription sombre) :
- portefeuille : deux boutons sur une ligne, simulateur « environ 1 199 F CFA », filleuls « Awa S. » (client et
  prestataire, « Dossier en vérification ») ;
- inscription : code prérempli, bandeau vert « Invitée par Fatou M. ».

Remarque de relecture, non bloquante : à 390 px, les deux tuiles sont étroites et « Inviter un client » tient sur deux
lignes. C'est lisible, les cibles font 44 px. Une version à boutons pleine largeur l'un sous l'autre irait contre
« côte à côte ».

Captures de l'application (`captures/index.txt` du run 886) : `787 / 787`, `en échec : 0`. La ligne
`portefeuille | 0/0/0/0` n'a aucune cible de moins de 44 px.

## Essais pour un non-développeur

1. Connectez-vous avec un compte client, ouvrez le portefeuille : deux boutons « Inviter un client » et « Inviter un
   prestataire » côte à côte. Sur téléphone, chaque bouton ouvre le partage (WhatsApp, SMS) avec un message déjà écrit.
2. Dans le simulateur, choisissez 100 billets et 5 000 F : la somme change en douceur.
3. Copiez le lien « prestataire », ouvrez-le dans une fenêtre privée : l'inscription pro s'ouvre avec le code rempli et
   « Invitée par <votre prénom et initiale> ».
4. Remplacez le code par `EV-ZZZZZZ` : la phrase « Ce code n'existe pas… » apparaît sous le champ. En envoyant le
   dossier, aucun SMS ne part.
5. Inscrivez la prestataire avec le bon code : le parrain voit dans sa cloche « Nouveau filleul prestataire ». Dans son
   portefeuille, elle apparaît en prénom et initiale, « Dossier en vérification ».
6. Validez la fiche depuis l'administration : le parrain reçoit « Prestataire invité validé », et la ligne passe à
   « Dossier validé ».
7. Faites acheter un billet chez cette prestataire par un client qui a aussi un parrain : chacun des deux parrains voit
   une commission dans ses « Dernières commissions ». Celle du parrain de la prestataire dit « sur les ventes d'un
   prestataire invité ».

## Idées, classées par valeur

1. **Une phrase du parrain dans le message partagé** (« Awa vous recommande… »). Le prénom est déjà connu, pas de
   promesse ; c'est le plus fort levier de conversion.
2. **« Invitée par » sur l'inscription client** (même composant, même route) : rassure la personne invitée et réduit les
   codes oubliés.
3. **QR code du lien** dans le portefeuille : invitation de vive voix dans une soirée, scan direct.
4. **Rappel au parrain d'une prestataire inscrite mais toujours « en vérification » au bout de 7 jours** (« aidez-la à
   compléter son dossier ») : chaque dossier validé ouvre la commission.
5. **Simulateur de la prestataire elle-même** (« vos 100 billets rapportent à votre parrain… ») : transparence sur ce que
   le parrainage coûte (rien pour elle).
6. **Classement mensuel des parrains** (prénom et initiale), réservé aux Ambassadeurs : émulation ; à trancher avec le
   client (13d).
7. Pour l'écran « Filleuls », je n'ai pas d'idée plus forte que la liste actuelle. Deux versions possibles :
   - (a) liste simple (livrée) ;
   - (b) frise « invitée → dossier validé → première vente », qui demande la date de première vente (13d).

## Points ouverts (aussi dans `docs/apres-lancement.md`)

- **Question au client** : une prestataire invitée qui achète des billets chez une autre organisatrice rapporte à son
  parrain le taux de SA relation (7 %), côté acheteur. Le côté acheteur est inchangé : il applique toujours les taux
  figés de la relation du payeur. Le client veut-il ce taux seulement sur ses ventes, son abonnement et sa mise en
  avant, ou sur tout ?
- Anciens codes (comptes d'avant le lot) : encore reconnus par leurs alias. Le projet de production est neuf et n'en
  aura aucun.
- `partners.user_id` sans clé d'unicité (pré-existant, impossible par la route) : à traiter avec 13e-1.
- Mise en avant (13b) : la règle s'appliquera d'elle-même.

## Résultats des runs complets

**Run 884** (bdf8a1625, après fusion de `main` 19cff4991) : **rouge pour une seule cause**. Tests : `TOTAL : 673 suite(s)`
sur 4 lots, tous verts ; poids JS OK ; mesure mobile OK ; recette, fumée et terrain OK. La pastille « 50 » du simulateur
faisait 42 × 44 px :

```
org-portefeuille (clair) — 390 px : 1 cible(s) < 44 px : button « 50 » 42×44
portefeuille__mobile__clair.png … bloquant      : 1 cible(s) < 44 px : button « 50 » 42×44   (8 captures en échec)
3 failed  [responsive] › e2e/lot13c1.responsive.spec.ts … · clair ; responsive.spec.ts › clair|sombre · organisateur › org-portefeuille
```

Correctif d'une ligne : `min-w-11` sur les pastilles (commit « fix(l13c1): simulateur — pastilles de 44 px au moins »).

**Run 886** (correctif) :
- `TOTAL : 673 suite(s) — 673 réussie(s), 0 en échec, 0 expirée(s)` ;
- `e2e=success` (captures `en échec : 0`, recette, fumée, terrain) ;
- `js_budget=success`, `perf_mobile=success` ;
- spec du lot vert dans le job responsive (`270 passed`).

Une seule ligne rouge, sur une page que le lot ne touche pas :

```
tables-reservation (sombre) — erreur d'hydratation sur tables-reservation à 768 px : exception sur /tables/reservations/… :
Error: Minified React error #418
1 failed  [responsive] › e2e/responsive.spec.ts:78:21 › sombre · client › tables-reservation
```

C'est le défaut React 418 déjà connu de Next 15.5 (lot « stabilité », renvoyé au lot Next 16), qui demande une relance du
job. Je ne peux pas relancer un job moi-même. Le commit du rapport a donc été poussé sans ligne de run rapide, ce qui a
relancé un run complet.

**Run 887** (commit du rapport) :
- `TOTAL : 673 suite(s) — 673 réussie(s), 0 en échec, 0 expirée(s)` ;
- `e2e=success`, captures `en échec : 0` ;
- `js_budget=success` ;
- `perf_mobile=success` : accueil 97, fiche 95, Mes billets 92 ;
- spec du lot vert (`270 passed`).

Une seule ligne rouge, à nouveau l'erreur 418, cette fois sur une autre page non touchée :

```
salles-fiche (clair) — erreur d'hydratation sur salles-fiche à 390 px : exception sur /halls/92d42aff-…-095d0befe023 :
Error: Minified React error #418
1 failed  [responsive] › e2e/responsive.spec.ts:78:21 › clair · client › salles-fiche — Fiche d’une salle validée
```

Deux runs, deux pages différentes, aucune touchée par le lot (aucun fichier des salles ni des tables modifié ; le
middleware ne reçoit qu'une route d'API publique de plus) : c'est le défaut aléatoire connu. Je ne relance pas une
troisième fois. Une relance du job responsive du run 887 est à faire par toi si tu veux un verdict entièrement vert.

## Correctifs après contre-vérification

Référence : `docs/audit-lot13c1.md` (`lot13/cv13c1-rouges`, 963a3bb04). La contre-vérification n'a trouvé aucune faille
critique ; T1 est moyen, T2 et S1 sont faibles. Ses tests sont fusionnés dans cette branche (79fdf9132) **sans changement
d'assertion**. Décisions de Fallou du 29/11.

### Décisions

- **Prestataire parrainée qui achète chez une autre organisatrice** : taux de sa relation (7 %, ou 10 % si son parrain
  est Ambassadeur), comme aujourd'hui. Rien n'a changé ; G1 le vérifie.
- **Achats chez soi** : aucune commission, d'aucun côté, quand l'acheteur est la propriétaire de la fiche vendeuse, un
  membre de son équipe (contrôleur, livreur, tout compte rattaché à la fiche), ou paie au même numéro que l'un d'eux.
  - **Équipe** : propriétaire, `partner_controllers` (lien durable posé à toute affectation), `event_controllers` des
    événements de la fiche, `partner_couriers` (sauf une invitation refusée).
  - **Abonnement hors règle** : Event Village y est le vendeur. La décision du 28/11 s'applique : taux prestataire de la
    relation.
- **T1** : corrigé à deux endroits (ci-dessous).
- **T2** : le quota passe avant « code inconnu ».
- **S1** : rien n'est changé dans la fonction ; la description ligne par ligne est ci-dessous. La règle d'ordre sera
  ajoutée aux gardes par le lot 13-0 bis, qui inscrira alors ces lignes. **Le test S1 de l'audit reste donc rouge dans ce
  lot**, par décision (confirmée le 29/11 : run complet avec S1 seul rouge).
  **À la fusion : S1 déplacé au lot 13-0 bis, décision de Fallou du 29/11.** Le cas est retiré de
  `tests/audit/cv13c1-3-statique.test.ts` sur cette branche. Il reste sur `lot13/cv13c1-rouges`, et le 13-0 bis le
  reprendra avec la version prête de `lot13/c1-correctifs` (b2efb52b1). Les autres cas (contrôle préalable « cinq
  recopies trouvées », S2, S3, S4) sont gardés sans changement d'assertion.

### Trous, correctifs, commits, preuves

| Trou | Correctif | Commit | Preuve |
|---|---|---|---|
| **T1** au calcul (moyen) — prestataire parrainée par un second compte à elle | `calculate_referral_commissions` (migration 3, lignes ajoutées). Après la lecture de la relation prestataire, `private.referral_links` (migration 4) cherche trois liens : le parrain a payé avec le numéro de la prestataire ; la prestataire a payé avec le numéro du parrain ; le numéro de la fiche est celui du parrain. S'il en trouve un : aucune commission côté vendeur pour ce paiement, ligne `REFERRAL_LINKED_ACCOUNTS` au journal (une fois par paiement, liens en phrases), **aucun avis au parrain**. | d1761bf0d | `cv13c1-1-trous` T1 a, b, c ; `l13c1-correctifs` cas 2 (journal une fois après un rejeu, aucun avis) |
| **T1** à l'inscription pro | `partner_register_finalize` (migration 2, lignes ajoutées) : mêmes liens → relation refusée, inscription sans parrain, réponse `referral` à `REFUSED`, journal `REFERRAL_RELATION_REFUSED`. La route répond « Ce code ne peut pas être utilisé pour ce compte. », affiché sur l'écran « Dossier reçu ». | d1761bf0d, d7d8cfa1f | `l13c1-correctifs` cas 3 (et un témoin) |
| **Achats chez soi** (décision) | `private.referral_own_purchase` (migration 4), lue au début du calcul : aucune commission d'aucun côté | d1761bf0d | `l13c1-correctifs` cas 1 a (propriétaire), 1 b (contrôleur), 1 c (livreur), 1 d (même numéro qu'un contrôleur, et un témoin) ; `l13c1-commissions` cas 6 a modifié |
| **T2** (faible) | Quota `referral_code_check_ip` (30 par heure et par adresse, même compteur que `GET /api/referrals/code`) réservé avant `resolveReferralCode`, dans `/api/auth/register` et à l'appel 2 de `/api/partner/register`. Un 429 garde le formulaire. | fb5ff44c5 | `cv13c1-1-trous` T2 (`429` au 31e essai) ; `l13c1-correctifs` cas 4 (appel 2 : 429, rien de créé, le code SMS sert encore) |
| **S1** (faible) | Aucun dans ce lot (décision) | — | voir ci-dessous |

**Limite connue de T1** : un troisième numéro, jamais utilisé pour payer ni par l'un ni par l'autre, passe encore. Le
repérage des comptes liés est prévu au lot 13d ; le journal en garde déjà la trace pour les cas trouvés.

### S1 : le bloc déplacé et les deux `RETURN` devenus `EXIT`, ligne par ligne

Dans `calculate_referral_commissions` (`20270110000003_l13c1_commissions.sql`), par rapport à sa définition précédente
(`20261130000005_l12a_paiement.sql:429-534`) :

| Ligne d'origine | Devient | Raison |
|---|---|---|
| `SELECT * INTO v_rel_n1 FROM public.referral_relationships` | même ligne, placée après le calcul de la date de disponibilité, dans le bloc `<<acheteur>>` | la date de disponibilité sert maintenant aux deux côtés : elle est calculée avant ; la lecture de la relation N1 de l'acheteur ouvre le bloc acheteur |
| `WHERE referred_id = v_payment.client_id AND is_active = TRUE AND expires_at >= now();` | même ligne (suite du `SELECT`) | idem |
| `IF NOT FOUND THEN` (relation N1 absente) | même ligne, dans le bloc | idem |
| `RETURN;` (relation N1 absente) | `EXIT acheteur;` | sans parrain côté acheteur, on passe au côté vendeur au lieu de sortir de la fonction ; avant le lot, rien n'était calculé dans ce cas, et le côté acheteur ne calcule toujours rien |
| `END IF;` | même ligne, dans le bloc | idem |
| `RETURN;` (relation N2 absente, plus bas) | `EXIT acheteur;` | le parrain N1 de l'acheteur n'a pas de parrain : on passe au côté vendeur ; la N2 du côté acheteur n'est toujours pas calculée dans ce cas |

Les montants du côté acheteur sont inchangés : cas 1 à 11 de `l13c1-commissions`, G1 à G3 de l'audit.

Au run 900, le test S1 signale 4 lignes (`SELECT`, `WHERE`, `IF NOT FOUND THEN`, `RETURN;`). Il retire des lignes à
mesure qu'il les retrouve ailleurs, ce qui explique l'écart avec les 6 lignes ci-dessus. Un effet de bord, noté par
l'audit, est couvert : la date de disponibilité est calculée pour chaque paiement confirmé, et le réglage
`finance.referral_availability_days` existe et est validé (7 à 14).

### Textes nouveaux

- Écran « Dossier reçu » de l'inscription pro, quand la relation est refusée : « Ce code ne peut pas être utilisé pour ce
  compte. »
- Refus du quota (429) dans les deux inscriptions : « Trop de vérifications de code depuis cette connexion. Réessayez plus
  tard. » (même phrase que la route de recherche).
- Journal de l'administration :
  - « Parrainage écarté sur une vente : comptes liés » (`REFERRAL_LINKED_ACCOUNTS`) ;
  - « Parrainage refusé à l'inscription : comptes liés » (`REFERRAL_RELATION_REFUSED`) ;
  - dans le détail, les liens en phrases (« le parrain a payé avec le numéro de la prestataire », « la prestataire a payé
    avec le numéro du parrain », « le numéro de la fiche est celui du parrain »).

### Registres et tests existants modifiés

- **Registre des recopies** : aucune entrée nouvelle. Les correctifs n'ajoutent que des lignes. Les lignes de S1 seront
  inscrites par le 13-0 bis.
- **Registre des écritures d'argent** : inchangé, les mêmes deux fonctions écrivent.
- **Tests du lot modifiés**, signalés :
  - `l13c1-commissions` 6 a : la prestataire qui achète chez elle ne rapporte plus rien, d'aucun côté, par décision ;
    avant, 7 % et 2 % côté acheteur ;
  - `l13c1-statique` et `migration-lot13c1-rejouable` : quatrième migration et deux fonctions privées.
- **Tests de l'audit** (`tests/audit/cv13c1-*`) : repris sans changement.
- **Commentaire du simulateur** (migration 3) : 26 % au plus (10 + 3 + 10 + 3), pas 20 %.

### Migrations à appliquer (dans cet ordre, aucune n'est appliquée)

1. `20270110000001_l13c1_codes.sql`
2. `20270110000002_l13c1_inscription.sql`
3. `20270110000003_l13c1_commissions.sql`
4. `20270110000004_l13c1_comptes_lies.sql`

La branche `lot13/c1-correctifs` suivait une version antérieure de ces consignes (règle d'ordre R5 dans la garde, et
migration `20270111000001_l13c1cv_correctifs.sql`). **Elle est obsolète** : ne pas la fusionner, et ne pas appliquer sa
migration.

### Runs

- **Run rapide 900** (69 suites) : 67 vertes. Deux rouges :
  - S1 (attendu) ;
  - `l13c1-correctifs` cas 2 : mon test n'attendait qu'un lien, alors que la fiche de test porte le numéro de sa
    propriétaire, payé par le parrain (deux liens, à juste titre). Test corrigé (487fe4464).
- **Run complet final 905** (8f014ac56). Sortie brute :

```
tests/audit/cv13c1-3-statique.test.ts                         FAIL     5.4s      1
TOTAL : 677 suite(s) — 676 réussie(s), 1 en échec, 0 expirée(s)
js_budget=success
e2e=success
perf_mobile=success
responsive=success
perf_mobile_mesure=ok
  OK — score Lighthouse mobile : médiane 93 sur 5 passage(s) [94 ; 90 ; 93 ; 93 ; 96] (seuil ≥ 90)
  OK — score Lighthouse mobile : médiane 94 sur 5 passage(s) [94 ; 93 ; 94 ; 94 ; 91] (seuil ≥ 90)
  OK — score Lighthouse mobile : médiane 91 sur 5 passage(s) [93 ; 90 ; 90 ; 91 ; 96] (seuil ≥ 90)
VERDICT : OK — tous les seuils sont tenus
captures       : 787 / 787 tentative(s)
en échec       : 0 (contrôles bloquants ou erreur)
not ok 1 - S1 — ordre des lignes des recopies du lot (la garde du 13-0 compte les lignes, sans leur ordre)
ok 2 - S2 — en-têtes des recopies, ALTER FUNCTION, droits
ok 3 - S3 — DDL sur les tables d’argent, tables nouvelles, grand livre, SQL dynamique
ok 4 - S4 — code TypeScript du lot : aucune écriture d’argent
```

  - **seule ligne rouge : S1**, par décision (le lot 13-0 bis apportera la règle d'ordre et inscrira ces lignes) ;
  - responsive vert, sans erreur React 418 cette fois ;
  - poids JS dans le budget sur les 6 pages budgétées (même tableau qu'au run 886, à quelques octets près) ;
  - mesure mobile valide du premier coup.

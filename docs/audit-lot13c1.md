# Contre-vérification du lot 13c-1 — parrainage des prestataires

Branche auditée : `origin/lot13/parrainage-prestataire` (`6bf4d0b44`, rapport `docs/lot13c1-rapport.md`), partie de
`main` à `28e428dab` puis `19cff4991` fusionné ; `main` n'a pas bougé depuis (`19cff4991`) : les « dernières définitions »
recopiées par le lot sont bien les dernières. Tests de la contre-vérification sur `lot13/cv13c1-rouges` (jamais fusionnée) :
**vert = attaque bloquée, rouge = trou**. Aucune migration appliquée, aucun appel au projet distant, `.env.local` et
`.private/` non lus, branche du lot non modifiée. Le rapport du lot n'a servi qu'à repérer ses affirmations ; chacune a été
revérifiée dans le code et, quand c'était possible, par un test.

| Suite | Contenu |
|---|---|
| `tests/audit/cv13c1-1-trous.test.ts` | T1 a, T1 b, T1 c, T2 (base locale) |
| `tests/audit/cv13c1-2-gardes.test.ts` | G1 à G7 (base locale) |
| `tests/audit/cv13c1-3-statique.test.ts` | S1 (trou de garde), S2, S3, S4 (sans base) |
| `tests/audit/cv13c1-aides.ts` | aides communes (aucun test) |

Run rapide **889** (`433c01aa1`, mes trois suites seulement, run 46258614998). Journaux bruts :
`ci-results/runs/889-46258614998/` (`run.txt`, `verify.log`), lus par les fichiers bruts de GitHub, jamais par `git fetch`.
Typecheck et lint verts au run 889. Invariants de la recette (a à t) et du parrainage du lot (p1 à p5) : **0 violation** à
la fin des deux suites en base.

---

## Verdict

**Livrable après un correctif court ; aucun constat critique.** Le calcul tient : chaque combinaison essayée donne
exactement revenu net × taux arrondi par la base, le plafond commun n'est jamais dépassé (même avec quatre taux qui, arrondis
vers le haut, dépassent 100 %), le même parrain n'est jamais payé deux fois, la relation est figée, les remboursements
successifs après retrait rendent exactement ce qui doit l'être des deux côtés, la confirmation concurrente ne crée rien de
plus, la table d'alias et les fonctions du lot sont fermées, les codes sont tirés au hasard sans biais mesurable. Recopies :
en-têtes identiques, aucune ligne perdue hors registre (garde du 13-0), aucune écriture d'argent hors des deux fonctions
déclarées, aucun `EXECUTE`, aucune écriture d'argent en TypeScript.

À corriger avant d'ouvrir le parrainage des prestataires : **T1** (moyen) — une prestataire peut se parrainer elle-même
par un second compte et toucher 7 % (10 % via un Ambassadeur) du revenu net d'Event Village sur toutes ses ventes, sans
rien payer ; le lien entre les deux comptes est pourtant lisible en base (numéros croisés, numéro de la fiche). Faibles :
**T2** (validité d'un code testable sans limite par l'inscription), **S1** (la garde des recopies ne voit pas l'ordre des
lignes : le bloc N1 déplacé et deux `RETURN` devenus `EXIT` dans une fonction d'argent ne sont pas au registre ; le lot
l'a signalé lui-même). Deux points d'argent à trancher par le client : **Q8** (chiffrée ci-dessous) et **P1** (achats de la
prestataire chez elle-même et par son équipe).

| # | Gravité | Constat | Test |
|---|---|---|---|
| T1 a | moyenne | le parrain a déjà payé avec le numéro de la prestataire : payé sur ses ventes | `cv13c1-1-trous` T1 a, rouge |
| T1 b | moyenne | la prestataire a déjà payé avec le numéro de son parrain : il est payé sur ses ventes | `cv13c1-1-trous` T1 b, rouge |
| T1 c | moyenne | le numéro de contact de la fiche est celui du parrain : il est payé sur ses ventes | `cv13c1-1-trous` T1 c, rouge |
| T2 | faible | 40 codes essayés par `/api/auth/register` depuis la même adresse : jamais de 429 | `cv13c1-1-trous` T2, rouge |
| S1 | faible (garde) | ordre des lignes de `calculate_referral_commissions` changé hors registre | `cv13c1-3-statique` S1, rouge |

---

## Trous

### T1 — auto-parrainage d'une prestataire par un second compte lié (moyenne)

**Scénario.** Awa ouvre un compte client avec une seconde puce (compte B), puis inscrit son agence avec le lien
« Inviter un prestataire » de B. Chaque billet vendu par l'agence à un tiers rapporte à B 7 % du revenu net d'Event Village
(10 % si B est Ambassadeur), pendant 24 mois (36). Les frais sont payés par les clients de l'agence : Awa ne perd rien,
Event Village reverse une part de son revenu à la prestataire elle-même. C'est la différence avec le côté acheteur, où un
auto-parrainage n'est qu'un rabais sur des frais que le filleul paie lui-même.

**Ce que le lot vérifie.** `calculate_referral_commissions`
(`supabase/migrations/20270110000003_l13c1_commissions.sql:174-189`) écarte l'achat de la propriétaire (son compte, son
numéro, un numéro qu'elle a déjà utilisé pour payer) et le parrain qui paie lui-même. Elle ne regarde jamais le lien entre
la propriétaire et son parrain. Le côté acheteur, lui, écarte depuis le lot 9 quater (AUD-30, `referral_self_payer`) un
numéro « déjà utilisé pour payer par le parrain ». L'inscription (`20270110000002_l13c1_inscription.sql:105-125`) ne
refuse que le compte lui-même (`v_sponsor_id = v_user`).

**Preuve rouge (run 889).** Billet de 10 000 F, revenu net 342,50 F, vente à un tiers :

```
[CV13C1-T1a] paiement du parrain au numéro de la prestataire : [{"side":"BUYER","gen":"N1","kind":"COMMISSION","status":"PENDING","amount":17.13,"sponsor":"0b552663-93d5-44e5-bb81-a64bd4584cf0","uncapped":null}]
[CV13C1-T1a] vente à un tiers, net 342.5 F : [{"side":"SELLER","gen":"N1","kind":"COMMISSION","status":"PENDING","amount":23.98,"sponsor":"65b64425-cac0-4b43-977c-917fbbcf2e0f","uncapped":null},{"side":"SELLER","gen":"N2","kind":"COMMISSION","status":"PENDING","amount":6.85,"sponsor":"0b552663-93d5-44e5-bb81-a64bd4584cf0","uncapped":null}]
    not ok 1 - T1 a. le parrain a déjà payé avec le numéro de la prestataire : rien pour lui sur ses ventes
        le parrain lié à la prestataire (même numéro payeur) ne touche rien sur ses ventes
        + actual - expected
        + [
        +   {
        +     amount: 23.98,
        +     gen: 'N1',
        +     kind: 'COMMISSION',
        +     side: 'SELLER',
        +     sponsor: '65b64425-cac0-4b43-977c-917fbbcf2e0f',
        +     status: 'PENDING',
        +     uncapped: null
        +   }
        + ]
        - []
[CV13C1-T1b] vente à un tiers, net 342.5 F : [{"side":"SELLER","gen":"N1","kind":"COMMISSION","status":"PENDING","amount":23.98,"sponsor":"28e791ea-730a-4ab5-8488-bf7e3300ad90","uncapped":null},{"side":"SELLER","gen":"N2","kind":"COMMISSION","status":"PENDING","amount":6.85,"sponsor":"8b661545-b519-4a53-ad39-f5caf26247f9","uncapped":null}]
    not ok 2 - T1 b. la prestataire a déjà payé avec le numéro de son parrain : rien pour lui sur ses ventes
[CV13C1-T1c] fiche au numéro du parrain, vente à un tiers, net 342.5 F : [{"side":"SELLER","gen":"N1","kind":"COMMISSION","status":"PENDING","amount":23.98,"sponsor":"b2c85149-e6b8-4562-b622-621cb7a4abe1","uncapped":null},{"side":"SELLER","gen":"N2","kind":"COMMISSION","status":"PENDING","amount":6.85,"sponsor":"7b98f1d8-4bd3-41f6-9c5b-bfaac74fa2b6","uncapped":null}]
    not ok 3 - T1 c. le numéro de contact de la fiche est celui du parrain : rien pour lui sur ses ventes
```

Ordre de grandeur : 23,98 F par billet de 10 000 F (34,25 F via un Ambassadeur), soit 0,24 % (0,34 %) du chiffre
d'affaires de la prestataire, pris sur les 342,50 F qu'Event Village garde.

**Correctif proposé** (lignes ajoutées seulement, à la recopie suivante de `calculate_referral_commissions` ; aucune ligne
du registre) — côté vendeur, après la lecture de `v_rel_v1`, mettre `v_amount := 0` (N1) et ne pas servir la N2 si :

```sql
-- le parrain et la propriétaire sont liés : numéro de l'un déjà utilisé par l'autre pour payer, ou numéro de la fiche
OR public.referral_self_payer(v_rel_v1.sponsor_id, (SELECT u.phone FROM public.users u WHERE u.id = v_owner))
OR public.referral_self_payer(v_owner, (SELECT u.phone FROM public.users u WHERE u.id = v_rel_v1.sponsor_id))
OR public.referral_self_payer(v_rel_v1.sponsor_id, (SELECT pa.phone FROM public.partners pa WHERE pa.id = v_payment.partner_id))
```

et, à l'inscription pro, ne pas créer la relation si le numéro de la fiche (`v_partner->>'phone'`) est celui du parrain ou
un numéro avec lequel il a payé. Les trois tests T1 deviennent alors verts. Plus solide encore (idée 1) : un registre des
liens entre comptes (numéros, appareil, pièce d'identité) relu par le calcul et montré à l'administration.

### T2 — validité d'un code testable sans limite (faible)

`/api/referrals/code` borne les vérifications à 30 par heure et par adresse, et son commentaire l'affirme : « 30 essais par
heure n'en devinent aucun » (`app/api/referrals/code/route.ts:22`). Mais `/api/auth/register` répond « code inconnu »
(`app/api/auth/register/route.ts:142`) avant son premier quota (`otp_verify_phone`, `route.ts:152`). L'inscription pro fait
de même à l'appel 2 (avec un code SMS quelconque) : vérification du code d'invitation à `app/api/partner/register/route.ts:135`,
quota de l'appel 2 à `route.ts:178` (le quota par adresse de la ligne 71 ne couvre que l'appel 1). Ces deux routes ne
donnent pas le prénom ; elles disent seulement si le code existe. Avec 31^6 codes, chaque essai a environ N / 887 millions
de chances (N = nombre de comptes) : le gain est faible (s'inscrire sous un parrain inconnu), mais la promesse de la route
de recherche ne tient pas.

```
[CV13C1-T2] 40 essais : {"400:REFERRAL_CODE_UNKNOWN":40}
    not ok 1 - T2. 40 codes essayés par l’inscription client depuis la même adresse : un refus 429 attendu avant la fin
      error: 'aucun refus 429 en 40 essais : {"400:REFERRAL_CODE_UNKNOWN":40}'
```

**Correctif proposé** : dans les deux routes, quand un code est saisi, réserver le même quota que la route de recherche
(`referral_code_check_ip`, 30 par heure) avant `resolveReferralCode` ; un 429 garde le formulaire tel quel.

### S1 — la garde des recopies ne voit pas l'ordre des lignes (faible, trou de garde)

La garde du 13-0 (`tests/audit/lot13-0-recopies-generales.test.ts`) compte chaque ligne de la dernière définition, sans
regarder où elle est. Dans `calculate_referral_commissions`, le lot remonte le calcul de la date de disponibilité avant la
lecture de la relation N1 et change les deux `RETURN;` de relation absente en `EXIT acheteur;`. Le côté vendeur ajoute trois
`RETURN;` : le compte tombe juste, et rien n'est au registre. Le lot l'écrit lui-même (« À relire en particulier par la
contre-vérification », rapport du lot, section des recopies) ; je l'ai relu ligne à ligne : le comportement du côté acheteur
est inchangé (montants identiques, cas 1 à 11 du lot et G1, G2, G3 ici). Mais une fonction d'argent a changé sans entrée au
registre, et la même aveuglement laisserait passer un contrôle déplacé après une écriture. Ma suite applique la plus longue
sous-suite commune (les lignes d'origine, moins les déclarées, doivent rester dans le même ordre ; ajouter reste libre) :

```
[CV13C1-S1] public.set_referral_code_on_insert : 0 ligne(s) d’origine changée(s) ou déplacée(s) sans déclaration
[CV13C1-S1] public.partner_register_finalize : 0 ligne(s) d’origine changée(s) ou déplacée(s) sans déclaration
[CV13C1-S1] private.notif_referral_signup : 0 ligne(s) d’origine changée(s) ou déplacée(s) sans déclaration
[CV13C1-S1] public.calculate_referral_commissions : 6 ligne(s) d’origine changée(s) ou déplacée(s) sans déclaration
[CV13C1-S1]   SELECT * INTO v_rel_n1 FROM public.referral_relationships
[CV13C1-S1]   WHERE referred_id = v_payment.client_id AND is_active = TRUE AND expires_at >= now();
[CV13C1-S1]   IF NOT FOUND THEN
[CV13C1-S1]   RETURN;
[CV13C1-S1]   END IF;
[CV13C1-S1]   RETURN;
[CV13C1-S1] public.fin_referral_on_refund : 0 ligne(s) d’origine changée(s) ou déplacée(s) sans déclaration
    not ok 5 - public.calculate_referral_commissions (depuis 20261130000005_l12a_paiement.sql) : lignes d’origine gardées dans leur ordre, ou déclarées
```

(Les cinq premières lignes sont le bloc N1, rangé « après » la date de disponibilité ; la sixième est le `RETURN;` de la N2.)

Effet de bord du déplacement, noté au passage : la date de disponibilité (`fin_event_end`, `fin_setting_num`) est
maintenant calculée pour **chaque** paiement confirmé, même sans aucun parrain, dans la transaction de la confirmation. Un
réglage `finance.referral_availability_days` absent ferait échouer toutes les confirmations, au lieu des seules confirmations
parrainées. Le réglage existe et est validé ; je ne le compte pas comme trou.

**Correctif proposé** : ajouter à la garde du 13-0 une règle R5 « ordre » (plus longue sous-suite commune, comme
`outOfOrder` dans `cv13c1-3-statique.test.ts`) ; les lignes qu'elle signale deviennent déclarables au registre (R4 ne les
refuse plus). Pour ce lot : déclarer les six lignes avec leur raison (bloc acheteur, côté vendeur ensuite).

---

## Garde-fous verts (run 889)

| # | Ce qui est éprouvé | Sortie |
|---|---|---|
| G1 | **Q8 chiffrée** (ci-dessous) et relation figée : les deux parrains N1 deviennent Ambassadeurs après coup, taux inchangés | `ok 1 - G1` |
| G2 | quatre taux de 25,01 % (100,04 %) sur 342,50 F : 85,66 + 85,66 + 85,66 + **85,52** (calculé 85,66) = 342,50 | `ok 1 - G2` |
| G3 | acompte de table (net 685 F) : acheteur 34,25 / 13,70, vendeur **47,95** (7 %) / 13,70, une seule date de disponibilité | `ok 1 - G3` |
| G4 | deux retours de l'opérateur et une vérification en même temps : quatre commissions, un crédit chacune | `ok 1 - G4` |
| G5 | trois billets rendus un à un, commissions disponibles, N1 des deux côtés retirées (51 F et 71 F) : borné à chaque étape, tout à zéro, régularisations = − montant, créances = montants versés, soldes à zéro | `ok 1 - G5` |
| G6 | anon, parrain, prestataire : alias illisibles ; `referral_code_resolve`, `referral_code_new`, `referral_provider_simulation`, `calculate_referral_commissions`, `fin_referral_on_refund` refusées ; le parrain ne lit ni numéro, ni nom, ni email, ni paiements de sa filleule ; une prestataire ne lit pas la relation d'une autre | `0 accès ouverts : []` |
| G7 | 2 000 codes : forme, alphabet, une lettre au moins, tous distincts | `χ² = 40.4 (30 degrés de liberté) ; min 337, max 447, attendu 387` |
| S2 | en-têtes des cinq recopies identiques à leur dernière définition (`ALTER FUNCTION` du `20261031000001` compris) : paramètres, RETURNS, LANGUAGE, volatilité, SECURITY, search_path ; aucun `ALTER FUNCTION`, aucun `GRANT` à anon, authenticated ou PUBLIC | 6/6 `ok` |
| S3 | DDL sur les tables d'argent : la colonne `side`, sa contrainte, deux clés d'unicité, rien d'autre (aucun déclencheur) ; table nouvelle : `referral_code_aliases` seule, RLS, REVOKE, aucune règle ; `fin_ledger_*` appelés par les deux recopies seules ; aucun `EXECUTE` | 3/3 `ok` |
| S4 | code TypeScript du lot : 2 lectures de tables d'argent (my-stats), 0 écriture | `ok 1` |

Sorties brutes de G5 (remboursements successifs, ordre acheteur N1, acheteur N2, vendeur N1, vendeur N2) :

```
[CV13C1-G5] après le billet 1 : budget 527.5 F, effectifs [34.25,13.7,47.95,13.7], 8 lignes
[CV13C1-G5] après le billet 2 : budget 27.5 F, effectifs [17.13,6.85,3.52,0], 11 lignes
[CV13C1-G5] après le billet 3 : budget 0 F, effectifs [0,0,0,0], 13 lignes
```

Au billet 2, le budget restant (27,50 F) est consommé dans l'ordre de priorité : le vendeur N1 est coupé à 3,52 F, le
vendeur N2 à 0. Les deux commissions retirées sont régularisées (−17,13 − 17,12 − 17,13 = −51,38 ; −23,98 − 44,43 − 3,52 =
−71,93) et leurs créances valent les montants versés (51 F, 71 F).

### Q8 — prestataire qui achète chez une autre organisatrice (question ouverte du client)

Comportement exact : le côté acheteur applique les taux figés de la relation **de l'acheteuse**, quelle que soit la cible.
Une prestataire invitée par le lien « Inviter un prestataire » (relation CLIENT_TO_PRESTATAIRE) rapporte donc à son parrain
7 % sur tous ses achats personnels, et non 5 % comme une cliente.

Billet de 10 000 F (service 500 F, Wave 157,50 F, **revenu net 342,50 F**), sorties du run 889 :

```
[CV13C1-G1] côté acheteur N1 23.98 F (7 %) au lieu de 17.13 F (5 %, relation cliente) : +6.85 F par billet de 10 000 F
[CV13C1-G1] relation Ambassadeur → prestataire : N1 34.25 F, N2 10.28 F
```

| Côté | Parrain | Taux | Montant |
|---|---|---|---|
| acheteur N1 | parrain de la prestataire acheteuse | 7 % (5 % si elle était cliente) | **23,98 F** (17,13 F) |
| acheteur N2 | son parrain | 2 % | 6,85 F |
| vendeur N1 | parrain de l'organisatrice qui vend | 7 % | 23,98 F |
| vendeur N2 | son parrain | 2 % | 6,85 F |
| **Total** | | 18 % du net | **61,66 F** ; Event Village garde 280,84 F |

Via un Ambassadeur (10 / 3) : 34,25 F et 10,28 F au lieu de 23,98 F et 6,85 F. Au pire (deux relations Ambassadeur →
prestataire), 26 % du revenu net : le plafond commun ne coupe toujours rien. Le commentaire du simulateur
(`20270110000003_l13c1_commissions.sql:324`, « au plus 5 + 2 + 10 + 3 = 20 % ») est donc faux (26 %), sans effet sur
l'argent.

---

## Points à décider par le client

- **Q8** (ci-dessus) : 7 % sur tous les achats personnels d'une prestataire invitée, ou seulement sur son abonnement et sa
  mise en avant ? Le correctif, si besoin, est une ligne : prendre le taux de la grille CLIENT_TO_CLIENT pour un achat
  TICKET, TABLE, HALL ou ORDER quand la relation est CLIENT_TO_PRESTATAIRE.
- **P1 — achats de la prestataire chez elle-même et par son équipe.** Quand la prestataire achète ses propres billets, rien
  n'est payé côté vendeur, mais son parrain touche 7 % **côté acheteur** (cas 6 a du lot). Un membre de son équipe qui
  achète ses billets rapporte au parrain de la fiche côté vendeur (aucun contrôle d'équipe dans le calcul). Aucun des deux
  n'est rentable pour la fraude (les frais sont payés par l'acheteur et dépassent la commission), d'où « à décider » et non
  « trou ».

---

## Points écartés (vérifiés, pas de trou)

- **Concurrence du calcul.** Le calcul tourne dans le déclencheur `trg_payment_success_referrals` (passage à SUCCESS) : le
  verrou de la ligne `payments` sérialise les confirmations, la seconde ne déclenche rien (G4). Un `ON CONFLICT
  (idempotency_key)` laisse les autres index uniques lever une erreur sous deux appels **directs** concurrents de la
  fonction ; aucun chemin de l'application ne le fait (fonction au rôle de service seul).
- **Remboursement pendant le calcul.** Impossible : un remboursement exige le paiement SUCCESS validé, donc après la
  transaction du calcul.
- **Report à la fin de l'événement.** `referral_commissions_realign` ne regarde pas le côté (cas 10 du lot, relu).
- **Clés d'unicité sur des données existantes.** `replaces_id` existe depuis le lot 3 ; N1 et N2 ont toujours des parrains
  différents : aucune ligne existante ne heurte `uq_referral_commissions_side` ni `uq_referral_commissions_sponsor`.
- **Inscription pro.** Relation dans le même bloc que la fiche, annulée avec elle (`EV422`, `EV409`) ; une seule sous
  concurrence (cas 5 et 6 du lot) ; compte suspendu ou supprimé refusé (cas 4) ; boucle impossible pour un compte neuf
  (le filleul n'a encore aucun filleul) ; auto-parrainage du même compte refusé. Un compte existant ne passe pas par cette
  route (409 « déjà associé »).
- **Énumération des numéros.** Les anciens codes sont `EV-` + les 6 derniers chiffres : un alias ne donne pas le numéro
  entier, et `/api/referrals/code` n'en donne aucun prénom. L'existence d'un numéro se lisait déjà par le 409 des deux
  inscriptions (préexistant).
- **Données des filleuls.** Un parrain lit par la REST ses propres commissions (montant, date, revenu éligible) : c'est son
  relevé, et le montant d'une commission révèle déjà la base. Aucune lecture du numéro, du nom, des paiements ni des billets
  (G6). Idée 3 pour aller plus loin.
- **Changement de code.** Personne ne peut écrire `users.referral_code` (UPDATE retiré à authenticated depuis
  `20261031000003`, aucune route ne l'écrit) : impossible de prendre l'ancien code d'un autre.
- **Abonnement et mise en avant.** Abonnement : `partner_id` = la fiche de l'acheteuse, donc rien côté vendeur, taux de sa
  relation côté acheteur (cas 7 du lot). La mise en avant n'est pas encore payante (13b).
- **Table, salle, commande.** Chaque créateur de paiement pose `partner_id` de la fiche qui vend
  (`table_payment_create`, `hall_payment_create`, `order_payment_create`, `checkout_create_payment`) ; table vérifiée en
  base (G3).
- **Rapprochement de l'administration** (`lib/admin/admin.service.ts:166`) : additionne les N1 des deux côtés dans la même
  colonne. Total juste, libellé ambigu ; à séparer quand l'écran montrera les côtés.

---

## Registres et tests existants modifiés

**Registre des recopies (9 lignes), relu une à une :**

| Fonction | Ligne d'origine → nouvelle | Verdict |
|---|---|---|
| `set_referral_code_on_insert` | `generate_referral_code(…)` → `referral_code_new()` | justifiée (F1), en-tête et search_path gardés (S2) |
| `notif_referral_signup` (2 entrées) | `'data', '{}'` coupée en deux, variante `PROVIDER` | justifiée, aucune donnée personnelle |
| `calculate_referral_commissions` | message « paiement introuvable » en phrase | justifiée (`design1b-mots`) |
| `fin_referral_on_refund` (5 entrées) | `ORDER BY` par priorité, colonne et valeur `side` dans les deux INSERT | justifiées, raison d'argent écrite ; G5 vérifie le côté et l'ordre |

Manquent au registre : les six lignes de S1 (non déclarables avec la garde actuelle, voir S1).

**Registre de l'argent (2 fonctions)** : `calculate_referral_commissions` et `fin_referral_on_refund`, table
`referral_commissions`, raisons écrites ; S3 confirme qu'aucune autre fonction ni instruction du lot n'écrit de l'argent ou
n'appelle `fin_ledger_*`.

**Tests existants modifiés, avant et après :**

- `tests/parcours/notif-modeles.test.ts`, `tests/parcours/notif-outbox.test.ts` : une ligne `ess('REFERRAL_PROVIDER_VALIDATED', …)`
  ajoutée ; aucune assertion retirée ni assouplie.
- `tests/parcours/email-regle-envoi.test.ts:86` : le type est ajouté à l'ensemble `G49_EXCLUDED` (types sans email). C'est
  une exclusion, donc un contrôle de moins pour ce type. Justifiée : le type est déclaré `IN_APP`, `PUSH` (petite étape),
  et `notif-modeles` vérifie ses canaux.
- `tests/audit/lot13-0-argent-general.test.ts` : fenêtre bornée à `< 20261231`, assertion inchangée (le défaut M10 de la
  contre-vérification du 13-0, corrigé comme proposé).
- `tests/helpers/sql-fonctions.ts` : le lecteur lit aussi `0001`-`0012`. C'est une garde plus forte (F2 du lot).
- `tests/helpers/design-files.ts` : deux composants ajoutés au système de design. Plus de contrôles, pas moins.

---

## Idées pour le parrainage, classées par valeur

1. **Liens entre comptes** relus par le calcul et montrés à l'administration (numéros croisés, numéro de la fiche, appareil,
   pièce d'identité) : ferme T1 et ses variantes, et fait une liste « relations suspectes » à valider à la main.
2. **Commission vendeur ouverte après une vraie activité** (par exemple 10 clients payants distincts, ou la première vente
   validée), puis plafond mensuel par prestataire invitée : récompense l'apport réel, borne le coût d'un abus.
3. **Relevé mensuel agrégé** pour le parrain (total par filleul et par mois) plutôt qu'une ligne par achat : moins de
   détails sur les filleuls, relevé plus lisible.
4. **Tableau de bord du coût du parrainage** pour l'administration : part du revenu net reversée par mois et par côté, top
   des parrains, relations proches de leur fin. Le client voit ce que coûtent ses décisions (Q8 comprise).
5. **Prime unique à la validation du dossier** de la prestataire invitée (montant fixe, après sa première vente) en plus du
   pourcentage : message simple au parrain, coût connu d'avance.
6. **Rappel au parrain un mois avant la fin d'une relation** (24 ou 36 mois) : occasion de réinviter, et pas de surprise
   quand les commissions s'arrêtent.

## Corrections

Correctifs du lot 13c-1 sur `lot13/parrainage-prestataire` : section « Correctifs après contre-vérification » de
`docs/lot13c1-rapport.md`. Les tests de cette contre-vérification y sont repris **sans changement d'assertion**
(fusion 79fdf9132).

| Test de l'audit | Avant (run 889) | Après | Correctif |
|---|---|---|---|
| T1 a — le parrain a payé avec le numéro de la prestataire | rouge (23,98 F et 6,85 F au parrain lié) | **vert**, run 900 : `[CV13C1-T1a] vente à un tiers, net 342.5 F : []` | calcul : aucune commission côté vendeur pour un parrain lié, cas au journal (d1761bf0d) |
| T1 b — la prestataire a payé avec le numéro de son parrain | rouge | **vert**, run 900 : `[CV13C1-T1b] … : []` | idem |
| T1 c — numéro de la fiche au parrain | rouge | **vert**, run 900 : `[CV13C1-T1c] … : []` | idem |
| T2 — 40 codes essayés par l'inscription client | rouge (`{"400:REFERRAL_CODE_UNKNOWN":40}`) | **vert**, run 900 : 429 au 31e essai | quota `referral_code_check_ip` avant « code inconnu » (fb5ff44c5) |
| S1 — ordre des lignes de `calculate_referral_commissions` | rouge (6 lignes) | **rouge, par décision** (4 lignes au run 900) | aucun : fonction inchangée, lignes décrites au rapport du lot ; la règle d'ordre et l'inscription de ces lignes viendront avec le lot 13-0 bis |
| G1 à G7 | verts | **verts**, run 900 | — |
| S2 à S4 | verts | **verts**, run 900 | — |

Invariants a à t et p1 à p5 : 0 violation à la fin de chaque suite (run 900).

Décisions du 29/11, en réponse aux points à décider :
- **Q8** : 7 % gardés sur tous les achats d'une prestataire invitée.
- **P1** : aucune commission, d'aucun côté, pour un achat chez soi, c'est-à-dire par la propriétaire, son équipe
  (contrôleurs, livreurs, tout compte rattaché) ou au même numéro.

**Run complet final 905** (8f014ac56) : `TOTAL : 677 suite(s) — 676 réussie(s), 1 en échec`. La seule suite rouge est
`cv13c1-3-statique`, et seulement à cause de S1, par décision ; S2 à S4 y sont verts. `cv13c1-1-trous` et
`cv13c1-2-gardes` sont verts. Responsive, e2e (787 captures, 0 en échec), poids JS et mesure mobile (93, 94, 91) sont
verts.

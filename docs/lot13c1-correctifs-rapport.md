# Lot 13c-1 — correctifs de la contre-vérification

Branche `lot13/c1-correctifs` (depuis `lot13/parrainage-prestataire` 6bf4d0b44, fusion de `lot13/cv13c1-rouges` 963a3bb04),
worktree `event-village-lot13c1`. Non fusionnée, aucune migration appliquée. Référence : `docs/audit-lot13c1.md`.

## À lire en premier

- **Les 5 tests rouges sont verts** (run rapide 894) : T1 a, T1 b, T1 c, T2, S1.
- **Garde-fous verts** : G1 à G7 (`cv13c1-2-gardes`), S2 à S4 (`cv13c1-3-statique`).
- **Invariants** a à t et p1 à p5 : 0 violation à la fin de chaque suite.
- **Une migration** : `20270111000001_l13c1cv_correctifs.sql` (mot de lot `l13c1cv`, comme le prévoit `CLAUDE.md` pour une
  correction après contre-vérification). Deux recopies, **lignes ajoutées seulement** : aucune entrée nouvelle au registre
  des recopies pour elles ; une entrée au registre des écritures d'argent.
- **Aucune écriture d'argent en TypeScript, aucun `EXECUTE`, aucun `GRANT`** (contrôlé par
  `migration-lot13c1cv-rejouable` et par S3, S4).
- **Un test de la contre-vérification modifié, sans changer son assertion** : le calcul de S1 dans `cv13c1-3-statique`.
  Sans cette correction, il aurait fallu déclarer 5 lignes restées en place. Détail et preuve dans la section S1.
- Run complet : voir la fin du rapport.

## Décisions du client (déjà prises, rien de codé pour elles)

- **Q8** : une prestataire invitée qui achète chez une autre organisatrice rapporte à son parrain **7 %** (le taux de sa
  relation) sur tous ses achats. C'est le comportement actuel, vérifié par G1 (`cv13c1-2-gardes`).
- **P1** : comportement actuel gardé pour les achats de la prestataire chez elle-même et par son équipe. **Pas de contrôle
  d'équipe.**

## T1 — auto-parrainage d'une prestataire par un second compte lié (moyen)

Migration `20270111000001_l13c1cv_correctifs.sql`, sans BEGIN ni COMMIT, rejouable.

**1. `calculate_referral_commissions`**, recopiée de `20270110000003_l13c1_commissions.sql:44-234`, sa dernière
définition. Côté vendeur, juste après la lecture de la relation `CLIENT_TO_PRESTATAIRE`, on ajoute :

```sql
IF public.referral_self_payer(v_rel_v1.sponsor_id, (SELECT u.phone FROM public.users u WHERE u.id = v_owner))
   OR public.referral_self_payer(v_owner, (SELECT u.phone FROM public.users u WHERE u.id = v_rel_v1.sponsor_id))
   OR public.referral_self_payer(v_rel_v1.sponsor_id, (SELECT pa.phone FROM public.partners pa WHERE pa.id = v_payment.partner_id)) THEN
    RETURN;
END IF;
```

- Les trois liens sont : (a) le parrain a payé avec le numéro de la propriétaire ; (b) la propriétaire a payé avec le
  numéro du parrain ; (c) le numéro de la fiche est celui du parrain, ou un numéro avec lequel il a payé.
- Effet : ni N1 ni N2 côté vendeur. La commission est simplement à 0, sans mise en attente ni écran de vérification. Le
  côté acheteur, déjà calculé, ne change pas.

**2. `partner_register_finalize`**, recopiée de `20270110000002_l13c1_inscription.sql:37-142`, sa dernière définition :
- un `IF NOT referral_self_payer(parrain, numéro de la fiche) AND NOT referral_self_payer(parrain, numéro du compte)`
  entoure l'INSERT de la relation, qui reste inchangé ;
- l'inscription se fait normalement, mais sans parrain.

**Limite connue** : un troisième numéro, jamais utilisé pour payer ni par l'un ni par l'autre, passe encore. Pour fermer
complètement le cas, il faut un registre des liens entre comptes (numéros, appareil, pièce d'identité), relu par le calcul
et montré à l'administration. C'est l'idée 1 de la contre-vérification, hors de ce lot.

Sortie brute du run 894 (`cv13c1-1-trous`), billet de 10 000 F :

```
[CV13C1-T1a] paiement du parrain au numéro de la prestataire : [{"side":"BUYER","gen":"N1",…,"amount":17.13,…}]
[CV13C1-T1a] vente à un tiers, net 342.5 F : []
[CV13C1-T1b] vente à un tiers, net 342.5 F : []
[CV13C1-T1c] fiche au numéro du parrain, vente à un tiers, net 342.5 F : []
ok 1 - T1 — auto-parrainage d’une prestataire par un second compte lié
```

Avant le correctif, au run 889, ces trois ventes donnaient 23,98 F (N1) et 6,85 F (N2) au parrain lié.

Côté inscription (`l13c1cv-correctifs`, cas 1) : le parrain a payé une fois avec le numéro de la future prestataire.
Celle-ci s'inscrit avec son code : 201, aucune relation. Témoin : un numéro sans lien crée bien la relation.

## T2 — validité des codes (faible)

Quand un code est saisi, le quota `referral_code_check_ip` (30 par heure et par adresse) est réservé **avant**
`resolveReferralCode` :
- dans `/api/auth/register` ;
- à l'appel 2 de `/api/partner/register`, que le quota par adresse de l'appel 1 ne couvrait pas.

C'est le même compteur que `GET /api/referrals/code`. La constante et la réservation sont partagées dans
`lib/referrals/resolve.ts`. Un refus donne 429 `REFERRAL_CODE_RATE_LIMITED`, et le formulaire reste tel quel : à l'appel 2,
le code SMS n'est pas consommé et le même appel sans code passe ensuite (cas 2 de `l13c1cv-correctifs`).

```
[CV13C1-T2] 31 essais : {"400:REFERRAL_CODE_UNKNOWN":30,"429:REFERRAL_CODE_RATE_LIMITED":1}
ok 2 - T2 — validité d’un code de parrainage testable sans limite
```

## S1 — garde des recopies (faible)

**1. Règle R5 « ordre »** dans la garde du 13-0 (`tests/audit/lot13-0-recopies-generales.test.ts`) :
- on calcule la plus longue sous-suite commune entre les lignes de la dernière définition et celles de la redéfinition,
  avec le même algorithme que `outOfOrder` de `cv13c1-3-statique` ;
- une ligne d'origine hors de cette sous-suite est « déplacée » ;
- elle se déclare comme une ligne perdue (R1, R3), et son entrée n'est plus périmée (R4) ;
- l'en-tête de la garde documente R5.

Trois cas fictifs sont ajoutés, tous verts (26/26 au run 894) :
- un déplacement non déclaré est rouge ;
- une ligne changée dont le compte est compensé par une ligne identique ajoutée ailleurs est rouge (c'est le cas du
  13c-1) ;
- un déplacement déclaré est vert.

**2. Registre** (`tests/helpers/recopies-declarees.ts`) : les six lignes de `calculate_referral_commissions` listées par
S1, chacune avec sa raison. Quatre lignes sont déplacées sans être changées : la lecture de la relation N1 (`SELECT`,
`WHERE`) et son contrôle (`IF NOT FOUND THEN`, `END IF;`), descendus dans le bloc « acheteur ». Les deux `RETURN;` (N1
absente, N2 absente) deviennent `EXIT acheteur;`.

**3. Test modifié, signalé : `tests/audit/cv13c1-3-statique.test.ts` (S1).** L'assertion `assert.deepEqual(lost, [])` ne
change pas. Seul le décompte des lignes déclarées change.
- **Avant** : chaque entrée retirait la **première** occurrence de la ligne dans la définition précédente. Pour une ligne
  répétée (« RETURN; » ×4, « IF NOT FOUND THEN » ×3, « END IF; » ×12), c'était une occurrence restée en place, par exemple
  les `RETURN;` des contrôles du statut et du revenu net. Le calcul exact (script `s1min`) montre qu'il fallait alors
  11 entrées, dont 5 pour des lignes qui n'ont pas bougé : une déclaration fausse.
- **Après** : chaque entrée excuse une occurrence **parmi les lignes réellement hors d'ordre**.
- **Preuve qu'il n'est pas affaibli** (sortie brute, script `s1preuve`, même algorithme) :

```
[S1-PREUVE] sans déclaration : 7 ligne(s) hors d'ordre ou changée(s) : ["RAISE EXCEPTION 'calculate_referral_commissions : paiement % introuvable', p_payment_id;","SELECT * INTO v_rel_n1 FROM public.referral_relationships","WHERE referred_id = v_payment.client_id AND is_active = TRUE AND expires_at >= now();","IF NOT FOUND THEN","RETURN;","END IF;","RETURN;"]
[S1-PREUVE] avec les 7 entrées du registre : 0 ligne(s)
[S1-PREUVE] sans l'entrée 1 (SELECT * INTO v_rel_n1 FROM public.referral_relationships) : ROUGE ["SELECT * INTO v_rel_n1 FROM public.referral_relationships"]
[S1-PREUVE] sans l'entrée 2 (WHERE referred_id = v_payment.client_id AND is_active = TRUE AND expires_at >= now();) : ROUGE [...]
[S1-PREUVE] sans l'entrée 3 (IF NOT FOUND THEN) : ROUGE ["IF NOT FOUND THEN"]
[S1-PREUVE] sans l'entrée 4 (RETURN;) : ROUGE ["RETURN;"]
[S1-PREUVE] sans l'entrée 5 (END IF;) : ROUGE ["END IF;"]
[S1-PREUVE] sans l'entrée 6 (RETURN;) : ROUGE ["RETURN;"]
```

Sans déclaration, le test trouve 7 lignes : la ligne `RAISE`, déjà déclarée par le lot 13c-1, et les 6 du run 889. Chaque
entrée est nécessaire. Run 894 : `[CV13C1-S1] public.calculate_referral_commissions : 0 ligne(s) …`, `ok 1 - S1`.

## Petites corrections

- **Réglage `finance.referral_availability_days`** (`l13c1cv-correctifs`, cas 3). Le test vérifie que le réglage est
  présent, entier, accepté par `fin_setting_valid` et compris entre 7 et 14 jours. Il prouve aussi, dans une transaction
  annulée, qu'un réglage absent fait échouer le calcul d'un paiement **sans parrain** :
  `[L13C1CV] réglage absent, paiement sans parrain : réglage financier finance.referral_availability_days absent`.
- **Commentaire du simulateur** (`20270110000003_l13c1_commissions.sql:324`) : « au plus 10 + 3 + 10 + 3 = 26 % du revenu
  net ». En effet, un acheteur invité comme prestataire par un Ambassadeur paie au taux de sa relation (10 et 3), et la
  prestataire qui vend aussi.

## Tests existants modifiés

| Fichier | Changement | Assertion affaiblie ? |
|---|---|---|
| `tests/audit/lot13-0-recopies-generales.test.ts` | règle R5 ajoutée ; trois cas fictifs | non : une règle de plus, les 23 cas d'origine inchangés et verts |
| `tests/audit/cv13c1-3-statique.test.ts` (S1) | décompte des lignes déclarées : par occurrence hors d'ordre | non : assertion identique, chaque entrée nécessaire (preuve ci-dessus) |
| `tests/helpers/recopies-declarees.ts` | six entrées (S1) | registre prévu pour cela |
| `tests/helpers/ecritures-argent.ts` | une entrée (recopie du calcul, T1) | registre prévu pour cela |

Tests nouveaux : `tests/parcours/l13c1cv-correctifs.test.ts` (4 cas) et `tests/schema/migration-lot13c1cv-rejouable.test.ts`.

## Run rapide 894 (sortie brute)

```
tests/audit/cv13c1-1-trous.test.ts                  PASS     5.3s      0
tests/audit/cv13c1-2-gardes.test.ts                 PASS     12.3s     0
tests/audit/cv13c1-3-statique.test.ts               PASS     3.4s      0
tests/parcours/l13c1cv-correctifs.test.ts           PASS     3.2s      0
tests/schema/migration-lot13c1cv-rejouable.test.ts  PASS     336ms     0
tests/schema/migration-lot13c1-rejouable.test.ts    PASS     376ms     0
tests/audit/lot13-0-recopies-generales.test.ts      PASS     814ms     0
tests/audit/lot13-0-argent-general.test.ts          PASS     677ms     0
tests/audit/lot13-0-bornes.test.ts                  PASS     21.0s     0
tests/parcours/l13c1-commissions.test.ts            PASS     15.3s     0
tests/parcours/l13c1-inscription.test.ts            PASS     3.6s      0
… (parrainage-lien, parrainage-gardes, inscription-numero-dabord, commissions-plafond, finance-commissions,
   commissions-fin-evenement, ecritures-ignorees, avis2-parrainage-paiement, design1b-mots, fonctions-privileges,
   hotfix-scripts, r3-fonctions-rpc, r13-parrainage-relations, finance-invariant, recette-invariant, recette-matrice,
   lot9quater-argent, l13c1-codes, l13c1-statique, l13c1-faille-code-numero)
TOTAL : 31 suite(s) — 31 réussie(s), 0 en échec, 0 expirée(s)
typecheck  OK     code 0   39 s
lint       OK     code 0   11 s
tests      OK     code 0   121 s
```

Comptes et invariants de chaque suite de correctifs :
- `cv13c1-1-trous` : `# pass 4 # fail 0`, invariants a à t et p1 à p5 à 0 ;
- `cv13c1-2-gardes` : `# pass 7 # fail 0` (G1 à G7), invariants à 0 ;
- `cv13c1-3-statique` : `# pass 16 # fail 0` ;
- `l13c1cv-correctifs` : `# pass 4 # fail 0`, invariants à 0.

## Run complet

(à compléter)

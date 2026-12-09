# Annexe du rapport « Nettoyage et passation » — branches distantes non fusionnées (33)

Gardées telles quelles (consigne : ne rien supprimer de ce qui n'est pas fusionné). Restent aussi `main` et `ci-results`.
Les 72 branches déjà fusionnées dans `main` ont été supprimées le 09/12/2026.

**Preuves « rouges » des contre-vérifications** (tests posés sur main sans correctif, jamais à fusionner) :

- `lot9quater/rouges` : suites du lot 9 quater (droits, comptes, argent, SMS, technique) avant correctif.
- `lot9quinquies/rouges` : suites du lot 9 quinquies seules, avant correctif.
- `finition-1/rouges-2` : fiche suspendue, la propriétaire ne scanne ni ne vend.
- `finition-1/rouges-cvf1` : correctifs de la contre-vérification de la finition 1 (T1-T5).
- `finition-1/rouges-cvf1-13` : aucune affectation de contrôleur pour un compte d'administration.
- `finition-1/rouges-cvf1-14` : contrôleur devenu administrateur, caisse refusée.
- `finition-2a/rouges` : fiche suspendue en lecture seule (finition 2a).
- `finition-2a/cv-rouges` : correctifs de la contre-vérification de la finition 2a.
- `finition-2b/rouges` : tests de la finition 2b sans correctif.
- `finition-3b/rouges-5` : confirmations (test seul, sans le module ni les écrans).
- `carte-b/rouges` : relevés du poids JavaScript et test e2e de la carte, sur le code de main.
- `lot11c/cv-rouges` : contre-vérification du lot 11c-a (tests et rapport).
- `lot11c/cv-rouges-b` : contre-vérification du lot 11c-b (tests et rapport).
- `lot12a/rouges` : trous de l'ancien code des commandes.
- `lot12b/rouges` : lecture REST des produits d'une partenaire suspendue.
- `lot12b/cv-rouges` : contre-vérification du lot 12b (T1-T3, rapport).
- `lot12c/cv-rouges` : contre-vérification du lot 12c (T1-T6, rapport).
- `lot12d/cv-rouges` : contre-vérification du lot 12d (T1-T5, rapport).
- `lot12e/cv-rouges` : contre-vérification du lot 12e-1 (T1-T4, rapport).
- `avis/cv-rouges` : contre-vérification du lot « Avis » phase 2 (T1-T7, rapport).
- `cv/lot13-0` : contre-vérification des gardes du lot 13-0 (C1-C3, rapport).
- `lot13c1/rouges` : faille du code de parrainage tiré du numéro.
- `poids/cv-rouges` : contre-vérification du lot « Poids 2 » (e2e de session, rapport).
- `stabilite/hydratation-preuve` : groupes de stress de l'hydratation (preuve sur main).

**Documents de lecture seule** (états des lieux, rapports) :

- `audit/finition-3d` : rapport de la contre-vérification de la finition 3d (run 335).
- `etat/lot12` : état des lieux des lots 12b à 12e.
- `etat/lot13` : état des lieux des lots 13a à 13g.
- `etat/avis` : inventaire des avis et des mots techniques (phase 1).
- `etat/accueil` : état des lieux et propositions de la page d'accueil.
- `legal/textes` : **textes légaux à relire par le juriste** (CGU/CGV, confidentialité, mentions légales) : à garder.

**Autres** :

- `lot12b/mesure-ab` : branche jetable de mesure alternée main / branche (CI).
- `lot9quinquies/authentification` : « maquettes Stitch et charte retenue », déjà dans main par un autre commit.
- `lot13/c1-correctifs` : correctifs de la contre-vérification du 13c-1 avec la migration
  `20270111000001_l13c1cv_correctifs.sql`, **absente de main** ; écartée par décision (obsolète). À supprimer seulement
  sur décision de Fallou.

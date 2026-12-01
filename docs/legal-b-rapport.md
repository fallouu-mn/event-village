# Lot « Légal B » — données personnelles : anonymisation, durées de conservation, accord pour les avis facultatifs

Branche `legal/donnees` (depuis `main` 7bc2b39dd, lot 13-0 bis compris), worktree `event-village-legalb`. **Non fusionnée,
aucune migration appliquée.** Consigne du 29/11/2026 ; précisions du 29/11 : faire tout le lot **sauf G27** (durée de la
session, laissée à un petit lot après la fusion du poids 2), ne toucher à aucun fichier de `lib/auth/`, `lib/supabase/` ni à
`AuthProvider`, sur les pages d'inscription n'ajouter que la case.

**État au 01/12 :** `main` f77d925b5 (poids 2) fusionné (feea3107c). **Run complet 987 (ddb60218f)** : 695 suites sur 695
vertes, contrôle responsive 0 défaut (200 pages × thèmes), construction et poids JavaScript dans les budgets, **mesure
mobile 96 / 96 / 98** (seuil 90). Un seul rouge e2e, connu et sans lien avec le lot : capture « pilotage — aperçu »
(axe : page sans `<title>`, intermittente, déjà aux runs 874, 967, 975, 982). **À décider par toi :** accepter ce run, ou
relancer le job e2e (je ne peux pas le faire). Historique : runs rapides 949 (rouge), 950, 965, 974, 980, 985 verts ;
runs complets 968 (B-F3), 976 (index de la file d'envoi), 982 (B-F4), tous corrigés.

## À lire en premier

### Failles et défauts trouvés

| # | Constat | Gravité | Correctif |
|---|---|---|---|
| B-F1 | **Deuxième fuite G8, absente de l'audit initial.** Le déclencheur `trg_audit_users` (`0002_functions.sql:393`, AFTER UPDATE OF role, status, referral_status) recopie la ligne entière du compte (numéro, email, nom, ville, photo) dans `audit_logs` à chaque changement de statut. L'anonymisation passe le compte en SUPPRIME **après** le nettoyage du journal (`audit_logs_pseudonymize`) : l'ancien profil restait en clair dans une ligne `UPDATE` du compte, en plus de la ligne `ANONYMIZE_USER`. | Élevée (confidentialité) | `account_anonymize_personal` réduit ces lignes à la fin de l'anonymisation ; la migration `20270116000001_llegalb_journal.sql` corrige les lignes déjà écrites |
| B-F2 | Chaque modification d'un paiement, d'un remboursement ou d'un retrait recopie la ligne entière (numéro du payeur compris) dans le journal (`audit_log_changes`, `0002_functions.sql:388-391`). | Moyenne | Ces lignes suivent la durée de l'argent (10 ans) et sont effacées avec le numéro du paiement (`retention_money_anonymize`) |
| B-F3 | Défaut du lot trouvé par le run complet 968 : la suite `llegalb-donnees` lançait la purge à « +10 ans » sur toute la base partagée (numéro de tous les paiements effacé d'un coup, transaction longue) ; elle a été arrêtée à 600 s et ses verrous ont fait échouer quatre suites voisines (« service SMS indisponible »). | Moyenne (essai ; en production, première purge lourde) | `retention_money_anonymize` travaille par lots (2 000 par sorte d'objet et par passage, les plus anciens d'abord), peut se limiter à des paiements ; `retention_purge(p_now, p_money)` ; le test borne ses attentes de verrou et ne touche que son paiement |
| B-F4 | Défaut du lot trouvé par le run complet 982 : le journal des exports de participants est en « ajout seul » (déclencheur, EV422). La purge de 12 mois y échouait, et avec elle **toute** la purge de l'heure (une seule transaction) : en production, plus aucune durée ne se serait appliquée dès le premier export ancien. | Élevée (G11 inopérant) | Recopie **par ajout** de `participant_exports_append_only` : suppression permise sous le réglage de transaction `event_village.retention`, posé par `retention_purge` autour de ce seul effacement (l'API REST ne peut pas le poser) ; suppression directe toujours refusée (test) |

### Décisions appliquées

| Écart | Ce qui est fait |
|---|---|
| G8 (en premier) | Ligne `ANONYMIZE_USER` : identifiant et statut seulement (`lib/admin/admin.service.ts`) ; lignes du déclencheur réduites ; anciennes lignes corrigées par la migration 1 |
| G9 | Photo (adresse et fichier de l'espace `avatars`), ville, code de parrainage et anciens codes tirés du numéro, cloche, contenu des avis terminés, abonnements du navigateur, réglages et accord, vérifications d'email, liens de réinitialisation, code de parrainage du compte de connexion ; paiements gardés 10 ans |
| G11, G12, G13, G15 | Purges réelles, chaque heure (tâche `ev_retention`), idempotentes, compte rendu sans contenu ; pièces des partenaires (ancienne effacée au remplacement, toutes 1 an après la fin du partenariat) ; IP de l'inscription partenaire 12 mois ; garde de déploiement `npm run verif:conservation` |
| G16, G17, G18, Q19 | Avis facultatifs coupés sans accord ; case non cochée à l'inscription (client et partenaire) ; carte « Avis facultatifs » du profil ; « STOP » dans chaque SMS facultatif (un SMS au pire cas) ; « Communications » : comptes ACTIF qui ont accepté ; phrase avant la demande d'autorisation du navigateur |
| G26 | Grand livre : suppression et modification refusées, sauf la date de disponibilité décalée par le moteur |
| G27 | **Non fait, à la demande du 29/11** : petit lot après la fusion du poids 2 (session) |
| G10, G14 | Notés pour après le lancement (avis chiffré plus bas) |

### Migrations (`20270116000001` à `20270116000005`, préfixe `_llegalb_`, sans BEGIN ni COMMIT, rejouables)

| Fichier | Contenu |
|---|---|
| `20270116000001_llegalb_journal.sql` | `audit_user_row_minimal` ; correction des lignes des anonymisations passées |
| `20270116000002_llegalb_avis.sql` | recopie de `notif_preference_enabled` (défaut coupé) ; `users.optional_consent_at` ; `notif_optional_consent_set` |
| `20270116000003_llegalb_anonymisation.sql` | `users.anonymized_at` ; `account_anonymize_personal` |
| `20270116000004_llegalb_conservation.sql` | `retention_purge_runs` ; `audit_is_money` ; `retention_money_anonymize` ; `retention_purge` ; `retention_partner_documents_due` et `_done` ; `retention_schedule_check` |
| `20270116000005_llegalb_grand_livre.sql` | `private.finance_ledger_frozen` et le déclencheur `trg_finance_ledger_frozen` |

### Registres du 13-0 et du 13-0 bis

- **Recopies déclarées** (`tests/helpers/recopies-declarees.ts`) : une entrée. `public.notif_preference_enabled`
  (`20270116000002_llegalb_avis.sql`), recopiée de sa dernière définition `20261103000002_lot6_outbox.sql:389-398` : la ligne
  `WHERE np.user_id = p_user AND np.topic = p_topic AND np.channel = p_channel), TRUE)` devient `…, FALSE)`. Décision Q19 :
  sans réglage enregistré, un sujet facultatif est coupé. Fonction ordinaire (lecture seule), pas une fonction d'argent.
- **Recopie par ajout, sans entrée** : `public.participant_exports_append_only` (`20270116000004_llegalb_conservation.sql`),
  recopiée de `20261102000005_lot5_pilotage.sql:60-72` ; chaque ligne gardée dans le même ordre, trois lignes ajoutées
  (suppression par la purge de conservation). Ni fonction d'argent ni table d'argent.
- **Écritures d'argent** (`tests/helpers/ecritures-argent.ts`) : trois entrées, toutes dans `public.retention_money_anonymize`
  (`20270116000004_llegalb_conservation.sql`) : `payments` (numéro du payeur effacé), `cashouts` (numéro, prénom et nom du
  bénéficiaire effacés), `withdrawals` (numéro effacé), 10 ans après l'événement, la réservation ou la commande ; aucun
  montant ni statut touché. Aucun SQL dynamique.
- **`APPELS_ECRIVAINS`** (`tests/helpers/registres-gardes.ts`) : `public.retention_purge` appelle
  `public.retention_money_anonymize` (`20270116000004_llegalb_conservation.sql`).
- **`TABLES_CLASSEES`** : `public.retention_purge_runs` (`20270116000004_llegalb_conservation.sql`), pas d'argent : nom de
  la purge, nombre de lignes, date.
- **`DDL_ARGENT`** : deux entrées sur `finance_ledger` (`20270116000005_llegalb_grand_livre.sql`) :
  `DROP TRIGGER IF EXISTS trg_finance_ledger_frozen ON public.finance_ledger` et
  `CREATE TRIGGER trg_finance_ledger_frozen BEFORE UPDATE OR DELETE ON public.finance_ledger`.
- **Manifeste** : les cinq fichiers `20270116…_llegalb_` s'y ajoutent dans le commit de fusion dans `main`.

### Tests modifiés (aucune assertion d'audit changée ; `tests/audit/` et `tests/audit-auth/` inchangés)

Décision qui les justifie : Q19 (avis facultatifs coupés sans accord) et G16 (moyen d'arrêt des SMS facultatifs).

| Fichier | Changement |
|---|---|
| `tests/parcours/paiement-helpers.ts` (`newBuyer`) | les comptes des suites acceptent les avis facultatifs (comme une inscription case cochée) ; `optionalNotifications: false` pour tester le défaut |
| `tests/parcours/terrain-helpers.ts` | `registerSubmit` envoie la case cochée sauf si le corps la donne ; `massHolders` pose l'accord avant les coupures demandées par la suite |
| `tests/seed/seed-test.ts`, `tests/seed/seed-demo.ts`, `e2e/support/service.ts` | comptes des graines et de l'e2e avec l'accord |
| `tests/parcours/notif-preferences.test.ts` | défaut sans ligne : coupé (4 tests, comptes créés sans accord) |
| `tests/parcours/notif-outbox.test.ts` | `notif_preference_enabled` : coupée sans ligne ; un test pose l'accord au lieu de l'absence de ligne |
| `tests/parcours/notif-modeles.test.ts`, `f4-textes.test.ts`, `notif-pros.test.ts`, `notif-rappels.test.ts`, `notif-rappels-annulation.test.ts`, `sms-commande-4-billets.test.ts`, `sms-plafond-optionnel.test.ts` | textes des 12 SMS facultatifs : « STOP <adresse>/s » en fin, titres et lieux raccourcis là où il le fallait pour rester d'un SMS |
| `tests/schema/planification-crons.test.ts`, `tests/schema/essai-cron-local.test.ts` | tâche `ev_retention` ajoutée à la liste attendue |
| `e2e/lot12e1.responsive.spec.ts` | antidatage des écritures de démonstration par le réglage de session `event_village.ledger_backdate` |
| `e2e/support/responsive-pages.ts` | `/s` (lien court, redirection) exclu du contrôle responsive, avec sa raison |
| `tests/parcours/lectures-ignorees.test.ts` | panne simulée de la lecture des partenaires : la sélection porte aussi l'accord du compte du gérant (G17) |
| `tests/schema/l11cb-cv-correctifs.test.ts` | rappel des places d'une table : le SMS finit par le moyen d'arrêt après le lien de l'onglet « Tables » |
| `tests/helpers/design-files.ts` | `app/s/page.tsx` et `OptionalConsentCard.tsx` soumis aux règles du système de design |
| `docs/recette-billetterie.md` | 8 numéros de ligne recalés (lignes des tests décalées) |

Nouvelles suites : `tests/schema/llegalb-statique.test.ts` (sans base : 12 SMS au pire cas, cases, carte du profil,
« Communications », phrase avant la demande du navigateur, anonymisation, tâche et garde, grand livre),
`tests/schema/migration-llegalb-rejouable.test.ts` (rejeu et droits), `tests/parcours/llegalb-donnees.test.ts` (en base :
journal après anonymisation, lignes passées, effacements, défaut des facultatifs, inscription, route de l'accord, grand
livre, chaque purge, pièces, garde de planification).

### Noté pour après

- **G27** (durée de la session, 30 jours au plus) : petit lot après la fusion du poids 2 (précision du 29/11).
- **G10** (« Supprimer mon compte » et « Copie de mes données » en libre-service). Avis chiffré : environ **2 jours**. Le
  bouton, une confirmation par code SMS et l'appel de l'anonymisation existante prennent une demi-journée ; l'export JSON
  du profil, des billets, des paiements et des avis prend une journée ; tests et écrans une demi-journée. La procédure par le
  support suffit au lancement.
- **G14** (photos de profil dans un espace privé, liens signés). Avis chiffré : environ **1,5 jour**. Il faut changer
  l'espace `avatars` en privé, servir des liens signés dans le profil et partout où la photo s'affiche, migrer les photos
  existantes, puis tester. Un avertissement à l'envoi (« visible par quiconque a l'adresse ») prend une heure et peut
  suffire d'ici là.
- **Tables du lot « Légal A »** : purge des signalements (12 mois après leur traitement) et des acceptations (10 ans) à
  ajouter à `retention_purge` quand les deux lots seront dans `main` ; contrôle `retention_schedule_check` à brancher dans
  `npm run verif:mise-en-ligne`.
- **Avis facultatifs vers un numéro sans compte** (contrôleur invité par son numéro, par exemple) : aucun accord possible,
  `notification_outbox_claim` les laisse passer comme avant (fonction d'argent, non recopiée). À trancher.
- Jours fériés, journal complet des changements de statut des autres comptes (le déclencheur `trg_audit_users` recopie
  toujours la ligne entière du compte) : à réduire de la même façon dans un lot suivant.

## Écarts G corrigés, un par un

| N° | Statut | Ce qui est fait |
|---|---|---|
| G8 | Corrigé | journal sans profil après l'anonymisation (deux chemins, dont la fuite B-F1) ; anciennes lignes corrigées |
| G9 | Corrigé | effacements complémentaires (liste plus haut) ; paiements gardés 10 ans sans le nom |
| G11 | Corrigé | purges de toutes les données de R6 (tableau des durées) |
| G12 | Corrigé | tâche `ev_retention`, garde `npm run verif:conservation`, procédure (section 7.2 bis du document de déploiement) |
| G13 | Corrigé | pièce remplacée effacée, toutes 1 an après la fin du partenariat |
| G15 | Corrigé | IP de l'inscription partenaire effacée avec sa ligne du journal à 12 mois |
| G16 | Corrigé | facultatifs coupés sans accord, case de l'inscription, réglage du profil, « STOP » |
| G17 | Corrigé | « Communications » : comptes ACTIF qui ont accepté |
| G18 | Corrigé | phrase avant la demande d'autorisation du navigateur |
| G26 | Corrigé | grand livre verrouillé hors date de disponibilité |
| G27 | Après le poids 2 | demande du 29/11 |
| G10, G14 | Après le lancement | avis chiffré plus haut |

## Durées appliquées

| Donnée | Durée | Comment |
|---|---|---|
| Codes à usage unique | 24 h | supprimés |
| Vérifications d'email, liens de réinitialisation | 24 h après leur échéance | supprimés |
| IP et numéro des demandes de code | 2 jours | supprimés |
| Tentatives de connexion | 1 jour | supprimées |
| Recherches d'adresse | 30 jours | supprimées |
| Cloche, file d'envoi des avis | 12 mois | supprimées (lignes terminées) |
| Journal des actions sensibles | 12 mois ; 10 ans pour l'argent | supprimé ; IP et navigateur effacés au-delà de 12 mois pour l'argent |
| IP de l'inscription partenaire | 12 mois | supprimée avec sa ligne |
| Journal du contrôle à l'entrée, billets hors ligne | 12 mois après l'événement | supprimés |
| Exports des participants | 12 mois | supprimés |
| Numéro du destinataire d'un transfert | 12 mois après l'événement | remplacé par « [effacé] » |
| Inscriptions aux notifications du navigateur | 6 mois sans usage | supprimées |
| Notes d'une réservation de salle ou de table | 3 mois après la date | vidées |
| Numéros des paiements, versements et retraits | 10 ans après l'événement, la réservation ou la commande | effacés, avec les lignes du journal de ces objets |
| Pièces d'un partenaire | remplacée : tout de suite ; toutes : 1 an après la fin du partenariat | fichiers retirés, lignes supprimées |
| Grand livre | 10 ans | gardé : aucune donnée personnelle, les soldes en sont la somme |

Déjà en place avant le lot : adresse et téléphone d'une commande (7 jours après la remise), pièces jamais rattachées (24 h).

## Captures

Contrôle responsive (320 à 1 440 px, captures à 360, 768 et 1 440 px, clair et sombre) : inscription client et
partenaire (case des avis facultatifs), réglages des notifications (carte « Avis facultatifs », phrase avant la demande du
navigateur). Captures du run 987 : `https://github.com/fallouu-mn/event-village/tree/ci-results/runs/987-46652869679/captures`
et `…/captures-responsive`.

## Poids JavaScript et mesure mobile

Octets compressés du premier chargement (run 987) : accueil 152 953, fiche 161 351, Mes billets 176 859, Explorer 163 631
(`main` après le poids 2, run 962 : 152 951, 161 349, 176 869, 163 629) ; écart de −10 à +2 octets, budgets non relevés.
Mesure mobile (médiane de 5 passages) : accueil 96, fiche 96, Mes billets 98.

## Essais pour un non-développeur

1. Créer un compte sans cocher « Recevoir aussi les rappels et nouveautés facultatifs » : Profil > Notifications montre
   « Avis facultatifs » coupé et tous les sujets coupés. La veille d'un événement acheté, aucun rappel facultatif n'arrive ;
   la confirmation d'achat et les changements de l'événement arrivent toujours.
2. Activer « Avis facultatifs » : tous les sujets passent à « activé ». Un SMS de rappel finit par « STOP » et une adresse
   courte ; l'ouvrir mène à cette même page.
3. Sur la même page, avant « Activer les notifications », une phrase dit ce qui sera envoyé et par quel service.
4. Administration > Communications : le nombre de destinataires ne compte que les comptes qui ont accepté.
5. Anonymiser un compte de test (Administration > Comptes) : sa photo, sa ville et son code de parrainage disparaissent ;
   dans le Journal, la ligne « Anonymisation » ne montre ni le nom ni le numéro.
6. Sur un poste qui a le `.env.local` de production : `npm run verif:conservation` répond « MISE EN LIGNE REFUSÉE » tant
   que la tâche n'est pas planifiée (section 7.2 du document de déploiement), puis « Purges planifiées ».
7. Le lendemain : `select job, rows_affected, ran_at from public.retention_purge_runs order by ran_at desc limit 40;`
   (des nombres seulement).

## Fusion du 01/12

Décision de Fallou : runs 975 et 987 acceptés, sans contre-vérification. « Légal A » fusionné dans `main` (a9a399408, run
993 entièrement vert après relance du job « tests 1/4 », run de `main` 995 vert). `main` fusionné dans `legal/donnees`
(d8e1f980a) : conflits d'ajouts seulement, les deux lots gardés (inscription client et partenaire : cases obligatoires de A
puis case des avis facultatifs de B ; registres ; fichiers migrés du design ; aide `registerSubmit` ; numéros de ligne de
`docs/recette-billetterie.md` recalculés). Manifeste : cinq migrations `20270116000001` à `20270116000005`. Aucune fonction
redéfinie à la fois par A et par B. Run rapide 997 vert (20 suites, responsive 0 défaut). Run complet 999 (c6b8f5b64) entièrement
vert : 702/702 suites, e2e vert (la capture pilotage, rouge au run 987, est verte), responsive 0 défaut, budgets JS tenus,
mesure mobile 94/92/90. Aucun rouge restant. Fusion dans `main` sans avance rapide : commit « Fusion du lot « Légal B » ».

Revue avant fusion. Anonymisation : copies du profil du journal réduites à l'identifiant et au statut (lignes `users` et
« Anonymisation »), autres lignes du journal déjà masquées (deux derniers chiffres du numéro) ; les tables de « Légal A »
ne gardent aucune donnée du profil (acceptations : compte, version, cases ; signalements : compte et texte saisi). Grand
livre : suppression refusée, modification refusée sauf la date de disponibilité. Limite : un `TRUNCATE` (connexion directe
en propriétaire de la base, jamais par l'API) n'est pas arrêté par ce déclencheur de ligne.

### Migrations à appliquer sur dev, dans l'ordre

Dernière application connue sur event-village-dev : `20261201000007` (25/11). Vérifier d'abord avec `migration list --remote`
(CLI 3.4.0, `docs/deploiement-projet-neuf.md` § 3 septies) celles déjà appliquées depuis ; `db push --remote` les prend dans
cet ordre.

1. `20261210000001_cb3_lieux_publics.sql`
2. `20261215000001_l11cc_lectures_tables.sql`
3. `20261215000002_l11cc_cv_correctifs.sql`
4. `20261224000001_l12c_verification.sql`
5. `20261224000002_l12c_zones_supplements.sql`
6. `20261224000003_l12c_devis.sql`
7. `20261224000004_l12c_journee.sql`
8. `20261224000005_l12c_cv_correctifs.sql`
9. `20261226000001_l12b_code_visible.sql`
10. `20261226000002_l12b_carte_des_plats.sql`
11. `20261226000003_l12b_garde_prix.sql`
12. `20261228000001_l12d_schema.sql`
13. `20261228000002_l12d_livreur.sql`
14. `20261228000003_l12d_absence_signalement.sql`
15. `20261228000004_l12d_administration.sql`
16. `20261228000005_l12d_fermetures_pause.sql`
17. `20261228000006_l12d_avis.sql`
18. `20261228000007_l12d_cv_correctifs.sql`
19. `20261230000001_avis_titulaires_table.sql`
20. `20261230000002_avis_nouveaux_simples.sql`
21. `20261230000003_avis_canaux.sql`
22. `20261230000004_avis_admins.sql`
23. `20261230000005_avis_parrainage_paiement.sql`
24. `20261230000006_avis_mots.sql`
25. `20261230000007_avis_cv_anonymisation.sql`
26. `20270105000001_l12e1_statistiques.sql`
27. `20270105000002_l12e1cv_correctifs.sql`
28. `20270110000001_l13c1_codes.sql`
29. `20270110000002_l13c1_inscription.sql`
30. `20270110000003_l13c1_commissions.sql`
31. `20270110000004_l13c1_comptes_lies.sql`
32. `20270115000001_llegala_informations.sql`
33. `20270115000002_llegala_textes.sql`
34. `20270115000003_llegala_acceptations.sql`
35. `20270115000004_llegala_remboursements.sql`
36. `20270115000005_llegala_signalements.sql`
37. `20270115000006_llegala_recus.sql`
38. `20270116000001_llegalb_journal.sql`
39. `20270116000002_llegalb_avis.sql`
40. `20270116000003_llegalb_anonymisation.sql`
41. `20270116000004_llegalb_conservation.sql`
42. `20270116000005_llegalb_grand_livre.sql`

Lots « Légal A » et « Légal B » : les onze dernières (n° 32 à 42).

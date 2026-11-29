# Lot « Légal B » — données personnelles : anonymisation, durées de conservation, accord pour les avis facultatifs

Branche `legal/donnees` (depuis `main` 7bc2b39dd, lot 13-0 bis compris), worktree `event-village-legalb`. **Non fusionnée,
aucune migration appliquée.** Consigne du 29/11/2026 ; précisions du 29/11 : faire tout le lot **sauf G27** (durée de la
session, laissée à un petit lot après la fusion du poids 2), ne toucher à aucun fichier de `lib/auth/`, `lib/supabase/` ni à
`AuthProvider`, sur les pages d'inscription n'ajouter que la case.

**État :** [à compléter : runs]

## À lire en premier

### Failles et défauts trouvés

| # | Constat | Gravité | Correctif |
|---|---|---|---|
| B-F1 | **Deuxième fuite G8, absente de l'audit initial.** Le déclencheur `trg_audit_users` (`0002_functions.sql:393`, AFTER UPDATE OF role, status, referral_status) recopie la ligne entière du compte (numéro, email, nom, ville, photo) dans `audit_logs` à chaque changement de statut. L'anonymisation passe le compte en SUPPRIME **après** le nettoyage du journal (`audit_logs_pseudonymize`) : l'ancien profil restait en clair dans une ligne `UPDATE` du compte, en plus de la ligne `ANONYMIZE_USER`. | Élevée (confidentialité) | `account_anonymize_personal` réduit ces lignes à la fin de l'anonymisation ; la migration `20270116000001_llegalb_journal.sql` corrige les lignes déjà écrites |
| B-F2 | Chaque modification d'un paiement, d'un remboursement ou d'un retrait recopie la ligne entière (numéro du payeur compris) dans le journal (`audit_log_changes`, `0002_functions.sql:388-391`). | Moyenne | Ces lignes suivent la durée de l'argent (10 ans) et sont effacées avec le numéro du paiement (`retention_money_anonymize`) |

### Décisions appliquées

| Écart | Ce qui est fait |
|---|---|
| G8 (en premier) | Ligne `ANONYMIZE_USER` : identifiant et statut seulement (`lib/admin/admin.service.ts`) ; lignes du déclencheur réduites ; anciennes lignes corrigées par la migration 1 |
| G9 | Photo (adresse et fichier de l'espace `avatars`), ville, code de parrainage et anciens codes tirés du numéro, cloche, contenu des avis terminés, abonnements du navigateur, réglages et accord, vérifications d'email, liens de réinitialisation, code de parrainage du compte de connexion ; paiements gardés 10 ans |
| G11, G12, G13, G15 | Purges réelles et quotidiennes (tâche `ev_retention`), idempotentes, compte rendu sans contenu ; pièces des partenaires (ancienne effacée au remplacement, toutes 1 an après la fin du partenariat) ; IP de l'inscription partenaire 12 mois ; garde de déploiement `npm run verif:conservation` |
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

[à compléter]

### Noté pour après

[à compléter : G10, G14, G27, tables du lot A]

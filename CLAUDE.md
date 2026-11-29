# Règles des lots — Event Village

Règles ajoutées au lot 13-0 (28/11/2026). Elles valent pour toute migration à partir de `20261231` (lot 12e-1,
correctifs urgents, lots 13 et suivants). Deux tests les vérifient à chaque run :
`tests/audit/lot13-0-recopies-generales.test.ts` et `tests/audit/lot13-0-argent-general.test.ts`.

## 1. Registre des recopies déclarées

Quand une migration redéfinit une fonction qui existe déjà :

- partir de sa **dernière** définition (le dernier fichier de `supabase/migrations` qui la définit), jamais d'une plus ancienne ;
- garder **chaque ligne** de cette dernière définition. Ajouter des lignes est libre ;
- une ligne qui change ou disparaît s'inscrit dans `tests/helpers/recopies-declarees.ts` : fichier, fonction, ligne
  d'origine recopiée telle quelle, nouvelle ligne (ou `null` si elle est retirée exprès), raison ;
- pour une fonction d'argent (commissions, réglages, paiements, remboursements, retraits, relevés, commandes recopiées par
  le 12d, file d'envoi des avis, ou toute fonction qui écrit une table d'argent), la raison est obligatoire ;
- **une seule** redéfinition d'une même fonction par lot. Le lot se lit dans le nom du fichier : le premier mot après
  l'horodatage (`20270110000001_l13c1_commissions.sql` → `l13c1`). Une correction après contre-vérification qui doit
  redéfinir encore la même fonction prend son propre mot (par exemple `l13c1cv`).

## 2. Registre des écritures d'argent

Un `INSERT`, `UPDATE` ou `DELETE` sur `finance_ledger`, `payments`, `cashouts`, `refunds`, `withdrawals`,
`referral_commissions`, `referral_commission_payouts` ou `finance_debts` :

- n'est permis que **dans une fonction** inscrite dans `tests/helpers/ecritures-argent.ts` : fichier, fonction, table,
  raison. Une recopie d'une fonction qui écrit déjà de l'argent s'inscrit aussi ;
- n'est jamais permis hors fonction (instruction directe d'une migration, bloc `DO`).
- Toute écriture d'argent construite en SQL dynamique (EXECUTE) est interdite dans les lots ; si elle est indispensable,
  elle est déclarée au registre et signalée en tête du rapport. (La garde ne lit pas le SQL dynamique : la
  contre-vérification de chaque lot le cherche.)

## 3. Pour les deux registres

- Chaque lot inscrit ses entrées et les **cite dans son rapport** ; sa contre-vérification les relit une à une.
- Une entrée qui ne correspond plus à rien rend le test rouge : le registre reste exact.

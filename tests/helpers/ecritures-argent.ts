/**
 * Lot 13-0 — registre des écritures d'argent (lu par tests/audit/lot13-0-argent-general.test.ts).
 *
 * Règle : à partir de 20261231 (lots 13 et suivants), un INSERT, UPDATE ou DELETE (ou MERGE, TRUNCATE) sur finance_ledger,
 * payments, cashouts, refunds, withdrawals, referral_commissions, referral_commission_payouts ou finance_debts n'est
 * accepté que dans une fonction inscrite ici. Une recopie d'une fonction qui écrit déjà de l'argent s'inscrit aussi.
 * Aucune écriture hors fonction (instruction directe d'une migration, bloc DO) n'est acceptée.
 * Chaque lot inscrit ses écritures et les signale à son rapport (relu par sa contre-vérification).
 *
 *  - fichier : nom du fichier de migration ;
 *  - fonction : schéma.nom de la fonction qui écrit (ex. public.payment_confirm) ;
 *  - table : la table d'argent écrite (une entrée par table) ;
 *  - raison : pourquoi cette fonction écrit cette table (non vide).
 *
 * Une entrée qui ne correspond à aucune écriture trouvée rend le test rouge.
 *
 * Lot 13-0 bis : quinze tables d'argent (C1 : les huit, plus sponsored_promotions, subscription_plans, platform_settings,
 * event_cash_refund_marks, payment_webhook_events, orders pour ses colonnes de montant, order_items), et toute table créée
 * et classée « argent » à TABLES_CLASSEES (tests/helpers/registres-gardes.ts) ; raison d'au moins quatre mots (F2) ;
 * rapport du lot qui inscrit l'entrée (F8). Les règles ajoutées (tables créées, DDL, appels des écrivains, EXECUTE,
 * écritures TypeScript) ont leurs registres dans tests/helpers/registres-gardes.ts.
 */
export type EcritureArgent = {
    fichier: string;
    fonction: string;
    /** Une des tables d'argent (MONEY_TABLES de tests/helpers/sql-fonctions.ts) ou une table classée « argent ». */
    table: string;
    raison: string;
    rapport: string;
};

export const ECRITURES_ARGENT: readonly EcritureArgent[] = [
    // ── Lot 13c-1 (parrainage des prestataires) ──
    {
        fichier: '20270110000003_l13c1_commissions.sql',
        fonction: 'public.calculate_referral_commissions',
        table: 'referral_commissions',
        raison: 'recopie du calcul (20261130000005_l12a_paiement.sql:429-534) : commissions N1 et N2 du côté de l’acheteur (lignes d’origine) et, nouveau, du côté de la prestataire qui vend (side SELLER), dans un budget commun égal au revenu net du paiement ; grand livre par fin_ledger_credit',
        rapport: 'docs/lot13c1-rapport.md',
    },
    {
        fichier: '20270110000003_l13c1_commissions.sql',
        fonction: 'public.fin_referral_on_refund',
        table: 'referral_commissions',
        raison: 'recopie du remboursement (20261106000004_lot8_commissions.sql:123-192) : annulation (UPDATE), remplacement au prorata et régularisation (INSERT) des commissions des deux côtés, dans l’ordre de priorité, le côté recopié sur chaque nouvelle ligne ; grand livre par fin_ledger_credit et fin_ledger_debit',
        rapport: 'docs/lot13c1-rapport.md',
    },
    // ── Lot « Légal B » (durées de conservation : données personnelles des paiements de plus de 10 ans) ──
    {
        fichier: '20270116000004_llegalb_conservation.sql',
        fonction: 'public.retention_money_anonymize',
        table: 'payments',
        raison: 'numéro du payeur effacé (payer_phone mis à NULL) 10 ans après l’événement, la réservation ou la commande ; aucun montant ni statut touché',
        rapport: 'docs/legal-b-rapport.md',
    },
    {
        fichier: '20270116000004_llegalb_conservation.sql',
        fonction: 'public.retention_money_anonymize',
        table: 'cashouts',
        raison: 'numéro, prénom et nom du bénéficiaire d’un versement effacés après 10 ans ; aucun montant ni statut touché',
        rapport: 'docs/legal-b-rapport.md',
    },
    {
        fichier: '20270116000004_llegalb_conservation.sql',
        fonction: 'public.retention_money_anonymize',
        table: 'withdrawals',
        raison: 'numéro du retrait effacé après 10 ans ; aucun montant ni statut touché',
        rapport: 'docs/legal-b-rapport.md',
    },
];

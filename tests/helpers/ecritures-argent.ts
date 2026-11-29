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
 */
import type { MONEY_TABLES } from './sql-fonctions';

export type EcritureArgent = {
    fichier: string;
    fonction: string;
    table: (typeof MONEY_TABLES)[number];
    raison: string;
};

export const ECRITURES_ARGENT: readonly EcritureArgent[] = [
    // ── Lot 13c-1 (parrainage des prestataires) ──
    {
        fichier: '20270110000003_l13c1_commissions.sql',
        fonction: 'public.calculate_referral_commissions',
        table: 'referral_commissions',
        raison: 'recopie du calcul (20261130000005_l12a_paiement.sql:429-534) : commissions N1 et N2 du côté de l’acheteur (lignes d’origine) et, nouveau, du côté de la prestataire qui vend (side SELLER), dans un budget commun égal au revenu net du paiement ; grand livre par fin_ledger_credit',
    },
    {
        fichier: '20270110000003_l13c1_commissions.sql',
        fonction: 'public.fin_referral_on_refund',
        table: 'referral_commissions',
        raison: 'recopie du remboursement (20261106000004_lot8_commissions.sql:123-192) : annulation (UPDATE), remplacement au prorata et régularisation (INSERT) des commissions des deux côtés, dans l’ordre de priorité, le côté recopié sur chaque nouvelle ligne ; grand livre par fin_ledger_credit et fin_ledger_debit',
    },
    // ── Lot 13c-1, correctifs de la contre-vérification (T1) ──
    {
        fichier: '20270111000001_l13c1cv_correctifs.sql',
        fonction: 'public.calculate_referral_commissions',
        table: 'referral_commissions',
        raison: 'recopie du calcul (20270110000003_l13c1_commissions.sql:44-234), mêmes quatre INSERT ; ajout seulement : aucune commission côté vendeur quand le parrain et la propriétaire de la fiche sont liés par un numéro (T1 de docs/audit-lot13c1.md)',
    },
];

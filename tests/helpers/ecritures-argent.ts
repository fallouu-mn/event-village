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

export const ECRITURES_ARGENT: readonly EcritureArgent[] = [];

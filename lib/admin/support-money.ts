/**
 * Lot 13g-1 (décision 6) — présentation des outils de support : masquage conditionnel et exports CSV.
 * Pur (sans next/server) : lu par les routes admin et testable seul.
 */
import { maskPhone } from '@/lib/payments/payer-phone';
import { shortName } from '@/lib/finance/admin-lists';

export interface SupportPerson {
    first_name?: string | null;
    last_name?: string | null;
    phone?: string | null;
}

/**
 * Nom et téléphone tels que le support peut les voir :
 * complet seulement avec users.read, sinon prénom + initiale et numéro masqué (77*****67).
 */
export function supportPersonDisplay(person: SupportPerson | null | undefined, canReadUsers: boolean): { name: string; phone: string } {
    if (!person) return { name: 'Compte supprimé ou inconnu', phone: '***' };
    if (canReadUsers) {
        const full = [person.first_name, person.last_name].filter(Boolean).join(' ').trim();
        return { name: full || 'Non renseigné', phone: person.phone ?? '***' };
    }
    return { name: shortName(person.first_name, person.last_name) ?? 'Non renseigné', phone: maskPhone(person.phone) };
}

function csvCell(value: unknown): string {
    const s = value === null || value === undefined ? '' : String(value);
    return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function buildCsv(header: string[], rows: unknown[][]): string {
    const lines = [header, ...rows].map((cols) => cols.map(csvCell).join(';'));
    return `\uFEFF${lines.join('\n')}\n`;
}

export interface WithdrawalExportRow {
    createdAt: string;
    accountKind: string;
    ownerName: string;
    ownerPhone: string;
    grossAmount: number;
    feeAmount: number;
    netAmount: number;
    status: string;
}

/** Export des retraits (mêmes lignes que l'écran, déjà masquées selon les droits). */
export function withdrawalsCsv(rows: WithdrawalExportRow[]): string {
    return buildCsv(
        ['Date', 'Compte', 'Bénéficiaire', 'Téléphone', 'Montant brut (F CFA)', 'Frais (F CFA)', 'Net versé (F CFA)', 'Statut'],
        rows.map((r) => [r.createdAt, r.accountKind, r.ownerName, r.ownerPhone, r.grossAmount, r.feeAmount, r.netAmount, r.status]),
    );
}

export interface CommissionExportRow {
    createdAt: string;
    sponsorName: string;
    referredName: string;
    generation: string;
    type: string;
    amount: number;
    status: string;
}

/** Export des commissions de parrainage (mêmes lignes que l'écran). */
export function commissionsCsv(rows: CommissionExportRow[]): string {
    return buildCsv(
        ['Date', 'Parrain', 'Filleul', 'Génération', 'Type', 'Montant (F CFA)', 'Statut'],
        rows.map((r) => [r.createdAt, r.sponsorName, r.referredName, r.generation, r.type, r.amount, r.status]),
    );
}

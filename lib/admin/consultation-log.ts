import { createHash } from 'node:crypto';
import { maskPhone, normalizePayerPhone } from '@/lib/payments/payer-phone';
import { getServiceRoleClient } from '@/lib/supabase/server';

export type ConsultationKind = 'INVITES' | 'EQUIPE' | 'ABSENTS';

/**
 * Lot « Droits admin — A » (M6) — l'administration consulte les invités, l'équipe ou les absents d'un partenaire : une ligne
 * PARTNER_DATA_VIEWED au journal (une par personne, par liste et par 10 minutes : les écrans se relisent seuls). La base ignore
 * un acteur qui n'est pas administrateur. Écrite AVANT de servir la liste : sans journal, pas de liste.
 */
export async function logAdminConsultation(actorId: string, kind: ConsultationKind, object: { type: 'events' | 'partners'; id: string }): Promise<void> {
    const { data, error } = await getServiceRoleClient().rpc('admin_consultation_log', {
        p: { actor_id: actorId, kind, object_type: object.type, object_id: object.id },
    });
    if (error || (data as { ok?: boolean } | null)?.ok !== true) {
        throw new Error(`admin_consultation_log : ${error?.message ?? JSON.stringify(data)}`);
    }
}

/**
 * Lot B2 « Traces des consultations sensibles » — listes de clients, de partenaires, de commandes, de services et de paiements
 * ouvertes par l'administration, super-administrateur compris : code de la liste (metadata.list) et objet du journal.
 */
export const ADMIN_LISTS = {
    USERS: 'users',
    PARTNERS: 'partners',
    ORDERS: 'orders',
    HALLS_CATALOG: 'halls',
    TABLES_CATALOG: 'restaurant_tables',
    HALLS_REVIEW: 'halls',
    VENUES_REVIEW: 'venues',
    PAYMENTS: 'payments',
    RECONCILIATION: 'payments',
    CASHOUTS_TO_RESUME: 'cashouts',
    REFUNDS_TO_PAY: 'refunds',
    OWED: 'finance_ledger',
    DEBTS: 'finance_debts',
    WITHDRAWALS: 'withdrawals',
    COMMISSIONS: 'referral_commissions',
} as const;
export type AdminList = keyof typeof ADMIN_LISTS;

/** Fiches précises : action au journal et objet ouvert. */
const RECORD_ACTIONS = { CLIENT: 'CLIENT_RECORD_VIEWED', PARTNER: 'PARTNER_RECORD_VIEWED' } as const;
export type AdminRecordKind = keyof typeof RECORD_ACTIONS;

/** Administrateur vérifié par verifyAdminAuth. */
export interface ConsultationActor {
    id: string;
    roles: readonly string[];
}

const SLOT_MS = 10 * 60_000;

/**
 * Identifiant de la ligne, tiré de la personne, de ce qu'elle ouvre et de la tranche de 10 minutes : deux lectures en même
 * temps visent la même ligne, la base n'en garde qu'une (clé primaire), sans verrou ni fonction nouvelle.
 */
export function consultationLineId(actorId: string, subject: string, at: Date): string {
    const slot = Math.floor(at.getTime() / SLOT_MS);
    const h = createHash('sha256').update(`consultation|${actorId}|${subject}|${slot}`).digest('hex');
    // UUID version 8 (contenu libre), variante RFC 9562
    return `${h.slice(0, 8)}-${h.slice(8, 12)}-8${h.slice(13, 16)}-a${h.slice(17, 20)}-${h.slice(20, 32)}`;
}

/**
 * Recherche tapée, sans donnée personnelle au journal : numéro masqué, sinon la première lettre de chaque mot (« A… N… »).
 * Le journal d'un compte supprimé ne doit pas garder son nom dans la recherche d'un administrateur.
 */
export function maskSearch(raw: string | null | undefined): string | null {
    const text = (raw ?? '').trim().slice(0, 80);
    if (!text) return null;
    const phone = normalizePayerPhone(text);
    if (phone) return maskPhone(phone);
    if (/^[+\d\s().-]+$/.test(text)) return `numéro partiel (${text.replace(/\D/g, '').length} chiffres)`;
    return text.split(/\s+/).map((w) => `${Array.from(w)[0]}…`).join(' ');
}

/** Filtres posés seulement : ni valeur vide, ni « tous ». */
function appliedFilters(filters: Record<string, string | number | null | undefined>): Record<string, string | number> {
    const out: Record<string, string | number> = {};
    for (const [key, value] of Object.entries(filters)) {
        if (value === null || value === undefined || value === '' || value === 'ALL' || value === 'TOUTES') continue;
        out[key] = typeof value === 'string' ? value.slice(0, 80) : value;
    }
    return out;
}

async function writeOnce(actor: ConsultationActor, subject: string, line: { action: string; object_type: string; object_id: string | null; metadata: Record<string, unknown> }): Promise<void> {
    const { error } = await getServiceRoleClient().from('audit_logs').upsert({
        id: consultationLineId(actor.id, subject, new Date()),
        user_id: actor.id,
        user_role: actor.roles.includes('SUPERADMIN') ? 'SUPERADMIN' : 'ADMIN',
        ...line,
    }, { onConflict: 'id', ignoreDuplicates: true });
    if (error) throw new Error(`Journal ${line.action} non écrit : ${error.code ?? ''} ${error.message}`);
}

/**
 * Lot B2 (décision 2) — ouverture d'une liste : ADMIN_LIST_VIEWED, avec l'auteur, la liste, les filtres et le nombre de résultats
 * de la première lecture de la tranche ; une ligne par personne, par liste et par tranche de 10 minutes. À appeler AVANT de
 * servir la liste : sans journal, pas de liste. `search` est masqué ici ; aucun autre filtre ne doit porter un nom ou un numéro.
 */
export async function logAdminList(actor: ConsultationActor, list: AdminList, opts: {
    results: number;
    search?: string | null;
    filters?: Record<string, string | number | null | undefined>;
}): Promise<void> {
    await writeOnce(actor, `LIST:${list}`, {
        action: 'ADMIN_LIST_VIEWED',
        object_type: ADMIN_LISTS[list],
        object_id: null,
        metadata: { list, filters: appliedFilters({ ...opts.filters, search: maskSearch(opts.search) }), results: opts.results },
    });
}

/**
 * Lot B2 (décision 3) — fiche d'un client ou d'un partenaire précis : CLIENT_RECORD_VIEWED ou PARTNER_RECORD_VIEWED sur l'objet
 * ouvert ; `via` dit par quel écran. Une ligne par personne, par fiche, par écran
 * et par tranche de 10 minutes, écrite AVANT de servir.
 */
export async function logAdminRecord(actor: ConsultationActor, kind: AdminRecordKind, object: { type: 'users' | 'partners' | 'orders' | 'notification_outbox'; id: string }, via: string): Promise<void> {
    await writeOnce(actor, `RECORD:${object.type}:${object.id}:${via}`, {
        action: RECORD_ACTIONS[kind],
        object_type: object.type,
        object_id: object.id,
        metadata: { via },
    });
}

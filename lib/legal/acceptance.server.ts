/**
 * Lot « Légal A » (G2, G3 ; décisions Q7 et Q8 du 29/11) — acceptations enregistrées, côté serveur.
 *
 *  - Inscription : « J'accepte les conditions générales » et « J'ai 18 ans ou plus » (recordSignupAcceptance) ;
 *  - Paiement (requirePaymentAcceptance, AVANT de créer le paiement, puis linkAcceptanceToPayment avec le paiement
 *    créé) : version en vigueur des conditions, acceptée une fois par version (le corps porte `legal.conditionsVersion`
 *    tant que le compte ne l'a pas acceptée) ; billets et tables d'un événement : accord exprès
 *    `legal.noWithdrawal === true` (« Je comprends qu'il n'y a pas de droit de rétractation ») à CHAQUE paiement ;
 *  - Salle : « J'ai lu les conditions d'annulation » (recordHallTermsRead).
 * La base garde la règle (legal_acceptance_record) ; ici, seulement la lecture du corps et la traduction des refus.
 */
import { NextResponse } from 'next/server';
import { rpcWithRetry } from '@/lib/payments/rpc';

export type AcceptanceTarget = 'TICKET' | 'EVENT_TABLE' | 'HALL_RESERVATION' | 'TABLE_RESERVATION' | 'ORDER' | 'SUBSCRIPTION' | 'PROMOTION';

/** Champ `legal` d'un corps de paiement. */
export interface PaymentLegalInput {
    conditionsVersion: string | null;
    noWithdrawal: boolean;
}

export function readPaymentLegal(body: unknown): PaymentLegalInput {
    const legal = (body && typeof body === 'object' ? (body as { legal?: unknown }).legal : null) as { conditionsVersion?: unknown; noWithdrawal?: unknown } | null;
    const version = typeof legal?.conditionsVersion === 'string' && /^[0-9]{1,3}\.[0-9]{1,3}$/.test(legal.conditionsVersion) ? legal.conditionsVersion : null;
    return { conditionsVersion: version, noWithdrawal: legal?.noWithdrawal === true };
}

type RecordReply = { ok: boolean; id?: string; version?: string; code?: string; message?: string; current_version?: string };

const REFUSAL_STATUS: Record<string, number> = {
    VERSION_OUTDATED: 409, TERMS_REQUIRED: 409, NO_WITHDRAWAL_REQUIRED: 400, AGE_REQUIRED: 400,
    CANCELLATION_TERMS_REQUIRED: 400, TARGET_REQUIRED: 400, USER_NOT_FOUND: 403, UNKNOWN_CHANNEL: 400,
};

function refusal(reply: RecordReply): NextResponse {
    return NextResponse.json(
        { success: false, error: reply.message ?? 'Acceptez les conditions générales pour continuer.', code: reply.code ?? 'TERMS_REQUIRED', current_version: reply.current_version },
        { status: REFUSAL_STATUS[reply.code ?? ''] ?? 400 },
    );
}

async function record(p: Record<string, unknown>): Promise<RecordReply> {
    const { data, error } = await rpcWithRetry<RecordReply>('legal_acceptance_record', { p });
    if (error || !data) throw new Error(`acceptation non enregistrée : ${error?.message ?? 'réponse vide'}`);
    return data;
}

/**
 * Avant tout paiement. Renvoie l'identifiant de l'acceptation enregistrée, ou la réponse de refus à renvoyer telle quelle
 * (409 : version à accepter ou nouvelle version parue ; 400 : accord exprès manquant). Panne : erreur levée (la route
 * répond 500, rien n'est encaissé).
 */
export async function requirePaymentAcceptance(params: {
    userId: string; body: unknown; target: AcceptanceTarget; targetId: string | null;
}): Promise<{ ok: true; acceptanceId: string } | { ok: false; response: NextResponse }> {
    const legal = readPaymentLegal(params.body);
    const reply = await record({
        user_id: params.userId, channel: 'PAIEMENT', version: legal.conditionsVersion, target_type: params.target,
        target_id: params.targetId, no_withdrawal: legal.noWithdrawal,
    });
    if (!reply.ok || !reply.id) return { ok: false, response: refusal(reply) };
    return { ok: true, acceptanceId: reply.id };
}

/** Rattache le paiement créé (réponse d'un service de paiement : `payment_id`) à l'acceptation. Jamais bloquant. */
export async function linkAcceptanceToPayment(acceptanceId: string, userId: string, outcomeBody: unknown): Promise<void> {
    const paymentId = outcomeBody && typeof outcomeBody === 'object' ? (outcomeBody as { payment_id?: unknown }).payment_id : null;
    if (typeof paymentId !== 'string') return;
    const { error } = await rpcWithRetry<boolean>('legal_acceptance_link_payment', { p_acceptance: acceptanceId, p_user: userId, p_payment: paymentId });
    if (error) console.error('[legal] paiement non rattaché à son acceptation :', error.message);
}

/** Inscription (client ou partenaire) : acceptation de la version montrée par l'écran et confirmation des 18 ans. */
export async function recordSignupAcceptance(params: {
    userId: string; channel: 'INSCRIPTION' | 'INSCRIPTION_PARTENAIRE'; version: string | null; adult: boolean;
}): Promise<RecordReply> {
    return record({ user_id: params.userId, channel: params.channel, version: params.version, age_confirmed: params.adult });
}

/** Salle (G3) : lecture des conditions d'annulation, gardée avec la réservation. */
export async function recordHallTermsRead(userId: string, reservationId: string): Promise<RecordReply> {
    return record({ user_id: userId, channel: 'RESERVATION_SALLE', target_type: 'HALL_RESERVATION', target_id: reservationId, cancellation_terms_read: true });
}

import { NextRequest, NextResponse } from 'next/server';
import { requireActiveSession, requireVerifiedPhone } from '@/lib/auth/session';
import { startTicketCheckout } from '@/lib/payments/checkout.service';
import { linkAcceptanceToPayment, requirePaymentAcceptance } from '@/lib/legal/acceptance.server';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const dynamic = 'force-dynamic';

/**
 * POST /api/checkout — achat de billets (panier multi-catégories, payants et gratuits).
 * Lot 2 : en-tête Idempotency-Key obligatoire ; corps { eventId, items:[{categoryId, quantity}],
 * operator: 'WAVE' | 'ORANGE_MONEY', payerPhone } (opérateur et téléphone exigés dès qu'il y a
 * un montant à payer). Les URL de retour fournies par le client ne sont plus acceptées : le suivi
 * se fait sur /paiement/[id] (status_page_url de la réponse).
 * Lot « Légal A » (G2, Q8) : corps `legal` { conditionsVersion, noWithdrawal } — version en vigueur des conditions acceptée
 * (une fois par version) et accord exprès sur l'absence de rétractation, enregistrés AVANT le paiement (409 ou 400 sinon),
 * dès qu'un opérateur est donné ; panier gratuit sans opérateur : billets émis sans paiement, rien de plus à accepter.
 */
export async function POST(req: NextRequest) {
    const session = await requireActiveSession(req);
    if (session.response) return session.response;
    // Lot 9 quater (A2 : AUD-03, G-36) : numéro prouvé par un code SMS exigé avant toute action qui donne quelque chose
    const unverified = requireVerifiedPhone(session.user);
    if (unverified) return unverified;
    let body: unknown;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ error: 'Demande illisible. Rechargez la page, puis réessayez.', code: 'INVALID_CHECKOUT' }, { status: 400 });
    }
    try {
        const eventId = body && typeof body === 'object' ? (body as { eventId?: unknown }).eventId : null;
        // Sans opérateur, aucun paiement ne peut être créé : panier gratuit (billets émis sans paiement, rien à accepter
        // de plus que les conditions de l'inscription) ou refus OPERATOR_REQUIRED du service. Avec un opérateur : acceptation
        // exigée avant tout (un panier gratuit envoyé avec un opérateur la demande aussi, sans effet sur l'argent).
        const operator = body && typeof body === 'object' ? (body as { operator?: unknown }).operator : null;
        let acceptanceId: string | null = null;
        if (operator !== undefined && operator !== null && operator !== '') {
            const acceptance = await requirePaymentAcceptance({
                userId: session.user.id, body, target: 'TICKET', targetId: typeof eventId === 'string' && UUID_RE.test(eventId) ? eventId : null,
            });
            if (!acceptance.ok) return acceptance.response;
            acceptanceId = acceptance.acceptanceId;
        }
        const outcome = await startTicketCheckout({ userId: session.user.id, body, idempotencyKey: req.headers.get('idempotency-key') });
        if (acceptanceId) await linkAcceptanceToPayment(acceptanceId, session.user.id, outcome.body);
        return NextResponse.json(outcome.body, { status: outcome.status });
    } catch (err) {
        console.error('[API /api/checkout] erreur interne :', err instanceof Error ? err.message : String(err));
        return NextResponse.json({ error: 'Erreur interne lors de l’achat.' }, { status: 500 });
    }
}

import { NextRequest, NextResponse } from 'next/server';
import { apiFailure, PublicError } from '@/lib/api/public-error';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { REFUND_MOTIVE_REQUIRED_TEXT, refundReason } from '@/lib/admin/refund-motives';
import { fcfa } from '@/lib/halls/booking';
import { CashoutService } from '@/lib/payments/cashout.service';

export const dynamic = 'force-dynamic';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Refus de ticket_refund_request : statut HTTP ; le texte vient de la base, sauf celui qui nomme un statut technique. */
const REFUSALS: Readonly<Record<string, number>> = {
    REFUND_MOTIVE_REQUIRED: 400,
    TICKET_NOT_FOUND: 404,
    TICKET_NOT_REFUNDABLE: 409,
    PAYMENT_NOT_REFUNDABLE: 409,
    ALREADY_REFUNDED: 409,
    REFUND_CLOSED_AFTER_EVENT: 403,
    FORBIDDEN: 403,
    ACCOUNT_NOT_ACTIVE: 403,
};

/**
 * POST /api/admin/tickets/[id]/refund { motive, comment } — lot « Droits admin — A » (Q3) : Event Village rembourse un billet,
 * sur demande du client ou en modération. Droit refunds.manage (revérifié par la base), raison choisie dans une liste fermée et
 * commentaire obligatoire. Même opération que chez l'organisatrice (ticket_refund_request, puis envoi) ; la base écrit le
 * journal et prévient l'organisatrice que l'administration a remboursé, avec la raison (TICKET_REFUNDED_BY_ADMIN).
 */
export async function POST(req: NextRequest, context: { params: Promise<{ id: string }> }) {
    const auth = await verifyAdminAuth(req, { requiredPermission: 'refunds.manage' });
    if (!auth.authorized) return auth.errorResponse!;
    try {
        const { id } = await context.params;
        if (!UUID_RE.test(id)) throw new PublicError('Billet introuvable.', 'TICKET_NOT_FOUND', 404);
        let body: { motive?: unknown; comment?: unknown } | null;
        try {
            body = await req.json();
        } catch {
            throw new PublicError('Demande illisible. Rechargez la page, puis réessayez.', 'INVALID_BODY', 400);
        }
        const reason = refundReason(body?.motive, body?.comment);
        if (!reason) throw new PublicError(REFUND_MOTIVE_REQUIRED_TEXT, 'REFUND_MOTIVE_REQUIRED', 400);

        const result = await CashoutService.requestTicketRefund({ ticketId: id, actorId: auth.user!.id, reason });
        if (!result.ok) {
            const code = result.code ?? '';
            const message = code === 'TICKET_NOT_REFUNDABLE' ? 'Ce billet ne peut plus être remboursé.' : (result.message || 'Remboursement impossible.');
            throw new PublicError(message, code, REFUSALS[code] ?? 400);
        }
        let cashoutStatus: string | null = result.cashout?.status ?? null;
        if (result.cashout && result.cashout.status === 'A_ENVOYER' && !result.cashout.blocked_reason) {
            cashoutStatus = (await CashoutService.send(result.cashout.id)).status;
        }
        return NextResponse.json({
            ok: true, mode: result.mode, already: result.already ?? false, amount: result.amount ?? 0,
            cashout_status: cashoutStatus,
            message: result.already
                ? 'Ce billet était déjà en cours de remboursement.'
                : result.mode === 'CASHOUT'
                    ? `Remboursement de ${fcfa(result.amount ?? 0)} lancé. L’organisatrice est prévenue.`
                    : result.mode === 'ORGANISATEUR'
                        ? `Billet annulé : ${fcfa(result.amount ?? 0)} payés en espèces sont à rendre par l’organisatrice, qui est prévenue.`
                        : 'Billet annulé : rien n’était à rembourser. L’organisatrice est prévenue.',
        }, { headers: { 'Cache-Control': 'no-store' } });
    } catch (err) {
        return apiFailure('POST /api/admin/tickets/[id]/refund', err, { message: 'Remboursement momentanément indisponible.', code: 'TICKET_REFUND_UNAVAILABLE' });
    }
}

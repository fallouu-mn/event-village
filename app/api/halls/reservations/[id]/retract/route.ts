import { NextRequest, NextResponse } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { requireActiveSession } from '@/lib/auth/session';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { bookingStateLabel, fcfa, refusalStatus } from '@/lib/halls/booking';
import { sendHallRefunds } from '@/lib/halls/refunds';

export const dynamic = 'force-dynamic';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Lot « Légal A » (décision Q8 du 29/11) — droit de rétractation d'une réservation de salle : 7 jours ouvrables après la
 * réservation, remboursement total (frais compris), tant que le début est à plus de 7 jours ouvrables (échéance posée en
 * base à la création : hall_reservations.retract_until).
 *  - GET : { open, until, refund } (hall_retract_window ; refund = tout ce qui a été payé) ;
 *  - POST : rétractation (hall_reservation_retract → hall_cancel_apply à 100 %), puis envoi des remboursements, comme
 *    l'annulation. L'annulation ordinaire (…/cancel, règle de la salle) ne change pas.
 * Toujours la réservation du compte de la session (sinon « Réservation introuvable »).
 */
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const session = await requireActiveSession(req, { allowStatuses: ['ACTIF', 'EN_ATTENTE'] });
    if (session.response) return session.response;
    const { id } = await params;
    if (!UUID.test(id)) return NextResponse.json({ error: 'Réservation introuvable.', code: 'RESERVATION_NOT_FOUND' }, { status: 404 });
    const { data, error } = await getServiceRoleClient().rpc('hall_retract_window', { p_reservation: id, p_user: session.user.id });
    if (error) {
        console.error('[GET /api/halls/reservations/[id]/retract]', error.message);
        return NextResponse.json({ error: 'Délai de rétractation momentanément illisible.', code: 'HALL_RETRACT_UNAVAILABLE' }, { status: 503 });
    }
    const w = (data ?? {}) as { open?: boolean; until?: string | null; refund?: number };
    return NextResponse.json({ open: w.open === true, until: w.until ?? null, refund: Number(w.refund ?? 0) }, { headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await requireActiveSession(req, { allowStatuses: ['ACTIF', 'EN_ATTENTE'] });
        if (session.response) return session.response;
        const { id } = await params;
        if (!UUID.test(id)) return NextResponse.json({ error: 'Réservation introuvable.', code: 'RESERVATION_NOT_FOUND' }, { status: 404 });
        const { data, error } = await getServiceRoleClient().rpc('hall_reservation_retract', { p: { reservation_id: id, actor_id: session.user.id } });
        if (error) throw new Error(`hall_reservation_retract : ${error.message}`);
        const r = data as Record<string, unknown>;
        if (r?.ok !== true) {
            return NextResponse.json({ error: r?.message ?? 'Rétractation impossible.', code: r?.code }, { status: r?.code === 'RETRACT_CLOSED' ? 409 : refusalStatus(r?.code) });
        }
        await sendHallRefunds(r.cashout_ids);
        const refund = Number(r.refund_amount);
        return NextResponse.json({
            success: true,
            message: refund > 0
                ? `Rétractation enregistrée. Vous êtes remboursé de ${fcfa(refund)}, frais compris, sur votre compte de paiement, au plus tard sous 15 jours.`
                : 'Rétractation enregistrée. Vous n’aviez encore rien payé : la date est libérée.',
            reservation: { id, state: bookingStateLabel(r.booking_state), refundAmount: refund },
        });
    } catch (err: unknown) {
        return apiFailure('POST /api/halls/reservations/[id]/retract', err, { message: 'Rétractation impossible pour le moment. Réessayez.', code: 'HALL_RETRACT_FAILED' });
    }
}

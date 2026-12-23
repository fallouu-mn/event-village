import { NextRequest, NextResponse } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { REFUND_MOTIVE_REQUIRED_TEXT, refundReason } from '@/lib/admin/refund-motives';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { bookingStateLabel, fcfa, refusalStatus } from '@/lib/halls/booking';
import { sendHallRefunds } from '@/lib/halls/refunds';

export const dynamic = 'force-dynamic';

/**
 * POST /api/admin/halls/reservations/[id]/cancel { motive, comment } — Event Village annule une réservation de salle.
 * Lot 10a (décision du client) : remboursement total, toujours ; droit refunds.manage (ou Superadmin), vérifié par la
 * route puis par hall_reservation_cancel en base ; motif obligatoire, envoyé au client et à la salle ; journal.
 * Lot « Droits admin — A » (Q3) : raison choisie dans une liste fermée (demande du client ou modération) et commentaire ; la
 * base refuse aussi tout autre motif (REFUND_MOTIVE_REQUIRED).
 */
export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const auth = await verifyAdminAuth(req, { requiredPermission: 'refunds.manage' });
    if (!auth.authorized) return auth.errorResponse!;
    try {
        const { id } = await params;
        let body: { motive?: unknown; comment?: unknown } | null = null;
        try {
            body = await req.json();
        } catch {
            return NextResponse.json({ error: REFUND_MOTIVE_REQUIRED_TEXT, code: 'REFUND_MOTIVE_REQUIRED' }, { status: 400 });
        }
        const reason = refundReason(body?.motive, body?.comment);
        if (!reason) return NextResponse.json({ error: REFUND_MOTIVE_REQUIRED_TEXT, code: 'REFUND_MOTIVE_REQUIRED' }, { status: 400 });
        const { data, error } = await getServiceRoleClient().rpc('hall_reservation_cancel', {
            p: { reservation_id: id, actor_id: auth.user!.id, origin: 'EVENT_VILLAGE', reason },
        });
        if (error) throw new Error(`hall_reservation_cancel : ${error.message}`);
        const r = data as Record<string, unknown>;
        if (r?.ok !== true) {
            return NextResponse.json({ error: r?.message ?? 'Annulation impossible.', code: r?.code }, { status: refusalStatus(r?.code) });
        }
        await sendHallRefunds(r.cashout_ids);
        return NextResponse.json({
            success: true,
            message: Number(r.refund_amount) > 0 ? `Réservation annulée. Le client est remboursé de ${fcfa(r.refund_amount)}.` : 'Réservation annulée.',
            reservation: { id, state: bookingStateLabel(r.booking_state) },
        });
    } catch (err: unknown) {
        return apiFailure('POST /api/admin/halls/reservations/[id]/cancel', err, { message: 'Annulation impossible pour le moment. Réessayez.', code: 'HALL_CANCEL_FAILED' });
    }
}

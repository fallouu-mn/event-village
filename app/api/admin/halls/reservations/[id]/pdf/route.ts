import { NextRequest } from 'next/server';
import { apiFailure, PublicError } from '@/lib/api/public-error';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { openClientDocument } from '@/lib/admin/document-open';
import { hallVoucherSource } from '@/lib/halls/queries';
import { hallVoucherResponse } from '@/lib/halls/voucher-response';

export const dynamic = 'force-dynamic';

/**
 * POST /api/admin/halls/reservations/[id]/pdf { reason } — justificatif d'une réservation de salle, ouvert par l'administration pour aider son
 * client (lot « Droits admin — A », C6). Droit payments.read, motif obligatoire, ouverture journalisée avant la préparation du
 * document (400 REASON_REQUIRED, 403, 404). La route du client reste réservée à son titulaire.
 */
export async function POST(req: NextRequest, context: { params: Promise<{ id: string }> }) {
    const auth = await verifyAdminAuth(req, { requiredPermission: 'payments.read' });
    if (!auth.authorized) return auth.errorResponse!;
    try {
        const { id } = await context.params;
        await openClientDocument(req, auth.user!.id, 'SALLE', id);
        const source = await hallVoucherSource(auth.user!.id, true, id);
        if (!source) throw new PublicError('Document introuvable.', 'NOT_FOUND', 404);
        return hallVoucherResponse(source);
    } catch (err: unknown) {
        return apiFailure('POST /api/admin/halls/reservations/[id]/pdf', err, {
            message: 'Justificatif momentanément indisponible : réessayez dans un instant.', code: 'HALL_VOUCHER_UNAVAILABLE', status: 503,
        });
    }
}

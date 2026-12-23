import { NextRequest } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { openClientDocument } from '@/lib/admin/document-open';
import { ticketPdfResponse } from '@/lib/tickets/ticket-pdf-response';

export const dynamic = 'force-dynamic';

/**
 * POST /api/admin/tickets/[id]/pdf { reason } — PDF d'un billet, ouvert par l'administration pour aider son
 * client (lot « Droits admin — A », C6). Droit payments.read, motif obligatoire, ouverture journalisée avant la préparation du
 * document (400 REASON_REQUIRED, 403, 404). La route du client reste réservée à son titulaire.
 */
export async function POST(req: NextRequest, context: { params: Promise<{ id: string }> }) {
    const auth = await verifyAdminAuth(req, { requiredPermission: 'payments.read' });
    if (!auth.authorized) return auth.errorResponse!;
    try {
        const { id } = await context.params;
        await openClientDocument(req, auth.user!.id, 'BILLET', id);
        return await ticketPdfResponse(id, null);
    } catch (err: unknown) {
        return apiFailure('POST /api/admin/tickets/[id]/pdf', err, {
            message: 'Billet momentanément indisponible : réessayez dans un instant.', code: 'TICKET_PDF_UNAVAILABLE', status: 503,
        });
    }
}

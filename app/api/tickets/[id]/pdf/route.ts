import { NextRequest } from 'next/server';
import { apiFailure, PublicError } from '@/lib/api/public-error';
import { requireActiveSession } from '@/lib/auth/session';
import { ticketPdfResponse } from '@/lib/tickets/ticket-pdf-response';

export const dynamic = 'force-dynamic';

const UNAVAILABLE_MESSAGE = 'Billet momentanément indisponible : réessayez dans un instant.';

/**
 * GET /api/tickets/[id]/pdf
 * Génère et télécharge le PDF officiel d'un billet valide.
 *
 * Règles de sécurité strictes :
 * 1. Authentification obligatoire (401 si anonyme).
 * 2. Vérification d'appartenance : seul le titulaire actuel du billet télécharge (403 si tiers, administration comprise ; lot
 *    « Droits admin — A », C6 : l'aide passe par POST /api/admin/tickets/[id]/pdf, avec droit, motif et journal).
 * 3. Rejet si le billet est ANNULE, REMBOURSE, en cours de remboursement ou inexistant (404 / 400).
 * 4. Lot 4 : aucun QR code dans le document (ni qr_code statique, ni secret) ; numéro du billet et
 *    mention « Entrée sans téléphone : présentez une pièce d'identité au contrôle ».
 * 5. Lot 9 bis (R69, B67, contrat 4.3) : aucune valeur inventée. Chaque lecture contrôle son erreur ; l'événement
 *    ou la catégorie illisible ou absent → 503 TICKET_PDF_UNAVAILABLE (journalisé) ; organisateur absent → ligne
 *    omise ; nom du titulaire absent → son numéro seul ; date et heure de l'événement par lib/format (Dakar).
 */
export async function GET(
    req: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    const activeSession = await requireActiveSession(req);
    if (activeSession.response) return activeSession.response;
    const user = activeSession.user;

    const resolvedParams = await context.params;
    const ticketId = resolvedParams?.id;
    try {
        if (!ticketId) throw new PublicError('Identifiant de billet manquant.', 'TICKET_ID_REQUIRED', 400);

        return await ticketPdfResponse(ticketId, user.id);
    } catch (err: unknown) {
        return apiFailure(`GET /api/tickets/${ticketId ?? ''}/pdf`, err, {
            message: UNAVAILABLE_MESSAGE,
            code: 'TICKET_PDF_UNAVAILABLE',
            status: 503,
        });
    }
}

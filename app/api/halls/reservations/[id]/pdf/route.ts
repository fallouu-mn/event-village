import { NextRequest } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { requireActiveSession } from '@/lib/auth/session';
import { hallVoucherSource } from '@/lib/halls/queries';
import { notFound } from '@/lib/halls/route-helpers';
import { hallVoucherResponse } from '@/lib/halls/voucher-response';

export const dynamic = 'force-dynamic';

/**
 * GET /api/halls/reservations/[id]/pdf — lot « salles/justificatif » : justificatif de réservation de salle en PDF.
 *  - Session obligatoire (401 sans session), mêmes statuts de compte que le détail de la réservation.
 *  - Seul le client de la réservation le reçoit (lot « Droits admin — A », C6 : l'aide passe par
 *    POST /api/admin/halls/reservations/[id]/pdf, avec droit, motif et journal). Réservation d'un autre compte ou inconnue :
 *    404 « Réservation introuvable », sans indice (même règle que GET /api/halls/reservations/[id]).
 *  - Lecture seule : aucune écriture en base, aucun montant calculé (lib/halls/voucher-pdf.ts met en forme).
 *  - Aucun code d'accès dans le document ; réservation annulée ou non payée à temps : le document le dit en tête.
 */
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await requireActiveSession(req, { allowStatuses: ['ACTIF', 'EN_ATTENTE'] });
        if (session.response) return session.response;
        const { id } = await params;
        const source = await hallVoucherSource(session.user.id, false, id);
        if (!source) return notFound('Réservation introuvable.', 'RESERVATION_NOT_FOUND');
        return hallVoucherResponse(source);
    } catch (err: unknown) {
        return apiFailure('GET /api/halls/reservations/[id]/pdf', err, {
            message: 'Justificatif momentanément indisponible : réessayez dans un instant.',
            code: 'HALL_VOUCHER_UNAVAILABLE',
            status: 503,
        });
    }
}

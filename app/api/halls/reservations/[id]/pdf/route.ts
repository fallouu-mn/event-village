import { NextRequest, NextResponse } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { requireActiveSession, serverIsAdmin } from '@/lib/auth/session';
import { hallVoucherSource } from '@/lib/halls/queries';
import { notFound } from '@/lib/halls/route-helpers';
import { buildHallVoucherPdf, hallVoucherContent, hallVoucherFilename } from '@/lib/halls/voucher-pdf';
import { supportEmail } from '@/lib/support';

export const dynamic = 'force-dynamic';

/**
 * GET /api/halls/reservations/[id]/pdf — lot « salles/justificatif » : justificatif de réservation de salle en PDF.
 *  - Session obligatoire (401 sans session), mêmes statuts de compte que le détail de la réservation.
 *  - Seul le client de la réservation, ou un administrateur, le reçoit. Réservation d'un autre compte ou inconnue :
 *    404 « Réservation introuvable », sans indice (même règle que GET /api/halls/reservations/[id]).
 *  - Lecture seule : aucune écriture en base, aucun montant calculé (lib/halls/voucher-pdf.ts met en forme).
 *  - Aucun code d'accès dans le document ; réservation annulée ou non payée à temps : le document le dit en tête.
 */
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await requireActiveSession(req, { allowStatuses: ['ACTIF', 'EN_ATTENTE'] });
        if (session.response) return session.response;
        const { id } = await params;
        const source = await hallVoucherSource(session.user.id, serverIsAdmin(session.user), id);
        if (!source) return notFound('Réservation introuvable.', 'RESERVATION_NOT_FOUND');
        const pdf = buildHallVoucherPdf(hallVoucherContent(source, { now: new Date(), supportEmail: supportEmail() }));
        const filename = hallVoucherFilename(source.reservation.hallName, source.reservation.startDate);
        return new NextResponse(new Uint8Array(pdf), {
            status: 200,
            headers: {
                'Content-Type': 'application/pdf',
                'Content-Disposition': `attachment; filename="${filename}"`,
                'Content-Length': pdf.byteLength.toString(),
                'Cache-Control': 'no-store, no-cache, must-revalidate',
            },
        });
    } catch (err: unknown) {
        return apiFailure('GET /api/halls/reservations/[id]/pdf', err, {
            message: 'Justificatif momentanément indisponible : réessayez dans un instant.',
            code: 'HALL_VOUCHER_UNAVAILABLE',
            status: 503,
        });
    }
}

import { NextResponse } from 'next/server';
import { buildHallVoucherPdf, hallVoucherContent, hallVoucherFilename, type HallVoucherSource } from '@/lib/halls/voucher-pdf';
import { supportEmail } from '@/lib/support';

/** Justificatif de réservation de salle en PDF (route du client et route d'aide de l'administration). */
export function hallVoucherResponse(source: HallVoucherSource): NextResponse {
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
}

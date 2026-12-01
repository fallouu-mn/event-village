import { NextRequest, NextResponse } from 'next/server';
import { requireActiveSession } from '@/lib/auth/session';
import { issueOfflineCodes } from '@/lib/tickets/offline-codes.service';

export const dynamic = 'force-dynamic';

/**
 * GET /api/tickets/[id]/offline-codes — lot de codes hors ligne du billet (lot 7, tâche 7.1, contrat 3.1).
 * Porteur seul (404 sinon, même corps que pour un billet inconnu), compte ACTIF, billet VALIDE, événement
 * PUBLIE, aucun transfert en attente, dans la fenêtre [début − 24 h ; fin + access.scan_window_after_hours].
 * Réponse compacte (codes concaténés, jamais le secret), `Cache-Control: no-store`. La route ne lit aucun
 * paramètre de requête ni aucun en-tête d'heure : la décision et l'heure viennent du serveur.
 *
 * Lot « Next 16 » (contrat 3.7 du lot 8 gardé autrement) : la route rend du JSON, jamais un corps déjà compressé.
 * Sous Next 15, `next start` ne compressait aucune route API et la route compressait elle-même son lot (fix(8.2x)).
 * Next 16 retire désormais l'en-tête Content-Encoding de toute réponse de route (FORBIDDEN_HEADERS de
 * next/dist/server/send-response.js) et sa propre couche de compression (`compress`, next/dist/server/lib/router-server.js)
 * s'applique aux routes API : le lot compressé par la route repartait recompressé, sans son en-tête, illisible par le
 * navigateur (« réponse illisible (HTTP 200) », run 972 : aucun billet hors ligne enregistré). La compression gzip du lot
 * est donc celle du serveur (next.config.mjs, `compress: true`), mesurée de bout en bout par e2e/terrain.spec.ts n° 10
 * (Content-Encoding gzip, moins de 40 000 octets transférés).
 */
export async function GET(req: NextRequest, context: { params: Promise<{ id: string }> }) {
    const session = await requireActiveSession(req);
    if (session.response) {
        session.response.headers.set('Cache-Control', 'no-store');
        return session.response;
    }
    const { id } = await context.params;
    const result = await issueOfflineCodes({ ticketId: String(id ?? ''), userId: session.user.id });
    return NextResponse.json(result.body, { status: result.status, headers: { ...result.headers, 'Cache-Control': 'no-store' } });
}

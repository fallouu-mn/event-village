import { NextRequest } from 'next/server';
import { PublicError } from '@/lib/api/public-error';
import { getServiceRoleClient } from '@/lib/supabase/server';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const REFUSALS: Readonly<Record<string, number>> = { INVALID_INPUT: 400, REASON_REQUIRED: 400, FORBIDDEN: 403, NOT_FOUND: 404 };

/**
 * Lot « Droits admin — A » (C6) — ouverture d'un document de client par l'administration, pour l'aider : droit « Consulter les
 * paiements », motif de 5 caractères au moins, ligne CLIENT_DOCUMENT_OPENED au journal, écrits par admin_document_open
 * AVANT que le document soit préparé. Un refus lève une PublicError ; sans journal, pas de document.
 */
export async function openClientDocument(req: NextRequest, actorId: string, kind: 'BILLET' | 'SALLE', id: string): Promise<void> {
    if (!UUID_RE.test(id)) throw new PublicError('Document introuvable.', 'NOT_FOUND', 404);
    let reason: unknown;
    try {
        reason = ((await req.json()) as { reason?: unknown } | null)?.reason;
    } catch {
        throw new PublicError('Demande illisible. Rechargez la page, puis réessayez.', 'INVALID_BODY', 400);
    }
    const { data, error } = await getServiceRoleClient().rpc('admin_document_open', {
        p: { actor_id: actorId, kind, id, reason: typeof reason === 'string' ? reason : '' },
    });
    const reply = (data ?? null) as { ok?: boolean; code?: string; message?: string } | null;
    if (error || !reply) throw new Error(`admin_document_open : ${error?.message ?? 'réponse vide'}`);
    if (reply.ok === true) return;
    const status = REFUSALS[String(reply.code)];
    if (!status || !reply.message) throw new Error(`admin_document_open : refus inattendu ${JSON.stringify(reply)}`);
    throw new PublicError(reply.message, String(reply.code), status);
}

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { apiFailure, PublicError } from '@/lib/api/public-error';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { requireRecentPassword } from '@/lib/auth/password-confirm';
import { getAuthenticatedSession, getServiceRoleClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

const CONTEXT = 'POST /api/admin/shifts/[id]/validate-discrepancy';
const FALLBACK = { message: 'Validation de l’écart momentanément impossible. Réessayez.', code: 'DISCREPANCY_VALIDATE_FAILED' };
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const BodySchema = z.object({
    reason: z.string().trim().min(3, 'Indiquez le motif (3 caractères au moins).').max(500, 'Le motif est limité à 500 caractères.'),
}).strict();

/** Refus de shift_discrepancy_validate : texte français écrit par la base, statut HTTP. */
const REFUSALS: Readonly<Record<string, number>> = {
    ADMIN_CANNOT_VALIDATE: 403,
    PASSWORD_CONFIRMATION_REQUIRED: 403,
    INVALID_INPUT: 400,
    REASON_REQUIRED: 400,
    SHIFT_NOT_FOUND: 404,
    PARTNER_NOT_SUSPENDED: 409,
    SHIFT_NOT_CLOSED: 409,
    NO_DISCREPANCY: 409,
    ALREADY_VALIDATED: 409,
};

/**
 * POST /api/admin/shifts/[id]/validate-discrepancy { reason } — lot « Droits admin — A » (C2, décision de Fallou du 23/12).
 * Le partenaire valide lui-même l'écart de sa caisse. Seule exception : sa fiche est SUSPENDUE, il ne peut plus le faire ; un
 * SUPERADMIN (403 sinon) valide alors à sa place, avec un motif et son mot de passe saisi dans cette session
 * depuis moins de 10 minutes (403 PASSWORD_CONFIRMATION_REQUIRED). La base refait les trois contrôles (409
 * PARTNER_NOT_SUSPENDED si la fiche est active), écrit le journal et prévient le partenaire avec le motif, dans une transaction.
 * 200 { ok, shift_id, discrepancy, validated_at } ; 409 caisse non fermée, sans écart ou déjà validée.
 */
export async function POST(req: NextRequest, context: { params: Promise<{ id: string }> }) {
    const auth = await verifyAdminAuth(req, { requireSuperadmin: true });
    if (!auth.authorized) return auth.errorResponse!;
    const user = auth.user!;
    try {
        const { id } = await context.params;
        if (typeof id !== 'string' || !UUID_RE.test(id)) throw new PublicError('Caisse introuvable.', 'SHIFT_NOT_FOUND', 404);
        let body: unknown;
        try {
            body = await req.json();
        } catch {
            throw new PublicError('Demande illisible. Rechargez la page, puis réessayez.', 'INVALID_BODY', 400);
        }
        const parsed = BodySchema.safeParse(body);
        if (!parsed.success) {
            const issue = parsed.error.issues[0];
            throw new PublicError(issue?.message ?? 'Motif invalide.', issue?.path[0] === 'reason' ? 'REASON_REQUIRED' : 'INVALID_INPUT', 400);
        }
        const recent = await requireRecentPassword(req, user.id);
        if (recent) return recent;
        const session = await getAuthenticatedSession(req);

        const { data, error } = await getServiceRoleClient({ actorId: user.id }).rpc('shift_discrepancy_validate', {
            p: { shift_id: id, actor_id: user.id, session_id: session?.userId === user.id ? session.sessionId : null, reason: parsed.data.reason },
        });
        if (error) throw new Error(`shift_discrepancy_validate : ${error.code ?? ''} ${error.message}`);
        const reply = data as { ok?: boolean; code?: string; message?: string } | null;
        if (!reply) throw new Error('shift_discrepancy_validate : réponse vide');
        if (reply.ok !== true) {
            const status = REFUSALS[String(reply.code)];
            if (!status) throw new Error(`shift_discrepancy_validate : refus inattendu ${JSON.stringify(reply)}`);
            throw new PublicError(String(reply.message ?? 'Validation refusée.'), String(reply.code), status);
        }
        return NextResponse.json({ ...reply, message: 'Écart validé.' }, { headers: { 'Cache-Control': 'no-store' } });
    } catch (err) {
        return apiFailure(CONTEXT, err, FALLBACK);
    }
}

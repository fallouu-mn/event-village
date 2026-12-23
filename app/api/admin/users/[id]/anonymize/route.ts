import { NextRequest, NextResponse } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { AdminService } from '@/lib/admin/admin.service';
import { readDeletionBody } from '@/lib/admin/account-deletion';
import { getAuthenticatedSession } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

/**
 * POST /api/admin/users/[id]/anonymize
 * DELETE /api/admin/users/[id]/anonymize
 * Anonymisation sécurisée RGPD & Soft Delete super-administrateur
 * Lot « Droits admin — A » (C7) : corps `{ reason }`. Compte d'un partenaire ou d'un contrôleur : motif de 10 caractères au
 * moins (envoyé au titulaire), mot de passe saisi depuis moins de 10 minutes, et refus 409 ACCOUNT_NOT_FREE tant qu'une vente,
 * un événement à venir, de l'argent, un retrait ou une caisse est en cours (admin_account_deletion_check, avant tout effet).
 */
async function handleAnonymize(
    req: NextRequest,
    context: { params: Promise<{ id: string }> | { id: string } }
) {
    const auth = await verifyAdminAuth(req, { requiredPermission: 'users.write' });
    if (!auth.authorized) return auth.errorResponse!;

    try {
        const params = await context.params;
        const userId = params?.id;

        if (!userId) {
            return NextResponse.json({ error: 'Compte introuvable. Rechargez la page.' }, { status: 400 });
        }

        const { reason } = await readDeletionBody(req);
        const session = await getAuthenticatedSession(req);
        const result = await AdminService.anonymizeUser(userId, {
            id: auth.user!.id,
            role: auth.user!.role,
        }, { reason, sessionId: session?.userId === auth.user!.id ? session.sessionId : null });

        return NextResponse.json({
            success: true,
            message: result.message,
        });
    } catch (err: unknown) {
        return apiFailure('API /api/admin/users/[id]/anonymize', err, { message: 'Anonymisation momentanément impossible. Réessayez.', code: 'ANONYMIZE_FAILED', status: 400 });
    }
}

export async function POST(
    req: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    return handleAnonymize(req, context);
}

export async function DELETE(
    req: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    return handleAnonymize(req, context);
}
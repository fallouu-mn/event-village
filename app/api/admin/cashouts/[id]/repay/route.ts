import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { apiFailure, PublicError } from '@/lib/api/public-error';
import { PASSWORD_CONFIRMATION_REQUIRED_TEXT, requireRecentPassword } from '@/lib/auth/password-confirm';
import { CashoutService } from '@/lib/payments/cashout.service';
import { getAuthenticatedSession } from '@/lib/supabase/server';
import { jsonBody } from '@/lib/tables/route-helpers';

export const dynamic = 'force-dynamic';

/**
 * POST /api/admin/cashouts/[id]/repay — « Remettre à payer » (lot P1-bis, I-1). Un versement marqué versé, dont SamirPay ne dit
 * réussie aucune transaction, redevient à envoyer puis part une fois. Corps `{ reason, reference }` : raison de 10 à 500 caractères,
 * référence de l'échange avec le support SamirPay de 1 à 100. Gardes : permission refunds.manage et compte ACTIF, rôle SUPERADMIN, mot
 * de passe saisi dans cette session depuis moins de 10 minutes ; la base (cashout_admin_repay) refait les deux derniers, et écrit la
 * remise à payer et l'audit CASHOUT_REPAID dans une transaction. Réponse 200 `{ ok, status }` : statut obtenu par l'envoi.
 * Refus : INVALID_INPUT, REASON_REQUIRED, SUPPORT_REFERENCE_REQUIRED (400) ; SUPERADMIN_ONLY, PASSWORD_CONFIRMATION_REQUIRED (403) ;
 * CASHOUT_NOT_FOUND (404) ; NOTHING_TO_REPAY, STALE_ATTEMPT, ALREADY_PAID, PROVIDER_PENDING, EFFECTS_MISSING (409) ;
 * PROVIDER_STATUS_UNAVAILABLE (503).
 */
export async function POST(request: NextRequest, props: { params: Promise<{ id: string }> }) {
    const { id } = await props.params;
    const auth = await verifyAdminAuth(request, { requiredPermission: 'refunds.manage' });
    if (!auth.authorized || !auth.user) {
        return auth.errorResponse ?? NextResponse.json({ error: 'Accès réservé aux administrateurs.', code: 'FORBIDDEN' }, { status: 403 });
    }
    if (!auth.user.roles.includes('SUPERADMIN')) {
        return NextResponse.json({ error: 'Seul un super-administrateur remet un versement à payer.', code: 'SUPERADMIN_ONLY' }, { status: 403 });
    }
    const passwordRefusal = await requireRecentPassword(request, auth.user.id);
    if (passwordRefusal) return passwordRefusal;
    try {
        const session = await getAuthenticatedSession(request);
        if (!session || session.userId !== auth.user.id) {
            return NextResponse.json({ error: PASSWORD_CONFIRMATION_REQUIRED_TEXT, code: 'PASSWORD_CONFIRMATION_REQUIRED' }, { status: 403 });
        }
        const body = await jsonBody(request);
        if (!body) throw new PublicError('Demande illisible. Rechargez la page, puis réessayez.', 'INVALID_INPUT', 400);
        return NextResponse.json(await CashoutService.adminRepay({
            cashoutId: String(id ?? ''), actorId: auth.user.id, sessionId: session.sessionId, reason: body.reason, reference: body.reference,
        }));
    } catch (err) {
        return apiFailure('POST /api/admin/cashouts/[id]/repay', err, { message: 'Remise à payer momentanément impossible.', code: 'CASHOUT_DECISION_UNAVAILABLE' });
    }
}

import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { apiFailure, PublicError } from '@/lib/api/public-error';
import { PASSWORD_CONFIRMATION_REQUIRED_TEXT, requireRecentPassword } from '@/lib/auth/password-confirm';
import { closePaymentReview } from '@/lib/payments/payment-review.service';
import { getAuthenticatedSession } from '@/lib/supabase/server';
import { jsonBody } from '@/lib/tables/route-helpers';

export const dynamic = 'force-dynamic';

/**
 * POST /api/admin/payments/[id]/review — clore un paiement « à vérifier » (lot P1-bis, point 10) : `{ decision, note }`, avec
 * decision `DELIVER` (livrer l'achat) ou `REFUND` (rembourser ce qui a été reçu) et une note de 10 à 500 caractères.
 * Gardes, dans cet ordre : permission refunds.manage et compte ACTIF ; rôle SUPERADMIN ; mot de passe saisi dans cette session
 * depuis moins de 10 minutes. La base refait les trois (payment_review_close). Réponse 200 `{ ok, decision, refund_sent? }`.
 * Refus : INVALID_INPUT, INVALID_FIELD, REASON_REQUIRED (400) ; SUPERADMIN_ONLY, PASSWORD_CONFIRMATION_REQUIRED (403) ;
 * PAYMENT_NOT_FOUND (404) ; NOT_UNDER_REVIEW, PROVIDER_NOT_PAID, NOT_DELIVERABLE (409) ; PROVIDER_STATUS_UNAVAILABLE (503).
 */
export async function POST(request: NextRequest, props: { params: Promise<{ id: string }> }) {
    const { id } = await props.params;
    const auth = await verifyAdminAuth(request, { requiredPermission: 'refunds.manage' });
    if (!auth.authorized || !auth.user) {
        return auth.errorResponse ?? NextResponse.json({ error: 'Accès réservé aux administrateurs.', code: 'FORBIDDEN' }, { status: 403 });
    }
    if (!auth.user.roles.includes('SUPERADMIN')) {
        return NextResponse.json({ error: 'Seul un super-administrateur décide d’un paiement à vérifier.', code: 'SUPERADMIN_ONLY' }, { status: 403 });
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
        const out = await closePaymentReview({ paymentId: String(id ?? ''), actorId: auth.user.id, sessionId: session.sessionId, decision: body.decision, note: body.note });
        return NextResponse.json(out);
    } catch (err) {
        return apiFailure('POST /api/admin/payments/[id]/review', err, { message: 'Décision momentanément impossible.', code: 'PAYMENT_REVIEW_UNAVAILABLE' });
    }
}

import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { apiFailure, PublicError } from '@/lib/api/public-error';
import { withdrawalDecisionGuard } from '@/lib/payments/cashout-decision-guard';
import { CashoutService } from '@/lib/payments/cashout.service';
import { jsonBody } from '@/lib/tables/route-helpers';

export const dynamic = 'force-dynamic';

/**
 * POST /api/admin/cashouts/[id]/clear-alert — « Marquer vérifié » (lot P1-bis, M-2) : `{ note }` de 10 à 500 caractères. Une
 * personne a regardé chez SamirPay la seconde transaction ou l'issue contraire d'un versement ; la ligne sort de « Versements à
 * reprendre » et la note va au journal d'audit. Aucun argent ne bouge. Permission refunds.manage ; sur un retrait,
 * super-administrateur et mot de passe récent, comme les autres décisions. Refus : INVALID_INPUT, REASON_REQUIRED (400) ;
 * SUPERADMIN_ONLY, PASSWORD_CONFIRMATION_REQUIRED (403) ; CASHOUT_NOT_FOUND (404) ; DECISION_REQUIRED, NOTHING_TO_CLEAR (409).
 */
export async function POST(request: NextRequest, props: { params: Promise<{ id: string }> }) {
    const { id } = await props.params;
    const auth = await verifyAdminAuth(request, { requiredPermission: 'refunds.manage' });
    if (!auth.authorized || !auth.user) {
        return auth.errorResponse ?? NextResponse.json({ error: 'Accès réservé aux administrateurs.', code: 'FORBIDDEN' }, { status: 403 });
    }
    try {
        const body = await jsonBody(request);
        if (!body) throw new PublicError('Demande illisible. Rechargez la page, puis réessayez.', 'INVALID_INPUT', 400);
        const guard = await withdrawalDecisionGuard(request, auth.user);
        return NextResponse.json(await CashoutService.adminClearAlert({ cashoutId: String(id ?? ''), actorId: auth.user.id, ...guard, note: body.note }));
    } catch (err) {
        return apiFailure('POST /api/admin/cashouts/[id]/clear-alert', err, { message: 'Enregistrement momentanément impossible.', code: 'CASHOUT_DECISION_UNAVAILABLE' });
    }
}

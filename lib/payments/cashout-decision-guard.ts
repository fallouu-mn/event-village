import { NextRequest } from 'next/server';
import { PublicError } from '@/lib/api/public-error';
import { PASSWORD_CONFIRMATION_REQUIRED_TEXT, requireRecentPassword } from '@/lib/auth/password-confirm';
import { getAuthenticatedSession } from '@/lib/supabase/server';

/** Refus d'une décision sur un retrait par un administrateur qui n'est pas super-administrateur (Q2, C3). */
export const WITHDRAWAL_SUPERADMIN_ONLY_TEXT = 'Seul un super-administrateur peut décider d’un retrait : c’est l’argent du partenaire.';

/**
 * Lot « Droits admin — A » (Q2, C3) — garde commune de « Renvoyer » et « Marquer versé » : sur un retrait, compte SUPERADMIN
 * (403 SUPERADMIN_ONLY) et mot de passe saisi dans cette session depuis moins de 10 minutes (403
 * PASSWORD_CONFIRMATION_REQUIRED). Un remboursement de client garde la permission refunds.manage. La base refait les deux.
 */
export async function withdrawalDecisionGuard(
    request: NextRequest,
    user: { id: string; roles: readonly string[] },
): Promise<{ sessionId: string | null; guardWithdrawal: () => Promise<void> }> {
    const session = await getAuthenticatedSession(request);
    const sessionId = session?.userId === user.id ? session.sessionId : null;
    return {
        sessionId,
        guardWithdrawal: async () => {
            if (!user.roles.includes('SUPERADMIN')) throw new PublicError(WITHDRAWAL_SUPERADMIN_ONLY_TEXT, 'SUPERADMIN_ONLY', 403);
            const refusal = await requireRecentPassword(request, user.id);
            if (refusal) {
                if (refusal.status === 503) throw new PublicError('Vérification momentanément impossible. Réessayez dans un instant.', 'PASSWORD_CONFIRMATION_UNAVAILABLE', 503);
                throw new PublicError(PASSWORD_CONFIRMATION_REQUIRED_TEXT, 'PASSWORD_CONFIRMATION_REQUIRED', 403);
            }
        },
    };
}

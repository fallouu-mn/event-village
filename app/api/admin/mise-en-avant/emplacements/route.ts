import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { callPromotionAdmin, readPromotionBody } from '@/lib/promotions/admin.server';
import { guardSubscriptionAdmin, identityOf, NO_STORE, reasonField, subscriptionAdminFailure, UUID_RE } from '@/lib/subscriptions/admin.server';

export const dynamic = 'force-dynamic';

const Schema = z.object({
    max_slots: z.number({ message: 'Indiquez un nombre d’emplacements.' }).int('Le nombre d’emplacements est entier.'),
    reason: reasonField,
}).strict();

/**
 * POST /api/admin/mise-en-avant/emplacements — lot 13b : nombre maximum de sorties sponsorisées le même jour (1 à 10) ;
 * les jours déjà réservés restent acquis.
 * Mot de passe et code administrateur exigés, motif obligatoire, geste noté (promotion_admin_actions).
 */
export async function POST(req: NextRequest) {
    const guard = await guardSubscriptionAdmin(req, { write: true });
    if (!guard.ok) return guard.response;
    try {
        const body = await readPromotionBody(req, Schema);
        const done = await callPromotionAdmin('admin_promotion_settings_save', { ...identityOf(guard.identity!), ...body });
        return NextResponse.json(done, { status: 200, headers: NO_STORE });
    } catch (err) {
        return subscriptionAdminFailure('POST /api/admin/mise-en-avant/emplacements', err, { message: 'Le réglage n’a pas pu être enregistré. Réessayez dans un instant.', code: 'SLOTS_SAVE_FAILED' });
    }
}

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { callPromotionAdmin, readPromotionBody } from '@/lib/promotions/admin.server';
import { guardSubscriptionAdmin, identityOf, NO_STORE, reasonField, subscriptionAdminFailure, UUID_RE } from '@/lib/subscriptions/admin.server';

export const dynamic = 'force-dynamic';

const Schema = z.object({
    // absent : forfait ajouté
    plan_id: z.string().regex(UUID_RE, 'Forfait introuvable : rechargez la page.').optional(),
    name: z.string().trim().min(2, 'Le nom du forfait compte de 2 à 40 caractères.').max(40, 'Le nom du forfait compte de 2 à 40 caractères.'),
    days: z.number({ message: 'Indiquez une durée en jours.' }).int('La durée est un nombre entier de jours, de 1 à 30.')
        .min(1, 'La durée est un nombre entier de jours, de 1 à 30.').max(30, 'La durée est un nombre entier de jours, de 1 à 30.'),
    price: z.number({ message: 'Indiquez un prix en francs CFA.' }).int('Le prix est un nombre entier de francs CFA.'),
    is_active: z.boolean(),
    reason: reasonField,
}).strict();

/**
 * POST /api/admin/mise-en-avant/forfait — lot 13b : ajout (sans plan_id) ou changement d'un forfait : nom, durée (1 à
 * 30 jours), prix (francs CFA entiers) et visibilité ; les commandes déjà passées gardent leur durée et leur prix.
 * Historique avant → après.
 * Mot de passe et code administrateur exigés, motif obligatoire, geste noté (promotion_admin_actions).
 */
export async function POST(req: NextRequest) {
    const guard = await guardSubscriptionAdmin(req, { write: true });
    if (!guard.ok) return guard.response;
    try {
        const body = await readPromotionBody(req, Schema);
        const done = await callPromotionAdmin('admin_promotion_plan_save', { ...identityOf(guard.identity!), ...body });
        return NextResponse.json(done, { status: 200, headers: NO_STORE });
    } catch (err) {
        return subscriptionAdminFailure('POST /api/admin/mise-en-avant/forfait', err, { message: 'Le forfait n’a pas pu être enregistré. Réessayez dans un instant.', code: 'PLAN_SAVE_FAILED' });
    }
}

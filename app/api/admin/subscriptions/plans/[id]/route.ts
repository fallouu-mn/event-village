import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { PublicError } from '@/lib/api/public-error';
import {
    callSubscriptionAdmin, guardSubscriptionAdmin, identityOf, NO_STORE, readAdminBody, reasonField, subscriptionAdminFailure, UUID_RE,
} from '@/lib/subscriptions/admin.server';

export const dynamic = 'force-dynamic';

const amount = z.number({ message: 'Indiquez un prix en francs, sans décimale.' }).int('Indiquez un prix en francs, sans décimale.');
const limit = z.union([z.number().int('Indiquez un nombre entier, ou laissez vide pour « sans limite ».'), z.null()]);

const PlanSchema = z.object({
    name: z.string().max(200),
    description: z.union([z.string().max(2000), z.null()]),
    price_monthly: amount,
    price_quarterly: z.union([amount, z.null()]),
    benefits: z.array(z.string().max(500)).max(20),
    max_active_events: limit,
    max_active_products: limit,
    display_order: z.number().int(),
    is_active: z.boolean(),
    is_recommended: z.boolean(),
    reason: reasonField,
}).strict();

/**
 * PATCH /api/admin/subscriptions/plans/<id> — lot 13a-1 : modifier une offre (nom, texte de présentation, prix mensuel
 * et trimestriel en francs entiers, avantages, limites — vide = sans limite —, ordre d'affichage, visible ou masquée,
 * offre conseillée). Historique avant/après et motif en base. Le prix payé des abonnements en cours ne change jamais :
 * il est figé dans chaque période (partner_subscriptions). Mot de passe et code administrateur exigés.
 */
export async function PATCH(req: NextRequest, props: { params: Promise<{ id: string }> }) {
    const guard = await guardSubscriptionAdmin(req, { write: true });
    if (!guard.ok) return guard.response;
    const { id } = await props.params;
    try {
        if (!UUID_RE.test(id)) throw new PublicError('Offre introuvable : rechargez la page.', 'PLAN_NOT_FOUND', 404);
        const body = await readAdminBody(req, PlanSchema);
        const done = await callSubscriptionAdmin('admin_subscription_plan_save', { ...identityOf(guard.identity!), plan_id: id, ...body });
        return NextResponse.json({ ok: true, changed: done.changed === true }, { headers: NO_STORE });
    } catch (err) {
        return subscriptionAdminFailure('PATCH /api/admin/subscriptions/plans/[id]', err, { message: 'L’offre n’a pas pu être enregistrée. Réessayez dans un instant.', code: 'PLAN_SAVE_FAILED' });
    }
}

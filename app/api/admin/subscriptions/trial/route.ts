import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
    callSubscriptionAdmin, guardSubscriptionAdmin, identityOf, NO_STORE, readAdminBody, reasonField, subscriptionAdminFailure, UUID_RE,
} from '@/lib/subscriptions/admin.server';

export const dynamic = 'force-dynamic';

const TrialSchema = z.object({
    partner_id: z.union([z.string().regex(UUID_RE, 'Choisissez une fiche dans la liste.'), z.null()]),
    days: z.union([z.number().int('Indiquez une durée en jours.'), z.null()]),
    reason: reasonField,
}).strict();

/**
 * PATCH /api/admin/subscriptions/trial — lot 13a-1 : durée de l'essai gratuit, par défaut (partner_id null, 0 à 365 jours)
 * ou pour une fiche précise (ex. 90 jours ; null = règle générale). Un essai commencé finit à sa nouvelle date. Motif
 * obligatoire, journal ; mot de passe et code administrateur exigés.
 */
export async function PATCH(req: NextRequest) {
    const guard = await guardSubscriptionAdmin(req, { write: true });
    if (!guard.ok) return guard.response;
    try {
        const body = await readAdminBody(req, TrialSchema);
        const done = await callSubscriptionAdmin('admin_subscription_trial_set', { ...identityOf(guard.identity!), ...body });
        return NextResponse.json({ ok: true, trial_days: done.trial_days ?? null, trial_ends_at: done.trial_ends_at ?? null }, { headers: NO_STORE });
    } catch (err) {
        return subscriptionAdminFailure('PATCH /api/admin/subscriptions/trial', err, { message: 'La durée de l’essai n’a pas pu être enregistrée. Réessayez dans un instant.', code: 'TRIAL_SET_FAILED' });
    }
}

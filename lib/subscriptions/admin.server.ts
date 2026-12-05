/**
 * Lot 13a-1 — routes du super-administrateur pour les offres et les abonnements (/api/admin/subscriptions/**).
 *  - verifyAdminAuth : compte actif d'administration, second facteur de l'administration ;
 *  - super-administrateur seulement (403 SUPERADMIN_ONLY), revérifié en base (private.subscription_admin_refusal) ;
 *  - écriture : mot de passe et code administrateur de moins de 10 minutes (requireAdminIdentity), session et appareil
 *    transmis à la base qui les revérifie (admin_identity_check), motif obligatoire, journal.
 * Même garde que « À la une » (design 1b). Les refus de la base sont montrés tels quels (textes rédigés pour l'écran).
 */
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { apiFailure, PublicError } from '@/lib/api/public-error';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { requireAdminIdentity } from '@/lib/admin/identity-check';
import { getServiceRoleClient } from '@/lib/supabase/server';

export const NO_STORE = { 'Cache-Control': 'no-store' } as const;

export interface SubscriptionAdminIdentity {
    actorId: string;
    sessionId: string;
    deviceKey: string;
}

export type SubscriptionAdminGuard =
    | { ok: true; actorId: string; identity: SubscriptionAdminIdentity | null }
    | { ok: false; response: NextResponse };

export async function guardSubscriptionAdmin(req: NextRequest, opts: { write: boolean }): Promise<SubscriptionAdminGuard> {
    const auth = await verifyAdminAuth(req);
    if (!auth.authorized) return { ok: false, response: auth.errorResponse! };
    if (!auth.user!.roles.includes('SUPERADMIN')) {
        return {
            ok: false,
            response: NextResponse.json({ error: 'Seul un super-administrateur gère les offres et les abonnements.', code: 'SUPERADMIN_ONLY' }, { status: 403, headers: NO_STORE }),
        };
    }
    if (!opts.write) return { ok: true, actorId: auth.user!.id, identity: null };
    const identity = await requireAdminIdentity(req, auth.user!.id);
    if (!identity.ok) return { ok: false, response: identity.response };
    return { ok: true, actorId: auth.user!.id, identity: { actorId: auth.user!.id, sessionId: identity.sessionId, deviceKey: identity.deviceKey } };
}

/** Statut HTTP de chaque refus de la base (texte de la base montré tel quel). */
const REFUSAL_STATUS: Readonly<Record<string, number>> = {
    SUPERADMIN_ONLY: 403,
    PASSWORD_CONFIRMATION_REQUIRED: 403,
    ADMIN_CODE_CONFIRMATION_REQUIRED: 403,
    REASON_REQUIRED: 400,
    PLAN_NOT_FOUND: 404,
    PARTNER_NOT_FOUND: 404,
    PARTNER_NOT_VALIDATED: 409,
    ALREADY_RENEWED: 409,
    INVALID_NAME: 400,
    INVALID_DESCRIPTION: 400,
    INVALID_PRICE: 400,
    INVALID_LIMIT: 400,
    INVALID_ORDER: 400,
    INVALID_BENEFITS: 400,
    INVALID_DAYS: 400,
    // Ajustements du cahier (05/12) : offre Founders, essai ou période offerte de 90 jours au plus
    TRIAL_TOO_LONG: 400,
    GRANT_TOO_LONG: 400,
    INVALID_INPUT: 400,
};

type AdminRpc = 'admin_subscription_overview' | 'admin_subscription_partner_search' | 'admin_subscription_plan_save'
    | 'admin_subscription_trial_set' | 'admin_subscription_grant' | 'admin_offers_visibility_set'
    // Ajustements du cahier (05/12, point 1) : interrupteur « Abonnement obligatoire »
    | 'admin_subscription_required_set';

export async function callSubscriptionAdmin(fn: AdminRpc, p: Record<string, unknown>): Promise<Record<string, unknown>> {
    const { data, error } = await getServiceRoleClient().rpc(fn, { p });
    if (error) throw new Error(`${fn} : ${error.code ?? ''} ${error.message}`);
    const reply = data as { ok?: unknown; code?: unknown; message?: unknown } | null;
    if (!reply || typeof reply !== 'object') throw new Error(`${fn} : réponse vide`);
    if (reply.ok === true) return reply as Record<string, unknown>;
    const code = String(reply.code ?? '');
    const status = REFUSAL_STATUS[code];
    if (!status || typeof reply.message !== 'string') throw new Error(`${fn} : refus inattendu ${JSON.stringify(reply)}`);
    throw new PublicError(reply.message, code, status);
}

export function identityOf(who: SubscriptionAdminIdentity): Record<string, string> {
    return { actor_id: who.actorId, session_id: who.sessionId, device_key: who.deviceKey };
}

/** Corps JSON validé par le schéma ; refus 400 en français (le premier problème). */
export async function readAdminBody<T>(req: NextRequest, schema: z.ZodType<T>): Promise<T> {
    let body: unknown;
    try {
        body = await req.json();
    } catch {
        throw new PublicError('Demande illisible : rechargez la page « Abonnements » et réessayez.', 'INVALID_BODY', 400);
    }
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
        const issue = parsed.error.issues[0];
        const message = issue?.code === 'unrecognized_keys' ? 'Demande invalide : champ non accepté.' : issue?.message ?? 'Demande invalide.';
        throw new PublicError(message, String(issue?.path[0] ?? '') === 'reason' ? 'REASON_REQUIRED' : 'INVALID_INPUT', 400);
    }
    return parsed.data;
}

export function subscriptionAdminFailure(context: string, err: unknown, fallback: { message: string; code: string }): NextResponse {
    const res = apiFailure(context, err, fallback);
    res.headers.set('Cache-Control', 'no-store');
    return res;
}

export const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const reasonField = z.string({ message: 'Indiquez le motif (3 à 500 caractères).' }).max(2000, 'Le motif est limité à 500 caractères.');

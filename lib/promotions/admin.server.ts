/**
 * Lot 13b — routes du super-administrateur pour la mise en avant (/api/admin/mise-en-avant/**). Même garde que les
 * abonnements (lib/subscriptions/admin.server.ts) : compte d'administration, second facteur, super-administrateur seul
 * (revérifié en base par private.promotion_admin_refusal) ; écriture : mot de passe et code administrateur de moins de
 * 10 minutes, session et appareil revérifiés en base, motif obligatoire, journal (promotion_admin_actions, audit_logs).
 * Les refus de la base sont montrés tels quels (textes rédigés pour l'écran).
 */
import { NextRequest } from 'next/server';
import { z } from 'zod';
import { PublicError } from '@/lib/api/public-error';
import { getServiceRoleClient } from '@/lib/supabase/server';

const REFUSAL_STATUS: Readonly<Record<string, number>> = {
    SUPERADMIN_ONLY: 403,
    PASSWORD_CONFIRMATION_REQUIRED: 403,
    ADMIN_CODE_CONFIRMATION_REQUIRED: 403,
    REASON_REQUIRED: 400,
    INVALID_INPUT: 400,
    INVALID_PRICE: 400,
    INVALID_NAME: 400,
    INVALID_SLOTS: 400,
    INVALID_DAYS: 400,
    INVALID_START: 400,
    PLAN_NOT_FOUND: 404,
    PLAN_LIMIT: 409,
    PLAN_NAME_TAKEN: 409,
    LAST_PLAN: 409,
    EVENT_NOT_FOUND: 404,
    NOT_RUNNING: 409,
    AFTER_EVENT: 409,
    DAY_FULL: 409,
    EVENT_ALREADY_PROMOTED: 409,
    // éligibilité de l'événement (private.promotion_event_refusal)
    PARTNER_NOT_VALIDATED: 409,
    SUBSCRIPTION_REQUIRED: 409,
    EVENT_NOT_PUBLISHED: 409,
    EVENT_STARTED: 409,
    POSTER_REQUIRED: 409,
    TICKETS_NOT_ON_SALE: 409,
};

export type PromotionAdminRpc = 'promotion_admin_view' | 'admin_promotion_plan_save' | 'admin_promotion_plan_remove' | 'admin_promotion_settings_save'
    | 'admin_promotion_grant' | 'admin_promotion_extend';

export async function callPromotionAdmin(fn: PromotionAdminRpc, p: Record<string, unknown>): Promise<Record<string, unknown>> {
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

/** Corps JSON validé par le schéma ; refus 400 en français (le premier problème). */
export async function readPromotionBody<T>(req: NextRequest, schema: z.ZodType<T>): Promise<T> {
    let body: unknown;
    try {
        body = await req.json();
    } catch {
        throw new PublicError('Demande illisible : rechargez la page « Mise en avant » et réessayez.', 'INVALID_BODY', 400);
    }
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
        const issue = parsed.error.issues[0];
        const message = issue?.code === 'unrecognized_keys' ? 'Demande invalide : champ non accepté.' : issue?.message ?? 'Demande invalide.';
        throw new PublicError(message, String(issue?.path[0] ?? '') === 'reason' ? 'REASON_REQUIRED' : 'INVALID_INPUT', 400);
    }
    return parsed.data;
}

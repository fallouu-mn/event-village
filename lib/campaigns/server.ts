/**
 * Lot 13f-1 — aides serveur des routes de campagnes (administration, organisateurs, désabonnement).
 *
 * Toute écriture passe par une fonction de la base (public.campaign_*, rôle de service seul), qui revérifie le compte, ses
 * droits, la plage d'envoi, le budget ou le quota. La modération du texte (mots interdits, liens, coordonnées) est faite
 * ici avec les réglages lus en base, à l'enregistrement et de nouveau à la confirmation ; la base refuse en plus les noms
 * complets des clients d'un organisateur. Un refus de la base est rendu tel quel (texte français, code stable) ; une panne
 * est journalisée et rendue avec un message de repli.
 */
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getServerEnv } from '@/lib/env';
import { PublicError } from '@/lib/api/public-error';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { requireActiveSession, serverIsPartner } from '@/lib/auth/session';
import { moderateAll, type ModerationRules } from './moderation';
import { measureCampaignSms } from './sms';

export const NO_STORE = { 'Cache-Control': 'no-store' } as const;
export const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Refus d'une fonction de la base ({ ok: false, code, message }). */
/** Refus d'une fonction des campagnes : texte français rédigé en base pour l'écran, montré tel quel (règle 1 : PublicError). */
export class CampaignRefusal extends PublicError {
    constructor(message: string, readonly code: string, readonly status: number) {
        super(message, code, status);
        this.name = 'CampaignRefusal';
    }
}

const STATUS_BY_CODE: Readonly<Record<string, number>> = {
    FORBIDDEN: 403,
    NOT_PARTNER: 403,
    PASSWORD_CONFIRMATION_REQUIRED: 403,
    ADMIN_CODE_CONFIRMATION_REQUIRED: 403,
    NOT_FOUND: 404,
    NOT_DRAFT: 409,
    INVALID_STATE: 409,
    WEEKLY_LIMIT: 409,
    SENDER_EXISTS: 409,
    SENDER_RESERVED: 409,
    LAST_SENDER: 409,
    SMS_BUDGET_EXCEEDED: 409,
    SMS_QUOTA_EXCEEDED: 409,
    NO_RECIPIENTS: 409,
    OUTSIDE_WINDOW: 422,
};

export function refusalStatus(code: string): number {
    return STATUS_BY_CODE[code] ?? 400;
}

type RpcReply = { ok?: boolean; code?: string; message?: string } & Record<string, unknown>;

/** Appel d'une fonction des campagnes ; refus → CampaignRefusal, panne → Error (journalisée par l'appelant). */
export async function campaignRpc<T extends Record<string, unknown>>(fn: string, p: Record<string, unknown>): Promise<T> {
    const { data, error } = await getServiceRoleClient().rpc(fn, { p });
    if (error) throw new Error(`${fn} : ${error.code ?? ''} ${error.message}`.trim());
    const reply = data as RpcReply | null;
    if (!reply || typeof reply !== 'object') throw new Error(`${fn} : réponse vide`);
    if (reply.ok !== true) {
        const code = typeof reply.code === 'string' ? reply.code : 'REFUSED';
        throw new CampaignRefusal(typeof reply.message === 'string' ? reply.message : 'Action refusée.', code, refusalStatus(code));
    }
    return reply as T;
}

/** Réponse d'échec d'une route : refus montré tel quel, panne journalisée avec un message de repli. */
export function campaignFailure(context: string, err: unknown, fallback: { message: string; code: string }): NextResponse {
    if (err instanceof PublicError) {
        return NextResponse.json({ error: err.message, code: err.code ?? fallback.code }, { status: err.status ?? 400, headers: NO_STORE });
    }
    console.error(`[${context}]`, err instanceof Error ? err.message : String(err));
    return NextResponse.json({ error: fallback.message, code: fallback.code }, { status: 500, headers: NO_STORE });
}

/** Corps JSON validé ; refus 400 en français (le premier problème). */
export async function readCampaignBody<T>(req: Request, schema: z.ZodType<T>): Promise<T> {
    let body: unknown;
    try {
        body = await req.json();
    } catch {
        throw new PublicError('Demande illisible : rechargez la page, puis réessayez.', 'INVALID_BODY', 400);
    }
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
        const issue = parsed.error.issues[0];
        const field = String(issue?.path[0] ?? '');
        const code = field === 'reason' ? 'REASON_REQUIRED' : 'INVALID_INPUT';
        const message = issue?.code === 'unrecognized_keys' ? 'Demande invalide : champ non accepté.' : issue?.message ?? 'Demande invalide.';
        throw new PublicError(message, code, 400);
    }
    return parsed.data;
}

/** Session d'un organisateur (compte actif, rôle partenaire) ; la base revérifie la fiche validée. */
/**
 * Organisateur de la session, à partir du contrôle commun appelé par la route elle-même (requireActiveSession : compte ACTIF,
 * fiche SUSPENDU refusée pour toute écriture des campagnes, lib/auth/partner-fiche-guard.ts).
 */
export function partnerSession(active: Awaited<ReturnType<typeof requireActiveSession>>): { ok: true; userId: string } | { ok: false; response: NextResponse } {
    if (active.response) return { ok: false, response: active.response };
    const user = active.user;
    if (!user || !serverIsPartner(user)) {
        return { ok: false, response: NextResponse.json({ error: 'Accès réservé aux organisateurs.', code: 'NOT_PARTNER' }, { status: 403, headers: NO_STORE }) };
    }
    return { ok: true, userId: user.id };
}

export function appUrl(): string {
    return getServerEnv().NEXT_PUBLIC_APP_URL.replace(/\/+$/, '');
}

interface SettingsRow { banned_words: string[] | null; allowed_domains: string[] | null }

/** Règles de modération en vigueur (réglages du super-administrateur). */
export async function moderationRules(partner?: { phones: string[]; emails: string[] } | null): Promise<ModerationRules> {
    const { data, error } = await getServiceRoleClient().from('campaign_settings').select('banned_words, allowed_domains').eq('id', true).maybeSingle();
    if (error) throw new Error(`réglages des campagnes : ${error.message}`);
    const row = (data ?? null) as SettingsRow | null;
    if (!row) throw new Error('réglages des campagnes absents');
    return { bannedWords: row.banned_words ?? [], allowedDomains: row.allowed_domains ?? [], appUrl: appUrl(), partner: partner ?? null };
}

/** Coordonnées de l'organisateur (fiche et compte du gérant) : seules admises dans ses messages. */
export async function partnerContacts(userId: string): Promise<{ phones: string[]; emails: string[] }> {
    const supabase = getServiceRoleClient();
    const [{ data: pa, error: paErr }, { data: u, error: uErr }] = await Promise.all([
        supabase.from('partners').select('phone, email').eq('user_id', userId).order('created_at').limit(1).maybeSingle(),
        supabase.from('users').select('phone, email').eq('id', userId).maybeSingle(),
    ]);
    if (paErr) throw new Error(`fiche de l'organisateur : ${paErr.message}`);
    if (uErr) throw new Error(`compte de l'organisateur : ${uErr.message}`);
    const pick = (...v: Array<string | null | undefined>): string[] => v.filter((x): x is string => typeof x === 'string' && x.trim() !== '');
    return { phones: pick(pa?.phone, u?.phone), emails: pick(pa?.email, u?.email) };
}

export interface CampaignText { title: string; message: string; sms_text?: string | null; channels: readonly string[] }

/**
 * Modération et mesure du SMS d'une campagne ; refus → PublicError 400 (BANNED_WORD, FORBIDDEN_LINK, PERSONAL_DATA,
 * SMS_TOO_LONG). Rend le texte du SMS prêt (translittéré) à enregistrer.
 */
export function checkCampaignText(input: CampaignText, sender: string, rules: ModerationRules): { smsText: string | null } {
    const verdict = moderateAll([input.title, input.message, input.channels.includes('SMS') ? input.sms_text : null], rules);
    if (!verdict.ok) throw new PublicError(verdict.message, verdict.code, 400);
    if (!input.channels.includes('SMS')) return { smsText: null };
    const m = measureCampaignSms(sender, input.sms_text ?? '', rules.appUrl);
    if (!m.fits) {
        throw new PublicError(
            m.used === 0
                ? 'Écrivez le texte du SMS.'
                : `Le SMS dépasse un seul message : ${m.used} caractères pour ${m.room} possibles. Raccourcissez-le.`,
            'SMS_TOO_LONG', 400,
        );
    }
    return { smsText: m.body };
}

// ── Schémas communs ──────────────────────────────────────────────────────────

export const channelsField = z.array(z.enum(['IN_APP', 'PUSH', 'EMAIL', 'SMS'], { message: 'Canal inconnu.' }))
    .min(1, 'Choisissez au moins un canal.').max(4);

export const textFields = {
    title: z.string({ message: 'Écrivez un titre.' }).trim().min(3, 'Le titre compte au moins 3 caractères.').max(80, 'Le titre compte 80 caractères au plus.'),
    message: z.string({ message: 'Écrivez le message.' }).trim().min(3, 'Le message compte au moins 3 caractères.').max(1000, 'Le message compte 1 000 caractères au plus.'),
    sms_text: z.string().max(400, 'Le texte du SMS est trop long.').nullable().optional(),
};

const ISO_WITH_ZONE_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,6})?)?(?:Z|[+-]\d{2}:\d{2})$/;

/** Destinataires d'une campagne d'Event Village (public et filtres combinables). */
export const AudienceSchema = z.object({
    type: z.enum(['CLIENTS', 'PARTNERS', 'BOTH', 'AMBASSADORS'], { message: 'Choisissez les destinataires.' }),
    cities: z.array(z.string().trim().min(1).max(60)).max(30, '30 villes au plus.').optional(),
    activities: z.array(z.enum(['RESTAURANT', 'TRAITEUR', 'SALLE', 'ORGANISATEUR', 'PRESTATAIRE', 'PATISSERIE', 'ETABLISSEMENT_ALIMENTAIRE', 'AUTRE'])).max(8).optional(),
    subscriptions: z.array(z.enum(['ESSAI', 'ABONNE', 'EXPIRE', 'SANS_ESSAI'])).max(4).optional(),
    ambassador: z.enum(['ONLY', 'EXCLUDE']).nullable().optional(),
}).strict();

export const ConfirmSchema = z.object({
    mode: z.enum(['NOW', 'SCHEDULE'], { message: 'Choisissez « envoyer maintenant » ou « programmer ».' }),
    scheduled_at: z.string().max(40).regex(ISO_WITH_ZONE_RE, 'Date d’envoi illisible.').nullable().optional(),
}).strict();

export const ControlSchema = z.object({
    action: z.enum(['PAUSE', 'RESUME', 'CANCEL', 'SUSPEND'], { message: 'Action inconnue.' }),
    reason: z.string().max(500, 'Le motif est limité à 500 caractères.').optional(),
}).strict();

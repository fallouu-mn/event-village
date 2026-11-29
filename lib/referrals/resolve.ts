import { getServiceRoleClient } from '@/lib/supabase/server';
import { normalizeReferralCode } from '@/lib/referrals/invite';
import { reserveQuota, type QuotaResult } from '@/lib/security/quota';

/**
 * Lot 13c-1 — code de parrainage (nouveau ou ancien code tiré du numéro) → parrain, par public.referral_code_resolve
 * (rôle de service). Un compte suspendu ou supprimé ne parraine plus (found false). `label` (prénom et initiale) est null
 * pour un ancien code : sinon un numéro suffirait à lire le prénom de son titulaire. Jamais de numéro.
 * Une lecture en échec lève une erreur (l'appelant répond par sa propre phrase) : jamais « code inconnu » par défaut.
 */
export type ReferralSponsor =
    | { found: false }
    | { found: true; sponsorId: string; referralStatus: 'STANDARD' | 'AMBASSADEUR'; legacy: boolean; label: string | null };

export async function resolveReferralCode(raw: string | null | undefined): Promise<ReferralSponsor> {
    const code = normalizeReferralCode(raw);
    if (!code) return { found: false };
    const { data, error } = await getServiceRoleClient().rpc('referral_code_resolve', { p_code: code });
    if (error) throw new Error(`referral_code_resolve : ${error.message}`);
    const r = (data ?? {}) as { found?: unknown; sponsor_id?: unknown; referral_status?: unknown; legacy?: unknown; label?: unknown };
    if (r.found !== true || typeof r.sponsor_id !== 'string') return { found: false };
    return {
        found: true,
        sponsorId: r.sponsor_id,
        referralStatus: r.referral_status === 'AMBASSADEUR' ? 'AMBASSADEUR' : 'STANDARD',
        legacy: r.legacy === true,
        label: typeof r.label === 'string' && r.label.trim() ? r.label : null,
    };
}

/**
 * Vérifications de code par adresse et par heure (même compteur pour GET /api/referrals/code, /api/auth/register et
 * l'appel 2 de /api/partner/register : correctifs de la contre-vérification du lot 13c-1, T2) : assez pour corriger une
 * faute de frappe, trop peu pour essayer des codes (31^6 codes nouveaux).
 */
export const REFERRAL_CODE_CHECKS_PER_IP_HOUR = 30;

/** Réserve une vérification de code pour cette adresse (refus 429, ou 503 si la garde est indisponible : jamais de passage). */
export async function reserveReferralCodeCheck(ip: string | null): Promise<QuotaResult> {
    return reserveQuota(
        [{ scope: 'referral_code_check_ip', bucket: ip ?? 'unknown', windowSecs: 3600, max: REFERRAL_CODE_CHECKS_PER_IP_HOUR }],
        'vérification d’un code de parrainage',
    );
}

/** Corps du refus 429 (même phrase partout ; le formulaire reste tel quel). */
export const REFERRAL_CODE_RATE_LIMITED = {
    error: 'Trop de vérifications de code depuis cette connexion. Réessayez plus tard.',
    code: 'REFERRAL_CODE_RATE_LIMITED',
} as const;

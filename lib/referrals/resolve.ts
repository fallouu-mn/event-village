import { getServiceRoleClient } from '@/lib/supabase/server';
import { normalizeReferralCode } from '@/lib/referrals/invite';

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

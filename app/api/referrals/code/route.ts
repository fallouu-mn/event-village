import { NextRequest, NextResponse } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { reserveQuota } from '@/lib/security/quota';
import { quotaRefusalResponse } from '@/lib/security/quota-http';
import { getClientIp } from '@/lib/security/client-ip';
import { normalizeReferralCode } from '@/lib/referrals/invite';
import { resolveReferralCode } from '@/lib/referrals/resolve';

export const dynamic = 'force-dynamic';

/** Vérifications de code par adresse et par heure : assez pour corriger une faute de frappe, trop peu pour essayer des codes. */
const REFERRAL_CODE_CHECKS_PER_IP_HOUR = 30;

/**
 * GET /api/referrals/code?code=… — lot 13c-1 : à l'inscription pro (lien « Inviter un prestataire » ou code saisi), dire
 * tout de suite si le code est reconnu et qui invite (« Invitée par Awa D. »). Sans compte (la personne n'est pas encore
 * inscrite).
 *  - quota par adresse en base (referral_code_check_ip : 30 par heure ; garde indisponible → 503, jamais de passage) ;
 *  - 200 { valid: false } pour un code inconnu ou d'un compte suspendu ou supprimé ;
 *  - 200 { valid: true, sponsor: « Awa D. » | null } : prénom et initiale seulement ; null pour un ancien code tiré du
 *    numéro (sinon un numéro suffirait à lire un prénom) ; jamais le numéro, le nom complet ni l'identifiant du compte ;
 *  - un code nouveau compte 31^6 possibilités (environ 887 millions) : 30 essais par heure n'en devinent aucun.
 * L'inscription revérifie le code elle-même : cette réponse n'ouvre aucun droit.
 */
export async function GET(req: NextRequest) {
    try {
        const code = normalizeReferralCode(new URL(req.url).searchParams.get('code'));
        if (!code) {
            return NextResponse.json({ error: 'Saisissez un code d’invitation.', code: 'REFERRAL_CODE_REQUIRED' }, { status: 400 });
        }
        const quota = await reserveQuota(
            [{ scope: 'referral_code_check_ip', bucket: getClientIp(req) ?? 'unknown', windowSecs: 3600, max: REFERRAL_CODE_CHECKS_PER_IP_HOUR }],
            'vérification d’un code de parrainage',
        );
        if (!quota.allowed) {
            return quotaRefusalResponse(quota, {
                error: 'Trop de vérifications de code depuis cette connexion. Réessayez plus tard.',
                code: 'REFERRAL_CODE_RATE_LIMITED',
            });
        }
        const sponsor = await resolveReferralCode(code);
        const res = NextResponse.json(sponsor.found ? { valid: true, sponsor: sponsor.label } : { valid: false });
        res.headers.set('Cache-Control', 'no-store');
        return res;
    } catch (err: unknown) {
        return apiFailure('GET /api/referrals/code', err, { message: 'Vérification du code momentanément impossible. Réessayez.', code: 'REFERRAL_CODE_CHECK_FAILED' });
    }
}

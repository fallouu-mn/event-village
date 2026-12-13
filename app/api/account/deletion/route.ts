import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { apiFailure, PublicError } from '@/lib/api/public-error';
import { requireActiveSession, requireVerifiedPhone } from '@/lib/auth/session';
import { otpFailureMessage, verifyStoredOtp } from '@/lib/auth/otp-store';
import { deletionStatusFor } from '@/lib/account/deletion-preconditions';
import { AdminService } from '@/lib/admin/admin.service';
import { getServerEnv } from '@/lib/env';
import { reserveQuota } from '@/lib/security/quota';
import { quotaRefusalResponse } from '@/lib/security/quota-http';
import { normalizePhoneNumber } from '@/lib/validations/auth';

export const dynamic = 'force-dynamic';

const CONTEXT = 'POST /api/account/deletion';
const FALLBACK = { message: 'La suppression du compte n’a pas pu aboutir. Réessayez dans un instant.', code: 'ACCOUNT_DELETION_FAILED' };
const NO_STORE = { 'Cache-Control': 'no-store' };
const OTP_REFUSAL_CODE = { INVALID: 'INVALID_CODE', EXPIRED: 'CODE_EXPIRED', TOO_MANY_ATTEMPTS: 'TOO_MANY_ATTEMPTS' } as const;

const ConfirmSchema = z.object({
    code: z.string().regex(/^\d{6}$/, 'Code à 6 chiffres attendu.'),
    acknowledgeUpcomingTickets: z.boolean().optional().default(false),
});

/**
 * GET /api/account/deletion — lot 13g-1 (décision 7) : conditions de la suppression du compte
 * (argent retirable, retrait en cours, dette, événement organisé à venir, numéro vérifié) et
 * nombre de billets à venir (avertissement, jamais bloquant). Lecture seule.
 */
export async function GET(req: NextRequest) {
    const session = await requireActiveSession(req);
    if (session.response) return session.response;
    try {
        const status = await deletionStatusFor(session.user.id);
        return NextResponse.json(status, { headers: NO_STORE });
    } catch (err) {
        return apiFailure('GET /api/account/deletion', err, { message: 'Vérification des conditions de suppression momentanément impossible.', code: 'DELETION_STATUS_UNAVAILABLE' });
    }
}

/**
 * POST /api/account/deletion { code, acknowledgeUpcomingTickets } — suppression du compte par son
 * titulaire, après code SMS au numéro du compte (objet ACCOUNT_DELETION, 10 minutes). Les conditions
 * sont revérifiées au moment de l'acte ; les billets à venir exigent une reconnaissance explicite.
 * L'effacement réutilise le moteur d'anonymisation admin (AdminService.anonymizeUser, selfService) :
 * profil effacé, sessions révoquées partout, historique financier conservé anonymisé.
 */
export async function POST(req: NextRequest) {
    const session = await requireActiveSession(req);
    if (session.response) return session.response;
    const { user } = session;

    const unverified = requireVerifiedPhone(user);
    if (unverified) return unverified;
    if (!user.phone) {
        return NextResponse.json({ error: 'Aucun numéro de téléphone sur votre compte.', code: 'PHONE_REQUIRED' }, { status: 400, headers: NO_STORE });
    }
    const phone = normalizePhoneNumber(user.phone);

    let body: unknown;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ error: 'Demande illisible. Rechargez la page, puis réessayez.', code: 'INVALID_BODY' }, { status: 400, headers: NO_STORE });
    }
    const parsed = ConfirmSchema.safeParse(body);
    if (!parsed.success) {
        return NextResponse.json({ error: parsed.error.issues[0]?.message ?? 'Données invalides.', code: 'INVALID_FIELD' }, { status: 400, headers: NO_STORE });
    }

    try {
        const quota = await reserveQuota(
            [{ scope: 'otp_verify_phone', bucket: phone, windowSecs: 900, max: getServerEnv().VERIFY_OTP_PER_PHONE_15MIN }],
            'vérification du code de suppression de compte',
        );
        if (!quota.allowed) {
            return quotaRefusalResponse(quota, { error: 'Trop de tentatives de vérification pour ce numéro. Réessayez plus tard.', code: 'OTP_VERIFY_RATE_LIMITED' });
        }

        const check = await verifyStoredOtp(phone, parsed.data.code, 'ACCOUNT_DELETION');
        if (!check.ok) {
            const { message, status } = otpFailureMessage(check.reason);
            return apiFailure(CONTEXT, new PublicError(message, OTP_REFUSAL_CODE[check.reason], status), FALLBACK);
        }

        // Recontrôle au moment de l'acte : un retrait ou un événement a pu arriver depuis le code.
        const status = await deletionStatusFor(user.id);
        if (!status.canDelete) {
            return NextResponse.json({
                error: status.blockers[0]?.message ?? 'La suppression est impossible pour le moment.',
                code: 'DELETION_BLOCKED',
                blockers: status.blockers,
            }, { status: 409, headers: NO_STORE });
        }
        if (status.upcomingTicketsCount > 0 && !parsed.data.acknowledgeUpcomingTickets) {
            return NextResponse.json({
                error: `Vous avez encore ${status.upcomingTicketsCount} billet(s) à venir : après la suppression, vous ne pourrez plus les utiliser depuis ce compte. Confirmez pour continuer.`,
                code: 'UPCOMING_TICKETS_NOT_ACKNOWLEDGED',
                upcomingTicketsCount: status.upcomingTicketsCount,
            }, { status: 409, headers: NO_STORE });
        }

        await AdminService.anonymizeUser(user.id, { id: user.id, role: user.role || 'CLIENT' }, { selfService: true });
        return NextResponse.json({ ok: true, message: 'Votre compte est supprimé. Vos informations personnelles sont effacées et toutes vos sessions sont fermées.' }, { headers: NO_STORE });
    } catch (err) {
        return apiFailure(CONTEXT, err, FALLBACK);
    }
}

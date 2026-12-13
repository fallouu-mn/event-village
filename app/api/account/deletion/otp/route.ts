import { NextRequest, NextResponse } from 'next/server';
import { randomInt } from 'crypto';
import { requireActiveSession, requireVerifiedPhone } from '@/lib/auth/session';
import { storeOtp } from '@/lib/auth/otp-store';
import { deletionStatusFor } from '@/lib/account/deletion-preconditions';
import { mTargetService } from '@/lib/sms/mtarget.service';
import { reserveSms } from '@/lib/sms/sms-guard';
import { smsRefusalResponse } from '@/lib/sms/sms-http';
import { getClientIp } from '@/lib/security/client-ip';
import { normalizePhoneNumber } from '@/lib/validations/auth';

export const dynamic = 'force-dynamic';

const NO_STORE = { 'Cache-Control': 'no-store' };

/**
 * POST /api/account/deletion/otp — lot 13g-1 (décision 7) : code SMS de suppression du compte.
 * Le code part au numéro DU COMPTE (jamais un numéro fourni), objet ACCOUNT_DELETION (10 minutes).
 * Les conditions sont revérifiées avant l'envoi : aucun SMS facturé si la suppression est bloquée.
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

    let status;
    try {
        status = await deletionStatusFor(user.id);
    } catch (err) {
        console.error('[POST /api/account/deletion/otp] conditions illisibles :', err instanceof Error ? err.message : String(err));
        return NextResponse.json({ error: 'Vérification des conditions momentanément impossible. Réessayez dans un instant.', code: 'DELETION_STATUS_UNAVAILABLE' }, { status: 500, headers: NO_STORE });
    }
    if (!status.canDelete) {
        return NextResponse.json({
            error: status.blockers[0]?.message ?? 'La suppression est impossible pour le moment.',
            code: 'DELETION_BLOCKED',
            blockers: status.blockers,
        }, { status: 409, headers: NO_STORE });
    }

    const reserved = await reserveSms(phone, { category: 'OTP', audience: 'ACCOUNT', ip: getClientIp(req) });
    if (!reserved.ok) return smsRefusalResponse(reserved.refusal);

    const code = randomInt(100000, 1000000).toString();
    let otpId: string;
    try {
        otpId = await storeOtp(phone, code, new Date(Date.now() + 10 * 60 * 1000), 'ACCOUNT_DELETION');
    } catch (err) {
        console.error('[POST /api/account/deletion/otp] enregistrement du code impossible :', err instanceof Error ? err.message : String(err));
        return NextResponse.json({ error: 'Impossible de préparer le code de suppression. Réessayez.' }, { status: 500, headers: NO_STORE });
    }

    const sent = await mTargetService.sendOtp(phone, code, {
        reservation: reserved.reservation,
        purpose: 'ACCOUNT_DELETION',
        log: { type: 'OTP_ACCOUNT_DELETION', ref: otpId, userId: user.id, actorId: user.id },
    });
    if (!sent.success) {
        console.error('[POST /api/account/deletion/otp] envoi du SMS impossible :', sent.error);
        return NextResponse.json({ error: 'Impossible d’envoyer le code par SMS. Réessayez.' }, { status: 502, headers: NO_STORE });
    }

    return NextResponse.json({
        ok: true,
        sent: true,
        message: 'Code de suppression envoyé par SMS au numéro de votre compte.',
        upcomingTicketsCount: status.upcomingTicketsCount,
    }, { headers: NO_STORE });
}

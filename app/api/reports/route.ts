import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { requireActiveSession } from '@/lib/auth/session';
import { reserveQuota } from '@/lib/security/quota';
import { rpcWithRetry } from '@/lib/payments/rpc';
import { REPORT_QUOTA, REPORT_REASONS, REPORT_TARGETS } from '@/lib/legal/reports';

export const dynamic = 'force-dynamic';

const Schema = z.object({
    targetType: z.enum(REPORT_TARGETS),
    targetId: z.string().uuid(),
    reason: z.enum(REPORT_REASONS),
    details: z.string().trim().max(1000).optional(),
});

/**
 * POST /api/reports — signaler une fiche (événement, salle, établissement, plat) : lot « Légal A », écart G28 (loi
 * n° 2008-08, art. 3-5). Compte actif exigé (accusé de réception dans la cloche) ; quota par compte (5 par heure, 20 par
 * jour) avant toute écriture ; la base vérifie la fiche, n'ouvre qu'un signalement par compte et par fiche, prévient les
 * administrateurs qui modèrent et envoie l'accusé de réception (content_report_create).
 */
export async function POST(req: NextRequest) {
    const session = await requireActiveSession(req);
    if (session.response) return session.response;
    let body: unknown;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ error: 'Demande illisible. Rechargez la page, puis réessayez.', code: 'INVALID_REPORT' }, { status: 400 });
    }
    const parsed = Schema.safeParse(body);
    if (!parsed.success) {
        const reasonIssue = parsed.error.issues.some((i) => i.path[0] === 'reason');
        return NextResponse.json({ error: reasonIssue ? 'Choisissez un motif.' : 'Page à signaler introuvable.', code: reasonIssue ? 'REASON_REQUIRED' : 'INVALID_REPORT' }, { status: 400 });
    }
    const quota = await reserveQuota([
        { scope: 'content_report_user', bucket: session.user.id, windowSecs: 3600, max: REPORT_QUOTA.perHour },
        { scope: 'content_report_user', bucket: session.user.id, windowSecs: 86_400, max: REPORT_QUOTA.perDay },
    ], 'signalement');
    if (!quota.allowed) {
        return quota.reason === 'EXCEEDED'
            ? NextResponse.json({ error: 'Vous avez envoyé beaucoup de signalements : réessayez plus tard.', code: 'REPORT_RATE_LIMITED', retryAfterSeconds: quota.retryAfterSeconds }, { status: 429 })
            : NextResponse.json({ error: 'Signalement momentanément indisponible. Réessayez dans un instant.', code: 'REPORT_GUARD_UNAVAILABLE' }, { status: 503 });
    }
    const { data, error } = await rpcWithRetry<{ ok: boolean; code?: string; message?: string; id?: string; duplicate?: boolean }>('content_report_create', {
        p: {
            reporter_id: session.user.id, target_type: parsed.data.targetType, target_id: parsed.data.targetId,
            reason: parsed.data.reason, details: parsed.data.details ?? null,
        },
    });
    if (error || !data) {
        console.error('[POST /api/reports] enregistrement impossible :', error?.message);
        return NextResponse.json({ error: 'Signalement non envoyé. Réessayez dans un instant.', code: 'REPORT_FAILED' }, { status: 500 });
    }
    if (!data.ok) {
        const status = data.code === 'TARGET_NOT_FOUND' ? 404 : data.code === 'ACCOUNT_INACTIVE' ? 403 : 400;
        return NextResponse.json({ error: data.message, code: data.code }, { status });
    }
    return NextResponse.json({ ok: true, id: data.id, duplicate: data.duplicate === true }, { status: data.duplicate ? 200 : 201 });
}

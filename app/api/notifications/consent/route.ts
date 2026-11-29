import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { requireActiveSession } from '@/lib/auth/session';
import { rpcWithRetry } from '@/lib/payments/rpc';
import { getServiceRoleClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

const NO_STORE = { 'Cache-Control': 'no-store' };
const PutSchema = z.object({ accept: z.boolean() });

/**
 * Lot « Légal B » (G16, G17, Q19) — accord pour les avis facultatifs (rappels, nouveautés).
 *  - GET : { accepted, since } (users.optional_consent_at) ;
 *  - PUT { accept } : pose ou retire l'accord et active (ou coupe) d'un coup tous les sujets facultatifs sur tous les
 *    canaux (notif_optional_consent_set). Les avis indispensables ne changent pas.
 */
export async function GET(req: NextRequest) {
    const session = await requireActiveSession(req, { allowStatuses: ['ACTIF', 'EN_ATTENTE'] });
    if (session.response) return session.response;
    const { data, error } = await getServiceRoleClient().from('users').select('optional_consent_at').eq('id', session.user.id).maybeSingle();
    if (error) {
        console.error('[GET /api/notifications/consent] lecture impossible :', error.message);
        return NextResponse.json({ error: 'Réglage momentanément indisponible. Réessayez dans un instant.' }, { status: 503, headers: NO_STORE });
    }
    const since = (data as { optional_consent_at?: string | null } | null)?.optional_consent_at ?? null;
    return NextResponse.json({ accepted: since !== null, since }, { headers: NO_STORE });
}

export async function PUT(req: NextRequest) {
    const session = await requireActiveSession(req, { allowStatuses: ['ACTIF', 'EN_ATTENTE'] });
    if (session.response) return session.response;
    let raw: unknown;
    try {
        raw = await req.json();
    } catch {
        return NextResponse.json({ error: 'Demande illisible. Rechargez la page, puis réessayez.', code: 'INVALID_BODY' }, { status: 400, headers: NO_STORE });
    }
    const parsed = PutSchema.safeParse(raw);
    if (!parsed.success) return NextResponse.json({ error: 'Choix inconnu.', code: 'INVALID_BODY' }, { status: 400, headers: NO_STORE });
    const { data, error } = await rpcWithRetry<{ ok?: boolean }>('notif_optional_consent_set', { p_user: session.user.id, p_accept: parsed.data.accept });
    if (error || data?.ok !== true) {
        console.error('[PUT /api/notifications/consent] enregistrement impossible :', error?.message ?? JSON.stringify(data));
        return NextResponse.json({ error: 'Réglage non enregistré. Réessayez dans un instant.' }, { status: 503, headers: NO_STORE });
    }
    return NextResponse.json({ ok: true, accepted: parsed.data.accept }, { headers: NO_STORE });
}

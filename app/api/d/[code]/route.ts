import { NextRequest, NextResponse } from 'next/server';
import { STOP_CODE_RE } from '@/lib/campaigns/sms';
import { campaignFailure, campaignRpc, NO_STORE } from '@/lib/campaigns/server';
import { reserveQuota } from '@/lib/security/quota';
import { getClientIp } from '@/lib/security/client-ip';

export const dynamic = 'force-dynamic';

/**
 * Lot 13f-1 — désabonnement d'une campagne en un clic, SANS connexion (lien court signé de chaque e-mail et SMS).
 *
 * POST /api/d/<code> :
 *  - { action: 'STOP' | 'UNDO' } (page /d/<code>) : arrête ce type de message (Event Village : « Nouveautés d'Event
 *    Village » sur les quatre canaux ; organisateur : ses messages seulement), ou revient en arrière ;
 *  - « List-Unsubscribe=One-Click » (messagerie, RFC 8058) : arrêt.
 * La base vérifie la signature du code (lien falsifié : refus), rend un lien rejoué sans effet et journalise
 * (public.campaign_stop). Aucune donnée personnelle dans la réponse : le nom de l'émetteur seulement. Au plus 30 essais par
 * quart d'heure et par adresse (deviner un code ne sert à rien : 62⁸ possibilités, signature en plus). Aucun GET : un
 * lecteur de liens qui ouvre l'adresse ne désabonne personne.
 */
const INVALID = { error: 'Ce lien n’est pas valable.', code: 'INVALID_LINK' } as const;

async function readAction(req: NextRequest): Promise<'STOP' | 'UNDO' | null> {
    const type = (req.headers.get('content-type') ?? '').toLowerCase();
    try {
        if (type.includes('application/json')) {
            const body = (await req.json()) as { action?: unknown } | null;
            return body?.action === 'STOP' || body?.action === 'UNDO' ? body.action : null;
        }
        const text = (await req.text()).trim();
        return /^List-Unsubscribe=One-Click$/i.test(text) ? 'STOP' : null;
    } catch {
        return null;
    }
}

export async function POST(req: NextRequest, context: { params: Promise<{ code: string }> }) {
    const { code } = await context.params;
    if (!STOP_CODE_RE.test(code)) return NextResponse.json(INVALID, { status: 404, headers: NO_STORE });
    const ip = getClientIp(req);
    if (ip) {
        const quota = await reserveQuota([{ scope: 'campaign_stop_ip', bucket: ip, windowSecs: 900, max: 30 }], 'désabonnement des campagnes');
        if (!quota.allowed) {
            return NextResponse.json(
                { error: 'Trop d’essais : réessayez dans quelques minutes.', code: 'RATE_LIMITED' },
                { status: 429, headers: { ...NO_STORE, 'Retry-After': String(quota.reason === 'EXCEEDED' ? quota.retryAfterSeconds : 60) } },
            );
        }
    }
    const action = await readAction(req);
    if (!action) return NextResponse.json({ error: 'Demande illisible.', code: 'INVALID_INPUT' }, { status: 400, headers: NO_STORE });
    try {
        const r = await campaignRpc<{ scope: string; name: string; stopped: boolean; changed: boolean }>('campaign_stop', { code, action });
        return NextResponse.json(
            { success: true, scope: r.scope, name: r.name, stopped: r.stopped, changed: r.changed },
            { headers: NO_STORE },
        );
    } catch (err) {
        const res = campaignFailure('POST /api/d/[code]', err, { message: 'Désabonnement momentanément impossible. Réessayez dans un instant.', code: 'STOP_UNAVAILABLE' });
        if (res.status === 400) return NextResponse.json(INVALID, { status: 404, headers: NO_STORE });
        return res;
    }
}

import { NextRequest, NextResponse } from 'next/server';
import { recordAppError } from '@/lib/observability/app-errors.server';

export const dynamic = 'force-dynamic';

/**
 * POST /api/client-error — lot « Préparation de la production ».
 * Reçoit les erreurs des navigateurs (script inline du layout racine et pages
 * d'erreur), sans session. Quota anti-abus par processus : 10 rapports par
 * minute et par adresse IP, 600 par minute au total ; corps de 4 Ko au plus.
 * Toujours 204 hors quota et corps trop gros : la route ne sert ni d'oracle
 * ni de vecteur. Le message est assaini côté serveur (jamais de numéro,
 * d'e-mail, de code ou de jeton conservé) par lib/observability.
 */
const MAX_BODY_BYTES = 4 * 1024;
const PER_IP_LIMIT = 10;
const GLOBAL_LIMIT = 600;
const WINDOW_MS = 60_000;

const hitsByIp = new Map<string, number[]>();

function clientIp(req: NextRequest): string {
    const forwarded = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
    if (forwarded) return forwarded.slice(0, 64);
    return (req.headers.get('x-real-ip') ?? 'inconnue').slice(0, 64);
}

function quotaExceeded(req: NextRequest, now: number): boolean {
    const ip = clientIp(req);
    const cutoff = now - WINDOW_MS;
    let globalHits = 0;
    for (const [key, stamps] of hitsByIp) {
        const fresh = stamps.filter((t) => t > cutoff);
        if (fresh.length === 0) hitsByIp.delete(key);
        else {
            hitsByIp.set(key, fresh);
            globalHits += fresh.length;
        }
    }
    if (globalHits >= GLOBAL_LIMIT) return true;
    const own = hitsByIp.get(ip) ?? [];
    if (own.length >= PER_IP_LIMIT) return true;
    own.push(now);
    hitsByIp.set(ip, own);
    return false;
}

export async function POST(req: NextRequest) {
    const announced = Number(req.headers.get('content-length') ?? '');
    if (Number.isFinite(announced) && announced > MAX_BODY_BYTES) return new NextResponse(null, { status: 413 });
    if (quotaExceeded(req, Date.now())) return new NextResponse(null, { status: 429 });
    let raw: string;
    try {
        raw = await req.text();
    } catch {
        return new NextResponse(null, { status: 204 });
    }
    if (raw.length > MAX_BODY_BYTES) return new NextResponse(null, { status: 413 });
    let body: unknown;
    try {
        body = JSON.parse(raw);
    } catch {
        return new NextResponse(null, { status: 204 });
    }
    if (!body || typeof body !== 'object') return new NextResponse(null, { status: 204 });
    const fields = body as Record<string, unknown>;
    if (typeof fields.message !== 'string' || fields.message.trim() === '') {
        return new NextResponse(null, { status: 204 });
    }
    await recordAppError({
        source: 'CLIENT',
        name: typeof fields.name === 'string' ? fields.name : undefined,
        message: fields.message.slice(0, 500),
        path: typeof fields.path === 'string' ? fields.path : undefined,
    });
    return new NextResponse(null, { status: 204 });
}

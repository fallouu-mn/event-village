import { NextResponse } from 'next/server';
import { buildAndroidAssetLinks, deepLinkEnvFromProcess } from '@/lib/mobile/deep-links';

export const dynamic = 'force-dynamic';

/** Lot 13g-1 (décision 8) : association Android des liens du site vers l'application. 404 sans configuration. */
export function GET() {
    const body = buildAndroidAssetLinks(deepLinkEnvFromProcess());
    if (!body) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(body, { headers: { 'Cache-Control': 'public, max-age=3600' } });
}

import { NextResponse } from 'next/server';
import { buildAppleAppSiteAssociation, deepLinkEnvFromProcess } from '@/lib/mobile/deep-links';

export const dynamic = 'force-dynamic';

/** Lot 13g-1 (décision 8) : association iOS des liens du site vers l'application. 404 sans configuration. */
export function GET() {
    const body = buildAppleAppSiteAssociation(deepLinkEnvFromProcess());
    if (!body) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(body, { headers: { 'Cache-Control': 'public, max-age=3600' } });
}

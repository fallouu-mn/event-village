import { NextRequest, NextResponse } from 'next/server';
import { LEGAL_PAGES, formatLegalDate, legalDocumentVersion, type LegalKind } from '@/lib/legal/legal.server';

export const dynamic = 'force-dynamic';

/**
 * GET /api/legal/<texte>/<version> — téléchargement d'une version publiée d'un texte légal (consigne du lot « Légal A »,
 * point 1 : chaque version publiée est conservée et téléchargeable). Public, sans session : ce sont des textes publics.
 * Fichier texte (UTF-8), champs remplis par les informations légales d'aujourd'hui. 404 si le texte ou la version
 * n'existe pas.
 */
export async function GET(_req: NextRequest, ctx: { params: Promise<{ doc: string; version: string }> }) {
    const { doc, version } = await ctx.params;
    const kind = (Object.keys(LEGAL_PAGES) as LegalKind[]).find((k) => LEGAL_PAGES[k].file === doc);
    if (!kind || !/^[0-9]{1,3}\.[0-9]{1,3}$/.test(version)) {
        return NextResponse.json({ error: 'Page introuvable.', code: 'NOT_FOUND' }, { status: 404 });
    }
    try {
        const found = await legalDocumentVersion(kind, version);
        if (!found) return NextResponse.json({ error: 'Page introuvable.', code: 'NOT_FOUND' }, { status: 404 });
        const head = `Event Village — ${LEGAL_PAGES[kind].title}\nVersion ${found.version} du ${formatLegalDate(found.publishedAt)}\n\n`;
        return new NextResponse(head + found.content, {
            status: 200,
            headers: {
                'Content-Type': 'text/plain; charset=utf-8',
                'Content-Disposition': `attachment; filename="event-village-${LEGAL_PAGES[kind].file}-v${found.version}.txt"`,
                'Cache-Control': 'no-store',
            },
        });
    } catch (err) {
        console.error('[GET /api/legal] lecture impossible :', err instanceof Error ? err.message : String(err));
        return NextResponse.json({ error: 'Texte momentanément indisponible. Réessayez dans un instant.', code: 'LEGAL_UNAVAILABLE' }, { status: 503 });
    }
}

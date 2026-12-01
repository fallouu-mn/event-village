import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { rpcWithRetry } from '@/lib/payments/rpc';
import { LEGAL_KEYS } from '@/lib/legal/settings';

export const dynamic = 'force-dynamic';

/**
 * Lot « Légal A » — informations légales et textes légaux, côté administration (décisions Q1, Q2, Q5, Q16, Q20 du 29/11).
 *  - GET (permission settings.read) : réglages « Informations légales », 50 derniers changements, versions publiées des
 *    trois textes (avec le contenu brut de la version en vigueur), résultat du contrôle de mise en ligne ;
 *  - PUT { key, value } (super-administrateur) : legal_setting_set ;
 *  - POST { kind, version, content, notes } (super-administrateur) : publication d'une nouvelle version d'un texte
 *    (legal_document_publish ; jamais une version existante modifiée).
 * La base reste la seule garde (super-administrateur actif, valeurs).
 */

type Row = Record<string, unknown>;

export async function GET(req: NextRequest) {
    const auth = await verifyAdminAuth(req, { requiredPermission: 'settings.read' });
    if (!auth.authorized) return auth.errorResponse!;
    const supabase = getServiceRoleClient();
    const [settings, history, documents, check] = await Promise.all([
        supabase.from('legal_settings').select('key, value, updated_at').order('key'),
        supabase.from('legal_settings_history').select('key, old_value, new_value, changed_by, changed_at').order('changed_at', { ascending: false }).limit(50),
        supabase.from('legal_documents').select('kind, version, published_at, notes, content').order('published_at', { ascending: false }),
        supabase.rpc('legal_launch_check'),
    ]);
    const failed = settings.error ?? history.error ?? documents.error ?? check.error;
    if (failed) {
        console.error('[API /api/admin/legal] lecture impossible :', failed.message);
        return NextResponse.json({ error: 'Informations légales indisponibles.' }, { status: 500 });
    }
    const authorIds = [...new Set(((history.data ?? []) as Row[]).map((h) => h.changed_by).filter((id): id is string => typeof id === 'string'))];
    const names = new Map<string, string>();
    if (authorIds.length > 0) {
        const { data: authors, error } = await supabase.from('users').select('id, first_name, last_name').in('id', authorIds);
        if (error) {
            console.error('[API /api/admin/legal] auteurs illisibles :', error.message);
            return NextResponse.json({ error: 'Informations légales indisponibles.' }, { status: 500 });
        }
        for (const a of authors ?? []) names.set(String(a.id), `${a.first_name ?? ''} ${a.last_name ?? ''}`.trim() || 'Compte sans nom');
    }
    // Contenu brut : seulement la version en vigueur de chaque texte (base d'une nouvelle version)
    const seen = new Set<string>();
    const docs = ((documents.data ?? []) as Row[]).map((d) => {
        const current = !seen.has(String(d.kind));
        seen.add(String(d.kind));
        return { kind: d.kind, version: d.version, published_at: d.published_at, notes: d.notes, current, content: current ? d.content : undefined };
    });
    return NextResponse.json({
        settings: settings.data ?? [],
        history: ((history.data ?? []) as Row[]).map((h) => ({ ...h, author: h.changed_by ? (names.get(String(h.changed_by)) ?? 'Compte supprimé') : 'Automatique' })),
        documents: docs,
        launch: check.data,
        superadmin: auth.user?.role === 'SUPERADMIN',
    });
}

const PutSchema = z.object({
    key: z.string().refine((k) => LEGAL_KEYS.includes(k), 'Réglage inconnu.'),
    value: z.string().max(500),
});

export async function PUT(req: NextRequest) {
    const auth = await verifyAdminAuth(req, { requireSuperadmin: true });
    if (!auth.authorized) return auth.errorResponse!;
    let body: unknown;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ error: 'Demande illisible. Rechargez la page, puis réessayez.' }, { status: 400 });
    }
    const parsed = PutSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: 'Réglage ou valeur invalide (500 caractères au plus).' }, { status: 400 });
    const { data, error } = await rpcWithRetry<{ ok: boolean; code?: string; message?: string; key?: string; value?: string }>('legal_setting_set', {
        p_actor: auth.user!.id, p_key: parsed.data.key, p_value: parsed.data.value,
    });
    if (error || !data) {
        console.error('[API /api/admin/legal] écriture impossible :', error?.message);
        return NextResponse.json({ error: 'Réglage non enregistré.' }, { status: 500 });
    }
    if (!data.ok) return NextResponse.json({ error: data.message, code: data.code }, { status: data.code === 'FORBIDDEN' ? 403 : 400 });
    return NextResponse.json({ ok: true, key: data.key, value: data.value });
}

const PostSchema = z.object({
    kind: z.enum(['CONDITIONS', 'CONFIDENTIALITE', 'MENTIONS']),
    version: z.string().regex(/^[0-9]{1,3}\.[0-9]{1,3}$/, 'Numéro de version au format 1.1 ou 2.0.'),
    content: z.string().min(200).max(300_000),
    notes: z.string().trim().max(1000).optional(),
});

export async function POST(req: NextRequest) {
    const auth = await verifyAdminAuth(req, { requireSuperadmin: true });
    if (!auth.authorized) return auth.errorResponse!;
    let body: unknown;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ error: 'Demande illisible. Rechargez la page, puis réessayez.' }, { status: 400 });
    }
    const parsed = PostSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: 'Texte, numéro de version (1.1, 2.0…) ou contenu invalide.' }, { status: 400 });
    const { data, error } = await rpcWithRetry<{ ok: boolean; code?: string; message?: string; id?: string; version?: string }>('legal_document_publish', {
        p_actor: auth.user!.id, p_kind: parsed.data.kind, p_version: parsed.data.version, p_content: parsed.data.content,
        p_notes: parsed.data.notes ?? null,
    });
    if (error || !data) {
        console.error('[API /api/admin/legal] publication impossible :', error?.message);
        return NextResponse.json({ error: 'Texte non publié.' }, { status: 500 });
    }
    if (!data.ok) return NextResponse.json({ error: data.message, code: data.code }, { status: data.code === 'FORBIDDEN' ? 403 : 400 });
    return NextResponse.json({ ok: true, id: data.id, version: data.version }, { status: 201 });
}

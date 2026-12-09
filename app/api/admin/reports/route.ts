import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { rpcWithRetry } from '@/lib/payments/rpc';
import type { ReportTarget } from '@/lib/legal/reports';

export const dynamic = 'force-dynamic';

/** Droit de modération de chaque sorte de fiche (identique à public.content_report_permission). */
const PERMISSION: Record<ReportTarget, string> = { EVENT: 'events.write', HALL: 'halls.validate', VENUE: 'halls.validate', PRODUCT: 'partners.validate', PARTNER: 'partners.validate' };

/**
 * Lot « Légal A » (G28) — file des signalements pour l'administration.
 *  - GET ?statut=NOUVEAU|TRAITE|REJETE : signalements des sortes de fiches que l'administrateur modère (super-administrateur :
 *    toutes), 100 au plus, du plus récent au plus ancien ; jamais le numéro ni l'email de la personne qui signale ;
 *  - PATCH { id, status: TRAITE | REJETE, note } : suite donnée (content_report_handle, qui revérifie le droit).
 */
export async function GET(req: NextRequest) {
    const auth = await verifyAdminAuth(req);
    if (!auth.authorized) return auth.errorResponse!;
    const superadmin = auth.user?.roles.includes('SUPERADMIN') ?? false;
    const perms = auth.permissions ?? [];
    const allowed = (Object.keys(PERMISSION) as ReportTarget[]).filter((t) => superadmin || perms.includes(PERMISSION[t]));
    if (allowed.length === 0) return NextResponse.json({ error: 'Vous n’avez pas le droit de voir les signalements.', code: 'FORBIDDEN' }, { status: 403 });
    const statut = req.nextUrl.searchParams.get('statut') ?? 'NOUVEAU';
    if (!['NOUVEAU', 'TRAITE', 'REJETE'].includes(statut)) return NextResponse.json({ error: 'Statut inconnu.' }, { status: 400 });
    const supabase = getServiceRoleClient();
    const { data, error } = await supabase.from('content_reports')
        .select('id, target_type, target_id, reason, details, status, handled_at, handled_note, created_at')
        .eq('status', statut).in('target_type', allowed).order('created_at', { ascending: false }).limit(100);
    if (error) {
        console.error('[GET /api/admin/reports] lecture impossible :', error.message);
        return NextResponse.json({ error: 'Signalements indisponibles.' }, { status: 500 });
    }
    const rows = data ?? [];
    let titles: Array<string | null>;
    try {
        titles = await Promise.all(rows.map(async (r) => {
            const { data: t, error: tErr } = await supabase.rpc('content_report_target_title', { p_target_type: r.target_type, p_target_id: r.target_id });
            if (tErr) throw new Error(`nom de la fiche illisible : ${tErr.message}`);
            return typeof t === 'string' ? t : null;
        }));
    } catch (err) {
        console.error('[GET /api/admin/reports]', err instanceof Error ? err.message : String(err));
        return NextResponse.json({ error: 'Signalements indisponibles.' }, { status: 500 });
    }
    // Lot « Nettoyage et passation » (C5) : adresse de la page publique d'un prestataire signalé (/p/<nom>)
    const partnerIds = rows.filter((r) => r.target_type === 'PARTNER').map((r) => r.target_id);
    const slugs = new Map<string, string>();
    if (partnerIds.length > 0) {
        const { data: ps, error: pErr } = await supabase.from('partners').select('id, slug').in('id', partnerIds);
        if (pErr) {
            console.error('[GET /api/admin/reports] pages des prestataires illisibles :', pErr.message);
            return NextResponse.json({ error: 'Signalements indisponibles.' }, { status: 500 });
        }
        for (const p of ps ?? []) if (typeof p.slug === 'string' && p.slug !== '') slugs.set(p.id, p.slug);
    }
    return NextResponse.json({ reports: rows.map((r, i) => ({ ...r, title: titles[i], target_slug: slugs.get(r.target_id) ?? null })), allowed });
}

const PatchSchema = z.object({
    id: z.string().uuid(),
    status: z.enum(['TRAITE', 'REJETE']),
    note: z.string().trim().min(5).max(500),
});

export async function PATCH(req: NextRequest) {
    const auth = await verifyAdminAuth(req);
    if (!auth.authorized) return auth.errorResponse!;
    // Droit de modération d'au moins une sorte de fiche, avant de lire la demande (403 sans droit, comme GET) ; la base
    // revérifie le droit pour la sorte de fiche du signalement (content_report_handle)
    const superadmin = auth.user?.roles.includes('SUPERADMIN') ?? false;
    const perms = auth.permissions ?? [];
    if (!superadmin && !Object.values(PERMISSION).some((perm) => perms.includes(perm))) {
        return NextResponse.json({ error: 'Vous n’avez pas le droit de traiter les signalements.', code: 'FORBIDDEN' }, { status: 403 });
    }
    let body: unknown;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ error: 'Demande illisible. Rechargez la page, puis réessayez.' }, { status: 400 });
    }
    const parsed = PatchSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: 'Choisissez « Traité » ou « Rejeté » et indiquez la suite donnée (5 caractères au moins).' }, { status: 400 });
    const { data, error } = await rpcWithRetry<{ ok: boolean; code?: string; message?: string }>('content_report_handle', {
        p_actor: auth.user!.id, p_report: parsed.data.id, p_status: parsed.data.status, p_note: parsed.data.note,
    });
    if (error || !data) {
        console.error('[PATCH /api/admin/reports] écriture impossible :', error?.message);
        return NextResponse.json({ error: 'Suite non enregistrée.' }, { status: 500 });
    }
    if (!data.ok) return NextResponse.json({ error: data.message, code: data.code }, { status: data.code === 'FORBIDDEN' ? 403 : data.code === 'REPORT_NOT_FOUND' ? 404 : 400 });
    return NextResponse.json({ ok: true });
}

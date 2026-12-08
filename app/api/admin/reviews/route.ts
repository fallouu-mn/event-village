import { NextRequest, NextResponse } from 'next/server';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { apiFailure } from '@/lib/api/public-error';

export const dynamic = 'force-dynamic';

/**
 * Lot 13e — avis des clients, pour l'administration (super-administrateur, ou administrateur qui valide les partenaires) :
 * les 100 derniers, visibles et masqués, avec la fiche, l'événement, la note et le texte. L'auteur n'est montré que par
 * son prénom et son initiale, comme sur la page publique.
 */
export async function GET(req: NextRequest) {
    const auth = await verifyAdminAuth(req);
    if (!auth.authorized) return auth.errorResponse!;
    const perms = auth.permissions ?? [];
    if (!auth.user!.roles.includes('SUPERADMIN') && !perms.includes('partners.validate')) {
        return NextResponse.json({ error: 'Droit « valider les partenaires » requis.', code: 'FORBIDDEN' }, { status: 403 });
    }
    try {
        const { data, error } = await getServiceRoleClient().from('partner_reviews')
            .select('id, rating, comment, status, hidden_reason, created_at, partners(commercial_name, slug), events(title), users!partner_reviews_user_id_fkey(first_name, last_name)')
            .order('created_at', { ascending: false }).limit(100);
        if (error) throw new Error(`avis : ${error.message}`);
        const reviews = (data ?? []).map((r) => {
            const row = r as unknown as Record<string, unknown>;
            const p = (row.partners ?? {}) as Record<string, unknown>;
            const e = (row.events ?? {}) as Record<string, unknown>;
            const u = (row.users ?? {}) as Record<string, unknown>;
            const last = typeof u.last_name === 'string' && u.last_name.trim() ? ` ${u.last_name.trim().charAt(0).toUpperCase()}.` : '';
            return {
                id: row.id, rating: row.rating, comment: row.comment ?? null, status: row.status, hiddenReason: row.hidden_reason ?? null,
                createdAt: row.created_at, partnerName: p.commercial_name ?? 'Partenaire', partnerSlug: p.slug ?? null,
                eventTitle: e.title ?? '', author: `${typeof u.first_name === 'string' && u.first_name.trim() ? u.first_name.trim() : 'Client'}${last}`,
            };
        });
        return NextResponse.json({ ok: true, reviews }, { headers: { 'Cache-Control': 'no-store' } });
    } catch (err) {
        return apiFailure('GET /api/admin/reviews', err, { message: 'Avis momentanément indisponibles.', code: 'REVIEWS_UNAVAILABLE' });
    }
}

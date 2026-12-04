import { NextRequest, NextResponse } from 'next/server';
import { callPromotionAdmin } from '@/lib/promotions/admin.server';
import { guardSubscriptionAdmin, NO_STORE, subscriptionAdminFailure } from '@/lib/subscriptions/admin.server';
import { getServiceRoleClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

/**
 * GET /api/admin/mise-en-avant — lot 13b : forfaits (visibles et masqués), nombre d'emplacements payants, planning des
 * 30 prochains jours (sorties et organisateurs), mises en avant en cours, journal des gestes. `?q=` : recherche d'un
 * événement publié à venir par son titre (mise en avant offerte). Super-administrateur seulement.
 */
export async function GET(req: NextRequest) {
    const guard = await guardSubscriptionAdmin(req, { write: false });
    if (!guard.ok) return guard.response;
    const q = req.nextUrl.searchParams.get('q');
    try {
        if (q !== null) {
            const text = q.replace(/[%_,()]/g, ' ').trim().slice(0, 80);
            if (text.length < 2) return NextResponse.json({ events: [] }, { headers: NO_STORE });
            const today = new Date().toISOString().slice(0, 10);
            const { data, error } = await getServiceRoleClient().from('events')
                .select('id, title, start_date, city, partners(commercial_name)')
                .eq('status', 'PUBLIE').gte('start_date', today).ilike('title', `%${text}%`)
                .order('start_date', { ascending: true }).limit(10);
            if (error) throw new Error(`recherche d'événements : ${error.message}`);
            const events = (data ?? []).map((e) => ({
                id: e.id, title: e.title, day: e.start_date, city: e.city,
                organizer: (e.partners as { commercial_name?: string | null } | null)?.commercial_name ?? null,
            }));
            return NextResponse.json({ events }, { headers: NO_STORE });
        }
        const view = await callPromotionAdmin('promotion_admin_view', { actor_id: guard.actorId });
        return NextResponse.json(view, { headers: NO_STORE });
    } catch (err) {
        return subscriptionAdminFailure('GET /api/admin/mise-en-avant', err, { message: 'La mise en avant n’a pas pu être chargée. Réessayez dans un instant.', code: 'PROMOTION_ADMIN_UNAVAILABLE' });
    }
}

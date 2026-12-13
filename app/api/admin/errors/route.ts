import { NextRequest, NextResponse } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { getServiceRoleClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

const ERRORS_FALLBACK = { message: 'Suivi des erreurs momentanément indisponible.', code: 'APP_ERRORS_UNAVAILABLE' };

/**
 * GET /api/admin/errors — lot « Préparation de la production ».
 * Liste des types d'erreurs regroupés (serveur et navigateurs, messages déjà
 * assainis à l'enregistrement), réservée au super-administrateur comme la
 * page /admin/erreurs. 100 groupes au plus, les plus récents d'abord.
 */
export async function GET(req: NextRequest) {
    const auth = await verifyAdminAuth(req, { requireSuperadmin: true });
    if (!auth.authorized) return auth.errorResponse!;

    try {
        const limitRaw = Number.parseInt(new URL(req.url).searchParams.get('limit') ?? '', 10);
        const limit = Number.isFinite(limitRaw) && limitRaw >= 1 ? Math.min(limitRaw, 100) : 100;
        const supabase = getServiceRoleClient();
        const { data, error, count } = await supabase
            .from('app_error_groups')
            .select('id, source, error_name, message, path, count, first_seen_at, last_seen_at', { count: 'exact' })
            .order('last_seen_at', { ascending: false })
            .limit(limit);
        if (error) return apiFailure('GET /api/admin/errors', error, ERRORS_FALLBACK);
        return NextResponse.json({ groups: data ?? [], total: count ?? 0 });
    } catch (err) {
        return apiFailure('GET /api/admin/errors', err, ERRORS_FALLBACK);
    }
}

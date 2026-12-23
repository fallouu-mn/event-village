import { NextRequest, NextResponse } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { logAdminList } from '@/lib/admin/consultation-log';
import { PARTNER_LIST_COLUMNS } from '@/lib/admin/partner-sheet';

export const dynamic = 'force-dynamic';

const PARTNERS_FALLBACK = { message: 'Liste des partenaires momentanément indisponible.', code: 'PARTNERS_UNAVAILABLE' };

/**
 * GET /api/admin/partners
 * Récupère la liste réelle des partenaires avec leurs activités et informations utilisateur.
 * Lot 9 bis (R54, R53) : + `phone_verified` (« Numéro vérifié »), `resubmitted_at` (dossier complété) et
 * `rejection_reason` (motif d'un refus, gardé après le complément). Lot B3 : `ninea`, `rccm` et `address` ne sortent plus
 * d'ici ; ils sont dans le dossier (GET /api/admin/partners/[id]), dont chaque ouverture est journalisée.
 * Lot B2 : chaque ouverture de la liste est écrite au journal avant d'être servie (lib/admin/consultation-log.ts).
 * `?vue=liens` : identifiants de la fiche et du compte seulement, pour les liens de l'écran des comptes ; aucune donnée
 * personnelle, donc aucune ligne au journal.
 */
export async function GET(req: NextRequest) {
    const auth = await verifyAdminAuth(req, { requiredPermission: 'partners.read' });
    if (!auth.authorized) return auth.errorResponse!;

    try {
        const { searchParams } = new URL(req.url);
        const statusFilter = searchParams.get('status') || 'ALL';

        const supabase = getServiceRoleClient();

        if (searchParams.get('vue') === 'liens') {
            const { data: links, error: linksErr } = await supabase.from('partners').select('id, user_id').order('created_at', { ascending: false });
            if (linksErr) return apiFailure('GET /api/admin/partners, liens', linksErr, PARTNERS_FALLBACK);
            return NextResponse.json({ success: true, partners: links ?? [] });
        }

        let query = supabase
            .from('partners')
            .select(PARTNER_LIST_COLUMNS)
            .order('created_at', { ascending: false });

        if (statusFilter !== 'ALL') {
            query = query.eq('status', statusFilter as any);
        }

        const { data: partners, error } = await query;

        if (error) return apiFailure('GET /api/admin/partners', error, PARTNERS_FALLBACK);

        // Finition 3b (E-29) : nombre de fiches par statut, servi avec partners.read (les onglets de l'accueil ne
        // dépendent plus de statistics.read). Lecture séparée : le filtre de statut ne change pas ces nombres.
        const head = { count: 'exact' as const, head: true };
        const keys = ['EN_ATTENTE', 'VALIDE', 'REJETE', 'SUSPENDU', 'ALL'] as const;
        const replies = await Promise.all(keys.map((k) => (k === 'ALL'
            ? supabase.from('partners').select('id', head)
            : supabase.from('partners').select('id', head).eq('status', k as never))));
        const counts: Record<string, number> = {};
        for (const [i, k] of keys.entries()) {
            const r = replies[i];
            if (r.error || typeof r.count !== 'number') return apiFailure('GET /api/admin/partners, nombres', r.error ?? new Error('nombre absent'), PARTNERS_FALLBACK);
            counts[k] = r.count;
        }

        await logAdminList(auth.user!, 'PARTNERS', { results: partners?.length ?? 0, filters: { status: statusFilter } });
        return NextResponse.json({
            success: true,
            partners: partners || [],
            total: partners?.length || 0,
            counts,
        });
    } catch (err: unknown) {
        return apiFailure('GET /api/admin/partners', err, PARTNERS_FALLBACK);
    }
}

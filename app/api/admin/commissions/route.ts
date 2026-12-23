import { NextRequest, NextResponse } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { logAdminList } from '@/lib/admin/consultation-log';
import { AdminService } from '@/lib/admin/admin.service';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { PAGE_SIZE, parsePage, shortName } from '@/lib/finance/admin-lists';
import { commissionsCsv, supportPersonDisplay, type CommissionExportRow } from '@/lib/admin/support-money';

export const dynamic = 'force-dynamic';

const NO_STORE = { 'Cache-Control': 'no-store' };
const STATUS_FILTERS = new Set(['ALL', 'PENDING', 'AVAILABLE', 'PAID', 'CANCELLED']);
const EXPORT_MAX_ROWS = 1000;

interface CommissionRow {
    id: string;
    sponsor_id: string;
    referred_id: string;
    generation: string;
    referral_type: string;
    amount: number | string;
    status: string;
    created_at: string;
}

/**
 * GET /api/admin/commissions — lot 13g-1 (décision 6) : toutes les commissions de parrainage,
 * filtres (statut, dates) et pagination ; ?export=csv exporte les mêmes lignes (journalisé).
 * Lot « Droits admin — A » (Q10) : finances globales, SUPERADMIN seul ; parrain complet seulement avec users.read.
 */
export async function GET(req: NextRequest) {
    const auth = await verifyAdminAuth(req, { requireSuperadmin: true });
    if (!auth.authorized) return auth.errorResponse!;
    const perms = auth.permissions ?? [];

    const sp = req.nextUrl.searchParams;
    const status = sp.get('status') ?? 'ALL';
    const from = sp.get('from');
    const to = sp.get('to');
    const exportCsv = sp.get('export') === 'csv';
    if (!STATUS_FILTERS.has(status)) {
        return NextResponse.json({ error: 'Filtre inconnu.', code: 'INVALID_FILTER' }, { status: 400, headers: NO_STORE });
    }
    if ((from && Number.isNaN(Date.parse(from))) || (to && Number.isNaN(Date.parse(to)))) {
        return NextResponse.json({ error: 'Dates de filtre invalides.', code: 'INVALID_FILTER' }, { status: 400, headers: NO_STORE });
    }
    const page = exportCsv ? 1 : parsePage(sp.get('page'));
    if (page === null) return NextResponse.json({ error: 'Numéro de page invalide.', code: 'INVALID_PAGE' }, { status: 400, headers: NO_STORE });

    try {
        const supabase = getServiceRoleClient();
        let query = supabase
            .from('referral_commissions')
            .select('id, sponsor_id, referred_id, generation, referral_type, amount, status, created_at', { count: 'exact' })
            .order('created_at', { ascending: false });
        if (status !== 'ALL') query = query.eq('status', status);
        if (from) query = query.gte('created_at', `${from}T00:00:00.000Z`);
        if (to) query = query.lte('created_at', `${to}T23:59:59.999Z`);
        const { data, error, count } = await query.range(
            exportCsv ? 0 : (page - 1) * PAGE_SIZE,
            exportCsv ? EXPORT_MAX_ROWS - 1 : page * PAGE_SIZE - 1,
        );
        if (error) throw new Error(`commissions : ${error.message}`);

        const rows = (data ?? []) as unknown as CommissionRow[];
        const userIds = [...new Set(rows.flatMap((r) => [r.sponsor_id, r.referred_id]))];
        const { data: users, error: usersErr } = userIds.length > 0
            ? await supabase.from('users').select('id, first_name, last_name, phone').in('id', userIds)
            : { data: [] as Array<Record<string, unknown>>, error: null };
        if (usersErr) throw new Error(`parrains et filleuls : ${usersErr.message}`);

        const canReadUsers = (auth.user?.roles ?? []).includes('SUPERADMIN') || perms.includes('users.read');
        const usersById = new Map((users ?? []).map((u) => [String(u.id), u]));
        const items = rows.map((r) => {
            const sponsor = usersById.get(r.sponsor_id);
            const referred = usersById.get(r.referred_id);
            return {
                id: r.id,
                createdAt: r.created_at,
                sponsorName: supportPersonDisplay(sponsor, canReadUsers).name,
                sponsorPhone: supportPersonDisplay(sponsor, canReadUsers).phone,
                referredName: canReadUsers
                    ? supportPersonDisplay(referred, true).name
                    : shortName(referred?.first_name, referred?.last_name) ?? 'Non renseigné',
                generation: r.generation,
                type: r.referral_type,
                amount: Number(r.amount),
                status: r.status,
            };
        });

        if (exportCsv) {
            const exportRows: CommissionExportRow[] = items.map((i) => ({
                createdAt: i.createdAt,
                sponsorName: i.sponsorName,
                referredName: i.referredName,
                generation: i.generation,
                type: i.type,
                amount: i.amount,
                status: i.status,
            }));
            await AdminService.logAudit({
                userId: auth.user!.id,
                userRole: (auth.user?.roles ?? []).includes('SUPERADMIN') ? 'SUPERADMIN' : 'ADMIN',
                action: 'ADMIN_COMMISSIONS_EXPORTED',
                objectType: 'referral_commissions',
                metadata: { export_count: exportRows.length, status, from, to },
            });
            return new NextResponse(commissionsCsv(exportRows), {
                headers: {
                    'Content-Type': 'text/csv; charset=utf-8',
                    'Content-Disposition': 'attachment; filename="commissions.csv"',
                    'Cache-Control': 'no-store',
                },
            });
        }

        const total = count ?? items.length;
        await logAdminList(auth.user!, 'COMMISSIONS', { results: total, filters: { status, from, to, page } });
        return NextResponse.json({
            items,
            page,
            pageSize: PAGE_SIZE,
            total,
            pages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
        }, { headers: NO_STORE });
    } catch (err) {
        return apiFailure('GET /api/admin/commissions', err, { message: 'Liste des commissions momentanément indisponible.', code: 'COMMISSIONS_UNAVAILABLE' });
    }
}

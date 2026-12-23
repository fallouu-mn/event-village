import { NextRequest, NextResponse } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { logAdminList } from '@/lib/admin/consultation-log';
import { AdminService } from '@/lib/admin/admin.service';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { PAGE_SIZE, parsePage } from '@/lib/finance/admin-lists';
import { effectiveWithdrawalStatus } from '@/lib/finance/ledger';
import { supportPersonDisplay, withdrawalsCsv, type WithdrawalExportRow } from '@/lib/admin/support-money';

export const dynamic = 'force-dynamic';

const NO_STORE = { 'Cache-Control': 'no-store' };
const ACCOUNT_FILTERS = new Set(['ALL', 'ORGANISATEUR', 'PARRAINAGE']);
const STATUS_FILTERS = new Set(['ALL', 'PENDING', 'PROCESSING', 'PAID', 'REJECTED', 'CANCELLED']);
const EXPORT_MAX_ROWS = 1000;

interface WithdrawalRow {
    id: string;
    user_id: string;
    account_kind: string;
    gross_amount: number | string;
    fee_amount: number | string;
    net_amount: number | string;
    status: string;
    created_at: string;
    cashout_id: string | null;
}

/**
 * GET /api/admin/withdrawals — lot 13g-1 (décision 6) : tous les retraits, filtres (compte, statut
 * enregistré, dates) et pagination ; ?export=csv exporte les mêmes lignes (1 000 au plus, journalisé).
 * Lot « Droits admin — A » (Q10) : finances globales, SUPERADMIN seul ; identité complète seulement avec users.read.
 */
export async function GET(req: NextRequest) {
    const auth = await verifyAdminAuth(req, { requireSuperadmin: true });
    if (!auth.authorized) return auth.errorResponse!;
    const perms = auth.permissions ?? [];

    const sp = req.nextUrl.searchParams;
    const account = sp.get('account') ?? 'ALL';
    const status = sp.get('status') ?? 'ALL';
    const from = sp.get('from');
    const to = sp.get('to');
    const exportCsv = sp.get('export') === 'csv';
    if (!ACCOUNT_FILTERS.has(account) || !STATUS_FILTERS.has(status)) {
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
            .from('withdrawals')
            .select('id, user_id, account_kind, gross_amount, fee_amount, net_amount, status, created_at, cashout_id', { count: 'exact' })
            .order('created_at', { ascending: false });
        if (account !== 'ALL') query = query.eq('account_kind', account);
        if (status !== 'ALL') query = query.eq('status', status);
        if (from) query = query.gte('created_at', `${from}T00:00:00.000Z`);
        if (to) query = query.lte('created_at', `${to}T23:59:59.999Z`);
        const { data, error, count } = await query.range(
            exportCsv ? 0 : (page - 1) * PAGE_SIZE,
            exportCsv ? EXPORT_MAX_ROWS - 1 : page * PAGE_SIZE - 1,
        );
        if (error) throw new Error(`retraits : ${error.message}`);

        const rows = (data ?? []) as unknown as WithdrawalRow[];
        const userIds = [...new Set(rows.map((r) => r.user_id))];
        const cashoutIds = [...new Set(rows.map((r) => r.cashout_id).filter((id): id is string => id !== null))];
        const [usersRes, cashoutsRes] = await Promise.all([
            userIds.length > 0
                ? supabase.from('users').select('id, first_name, last_name, phone').in('id', userIds)
                : Promise.resolve({ data: [] as Array<Record<string, unknown>>, error: null }),
            cashoutIds.length > 0
                ? supabase.from('cashouts').select('id, status').in('id', cashoutIds)
                : Promise.resolve({ data: [] as Array<Record<string, unknown>>, error: null }),
        ]);
        if (usersRes.error) throw new Error(`bénéficiaires : ${usersRes.error.message}`);
        if (cashoutsRes.error) throw new Error(`envois des retraits : ${cashoutsRes.error.message}`);

        const canReadUsers = (auth.user?.roles ?? []).includes('SUPERADMIN') || perms.includes('users.read');
        const usersById = new Map((usersRes.data ?? []).map((u) => [String(u.id), u]));
        const cashoutStatus = new Map((cashoutsRes.data ?? []).map((c) => [String(c.id), String(c.status)]));
        const items = rows.map((r) => {
            const person = supportPersonDisplay(usersById.get(r.user_id), canReadUsers);
            return {
                id: r.id,
                createdAt: r.created_at,
                accountKind: r.account_kind,
                ownerName: person.name,
                ownerPhone: person.phone,
                grossAmount: Number(r.gross_amount),
                feeAmount: Number(r.fee_amount),
                netAmount: Number(r.net_amount),
                status: r.status,
                effectiveStatus: effectiveWithdrawalStatus(r.status, r.cashout_id ? cashoutStatus.get(r.cashout_id) ?? null : null),
            };
        });

        if (exportCsv) {
            const exportRows: WithdrawalExportRow[] = items.map((i) => ({
                createdAt: i.createdAt,
                accountKind: i.accountKind === 'ORGANISATEUR' ? 'Organisateur' : 'Parrainage',
                ownerName: i.ownerName,
                ownerPhone: i.ownerPhone,
                grossAmount: i.grossAmount,
                feeAmount: i.feeAmount,
                netAmount: i.netAmount,
                status: i.effectiveStatus,
            }));
            await AdminService.logAudit({
                userId: auth.user!.id,
                userRole: (auth.user?.roles ?? []).includes('SUPERADMIN') ? 'SUPERADMIN' : 'ADMIN',
                action: 'ADMIN_WITHDRAWALS_EXPORTED',
                objectType: 'withdrawals',
                metadata: { export_count: exportRows.length, account, status, from, to },
            });
            return new NextResponse(withdrawalsCsv(exportRows), {
                headers: {
                    'Content-Type': 'text/csv; charset=utf-8',
                    'Content-Disposition': 'attachment; filename="retraits.csv"',
                    'Cache-Control': 'no-store',
                },
            });
        }

        const total = count ?? items.length;
        await logAdminList(auth.user!, 'WITHDRAWALS', { results: total, filters: { account, status, from, to, page } });
        return NextResponse.json({
            items,
            page,
            pageSize: PAGE_SIZE,
            total,
            pages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
        }, { headers: NO_STORE });
    } catch (err) {
        return apiFailure('GET /api/admin/withdrawals', err, { message: 'Liste des retraits momentanément indisponible.', code: 'WITHDRAWALS_UNAVAILABLE' });
    }
}

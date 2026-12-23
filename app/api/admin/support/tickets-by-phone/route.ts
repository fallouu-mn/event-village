import { NextRequest, NextResponse } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { AdminService } from '@/lib/admin/admin.service';
import { bookingStateLabel } from '@/lib/halls/booking';
import { tableStateLabel } from '@/lib/tables/booking';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { maskPhone, normalizePayerPhone } from '@/lib/payments/payer-phone';
import { INVALID_SN_PHONE_MESSAGE } from '@/lib/validations/phone-message';
import { supportPersonDisplay } from '@/lib/admin/support-money';

export const dynamic = 'force-dynamic';

const NO_STORE = { 'Cache-Control': 'no-store' };

const RESERVATIONS_MAX = 50;

interface SupportReservation {
    id: string;
    placeName: string;
    date: string | null;
    stateLabel: string;
    paidAmount: number;
    /** L'annulation peut être demandée (réservation encore ouverte) ; la base décide. */
    canCancel: boolean;
}

async function hallReservations(userIds: string[]): Promise<SupportReservation[]> {
    const { data, error } = await getServiceRoleClient().from('hall_reservations')
        .select('id, start_date, booking_state, paid_amount, halls(name)').in('client_id', userIds)
        .order('created_at', { ascending: false }).limit(RESERVATIONS_MAX);
    if (error) throw new Error(`réservations de salle : ${error.message}`);
    return (data ?? []).map((r) => ({
        id: String(r.id), placeName: (r.halls as { name?: string } | null)?.name ?? 'Salle', date: r.start_date ? String(r.start_date) : null,
        stateLabel: bookingStateLabel(r.booking_state), paidAmount: Number(r.paid_amount ?? 0),
        canCancel: ['EN_ATTENTE_PAIEMENT', 'ACOMPTE_PAYE', 'PAYEE'].includes(String(r.booking_state)),
    }));
}

async function tableReservations(userIds: string[]): Promise<SupportReservation[]> {
    const { data, error } = await getServiceRoleClient().from('table_reservations')
        .select('id, reservation_date, booking_state, paid_amount, partners(commercial_name, company_name)').in('client_id', userIds)
        .order('created_at', { ascending: false }).limit(RESERVATIONS_MAX);
    if (error) throw new Error(`réservations de table : ${error.message}`);
    return (data ?? []).map((r) => {
        const place = r.partners as { commercial_name?: string | null; company_name?: string | null } | null;
        return {
            id: String(r.id), placeName: place?.commercial_name || place?.company_name || 'Établissement', date: r.reservation_date ? String(r.reservation_date) : null,
            stateLabel: tableStateLabel(r.booking_state), paidAmount: Number(r.paid_amount ?? 0),
            canCancel: ['EN_ATTENTE_PAIEMENT', 'EN_ATTENTE_ACCEPTATION', 'CONFIRMEE'].includes(String(r.booking_state)),
        };
    });
}

/**
 * GET /api/admin/support/tickets-by-phone?phone=… — lot 13g-1 (décision 6) : retrouver les billets
 * d'un client par son téléphone, pour le support.
 *  - droit payments.read (revérifié ici) ;
 *  - chaque recherche est journalisée (SUPPORT_TICKET_SEARCH_BY_PHONE, numéro masqué) ;
 *  - identité complète seulement avec users.read, sinon nom raccourci et numéro masqué ;
 *  - lot « Droits admin — A » (C6, Q3) : réservations de salle et de table du client (50 au plus de chaque), pour ouvrir son
 *    justificatif ou annuler à sa demande ;
 *  - 100 billets au plus, du plus récent au plus ancien, avec le total exact.
 */
export async function GET(req: NextRequest) {
    const auth = await verifyAdminAuth(req, { requiredPermission: 'payments.read' });
    if (!auth.authorized) return auth.errorResponse!;

    const digits = normalizePayerPhone(req.nextUrl.searchParams.get('phone') ?? '');
    if (!digits) {
        return NextResponse.json({ error: INVALID_SN_PHONE_MESSAGE, code: 'INVALID_PHONE' }, { status: 400, headers: NO_STORE });
    }

    try {
        const supabase = getServiceRoleClient();
        const canReadUsers = (auth.user?.roles ?? []).includes('SUPERADMIN') || (auth.permissions ?? []).includes('users.read');

        const { data: users, error: usersErr } = await supabase
            .from('users')
            .select('id, first_name, last_name, phone, email, status')
            .in('phone', [digits, `221${digits}`, `+221${digits}`]);
        if (usersErr) throw new Error(`comptes du numéro : ${usersErr.message}`);

        const userIds = (users ?? []).map((u) => String(u.id));
        let tickets: Array<Record<string, unknown>> = [];
        let totalTickets = 0;
        let ticketRows: Array<Record<string, unknown>> = [];
        if (userIds.length > 0) {
            const [rowsRes, countRes] = await Promise.all([
                supabase
                    .from('tickets')
                    .select('id, ticket_number, status, created_at, user_id, events(title, start_date, start_time, city), ticket_categories(name)')
                    .in('user_id', userIds)
                    .order('created_at', { ascending: false })
                    .limit(100),
                supabase.from('tickets').select('id', { count: 'exact', head: true }).in('user_id', userIds),
            ]);
            if (rowsRes.error) throw new Error(`billets du compte : ${rowsRes.error.message}`);
            if (countRes.error) throw new Error(`total des billets : ${countRes.error.message}`);
            ticketRows = (rowsRes.data ?? []) as Array<Record<string, unknown>>;
            totalTickets = countRes.count ?? ticketRows.length;
        }

        const [halls, tables] = userIds.length === 0 ? [[], []] : await Promise.all([hallReservations(userIds), tableReservations(userIds)]);

        await AdminService.logAudit({
            userId: auth.user!.id,
            userRole: (auth.user?.roles ?? []).includes('SUPERADMIN') ? 'SUPERADMIN' : 'ADMIN',
            action: 'SUPPORT_TICKET_SEARCH_BY_PHONE',
            objectType: 'users',
            objectId: userIds[0],
            metadata: { phone_masked: maskPhone(digits), users_found: userIds.length, tickets_found: totalTickets },
        });

        const byId = new Map((users ?? []).map((u) => [String(u.id), u]));
        tickets = ticketRows.map((t) => {
            const event = (t.events ?? null) as { title?: string; start_date?: string; start_time?: string; city?: string } | null;
            const category = (t.ticket_categories ?? null) as { name?: string } | null;
            const buyer = supportPersonDisplay(byId.get(String(t.user_id)), canReadUsers);
            return {
                id: String(t.id),
                ticketNumber: String(t.ticket_number ?? ''),
                status: String(t.status ?? ''),
                createdAt: String(t.created_at ?? ''),
                eventTitle: event?.title ?? 'Événement',
                eventDate: [event?.start_date, event?.start_time].filter(Boolean).join(' ') || null,
                eventCity: event?.city ?? null,
                categoryName: category?.name ?? null,
                buyerName: buyer.name,
                buyerPhone: buyer.phone,
            };
        });

        return NextResponse.json({
            users: (users ?? []).map((u) => {
                const person = supportPersonDisplay(u, canReadUsers);
                return { id: String(u.id), name: person.name, phone: person.phone, email: canReadUsers ? (u.email ?? null) : null, status: String(u.status ?? '') };
            }),
            tickets,
            totalTickets,
            hallReservations: halls,
            tableReservations: tables,
        }, { headers: NO_STORE });
    } catch (err) {
        return apiFailure('GET /api/admin/support/tickets-by-phone', err, { message: 'Billets introuvables pour le moment.', code: 'SUPPORT_SEARCH_UNAVAILABLE' });
    }
}

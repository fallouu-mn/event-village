import { NextRequest, NextResponse } from 'next/server';
import { requireActiveSession } from '@/lib/auth/session';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { cancellationText, type CancellationTerms } from '@/lib/halls/booking';
import type { PaymentContext, PaymentService, SellerInfo } from '@/lib/legal/payment-terms';

export const dynamic = 'force-dynamic';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SERVICES: readonly PaymentService[] = ['TICKET', 'EVENT_TABLE', 'HALL_RESERVATION', 'TABLE_RESERVATION', 'ORDER', 'SUBSCRIPTION', 'PROMOTION'];
type Row = Record<string, unknown>;

/**
 * GET /api/legal/payment-context?service=…&id=…[&venue=…] — lot « Légal A » (G2, G4, Q6) : ce que l'encadré d'avant
 * paiement affiche, servi par le serveur : version en vigueur des conditions et acceptation déjà faite par le compte
 * (case une fois par version), vendeur (nom commercial, raison sociale et NINEA s'ils sont renseignés : montrés à
 * l'acheteur seul, au moment de payer), règles du service (règle et échéance de rétractation de la salle, délais des
 * tables et des commandes, taux des frais d'un reste payé plus tard).
 * id : événement (TICKET, EVENT_TABLE), réservation (HALL_RESERVATION, TABLE_RESERVATION, au compte de la session),
 * commande (ORDER, au compte de la session) ou, avant la commande, venue = établissement ; rien pour SUBSCRIPTION.
 */
export async function GET(req: NextRequest) {
    const session = await requireActiveSession(req);
    if (session.response) return session.response;
    const sp = req.nextUrl.searchParams;
    const service = sp.get('service') as PaymentService | null;
    const id = sp.get('id');
    const venue = sp.get('venue');
    if (!service || !SERVICES.includes(service) || (id !== null && !UUID.test(id)) || (venue !== null && !UUID.test(venue))) {
        return NextResponse.json({ error: 'Demande illisible.', code: 'INVALID_INPUT' }, { status: 400 });
    }
    const db = getServiceRoleClient();
    const userId = session.user.id;
    try {
        const [{ data: version, error: vErr }, { data: accepted, error: aErr }] = await Promise.all([
            db.rpc('legal_current_version', { p_kind: 'CONDITIONS' }),
            db.rpc('legal_has_accepted_current', { p_user: userId }),
        ]);
        if (vErr || aErr || typeof version !== 'string') throw new Error(`version des conditions illisible : ${vErr?.message ?? aErr?.message ?? 'vide'}`);

        let partnerId: string | null = null;
        const rules: PaymentContext['rules'] = {};
        const notFound = () => NextResponse.json({ error: 'Achat introuvable.', code: 'NOT_FOUND' }, { status: 404 });

        if ((service === 'TICKET' || service === 'EVENT_TABLE') && id) {
            const { data, error } = await db.from('events').select('partner_id').eq('id', id).maybeSingle();
            if (error) throw new Error(error.message);
            if (!data) return notFound();
            partnerId = String((data as Row).partner_id);
        } else if (service === 'HALL_RESERVATION' && id) {
            const { data, error } = await db.from('hall_reservations').select('partner_id, client_id, cancellation_terms').eq('id', id).maybeSingle();
            if (error) throw new Error(error.message);
            if (!data || (data as Row).client_id !== userId) return notFound();
            partnerId = String((data as Row).partner_id);
            rules.hallCancellation = cancellationText((data as Row).cancellation_terms as CancellationTerms);
            const { data: w, error: wErr } = await db.rpc('hall_retract_window', { p_reservation: id, p_user: userId });
            if (wErr) throw new Error(wErr.message);
            const win = (w ?? {}) as { open?: boolean; until?: string | null };
            rules.hallRetractUntil = win.open === true && typeof win.until === 'string' ? win.until : null;
        } else if (service === 'TABLE_RESERVATION' && id) {
            const { data, error } = await db.from('table_reservations').select('partner_id, client_id').eq('id', id).maybeSingle();
            if (error) throw new Error(error.message);
            if (!data || (data as Row).client_id !== userId) return notFound();
            partnerId = String((data as Row).partner_id);
        } else if (service === 'ORDER' && (id || venue)) {
            if (id) {
                const { data, error } = await db.from('orders').select('partner_id, client_id, first_goods, goods_total').eq('id', id).maybeSingle();
                if (error) throw new Error(error.message);
                if (!data || (data as Row).client_id !== userId) return notFound();
                partnerId = String((data as Row).partner_id);
                // Acompte ou paiement à la remise : un reste peut être payé en ligne plus tard (frais de service en plus)
                rules.orderPaysLater = Number((data as Row).first_goods) < Number((data as Row).goods_total);
            } else {
                const { data, error } = await db.from('venues').select('partner_id').eq('id', venue!).maybeSingle();
                if (error) throw new Error(error.message);
                if (!data) return notFound();
                partnerId = String((data as Row).partner_id);
                rules.orderPaysLater = sp.get('later') === '1';
            }
        }

        if (service === 'TABLE_RESERVATION' || service === 'ORDER') {
            const keys = ['tables.cancel_free_hours', 'tables.no_show_minutes', 'orders.pickup_grace_hours', 'orders.service_fee_rate'];
            const { data, error } = await db.from('platform_settings').select('key, value').in('key', keys);
            if (error) throw new Error(error.message);
            const v = new Map(((data ?? []) as Row[]).map((r) => [String(r.key), Number((r.value as { value?: unknown })?.value)]));
            const num = (k: string) => (Number.isFinite(v.get(k)) ? v.get(k)! : null);
            rules.tableCancelFreeHours = num('tables.cancel_free_hours');
            rules.tableNoShowMinutes = num('tables.no_show_minutes');
            rules.orderPickupGraceHours = num('orders.pickup_grace_hours');
            rules.orderServiceFeeRate = num('orders.service_fee_rate');
        }

        let seller: SellerInfo | null = null;
        if (partnerId) {
            const { data, error } = await db.from('partners').select('commercial_name, company_name, ninea').eq('id', partnerId).maybeSingle();
            if (error) throw new Error(error.message);
            const p = (data ?? {}) as Row;
            const name = typeof p.commercial_name === 'string' && p.commercial_name.trim() ? p.commercial_name.trim() : 'Partenaire Event Village';
            seller = {
                name,
                legalName: typeof p.company_name === 'string' && p.company_name.trim() ? p.company_name.trim() : null,
                ninea: typeof p.ninea === 'string' && p.ninea.trim() ? p.ninea.trim() : null,
            };
        }
        const body: PaymentContext = { conditionsVersion: version, accepted: accepted === true, seller, rules };
        return NextResponse.json(body, { headers: { 'Cache-Control': 'no-store' } });
    } catch (err) {
        console.error('[GET /api/legal/payment-context]', err instanceof Error ? err.message : String(err));
        return NextResponse.json({ error: 'Conditions momentanément indisponibles. Réessayez.', code: 'LEGAL_UNAVAILABLE' }, { status: 503 });
    }
}

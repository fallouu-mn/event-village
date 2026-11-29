/**
 * Lot « Légal A » — remboursements (décisions Q8 et Q9 du 29/11/2026 ; écarts G17, G18 et G19 de docs/legal/a-verifier.md).
 *
 *  R1  changement de ville d'un événement = droit au remboursement total, comme un report de plus de 24 h : le billet
 *      acheté avant le changement s'ouvre (ticket_postponement_refund_open, Mes billets, POST /api/tickets/[id]/refund),
 *      l'avis EVENT_CHANGED porte refund_open ; même ville réécrite autrement (casse, espaces) : rien ne s'ouvre ;
 *      billet acheté après le changement : rien ne s'ouvre ;
 *  R2  salles : 7 jours ouvrables de rétractation (lundi à samedi) ; dans le délai, remboursement de tout ce qui est payé,
 *      même sous une règle stricte qui ne rendrait rien ; délai passé ou date trop proche : 409 RETRACT_CLOSED, rien ne
 *      bouge ; business_days_shift saute le dimanche ;
 *  R3  remboursement de la plateforme pas versé 10 jours après sa décision : une alerte à l'équipe (refunds.manage), une
 *      seule fois ; 9 jours : rien (horloge p_now, dans une transaction annulée : aucun effet sur les autres suites).
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { NextRequest } from 'next/server';
import { CashoutService } from '../../lib/payments/cashout.service';
import { inRolledBackTransaction, inspect } from '../helpers/db';
import { assertLot9bisInvariants } from '../helpers/lot9bis-invariants';
import { assertLot10aInvariants } from '../helpers/lot10a-invariants';
import { BASE_URL } from './helpers';
import { newBuyer, service, setFakeMode, type Buyer, type SaleEvent } from './paiement-helpers';
import { buyConfirmed, confirmCashouts, jsonRequest, newPartner, type TestPartner } from './finance-helpers';
import { advanceEventTo, createDraftEvent } from './cycle-helpers';
import { newAdmin, outboxRows } from './notif-helpers';
import { invoke, routeHandler, show } from './pilotage-helpers';
import { newHall, openHallsService, payConfirmed, reservation, reserveRpc, type Row } from './l10a-helpers';
import type { RouteResult } from './acces-helpers';
import { GET as retractWindowRoute, POST as retractRoute } from '../../app/api/halls/reservations/[id]/retract/route';

const PRICE = 5_000;
const CATEGORIES = [{ name: 'Standard', price: PRICE, total: 30 }];
const n = (v: unknown): number => Number(v);

let partner: TestPartner;
let restoreHalls: () => Promise<void>;

before(async () => {
    partner = await newPartner('llegala-remb');
    restoreHalls = await openHallsService();
});

after(async () => {
    await restoreHalls();
    await assertLot9bisInvariants('llegala-remboursements');
    await assertLot10aInvariants('llegala-remboursements');
});

// ── Événements ──────────────────────────────────────────────────────────────

async function publishedEvent(label: string): Promise<SaleEvent> {
    const ev = await createDraftEvent(partner, label, CATEGORIES, { title: `Ville ${label}`.slice(0, 40), startsInHours: 240, durationHours: 4, city: 'Dakar' });
    await advanceEventTo(ev.eventId, 'PUBLIE', { partnerUserId: partner.userId });
    return ev;
}

/** Changement de ville par event_update (propriétaire, version attendue) : le seul chemin de l'écran de modification. */
async function changeCity(eventId: string, city: string): Promise<void> {
    const { data: e, error } = await service.from('events').select('updated_at').eq('id', eventId).single();
    assert.equal(error, null, error?.message);
    const { data, error: uErr } = await service.rpc('event_update', {
        p: { event_id: eventId, actor_id: partner.userId, expected_updated_at: (e as Row).updated_at, patch: { city } },
    });
    assert.equal(uErr, null, `event_update (ville) : ${uErr?.message}`);
    assert.equal((data as Row | null)?.ok, true, `changement de ville refusé : ${JSON.stringify(data)}`);
}

async function refundOpen(ticketId: unknown): Promise<boolean> {
    const { data, error } = await service.rpc('ticket_postponement_refund_open', { p_ticket: String(ticketId) });
    assert.equal(error, null, error?.message);
    return data === true;
}

function ctx(params: Record<string, string>): { params: Promise<Record<string, string>> & Record<string, string> } {
    return { params: Object.assign(Promise.resolve(params), params) };
}

async function myTicket(user: Buyer, ticketId: unknown): Promise<Row | undefined> {
    const handler = await routeHandler('../../app/api/tickets/route', 'GET', 'GET /api/tickets');
    const res = await invoke(handler, jsonRequest('/api/tickets', 'GET', user.accessToken));
    assert.equal(res.status, 200, show(res));
    return ((res.body.tickets ?? []) as Row[]).find((t) => t.id === ticketId);
}

async function clientRefund(user: Buyer, ticketId: unknown): Promise<RouteResult> {
    const handler = await routeHandler('../../app/api/tickets/[id]/refund/route', 'POST', 'POST /api/tickets/[id]/refund');
    const id = String(ticketId);
    return invoke(handler, jsonRequest(`/api/tickets/${id}/refund`, 'POST', user.accessToken, { confirm: true }), ctx({ id }));
}

async function settleTicketRefunds(): Promise<void> {
    const { data, error } = await service.from('cashouts').select('id').eq('kind', 'TICKET_REFUND').in('status', ['A_ENVOYER', 'ENVOYE'])
        .like('idempotency_key', 'REFUND-TKT-%').order('created_at', { ascending: false }).limit(5);
    assert.equal(error, null, error?.message);
    for (const c of data ?? []) await CashoutService.send(String(c.id));
    await confirmCashouts();
}

describe('R1. Changement de ville : remboursement total, comme un report', () => {
    test('autre ville : droit ouvert (base, Mes billets, avis), remboursement total frais compris ; billet acheté après : rien', async () => {
        const ev = await publishedEvent('r1a');
        const buyer = await newBuyer('llegala-ville');
        const { tickets, payment } = await buyConfirmed(buyer, ev, [['Standard', 1]]);
        const ticket = tickets[0];
        assert.equal(await refundOpen(ticket.id), false, 'avant le changement : aucun droit');

        await changeCity(ev.eventId, 'Thiès');
        assert.equal(await refundOpen(ticket.id), true, 'après le changement de ville : droit ouvert');
        const { data: log } = await service.from('event_city_changes').select('old_city, new_city').eq('event_id', ev.eventId);
        assert.deepEqual(log, [{ old_city: 'Dakar', new_city: 'Thiès' }], 'changement journalisé');

        const row = await myTicket(buyer, ticket.id);
        assert.ok(row?.postponementRefund, `Mes billets propose le remboursement : ${JSON.stringify(row)}`);
        const avis = await outboxRows({ type: 'EVENT_CHANGED', userId: buyer.userId, eventId: ev.eventId });
        assert.ok(avis.length > 0, 'avis EVENT_CHANGED');
        assert.ok(avis.every((a) => a.template_data.refund_open === true), `avis avec refund_open : ${JSON.stringify(avis.map((a) => a.template_data))}`);
        assert.ok(avis.every((a) => (a.template_data.changed_fields as string[]).includes('city')), 'champ « ville » changé');

        // Billet acheté après le changement : le début et la ville en vigueur à l'achat sont ceux d'aujourd'hui
        const late = await newBuyer('llegala-ville-apres');
        const lateTicket = (await buyConfirmed(late, ev, [['Standard', 1]])).tickets[0];
        assert.equal(await refundOpen(lateTicket.id), false, 'billet acheté après : aucun droit');

        setFakeMode('cashoutMode', 'pending');
        let res: RouteResult;
        try {
            res = await clientRefund(buyer, ticket.id);
        } finally {
            setFakeMode('cashoutMode', 'success');
        }
        assert.equal(res.status, 200, show(res));
        assert.equal(n(res.body.amount), PRICE + n(ticket.service_fee), 'remboursement total, frais de service compris');
        assert.equal(n(res.body.amount), n(payment.amount), 'égal au montant payé');
        await settleTicketRefunds();
    });

    test('même ville réécrite (casse, espaces) : aucun droit, rien n’est journalisé', async () => {
        const ev = await publishedEvent('r1b');
        const buyer = await newBuyer('llegala-meme-ville');
        const ticket = (await buyConfirmed(buyer, ev, [['Standard', 1]])).tickets[0];
        await changeCity(ev.eventId, '  dakar ');
        assert.equal(await refundOpen(ticket.id), false);
        const { data: log } = await service.from('event_city_changes').select('id').eq('event_id', ev.eventId);
        assert.deepEqual(log, []);
        const res = await clientRefund(buyer, ticket.id);
        assert.deepEqual([res.status, res.body.code], [409, 'POSTPONEMENT_REFUND_CLOSED'], show(res));
    });

    test('retour à la ville d’origine : le droit se referme (ville d’achat = ville actuelle)', async () => {
        const ev = await publishedEvent('r1c');
        const buyer = await newBuyer('llegala-retour');
        const ticket = (await buyConfirmed(buyer, ev, [['Standard', 1]])).tickets[0];
        await changeCity(ev.eventId, 'Saint-Louis');
        assert.equal(await refundOpen(ticket.id), true);
        await changeCity(ev.eventId, 'Dakar');
        assert.equal(await refundOpen(ticket.id), false);
    });
});

// ── Salles ──────────────────────────────────────────────────────────────────

async function retractCall(kind: 'GET' | 'POST', id: string, token: string): Promise<{ status: number; body: Row }> {
    const req = new NextRequest(`${BASE_URL}/api/halls/reservations/${id}/retract`, {
        method: kind, headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` }, ...(kind === 'POST' ? { body: '{}' } : {}),
    });
    const res = await (kind === 'GET' ? retractWindowRoute : retractRoute)(req, { params: Promise.resolve({ id }) });
    return { status: res.status, body: (await res.json()) as Row };
}

async function sql<T extends Row>(query: string, params: unknown[] = []): Promise<T[]> {
    return inspect(async (c) => (await c.query<T>(query, params)).rows);
}

let retractedRefundId: string | null = null;

describe('R2. Rétractation des salles (7 jours ouvrables)', () => {
    test('business_days_shift : lundi à samedi comptés, dimanche sauté, dans les deux sens', async () => {
        const rows = await sql<{ f: string; b: string; z: string }>(
            `SELECT public.business_days_shift(timestamp '2027-01-01 10:00', 7)::text AS f,
                    public.business_days_shift(timestamp '2027-01-15 10:00', -7)::text AS b,
                    public.business_days_shift(timestamp '2027-01-01 10:00', 0)::text AS z`);
        // Ven. 1er janvier 2027 + 7 jours ouvrables : sam. 2, (dim. 3), lun. 4 … sam. 9
        assert.deepEqual(rows[0], { f: '2027-01-09 10:00:00', b: '2027-01-07 10:00:00', z: '2027-01-01 10:00:00' });
    });

    test('dans le délai, règle stricte : remboursement de tout l’acompte (la règle ne rendrait rien) ; autre compte : introuvable', async () => {
        const client = await newBuyer('llegala-retract');
        const hall = await newHall(partner, { price_per_day: 200_000, cancellation_policy: 'STRICTE' });
        const id = String((await reserveRpc(client, hall, { days: 2, startInDays: 20 })).reservation_id);
        const row = await reservation(id);
        assert.ok(row.retract_until, 'échéance posée à la création');
        // Échéance = le plus tôt de « création + 7 jours ouvrables » et « début − 7 jours ouvrables » (heure de Dakar = UTC)
        const gap = await sql<{ s: number }>(
            `SELECT abs(extract(epoch FROM retract_until - LEAST(public.business_days_shift((created_at AT TIME ZONE 'UTC'), 7),
                                                              public.business_days_shift(lower(slot), -7))))::float AS s
               FROM public.hall_reservations WHERE id = $1`, [id]);
        assert.ok(gap[0].s < 60, `échéance décalée de ${gap[0].s} s`);

        const dep = await payConfirmed(client, id, 'ACOMPTE');
        const other = await newBuyer('llegala-retract-autre');
        assert.deepEqual([(await retractCall('GET', id, other.accessToken)).body.open], [false], 'autre compte : fermé');
        const refused = await retractCall('POST', id, other.accessToken);
        assert.equal(refused.status, 404, JSON.stringify(refused.body));

        const w = await retractCall('GET', id, client.accessToken);
        assert.deepEqual([w.status, w.body.open, n(w.body.refund)], [200, true, n(dep.amount)]);

        // Délai passé (échéance reculée dans une transaction annulée) : refus nommé, rien ne bouge
        const closed = await inRolledBackTransaction(async (db) => {
            await db.query(`UPDATE public.hall_reservations SET retract_until = public.hall_dakar_now() - interval '1 minute' WHERE id = $1`, [id]);
            return (await db.query<{ r: Row }>(`SELECT public.hall_reservation_retract(jsonb_build_object('reservation_id', $1::text, 'actor_id', $2::text)) AS r`, [id, client.userId])).rows[0].r;
        });
        assert.equal(closed.code, 'RETRACT_CLOSED', JSON.stringify(closed));

        const res = await retractCall('POST', id, client.accessToken);
        assert.equal(res.status, 200, JSON.stringify(res.body));
        const after = await reservation(id);
        assert.deepEqual([after.booking_state, n(after.refund_percent), n(after.refunded_amount), after.cancel_origin], ['ANNULEE_CLIENT', 100, n(dep.amount), 'CLIENT']);
        const { data: refunds } = await service.from('refunds').select('id, amount, settlement').eq('payment_id', dep.id);
        assert.deepEqual((refunds ?? []).map((r) => [n(r.amount), r.settlement]), [[n(dep.amount), 'PLATEFORME']]);
        retractedRefundId = String(refunds![0].id);
        const again = await retractCall('POST', id, client.accessToken);
        assert.equal(again.status, 409, 'une seule fois');
    });

    test('date trop proche (moins de 7 jours ouvrables avant le début) : aucun droit dès la création, 409 RETRACT_CLOSED', async () => {
        const client = await newBuyer('llegala-retract-proche');
        const hall = await newHall(partner, { price_per_day: 100_000 });
        const id = String((await reserveRpc(client, hall, { days: 1, startInDays: 5 })).reservation_id);
        assert.equal((await reservation(id)).retract_until, null);
        assert.equal((await retractCall('GET', id, client.accessToken)).body.open, false);
        const res = await retractCall('POST', id, client.accessToken);
        assert.deepEqual([res.status, res.body.code], [409, 'RETRACT_CLOSED'], JSON.stringify(res.body));
        assert.equal((await reservation(id)).booking_state, 'EN_ATTENTE_PAIEMENT', 'réservation intacte');
    });
});

describe('R3. Remboursement non versé 10 jours après sa décision : alerte de l’équipe', () => {
    test('9 jours : rien ; 10 jours : une alerte aux administrateurs des remboursements ; une seule fois', async () => {
        assert.ok(retractedRefundId, 'remboursement créé par R2');
        await newAdmin('llegala-overdue', ['refunds.manage']);
        const out = await inRolledBackTransaction(async (db) => {
            await db.query(`UPDATE public.refunds SET status = 'PENDING' WHERE id = $1`, [retractedRefundId]);
            const at = async (days: number) => (await db.query<{ n: number }>(
                `SELECT public.refund_overdue_alert((SELECT created_at FROM public.refunds WHERE id = $1) + make_interval(days => $2)) AS n`, [retractedRefundId, days])).rows[0].n;
            const alerted = async () => (await db.query<{ recipients: number }>(`SELECT recipients FROM public.refund_overdue_alerts WHERE refund_id = $1`, [retractedRefundId])).rows;
            await at(9);
            const after9 = await alerted();
            await at(10);
            const after10 = await alerted();
            const second = await at(11);
            const after11 = await alerted();
            const rows = (await db.query<{ n: number }>(
                `SELECT count(*)::int AS n FROM public.notification_outbox WHERE type = 'ADMIN_REFUND_OVERDUE' AND template_data->>'refund_id' = $1`, [retractedRefundId])).rows[0].n;
            return { after9, after10, second, after11, rows };
        });
        assert.deepEqual(out.after9, [], '9 jours : pas d’alerte');
        assert.equal(out.after10.length, 1, '10 jours : alerte');
        assert.ok(n(out.after10[0].recipients) >= 1, 'au moins un administrateur prévenu');
        assert.equal(out.second, 0, 'pas de seconde alerte');
        assert.equal(out.after11.length, 1);
        assert.ok(out.rows >= 1, 'avis en file');
    });

    test('remboursement versé : jamais d’alerte', async () => {
        assert.ok(retractedRefundId);
        const out = await inRolledBackTransaction(async (db) => {
            await db.query(`UPDATE public.refunds SET status = 'PROCESSED' WHERE id = $1`, [retractedRefundId]);
            await db.query(`SELECT public.refund_overdue_alert((SELECT created_at FROM public.refunds WHERE id = $1) + interval '30 days')`, [retractedRefundId]);
            return (await db.query(`SELECT 1 FROM public.refund_overdue_alerts WHERE refund_id = $1`, [retractedRefundId])).rows.length;
        });
        assert.equal(out, 0);
    });
});

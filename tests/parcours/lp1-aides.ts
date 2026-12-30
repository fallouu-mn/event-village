/**
 * Lot P1 — outils des suites lp1-*. Les pannes sont simulées au plus près du réel : la réponse d'UNE fonction de la base est
 * remplacée par une erreur 500, pour les seuls appels voulus ; tout le reste part vraiment à la base locale.
 */
import '../helpers/env';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { CashoutService } from '../../lib/payments/cashout.service';
import { writeLocal } from '../helpers/db';
import { buyConfirmed, createPartnerEvent, newPartner, withSettings, type TestPartner } from './finance-helpers';
import { withEnv } from './notif-helpers';
import { callsOf, cart, checkout, cronRequest, importModule, newBuyer, service, type Buyer, type PaymentRow, type SaleEvent } from './paiement-helpers';

export type Row = Record<string, unknown>;
export const PRICE = 5_000;

/** Le temps de `run`, la fonction `rpc` de la base répond une erreur pour les appels que `matches` retient. */
export async function withRpcFailure<T>(rpc: string, matches: (args: Row) => boolean, run: () => Promise<T>): Promise<{ value: T; hits: number }> {
    const original = globalThis.fetch;
    let hits = 0;
    globalThis.fetch = (async (input: Parameters<typeof fetch>[0], init?: Parameters<typeof fetch>[1]) => {
        const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
        if (new URL(url).pathname.endsWith(`/rest/v1/rpc/${rpc}`) && matches(JSON.parse(String(init?.body ?? '{}')) as Row)) {
            hits++;
            return new Response(JSON.stringify({ code: 'XX000', message: `panne simulée de ${rpc}`, details: null, hint: null }),
                { status: 500, headers: { 'content-type': 'application/json' } });
        }
        return original(input, init);
    }) as typeof fetch;
    try {
        return { value: await run(), hits };
    } finally {
        globalThis.fetch = original;
    }
}

/**
 * Le temps de `run`, les écritures directes sur CE versement que `matches` retient (corps, rang parmi les écritures d'envoi
 * « ENVOYE ») échouent. Rend aussi toutes les écritures vues, dans l'ordre.
 */
export async function withCashoutWriteFailure<T>(cashoutId: string, matches: (body: Row, sentRank: number) => boolean, run: () => Promise<T>): Promise<{ value: T; writes: Row[] }> {
    const original = globalThis.fetch;
    const writes: Row[] = [];
    let sentRank = 0;
    globalThis.fetch = (async (input: Parameters<typeof fetch>[0], init?: Parameters<typeof fetch>[1]) => {
        const url = new URL(typeof input === 'string' ? input : input instanceof URL ? input.href : input.url);
        if (init?.method === 'PATCH' && url.pathname.endsWith('/rest/v1/cashouts') && url.searchParams.get('id') === `eq.${cashoutId}`) {
            const body = JSON.parse(String(init.body ?? '{}')) as Row;
            writes.push(body);
            if (body.status === 'ENVOYE') sentRank++;
            if (matches(body, sentRank)) {
                return new Response(JSON.stringify({ code: 'XX000', message: 'panne simulée de cashouts', details: null, hint: null }),
                    { status: 500, headers: { 'content-type': 'application/json' } });
            }
        }
        return original(input, init);
    }) as typeof fetch;
    try {
        return { value: await run(), writes };
    } finally {
        globalThis.fetch = original;
    }
}

/** Passage de la tâche payments-reconcile, lot large (les lignes des autres suites n'écartent pas celles du cas). */
export async function runCron(): Promise<{ status: number; body: Row }> {
    const { GET } = await importModule('../../app/api/cron/payments-reconcile/route');
    return withEnv({ PAYMENT_RECONCILE_BATCH: '1000' }, async () => {
        const res: Response = await GET(cronRequest('/api/cron/payments-reconcile'));
        return { status: res.status, body: (await res.json()) as Row };
    });
}

export async function cronOk(): Promise<Row> {
    const { status, body } = await runCron();
    assert.equal(status, 200, `cron payments-reconcile : ${JSON.stringify(body)}`);
    return body;
}

/** Paiement de billets en attente, créé il y a `minutes`. */
export async function agedPayment(ev: SaleEvent, label: string, minutes: number): Promise<{ buyer: Buyer; payment: PaymentRow }> {
    const buyer = await newBuyer(`lp1-${label}`);
    const r = await checkout(buyer, cart(ev.eventId, [[ev.categories.Standard.id, 1]], buyer));
    assert.equal(r.status, 200, JSON.stringify(r.body));
    const { error } = await service.from('payments').update({ created_at: new Date(Date.now() - minutes * 60_000).toISOString() }).eq('id', r.payment!.id);
    assert.equal(error, null, `vieillissement : ${error?.message}`);
    return { buyer, payment: r.payment! };
}

export async function rowOf(table: 'cashouts' | 'refunds' | 'withdrawals' | 'tickets' | 'payments', id: string): Promise<Row> {
    const { data, error } = await service.from(table).select('*').eq('id', id).single();
    assert.equal(error, null, `${table} ${id} : ${error?.message}`);
    return data as Row;
}

export async function watchOf(paymentId: string): Promise<Row | null> {
    const { data, error } = await service.from('payment_watch').select('*').eq('payment_id', paymentId).maybeSingle();
    assert.equal(error, null, `payment_watch ${paymentId} : ${error?.message}`);
    return data as Row | null;
}

/** L'attente avant le prochain essai est passée. */
export async function endWait(paymentId: string): Promise<void> {
    await writeLocal((c) => c.query(`UPDATE public.payment_watch SET next_attempt_at = now() - interval '1 second' WHERE payment_id = $1`, [paymentId]));
}

/** Le dernier avis « paiements en échec », s'il existe, date de plus d'une heure. */
export async function endAlertPause(): Promise<void> {
    await writeLocal((c) => c.query(`UPDATE public.payment_watch SET last_alerted_at = last_alerted_at - interval '61 minutes' WHERE last_alerted_at IS NOT NULL`));
}

export async function auditsOf(action: string, objectId: string): Promise<Row[]> {
    const { data, error } = await service.from('audit_logs').select('*').eq('action', action).eq('object_id', objectId);
    assert.equal(error, null, `journal ${action} : ${error?.message}`);
    return (data ?? []) as Row[];
}

/** Envois demandés au faux SamirPay vers ce numéro neuf. */
export function sendsTo(phone9: string): number {
    return callsOf('sendCashout').filter((c) => c.args.phoneNumber === phone9).length;
}

export async function ageCashout(id: string, minutes: number, column: 'created_at' | 'sent_at' | 'send_started_at' = 'created_at'): Promise<void> {
    const { error } = await service.from('cashouts').update({ [column]: new Date(Date.now() - minutes * 60_000).toISOString() }).eq('id', id);
    assert.equal(error, null, `${column} du versement ${id} : ${error?.message}`);
}

export interface Refund { buyer: Buyer; ticketId: string; paymentId: string; cashoutId: string; refundId: string; amount: number }

/** Billet payé puis remboursé par la partenaire : versement TICKET_REFUND à envoyer. */
export async function ticketRefund(label: string): Promise<Refund> {
    const partner = await newPartner(`lp1-${label}`);
    const ev = await createPartnerEvent(partner.partnerId, `lp1 ${label}`, [{ name: 'Standard', price: PRICE, total: 20 }]);
    const buyer = await newBuyer(`lp1-${label}`);
    const { tickets, payment } = await buyConfirmed(buyer, ev, [['Standard', 1]]);
    const ticketId = String(tickets[0].id);
    const out = await CashoutService.requestTicketRefund({ ticketId, actorId: partner.userId, reason: `Lot P1 ${label}` });
    assert.equal(out.ok, true, `remboursement refusé : ${JSON.stringify(out)}`);
    const row = await rowOf('cashouts', out.cashout!.id);
    assert.equal(row.status, 'A_ENVOYER', 'précondition : à envoyer');
    return { buyer, ticketId, paymentId: payment.id, cashoutId: String(row.id), refundId: String(row.refund_id), amount: Number(row.amount) };
}

export interface Withdrawal { partner: TestPartner; withdrawalId: string; cashoutId: string; gross: number }

/** Partenaire dont une vente est disponible, retrait de 10 000 F demandé : versement WITHDRAWAL à envoyer. */
export async function withdrawal(label: string): Promise<Withdrawal> {
    const partner = await newPartner(`lp1-ret-${label}`);
    const ev = await createPartnerEvent(partner.partnerId, `lp1 ret ${label}`, [{ name: 'Standard', price: PRICE, total: 20 }]);
    const buyer = await newBuyer(`lp1-ret-${label}`);
    await withSettings({ 'finance.payout_hold_enabled': false }, () => buyConfirmed(buyer, ev, [['Standard', 4]]));
    const out = await withSettings({ 'finance.withdrawal_fee_rate': 1, 'finance.withdrawal_min_amount': 5000, 'finance.withdrawal_bank_enabled': false }, async () => {
        const { data, error } = await service.rpc('withdrawal_request', {
            p: { user_id: partner.userId, account_kind: 'ORGANISATEUR', gross_amount: 10_000, method: 'MOBILE_MONEY', operator: 'WAVE', phone_number: partner.phone9, client_key: randomUUID() },
        });
        assert.equal(error, null, `withdrawal_request : ${error?.message}`);
        return (data ?? {}) as Row;
    });
    assert.equal(out.ok, true, `retrait refusé : ${JSON.stringify(out)}`);
    return { partner, withdrawalId: String(out.withdrawal_id), cashoutId: String(out.cashout_id), gross: 10_000 };
}

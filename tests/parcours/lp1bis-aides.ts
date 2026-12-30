/** Lot P1-bis — outils des suites lp1bis-* (en plus de lp1-aides). */
import '../helpers/env';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { CashoutService } from '../../lib/payments/cashout.service';
import { writeLocal } from '../helpers/db';
import { authed, type RouteResult } from './acces-helpers';
import { confirmPassword, STRONG_PASSWORD } from './helpers';
import { outboxRows, type TestAdmin } from './notif-helpers';
import { deliverWebhook, fakePay, importModule, providerSays, service, setFakeMode, type Buyer, type PaymentRow, type SaleEvent } from './paiement-helpers';
import { agedPayment, rowOf, type Row } from './lp1-aides';

export const NOTE = 'Vérifié dans le tableau de bord SamirPay (test du lot P1-bis)';
export const THREE_CHANNELS = ['EMAIL', 'IN_APP', 'PUSH'];

export async function withMode<T>(mode: string, run: () => Promise<T>): Promise<T> {
    setFakeMode('cashoutMode', mode);
    try {
        return await run();
    } finally {
        setFakeMode('cashoutMode', 'success');
    }
}

/** Envoyé, encore « en attente » chez SamirPay ; rend l'identifiant de cet envoi. */
export async function sendPending(cashoutId: string): Promise<string> {
    assert.equal((await withMode('pending', () => CashoutService.send(cashoutId))).status, 'ENVOYE', 'précondition : envoyé');
    return String((await rowOf('cashouts', cashoutId)).samirpay_transaction_id);
}

/** INCERTAIN dont la base connaît l'identifiant (base en panne au retour de SamirPay, puis tâche). */
export async function uncertainWithId(cashoutId: string): Promise<string> {
    const transactionId = await sendPending(cashoutId);
    const { error } = await service.from('cashouts').update({ status: 'INCERTAIN', last_error: 'délai dépassé (test)' }).eq('id', cashoutId);
    assert.equal(error, null, error?.message);
    return transactionId;
}

type Method = 'checkTransactionStatus' | 'sendCashout' | 'getSolde';

/** Le temps de `run`, `before` s'exécute avant l'appel de `method` au faux SamirPay ; `after` peut changer la réponse. */
export async function aroundGateway<T>(
    method: Method, before: (args: unknown[]) => Promise<void>, run: () => Promise<T>, after: (reply: Row, args: unknown[]) => Row = (r) => r): Promise<T> {
    const fake = fakePay();
    const original = fake[method];
    fake[method] = async (...args: unknown[]) => {
        await before(args);
        return after(await original.apply(fake, args), args);
    };
    try {
        return await run();
    } finally {
        fake[method] = original;
    }
}

/** Point de rencontre : chaque appel attend que `n` appels soient arrivés (10 s au plus : sinon l'essai ne prouve rien). */
export function meeting(n: number): () => Promise<void> {
    let arrived = 0;
    let open: () => void = () => undefined;
    const all = new Promise<void>((resolve) => { open = resolve; });
    return async () => {
        if (++arrived >= n) open();
        let timer: NodeJS.Timeout | undefined;
        await Promise.race([all, new Promise<never>((_, reject) => { timer = setTimeout(() => reject(new Error(`rencontre manquée : ${arrived}/${n}`)), 10_000); })]).finally(() => clearTimeout(timer));
    };
}

export async function alertsOf(cashoutId: string): Promise<Row[]> {
    const { data, error } = await service.from('cashout_alerts').select('*').eq('cashout_id', cashoutId).order('created_at');
    assert.equal(error, null, error?.message);
    return (data ?? []) as Row[];
}

/** Avis de ce type reçus par cet administrateur pour ce versement ou ce paiement : canaux. */
export async function noticesTo(admin: TestAdmin, type: string, id: string): Promise<string[]> {
    return (await outboxRows({ type, userId: admin.userId })).filter((r) => r.template_data.cashout_id === id || r.template_data.payment_id === id).map((r) => r.channel).sort();
}

/** « Versements à reprendre » : lignes de ce versement ou de ce paiement (une seule au plus). */
export async function listedFor(admin: TestAdmin, id: string): Promise<Row | undefined> {
    const { GET } = await importModule('../../app/api/admin/refunds/route');
    const res: Response = await GET(authed('/api/admin/refunds?state=to_retry', 'GET', admin));
    const body = (await res.json()) as { items: Row[] };
    assert.equal(res.status, 200, JSON.stringify(body));
    const mine = body.items.filter((i) => i.id === id);
    assert.ok(mine.length <= 1, `une seule ligne par versement : ${JSON.stringify(mine)}`);
    return mine[0];
}

export async function post(route: string, url: string, user: Buyer, id: string, body: Row): Promise<RouteResult> {
    const { POST } = await importModule(route);
    const res: Response = await POST(authed(url, 'POST', user, body), { params: Promise.resolve({ id }) });
    return { status: res.status, body: (await res.json()) as Row };
}

/** « Marquer vérifié » ; `transactionId` : identifiant saisi à l'écran pour un versement marqué versé (I-1). */
export const clearAlert = (user: Buyer, id: string, note = NOTE, transactionId?: string) =>
    post('../../app/api/admin/cashouts/[id]/clear-alert/route', `/api/admin/cashouts/${id}/clear-alert`, user, id, { note, transaction_id: transactionId });
/** « Remettre à payer » (I-1). */
export const repay = (user: Buyer, id: string, body: Row = { reason: 'Le support SamirPay confirme : rien reçu (test)', reference: 'SUP-LP1BIS' }) =>
    post('../../app/api/admin/cashouts/[id]/repay/route', `/api/admin/cashouts/${id}/repay`, user, id, body);
export const closeReview = (user: Buyer, id: string, decision: string, note = NOTE) => post('../../app/api/admin/payments/[id]/review/route', `/api/admin/payments/${id}/review`, user, id, { decision, note });

/** Session du super-administrateur dont le mot de passe vient d'être saisi. */
export async function withPassword(admin: TestAdmin): Promise<TestAdmin> {
    await confirmPassword(admin, STRONG_PASSWORD);
    return admin;
}

export function sessionIdOf(user: Buyer): string {
    const claims = JSON.parse(Buffer.from(user.accessToken.split('.')[1] ?? '', 'base64url').toString('utf8')) as { session_id: string };
    return claims.session_id;
}

/** Paiement de billets payé chez SamirPay dont les réservations n'existent plus : mis « à vérifier » par le webhook. */
export async function underReview(ev: SaleEvent, label: string): Promise<{ buyer: Buyer; payment: PaymentRow }> {
    const { buyer, payment } = await agedPayment(ev, label, 30);
    await loseReservations(payment);
    providerSays(payment, 'SUCCESS');
    assert.equal((await deliverWebhook(payment)).status, 200);
    const { data, error } = await service.from('payment_watch').select('review_at').eq('payment_id', payment.id).single();
    assert.equal(error, null, error?.message);
    assert.ok(data?.review_at, 'précondition : paiement « à vérifier »');
    return { buyer, payment };
}

/** Les réservations sont rendues, puis effacées ; le paiement reste en attente. */
export async function loseReservations(payment: PaymentRow): Promise<void> {
    const { error } = await service.rpc('payment_release', { p_payment_id: payment.id, p_status: 'EXPIRED', p_reason: 'PENDING_TOO_OLD' });
    assert.equal(error, null, error?.message);
    await writeLocal(async (c) => {
        await c.query('DELETE FROM public.stock_reservations WHERE payment_id = $1', [payment.id]);
        await c.query(`UPDATE public.payments SET status = 'PENDING' WHERE id = $1`, [payment.id]);
    });
}

/** Transaction réussie chez le faux SamirPay, que la base ne connaît pas (versée depuis le tableau de bord). */
export async function paidElsewhere(phoneNumber: string, amount: number): Promise<string> {
    const fake = fakePay();
    const { transactionId } = await fake.sendCashout({ phoneNumber, operatorName: 'WAVE', firstName: 'Essai', lastName: 'Hors base', amount });
    return String(transactionId);
}

export const newReference = (): string => `TX${randomUUID().replaceAll('-', '').slice(0, 8).toUpperCase()}`;

export const resend = (admin: TestAdmin, cashoutId: string) => CashoutService.adminDecide({ cashoutId, actorId: admin.userId, sessionId: sessionIdOf(admin), action: 'RESEND', reason: 'Renvoi demandé (test du lot P1-bis)' });
export const markPaid = (admin: TestAdmin, cashoutId: string, reference: string) =>
    CashoutService.adminDecide({ cashoutId, actorId: admin.userId, sessionId: sessionIdOf(admin), action: 'MARK_PAID', reason: 'Versé constaté (test du lot P1-bis)', reference });

/** Seconde transaction annoncée pour ce versement, comme le service la signale. */
export async function secondTransaction(cashoutId: string, transactionId: string, extra: Row = {}): Promise<Row> {
    const { data, error } = await service.rpc('cashout_second_transaction', { p_cashout_id: cashoutId, p_provider: { transaction_id: transactionId, provider_status: 'SUCCESS', ...extra } });
    assert.equal(error, null, error?.message);
    return data as Row;
}

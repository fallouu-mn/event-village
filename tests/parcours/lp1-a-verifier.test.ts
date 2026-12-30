/**
 * Lot P1, défaut D3 — argent encaissé, achat non confirmable : on prévient (docs/audit/lot-p1.md).
 * Cas réel : paiement de billets payé chez SamirPay dont les réservations n'existent plus (payment_confirm répond NO_ITEMS).
 *  1. par le webhook : paiement « à vérifier », avis durable aux administrateurs qui ont le droit des remboursements, une ligne
 *     au journal, rien de livré, rien de remboursé ; ni la tâche, ni la page, ni un second webhook n'envoient un second avis ;
 *     jamais expiré ni annulé ensuite ; la page le dit (under_review) ;
 *  2. succès tardif d'un paiement expiré : même traitement ;
 *  3. un paiement confirmé entre-temps n'est pas marqué.
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { writeLocal } from '../helpers/db';
import { assertPaymentInvariants } from '../helpers/payment-invariants';
import { authed } from './acces-helpers';
import { outboxRows, type TestAdmin } from './notif-helpers';
import { callsOf, createSaleEvent, deliverWebhook, eventTickets, importModule, paymentById, pollStatus, providerSays, service, type PaymentRow, type SaleEvent } from './paiement-helpers';
import { newAdminWith } from './terrain-helpers';
import { agedPayment, auditsOf, cronOk, watchOf, type Row } from './lp1-aides';

let ev: SaleEvent;
let admin: TestAdmin;
let plainAdmin: TestAdmin;
const reviewed: string[] = [];

before(async () => {
    ev = await createSaleEvent('lp1-a-verifier', [{ name: 'Standard', price: 2_500, total: 50 }]);
    admin = await newAdminWith(['refunds.manage'], { label: 'lp1-d3' });
    plainAdmin = await newAdminWith(['payments.read'], { label: 'lp1-d3-sans' });
});

after(async () => {
    // Lot P1-bis (M-5) : la base refuse de libérer un paiement « à vérifier » : la marque est retirée d'abord
    await writeLocal((c) => c.query('UPDATE public.payment_watch SET review_at = NULL WHERE payment_id = ANY ($1::uuid[])', [reviewed]));
    for (const id of reviewed) await service.rpc('payment_release', { p_payment_id: id, p_status: 'CANCELLED', p_reason: 'FIN_DE_TEST' });
    const { error } = await service.from('users').update({ status: 'SUSPENDU' }).in('id', [admin.userId, plainAdmin.userId]);
    assert.equal(error, null, error?.message);
    await assertPaymentInvariants('lp1-a-verifier');
});

/** Le paiement perd ses réservations (rendues puis effacées, places remises en vente). */
async function loseItems(payment: PaymentRow, status: 'PENDING' | 'EXPIRED'): Promise<void> {
    const { error } = await service.rpc('payment_release', { p_payment_id: payment.id, p_status: 'EXPIRED', p_reason: 'PENDING_TOO_OLD' });
    assert.equal(error, null, error?.message);
    await writeLocal(async (c) => {
        await c.query('DELETE FROM public.stock_reservations WHERE payment_id = $1', [payment.id]);
        await c.query('UPDATE public.payments SET status = $2::public.payment_status_enum WHERE id = $1', [payment.id, status]);
    });
    providerSays(payment, 'SUCCESS');
    reviewed.push(payment.id);
}

async function alerts(who: TestAdmin, paymentId: string): Promise<string[]> {
    return (await outboxRows({ type: 'ADMIN_PAYMENT_TO_REVIEW', userId: who.userId })).filter((r) => r.template_data.payment_id === paymentId).map((r) => r.channel).sort();
}

async function nothingDelivered(payment: PaymentRow): Promise<void> {
    assert.deepEqual((await eventTickets(ev.eventId)).filter((t) => t.payment_id === payment.id), [], 'aucun billet');
    const { data, error } = await service.from('cashouts').select('id').eq('payment_id', payment.id);
    assert.equal(error, null, error?.message);
    assert.deepEqual(data, [], 'aucun remboursement automatique');
}

describe('D3 — argent encaissé, achat non confirmable', () => {
    test('1. webhook : à vérifier, administrateurs prévenus une fois, rien livré, écran client', async () => {
        const { buyer, payment } = await agedPayment(ev, 'a-verifier', 180);
        await loseItems(payment, 'PENDING');
        assert.equal((await deliverWebhook(payment)).status, 200);

        const watch = await watchOf(payment.id);
        assert.ok(watch?.review_at, 'paiement « à vérifier »');
        assert.deepEqual([watch?.review_reason, watch?.review_source], ['NO_ITEMS', 'WEBHOOK']);
        assert.deepEqual(await alerts(admin, payment.id), ['EMAIL', 'IN_APP', 'PUSH'], 'avis durable');
        assert.deepEqual(await alerts(plainAdmin, payment.id), [], 'rien sans le droit des remboursements');
        await nothingDelivered(payment);

        // Vu par le client : ni annulation, ni expiration (paiement de 3 h), ni appel de plus à SamirPay
        const seen = callsOf('checkTransactionStatus').length;
        const status = await pollStatus(buyer.accessToken, payment.id);
        assert.equal(status.status, 200, JSON.stringify(status.body));
        assert.deepEqual([status.body.status, status.body.under_review], ['PENDING', true]);
        assert.equal(callsOf('checkTransactionStatus').length, seen, 'plus aucune vérification automatique');
        const { POST } = await importModule('../../app/api/payments/[transactionId]/cancel/route');
        const cancel: Response = await POST(authed(`/api/payments/${payment.id}/cancel`, 'POST', buyer, {}), { params: Promise.resolve({ transactionId: payment.id }) });
        const refused = (await cancel.json()) as Row;
        assert.deepEqual([cancel.status, refused.code], [409, 'PAYMENT_VERIFICATION_PENDING'], JSON.stringify(refused));

        await cronOk();
        await deliverWebhook(payment);
        await cronOk();
        assert.equal((await paymentById(payment.id)).status, 'PENDING', 'ni expiré ni annulé tout seul');
        assert.equal((await alerts(admin, payment.id)).length, 3, 'un seul avis');
        assert.equal((await auditsOf('PAYMENT_TO_REVIEW', payment.id)).length, 1, 'une ligne du journal');
        await nothingDelivered(payment);

        // L'avis mène à une ligne qui existe, sans décision proposée
        const { GET } = await importModule('../../app/api/admin/refunds/route');
        const list = (await (await GET(authed('/api/admin/refunds?state=to_retry', 'GET', admin))).json()) as { items: Row[] };
        const item = list.items.find((i) => i.id === payment.id);
        assert.deepEqual([item?.kind_label, item?.state_label, item?.can_resend, item?.can_mark_paid, item?.can_mark_not_sent, item?.amount],
            ['Paiement reçu, achat non livré', 'À vérifier', false, false, false, Number((await paymentById(payment.id)).amount)]);
    });

    test('2. succès tardif d’un paiement expiré : même traitement, par la tâche', async () => {
        const { buyer, payment } = await agedPayment(ev, 'tardif-vide', 90);
        await loseItems(payment, 'EXPIRED');
        const body = await cronOk();
        assert.ok(Number(body.late_not_confirmable) >= 1, JSON.stringify(body));
        assert.equal((await watchOf(payment.id))?.review_source, 'RECONCILIATION');
        assert.equal((await alerts(admin, payment.id)).length, 3);
        const status = await pollStatus(buyer.accessToken, payment.id);
        assert.deepEqual([status.body.status, status.body.under_review], ['EXPIRED', true], 'l’écran ne dit pas « expiré »');
        await nothingDelivered(payment);
    });

    test('3. paiement déjà confirmé : jamais marqué ; écran ordinaire', async () => {
        const { buyer, payment } = await agedPayment(ev, 'confirme', 20);
        providerSays(payment, 'SUCCESS');
        assert.equal((await deliverWebhook(payment)).status, 200);
        const { data, error } = await service.rpc('payment_review_mark', { p_payment_id: payment.id, p_reason: 'TEST', p_source: 'TEST' });
        assert.equal(error, null, error?.message);
        assert.deepEqual(data, { under_review: false, status: 'SUCCESS' });
        assert.equal(await watchOf(payment.id), null);
        assert.deepEqual(await alerts(admin, payment.id), []);
        const status = await pollStatus(buyer.accessToken, payment.id);
        assert.deepEqual([status.body.status, status.body.under_review], ['SUCCESS', false]);
    });
});

/**
 * Lot « Finitions » — avis vérifiés des salles et des établissements, réponses des prestataires, invitation après
 * coup, masquage, bilan de mise en avant. Parcours réels en base locale (rôle de service, comme les routes).
 *  A. Éligibilité : salle payée et passée, table venue, commande remise ; refus annulée, absente, future, trop
 *     tardive, deux fois, autre compte, son propre lieu ; 1 à 5 étoiles et 500 caractères.
 *  B. Affichage : moyenne, nombre, prénom et initiale, réponse sous l'avis.
 *  C. Réponse : une seule, délai de 48 h, auteur prévenu (cloche et push, boîte d'envoi).
 *  D. Masquage admin avec motif (avis et réponse), droit revérifié.
 *  E. Invitation après coup : une cloche et un push par source honorée sans avis, jamais deux fois.
 *  F. Bilan de mise en avant : billets et montant pendant la période vs même durée avant, au franc près.
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { service, newBuyer, type Buyer } from './paiement-helpers';
import { newPartner, createPartnerEvent, superadminId, type TestPartner } from './finance-helpers';
import { newHall, dayFromNow, openHallsService } from './l10a-helpers';
import { newVenue, openTablesService } from './l11a-helpers';
import { tableReservationFixture } from '../helpers/table-fixtures';
import { openConcurrentClient } from '../helpers/db';

type Row = Record<string, unknown>;

let restoreHalls: () => Promise<void>;
let restoreTables: () => Promise<void>;
let owner: TestPartner;
let client: Buyer;
let autre: Buyer;
/** Lot UX-B (correctif d'isolation) : commandes fixtures créées par cette suite, supprimées à la fin — sinon elles
 *  faussent l'invariant global (o1/o2) des suites suivantes du même lot, dont le rejouable lot 12a. */
const fixtureOrderIds: string[] = [];

before(async () => {
    restoreHalls = await openHallsService();
    restoreTables = await openTablesService();
    owner = await newPartner('lfin-avis-proprio');
    client = await newBuyer('lfin-avis-client', { firstName: 'Fatou', lastName: 'Diop' });
    autre = await newBuyer('lfin-avis-autre', { firstName: 'Moussa', lastName: 'Ba' });
});

after(async () => {
    if (fixtureOrderIds.length > 0) {
        const { error } = await service.from('orders').delete().in('id', fixtureOrderIds);
        if (error) console.warn('[lfin-avis] commandes fixtures non supprimées :', error.message);
    }
    await restoreTables();
    await restoreHalls();
});

async function rpc(fn: string, p: unknown): Promise<Row> {
    const { data, error } = await service.rpc(fn, { p });
    assert.equal(error, null, `${fn} : ${error?.message}`);
    return (data ?? {}) as Row;
}

async function sql(flag: string, text: string, params: unknown[]): Promise<void> {
    const c = await openConcurrentClient({ applicationName: 'ev-test-lfin' });
    try {
        await c.query(`SELECT set_config('${flag}', 'on', true)`);
        await c.query(text, params as never[]);
        await c.commit();
    } finally {
        await c.close();
    }
}

/** Réservation de salle fabriquée dans l'état demandé (écriture de service, comme les suites antérieures). */
async function hallReservation(state: string, daysAgo: number, clientId: string = client.userId): Promise<{ hallId: string; reservationId: string }> {
    const hallId = await newHall(owner);
    const day = dayFromNow(-daysAgo);
    const paid = state === 'PAYEE' ? 100_000 : state === 'ACOMPTE_PAYE' ? 30_000 : 0;
    const { data, error } = await service.from('hall_reservations').insert({
        hall_id: hallId, client_id: clientId, partner_id: owner.partnerId,
        start_date: day, end_date: day, total_amount: 100_000, deposit_amount: 30_000, balance_amount: 70_000,
        booking_state: state, paid_amount: paid,
    }).select('id').single();
    assert.equal(error, null, `réservation de salle ${state} : ${error?.message}`);
    return { hallId, reservationId: String(data!.id) };
}

/** Réservation de table gratuite confirmée, déplacée dans l'état demandé par écriture signalée. */
async function tableReservation(state: 'ARRIVEE' | 'ABSENT' | 'CONFIRMEE', daysAgo: number): Promise<{ venueId: string; reservationId: string }> {
    const fx = await tableReservationFixture({ partnerId: owner.partnerId, clientId: client.userId, date: dayFromNow(-daysAgo) });
    if (state === 'ARRIVEE') {
        await sql('event_village.table_booking',
            `UPDATE public.table_reservations SET booking_state = 'ARRIVEE', arrived_at = now() - interval '${daysAgo} days' WHERE id = $1`, [fx.reservationId]);
    } else if (state === 'ABSENT') {
        await sql('event_village.table_booking',
            `UPDATE public.table_reservations SET booking_state = 'ABSENT', absent_at = now() - interval '${daysAgo} days' WHERE id = $1`, [fx.reservationId]);
    }
    return { venueId: fx.venueId, reservationId: fx.reservationId };
}

/** Commande remise (ou non) d'un établissement, écrite avec le drapeau des fonctions en base.
 *  Lot UX-A : ligne, paiement et écriture VENTE cohérents (les invariants globaux des suites voisines
 *  du même lot lisent ces commandes ; une commande sans lignes ni paiement les ferait échouer). */
async function orderFixture(state: 'REMISE' | 'EN_PREPARATION'): Promise<{ venueId: string; orderId: string }> {
    const venueId = await newVenue(owner);
    const c = await openConcurrentClient({ applicationName: 'ev-test-lfin' });
    try {
        await c.query(`SELECT set_config('event_village.order_flow', 'on', true)`);
        const { rows } = await c.query<{ id: string }>(
            `INSERT INTO public.orders (order_number, client_id, partner_id, venue_id, subtotal, goods_total, items_amount,
                 total_amount, paid_amount, paid_goods, balance_amount, payment_type, payment_status, delivery_mode, scheduled_for,
                 order_state, handed_over_at, closed_at)
             VALUES ($1, $2::uuid, $3::uuid, $4::uuid, 5000, 5000, 5000, 5000, 5000, 5000, 0, 'INTEGRAL', 'SUCCESS', 'RETRAIT',
                 now() - interval '2 days', $5, CASE WHEN $5 = 'REMISE' THEN now() - interval '2 days' END,
                 CASE WHEN $5 = 'REMISE' THEN now() - interval '2 days' END)
             RETURNING id`,
            [`CMD-LFIN-${randomUUID().slice(0, 8)}`, client.userId, owner.partnerId, venueId, state]);
        const orderId = String(rows[0].id);
        const { rows: prods } = await c.query<{ id: string }>(
            `INSERT INTO public.products (partner_id, venue_id, name, price, status)
             VALUES ($1::uuid, $2::uuid, 'Plat fixture lfin', 5000, 'DISPONIBLE') RETURNING id`,
            [owner.partnerId, venueId]);
        await c.query(
            `INSERT INTO public.order_items (order_id, product_id, product_name, quantity, unit_price, total_price, base_price)
             VALUES ($1::uuid, $2::uuid, 'Plat fixture lfin', 1, 5000, 5000, 5000)`,
            [orderId, String(prods[0].id)]);
        const paymentId = randomUUID();
        await c.query(
            `INSERT INTO public.payments (id, transaction_id, client_id, partner_id, order_id, payment_target, amount, facial_amount, status, paid_at, created_at, partner_payout_amount, metadata)
             VALUES ($1::uuid, $2, $3::uuid, $4::uuid, $5::uuid, 'ORDER', 5000, 5000, 'SUCCESS', now() - interval '2 days', now() - interval '2 days', 5000, '{}'::jsonb)`, // reversement = facial ; le déclencheur du grand livre écrit la VENTE (pas d'insertion manuelle)
            [paymentId, `LFIN-PAY-${orderId}`, client.userId, owner.partnerId, orderId]);
        // Pas d'écriture VENTE manuelle : le déclencheur du grand livre la crée à la confirmation du paiement.
        await c.commit();
        fixtureOrderIds.push(orderId);
        return { venueId, orderId };
    } finally {
        await c.close();
    }
}

async function submitVenue(kind: string, id: string, rating = 5, comment: string | null = 'Très bien accueilli.'): Promise<Row> {
    return rpc('venue_review_submit', { user_id: client.userId, source_kind: kind, source_id: id, rating: String(rating), comment });
}

/** Lot « Droits admin — A » (M3) : « sorte : motif » de chaque avis REVIEW_HIDDEN_BY_ADMIN reçu par le prestataire. */
async function hiddenReasons(): Promise<string[]> {
    const { data, error } = await service.from('notification_outbox').select('template_data').eq('recipient_user_id', owner.userId)
        .eq('type', 'REVIEW_HIDDEN_BY_ADMIN').order('created_at');
    assert.equal(error, null, `avis de masquage : ${error?.message}`);
    return ((data ?? []) as Array<{ template_data: Row }>).map((x) => `${String(x.template_data.kind)} : ${String(x.template_data.reason)}`);
}

async function outboxTypes(userId: string, type: string): Promise<string[]> {
    const { data, error } = await service.from('notification_outbox').select('channel')
        .eq('recipient_user_id', userId).eq('type', type);
    assert.equal(error, null, `boîte d'envoi ${type} : ${error?.message}`);
    return ((data ?? []) as Row[]).map((r) => String(r.channel)).sort();
}

describe('A. avis de lieu : qui peut, qui ne peut pas', () => {
    test('salle payée et passée : avis accepté une fois, puis refusé ; autre compte : introuvable', async () => {
        const { reservationId } = await hallReservation('PAYEE', 3);
        const elig = await service.rpc('venue_review_eligibility', { p_user: client.userId, p_source_kind: 'SALLE', p_source_id: reservationId });
        assert.equal(elig.error, null, elig.error?.message);
        assert.equal((elig.data as Row).eligible, true, JSON.stringify(elig.data));

        const first = await submitVenue('SALLE', reservationId, 5);
        assert.equal(first.ok, true, JSON.stringify(first));

        const second = await submitVenue('SALLE', reservationId, 4);
        assert.deepEqual([second.ok, second.code], [false, 'ALREADY_REVIEWED'], JSON.stringify(second));

        const otherElig = await service.rpc('venue_review_eligibility', { p_user: autre.userId, p_source_kind: 'SALLE', p_source_id: reservationId });
        assert.equal((otherElig.data as Row).code, 'NOT_FOUND', 'le détail d’une autre personne ne donne aucun indice');
    });

    test('refus : réservation annulée, pas encore passée, trop tardive (90 jours), sa propre salle', async () => {
        const cancelled = await hallReservation('ANNULEE_CLIENT', 2);
        const r1 = await submitVenue('SALLE', cancelled.reservationId);
        assert.deepEqual([r1.ok, r1.code], [false, 'NOT_HELD'], JSON.stringify(r1));

        const future = await hallReservation('PAYEE', -5);
        const r2 = await submitVenue('SALLE', future.reservationId);
        assert.deepEqual([r2.ok, r2.code], [false, 'NOT_FINISHED'], JSON.stringify(r2));

        const late = await hallReservation('PAYEE', 100);
        const r3 = await submitVenue('SALLE', late.reservationId);
        assert.deepEqual([r3.ok, r3.code], [false, 'TOO_LATE'], JSON.stringify(r3));

        const own = await hallReservation('PAYEE', 3, owner.userId);
        const asOwner = await rpc('venue_review_submit', { user_id: owner.userId, source_kind: 'SALLE', source_id: own.reservationId, rating: '5', comment: null });
        assert.deepEqual([asOwner.ok, asOwner.code], [false, 'OWN_PLACE'], JSON.stringify(asOwner));
    });

    test('table : cliente venue acceptée, cliente absente refusée', async () => {
        const came = await tableReservation('ARRIVEE', 2);
        const ok = await submitVenue('TABLE', came.reservationId, 4);
        assert.equal(ok.ok, true, JSON.stringify(ok));

        const absent = await tableReservation('ABSENT', 2);
        const refused = await submitVenue('TABLE', absent.reservationId, 5);
        assert.deepEqual([refused.ok, refused.code], [false, 'NOT_HELD'], JSON.stringify(refused));
    });

    test('commande remise acceptée, commande non remise refusée', async () => {
        const handed = await orderFixture('REMISE');
        const ok = await submitVenue('COMMANDE', handed.orderId, 5);
        assert.equal(ok.ok, true, JSON.stringify(ok));

        const preparing = await orderFixture('EN_PREPARATION');
        const refused = await submitVenue('COMMANDE', preparing.orderId, 5);
        assert.deepEqual([refused.ok, refused.code], [false, 'NOT_HELD'], JSON.stringify(refused));
    });

    test('note et texte bornés : 0 étoile et 501 caractères refusés avant l’écriture', async () => {
        const { reservationId } = await hallReservation('PAYEE', 3);
        const bad = await rpc('venue_review_submit', { user_id: client.userId, source_kind: 'SALLE', source_id: reservationId, rating: '0', comment: null });
        assert.deepEqual([bad.ok, bad.code], [false, 'INVALID_INPUT'], JSON.stringify(bad));
        const long = await rpc('venue_review_submit', { user_id: client.userId, source_kind: 'SALLE', source_id: reservationId, rating: '5', comment: 'x'.repeat(501) });
        assert.deepEqual([long.ok, long.code], [false, 'INVALID_INPUT'], JSON.stringify(long));
    });
});

describe('B et C. affichage et réponse du prestataire', () => {
    test('moyenne, nombre, prénom et initiale ; réponse unique, 48 heures, auteur prévenu', async () => {
        const { hallId, reservationId } = await hallReservation('PAYEE', 4);
        const review = await submitVenue('SALLE', reservationId, 5, 'Salle propre et équipe à l’écoute.');
        assert.equal(review.ok, true, JSON.stringify(review));
        const reviewId = String(review.id);

        let summary = await rpc('venue_reviews_summary', { hall_id: hallId });
        assert.deepEqual([summary.count, Number(summary.average)], [1, 5], JSON.stringify(summary));
        const latest = (summary.latest as Row[])[0];
        assert.equal(latest.author, 'Fatou D.', 'prénom et initiale seulement');
        assert.equal(latest.reply, null);

        // Une autre prestataire ne peut pas répondre à cet avis.
        const stranger = await newPartner('lfin-avis-etrangere');
        const foreign = await rpc('review_reply_submit', { user_id: stranger.userId, venue_review_id: reviewId, body: 'Je réponds.' });
        assert.deepEqual([foreign.ok, foreign.code], [false, 'NOT_FOUND'], JSON.stringify(foreign));

        const reply = await rpc('review_reply_submit', { user_id: owner.userId, venue_review_id: reviewId, body: 'Merci Fatou, revenez nous voir.' });
        assert.equal(reply.ok, true, JSON.stringify(reply));
        const replyId = String(reply.id);

        assert.deepEqual(await outboxTypes(client.userId, 'REVIEW_REPLY_RECEIVED'), ['IN_APP', 'PUSH'], 'l’auteur est prévenu par la cloche et le push, rien d’autre');

        const twice = await rpc('review_reply_submit', { user_id: owner.userId, venue_review_id: reviewId, body: 'Deuxième réponse.' });
        assert.deepEqual([twice.ok, twice.code], [false, 'ALREADY_REPLIED'], JSON.stringify(twice));

        summary = await rpc('venue_reviews_summary', { hall_id: hallId });
        assert.equal(((summary.latest as Row[])[0].reply as Row).body, 'Merci Fatou, revenez nous voir.');

        // Correction dans les 48 heures : acceptée ; une fois le délai passé (réponse datée d’hier avant-hier) : refusée.
        const fixed = await rpc('review_reply_update', { user_id: owner.userId, reply_id: replyId, body: 'Merci Fatou, à très bientôt.' });
        assert.equal(fixed.ok, true, JSON.stringify(fixed));
        const { error: updErr } = await service.from('review_replies')
            .update({ created_at: new Date(Date.now() - 72 * 3600_000).toISOString() }).eq('id', replyId);
        assert.equal(updErr, null, `datation de la réponse : ${updErr?.message}`);
        const late = await rpc('review_reply_update', { user_id: owner.userId, reply_id: replyId, body: 'Trop tard.' });
        assert.deepEqual([late.ok, late.code], [false, 'TOO_LATE'], JSON.stringify(late));
    });
});

describe('D. masquage par l’administration', () => {
    test('avis masqué avec motif : hors résumé ; sans motif ou par un non-admin : refusé ; réponse masquable aussi', async () => {
        const { hallId, reservationId } = await hallReservation('PAYEE', 4);
        const review = await submitVenue('SALLE', reservationId, 2, 'Déçu.');
        assert.equal(review.ok, true, JSON.stringify(review));
        const reviewId = String(review.id);
        const reply = await rpc('review_reply_submit', { user_id: owner.userId, venue_review_id: reviewId, body: 'Désolé, tout est réparé.' });
        assert.equal(reply.ok, true, JSON.stringify(reply));

        const admin = await superadminId();
        const noReason = await rpc('admin_venue_review_hide', { actor_id: admin, review_id: reviewId, hidden: true, reason: 'non' });
        assert.deepEqual([noReason.ok, noReason.code], [false, 'REASON_REQUIRED'], JSON.stringify(noReason));
        const forbidden = await rpc('admin_venue_review_hide', { actor_id: client.userId, review_id: reviewId, hidden: true, reason: 'motif tout à fait valide' });
        assert.deepEqual([forbidden.ok, forbidden.code], [false, 'FORBIDDEN'], JSON.stringify(forbidden));

        const hideReply = await rpc('admin_review_reply_hide', { actor_id: admin, reply_id: String(reply.id), hidden: true, reason: 'réponse déplacée' });
        assert.equal(hideReply.ok, true, JSON.stringify(hideReply));
        let summary = await rpc('venue_reviews_summary', { hall_id: hallId });
        assert.equal((summary.latest as Row[])[0].reply, null, 'réponse masquée : plus affichée');
        // Lot « Droits admin — A » (M3) : le prestataire est prévenu, avec le motif (cloche, notification, e-mail)
        assert.deepEqual(await hiddenReasons(), Array(3).fill('REPONSE : réponse déplacée'));

        const hide = await rpc('admin_venue_review_hide', { actor_id: admin, review_id: reviewId, hidden: true, reason: 'texte inapproprié' });
        assert.equal(hide.ok, true, JSON.stringify(hide));
        summary = await rpc('venue_reviews_summary', { hall_id: hallId });
        assert.deepEqual([summary.count, summary.average], [0, null], JSON.stringify(summary));
        const told = await hiddenReasons();
        assert.deepEqual([told.length, told.filter((x) => x.endsWith(' : texte inapproprié')).length], [6, 3], told.join(', '));

        const show = await rpc('admin_venue_review_hide', { actor_id: admin, review_id: reviewId, hidden: false, reason: null });
        assert.equal(show.ok, true, JSON.stringify(show));
        summary = await rpc('venue_reviews_summary', { hall_id: hallId });
        assert.equal(summary.count, 1, 'avis remis : de nouveau compté');
        assert.equal((await hiddenReasons()).length, 6, 'avis remis : aucun message de masquage');
    });
});

describe('E. invitation après coup', () => {
    test('une cloche et un push par source honorée sans avis, jamais deux fois ; aucune pour une annulation', async () => {
        const came = await tableReservation('ARRIVEE', 2);
        const cancelled = await hallReservation('ANNULEE_CLIENT', 2);

        const beforeCount = (await outboxTypes(client.userId, 'VENUE_REVIEW_INVITE')).length;
        const sweep = await rpc('venue_review_invite_enqueue', { user_id: client.userId });
        assert.equal(sweep.ok, true, JSON.stringify(sweep));
        const afterTypes = await outboxTypes(client.userId, 'VENUE_REVIEW_INVITE');
        assert.ok(afterTypes.length >= beforeCount + 2, `au moins IN_APP et PUSH en plus (${beforeCount} → ${afterTypes.length})`);

        const { data: rows } = await service.from('notification_outbox').select('template_data')
            .eq('recipient_user_id', client.userId).eq('type', 'VENUE_REVIEW_INVITE')
            .eq('template_data->>source_id', came.reservationId);
        assert.equal((rows ?? []).length, 2, 'une invitation pour la visite honorée : cloche et push');

        const { data: none } = await service.from('notification_outbox').select('id')
            .eq('recipient_user_id', client.userId).eq('type', 'VENUE_REVIEW_INVITE')
            .eq('template_data->>source_id', cancelled.reservationId);
        assert.equal((none ?? []).length, 0, 'aucune invitation pour une réservation annulée');

        await rpc('venue_review_invite_enqueue', { user_id: client.userId });
        const again = await outboxTypes(client.userId, 'VENUE_REVIEW_INVITE');
        assert.equal(again.length, afterTypes.length, 'second passage : rien de doublé');
    });
});

describe('F. bilan de mise en avant, au franc près', () => {
    test('pendant la période vs même durée avant (billet remboursé et invitation exclus)', async () => {
        const ev = await createPartnerEvent(owner.partnerId, 'lfin-bilan', [{ name: 'Standard', price: 1000, total: 100 }], { daysFromNow: 30 });
        const categoryId = ev.categories.Standard.id;
        const dakarDay = (offset: number): string => new Date(Date.now() + offset * 86_400_000).toISOString().slice(0, 10);
        const startDay = dakarDay(-10);
        const endDay = dakarDay(-8); // 3 jours : [-10, -8], avant : [-13, -11]

        const { data: order, error: orderErr } = await service.from('promotion_orders').insert({
            partner_id: owner.partnerId, event_id: ev.eventId, plan_code: 'OFFERT', days: 3, extra_days: 0,
            start_day: startDay, end_day: endDay, kind: 'OFFERT', status: 'ACTIVE',
            list_price: 0, amount_paid: 0, reason: 'test du lot Finitions', activated_at: new Date().toISOString(),
        }).select('id').single();
        assert.equal(orderErr, null, `mise en avant : ${orderErr?.message}`);

        const ticketIds: string[] = [];
        const ticket = async (dayOffset: number, price: number, status = 'VALIDE', channel: string = 'ONLINE'): Promise<void> => {
            const at = new Date(Date.now() + dayOffset * 86_400_000);
            const { data, error } = await service.from('tickets').insert({
                event_id: ev.eventId, category_id: categoryId, user_id: client.userId,
                ticket_number: `LFIN-${randomUUID().replace(/-/g, '').slice(0, 12).toUpperCase()}`,
                qr_code: `EV-LFIN-${randomUUID().replace(/-/g, '')}`,
                price, status, sale_channel: channel, created_at: at.toISOString(),
            }).select('id').single();
            assert.equal(error, null, `billet : ${error?.message}`);
            ticketIds.push(String(data!.id));
        };
        try {
            await ticket(-10, 1000);
            await ticket(-9, 2500);
            await ticket(-9, 9999, 'REMBOURSE'); // remboursé : exclu
            await ticket(-8, 7777, 'VALIDE', 'INVITATION'); // invitation : exclue des ventes
            await ticket(-12, 1000);
            await ticket(-20, 5000); // hors des deux périodes

            const report = await rpc('promotion_sales_report', { user_id: owner.userId });
            assert.equal(report.ok, true, JSON.stringify(report));
            const item = (report.items as Row[]).find((x) => x.order_id === String(order!.id));
            assert.ok(item, `bilan de la commande présent : ${JSON.stringify(report.items)}`);
            assert.deepEqual(
                [item.tickets_during, Number(item.amount_during), item.tickets_before, Number(item.amount_before)],
                [2, 3500, 1, 1000],
                JSON.stringify(item),
            );
        } finally {
            // Billets sans paiement : retirés avant la fin de la suite, sinon les invariants des suites suivantes du même lot les verraient.
            if (ticketIds.length > 0) await service.from('tickets').delete().in('id', ticketIds);
            await service.from('promotion_orders').delete().eq('id', String(order!.id));
        }

        const stranger = await rpc('promotion_sales_report', { user_id: autre.userId });
        assert.equal(stranger.ok, false, 'un compte sans fiche partenaire ne reçoit aucun bilan');
    });
});

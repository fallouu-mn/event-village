/**
 * Lot « Nettoyage et dossier de passation » — petits restes C3, C4, C5 (migration 20270218000001_lnet_petits_restes.sql).
 * Horloge simulée par `now` (jamais dans le passé) ; comptes et événements neufs ; passages limités aux événements et aux
 * lignes du test (only_event_ids, only_ids).
 *  C3. un rappel de favori préparé puis revérifié AU MOMENT D'ENVOYER (notification_outbox_claim) : billet acheté
 *      entre-temps → annulé ALREADY_HAS_TICKET ; plus aucune place en vente → NO_SEATS_LEFT ; événement annulé →
 *      EVENT_NOT_PUBLISHED ; témoin : rien de changé, le rappel part ;
 *  C4. « Il reste peu de places » nomme la catégorie la plus basse en places (category_name), texte du catalogue ;
 *  C5. « Signaler cette page » (/p/<nom>) : sorte PARTNER acceptée pour un prestataire validé, alerte aux administrateurs
 *      qui valident les partenaires, adresse de la page dans la file de l'administration ; prestataire inconnu : 404 ;
 *  C6. Resend répond 429 (limite atteinte) six fois de suite : l'email reste en attente sans user de tentative (motif
 *      EMAIL_RATE_LIMITED, nouvel essai au délai annoncé), le SMS et la cloche du même avis partent tout de suite ; puis
 *      l'email part, une seule fois.
 */
import '../helpers/env';
import { before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes, randomUUID } from 'node:crypto';
import { NextRequest } from 'next/server';
import { inspect } from '../helpers/db';
import { BASE_URL, randomSenegalPhone } from './helpers';
import { newBuyer, service, type Buyer, type CategorySpec } from './paiement-helpers';
import { newPartner, type TestPartner } from './finance-helpers';
import { advanceEventTo } from './cycle-helpers';
import { createReminderEvent, dakarAt, dakarDay, dispatchAt, insertOutboxRow, markEmailVerified, markPhoneVerified, newAdmin, outboxRows, smsTo, type OutboxRow, type ReminderEvent } from './notif-helpers';
import { getFakes } from '../fakes';
import { NOTIFICATION_CATALOG as CATALOG } from '../../lib/notifications/catalog';
import { POST as reportRoute } from '../../app/api/reports/route';
import { GET as adminReportsGet } from '../../app/api/admin/reports/route';

type Row = Record<string, unknown>;
interface OutboxLine { id: string; type: string; channel: string; status: string; reason: string | null; template_data: Row }

const STANDARD = 'Standard';
const VIP = 'Carré VIP';

let partner: TestPartner;

before(async () => {
    partner = await newPartner('lnet');
});

async function lowEvent(prefix: string, categories: CategorySpec[] = [{ name: STANDARD, price: 5_000, total: 100 }]): Promise<ReminderEvent> {
    return createReminderEvent(partner, `lnet-${prefix}`, {
        startDate: dakarDay(5), startTime: '20:00', categories,
        title: `Lnet ${prefix} ${randomBytes(3).toString('hex')}`, location: 'Salle Sorano', city: 'Dakar',
    });
}

async function addFavorite(user: Buyer, ev: ReminderEvent): Promise<void> {
    const { data, error } = await service.rpc('event_favorite_set', { p_user: user.userId, p_event: ev.eventId, p_on: true });
    assert.equal(error, null, `favori : ${error?.message}`);
    assert.equal((data as Row | null)?.ok, true, `favori : ${JSON.stringify(data)}`);
}

async function setSold(ev: ReminderEvent, category: string, sold: number): Promise<void> {
    const { error } = await service.from('ticket_categories').update({ sold_quantity: sold }).eq('id', ev.categories[category].id);
    assert.equal(error, null, `places vendues : ${error?.message}`);
}

async function prepare(now: Date, ev: ReminderEvent): Promise<void> {
    const { data, error } = await service.rpc('favorite_reminders_run', { p: { now: now.toISOString(), only_event_ids: [ev.eventId] } });
    assert.equal(error, null, `favorite_reminders_run : ${error?.message}`);
    assert.equal((data as Row).few_left, 1, `rappel préparé : ${JSON.stringify(data)}`);
}

async function lines(user: Buyer, ev: ReminderEvent): Promise<OutboxLine[]> {
    return inspect(async (c) => (await c.query<OutboxLine>(
        `SELECT id, type, channel, status, reason, template_data FROM public.notification_outbox
          WHERE recipient_user_id = $1 AND event_id = $2 AND type LIKE 'FAVORITE\\_%' ORDER BY channel`, [user.userId, ev.eventId])).rows);
}

async function claim(now: Date, ids: string[]): Promise<void> {
    const { data, error } = await service.rpc('notification_outbox_claim', { p: { now: now.toISOString(), only_ids: ids } });
    assert.equal(error, null, `notification_outbox_claim : ${error?.message}`);
    assert.equal((data as Row).ok, true, `notification_outbox_claim : ${JSON.stringify(data)}`);
}

/** Billet gratuit émis directement (service_role) : achat fait entre la préparation et l'envoi. */
async function giveTicket(ev: ReminderEvent, holder: Buyer): Promise<void> {
    const { error } = await service.from('tickets').insert({
        event_id: ev.eventId, category_id: ev.categories[STANDARD].id, user_id: holder.userId, price: 0, status: 'VALIDE', sale_channel: 'FREE',
        ticket_number: `TCK-LNET-${randomUUID().replace(/-/g, '').slice(0, 12).toUpperCase()}`,
        qr_code: `EV-QR-LNET-${randomUUID()}`,
    });
    assert.equal(error, null, `billet : ${error?.message}`);
}

/** Rappel « peu de places » préparé à midi (heure de Dakar, hors nuit), puis envoyé une heure plus tard après `between`. */
async function scenario(prefix: string, between: (ev: ReminderEvent, user: Buyer) => Promise<void>): Promise<OutboxLine[]> {
    const ev = await lowEvent(prefix);
    const user = await newBuyer(`lnet-${prefix}`);
    await addFavorite(user, ev);
    await setSold(ev, STANDARD, 92);
    const noon = dakarAt(dakarDay(1), '12:00');
    await prepare(noon, ev);
    const before = await lines(user, ev);
    assert.deepEqual(before.map((l) => [l.channel, l.status]), [['IN_APP', 'PENDING'], ['PUSH', 'PENDING']]);
    await between(ev, user);
    await claim(new Date(noon.getTime() + 3600_000), before.map((l) => l.id));
    return lines(user, ev);
}

describe('C3. Rappels des favoris revérifiés au moment d’envoyer', () => {
    test('témoin : rien n’a changé, le rappel part (aucune annulation)', async () => {
        const after = await scenario('temoin', async () => {});
        for (const l of after) assert.notEqual(l.status, 'CANCELLED', `${l.channel} : ${l.status} ${l.reason}`);
        assert.deepEqual(after.map((l) => l.reason).filter((r) => r === 'ALREADY_HAS_TICKET' || r === 'NO_SEATS_LEFT'), []);
    });

    test('billet acheté entre-temps : annulé, motif ALREADY_HAS_TICKET', async () => {
        const after = await scenario('achat', async (ev, user) => giveTicket(ev, user));
        assert.deepEqual(after.map((l) => [l.channel, l.status, l.reason]), [['IN_APP', 'CANCELLED', 'ALREADY_HAS_TICKET'], ['PUSH', 'CANCELLED', 'ALREADY_HAS_TICKET']]);
    });

    test('plus aucune place en vente en ligne : annulé, motif NO_SEATS_LEFT', async () => {
        const after = await scenario('complet', async (ev) => setSold(ev, STANDARD, 100));
        assert.deepEqual(after.map((l) => [l.channel, l.status, l.reason]), [['IN_APP', 'CANCELLED', 'NO_SEATS_LEFT'], ['PUSH', 'CANCELLED', 'NO_SEATS_LEFT']]);
    });

    test('événement annulé : annulé, motif EVENT_NOT_PUBLISHED', async () => {
        // Annulation par le parcours réel (event_cancel) : un changement de statut direct est refusé par la base (EV422)
        const after = await scenario('annule', async (ev) => { await advanceEventTo(ev.eventId, 'ANNULE', { cancelledBy: 'ADMIN' }); });
        assert.deepEqual(after.map((l) => [l.channel, l.status, l.reason]), [['IN_APP', 'CANCELLED', 'EVENT_NOT_PUBLISHED'], ['PUSH', 'CANCELLED', 'EVENT_NOT_PUBLISHED']]);
    });
});

describe('C4. « Il reste peu de places » nomme la catégorie', () => {
    test('catégorie la plus basse en places dans les données du rappel et dans le texte', async () => {
        const ev = await lowEvent('categorie', [{ name: STANDARD, price: 5_000, total: 100 }, { name: VIP, price: 20_000, total: 10 }]);
        const user = await newBuyer('lnet-categorie');
        await addFavorite(user, ev);
        await setSold(ev, STANDARD, 92); // 8 places
        await setSold(ev, VIP, 9); // 1 place
        await prepare(dakarAt(dakarDay(1), '12:00'), ev);
        const rows = await lines(user, ev);
        assert.equal(rows.length, 2);
        for (const r of rows) assert.equal(r.template_data.category_name, VIP, `${r.channel} : ${JSON.stringify(r.template_data)}`);
        const text = CATALOG.FAVORITE_FEW_LEFT.inApp!(rows[0].template_data as never);
        assert.equal(text.title, 'Il reste peu de places');
        assert.match(text.content, /il reste peu de places en «\s?Carré VIP\s?»/u);
        const push = CATALOG.FAVORITE_FEW_LEFT.push!(rows[0].template_data as never);
        assert.ok(push.body.length <= 160, `push : ${push.body.length} caractères`);
    });

    test('rappel préparé avant ce lot (sans catégorie) : texte d’avant, sans erreur', () => {
        const sample = { ...(CATALOG.FAVORITE_FEW_LEFT.sample as unknown as Row) };
        delete sample.category_name;
        const text = CATALOG.FAVORITE_FEW_LEFT.inApp!(sample as never);
        assert.match(text.content, /: il reste peu de places\. Vos billets vous attendent\.$/);
    });
});

async function call(handler: (req: NextRequest) => Promise<Response>, path: string, method: string, token: string | null, body?: unknown): Promise<{ status: number; body: Row }> {
    const headers: Record<string, string> = { 'content-type': 'application/json' };
    if (token) headers.authorization = `Bearer ${token}`;
    const res = await handler(new NextRequest(`${BASE_URL}${path}`, { method, headers, ...(body === undefined ? {} : { body: JSON.stringify(body) }) }));
    const text = await res.text();
    let parsed: Row = {};
    try { parsed = JSON.parse(text) as Row; } catch { parsed = { raw: text }; }
    return { status: res.status, body: parsed };
}

describe('C5. « Signaler cette page » sur /p/<nom>', () => {
    test('prestataire validé : signalement PARTNER, alerte aux administrateurs des partenaires, adresse de la page dans la file', async () => {
        const reporter = await newBuyer('lnet-signale');
        const moderator = await newAdmin('lnet-mod-part', ['partners.validate']);
        const r = await call(reportRoute, '/api/reports', 'POST', reporter.accessToken, { targetType: 'PARTNER', targetId: partner.partnerId, reason: 'FRAUD' });
        assert.equal(r.status, 201, JSON.stringify(r.body));
        const { data: row } = await service.from('content_reports').select('target_type, target_id, status').eq('id', String(r.body.id)).single();
        assert.deepEqual(row, { target_type: 'PARTNER', target_id: partner.partnerId, status: 'NOUVEAU' });
        assert.ok((await outboxRows({ type: 'ADMIN_CONTENT_REPORTED', userId: moderator.userId })).length >= 1, 'alerte au modérateur des partenaires');
        const { data: p } = await service.from('partners').select('slug').eq('id', partner.partnerId).single();
        const list = await call(adminReportsGet, '/api/admin/reports?statut=NOUVEAU', 'GET', moderator.accessToken);
        assert.equal(list.status, 200, JSON.stringify(list.body));
        const mine = (list.body.reports as Row[]).find((x) => x.id === r.body.id);
        assert.ok(mine, 'signalement visible par le modérateur des partenaires');
        assert.equal(mine!.target_slug, p!.slug);
        assert.equal(typeof mine!.title, 'string');
    });

    test('prestataire inconnu ou non validé : 404 TARGET_NOT_FOUND', async () => {
        const reporter = await newBuyer('lnet-signale-2');
        const unknown = await call(reportRoute, '/api/reports', 'POST', reporter.accessToken, { targetType: 'PARTNER', targetId: '00000000-0000-4000-8000-000000000000', reason: 'FRAUD' });
        assert.deepEqual([unknown.status, unknown.body.code], [404, 'TARGET_NOT_FOUND']);
        const other = await newPartner('lnet-suspendu');
        const { error } = await service.from('partners').update({ status: 'SUSPENDU' }).eq('id', other.partnerId);
        assert.equal(error, null, `suspension : ${error?.message}`);
        const suspended = await call(reportRoute, '/api/reports', 'POST', reporter.accessToken, { targetType: 'PARTNER', targetId: other.partnerId, reason: 'FRAUD' });
        assert.deepEqual([suspended.status, suspended.body.code], [404, 'TARGET_NOT_FOUND']);
    });
});

describe('C6. Resend répond 429 : l’email attend, les autres canaux partent, rien n’est perdu', () => {
    test('six refus 429 de suite : email en attente (tentative rendue), SMS et cloche envoyés ; puis l’email part une fois', async () => {
        const buyer = await newBuyer('lnet-resend-429');
        await markPhoneVerified(buyer.userId);
        await markEmailVerified(buyer.userId);
        const phone = randomSenegalPhone('76');
        const due = new Date(Date.now() - 1000).toISOString();
        const sample = { ...(CATALOG.PURCHASE_CONFIRMED.sample as unknown as Row) };
        const row = (r: Row): Promise<OutboxRow> => insertOutboxRow({ type: 'PURCHASE_CONFIRMED', template_data: sample, due_at: due, next_attempt_at: due, ...r });
        const email = await row({ channel: 'EMAIL', recipient_user_id: buyer.userId });
        const sms = await row({ channel: 'SMS', recipient_phone: phone });
        const bell = await row({ channel: 'IN_APP', recipient_user_id: buyer.userId });
        const fake = getFakes().email;
        const since = fake.messagesTo(buyer.email).length;
        fake.clearQueued();
        try {
            for (let i = 0; i < 6; i += 1) fake.failNext('HTTP 429 : Too many requests (simulation)', { rateLimited: true, retryAfterSeconds: 120 });
            let at = new Date();
            await dispatchAt(at, { ids: [email.id, sms.id, bell.id] });
            const others = await outboxRows({ ids: [sms.id, bell.id] });
            assert.deepEqual(others.map((r) => r.status), ['SENT', 'SENT'], `SMS et cloche partis sans attendre l’email : ${JSON.stringify(others.map((r) => [r.channel, r.status, r.reason]))}`);
            assert.equal(smsTo(phone).length, 1, 'un SMS remis');
            for (let i = 1; i <= 6; i += 1) {
                const [e] = await outboxRows({ ids: [email.id] });
                assert.deepEqual([e.status, e.reason, e.attempts], ['PENDING', 'EMAIL_RATE_LIMITED', 0], `refus ${i} : ${JSON.stringify([e.status, e.reason, e.attempts])}`);
                const next = Date.parse(String(e.next_attempt_at));
                assert.ok(Math.abs(next - (at.getTime() + 120_000)) < 5_000, `refus ${i} : nouvel essai au délai annoncé (${e.next_attempt_at}, passage à ${at.toISOString()})`);
                at = new Date(next + 1_000);
                await dispatchAt(at, { ids: [email.id] });
            }
            assert.deepEqual(fake.clearQueued(), { failures: 0, delays: 0 }, 'les six refus ont été consommés');
            const [done] = await outboxRows({ ids: [email.id] });
            assert.deepEqual([done.status, done.attempts], ['SENT', 1], JSON.stringify([done.status, done.reason, done.attempts]));
            assert.equal(fake.messagesTo(buyer.email).slice(since).filter((m) => m.success).length, 1, 'un seul email remis');
        } finally {
            fake.clearQueued();
        }
    });
});

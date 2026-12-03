/**
 * Lot « theme/animation » (partie B) — rappels des favoris (migration 20270205000001, public.favorite_reminders_run, appelée
 * par la tâche planifiée existante /api/cron/reminders). Horloge simulée par `now` (jamais dans le passé) ; chaque passage
 * est limité aux événements du test (only_event_ids) ; comptes et événements neufs.
 *  1. « C'est demain » : rien à 17 h 59 la veille, créé à 18 h (cloche et notification du téléphone, ni SMS ni e-mail, clé
 *     FAVORITE_TOMORROW:<événement>:<compte>), une seule fois (passages suivants : rien) ; textes du catalogue ;
 *  2. client qui a déjà un billet : aucun rappel ;
 *  3. réglage « Rappels de mes favoris » coupé : aucun rappel (rien de préparé) ;
 *  4. plafond : trois favoris le lendemain → deux rappels, les plus proches de l'événement ; rien de plus le même jour ;
 *  5. « Il reste peu de places » : rien à 11 places sur 100, créé à 10 (10 % ou moins, 20 au plus), une seule fois ;
 *  6. nuit (1 h-7 h) : rien à 3 h pour un événement lointain (reporté), créé à 7 h ; événement dans moins de 12 h : créé
 *     à 3 h ;
 *  7. deux passages en parallèle : le second attend la fin du premier (verrou), un seul rappel.
 */
import '../helpers/env';
import { before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes, randomUUID } from 'node:crypto';
import { inspect, openConcurrentClient, waitForLockWaiters } from '../helpers/db';
import { newBuyer, service, type Buyer, type CategorySpec } from './paiement-helpers';
import { newPartner, type TestPartner } from './finance-helpers';
import { createReminderEvent, dakarAt, dakarDay, withNotifSettings, type ReminderEvent } from './notif-helpers';
import { NOTIFICATION_CATALOG as CATALOG } from '../../lib/notifications/catalog';

type Row = Record<string, unknown>;
interface OutboxLine { type: string; channel: string; status: string; idempotency_key: string; template_data: Row }

const STANDARD = 'Standard';
const EVE = dakarDay(2);
const EVENT_DAY = dakarDay(3);

let partner: TestPartner;

before(async () => {
    partner = await newPartner('favoris');
});

function shortTitle(prefix: string): string {
    return `Fav ${prefix} ${randomBytes(3).toString('hex')}`;
}

async function favoriteEvent(prefix: string, startDate: string, startTime: string, categories: CategorySpec[] = [{ name: STANDARD, price: 5_000, total: 50 }]): Promise<ReminderEvent> {
    return createReminderEvent(partner, `fav-${prefix}`, { startDate, startTime, categories, title: shortTitle(prefix), location: 'Salle Sorano', city: 'Dakar' });
}

async function addFavorite(user: Buyer, ev: ReminderEvent): Promise<void> {
    const { data, error } = await service.rpc('event_favorite_set', { p_user: user.userId, p_event: ev.eventId, p_on: true });
    assert.equal(error, null, `favori : ${error?.message}`);
    assert.equal((data as Row | null)?.ok, true, `favori : ${JSON.stringify(data)}`);
}

async function run(now: Date, events: ReminderEvent[]): Promise<{ tomorrow: number; few_left: number; night: boolean }> {
    const { data, error } = await service.rpc('favorite_reminders_run', { p: { now: now.toISOString(), only_event_ids: events.map((e) => e.eventId) } });
    assert.equal(error, null, `favorite_reminders_run : ${error?.message}`);
    const r = data as Row;
    assert.equal(r.ok, true, `favorite_reminders_run : ${JSON.stringify(r)}`);
    return { tomorrow: Number(r.tomorrow), few_left: Number(r.few_left), night: r.night === true };
}

async function outbox(user: Buyer, ev?: ReminderEvent): Promise<OutboxLine[]> {
    return inspect(async (c) => (await c.query<OutboxLine>(
        `SELECT type, channel, status, idempotency_key, template_data FROM public.notification_outbox
          WHERE recipient_user_id = $1 AND type LIKE 'FAVORITE\\_%' AND ($2::uuid IS NULL OR event_id = $2::uuid)
          ORDER BY type, event_id, channel`, [user.userId, ev?.eventId ?? null])).rows);
}

/** Billet gratuit émis directement (service_role) : porteur d'un billet VALIDE. */
async function giveTicket(ev: ReminderEvent, holder: Buyer): Promise<void> {
    const cat = ev.categories[STANDARD];
    const { error } = await service.from('tickets').insert({
        event_id: ev.eventId, category_id: cat.id, user_id: holder.userId, price: 0, status: 'VALIDE', sale_channel: 'FREE',
        ticket_number: `TCK-FAV-${randomUUID().replace(/-/g, '').slice(0, 12).toUpperCase()}`,
        qr_code: `EV-QR-FAV-${randomUUID()}`,
    });
    assert.equal(error, null, `billet : ${error?.message}`);
}

async function setSold(ev: ReminderEvent, sold: number): Promise<void> {
    const { error } = await service.from('ticket_categories').update({ sold_quantity: sold }).eq('id', ev.categories[STANDARD].id);
    assert.equal(error, null, `places vendues : ${error?.message}`);
}

async function setFavoritesSwitch(user: Buyer, enabled: boolean): Promise<void> {
    const { data, error } = await service.rpc('notification_preference_set', { p: { user_id: user.userId, topic: 'FAVORITES', channel: 'IN_APP', enabled } });
    assert.equal(error, null, `réglage : ${error?.message}`);
    assert.equal((data as Row | null)?.ok, true, `réglage : ${JSON.stringify(data)}`);
}

const QUIET = { 'notif.sms_quiet_start': 1, 'notif.sms_quiet_end': 7 } as const;

describe('lot « theme/animation » — rappels des favoris', () => {
    test('1. « C’est demain » : la veille à 18 h, une seule fois, cloche et notification du téléphone, texte du catalogue', async () => {
        const ev = await favoriteEvent('demain', EVENT_DAY, '20:00');
        const a = await newBuyer('fav-demain');
        await addFavorite(a, ev);
        assert.equal((await run(dakarAt(EVE, '17:59'), [ev])).tomorrow, 0, 'rien avant 18 h');
        assert.deepEqual(await outbox(a), []);
        assert.equal((await run(dakarAt(EVE, '18:00'), [ev])).tomorrow, 1, 'créé à 18 h');
        const rows = await outbox(a);
        assert.deepEqual(rows.map((r) => [r.type, r.channel, r.status]), [['FAVORITE_TOMORROW', 'IN_APP', 'PENDING'], ['FAVORITE_TOMORROW', 'PUSH', 'PENDING']],
            'cloche et notification du téléphone, ni SMS ni e-mail');
        assert.equal(rows[0].idempotency_key, `FAVORITE_TOMORROW:${ev.eventId}:${a.userId}:IN_APP`);
        for (const at of ['18:05', '20:30', '23:55']) assert.equal((await run(dakarAt(EVE, at), [ev])).tomorrow, 0, `rien de plus à ${at}`);
        assert.equal((await outbox(a)).length, 2, 'une seule fois');
        const inApp = CATALOG.FAVORITE_TOMORROW.inApp!(rows[0].template_data as never);
        assert.equal(inApp.title, 'C’est demain');
        assert.equal(inApp.content.replace(/[  ]/g, ' '), `Demain à 20:00 : « ${ev.title} », Salle Sorano. Vos billets vous attendent.`);
        assert.equal(CATALOG.FAVORITE_TOMORROW.link!(rows[0].template_data as never), `/events/${ev.eventId}`, 'un seul geste : la fiche');
    });

    test('2. client qui a déjà un billet : aucun rappel', async () => {
        const ev = await favoriteEvent('billet', EVENT_DAY, '20:00');
        const b = await newBuyer('fav-billet');
        await addFavorite(b, ev);
        await giveTicket(ev, b);
        assert.equal((await run(dakarAt(EVE, '18:00'), [ev])).tomorrow, 0);
        assert.deepEqual(await outbox(b), [], 'aucun rappel avec un billet');
    });

    test('3. réglage « Rappels de mes favoris » coupé : aucun rappel', async () => {
        const ev = await favoriteEvent('coupe', EVENT_DAY, '20:00');
        const c = await newBuyer('fav-coupe');
        await addFavorite(c, ev);
        await setFavoritesSwitch(c, false);
        assert.equal((await run(dakarAt(EVE, '18:00'), [ev])).tomorrow, 0);
        assert.deepEqual(await outbox(c), [], 'réglage coupé : rien de préparé');
        const prefs = await inspect(async (db) => (await db.query<{ n: number }>(
            `SELECT count(*)::int AS n FROM public.favorite_reminders WHERE user_id = $1`, [c.userId])).rows[0].n);
        assert.equal(prefs, 0);
    });

    test('4. plafond : trois favoris le lendemain → deux rappels, les plus proches ; rien de plus le même jour', async () => {
        const e19 = await favoriteEvent('cap19', EVENT_DAY, '19:00');
        const e21 = await favoriteEvent('cap21', EVENT_DAY, '21:00');
        const e22 = await favoriteEvent('cap22', EVENT_DAY, '22:00');
        const d = await newBuyer('fav-plafond');
        for (const ev of [e22, e19, e21]) await addFavorite(d, ev);
        assert.equal((await run(dakarAt(EVE, '18:00'), [e19, e21, e22])).tomorrow, 2, 'deux au plus');
        const sent = new Set((await outbox(d)).map((r) => String((r.template_data as Row).event_id)));
        assert.deepEqual([...sent].sort(), [e19.eventId, e21.eventId].sort(), 'les deux plus proches de l’événement');
        assert.equal((await run(dakarAt(EVE, '21:00'), [e19, e21, e22])).tomorrow, 0, 'plafond du jour atteint');
        assert.equal((await outbox(d, e22)).length, 0);
    });

    test('5. « Il reste peu de places » : 10 places sur 100 ou moins (20 au plus), une seule fois', async () => {
        const ev = await favoriteEvent('places', dakarDay(5), '20:00', [{ name: STANDARD, price: 5_000, total: 100 }]);
        const f = await newBuyer('fav-places');
        await addFavorite(f, ev);
        const noon = dakarAt(dakarDay(1), '12:00');
        await setSold(ev, 89);
        assert.equal((await run(noon, [ev])).few_left, 0, '11 places restantes : rien');
        await setSold(ev, 90);
        assert.equal((await run(noon, [ev])).few_left, 1, '10 places restantes : rappel');
        assert.deepEqual((await outbox(f)).map((r) => [r.type, r.channel]), [['FAVORITE_FEW_LEFT', 'IN_APP'], ['FAVORITE_FEW_LEFT', 'PUSH']]);
        await setSold(ev, 95);
        assert.equal((await run(new Date(noon.getTime() + 3600_000), [ev])).few_left, 0, 'une seule fois par client et par événement');
        await setSold(ev, 100);
        assert.equal((await outbox(f)).length, 2);
    });

    test('6. nuit : reporté à 7 h pour un événement lointain, envoyé à 3 h pour un événement dans moins de 12 h', async () => {
        await withNotifSettings(QUIET, async () => {
            const far = await favoriteEvent('nuit-loin', dakarDay(4), '20:00', [{ name: STANDARD, price: 5_000, total: 100 }]);
            const near = await favoriteEvent('nuit-proche', dakarDay(1), '10:00', [{ name: STANDARD, price: 5_000, total: 100 }]);
            const g = await newBuyer('fav-nuit');
            const h = await newBuyer('fav-nuit-proche');
            await addFavorite(g, far);
            await addFavorite(h, near);
            await setSold(far, 95);
            await setSold(near, 95);
            const r3 = await run(dakarAt(dakarDay(1), '03:00'), [far, near]);
            assert.equal(r3.night, true, 'plage de nuit');
            assert.equal((await outbox(g)).length, 0, 'événement lointain : reporté');
            assert.equal((await outbox(h)).length, 2, 'événement dans moins de 12 h : envoyé la nuit');
            assert.equal(r3.few_left, 1);
            const r7 = await run(dakarAt(dakarDay(1), '07:00'), [far, near]);
            assert.equal(r7.night, false);
            assert.equal(r7.few_left, 1, 'reporté envoyé à la fin de la nuit');
            assert.equal((await outbox(g)).length, 2);
        });
    });

    test('7. deux passages en parallèle : un seul rappel (le second attend le premier, puis ne trouve plus rien)', async () => {
        const ev = await favoriteEvent('parallele', EVENT_DAY, '20:00');
        const k = await newBuyer('fav-parallele');
        await addFavorite(k, ev);
        const p = JSON.stringify({ now: dakarAt(EVE, '18:10').toISOString(), only_event_ids: [ev.eventId] });
        const c1 = await openConcurrentClient({ applicationName: 'ev-test-favoris-1' });
        const c2 = await openConcurrentClient({ applicationName: 'ev-test-favoris-2' });
        try {
            const r1 = (await c1.query<{ r: Row }>('SELECT public.favorite_reminders_run($1::jsonb) AS r', [p])).rows[0].r;
            assert.equal(r1.tomorrow, 1, JSON.stringify(r1));
            const second = c2.query<{ r: Row }>('SELECT public.favorite_reminders_run($1::jsonb) AS r', [p]);
            await waitForLockWaiters([c2.pid]);
            await c1.commit();
            const r2 = (await second).rows[0].r;
            await c2.commit();
            assert.equal(r2.tomorrow, 0, `second passage : ${JSON.stringify(r2)}`);
        } finally {
            await c1.close();
            await c2.close();
        }
        assert.deepEqual((await outbox(k)).map((r) => r.channel), ['IN_APP', 'PUSH'], 'un seul rappel, deux canaux');
    });
});

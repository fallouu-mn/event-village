/**
 * Lot 13f-1 — campagnes de messages (Event Village et organisateurs), migrations 20270212000001 à 003, parcours réels (routes,
 * fonctions de la base, envoyeur unique, faux fournisseurs : aucun vrai SMS ni e-mail). Rapport : docs/lot13f1-rapport.md.
 *  A. consentement par canal : seuls les comptes qui ont donné leur accord, canal par canal ; nombre exact par canal ; accord
 *     retiré après la mise en file : rien ne part ;
 *  B. avis de service jamais bloqués : un avis essentiel part après un désabonnement et un accord retiré, et passe devant les
 *     messages de campagne ;
 *  C. plage d'envoi : réglage du super-administrateur (motif, journal, bornes 7 h - 22 h, heure de Dakar) ; campagne programmée
 *     hors de la plage refusée avec un message clair ; l'organisateur suit la plage sans pouvoir la changer ; hors de la plage,
 *     rien n'est mis en file et un message en file est retenu puis repris ;
 *  D. budget des SMS d'Event Village et quota des organisateurs : refus avant tout envoi, rien n'est figé ;
 *  E. modération : mots interdits déguisés, liens hors du domaine autorisé, données personnelles (organisateur) ;
 *  F. désabonnement : lien signé sans connexion, lien falsifié refusé, lien rejoué sans effet, retour en arrière, un clic de
 *     la messagerie, coupure propre à un organisateur (les autres et Event Village continuent) ;
 *  G. envoi unique : passages simultanés de l'envoi par paquets, confirmations simultanées ;
 *  H. pause, reprise, annulation ;
 *  I. accès : permissions de l'administration, super-administrateur, organisateur (jamais la liste), une campagne par semaine.
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { NextRequest } from 'next/server';
import { NOTIFICATION_CATALOG } from '../../lib/notifications/catalog';
import { BASE_URL } from './helpers';
import { buyConfirmed, createPartnerEvent, newPartner, type TestPartner } from './finance-helpers';
import { newBuyer, service, type Buyer } from './paiement-helpers';
import { addMinutes, dakarAt, dakarDay, dispatchAt, newAdmin, smsMark, smsTo } from './notif-helpers';
import { callRoute, confirmIdentity, show } from './f3d-helpers';
import { writeLocal } from '../helpers/db';

type Row = Record<string, unknown>;
type Admin = Awaited<ReturnType<typeof newAdmin>>;

const CITY = `Testville ${randomUUID().slice(0, 8)}`;
const NOON = dakarAt(dakarDay(1), '12:00');
const LATE = dakarAt(dakarDay(1), '21:30');
const ADMIN_ROUTE = '../../app/api/admin/communications/route';
const PARTNER_ROUTE = '../../app/api/partner/campagnes/route';

let boss: Admin;
let manager: Admin;
let stranger: Admin;
let senderId = '';
let settingsAtStart: Row = {};
let p1: TestPartner;
let p2: TestPartner;
let b1: Buyer;
let b2: Buyer;
let b3: Buyer;

async function rpc<T = Row>(name: string, p: Row): Promise<T & { ok?: boolean; code?: string; message?: string }> {
    const { data, error } = await service.rpc(name, { p });
    assert.equal(error, null, `${name} : ${error?.message}`);
    return data as T & { ok?: boolean; code?: string; message?: string };
}

async function campaign(id: string): Promise<Row> {
    const { data, error } = await service.from('campaigns').select('*').eq('id', id).single();
    assert.equal(error, null, `campagne : ${error?.message}`);
    return data as Row;
}

async function recipients(id: string): Promise<Row[]> {
    const { data, error } = await service.from('campaign_recipients').select('*').eq('campaign_id', id).order('user_id').order('channel');
    assert.equal(error, null, `destinataires : ${error?.message}`);
    return (data ?? []) as Row[];
}

async function outboxOf(id: string): Promise<Row[]> {
    const { data, error } = await service.from('notification_outbox').select('id, idempotency_key, status, reason, channel, recipient_user_id, type')
        .like('idempotency_key', `cmp:${id}:%`).order('idempotency_key');
    assert.equal(error, null, `boîte d'envoi : ${error?.message}`);
    return (data ?? []) as Row[];
}

async function stopCode(userId: string, partnerId: string | null): Promise<string> {
    let q = service.from('campaign_stop_codes').select('code').eq('user_id', userId);
    q = partnerId ? q.eq('scope', 'PARTNER').eq('partner_id', partnerId) : q.eq('scope', 'EV');
    const { data, error } = await q.maybeSingle();
    assert.equal(error, null, `code de désabonnement : ${error?.message}`);
    assert.ok(data, 'code de désabonnement absent');
    return String((data as Row).code);
}

async function pref(userId: string, topic: string, channel: string, enabled: boolean): Promise<void> {
    const { error } = await service.rpc('notification_preference_set', { p: { user_id: userId, topic, channel, enabled } });
    assert.equal(error, null, `préférence : ${error?.message}`);
}

async function prefOn(userId: string, topic: string, channel: string): Promise<boolean> {
    const { data, error } = await service.rpc('notif_preference_enabled', { p_user: userId, p_topic: topic, p_channel: channel });
    assert.equal(error, null, `notif_preference_enabled : ${error?.message}`);
    return data === true;
}

async function partnerDraft(partner: TestPartner, body: Row): Promise<string> {
    const r = await callRoute(PARTNER_ROUTE, 'POST', '/api/partner/campagnes', partner.accessToken, body);
    assert.equal(r.status, 200, `brouillon organisateur : ${show(r)}`);
    return String(r.body.campaign_id);
}

async function adminDraft(body: Row): Promise<string> {
    const r = await callRoute(ADMIN_ROUTE, 'POST', '/api/admin/communications', boss.accessToken, { sender_id: senderId, ...body });
    assert.equal(r.status, 200, `brouillon : ${show(r)}`);
    return String(r.body.campaign_id);
}

function adminConfirm(id: string, body: Row, who: Admin = boss) {
    return callRoute('../../app/api/admin/communications/[id]/confirmer/route', 'POST', `/api/admin/communications/${id}/confirmer`, who.accessToken, body, { id });
}

function stopRoute(code: string, body: unknown) {
    return callRoute('../../app/api/d/[code]/route', 'POST', `/api/d/${code}`, null, body, { code });
}

async function settingsPatch(who: Admin, body: Row) {
    return callRoute('../../app/api/admin/communications/reglages/route', 'PATCH', '/api/admin/communications/reglages', who.accessToken, body);
}

async function grantQuota(partnerId: string, sms: number): Promise<void> {
    await confirmIdentity(boss);
    const r = await callRoute('../../app/api/admin/communications/quotas/route', 'POST', '/api/admin/communications/quotas', boss.accessToken,
        { partner_id: partnerId, sms_monthly: sms, reason: 'Quota de test du lot 13f-1' });
    assert.equal(r.status, 200, `quota : ${show(r)}`);
}

/** Campagne d'un organisateur lancée « maintenant » à midi demain (heure simulée, dans la plage d'envoi). */
async function partnerLaunch(partner: TestPartner, id: string): Promise<Row> {
    return rpc('campaign_confirm', { actor_id: partner.userId, campaign_id: id, mode: 'NOW', now: NOON.toISOString() });
}

/**
 * Réglages et brouillons préparés par la connexion directe de la base locale : le rôle de service ne fait que lire ces tables
 * (les écritures passent par les fonctions du lot, réglages par campaign_settings_set : super-administrateur, motif, journal).
 */
async function setSettings(patch: Row): Promise<void> {
    const keys = Object.keys(patch);
    await writeLocal((db) => db.query(`UPDATE public.campaign_settings SET ${keys.map((k, i) => `${k} = $${i + 1}`).join(', ')} WHERE id`, keys.map((k) => patch[k])));
}

async function dropDraft(id: string): Promise<void> {
    await writeLocal((db) => db.query(`DELETE FROM public.campaigns WHERE id = $1 AND status = 'DRAFT'`, [id]));
}

before(async () => {
    const { data: s, error } = await service.from('campaign_settings').select('*').eq('id', true).single();
    assert.equal(error, null, `réglages : ${error?.message}`);
    settingsAtStart = s as Row;
    // Plage par défaut du lot (9 h - 20 h) pour toute la suite ; remise à l'état de départ après
    await setSettings({ window_start: 9, window_end: 20, partner_weekly_limit: 1 });
    boss = await newAdmin('l13f1-boss', [], { role: 'SUPERADMIN' });
    manager = await newAdmin('l13f1-com', ['communications.manage']);
    stranger = await newAdmin('l13f1-sans', []);
    await confirmIdentity(boss);
    const { data: se } = await service.from('campaign_senders').select('id').eq('hidden', false).order('position').limit(1).single();
    senderId = String((se as Row).id);

    p1 = await newPartner('l13f1-p1');
    p2 = await newPartner('l13f1-p2');
    b1 = await newBuyer('l13f1-b1', { firstName: 'Awa', lastName: 'Ndiayecampagne' });
    b2 = await newBuyer('l13f1-b2');
    b3 = await newBuyer('l13f1-b3');
    const e1 = await createPartnerEvent(p1.partnerId, 'l13f1-e1', [{ name: 'Standard', price: 2_000, total: 50 }]);
    const e2 = await createPartnerEvent(p2.partnerId, 'l13f1-e2', [{ name: 'Standard', price: 2_000, total: 50 }]);
    await buyConfirmed(b1, e1, [['Standard', 1]]);
    await buyConfirmed(b2, e1, [['Standard', 1]]);
    await buyConfirmed(b1, e2, [['Standard', 1]]);
    await buyConfirmed(b3, e2, [['Standard', 1]]);
});

after(async () => {
    const keep = ['window_start', 'window_end', 'sms_unit_cost', 'sms_monthly_budget', 'batch_per_minute', 'partner_weekly_limit', 'banned_words', 'allowed_domains'];
    await setSettings(Object.fromEntries(keep.map((k) => [k, settingsAtStart[k]])));
    // Aucune campagne de la suite ne reste en cours (elle serait reprise par l'envoyeur des autres suites)
    const { data } = await service.from('campaigns').select('id, created_by').in('created_by', [boss.userId, p1.userId, p2.userId]).in('status', ['RUNNING', 'SCHEDULED', 'PAUSED']);
    for (const c of (data ?? []) as Row[]) {
        const r = await rpc('campaign_control', { actor_id: c.created_by, campaign_id: c.id, action: 'CANCEL' });
        assert.equal(r.ok, true, `campagne ${String(c.id)} non annulée : ${JSON.stringify(r)}`);
    }
});

// ── A et B : consentement, avis de service ─────────────────────────────────

describe('A, B — consentement par canal ; avis de service jamais bloqués', () => {
    let cA: Buyer;
    let cB: Buyer;
    let cC: Buyer;

    before(async () => {
        cA = await newBuyer('l13f1-ca');
        cB = await newBuyer('l13f1-cb', { optionalNotifications: false });
        cC = await newBuyer('l13f1-cc');
        for (const u of [cA, cB, cC]) {
            const { error } = await service.from('users').update({ city: CITY }).eq('id', u.userId);
            assert.equal(error, null, error?.message);
        }
        await pref(cC.userId, 'EV_NEWS', 'SMS', false);
    });

    test('nombre exact par canal : sans accord, personne ; canal coupé, ce canal seulement', async () => {
        const r = await callRoute('../../app/api/admin/communications/apercu/route', 'POST', '/api/admin/communications/apercu', boss.accessToken,
            { audience: { type: 'CLIENTS', cities: [CITY] }, channels: ['IN_APP', 'SMS'] });
        assert.equal(r.status, 200, show(r));
        const p = r.body.preview as Row;
        assert.deepEqual(p.counts, { IN_APP: 2, SMS: 1 }, JSON.stringify(p));
        assert.equal(p.people, 2);
        assert.equal((p.sms as Row).count, 1);
        assert.equal(JSON.stringify(r.body).includes(cA.userId), false, 'jamais la liste des personnes');
    });

    test('accord retiré après la mise en file : rien ne part ; avis essentiel envoyé et prioritaire', async () => {
        const id = await adminDraft({ title: 'Nouveautés de décembre', message: 'Les sorties de fin d’année arrivent sur Event Village.', channels: ['IN_APP', 'SMS'],
            sms_text: 'Les sorties de fin d annee arrivent', audience: { type: 'CLIENTS', cities: [CITY] } });
        await confirmIdentity(boss);
        const late = await adminConfirm(id, { mode: 'SCHEDULE', scheduled_at: LATE.toISOString() });
        assert.equal(late.status, 422, show(late));
        assert.equal(late.body.code, 'OUTSIDE_WINDOW');
        assert.match(String(late.body.error), /entre 9 h et 20 h, heure de Dakar/);
        const ok = await adminConfirm(id, { mode: 'SCHEDULE', scheduled_at: NOON.toISOString() });
        assert.equal(ok.status, 200, show(ok));
        assert.equal((await campaign(id)).status, 'SCHEDULED');
        assert.equal((await recipients(id)).length, 3, 'cA (cloche, SMS) et cC (cloche) figés');

        await rpc('campaign_tick', { now: addMinutes(NOON, 1).toISOString() });
        assert.equal((await campaign(id)).status, 'RUNNING');
        const rows = await outboxOf(id);
        assert.equal(rows.length, 3, JSON.stringify(rows));
        const { error: wErr } = await service.rpc('notif_optional_consent_set', { p_user: cA.userId, p_accept: false });
        assert.equal(wErr, null, wErr?.message);

        // Avis essentiel au même compte : passe devant les messages de campagne (un seul message pris)
        const key = `TEST-L13F1:${randomUUID()}`;
        const { error: qErr } = await service.rpc('notif_enqueue', { p: { type: 'WITHDRAWAL_PAID', key, user_id: cA.userId, channels: ['IN_APP'],
            data: NOTIFICATION_CATALOG.WITHDRAWAL_PAID.sample, now: addMinutes(NOON, 1).toISOString() } });
        assert.equal(qErr, null, qErr?.message);
        const { data: ess } = await service.from('notification_outbox').select('id').eq('idempotency_key', `${key}:IN_APP`).single();
        const essId = String((ess as Row).id);
        await dispatchAt(addMinutes(NOON, 2), { ids: [...rows.map((r) => String(r.id)), essId], limit: 1, rounds: 1 });
        const { data: essAfter } = await service.from('notification_outbox').select('status').eq('id', essId).single();
        assert.equal((essAfter as Row).status, 'SENT', 'avis essentiel envoyé malgré l’accord retiré');
        assert.ok((await outboxOf(id)).every((r) => r.status === 'PENDING'), 'campagne après l’avis de service');

        await dispatchAt(addMinutes(NOON, 3), { ids: rows.map((r) => String(r.id)) });
        const after = await outboxOf(id);
        for (const r of after.filter((x) => x.recipient_user_id === cA.userId)) {
            assert.notEqual(r.status, 'SENT', `message à cA parti : ${JSON.stringify(r)}`);
        }
        assert.equal(after.find((x) => x.recipient_user_id === cC.userId)?.status, 'SENT');
        assert.equal(after.some((x) => x.recipient_user_id === cB.userId), false, 'sans accord : jamais en file');
        await rpc('campaign_tick', { now: addMinutes(NOON, 4).toISOString() });
        assert.equal((await campaign(id)).status, 'DONE');
    });
});

// ── C : plage d'envoi ──────────────────────────────────────────────────────

describe('C — plage d’envoi réglée par le super-administrateur (7 h - 22 h), suivie par les organisateurs', () => {
    test('bornes, motif, journal ; administrateur sans super-pouvoir et organisateur refusés', async () => {
        await confirmIdentity(boss);
        for (const [settings, code] of [[{ window_start: 6 }, 'INVALID_WINDOW'], [{ window_end: 23 }, 'INVALID_WINDOW'], [{ window_start: 15, window_end: 12 }, 'INVALID_WINDOW']] as const) {
            const r = await settingsPatch(boss, { reason: 'Essai des bornes', settings });
            assert.equal(r.status, 400, show(r));
            assert.equal(r.body.code, code, show(r));
        }
        const noReason = await settingsPatch(boss, { reason: '', settings: { window_end: 22 } });
        assert.equal(noReason.status, 400, show(noReason));
        const mgr = await settingsPatch(manager, { reason: 'Je ne suis pas super-administrateur', settings: { window_end: 22 } });
        assert.equal(mgr.status, 403, show(mgr));
        const partner = await callRoute('../../app/api/admin/communications/reglages/route', 'PATCH', '/api/admin/communications/reglages', p1.accessToken,
            { reason: 'Organisateur qui essaie', settings: { window_end: 22 } });
        assert.ok([401, 403].includes(partner.status), show(partner));
        assert.equal((await service.from('campaign_settings').select('window_end').eq('id', true).single()).data?.window_end, 20);

        const ok = await settingsPatch(boss, { reason: 'Soirées de fin d’année', settings: { window_start: 7, window_end: 22 } });
        assert.equal(ok.status, 200, show(ok));
        const { data: log } = await service.from('audit_logs').select('old_value, new_value, metadata')
            .eq('user_id', boss.userId).eq('action', 'CAMPAIGN_SETTINGS_SET').order('created_at', { ascending: false }).limit(1).single();
        const l = log as Row;
        assert.equal((l.old_value as Row).window_end, 20);
        assert.equal((l.new_value as Row).window_end, 22);
        assert.equal((l.metadata as Row).reason, 'Soirées de fin d’année');
        const back = await settingsPatch(boss, { reason: 'Retour à la plage du lot', settings: { window_start: 9, window_end: 20 } });
        assert.equal(back.status, 200, show(back));
    });

    test('organisateur : programmée hors de la plage en vigueur, refusée avec la plage ; dans la plage, acceptée', async () => {
        const id = await partnerDraft(p2, { title: 'Soirée de clôture', message: 'Notre soirée de clôture est ouverte, venez nombreux.', channels: ['IN_APP'] });
        const late = await rpc('campaign_confirm', { actor_id: p2.userId, campaign_id: id, mode: 'SCHEDULE', scheduled_at: LATE.toISOString() });
        assert.equal(late.code, 'OUTSIDE_WINDOW');
        assert.match(String(late.message), /entre 9 h et 20 h/);
        const early = await rpc('campaign_confirm', { actor_id: p2.userId, campaign_id: id, mode: 'NOW', now: dakarAt(dakarDay(1), '08:30').toISOString() });
        assert.equal(early.code, 'OUTSIDE_WINDOW');
        assert.equal((await campaign(id)).status, 'DRAFT');
        assert.equal((await recipients(id)).length, 0, 'rien n’est figé');
        await dropDraft(id);
    });

    test('plage changée (10 h - 18 h) : le refus nomme la plage réglée, jamais 9 h et 20 h en dur (organisateur et administration)', async () => {
        // Décision de Fallou du 08/12 : le message suit le réglage en vigueur
        // Identité déjà confirmée au test précédent (valable 10 minutes) : pas de code de plus, le plafond est de 10 par 15 minutes
        const set = await settingsPatch(boss, { reason: 'Essai d’une plage plus courte', settings: { window_start: 10, window_end: 18 } });
        assert.equal(set.status, 200, show(set));
        try {
            const at19 = dakarAt(dakarDay(1), '19:00').toISOString(); // dans 9 h - 20 h, hors de 10 h - 18 h
            const pid = await partnerDraft(p2, { title: 'Soirée courte', message: 'Une soirée plus courte cette semaine.', channels: ['IN_APP'] });
            const partner = await callRoute('../../app/api/partner/campagnes/[id]/confirmer/route', 'POST', `/api/partner/campagnes/${pid}/confirmer`,
                p2.accessToken, { mode: 'SCHEDULE', scheduled_at: at19 }, { id: pid });
            assert.equal(partner.status, 422, show(partner));
            assert.equal(partner.body.code, 'OUTSIDE_WINDOW');
            assert.match(String(partner.body.error), /entre 10 h et 18 h, heure de Dakar/);
            assert.doesNotMatch(String(partner.body.error), /\b9 h\b|\b20 h\b/);
            await dropDraft(pid);

            const aid = await adminDraft({ title: 'Annonce courte', message: 'Une annonce dans la plage courte.', channels: ['IN_APP'], audience: { type: 'CLIENTS', cities: [CITY] } });
            const admin = await adminConfirm(aid, { mode: 'SCHEDULE', scheduled_at: at19 });
            assert.equal(admin.status, 422, show(admin));
            assert.match(String(admin.body.error), /entre 10 h et 18 h, heure de Dakar/);
            await dropDraft(aid);
        } finally {
            await setSettings({ window_start: 9, window_end: 20 });
        }
    });

    test('hors de la plage : rien en file ; message en file retenu au moment d’envoyer puis repris', async () => {
        await grantQuota(p1.partnerId, 10);
        const id = await partnerDraft(p1, { title: 'Nouveau menu', message: 'Notre nouveau menu de fêtes est disponible.', channels: ['IN_APP'] });
        assert.equal((await partnerLaunch(p1, id)).ok, true);
        const night = await rpc('campaign_tick', { now: LATE.toISOString() });
        assert.equal(night.in_window, false);
        assert.equal((await outboxOf(id)).length, 0, 'rien en file hors de la plage');
        await rpc('campaign_tick', { now: addMinutes(NOON, 5).toISOString() });
        const rows = await outboxOf(id);
        assert.equal(rows.length, 2, 'b1 et b2');
        await dispatchAt(LATE, { ids: rows.map((r) => String(r.id)) });
        assert.ok((await outboxOf(id)).every((r) => r.status === 'CANCELLED' && r.reason === 'CAMPAIGN_WINDOW'), JSON.stringify(await outboxOf(id)));
        await rpc('campaign_tick', { now: addMinutes(LATE, 1).toISOString() });
        assert.ok((await recipients(id)).every((r) => r.status === 'PENDING' && r.attempt === 1), 'repris sous une clé nouvelle');
        await rpc('campaign_control', { actor_id: p1.userId, campaign_id: id, action: 'CANCEL' });
    });
});

// ── D, E : budget, quota, modération ───────────────────────────────────────

describe('D, E — budget des SMS, quota des organisateurs, modération', () => {
    test('budget du mois dépassé : refus avant tout envoi, rien n’est figé', async () => {
        const cD = await newBuyer('l13f1-cd');
        const cityD = `${CITY} budget`;
        await service.from('users').update({ city: cityD }).eq('id', cD.userId);
        const { data: s } = await service.from('campaign_settings').select('sms_unit_cost').eq('id', true).single();
        const unit = Number((s as Row).sms_unit_cost);
        await confirmIdentity(boss);
        const g = await callRoute('../../app/api/admin/communications/reglages/route', 'GET', '/api/admin/communications/reglages', boss.accessToken);
        const used = Number(((g.body.usage as Row) ?? {}).cost ?? 0);
        await setSettings({ sms_monthly_budget: used + unit / 2 });
        try {
            const id = await adminDraft({ title: 'Annonce par SMS', message: 'Une annonce importante par SMS.', channels: ['SMS'], sms_text: 'Annonce importante',
                audience: { type: 'CLIENTS', cities: [cityD] } });
            const r = await adminConfirm(id, { mode: 'SCHEDULE', scheduled_at: NOON.toISOString() });
            assert.equal(r.status, 409, show(r));
            assert.equal(r.body.code, 'SMS_BUDGET_EXCEEDED');
            assert.equal((await campaign(id)).status, 'DRAFT');
            assert.equal((await recipients(id)).length, 0);
        } finally {
            await setSettings({ sms_monthly_budget: settingsAtStart.sms_monthly_budget });
        }
    });

    test('organisateur : SMS refusé sans quota ; quota dépassé refusé à la confirmation', async () => {
        const noQuota = await callRoute(PARTNER_ROUTE, 'POST', '/api/partner/campagnes', p2.accessToken,
            { title: 'Par SMS', message: 'Un message par SMS.', channels: ['SMS'], sms_text: 'Un message par SMS' });
        assert.equal(noQuota.status, 400, show(noQuota));
        assert.equal(noQuota.body.code, 'SMS_NOT_ALLOWED');
        await grantQuota(p2.partnerId, 1);
        const id = await partnerDraft(p2, { title: 'Par SMS', message: 'Un message par SMS.', channels: ['SMS'], sms_text: 'Un message par SMS' });
        const r = await partnerLaunch(p2, id);
        assert.equal(r.code, 'SMS_QUOTA_EXCEEDED', JSON.stringify(r));
        assert.equal((await recipients(id)).length, 0);
        await dropDraft(id);
        await grantQuota(p2.partnerId, 0);
    });

    test('modération : mots déguisés, liens hors du domaine, données personnelles', async () => {
        const base = { title: 'Message', channels: ['IN_APP'], audience: { type: 'CLIENTS', cities: [CITY] }, sender_id: senderId };
        for (const [message, code] of [['Attention 4rn4qu3 en vue', 'BANNED_WORD'], ['Quelle a.r.n.a.q.u.e', 'BANNED_WORD'],
            ['Promo sur https://bit.ly/abc', 'FORBIDDEN_LINK'], ['Voir www.autre-site.com', 'FORBIDDEN_LINK']] as const) {
            const r = await callRoute(ADMIN_ROUTE, 'POST', '/api/admin/communications', boss.accessToken, { ...base, message });
            assert.equal(r.status, 400, `${message} : ${show(r)}`);
            assert.equal(r.body.code, code, message);
        }
        const link = await callRoute(ADMIN_ROUTE, 'POST', '/api/admin/communications', boss.accessToken, { ...base, message: 'Billets sur https://eventvillage.sn/e/1' });
        assert.equal(link.status, 200, show(link));
        for (const [message, code] of [['Appelez Awa au 78 000 11 22', 'PERSONAL_DATA'], ['Écrivez à quelqu.un@gmail.com', 'PERSONAL_DATA'],
            ['Merci Awa Ndiayecampagne pour sa venue', 'PERSONAL_DATA']] as const) {
            const r = await callRoute(PARTNER_ROUTE, 'POST', '/api/partner/campagnes', p1.accessToken, { title: 'Message', message, channels: ['IN_APP'] });
            assert.equal(r.status, 400, `${message} : ${show(r)}`);
            assert.equal(r.body.code, code, message);
        }
        const own = await callRoute(PARTNER_ROUTE, 'POST', '/api/partner/campagnes', p1.accessToken,
            { title: 'Contact', message: `Réservez au ${p1.phoneE164} ou à ${p1.email}`, channels: ['IN_APP'] });
        assert.equal(own.status, 200, `ses propres coordonnées : ${show(own)}`);
    });

    test('émetteur : un nom d’organisateur qui contient « Event Village », sous toute variante, est refusé avec un message clair', async () => {
        // Décision de Fallou du 08/12 : casse, accents, espaces, tirets et séparateurs ne changent rien
        const reserved = ['Event Village', 'EVENT VILLAGE Dakar', 'event-village', 'Évent Villâge', 'eventvillage', 'Event_Village Pro', 'E.V.E.N.T V.I.L.L.A.G.E',
            'Les soirées Event  Village', 'ÉVÈNT-VÏLLAGE'];
        const free = ['Teranga Productions', 'Village des Événements', 'Event Dakar', 'Le Village', 'Events & Villages'];
        const check = (name: string) => writeLocal(async (db) => (await db.query<{ r: boolean }>('SELECT private.campaign_sender_reserved($1) AS r', [name])).rows[0].r);
        for (const n of reserved) assert.equal(await check(n), true, `nom réservé non vu : ${n}`);
        for (const n of free) assert.equal(await check(n), false, `nom libre refusé : ${n}`);

        const { data: fiche } = await service.from('partners').select('commercial_name').eq('id', p2.partnerId).single();
        const original = String((fiche as Row).commercial_name);
        const rename = (name: string) => writeLocal((db) => db.query('UPDATE public.partners SET commercial_name = $1 WHERE id = $2', [name, p2.partnerId]));
        // Brouillon fait sous un nom libre, puis fiche renommée : la confirmation est refusée aussi
        const kept = await partnerDraft(p2, { title: 'Avant le changement', message: 'Un message écrit avant le changement de nom.', channels: ['IN_APP'] });
        try {
            await rename('Évent-Village Dakar');
            const r = await callRoute(PARTNER_ROUTE, 'POST', '/api/partner/campagnes', p2.accessToken, { title: 'Annonce', message: 'Une annonce.', channels: ['IN_APP'] });
            assert.equal(r.status, 409, show(r));
            assert.equal(r.body.code, 'SENDER_RESERVED');
            assert.match(String(r.body.error), /contient « Event Village »[\s\S]*Changez le nom commercial de votre fiche/);
            const c = await partnerLaunch(p2, kept);
            assert.equal(c.code, 'SENDER_RESERVED', JSON.stringify(c));
            assert.equal((await campaign(kept)).status, 'DRAFT');
            assert.equal((await recipients(kept)).length, 0, 'rien n’est figé');
        } finally {
            await rename(original);
            await dropDraft(kept);
        }
    });
});

// ── G, F, H : envoi unique, désabonnement, pause et annulation ─────────────

describe('G, F — envoi unique en parallèle, désabonnement signé sans connexion', () => {
    let id = '';

    test('passages simultanés de l’envoi par paquets : un seul message par personne et par canal', async () => {
        id = await partnerDraft(p1, { title: 'Réveillon', message: 'Le réveillon approche : places limitées.', channels: ['IN_APP', 'SMS'], sms_text: 'Le reveillon approche' });
        const [c1, c2] = await Promise.all([partnerLaunch(p1, id), partnerLaunch(p1, id)]);
        assert.deepEqual([c1.ok === true, c2.ok === true].sort(), [false, true], `${JSON.stringify(c1)} ${JSON.stringify(c2)}`);
        assert.equal([c1, c2].find((c) => c.ok !== true)?.code, 'NOT_DRAFT');
        assert.equal((await recipients(id)).length, 4, 'b1 et b2, cloche et SMS');
        await Promise.all([0, 1, 2, 3, 4].map(() => rpc('campaign_tick', { now: addMinutes(NOON, 10).toISOString() })));
        const rows = await outboxOf(id);
        assert.equal(rows.length, 4, JSON.stringify(rows));
        assert.equal(new Set(rows.map((r) => r.idempotency_key)).size, 4);
        assert.ok((await recipients(id)).every((r) => r.status === 'QUEUED' && r.attempt === 0));

        const mark = smsMark(b1.phoneE164);
        await dispatchAt(addMinutes(NOON, 11), { ids: rows.map((r) => String(r.id)) });
        await dispatchAt(addMinutes(NOON, 12), { ids: rows.map((r) => String(r.id)) });
        const sms = smsTo(b1.phoneE164, mark);
        assert.equal(sms.length, 1, 'un seul SMS reçu (faux fournisseur)');
        const code = await stopCode(b1.userId, p1.partnerId);
        assert.match(String(sms[0].message), new RegExp(`^Finance l13f1-p1 : Le reveillon approche STOP .*/d/${code}$`));
        await rpc('campaign_tick', { now: addMinutes(NOON, 13).toISOString() });
        assert.equal((await campaign(id)).status, 'DONE');
        assert.ok((await recipients(id)).every((r) => r.status === 'SENT'));
    });

    test('lien signé, sans connexion : arrêt, rejeu sans effet, falsifié refusé, retour en arrière, un clic', async () => {
        const code = await stopCode(b1.userId, p1.partnerId);
        const stop = await stopRoute(code, { action: 'STOP' });
        assert.equal(stop.status, 200, show(stop));
        assert.deepEqual({ ...stop.body }, { success: true, scope: 'PARTNER', name: 'Finance l13f1-p1', stopped: true, changed: true });
        const replay = await stopRoute(code, { action: 'STOP' });
        assert.equal(replay.body.changed, false, 'lien rejoué : sans effet');
        const forged = `${code.slice(0, 9)}${code[9] === 'A' ? 'B' : 'A'}`;
        const bad = await stopRoute(forged, { action: 'STOP' });
        assert.equal(bad.status, 404, show(bad));
        assert.equal(bad.body.code, 'INVALID_LINK');
        const forgedBody = `${code[0] === 'A' ? 'B' : 'A'}${code.slice(1)}`;
        assert.equal((await stopRoute(forgedBody, { action: 'STOP' })).status, 404);
        const mod = await import('../../app/api/d/[code]/route');
        assert.equal('GET' in mod, false, 'aucun GET : un lecteur de liens ne désabonne personne');

        const { count } = await service.from('campaign_stop_events').select('*', { count: 'exact', head: true }).eq('code', code);
        assert.equal(count, 1, 'un seul événement pour l’arrêt (le rejeu n’écrit rien)');
        const undo = await stopRoute(code, { action: 'UNDO' });
        assert.equal(undo.body.stopped, false, show(undo));
        // Un clic de la messagerie (RFC 8058)
        const req = new NextRequest(`${BASE_URL}/api/d/${code}`, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded', 'x-forwarded-for': '198.51.100.77' }, body: 'List-Unsubscribe=One-Click' });
        const res = await mod.POST(req, { params: Promise.resolve({ code }) });
        assert.equal(res.status, 200);
        assert.equal(((await res.json()) as Row).stopped, true);
    });

    test('désabonnement propre à cet organisateur : les autres et Event Village continuent', async () => {
        const one = await rpc<{ counts: Row; people: number }>('campaign_preview', { actor_id: p1.userId, kind: 'PARTNER', channels: ['IN_APP'] });
        assert.equal(one.people, 1, 'b1 ne reçoit plus les messages de p1 (b2 seulement)');
        const two = await rpc<{ counts: Row; people: number }>('campaign_preview', { actor_id: p2.userId, kind: 'PARTNER', channels: ['IN_APP'] });
        assert.equal(two.people, 2, 'b1 reçoit toujours les messages de p2');
        assert.equal(await prefOn(b1.userId, 'EV_NEWS', 'IN_APP'), true, 'Event Village continue');
    });

    test('désabonnement d’Event Village : quatre canaux coupés, avis essentiels intacts, retour à l’état d’avant', async () => {
        const cE = await newBuyer('l13f1-ce');
        await pref(cE.userId, 'EV_NEWS', 'EMAIL', false);
        const { error } = await service.from('users').update({ city: `${CITY} stop` }).eq('id', cE.userId);
        assert.equal(error, null);
        const id2 = await adminDraft({ title: 'Nouveautés', message: 'Les nouveautés de la semaine.', channels: ['IN_APP'], audience: { type: 'CLIENTS', cities: [`${CITY} stop`] } });
        await confirmIdentity(boss);
        assert.equal((await adminConfirm(id2, { mode: 'SCHEDULE', scheduled_at: NOON.toISOString() })).status, 200);
        await rpc('campaign_tick', { now: addMinutes(NOON, 20).toISOString() });
        const code = await stopCode(cE.userId, null);
        const stop = await stopRoute(code, { action: 'STOP' });
        assert.equal(stop.body.scope, 'EV');
        for (const ch of ['IN_APP', 'PUSH', 'EMAIL', 'SMS']) assert.equal(await prefOn(cE.userId, 'EV_NEWS', ch), false, ch);
        assert.equal(await prefOn(cE.userId, 'REMINDERS', 'IN_APP'), true, 'autres avis intacts');
        const rows = await outboxOf(id2);
        await dispatchAt(addMinutes(NOON, 21), { ids: rows.map((r) => String(r.id)) });
        assert.notEqual((await outboxOf(id2))[0]?.status, 'SENT', 'message en file non parti après le désabonnement');
        await stopRoute(code, { action: 'UNDO' });
        assert.equal(await prefOn(cE.userId, 'EV_NEWS', 'IN_APP'), true);
        assert.equal(await prefOn(cE.userId, 'EV_NEWS', 'EMAIL'), false, 'état d’avant rendu tel quel');
        await rpc('campaign_tick', { now: addMinutes(NOON, 22).toISOString() });
    });
});

describe('H — pause, reprise, annulation', () => {
    test('pause : retenu puis repris ; annulation : rien de plus ne part', async () => {
        const id = await adminDraft({ title: 'Pause', message: 'Un message mis en pause.', channels: ['IN_APP'], audience: { type: 'CLIENTS', cities: [CITY] } });
        await confirmIdentity(boss);
        // Seule cC a encore son accord dans cette ville
        assert.equal((await adminConfirm(id, { mode: 'SCHEDULE', scheduled_at: NOON.toISOString() })).status, 200);
        await rpc('campaign_tick', { now: addMinutes(NOON, 30).toISOString() });
        const rows = await outboxOf(id);
        assert.equal(rows.length, 1);
        const ctl = (action: string) => callRoute('../../app/api/admin/communications/[id]/controle/route', 'POST', `/api/admin/communications/${id}/controle`,
            manager.accessToken, { action }, { id });
        assert.equal((await ctl('PAUSE')).status, 200);
        await dispatchAt(addMinutes(NOON, 31), { ids: rows.map((r) => String(r.id)) });
        assert.equal((await outboxOf(id))[0].reason, 'CAMPAIGN_PAUSED');
        await rpc('campaign_tick', { now: addMinutes(NOON, 32).toISOString() });
        assert.equal((await recipients(id))[0].status, 'PENDING', 'repassé en attente');
        assert.equal((await outboxOf(id)).length, 1, 'en pause : rien de neuf en file');
        assert.equal((await ctl('RESUME')).status, 200);
        await rpc('campaign_tick', { now: addMinutes(NOON, 33).toISOString() });
        assert.equal((await outboxOf(id)).length, 2, 'repris sous une clé nouvelle');
        assert.equal((await ctl('CANCEL')).status, 200);
        assert.equal((await campaign(id)).status, 'CANCELLED');
        // Le message déjà en file est revérifié au moment d'envoyer : annulé (campagne annulée), rien ne part
        const queued = await outboxOf(id);
        await dispatchAt(addMinutes(NOON, 34), { ids: queued.map((r) => String(r.id)) });
        const all = await outboxOf(id);
        assert.ok(all.every((r) => r.status === 'CANCELLED'), JSON.stringify(all));
        assert.equal(all.find((r) => String(r.idempotency_key).includes(':1:'))?.reason, 'CAMPAIGN_CANCELLED', JSON.stringify(all));
        await rpc('campaign_tick', { now: addMinutes(NOON, 35).toISOString() });
        assert.equal((await recipients(id))[0].status, 'CANCELLED', 'destinataire marqué annulé, jamais repris');
        assert.equal((await outboxOf(id)).length, 2, 'rien de neuf en file après l’annulation');
        const again = await ctl('RESUME');
        assert.equal(again.status, 409, `une campagne annulée ne repart pas : ${show(again)}`);
        assert.equal(again.body.code, 'INVALID_STATE');
    });
});

// ── I : accès ──────────────────────────────────────────────────────────────

describe('I — accès', () => {
    test('administration : permission, super-administrateur, sans session', async () => {
        assert.equal((await callRoute(ADMIN_ROUTE, 'GET', '/api/admin/communications', null)).status, 401);
        assert.equal((await callRoute(ADMIN_ROUTE, 'GET', '/api/admin/communications', stranger.accessToken)).status, 403);
        assert.equal((await callRoute(ADMIN_ROUTE, 'GET', '/api/admin/communications', manager.accessToken)).status, 200);
        const org = await callRoute('../../app/api/admin/communications/organisateurs/route', 'GET', '/api/admin/communications/organisateurs', manager.accessToken);
        assert.equal(org.status, 403, show(org));
        const sup = await callRoute('../../app/api/admin/communications/organisateurs/route', 'GET', '/api/admin/communications/organisateurs', boss.accessToken);
        assert.equal(sup.status, 200, show(sup));
        const sender = await callRoute('../../app/api/admin/communications/emetteurs/route', 'POST', '/api/admin/communications/emetteurs', manager.accessToken,
            { name: 'Émetteur pirate', reason: 'Essai sans droit' });
        assert.equal(sender.status, 403, show(sender));
    });

    test('organisateur : jamais la liste, une campagne par semaine, ni la campagne d’un autre ni la suspension', async () => {
        const client = await callRoute(PARTNER_ROUTE, 'GET', '/api/partner/campagnes', b2.accessToken);
        assert.equal(client.status, 403, show(client));
        const mine = await callRoute(PARTNER_ROUTE, 'GET', '/api/partner/campagnes', p1.accessToken);
        assert.equal(mine.status, 200, show(mine));
        const text = JSON.stringify(mine.body);
        for (const secret of [b1.userId, b2.userId, b1.phoneE164, b2.email, b1.lastName]) assert.equal(text.includes(secret), false, `donnée d’un client : ${secret}`);

        const id = await partnerDraft(p1, { title: 'Encore une', message: 'Une seconde campagne cette semaine.', channels: ['IN_APP'] });
        const week = await partnerLaunch(p1, id);
        assert.equal(week.code, 'WEEKLY_LIMIT', JSON.stringify(week));
        const other = await callRoute('../../app/api/partner/campagnes/[id]/controle/route', 'POST', `/api/partner/campagnes/${id}/controle`, p2.accessToken, { action: 'CANCEL' }, { id });
        assert.equal(other.status, 404, show(other));
        const steal = await rpc('campaign_save', { actor_id: p2.userId, kind: 'PARTNER', campaign_id: id, title: 'Volée', message: 'Campagne volée', channels: ['IN_APP'] });
        assert.equal(steal.code, 'NOT_FOUND');

        const id2 = await partnerDraft(p2, { title: 'Soirée', message: 'Notre soirée de samedi est ouverte.', channels: ['IN_APP'] });
        await rpc('campaign_confirm', { actor_id: p2.userId, campaign_id: id2, mode: 'SCHEDULE', scheduled_at: addMinutes(NOON, 60).toISOString(), now: NOON.toISOString() });
        const self = await callRoute('../../app/api/partner/campagnes/[id]/controle/route', 'POST', `/api/partner/campagnes/${id2}/controle`, p2.accessToken,
            { action: 'SUSPEND', reason: 'Je me suspends moi-même' }, { id: id2 });
        assert.equal(self.status, 403, show(self));
        await confirmIdentity(boss);
        const suspend = await callRoute('../../app/api/admin/communications/[id]/controle/route', 'POST', `/api/admin/communications/${id2}/controle`, boss.accessToken,
            { action: 'SUSPEND', reason: 'Contenu à vérifier' }, { id: id2 });
        assert.equal(suspend.status, 200, show(suspend));
        const c = await campaign(id2);
        assert.equal(c.status, 'SUSPENDED');
        assert.equal(c.stop_reason, 'Contenu à vérifier');
        // Contre-vérification du lot « Droits admin — A » (mineur 4) : l'organisateur apprend qui a suspendu, et pourquoi
        const { data: told, error: tErr } = await service.from('notification_outbox').select('channel, template_data')
            .eq('type', 'CAMPAIGN_SUSPENDED_BY_ADMIN').eq('recipient_user_id', p2.userId);
        assert.equal(tErr, null, tErr?.message);
        assert.deepEqual((told ?? []).map((l) => l.channel).sort(), ['EMAIL', 'IN_APP', 'PUSH']);
        assert.ok((told ?? []).every((l) => (l.template_data as Row).reason === 'Contenu à vérifier' && (l.template_data as Row).campaign_id === id2), JSON.stringify(told));
    });
});

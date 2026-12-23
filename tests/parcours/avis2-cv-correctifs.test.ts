/**
 * Lot « Avis », phase 2 — correctifs après la contre-vérification (docs/audit-avis-phase2.md). Un test par correctif, en plus
 * des suites de l'audit (tests/audit/cvavis2-*.test.ts). Base LOCALE, faux SamirPay, faux SMS ; commissions, écritures du
 * grand livre et événements modifiés remis dans leur état.
 *
 *  T1 Première suspension jamais plafonnée : deux SMS de report partis dans l'heure ne comptent pas (avant : sautée).
 *  T2 Échec devenu définitif (fin du délai de grâce de SamirPay) : le SMS « paiement non abouti » part, une seule fois (second
 *     échec du même panier compris), avec le même lien que la cloche.
 *  T3 Commissions disponibles : montant annoncé borné par le retirable du compte de parrainage à l'heure du contrôle.
 *  T4 Anonymisation : avis envoyé après l'anonymisation du compte de connexion ; lignes en attente annulées (ACCOUNT_ANONYMIZED),
 *     numéro et adresse retirés ; la garde refuse toujours tout autre changement ; la fonction refuse un compte non anonymisé.
 *  T5 Garde de l'adresse : exemption du tunnel seulement pour l'adresse exacte du tunnel, https://<nom>.trycloudflare.com.
 *  T6 Après la fusion du 12d : le lien du SMS mène à /courier/invitations ; une invitation en attente → ouverte, aucune → message.
 *  Observations : 2. porte A → B → A dans une transaction : aucun avis (A → B : un) ; 3. SMS des validations « A, B et C » ;
 *  4. même lien pour la cloche et le SMS du paiement non abouti, pour chaque achat ; 5. notification des alertes d'argent et
 *  des plafonds de SMS reportée la nuit.
 */
import '../helpers/env';
import { after, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { REACTIVATION_REASON } from '../helpers/droits-admin';
import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { NextRequest } from 'next/server';
import { inRolledBackTransaction, inspect } from '../helpers/db';
import { assertNotificationInvariants } from '../helpers/notification-invariants';
import { assertFinanceInvariants } from '../helpers/finance-invariants';
import { buyConfirmed, createPartnerEvent, newPartner, superadminId } from './finance-helpers';
import { cart, checkout, createSaleEvent, newBuyer, paymentById, pollStatus, providerSays, service } from './paiement-helpers';
import { assertRpcOk, rpcTransition } from './cycle-helpers';
import { postpone } from './l11c-helpers';
import { addMinutes, dakarAt, dakarDay, dispatchAt, getNotifSetting, insertOutboxRow, markEmailVerified, nowOutsideNight, outboxRows, smsMark, smsTo, type OutboxRow } from './notif-helpers';
import { mount } from '../audit/cvf2a-helpers';
import { NOTIFICATION_CATALOG, renderNotification } from '../../lib/notifications/catalog';
import { appUrlStartupProblem } from '../../lib/notifications/app-url-guard';
import { BASE_URL } from './helpers';
import { openOrdersService } from './l12a-helpers';
import { GET as courierDayGet } from '../../app/api/courier/orders/route';
import { POST as invitationPost } from '../../app/api/courier/invitations/[id]/route';

const CTX = { appUrl: 'https://app.eventvillage.sn' };
const describeRows = (rows: OutboxRow[]): string => JSON.stringify(rows.map((r) => [r.type, r.channel, r.status, r.reason, r.due_at]));

after(async () => {
    await assertFinanceInvariants('avis2-cv-correctifs');
    await assertNotificationInvariants('avis2-cv-correctifs');
});

/** Première heure hors de la nuit (réglage notif.sms_quiet_*) à partir de `d`. */
async function outsideNightFrom(d: Date): Promise<Date> {
    const start = Number(await getNotifSetting('notif.sms_quiet_start'));
    const end = Number(await getNotifSetting('notif.sms_quiet_end'));
    const h = d.getUTCHours(); // Dakar = UTC
    const inNight = start === end ? false : start < end ? h >= start && h < end : h >= start || h < end;
    if (!inNight) return d;
    const day = start > end && h >= start ? dakarDay(1, d) : dakarDay(0, d);
    return addMinutes(dakarAt(day, `${String(end).padStart(2, '0')}:00`), 1);
}

// ── T1 ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
describe('T1 — la première suspension n’est jamais plafonnée', () => {
    test('deux SMS de report partis dans l’heure, puis suspension : le SMS de suspension part (en attente)', async () => {
        const partner = await newPartner('avis2cv-t1');
        const admin = await superadminId();
        const ev = await createPartnerEvent(partner.partnerId, 'avis2cv-t1', [{ name: 'Standard', price: 10_000, total: 20 }], { daysFromNow: 10 });
        const holder = await newBuyer('avis2cv-t1');
        await buyConfirmed(holder, ev, [['Standard', 1]]);
        // Premier SMS de report : le vrai report de 48 h ; second : même avis mis en file sous une autre clé (la cadence des
        // reports regroupe un second report rapproché), puis envoyé : deux SMS de report partis dans l'heure
        await postpone(partner, ev.eventId, 48);
        const first = (await outboxRows({ type: 'EVENT_CHANGED', eventId: ev.eventId, userId: holder.userId, channel: 'SMS' })).filter((r) => r.status === 'PENDING');
        assert.equal(first.length, 1, `report de 48 h : un SMS en attente : ${describeRows(first)}`);
        const send = async (row: OutboxRow): Promise<void> => {
            // + 1 s : l'échéance est gardée en microsecondes, Date.parse la lit en millisecondes
            const at = await outsideNightFrom(new Date(Math.max(Date.parse(row.due_at), (await nowOutsideNight()).getTime()) + 1_000));
            await dispatchAt(at, { ids: [row.id] });
            const [sent] = await outboxRows({ ids: [row.id] });
            assert.equal(sent.status, 'SENT', `SMS de report parti (${sent.status} ${sent.reason ?? ''})`);
        };
        await send(first[0]);
        // Une seule ligne de report en attente par détenteur : le second avis est mis en file une fois le premier parti
        const key = `EVENT_CHANGED:avis2cv-t1:${randomUUID()}`;
        const { error: qErr } = await service.rpc('notif_enqueue', { p: { type: 'EVENT_CHANGED', key, user_id: holder.userId, event_id: ev.eventId, data: first[0].template_data, channels: ['SMS'] } });
        assert.equal(qErr, null, qErr?.message);
        const second = await outboxRows({ keyPrefix: `${key}:` });
        assert.equal(second.length, 1, `second SMS de report mis en file : ${describeRows(second)}`);
        await send(second[0]);
        assertRpcOk(await rpcTransition(ev.eventId, admin, 'SUSPENDU', 'Correctif T1'), 'suspension');
        const sus = await outboxRows({ type: 'EVENT_SUSPENDED_HOLDER', eventId: ev.eventId, userId: holder.userId, channel: 'SMS' });
        assert.equal(sus.length, 1, describeRows(sus));
        assert.deepEqual([sus[0].status, sus[0].reason], ['PENDING', null], `première suspension jamais plafonnée par les reports : ${describeRows(sus)}`);
        assertRpcOk(await rpcTransition(ev.eventId, admin, 'PUBLIE', REACTIVATION_REASON), 'reprise (remise en état)');
    });
});

// ── T2 ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
describe('T2 — échec devenu définitif : le SMS part, une seule fois, avec le lien de la cloche', () => {
    test('échec SamirPay, fin du délai de grâce : SMS envoyé ; second échec du même panier : aucun second SMS', async () => {
        const ev = await createSaleEvent('avis2cv-t2', [{ name: 'Standard', price: 5_000, total: 30 }]);
        const buyer = await newBuyer('avis2cv-t2');
        const items: Array<[string, number]> = [[ev.categories.Standard.id, 1]];
        const fail = async (): Promise<void> => {
            const r = await checkout(buyer, cart(ev.eventId, items, buyer));
            assert.equal(r.status, 200, JSON.stringify(r.body));
            providerSays(r.payment!, 'FAILED');
            await pollStatus(buyer.accessToken, r.payment!.id);
            assert.equal((await paymentById(r.payment!.id)).status, 'FAILED', 'paiement en échec');
        };
        await fail();
        const rows = await outboxRows({ type: 'PAYMENT_NOT_COMPLETED', userId: buyer.userId });
        const sms = rows.find((r) => r.channel === 'SMS')!;
        assert.ok(sms, describeRows(rows));
        const mark = smsMark(buyer.phoneE164);
        // Fin du délai de grâce (2 h après la création du paiement) : l'échec est définitif, l'avis part
        const at = await outsideNightFrom(addMinutes(new Date(Date.parse(sms.due_at)), 1));
        await dispatchAt(at, { ids: rows.map((r) => r.id) });
        const [smsRow] = await outboxRows({ ids: [sms.id] });
        assert.equal(smsRow.status, 'SENT', `SMS parti à la fin du délai de grâce (${smsRow.status} ${smsRow.reason ?? ''})`);
        await fail();
        assert.equal((await outboxRows({ type: 'PAYMENT_NOT_COMPLETED', userId: buyer.userId })).length, rows.length, 'second échec du panier : aucune ligne de plus');
        await dispatchAt(addMinutes(at, 5), { ids: rows.map((r) => r.id) });
        const got = smsTo(buyer.phoneE164, mark).filter((m) => /échoué, rien n'a été débité/.test(m.message)); // lot UX-A : le SMS dit le montant échoué
        assert.equal(got.length, 1, `une seule fois : ${JSON.stringify(got.map((m) => m.message))}`);
        const bell = renderNotification('PAYMENT_NOT_COMPLETED', 'IN_APP', rows.find((r) => r.channel === 'IN_APP')!.template_data, CTX);
        const link = bell.channel === 'IN_APP' ? bell.actionUrl : '';
        assert.equal(link, `/events/${ev.eventId}`, 'la cloche mène à l’événement');
        assert.ok(got[0].message.endsWith(link), `même lien que la cloche (${link}) : « ${got[0].message} »`);
        assert.match(got[0].message, /^Event Village : paiement de .* échoué, rien n'a été débité\. Réessayez : /);
    });
});

// ── T3 ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
describe('T3 — commissions disponibles : montant borné par le retirable', () => {
    test('deux commissions devenues disponibles, une seule retirable au grand livre : seul son montant est annoncé', async () => {
        const sponsor = await newBuyer('avis2cv-t3-parrain');
        const referred = await newBuyer('avis2cv-t3-filleul');
        const { error } = await service.from('referral_relationships').insert({
            sponsor_id: sponsor.userId, referred_id: referred.userId, referral_type: 'CLIENT_TO_CLIENT', sponsor_status_at_creation: 'STANDARD',
            rate_n1_at_creation: 10, rate_n2_at_creation: 5, duration_months: 12, expires_at: new Date(Date.now() + 365 * 86_400_000).toISOString(),
        });
        assert.equal(error, null, error?.message);
        const partner = await newPartner('avis2cv-t3');
        const ev = await createPartnerEvent(partner.partnerId, 'avis2cv-t3', [{ name: 'Standard', price: 20_000, total: 20 }]);
        await buyConfirmed(referred, ev, [['Standard', 1]]);
        await buyConfirmed(referred, ev, [['Standard', 1]]);
        const { data: comms, error: cErr } = await service.from('referral_commissions').select('id, amount, available_at').eq('sponsor_id', sponsor.userId).eq('kind', 'COMMISSION');
        assert.equal(cErr, null, cErr?.message);
        assert.equal((comms ?? []).length, 2, JSON.stringify(comms));
        const { data: ledger, error: lErr } = await service.from('finance_ledger').select('id, amount, available_at').eq('owner_id', sponsor.userId).eq('account_kind', 'PARRAINAGE').order('created_at');
        assert.equal(lErr, null, lErr?.message);
        assert.equal((ledger ?? []).length, 2, JSON.stringify(ledger));
        const inWindow = new Date(dakarAt(dakarDay(0), '09:00').getTime() + 3_600_000).toISOString();
        let withdrawable = -1;
        try {
            for (const c of comms!) {
                const { error: e } = await service.from('referral_commissions').update({ available_at: inWindow }).eq('id', c.id);
                assert.equal(e, null, e?.message);
            }
            const { error: e1 } = await service.from('finance_ledger').update({ available_at: new Date(Date.now() - 60_000).toISOString() }).eq('id', ledger![0].id);
            assert.equal(e1, null, e1?.message);
            const { data: bal, error: bErr } = await service.rpc('finance_account_balance', { p_owner: sponsor.userId, p_kind: 'PARRAINAGE' });
            assert.equal(bErr, null, bErr?.message);
            withdrawable = Number((bal as { withdrawable?: unknown }).withdrawable);
            const { data, error: dErr } = await service.rpc('notification_daily_checks', { p: { now: dakarAt(dakarDay(1), '10:00').toISOString() } });
            assert.equal(dErr, null, dErr?.message);
            assert.equal((data as { ok?: boolean }).ok, true, JSON.stringify(data));
        } finally {
            for (const c of comms!) {
                const { error: e } = await service.from('referral_commissions').update({ available_at: c.available_at }).eq('id', c.id);
                assert.equal(e, null, `commission remise : ${e?.message}`);
            }
            for (const l of ledger!) {
                const { error: e } = await service.from('finance_ledger').update({ available_at: l.available_at }).eq('id', l.id);
                assert.equal(e, null, `grand livre remis : ${e?.message}`);
            }
        }
        const rows = await outboxRows({ type: 'REFERRAL_AVAILABLE', userId: sponsor.userId });
        assert.ok(rows.length > 0, 'commissions annoncées');
        const total = comms!.reduce((a, c) => a + Number(c.amount), 0);
        // Retirable lu au même moment : une seule écriture disponible, arrondie à l'unité inférieure (fin_round_down)
        assert.ok(withdrawable > 0 && withdrawable <= Number(ledger![0].amount) && withdrawable < total, `précondition : une seule commission retirable (${withdrawable} sur ${total})`);
        for (const r of rows) {
            assert.equal(Number(r.template_data.amount), withdrawable, `montant retirable seulement (${r.template_data.amount} sur ${total}) : ${describeRows(rows)}`);
        }
    });
});

// ── T4 ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
describe('T4 — anonymisation : avis après la dernière étape qui peut échouer, boîte d’envoi nettoyée', () => {
    test('avis après l’anonymisation du compte de connexion ; ligne en attente annulée ; numéro et adresse retirés', async () => {
        const { AdminService } = await import('../../lib/admin/admin.service');
        const target = await newBuyer('avis2cv-t4');
        const email = `avis2cv-${randomUUID().slice(0, 8)}@exemple-reel.sn`;
        const { error: eErr } = await service.from('users').update({ email }).eq('id', target.userId);
        assert.equal(eErr, null, eErr?.message);
        await markEmailVerified(target.userId);
        const key = `REFERRAL_SIGNUP:avis2cv-t4:${randomUUID()}`;
        const { error: qErr } = await service.rpc('notif_enqueue', { p: { type: 'REFERRAL_SIGNUP', key, user_id: target.userId, data: {}, due_at: new Date(Date.now() + 86_400_000).toISOString() } });
        assert.equal(qErr, null, qErr?.message);
        assert.ok((await outboxRows({ keyPrefix: `${key}:` })).every((r) => r.status === 'PENDING'), 'ligne en attente avant l’anonymisation');

        await AdminService.anonymizeUser(target.userId, { id: await superadminId(), role: 'SUPERADMIN' });
        const pending = await outboxRows({ keyPrefix: `${key}:` });
        assert.ok(pending.length > 0 && pending.every((r) => r.status === 'CANCELLED' && r.reason === 'ACCOUNT_ANONYMIZED'), `ligne en attente annulée : ${describeRows(pending)}`);
        const notice = await outboxRows({ type: 'ACCOUNT_ANONYMIZATION_NOTICE', userId: target.userId });
        assert.deepEqual(notice.map((r) => [r.channel, r.status]).sort(), [['EMAIL', 'SENT'], ['SMS', 'SENT']], describeRows(notice));
        const { data: all, error } = await service.from('notification_outbox').select('recipient_phone, recipient_email').eq('recipient_user_id', target.userId);
        assert.equal(error, null, error?.message);
        assert.deepEqual((all ?? []).filter((r) => r.recipient_phone !== null || r.recipient_email !== null), [], 'numéro et adresse retirés de toutes les lignes du compte');
        // L'avis est mis en file après l'anonymisation du compte de connexion (étape qui peut échouer)
        const authUpdated = await inspect(async (c) => (await c.query<{ updated_at: Date }>('SELECT updated_at FROM auth.users WHERE id = $1', [target.userId])).rows[0].updated_at);
        for (const r of notice) assert.ok(Date.parse(r.created_at) >= new Date(authUpdated).getTime(), `avis après le compte de connexion (${r.created_at} ≥ ${new Date(authUpdated).toISOString()})`);

        // La garde refuse toujours de changer le destinataire d'une ligne terminée
        const { error: gErr } = await service.from('notification_outbox').update({ recipient_phone: target.phoneE164 }).eq('id', notice[0].id);
        assert.ok(gErr && /Une notification terminée ne change plus/.test(gErr.message), `garde : ${gErr?.message}`);
    });

    test('notification_outbox_anonymize refuse un compte qui n’est pas anonymisé, sans rien changer', async () => {
        const other = await newBuyer('avis2cv-t4b');
        const key = `REFERRAL_SIGNUP:avis2cv-t4b:${randomUUID()}`;
        const { error: qErr } = await service.rpc('notif_enqueue', { p: { type: 'REFERRAL_SIGNUP', key, user_id: other.userId, data: {}, due_at: new Date(Date.now() + 86_400_000).toISOString() } });
        assert.equal(qErr, null, qErr?.message);
        const { data, error } = await service.rpc('notification_outbox_anonymize', { p_user: other.userId });
        assert.equal(error, null, error?.message);
        assert.deepEqual(data, { ok: false, reason: 'NOT_ANONYMIZED' });
        assert.ok((await outboxRows({ keyPrefix: `${key}:` })).every((r) => r.status === 'PENDING'), 'lignes inchangées');
    });
});

// ── T5 ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
describe('T5 — exemption du tunnel bornée', () => {
    test('adresse exacte du tunnel https://<nom>.trycloudflare.com : admise ; toute autre valeur : refus', () => {
        const tunnel = 'https://event-village-essai.trycloudflare.com';
        assert.equal(appUrlStartupProblem({ NODE_ENV: 'production', NEXT_PUBLIC_APP_URL: tunnel, EV_DEV_TUNNEL_URL: `${tunnel}/` }), null, 'tunnel déclaré, même adresse');
        const refused: Array<Record<string, string>> = [
            { NEXT_PUBLIC_APP_URL: tunnel },                                                               // tunnel non déclaré
            { NEXT_PUBLIC_APP_URL: tunnel, EV_DEV_TUNNEL_URL: 'oui' },                                    // valeur quelconque
            { NEXT_PUBLIC_APP_URL: 'https://billetterie.event-village-senegal.com', EV_DEV_TUNNEL_URL: tunnel }, // autre adresse
            { NEXT_PUBLIC_APP_URL: 'http://event-village-essai.trycloudflare.com', EV_DEV_TUNNEL_URL: 'http://event-village-essai.trycloudflare.com' }, // sans https
            { NEXT_PUBLIC_APP_URL: 'https://a.b.trycloudflare.com', EV_DEV_TUNNEL_URL: 'https://a.b.trycloudflare.com' },                         // pas un seul nom
        ];
        for (const env of refused) assert.ok(appUrlStartupProblem({ NODE_ENV: 'production', ...env }), `refus attendu : ${JSON.stringify(env)}`);
    });
});

// ── Observations ───────────────────────────────────────────────────────────────────────────────────────────────────
describe('Observation 2 — poste revenu à l’état de départ dans la même transaction', () => {
    test('porte A → B → A : aucun avis ; A → B : un avis', async () => {
        const M = await mount('avis2cv-poste', { canAcceptCash: false });
        const count = async (gates: string[]): Promise<number> => inRolledBackTransaction(async (c) => {
            for (const g of gates) await c.query('UPDATE public.event_controllers SET gate_id = $1 WHERE id = $2', [g, M.assignmentId]);
            await c.query('SET CONSTRAINTS ALL IMMEDIATE');
            const { rows } = await c.query<{ n: number }>(
                `SELECT count(DISTINCT group_key)::integer AS n FROM public.notification_outbox
                  WHERE type = 'CONTROLLER_POST_CHANGED' AND template_data->>'assignment_id' = $1 AND created_at >= now()`, [M.assignmentId]);
            return rows[0].n;
        });
        assert.equal(await count([M.gate2, M.gate1]), 0, 'porte A → B → A : rien n’a changé, aucun avis');
        assert.equal(await count([M.gate2]), 1, 'porte A → B : un avis (témoin)');
    });
});

describe('Observations 3, 4, 5 — textes, liens et nuit', () => {
    test('3. SMS des validations : « A, B et C », jamais deux « et »', () => {
        const t = NOTIFICATION_CATALOG.ADMIN_REVIEW_SMS as unknown as { sms: (d: Record<string, unknown>, c: typeof CTX) => string; sample: Record<string, unknown> };
        const text = t.sms({ ...t.sample, partner_count: 1, event_count: 2, venue_count: 0, hall_count: 0, hall_changed_count: 0, product_count: 3, company: null }, CTX);
        assert.equal(text, 'Event Village : 1 demande(s) de partenaire, 2 événement(s) et 3 produit(s) attendent votre validation : https://app.eventvillage.sn/admin/dashboard');
    });

    test('4. paiement non abouti : même lien pour la cloche et le SMS, pour chaque achat', () => {
        const t = NOTIFICATION_CATALOG.PAYMENT_NOT_COMPLETED as unknown as { sample: Record<string, unknown> };
        for (const target of ['TICKET', 'ORDER', 'HALL_RESERVATION', 'TABLE_RESERVATION', 'SUBSCRIPTION']) {
            const d = { ...t.sample, target, order_id: randomUUID(), order_number: 'CMD-261205-A1B2', reservation_id: randomUUID() };
            const bell = renderNotification('PAYMENT_NOT_COMPLETED', 'IN_APP', d, CTX);
            const sms = renderNotification('PAYMENT_NOT_COMPLETED', 'SMS', d, CTX);
            const link = bell.channel === 'IN_APP' ? bell.actionUrl : '';
            assert.ok(sms.channel === 'SMS' && sms.text.endsWith(`${CTX.appUrl}${link}`), `${target} : « ${sms.channel === 'SMS' ? sms.text : ''} » finit par ${link}`);
        }
    });

    test('5. alertes d’argent et plafonds de SMS : notification reportée la nuit, comme les autres alertes d’administration', () => {
        const cat = NOTIFICATION_CATALOG as unknown as Record<string, { nightPolicy: string; channels: readonly string[] }>;
        for (const type of ['ADMIN_WITHDRAWAL_REJECTED', 'ADMIN_FINANCE_DEBT', 'ADMIN_SMS_CAP_GLOBAL', 'ADMIN_SMS_CAP_NON_OTP', 'ADMIN_SMS_CAP_NEW_NUMBERS', 'ADMIN_EVENT_PUBLISHED']) {
            assert.ok(cat[type].channels.includes('PUSH'), `${type} : notification`);
            assert.equal(cat[type].nightPolicy, 'DEFER', `${type} : reportée la nuit`);
        }
    });
});

// ── Fusion du lot 12d (reprise, point 5) ────────────────────────────────────────────────────────────────────────────
describe('Lot 12d après la fusion — règles du lot appliquées à ORDER_COURIER_AT_DOOR et ORDER_ABSENCE_DECIDED_PRO', () => {
    type Tpl = { channels: readonly string[]; family: string; topic: string | null; nightPolicy: string; sample: Record<string, unknown> };
    const tpl = (type: string): Tpl => (NOTIFICATION_CATALOG as unknown as Record<string, Tpl>)[type];

    test('registre = catalogue : « devant chez vous » part la nuit, la décision après absence est reportée', async () => {
        const { data, error } = await service.from('notification_types').select('type, family, channels, night_policy')
            .in('type', ['ORDER_COURIER_AT_DOOR', 'ORDER_ABSENCE_DECIDED_PRO']);
        assert.ifError(error);
        const got = Object.fromEntries((data ?? []).map((r) => [String(r.type), r]));
        assert.equal(got.ORDER_COURIER_AT_DOOR?.night_policy, 'SEND');
        assert.equal(got.ORDER_ABSENCE_DECIDED_PRO?.night_policy, 'DEFER');
        for (const type of ['ORDER_COURIER_AT_DOOR', 'ORDER_ABSENCE_DECIDED_PRO']) {
            assert.equal(tpl(type).nightPolicy, got[type]?.night_policy, `${type} : nuit du catalogue`);
            assert.equal(tpl(type).family, 'ESSENTIAL', `${type} : essentiel, hors du budget des SMS facultatifs`);
            assert.deepEqual([...(got[type]?.channels as string[])].sort(), [...tpl(type).channels].sort(), `${type} : canaux`);
        }
    });

    test('à 02:00 : SMS et notification de « devant chez vous » partent ; notification de la décision reportée (NIGHT), email non reporté', async () => {
        const client = await newBuyer('avis2cv-12d');
        const day = dakarDay(3);
        const at = dakarAt(day, '02:00');
        const row = async (type: string, channel: 'SMS' | 'PUSH' | 'EMAIL'): Promise<OutboxRow> => {
            const t = tpl(type);
            const inserted = await insertOutboxRow({
                type, family: t.family as 'ESSENTIAL', topic: t.topic, channel, recipient_user_id: client.userId,
                ...(channel === 'SMS' ? { recipient_phone: client.phoneE164 } : {}),
                ...(channel === 'EMAIL' ? { recipient_email: `avis2cv-12d-${randomUUID().slice(0, 8)}@example.com` } : {}),
                template_data: t.sample, due_at: at.toISOString(), next_attempt_at: at.toISOString(),
            });
            await dispatchAt(at, { ids: [inserted.id] });
            return (await outboxRows({ ids: [inserted.id] }))[0];
        };
        const outcome = (r: OutboxRow): { outcome?: string; reason?: string } => (r.decision ?? {}) as { outcome?: string; reason?: string };
        for (const channel of ['SMS', 'PUSH'] as const) {
            const r = await row('ORDER_COURIER_AT_DOOR', channel);
            assert.notEqual(outcome(r).outcome, 'DEFER', `ORDER_COURIER_AT_DOOR ${channel} à 02:00 : ${describeRows([r])}`);
            assert.notEqual(r.reason, 'NIGHT', `ORDER_COURIER_AT_DOOR ${channel} jamais reporté la nuit`);
            assert.notEqual(r.reason, 'SMS_OPTIONAL_CAP', `ORDER_COURIER_AT_DOOR ${channel} hors du budget des SMS facultatifs`);
            assert.notEqual(r.status, 'PENDING', `ORDER_COURIER_AT_DOOR ${channel} traité à 02:00 : ${describeRows([r])}`);
        }
        const push = await row('ORDER_ABSENCE_DECIDED_PRO', 'PUSH');
        assert.equal(push.status, 'PENDING', `ORDER_ABSENCE_DECIDED_PRO PUSH : ${describeRows([push])}`);
        assert.equal(outcome(push).outcome, 'DEFER');
        assert.equal(outcome(push).reason, 'NIGHT');
        const email = await row('ORDER_ABSENCE_DECIDED_PRO', 'EMAIL');
        assert.notEqual(outcome(email).reason, 'NIGHT', `ORDER_ABSENCE_DECIDED_PRO EMAIL : la nuit ne vaut que pour le SMS et la notification : ${describeRows([email])}`);
        assert.notEqual(email.status, 'PENDING', `ORDER_ABSENCE_DECIDED_PRO EMAIL traité à 02:00 : ${describeRows([email])}`);
    });
});

// ── T6 après la fusion du 12d (reprise, point 4) ────────────────────────────────────────────────────────────────────
describe('T6 — lien du SMS d’invitation d’un livreur : /courier/invitations après la fusion du 12d', () => {
    const req = (p: string, method: string, token: string, body?: unknown): NextRequest => new NextRequest(`${BASE_URL}${p}`, {
        method, headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` }, body: body === undefined ? undefined : JSON.stringify(body),
    });
    const invitationsOf = async (token: string): Promise<{ id: string }[]> => {
        const res = await courierDayGet(req('/api/courier/orders', 'GET', token));
        const text = await res.text();
        assert.equal(res.status, 200, text);
        return ((JSON.parse(text) as { invitations?: { id: string }[] }).invitations ?? []);
    };

    test('SMS → /courier/invitations ; une invitation en attente : la page l’ouvre ; aucune : « Aucune invitation en attente. »', async () => {
        const t = NOTIFICATION_CATALOG.ORDER_COURIER_INVITED as unknown as { sample: Record<string, unknown> };
        const sms = renderNotification('ORDER_COURIER_INVITED', 'SMS', t.sample, CTX);
        assert.ok(sms.channel === 'SMS' && sms.text.endsWith(`${CTX.appUrl}/courier/invitations`), `lien du SMS : ${sms.channel === 'SMS' ? sms.text : ''}`);

        // Page (components/orders/courier/CourierInvitations.tsx) : une seule invitation → ouverte ; aucune → message simple
        const page = fs.readFileSync(path.join(process.cwd(), 'app', 'courier', 'invitations', 'page.tsx'), 'utf8');
        assert.match(page, /<CourierInvitations \/>/, 'la page du lien rend la liste des invitations');
        const view = fs.readFileSync(path.join(process.cwd(), 'components', 'orders', 'courier', 'CourierInvitations.tsx'), 'utf8');
        assert.match(view, /day\.invitations\.length === 1\)\s*\{\s*router\.replace\(COURIER_PATHS\.invitation\(day\.invitations\[0\]\.id\)\)/, 'une seule invitation : redirection vers elle');
        assert.match(view, /list\.length === 0 \?[\s\S]{0,200}title="Aucune invitation en attente\."/, 'aucune invitation : message simple');

        const restore = await openOrdersService();
        try {
            const partner = await newPartner('avis2cv-t6');
            const courier = await newBuyer('avis2cv-t6');
            assert.deepEqual(await invitationsOf(courier.accessToken), [], 'avant l’invitation : aucune (page : « Aucune invitation en attente. »)');
            const { data: inv, error } = await service.rpc('order_courier_invite', { p: { actor_id: partner.userId, phone: courier.phoneE164 } });
            assert.equal(error, null, error?.message);
            assert.equal((inv as { ok?: boolean }).ok, true, JSON.stringify(inv));
            const invId = String((inv as { invitation_id: string }).invitation_id);
            assert.deepEqual((await invitationsOf(courier.accessToken)).map((i) => i.id), [invId], 'une invitation en attente : la page redirige vers /courier/invitations/<id>');
            const ans = await invitationPost(req(`/api/courier/invitations/${invId}`, 'POST', courier.accessToken, { accept: false }), { params: Promise.resolve({ id: invId }) });
            assert.equal(ans.status, 200, await ans.text());
            assert.deepEqual(await invitationsOf(courier.accessToken), [], 'invitation répondue : plus aucune en attente (page : « Aucune invitation en attente. »)');
        } finally {
            await restore();
        }
    });
});

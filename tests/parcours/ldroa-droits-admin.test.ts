/**
 * Lot « Droits admin — A » — tests manquants n° 2 à 6 du rapport docs/audit/droits-admin-partenaires.md :
 *  2. PDF d'un billet : refusé à toute l'administration par la route du client ; par la sienne, droit et motif, ouverture
 *     journalisée avec l'auteur (C6) ; aucun geste du client n'est possible à sa place ;
 *  3. rôle Partenaire : ni donné ni retiré par la route des comptes, même par un super-administrateur (C4) ;
 *  4. suppression du compte d'un partenaire ou d'un contrôleur : refusée tant qu'une vente, un événement, de l'argent, un retrait
 *     ou une caisse est en cours ; motif et mot de passe exigés ; compte libre supprimé, décision journalisée (C7) ;
 *  5. décision sur un retrait bloqué : super-administrateur, mot de passe, et message au partenaire qui nomme l'administration et
 *     donne le motif (C3) ;
 *  6. réactiver : motif exigé et envoyé au partenaire ; publier et terminer : refusés à l'administration (I1).
 * Et les points sans test propre : remboursement d'un billet et export avec contacts annoncés au partenaire (Q3, Q9),
 * consultations au journal (M6), auteur réel du journal automatique (M8).
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { NOTIFICATION_CATALOG } from '../../lib/notifications/catalog';
import type { TemplateData } from '../../lib/notifications/catalog-types';
import { CashoutService } from '../../lib/payments/cashout.service';
import { inspect } from '../helpers/db';
import { REACTIVATION_REASON, REFUND_BODY, REFUND_REASON } from '../helpers/droits-admin';
import { assertFinanceInvariants } from '../helpers/finance-invariants';
import { AdminService } from '../../lib/admin/admin.service';
import { authed, createTimedEvent, newController, openShift } from './acces-helpers';
import { createDraftEvent, rpcCancel } from './cycle-helpers';
import { callRoute, show, type CallResult } from './f3d-helpers';
import { buyConfirmed, createPartnerEvent, newPartner, withSettings, type TestPartner } from './finance-helpers';
import { BASE_URL, confirmPassword, STRONG_PASSWORD } from './helpers';
import { emailsTo, flushNotifications, markEmailVerified, outboxRows, smsMark, smsTo, type TestAdmin } from './notif-helpers';
import { decideHall, newHall, openHallsService, reserveRpc as reserveHall } from './l10a-helpers';
import { newTable, openTablesService, reserveRpc as reserveTable } from './l11a-helpers';
import { newProduct, newShop, openOrdersService, orderBody, orderRpc } from './l12a-helpers';
import { fakePay, importModule, newBuyer, service, setFakeMode, type Buyer, type SaleEvent } from './paiement-helpers';
import { invoke, regisseurPin, routeHandler } from './pilotage-helpers';
import { newAdminWith } from './terrain-helpers';

type Row = Record<string, unknown>;

const PRICE = 5_000;
const DELETION_REASON = 'Fraude constatée sur le dossier (essai)';
const WITHDRAWAL_RULES = { 'finance.payout_hold_enabled': false, 'finance.withdrawal_min_amount': 1_000 } as const;

let superadmin: TestAdmin;
/** Mot de passe jamais ressaisi : les actions sensibles doivent le demander. */
let superadminSansMotDePasse: TestAdmin;
let support: TestAdmin;
let plain: TestAdmin;
let comptes: TestAdmin;
let evenements: TestAdmin;

before(async () => {
    setFakeMode('cashoutMode', 'success');
    superadmin = await newAdminWith([], { role: 'SUPERADMIN', label: 'ldroa-super' });
    superadminSansMotDePasse = await newAdminWith([], { role: 'SUPERADMIN', label: 'ldroa-super-nu' });
    support = await newAdminWith(['payments.read'], { label: 'ldroa-support' });
    plain = await newAdminWith([], { label: 'ldroa-rien' });
    comptes = await newAdminWith(['users.read', 'users.write'], { label: 'ldroa-comptes' });
    evenements = await newAdminWith(['events.read', 'events.write'], { label: 'ldroa-evenements' });
    await confirmPassword(superadmin, STRONG_PASSWORD);
    await confirmPassword(comptes, STRONG_PASSWORD);
});

after(async () => {
    setFakeMode('cashoutMode', 'success');
    await assertFinanceInvariants('ldroa-droits-admin');
});

/** Appel d'une route « admin/tickets/[id]/pdf » avec un identifiant ; le corps binaire n'est lu que par son début. */
async function hit(route: string, method: string, user: Buyer, id: string, body?: unknown): Promise<CallResult & { head: string }> {
    const { NextRequest } = await import('next/server');
    const mod = (await importModule(`../../app/api/${route}/route`)) as Record<string, (req: unknown, ctx: unknown) => Promise<Response>>;
    const req = new NextRequest(`${BASE_URL}/api/${route.replace(/\[[^\]]+\]/, id)}`, {
        method, headers: { authorization: `Bearer ${user.accessToken}`, 'content-type': 'application/json' },
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
    const res = await mod[method](req, { params: Promise.resolve({ id }) });
    const text = Buffer.from(await res.arrayBuffer()).toString('latin1');
    let parsed: Row = {};
    if (text.startsWith('{')) parsed = JSON.parse(Buffer.from(text, 'latin1').toString('utf8')) as Row;
    return { status: res.status, body: parsed, head: text.slice(0, 5) };
}

async function audits(action: string, objectId: string): Promise<Array<{ user_id: unknown; reason: unknown }>> {
    const { data, error } = await service.from('audit_logs').select('user_id, metadata').eq('action', action).eq('object_id', objectId);
    assert.equal(error, null, `journal ${action} : ${error?.message}`);
    return (data ?? []).map((l) => ({ user_id: l.user_id, reason: ((l.metadata ?? {}) as Row).reason }));
}

async function rolesOf(userId: string): Promise<string[]> {
    const { data, error } = await service.from('user_roles').select('role').eq('user_id', userId);
    assert.equal(error, null, error?.message);
    return (data ?? []).map((r) => String(r.role)).sort();
}

async function eventStatus(eventId: string): Promise<string> {
    const { data, error } = await service.from('events').select('status').eq('id', eventId).single();
    assert.equal(error, null, error?.message);
    return String(data?.status);
}

const saleEvent = (p: TestPartner, label: string): Promise<SaleEvent> =>
    createPartnerEvent(p.partnerId, label, [{ name: 'Standard', price: PRICE, total: 10 }]);

describe('0. script de vérification du lot', () => {
    test('03-verification.sql sur la base migrée : 43 points, tous OK', async () => {
        const sql = fs.readFileSync(path.join(process.cwd(), 'supabase/hotfix/2026-12-22-droits-admin-a/03-verification.sql'), 'utf8');
        const res = await inspect((c) => c.query(sql));
        const out = (Array.isArray(res) ? res[res.length - 1].rows : res.rows) as Array<{ point: string; statut: string; detail: string }>;
        assert.equal(out.length, 43, 'nombre de points annoncé au rapport');
        // 5. (M4) compte les données : une autre suite peut avoir écrit un ancien droit à la main
        assert.deepEqual(out.filter((r) => r.statut !== 'OK' && !r.point.startsWith('5.')).map((r) => `${r.point} (${r.detail})`), []);
    });
});

describe('2. PDF d’un billet et gestes du client (C6)', () => {
    let owner: Buyer;
    let ticketId = '';

    before(async () => {
        const partner = await newPartner('ldroa-pdf');
        owner = await newBuyer('ldroa-pdf-client');
        const bought = await buyConfirmed(owner, await saleEvent(partner, 'ldroa pdf'), [['Standard', 1]]);
        ticketId = String((bought.tickets[0] as Row).id);
    });

    test('route du client : le titulaire reçoit son PDF ; ADMIN avec ou sans droit et SUPERADMIN sont refusés, sans document', async () => {
        const mine = await hit('tickets/[id]/pdf', 'GET', owner, ticketId);
        assert.deepEqual([mine.status, mine.head], [200, '%PDF-']);
        for (const [who, user] of [['ADMIN sans droit', plain], ['ADMIN payments.read', support], ['SUPERADMIN', superadmin]] as const) {
            const r = await hit('tickets/[id]/pdf', 'GET', user, ticketId);
            assert.ok(r.status === 403 || r.status === 404, `${who} : ${show(r)}`);
            assert.notEqual(r.head, '%PDF-', `${who} : aucun document`);
        }
    });

    test('route d’administration : droit puis motif obligatoires ; l’ouverture est au journal avec l’auteur et le motif', async () => {
        const denied = await hit('admin/tickets/[id]/pdf', 'POST', plain, ticketId, { reason: 'Client sans réseau à la porte' });
        assert.equal(denied.status, 403, show(denied));
        for (const body of [{}, { reason: '  ' }, { reason: 'ab' }]) {
            const mute = await hit('admin/tickets/[id]/pdf', 'POST', support, ticketId, body);
            assert.deepEqual([mute.status, mute.body.code], [400, 'REASON_REQUIRED'], show(mute));
        }
        assert.deepEqual(await audits('CLIENT_DOCUMENT_OPENED', ticketId), [], 'refus : rien au journal');
        const ok = await hit('admin/tickets/[id]/pdf', 'POST', support, ticketId, { reason: 'Client sans réseau à la porte' });
        assert.deepEqual([ok.status, ok.head], [200, '%PDF-'], show(ok));
        assert.deepEqual(await audits('CLIENT_DOCUMENT_OPENED', ticketId), [{ user_id: support.userId, reason: 'Client sans réseau à la porte' }]);
    });

    test('billet inconnu : 404, rien au journal', async () => {
        const id = randomUUID();
        const r = await hit('admin/tickets/[id]/pdf', 'POST', support, id, { reason: 'Billet introuvable au support' });
        assert.equal(r.status, 404, show(r));
        assert.deepEqual(await audits('CLIENT_DOCUMENT_OPENED', id), []);
    });

    test('le remboursement du client n’est pas un raccourci : la route du porteur ignore l’administration, billet inchangé', async () => {
        for (const user of [support, superadmin]) {
            const r = await hit('tickets/[id]/refund', 'POST', user, ticketId, { confirm: true });
            assert.equal(r.status, 404, show(r));
        }
        const { data } = await service.from('tickets').select('status, user_id').eq('id', ticketId).single();
        assert.deepEqual([data?.status, data?.user_id], ['VALIDE', owner.userId]);
    });
});

describe('3. rôle Partenaire hors de la route des comptes (C4)', () => {
    test('ADMIN users.write et SUPERADMIN : ni retrait ni attribution, rôles inchangés', async () => {
        const partner = await newPartner('ldroa-role');
        const client = await newBuyer('ldroa-role-client');
        const roles = await rolesOf(partner.userId);
        assert.ok(roles.includes('PARTENAIRE'), 'précondition');
        for (const [who, user] of [['ADMIN', comptes], ['SUPERADMIN', superadmin]] as const) {
            const removed = await callRoute('../../app/api/admin/users/route', 'PATCH', '/api/admin/users', user.accessToken, { userId: partner.userId, roles: ['CLIENT'] });
            assert.deepEqual([removed.status, removed.body.code], [409, 'PARTNER_ROLE_FOLLOWS_SHEET'], `retrait par un ${who} : ${show(removed)}`);
            assert.deepEqual(await rolesOf(partner.userId), roles, `${who} : rôles du partenaire inchangés`);
            const given = await callRoute('../../app/api/admin/users/route', 'PATCH', '/api/admin/users', user.accessToken, { userId: client.userId, roles: ['CLIENT', 'PARTENAIRE'] });
            assert.deepEqual([given.status, given.body.code], [409, 'PARTNER_ROLE_FOLLOWS_SHEET'], `attribution par un ${who} : ${show(given)}`);
            assert.ok(!(await rolesOf(client.userId)).includes('PARTENAIRE'), `${who} : rôle non donné`);
        }
    });

    test('en base aussi : user_roles_set refuse le retrait, quel que soit l’auteur', async () => {
        const partner = await newPartner('ldroa-role-base');
        for (const actor of [comptes, superadmin]) {
            const { data, error } = await service.rpc('user_roles_set', { p: { user_id: partner.userId, actor_id: actor.userId, roles: ['CLIENT'] } });
            assert.equal(error, null, error?.message);
            assert.deepEqual([(data as Row).ok, (data as Row).code], [false, 'PARTNER_ROLE_FOLLOWS_SHEET'], JSON.stringify(data));
        }
        assert.ok((await rolesOf(partner.userId)).includes('PARTENAIRE'));
    });
});

describe('4. suppression du compte d’un partenaire ou d’un contrôleur (C7)', () => {
    const remove = (by: TestAdmin, userId: string, reason?: string): Promise<CallResult> =>
        hit('admin/users/[id]/anonymize', 'POST', by, userId, reason === undefined ? {} : { reason });

    async function assertKept(userId: string, label: string): Promise<void> {
        const { data, error } = await service.from('users').select('status, first_name').eq('id', userId).single();
        assert.equal(error, null, error?.message);
        assert.deepEqual([data?.status, data?.first_name], ['ACTIF', 'Moussa'], `${label} : compte intact`);
        assert.deepEqual(await audits('PRO_ACCOUNT_DELETION_AUTHORIZED', userId), [], `${label} : aucune autorisation journalisée`);
    }
    const blockersOf = async (userId: string): Promise<string[]> => {
        const { data, error } = await service.rpc('admin_account_deletion_check', {
            p: { actor_id: superadmin.userId, user_id: userId, session_id: sessionOf(superadmin), reason: DELETION_REASON },
        });
        assert.equal(error, null, error?.message);
        assert.equal((data as Row).code, 'ACCOUNT_NOT_FREE', JSON.stringify(data));
        return ((data as { blockers: Array<{ code: string }> }).blockers).map((b) => b.code);
    };
    const sessionOf = (u: Buyer): string =>
        String((JSON.parse(Buffer.from(u.accessToken.split('.')[1], 'base64url').toString('utf8')) as Row).session_id);

    test('événement à venir et ventes : refus 409, par les deux routes, compte intact', async () => {
        const partner = await newPartner('ldroa-del-vente');
        await buyConfirmed(await newBuyer('ldroa-del-client'), await saleEvent(partner, 'ldroa suppression'), [['Standard', 2]]);
        const r = await remove(superadmin, partner.userId, DELETION_REASON);
        assert.deepEqual([r.status, r.body.code], [409, 'ACCOUNT_NOT_FREE'], show(r));
        assert.match(String(r.body.error), /événement à venir/i, 'le refus dit ce qui est en cours');
        const direct = await callRoute('../../app/api/admin/users/route', 'DELETE', `/api/admin/users?userId=${partner.userId}`, superadmin.accessToken, { reason: DELETION_REASON });
        assert.deepEqual([direct.status, direct.body.code], [409, 'ACCOUNT_NOT_FREE'], show(direct));
        const codes = await blockersOf(partner.userId);
        assert.ok(codes.includes('UPCOMING_ORGANIZED_EVENT'), codes.join(', '));
        assert.ok(codes.includes('PENDING_BALANCE') || codes.includes('WITHDRAWABLE_BALANCE'), `argent des ventes : ${codes.join(', ')}`);
        await assertKept(partner.userId, 'ventes');
    });

    test('retrait en cours : refus 409 WITHDRAWAL_IN_PROGRESS', async () => {
        const w = await blockedWithdrawal('suppression');
        assert.ok((await blockersOf(w.partner.userId)).includes('WITHDRAWAL_IN_PROGRESS'));
        const r = await remove(superadmin, w.partner.userId, DELETION_REASON);
        assert.deepEqual([r.status, r.body.code], [409, 'ACCOUNT_NOT_FREE'], show(r));
        await assertKept(w.partner.userId, 'retrait');
        // Rien n'est laissé à envoyer qu'une autre suite reprendrait
        await CashoutService.send(w.cashoutId);
    });

    test('compte libre : ADMIN refusé, motif puis mot de passe exigés, enfin supprimé et journalisé avec le motif', async () => {
        const partner = await newPartner('ldroa-del-libre');
        const byAdmin = await remove(comptes, partner.userId, DELETION_REASON);
        assert.equal(byAdmin.status, 403, `ADMIN users.write : ${show(byAdmin)}`);
        const mute = await remove(superadmin, partner.userId);
        assert.deepEqual([mute.status, mute.body.code], [400, 'REASON_REQUIRED'], show(mute));
        const noPassword = await remove(superadminSansMotDePasse, partner.userId, DELETION_REASON);
        assert.deepEqual([noPassword.status, noPassword.body.code], [403, 'PASSWORD_CONFIRMATION_REQUIRED'], show(noPassword));
        await assertKept(partner.userId, 'refus');
        const ok = await remove(superadmin, partner.userId, DELETION_REASON);
        assert.equal(ok.status, 200, show(ok));
        assert.deepEqual(await audits('PRO_ACCOUNT_DELETION_AUTHORIZED', partner.userId), [{ user_id: superadmin.userId, reason: DELETION_REASON }]);
        const { data } = await service.from('users').select('first_name').eq('id', partner.userId).maybeSingle();
        assert.notEqual(data?.first_name, 'Moussa', 'identité effacée');
    });

    test('contrôleur : motif et mot de passe exigés aussi d’un ADMIN users.write', async () => {
        const controller = await newBuyer('ldroa-del-controleur', { firstName: 'Moussa', lastName: 'Controle' });
        const { error } = await service.from('user_roles').upsert([{ user_id: controller.userId, role: 'CONTROLEUR' }], { onConflict: 'user_id,role' });
        assert.equal(error, null, error?.message);
        const mute = await remove(comptes, controller.userId);
        assert.deepEqual([mute.status, mute.body.code], [400, 'REASON_REQUIRED'], show(mute));
        const noPassword = await remove(superadminSansMotDePasse, controller.userId, DELETION_REASON);
        assert.deepEqual([noPassword.status, noPassword.body.code], [403, 'PASSWORD_CONFIRMATION_REQUIRED'], show(noPassword));
        await assertKept(controller.userId, 'contrôleur');
        const ok = await remove(comptes, controller.userId, DELETION_REASON);
        assert.equal(ok.status, 200, show(ok));
        assert.deepEqual(await audits('PRO_ACCOUNT_DELETION_AUTHORIZED', controller.userId), [{ user_id: comptes.userId, reason: DELETION_REASON }]);
        assert.deepEqual(await audits('PARTNER_CLOSED_WITH_ACCOUNT', controller.userId), [], 'aucune fiche partenaire : rien à fermer');
    });

    // Contre-vérification (I-1) : après la suppression, plus rien ne se vend, par l'administration comme par le titulaire
    for (const who of ['administration', 'titulaire'] as const) {
        test(`supprimé par ${who === 'titulaire' ? 'le titulaire' : 'l’administration'} : fiche SUSPENDU, salle, table et commande refusées`, async () => {
            const restore = [await openHallsService(), await openTablesService(), await openOrdersService()];
            try {
                const partner = await newPartner(`ldroa-ferme-${who}`);
                // Adresse vérifiée : l'e-mail pourrait partir, comme le SMS (sinon ce canal ne prouverait rien)
                const email = `ldroa-ferme-${randomUUID().slice(0, 8)}@exemple-reel.sn`;
                const { error: emailErr } = await service.from('users').update({ email }).eq('id', partner.userId);
                assert.equal(emailErr, null, emailErr?.message);
                await markEmailVerified(partner.userId);
                const hall = await newHall(partner);
                const refused = await newHall(partner, { validate: false });
                assert.equal((await decideHall(refused, 'REFUSER', 'Photos manquantes.')).ok, true);
                const venue = await newShop(partner);
                await newTable(partner, venue, 4);
                const product = await newProduct(partner, venue, { price: 3_000 });
                const client = await newBuyer(`ldroa-ferme-${who}`);
                const catalog = async (): Promise<unknown[]> => {
                    const read = async (table: string, cols: string, id: string): Promise<Row> => {
                        const { data, error } = await service.from(table).select(cols).eq('id', id).single();
                        assert.equal(error, null, error?.message);
                        return data as unknown as Row;
                    };
                    const v = await read('venues', 'is_active, orders_open', venue);
                    return [(await read('partners', 'status', partner.partnerId)).status, (await read('halls', 'is_active', hall)).is_active,
                        v.is_active, v.orders_open, (await read('products', 'status', product)).status];
                };
                assert.deepEqual(await catalog(), ['VALIDE', true, true, true, 'DISPONIBLE'], 'précondition : boutique ouverte');

                const mark = smsMark(partner.phoneE164);
                if (who === 'titulaire') await AdminService.anonymizeUser(partner.userId, { id: partner.userId, role: 'PARTENAIRE' }, { selfService: true });
                else {
                    const r = await remove(superadmin, partner.userId, DELETION_REASON);
                    assert.equal(r.status, 200, show(r));
                }

                assert.deepEqual(await catalog(), ['SUSPENDU', false, false, false, 'INDISPONIBLE'], 'plus rien en vente');
                const { data: kept } = await service.from('halls').select('validation_status').eq('id', refused).single();
                assert.equal(kept?.validation_status, 'REFUSEE', 'une salle refusée ne revient pas en file de validation');
                for (const [what, r] of [
                    ['salle', await reserveHall(client, hall)], ['table', await reserveTable(client, venue)],
                    ['commande', await orderRpc(client, orderBody(venue, [{ productId: product, quantity: 1 }]))],
                ] as Array<[string, Row]>) assert.equal(r.ok, false, `${what} acceptée après la suppression : ${JSON.stringify(r)}`);
                assert.deepEqual((await audits('PARTNER_CLOSED_WITH_ACCOUNT', partner.partnerId)).map((l) => l.user_id), [who === 'titulaire' ? partner.userId : superadmin.userId]);
                // Aucun avis de suspension ne part : ni remis, ni même essayé, après un vrai passage de l'envoyeur sur ces lignes
                const queued = await outboxRows({ type: 'PARTNER_SUSPENDED', userId: partner.userId });
                assert.deepEqual(queued.map((l) => l.channel).sort(), ['EMAIL', 'IN_APP', 'PUSH', 'SMS'], 'les quatre canaux de l’avis sont contrôlés');
                await flushNotifications({ ids: queued.map((l) => l.id) });
                for (const l of await outboxRows({ type: 'PARTNER_SUSPENDED', userId: partner.userId })) {
                    assert.ok(['CANCELLED', 'SKIPPED'].includes(l.status), `${l.channel} : ${l.status} (${l.reason})`);
                    assert.deepEqual([l.attempts, l.sent_at, l.provider_message_id, l.notification_id], [0, null, null, null], `${l.channel} : aucun essai, aucun envoi`);
                }
                const sms = smsTo(partner.phoneE164, mark).map((m) => m.message);
                const mails = emailsTo(email).map((m) => m.subject);
                const { data: bell, error: bellErr } = await service.from('notifications').select('title, content').eq('user_id', partner.userId);
                assert.equal(bellErr, null, bellErr?.message);
                assert.deepEqual([...sms, ...mails, ...(bell ?? []).map((n) => `${n.title} ${n.content}`)].filter((t) => /suspendu/i.test(t)), [], 'aucun avis de suspension reçu');
                // Témoin : le même numéro et la même adresse reçoivent bien l'avis de suppression (le titulaire, lui, n'en a pas)
                const deleted = [sms, mails].map((l) => l.filter((t) => /supprim/i.test(t)).length);
                assert.deepEqual(deleted, who === 'titulaire' ? [0, 0] : [1, 1], JSON.stringify({ sms, mails }));
            } finally {
                for (const back of restore) await back();
            }
        });
    }

    test('fermer la fiche d’un autre : refusé à un ADMIN, fiche intacte', async () => {
        const partner = await newPartner('ldroa-ferme-refus');
        const { data, error } = await service.rpc('account_partner_close', { p: { user_id: partner.userId, actor_id: comptes.userId } });
        assert.equal(error, null, error?.message);
        assert.equal((data as Row).code, 'FORBIDDEN', JSON.stringify(data));
        const { data: row } = await service.from('partners').select('status').eq('id', partner.partnerId).single();
        assert.equal(row?.status, 'VALIDE');
    });

    test('un brouillon ne bloque pas ; des espèces encore à rendre bloquent (mineurs 5 et 6)', async () => {
        const partner = await newPartner('ldroa-del-especes');
        await createDraftEvent({ partnerId: partner.partnerId, userId: partner.userId }, 'ldroa brouillon', [{ name: 'Standard', price: PRICE, total: 10 }], { startsInHours: 240 });
        const ev = await createTimedEvent(partner.partnerId, 'ldroa espèces', [{ name: 'Standard', price: PRICE, total: 10 }]);
        const seller = await newController(partner, ev.eventId, { canAcceptCash: true, label: 'ldroa-especes' });
        const pin = await regisseurPin(partner, ev.eventId, { confirm: true });
        assert.equal(pin.status, 200, JSON.stringify(pin.body));
        const shift = await openShift(seller, ev.eventId, 0, String(pin.body.pin));
        assert.equal(shift.status, 200, JSON.stringify(shift.body));
        const counter = await routeHandler('../../app/api/controller/counter-sale/route', 'POST', 'POST /api/controller/counter-sale');
        const sale = await invoke(counter, authed('/api/controller/counter-sale', 'POST', seller,
            { eventId: ev.eventId, items: [{ categoryId: ev.categories.Standard.id, quantity: 1 }] }, { 'idempotency-key': randomUUID() }));
        assert.equal(sale.status, 200, JSON.stringify(sale.body));
        const { data: title } = await service.from('events').select('title').eq('id', ev.eventId).single();
        const cancelled = await rpcCancel(ev.eventId, partner.userId, {
            publicNotice: 'Événement annulé : les espèces sont rendues au guichet.', internalReason: 'Essai du lot Droits admin A', confirmTitle: String(title?.title),
        });
        assert.equal(cancelled.data?.ok, true, JSON.stringify(cancelled));

        const codes = await blockersOf(partner.userId);
        assert.ok(codes.includes('CASH_REFUND_DUE'), codes.join(', '));
        assert.ok(!codes.includes('UPCOMING_ORGANIZED_EVENT'), `le brouillon et l’événement annulé ne bloquent pas : ${codes.join(', ')}`);
    });
});

/** Partenaire neuf, 10 000 F disponibles, retrait bloqué par un solde du prestataire à zéro. */
async function blockedWithdrawal(label: string): Promise<{ partner: TestPartner; cashoutId: string; withdrawalId: string }> {
    const partner = await newPartner(`ldroa-ret-${label}`);
    const ev = await saleEvent(partner, `ldroa retrait ${label}`);
    await withSettings({ 'finance.payout_hold_enabled': false }, async () => buyConfirmed(await newBuyer(`ldroa-ret-${label}`), ev, [['Standard', 2]]));
    const out = await withSettings(WITHDRAWAL_RULES, async () => {
        const { data, error } = await service.rpc('withdrawal_request', {
            p: { user_id: partner.userId, account_kind: 'ORGANISATEUR', gross_amount: 10_000, method: 'MOBILE_MONEY', operator: 'WAVE', phone_number: partner.phone9, client_key: randomUUID() },
        });
        assert.equal(error, null, `withdrawal_request : ${error?.message}`);
        return (data ?? {}) as Row;
    });
    assert.equal(out.ok, true, `retrait refusé : ${JSON.stringify(out)}`);
    const balance = fakePay().balance;
    fakePay().balance = 0;
    try {
        assert.equal((await CashoutService.send(String(out.cashout_id))).skipped, 'SOLDE_INSUFFISANT', 'précondition : retrait bloqué');
    } finally {
        fakePay().balance = balance;
    }
    return { partner, cashoutId: String(out.cashout_id), withdrawalId: String(out.withdrawal_id) };
}

describe('5. décision sur un retrait bloqué : le partenaire sait qui a agi et pourquoi (C3)', () => {
    test('renvoyer : ADMIN refunds.manage refusé, mot de passe exigé, puis message « L’administration… », motif et contestation', async () => {
        const w = await blockedWithdrawal('renvoi');
        const reason = 'Solde du prestataire rétabli (essai)';
        const refunds = await newAdminWith(['refunds.manage'], { label: 'ldroa-remboursements' });
        await confirmPassword(refunds, STRONG_PASSWORD);
        const byAdmin = await hit('admin/cashouts/[id]/resend', 'POST', refunds, w.cashoutId, { reason });
        assert.deepEqual([byAdmin.status, byAdmin.body.code], [403, 'SUPERADMIN_ONLY'], show(byAdmin));
        const noPassword = await hit('admin/cashouts/[id]/resend', 'POST', superadminSansMotDePasse, w.cashoutId, { reason });
        assert.deepEqual([noPassword.status, noPassword.body.code], [403, 'PASSWORD_CONFIRMATION_REQUIRED'], show(noPassword));
        const notices = async () => (await outboxRows({ type: 'WITHDRAWAL_DECIDED_BY_ADMIN', userId: w.partner.userId }));
        assert.deepEqual(await notices(), [], 'refus : aucun message au partenaire');

        const ok = await hit('admin/cashouts/[id]/resend', 'POST', superadmin, w.cashoutId, { reason });
        assert.equal(ok.status, 200, show(ok));
        const rows = await notices();
        assert.deepEqual(rows.map((r) => r.channel).sort(), ['EMAIL', 'IN_APP', 'PUSH'], JSON.stringify(rows.map((r) => r.idempotency_key)));
        for (const r of rows) {
            assert.equal(r.template_data.reason, reason, `${r.channel} : motif`);
            const text = NOTIFICATION_CATALOG.WITHDRAWAL_DECIDED_BY_ADMIN.inApp!(r.template_data as unknown as TemplateData['WITHDRAWAL_DECIDED_BY_ADMIN']).content;
            assert.match(text, /^L'administration a relancé le versement de votre retrait/, 'l’administration est nommée');
            assert.ok(text.includes(`Motif : ${reason}`), text);
            assert.match(text, /joignez le support/, 'contestation possible');
        }
        assert.ok((await audits('CASHOUT_RESENT', w.cashoutId)).some((a) => a.user_id === superadmin.userId && a.reason === reason), 'auteur et motif au journal');
    });
});

describe('6. événement : réactiver avec un motif, ni publier ni terminer (I1)', () => {
    const transition = (by: TestAdmin, eventId: string, body: Row): Promise<CallResult> => hit('admin/events/[id]/transition', 'POST', by, eventId, body);

    test('réactiver : sans motif 400 et événement suspendu ; avec motif 200, envoyé au partenaire', async () => {
        const partner = await newPartner('ldroa-reactiver');
        const ev = await saleEvent(partner, 'ldroa reactiver');
        const suspended = await transition(evenements, ev.eventId, { to: 'SUSPENDU', reason: 'Vérification demandée (essai)' });
        assert.equal(suspended.status, 200, show(suspended));
        for (const by of [evenements, superadmin]) {
            for (const body of [{ to: 'PUBLIE' }, { to: 'PUBLIE', reason: '  ' }]) {
                const mute = await transition(by, ev.eventId, body);
                assert.deepEqual([mute.status, mute.body.code], [400, 'REASON_REQUIRED'], show(mute));
            }
        }
        assert.equal(await eventStatus(ev.eventId), 'SUSPENDU');
        const ok = await transition(evenements, ev.eventId, { to: 'PUBLIE', reason: REACTIVATION_REASON });
        assert.equal(ok.status, 200, show(ok));
        assert.equal(await eventStatus(ev.eventId), 'PUBLIE');
        const rows = (await outboxRows({ userId: partner.userId, eventId: ev.eventId })).filter((r) => r.template_data.reason === REACTIVATION_REASON);
        assert.ok(rows.length > 0, 'le motif de la réactivation part au partenaire');
    });

    test('publier un événement validé, terminer un événement publié : 403 ADMIN_CANNOT_PILOT, en base TRANSITION_NOT_ALLOWED', async () => {
        const partner = await newPartner('ldroa-piloter');
        const ev = await saleEvent(partner, 'ldroa piloter');
        for (const by of [evenements, superadmin]) {
            const end = await transition(by, ev.eventId, { to: 'TERMINE' });
            assert.deepEqual([end.status, end.body.code], [403, 'ADMIN_CANNOT_PILOT'], show(end));
            const { data, error } = await service.rpc('event_transition', { p: { event_id: ev.eventId, actor_id: by.userId, to_status: 'TERMINE' } });
            assert.equal(error, null, error?.message);
            assert.deepEqual([(data as Row).ok, (data as Row).code], [false, 'TRANSITION_NOT_ALLOWED'], JSON.stringify(data));
        }
        assert.equal(await eventStatus(ev.eventId), 'PUBLIE');
    });
});

describe('contre-vérification : porteur qui est aussi administrateur (mineur 1), commande (mineurs 2 et 3)', () => {
    test('administrateur porteur : la demande après report suit la règle du porteur, toute autre raison celle de l’administration', async () => {
        const partner = await newPartner('ldroa-porteur');
        const ev = await saleEvent(partner, 'ldroa porteur admin');
        const both = await newAdminWith(['refunds.manage'], { label: 'ldroa-porteur-admin' });
        const { tickets } = await buyConfirmed(both, ev, [['Standard', 1]]);
        const request = async (reason: string): Promise<Row> => {
            const { data, error } = await service.rpc('ticket_refund_request', { p_ticket_id: tickets[0].id, p_actor: both.userId, p_reason: reason });
            assert.equal(error, null, error?.message);
            return data as Row;
        };
        // Remboursement accepté après un vrai report : tests/parcours/lot9bis-report.test.ts
        assert.equal((await request('Report de l’événement')).code, 'POSTPONEMENT_REFUND_CLOSED', 'règle du porteur : pas de report, pas de remboursement');
        assert.equal((await request('Parce que je le veux')).code, 'REFUND_MOTIVE_REQUIRED', 'règle de l’administration pour toute autre raison');
    });

    test('order_cancel : events.write ne suffit plus, même sans paiement ; order_admin_cancel : la faute est toujours dite', async () => {
        const restore = await openOrdersService();
        try {
            const partner = await newPartner('ldroa-commande');
            const venue = await newShop(partner);
            const product = await newProduct(partner, venue, { price: 3_000 });
            const placed = await orderRpc(await newBuyer('ldroa-commande'), orderBody(venue, [{ productId: product, quantity: 1 }]));
            assert.equal(placed.ok, true, JSON.stringify(placed));
            const p = { order_id: placed.order_id, reason: 'Commande signalée par erreur' };
            const byEvents = await service.rpc('order_cancel', { p: { ...p, actor_id: evenements.userId, origin: 'EVENT_VILLAGE' } });
            assert.equal((byEvents.data as Row | null)?.code, 'FORBIDDEN', JSON.stringify(byEvents));
            const mute = await service.rpc('order_admin_cancel', { p: { ...p, actor_id: superadmin.userId } });
            assert.equal((mute.data as Row | null)?.code, 'FAULT_REQUIRED', JSON.stringify(mute));
            const ok = await service.rpc('order_admin_cancel', { p: { ...p, actor_id: superadmin.userId, partner_fault: false } });
            assert.equal((ok.data as Row | null)?.ok, true, JSON.stringify(ok));
        } finally {
            await restore();
        }
    });
});

describe('Q3, Q9 — le partenaire apprend ce que l’administration a fait chez lui', () => {
    test('billet remboursé par l’administration : raison hors liste refusée ; avis avec la raison choisie et le commentaire', async () => {
        const partner = await newPartner('ldroa-remb');
        const ev = await saleEvent(partner, 'ldroa remboursement');
        const bought = await buyConfirmed(await newBuyer('ldroa-remb-client'), ev, [['Standard', 1]]);
        const ticketId = String((bought.tickets[0] as Row).id);
        const refunds = await newAdminWith(['refunds.manage'], { label: 'ldroa-remb-admin' });
        const free = await hit('admin/tickets/[id]/refund', 'POST', refunds, ticketId, { reason: 'Parce que' });
        assert.equal(free.status, 400, show(free));
        const { data: kept } = await service.from('tickets').select('status').eq('id', ticketId).single();
        assert.equal(kept?.status, 'VALIDE', 'refus : billet inchangé');
        const ok = await hit('admin/tickets/[id]/refund', 'POST', refunds, ticketId, REFUND_BODY);
        assert.equal(ok.status, 200, show(ok));
        const rows = await outboxRows({ type: 'TICKET_REFUNDED_BY_ADMIN', userId: partner.userId, eventId: ev.eventId });
        assert.deepEqual(rows.map((r) => r.channel).sort(), ['EMAIL', 'IN_APP', 'PUSH'], JSON.stringify(rows.map((r) => r.idempotency_key)));
        assert.ok(rows.every((r) => r.template_data.reason === REFUND_REASON), JSON.stringify(rows[0]?.template_data));
    });

    test('participants exportés avec leurs contacts : SUPERADMIN seul, partenaire prévenu ; sans contacts, aucun avis ; les deux au journal', async () => {
        const partner = await newPartner('ldroa-export');
        const ev = await saleEvent(partner, 'ldroa export');
        await buyConfirmed(await newBuyer('ldroa-export-client'), ev, [['Standard', 1]]);
        const reader = await newAdminWith(['events.read', 'partners.read'], { label: 'ldroa-export-admin' });
        const exportBy = (by: TestAdmin, body: Row) => hit('partner/events/[id]/participants-export', 'POST', by, ev.eventId, body);
        const notices = async () => (await outboxRows({ type: 'PARTICIPANTS_EXPORTED_BY_ADMIN', userId: partner.userId, eventId: ev.eventId }));
        const denied = await exportBy(reader, { includeContacts: true, purpose: 'URGENT_EVENT_INFO' });
        assert.deepEqual([denied.status, denied.body.code], [403, 'SUPERADMIN_ONLY'], show(denied));
        assert.equal((await exportBy(reader, { includeContacts: false })).status, 200, 'sans contacts : permis avec events.read');
        assert.deepEqual(await notices(), [], 'aucun contact sorti : aucun avis');
        assert.equal((await exportBy(superadmin, { includeContacts: true, purpose: 'URGENT_EVENT_INFO' })).status, 200);
        const rows = await notices();
        assert.deepEqual(rows.map((r) => r.channel).sort(), ['EMAIL', 'IN_APP', 'PUSH']);
        assert.ok(rows.every((r) => r.template_data.purpose === 'URGENT_EVENT_INFO'));
        // Décision de Fallou du 23/12 : tout export de l'administration est au journal ; celui du partenaire chez lui n'y est pas
        assert.equal((await exportBy(partner as unknown as TestAdmin, { includeContacts: false })).status, 200);
        const { data: logs, error } = await service.from('audit_logs').select('user_id, user_role, metadata').eq('action', 'PARTICIPANTS_EXPORTED').eq('object_id', ev.eventId);
        assert.equal(error, null, error?.message);
        const lines = (logs ?? []).map((l) => {
            const m = l.metadata as Row;
            return [l.user_id, l.user_role, m.include_contacts, m.purpose ?? null, m.row_count];
        });
        assert.equal(lines.length, 2, JSON.stringify(lines));
        assert.deepEqual(lines.find((l) => l[0] === reader.userId), [reader.userId, 'ADMIN', false, null, 1]);
        assert.deepEqual(lines.find((l) => l[0] === superadmin.userId), [superadmin.userId, 'SUPERADMIN', true, 'URGENT_EVENT_INFO', 1]);
    });
});

describe('M6 — les listes de personnes vues par l’administration sont au journal', () => {
    async function viewed(by: Buyer, eventId: string): Promise<string[]> {
        const { data, error } = await service.from('audit_logs').select('metadata').eq('action', 'PARTNER_DATA_VIEWED').eq('user_id', by.userId).eq('object_id', eventId);
        assert.equal(error, null, error?.message);
        return (data ?? []).map((l) => String(((l.metadata ?? {}) as Row).kind)).sort();
    }

    test('invités, équipe et absents : une ligne par liste, une seule en 10 minutes ; rien pour le partenaire chez lui', async () => {
        const partner = await newPartner('ldroa-vues');
        const ev = await saleEvent(partner, 'ldroa consultations');
        const lists: Array<[route: string, query: string]> = [['partner/events/[id]/invitations', ''], ['partner/events/[id]/pilotage/closing', ''], ['partner/team', `?eventId=${ev.eventId}`]];
        const readAll = async (by: Buyer): Promise<void> => {
            for (const [route, query] of lists) {
                const r = await callRoute(`../../app/api/${route}/route`, 'GET', `/api/${route.replace('[id]', ev.eventId)}${query}`, by.accessToken, undefined, { id: ev.eventId });
                assert.equal(r.status, 200, `${route} : ${show(r)}`);
            }
        };
        const reader = await newAdminWith(['events.read', 'partners.read'], { label: 'ldroa-vues-admin' });
        await readAll(reader);
        assert.deepEqual(await viewed(reader, ev.eventId), ['ABSENTS', 'EQUIPE', 'INVITES']);
        await readAll(reader);
        assert.deepEqual(await viewed(reader, ev.eventId), ['ABSENTS', 'EQUIPE', 'INVITES'], 'relecture dans les 10 minutes : aucune ligne de plus');
        await readAll(partner);
        assert.deepEqual(await viewed(partner, ev.eventId), [], 'le partenaire chez lui : rien au journal des consultations');
    });

    test('team/all et team/[eventId] (I-2) : partnerId obligatoire pour l’administration, lecture au journal ; inchangées pour le partenaire', async () => {
        const partner = await newPartner('ldroa-vues-equipe');
        const other = await newPartner('ldroa-vues-autre');
        const ev = await saleEvent(partner, 'ldroa équipe');
        await newController(partner, ev.eventId, { label: 'ldroa-vues-equipe' });
        const all = (by: Buyer, query = ''): Promise<CallResult> => callRoute('../../app/api/partner/team/all/route', 'GET', `/api/partner/team/all${query}`, by.accessToken);
        const one = (by: Buyer, query = ''): Promise<CallResult> => callRoute('../../app/api/partner/team/[eventId]/route', 'GET', `/api/partner/team/${ev.eventId}${query}`, by.accessToken, undefined, { eventId: ev.eventId });
        for (const [who, label] of [[await newAdminWith(['events.read', 'partners.read'], { label: 'ldroa-vues-eq' }), 'ADMIN'], [superadmin, 'SUPERADMIN']] as Array<[TestAdmin, string]>) {
            for (const [name, read] of [['team/all', all], ['team/[eventId]', one]] as const) {
                for (const query of ['', '?partnerId=pas-un-identifiant']) {
                    const r = await read(who, query);
                    assert.deepEqual([r.status, r.body.code], [400, 'PARTNER_SCOPE_REQUIRED'], `${label} ${name}${query} : ${show(r)}`);
                }
            }
            assert.deepEqual([await viewed(who, partner.partnerId), await viewed(who, ev.eventId)], [[], []], `${label} : refus, rien au journal`);
            assert.equal((await one(who, `?partnerId=${other.partnerId}`)).status, 404, `${label} : événement d’un autre partenaire`);
            for (const read of [all, one]) {
                const r = await read(who, `?partnerId=${partner.partnerId}`);
                assert.equal(r.status, 200, `${label} : ${show(r)}`);
            }
            assert.deepEqual([await viewed(who, partner.partnerId), await viewed(who, ev.eventId)], [['EQUIPE'], ['EQUIPE']], `${label} : les deux lectures au journal`);
        }
        for (const read of [all, one]) assert.equal((await read(partner)).status, 200, 'le partenaire, sans partnerId');
        assert.deepEqual([await viewed(partner, partner.partnerId), await viewed(partner, ev.eventId)], [[], []]);
    });
});

describe('M8 — le journal automatique garde l’auteur réel', () => {
    test('compte modifié par un super-administrateur : la ligne UPDATE de users porte son identifiant et son rôle, plus « SYSTEM »', async () => {
        const target = await newBuyer('ldroa-auteur');
        const automatic = async () => {
            const { data, error } = await service.from('audit_logs').select('id, user_id, user_role').eq('object_type', 'users').eq('object_id', target.userId).eq('action', 'UPDATE');
            assert.equal(error, null, error?.message);
            return data ?? [];
        };
        // La préparation du compte par le test écrit elle aussi (sans auteur) : seules les lignes de l'action comptent
        const before = new Set((await automatic()).map((l) => String(l.id)));
        const r = await callRoute('../../app/api/admin/users/route', 'PATCH', '/api/admin/users', superadmin.accessToken, { userId: target.userId, referralStatus: 'AMBASSADEUR' });
        assert.equal(r.status, 200, show(r));
        const added = (await automatic()).filter((l) => !before.has(String(l.id)));
        assert.ok(added.length > 0, 'ligne automatique absente');
        assert.deepEqual([...new Set(added.map((l) => `${String(l.user_id)} ${String(l.user_role)}`))], [`${superadmin.userId} SUPERADMIN`]);
    });
});

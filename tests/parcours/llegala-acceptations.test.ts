/**
 * Lot « Légal A » — acceptations enregistrées (décisions Q7 et Q8 du 29/11/2026 ; écarts G2 et G3 de docs/legal/a-verifier.md).
 *
 *  A1  inscription : « J'accepte les conditions générales » et « J'ai 18 ans ou plus » exigés (400 sinon, aucun compte) ;
 *      acceptation enregistrée (version en vigueur, canal INSCRIPTION, 18 ans confirmés) ;
 *  A2  paiement d'un billet : 409 TERMS_REQUIRED sans la version tant que le compte ne l'a pas acceptée ; 400
 *      NO_WITHDRAWAL_REQUIRED sans l'accord exprès ; 409 VERSION_OUTDATED avec une version dépassée ; accepté : ligne
 *      PAIEMENT rattachée au paiement créé ; paiement suivant : la case des conditions n'est plus redemandée (une fois
 *      par version), l'accord exprès l'est toujours ; refus = rien n'est créé chez l'opérateur ;
 *  A3  nouvelle version publiée (transaction annulée) : le compte doit l'accepter à nouveau ; la version publiée ne se
 *      modifie ni ne se supprime (LG001) ; seul un super-administrateur publie, une version plus grande ;
 *  A4  une acceptation ne se modifie pas et ne se supprime pas (LG003) ; le paiement ne s'y rattache qu'une fois ;
 *  A5  salle : « J'ai lu les conditions d'annulation » exigée (400 CANCELLATION_TERMS_REQUIRED, aucune réservation) et
 *      enregistrée (canal RESERVATION_SALLE, réservation rattachée) ;
 *  A6  lecture : aucune table du lot n'est lisible par anon ou authenticated.
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { inRolledBackTransaction, inspect } from '../helpers/db';
import { LEGAL_OK } from '../helpers/legal';
import { getFakes } from '../fakes';
import { cart, checkout, initCalls, newBuyer, service, type Buyer, type SaleEvent } from './paiement-helpers';
import { newPartner, superadminId, type TestPartner } from './finance-helpers';
import { advanceEventTo, createDraftEvent } from './cycle-helpers';
import { registerClientFlow, registerStart, registerSubmit, lastSmsCode } from './terrain-helpers';
import { randomSenegalPhone, STRONG_PASSWORD } from './helpers';
import { newHall, openHallsService, reserveRoute, type Row } from './l10a-helpers';

let partner: TestPartner;
let ev: SaleEvent;
let ev2: SaleEvent;
let restoreHalls: () => Promise<void>;
let superadmin: string;

before(async () => {
    partner = await newPartner('llegala-acc');
    ev = await createDraftEvent(partner, 'llegala-acc', [{ name: 'Standard', price: 3_000, total: 40 }, { name: 'Gratuit', price: 0, total: 40 }], { startsInHours: 240, durationHours: 4 });
    await advanceEventTo(ev.eventId, 'PUBLIE', { partnerUserId: partner.userId });
    // Second événement : un paiement en attente sur le premier refuserait le suivant (PAYMENT_PENDING)
    ev2 = await createDraftEvent(partner, 'llegala-acc2', [{ name: 'Standard', price: 3_000, total: 40 }], { startsInHours: 240, durationHours: 4 });
    await advanceEventTo(ev2.eventId, 'PUBLIE', { partnerUserId: partner.userId });
    restoreHalls = await openHallsService();
    superadmin = await superadminId();
});

after(async () => {
    await restoreHalls();
});

async function acceptances(userId: string): Promise<Row[]> {
    const { data, error } = await service.from('legal_acceptances').select('*').eq('user_id', userId).order('accepted_at');
    assert.equal(error, null, error?.message);
    return (data ?? []) as Row[];
}

function body(buyer: Buyer, legal: unknown, on: SaleEvent = ev): Record<string, unknown> {
    return { ...cart(on.eventId, [[on.categories.Standard.id, 1]], buyer), legal };
}

describe('A1. Inscription : conditions et 18 ans', () => {
    test('cases cochées : acceptation enregistrée (version 1.0, INSCRIPTION, 18 ans confirmés)', async () => {
        const flow = await registerClientFlow();
        const rows = await acceptances(flow.userId!);
        assert.deepEqual(rows.map((r) => [r.version, r.channel, r.age_confirmed, r.payment_id]), [['1.0', 'INSCRIPTION', true, null]]);
    });

    for (const [label, fields] of [['sans « 18 ans ou plus »', { adult: false }], ['sans « J’accepte les conditions »', { acceptTerms: false }], ['version dépassée', { conditionsVersion: '0.9' }]] as const) {
        test(`${label} : refus, aucun compte créé`, async () => {
            const phone = randomSenegalPhone('77');
            const since = getFakes().sms.messagesTo(phone).length;
            assert.equal((await registerStart(phone)).status, 200);
            const code = lastSmsCode(phone, since);
            assert.ok(code);
            const res = await registerSubmit({ phone, code, firstName: 'Awa', lastName: 'Mineure', password: STRONG_PASSWORD, ...fields });
            assert.ok(res.status === 400 || res.status === 409, `HTTP ${res.status} ${JSON.stringify(res.body)}`);
            const { data } = await service.from('users').select('id').eq('phone', phone);
            assert.deepEqual(data, [], 'aucun compte');
        });
    }

    test('base : 18 ans exigés quel que soit l’appelant (AGE_REQUIRED)', async () => {
        const b = await newBuyer('llegala-age');
        const { data } = await service.rpc('legal_acceptance_record', { p: { user_id: b.userId, channel: 'INSCRIPTION', version: '1.0', age_confirmed: false } });
        assert.equal((data as Row).code, 'AGE_REQUIRED');
        assert.deepEqual(await acceptances(b.userId), []);
    });
});

describe('A2. Paiement d’un billet', () => {
    let buyer: Buyer;
    before(async () => { buyer = await newBuyer('llegala-pay'); });

    test('sans la version (jamais acceptée) : 409 TERMS_REQUIRED ; sans l’accord exprès : 400 NO_WITHDRAWAL_REQUIRED ; version dépassée : 409', async () => {
        const callsBefore = initCalls().length;
        const r1 = await checkout(buyer, body(buyer, { noWithdrawal: true }));
        assert.deepEqual([r1.status, r1.body.code, r1.body.current_version], [409, 'TERMS_REQUIRED', '1.0'], JSON.stringify(r1.body));
        const r2 = await checkout(buyer, body(buyer, { conditionsVersion: '1.0' }));
        assert.deepEqual([r2.status, r2.body.code], [400, 'NO_WITHDRAWAL_REQUIRED'], JSON.stringify(r2.body));
        const r3 = await checkout(buyer, body(buyer, { conditionsVersion: '0.9', noWithdrawal: true }));
        assert.deepEqual([r3.status, r3.body.code], [409, 'VERSION_OUTDATED'], JSON.stringify(r3.body));
        const r4 = await checkout(buyer, body(buyer, null));
        assert.equal(r4.status, 400, 'aucun champ legal : refus');
        for (const r of [r1, r2, r3, r4]) assert.equal(r.payment, null, 'aucun paiement créé');
        assert.equal(initCalls().length, callsBefore, 'rien chez l’opérateur');
        assert.deepEqual(await acceptances(buyer.userId), [], 'aucune acceptation enregistrée pour un refus');
        const { data: pays } = await service.from('payments').select('id').eq('client_id', buyer.userId);
        assert.deepEqual(pays, []);
    });

    test('accepté : ligne PAIEMENT (billet, événement, accord exprès) rattachée au paiement créé', async () => {
        const res = await checkout(buyer, body(buyer, LEGAL_OK));
        assert.equal(res.status, 200, JSON.stringify(res.body));
        assert.ok(res.payment);
        const rows = await acceptances(buyer.userId);
        assert.deepEqual(rows.map((r) => [r.version, r.channel, r.target_type, r.target_id, r.no_withdrawal, r.payment_id]),
            [['1.0', 'PAIEMENT', 'TICKET', ev.eventId, true, res.payment!.id]]);
    });

    test('paiement suivant : la version n’est plus redemandée, l’accord exprès l’est toujours', async () => {
        const again = await checkout(buyer, body(buyer, { noWithdrawal: true }, ev2));
        assert.equal(again.status, 200, JSON.stringify(again.body));
        const without = await checkout(buyer, body(buyer, {}, ev2));
        assert.deepEqual([without.status, without.body.code], [400, 'NO_WITHDRAWAL_REQUIRED']);
        const rows = await acceptances(buyer.userId);
        assert.equal(rows.length, 2);
        assert.deepEqual([rows[1].version, rows[1].no_withdrawal, rows[1].payment_id], ['1.0', true, again.payment!.id]);
    });
    test('panier gratuit sans opérateur : billets émis sans paiement, rien à accepter de plus (régression évitée)', async () => {
        const b = await newBuyer('llegala-gratuit');
        const res = await checkout(b, { eventId: ev.eventId, items: [{ categoryId: ev.categories.Gratuit.id, quantity: 1 }], legal: null });
        assert.equal(res.status, 200, JSON.stringify(res.body));
        assert.equal(res.body.free, true);
        assert.deepEqual(await acceptances(b.userId), []);
        // Panier payant sans opérateur : refus du service, aucun paiement
        const paid = await checkout(b, { eventId: ev.eventId, items: [{ categoryId: ev.categories.Standard.id, quantity: 1 }], legal: null });
        assert.deepEqual([paid.status, paid.body.code, paid.payment], [400, 'OPERATOR_REQUIRED', null]);
    });
});

describe('A3. Nouvelle version des conditions (transaction annulée)', () => {
    test('le compte doit accepter la nouvelle version ; l’ancienne ne vaut plus ; texte publié figé (LG001)', async () => {
        const b = await newBuyer('llegala-v11');
        const ok = await service.rpc('legal_acceptance_record', { p: { user_id: b.userId, channel: 'INSCRIPTION', age_confirmed: true } });
        assert.equal((ok.data as Row).ok, true);
        const content = `# Conditions générales — version de test\n\n${'Texte de test. '.repeat(30)}`;
        const out = await inRolledBackTransaction(async (db) => {
            const q = async (sql: string, params: unknown[] = []) => (await db.query<{ r: Row }>(sql, params)).rows[0]?.r;
            const notSuper = await q(`SELECT public.legal_document_publish($1, 'CONDITIONS', '1.1', $2, 'test') AS r`, [b.userId, content]);
            const older = await q(`SELECT public.legal_document_publish($1, 'CONDITIONS', '0.5', $2, 'test') AS r`, [superadmin, content]);
            const published = await q(`SELECT public.legal_document_publish($1, 'CONDITIONS', '1.1', $2, 'test') AS r`, [superadmin, content]);
            const current = (await db.query<{ v: string }>(`SELECT public.legal_current_version('CONDITIONS') AS v`)).rows[0].v;
            const has = (await db.query<{ h: boolean }>(`SELECT public.legal_has_accepted_current($1) AS h`, [b.userId])).rows[0].h;
            const rec = (version: string | null) => q(`SELECT public.legal_acceptance_record(jsonb_build_object('user_id', $1::text, 'channel', 'PAIEMENT', 'target_type', 'ORDER', 'version', $2::text)) AS r`, [b.userId, version]);
            const noVersion = await rec(null);
            const oldVersion = await rec('1.0');
            const newVersion = await rec('1.1');
            const journal = (await db.query(`SELECT 1 FROM public.audit_logs WHERE action = 'LEGAL_DOCUMENT_PUBLISHED' AND user_id = $1 AND created_at >= now()`, [superadmin])).rows.length;
            let frozen = '';
            try {
                await db.query('SAVEPOINT s1');
                await db.query(`UPDATE public.legal_documents SET content = content || ' ' WHERE kind = 'CONDITIONS' AND version = '1.0'`);
            } catch (e) { frozen = (e as { code?: string }).code ?? ''; await db.query('ROLLBACK TO SAVEPOINT s1'); }
            let gone = '';
            try {
                await db.query('SAVEPOINT s2');
                await db.query(`DELETE FROM public.legal_documents WHERE kind = 'CONDITIONS' AND version = '1.0'`);
            } catch (e) { gone = (e as { code?: string }).code ?? ''; await db.query('ROLLBACK TO SAVEPOINT s2'); }
            return { notSuper, older, published, current, has, noVersion, oldVersion, newVersion, journal, frozen, gone };
        });
        assert.equal(out.notSuper?.code, 'FORBIDDEN');
        assert.equal(out.older?.code, 'VERSION_NOT_NEWER');
        assert.equal(out.published?.ok, true);
        assert.equal(out.current, '1.1');
        assert.equal(out.has, false, 'acceptation de la 1.0 : ne vaut plus pour la 1.1');
        assert.equal(out.noVersion?.code, 'TERMS_REQUIRED');
        assert.equal(out.oldVersion?.code, 'VERSION_OUTDATED');
        assert.deepEqual([out.newVersion?.ok, out.newVersion?.version], [true, '1.1']);
        assert.equal(out.journal, 1, 'publication journalisée');
        assert.deepEqual([out.frozen, out.gone], ['LG001', 'LG001']);
        // Rien n'a fuité hors de la transaction
        const { data } = await service.rpc('legal_current_version', { p_kind: 'CONDITIONS' });
        assert.equal(data, '1.0');
    });
});

describe('A4. Une acceptation ne se modifie pas', () => {
    test('modification et suppression refusées (LG003) ; paiement rattaché une seule fois, au même compte', async () => {
        const b = await newBuyer('llegala-lg003');
        const res = await checkout(b, body(b, LEGAL_OK));
        assert.equal(res.status, 200, JSON.stringify(res.body));
        const [row] = await acceptances(b.userId);
        const other = await newBuyer('llegala-lg003-autre');
        const out = await inRolledBackTransaction(async (db) => {
            const codeOf = async (sql: string, params: unknown[]) => {
                await db.query('SAVEPOINT s');
                try { await db.query(sql, params); await db.query('RELEASE SAVEPOINT s'); return 'ok'; } catch (e) { await db.query('ROLLBACK TO SAVEPOINT s'); return (e as { code?: string }).code ?? '?'; }
            };
            const upd = await codeOf(`UPDATE public.legal_acceptances SET version = '9.9' WHERE id = $1`, [row.id]);
            const relink = await codeOf(`UPDATE public.legal_acceptances SET payment_id = NULL WHERE id = $1`, [row.id]);
            const del = await codeOf(`DELETE FROM public.legal_acceptances WHERE id = $1`, [row.id]);
            const twice = (await db.query<{ r: boolean }>(`SELECT public.legal_acceptance_link_payment($1, $2, $3) AS r`, [row.id, b.userId, res.payment!.id])).rows[0].r;
            const stranger = await db.query<{ r: Row }>(`SELECT public.legal_acceptance_record(jsonb_build_object('user_id', $1::text, 'channel', 'PAIEMENT', 'target_type', 'ORDER', 'version', '1.0')) AS r`, [other.userId]);
            const otherId = String(stranger.rows[0].r.id);
            const foreign = (await db.query<{ r: boolean }>(`SELECT public.legal_acceptance_link_payment($1, $2, $3) AS r`, [otherId, other.userId, res.payment!.id])).rows[0].r;
            return { upd, relink, del, twice, foreign };
        });
        assert.deepEqual(out, { upd: 'LG003', relink: 'LG003', del: 'LG003', twice: false, foreign: false });
    });
});

describe('A5. Salle : conditions d’annulation lues', () => {
    test('case absente : 400, aucune réservation ; cochée : réservation et acceptation RESERVATION_SALLE', async () => {
        const client = await newBuyer('llegala-salle');
        const hall = await newHall(partner, { price_per_day: 150_000 });
        const start = new Date(Date.now() + 40 * 86_400_000).toISOString().slice(0, 10);
        const refused = await reserveRoute(client, { hallId: hall, startDate: start, durationDays: 1, cancellationTermsRead: false });
        assert.deepEqual([refused.status, refused.body.code], [400, 'CANCELLATION_TERMS_REQUIRED'], JSON.stringify(refused.body));
        const { data: none } = await service.from('hall_reservations').select('id').eq('client_id', client.userId);
        assert.deepEqual(none, []);
        const ok = await reserveRoute(client, { hallId: hall, startDate: start, durationDays: 1 });
        assert.ok(ok.status === 200 || ok.status === 201, JSON.stringify(ok.body));
        const { data: res } = await service.from('hall_reservations').select('id').eq('client_id', client.userId);
        assert.equal(res?.length, 1);
        const rows = await acceptances(client.userId);
        assert.deepEqual(rows.map((r) => [r.channel, r.target_type, r.target_id, r.cancellation_terms_read]), [['RESERVATION_SALLE', 'HALL_RESERVATION', res![0].id, true]]);
    });
});

describe('A6. Tables du lot illisibles hors du rôle de service', () => {
    for (const role of ['anon', 'authenticated'] as const) {
        test(`${role} : aucune ligne lisible`, async () => {
            for (const table of ['legal_acceptances', 'legal_settings', 'legal_settings_history', 'content_reports', 'event_city_changes', 'refund_overdue_alerts']) {
                const n = await inspect(async (c) => {
                    try { return (await c.query(`SELECT 1 FROM public.${table} LIMIT 1`)).rows.length; } catch { return 0; }
                }, role);
                assert.equal(n, 0, `${table} lisible par ${role}`);
            }
        });
    }
});

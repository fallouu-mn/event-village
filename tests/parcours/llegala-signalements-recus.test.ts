/**
 * Lot « Légal A » — signalements (G28), reçus (G5, Q6, Q16) et garde de mise en ligne (version révisée de la consigne).
 *
 *  S1  POST /api/reports : session exigée (401) ; fiche inconnue 404 ; motif « Autre » sans détail 400 ; signalement
 *      enregistré (201), accusé de réception au compte et alerte aux administrateurs qui modèrent cette sorte de fiche ;
 *      second signalement de la même fiche : le premier est rendu (200, duplicate), aucun nouvel avis ; quota 5 par heure
 *      (429 au 6e) ;
 *  S2  traitement : administrateur sans le droit de cette sorte de fiche refusé (403 à la lecture, FORBIDDEN au
 *      traitement) ; avec le droit : TRAITE avec une note, journalisé ; une seule fois ;
 *  S3  reçu : montants égaux au paiement enregistré (total, frais de service, part du vendeur, lignes), vendeur nommé,
 *      autre compte 404, paiement non abouti 404 ; TVA comprise sur les frais de service quand le réglage est activé
 *      (transaction annulée) ; PDF servi ;
 *  S4  garde de mise en ligne : refus tant que l'identité de l'exploitant ou la validation du juriste manque ; RCCM OU
 *      NINEA suffit ; récépissé CDP jamais exigé ; réglages réservés au super-administrateur et historisés (transaction
 *      annulée : la base de test garde ses réglages).
 */
import '../helpers/env';
import { before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { NextRequest } from 'next/server';
import { inRolledBackTransaction } from '../helpers/db';
import { BASE_URL } from './helpers';
import { cart, checkout, newBuyer, service, type Buyer, type SaleEvent } from './paiement-helpers';
import { buyConfirmed, newPartner, superadminId, type TestPartner } from './finance-helpers';
import { advanceEventTo, createDraftEvent } from './cycle-helpers';
import { newAdmin, outboxRows } from './notif-helpers';
import { POST as reportRoute } from '../../app/api/reports/route';
import { GET as adminReportsGet, PATCH as adminReportsPatch } from '../../app/api/admin/reports/route';
import { GET as receiptRoute } from '../../app/api/payments/[transactionId]/receipt/route';

type Row = Record<string, unknown>;
const n = (v: unknown): number => Number(v);

let partner: TestPartner;
let ev: SaleEvent;
let superadmin: string;

before(async () => {
    partner = await newPartner('llegala-sig');
    ev = await createDraftEvent(partner, 'llegala-sig', [{ name: 'Standard', price: 4_000, total: 40 }, { name: 'VIP', price: 10_000, total: 10 }], { startsInHours: 240, durationHours: 4 });
    await advanceEventTo(ev.eventId, 'PUBLIE', { partnerUserId: partner.userId });
    superadmin = await superadminId();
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

const report = (token: string | null, body: Row) => call(reportRoute, '/api/reports', 'POST', token, body);

describe('S1. Signaler une fiche', () => {
    let reporter: Buyer;
    let moderator: Awaited<ReturnType<typeof newAdmin>>;
    before(async () => {
        reporter = await newBuyer('llegala-signale');
        moderator = await newAdmin('llegala-mod-ev', ['events.write']);
    });

    test('sans session : 401 ; fiche inconnue : 404 ; « Autre » sans détail : 400 ; motif inconnu : 400', async () => {
        assert.equal((await report(null, { targetType: 'EVENT', targetId: ev.eventId, reason: 'FRAUD' })).status, 401);
        const unknown = await report(reporter.accessToken, { targetType: 'EVENT', targetId: '00000000-0000-4000-8000-000000000000', reason: 'FRAUD' });
        assert.deepEqual([unknown.status, unknown.body.code], [404, 'TARGET_NOT_FOUND']);
        const other = await report(reporter.accessToken, { targetType: 'EVENT', targetId: ev.eventId, reason: 'OTHER', details: 'court' });
        assert.deepEqual([other.status, other.body.code], [400, 'DETAILS_REQUIRED']);
        const bad = await report(reporter.accessToken, { targetType: 'EVENT', targetId: ev.eventId, reason: 'NIMPORTE' });
        assert.deepEqual([bad.status, bad.body.code], [400, 'REASON_REQUIRED']);
    });

    test('signalement enregistré : accusé de réception, alerte au modérateur des événements ; doublon : le premier est rendu', async () => {
        const first = await report(reporter.accessToken, { targetType: 'EVENT', targetId: ev.eventId, reason: 'MISLEADING', details: 'Le lieu annoncé n’existe pas.' });
        assert.equal(first.status, 201, JSON.stringify(first.body));
        const id = String(first.body.id);
        const { data: row } = await service.from('content_reports').select('reporter_id, target_type, target_id, reason, details, status').eq('id', id).single();
        assert.deepEqual(row, { reporter_id: reporter.userId, target_type: 'EVENT', target_id: ev.eventId, reason: 'MISLEADING', details: 'Le lieu annoncé n’existe pas.', status: 'NOUVEAU' });
        const receipts = (await outboxRows({ type: 'CONTENT_REPORT_RECEIVED', userId: reporter.userId })).length;
        assert.ok(receipts >= 1, 'accusé de réception');
        assert.ok((await outboxRows({ type: 'ADMIN_CONTENT_REPORTED', userId: moderator.userId })).length >= 1, 'alerte au modérateur');
        const again = await report(reporter.accessToken, { targetType: 'EVENT', targetId: ev.eventId, reason: 'FRAUD' });
        assert.deepEqual([again.status, again.body.id, again.body.duplicate], [200, id, true]);
        assert.equal((await outboxRows({ type: 'CONTENT_REPORT_RECEIVED', userId: reporter.userId })).length, receipts, 'aucun nouvel accusé');
    });

    test('quota : 5 signalements par heure, 429 au 6e (avant toute écriture)', async () => {
        const spammer = await newBuyer('llegala-quota');
        const targets: string[] = [];
        for (let i = 0; i < 6; i += 1) {
            const e = await createDraftEvent(partner, `llegala-q${i}`, [{ name: 'Standard', price: 1_000, total: 5 }], { startsInHours: 240, durationHours: 2 });
            targets.push(e.eventId);
        }
        for (let i = 0; i < 5; i += 1) {
            const r = await report(spammer.accessToken, { targetType: 'EVENT', targetId: targets[i], reason: 'SHOCKING' });
            assert.equal(r.status, 201, `${i + 1}e : ${JSON.stringify(r.body)}`);
        }
        const sixth = await report(spammer.accessToken, { targetType: 'EVENT', targetId: targets[5], reason: 'SHOCKING' });
        assert.deepEqual([sixth.status, sixth.body.code], [429, 'REPORT_RATE_LIMITED']);
        const { data } = await service.from('content_reports').select('id').eq('reporter_id', spammer.userId);
        assert.equal(data?.length, 5);
    });
});

describe('S2. Traitement par l’équipe', () => {
    test('sans le droit : 403 et FORBIDDEN ; avec le droit : traité avec une note, journalisé, une seule fois', async () => {
        const reporter = await newBuyer('llegala-sig-2');
        const created = await report(reporter.accessToken, { targetType: 'EVENT', targetId: ev.eventId, reason: 'HATE' });
        assert.equal(created.status, 201, JSON.stringify(created.body));
        const id = String(created.body.id);
        const hallsOnly = await newAdmin('llegala-mod-salles', ['halls.validate']);
        const finance = await newAdmin('llegala-mod-rien', ['refunds.manage']);
        const evMod = await newAdmin('llegala-mod-ev2', ['events.write']);

        assert.equal((await call(adminReportsGet, '/api/admin/reports?statut=NOUVEAU', 'GET', finance.accessToken)).status, 403);
        const listHalls = await call(adminReportsGet, '/api/admin/reports?statut=NOUVEAU', 'GET', hallsOnly.accessToken);
        assert.equal(listHalls.status, 200);
        assert.ok(!JSON.stringify(listHalls.body).includes(id), 'signalement d’événement invisible au modérateur des salles');
        const forbidden = await call(adminReportsPatch, '/api/admin/reports', 'PATCH', hallsOnly.accessToken, { id, status: 'TRAITE', note: 'Fiche retirée.' });
        assert.equal(forbidden.status, 403, JSON.stringify(forbidden.body));

        const listEv = await call(adminReportsGet, '/api/admin/reports?statut=NOUVEAU', 'GET', evMod.accessToken);
        assert.ok(JSON.stringify(listEv.body).includes(id), 'visible au modérateur des événements');
        const noNote = await call(adminReportsPatch, '/api/admin/reports', 'PATCH', evMod.accessToken, { id, status: 'TRAITE', note: '' });
        assert.equal(noNote.status, 400);
        const done = await call(adminReportsPatch, '/api/admin/reports', 'PATCH', evMod.accessToken, { id, status: 'TRAITE', note: 'Fiche corrigée par le partenaire.' });
        assert.equal(done.status, 200, JSON.stringify(done.body));
        const { data: row } = await service.from('content_reports').select('status, handled_by, handled_note').eq('id', id).single();
        assert.deepEqual(row, { status: 'TRAITE', handled_by: evMod.userId, handled_note: 'Fiche corrigée par le partenaire.' });
        const { data: logs } = await service.from('audit_logs').select('id').eq('action', 'CONTENT_REPORT_HANDLED').eq('object_id', id);
        assert.equal(logs?.length, 1);
        const twice = await call(adminReportsPatch, '/api/admin/reports', 'PATCH', evMod.accessToken, { id, status: 'REJETE', note: 'Deuxième avis.' });
        assert.deepEqual([twice.status, twice.body.code], [400, 'ALREADY_HANDLED']);
    });
});

// ── Reçus ─────────────────────────────────────────────────────────────────────

async function receipt(token: string, paymentId: string, pdf = false): Promise<Response> {
    const path = `/api/payments/${paymentId}/receipt${pdf ? '?format=pdf' : ''}`;
    return receiptRoute(new NextRequest(`${BASE_URL}${path}`, { method: 'GET', headers: { authorization: `Bearer ${token}` } }), { params: Promise.resolve({ transactionId: paymentId }) });
}

describe('S3. Reçu de chaque paiement', () => {
    let buyer: Buyer;
    let pay: Row & { id: string };
    before(async () => {
        buyer = await newBuyer('llegala-recu');
        pay = (await buyConfirmed(buyer, ev, [['Standard', 2], ['VIP', 1]])).payment;
    });

    test('montants égaux au paiement enregistré, vendeur pour son compte, aucun calcul hors base', async () => {
        const res = await receipt(buyer.accessToken, pay.id);
        assert.equal(res.status, 200);
        const r = (await res.json()) as Row & { amounts: Row; lines: Row[]; seller: Row; vat: Row };
        const { data: p } = await service.from('payments').select('amount, service_fee, facial_amount, refunded_amount, operator').eq('id', pay.id).single();
        assert.equal(n(r.amounts.total), n(p!.amount), 'total = montant payé');
        assert.equal(n(r.amounts.service_fee), n(p!.service_fee), 'frais de service');
        assert.equal(n(r.amounts.seller_part), n(p!.facial_amount ?? n(p!.amount) - n(p!.service_fee)), 'part du vendeur');
        assert.equal(n(r.amounts.seller_part) + n(r.amounts.service_fee), n(r.amounts.total), 'part du vendeur + frais = total');
        const items = r.lines.filter((l) => l.kind !== 'HEADING');
        assert.deepEqual(items.map((l) => [l.label, n(l.quantity), n(l.unit_price), n(l.amount)]), [['Standard', 2, 4_000, 8_000], ['VIP', 1, 10_000, 10_000]]);
        assert.equal(items.reduce((s, l) => s + n(l.amount), 0), n(r.amounts.seller_part), 'lignes = part du vendeur');
        assert.equal(r.operator, p!.operator);
        assert.match(String(r.receipt_number), /^REC-\d{8}-[0-9A-F]{8}$/);
        assert.ok(String(r.seller.name).length > 0, 'vendeur nommé');
        assert.equal(r.vat.applicable, false, 'TVA non appliquée par défaut');
    });

    test('autre compte : 404 ; paiement non abouti : 404 ; identifiant illisible : 404', async () => {
        const other = await newBuyer('llegala-recu-autre');
        assert.equal((await receipt(other.accessToken, pay.id)).status, 404);
        const pending = await checkout(other, cart(ev.eventId, [[ev.categories.Standard.id, 1]], other));
        assert.equal(pending.status, 200, JSON.stringify(pending.body));
        assert.equal((await receipt(other.accessToken, pending.payment!.id)).status, 404, 'paiement en attente : pas de reçu');
        const res = await receiptRoute(new NextRequest(`${BASE_URL}/api/payments/x/receipt`, { headers: { authorization: `Bearer ${other.accessToken}` } }), { params: Promise.resolve({ transactionId: 'x' }) });
        assert.equal(res.status, 404);
    });

    test('TVA activée (transaction annulée) : comprise dans les frais de service, arrondie au franc ; remise : rien', async () => {
        const out = await inRolledBackTransaction(async (db) => {
            const set = async (k: string, v: string) => (await db.query<{ r: Row }>(`SELECT public.legal_setting_set($1, $2, $3) AS r`, [superadmin, k, v])).rows[0].r;
            const a = await set('legal.tva_assujettie', 'true');
            const b = await set('legal.tva_taux', '18');
            const on = (await db.query<{ r: Row }>(`SELECT public.payment_receipt($1, $2) AS r`, [pay.id, buyer.userId])).rows[0].r;
            await set('legal.tva_assujettie', 'false');
            const off = (await db.query<{ r: Row }>(`SELECT public.payment_receipt($1, $2) AS r`, [pay.id, buyer.userId])).rows[0].r;
            return { a, b, on, off };
        });
        assert.equal(out.a.ok, true);
        assert.equal(out.b.ok, true);
        const fee = n((out.on.amounts as Row).service_fee);
        assert.deepEqual(out.on.vat, { applicable: true, rate: 18, base: fee, amount: Math.round((fee * 18) / 118) });
        assert.deepEqual([(out.off.vat as Row).applicable, n((out.off.vat as Row).amount)], [false, 0]);
        assert.equal(n((out.on.amounts as Row).total), n((out.off.amounts as Row).total), 'la TVA ne change pas le total payé');
    });

    test('PDF : servi en pièce jointe, commence par %PDF', async () => {
        const res = await receipt(buyer.accessToken, pay.id, true);
        assert.equal(res.status, 200);
        assert.equal(res.headers.get('content-type'), 'application/pdf');
        assert.match(String(res.headers.get('content-disposition')), /^attachment; filename="recu-REC-\d{8}-[0-9A-F]{8}\.pdf"$/);
        const bytes = Buffer.from(await res.arrayBuffer());
        assert.equal(bytes.subarray(0, 5).toString('latin1'), '%PDF-');
    });
});

// ── Garde de mise en ligne ─────────────────────────────────────────────────────

describe('S4. Garde de mise en ligne (transaction annulée)', () => {
    test('refus tant qu’il manque l’identité ou la validation ; RCCM ou NINEA suffit ; récépissé CDP jamais exigé', async () => {
        const stranger = await newAdmin('llegala-garde', ['settings.read']);
        const out = await inRolledBackTransaction(async (db) => {
            const check = async () => (await db.query<{ r: { ok: boolean; missing: string[] } }>('SELECT public.legal_launch_check() AS r')).rows[0].r;
            const set = async (actor: string, k: string, v: string) => (await db.query<{ r: Row }>(`SELECT public.legal_setting_set($1, $2, $3) AS r`, [actor, k, v])).rows[0].r;
            for (const k of ['raison_sociale', 'siege', 'email', 'telephone', 'rccm', 'ninea', 'cdp_recepisse']) await set(superadmin, `legal.${k}`, '');
            await set(superadmin, 'legal.textes_valides', 'false');
            const empty = await check();
            const notSuper = await set(stranger.userId, 'legal.raison_sociale', 'Usurpation SARL');
            const badMail = await set(superadmin, 'legal.email', 'pas-une-adresse');
            await set(superadmin, 'legal.raison_sociale', 'Event Village SARL');
            await set(superadmin, 'legal.siege', 'Dakar, Plateau');
            await set(superadmin, 'legal.email', 'contact@eventvillage.net');
            await set(superadmin, 'legal.telephone', '+221 33 000 00 00');
            const noIdNumber = await check();
            await set(superadmin, 'legal.ninea', '0123456789');
            const notValidated = await check();
            await set(superadmin, 'legal.textes_valides', 'true');
            const ready = await check();
            const history = (await db.query<{ n: number }>(`SELECT count(*)::int AS n FROM public.legal_settings_history WHERE changed_by = $1 AND key = 'legal.ninea'`, [superadmin])).rows[0].n;
            return { empty, notSuper, badMail, noIdNumber, notValidated, ready, history };
        });
        assert.equal(out.empty.ok, false);
        assert.deepEqual(out.empty.missing, ['Nom ou raison sociale', 'Adresse du siège', 'Email de contact', 'Téléphone', 'RCCM ou NINEA', 'Textes validés par le juriste']);
        assert.equal(out.notSuper.code, 'FORBIDDEN');
        assert.equal(out.badMail.code, 'INVALID_VALUE');
        assert.deepEqual(out.noIdNumber.missing, ['RCCM ou NINEA', 'Textes validés par le juriste']);
        assert.deepEqual(out.notValidated.missing, ['Textes validés par le juriste']);
        assert.deepEqual(out.ready, { ok: true, missing: [] }, 'récépissé CDP vide : mise en ligne permise');
        assert.ok(out.history >= 1, 'modification historisée');
    });
});

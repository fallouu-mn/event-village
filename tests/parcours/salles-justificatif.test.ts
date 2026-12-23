/**
 * Lot « salles/justificatif » — justificatif de réservation de salle et reçus, sur la base LOCALE (faux SamirPay, service
 * des salles ouvert le temps de la suite). Routes réelles appelées avec un jeton de session.
 *
 *  A. Accès : le client de la réservation reçoit le PDF ; un autre compte, la partenaire de la salle et un visiteur sans
 *     session sont refusés (404 sans indice, 401) ; un administrateur le reçoit.
 *  B. Contenu réel : prénom et initiale, salle, acompte payé, mention « Ce document n'est pas un billet d'entrée »,
 *     aucun code d'accès ; après annulation, « RÉSERVATION ANNULÉE ».
 *  C. Reçus : la réservation liste le reçu du seul paiement abouti (acompte), le reçu s'ouvre pour le client et pas pour
 *     un autre compte ; un paiement lancé mais pas abouti n'a pas de reçu.
 *  D. Lecture seule : télécharger le justificatif n'écrit rien (réservations, paiements, grand livre, remboursements).
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { NextRequest } from 'next/server';
import { assertLot10aInvariants } from '../helpers/lot10a-invariants';
import { assertFinanceInvariants } from '../helpers/finance-invariants';
import { newAdmin, type TestAdmin } from './notif-helpers';
import {
    api, clientCancel, newBuyer, newHall, newPartner, openHallsService, payConfirmed, reserveRpc, routeId, service, show,
    startPayment, type Buyer, type TestPartner,
} from '../audit/cv10a-helpers';

let restore: () => Promise<void>;
let owner: TestPartner;
let alice: Buyer;
let mallory: Buyer;
let admin: TestAdmin;
let paidRes = '';
let pendingRes = '';
let depositPaymentId = '';

/** Appel direct de la route du justificatif : statut, en-têtes et octets du PDF (latin1). */
async function voucher(id: string, token: string | null): Promise<{ status: number; type: string; disposition: string; text: string; json: Record<string, unknown> | null }> {
    const { GET } = await import('../../app/api/halls/reservations/[id]/pdf/route');
    const req = new NextRequest(`http://localhost:3000/api/halls/reservations/${id}/pdf`, {
        headers: token ? { authorization: `Bearer ${token}` } : {},
    });
    const res = await GET(req, { params: Promise.resolve({ id }) });
    const bytes = Buffer.from(await res.arrayBuffer());
    const type = res.headers.get('content-type') ?? '';
    let json: Record<string, unknown> | null = null;
    if (type.includes('json')) json = JSON.parse(bytes.toString('utf8')) as Record<string, unknown>;
    return { status: res.status, type, disposition: res.headers.get('content-disposition') ?? '', text: bytes.toString('latin1'), json };
}

/** Lot « Droits admin — A » (C6) : ouverture par l'administration, droit payments.read et motif. */
async function adminVoucher(id: string, token: string, body: Record<string, unknown>): Promise<{ status: number; text: string; code: unknown }> {
    const { POST } = await import('../../app/api/admin/halls/reservations/[id]/pdf/route');
    const req = new NextRequest(`http://localhost:3000/api/admin/halls/reservations/${id}/pdf`, {
        method: 'POST', headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' }, body: JSON.stringify(body),
    });
    const res = await POST(req, { params: Promise.resolve({ id }) });
    const text = Buffer.from(await res.arrayBuffer()).toString('latin1');
    return { status: res.status, text, code: text.startsWith('{') ? (JSON.parse(text) as { code?: unknown }).code : null };
}

async function openedByAdmin(id: string): Promise<Array<{ user_id: unknown; reason: unknown }>> {
    const { data, error } = await service.from('audit_logs').select('user_id, metadata').eq('action', 'CLIENT_DOCUMENT_OPENED').eq('object_id', id);
    assert.equal(error, null, error?.message);
    return (data ?? []).map((l) => ({ user_id: l.user_id, reason: (l.metadata as { reason?: unknown } | null)?.reason }));
}

async function counts(): Promise<Record<string, number>> {
    const out: Record<string, number> = {};
    for (const table of ['hall_reservations', 'payments', 'finance_ledger', 'refunds', 'cashouts']) {
        const { count, error } = await service.from(table).select('*', { count: 'exact', head: true });
        assert.equal(error, null, `${table} : ${error?.message}`);
        out[table] = count ?? -1;
    }
    return out;
}

before(async () => {
    restore = await openHallsService();
    owner = await newPartner('sj-proprio');
    alice = await newBuyer('sj-alice', { firstName: 'Awa', lastName: 'Ndiaye' });
    mallory = await newBuyer('sj-mallory');
    admin = await newAdmin('sj-admin');
    const hallId = await newHall(owner);
    paidRes = String((await reserveRpc(alice, hallId, { days: 1, startInDays: 45 })).reservation_id);
    const deposit = await payConfirmed(alice, paidRes, 'ACOMPTE');
    depositPaymentId = String(deposit.id);
    pendingRes = String((await reserveRpc(alice, hallId, { days: 1, startInDays: 60 })).reservation_id);
    const started = await startPayment(alice, pendingRes, 'ACOMPTE');
    assert.equal(started.status, 201, `paiement lancé : HTTP ${started.status}`);
});

after(async () => {
    await restore();
    await assertLot10aInvariants('salles-justificatif');
    await assertFinanceInvariants('salles-justificatif');
});

describe('A. Accès au justificatif', () => {
    test('le client de la réservation reçoit le PDF, nom de fichier lisible', async () => {
        const r = await voucher(paidRes, alice.accessToken);
        assert.equal(r.status, 200, r.json ? JSON.stringify(r.json) : r.text.slice(0, 200));
        assert.equal(r.type, 'application/pdf');
        assert.match(r.disposition, /^attachment; filename="Justificatif-salle-[A-Za-z0-9-]+-\d{4}-\d{2}-\d{2}\.pdf"$/);
        assert.ok(r.text.startsWith('%PDF-1.4'));
    });

    test('un autre compte : 404 sans indice, aucun PDF', async () => {
        const r = await voucher(paidRes, mallory.accessToken);
        assert.equal(r.status, 404, r.text.slice(0, 200));
        assert.equal(r.json?.code, 'RESERVATION_NOT_FOUND');
        assert.equal(r.json?.error, 'Réservation introuvable.');
        assert.ok(!r.text.includes('%PDF'));
        const unknown = await voucher('00000000-0000-4000-8000-000000000000', mallory.accessToken);
        assert.deepEqual([unknown.status, unknown.json?.error], [404, 'Réservation introuvable.'], 'même réponse qu’une réservation inconnue');
    });

    test('la partenaire de la salle (pas cliente) : 404 ; sans session : 401', async () => {
        const partner = await voucher(paidRes, owner.accessToken);
        assert.equal(partner.status, 404, partner.text.slice(0, 200));
        const anon = await voucher(paidRes, null);
        assert.equal(anon.status, 401, anon.text.slice(0, 200));
        assert.ok(!anon.text.includes('%PDF'));
    });

    // Lot « Droits admin — A » (C6) : ancien attendu, 200 pour un administrateur par la route du client
    test('un administrateur : 404 par la route du client ; par la sienne, droit et motif obligatoires, ouverture journalisée', async () => {
        const r = await voucher(paidRes, admin.accessToken);
        assert.equal(r.status, 404, r.text.slice(0, 200));
        assert.ok(!r.text.includes('%PDF'));
        const reader = await newAdmin('sj-support', ['payments.read']);
        const denied = await adminVoucher(paidRes, admin.accessToken, { reason: 'Client sans son justificatif' });
        assert.equal(denied.status, 403, denied.text.slice(0, 200));
        const mute = await adminVoucher(paidRes, reader.accessToken, {});
        assert.deepEqual([mute.status, mute.code], [400, 'REASON_REQUIRED'], mute.text.slice(0, 200));
        assert.deepEqual(await openedByAdmin(paidRes), [], 'refus : aucune ouverture journalisée');
        const ok = await adminVoucher(paidRes, reader.accessToken, { reason: 'Client sans son justificatif' });
        assert.equal(ok.status, 200, ok.text.slice(0, 200));
        assert.ok(ok.text.startsWith('%PDF-1.4') && ok.text.includes('(Awa N.)'), 'même document que celui du client');
        assert.deepEqual(await openedByAdmin(paidRes), [{ user_id: reader.userId, reason: 'Client sans son justificatif' }]);
    });
});

describe('B. Contenu réel', () => {
    test('prénom et initiale, acompte payé, mention, aucun code d’accès', async () => {
        const r = await voucher(paidRes, alice.accessToken);
        assert.ok(r.text.includes('(Awa N.)'), 'prénom et initiale');
        assert.ok(!r.text.includes('Ndiaye'), 'nom complet absent');
        assert.ok(r.text.includes('(Acompte payé)'));
        assert.ok(r.text.includes("(Ce document n'est pas un billet d'entrée.)"));
        assert.ok(r.text.includes(`(${paidRes.replace(/-/g, '').slice(0, 4).toUpperCase()}-${paidRes.replace(/-/g, '').slice(4, 8).toUpperCase()})`), 'numéro de réservation');
        assert.ok(!r.text.includes(paidRes), 'identifiant complet absent');
        assert.doesNotMatch(r.text, /QR/);
    });
});

describe('C. Reçus de la réservation', () => {
    test('seul le paiement abouti (acompte) a un reçu, qui s’ouvre pour le client et pas pour un autre', async () => {
        const detail = await routeId('GET', 'halls/reservations/[id]', paidRes, alice.accessToken);
        assert.equal(detail.status, 200, show(detail));
        const receipts = (detail.body.reservation as { receipts: Array<{ paymentId: string; part: string | null }> }).receipts;
        assert.deepEqual(receipts.map((x) => [x.paymentId, x.part]), [[depositPaymentId, 'ACOMPTE']]);
        const receipt = (token: string) => api('GET', 'payments/[transactionId]/receipt', {
            token, params: { transactionId: depositPaymentId }, path: `/api/payments/${depositPaymentId}/receipt`,
        });
        const mine = await receipt(alice.accessToken);
        assert.equal(mine.status, 200, show(mine));
        const other = await receipt(mallory.accessToken);
        assert.equal(other.status, 404, show(other));
    });

    test('paiement lancé mais pas abouti : aucun reçu proposé', async () => {
        const detail = await routeId('GET', 'halls/reservations/[id]', pendingRes, alice.accessToken);
        assert.equal(detail.status, 200, show(detail));
        assert.deepEqual((detail.body.reservation as { receipts: unknown[] }).receipts, []);
        const r = await voucher(pendingRes, alice.accessToken);
        assert.equal(r.status, 200);
        assert.ok(r.text.includes('Aucun paiement re'), 'la date n’est pas garantie : dit');
    });
});

describe('D. Lecture seule, puis annulation', () => {
    test('télécharger le justificatif n’écrit rien', async () => {
        const before0 = await counts();
        for (const token of [alice.accessToken, admin.accessToken, mallory.accessToken]) await voucher(paidRes, token);
        assert.deepEqual(await counts(), before0);
    });

    test('après annulation par le client : « RÉSERVATION ANNULÉE » en tête, plus de reste à payer', async () => {
        const cancel = await clientCancel(paidRes, alice.accessToken);
        assert.equal(cancel.status, 200, show(cancel));
        const r = await voucher(paidRes, alice.accessToken);
        assert.equal(r.status, 200);
        assert.ok(r.text.includes('(RÉSERVATION ANNULÉE)'));
        assert.ok(r.text.includes('(Annulée par vous, le '));
        assert.ok(!r.text.includes('(Reste à payer)'));
    });
});

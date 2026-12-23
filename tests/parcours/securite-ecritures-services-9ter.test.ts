/**
 * Lot 9 ter, tâche 9t.1 (consigne 0.1, arbitrages 1 à 4, D3 ; contrat 5.A, A.1.5 suite 4, invariant x2) — les
 * écritures REST des autres services (salles, tables, commandes, produits, paiements, retraits) sont fermées à tous,
 * et un administrateur suspendu perd ses écritures et ses lectures REST.
 *  1. client : PATCH des montants, du paiement, du statut ou du partenaire de sa réservation de salle → 42501 ;
 *  2. client : PATCH de sa réservation de table → 42501 ;
 *  3. client : ajout d'une ligne à sa commande → 42501, aucune ligne ;
 *  4. partenaire en attente, partenaire suspendue : PATCH de commande (payée, montant, client) → 42501 ;
 *  5. partenaire en attente, partenaire suspendue : création de salle, produit, zone, table, catégorie de produits,
 *     activité → 42501, aucune ligne ;
 *  6. ADMIN suspendu (nouvelle connexion) : valider une fiche, écrire paiements, retraits et remboursements → 42501 ;
 *  7. D3, puis lot B1 (C1) : ni un ADMIN ni un SUPERADMIN, actif ou suspendu, ne lit en direct les comptes, les fiches en
 *     attente, les pièces ou le journal ; la suspension leur retire aussi is_admin() et is_superadmin().
 *
 * Acteurs testés : clients créés par la clé anon et connectés par mot de passe (nouvelle connexion, précondition
 * explicite qu'elle réussit) ; montage par le client serveur seulement (patrons dette-publication-reservations et
 * finance-cibles : colonnes NOT NULL, valeurs de test). Chaque cas s'arrête à la première écriture acceptée ; les
 * écritures d'argent et d'administration visent un identifiant inexistant (ZERO_UUID) : aucun effet au run « avant ».
 *
 * Rouge avant correctif (fix(9t.1), migration 20261110000001_lot9ter_rls) :
 *  - 1 : hall_reservations_update (M/0003_rls.sql:187-192) ; 2 : table_reservations_update (:220-225) ;
 *  - 3 : order_items_insert (:264-268) ; 4 : orders_update (:253-257) ;
 *  - 5 : partner_activities_manage, halls_partner_manage, restaurant_zones_manage, restaurant_tables_manage,
 *    product_categories_manage, products_manage (is_partner_owner ignore l'état de la fiche, M/0003_rls.sql:33-40) ;
 *  - 6 : partners_update_owner, payments_admin_update, refunds_admin_manage, withdrawals_admin_manage (is_admin()
 *    ignore users.status, M/20260906000004:208-211) ;
 *  - 7 : is_admin() et is_superadmin() ignorent users.status (M/20260906000004:202-211).
 * Fin de suite : pièce retirée du seau, puis assertLot9terInvariants (rouge tant que le schéma du lot 9 ter n'est pas
 * complet).
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { assertLot9terInvariants } from '../helpers/lot9ter-invariants';
import { tableReservationFixture } from '../helpers/table-fixtures';
import { MINIMAL_PDF, STRONG_PASSWORD } from './helpers';
import { newBuyer, service, type Buyer } from './paiement-helpers';
import { newPartner, superadminId, type TestPartner } from './finance-helpers';
import { newAdminWith } from './terrain-helpers';
import { gotrueEmail } from '../helpers/gotrue-email';
import { stepUpTestSession } from '../helpers/admin-step-up';

const ZERO_UUID = '00000000-0000-0000-0000-000000000000';
const SUSPEND_REASON = 'Test du lot 9 ter';

type Row = Record<string, unknown>;

interface Signed {
    client: SupabaseClient;
    userId: string;
}

let client: Buyer;
let pEA: TestPartner;
let pSU: TestPartner;
let p2: TestPartner;
let hallReservationId: string;
let tableReservationId: string;
let orderEA: string;
let orderSU: string;
let productEA: { id: string; name: string };
let piecePath: string | null = null;

after(async () => {
    try {
        if (piecePath) {
            const { error } = await service.storage.from('partner_documents').remove([piecePath]);
            if (error) throw new Error(`retrait de la pièce de test ${piecePath} : ${error.message}`);
        }
    } finally {
        await assertLot9terInvariants('securite-ecritures-services-9ter');
    }
});

/** Lot 9 quater (A6) : blocage GoTrue levé le temps de `fn`, puis reposé (100 ans, comme le trigger du statut). */
async function withBanLifted(userId: string, fn: () => Promise<void>): Promise<void> {
    const { error } = await service.auth.admin.updateUserById(userId, { ban_duration: 'none' });
    assert.equal(error, null, `déblocage temporaire : ${error?.message}`);
    try {
        await fn();
    } finally {
        const { error: banErr } = await service.auth.admin.updateUserById(userId, { ban_duration: '876000h' });
        assert.equal(banErr, null, `blocage reposé : ${banErr?.message}`);
    }
}

/** Nouvelle connexion par mot de passe avec la clé anon seule : précondition explicite qu'elle réussit. */
async function signIn(user: Pick<Buyer, 'email' | 'userId'>, who: string): Promise<Signed> {
    const c = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });
    let { data, error } = await c.auth.signInWithPassword({ email: await gotrueEmail(user.email), password: STRONG_PASSWORD });
    if (error && /banned/i.test(error.message)) {
        // Lot 9 quater (A6 : AUD-06) : GoTrue refuse maintenant toute connexion d'un compte suspendu (constaté ici). Pour
        // éprouver la RLS avec un jeton encore valable (session ouverte avant la suspension), le blocage est levé le temps
        // de la connexion puis reposé ; users.status reste SUSPENDU. Modification signalée au rapport.
        await withBanLifted(user.userId, async () => { ({ data, error } = await c.auth.signInWithPassword({ email: await gotrueEmail(user.email), password: STRONG_PASSWORD })); });
    }
    assert.equal(error, null, `précondition : nouvelle connexion de ${who} réussie : ${error?.message}`);
    assert.ok(data.session, `précondition : session ouverte pour ${who}`);
    // Contre-vérification du lot 9 quinquies (point 1 ; modification signalée au rapport) : is_admin() exige en base le code
    // administrateur de la session ; il est posé ici pour que les témoins actifs lisent, et que le refus des comptes suspendus
    // reste éprouvé avec un code valable
    await stepUpTestSession(data.session.access_token);
    return { client: c, userId: user.userId };
}

function assertDenied42501(error: { code?: string; message?: string } | null, what: string): void {
    assert.equal(error?.code, '42501', `${what} : refus 42501 attendu, obtenu ${error ? `code=${error.code} ${error.message}` : 'aucune erreur (écriture REST acceptée)'}`);
}

async function rowOf(table: string, id: string): Promise<Row> {
    const { data, error } = await service.from(table).select('*').eq('id', id).single();
    assert.equal(error, null, `relecture ${table} ${id} : ${error?.message}`);
    return data as Row;
}

async function countWhere(table: string, filters: Record<string, string>): Promise<number> {
    let q = service.from(table).select('id', { count: 'exact', head: true });
    for (const [k, v] of Object.entries(filters)) q = q.eq(k, v);
    const { count, error } = await q;
    assert.equal(error, null, `${table} : ${error?.message}`);
    return count ?? 0;
}

async function statusSet(partner: TestPartner, status: string, reason?: string): Promise<void> {
    const p: Row = { partner_id: partner.partnerId, actor_id: await superadminId(), status };
    if (reason) p.reason = reason;
    const { data, error } = await service.rpc('partner_status_set', { p });
    assert.equal(error, null, `partner_status_set ${status} : ${error?.message}`);
    assert.equal((data as Row | null)?.ok, true, `partner_status_set ${status} refusé : ${JSON.stringify(data)}`);
}

async function suspendAccount(userId: string): Promise<void> {
    const { data, error } = await service.rpc('admin_user_status_set', {
        p: { user_id: userId, actor_id: await superadminId(), status: 'SUSPENDU', reason: SUSPEND_REASON },
    });
    assert.equal(error, null, `admin_user_status_set : ${error?.message}`);
    assert.equal((data as Row | null)?.ok, true, `suspension du compte refusée : ${JSON.stringify(data)}`);
    const { data: u, error: uErr } = await service.from('users').select('status').eq('id', userId).single();
    assert.equal(uErr, null, uErr?.message);
    assert.equal(u.status, 'SUSPENDU', 'précondition : compte SUSPENDU');
}

/** Salle et table neuves à chaque montage : aucune réservation concurrente, un décalage fixe suffit. */
let dayOffset = 400;
function futureDate(): string {
    dayOffset += 1;
    return new Date(Date.now() + dayOffset * 24 * 3600_000).toISOString().slice(0, 10);
}

async function createOrder(partner: TestPartner): Promise<string> {
    const { data, error } = await service.from('orders').insert({
        order_number: `CMD-9TER-${randomUUID()}`,
        client_id: client.userId, partner_id: partner.partnerId,
        subtotal: 3000, total_amount: 3000, paid_amount: 0, balance_amount: 3000,
        payment_type: 'INTEGRAL', delivery_mode: 'RETRAIT', order_status: 'EN_ATTENTE', payment_status: 'PENDING',
    }).select('id').single();
    assert.equal(error, null, `commande : ${error?.message}`);
    return String(data.id);
}

before(async () => {
    client = await newBuyer('9t1-svc-client');
    pEA = await newPartner('9t1-svc-ea');
    {
        const { error } = await service.from('partners').update({ status: 'EN_ATTENTE', is_verified: false }).eq('id', pEA.partnerId);
        assert.equal(error, null, `fiche EN_ATTENTE : ${error?.message}`);
        const { error: uErr } = await service.from('users').update({ status: 'EN_ATTENTE' }).eq('id', pEA.userId);
        assert.equal(uErr, null, `compte EN_ATTENTE : ${uErr?.message}`);
    }
    pSU = await newPartner('9t1-svc-su');
    await statusSet(pSU, 'SUSPENDU', 'Suspension de test du lot 9 ter');
    p2 = await newPartner('9t1-svc-p2');

    const { data: hall, error: hallErr } = await service.from('halls').insert({
        partner_id: p2.partnerId, name: `TEST Salle 9 ter ${randomUUID().slice(0, 8)}`, capacity: 100,
        price_per_day: 50_000, deposit_percentage: 100, city: 'Dakar', is_active: true,
    }).select('id').single();
    assert.equal(hallErr, null, `salle : ${hallErr?.message}`);
    const day = futureDate();
    const { data: hr, error: hrErr } = await service.from('hall_reservations').insert({
        hall_id: hall.id, client_id: client.userId, partner_id: p2.partnerId,
        start_date: day, end_date: day, total_amount: 50_000, deposit_amount: 50_000, balance_amount: 0,
        status: 'EN_ATTENTE', payment_status: 'PENDING',
    }).select('id').single();
    assert.equal(hrErr, null, `réservation de salle : ${hrErr?.message}`);
    hallReservationId = String(hr.id);

    // Lot 11a (modification signalée au rapport) : une réservation de table ne s'écrit plus directement (aide commune)
    tableReservationId = (await tableReservationFixture({ partnerId: p2.partnerId, clientId: client.userId, date: futureDate(), depositPerPerson: 5_000 })).reservationId;

    const { data: product, error: prodErr } = await service.from('products').insert({
        partner_id: pEA.partnerId, name: `TEST Plat 9 ter ${randomUUID().slice(0, 8)}`, price: 3000, status: 'DISPONIBLE',
    }).select('id, name').single();
    assert.equal(prodErr, null, `produit : ${prodErr?.message}`);
    productEA = { id: String(product.id), name: String(product.name) };
    orderEA = await createOrder(pEA);
    orderSU = await createOrder(pSU);

    piecePath = `${pEA.userId}/piece-9ter.pdf`;
    const { error: upErr } = await service.storage.from('partner_documents').upload(piecePath, MINIMAL_PDF, { contentType: 'application/pdf', upsert: true });
    assert.equal(upErr, null, `pièce de test : ${upErr?.message}`);
});

describe('9t.1 — écritures REST des services : refusées à tous', () => {
    test('client : PATCH des montants, du paiement, du statut ou du partenaire de sa réservation de salle → 42501, ligne identique', async () => {
        const c = await signIn(client, 'la cliente');
        const snapshot = await rowOf('hall_reservations', hallReservationId);
        for (const patch of [{ deposit_amount: 100, balance_amount: 0 }, { payment_status: 'SUCCESS', status: 'CONFIRMEE' }, { partner_id: pEA.partnerId }]) {
            const { error } = await c.client.from('hall_reservations').update(patch).eq('id', hallReservationId);
            assertDenied42501(error, `client : PATCH hall_reservations ${JSON.stringify(patch)}`);
        }
        assert.deepEqual(await rowOf('hall_reservations', hallReservationId), snapshot, 'réservation de salle inchangée');
    });

    test('client : PATCH de sa réservation de table → 42501', async () => {
        const c = await signIn(client, 'la cliente');
        const snapshot = await rowOf('table_reservations', tableReservationId);
        for (const patch of [{ deposit_amount: 0 }, { payment_status: 'SUCCESS' }]) {
            const { error } = await c.client.from('table_reservations').update(patch).eq('id', tableReservationId);
            assertDenied42501(error, `client : PATCH table_reservations ${JSON.stringify(patch)}`);
        }
        assert.deepEqual(await rowOf('table_reservations', tableReservationId), snapshot, 'réservation de table inchangée');
    });

    test('client : ajout d’une ligne à sa commande → 42501, aucune ligne', async () => {
        const c = await signIn(client, 'la cliente');
        const { error } = await c.client.from('order_items').insert({
            order_id: orderEA, product_id: productEA.id, product_name: productEA.name, quantity: 10, unit_price: 0, total_price: 0,
        });
        assertDenied42501(error, 'client : POST order_items');
        assert.equal(await countWhere('order_items', { order_id: orderEA }), 0, 'aucune ligne de commande');
    });

    test('partenaire en attente, partenaire suspendue : PATCH de commande (payée, montant, client) → 42501', async () => {
        for (const [who, partner, orderId] of [['partenaire en attente', pEA, orderEA], ['partenaire suspendue', pSU, orderSU]] as const) {
            const s = await signIn(partner, who);
            const snapshot = await rowOf('orders', orderId);
            for (const patch of [{ payment_status: 'SUCCESS', paid_amount: 3000, balance_amount: 0 }, { total_amount: 1 }, { client_id: partner.userId }]) {
                const { error } = await s.client.from('orders').update(patch).eq('id', orderId);
                assertDenied42501(error, `${who} : PATCH orders ${JSON.stringify(patch)}`);
            }
            assert.deepEqual(await rowOf('orders', orderId), snapshot, `${who} : commande inchangée`);
        }
    });

    test('partenaire en attente, partenaire suspendue : création de salle, produit, zone, table, catégorie de produits, activité → 42501, aucune ligne', async () => {
        for (const [who, partner] of [['partenaire en attente', pEA], ['partenaire suspendue', pSU]] as const) {
            const s = await signIn(partner, who);
            const tag = `REST 9 ter ${randomUUID().slice(0, 8)}`;
            const attempts: Array<[string, Row, Record<string, string>]> = [
                ['halls', { partner_id: partner.partnerId, name: tag, capacity: 10, price_per_day: 0 }, { partner_id: partner.partnerId, name: tag }],
                ['products', { partner_id: partner.partnerId, name: tag, price: 0 }, { partner_id: partner.partnerId, name: tag }],
                ['restaurant_zones', { partner_id: partner.partnerId, name: tag }, { partner_id: partner.partnerId, name: tag }],
                ['restaurant_tables', { partner_id: partner.partnerId, table_number: tag, capacity: 2 }, { partner_id: partner.partnerId, table_number: tag }],
                ['product_categories', { partner_id: partner.partnerId, name: tag }, { partner_id: partner.partnerId, name: tag }],
                ['partner_activities', { partner_id: partner.partnerId, activity_type: 'SALLE' }, { partner_id: partner.partnerId, activity_type: 'SALLE' }],
            ];
            for (const [table, row, lookup] of attempts) {
                const { error } = await s.client.from(table).insert(row);
                assertDenied42501(error, `${who} : POST ${table}`);
                assert.equal(await countWhere(table, lookup), 0, `${who} : aucune ligne ${table}`);
            }
        }
    });

    test('ADMIN suspendu (nouvelle connexion) : valider une fiche, écrire paiements, retraits et remboursements par REST → 42501', async () => {
        const admin = await newAdminWith([], { label: '9t1-adm-susp' });
        await suspendAccount(admin.userId);
        const a = await signIn(admin, 'l’ADMIN suspendu');

        const { error: pErr } = await a.client.from('partners').update({ status: 'VALIDE' }).eq('id', pEA.partnerId);
        assertDenied42501(pErr, 'ADMIN suspendu : PATCH partners.status = VALIDE');
        assert.equal((await rowOf('partners', pEA.partnerId)).status, 'EN_ATTENTE', 'fiche toujours EN_ATTENTE');

        const pay = await a.client.from('payments').update({ status: 'SUCCESS', partner_payout_amount: 1 }).eq('id', ZERO_UUID);
        assertDenied42501(pay.error, 'ADMIN suspendu : PATCH payments');
        const wd = await a.client.from('withdrawals').update({ status: 'PAID' }).eq('id', ZERO_UUID);
        assertDenied42501(wd.error, 'ADMIN suspendu : PATCH withdrawals');
        const rf = await a.client.from('refunds').delete().eq('id', ZERO_UUID);
        assertDenied42501(rf.error, 'ADMIN suspendu : DELETE refunds');
    });

    test('D3 et C1 : ADMIN et SUPERADMIN, actifs puis suspendus, ne lisent en direct ni les comptes, ni les fiches en attente, ni les pièces, ni le journal ; la suspension retire leur pouvoir', async () => {
        // Témoins : les quatre objets existent (lus par le serveur), un résultat vide est donc un refus
        assert.equal(await countWhere('users', { id: client.userId }), 1, 'témoin : le compte existe');
        assert.equal(await countWhere('partners', { id: pEA.partnerId }), 1, 'témoin : la fiche en attente existe');
        assert.ok(await countWhere('audit_logs', { object_id: pEA.partnerId }) >= 1, 'témoin : le journal a une ligne sur la fiche');
        const served = await service.storage.from('partner_documents').download(piecePath!);
        assert.ok(served.error === null && served.data !== null, `témoin : la pièce existe (${served.error?.message})`);

        const reads = async (s: Signed): Promise<{ users: number; partners: number; journal: number; piece: boolean }> => {
            const count = async (table: string, column: string, value: string): Promise<number> => {
                const r = await s.client.from(table).select('id').eq(column, value);
                assert.equal(r.error, null, `lecture ${table} : ${r.error?.message}`);
                return (r.data ?? []).length;
            };
            const d = await s.client.storage.from('partner_documents').download(piecePath!);
            return {
                users: await count('users', 'id', client.userId), partners: await count('partners', 'id', pEA.partnerId),
                journal: await count('audit_logs', 'object_id', pEA.partnerId), piece: d.error === null && d.data !== null,
            };
        };
        const power = async (s: Signed, fn: 'is_admin' | 'is_superadmin'): Promise<boolean> => {
            const r = await s.client.rpc(fn);
            assert.equal(r.error, null, `${fn} : ${r.error?.message}`);
            return r.data as boolean;
        };
        const nothing = { users: 0, partners: 0, journal: 0, piece: false };
        for (const [role, fn, label] of [['ADMIN', 'is_admin', '9t1-adm-d3'], ['SUPERADMIN', 'is_superadmin', '9t1-sup-d3']] as const) {
            const account = await newAdminWith([], role === 'ADMIN' ? { label } : { role, label });
            const active = await signIn(account, `le compte ${role} actif`);
            assert.equal(await power(active, fn), true, `témoin : ${fn}() vrai pour un ${role} actif`);
            assert.deepEqual(await reads(active), nothing, `C1 : un ${role} actif ne lit rien en direct`);
            await suspendAccount(account.userId);
            const suspended = await signIn(account, `le compte ${role} suspendu`);
            assert.equal(await power(suspended, fn), false, `D3 : ${fn}() faux pour un ${role} suspendu`);
            assert.deepEqual(await reads(suspended), nothing, `D3 : un ${role} suspendu ne lit rien en direct`);
        }
    });
});

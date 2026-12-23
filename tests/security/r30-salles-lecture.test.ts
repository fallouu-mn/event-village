/**
 * R30 — Lot 10a (C3) : données personnelles des réservations de salle et visibilité des salles, par la REST avec le
 * jeton de chacun (clé anon + jeton de session), jamais la clé de service.
 *  - réservations : le client voit les siennes ; la salle celles de ses salles ; un autre client, une autre salle,
 *    un visiteur et un administrateur sans le code administrateur ne voient rien ; un administrateur avec le code voit ;
 *  - salles : plus aucune lecture REST, pour personne (contre-vérification de la carte B3, T1 : docs/audit-carte-b3.md ;
 *    modification signalée au rapport du lot Carte B3) ; avant : un visiteur voyait les salles validées, la propriétaire
 *    les siennes en attente ;
 *  - aucune écriture REST (insertion, mise à jour) sur halls ni hall_reservations.
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { assertLot10aInvariants } from '../helpers/lot10a-invariants';
import { newAdmin } from '../parcours/notif-helpers';
import { service } from '../parcours/paiement-helpers';
import { decideHall, newBuyer, newHall, newPartner, openHallsService, reserveRpc, type Buyer, type TestPartner } from '../parcours/l10a-helpers';

function clientOf(token: string | null): SupabaseClient {
    return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
        ...(token ? { global: { headers: { Authorization: `Bearer ${token}` } } } : {}),
    });
}

async function visibleReservations(token: string | null, ids: string[]): Promise<string[]> {
    const { data, error } = await clientOf(token).from('hall_reservations').select('id').in('id', ids);
    if (error) return [];
    return (data ?? []).map((r) => String(r.id)).sort();
}

async function visibleHalls(token: string | null, ids: string[]): Promise<string[]> {
    const { data, error } = await clientOf(token).from('halls').select('id').in('id', ids);
    if (error) return [];
    return (data ?? []).map((r) => String(r.id)).sort();
}

let restore: () => Promise<void>;
let owner: TestPartner;
let otherPartner: TestPartner;
let alice: Buyer;
let bob: Buyer;
let aliceRes: string;
let bobRes: string;
let validated: string;
let pending: string;
let refused: string;

before(async () => {
    restore = await openHallsService();
    owner = await newPartner('r30-salle');
    otherPartner = await newPartner('r30-autre');
    alice = await newBuyer('r30-alice');
    bob = await newBuyer('r30-bob');
    validated = await newHall(owner);
    pending = await newHall(owner, { validate: false });
    refused = await newHall(owner, { validate: false });
    await decideHall(refused, 'REFUSER', 'Photos manquantes.');
    aliceRes = String((await reserveRpc(alice, validated, { startInDays: 70 })).reservation_id);
    bobRes = String((await reserveRpc(bob, validated, { startInDays: 71 })).reservation_id);
});

after(async () => {
    await restore();
    await assertLot10aInvariants('r30-salles-lecture');
});

describe('R30 — réservations de salle : chacun ne lit que ce qui le regarde', () => {
    test('le client voit la sienne seulement', async () => {
        assert.deepEqual(await visibleReservations(alice.accessToken, [aliceRes, bobRes]), [aliceRes]);
        assert.deepEqual(await visibleReservations(bob.accessToken, [aliceRes, bobRes]), [bobRes]);
    });
    // Contre-vérification du lot 10b (T5, modification signalée au rapport) : la salle ne lit plus ses réservations par la
    // REST (ses écrans passent par les routes serveur, qui cachent la note et le téléphone avant paiement)
    test('la salle ne lit plus ses réservations par la REST ; une autre salle ne voit rien', async () => {
        assert.deepEqual(await visibleReservations(owner.accessToken, [aliceRes, bobRes]), []);
        assert.deepEqual(await visibleReservations(otherPartner.accessToken, [aliceRes, bobRes]), []);
    });
    test('un visiteur ne voit rien', async () => {
        assert.deepEqual(await visibleReservations(null, [aliceRes, bobRes]), []);
    });
    // Lot B1 (C1, modification signalée au rapport) : l'administration lit les réservations par les routes du site, jamais en
    // direct. Témoin : son jeton a bien passé le code administrateur (is_admin()).
    test('un administrateur ne voit rien par la REST, avec ou sans le code administrateur, ni un super-administrateur', async () => {
        const admin = await newAdmin('r30-admin', ['events.read']);
        const superadmin = await newAdmin('r30-super', [], { role: 'SUPERADMIN' });
        for (const [who, token] of [['ADMIN events.read', admin.accessToken], ['SUPERADMIN', superadmin.accessToken]] as const) {
            const power = await clientOf(token).rpc('is_admin');
            assert.deepEqual([power.error, power.data], [null, true], `témoin : ${who} a passé le code administrateur`);
            assert.deepEqual(await visibleReservations(token, [aliceRes, bobRes]), [], `${who}, avec le code`);
        }
        // Lot B1 (C1) : l'administration ne lit plus rien en direct, avec ou sans code. Ce cas prouve le refus, plus le rôle du
        // code : celui-ci est prouvé par lot9quinquies-cv-admin-rest (a à d) et cvf3d-6-inactivite.
        const bare = await newBuyer('r30-admin-sans-code');
        const { error } = await service.from('user_roles').upsert([{ user_id: bare.userId, role: 'ADMIN' }], { onConflict: 'user_id,role' });
        assert.equal(error, null, error?.message);
        // Les sessions de test passent le code administrateur par défaut (newBuyer) : code retiré pour ce compte
        const { error: delErr } = await service.from('admin_session_codes').delete().eq('user_id', bare.userId);
        assert.equal(delErr, null, delErr?.message);
        assert.deepEqual(await visibleReservations(bare.accessToken, [aliceRes, bobRes]), [], 'sans le code administrateur');
    });
});

// Contre-vérification de la carte B3 (T1, modification signalée au rapport du lot Carte B3) : la REST de halls est fermée
// aux rôles publics (validated_by, partner_id y étaient lisibles) ; les écrans passent par les routes du serveur.
describe('R30 — salles : plus aucune lecture REST (contre-vérification de la carte B3, T1)', () => {
    test('un visiteur et un client ne voient aucune salle, même validée', async () => {
        assert.deepEqual(await visibleHalls(null, [validated, pending, refused]), []);
        assert.deepEqual(await visibleHalls(alice.accessToken, [validated, pending, refused]), []);
    });
    test('la propriétaire ne voit aucune de ses salles par la REST (les routes du serveur les lui donnent)', async () => {
        assert.deepEqual(await visibleHalls(owner.accessToken, [validated, pending, refused]), []);
    });
});

describe('R30 — aucune écriture REST sur les salles ni les réservations', () => {
    test('insertion et mise à jour refusées, même par la propriétaire ou le client', async () => {
        const ins = await clientOf(alice.accessToken).from('hall_reservations').insert({
            hall_id: validated, client_id: alice.userId, partner_id: owner.partnerId, start_date: '2030-01-01', end_date: '2030-01-01', total_amount: 1,
        });
        assert.ok(ins.error, 'insertion d’une réservation acceptée');
        const upd = await clientOf(owner.accessToken).from('hall_reservations').update({ booking_state: 'PAYEE', paid_amount: 1 }).eq('id', aliceRes).select('id');
        assert.ok(upd.error || (upd.data ?? []).length === 0, 'mise à jour d’une réservation acceptée');
        const hallUpd = await clientOf(owner.accessToken).from('halls').update({ validation_status: 'VALIDEE' }).eq('id', pending).select('id');
        assert.ok(hallUpd.error || (hallUpd.data ?? []).length === 0, 'validation de sa propre salle acceptée');
    });
});

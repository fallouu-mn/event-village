/**
 * Lot 9 bis, tâche 11 (R71 ; contrat 5.11, B33, 4.2) — seul le SUPERADMIN crée ou promeut un admin : l'ajout ET le
 * retrait du rôle ADMIN, et la suspension d'un compte ADMIN, sont réservés au SUPERADMIN (403
 * ADMIN_ROLE_SUPERADMIN_ONLY « Seul un super-administrateur peut créer un administrateur ou changer ce rôle. », contrôlé AVANT
 * toute création de compte GoTrue). Même règle en base dans user_roles_set (acteur en paramètre).
 *
 * Acteurs : un ADMIN muni de users.write (la permission de la route), un SUPERADMIN. Cibles : comptes neufs.
 *
 * Rouge avant correctif (fix(9b.11)) : POST /api/admin/users ne refuse que la cible SUPERADMIN, en lisant le rôle
 * hérité users.role (app/api/admin/users/route.ts:121) ; PATCH et user_roles_set n'interdisent que SUPERADMIN
 * (M/20261102000002:449-451) ; la suspension d'un ADMIN par un ADMIN passe (route.ts:300-302) : 200 partout.
 * Verts dès l'écriture (témoins, signalés) : le SUPERADMIN crée, promeut, rétrograde et suspend ; l'ADMIN users.write
 * donne toujours le rôle CONTROLEUR. Leur garde-fou : les cas rouges du même fichier.
 * Fin de suite : assertLot9bisInvariants.
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { assertLot9bisInvariants } from '../helpers/lot9bis-invariants';
import { randomEmail, randomSenegalPhone } from './helpers';
import { newBuyer, service, type Buyer } from './paiement-helpers';
import { jsonRequest } from './finance-helpers';
import type { RouteResult } from './acces-helpers';
import { invoke, routeHandler, show } from './pilotage-helpers';
import { newAdminWith } from './terrain-helpers';
import { markEmailVerified, type TestAdmin } from './notif-helpers';
import { changeRoleByScreen, confirmIdentity } from './f3d-helpers';

after(async () => {
    await assertLot9bisInvariants('droits-admin-9bis');
});

const ROUTE = '../../app/api/admin/users/route';
// Design 1c (point 3) : « super-administrateur » partout (décision de l'utilisateur) ; même exigence, texte exact.
const ONLY_SUPER = 'Seul un super-administrateur peut créer un administrateur ou changer ce rôle.';
const REASON = 'Test lot 9 bis : rôle administrateur réservé au superadmin';

let writer: TestAdmin;
let superadmin: TestAdmin;

before(async () => {
    writer = await newAdminWith(['users.read', 'users.write'], { label: 'r71-ecrit' });
    superadmin = await newAdminWith([], { role: 'SUPERADMIN', label: 'r71-super' });
});

function sameQuotes(v: unknown): string {
    return String(v ?? '').replace(/’/g, '\'');
}

async function postUser(token: string, body: Record<string, unknown>): Promise<RouteResult> {
    return invoke(await routeHandler(ROUTE, 'POST', 'POST /api/admin/users'), jsonRequest('/api/admin/users', 'POST', token, body));
}

async function patchUser(token: string, body: Record<string, unknown>): Promise<RouteResult> {
    return invoke(await routeHandler(ROUTE, 'PATCH', 'PATCH /api/admin/users'), jsonRequest('/api/admin/users', 'PATCH', token, body));
}

async function rolesOf(userId: string): Promise<string[]> {
    const { data, error } = await service.from('user_roles').select('role').eq('user_id', userId);
    assert.equal(error, null, `rôles : ${error?.message}`);
    return (data ?? []).map((r) => String(r.role)).sort();
}

async function statusOf(userId: string): Promise<string> {
    const { data, error } = await service.from('users').select('status').eq('id', userId).single();
    assert.equal(error, null, `statut : ${error?.message}`);
    return String(data.status);
}

async function accountsFor(phone: string, email: string): Promise<number> {
    const byPhone = await service.from('users').select('id', { count: 'exact', head: true }).in('phone', [phone, phone.replace(/^\+/, '')]);
    assert.equal(byPhone.error, null, `comptes par numéro : ${byPhone.error?.message}`);
    const byEmail = await service.from('users').select('id', { count: 'exact', head: true }).eq('email', email);
    assert.equal(byEmail.error, null, `comptes par email : ${byEmail.error?.message}`);
    return (byPhone.count ?? 0) + (byEmail.count ?? 0);
}

function newUserBody(role: string): Record<string, unknown> {
    // Lot 9 quinquies (A2, modification signalée) : plus de mot de passe saisi par l'admin (lien d'activation par SMS)
    return { firstName: 'Mame', lastName: 'Diarra', phone: randomSenegalPhone('76'), email: randomEmail('r71'), role };
}

function assertSuperOnly(res: RouteResult, what: string): void {
    assert.equal(res.status, 403, `R71 : ${what} → 403 attendu, ${show(res)}`);
    assert.equal(res.body.code, 'ADMIN_ROLE_SUPERADMIN_ONLY', `${what} : code du refus, ${show(res)}`);
    assert.equal(sameQuotes(res.body.error), sameQuotes(ONLY_SUPER), `${what} : texte du refus (contrat 4.2), ${show(res)}`);
}

async function anotherAdmin(label: string): Promise<TestAdmin> {
    return newAdminWith(['events.read'], { label });
}

describe('R71 — POST /api/admin/users : créer un administrateur', () => {
    test('ADMIN users.write crée un compte ADMIN → 403 ADMIN_ROLE_SUPERADMIN_ONLY, aucun compte GoTrue ni profil créé', async () => {
        const body = newUserBody('ADMIN');
        const res = await postUser(writer.accessToken, body);
        if (res.status === 200 && typeof res.body.userId === 'string') {
            assert.fail(`R71 : un ADMIN a créé un administrateur (compte ${res.body.userId}, rôles ${JSON.stringify(await rolesOf(res.body.userId))}) : ${show(res)}`);
        }
        assertSuperOnly(res, 'création d’un ADMIN par un ADMIN');
        assert.equal(await accountsFor(String(body.phone), String(body.email)), 0, 'refus avant createUser : aucun compte');
    });

    test('ADMIN users.write crée un compte SUPERADMIN → 403, aucun compte (règle existante, même refus)', async () => {
        const body = newUserBody('SUPERADMIN');
        const res = await postUser(writer.accessToken, body);
        assert.equal(res.status, 403, `création d’un SUPERADMIN par un ADMIN : ${show(res)}`);
        assert.equal(await accountsFor(String(body.phone), String(body.email)), 0, 'aucun compte');
    });

    test('témoin (vert dès l’écriture) : le SUPERADMIN nomme un ADMIN (compte client créé, adresse vérifiée, « Changer le rôle ») → 200, rôle ADMIN dans user_roles', async () => {
        // Contre-vérification de la finition 3d (T4 ; modification signalée au rapport) : créer un ADMIN exige le mot de passe et le code
        // administrateur de moins de 10 minutes.
        // Lot « administrateurs par e-mail » (modification signalée au rapport) : un compte neuf n'a pas d'adresse vérifiée,
        // la création directe d'un ADMIN est refusée (409 ADMIN_EMAIL_NOT_VERIFIED, aucun compte) ; le témoin passe par le
        // chemin permis : compte client, adresse vérifiée, puis « Changer le rôle ». Le rôle ADMIN reste posé à la fin.
        await confirmIdentity(superadmin);
        const direct = newUserBody('ADMIN');
        const refused = await postUser(superadmin.accessToken, direct);
        assert.deepEqual([refused.status, refused.body.code], [409, 'ADMIN_EMAIL_NOT_VERIFIED'], `création directe d’un ADMIN : ${show(refused)}`);
        assert.equal(await accountsFor(String(direct.phone), String(direct.email)), 0, 'création directe refusée : aucun compte');
        const res = await postUser(superadmin.accessToken, newUserBody('CLIENT'));
        assert.equal(res.status, 200, `création d’un compte client par le SUPERADMIN : ${show(res)}`);
        // Le compte créé porte l'adresse technique du numéro ; l'adresse saisie attend son lien (email_pending) : le
        // montage fait ce que fait le lien de vérification (adresse saisie devenue l'adresse du compte, vérifiée).
        const { data: pend, error: pendErr } = await service.from('users').select('email_pending').eq('id', String(res.body.userId)).single();
        assert.equal(pendErr, null, `adresse en attente : ${pendErr?.message}`);
        assert.ok(pend?.email_pending, 'adresse saisie en attente de vérification');
        const { error: verErr } = await service.from('users').update({ email: pend.email_pending, email_pending: null }).eq('id', String(res.body.userId));
        assert.equal(verErr, null, `adresse vérifiée (montage) : ${verErr?.message}`);
        await markEmailVerified(String(res.body.userId));
        const up = await changeRoleByScreen(superadmin.accessToken, String(res.body.userId), { role: 'ADMIN', reason: 'Témoin R71 : nomination' });
        assert.equal(up.status, 200, `nomination par le SUPERADMIN : ${JSON.stringify(up)}`);
        assert.ok((await rolesOf(String(res.body.userId))).includes('ADMIN'), 'rôle ADMIN posé');
    });
});

describe('R71 — PATCH /api/admin/users : promouvoir, rétrograder, suspendre un administrateur', () => {
    test('ADMIN users.write promeut un client ADMIN → 403 ADMIN_ROLE_SUPERADMIN_ONLY, rôles inchangés', async () => {
        const target = await newBuyer('r71-promu');
        const before = await rolesOf(target.userId);
        const res = await patchUser(writer.accessToken, { userId: target.userId, roles: ['CLIENT', 'ADMIN'] });
        assertSuperOnly(res, 'promotion ADMIN par un ADMIN');
        assert.deepEqual(await rolesOf(target.userId), before, 'rôles inchangés');
    });

    test('ADMIN users.write retire le rôle ADMIN à un autre admin → 403, rôles inchangés', async () => {
        const target = await anotherAdmin('r71-retrait');
        const before = await rolesOf(target.userId);
        assert.ok(before.includes('ADMIN'), 'précondition : la cible est ADMIN');
        const res = await patchUser(writer.accessToken, { userId: target.userId, roles: ['CLIENT'] });
        assertSuperOnly(res, 'retrait du rôle ADMIN par un ADMIN');
        assert.deepEqual(await rolesOf(target.userId), before, 'rôles inchangés');
    });

    test('ADMIN users.write suspend un compte ADMIN → 403 ADMIN_ROLE_SUPERADMIN_ONLY, statut inchangé (B33)', async () => {
        const target = await anotherAdmin('r71-suspendu');
        const res = await patchUser(writer.accessToken, { userId: target.userId, status: 'SUSPENDU', reason: REASON });
        assertSuperOnly(res, 'suspension d’un ADMIN par un ADMIN');
        assert.equal(await statusOf(target.userId), 'ACTIF', 'compte toujours ACTIF');
    });

    // Lot « Droits admin — A » (C4) : ancien attendu, 200 et rôle CONTROLEUR donné
    test('ADMIN users.write ne donne plus le rôle CONTROLEUR ni PARTENAIRE → 409, rôles inchangés', async () => {
        const target: Buyer = await newBuyer('r71-controleur');
        const before = await rolesOf(target.userId);
        for (const [role, code] of [['CONTROLEUR', 'CONTROLLER_ROLE_FOLLOWS_INVITATION'], ['PARTENAIRE', 'PARTNER_ROLE_FOLLOWS_SHEET']] as const) {
            const res = await patchUser(writer.accessToken, { userId: target.userId, roles: ['CLIENT', role] });
            assert.deepEqual([res.status, res.body.code], [409, code], `rôle ${role} par un ADMIN users.write : ${show(res)}`);
            assert.deepEqual(await rolesOf(target.userId), before, `${role} : rôles inchangés`);
        }
    });

    // Finition 3d (point 3 ; modification signalée au rapport) : promotion et rétrogradation par « Changer le rôle » (mot de
    // passe, code, motif) ; le PATCH n'accorde plus ni ne retire ADMIN (409 ROLE_SCREEN_REQUIRED) ; le statut ne change pas.
    test('témoin (vert dès l’écriture) : le SUPERADMIN promeut, rétrograde et suspend un ADMIN → 200', async () => {
        const target = await newBuyer('r71-super-cible');
        await markEmailVerified(target.userId); // lot « administrateurs par e-mail » (modification signalée au rapport) : adresse vérifiée
        await confirmIdentity(superadmin);
        const viaPatch = await patchUser(superadmin.accessToken, { userId: target.userId, roles: ['CLIENT', 'ADMIN'] });
        assert.deepEqual([viaPatch.status, viaPatch.body.code], [409, 'ROLE_SCREEN_REQUIRED'], `PATCH : ${show(viaPatch)}`);
        const up = await changeRoleByScreen(superadmin.accessToken, target.userId, { role: 'ADMIN', reason: 'Témoin R71 : promotion' });
        assert.equal(up.status, 200, `promotion par le SUPERADMIN : ${JSON.stringify(up)}`);
        assert.ok((await rolesOf(target.userId)).includes('ADMIN'), 'ADMIN ajouté');
        const susp = await patchUser(superadmin.accessToken, { userId: target.userId, status: 'SUSPENDU', reason: REASON });
        assert.equal(susp.status, 200, `suspension d’un ADMIN par le SUPERADMIN : ${show(susp)}`);
        assert.equal(await statusOf(target.userId), 'SUSPENDU');
        const back = await patchUser(superadmin.accessToken, { userId: target.userId, status: 'ACTIF', reason: REASON });
        assert.equal(back.status, 200, `réactivation par le SUPERADMIN : ${show(back)}`);
        const down = await changeRoleByScreen(superadmin.accessToken, target.userId, { role: 'CLIENT', reason: 'Témoin R71 : rétrogradation' });
        assert.equal(down.status, 200, `rétrogradation par le SUPERADMIN : ${JSON.stringify(down)}`);
        assert.deepEqual(await rolesOf(target.userId), ['CLIENT'], 'ADMIN retiré');
    });
});

describe('R71 — user_roles_set en direct (acteur en paramètre)', () => {
    async function rolesSet(userId: string, actorId: string, roles: string[]): Promise<Record<string, unknown>> {
        const { data, error } = await service.rpc('user_roles_set', { p: { user_id: userId, actor_id: actorId, roles } });
        assert.equal(error, null, `user_roles_set : ${error?.message}`);
        return data as Record<string, unknown>;
    }

    test('acteur ADMIN : ajout du rôle ADMIN → ADMIN_ROLE_SUPERADMIN_ONLY, retrait → même refus ; rôles inchangés', async () => {
        const client = await newBuyer('r71-rpc-client');
        const add = await rolesSet(client.userId, writer.userId, ['CLIENT', 'ADMIN']);
        assert.equal(add.ok, false, `R71 : ajout du rôle ADMIN par un ADMIN en base : ${JSON.stringify(add)}`);
        assert.equal(add.code, 'ADMIN_ROLE_SUPERADMIN_ONLY', JSON.stringify(add));
        assert.deepEqual(await rolesOf(client.userId), ['CLIENT'], 'rôles inchangés');

        const admin = await anotherAdmin('r71-rpc-admin');
        const before = await rolesOf(admin.userId);
        const remove = await rolesSet(admin.userId, writer.userId, ['CLIENT']);
        assert.equal(remove.ok, false, `R71 : retrait du rôle ADMIN par un ADMIN en base : ${JSON.stringify(remove)}`);
        assert.equal(remove.code, 'ADMIN_ROLE_SUPERADMIN_ONLY', JSON.stringify(remove));
        assert.deepEqual(await rolesOf(admin.userId), before, 'rôles inchangés');
    });

    // Contre-vérification de la finition 3d (T4 ; modification signalée au rapport) : le rôle ADMIN ne se donne plus en direct par
    // user_roles_set, même par un SUPERADMIN : seulement par « Changer le rôle » ou à la création du compte, avec mot de passe
    // et code (ROLE_SCREEN_REQUIRED sinon). Le témoin d'origine (ajout puis retrait acceptés) devient ce refus.
    test('acteur SUPERADMIN en direct : ajout puis retrait du rôle ADMIN refusés (ROLE_SCREEN_REQUIRED) ; rôles inchangés', async () => {
        const client = await newBuyer('r71-rpc-super');
        const add = await rolesSet(client.userId, superadmin.userId, ['CLIENT', 'ADMIN']);
        assert.deepEqual([add.ok, add.code], [false, 'ROLE_SCREEN_REQUIRED'], JSON.stringify(add));
        assert.deepEqual(await rolesOf(client.userId), ['CLIENT']);
        const admin = await anotherAdmin('r71-rpc-super-retrait');
        const before = await rolesOf(admin.userId);
        const remove = await rolesSet(admin.userId, superadmin.userId, ['CLIENT']);
        assert.deepEqual([remove.ok, remove.code], [false, 'ROLE_SCREEN_REQUIRED'], JSON.stringify(remove));
        assert.deepEqual(await rolesOf(admin.userId), before, 'rôles inchangés');
    });
});

/**
 * Lot 13g-1 (décision 1, conditions du feu vert) — la séparation des rôles est protégée EN BASE, pas
 * seulement dans les routes :
 *  - un ADMIN ne reçoit ni PARTENAIRE ni CONTROLEUR par écriture directe du rôle (trigger
 *    zzz_l13g1_user_roles_separation sur user_roles, refus 23514) ;
 *  - un PARTENAIRE ne reçoit pas ADMIN par écriture directe ;
 *  - la promotion d'un contrôleur en administrateur reste possible : la fonction de changement de
 *    rôle (controller_staff_promotion_apply, déclencheurs existants) retire d'abord le rôle
 *    CONTROLEUR et les affectations dans la même transaction, puis ce contrôle laisse passer
 *    (le déclencheur zzz_ passe après trg_user_roles_staff_promotion par ordre alphabétique).
 * Les promotions par l'écran et leurs refus (caisse ouverte) restent prouvés par
 * tests/parcours/cvf1c-t1-promotion.test.ts et cvf1c-t1-affectations-base.test.ts.
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { service, type SaleEvent } from './paiement-helpers';
import { newPartner, type TestPartner } from './finance-helpers';
import { newController } from './acces-helpers';
import { newAdmin } from './notif-helpers';
import { assignmentOf, freeEvent, rolesOf } from '../audit/cvf1-helpers';
import { assertFinition1Invariants } from '../helpers/finition1-invariants';

const GUARD_TEXT = 'Un compte administrateur ne peut pas aussi être partenaire ou contrôleur (lot 13g-1).';

let partner: TestPartner;
let ev: SaleEvent;

before(async () => {
    partner = await newPartner('l13g1-roles');
    ev = await freeEvent(partner, 'l13g1-roles', { startsInHours: 48 });
});

after(async () => {
    await assertFinition1Invariants('l13g1-roles-separation');
});

async function grantRole(userId: string, role: string) {
    return service.from('user_roles').upsert([{ user_id: userId, role }], { onConflict: 'user_id,role' });
}

describe('13g-1 — cumul de rôles refusé en base (écriture directe du rôle)', () => {
    test('ADMIN + PARTENAIRE direct : 23514, aucun rôle ajouté', async () => {
        const admin = await newAdmin('l13g1-cumul-partner', []);
        const { error } = await grantRole(admin.userId, 'PARTENAIRE');
        assert.ok(error, 'insertion du rôle PARTENAIRE acceptée pour un compte admin');
        assert.equal(error.code, '23514', `${error.code} ${error.message}`);
        assert.equal(error.message, GUARD_TEXT);
        assert.ok(!(await rolesOf(admin.userId)).includes('PARTENAIRE'), 'rôle PARTENAIRE présent malgré le refus');
    });

    test('ADMIN + CONTROLEUR direct : 23514, aucun rôle ajouté', async () => {
        const admin = await newAdmin('l13g1-cumul-controller', []);
        const { error } = await grantRole(admin.userId, 'CONTROLEUR');
        assert.ok(error, 'insertion du rôle CONTROLEUR acceptée pour un compte admin');
        assert.equal(error.code, '23514', `${error.code} ${error.message}`);
        assert.equal(error.message, GUARD_TEXT);
        assert.ok(!(await rolesOf(admin.userId)).includes('CONTROLEUR'), 'rôle CONTROLEUR présent malgré le refus');
    });

    test('PARTENAIRE + ADMIN direct : 23514, le compte reste partenaire sans rôle d’administration', async () => {
        const { error } = await grantRole(partner.userId, 'ADMIN');
        assert.ok(error, 'insertion du rôle ADMIN acceptée pour un compte partenaire');
        assert.equal(error.code, '23514', `${error.code} ${error.message}`);
        assert.equal(error.message, GUARD_TEXT);
        const roles = await rolesOf(partner.userId);
        assert.ok(roles.includes('PARTENAIRE'), 'rôle PARTENAIRE perdu malgré le refus');
        assert.ok(!roles.includes('ADMIN'), 'rôle ADMIN présent malgré le refus');
    });
});

describe('13g-1 — la promotion retire d’abord le rôle de contrôleur (même transaction), puis donne l’administration', () => {
    test('contrôleur promu administrateur par écriture directe du rôle : nettoyage complet, aucun refus du garde', async () => {
        const ctrl = await newController(partner, ev.eventId, { label: 'l13g1-promo' });
        assert.ok(await assignmentOf(ev.eventId, ctrl.userId), 'précondition : affectation du contrôleur');
        assert.ok((await rolesOf(ctrl.userId)).includes('CONTROLEUR'), 'précondition : rôle CONTROLEUR');

        const { error } = await grantRole(ctrl.userId, 'ADMIN');
        assert.equal(error, null, `promotion directe refusée : ${error?.message}`);

        const roles = await rolesOf(ctrl.userId);
        assert.ok(roles.includes('ADMIN'), `rôle ADMIN absent après promotion : ${roles.join(', ')}`);
        assert.ok(!roles.includes('CONTROLEUR'), 'rôle CONTROLEUR gardé après la promotion');
        assert.equal(await assignmentOf(ev.eventId, ctrl.userId), null, 'affectation gardée après la promotion');
    });
});

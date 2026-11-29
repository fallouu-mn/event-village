/**
 * Lot 13c-1 — faille signalée en tête du rapport : le code de parrainage d'un nouveau compte était « EV- » suivi des six
 * derniers chiffres de son numéro (0011_referral_codes.sql:18-45). Chaque lien partagé montrait six chiffres du numéro du
 * parrain, et un numéro suffisait à deviner le code (puis, à l'inscription, à savoir si ce numéro a un compte).
 * Décision du client du 28/11 : les nouveaux codes n'ont plus aucun lien avec le numéro.
 * Rouge sur main (code = EV-<6 derniers chiffres>), vert après la migration 20270110000001_l13c1_codes.sql.
 * Aucune écriture hors des comptes de test : invariants de la recette à la fin.
 */
import '../helpers/env';
import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { assertRecetteInvariants } from '../helpers/recette-invariants';
import { newBuyer, service } from './paiement-helpers';

after(async () => {
    await assertRecetteInvariants('l13c1-faille-code-numero');
});

test('le code d’un nouveau compte ne contient rien de son numéro', async () => {
    for (let i = 0; i < 3; i += 1) {
        const u = await newBuyer(`l13c1-faille-${i}`);
        const { data, error } = await service.from('users').select('referral_code').eq('id', u.userId).single();
        assert.equal(error, null, error?.message);
        const code = String(data!.referral_code);
        console.log(`[L13C1-FAILLE] numéro …${u.phoneE164.slice(-6)} → code ${code}`);
        assert.ok(!code.includes(u.phoneE164.slice(-6)), `le code ${code} contient les six derniers chiffres du numéro`);
        assert.doesNotMatch(code, /^EV-\d+$/, `code tiré du numéro : ${code}`);
    }
});

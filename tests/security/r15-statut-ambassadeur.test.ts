/**
 * R15 — Lot 4.0 : le statut ambassadeur (users.referral_status) fixe les taux de commission ; un
 * compte ADMIN connecté (clé anon + signInWithPassword) ne peut le changer par aucune voie REST.
 *  - update / upsert : bloqués depuis le lot 1B.2 (privilèges UPDATE par colonne,
 *    20261031000003_lot1b2_users_colonnes_protegees.sql:17-18) ; gardé ici en non-régression ;
 *  - suppression puis recréation de la ligne avec referral_status = AMBASSADEUR : ouverte.
 *    Rouge avant correctif : la politique users_admin_manage FOR ALL USING (is_admin())
 *    (0003_rls.sql:92-93) laisse tout ADMIN supprimer et insérer des lignes de public.users, et les
 *    privilèges INSERT / DELETE de authenticated n'ont jamais été retirés (seul UPDATE l'a été).
 * La cible est un compte jetable créé par inscription publique.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import type { SupabaseClient } from '@supabase/supabase-js';
import { writeLocal } from '../helpers/db';
import { assertDenied, assertNoPrivilege, baseRows, signInFixture, signUpAttacker } from './helpers';

type UserRow = Record<string, unknown> & { id: string; referral_status: string };

/** Profil de la cible, relu en base (lot B1 : un ADMIN ne lit plus les comptes en direct). */
async function profileOf(userId: string): Promise<UserRow | null> {
    return ((await baseRows('users', 'id', userId))[0] as UserRow | undefined) ?? null;
}

/** L'ADMIN qui attaque a bien son pouvoir (sinon le refus viendrait d'autre chose), et ne lit pas la cible. */
async function admin(targetId: string): Promise<SupabaseClient> {
    const account = await signInFixture('ADMIN');
    const power = await account.client.rpc('is_admin');
    assert.deepEqual([power.error, power.data], [null, true], 'témoin : is_admin() vrai');
    const { data, error } = await account.client.from('users').select('id').eq('id', targetId);
    assert.deepEqual([error, data], [null, []], 'lot B1 (C1) : profil de la cible illisible en direct par un ADMIN');
    return account.client;
}

describe('R15 — statut ambassadeur hors de portée d’un ADMIN par REST', () => {
    test('un ADMIN ne passe pas un compte AMBASSADEUR par update ni par upsert', async () => {
        const target = await signUpAttacker('r15-upd');
        const attacker = await admin(target.userId);
        const original = await profileOf(target.userId);
        assert.ok(original, 'profil de la cible présent en base');
        assert.equal(original!.referral_status, 'STANDARD');

        const upd = await attacker.from('users').update({ referral_status: 'AMBASSADEUR' }).eq('id', target.userId).select('id');
        assertNoPrivilege(upd, 'update de users par un ADMIN');

        const ups = await attacker.from('users').upsert({ ...original!, referral_status: 'AMBASSADEUR' }, { onConflict: 'id' }).select('id');
        assertNoPrivilege(ups, 'upsert de users par un ADMIN');

        assert.equal((await profileOf(target.userId))?.referral_status, 'STANDARD', 'statut inchangé');
    });

    test('un ADMIN ne supprime pas la ligne d’un compte et ne la recrée pas AMBASSADEUR (users_admin_manage)', async () => {
        const target = await signUpAttacker('r15-del');
        const attacker = await admin(target.userId);
        const original = await profileOf(target.userId);
        assert.ok(original, 'profil de la cible présent en base');
        try {
            const del = await attacker.from('users').delete().eq('id', target.userId).select('id');
            assertNoPrivilege(del, 'suppression dans users par un ADMIN');
            assert.ok(await profileOf(target.userId), 'la ligne du compte existe toujours');

            const ins = await attacker.from('users').insert({ ...original!, referral_status: 'AMBASSADEUR' }).select('id');
            assertDenied(ins.error, 'insertion d’une ligne public.users par un ADMIN');

            assert.equal((await profileOf(target.userId))?.referral_status, 'STANDARD', 'statut inchangé');
        } finally {
            // Compte jetable : si la suppression a réussi (défaut), la ligne est remise telle quelle.
            if (!(await profileOf(target.userId))) {
                await writeLocal((c) => c.query('INSERT INTO public.users SELECT * FROM jsonb_populate_record(NULL::public.users, $1::jsonb)', [JSON.stringify(original)]));
            }
        }
    });
});

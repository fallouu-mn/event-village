/**
 * R17 — Lot 5, sécurité urgente A7 : un ADMIN connecté (clé anon + signInWithPassword) ne change pas
 * events.status par l'API REST, ni par UPDATE ni par UPSERT. Le statut ne change que par une
 * transition (RPC event_transition, section D4 du contrat) : la garde D3 (trigger BEFORE UPDATE,
 * ERRCODE EV422) refuse toute autre modification, y compris par la politique events_admin_manage.
 *
 * Rouge avant correctif : events_admin_manage (FOR ALL USING is_admin() WITH CHECK is_admin(),
 * supabase/migrations/20261031000005_lot1b4_partenaire_ecritures.sql:21-22) laisse l'ADMIN écrire
 * n'importe quel statut par REST, et aucun trigger ne garde events.status.
 *
 * Cible : le brouillon du seed A_BROUILLON, vers des statuts non publics (VALIDE, EN_ATTENTE), pour ne
 * rien exposer pendant le test. Si une écriture passe (base non corrigée), le statut d'origine est remis en base dans un
 * finally. Lot B1 (C1) : l'ADMIN ne lit plus le brouillon en direct ; l'état est relu en base.
 * (Clé anon + signInWithPassword uniquement.)
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import type { SupabaseClient } from '@supabase/supabase-js';
import { FIXTURE_EVENTS } from '../helpers/fixture-data';
import { writeLocal } from '../helpers/db';
import { assertNoPrivilege, baseRows, signInFixture } from './helpers';

type Row = Record<string, unknown>;

async function adminAndDraft(): Promise<{ client: SupabaseClient; row: Row }> {
    const admin = await signInFixture('ADMIN');
    const power = await admin.client.rpc('is_admin');
    assert.deepEqual([power.error, power.data], [null, true], 'témoin : is_admin() vrai');
    const [row] = await baseRows('events', 'slug', FIXTURE_EVENTS.A_BROUILLON.slug);
    assert.ok(row, 'précondition : A_BROUILLON en base');
    assert.equal(row.status, 'BROUILLON', 'précondition : A_BROUILLON est un brouillon');
    const direct = await admin.client.from('events').select('id').eq('id', String(row.id));
    assert.deepEqual([direct.error, direct.data], [null, []], 'lot B1 (C1) : brouillon illisible en direct par un ADMIN');
    return { client: admin.client, row };
}

async function statusOf(id: unknown): Promise<string> {
    const [row] = await baseRows('events', 'id', String(id));
    assert.ok(row, 'relecture du statut : événement absent');
    return String(row.status);
}

/** Remise en état si l'écriture a été acceptée (base non corrigée). */
async function restoreStatus(id: unknown, original: string): Promise<void> {
    if (await statusOf(id) === original) return;
    await writeLocal((c) => c.query('UPDATE public.events SET status = $2 WHERE id = $1', [String(id), original]));
    assert.equal(await statusOf(id), original, 'remise en état du statut du brouillon du seed');
}

describe('R17 — events.status non modifiable par REST, même par un ADMIN', () => {
    test('ADMIN : UPDATE events.status BROUILLON → VALIDE par REST → refusé (garde EV422), statut inchangé', async () => {
        const { client, row } = await adminAndDraft();
        try {
            const res = await client.from('events').update({ status: 'VALIDE' }).eq('id', row.id as string).select('id, status');
            const now = await statusOf(row.id);
            assert.equal(now, 'BROUILLON', `statut changé par REST : ${now} (réponse ${JSON.stringify(res.data)})`);
            assertNoPrivilege(res, 'mise à jour du statut par un ADMIN');
        } finally {
            await restoreStatus(row.id, 'BROUILLON');
        }
    });

    test('ADMIN : UPSERT de la ligne complète avec status EN_ATTENTE par REST → statut inchangé', async () => {
        const { client, row } = await adminAndDraft();
        try {
            const res = await client.from('events').upsert({ ...row, status: 'EN_ATTENTE' }, { onConflict: 'id' }).select('id, status');
            const now = await statusOf(row.id);
            assert.equal(now, 'BROUILLON', `statut changé par UPSERT REST : ${now} (réponse ${JSON.stringify(res.data)}, erreur ${res.error?.message ?? 'aucune'})`);
            assertNoPrivilege(res, 'upsert de l’événement par un ADMIN');
        } finally {
            await restoreStatus(row.id, 'BROUILLON');
        }
    });
});

/**
 * R16 — Lot 4 (contrat A) : les réglages access.* ne s'écrivent, comme les finance.* (R12), que par la
 * RPC finance_setting_set, réservée au serveur et au SUPERADMIN. Un compte ADMIN connecté (clé anon +
 * signInWithPassword) ne peut ni modifier, ni créer, ni supprimer une clé access.* par REST.
 * Garde-fou : la politique est posée par la migration 20261101000009 (lot 4) ; ce test le vérifie.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
    assertDenied, assertNoPrivilege, baseSetting, removeSetting, restoreSetting, signInFixture, uniqueSuffix,
} from './helpers';

const KEY = 'access.scan_window_before_hours';

describe('R16 — réglages du contrôle d’accès', () => {
    test('un ADMIN ne modifie pas une clé access.* par REST (update ni upsert)', async () => {
        const admin = await signInFixture('ADMIN');
        const original = await baseSetting(KEY);
        assert.ok(original !== undefined, `${KEY} absente : le lot 4 crée les clés access.*`);
        try {
            const upd = await admin.client.from('platform_settings').update({ value: { value: 48 } }).eq('key', KEY).select('key');
            assertNoPrivilege(upd, `update par REST`);
            const ups = await admin.client.from('platform_settings').upsert({ key: KEY, value: { value: 48 } }, { onConflict: 'key' }).select('key');
            assertNoPrivilege(ups, `upsert par REST`);
            assert.deepEqual(await baseSetting(KEY), original, 'valeur inchangée');
        } finally {
            await restoreSetting(KEY, original);
        }
    });

    test('un ADMIN ne crée ni ne supprime de clé access.* par REST', async () => {
        const admin = await signInFixture('ADMIN');
        const key = `access.r16_${uniqueSuffix().toLowerCase()}`;
        const { error } = await admin.client.from('platform_settings').insert({ key, value: { value: 1 }, description: 'R16' });
        try {
            assertDenied(error, `création de ${key} par un ADMIN`);
        } finally {
            if (!error) await removeSetting(key);
        }
        const original = await baseSetting(KEY);
        const del = await admin.client.from('platform_settings').delete().eq('key', KEY).select('key');
        try {
            assertNoPrivilege(del, `delete par REST`);
            assert.ok((await baseSetting(KEY)) !== undefined, `${KEY} supprimée par un ADMIN`);
        } finally {
            await restoreSetting(KEY, original);
        }
    });
});

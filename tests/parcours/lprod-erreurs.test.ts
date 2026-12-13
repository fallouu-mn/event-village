/**
 * Lot « Préparation de la production » — suivi des erreurs (base locale seedée).
 *  - une erreur provoquée côté serveur (recordAppError, le chemin d'instrumentation)
 *    et une côté navigateur (POST /api/client-error) sont regroupées en base,
 *    message assaini (jamais l'e-mail ni le numéro du compte de fixture) ;
 *  - chacune déclenche l'alerte aux administrateurs (ADMIN_APP_ERROR : cloche
 *    et e-mail dans la boîte d'envoi existante) ; vingt occurrences franchissent
 *    le seuil et déclenchent en plus le pic (ADMIN_APP_ERROR_SPIKE, SMS seul) ;
 *  - la lecture /api/admin/errors est réservée au super-administrateur (403 pour ADMIN) ;
 *  - la purge de conservation retire les groupes de plus de 30 jours (transaction annulée).
 * after() : groupes, avis et lignes d'envoi de cette suite retirés.
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { NextRequest } from 'next/server';
import { getServiceRoleClient } from '../../lib/supabase/server';
import { errorFingerprint, recordAppError, sanitizeErrorMessage, sanitizeErrorName } from '../../lib/observability/app-errors.server';
import { POST as clientErrorRoute } from '../../app/api/client-error/route';
import { GET as adminErrorsRoute } from '../../app/api/admin/errors/route';
import { bearer, loadFixtures, signInAs, type Fixtures } from '../helpers/fixtures';
import { inRolledBackTransaction } from '../helpers/db';
import { BASE_URL } from './helpers';
import { reply } from './panne-helpers';

const RUN = randomBytes(6).toString('hex');
const SERVER_NAME = `LprodServeur${RUN}`;
const CLIENT_NAME = `LprodNavigateur${RUN}`;
const groupIds: string[] = [];

let fixtures: Fixtures;

before(async () => {
    fixtures = await loadFixtures();
});

after(async () => {
    const patterns = groupIds.map((id) => `ADMIN_APP_ERROR:${id}:%`);
    const spikePatterns = groupIds.map((id) => `ADMIN_APP_ERROR_SPIKE:${id}:%`);
    const supabase = getServiceRoleClient();
    if (groupIds.length > 0) {
        await supabase.from('app_error_groups').delete().in('id', groupIds);
    }
    // Nettoyage par clés d'idempotence (les avis liés partent avec la file).
    const { writeLocal } = await import('../helpers/db');
    await writeLocal(async (client) => {
        for (const pattern of [...patterns, ...spikePatterns]) {
            await client.query('DELETE FROM public.notifications n USING public.notification_outbox o WHERE o.notification_id = n.id AND o.idempotency_key LIKE $1', [pattern]);
            await client.query('DELETE FROM public.notification_outbox WHERE idempotency_key LIKE $1', [pattern]);
        }
    });
});

async function groupByFingerprint(fingerprint: string) {
    const { data, error } = await getServiceRoleClient()
        .from('app_error_groups')
        .select('id, source, error_name, message, path, count')
        .eq('fingerprint', fingerprint)
        .maybeSingle();
    assert.ifError(error);
    return data;
}

async function outboxRows(type: string, groupId: string, channel: string) {
    const { data, error } = await getServiceRoleClient()
        .from('notification_outbox')
        .select('id, channel, status, recipient_user_id, idempotency_key')
        .eq('type', type)
        .eq('channel', channel)
        .like('idempotency_key', `${type}:${groupId}:%`);
    assert.ifError(error);
    return data ?? [];
}

describe('erreur provoquée côté serveur', () => {
    test('enregistrée, assainie, regroupée — et alerte cloche + e-mail au super-administrateur', async () => {
        const client = fixtures.users.CLIENT;
        const message = `paiement impossible pour ${client.email} au ${client.phone} référence poursuite-${RUN}`;
        const result = await recordAppError({
            source: 'SERVER', name: SERVER_NAME, message, path: '/api/checkout?token=ne-pas-garder',
        });
        assert.equal(result.ok, true);
        assert.ok(result.fingerprint);
        const group = await groupByFingerprint(result.fingerprint!);
        assert.ok(group, 'groupe créé');
        groupIds.push(group.id as string);
        assert.equal(group.source, 'SERVER');
        assert.equal(group.count, 1);
        assert.equal(group.path, '/api/checkout');
        assert.ok(!String(group.message).includes(client.email), 'jamais l’e-mail');
        assert.ok(!String(group.message).includes(client.phone), 'jamais le numéro');
        assert.ok(String(group.message).includes('[e-mail]'), String(group.message));

        const inApp = await outboxRows('ADMIN_APP_ERROR', group.id as string, 'IN_APP');
        assert.ok(inApp.some((r) => r.recipient_user_id === fixtures.users.SUPERADMIN.id), 'cloche au super-administrateur');
        const email = await outboxRows('ADMIN_APP_ERROR', group.id as string, 'EMAIL');
        assert.ok(email.some((r) => r.recipient_user_id === fixtures.users.SUPERADMIN.id), 'e-mail au super-administrateur');
        const sms = await outboxRows('ADMIN_APP_ERROR', group.id as string, 'SMS');
        assert.equal(sms.length, 0, 'jamais de SMS pour une erreur nouvelle seule');
    });
});

describe('erreur provoquée côté navigateur', () => {
    test('POST /api/client-error l’enregistre (source CLIENT) sans la requête du chemin', async () => {
        const response = await clientErrorRoute(new NextRequest(`${BASE_URL}/api/client-error`, {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'x-forwarded-for': `203.0.113.${1 + (parseInt(RUN.slice(0, 2), 16) % 200)}` },
            body: JSON.stringify({ name: CLIENT_NAME, message: `plantage navigateur ${RUN}`, path: '/billets?jeton=ne-pas-garder' }),
        }));
        assert.equal(response.status, 204);
        const fingerprint = errorFingerprint('CLIENT', sanitizeErrorName(CLIENT_NAME), sanitizeErrorMessage(`plantage navigateur ${RUN}`));
        const group = await groupByFingerprint(fingerprint);
        assert.ok(group, 'groupe navigateur créé');
        groupIds.push(group.id as string);
        assert.equal(group.source, 'CLIENT');
        assert.equal(group.path, '/billets');
        const inApp = await outboxRows('ADMIN_APP_ERROR', group.id as string, 'IN_APP');
        assert.ok(inApp.length > 0, 'alerte de cloche aussi pour le navigateur');
    });
});

describe('seuil et pic', () => {
    test('vingt occurrences : alerte de seuil, et SMS groupé de pic (une seule fois)', async () => {
        const name = sanitizeErrorName(`LprodSeuil${RUN}`);
        const message = sanitizeErrorMessage(`panne répétée ${RUN}`);
        const fingerprint = errorFingerprint('SERVER', name, message);
        const supabase = getServiceRoleClient();
        for (let i = 0; i < 20; i += 1) {
            const { data, error } = await supabase.rpc('app_error_record', {
                p: { source: 'SERVER', fingerprint, error_name: name, message, path: '/pic-test' },
            });
            assert.ifError(error);
            assert.equal((data as { ok?: boolean })?.ok, true);
        }
        const group = await groupByFingerprint(fingerprint);
        assert.ok(group);
        groupIds.push(group.id as string);
        assert.equal(group.count, 20);
        const seuil = (await outboxRows('ADMIN_APP_ERROR', group.id as string, 'IN_APP'))
            .filter((r) => String(r.idempotency_key).includes(':SEUIL20'));
        assert.ok(seuil.length > 0, 'alerte de seuil franchi');
        const spike = await outboxRows('ADMIN_APP_ERROR_SPIKE', group.id as string, 'SMS');
        assert.ok(spike.some((r) => r.recipient_user_id === fixtures.users.SUPERADMIN.id), 'SMS de pic au super-administrateur');
    });
});

describe('administration (super-administrateur seul)', () => {
    test('le super-administrateur voit les groupes ; un ADMIN reçoit 403', async () => {
        const supabase = getServiceRoleClient();
        const { data: mine } = await supabase.from('app_error_groups').select('id').in('id', groupIds);
        assert.ok((mine ?? []).length >= 2, 'groupes de la suite présents');

        const superSession = await signInAs('SUPERADMIN');
        const okReply = await reply(await adminErrorsRoute(new NextRequest(`${BASE_URL}/api/admin/errors?limit=100`, {
            method: 'GET', headers: bearer(superSession.accessToken),
        })));
        assert.equal(okReply.status, 200);
        const groups = (okReply.body.groups as Array<{ id: string }> | undefined) ?? [];
        for (const id of groupIds) assert.ok(groups.some((g) => g.id === id), `groupe ${id} visible`);

        const adminSession = await signInAs('ADMIN');
        const refused = await reply(await adminErrorsRoute(new NextRequest(`${BASE_URL}/api/admin/errors`, {
            method: 'GET', headers: bearer(adminSession.accessToken),
        })));
        assert.equal(refused.status, 403, 'ADMIN non super-administrateur refusé');
    });
});

describe('conservation courte', () => {
    test('la purge générale retire un groupe de plus de 30 jours (transaction annulée)', async () => {
        const targetId = groupIds[0];
        assert.ok(targetId);
        await inRolledBackTransaction(async (client) => {
            await client.query('UPDATE public.app_error_groups SET last_seen_at = now() - interval \'31 days\' WHERE id = $1', [targetId]);
            const { rows } = await client.query<{ counts: Record<string, number> }>(
                "SELECT (public.retention_purge(now(), false)->'counts') AS counts",
            );
            const counts = rows[0].counts;
            assert.ok((counts.app_error_groups ?? 0) >= 1, 'groupe purgé compté dans le rendu');
            const { rows: left } = await client.query('SELECT 1 FROM public.app_error_groups WHERE id = $1', [targetId]);
            assert.equal(left.length, 0, 'groupe retiré dans la transaction');
        });
    });
});

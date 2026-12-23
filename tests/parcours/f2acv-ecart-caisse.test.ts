/**
 * Correctifs de la contre-vérification de la finition 2a, T2 — valider l'écart d'une caisse : refusé à une fiche SUSPENDU,
 * à la route et en base ; lot « Droits admin — A » (C2) : un admin ne le valide jamais, un SUPERADMIN seulement à la place d'un
 * partenaire suspendu, avec motif et mot de passe.
 *
 * Montage : une caisse ouverte puis fermée avec 500 FCFA de trop par le contrôleur, avant la suspension de la fiche.
 *  a. route POST /api/partner/shifts/[id]/validate-discrepancy, mot de passe saisi : 403 PARTNER_SUSPENDED, texte de la
 *     fiche suspendue suivi du contact du support ; l'écart reste « à valider » ;
 *  b. base : shift_discrepancy_validate avec la partenaire suspendue pour autrice : PARTNER_SUSPENDED, rien ne change ;
 *  c. admin, avec ou sans events.write : refusé à la route et en base ; SUPERADMIN : motif et mot de passe exigés en base aussi ;
 *  d. SUPERADMIN par sa route : refusé si la fiche est active ; fiche suspendue : écart validé, journal et avis au partenaire.
 * Rouge avant le correctif : la route et la fonction acceptaient la partenaire suspendue ; un admin ne pouvait pas valider
 * (404). Sortie brute `[F2ACV-T2]`.
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { service } from './paiement-helpers';
import { openShift } from './acces-helpers';
import { newAdmin, outboxRows, type TestAdmin } from './notif-helpers';
import { confirmPassword, STRONG_PASSWORD } from './helpers';
import { stepUpTestSession } from '../helpers/admin-step-up';
import { assertFinition1Invariants } from '../helpers/finition1-invariants';
import { PARTNER_SUSPENDED_TEXT } from '../../lib/auth/partner-fiche-guard';
import { api, setFiche, show, type Row } from '../audit/cvf1-helpers';
import { mount, type Mount } from '../audit/cvf2a-helpers';

let M: Mount;
let shiftId: string;

before(async () => {
    M = await mount('cv-t2-caisse', { canAcceptCash: true });
    const opened = await openShift(M.ctrl, M.ev.eventId, 0);
    assert.equal(opened.status, 200, `ouverture de caisse (montage) : ${JSON.stringify(opened.body).slice(0, 300)}`);
    shiftId = String((opened.body.shift as { id?: string } | undefined)?.id ?? opened.body.shift_id ?? opened.body.id);
    const closed = await api('POST', 'controller/shifts/close', {
        token: M.ctrl.accessToken, body: { shiftId, declaredCashTotal: 500, justification: 'Monnaie rendue en trop (montage f2acv)' },
    });
    assert.equal(closed.status, 200, `clôture avec écart (montage) : ${show(closed)}`);
    assert.equal(closed.body.discrepancy_pending, true, `écart en attente (montage) : ${show(closed)}`);
    await setFiche(M.P.partnerId, 'SUSPENDU');
});

after(async () => {
    await setFiche(M.P.partnerId, 'VALIDE');
    await assertFinition1Invariants('f2acv-ecart-caisse');
});

async function validation(): Promise<Row> {
    const { data, error } = await service.from('controller_shifts').select('discrepancy_validated_at, discrepancy_validated_by').eq('id', shiftId).single();
    assert.equal(error, null, error?.message);
    return data as Row;
}

const REASON = 'Justification du contrôleur vérifiée (essai f2acv)';

/** Route de l'administration : le SUPERADMIN, à la place d'un partenaire suspendu. */
const validateAsAdmin = (by: TestAdmin, body: Row) => api('POST', 'admin/shifts/[id]/validate-discrepancy', {
    token: by.accessToken, path: `/api/admin/shifts/${shiftId}/validate-discrepancy`, params: { id: shiftId }, body,
});

describe('T2. écart d’une caisse, fiche SUSPENDU', () => {
    test('a. route : 403 PARTNER_SUSPENDED, texte et contact du support ; écart toujours à valider', async () => {
        await confirmPassword(M.P, STRONG_PASSWORD);
        const r = await api('POST', 'partner/shifts/[id]/validate-discrepancy', {
            token: M.P.accessToken, path: `/api/partner/shifts/${shiftId}/validate-discrepancy`, params: { id: shiftId }, body: {},
        });
        console.log(`[F2ACV-T2] POST /api/partner/shifts/[id]/validate-discrepancy (fiche SUSPENDU) → ${show(r)}`);
        assert.equal(r.status, 403, show(r));
        assert.equal(r.body.code, 'PARTNER_SUSPENDED', show(r));
        assert.ok(String(r.body.error).startsWith(`${PARTNER_SUSPENDED_TEXT} `), `texte et contact : ${show(r)}`);
        assert.equal((await validation()).discrepancy_validated_at ?? null, null, 'écart validé par une fiche SUSPENDU');
    });

    test('b. base : shift_discrepancy_validate, la partenaire suspendue pour autrice : PARTNER_SUSPENDED, rien ne change', async () => {
        const { data, error } = await service.rpc('shift_discrepancy_validate', { p: { shift_id: shiftId, actor_id: M.P.userId } });
        console.log(`[F2ACV-T2] shift_discrepancy_validate (fiche SUSPENDU) → ${error ? `erreur ${error.message}` : JSON.stringify(data)}`);
        assert.equal(error, null, error?.message);
        assert.equal((data as Row).code, 'PARTNER_SUSPENDED', JSON.stringify(data));
        assert.equal((data as Row).message, PARTNER_SUSPENDED_TEXT);
        assert.equal((await validation()).discrepancy_validated_at ?? null, null, 'écart validé en base par une fiche SUSPENDU');
    });

    // Lot « Droits admin — A » (C2) : ancien attendu, 200 et journal ADMIN pour un admin events.write
    test('c. admin : l’écart de caisse n’est jamais validé par un ADMIN (route : lecture seule ; base : ADMIN_CANNOT_VALIDATE), aucun journal', async () => {
        const reader = await newAdmin('cv-t2-lecteur', ['events.read']);
        const { data: refused } = await service.rpc('shift_discrepancy_validate', { p: { shift_id: shiftId, actor_id: reader.userId } });
        console.log(`[F2ACV-T2] admin sans events.write → ${JSON.stringify(refused)}`);
        assert.equal((refused as Row).code, 'ADMIN_CANNOT_VALIDATE', JSON.stringify(refused)); // ancien attendu : SHIFT_NOT_FOUND
        const writer = await newAdmin('cv-t2-ecrivain', ['events.write']);
        await stepUpTestSession(writer.accessToken);
        await confirmPassword(writer, STRONG_PASSWORD);
        const r = await api('POST', 'partner/shifts/[id]/validate-discrepancy', {
            token: writer.accessToken, path: `/api/partner/shifts/${shiftId}/validate-discrepancy`, params: { id: shiftId }, body: {},
        });
        console.log(`[F2ACV-T2] POST validate-discrepancy (admin events.write, fiche SUSPENDU) → ${show(r)}`);
        assert.deepEqual([r.status, r.body.code], [403, 'ADMIN_PARTNER_READ_ONLY'], show(r));
        const { data: denied } = await service.rpc('shift_discrepancy_validate', { p: { shift_id: shiftId, actor_id: writer.userId, reason: REASON } });
        assert.deepEqual([(denied as Row).ok, (denied as Row).code], [false, 'ADMIN_CANNOT_VALIDATE'], JSON.stringify(denied));
        const own = await validateAsAdmin(writer, { reason: REASON });
        assert.equal(own.status, 403, `route d’administration, admin : ${show(own)}`);
        const v = await validation();
        assert.deepEqual([v.discrepancy_validated_at ?? null, v.discrepancy_validated_by ?? null], [null, null], 'écart validé par l’administration');
        const { data: logs } = await service.from('audit_logs').select('user_role').eq('object_id', shiftId).eq('action', 'SHIFT_DISCREPANCY_VALIDATED');
        assert.deepEqual((logs ?? []).map((l) => l.user_role), [], `journal : ${JSON.stringify(logs)}`);
    });

    // Lot « Droits admin — A », décision de Fallou du 23/12 (point 1 du § 7 du rapport)
    test('d. SUPERADMIN : refusé si la fiche est active, sans motif ou sans mot de passe ; fiche suspendue : validé, au journal, partenaire prévenu', async () => {
        const boss = await newAdmin('cv-t2-super', [], { role: 'SUPERADMIN' });
        await stepUpTestSession(boss.accessToken);
        const inBase = async (extra: Row): Promise<unknown> => {
            const { data, error } = await service.rpc('shift_discrepancy_validate', { p: { shift_id: shiftId, actor_id: boss.userId, ...extra } });
            assert.equal(error, null, error?.message);
            return (data as Row).code;
        };
        const untouched = async (step: string): Promise<void> => assert.equal((await validation()).discrepancy_validated_at ?? null, null, step);

        assert.equal(await inBase({}), 'REASON_REQUIRED');
        assert.equal(await inBase({ reason: REASON }), 'PASSWORD_CONFIRMATION_REQUIRED', 'mot de passe exigé en base, sans session');
        const mute = await validateAsAdmin(boss, { reason: '  ' });
        assert.deepEqual([mute.status, mute.body.code], [400, 'REASON_REQUIRED'], show(mute));
        const noPassword = await validateAsAdmin(boss, { reason: REASON });
        assert.deepEqual([noPassword.status, noPassword.body.code], [403, 'PASSWORD_CONFIRMATION_REQUIRED'], show(noPassword));
        await untouched('écart validé sans motif ou sans mot de passe');

        await confirmPassword(boss, STRONG_PASSWORD);
        await setFiche(M.P.partnerId, 'VALIDE');
        const active = await validateAsAdmin(boss, { reason: REASON });
        assert.deepEqual([active.status, active.body.code], [409, 'PARTNER_NOT_SUSPENDED'], show(active));
        await untouched('écart validé à la place d’un partenaire actif');

        await setFiche(M.P.partnerId, 'SUSPENDU');
        const ok = await validateAsAdmin(boss, { reason: REASON });
        console.log(`[F2ACV-T2] POST /api/admin/shifts/[id]/validate-discrepancy (SUPERADMIN, fiche SUSPENDU) → ${show(ok)}`);
        assert.equal(ok.status, 200, show(ok));
        const v = await validation();
        assert.ok(v.discrepancy_validated_at, 'écart validé');
        assert.equal(v.discrepancy_validated_by, boss.userId);

        const { data: logs } = await service.from('audit_logs').select('user_id, user_role, metadata').eq('object_id', shiftId).eq('action', 'SHIFT_DISCREPANCY_VALIDATED');
        assert.deepEqual((logs ?? []).map((l) => [l.user_id, l.user_role, (l.metadata as Row).reason]), [[boss.userId, 'SUPERADMIN', REASON]]);
        const notices = await outboxRows({ type: 'SHIFT_DISCREPANCY_VALIDATED_BY_ADMIN', userId: M.P.userId, eventId: M.ev.eventId });
        assert.deepEqual(notices.map((n) => n.channel).sort(), ['EMAIL', 'IN_APP', 'PUSH']);
        assert.ok(notices.every((n) => n.template_data.reason === REASON && Number(n.template_data.difference) === 500), JSON.stringify(notices[0]?.template_data));

        const again = await validateAsAdmin(boss, { reason: REASON });
        assert.deepEqual([again.status, again.body.code], [409, 'ALREADY_VALIDATED'], show(again));
    });
});

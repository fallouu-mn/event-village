/**
 * Lot « administrateurs par e-mail » (décision de Fallou du 08/12/2026) — le SMS seul ne réinitialise plus un compte ADMIN ou
 * SUPERADMIN (duplicata de carte SIM : SMS de réinitialisation et code de l'appareil arrivent au même téléphone).
 *  1. « Mot de passe oublié » par SMS d'un ADMIN ou d'un SUPERADMIN : aucun SMS ; le lien part à son adresse e-mail vérifiée ;
 *     réponse identique à celle d'un numéro sans compte. Sans adresse vérifiée : ni SMS ni e-mail, même réponse.
 *     Un code « Mot de passe oublié » d'un administrateur (posé avant le lot) n'ouvre ni session ni récupération (403), et la
 *     base refuse la récupération par SMS (account_recovery_open : ADMIN_EMAIL_ONLY).
 *  2. Le lien e-mail reste tel quel : nouveau mot de passe posé, connexion avec lui, puis mot de passe et code de l'appareil
 *     exigés pour l'administration.
 *  3. Les rôles ADMIN et SUPERADMIN ne se donnent qu'à un compte à l'adresse vérifiée : « Changer le rôle », base
 *     (user_roles_set), création d'un compte, premier super-administrateur ; la liste des comptes signale les administrateurs
 *     sans adresse vérifiée.
 *  4. Les autres rôles ne changent pas : un client reçoit son code SMS et ouvre sa récupération comme avant.
 * Aucun vrai SMS ni vrai e-mail : faux adaptateurs (tests/fakes).
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { getFakes } from '../fakes';
import { writeLocal } from '../helpers/db';
import { gotrueEmail } from '../helpers/gotrue-email';
import { createClient } from '@supabase/supabase-js';
import { randomSenegalPhone } from './helpers';
import { newBuyer, service, type Buyer } from './paiement-helpers';
import { markEmailVerified, newAdmin } from './notif-helpers';
import { callRoute, changeRoleByScreen, confirmIdentity, show } from './f3d-helpers';
import { storeOtp } from '../../lib/auth/otp-store';
import { bootstrapSuperadmin } from '../../lib/admin/bootstrap-superadmin';
import { ADMIN_RESET_BY_EMAIL } from '../../lib/auth/admin-reset-text';

const SEND = '../../app/api/auth/send-otp/route';
const VERIFY = '../../app/api/auth/verify-otp/route';
const FORGOT = '../../app/api/auth/forgot-password/route';
const RESET = '../../app/api/auth/reset-password/route';
const USERS = '../../app/api/admin/users/route';
const SUBJECT = 'Choisir un nouveau mot de passe — Event Village';
const STEP_UP = new Set(['ADMIN_PASSWORD_REQUIRED', 'ADMIN_SMS_REQUIRED']);

const smsCount = (phone: string): number => getFakes().sms.messagesTo(phone).length;
const mailsSince = (email: string, since: number) => getFakes().email.messagesTo(email).slice(since).filter((m) => m.subject === SUBJECT);
const mailCount = (email: string): number => getFakes().email.messagesTo(email).length;

function linkToken(email: string, since: number): string | null {
    const mail = mailsSince(email, since)[0];
    return mail ? (/reset-password\?t=([A-Za-z0-9_-]+)/.exec(`${mail.text ?? ''} ${mail.html}`)?.[1] ?? null) : null;
}

const askBySms = (phone: string) => callRoute(SEND, 'POST', '/api/auth/send-otp', null, { phone, purpose: 'PASSWORD_RESET' });

async function rolesOf(userId: string): Promise<string[]> {
    const { data, error } = await service.from('user_roles').select('role').eq('user_id', userId);
    assert.equal(error, null, error?.message);
    return (data ?? []).map((r) => String(r.role)).sort();
}

async function grantRows(userId: string): Promise<number> {
    const { data, error } = await service.from('account_recovery_grants').select('user_id').eq('user_id', userId);
    assert.equal(error, null, error?.message);
    return (data ?? []).length;
}

describe('1. « Mot de passe oublié » par SMS d’un compte d’administration', () => {
    for (const role of ['ADMIN', 'SUPERADMIN'] as const) {
        test(`${role} à l’adresse vérifiée : aucun SMS, le lien part par e-mail, réponse identique à un numéro sans compte`, async () => {
            const admin = await newAdmin(`ladmel-sms-${role.toLowerCase()}`, [], { role });
            await markEmailVerified(admin.userId);
            const sms = smsCount(admin.phoneE164);
            const mails = mailCount(admin.email);
            const asked = await askBySms(admin.phoneE164);
            const nobody = await askBySms(randomSenegalPhone('77'));
            assert.equal(asked.status, 200, show(asked));
            assert.deepEqual([asked.status, asked.body], [nobody.status, nobody.body], 'la réponse ne révèle rien');
            assert.equal(smsCount(admin.phoneE164), sms, 'aucun SMS de réinitialisation');
            assert.ok(linkToken(admin.email, mails), 'lien de réinitialisation envoyé à l’adresse vérifiée');
            assert.equal(await grantRows(admin.userId), 0, 'aucune récupération ouverte');
        });
    }

    test('ADMIN sans adresse vérifiée : ni SMS ni e-mail, même réponse', async () => {
        const admin = await newAdmin('ladmel-sans-adresse');
        const sms = smsCount(admin.phoneE164);
        const mails = mailCount(admin.email);
        const asked = await askBySms(admin.phoneE164);
        const nobody = await askBySms(randomSenegalPhone('76'));
        assert.deepEqual([asked.status, asked.body], [nobody.status, nobody.body], 'même réponse');
        assert.equal(smsCount(admin.phoneE164), sms, 'aucun SMS');
        assert.equal(mailsSince(admin.email, mails).length, 0, 'aucun e-mail');
    });

    test('code « Mot de passe oublié » d’un administrateur (posé avant le lot) : 403, ni session ni récupération ; la base refuse', async () => {
        const admin = await newAdmin('ladmel-code-ancien');
        await storeOtp(admin.phoneE164, '482913', new Date(Date.now() + 10 * 60 * 1000), 'PASSWORD_RESET');
        const r = await callRoute(VERIFY, 'POST', '/api/auth/verify-otp', null, { phone: admin.phoneE164, otpCode: '482913', purpose: 'PASSWORD_RESET' });
        assert.deepEqual([r.status, r.body.code], [403, 'ADMIN_EMAIL_RESET_ONLY'], show(r));
        assert.equal(r.body.token_hash, undefined, 'aucun jeton de session');
        assert.match(String(r.body.error), new RegExp(ADMIN_RESET_BY_EMAIL.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
        assert.equal(await grantRows(admin.userId), 0, 'aucune récupération ouverte');
        const { data, error } = await service.rpc('account_recovery_open', { p: { user_id: admin.userId } });
        assert.equal(error, null, error?.message);
        assert.deepEqual(data, { ok: false, code: 'ADMIN_EMAIL_ONLY' });
        assert.equal(await grantRows(admin.userId), 0);
    });
});

describe('2. le lien e-mail reste tel quel', () => {
    test('administrateur : lien e-mail, nouveau mot de passe, connexion, puis mot de passe et code de l’appareil pour l’administration', async () => {
        const admin = await newAdmin('ladmel-lien', ['users.read']);
        await markEmailVerified(admin.userId);
        const mails = mailCount(admin.email);
        const asked = await callRoute(FORGOT, 'POST', '/api/auth/forgot-password', null, { email: admin.email });
        assert.equal(asked.status, 200, show(asked));
        const token = linkToken(admin.email, mails);
        assert.ok(token, 'lien reçu');
        const chosen = `Nouvelle phrase ${Date.now()}`;
        const done = await callRoute(RESET, 'POST', '/api/auth/reset-password', null, { token, password: chosen });
        assert.equal(done.status, 200, show(done));
        const anon = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false, autoRefreshToken: false } });
        const signed = await anon.auth.signInWithPassword({ email: await gotrueEmail(admin.email), password: chosen });
        assert.equal(signed.error, null, 'connexion avec le nouveau mot de passe');
        const fresh: Buyer = { ...admin, accessToken: signed.data.session!.access_token };
        const before = await callRoute(USERS, 'GET', '/api/admin/users', fresh.accessToken);
        assert.equal(before.status, 403, show(before));
        assert.ok(STEP_UP.has(String(before.body.code)), `mot de passe et code de l’appareil exigés : ${show(before)}`);
        await confirmIdentity(fresh, chosen);
        const after = await callRoute(USERS, 'GET', '/api/admin/users', fresh.accessToken);
        assert.equal(after.status, 200, show(after));
    });
});

describe('3. rôle d’administration : adresse e-mail vérifiée exigée', () => {
    test('« Changer le rôle » : client et administrateur sans adresse vérifiée refusés, rien ne change ; acceptés après vérification', async () => {
        const boss = await newAdmin('ladmel-boss', [], { role: 'SUPERADMIN' });
        await confirmIdentity(boss);
        const client = await newBuyer('ladmel-promu');
        const refused = await changeRoleByScreen(boss.accessToken, client.userId, { role: 'ADMIN', reason: 'Essai sans adresse vérifiée' });
        assert.deepEqual([refused.status, refused.body.code], [409, 'EMAIL_NOT_VERIFIED'], show(refused));
        assert.match(String(refused.body.error), /adresse e-mail vérifiée/);
        assert.deepEqual(await rolesOf(client.userId), ['CLIENT']);
        await markEmailVerified(client.userId);
        const accepted = await changeRoleByScreen(boss.accessToken, client.userId, { role: 'ADMIN', reason: 'Adresse vérifiée' });
        assert.equal(accepted.status, 200, show(accepted));
        assert.ok((await rolesOf(client.userId)).includes('ADMIN'));

        const admin = await newAdmin('ladmel-vers-super');
        const up = await changeRoleByScreen(boss.accessToken, admin.userId, { role: 'SUPERADMIN', reason: 'Essai sans adresse vérifiée' });
        assert.deepEqual([up.status, up.body.code], [409, 'EMAIL_NOT_VERIFIED'], show(up));
        assert.ok(!(await rolesOf(admin.userId)).includes('SUPERADMIN'));
    });

    test('en base : user_roles_set refuse ADMIN et SUPERADMIN sans adresse vérifiée, même avec le drapeau de l’écran ; les autres rôles passent', async () => {
        const boss = await newAdmin('ladmel-base-boss', [], { role: 'SUPERADMIN' });
        const target = await newBuyer('ladmel-base');
        const call = (roles: string[]) => writeLocal(async (db) => {
            await db.query('BEGIN');
            try {
                await db.query("SELECT set_config('event_village.role_screen', 'on', true)");
                const r = await db.query<{ r: { ok: boolean; code?: string } }>('SELECT public.user_roles_set($1::jsonb) AS r',
                    [JSON.stringify({ user_id: target.userId, actor_id: boss.userId, roles })]);
                return r.rows[0].r;
            } finally {
                await db.query('ROLLBACK');
            }
        });
        assert.equal((await call(['CLIENT', 'ADMIN'])).code, 'EMAIL_NOT_VERIFIED');
        assert.equal((await call(['CLIENT', 'SUPERADMIN'])).code, 'EMAIL_NOT_VERIFIED');
        assert.equal((await call(['CLIENT', 'CONTROLEUR'])).ok, true, 'un rôle ordinaire ne demande rien de plus');
        // Run 1063 : un retrait (SUPERADMIN → ADMIN) ne demande pas d'adresse vérifiée
        const formerBoss = await newAdmin('ladmel-retrait', [], { role: 'SUPERADMIN' });
        const demote = await writeLocal(async (db) => {
            await db.query('BEGIN');
            try {
                await db.query("SELECT set_config('event_village.role_screen', 'on', true)");
                const r = await db.query<{ r: { ok: boolean; code?: string } }>('SELECT public.user_roles_set($1::jsonb) AS r',
                    [JSON.stringify({ user_id: formerBoss.userId, actor_id: boss.userId, roles: ['CLIENT', 'ADMIN'] })]);
                return r.rows[0].r;
            } finally {
                await db.query('ROLLBACK');
            }
        });
        assert.equal(demote.ok, true, `retrait sans adresse vérifiée : ${JSON.stringify(demote)}`);
        await markEmailVerified(target.userId);
        assert.equal((await call(['CLIENT', 'ADMIN'])).ok, true, 'adresse vérifiée : accepté');
        assert.deepEqual(await rolesOf(target.userId), ['CLIENT'], 'essais annulés');
    });

    test('création d’un compte administrateur : refus avant tout compte ; premier super-administrateur : adresse vérifiée exigée', async () => {
        const boss = await newAdmin('ladmel-creation', [], { role: 'SUPERADMIN' });
        await confirmIdentity(boss);
        const phone = randomSenegalPhone('78');
        const r = await callRoute(USERS, 'POST', '/api/admin/users', boss.accessToken, { firstName: 'Awa', lastName: 'Directe', phone, email: `ladmel-${Date.now()}@exemple.sn`, role: 'ADMIN' });
        assert.deepEqual([r.status, r.body.code], [409, 'ADMIN_EMAIL_NOT_VERIFIED'], show(r));
        const { data: created } = await service.from('users').select('id').eq('phone', phone);
        assert.equal((created ?? []).length, 0, 'aucun compte créé');

        const future = await newBuyer('ladmel-amorce');
        await assert.rejects(
            bootstrapSuperadmin({ phone: future.phoneE164, operator: 'Essai du lot', allowWhenSuperadminExists: true }),
            /adresse e-mail vérifiée/,
        );
        assert.deepEqual(await rolesOf(future.userId), ['CLIENT'], 'aucun rôle donné');
    });

    test('liste des comptes : administrateur sans adresse vérifiée signalé (mention et nombre)', async () => {
        const boss = await newAdmin('ladmel-liste', [], { role: 'SUPERADMIN' });
        await confirmIdentity(boss);
        const silent = await newAdmin('ladmel-signale');
        const r = await callRoute(USERS, 'GET', `/api/admin/users?role=ALL&search=${encodeURIComponent(silent.phoneE164)}`, boss.accessToken);
        assert.equal(r.status, 200, show(r));
        assert.ok(Number(r.body.admins_without_email) >= 1, show(r));
        const row = (r.body.users as Array<Record<string, unknown>>).find((u) => u.id === silent.userId);
        assert.ok(row, 'compte trouvé');
        assert.equal(row.email_verified, false);
        assert.equal(row.email_verified_at, undefined, 'la date elle-même n’est pas envoyée');
    });
});

describe('4. les autres rôles ne changent pas', () => {
    test('client : code SMS reçu, récupération ouverte comme avant', async () => {
        const client = await newBuyer('ladmel-client');
        const sms = smsCount(client.phoneE164);
        const asked = await askBySms(client.phoneE164);
        assert.equal(asked.status, 200, show(asked));
        const code = getFakes().sms.messagesTo(client.phoneE164).slice(sms).map((m) => m.message.match(/\b(\d{6})\b/)?.[1]).filter(Boolean).pop();
        assert.ok(code, 'code SMS reçu');
        const verified = await callRoute(VERIFY, 'POST', '/api/auth/verify-otp', null, { phone: client.phoneE164, otpCode: code, purpose: 'PASSWORD_RESET' });
        assert.equal(verified.status, 200, show(verified));
        assert.equal(typeof verified.body.token_hash, 'string');
        assert.equal(await grantRows(client.userId), 1, 'récupération ouverte');
    });
});

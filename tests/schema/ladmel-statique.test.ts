/**
 * Lot « administrateurs par e-mail » (décision de Fallou du 08/12/2026) — contrôles sans base : phrase de l'écran
 * « Mot de passe oublié », ordre des contrôles de la route SMS, boîte « Changer le rôle », écran des comptes, migration.
 */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ADMIN_RESET_BY_EMAIL, ADMIN_RESET_SMS_REFUSED, ADMIN_ROLE_EMAIL_REQUIRED } from '../../lib/auth/admin-reset-text';
import { allowedTargets } from '../../components/admin/RoleChangeDialog';

const read = (rel: string): string => readFileSync(join(process.cwd(), rel), 'utf8').replace(/\r\n/g, '\n');
const MIGRATION = 'supabase/migrations/20270213000001_ladmel_admin_email.sql';

/** Corps d'une fonction de la migration (de CREATE OR REPLACE à la fin du bloc $$). */
function fn(sql: string, name: string): string {
    const start = sql.indexOf(`CREATE OR REPLACE FUNCTION ${name}(`);
    assert.ok(start >= 0, `${name} absente`);
    return sql.slice(start, sql.indexOf('\n$$;\n', start));
}

describe('1. écran et route « Mot de passe oublié »', () => {
    test('la phrase demandée par Fallou, dite à tous après une demande par SMS (rien n’y dépend du rôle)', () => {
        assert.equal(ADMIN_RESET_BY_EMAIL, 'Pour un compte d’administration, la réinitialisation passe par le lien envoyé à votre adresse e-mail.');
        assert.ok(ADMIN_RESET_SMS_REFUSED.startsWith(ADMIN_RESET_BY_EMAIL));
        const page = read('app/forgot-password/page.tsx');
        assert.match(page, /\{successMessage && step === 2 && \(\s*<p [^>]*data-testid="recuperation-admin-email">\{ADMIN_RESET_BY_EMAIL\}<\/p>/);
    });

    test('route SMS : le rôle est lu avant toute réservation, tout code et tout SMS ; réponse neutre pour un administrateur', () => {
        const route = read('app/api/auth/send-otp/route.ts');
        const roleCheck = route.indexOf('adminAccount = await isAdministrationAccount(resetUserId);');
        assert.ok(roleCheck > 0, 'rôle non lu');
        for (const later of ['await reserveSms(', 'await storeOtp(', 'mTargetService.sendOtp(']) {
            assert.ok(route.indexOf(later) > roleCheck, `${later} avant le contrôle du rôle`);
        }
        assert.match(route, /if \(adminAccount\) \{\s*await sendAdminResetLink\(req, userRecord\);\s*return NextResponse\.json\(NEUTRAL_RESET_REPLY\);\s*\}/);
        assert.match(route, /\.in\('role', \['ADMIN', 'SUPERADMIN'\]\)/, 'rôles lus dans user_roles');
        assert.match(route, /if \(!email \|\| !user\.email_verified_at\)/, 'adresse vérifiée exigée');
    });

    test('vérification du code : refus ADMIN_EMAIL_ONLY de la base rendu en 403, avant tout lien de session', () => {
        const route = read('app/api/auth/verify-otp/route.ts');
        const refusal = route.indexOf("code: 'ADMIN_EMAIL_RESET_ONLY' }, { status: 403 }");
        assert.ok(refusal > 0);
        assert.ok(route.indexOf("generateLink({") > refusal, 'lien de session avant le refus');
    });

    test('nouveau mot de passe : le refus de l’administration renvoie au lien e-mail', () => {
        const page = read('app/reset-password/page.tsx');
        assert.match(page, /\(body\.code === 'ADMIN_PASSWORD_REQUIRED' \|\| body\.code === 'ADMIN_SMS_REQUIRED'\) \? 'admin_email_only'/);
        assert.match(page, /case 'admin_email_only':\s*return ADMIN_RESET_SMS_REFUSED;/);
    });
});

describe('3. rôle d’administration : adresse e-mail vérifiée', () => {
    test('« Changer le rôle » : sans adresse vérifiée, aucune promotion proposée ; les autres changements restent', () => {
        assert.deepEqual(allowedTargets('CLIENT'), ['ADMIN']);
        assert.deepEqual(allowedTargets('ADMIN'), ['CLIENT', 'SUPERADMIN']);
        assert.deepEqual(allowedTargets('SUPERADMIN'), ['ADMIN']);
        assert.deepEqual(allowedTargets('CLIENT', false), []);
        assert.deepEqual(allowedTargets('ADMIN', false), ['CLIENT']);
        assert.deepEqual(allowedTargets('SUPERADMIN', false), ['ADMIN'], 'un retrait ne demande rien');
        const dlg = read('components/admin/RoleChangeDialog.tsx');
        assert.match(dlg, /const emailVerified = user\.email_verified !== false;/);
        // Correctif d'écran (modification signalée au rapport) : sans changement possible, ni motif ni bouton « Passer en … »
        // (le motif prenait le focus et cachait le bandeau), un seul bouton « Fermer »
        assert.match(dlg, /const footer = noChange && !staffConfirm \? \(\s*<Button type="button" variant="primary" onClick=\{close\}[^>]*>Fermer<\/Button>/);
        assert.match(dlg, /\{!noChange && \(\s*<>\s*<Textarea/);
        assert.match(dlg, /if \(!reasonOk \|\| busy \|\| noChange\) return;/);
        assert.match(dlg, /scrollRegionLabel=\{noChange && !staffConfirm \? 'Rôles et raison du refus' : undefined\}/, 'zone qui défile atteignable au clavier (axe)');
        assert.match(dlg, /\{ADMIN_ROLE_EMAIL_REQUIRED\}/);
    });

    test('écran des comptes : mention « E-mail non vérifié » sur un administrateur, bandeau du nombre, plus de création directe', () => {
        const page = read('app/admin/users/page.tsx');
        assert.match(page, /\(isAdmin \|\| isSuper\) && !isDeleted && user\.email_verified === false/);
        assert.match(page, />E-mail non vérifié</);
        assert.match(page, /adminsWithoutEmail > 0 &&/);
        assert.doesNotMatch(page, /setNewRole\('ADMIN'\)/);
        const route = read('app/api/admin/users/route.ts');
        assert.match(route, /admins_without_email: adminsWithoutEmail/);
        assert.match(route, /EMAIL_NOT_VERIFIED: \[409, ADMIN_ROLE_EMAIL_REQUIRED\]/);
        assert.match(read('app/api/admin/users/[id]/role/route.ts'), /EMAIL_NOT_VERIFIED: 409/);
    });

    test('migration : contrôle en base dans user_roles_set et admin_role_change, même texte qu’à l’écran ; récupération par SMS refusée', () => {
        const sql = read(MIGRATION);
        const urs = fn(sql, 'public.user_roles_set');
        const arc = fn(sql, 'public.admin_role_change');
        const aro = fn(sql, 'public.account_recovery_open');
        for (const body of [urs, arc]) {
            assert.match(body, /NOT private\.admin_email_verified\(v_user\)/);
            assert.ok(body.includes(`'EMAIL_NOT_VERIFIED'`));
            assert.ok(body.includes(ADMIN_ROLE_EMAIL_REQUIRED), 'texte de la base différent de celui de l’écran');
        }
        // Le contrôle passe après les refus existants (caisse ouverte, confirmation du contrôleur), avant toute écriture
        assert.ok(urs.indexOf('controller_staff_open_shift') < urs.indexOf('EMAIL_NOT_VERIFIED'));
        assert.ok(urs.indexOf('EMAIL_NOT_VERIFIED') < urs.indexOf('DELETE FROM public.user_roles'));
        assert.ok(arc.indexOf("'STAFF_PROMOTION_CONFIRMATION'") < arc.indexOf('EMAIL_NOT_VERIFIED'));
        assert.ok(arc.indexOf('EMAIL_NOT_VERIFIED') < arc.indexOf('public.user_roles_set('));
        // Un retrait ne demande rien : SUPERADMIN → ADMIN n'est pas une entrée dans l'administration
        assert.match(urs, /AND NOT \('ADMIN' = ANY \(v_before\)\) AND NOT \('SUPERADMIN' = ANY \(v_before\)\)/);
        assert.ok(aro.indexOf("'ADMIN_EMAIL_ONLY'") < aro.indexOf('INSERT INTO public.account_recovery_grants'));
        assert.match(fn(sql, 'private.admin_email_verified'), /u\.email IS NOT NULL AND u\.email_verified_at IS NOT NULL/);
        assert.match(sql, /REVOKE ALL ON FUNCTION private\.admin_email_verified\(uuid\) FROM PUBLIC, anon, authenticated, service_role;/);
    });

    test('premier super-administrateur : adresse vérifiée exigée avant le rôle', () => {
        const boot = read('lib/admin/bootstrap-superadmin.ts');
        assert.ok(boot.indexOf('!user.email_verified_at') > 0 && boot.indexOf('!user.email_verified_at') < boot.indexOf('await grantUserRoles('));
    });
});

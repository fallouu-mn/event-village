/**
 * Lot 5.1 — connexion par le formulaire, une fois par rôle, puis état de connexion enregistré dans
 * .auth/<rôle>.json (cookies @supabase/ssr sur l'hôte localhost, celui des redirections du middleware). Chaque rôle est un test distinct : un
 * rôle de démonstration qui échoue (seed:demo absent) n'empêche pas ceux du seed de test.
 *
 * Sélecteurs : libellé lié au champ d'abord (getByLabel). Tant que le formulaire de connexion n'a
 * pas de libellés liés (htmlFor/id, défaut d'accessibilité relevé par la découverte 5.1), le test
 * se replie sur le texte indicatif et l'écrit dans le journal et les annotations : ce repli est
 * visible, jamais silencieux.
 */
import fs from 'node:fs';
import { test as setup, expect, type Locator, type Page, type TestInfo } from '@playwright/test';
import { FIXTURE_USERS } from '../tests/helpers/fixture-data';
import { AUTH_DIR, ROLES, storageStatePath, TEST_PASSWORD } from './support/accounts';
import { prepareContext } from './support/fixtures';
import { fakeSmsTo, fillOtp, smsCode } from './support/parcours';
import { serviceClient, userIdByEmail } from './support/service';

/**
 * Lot 9 quinquies (A3 : AUTH-05) : un compte ADMIN ou SUPERADMIN ouvre l'administration sur un nouvel appareil avec le
 * code administrateur reçu par SMS. Le code est lu dans le faux MTarget (GET /__test/sms), saisi dans la fenêtre ; le
 * cookie d'appareil (httpOnly) est ensuite enregistré avec l'état de connexion du rôle (valable 12 h).
 */
async function passAdminCode(page: Page, email: string): Promise<void> {
    const dialog = page.getByRole('alertdialog', { name: /code administrateur/i });
    await expect(dialog, 'fenêtre du code administrateur').toBeVisible({ timeout: 15_000 });
    const userId = await userIdByEmail(email);
    const { data, error } = await serviceClient().from('users').select('phone').eq('id', userId).single();
    if (error || !data?.phone) throw new Error(`[e2e] numéro du compte admin ${email} illisible : ${error?.message ?? 'absent'}`);
    const phone = String(data.phone);
    const before = new Set((await fakeSmsTo(phone)).map((m) => m.ticket));
    await dialog.getByRole('button', { name: /recevoir le code par sms/i }).click();
    let code: string | null = null;
    await expect.poll(async () => {
        const fresh = (await fakeSmsTo(phone)).filter((m) => !before.has(m.ticket));
        code = fresh.map((m) => /code administrateur (\d{6})/.exec(m.message)?.[1]).find((c): c is string => Boolean(c)) ?? null;
        return code;
    }, { message: 'SMS du code administrateur reçu par le faux MTarget', timeout: 15_000 }).not.toBeNull();
    await dialog.getByRole('textbox', { name: /chiffre 1 sur 6/i }).click();
    await page.keyboard.type(String(code));
    await dialog.getByRole('button', { name: /valider le code/i }).click();
    await expect(dialog, 'fenêtre fermée après le code').toBeHidden({ timeout: 15_000 });
}

async function field(page: Page, testInfo: TestInfo, label: RegExp, fallback: Locator, nom: string): Promise<Locator> {
    const byLabel = page.getByLabel(label);
    if ((await byLabel.count()) > 0) return byLabel.first();
    const message = `champ « ${nom} » sans libellé lié (htmlFor/id) : sélection par repli (${fallback.toString()})`;
    console.warn(`[e2e][accessibilité] ${message}`);
    testInfo.annotations.push({ type: 'accessibilité', description: message });
    return fallback;
}

for (const role of ROLES) {
    setup(`connexion : ${role.libelle}`, async ({ page, context }, testInfo) => {
        await prepareContext(context, 'clair');
        const email = role.email();
        await page.goto('/login');
        const identifiant = await field(page, testInfo, /e-?mail ou t[ée]l[ée]phone/i, page.getByPlaceholder(/client@email\.com/i), 'Email ou Téléphone');
        const motDePasse = await field(page, testInfo, /^mot de passe$/i, page.locator('input[autocomplete="current-password"]'), 'Mot de passe');
        await identifiant.fill(email);
        await motDePasse.fill(TEST_PASSWORD);
        await page.getByRole('button', { name: /^se connecter$/i }).click();
        await page.waitForURL((url) => !url.pathname.startsWith('/login'), { timeout: 30_000 });
        await expect.poll(() => new URL(page.url()).pathname, { message: `page d'arrivée de ${role.libelle}`, timeout: 15_000 }).toMatch(role.arrivee);
        if (role.arrivee.test('/admin')) await passAdminCode(page, email);
        fs.mkdirSync(AUTH_DIR, { recursive: true });
        // Finition 5 (point 1) : le choix du thème n'est pas une donnée de session ; enregistré, le cookie `ev-theme=light` de
        // cette connexion l'emportait sur le thème de chaque test (captures « sombre » des comptes connectés en clair)
        await context.clearCookies({ name: 'ev-theme' });
        await context.storageState({ path: storageStatePath(role.key) });
    });
}

/**
 * Lot « Préparation de la production » (condition de fusion) : la CSP bloquante rapporte une
 * violation `script-src eval` sur /login. Ce test capture les violations ET la pile des appels
 * `eval`/`Function` (enveloppés avant tout script de page), puis prouve que la connexion par mot
 * de passe ET par code SMS aboutit sous la politique bloquante — si l'`eval` bloqué vient d'une
 * bibliothèque tolérante (repli prévu), la connexion le prouve ; la pile journalisée nomme l'appelant.
 */
setup('connexion : mot de passe et code SMS sous CSP bloquante (violation eval identifiée)', async ({ context }, testInfo) => {
    await prepareContext(context, 'clair');
    const page = await context.newPage();
    await page.addInitScript(() => {
        const w = window as unknown as {
            __cspViolations: Array<Record<string, string | number>>;
            __evalStacks: string[];
        };
        w.__cspViolations = [];
        w.__evalStacks = [];
        document.addEventListener('securitypolicyviolation', (event) => {
            const e = event as SecurityPolicyViolationEvent;
            w.__cspViolations.push({
                directive: e.effectiveDirective,
                blockedURI: e.blockedURI,
                documentURI: e.documentURI,
                sourceFile: e.sourceFile,
                lineNumber: e.lineNumber,
                columnNumber: e.columnNumber,
                sample: e.sample,
            });
        });
        const originalEval = window.eval;
        window.eval = ((code: string) => {
            w.__evalStacks.push(`eval: ${new Error('eval').stack ?? ''}`);
            return originalEval(code);
        }) as typeof window.eval;
        const OriginalFunction = window.Function;
        window.Function = function (this: unknown, ...args: unknown[]): unknown {
            w.__evalStacks.push(`Function: ${new Error('Function').stack ?? ''}`);
            return Reflect.construct(OriginalFunction, args);
        } as unknown as typeof window.Function;
    });

    const email = FIXTURE_USERS.CLIENT.email;
    const phone = FIXTURE_USERS.CLIENT.phone;
    const response = await page.goto('/login');
    const headers = response?.headers() ?? {};
    expect(headers['content-security-policy'], 'CSP bloquante posée sur /login').toContain("script-src 'self'");
    expect(headers['content-security-policy-report-only'], 'plus de mode rapport seul').toBeUndefined();

    // Connexion par mot de passe sous CSP bloquante.
    const identifiant = await field(page, testInfo, /e-?mail ou téléphone/i, page.getByPlaceholder(/client@email\.com/i), 'Email ou Téléphone');
    await identifiant.fill(email);
    await page.getByLabel(/^mot de passe$/i).fill(TEST_PASSWORD);
    await page.getByRole('button', { name: /^se connecter$/i }).click();
    await page.waitForURL((url) => !url.pathname.startsWith('/login'), { timeout: 30_000 });
    await expect.poll(() => new URL(page.url()).pathname, { message: 'arrivée après connexion par mot de passe' }).toBe('/');

    // Déconnexion complète (cookies de session + stockage), puis connexion par code SMS.
    await context.clearCookies();
    await page.evaluate(() => { window.localStorage.clear(); window.sessionStorage.clear(); });
    await page.goto('/login');
    await page.getByRole('button', { name: /^code sms$/i }).click();
    const seen = new Set((await fakeSmsTo(phone)).map((m) => m.ticket));
    await page.getByLabel(/numéro de téléphone \(sénégal\)/i).fill(phone);
    await page.getByRole('button', { name: /recevoir le code sms/i }).click();
    await fillOtp(page, await smsCode(phone, seen, 'code de connexion SMS'));
    await page.getByRole('button', { name: /valider et se connecter/i }).click();
    await page.waitForURL((url) => !url.pathname.startsWith('/login'), { timeout: 30_000 });
    await expect.poll(() => new URL(page.url()).pathname, { message: 'arrivée après connexion par code SMS' }).toBe('/');

    const probe = await page.evaluate(() => {
        const w = window as unknown as { __cspViolations?: unknown[]; __evalStacks?: string[] };
        return { violations: w.__cspViolations ?? [], stacks: w.__evalStacks ?? [] };
    });
    console.log(`[CSP-EVAL] violations : ${JSON.stringify(probe.violations)}`);
    for (const stack of probe.stacks.slice(0, 6)) console.log(`[CSP-EVAL] pile : ${stack.split('\n').slice(0, 6).join(' | ')}`);
    testInfo.annotations.push({
        type: 'csp-eval',
        description: `violations=${JSON.stringify(probe.violations)} piles=${probe.stacks.length}`,
    });
    expect(probe.stacks.length + probe.violations.length, 'au moins une trace de l’eval rapporté (pile ou violation)').toBeGreaterThan(0);
});

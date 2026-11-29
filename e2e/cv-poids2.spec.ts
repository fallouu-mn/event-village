/**
 * Contre-vérification du lot « poids 2 » — dans un vrai navigateur, sur l'application construite (job « perf » de la CI
 * de la branche poids/cv-rouges, phase cvpoids2 ; les états de connexion viennent de la phase « connexion »).
 * Constats en expect.soft : un rouge montre toute la chaîne.
 *  1. Cookie forgé (compte administrateur, signature fausse) : le serveur refuse tout ; aucune entrée d'administration.
 *  2. Cookie modifié (vrai jeton d'un client, identifiant et noms d'un administrateur) : le profil et les droits viennent du
 *     jeton (serveur), jamais du cookie ; l'administration reste fermée (double authentification et rôles inchangés).
 *  3. Hydratation : les six pages budgétées, visiteur et connecté, sans erreur n° 418/423/425 ; le client Supabase hors
 *     du HTML servi.
 *  4. Morceau du client en échec (ev-supabase refusé dans un onglet) : déconnexion dans un autre onglet reçue ;
 *     « Se déconnecter » dans cet onglet efface les cookies et révoque ; aucune requête avec l'ancien jeton.
 *  5. Morceau du client en échec : session finie sans annonce (cookies effacés par le navigateur), puis connexion d'un
 *     autre compte dans un autre onglet. Témoin : le même parcours, morceau permis.
 */
import { expect, test, type BrowserContext, type Page } from '@playwright/test';
import { createClient } from '@supabase/supabase-js';
import { combineChunks, stringFromBase64URL } from '@supabase/ssr';
import { TEST_PASSWORD } from '../tests/helpers/fixture-data';
import { openAnonymousContext, openRoleContext } from './support/fixtures';
import { createClientAccount, serviceClient } from './support/service';
import { e2eConfig } from './support/env';
import { readDemoIds } from './support/demo-ids';
import { watchHydration } from './support/hydration';

const TAG = '[e2e][cv-poids2]';
const SUPA = () => e2eConfig().supabaseUrl;
const KEY = () => `sb-${new URL(SUPA()).hostname.split('.')[0]}-auth-token`;
const AUTH_COOKIE = /^sb-.+-auth-token(?:-code-verifier)?(?:\.\d+)?$/;
const CHUNK = /\/ev-supabase\.[0-9a-f]+\.js$/;
const SIGNED_OUT_TEXT = 'Vous êtes déconnecté de ce téléphone.';

interface Sess { access_token: string; refresh_token: string; expires_at: number; user: { id: string; [k: string]: unknown }; [k: string]: unknown }

async function sessionOf(context: BrowserContext): Promise<Sess | null> {
    const jar = new Map((await context.cookies()).map((c) => [c.name, c.value]));
    const raw = await combineChunks(KEY(), (name) => jar.get(name));
    if (!raw) return null;
    return JSON.parse(raw.startsWith('base64-') ? stringFromBase64URL(raw.slice(7)) : raw) as Sess;
}

async function putSession(context: BrowserContext, s: unknown): Promise<void> {
    const names = (await context.cookies()).filter((c) => AUTH_COOKIE.test(c.name)).map((c) => c.name);
    if (names.length) await context.clearCookies({ name: new RegExp(`^(${names.map((n) => n.replace(/[.]/g, '\\.')).join('|')})$`) });
    const value = `base64-${Buffer.from(JSON.stringify(s)).toString('base64url')}`;
    const url = new URL(e2eConfig().appUrl);
    // Un seul cookie (moins de 3 180 caractères dans ces tests)
    await context.addCookies([{ name: KEY(), value, domain: url.hostname, path: '/', sameSite: 'Lax', httpOnly: false, secure: false, expires: Math.floor(Date.now() / 1000) + 3600 }]);
}

/** Texte visible et valeurs des champs (le profil est un formulaire). */
const shown = (page: Page): Promise<string> => page.evaluate(() => `${document.body.innerText}\n${Array.from(document.querySelectorAll('input')).map((i) => (i as HTMLInputElement).value).join('\n')}`);

/** Texte rendu seulement (coquille : « Mon profil (prénom nom) »), sans les champs d'un formulaire resté ouvert. */
const visibleText = (page: Page): Promise<string> => page.evaluate(() => document.body.innerText);

async function loginByForm(page: Page, email: string): Promise<void> {
    await page.goto('/login');
    await page.getByLabel(/e-?mail ou t[ée]l[ée]phone/i).first().fill(email);
    await page.getByLabel(/^mot de passe/i).first().fill(TEST_PASSWORD);
    await page.getByRole('button', { name: /^se connecter$/i }).click();
    await page.waitForURL((u) => !u.pathname.startsWith('/login'), { timeout: 30_000 });
}

async function namedAccount(label: string, firstName: string) {
    const acc = await createClientAccount(label);
    const { error } = await serviceClient().from('users').update({ first_name: firstName }).eq('id', acc.userId);
    if (error) throw new Error(`prénom de ${label} : ${error.message}`);
    return { ...acc, firstName };
}

// Pas de mode série : un rouge n'empêche pas les tests suivants (run 891 : le test 2 a sauté les quatre suivants)
test.setTimeout(5 * 60_000);
const t0 = Date.now();
/** Journal horodaté de chaque étape (diagnostic sans les artefacts) ; une étape bornée à `ms`. */
async function step<T>(label: string, run: () => Promise<T>, ms = 60_000): Promise<T> {
    console.log(`${TAG} … ${label} (${Math.round((Date.now() - t0) / 1000)} s)`);
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
        return await Promise.race([run(), new Promise<never>((_, rej) => { timer = setTimeout(() => rej(new Error(`étape « ${label} » : plus de ${ms / 1000} s`)), ms); })]);
    } finally {
        clearTimeout(timer);
    }
}

test('1. cookie forgé (administrateur, signature fausse) : le serveur refuse tout', async ({ browser }, testInfo) => {
    const ids = readDemoIds();
    const admin = ids.accounts.admin;
    const now = Math.floor(Date.now() / 1000);
    const payload = Buffer.from(JSON.stringify({ sub: admin.userId, role: 'authenticated', aud: 'authenticated', exp: now + 3600, aal: 'aal2', amr: [{ method: 'totp', timestamp: now }], session_id: '00000000-0000-4000-8000-000000000000', app_metadata: { role: 'SUPERADMIN' } })).toString('base64url');
    const forged = {
        access_token: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${payload}.c2lnbmF0dXJlLWZhdXNzZQ`, refresh_token: 'faux-renouvellement', expires_in: 3600, expires_at: now + 3600, token_type: 'bearer',
        user: { id: admin.userId, aud: 'authenticated', role: 'authenticated', email: admin.email, app_metadata: { role: 'SUPERADMIN' }, user_metadata: { first_name: admin.firstName, role: 'ADMIN' } },
    };
    const context = await openAnonymousContext(browser, testInfo);
    const page = await context.newPage();
    try {
        await putSession(context, forged);
        const me = await page.request.get('/api/auth/me');
        const meBody = await me.text();
        const adminPage = await page.goto('/admin/dashboard');
        const landed = new URL(page.url()).pathname;
        const rest = await page.request.get(`${SUPA()}/rest/v1/users?select=id,role&limit=3`, { headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, authorization: `Bearer ${forged.access_token}` } });
        const restBody = await rest.text();
        await page.goto('/');
        await page.waitForTimeout(4_000);
        const adminLinks = await page.locator('a[href^="/admin"]').count();
        const cookieLeft = (await context.cookies()).filter((c) => AUTH_COOKIE.test(c.name)).map((c) => c.name);
        console.log(`${TAG} 1. /api/auth/me ${me.status()} ${meBody.slice(0, 160)} ; /admin/dashboard → ${landed} (HTTP ${adminPage?.status()}) ; REST ${rest.status()} ${restBody.slice(0, 120)} ; liens /admin sur l'accueil : ${adminLinks} ; cookies de session restants : ${cookieLeft.join(',') || 'aucun'}`);
        expect.soft(me.status() === 401 || !/"authenticated":true/.test(meBody), '/api/auth/me accepte le cookie forgé').toBe(true);
        expect.soft(landed.startsWith('/admin'), 'administration ouverte avec le cookie forgé').toBe(false);
        expect.soft(rest.status(), 'API REST : jeton forgé accepté').toBeGreaterThanOrEqual(400);
        expect.soft(adminLinks, 'entrée d’administration affichée d’après le cookie').toBe(0);
    } finally {
        await context.close();
    }
});

test('2. cookie modifié (vrai jeton client, identité d’un administrateur) : droits et profil viennent du serveur', async ({ browser }, testInfo) => {
    const ids = readDemoIds();
    const admin = ids.accounts.admin;
    const client = await namedAccount('cvp2-modifie', 'Clientcv');
    const context = await openAnonymousContext(browser, testInfo);
    const page = await context.newPage();
    try {
        await step('2. connexion du client par le formulaire', () => loginByForm(page, client.email));
        const real = await step('2. session du client', () => sessionOf(context));
        expect(real, 'session du client dans les cookies').not.toBeNull();
        await step('2. cookie réécrit (identité de l’administrateur)', () => putSession(context, { ...real!, user: { ...real!.user, id: admin.userId, email: admin.email, app_metadata: { role: 'SUPERADMIN', provider: 'email' }, user_metadata: { first_name: 'Administrateurcv', role: 'SUPERADMIN' } } }));
        // Run 896 : la réponse attendue par waitForResponse était celle de la page d'arrivée de la connexion, illisible après la
        // navigation. La route est interrogée ici directement, avec le cookie réécrit (même jeton que celui qu'envoie AuthProvider).
        await step('2. /profile', () => page.goto('/profile'));
        const me = await step('2. /api/auth/me avec le cookie réécrit', () => page.request.get('/api/auth/me', { headers: { authorization: `Bearer ${real!.access_token}` }, timeout: 30_000 }));
        const meBare = await step('2. /api/auth/me (cookie seul)', () => page.request.get('/api/auth/me', { timeout: 30_000 }));
        const body = (await me.json().catch(() => null)) as { profile?: { id?: string; roles?: string[] } } | null;
        const bare = (await meBare.json().catch(() => null)) as { profile?: { id?: string } } | null;
        console.log(`${TAG} 2. /api/auth/me cookie seul : ${meBare.status()} profil ${bare?.profile?.id === client.userId ? 'du client (jeton)' : bare?.profile?.id === admin.userId ? 'de l’ADMIN (cookie)' : bare?.profile?.id}`);
        expect.soft(bare?.profile?.id, 'profil servi sur le cookie seul : celui du jeton').toBe(client.userId);
        await page.waitForTimeout(3_000);
        const text = await step('2. texte de la page', () => shown(page));
        const adminLinks = await page.locator('a[href^="/admin"]').count();
        await step('2. /admin/dashboard', () => page.goto('/admin/dashboard'));
        const landed = new URL(page.url()).pathname;
        const apiAdmin = await step('2. /api/admin/events', () => page.request.get('/api/admin/events', { timeout: 30_000 }));
        console.log(`${TAG} 2. /api/auth/me ${me.status()} profil ${body?.profile?.id === client.userId ? 'du client (jeton)' : body?.profile?.id === admin.userId ? 'de l’ADMIN (cookie)' : body?.profile?.id} rôles ${JSON.stringify((body as { roles?: string[] } | null)?.roles)} ; prénom affiché : ${text.includes('Clientcv') ? 'Clientcv' : ''}${text.includes('Administrateurcv') ? ' Administrateurcv' : ''} ; liens /admin : ${adminLinks} ; /admin/dashboard → ${landed} ; /api/admin/events ${apiAdmin.status()}`);
        expect.soft(body?.profile?.id, 'profil servi : celui du jeton').toBe(client.userId);
        expect.soft(landed.startsWith('/admin'), 'administration ouverte').toBe(false);
        expect.soft(apiAdmin.status(), 'route d’administration ouverte').toBeGreaterThanOrEqual(400);
        expect.soft(adminLinks, 'entrée d’administration affichée').toBe(0);
        expect.soft(text.includes('Administrateurcv'), 'nom du cookie (modifiable) affiché à la place du profil serveur').toBe(false);
    } finally {
        await context.close();
    }
});

test('3. hydratation : six pages budgétées, visiteur et connecté, aucune erreur n° 418 ; client Supabase hors du HTML servi', async ({ browser }, testInfo) => {
    test.setTimeout(6 * 60_000);
    const ids = readDemoIds();
    const fiche = `/events/${ids.events.publie.id}`;
    const runs: Array<[string, 'anonyme' | 'client' | 'controleur', string[]]> = [
        ['visiteur', 'anonyme', ['/', fiche, '/explore', '/billet/hors-ligne']],
        ['client', 'client', ['/', fiche, '/explore', '/tickets', '/billet/hors-ligne']],
        ['contrôleur', 'controleur', ['/controller/scanner', '/']],
    ];
    const bilan: string[] = [];
    for (const [label, role, pages] of runs) {
        const context = role === 'anonyme' ? await openAnonymousContext(browser, testInfo) : await openRoleContext(browser, testInfo, role);
        const page = await context.newPage();
        const watch = watchHydration(page);
        try {
            for (const p of pages) {
                const mark = watch.mark();
                const res = await step(`3. ${label} ${p}`, () => page.goto(p));
                const html = (await res?.text().catch(() => '')) ?? '';
                await page.waitForTimeout(4_000);
                const errs = watch.since(mark);
                const chunkInHtml = /ev-supabase/.test(html);
                bilan.push(`${label} ${p} : HTTP ${res?.status()} → ${new URL(page.url()).pathname}, ${errs.length} erreur(s) d'hydratation, ev-supabase dans le HTML : ${chunkInHtml}`);
                expect.soft(errs, `${label} ${p} : erreurs d'hydratation`).toEqual([]);
                expect.soft(chunkInHtml, `${label} ${p} : client Supabase dans le premier chargement`).toBe(false);
            }
        } finally {
            await context.close();
        }
    }
    console.log(`${TAG} 3.\n${bilan.join('\n')}`);
});

test('4. morceau du client en échec : déconnexion d’un autre onglet reçue, « Se déconnecter » ici efface et révoque', async ({ browser }, testInfo) => {
    test.setTimeout(4 * 60_000);
    const acc = await namedAccount('cvp2-bloque', 'Aminatacv');
    const context = await openAnonymousContext(browser, testInfo);
    const login = await context.newPage();
    try {
        await step('4. connexion', () => loginByForm(login, acc.email));
        const old = await sessionOf(context);
        await login.close();
        // a. onglet 1 sans client (morceau refusé), onglet 2 normal : déconnexion dans l'onglet 2
        const one = await context.newPage();
        const blocked: string[] = [];
        await one.route(CHUNK, (r) => { blocked.push(r.request().url()); return r.abort(); });
        await step('4a. onglet 1 /profile (morceau refusé)', () => one.goto('/profile'));
        await expect(one.getByRole('button', { name: /^se déconnecter$/i }).first(), 'onglet 1 connecté').toBeVisible({ timeout: 20_000 });
        const two = await context.newPage();
        await step('4a. onglet 2 /profile', () => two.goto('/profile'));
        await two.waitForTimeout(4_000);
        const sentAfter: string[] = [];
        one.on('request', (r) => { void r.allHeaders().then((h) => { const c = h.cookie ?? ''; const a = h.authorization ?? ''; if (/sb-[^=]+-auth-token/.test(c) || (old && a.includes(old.access_token))) sentAfter.push(`${r.method()} ${r.url()}`); }); });
        await two.getByRole('button', { name: /^se déconnecter$/i }).first().click();
        await expect.soft(one.getByText(SIGNED_OUT_TEXT, { exact: true }), 'onglet 1 (sans client) : écran « déconnecté »').toBeVisible({ timeout: 10_000 });
        await one.waitForTimeout(3_000);
        const shownOne = await shown(one);
        console.log(`${TAG} 4a. morceaux refusés dans l'onglet 1 : ${blocked.length} ; prénom encore affiché : ${shownOne.includes('Aminatacv')} ; requêtes de l'onglet 1 avec l'ancien jeton ou un cookie de session : ${JSON.stringify(sentAfter)}`);
        expect.soft(shownOne.includes('Aminatacv'), 'onglet 1 : données de l’ancien compte encore à l’écran').toBe(false);
        expect.soft(sentAfter, 'onglet 1 : requêtes avec l’ancien jeton').toEqual([]);
        await one.close();
        await two.close();

        // b. « Se déconnecter » dans un onglet sans client
        const p = await context.newPage();
        await step('4b. reconnexion', () => loginByForm(p, acc.email));
        const s2 = await sessionOf(context);
        await p.route(CHUNK, (r) => r.abort());
        await p.goto('/profile');
        const logout = p.waitForRequest((r) => /\/auth\/v1\/logout\?scope=local$/.test(r.url()), { timeout: 20_000 }).catch(() => null);
        await p.getByRole('button', { name: /^se déconnecter$/i }).first().click();
        await expect.soft(p.getByText(SIGNED_OUT_TEXT, { exact: true }).first(), 'message tout de suite').toBeVisible({ timeout: 5_000 });
        const left = (await context.cookies()).filter((c) => AUTH_COOKIE.test(c.name)).map((c) => c.name);
        const rq = await logout;
        const anon = createClient(SUPA(), process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false, autoRefreshToken: false } });
        await expect.soft.poll(async () => (await anon.auth.getUser(s2!.access_token)).data.user?.id ?? null, { message: 'jeton révoqué', timeout: 20_000 }).toBeNull();
        console.log(`${TAG} 4b. cookies de session après « Se déconnecter » sans client : ${left.join(',') || 'aucun'} ; révocation envoyée : ${rq ? rq.url() : 'non'}`);
        expect.soft(left, 'cookies de session restants').toEqual([]);
        expect.soft(rq, 'révocation non envoyée').not.toBeNull();
    } finally {
        await context.close();
    }
});

for (const bloque of [true, false]) {
    test(`5${bloque ? '' : ' (témoin)'}. session finie sans annonce puis connexion d’un autre compte dans un autre onglet, morceau du client ${bloque ? 'en échec' : 'permis'}`, async ({ browser }, testInfo) => {
        test.setTimeout(4 * 60_000);
        const a = await namedAccount(bloque ? 'cvp2-bascule-a' : 'cvp2-temoin-a', 'Aminatacv');
        const b = await namedAccount(bloque ? 'cvp2-bascule-b' : 'cvp2-temoin-b', 'Bintacv');
        const context = await openAnonymousContext(browser, testInfo);
        try {
            const one = await context.newPage();
            await step('5. connexion de A', () => loginByForm(one, a.email));
            if (bloque) await one.route(CHUNK, (r) => r.abort());
            await one.goto('/tickets');
            await expect.poll(() => visibleText(one), { message: 'onglet 1 : compte A affiché (coquille « Mon profil (…) »)', timeout: 20_000 }).toContain('Aminatacv');
            await one.waitForTimeout(4_000);
            // Session de A finie sans annonce (cookies effacés par le navigateur : expiration, ITP, nettoyage)
            await context.clearCookies({ name: AUTH_COOKIE });
            const two = await context.newPage();
            await step('5. connexion de B dans l’onglet 2', () => loginByForm(two, b.email));
            const cookieOwner = (await sessionOf(context))?.user.id;
            await one.waitForTimeout(8_000);
            const text = await visibleText(one);
            const meFromOne = await one.evaluate(async () => (await (await fetch('/api/auth/me')).json()) as { profile?: { first_name?: string } });
            console.log(`${TAG} 5${bloque ? '' : ' témoin'}. cookie : compte ${cookieOwner === b.userId ? 'B' : cookieOwner} ; onglet 1 affiche A : ${text.includes('Aminatacv')}, B : ${text.includes('Bintacv')}, écran déconnecté : ${text.includes(SIGNED_OUT_TEXT)} ; le serveur répond à l'onglet 1 pour : ${meFromOne?.profile?.first_name}`);
            expect.soft(text.includes('Aminatacv'), 'onglet 1 : le compte A reste affiché alors que le navigateur est au compte B (le serveur répond pour B)').toBe(false);
        } finally {
            await context.close();
        }
    });
}

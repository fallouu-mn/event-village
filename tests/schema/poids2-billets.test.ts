/**
 * Lot « poids 2 », correctifs après contre-vérification — décision du 29/11 (T3) sur les billets hors ligne.
 *
 * Les billets hors ligne ne sont JAMAIS effacés sur la seule absence de cookie ou de session (cookie échu, effacé par le
 * navigateur — Safari : 7 jours —, page ouverte sans réseau) : c'est le but même du billet sans réseau. Ils ne le sont
 * que : (a) à « Se déconnecter » ou « Déconnecter tous mes appareils » faits sur cet appareil ; (b) à une session close
 * par le serveur (signal `ev-session-close` du middleware, cvf2b 6.5) ; (c) quand un AUTRE compte se connecte.
 *
 * Vrai stockage (lib/tickets/offline-store.ts, offline-lots.ts) sur un faux IndexedDB, vrai lib/auth/session-signal.ts
 * sur un faux document.cookie, et lecture du texte d'AuthProvider pour les appels (écouteur inchangé).
 */
import { beforeEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { authProviderParts, installIndexedDB, installWindow, read, storedLot, stripComments } from '../audit/cvf2b-56-helpers';

const g = globalThis as unknown as Record<string, unknown>;

/** Faux document.cookie : écriture « nom=valeur », effacement par « max-age=0 », lecture « a=1; b=2 ». */
function installCookies(initial: Record<string, string>): Map<string, string> {
    const jar = new Map(Object.entries(initial));
    g.document = {
        get cookie(): string {
            return Array.from(jar, ([n, v]) => `${n}=${v}`).join('; ');
        },
        set cookie(line: string) {
            const [pair, ...attrs] = line.split(';');
            const eq = pair.indexOf('=');
            const name = pair.slice(0, eq).trim();
            const value = pair.slice(eq + 1).trim();
            if (!value || attrs.some((a) => /^\s*max-age=0\s*$/i.test(a))) jar.delete(name);
            else jar.set(name, value);
        },
    };
    return jar;
}

const SESSION_COOKIE = 'sb-127-auth-token';

async function modules() {
    const store = await import('../../lib/tickets/offline-store');
    const lots = await import('../../lib/tickets/offline-lots');
    const signal = await import('../../lib/auth/session-signal');
    return { ...store, ...lots, ...signal };
}

/** Un billet hors ligne enregistré pour `userId` ; rend le nombre de billets du compte courant. */
async function withTicket(userId: string): Promise<number> {
    const m = await modules();
    await m.clearOfflineStore();
    await m.setCurrentOfflineUser(userId);
    await m.saveOfflineLot(userId, storedLot(randomUUID()) as never);
    return (await m.listCurrentOfflineLots()).lots.length;
}
const count = async (): Promise<number> => (await (await modules()).listCurrentOfflineLots()).lots.length;

beforeEach(() => {
    installWindow();
    installIndexedDB();
});

describe('T3 — billets gardés sans session ni réseau', () => {
    test('cookie supprimé (visiteur pour le navigateur), sans signal : purge « sans session » faite, billets GARDÉS', async () => {
        const A = randomUUID();
        assert.equal(await withTicket(A), 1, 'témoin : un billet enregistré');
        installCookies({ 'ev-theme': 'clair' });
        const m = await modules();
        // Chemin réel d'AuthProvider (INITIAL_SESSION sans compte) : sessionEnded() puis clearOfflineStore(true)
        assert.equal(m.sessionEnded(), true, 'sans cookie : session finie (autres purges du chemin cvf2b 6.5 gardées)');
        assert.equal(m.sessionClosedBySignal(), false);
        assert.equal(await m.clearOfflineStore(true), true);
        assert.equal(await count(), 1, 'billet effacé sur la seule absence du cookie');
    });

    test('jeton échu, cookie encore là, sans réseau : aucune purge (sessionEnded faux) ; billets gardés', async () => {
        const A = randomUUID();
        await withTicket(A);
        installCookies({ [SESSION_COOKIE]: 'base64-eyJleHBpcmVkIjp0cnVlfQ' });
        const m = await modules();
        assert.equal(m.sessionEnded(), false, 'cookie présent : pas une fin de session');
        assert.equal(await count(), 1);
    });
});

describe('T3 — les trois effacements voulus restent entiers', () => {
    test('(a) « Se déconnecter » / « Déconnecter tous mes appareils » sur cet appareil : clearOfflineStore() efface', async () => {
        await withTicket(randomUUID());
        const m = await modules();
        assert.equal(await m.clearOfflineStore(), true);
        assert.equal(await count(), 0);
        const { signOut, signedOut } = authProviderParts();
        assert.match(signOut, /void clearOfflineStore\(\);/, 'signOut(scope) efface toujours les billets (« partout » compris)');
        assert.match(signedOut, /void clearOfflineStore\(\);/, 'SIGNED_OUT (déconnexion vue d’un autre onglet) efface toujours');
    });

    test('(b) session close par le serveur (signal du middleware) : billets effacés, signal consommé', async () => {
        await withTicket(randomUUID());
        const jar = installCookies({ 'ev-session-close': '1' });
        const m = await modules();
        assert.equal(m.sessionCloseSignalled(), true);
        assert.equal(m.sessionEnded(), true);
        assert.equal(m.sessionClosedBySignal(), true);
        assert.equal(jar.has('ev-session-close'), false, 'signal consommé');
        assert.equal(await m.clearOfflineStore(true), true);
        assert.equal(await count(), 0, 'session révoquée par le serveur : billets encore là');
    });

    test('(c) un AUTRE compte se connecte (page rechargée, ancien compte inconnu, tout rôle) : billets effacés ; même compte : gardés', async () => {
        const A = randomUUID();
        const B = randomUUID();
        await withTicket(A);
        const m = await modules();
        assert.equal(await m.clearOfflineStoreOfOtherAccount(A), true);
        assert.equal(await count(), 1, 'même compte : billets gardés');
        assert.equal(await m.clearOfflineStoreOfOtherAccount(B), true);
        assert.equal(await count(), 0, 'autre compte : billets de A encore là');
        assert.equal((await m.listCurrentOfflineLots()).userId, null, 'compte courant du stockage retiré');
    });

    test('AuthProvider : écouteur inchangé ; garde (c) sur le compte connecté, hors de l’écouteur', () => {
        const { listener, full } = authProviderParts();
        assert.match(listener, /else if \(event === 'INITIAL_SESSION' && !nextUserId && sessionEnded\(\)\) \{\s*void clearOfflineStore\(true\);/);
        assert.doesNotMatch(listener, /clearOfflineStoreOfOtherAccount/, 'la garde (c) n’est pas dans l’écouteur');
        assert.match(full, /const connectedId = user\?\.id \?\? null;\s*useEffect\(\(\) => \{\s*if \(connectedId\) void clearOfflineStoreOfOtherAccount\(connectedId\);\s*\}, \[connectedId\]\);/);
        const store = stripComments(read('lib/tickets/offline-store.ts'));
        assert.match(store, /if \(onlyIfPresent && !sessionClosedBySignal\(\)\) return true;/, 'chemin « sans session » : billets gardés sans le signal du serveur');
    });
});

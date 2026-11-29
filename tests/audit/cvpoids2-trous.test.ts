/**
 * Contre-vérification du lot « poids 2 » (session chargée après l'affichage) — trous et garde-fous, SANS base.
 *
 * Chaque scénario tourne deux fois, dans un processus neuf (un onglet ; tests/audit/cvpoids2/scenario.ts) :
 *  « avant » = AuthProvider de main (client Supabase créé au montage, écouteur sur client.auth.onAuthStateChange) ;
 *  « après » = AuthProvider du lot (écouteur sur authState.onAuthStateChange, client chargé après l'affichage).
 * L'écouteur exécuté est le texte RÉEL de components/providers/AuthProvider.tsx ; vraie bibliothèque (auth-js 2.114,
 * @supabase/ssr 0.12.5) ; seul GoTrue est simulé. Les effets notés (purges, écran « déconnecté », profil lu, état final)
 * sont comparés : vert = même comportement qu'avant le lot (ou attaque bloquée), rouge = trou.
 *
 * Trous (rouges) : T1 hors ligne avec un cookie échu, illisible ou d'un autre projet : aucun événement de session ;
 * T2 cookie entre guillemets : le lot annonce un compte que la bibliothèque ne lit pas ; T3 (préexistant, hors du lot)
 * page chargée sans cookie de session, sans réseau : les billets hors ligne sont effacés à l'ouverture de la page hors
 * ligne. Le trou du morceau en échec (T4) se montre dans un vrai navigateur : e2e/cv-poids2.spec.ts.
 */
import { before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import path from 'node:path';
import { installIndexedDB, installWindow, storedLot } from './cvf2b-56-helpers';

const SCENARIO = path.join(process.cwd(), 'tests', 'audit', 'cvpoids2', 'scenario.ts');
const NAMES = [
    'session-valide', 'visiteur', 'echu-renouvele', 'echu-refuse', 'echu-hors-ligne', 'illisible-hors-ligne',
    'autre-projet-hors-ligne', 'session-valide-hors-ligne', 'presque-echu-9s', 'presque-echu-30s',
    'echeance-sans-moment-libre', 'autre-onglet-deconnecte', 'autre-onglet-sans-client-deconnecte',
    'autre-onglet-autre-compte', 'visiteur-puis-connexion-autre-onglet', 'deconnexion-ici-avant-chargement',
    'deconnexion-ici-hors-ligne', 'hors-ligne-sans-cookie', 'session-close-signal', 'jeton-revoque-serveur', 'cookie-forge',
    'lecture-cookie',
] as const;
type Mode = 'avant' | 'apres';
interface Phase { phase: string; events: string[]; effects: string[]; state: Record<string, unknown>; clientLoaded: boolean; realtimeToken: string | null; cookies: string[]; rows?: Array<Record<string, unknown>> }
interface Result { scenario: string; mode: Mode; phases: Phase[]; requetes: string[]; apresDeconnexionAncienJeton: string[] | null }

const results = new Map<string, Result>();

function runOne(name: string, mode: Mode): Promise<Result> {
    return new Promise((resolve, reject) => {
        const child = spawn(process.execPath, ['--import', 'tsx', SCENARIO, name, mode], {
            cwd: process.cwd(),
            env: { ...process.env, NEXT_PUBLIC_SUPABASE_URL: 'http://127.0.0.1:54321', NEXT_PUBLIC_SUPABASE_ANON_KEY: 'cle-anon-de-test' },
        });
        let out = '';
        child.stdout.on('data', (d) => { out += String(d); });
        child.stderr.on('data', (d) => { out += String(d); });
        const timer = setTimeout(() => child.kill(), 150_000);
        child.on('close', () => {
            clearTimeout(timer);
            const line = out.split('\n').find((l) => l.startsWith('RESULTAT '));
            if (!line) reject(new Error(`${name} ${mode} : pas de résultat\n${out.slice(-1500)}`));
            else resolve(JSON.parse(line.slice(9)) as Result);
        });
    });
}

const get = (name: string, mode: Mode): Result => {
    const r = results.get(`${name}.${mode}`);
    assert.ok(r, `${name} ${mode} : scénario non exécuté`);
    return r;
};
const last = (r: Result): Phase => r.phases[r.phases.length - 1];
const line = (p: Phase): string => `[${p.phase}] événements : ${p.events.join(' | ') || 'aucun'} ; effets : ${p.effects.join(', ') || 'aucun'} ; état ${JSON.stringify(p.state)} ; client chargé ${p.clientLoaded}`;
function print(name: string): void {
    for (const mode of ['avant', 'apres'] as const) {
        const r = results.get(`${name}.${mode}`);
        if (!r) continue;
        for (const p of r.phases) console.log(`[CV-POIDS2] ${name} ${mode.padEnd(5)} ${p.rows ? JSON.stringify(p.rows) : line(p)}`);
        if (r.apresDeconnexionAncienJeton) console.log(`[CV-POIDS2] ${name} ${mode.padEnd(5)} requêtes avec l'ancien jeton après la déconnexion : ${JSON.stringify(r.apresDeconnexionAncienJeton)}`);
    }
}
const PURGES = /^(clearOfflineStore|clearAllScanMemory|clearAllDrafts\(\)|clearPaymentHandoffs|clearDevicePrefs|setSignedOut\(true\)|unsubscribePush)/;
const purges = (p: Phase): string[] => [...new Set(p.effects.filter((e) => PURGES.test(e)))].sort();

before(async () => {
    const jobs: Array<[string, Mode]> = NAMES.flatMap((n) => [[n, 'avant'], [n, 'apres']] as Array<[string, Mode]>);
    // Deux processus à la fois au plus (mémoire du poste et des runners)
    const worker = async () => {
        for (let job = jobs.shift(); job; job = jobs.shift()) results.set(`${job[0]}.${job[1]}`, await runOne(job[0], job[1]));
    };
    await Promise.all([worker(), worker()]);
}, { timeout: 900_000 });

// ── Garde-fous : même comportement qu'avant le lot ──────────────────────────────────────────────────────────────────
describe('G. même comportement qu’avant le lot (écouteur réel d’AuthProvider)', () => {
    const same: Array<[string, string]> = [
        ['session-valide', 'session valable : compte, jeton, profil lu une fois'],
        ['visiteur', 'visiteur : INITIAL_SESSION sans session, purge cvf2b 6.5'],
        ['echu-renouvele', 'jeton échu en ligne : renouvelé (TOKEN_REFRESHED)'],
        ['echu-refuse', 'jeton échu, renouvellement refusé : SIGNED_OUT et purges'],
        ['presque-echu-9s', 'jeton à 9 s : rien d’annoncé du cookie, client tout de suite'],
        ['presque-echu-30s', 'jeton à 30 s : annoncé, puis renouvelé tout de suite'],
        ['echeance-sans-moment-libre', 'aucun moment libre : client chargé 90 s avant l’échéance'],
        ['autre-onglet-deconnecte', 'déconnexion dans un autre onglet (client chargé là-bas) avant le chargement ici'],
        ['autre-onglet-sans-client-deconnecte', 'déconnexion dans un autre onglet sans client'],
        ['autre-onglet-autre-compte', 'connexion d’un autre compte dans un autre onglet : purge et bascule'],
        ['visiteur-puis-connexion-autre-onglet', 'visiteur puis connexion dans un autre onglet'],
        ['deconnexion-ici-avant-chargement', '« Se déconnecter » avant le chargement du client'],
        ['deconnexion-ici-hors-ligne', '« Se déconnecter » sans réseau'],
        ['session-close-signal', 'session close par le middleware (cvf2b 6.5, cv11b-3, cv11cb-3, cv12b-3)'],
        ['jeton-revoque-serveur', 'session révoquée côté serveur, jeton encore valable : aucun contrôle dans le navigateur, ni avant ni après'],
        ['cookie-forge', 'cookie forgé : annoncé comme avant (auth-js ne vérifie pas non plus) ; le serveur décide (e2e)'],
        ['session-valide-hors-ligne', 'session valable sans réseau : annoncée, client au retour du réseau'],
    ];
    for (const [name, why] of same) {
        test(`${name} — ${why}`, () => {
            print(name);
            const a = last(get(name, 'avant'));
            const b = last(get(name, 'apres'));
            for (const k of ['user', 'token', 'profile', 'isLoading', 'signedOut']) assert.equal(b.state[k], a.state[k], `état final « ${k} » : avant ${a.state[k]}, après ${b.state[k]}`);
            const missing = purges(a).filter((e) => !purges(b).includes(e));
            assert.deepEqual(missing, [], `purges faites avant le lot et plus après : ${missing.join(', ')}`);
            const r = get(name, 'apres');
            assert.deepEqual(r.apresDeconnexionAncienJeton ?? [], [], 'requête partie avec l’ancien jeton après la déconnexion');
            if (b.state.user === null) assert.notEqual(b.realtimeToken, 'A1', 'temps réel resté sur le jeton de l’ancien compte');
        });
    }

    test('ordre réel des événements reçus par AuthProvider (audits cvf2b-5, cvf2b-6, cv11b-3, cv11cb-3, cv12b-3)', () => {
        for (const name of ['autre-onglet-autre-compte', 'autre-onglet-deconnecte', 'autre-onglet-sans-client-deconnecte', 'session-close-signal', 'deconnexion-ici-avant-chargement']) {
            for (const mode of ['avant', 'apres'] as const) console.log(`[CV-POIDS2] ordre ${name} ${mode} : ${last(get(name, mode)).events.join(' → ')}`);
        }
        // cvf2b-5 c : SIGNED_IN d'un autre compte reçu, l'ancien compte purgé (clearOfflineStore sans argument)
        assert.ok(last(get('autre-onglet-autre-compte', 'apres')).events.some((e) => e.startsWith('SIGNED_IN B')));
        assert.ok(last(get('autre-onglet-autre-compte', 'apres')).effects.includes('clearOfflineStore()'));
        // cvf2b-6 1 : SIGNED_OUT reçu dans l'onglet 2 avant tout chargement du client
        for (const n of ['autre-onglet-deconnecte', 'autre-onglet-sans-client-deconnecte']) {
            const p = get(n, 'apres').phases[0];
            assert.equal(p.clientLoaded, false, `${n} : client déjà chargé, le cas n'est pas éprouvé`);
            assert.ok(p.events.some((e) => e.startsWith('SIGNED_OUT')), `${n} : SIGNED_OUT non reçu sans le client`);
        }
    });

    test('lecture du cookie : jamais un AUTRE compte que celui que lit @supabase/ssr (en-têtes bruts)', () => {
        print('lecture-cookie');
        const rows = get('lecture-cookie', 'apres').phases[0].rows ?? [];
        const other = rows.filter((r) => r.lot !== 'none' && r.lot !== 'unreadable' && r.ssr !== '∅' && r.lot !== r.ssr);
        assert.deepEqual(other, [], 'le lot annonce un autre compte que la bibliothèque');
    });
});

// ── Trous ────────────────────────────────────────────────────────────────────────────────────────────────────────────
describe('T. trous', () => {
    for (const name of ['echu-hors-ligne', 'illisible-hors-ligne', 'autre-projet-hors-ligne']) {
        test(`T1 ${name} : sans réseau, AuthProvider reçoit une issue (avant : INITIAL_SESSION sans session)`, () => {
            print(name);
            const a = get(name, 'avant').phases[0];
            const b = get(name, 'apres').phases[0];
            assert.ok(a.events.some((e) => e.startsWith('INITIAL_SESSION')), 'témoin : avant le lot, INITIAL_SESSION arrive');
            assert.ok(b.events.some((e) => e.startsWith('INITIAL_SESSION')),
                `après le lot, sans réseau : aucun événement (${b.events.length}), isLoading reste ${b.state.isLoading} — chargement sans fin de tout écran qui attend la session`);
        });
    }

    test('T2 cookie entre guillemets : le lot n’annonce pas un compte que la bibliothèque ne lit pas', () => {
        const rows = get('lecture-cookie', 'apres').phases[0].rows ?? [];
        const r = rows.find((x) => x.cas === 'valeur entre guillemets');
        console.log(`[CV-POIDS2] T2 ${JSON.stringify(r)}`);
        assert.ok(r);
        assert.ok(!(r.lot !== 'none' && r.lot !== 'unreadable' && r.ssr === '∅'), `lot : ${r.lot}, @supabase/ssr : ${r.ssr} — compte annoncé puis retiré au chargement du client`);
    });

    test('T3 (préexistant, hors du lot) page hors ligne sans cookie de session et sans réseau : le billet reste', async () => {
        print('hors-ligne-sans-cookie');
        const p = get('hors-ligne-sans-cookie', 'apres').phases[0];
        const purge = p.effects.find((e) => e.startsWith('clearOfflineStore'));
        // Effet réel de cette purge sur le stockage hors ligne (vraie lib/tickets/offline-store.ts, faux IndexedDB)
        installWindow();
        installIndexedDB();
        const { clearOfflineStore } = await import('../../lib/tickets/offline-store');
        const { listCurrentOfflineLots, saveOfflineLot, setCurrentOfflineUser } = await import('../../lib/tickets/offline-lots');
        const A = randomUUID();
        await setCurrentOfflineUser(A);
        await saveOfflineLot(A, storedLot(randomUUID()) as never);
        const before = (await listCurrentOfflineLots()).lots.length;
        if (purge) await clearOfflineStore(purge === 'clearOfflineStore(true)');
        const afterPurge = (await listCurrentOfflineLots()).lots.length;
        console.log(`[CV-POIDS2] T3 effets d'AuthProvider sans réseau ni cookie : ${p.effects.join(', ')} ; billets du téléphone : ${before} → ${afterPurge}`);
        assert.equal(before, 1, 'témoin : un billet hors ligne enregistré');
        assert.equal(afterPurge, 1, `sans réseau et sans cookie de session (cookie expiré, effacé par le navigateur — ITP de Safari : 7 jours —), l'ouverture de la page hors ligne efface les billets (${purge}) : la page les lit avant la purge, puis ne les a plus au premier retour sur la page (visibilitychange : écran verrouillé puis rallumé à l'entrée)`);
    });
});

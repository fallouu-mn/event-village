/**
 * Lot « poids 2 » — client Supabase du navigateur chargé seulement quand il sert, après l'affichage.
 *
 * Avant : lib/supabase/client.ts (@supabase/ssr, auth-js, realtime-js, postgrest-js, storage-js : environ 50 Ko gzip) était
 * importé par AuthProvider, donc dans le premier chargement de TOUTES les pages, alors que rien de ce qui s'affiche au
 * premier chargement n'en dépend : le profil vient de /api/auth/me, la session du cookie (lib/auth/cookie-session.ts).
 *
 * Ici, UN SEUL import() pour toute l'application (un seul morceau, « ev-supabase ») ; personne n'importe client.ts
 * autrement (tests/schema/poids2-supabase.test.ts). Le client est demandé :
 *  - par lib/auth/auth-state.ts, après l'affichage, quand une session existe (renouvellement du jeton, déconnexion vue dans
 *    les autres onglets) ; tout de suite si le jeton du cookie arrive à échéance ou si le cookie est illisible ;
 *  - par le temps réel (hooks/useRealtimeRefresh.ts, scanner), après l'affichage ;
 *  - par les écrans de connexion (formulaire, code, mot de passe oublié, inscription) au moment du geste.
 * Hors ligne : rien n'est demandé sans réseau (lib/auth/auth-state.ts attend « online »). Le service worker ne garde PAS
 * ce morceau (public/sw.js ne garde que les morceaux cités par le HTML de /billet/hors-ligne) : la page hors ligne n'en a
 * pas besoin (e2e terrain n° 13).
 */
import { warmWhenIdle } from '@/lib/ui/warm-when-idle';

export type BrowserClient = ReturnType<typeof import('./client').getBrowserClient>;

/** Rend la main au navigateur (scheduler.yield s'il existe, sinon une tâche à 0 ms). */
function yieldToBrowser(): Promise<void> {
    const s = (globalThis as { scheduler?: { yield?: () => Promise<void> } }).scheduler;
    if (typeof s?.yield === 'function') return s.yield();
    return new Promise((resolve) => { setTimeout(resolve, 0); });
}

let instance: BrowserClient | null = null;
let loading: Promise<BrowserClient> | null = null;
const readyListeners = new Set<(client: BrowserClient) => void>();

/**
 * Client Supabase du navigateur (le même pour toute l'application). Le premier appel télécharge le morceau ; un échec
 * (réseau coupé) rejette, et l'appel suivant réessaie.
 */
export function loadBrowserClient(): Promise<BrowserClient> {
    if (instance) return Promise.resolve(instance);
    if (!loading) {
        loading = import(/* webpackChunkName: "ev-supabase" */ './client')
            // Mes billets (run 864) : évaluation des modules ET création du client dans la même tâche = une tâche longue de
            // 114 ms après l'affichage, comptée dans le temps de blocage. La création (auth-js, verrous, cookies, abonnés)
            // passe au tour suivant du navigateur : deux tâches plus courtes, le téléphone répond entre les deux.
            .then((m) => yieldToBrowser().then(() => m))
            .then((m) => {
                const client = m.getBrowserClient();
                instance = client;
                // Abonnés prévenus dans l'ordre d'inscription, avant tout autre usage du client (lib/auth/auth-state.ts
                // s'abonne ainsi aux événements de la session avant la fin de l'initialisation d'auth-js)
                for (const listener of Array.from(readyListeners)) listener(client);
                readyListeners.clear();
                return client;
            })
            .catch((err: unknown) => {
                loading = null;
                throw err;
            });
    }
    return loading;
}

/** Client déjà chargé, sans rien télécharger (null sinon). */
export function peekBrowserClient(): BrowserClient | null {
    return instance;
}

/**
 * Prévient `listener` dès que le client existe (tout de suite s'il existe déjà), sans jamais le faire télécharger.
 * Rend la fonction de désinscription.
 */
export function onBrowserClientReady(listener: (client: BrowserClient) => void): () => void {
    if (instance) {
        listener(instance);
        return () => undefined;
    }
    readyListeners.add(listener);
    return () => {
        readyListeners.delete(listener);
    };
}

/**
 * Lance `run` après l'affichage : au prochain moment libre une fois la page prête (warmWhenIdle : jamais pendant le premier
 * écran utile d'une page, `[data-ev-hold-warm]`). Sans réseau, attend le retour du réseau (warmWhenIdle seul ne
 * relancerait pas). Rend la fonction d'annulation.
 */
export function afterDisplay(run: () => void): () => void {
    let cancelWarm: (() => void) | null = null;
    let done = false;
    // warmWhenIdle ne lance rien sans réseau et ne réessaie pas : chaque retour du réseau relance l'attente
    const start = (): void => {
        if (done) return;
        cancelWarm?.();
        cancelWarm = warmWhenIdle(() => {
            if (done) return;
            done = true;
            window.removeEventListener('online', start);
            run();
        });
    };
    window.addEventListener('online', start);
    start();
    return () => {
        done = true;
        window.removeEventListener('online', start);
        cancelWarm?.();
    };
}

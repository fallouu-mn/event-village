/**
 * Lot « Préparation de la production » — suivi des erreurs sans service tiers obligatoire.
 *
 * Les erreurs du serveur (instrumentation `onRequestError`) et celles des navigateurs
 * (POST /api/client-error, quota dans la route) passent par `recordAppError` :
 * assainissement (jamais de numéro, d'e-mail, de code ni de jeton : voir
 * `sanitizeErrorMessage` / `sanitizeErrorPath`), empreinte de regroupement
 * (source + nom + message assaini), puis enregistrement en base par la RPC
 * `app_error_record` (migration 20270222000001), qui compte, groupe et alerte
 * les administrateurs par la boîte d'envoi existante. Aucun échec ici ne
 * remonte à l'appelant : une panne du suivi ne doit jamais casser une page.
 *
 * Point d'entrée externe (Sentry ou autre) : `forwardToExternalMonitor`.
 * Aujourd'hui aucun revendeur n'est branché et aucune dépendance n'est
 * ajoutée ; si `SENTRY_DSN` est un jour défini, c'est cette fonction qui
 * appellera le SDK correspondant — rien d'autre n'est à changer.
 */
import { getServiceRoleClient } from '@/lib/supabase/server';

export type AppErrorSource = 'SERVER' | 'CLIENT';

export interface AppErrorInput {
    source: AppErrorSource;
    name?: unknown;
    message?: unknown;
    path?: unknown;
    /** Fenêtre de déduplication en mémoire (ms) ; 0 = aucune (tests). */
    dedupeWindowMs?: number;
}

const MAX_MESSAGE_LENGTH = 300;
const MAX_NAME_LENGTH = 80;
const MAX_PATH_LENGTH = 200;
const DEFAULT_DEDUPE_WINDOW_MS = 5_000;

const UUID_RE = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi;
const EMAIL_RE = /[^\s@]+@[^\s@]+\.[^\s@]{2,}/g;
const URL_RE = /https?:\/\/\S+/gi;
/** Numéro de téléphone « humain » : indicatif éventuel puis groupes de chiffres séparés. */
const PHONE_RE = /(?:\+\d{1,3}[\s.-]?)?(?:\(\d+\)[\s.-]?)?\d[\d\s.-]{6,}\d/g;
const LONG_DIGITS_RE = /\d{6,}/g;
const LONG_TOKEN_RE = /[A-Za-z0-9_\-]{32,}/g;
const JWT_RE = /eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/g;

/**
 * Message sûr à conserver : les adresses (e-mail, URL complète), les numéros
 * (téléphone ou longue suite de chiffres), les identifiants et les longs
 * jetons sont remplacés. Le résultat est borné à 300 caractères.
 */
export function sanitizeErrorMessage(raw: unknown): string {
    let text = typeof raw === 'string' ? raw : raw instanceof Error ? raw.message : '';
    text = text.replace(/[\u0000-\u001f\u007f]+/g, ' ');
    text = text.replace(EMAIL_RE, '[e-mail]');
    text = text.replace(JWT_RE, '[jeton]');
    text = text.replace(URL_RE, '[lien]');
    text = text.replace(UUID_RE, '[identifiant]');
    text = text.replace(PHONE_RE, '[numéro]');
    text = text.replace(LONG_DIGITS_RE, '#');
    text = text.replace(LONG_TOKEN_RE, '[jeton]');
    return text.replace(/\s+/g, ' ').trim().slice(0, MAX_MESSAGE_LENGTH);
}

/** Nom d'erreur sûr : lettres, chiffres, points, espaces et tirets, 80 caractères au plus. */
export function sanitizeErrorName(raw: unknown): string {
    const text = (typeof raw === 'string' ? raw : '').replace(/[^\p{L}\p{N}_. \-]/gu, ' ').replace(/\s+/g, ' ').trim();
    return text.slice(0, MAX_NAME_LENGTH) || 'Erreur';
}

/**
 * Chemin sûr : jamais de requête (elle peut porter un jeton). Les segments qui
 * ressemblent à un code ou un numéro long (mélange de lettres et de chiffres,
 * 8 caractères au moins) sont masqués ; un UUID est réduit à ses 8 premiers
 * caractères. Les mots de route ordinaires restent lisibles pour le triage.
 */
export function sanitizeErrorPath(raw: unknown): string | null {
    if (typeof raw !== 'string') return null;
    let pathname = raw.split('?')[0].split('#')[0];
    if (!pathname.startsWith('/')) {
        try {
            pathname = new URL(raw).pathname;
        } catch {
            return null;
        }
    }
    const segments = pathname.split('/').map((segment) => {
        if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(segment)) {
            return `${segment.slice(0, 8)}…`;
        }
        if (/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z0-9_-]{8,}$/.test(segment) || /^\d{8,}$/.test(segment)) {
            return '[masqué]';
        }
        try {
            return decodeURIComponent(segment).slice(0, 80);
        } catch {
            return segment.slice(0, 80);
        }
    });
    const path = segments.join('/').slice(0, MAX_PATH_LENGTH);
    return path === '' || path === '/' ? path || '/' : path;
}

/**
 * Empreinte de regroupement : même nom + même message assaini + même source = même type.
 * Hachage synchrone sans `node:crypto` (ce module est aussi lu par le graphe
 * d'instrumentation, compilé pour l'edge où le schéma `node:` n'est pas servi) :
 * huit passages FNV-1a 32 bits sur les octets UTF-8, graines différentes —
 * l'empreinte ne sert qu'à regrouper, jamais à signer.
 */
function fnv1a32(bytes: Uint8Array, seed: number): string {
    let hash = seed >>> 0;
    for (const byte of bytes) {
        hash ^= byte;
        hash = Math.imul(hash, 16777619) >>> 0;
    }
    return hash.toString(16).padStart(8, '0');
}

export function errorFingerprint(source: AppErrorSource, name: string, message: string): string {
    const bytes = new TextEncoder().encode(`${source}\n${name}\n${message}`);
    const seeds = [0x811c9dc5, 0x01000193, 0x27d4eb2f, 0x9e3779b9, 0x85ebca6b, 0xc2b2ae35, 0x165667b1, 0xd3a2646c];
    return seeds.map((seed) => fnv1a32(bytes, seed)).join('').slice(0, 64);
}

// Déduplication en mémoire par processus : la même erreur répétée dans la
// fenêtre n'est comptée qu'une fois (une boucle fautive ne noie ni la base
// ni les alertes). Le compteur en base reste la vérité des occurrences lentes.
const lastRecordedByFingerprint = new Map<string, number>();

export function externalMonitorConfigured(env: NodeJS.ProcessEnv = process.env): boolean {
    return Boolean(env.SENTRY_DSN?.trim());
}

/**
 * Point d'entrée d'un éventuel service externe (Sentry) : aucun SDK n'est
 * installé dans ce lot. Si SENTRY_DSN est défini plus tard, brancher ici
 * l'envoi au SDK ; l'enregistrement en base ci-dessous reste la source unique.
 */
export function forwardToExternalMonitor(_entry: { source: AppErrorSource; name: string; message: string; path: string | null }): boolean {
    if (!externalMonitorConfigured()) return false;
    return false;
}

export interface RecordAppErrorResult {
    ok: boolean;
    deduped?: boolean;
    fingerprint?: string;
}

/** Enregistre une erreur assainie en base (regroupée par empreinte). Ne lève jamais. */
export async function recordAppError(input: AppErrorInput): Promise<RecordAppErrorResult> {
    try {
        const name = sanitizeErrorName(input.name);
        const message = sanitizeErrorMessage(input.message) || 'Erreur sans message';
        const path = sanitizeErrorPath(input.path);
        const fingerprint = errorFingerprint(input.source, name, message);
        const windowMs = input.dedupeWindowMs ?? DEFAULT_DEDUPE_WINDOW_MS;
        if (windowMs > 0) {
            const now = Date.now();
            const last = lastRecordedByFingerprint.get(fingerprint);
            if (last !== undefined && now - last < windowMs) {
                return { ok: true, deduped: true, fingerprint };
            }
            if (lastRecordedByFingerprint.size > 5_000) lastRecordedByFingerprint.clear();
            lastRecordedByFingerprint.set(fingerprint, now);
        }
        forwardToExternalMonitor({ source: input.source, name, message, path });
        const { error } = await getServiceRoleClient().rpc('app_error_record', {
            p: { source: input.source, fingerprint, error_name: name, message, path },
        });
        if (error) {
            console.error('[erreurs] enregistrement impossible :', error.code ?? '', sanitizeErrorMessage(error.message));
            return { ok: false, fingerprint };
        }
        return { ok: true, fingerprint };
    } catch (err) {
        console.error('[erreurs] enregistrement impossible :', err instanceof Error ? sanitizeErrorMessage(err.message) : 'cause illisible');
        return { ok: false };
    }
}

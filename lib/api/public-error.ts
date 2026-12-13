import { NextResponse } from 'next/server';

/**
 * Lot 8 (8.2 i, contrat 3.8, L51) : liste blanche des messages qui atteignent le navigateur.
 *
 * Une erreur n'est montrée que si elle est une `PublicError`, levée exprès avec un texte français rédigé pour
 * l'écran. Tout le reste (texte de PostgREST, de Supabase Auth, `TypeError`, oubli) part au journal et le navigateur
 * reçoit le message de repli de la route : une erreur non marquée ne fuit jamais. Serveur seulement : ce module
 * importe `next/server` et n'est pas fait pour un composant client.
 */
export class PublicError extends Error {
    constructor(message: string, readonly code?: string, readonly status?: number) {
        super(message);
        this.name = 'PublicError';
    }
}

/** Repli d'une route : texte et code stables, statut 500 par défaut pour une panne. */
export interface ApiFallback {
    message: string;
    code: string;
    status?: number;
}

/** Détail pour le journal : une erreur PostgREST est un objet simple, parfois sans `Error` derrière. */
function logDetail(err: unknown): string {
    if (err instanceof Error) {
        const code = (err as { code?: unknown }).code;
        return typeof code === 'string' ? `${code} ${err.message}` : err.message;
    }
    if (typeof err === 'object' && err !== null) {
        try {
            return JSON.stringify(err);
        } catch (jsonErr) {
            return `objet d'erreur illisible (${jsonErr instanceof Error ? jsonErr.message : String(jsonErr)})`;
        }
    }
    return String(err);
}

/**
 * Lot 13a-1 — refus de la base quand une offre ou un billet est mis en ligne (supabase/migrations/
 * 20270125000003_l13a1_blocage.sql) : offre arrivée à son terme (SB001) ou limite de l'offre atteinte (SB002). Seuls
 * ces deux textes, reconnus mot pour mot (le nom d'une offre au plus 40 caractères, un nombre), passent à l'écran ;
 * tout autre texte de la base reste au journal. Les services enveloppent l'erreur de la base dans la leur : le texte est
 * cherché dans le détail complet.
 */
export const SUBSCRIPTION_ENDED_TEXT = 'Votre offre Event Village est arrivée à son terme : renouvelez-la depuis « Mon abonnement » pour publier de nouveaux événements et produits. Vos ventes en cours continuent.';
const SUBSCRIPTION_LIMIT_RE = /Votre offre [^\n"\\]{2,40} permet \d{1,6} (?:événements? en ligne|produits? en vente) à la fois\. Passez à une offre supérieure depuis « Mon abonnement », ou retirez-en un\./;

export function subscriptionRefusal(err: unknown): { message: string; code: 'SUBSCRIPTION_REQUIRED' | 'SUBSCRIPTION_LIMIT' } | null {
    if (err === null || err === undefined || err instanceof PublicError) return null;
    const detail = logDetail(err);
    if (detail.includes(SUBSCRIPTION_ENDED_TEXT)) return { message: SUBSCRIPTION_ENDED_TEXT, code: 'SUBSCRIPTION_REQUIRED' };
    const limit = SUBSCRIPTION_LIMIT_RE.exec(detail);
    return limit ? { message: limit[0], code: 'SUBSCRIPTION_LIMIT' } : null;
}

/**
 * Réponse d'échec d'une route.
 *  - `PublicError` : `{ error: err.message, code: err.code ?? fallback.code }`, statut
 *    `err.status ?? fallback.status ?? 400`, sans journal : c'est un refus voulu.
 *  - Le reste : `console.error` du détail, puis `{ error: fallback.message, code: fallback.code }`, statut
 *    `fallback.status ?? 500`.
 *
 * `context` nomme la route ou l'étape dans le journal, par exemple `GET /api/admin/audit`.
 */
export function apiFailure(context: string, err: unknown, fallback: ApiFallback): NextResponse {
    if (err instanceof PublicError) {
        return NextResponse.json({ error: err.message, code: err.code ?? fallback.code }, { status: err.status ?? fallback.status ?? 400 });
    }
    const subscription = subscriptionRefusal(err);
    if (subscription) {
        return NextResponse.json({ error: subscription.message, code: subscription.code }, { status: 403 });
    }
    console.error(`[${context}]`, logDetail(err));
    return NextResponse.json({ error: fallback.message, code: fallback.code }, { status: fallback.status ?? 500 });
}

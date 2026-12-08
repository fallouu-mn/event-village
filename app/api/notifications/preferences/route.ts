import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { requireActiveSession } from '@/lib/auth/session';
import { rpcWithRetry } from '@/lib/payments/rpc';
import { getServiceRoleClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

/**
 * Lot 6 (contrat H1, H2) — préférences de notification du compte connecté.
 *
 * GET : sujets optionnels (« Rappels avant l'événement », « Reprise d'un événement », et pour un
 *   partenaire « Activité de vos ventes »), une ligne par canal avec son état (absence de ligne en base =
 *   activé), et la liste des messages indispensables, toujours envoyés.
 *   Lot 9 bis (R14, B71) : un changement de date ou de lieu est indispensable (registre M03) ; le sujet
 *   EVENT_UPDATES ne règle plus que la suspension et la reprise. Lot « Avis », phase 2 (B13, décision D5 du 27/11) : la
 *   suspension devient indispensable ; EVENT_UPDATES ne règle plus que la reprise.
 * Lot « theme/animation » : « Rappels de mes favoris » (FAVORITES) n'a qu'un interrupteur : servi avec un seul canal
 *   (IN_APP, activé si la cloche ou le téléphone l'est) ; un PUT sur ce sujet règle ses quatre canaux ensemble (RPC).
 * PUT { topic, channel, enabled } : un sujet optionnel et un canal ; tout autre sujet (indispensable,
 *   inconnu), canal inconnu ou valeur non booléenne → 400 INVALID_PREFERENCE, sans écriture.
 * Compte ACTIF ou EN_ATTENTE ; suspendu → 403 ; sans session → 401. Écritures par la RPC
 * notification_preference_set (service_role) ; une préférence coupée donne des lignes SKIPPED
 * PREFERENCE_DISABLED dans la boîte d'envoi, jamais une absence.
 */

const NO_STORE = { 'Cache-Control': 'no-store' };

// Finition 4 : AFTER_EVENT (merci du lendemain) et SALES_SUMMARY (résumé du matin, partenaires seulement)
// Lot « theme/animation » : FAVORITES (rappels des favoris), un seul interrupteur
// Lot 13f-1 : EV_NEWS (campagnes d'Event Village) et PARTNER_NEWS (campagnes des organisateurs), canal par canal
const TOPICS = ['REMINDERS', 'FAVORITES', 'EVENT_UPDATES', 'AFTER_EVENT', 'PRO_ACTIVITY', 'SALES_SUMMARY', 'EV_NEWS', 'PARTNER_NEWS'] as const;
/** Sujets à un seul interrupteur : ses quatre canaux suivent ensemble. */
const SINGLE_SWITCH_TOPICS: readonly Topic[] = ['FAVORITES'];
const SINGLE_SWITCH_LABEL = 'Cloche et notification du téléphone';
/** Sujets présentés aux seuls partenaires. */
const PARTNER_TOPICS: readonly Topic[] = ['PRO_ACTIVITY', 'SALES_SUMMARY'];
type Topic = (typeof TOPICS)[number];
const CHANNELS = ['IN_APP', 'SMS', 'EMAIL', 'PUSH'] as const;
type Channel = (typeof CHANNELS)[number];

const TOPIC_TEXT: Record<Topic, { label: string; description: string }> = {
    REMINDERS: {
        label: 'Rappels avant l’événement',
        description: 'La veille et quelques heures avant le début d’un événement dont vous avez un billet (et, pour un contrôleur, la veille de chaque affectation).',
    },
    FAVORITES: {
        label: 'Rappels de mes favoris',
        description: 'Deux rappels au plus pour un événement mis en favori, si vous n’avez pas encore de billet : la veille au soir, et quand il reste peu de places. Jamais plus de deux par jour, rien la nuit.',
    },
    // Lot « Avis », phase 2 (B13) : la suspension est toujours envoyée (indispensable) ; ce sujet ne règle plus que la reprise
    EVENT_UPDATES: {
        label: 'Reprise d’un événement',
        description: 'Reprise d’un événement suspendu dont vous avez un billet. La suspension, elle, vous est toujours envoyée.',
    },
    AFTER_EVENT: {
        label: 'Après l’événement',
        description: 'Le lendemain d’un événement où vous êtes entré, un message de remerciement avec le lien de l’événement.',
    },
    PRO_ACTIVITY: {
        label: 'Activité de vos ventes',
        description: 'Premier billet vendu, nouvelles ventes (regroupées toutes les 15 minutes ; par SMS au plus toutes les 30 minutes), demandes de remboursement des clients, catégories et événements complets.',
    },
    SALES_SUMMARY: {
        label: 'Résumé du matin',
        description: 'Chaque matin à 9 h, les ventes, les remboursements et les entrées de la veille.',
    },
    EV_NEWS: {
        label: 'Nouveautés d’Event Village',
        description: 'Les nouveautés, les bons plans et les grands événements, aux heures d’envoi réglées par Event Village, jamais la nuit. Chaque message porte un lien pour arrêter en un clic.',
    },
    PARTNER_NEWS: {
        label: 'Messages des organisateurs',
        description: 'Les nouvelles des organisateurs chez qui vous avez acheté ces 12 derniers mois, au plus une fois par semaine chacun. Ils ne voient jamais vos coordonnées.',
    },
};

const CHANNEL_LABELS: Record<Channel, string> = {
    IN_APP: 'Application',
    SMS: 'SMS',
    EMAIL: 'Email',
    PUSH: 'Notifications du téléphone',
};

/** Messages indispensables (H1), toujours envoyés : présentés tels quels, sans réglage. */
const ESSENTIALS = [
    'Codes de connexion',
    'Confirmations d’achat et reçus',
    'Billets transférés',
    'Annulations',
    'Remboursements',
    'Sécurité du compte',
    'Changements de date ou de lieu',
    // Lot « Avis », phase 2 (B13, décision D5 du 27/11)
    'Suspension d’un événement',
];

const INVALID_PREFERENCE_MESSAGE =
    'Préférence inconnue : seuls les rappels, la reprise d’un événement et l’activité des ventes se règlent, canal par canal. Les messages indispensables sont toujours envoyés.';

const PutSchema = z.object({
    topic: z.enum(TOPICS),
    channel: z.enum(CHANNELS),
    enabled: z.boolean(),
}).strict();

interface PreferencesRpc {
    ok?: boolean;
    code?: string;
    message?: string;
    topics?: Array<{ topic: string; channels: Record<string, unknown> }>;
    is_partner?: boolean;
}

function unavailable(what: string, detail: string): NextResponse {
    console.error(`[API /api/notifications/preferences] ${what} :`, detail);
    return NextResponse.json(
        { error: 'Vos préférences de notification sont momentanément indisponibles. Réessayez dans un instant.', code: 'PREFERENCES_UNAVAILABLE' },
        { status: 500, headers: NO_STORE },
    );
}

function invalidPreference(): NextResponse {
    return NextResponse.json({ error: INVALID_PREFERENCE_MESSAGE, code: 'INVALID_PREFERENCE' }, { status: 400, headers: NO_STORE });
}

async function readPreferences(userId: string): Promise<{ ok: true; body: PreferencesRpc } | { ok: false; response: NextResponse }> {
    const { data, error } = await getServiceRoleClient().rpc('notification_preferences_get', { p: { user_id: userId } });
    const body = data as PreferencesRpc | null;
    if (error || !body || body.ok !== true || !Array.isArray(body.topics)) {
        return { ok: false, response: unavailable('notification_preferences_get', error ? `${error.code ?? ''} ${error.message}` : JSON.stringify(body)) };
    }
    return { ok: true, body };
}

export async function GET(req: NextRequest) {
    const session = await requireActiveSession(req, { allowStatuses: ['ACTIF', 'EN_ATTENTE'] });
    if (session.response) return session.response;

    const prefs = await readPreferences(session.user.id);
    if (!prefs.ok) return prefs.response;
    const isPartner = prefs.body.is_partner === true;

    const topics = [];
    for (const t of prefs.body.topics ?? []) {
        if (!(TOPICS as readonly string[]).includes(t.topic)) {
            return unavailable('sujet inattendu', JSON.stringify(t.topic));
        }
        const topic = t.topic as Topic;
        if (PARTNER_TOPICS.includes(topic) && !isPartner) continue;
        const channels = [];
        if (SINGLE_SWITCH_TOPICS.includes(topic)) {
            const inApp = t.channels?.IN_APP;
            const push = t.channels?.PUSH;
            if (typeof inApp !== 'boolean' || typeof push !== 'boolean') {
                return unavailable('état de canal illisible', `${topic} = ${JSON.stringify(t.channels)}`);
            }
            channels.push({ channel: 'IN_APP' as Channel, label: SINGLE_SWITCH_LABEL, enabled: inApp || push });
            topics.push({ topic, label: TOPIC_TEXT[topic].label, description: TOPIC_TEXT[topic].description, channels });
            continue;
        }
        for (const c of CHANNELS) {
            const enabled = t.channels?.[c];
            if (typeof enabled !== 'boolean') {
                return unavailable('état de canal illisible', `${topic}/${c} = ${JSON.stringify(enabled)}`);
            }
            channels.push({ channel: c, label: CHANNEL_LABELS[c], enabled });
        }
        topics.push({ topic, label: TOPIC_TEXT[topic].label, description: TOPIC_TEXT[topic].description, channels });
    }

    // Lot 9 bis (tâche 50, B96, fix(9b.50-SD)) : l'écran grise l'interrupteur Email d'un compte sans adresse vérifiée.
    // Même règle que l'envoi (notif_verified_email, M10) : une adresse technique n'est jamais vérifiée. L'adresse n'est
    // pas servie ici, seulement l'état.
    const { data: verified, error: verifiedErr } = await getServiceRoleClient().rpc('notif_verified_email', { p_user: session.user.id });
    if (verifiedErr) return unavailable('notif_verified_email', `${verifiedErr.code ?? ''} ${verifiedErr.message}`);
    const emailVerified = typeof verified === 'string' && verified.length > 0;

    return NextResponse.json({ topics, essentials: ESSENTIALS, email_verified: emailVerified }, { headers: NO_STORE });
}

export async function PUT(req: NextRequest) {
    const session = await requireActiveSession(req, { allowStatuses: ['ACTIF', 'EN_ATTENTE'] });
    if (session.response) return session.response;

    let raw: unknown;
    try {
        raw = await req.json();
    } catch {
        return NextResponse.json({ error: 'Demande illisible. Rechargez la page, puis réessayez.', code: 'INVALID_BODY' }, { status: 400, headers: NO_STORE });
    }
    const parsed = PutSchema.safeParse(raw);
    if (!parsed.success) return invalidPreference();

    // « Activité de vos ventes » n'est présentée qu'aux partenaires : un autre compte ne la règle pas.
    if (PARTNER_TOPICS.includes(parsed.data.topic)) {
        const prefs = await readPreferences(session.user.id);
        if (!prefs.ok) return prefs.response;
        if (prefs.body.is_partner !== true) return invalidPreference();
    }

    const { data, error } = await rpcWithRetry<{ ok?: boolean; code?: string; message?: string }>('notification_preference_set', {
        p: { user_id: session.user.id, topic: parsed.data.topic, channel: parsed.data.channel, enabled: parsed.data.enabled },
    });
    if (error || !data) {
        return unavailable('notification_preference_set', error ? `${error.code ?? ''} ${error.message}` : 'réponse vide');
    }
    if (data.ok !== true) {
        if (data.code === 'INVALID_PREFERENCE') return invalidPreference();
        return unavailable('notification_preference_set refusée', JSON.stringify(data));
    }
    return NextResponse.json({ success: true }, { headers: NO_STORE });
}

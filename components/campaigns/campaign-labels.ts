/**
 * Lot 13f-1 — libellés des campagnes (jamais une valeur technique à l'écran).
 */
import type { BadgeVariant } from '@/components/ui/Badge';

export type CampaignChannel = 'IN_APP' | 'PUSH' | 'EMAIL' | 'SMS';
export const CAMPAIGN_CHANNELS: readonly CampaignChannel[] = ['PUSH', 'IN_APP', 'EMAIL', 'SMS'];

export const CHANNEL_LABELS: Readonly<Record<CampaignChannel, string>> = {
    PUSH: 'Notification du téléphone',
    IN_APP: 'Cloche de l’application',
    EMAIL: 'E-mail',
    SMS: 'SMS',
};

export const STATUS_META: Readonly<Record<string, { label: string; variant: BadgeVariant; hint: string }>> = {
    DRAFT: { label: 'Brouillon', variant: 'neutral', hint: 'Pas encore envoyée.' },
    SCHEDULED: { label: 'Programmée', variant: 'info', hint: 'Partira à l’heure choisie.' },
    RUNNING: { label: 'En cours', variant: 'brand', hint: 'Les messages partent par paquets.' },
    PAUSED: { label: 'En pause', variant: 'warning', hint: 'Plus rien ne part jusqu’à la reprise.' },
    DONE: { label: 'Terminée', variant: 'success', hint: 'Tous les messages sont traités.' },
    CANCELLED: { label: 'Annulée', variant: 'danger', hint: 'Ce qui n’était pas parti ne partira pas.' },
    SUSPENDED: { label: 'Suspendue', variant: 'danger', hint: 'Arrêtée par le super-administrateur.' },
};

export function statusMeta(status: unknown): { label: string; variant: BadgeVariant; hint: string } {
    return (typeof status === 'string' && STATUS_META[status]) || { label: 'État inconnu', variant: 'neutral', hint: '' };
}

export const AUDIENCE_LABELS: Readonly<Record<string, string>> = {
    CLIENTS: 'Clients',
    PARTNERS: 'Partenaires',
    BOTH: 'Clients et partenaires',
    AMBASSADORS: 'Ambassadeurs',
};

export const ACTIVITY_LABELS: Readonly<Record<string, string>> = {
    ORGANISATEUR: 'Organisateurs',
    SALLE: 'Salles',
    RESTAURANT: 'Restaurants',
    TRAITEUR: 'Traiteurs',
    PATISSERIE: 'Pâtisseries',
    ETABLISSEMENT_ALIMENTAIRE: 'Commerces alimentaires',
    PRESTATAIRE: 'Prestataires',
    AUTRE: 'Autres activités',
};

export const SUBSCRIPTION_LABELS: Readonly<Record<string, string>> = {
    ESSAI: 'En essai',
    ABONNE: 'Abonnés',
    EXPIRE: 'Abonnement terminé',
    SANS_ESSAI: 'Sans abonnement',
};

export interface CampaignStats {
    total?: number;
    pending?: number;
    sent?: number;
    failed?: number;
    skipped?: number;
    cancelled?: number;
}

export interface CampaignRow {
    id: string;
    kind: string;
    title: string;
    message: string;
    sms_text: string | null;
    sender: string;
    sender_id: string | null;
    channels: string[];
    audience: Record<string, unknown> | null;
    status: string;
    created_at: string;
    scheduled_at: string | null;
    started_at: string | null;
    finished_at: string | null;
    stop_reason: string | null;
    partner_name: string | null;
    planned: Record<string, number> | null;
    people: number | null;
    sms_planned: number | null;
    sms_unit_cost: number | null;
    stats: CampaignStats | null;
    unsubscribed: number | null;
}

/** Plage d'envoi en mots : « entre 9 h et 20 h (heure de Dakar) ». */
export function windowText(w: { start?: number; end?: number } | null | undefined): string {
    if (!w || typeof w.start !== 'number' || typeof w.end !== 'number') return 'dans la plage d’envoi';
    return `entre ${w.start} h et ${w.end} h (heure de Dakar)`;
}

/** Valeur de champ « date et heure » (heure de Dakar, UTC+0) → ISO avec fuseau ; null si vide ou illisible. */
export function dakarLocalToIso(value: string): string | null {
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) return null;
    return `${value}:00Z`;
}

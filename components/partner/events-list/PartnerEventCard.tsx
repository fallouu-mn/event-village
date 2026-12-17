'use client';

import React from 'react';
import { Ban, CalendarDays, CalendarPlus, ChartNoAxesColumn, DoorOpen, FileCheck2, Gauge, ImageOff, MapPin, Megaphone, Pencil, RotateCcw, Send, Trash2, Undo2, Upload } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { CardImage } from '@/components/ui/CardImage';
import { LinkButton } from '@/components/ui/LinkButton';
import { MoreMenu, type MoreAction } from '@/components/ui/MoreMenu';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { formatDate, formatDateTime, formatEventDateTime } from '@/lib/format';
import { isProjectStorageImage } from '@/lib/events/event-image';
import { dakarDay, nextStep } from '@/lib/events/next-step';

/** Action possible lue dans event_actions (contrat D5) : statut visé, motif exigé, libellé du serveur. */
export interface EventAction {
    to: string;
    reason_required: boolean;
    label: string;
}

export interface LastReason {
    kind: 'REFUS' | 'SUSPENSION';
    reason: string | null;
    at: string | null;
}

export interface PartnerEventItem {
    id: string;
    title: string;
    start_date: string | null;
    start_time: string | null;
    location: string | null;
    city: string | null;
    status: string;
    image_url: string | null;
    actions: EventAction[];
    can_edit: boolean;
    can_cancel: boolean;
    /**
     * Lot 9 bis (R92 ; contrat 5.41) : suppression permise, décidée par event_actions (M08) : vrai pour un brouillon
     * jamais soumis ; faux une fois soumis, même revenu en brouillon après un refus (events_delete_guard le refuserait).
     */
    can_delete?: boolean;
    last_reason: LastReason | null;
}

/** Statuts sans exploitation (rien à piloter) : la carte ne propose pas « Piloter ». */
const NOT_PILOTABLE = new Set(['BROUILLON', 'EN_ATTENTE']);

export function actionIcon(to: string): React.ReactNode {
    if (to === 'EN_ATTENTE') return <Send size={18} />;
    if (to === 'PUBLIE') return <Upload size={18} />;
    return <Undo2 size={18} />;
}

export interface PartnerEventCardProps {
    event: PartnerEventItem;
    /** Action en cours sur cette carte (statut visé), pour l'état de chargement du bouton. */
    pendingTo: string | null;
    onTransition: (event: PartnerEventItem, action: EventAction) => void;
    onCancel: (event: PartnerEventItem) => void;
    onDelete: (event: PartnerEventItem) => void;
    /**
     * Lot 13b : mise en avant en cours ou à venir de l'événement (GET /api/partner/promotions, `running`) ; pastille
     * « Mis en avant jusqu'au … » avec les jours restants et « Prolonger », sinon « Mettre en avant » (événement publié
     * à venir). `today` : jour du serveur (AAAA-MM-JJ).
     */
    promotion?: { startDay: string; endDay: string; daysLeft: number } | null;
    today?: string | null;
}

/**
 * Carte d'un événement de la liste de l'organisateur (tâche 5.11) : statut en libellé humain, motif de
 * refus ou de suspension, actions tirées de event_actions (jamais codées en dur).
 * Lot « Pouce » : une action principale selon l'état (lib/events/next-step.ts), toutes les autres sous « Plus ».
 */
export function PartnerEventCard({ event, pendingTo, onTransition, onCancel, onDelete, promotion = null, today = null }: PartnerEventCardProps) {
    const titleId = `evenement-${event.id}-titre`;
    const place = [event.location, event.city].filter(Boolean).join(', ');
    const busy = pendingTo !== null;
    const reason = event.last_reason;
    const href = `/partner/events/${event.id}`;
    const step = nextStep({ ...event, refused: reason?.kind === 'REFUS' }, today ?? dakarDay());
    const mainAction = step.kind === 'transition' ? event.actions.find((a) => a.to === step.to) ?? null : null;
    const mainLink = {
        modifier: { href: `${href}/edit`, label: 'Modifier', icon: <Pencil size={18} /> },
        ventes: { href: `${href}?tab=ventes`, label: 'Voir les ventes', icon: <ChartNoAxesColumn size={18} /> },
        entrees: { href: `${href}?tab=entrees`, label: 'Voir les entrées', icon: <DoorOpen size={18} /> },
        cloture: { href: `${href}?tab=cloture`, label: 'Voir la clôture', icon: <FileCheck2 size={18} /> },
        remboursements: { href, label: 'Suivre les remboursements', icon: <RotateCcw size={18} /> },
        fiche: { href, label: 'Ouvrir la fiche', icon: <Gauge size={18} /> },
        transition: null,
    }[step.kind];
    const more: Array<MoreAction | false> = [
        ...event.actions.filter((a) => a !== mainAction).map((a) => ({ id: a.to, label: a.label, icon: actionIcon(a.to), onSelect: () => onTransition(event, a) })),
        !NOT_PILOTABLE.has(event.status) && mainLink?.href !== href && { id: 'piloter', label: 'Piloter l’événement', icon: <Gauge size={18} />, href: `/partner/events/${event.id}` },
        promotion
            ? { id: 'prolonger', label: 'Prolonger la mise en avant', icon: <CalendarPlus size={18} />, href: `/partner/mise-en-avant/${event.id}?prolonger=1` }
            : event.status === 'PUBLIE' && today !== null && (event.start_date ?? '') >= today
                && { id: 'avant', label: 'Mettre en avant', icon: <Megaphone size={18} />, href: `/partner/mise-en-avant/${event.id}` },
        event.can_edit && step.kind !== 'modifier' && { id: 'modifier', label: 'Modifier', icon: <Pencil size={18} />, href: `/partner/events/${event.id}/edit` },
        event.can_cancel && { id: 'annuler', label: 'Annuler l’événement', icon: <Ban size={18} />, danger: true, onSelect: () => onCancel(event) },
        event.can_delete === true && { id: 'supprimer', label: 'Supprimer le brouillon', icon: <Trash2 size={18} />, danger: true, onSelect: () => onDelete(event) },
    ];

    return (
        <article aria-labelledby={titleId} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card sm:flex-row">
            <div className="relative aspect-[16/9] w-full flex-shrink-0 bg-muted sm:aspect-auto sm:w-48 lg:w-56">
                {isProjectStorageImage(event.image_url) ? (
                    <CardImage src={event.image_url} alt="" sizes="(min-width: 1024px) 224px, (min-width: 640px) 192px, 100vw" aspectClass="" className="absolute inset-0" />
                ) : (
                    <div className="flex h-full min-h-32 w-full items-center justify-center text-muted-foreground" aria-hidden="true">
                        <ImageOff size={28} />
                    </div>
                )}
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-3 p-4 sm:p-5">
                <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge domain="event" status={event.status} size="sm" />
                    {promotion && (
                        <Badge variant="success" size="sm" icon={<Megaphone size={12} aria-hidden="true" />}>
                            {today && promotion.startDay > today
                                ? `Mis en avant à partir du ${formatDate(promotion.startDay)}`
                                : `Mis en avant jusqu’au ${formatDate(promotion.endDay)} · ${promotion.daysLeft} jour${promotion.daysLeft > 1 ? 's' : ''} restant${promotion.daysLeft > 1 ? 's' : ''}`}
                        </Badge>
                    )}
                </div>
                <h2 id={titleId} className="break-words text-lg font-bold leading-snug text-foreground-strong">{event.title}</h2>
                <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                        <CalendarDays size={16} className="mt-0.5 flex-shrink-0" aria-hidden="true" />
                        <span>{formatEventDateTime(event.start_date, event.start_time)}</span>
                    </li>
                    {place && (
                        <li className="flex items-start gap-2">
                            <MapPin size={16} className="mt-0.5 flex-shrink-0" aria-hidden="true" />
                            <span className="min-w-0 break-words">{place}</span>
                        </li>
                    )}
                </ul>

                {reason && (
                    <StatusBanner
                        tone={reason.kind === 'SUSPENSION' ? 'suspended' : 'danger'}
                        title={reason.kind === 'SUSPENSION' ? 'Suspendu par l’équipe Event Village' : 'Refusé par l’équipe Event Village'}
                    >
                        <p>{reason.reason || 'Aucun motif communiqué.'}</p>
                        {reason.at && (
                            <p className="mt-1 text-muted-foreground">
                                Le <time dateTime={reason.at}>{formatDateTime(reason.at)}</time>
                            </p>
                        )}
                    </StatusBanner>
                )}

                <div className="mt-auto flex items-center gap-2 pt-1">
                    {mainAction ? (
                        <Button
                            variant={mainAction.to === 'BROUILLON' ? 'secondary' : 'primary'}
                            leftIcon={actionIcon(mainAction.to)}
                            isLoading={pendingTo === mainAction.to}
                            disabled={busy}
                            onClick={() => onTransition(event, mainAction)}
                            className="min-h-12 flex-1 sm:flex-none"
                        >
                            {mainAction.label}
                        </Button>
                    ) : mainLink && (
                        <LinkButton href={mainLink.href} leftIcon={mainLink.icon} aria-describedby={titleId} className="min-h-12 flex-1 sm:flex-none">
                            {mainLink.label}
                        </LinkButton>
                    )}
                    <MoreMenu about={event.title} actions={more} disabled={busy} busy={busy && pendingTo !== mainAction?.to} />
                </div>
            </div>
        </article>
    );
}

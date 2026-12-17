'use client';

/**
 * Lot 10b (point 3) : « Mes salles » de la propriétaire (GET /api/partner/halls).
 * Chaque salle : photo principale, nom, statut en mots avec son ton et son explication (statusHint du serveur), motif
 * si elle est refusée ou suspendue, réservations à venir ; actions Voir, Modifier, Calendrier, « Renvoyer en
 * validation » (refusée), retirer de la vente ou remettre, supprimer (useHallActions). Liens vers les recettes et
 * l'ajout d'une salle. États : chargement, erreur avec « Réessayer », aucune salle.
 * Lot 10b (correctifs, point 2) : salle refusée : bandeau d'erreur avec le motif tel quel et bouton principal
 * « Corriger et renvoyer » (ouvre la modification, qui enregistre puis renvoie en validation) ; « Renvoyer sans
 * modifier » reste possible. Salle suspendue : motif dans un bandeau.
 * Lot « Pouce » : sur chaque carte, l'action suivante logique (corriger si elle est refusée, le calendrier si elle a des
 * réservations, la modifier sinon) et « Plus » pour le reste ; « Ajouter une salle » flotte en bas au téléphone.
 */
import React from 'react';
import { Building2, CalendarDays, Eye, MapPin, Pencil, PencilLine, Plus, Send, ShoppingBag, Store, Trash2, Users, Wallet } from 'lucide-react';
import { FloatingAction } from '@/components/ui/ActionBar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { CardImage } from '@/components/ui/CardImage';
import { EmptyState, ErrorState } from '@/components/ui/EmptyState';
import { LinkButton } from '@/components/ui/LinkButton';
import { MoreMenu } from '@/components/ui/MoreMenu';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { useServerData } from '@/components/partner/useServerData';
import { useFeatureFlags } from '@/lib/features/client';
import { fcfaText } from '@/lib/halls/views';
import { formatInteger } from '@/lib/format';
import { HallListSkeleton } from './HallSkeletons';
import { showsReason, toneVariant, type PartnerHallRow } from './hall-api';
import { useHallActions } from './useHallActions';

function upcomingText(n: number): string {
    if (n <= 0) return 'Aucune réservation à venir';
    return n === 1 ? '1 réservation à venir' : `${formatInteger(n)} réservations à venir`;
}

/** Action principale d'une carte : toute la largeur du téléphone, sa propre largeur au-delà. */
const MAIN_ACTION = 'min-h-12 flex-1 sm:flex-none';

function HallCard({ hall, first, actions }: { hall: PartnerHallRow; first: boolean; actions: ReturnType<typeof useHallActions> }) {
    const href = `/partner/halls/${encodeURIComponent(hall.id)}`;
    const photo = Array.isArray(hall.images) ? hall.images.find((u) => typeof u === 'string' && u) ?? null : null;
    const busy = actions.busyId === hall.id;
    const refused = hall.validation_status === 'REFUSEE';
    const booked = !refused && hall.upcomingCount > 0;
    const ref = { id: hall.id, name: hall.name };
    const titleId = `salle-${hall.id}`;
    const meta = [
        hall.city,
        hall.capacity ? `${formatInteger(hall.capacity)} personnes` : null,
        hall.price_per_day ? `${fcfaText(hall.price_per_day)} par jour` : null,
    ].filter(Boolean).join(' · ');

    return (
        <article aria-labelledby={titleId} className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm sm:flex-row" aria-busy={busy}>
            <div className="relative aspect-[16/10] w-full flex-shrink-0 bg-muted sm:aspect-auto sm:w-56">
                {photo ? (
                    // Lot design 2c (D10) : image de carte partagée (cadre réservé par le conteneur, fondu, sizes borné)
                    <CardImage as="span" src={photo} alt="" sizes="(max-width: 640px) 100vw, 224px" aspectClass="" className="absolute inset-0" priority={first} />
                ) : (
                    <div className="flex h-full min-h-32 w-full flex-col items-center justify-center gap-2 text-muted-foreground">
                        <Building2 size={28} aria-hidden="true" />
                        <span className="text-sm">Aucune photo</span>
                    </div>
                )}
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-3 p-4 sm:p-5">
                <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={toneVariant(hall.statusTone)}>{hall.statusLabel}</Badge>
                    {!hall.is_active && <Badge variant="neutral">Retirée de la vente</Badge>}
                </div>
                <div className="min-w-0">
                    <h2 id={titleId} className="break-words text-lg font-bold leading-snug text-foreground-strong">{hall.name}</h2>
                    {meta && <p className="mt-1 text-sm text-muted-foreground tabular-nums">{meta}</p>}
                    {hall.address && (
                        <p className="mt-1 flex items-start gap-1.5 text-sm text-muted-foreground">
                            <MapPin size={16} className="mt-0.5 flex-shrink-0" aria-hidden="true" />
                            <span className="min-w-0 break-words">{hall.address}</span>
                        </p>
                    )}
                </div>
                {hall.statusHint && <p className="text-sm leading-relaxed text-foreground">{hall.statusHint}</p>}
                {refused ? (
                    <StatusBanner tone="danger" title="Salle refusée : motif de l’équipe d’Event Village">
                        <span className="block whitespace-pre-line break-words text-base font-medium text-foreground-strong">
                            {hall.validation_reason?.trim() || 'Aucun motif n’a été transmis.'}
                        </span>
                    </StatusBanner>
                ) : showsReason(hall.validation_status) && hall.validation_reason ? (
                    <StatusBanner tone="suspended" title="Motif de l’équipe d’Event Village">
                        <span className="block whitespace-pre-line break-words text-base font-medium text-foreground-strong">{hall.validation_reason}</span>
                    </StatusBanner>
                ) : null}
                <p className="flex items-center gap-1.5 text-sm font-medium text-foreground-strong">
                    <CalendarDays size={16} className="flex-shrink-0 text-muted-foreground" aria-hidden="true" />
                    {upcomingText(hall.upcomingCount)}
                </p>

                <div className="mt-auto flex gap-2 pt-1">
                    {refused ? (
                        <LinkButton href={`${href}/edit`} className={MAIN_ACTION} leftIcon={<PencilLine size={18} />} aria-describedby={titleId}>Corriger et renvoyer</LinkButton>
                    ) : booked ? (
                        <LinkButton href={`${href}#calendrier`} variant="secondary" className={MAIN_ACTION} leftIcon={<CalendarDays size={18} />} aria-describedby={titleId}>Voir le calendrier</LinkButton>
                    ) : (
                        <LinkButton href={`${href}/edit`} variant="secondary" className={MAIN_ACTION} leftIcon={<Pencil size={18} />} aria-describedby={titleId}>Modifier</LinkButton>
                    )}
                    <MoreMenu
                        about={hall.name}
                        busy={busy}
                        disabled={actions.busyId !== null}
                        variant="ghost"
                        className="[&>button]:min-h-12"
                        actions={[
                            { id: 'voir', label: 'Voir la fiche', icon: <Eye size={18} />, href },
                            refused && { id: 'renvoyer', label: 'Renvoyer sans modifier', icon: <Send size={18} />, onSelect: () => void actions.submit(ref) },
                            booked && { id: 'modifier', label: 'Modifier', icon: <Pencil size={18} />, href: `${href}/edit` },
                            !booked && { id: 'calendrier', label: 'Calendrier', icon: <CalendarDays size={18} />, href: `${href}#calendrier` },
                            hall.is_active
                                ? { id: 'retirer', label: 'Retirer de la vente', icon: <ShoppingBag size={18} />, onSelect: () => actions.ask('deactivate', ref) }
                                : { id: 'remettre', label: 'Remettre en vente', icon: <Store size={18} />, onSelect: () => actions.ask('activate', ref) },
                            { id: 'supprimer', label: 'Supprimer', icon: <Trash2 size={18} />, danger: true, onSelect: () => actions.ask('delete', ref) },
                        ]}
                    />
                </div>
            </div>
        </article>
    );
}

export function HallsListView() {
    const { data, error, loading, refreshing, reload } = useServerData<{ halls: PartnerHallRow[] }>('/api/partner/halls');
    const actions = useHallActions({ onChanged: () => void reload() });
    // Lot UX-B : service fermé → pas de lien vers la création (page « ouvre bientôt »), mention à la place.
    const flags = useFeatureFlags();
    const hallsOpen = flags?.halls === true;

    if (loading && !data) {
        return (
            <div role="status" aria-busy="true">
                <HallListSkeleton />
                <span className="sr-only">Chargement de vos salles…</span>
            </div>
        );
    }

    const halls = Array.isArray(data?.halls) ? data.halls : [];
    const upcoming = halls.reduce((n, h) => n + (h.upcomingCount > 0 ? 1 : 0), 0);

    return (
        <div className="mx-auto w-full max-w-5xl pb-24 lg:pb-10">
            <PageHeader
                title="Mes salles"
                description={halls.length > 0
                    ? `${halls.length === 1 ? '1 salle' : `${formatInteger(halls.length)} salles`}${upcoming > 0 ? `, dont ${upcoming === 1 ? '1 avec' : `${formatInteger(upcoming)} avec`} des réservations à venir` : ''}.`
                    : 'Vos salles de fête, leur statut et leurs réservations.'}
                actions={(
                    <>
                        <LinkButton href="/partner/halls/recettes" variant="secondary" leftIcon={<Wallet size={18} />}>Recettes</LinkButton>
                        {flags === null ? null : hallsOpen ? (
                            <LinkButton href="/partner/halls/new" className="hidden lg:inline-flex" leftIcon={<Plus size={18} />}>Ajouter une salle</LinkButton>
                        ) : (
                            <Button variant="secondary" disabled leftIcon={<Plus size={18} />}>Ajouter une salle</Button>
                        )}
                    </>
                )}
            />

            {flags !== null && !hallsOpen && (
                <StatusBanner tone="info" title="Service des salles pas encore ouvert" className="mb-4">
                    Vous pouvez consulter vos salles existantes, mais pas encore en ajouter une.
                </StatusBanner>
            )}

            {actions.banner}

            {error && !data ? (
                <ErrorState
                    title="Vos salles n’ont pas pu être chargées"
                    description={error}
                    onRetry={() => void reload()}
                    isRetrying={refreshing}
                />
            ) : halls.length === 0 ? (
                <EmptyState
                    icon={<Building2 size={28} />}
                    title="Aucune salle pour le moment"
                    description={flags !== null && !hallsOpen
                        ? 'Le service des salles n’est pas encore ouvert : vous ne pouvez pas encore ajouter de salle. Revenez bientôt.'
                        : 'Ajoutez votre première salle : elle sera vérifiée par l’équipe d’Event Village avant d’être visible des clients.'}
                    {...(hallsOpen ? { actionLabel: 'Ajouter une salle', actionHref: '/partner/halls/new' } : {})}
                />
            ) : (
                <div className="flex flex-col gap-4">
                    {error && (
                        <p role="alert" className="text-sm font-medium text-danger-text">
                            La liste n’a pas pu être actualisée : elle peut ne pas être à jour.
                        </p>
                    )}
                    {halls.map((h, i) => <HallCard key={h.id} hall={h} first={i === 0} actions={actions} />)}
                    <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Users size={16} aria-hidden="true" />
                        Les coordonnées d’un client s’affichent dans le détail d’une réservation, une fois l’acompte payé.
                    </p>
                </div>
            )}

            {hallsOpen && halls.length > 0 && (
                <FloatingAction>
                    <LinkButton href="/partner/halls/new" size="lg" leftIcon={<Plus size={20} />}>Ajouter<span className="sr-only"> une salle</span></LinkButton>
                </FloatingAction>
            )}

            {actions.dialog}
        </div>
    );
}

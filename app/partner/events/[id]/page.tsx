'use client';

import React, { useCallback, useState } from 'react';
import { useParams } from 'next/navigation';
import { Ban, CalendarDays, FileCheck2, MapPin, Megaphone, Pencil, QrCode, Send, Undo2, Upload } from 'lucide-react';
import { ActionBar } from '@/components/ui/ActionBar';
import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { LinkButton } from '@/components/ui/LinkButton';
import { MoreMenu, type MoreAction } from '@/components/ui/MoreMenu';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { MISSING_POSITION_TEXT } from '@/lib/places/place-texts';
import { LiveIndicator } from '@/components/ui/LiveIndicator';
import { TabPanel, useTabParam, type TabItem } from '@/components/ui/Tabs';
import { KpiCardSkeleton } from '@/components/ui/KpiCard';
import { EmptyState, ErrorState } from '@/components/ui/EmptyState';
import { Modal } from '@/components/ui/Modal';
import { ReasonDialog } from '@/components/ui/ReasonDialog';
import { useToast } from '@/components/ui/Toast';
import { useAuth } from '@/components/providers/AuthProvider';
import { useRealtimeRefresh } from '@/hooks/useRealtimeRefresh';
import { formatDateTime, formatEventDateTime, formatTime } from '@/lib/format';
import { dakarDay, nextStep } from '@/lib/events/next-step';
import { EventCancelDialog } from '@/components/events/EventCancelDialog';
import { RefundProgress } from '@/components/events/RefundProgress';
import { ApiError, errorMessage, sendJson } from '@/components/partner/fetch-json';
import { useServerData } from '@/components/partner/useServerData';
import { useSupervision } from '@/components/partner/useSupervision';
import { OverviewTab } from '@/components/partner/pilotage/OverviewTab';
import { InfosTab } from '@/components/partner/pilotage/InfosTab';
import { SalesTab } from '@/components/partner/pilotage/SalesTab';
import { InvitationsTab } from '@/components/partner/pilotage/InvitationsTab';
import { EntriesTab } from '@/components/partner/pilotage/EntriesTab';
import { TeamTab } from '@/components/partner/pilotage/TeamTab';
import { CashTab } from '@/components/partner/pilotage/CashTab';
import { ClosingTab } from '@/components/partner/pilotage/ClosingTab';
import { CashRefundsList } from '@/components/partner/pilotage/CashRefundsList';
import { ScrollableTabs } from '@/components/ui/ScrollableTabs';
import type { EventAction, PilotageOverview } from '@/components/partner/pilotage/types';
import dynamic from 'next/dynamic';
import { loadEventTables } from '@/components/event-tables/load';
import { useTablesReport } from '@/components/event-tables/useTablesReport';
import { tablesTabVisible } from '@/components/event-tables/types';

/** Lot 11c-c : onglet « Tables », chargé à son ouverture par le chargeur unique des écrans des tables. */
const TablesPilotage = dynamic(() => loadEventTables().then((m) => ({ default: m.TablesPilotage })), {
    ssr: false,
    loading: () => <div className="h-64 w-full rounded-2xl bg-muted motion-safe:animate-pulse" role="status" aria-label="Chargement des tables" />,
});

/**
 * Lot 5, tâche 5.10 (contrat I) — page de pilotage d'un événement par son organisateur.
 *  - Rubriques dans `?tab=` : Aperçu, Infos (finition 2a : dates, fin retenue, lieu), Ventes, Tables, Invitations (lot 9),
 *    Entrées, Équipe, Caisse, Clôture (les anciennes pages …/team et …/caisse redirigent ici), réunies en cinq onglets.
 *  - Lot « Pouce » : action principale selon l'état (lib/events/next-step.ts) dans la barre du bas au téléphone, dans
 *    l'en-tête sur ordinateur ; les autres sous « Plus ».
 *  - Une seule source de vérité : les routes …/pilotage/* (RPC pilotage_*), jamais de calcul ici.
 *  - Temps réel : ticket_scans, scan_incidents, controller_shifts, l'historique des statuts et (lot 9 ter, R49)
 *    ticket_categories de CET événement (filtre event_id) déclenchent le rechargement de l'en-tête et de l'onglet
 *    affiché ; l'indicateur montre l'heure de la dernière lecture quand le canal est hors ligne.
 *  - Annulation (tâche 5.8) : « Annuler l'événement » selon can_cancel, puis avancement des remboursements.
 *  - Lot 9 bis (R20, B22) : un événement annulé montre aussi « Espèces à rembourser par l’organisateur »
 *    (CashRefundsList : ventes au guichet, case « Remboursé » pour la propriétaire, lecture seule pour l'admin).
 *  - Lot 9 bis (R105) : RefundProgress reçoit le vrai rôle du lecteur (ADMIN ou SUPERADMIN), et non plus false en dur ;
 *    la route ne sert « à reprendre » qu'aux admins, le rôle ne fait que choisir l'affichage.
 *  - Lot 11c-c : onglet « Tables » ajouté en dernier (plan coloré par état, liste triable, recette des tables), proposé si
 *    le service des tables est ouvert ou si l'événement a déjà des tables ; relu au même signal que le reste.
 */

const TAB_IDS = ['apercu', 'infos', 'ventes', 'invitations', 'entrees', 'equipe', 'caisse', 'cloture', 'tables'] as const;
type PilotageTabId = (typeof TAB_IDS)[number];
/**
 * Lot « Pouce » : cinq onglets au lieu de neuf. Chaque onglet réunit ce qu'on consulte au même moment ; quand il a deux
 * rubriques, un choix en tête du panneau passe de l'une à l'autre. L'adresse garde la rubrique (`?tab=equipe`, `?tab=cloture`…) :
 * les liens déjà envoyés par les avis ouvrent toujours le bon écran.
 */
interface Rubrique { id: PilotageTabId; label: string }
const GROUPS: ReadonlyArray<{ id: string; label: string; rubriques: readonly Rubrique[] }> = [
    { id: 'apercu', label: 'Aperçu', rubriques: [{ id: 'apercu', label: 'Chiffres' }, { id: 'infos', label: 'Infos' }] },
    { id: 'ventes', label: 'Ventes', rubriques: [{ id: 'ventes', label: 'Billets' }, { id: 'tables', label: 'Tables' }] },
    { id: 'invitations', label: 'Invitations', rubriques: [{ id: 'invitations', label: 'Invitations' }] },
    { id: 'entrees', label: 'Entrées', rubriques: [{ id: 'entrees', label: 'Passages' }, { id: 'equipe', label: 'Équipe' }] },
    { id: 'caisse', label: 'Caisse', rubriques: [{ id: 'caisse', label: 'Caisses' }, { id: 'cloture', label: 'Clôture' }] },
];
const TABS: TabItem[] = GROUPS.map(({ id, label }) => ({ id, label }));
const TABS_PREFIX = 'pilotage';

function actionIcon(to: string): React.ReactNode {
    if (to === 'EN_ATTENTE') return <Send size={18} />;
    if (to === 'PUBLIE') return <Upload size={18} />;
    return <Undo2 size={18} />;
}

export default function PartnerEventPilotagePage() {
    const params = useParams<{ id: string }>();
    const eventId = typeof params?.id === 'string' ? params.id : '';
    const toast = useToast();
    const { hasAnyRole } = useAuth();
    // R105 : un admin ouvre aussi ce pilotage (lien de la fiche admin) ; « À reprendre » n'est servi qu'à lui par la route.
    const viewerIsAdmin = hasAnyRole(['ADMIN', 'SUPERADMIN']);
    // Lot « Droits admin — A » (I2) : vue de supervision, aucun bouton d'action (bandeau posé par app/partner/layout.tsx)
    const supervision = useSupervision();
    const [activeTab, setActiveTab] = useTabParam<PilotageTabId>(TAB_IDS, 'apercu');
    const [signal, setSignal] = useState(0);

    const overview = useServerData<PilotageOverview>(eventId ? `/api/partner/events/${eventId}/pilotage/overview` : null, signal);
    const ov = overview.data;
    // Lot 11c-c : tables de l'événement (onglet proposé, puis données de l'onglet), relues au même signal
    const tables = useTablesReport(eventId || null, signal);
    const showTables = tablesTabVisible(tables.data);
    const group = GROUPS.find((g) => g.rubriques.some((r) => r.id === activeTab)) ?? GROUPS[0];
    // « Tables » seulement si l'événement en a (ou si son adresse est ouverte) ; seule, une rubrique ne se choisit pas
    const rubriques = group.rubriques.filter((r) => r.id !== 'tables' || showTables || activeTab === 'tables');

    const onSignal = useCallback(() => {
        setSignal((n) => n + 1);
    }, []);

    const { status: liveStatus } = useRealtimeRefresh({
        channelKey: `pilotage-${eventId || 'inconnu'}`,
        subscriptions: [
            { table: 'ticket_scans', filter: `event_id=eq.${eventId}` },
            { table: 'scan_incidents', filter: `event_id=eq.${eventId}` },
            { table: 'controller_shifts', filter: `event_id=eq.${eventId}` },
            { table: 'event_status_history', event: 'INSERT', filter: `event_id=eq.${eventId}` },
            // Lot 9 ter (R49) : ventes, invitations et remboursements écrivent ticket_categories.sold_quantity
            { table: 'ticket_categories', filter: 'event_id=eq.' + eventId },
        ],
        onSignal,
        enabled: Boolean(eventId),
    });

    const [pendingTo, setPendingTo] = useState<string | null>(null);
    const [publishAction, setPublishAction] = useState<EventAction | null>(null);
    const [reasonAction, setReasonAction] = useState<EventAction | null>(null);
    const [reasonError, setReasonError] = useState<string | undefined>(undefined);
    const [cancelOpen, setCancelOpen] = useState(false);

    const runTransition = async (action: EventAction, reason?: string): Promise<boolean> => {
        setPendingTo(action.to);
        try {
            await sendJson(`/api/partner/events/${eventId}/transition`, 'POST', reason ? { to: action.to, reason } : { to: action.to });
            toast.success('Statut de l’événement mis à jour.');
            setSignal((n) => n + 1);
            return true;
        } catch (err) {
            const message = errorMessage(err, 'Changement de statut impossible pour le moment.');
            // Design 1a : un motif refusé s'affiche sous le champ du motif ; une erreur générale passe par un toast qui reste
            if (reason !== undefined && err instanceof ApiError && err.code === 'REASON_REQUIRED') {
                setReasonError(message);
                return false;
            }
            const general = !(err instanceof ApiError) || err.status === 0 || err.status >= 500;
            if (general) {
                toast.error(message, {
                    onRetry: () => {
                        void runTransition(action, reason).then((ok) => {
                            if (ok) {
                                setPublishAction(null);
                                setReasonAction(null);
                            }
                        });
                    },
                });
            } else {
                toast.error(message);
            }
            return false;
        } finally {
            setPendingTo(null);
        }
    };

    const onAction = (action: EventAction): void => {
        if (action.reason_required) {
            setReasonError(undefined);
            setReasonAction(action);
        } else if (action.to === 'PUBLIE') {
            setPublishAction(action);
        } else {
            void runTransition(action);
        }
    };

    if (overview.loading && !ov) {
        return (
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 py-6 lg:py-8" role="status" aria-busy="true" aria-label="Chargement du pilotage">
                <div className="flex flex-col gap-3">
                    <span className="h-5 w-40 rounded bg-muted motion-safe:animate-pulse" />
                    <span className="h-8 w-3/4 rounded bg-muted motion-safe:animate-pulse" />
                    <span className="h-5 w-1/2 rounded bg-muted motion-safe:animate-pulse" />
                </div>
                <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 xl:grid-cols-4">
                    <KpiCardSkeleton />
                    <KpiCardSkeleton />
                    <KpiCardSkeleton />
                    <KpiCardSkeleton />
                </div>
            </div>
        );
    }

    if (!ov) {
        return (
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 py-6 lg:py-8">
                <PageHeader title="Pilotage de l’événement" back={{ href: '/partner/events', label: 'Mes événements' }} className="pb-0 sm:pb-0" />
                <ErrorState
                    title="Le pilotage n’a pas pu être chargé"
                    description={overview.error ?? 'Cet événement n’existe plus, ou il n’est pas à vous.'}
                    onRetry={() => void overview.reload()}
                    isRetrying={overview.refreshing}
                />
            </div>
        );
    }

    const ev = ov.event;
    const place = [ev.location, ev.city].filter(Boolean).join(', ');
    const reason = ov.last_reason;
    const busy = pendingTo !== null;

    // Lot « Pouce » : une action principale selon l'état, le reste sous « Plus ». Sur la fiche, les ventes et les entrées sont
    // déjà à l'écran : publié, on modifie ; le jour même, l'organisatrice scanne.
    const today = dakarDay();
    const step = nextStep({ status: ov.status, start_date: ev.start_date, can_edit: ov.can_edit, refused: reason?.kind === 'REFUS', actions: ov.actions }, today);
    const mainAction = step.kind === 'transition' ? ov.actions.find((a) => a.to === step.to) ?? null : null;
    const scanToday = step.kind === 'entrees' && !viewerIsAdmin;
    const editIsMain = !mainAction && !scanToday && ov.can_edit;
    const closingIsMain = !mainAction && step.kind === 'cloture' && activeTab !== 'cloture';
    const moreActions: Array<MoreAction | false> = [
        ...ov.actions.filter((a) => a !== mainAction).map((a) => ({ id: a.to, label: a.label, icon: actionIcon(a.to), onSelect: () => onAction(a) })),
        // Lot 13b : mise en avant payante (l'écran dit si l'événement est éligible : publié, à venir, billets en vente)
        ov.status === 'PUBLIE' && !viewerIsAdmin && { id: 'avant', label: 'Mettre en avant', icon: <Megaphone size={18} />, href: `/partner/mise-en-avant/${eventId}` },
        ov.can_edit && !editIsMain && { id: 'modifier', label: 'Modifier', icon: <Pencil size={18} />, href: `/partner/events/${eventId}/edit` },
        ov.can_cancel && { id: 'annuler', label: 'Annuler l’événement', icon: <Ban size={18} />, danger: true, onSelect: () => setCancelOpen(true) },
    ];
    const hasActions = !supervision && (Boolean(mainAction) || scanToday || editIsMain || closingIsMain || moreActions.some(Boolean));
    const actions = (className: string): React.ReactNode => (
        <>
            {mainAction ? (
                <Button
                    variant={mainAction.to === 'BROUILLON' ? 'secondary' : 'primary'}
                    leftIcon={actionIcon(mainAction.to)}
                    isLoading={pendingTo === mainAction.to}
                    disabled={busy}
                    onClick={() => onAction(mainAction)}
                    className={className}
                >
                    {mainAction.label}
                </Button>
            ) : scanToday ? (
                <LinkButton href="/partner/scan" leftIcon={<QrCode size={18} />} className={className}>Scanner les billets</LinkButton>
            ) : editIsMain ? (
                <LinkButton href={`/partner/events/${eventId}/edit`} leftIcon={<Pencil size={18} />} className={className}>Modifier</LinkButton>
            ) : closingIsMain && (
                <Button leftIcon={<FileCheck2 size={18} />} onClick={() => setActiveTab('cloture')} className={className}>Voir la clôture</Button>
            )}
            <MoreMenu about={ev.title} actions={moreActions} disabled={busy} busy={busy && pendingTo !== mainAction?.to} />
        </>
    );

    return (
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 py-6 lg:py-8">
            <PageHeader
                back={{ href: '/partner/events', label: 'Mes événements' }}
                eyebrow={
                    <>
                        <StatusBadge domain="event" status={ov.status} />
                        {/* Lot 13g-1 : jamais le libellé temps réel dans l'espace partenaire ; seule l'heure
                            de dernière lecture est affichée, y compris pour un événement clos. */}
                        <LiveIndicator status={liveStatus} salesLive={false} updatedTime={overview.updatedAt ? formatTime(overview.updatedAt) : null} />
                    </>
                }
                title={ev.title}
                description={
                    <span className="flex min-w-0 flex-col gap-1 sm:flex-row sm:flex-wrap sm:gap-x-4">
                        <span className="inline-flex min-w-0 items-center gap-1.5">
                            <CalendarDays size={16} className="flex-shrink-0" aria-hidden="true" />
                            {formatEventDateTime(ev.start_date, ev.start_time)}
                        </span>
                        {place && (
                            <span className="inline-flex min-w-0 items-center gap-1.5">
                                <MapPin size={16} className="flex-shrink-0" aria-hidden="true" />
                                <span className="min-w-0 break-words">{place}</span>
                            </span>
                        )}
                    </span>
                }
                actions={hasActions ? <div className="hidden items-center gap-3 lg:flex">{actions('')}</div> : undefined}
                className="pb-0 sm:pb-0"
            />

            {overview.error && (
                <StatusBanner tone="warning" title="Données peut-être dépassées" announce="alert" action={<Button variant="secondary" size="sm" onClick={() => void overview.reload()}>Réessayer</Button>}>
                    {overview.error}
                </StatusBanner>
            )}

            {reason && (
                <StatusBanner
                    tone={reason.kind === 'SUSPENSION' ? 'suspended' : 'danger'}
                    title={reason.kind === 'SUSPENSION' ? 'Suspendu par l’équipe Event Village' : 'Refusé par l’équipe Event Village'}
                >
                    <p>{reason.reason || 'Aucun motif communiqué.'}</p>
                    {reason.at && (
                        <p className="mt-1">
                            Le <time dateTime={reason.at}>{formatDateTime(reason.at)}</time>
                        </p>
                    )}
                </StatusBanner>
            )}

            {/* Lot Carte B3 (décision du client du 25/11) : événement envoyé ou publié sans position, absent de la carte */}
            {ov.has_position === false && !['BROUILLON', 'ANNULE', 'TERMINE'].includes(ov.status) && (
                <StatusBanner
                    tone="warning"
                    title={MISSING_POSITION_TEXT}
                    action={ov.can_edit && !supervision ? (
                        <LinkButton href={`/partner/events/${eventId}/edit?etape=acces`} variant="secondary" size="sm" leftIcon={<MapPin size={16} />}>
                            Placer sur la carte
                        </LinkButton>
                    ) : undefined}
                >
                    <p>Il reste visible dans la liste d’Explorer et par son lien.</p>
                </StatusBanner>
            )}

            {ov.status === 'ANNULE' && <RefundProgress eventId={eventId} isAdmin={viewerIsAdmin} />}
            {ov.status === 'ANNULE' && <CashRefundsList eventId={eventId} signal={signal} />}

            <div className="flex flex-col gap-5">
                <ScrollableTabs tabs={TABS} value={group.id} onChange={(id) => setActiveTab(id as PilotageTabId)} ariaLabel="Rubriques de l’événement" idPrefix={TABS_PREFIX} />
                <TabPanel idPrefix={TABS_PREFIX} tabIdValue={group.id}>
                    {rubriques.length > 1 && (
                        <SegmentedControl
                            label={`Rubriques de l’onglet ${group.label}`}
                            value={activeTab}
                            onChange={(id) => setActiveTab(id as PilotageTabId)}
                            options={rubriques.map((r) => ({ value: r.id, label: r.label }))}
                            className="mb-5 w-full sm:w-80"
                        />
                    )}
                    {activeTab === 'apercu' && <OverviewTab data={ov} saleStopped={ov.status === 'ANNULE'} />}
                    {activeTab === 'infos' && <InfosTab eventId={eventId} />}
                    {activeTab === 'ventes' && <SalesTab eventId={eventId} signal={signal} />}
                    {activeTab === 'invitations' && <InvitationsTab eventId={eventId} eventStatus={ov.status} signal={signal} />}
                    {activeTab === 'entrees' && <EntriesTab eventId={eventId} signal={signal} />}
                    {activeTab === 'equipe' && <TeamTab eventId={eventId} eventStatus={ov.status} signal={signal} onOpenTab={(tab) => setActiveTab(tab)} />}
                    {activeTab === 'caisse' && <CashTab eventId={eventId} signal={signal} />}
                    {activeTab === 'cloture' && <ClosingTab eventId={eventId} signal={signal} />}
                    {activeTab === 'tables' && (showTables && tables.data
                        ? <TablesPilotage eventId={eventId} report={tables.data} doorHref={`/partner/events/${eventId}/porte`} />
                        : tables.error
                            ? <ErrorState title="Les tables n’ont pas pu être chargées" description={tables.error} onRetry={() => void tables.reload()} isRetrying={tables.refreshing} />
                            : tables.loading
                                ? <div className="h-64 w-full rounded-2xl bg-muted motion-safe:animate-pulse" role="status" aria-label="Chargement des tables" />
                                : <EmptyState title="Aucune table pour cet événement" description="La vente de tables n’est pas ouverte pour cet événement." />)}
                </TabPanel>
            </div>

            {hasActions && <ActionBar label="Actions de l’événement">{actions('min-h-12 flex-1')}</ActionBar>}

            <Modal
                isOpen={publishAction !== null}
                onClose={() => {
                    if (!busy) setPublishAction(null);
                }}
                title="Publier l’événement ?"
                subtitle={ev.title}
                maxWidth="md"
                busy={busy}
                footer={
                    <>
                        <Button variant="secondary" onClick={() => setPublishAction(null)} disabled={busy} className="flex-1 sm:flex-none">
                            Pas maintenant
                        </Button>
                        <Button
                            variant="primary"
                            isLoading={busy}
                            className="flex-1 sm:flex-none"
                            onClick={async () => {
                                if (!publishAction) return;
                                const ok = await runTransition(publishAction);
                                if (ok) setPublishAction(null);
                            }}
                        >
                            {publishAction?.label ?? 'Publier'}
                        </Button>
                    </>
                }
            >
                <p className="text-sm leading-relaxed text-muted-foreground">
                    La page publique sera visible de tous et la billetterie ouverte selon les dates de vente de chaque catégorie.
                    Ensuite, les acheteurs seront prévenus de tout changement de date, de lieu ou de titre.
                </p>
            </Modal>

            <ReasonDialog
                isOpen={reasonAction !== null}
                onClose={() => setReasonAction(null)}
                onConfirm={async (text) => {
                    if (!reasonAction) return;
                    const ok = await runTransition(reasonAction, text);
                    if (ok) setReasonAction(null);
                }}
                title={reasonAction?.label ?? 'Motif'}
                description="Indiquez le motif de ce changement : il est conservé dans l’historique de l’événement."
                confirmLabel={reasonAction?.label ?? 'Confirmer'}
                isLoading={busy}
                error={reasonError}
            />

            <EventCancelDialog
                eventId={eventId}
                eventTitle={ev.title}
                scope="partner"
                open={cancelOpen}
                onClose={() => setCancelOpen(false)}
                onCancelled={() => setSignal((n) => n + 1)}
            />
        </div>
    );
}

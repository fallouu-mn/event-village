'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Banknote, CalendarRange, CalendarPlus, Megaphone, Search, Smartphone, Ticket, TrendingUp } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { LinkButton } from '@/components/ui/LinkButton';
import { Button } from '@/components/ui/Button';
import { KpiCard, KpiCardSkeleton } from '@/components/ui/KpiCard';
import { TabPanel, useTabParam, type TabItem } from '@/components/ui/Tabs';
import { EmptyState, ErrorState } from '@/components/ui/EmptyState';
import { LiveIndicator } from '@/components/ui/LiveIndicator';
import { Modal } from '@/components/ui/Modal';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { ReasonDialog } from '@/components/ui/ReasonDialog';
import { TextInput } from '@/components/ui/Field';
import { useToast } from '@/components/ui/Toast';
import { useRealtimeRefresh } from '@/hooks/useRealtimeRefresh';
import { EVENT_STATUSES, EVENT_STATUS_META, type EventStatus } from '@/lib/events/event-status';
import { formatFcfa, formatInteger, formatTime } from '@/lib/format';
import { KpiAmount } from '@/components/partner/pilotage/PilotageBlocks';
import { ScrollableTabs } from '@/components/ui/ScrollableTabs';
import { EventCancelDialog } from '@/components/events/EventCancelDialog';
import { PartnerEventCard, type EventAction, type PartnerEventItem } from '@/components/partner/events-list/PartnerEventCard';
import type { PromotionPartnerBody } from '@/lib/promotions/mise-en-avant-view';
import { ApiError, errorMessage, fetchJson, sendJson } from '@/components/partner/fetch-json';
import { ListMotion } from '@/components/ui/ListMotion';
import { FloatingAction } from '@/components/ui/ActionBar';

/**
 * Lot 5, tâche 5.11 (contrat H) — liste des événements de l'organisateur.
 *  - Indicateurs et compteurs des onglets : GET /api/partner/events/overview, calculés par la base sur TOUS
 *    les événements (jamais sur la liste filtrée, jamais dans le navigateur).
 *  - Onglets par statut (Annulé compris), libellés de EVENT_STATUS_META ; onglet courant dans `?statut=`.
 *  - Actions de chaque carte : event_actions (servies par GET /api/partner/events) ; transitions par
 *    POST …/transition, annulation par EventCancelDialog (tâche 5.8).
 *  - Lot 9 bis (R34, R94) : une soumission refusée SUBMIT_INCOMPLETE ouvre la liste des manques servie par le serveur
 *    (`missing` : affiche, catégorie, date de début passée, vente au-delà de la fin…), avec le lien de modification.
 *  - Temps réel : event_status_history (statuts de ses événements, RLS propriétaire), puis rechargement.
 */

type ListTab = 'TOUS' | EventStatus;

const TAB_IDS: readonly ListTab[] = ['TOUS', ...EVENT_STATUSES];
const TABS_PREFIX = 'evenements-statut';

interface Overview {
    counts: Partial<Record<EventStatus, number>>;
    totals: {
        events: number; tickets_sold: number; revenue_online: number; revenue_cash: number;
        /** Design 1c bis (migration 20261124000001) : brut (Σ VENTE) et remboursements ; revenue_online = brut − remboursements. */
        revenue_online_gross?: number; revenue_online_refunded?: number;
    };
}

interface PendingTransition {
    event: PartnerEventItem;
    action: EventAction;
}

const EMPTY_MESSAGES: Record<ListTab, string> = {
    TOUS: 'Créez votre premier événement : il restera en brouillon jusqu’à ce que vous le soumettiez à la validation.',
    BROUILLON: 'Aucun brouillon. Les événements créés restent ici jusqu’à leur soumission.',
    EN_ATTENTE: 'Aucun événement en attente : l’équipe Event Village a traité toutes vos demandes.',
    VALIDE: 'Aucun événement validé à publier pour le moment.',
    PUBLIE: 'Aucun événement en ligne pour le moment.',
    SUSPENDU: 'Aucun événement suspendu.',
    TERMINE: 'Aucun événement terminé pour le moment.',
    ANNULE: 'Aucun événement annulé.',
};

function successMessage(action: EventAction): string {
    if (action.to === 'EN_ATTENTE') return 'Événement soumis : l’équipe Event Village va vérifier la fiche.';
    if (action.to === 'PUBLIE') return 'Événement publié : la page publique est en ligne et la billetterie est ouverte.';
    if (action.to === 'BROUILLON') return 'Événement retiré de la validation : vous pouvez de nouveau le modifier.';
    return 'Statut de l’événement mis à jour.';
}

export default function PartnerEventsPage() {
    const toast = useToast();
    const [activeTab, setActiveTab] = useTabParam<ListTab>(TAB_IDS, 'TOUS', 'statut');
    const [searchInput, setSearchInput] = useState('');
    const [search, setSearch] = useState('');

    const [events, setEvents] = useState<PartnerEventItem[] | null>(null);
    const [overview, setOverview] = useState<Overview | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [retrying, setRetrying] = useState(false);
    /** Lot 9 ter (R49) : heure du dernier chargement réussi ; la liste ne suit pas les ventes en temps réel. */
    const [lastLoadedAt, setLastLoadedAt] = useState<Date | null>(null);
    const seq = useRef(0);

    const [pending, setPending] = useState<{ eventId: string; to: string } | null>(null);
    const [confirmTransition, setConfirmTransition] = useState<PendingTransition | null>(null);
    const [reasonTransition, setReasonTransition] = useState<PendingTransition | null>(null);
    const [reasonError, setReasonError] = useState<string | undefined>(undefined);
    const [cancelTarget, setCancelTarget] = useState<PartnerEventItem | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<PartnerEventItem | null>(null);
    const [promotions, setPromotions] = useState<PromotionPartnerBody | null>(null);
    const [deleting, setDeleting] = useState(false);

    /** Liste (filtrée) et indicateurs (sur tous les événements), lus ensemble : une seule erreur affichée. */
    const load = useCallback(async (mode: 'initial' | 'silent' | 'retry') => {
        const mine = ++seq.current;
        if (mode === 'initial') setLoading(true);
        if (mode === 'retry') setRetrying(true);
        const params = new URLSearchParams();
        if (activeTab !== 'TOUS') params.set('status', activeTab);
        if (search) params.set('search', search);
        const query = params.toString();
        try {
            const [list, ov, promo] = await Promise.all([
                fetchJson<{ events?: PartnerEventItem[] }>(query ? `/api/partner/events?${query}` : '/api/partner/events'),
                fetchJson<Overview>('/api/partner/events/overview'),
                // Lot 13b : mises en avant en cours (pastille, « Prolonger ») ; facultatif : une panne n'empêche pas la liste
                fetchJson<PromotionPartnerBody>('/api/partner/promotions').catch(() => null),
            ]);
            if (mine !== seq.current) return;
            setEvents(Array.isArray(list.events) ? list.events : []);
            setPromotions(promo);
            setOverview(ov);
            setLastLoadedAt(new Date());
            setError(null);
        } catch (err) {
            if (mine !== seq.current) return;
            console.error('[partner/events] chargement', err);
            setError(errorMessage(err, 'Lecture de vos événements impossible pour le moment.'));
        } finally {
            if (mine === seq.current) {
                setLoading(false);
                setRetrying(false);
            }
        }
    }, [activeTab, search]);

    useEffect(() => {
        void load('initial');
    }, [load]);

    const refresh = useCallback(() => load('silent'), [load]);

    const { status: liveStatus } = useRealtimeRefresh({
        channelKey: 'partner-events-list',
        subscriptions: [{ table: 'event_status_history', event: 'INSERT' }],
        onSignal: refresh,
    });

    const tabs: TabItem[] = useMemo(() => [
        { id: 'TOUS', label: 'Tous', count: overview?.totals.events },
        ...EVENT_STATUSES.map((s) => ({ id: s, label: EVENT_STATUS_META[s].label, count: overview ? overview.counts[s] ?? 0 : undefined })),
    ], [overview]);

    /** R34, R94 : manques servis par le serveur à une soumission refusée (SUBMIT_INCOMPLETE). */
    const [incomplete, setIncomplete] = useState<{ event: PartnerEventItem; items: string[] } | null>(null);

    const runTransition = async (event: PartnerEventItem, action: EventAction, reason?: string): Promise<boolean> => {
        setPending({ eventId: event.id, to: action.to });
        try {
            await sendJson(`/api/partner/events/${event.id}/transition`, 'POST', reason ? { to: action.to, reason } : { to: action.to });
            toast.success(successMessage(action));
            await refresh();
            return true;
        } catch (err) {
            const message = errorMessage(err, 'Changement de statut impossible pour le moment.');
            // Finition 2a (3) : POSITION_REQUIRED (position du lieu seul manque) rend aussi la liste des manques
            const missing = err instanceof ApiError && (err.code === 'SUBMIT_INCOMPLETE' || err.code === 'POSITION_REQUIRED') && Array.isArray(err.body?.missing)
                ? (err.body.missing as Array<{ message?: unknown }>).map((m) => (typeof m.message === 'string' ? m.message : '')).filter((m) => m !== '')
                : [];
            if (missing.length > 0) {
                setIncomplete({ event, items: missing });
                return false;
            }
            // Design 1a : un motif refusé s'affiche sous le champ du motif ; une erreur générale passe par un toast qui reste
            if (reason !== undefined && err instanceof ApiError && err.code === 'REASON_REQUIRED') {
                setReasonError(message);
                return false;
            }
            const general = !(err instanceof ApiError) || err.status === 0 || err.status >= 500;
            if (general) {
                toast.error(message, {
                    onRetry: () => {
                        void runTransition(event, action, reason).then((ok) => {
                            if (ok) {
                                setConfirmTransition(null);
                                setReasonTransition(null);
                            }
                        });
                    },
                });
            } else {
                toast.error(message);
            }
            return false;
        } finally {
            setPending(null);
        }
    };

    const onTransition = (event: PartnerEventItem, action: EventAction): void => {
        if (action.reason_required) {
            setReasonError(undefined);
            setReasonTransition({ event, action });
            return;
        }
        // La publication ouvre la billetterie au public : confirmation explicite
        if (action.to === 'PUBLIE') {
            setConfirmTransition({ event, action });
            return;
        }
        void runTransition(event, action);
    };

    const confirmDelete = async (): Promise<void> => {
        if (!deleteTarget) return;
        setDeleting(true);
        try {
            await sendJson(`/api/partner/events/${deleteTarget.id}`, 'DELETE');
            toast.success('Brouillon supprimé.');
            setDeleteTarget(null);
            await refresh();
        } catch (err) {
            const message = errorMessage(err, 'Suppression impossible pour le moment.');
            const general = !(err instanceof ApiError) || err.status === 0 || err.status >= 500;
            if (general) toast.error(message, { onRetry: () => { void confirmDelete(); } });
            else toast.error(message);
        } finally {
            setDeleting(false);
        }
    };

    const totals = overview?.totals;

    return (
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 pb-20 pt-6 lg:py-8">
            <PageHeader
                title="Mes événements"
                description="Chaque événement, ses ventes et la prochaine chose à faire."
                eyebrow={<LiveIndicator status={liveStatus} salesLive={false} updatedTime={lastLoadedAt ? formatTime(lastLoadedAt) : null} />}
                actions={
                    <>
                        <LinkButton href="/partner/mise-en-avant" variant="ghost" leftIcon={<Megaphone size={18} />} className="-ml-3 lg:ml-0">Mes mises en avant</LinkButton>
                        {/* Lot « Pouce » : au téléphone, « Créer » est le bouton flottant du bas */}
                        <LinkButton href="/partner/events/new" variant="primary" leftIcon={<CalendarPlus size={18} />} className="hidden lg:inline-flex">
                            Créer un événement
                        </LinkButton>
                    </>
                }
                className="pb-0 sm:pb-0"
            />

            {error ? (
                <ErrorState
                    title="Vos événements n’ont pas pu être chargés"
                    description={error}
                    onRetry={() => void load('retry')}
                    isRetrying={retrying}
                />
            ) : (
                <>
                    <section aria-label="Chiffres de tous vos événements" className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                        {loading && !totals ? (
                            <>
                                <KpiCardSkeleton />
                                <KpiCardSkeleton />
                                <KpiCardSkeleton />
                                <KpiCardSkeleton />
                                <KpiCardSkeleton />
                            </>
                        ) : (
                            <>
                                <KpiCard label="Événements" value={formatInteger(totals?.events)} hint="Tous statuts confondus" icon={<CalendarRange size={18} />} tone="brand" />
                                <KpiCard label="Billets vendus" value={formatInteger(totals?.tickets_sold)} hint="Hors invitations" icon={<Ticket size={18} />} tone="info" />
                                {/* Design 1c bis : brut → remboursements → recettes nettes, comme le tableau de bord (partner_events_overview,
                                    migration 20261124000001 : revenue_online_gross, revenue_online_refunded ; revenue_online = net, une seule déduction) */}
                                <KpiCard label="Ventes en ligne (brut)" value={<KpiAmount value={formatFcfa(totals?.revenue_online_gross)} />} hint="Prix des billets vendus en ligne, avant remboursements." icon={<TrendingUp size={18} />} tone="brand" />
                                <KpiCard
                                    label="Recettes nettes"
                                    value={<KpiAmount value={formatFcfa(totals?.revenue_online)} />}
                                    hint={`Ventes en ligne moins ${formatFcfa(totals?.revenue_online_refunded ?? 0)} de remboursements.`}
                                    icon={<Smartphone size={18} />}
                                    tone="success"
                                />
                                <KpiCard label="Ventes au guichet" value={<KpiAmount value={formatFcfa(totals?.revenue_cash)} />} hint="Espèces, Wave ou Orange Money reçus sur place, non versés dans votre solde" icon={<Banknote size={18} />} tone="warning" />
                            </>
                        )}
                    </section>

                    <div className="flex flex-col gap-4">
                        <ScrollableTabs
                            tabs={tabs}
                            value={activeTab}
                            onChange={(id) => setActiveTab(id as ListTab)}
                            ariaLabel="Statut des événements"
                            idPrefix={TABS_PREFIX}
                        />

                        <form
                            role="search"
                            className="flex flex-col gap-2 sm:flex-row sm:items-end"
                            onSubmit={(e) => {
                                e.preventDefault();
                                setSearch(searchInput.trim().slice(0, 100));
                            }}
                        >
                            <TextInput
                                label="Rechercher un événement"
                                type="search"
                                placeholder="Titre de l’événement"
                                value={searchInput}
                                onChange={(e) => setSearchInput(e.target.value)}
                                fieldClassName="flex-1"
                                maxLength={100}
                            />
                            <Button type="submit" variant="secondary" leftIcon={<Search size={18} />}>
                                Rechercher
                            </Button>
                        </form>

                        <TabPanel idPrefix={TABS_PREFIX} tabIdValue={activeTab}>
                            {loading || events === null ? (
                                <div className="flex flex-col gap-3" role="status" aria-busy="true" aria-label="Chargement des événements">
                                    <KpiCardSkeleton className="min-h-40" />
                                    <KpiCardSkeleton className="min-h-40" />
                                </div>
                            ) : events.length === 0 ? (
                                <EmptyState
                                    title={search ? 'Aucun événement ne correspond à la recherche' : 'Aucun événement'}
                                    description={search ? 'Essayez un autre titre, ou effacez la recherche.' : EMPTY_MESSAGES[activeTab]}
                                    actionLabel={search ? 'Effacer la recherche' : activeTab === 'TOUS' ? 'Créer un événement' : undefined}
                                    actionHref={!search && activeTab === 'TOUS' ? '/partner/events/new' : undefined}
                                    onAction={search ? () => { setSearch(''); setSearchInput(''); } : undefined}
                                />
                            ) : (
                                <ListMotion className="flex flex-col gap-4" aria-label="Événements">
                                    {events.map((ev) => (
                                        <li key={ev.id}>
                                            <PartnerEventCard
                                                event={ev}
                                                pendingTo={pending?.eventId === ev.id ? pending.to : null}
                                                onTransition={onTransition}
                                                onCancel={setCancelTarget}
                                                onDelete={setDeleteTarget}
                                                promotion={promotions?.running.find((r) => r.eventId === ev.id) ?? null}
                                                today={promotions?.today ?? null}
                                            />
                                        </li>
                                    ))}
                                </ListMotion>
                            )}
                        </TabPanel>
                    </div>
                </>
            )}

            <FloatingAction>
                <LinkButton href="/partner/events/new" size="lg" leftIcon={<CalendarPlus size={20} />}>Créer</LinkButton>
            </FloatingAction>

            <Modal
                isOpen={confirmTransition !== null}
                onClose={() => {
                    if (!pending) setConfirmTransition(null);
                }}
                title="Publier l’événement ?"
                subtitle={confirmTransition?.event.title}
                maxWidth="md"
                busy={pending !== null}
                footer={
                    <>
                        <Button variant="secondary" onClick={() => setConfirmTransition(null)} disabled={pending !== null} className="flex-1 sm:flex-none">
                            Pas maintenant
                        </Button>
                        <Button
                            variant="primary"
                            isLoading={pending !== null}
                            className="flex-1 sm:flex-none"
                            onClick={async () => {
                                if (!confirmTransition) return;
                                const ok = await runTransition(confirmTransition.event, confirmTransition.action);
                                if (ok) setConfirmTransition(null);
                            }}
                        >
                            {confirmTransition?.action.label ?? 'Publier'}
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
                isOpen={reasonTransition !== null}
                onClose={() => setReasonTransition(null)}
                onConfirm={async (reason) => {
                    if (!reasonTransition) return;
                    const ok = await runTransition(reasonTransition.event, reasonTransition.action, reason);
                    if (ok) setReasonTransition(null);
                }}
                title={reasonTransition?.action.label ?? 'Motif'}
                description="Indiquez le motif de ce changement : il est conservé dans l’historique de l’événement."
                confirmLabel={reasonTransition?.action.label ?? 'Confirmer'}
                isLoading={pending !== null}
                error={reasonError}
            />

            <Modal
                isOpen={incomplete !== null}
                onClose={() => setIncomplete(null)}
                title="Soumission impossible : il manque des informations"
                subtitle={incomplete?.event.title}
                maxWidth="md"
                footer={
                    <div className="flex w-full flex-col-reverse gap-2 sm:w-auto sm:flex-row sm:justify-end">
                        <Button variant="ghost" onClick={() => setIncomplete(null)}>Fermer</Button>
                        {incomplete && (
                            <LinkButton href={`/partner/events/${incomplete.event.id}/edit`} variant="primary">
                                Compléter l’événement
                            </LinkButton>
                        )}
                    </div>
                }
            >
                <div role="alert">
                    <p className="text-sm text-foreground-strong">Corrigez ces points, puis soumettez de nouveau l’événement :</p>
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-foreground-strong">
                        {incomplete?.items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                </div>
            </Modal>

            <ConfirmDialog
                isOpen={deleteTarget !== null}
                onClose={() => setDeleteTarget(null)}
                onConfirm={() => void confirmDelete()}
                title="Supprimer ce brouillon ?"
                message={deleteTarget ? `« ${deleteTarget.title} » et ses catégories de billets seront supprimés définitivement.` : undefined}
                confirmLabel="Supprimer le brouillon"
                variant="danger"
                isLoading={deleting}
            />

            {cancelTarget && (
                <EventCancelDialog
                    eventId={cancelTarget.id}
                    eventTitle={cancelTarget.title}
                    scope="partner"
                    open={cancelTarget !== null}
                    onClose={() => setCancelTarget(null)}
                    onCancelled={() => void refresh()}
                />
            )}
        </div>
    );
}

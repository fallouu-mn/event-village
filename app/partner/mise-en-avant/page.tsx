'use client';

/**
 * Lot 13b — « Mes mises en avant » : sorties en tête de l'accueil en ce moment (jours restants, « Prolonger »), historique
 * des commandes (payées, offertes, remboursées, arrêtées) et reçus. Tout vient de GET /api/partner/promotions ; seulement
 * les commandes de la fiche de l'organisateur connecté. Pour mettre une sortie en avant : « Mes événements ».
 */
import React from 'react';
import { CalendarPlus, Megaphone, ReceiptText } from 'lucide-react';
import { useServerData } from '@/components/partner/useServerData';
import { Badge } from '@/components/ui/Badge';
import { EmptyState, ErrorState } from '@/components/ui/EmptyState';
import { LinkButton } from '@/components/ui/LinkButton';
import { PageHeader } from '@/components/ui/PageHeader';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatDate, formatFcfa } from '@/lib/format';
import { daysLabel, type PromotionPartnerBody } from '@/lib/promotions/mise-en-avant-view';

export default function PartnerPromotionsPage() {
    const { data, error, loading, reload } = useServerData<PromotionPartnerBody>('/api/partner/promotions');
    const orders = data?.orders ?? [];
    const titles = new Map(orders.map((o) => [o.eventId, o.eventTitle]));
    const salesByOrder = new Map((data?.salesReport ?? []).map((s) => [s.orderId, s]));

    return (
        <div className="mx-auto max-w-4xl space-y-8 py-6 pb-24">
            <PageHeader
                title="Mes mises en avant"
                description="Vos sorties en tête de l’accueil, avec la mention « Sponsorisé », et vos reçus."
                actions={<LinkButton href="/partner/events" variant="primary" size="sm" leftIcon={<Megaphone size={16} aria-hidden="true" />}>Mettre une sortie en avant</LinkButton>}
            />
            {error && !data ? (
                <ErrorState title="Mise en avant indisponible" description={error} onRetry={() => void reload()} isRetrying={loading} />
            ) : loading || !data ? (
                <div className="space-y-3" role="status" aria-busy="true"><span className="sr-only">Chargement…</span><Skeleton className="h-28 rounded-xl" /><Skeleton className="h-60 rounded-xl" /></div>
            ) : (
                <>
                    <section aria-labelledby="encours-titre" className="space-y-3">
                        <h2 id="encours-titre" className="text-lg font-bold text-foreground-strong">En ce moment</h2>
                        {data.running.length === 0 ? (
                            <p className="rounded-xl border border-border bg-card p-5 text-sm text-muted-foreground">Aucune sortie mise en avant en ce moment.</p>
                        ) : (
                            <ul className="space-y-2">
                                {data.running.map((r) => (
                                    <li key={r.eventId} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-4">
                                        <div className="min-w-0 space-y-1">
                                            <p className="break-words font-semibold text-foreground-strong">{titles.get(r.eventId) ?? 'Votre sortie'}</p>
                                            <p className="text-sm text-muted-foreground">
                                                {r.startDay > data.today ? `À partir du ${formatDate(r.startDay)}` : `Mise en avant jusqu’au ${formatDate(r.endDay)}`}
                                                {r.startDay <= data.today && <> · <Badge variant="success" size="sm">{daysLabel(r.daysLeft)} restant{r.daysLeft > 1 ? 's' : ''}</Badge></>}
                                            </p>
                                        </div>
                                        <LinkButton href={`/partner/mise-en-avant/${r.eventId}?prolonger=1`} variant="secondary" size="sm" leftIcon={<CalendarPlus size={16} aria-hidden="true" />}>Prolonger</LinkButton>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>

                    <section aria-labelledby="historique-titre" className="space-y-3">
                        <h2 id="historique-titre" className="text-lg font-bold text-foreground-strong">Historique et reçus</h2>
                        {orders.length === 0 ? (
                            <EmptyState
                                title="Pas encore de mise en avant"
                                description="Mettez une sortie en tête de l’accueil pendant quelques jours, depuis « Mes événements »."
                                icon={<Megaphone size={28} />}
                            />
                        ) : (
                            <ul className="divide-y divide-border rounded-xl border border-border bg-card">
                                {orders.map((o) => (
                                    <li key={o.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                                        <div className="min-w-0 space-y-0.5">
                                            <p className="break-words text-sm font-semibold text-foreground-strong">{o.eventTitle}</p>
                                            <p className="text-sm text-muted-foreground">
                                                {daysLabel(o.days + o.extraDays)} · du {formatDate(o.startDay)} au {formatDate(o.endDay)}
                                                {o.extraDays > 0 && <> · dont {daysLabel(o.extraDays)} offert{o.extraDays > 1 ? 's' : ''}</>}
                                            </p>
                                            <Badge variant={o.tone} size="sm">{o.offered ? 'Offerte' : o.statusLabel}</Badge>
                                            {salesByOrder.has(o.id) && (
                                                <p className="text-sm tabular-nums text-muted-foreground">
                                                    {`Pendant votre mise en avant : ${salesByOrder.get(o.id)!.ticketsDuring} billet${salesByOrder.get(o.id)!.ticketsDuring > 1 ? 's' : ''}, ${formatFcfa(salesByOrder.get(o.id)!.amountDuring)} de ventes. Sur la même durée avant : ${salesByOrder.get(o.id)!.ticketsBefore} billet${salesByOrder.get(o.id)!.ticketsBefore > 1 ? 's' : ''}, ${formatFcfa(salesByOrder.get(o.id)!.amountBefore)}.`}
                                                </p>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-base font-bold tabular-nums text-foreground-strong">{o.offered ? 'Offerte' : formatFcfa(o.amount)}</span>
                                            {o.receiptUrl && <LinkButton href={o.receiptUrl} variant="ghost" size="sm" leftIcon={<ReceiptText size={16} aria-hidden="true" />}>Reçu</LinkButton>}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                        <p className="text-sm text-muted-foreground">
                            Pas de remboursement une fois la période commencée, ni si l’événement est annulé ou retiré. Un paiement en double, ou
                            reçu quand la place n’était plus libre, est remboursé en entier.
                        </p>
                    </section>
                </>
            )}
        </div>
    );
}

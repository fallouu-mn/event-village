'use client';

/**
 * Mon abonnement (lot 7, tâche 7.4, D65 ; refonte lot 13a-1).
 *  - Tout vient de GET /api/partner/subscription (useServerData) : état (essai, offre active, à renouveler), période en
 *    cours et suivante, offres visibles avec le montant EXACT de chaque choix (mois, trimestre, passage immédiat au
 *    prorata), relu en base ; historique des paiements avec leur reçu. Aucun montant, aucune durée ni aucun pourcentage
 *    n'est calculé ici (`trial_percent_used` et les jours restants viennent du serveur).
 *  - Paiement : PaymentModal (Wave ou Orange Money), montant affiché comparé en base ; retour sur /paiement/<id>.
 *  - Ton doux à l'expiration : les ventes en cours continuent, le bouton de renouvellement est dans le message.
 *  - États : chargement (squelettes), erreur (ErrorState avec « Réessayer »), aucune offre publiée.
 */
import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { ArrowUpRight, CalendarClock, Crown, Mail, ReceiptText, RefreshCw, Sparkles } from 'lucide-react';
import { useServerData } from '@/components/partner/useServerData';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState, ErrorState } from '@/components/ui/EmptyState';
import { LinkButton } from '@/components/ui/LinkButton';
import { PageHeader } from '@/components/ui/PageHeader';
import { Skeleton } from '@/components/ui/Skeleton';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { PlanCard, PlanPeriodToggle, type PlanPeriod } from '@/components/subscriptions/PlanCard';
import { formatDate, formatFcfa, formatInteger } from '@/lib/format';

const PaymentModal = dynamic(() => import('@/components/payment/PaymentModal').then((m) => m.PaymentModal), { ssr: false });

interface Quote {
    ok: boolean;
    amount: number | null;
    message: string | null;
    startsAt: string | null;
    endsAt: string | null;
    remainingDays: number | null;
}

interface Offer {
    id: string;
    code: string;
    name: string;
    description: string | null;
    priceMonthly: number;
    priceQuarterly: number | null;
    quarterlySaving: number;
    benefits: string[];
    limits: string[];
    recommended: boolean;
    isCurrent: boolean;
    monthly: Quote;
    quarterly: Quote;
    change: Quote;
}

interface SubscriptionResponse {
    state: {
        code: string;
        label: string;
        tone: 'success' | 'info' | 'warning' | 'neutral';
        blocked: boolean;
        /** Ajustements du cahier (05/12) : abonnement obligatoire (réglage du super-administrateur) ; faux = rien n'est bloqué. */
        required?: boolean;
        coveredUntil: string | null;
        daysLeft: number | null;
        trialEndsAt: string | null;
        trialActive: boolean;
        current: { planId: string | null; planName: string; periodLabel: string; kindLabel: string; endsAt: string | null; amountPaid: number } | null;
        next: { planName: string; periodLabel: string; startsAt: string | null; endsAt: string | null } | null;
        limits: string[];
    };
    offers: Offer[];
    payments: Array<{ id: string; amount: number; statusLabel: string; paid: boolean; date: string | null; planName: string | null; periodLabel: string | null; receiptUrl: string | null }>;
    subscription: { isFounder: boolean; trial_percent_used: number | null; trialDuration: number | null };
    trial_percent_used?: number | null;
    /** Lot 9 bis (R70, B88) : adresse de support lue côté serveur (SUPPORT_EMAIL), jamais écrite dans l'écran. */
    support_email?: string;
}

interface PayChoice {
    offer: Offer;
    period: PlanPeriod;
    mode: 'SUITE' | 'CHANGEMENT';
    amount: number;
    title: string;
}

function supportMailto(email: string): string {
    return `mailto:${email}?subject=${encodeURIComponent('Mon abonnement Event Village')}`;
}

function daysText(n: number): string {
    return `${formatInteger(n)} jour${n > 1 ? 's' : ''}`;
}

export default function PartnerSubscriptionPage() {
    const { data, error, loading, refreshing, reload } = useServerData<SubscriptionResponse>('/api/partner/subscription');
    const [period, setPeriod] = useState<PlanPeriod>('MONTHLY');
    const [pay, setPay] = useState<PayChoice | null>(null);
    const state = data?.state ?? null;
    const offers = data?.offers ?? [];
    const percent = data?.subscription?.trial_percent_used ?? data?.trial_percent_used ?? null;
    const supportEmail = typeof data?.support_email === 'string' && data.support_email.includes('@') ? data.support_email : null;

    // Renouvellement en un geste : l'offre en cours, sinon l'offre conseillée, à la même durée affichée
    const renewOffer = offers.find((o) => o.isCurrent) ?? offers.find((o) => o.recommended) ?? null;
    const renewQuote = renewOffer ? (period === 'QUARTERLY' ? renewOffer.quarterly : renewOffer.monthly) : null;

    const choose = (offer: Offer, mode: 'SUITE' | 'CHANGEMENT') => {
        const q = mode === 'CHANGEMENT' ? offer.change : period === 'QUARTERLY' ? offer.quarterly : offer.monthly;
        if (!q.ok || q.amount === null) return;
        setPay({
            offer, period, mode, amount: q.amount,
            title: mode === 'CHANGEMENT' ? `Passer à l’offre ${offer.name}` : `Offre ${offer.name} — ${period === 'QUARTERLY' ? '3 mois' : '1 mois'}`,
        });
    };

    return (
        <div className="mx-auto max-w-5xl space-y-8 py-6 pb-24">
            <PageHeader
                title="Mon abonnement"
                description="Votre offre, sa date de fin, vos paiements et vos reçus."
                actions={
                    <Button variant="secondary" size="sm" leftIcon={<RefreshCw size={16} aria-hidden="true" />} onClick={() => void reload()} isLoading={refreshing} disabled={loading}>
                        Actualiser
                    </Button>
                }
            />

            {error && !state ? (
                <ErrorState title="Abonnement indisponible" description={error} onRetry={() => void reload()} isRetrying={loading || refreshing} />
            ) : loading || !state ? (
                <div className="space-y-3" role="status" aria-busy="true">
                    <span className="sr-only">Chargement de l’abonnement…</span>
                    <Skeleton className="h-40 rounded-xl" />
                    <Skeleton className="h-72 rounded-xl" />
                </div>
            ) : (
                <>
                    {error && (
                        <StatusBanner tone="danger" announce="alert" title="Actualisation impossible">
                            {error} Les informations affichées sont celles de la dernière lecture réussie.
                        </StatusBanner>
                    )}

                    {/* À renouveler : message doux, bouton dans le message */}
                    {state.blocked && (
                        <StatusBanner tone="warning" title="Votre offre est arrivée à son terme" icon={<CalendarClock size={20} />}>
                            <p>Vos billets vendus, vos réservations et vos retraits continuent normalement. Renouvelez votre offre pour mettre de nouveau en ligne vos événements et vos produits.</p>
                            {renewOffer && renewQuote?.ok && renewQuote.amount !== null && (
                                <div className="mt-3">
                                    <Button variant="primary" size="sm" onClick={() => choose(renewOffer, 'SUITE')}>
                                        Renouveler : <span className="tabular-nums">{formatFcfa(renewQuote.amount)}</span>
                                    </Button>
                                </div>
                            )}
                        </StatusBanner>
                    )}

                    {/* Ajustements du cahier (05/12) : abonnement facultatif, essai ou offre terminés → invitation douce, rien de bloqué */}
                    {state.required === false && state.code === 'EXPIRE' && !state.current && (
                        <StatusBanner tone="info" title="Tout continue comme aujourd’hui" icon={<Sparkles size={20} />}>
                            <p>Votre essai gratuit est terminé, et rien ne change : vous publiez vos événements, vos billets et vos produits librement. Une offre vous apporte en plus les avantages ci-dessous.</p>
                        </StatusBanner>
                    )}

                    {/* État de l'abonnement */}
                    <section aria-labelledby="etat-titre" className="space-y-4 rounded-xl border border-border bg-card p-6 shadow-sm">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex flex-wrap items-center gap-2">
                                <h2 id="etat-titre" className="text-lg font-bold text-foreground-strong">
                                    {state.current ? `Offre ${state.current.planName}` : state.trialActive ? 'Essai gratuit' : 'Votre abonnement'}
                                </h2>
                                <Badge variant={state.tone === 'neutral' ? 'neutral' : state.tone} size="sm">{state.label}</Badge>
                                {data?.subscription?.isFounder && <Badge variant="brand" size="sm" icon={<Crown size={12} aria-hidden="true" />}>Fondatrice</Badge>}
                            </div>
                            {state.daysLeft !== null && state.coveredUntil && (
                                <Badge variant={state.daysLeft <= 7 ? 'warning' : 'success'} size="md" className="tabular-nums">
                                    {daysText(state.daysLeft)} restant{state.daysLeft > 1 ? 's' : ''}
                                </Badge>
                            )}
                        </div>
                        {state.coveredUntil && state.required === false ? (
                            <p className="text-sm text-foreground">
                                {state.current ? 'Votre offre est active' : 'Votre essai gratuit court'} jusqu’au <strong><time dateTime={state.coveredUntil}>{formatDate(state.coveredUntil)}</time></strong>
                                {state.current && <> · {state.current.kindLabel}, {state.current.periodLabel}</>}.
                            </p>
                        ) : state.coveredUntil ? (
                            <p className="text-sm text-foreground">
                                Vous pouvez mettre en ligne vos offres jusqu’au <strong><time dateTime={state.coveredUntil}>{formatDate(state.coveredUntil)}</time></strong>
                                {state.current && <> · {state.current.kindLabel}, {state.current.periodLabel}</>}.
                            </p>
                        ) : (
                            !state.blocked && state.code !== 'EXPIRE' && <p className="text-sm text-muted-foreground">Votre essai gratuit démarre dès la validation de votre compte.</p>
                        )}
                        {state.trialActive && percent !== null && (
                            <div className="space-y-1.5">
                                <div className="h-2.5 overflow-hidden rounded-full bg-muted" role="progressbar" aria-label="Part de l’essai gratuit écoulée" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
                                    <div className="h-full rounded-full bg-success" style={{ width: `${percent}%` }} />
                                </div>
                                <p className="text-sm tabular-nums text-muted-foreground">
                                    {formatInteger(percent)} % de l’essai écoulé{data?.subscription?.trialDuration ? <> · {formatInteger(data.subscription.trialDuration)} jours en tout</> : null}
                                </p>
                            </div>
                        )}
                        {state.next && state.next.startsAt && (
                            <p className="flex items-center gap-2 text-sm text-foreground-strong">
                                <CalendarClock size={16} className="text-info-text" aria-hidden="true" />
                                Ensuite : offre {state.next.planName} ({state.next.periodLabel}) à partir du <time dateTime={state.next.startsAt}>{formatDate(state.next.startsAt)}</time>.
                            </p>
                        )}
                        {state.limits.length > 0 && (
                            <ul className="flex flex-wrap gap-2" aria-label="Limites de votre offre">
                                {state.limits.map((l) => <li key={l}><Badge variant="neutral" size="md">{l}</Badge></li>)}
                            </ul>
                        )}
                        {!state.blocked && (
                            <div className="flex flex-wrap gap-2 pt-1">
                                {state.current && renewOffer && renewQuote?.ok && renewQuote.amount !== null && (
                                    <Button variant="primary" onClick={() => choose(renewOffer, 'SUITE')}>Renouveler : <span className="tabular-nums">{formatFcfa(renewQuote.amount)}</span></Button>
                                )}
                                <LinkButton href="#offres" variant="secondary">{state.current ? 'Changer d’offre' : 'Choisir mon offre'}</LinkButton>
                            </div>
                        )}
                    </section>

                    {/* Offres */}
                    <section id="offres" aria-labelledby="offres-titre" className="scroll-mt-24 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <h2 id="offres-titre" className="text-lg font-bold text-foreground-strong">Nos offres</h2>
                            <PlanPeriodToggle value={period} onChange={setPeriod} />
                        </div>
                        {offers.length === 0 ? (
                            <EmptyState title="Aucune offre n’est encore publiée" description="Les offres Event Village apparaîtront ici dès leur publication." icon={<Sparkles size={28} />} />
                        ) : (
                            <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 motion-safe:scroll-smooth md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
                                {offers.map((offer) => {
                                    const q = period === 'QUARTERLY' ? offer.quarterly : offer.monthly;
                                    return (
                                        <li key={offer.id} className="w-[85%] flex-shrink-0 snap-center md:w-auto">
                                            <PlanCard plan={offer} period={period} current={offer.isCurrent} tag={offer.isCurrent ? 'Votre offre' : null}>
                                                {q.ok && q.amount !== null ? (
                                                    <>
                                                        <Button variant={offer.recommended || offer.isCurrent ? 'primary' : 'secondary'} fullWidth onClick={() => choose(offer, 'SUITE')}>
                                                            {offer.isCurrent ? 'Renouveler' : 'Choisir'} : <span className="tabular-nums">{formatFcfa(q.amount)}</span>
                                                        </Button>
                                                        {q.startsAt && state.coveredUntil && (
                                                            <p className="text-center text-sm text-muted-foreground">
                                                                Commence le <time dateTime={q.startsAt}>{formatDate(q.startsAt)}</time>, à la suite de votre période actuelle.
                                                            </p>
                                                        )}
                                                    </>
                                                ) : (
                                                    q.message && <p className="text-center text-sm text-muted-foreground">{q.message}</p>
                                                )}
                                                {offer.change.ok && offer.change.amount !== null && (
                                                    <Button variant="secondary" fullWidth leftIcon={<ArrowUpRight size={16} aria-hidden="true" />} onClick={() => choose(offer, 'CHANGEMENT')}>
                                                        Passer à {offer.name} dès maintenant : <span className="tabular-nums">{formatFcfa(offer.change.amount)}</span>
                                                    </Button>
                                                )}
                                                {offer.change.ok && offer.change.remainingDays !== null && (
                                                    <p className="text-center text-sm text-muted-foreground">Au prorata des {daysText(offer.change.remainingDays)} restants de votre offre.</p>
                                                )}
                                            </PlanCard>
                                        </li>
                                    );
                                })}
                            </ul>
                        )}
                        <p className="text-sm text-muted-foreground">
                            Sans renouvellement automatique : l’offre dure la période payée. Pour continuer, renouvelez avant la fin ; pour arrêter, ne renouvelez pas — aucun prélèvement automatique n’aura lieu.
                        </p>
                        <p className="text-sm text-muted-foreground">
                            Une offre inférieure prend effet à la fin de votre période en cours. Un paiement ne se rembourse pas, sauf s’il est fait en double.
                        </p>
                    </section>

                    {/* Paiements et reçus */}
                    <section aria-labelledby="paiements-titre" className="space-y-3">
                        <h2 id="paiements-titre" className="text-lg font-bold text-foreground-strong">Paiements et reçus</h2>
                        {(data?.payments ?? []).length === 0 ? (
                            <p className="rounded-xl border border-border bg-card p-5 text-sm text-muted-foreground">Aucun paiement pour le moment.</p>
                        ) : (
                            <ul className="divide-y divide-border rounded-xl border border-border bg-card">
                                {(data?.payments ?? []).map((p) => (
                                    <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                                        <div className="min-w-0 space-y-0.5">
                                            <p className="text-sm font-semibold text-foreground-strong">
                                                {p.planName ? `Offre ${p.planName}` : 'Abonnement'}{p.periodLabel ? ` · ${p.periodLabel}` : ''}
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                {p.date && <time dateTime={p.date}>{formatDate(p.date)}</time>} · {p.statusLabel}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-base font-bold tabular-nums text-foreground-strong">{formatFcfa(p.amount)}</span>
                                            {p.receiptUrl && (
                                                <LinkButton href={p.receiptUrl} variant="ghost" size="sm" leftIcon={<ReceiptText size={16} aria-hidden="true" />}>Reçu</LinkButton>
                                            )}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {supportEmail && (
                            <LinkButton href={supportMailto(supportEmail)} variant="ghost" size="sm" leftIcon={<Mail size={16} aria-hidden="true" />}>
                                Une question ? Écrire au support
                            </LinkButton>
                        )}
                    </section>

                    {pay && (
                        <PaymentModal
                            isOpen
                            onClose={() => setPay(null)}
                            title={pay.title}
                            targetType="SUBSCRIPTION"
                            targetId={pay.offer.id}
                            period={pay.period}
                            mode={pay.mode}
                            expectedAmount={pay.amount}
                            amountFormatted={formatFcfa(pay.amount)}
                        />
                    )}
                </>
            )}
        </div>
    );
}

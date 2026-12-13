'use client';

/**
 * Lot 13b — « Mettre en avant » un événement de la fiche : trois choix sur un seul écran (durée, jour de début, paiement),
 * prix en gros, récapitulatif toujours visible (barre collante au téléphone, colonne collante sur grand écran).
 *  - Tout vient de GET /api/partner/promotions?event=<id> (forfaits visibles, éligibilité, calendrier des 61 prochains
 *    jours) ; le prix payé est relu et comparé en base au paiement (promotion_payment_start), jamais calculé ici.
 *  - Calendrier lisible au doigt (cases de 44 px au moins) : un jour impossible est grisé ET barré, avec son explication
 *    (complet, déjà mis en avant, après l'événement, pas assez de jours libres à la suite) ; légende sous le calendrier.
 *  - Paiement : PaymentModal (Wave ou Orange Money) ; retour sur /paiement/<id>, puis ici avec ?payee=<paiement> :
 *    confirmation chaleureuse et aperçu de l'accueil (vue « Sponsorisé » du bandeau).
 *  - ?prolonger=1 (bouton « Prolonger » de « Mes événements ») : début proposé le lendemain de la mise en avant en cours.
 */
import React, { useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { useParams, useSearchParams } from 'next/navigation';
import { ArrowLeft, CalendarDays, CheckCircle2, Megaphone, Smartphone } from 'lucide-react';
import { useServerData } from '@/components/partner/useServerData';
import { Button } from '@/components/ui/Button';
import { ErrorState } from '@/components/ui/EmptyState';
import { LinkButton } from '@/components/ui/LinkButton';
import { PageHeader } from '@/components/ui/PageHeader';
import { Skeleton } from '@/components/ui/Skeleton';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { cn } from '@/components/ui/cn';
import { formatDate, formatFcfa, formatInteger } from '@/lib/format';
import {
    DAY_STATE_TEXT, daysLabel, firstPossibleStart, periodDays, planText, startPossible,
    type PromotionDayView, type PromotionPartnerBody, type PromotionPlanView,
} from '@/lib/promotions/mise-en-avant-view';

const PaymentModal = dynamic(() => import('@/components/payment/PaymentModal').then((m) => m.PaymentModal), { ssr: false });

const WEEKDAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const TOO_SHORT = 'Pas assez de jours libres à la suite pour cette durée';

/** Jours du calendrier regroupés par mois (lundi en première colonne). */
function months(calendar: readonly PromotionDayView[]): Array<{ key: string; label: string; offset: number; days: PromotionDayView[] }> {
    const out: Array<{ key: string; label: string; offset: number; days: PromotionDayView[] }> = [];
    for (const c of calendar) {
        const key = c.day.slice(0, 7);
        let m = out[out.length - 1];
        if (!m || m.key !== key) {
            const d = new Date(`${c.day}T00:00:00Z`);
            m = { key, label: `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`, offset: (d.getUTCDay() + 6) % 7, days: [] };
            out.push(m);
        }
        m.days.push(c);
    }
    return out;
}

function dayNumber(day: string): string {
    return String(Number(day.slice(8, 10)));
}

function shortDay(day: string): string {
    const d = new Date(`${day}T00:00:00Z`);
    return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
}

export default function PromoteEventPage() {
    const params = useParams<{ id: string }>();
    const search = useSearchParams();
    const eventId = typeof params?.id === 'string' ? params.id : null;
    const paidId = search?.get('payee') ?? null;
    const extend = search?.get('prolonger') === '1';
    const { data, error, loading, reload } = useServerData<PromotionPartnerBody>(eventId ? `/api/partner/promotions?event=${eventId}` : null);
    const ev = data?.event ?? null;
    const plans = useMemo(() => data?.plans ?? [], [data]);

    const [planId, setPlanId] = useState<string | null>(null);
    const [start, setStart] = useState<string | null>(null);
    const [paying, setPaying] = useState(false);

    const plan: PromotionPlanView | null = plans.find((p) => p.id === planId) ?? null;
    const calendar = ev?.calendar ?? [];
    const from = extend ? ev?.extendFrom ?? null : null;

    // Choix proposé : 7 jours si visible (sinon le premier), premier jour possible (après la mise en avant en cours)
    useEffect(() => {
        // (aussi quand le forfait choisi a été retiré entre-temps : rechargement après un refus « forfait modifié »)
        if (!ev || plans.length === 0 || (planId && plans.some((p) => p.id === planId))) return;
        const pick = plans.find((p) => p.days === 7) ?? plans[0];
        setPlanId(pick.id);
        setStart(firstPossibleStart(ev.calendar, pick.days, ev.extendFrom) ?? null);
    }, [ev, plans, planId]);

    // Une durée changée garde le jour choisi s'il reste possible, sinon propose le premier possible
    const choosePlan = (p: PromotionPlanView) => {
        setPlanId(p.id);
        if (!start || !startPossible(calendar, start, p.days)) setStart(firstPossibleStart(calendar, p.days, from ?? ev?.extendFrom) ?? null);
    };

    const span = useMemo(() => new Set(plan && start ? periodDays(start, plan.days) : []), [plan, start]);
    const end = plan && start ? periodDays(start, plan.days).at(-1) ?? null : null;
    const ready = Boolean(ev?.eligible && plan && start && startPossible(calendar, start, plan.days));
    const paidOrder = paidId ? (data?.orders ?? []).find((o) => o.paymentId === paidId) ?? null : null;

    if (!eventId) return null;
    if (error && !data) {
        return (
            <div className="mx-auto max-w-5xl py-6">
                <ErrorState title="Mise en avant indisponible" description={error} onRetry={() => void reload()} isRetrying={loading} />
            </div>
        );
    }
    if (loading || !data || !ev) {
        return (
            <div className="mx-auto max-w-5xl space-y-3 py-6" role="status" aria-busy="true">
                <span className="sr-only">Chargement…</span>
                <Skeleton className="h-24 rounded-xl" />
                <Skeleton className="h-80 rounded-xl" />
            </div>
        );
    }

    const preview = (
        <div className="overflow-hidden rounded-2xl border border-border bg-muted p-3" aria-label="Aperçu de votre sortie en tête de l’accueil">
            <div className="flex gap-3 rounded-xl bg-card p-3 shadow-sm">
                <div className="relative aspect-[4/5] w-24 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
                    {ev.imageUrl && (
                        // eslint-disable-next-line @next/next/no-img-element -- aperçu, image de l'événement déjà servie par le stockage
                        <img src={ev.imageUrl} alt="" className="h-full w-full object-contain" loading="lazy" />
                    )}
                </div>
                <div className="min-w-0 flex-1">
                    <small className="inline-block rounded-full bg-muted px-2.5 py-0.5 text-caption font-bold text-foreground-strong">Sponsorisé</small>
                    <p className="mt-1 text-sm font-semibold text-muted-foreground">{formatDate(ev.day)}</p>
                    <p className="mt-0.5 break-words font-extrabold leading-snug text-foreground-strong">{ev.title}</p>
                    {ev.place && <p className="mt-0.5 break-words text-sm text-muted-foreground">{ev.place}</p>}
                </div>
            </div>
        </div>
    );

    // Confirmation après le paiement (retour de /paiement/<id>)
    if (paidOrder && (paidOrder.tone === 'success' || paidOrder.tone === 'info')) {
        return (
            <div className="mx-auto max-w-2xl space-y-6 py-6">
                <section className="space-y-4 rounded-2xl border border-border bg-card p-6 text-center shadow-sm" aria-labelledby="merci-titre">
                    <CheckCircle2 size={40} className="mx-auto text-success-text" aria-hidden="true" />
                    <h1 id="merci-titre" className="text-2xl font-extrabold text-foreground-strong">Votre sortie est à la une !</h1>
                    <p className="text-foreground">
                        Du <strong>{formatDate(paidOrder.startDay)}</strong> au <strong>{formatDate(paidOrder.endDay)}</strong>, « {ev.title} » passe en tête
                        de l’accueil et d’Explorer, avec la mention « Sponsorisé ». Merci pour votre confiance, et belle soirée à vos invités !
                    </p>
                    <p className="text-sm text-muted-foreground">Nous vous prévenons la veille de la fin, puis à la fin, par SMS, e-mail et notification.</p>
                </section>
                <section aria-labelledby="apercu-titre" className="space-y-2">
                    <h2 id="apercu-titre" className="text-sm font-bold text-foreground-strong">Voici ce que verront vos futurs invités</h2>
                    {preview}
                </section>
                <div className="flex flex-wrap justify-center gap-2">
                    {paidOrder.receiptUrl && <LinkButton href={paidOrder.receiptUrl} variant="secondary">Voir le reçu</LinkButton>}
                    <LinkButton href="/partner/mise-en-avant" variant="ghost">Mes mises en avant</LinkButton>
                </div>
            </div>
        );
    }

    const startOk = (d: PromotionDayView): boolean => d.state === 'LIBRE' && plan !== null && startPossible(calendar, d.day, plan.days) && (!from || d.day >= from);

    return (
        <div className="mx-auto max-w-5xl space-y-6 py-6 pb-48 lg:pb-10">
            <LinkButton href="/partner/events" variant="ghost" size="sm" leftIcon={<ArrowLeft size={16} aria-hidden="true" />}>Mes événements</LinkButton>
            <PageHeader
                title={ev.active ? 'Prolonger la mise en avant' : 'Mettre en avant'}
                description={`« ${ev.title} » en tête de l’accueil et d’Explorer, avec la mention « Sponsorisé ».`}
            />

            {paidOrder && paidOrder.tone === 'warning' && (
                <StatusBanner tone="info" title="Paiement en cours de confirmation">
                    Dès que Wave ou Orange Money confirme votre paiement, votre sortie passe en tête aux dates choisies. Rien n’est activé avant.
                </StatusBanner>
            )}
            {ev.active && (
                <StatusBanner tone="success" title={`Mis en avant jusqu’au ${formatDate(ev.active.endDay)}`} icon={<Megaphone size={20} />}>
                    Encore {daysLabel(ev.active.daysLeft)}. Vous pouvez prolonger à la suite, sans interruption.
                </StatusBanner>
            )}
            {!ev.eligible && (
                <StatusBanner tone="warning" title="Cet événement ne peut pas être mis en avant pour le moment">
                    {ev.refusal}
                </StatusBanner>
            )}

            {ev.eligible && plans.length === 0 && (
                <StatusBanner tone="info" title="Aucune durée proposée pour le moment">Revenez un peu plus tard.</StatusBanner>
            )}

            {ev.eligible && plans.length > 0 && (
                <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
                    <div className="space-y-8">
                        {/* 1. Durée */}
                        <section aria-labelledby="duree-titre" className="space-y-3">
                            <h2 id="duree-titre" className="text-lg font-bold text-foreground-strong"><span className="text-muted-foreground">1.</span> Combien de jours ?</h2>
                            <div role="radiogroup" aria-labelledby="duree-titre" className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-1 xl:grid-cols-3">
                                {plans.map((p) => {
                                    const on = p.id === planId;
                                    return (
                                        <button
                                            key={p.id}
                                            type="button"
                                            role="radio"
                                            aria-checked={on}
                                            onClick={() => choosePlan(p)}
                                            className={cn(
                                                // Une carte par ligne au téléphone et à côté du récapitulatif (lg), trois côte à côte quand la place le permet
                                                'grid min-h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-0.5 rounded-2xl border-2 bg-card px-4 py-3 text-left transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                                                'sm:flex sm:min-h-28 sm:flex-col sm:justify-center sm:gap-1 sm:p-3 sm:text-center lg:grid lg:min-h-16 lg:gap-x-3 lg:gap-y-0.5 lg:px-4 lg:py-3 lg:text-left xl:flex xl:min-h-28 xl:gap-1 xl:p-3 xl:text-center',
                                                on ? 'border-primary bg-primary-soft' : 'border-border hover:border-primary/50',
                                            )}
                                        >
                                            <span className="text-sm font-bold text-foreground-strong">{p.label}</span>
                                            <span className="col-start-2 row-span-2 row-start-1 whitespace-nowrap text-xl font-extrabold tabular-nums text-foreground-strong sm:text-2xl lg:text-xl xl:text-2xl">{formatFcfa(p.price)}</span>
                                            <small className="text-caption tabular-nums text-muted-foreground">{p.label === daysLabel(p.days) ? '' : `${daysLabel(p.days)} · `}{formatInteger(Math.round(p.price / p.days))} F CFA par jour</small>
                                        </button>
                                    );
                                })}
                            </div>
                        </section>

                        {/* 2. Jour de début */}
                        <section aria-labelledby="debut-titre" className="space-y-3">
                            <h2 id="debut-titre" className="text-lg font-bold text-foreground-strong"><span className="text-muted-foreground">2.</span> À partir de quel jour ?</h2>
                            <p className="text-sm text-muted-foreground">
                                Touchez le premier jour. Votre événement a lieu le {formatDate(ev.day)} : la mise en avant se termine au plus tard ce jour-là.
                                {data.maxSlots > 0 && <> <span className="tabular-nums">{formatInteger(data.maxSlots)}</span> sorties au plus sont mises en avant le même jour.</>}
                            </p>
                            <div className="space-y-5">
                                {months(calendar).map((m) => (
                                    <div key={m.key} className="space-y-2">
                                        <h3 className="text-sm font-bold capitalize text-foreground-strong">{m.label}</h3>
                                        <div className="-mx-3 grid grid-cols-7 gap-0 sm:mx-0 sm:gap-2" role="group" aria-label={m.label}>
                                            {WEEKDAYS.map((w, i) => <small key={i} aria-hidden="true" className="text-center text-caption font-semibold text-muted-foreground">{w}</small>)}
                                            {Array.from({ length: m.offset }, (_, i) => <span key={`v${i}`} aria-hidden="true" />)}
                                            {m.days.map((d) => {
                                                const ok = startOk(d);
                                                const inSpan = span.has(d.day);
                                                const first = d.day === start;
                                                const why = d.state !== 'LIBRE' ? DAY_STATE_TEXT[d.state] : from && d.day < from ? 'Avant la fin de la mise en avant en cours' : ok ? null : TOO_SHORT;
                                                return (
                                                    <button
                                                        key={d.day}
                                                        type="button"
                                                        disabled={!ok}
                                                        aria-pressed={first}
                                                        aria-label={`${formatDate(d.day)}${why ? ` : ${why}` : inSpan ? ' : dans votre période' : ''}`}
                                                        title={why ?? undefined}
                                                        onClick={() => setStart(d.day)}
                                                        className={cn(
                                                            'flex min-h-11 items-center justify-center rounded-xl text-sm font-semibold tabular-nums transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                                                            first ? 'bg-primary text-primary-foreground'
                                                                : inSpan ? 'bg-primary-soft text-primary-text'
                                                                : ok ? 'border border-border bg-card text-foreground-strong hover:border-primary'
                                                                : d.state === 'LIBRE' ? 'cursor-not-allowed border border-dashed border-border bg-card text-muted-foreground'
                                                                : 'cursor-not-allowed bg-muted text-muted-foreground line-through',
                                                        )}
                                                    >
                                                        {dayNumber(d.day)}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-muted-foreground" aria-label="Légende du calendrier">
                                <li className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-primary" aria-hidden="true" /> Votre période</li>
                                <li className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-muted line-through" aria-hidden="true" /> Jour barré : complet, déjà mis en avant ou après l’événement</li>
                                <li className="flex items-center gap-1.5"><span className="h-3 w-3 rounded border border-dashed border-border" aria-hidden="true" /> Libre, mais trop peu de jours libres à la suite</li>
                            </ul>
                            {plan && !start && (
                                <p className="text-sm font-semibold text-foreground-strong" role="status">
                                    Plus aucune période de {daysLabel(plan.days)} n’est libre avant votre événement : essayez une durée plus courte.
                                </p>
                            )}
                        </section>

                        {/* 3. Paiement */}
                        <section aria-labelledby="paiement-titre" className="space-y-2">
                            <h2 id="paiement-titre" className="text-lg font-bold text-foreground-strong"><span className="text-muted-foreground">3.</span> Paiement</h2>
                            <p className="flex items-start gap-2 text-sm text-foreground">
                                <Smartphone size={18} className="mt-0.5 flex-shrink-0 text-muted-foreground" aria-hidden="true" />
                                Wave ou Orange Money. Votre sortie passe en tête seulement quand le paiement est confirmé.
                            </p>
                        </section>
                    </div>

                    {/* Récapitulatif : colonne collante sur grand écran, barre collante au téléphone */}
                    <aside aria-labelledby="recap-titre" className="hidden space-y-4 rounded-2xl border border-border bg-card p-5 shadow-sm lg:sticky lg:top-24 lg:block">
                        <h2 id="recap-titre" className="text-base font-bold text-foreground-strong">Récapitulatif</h2>
                        {preview}
                        <dl className="space-y-1.5 text-sm">
                            <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Durée</dt><dd className="font-semibold text-foreground-strong">{plan ? planText(plan) : '—'}</dd></div>
                            <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Du</dt><dd className="font-semibold text-foreground-strong">{start ? formatDate(start) : '—'}</dd></div>
                            <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Au</dt><dd className="font-semibold text-foreground-strong">{end ? formatDate(end) : '—'}</dd></div>
                        </dl>
                        <p className="text-3xl font-extrabold tabular-nums text-foreground-strong">{plan ? formatFcfa(plan.price) : '—'}</p>
                        <Button variant="primary" size="lg" fullWidth disabled={!ready} onClick={() => setPaying(true)}>Payer et mettre en avant</Button>
                        <p className="text-sm text-muted-foreground">Pas de remboursement une fois la période commencée.</p>
                    </aside>
                </div>
            )}

            {ev.eligible && plans.length > 0 && (
                <div className="fixed inset-x-0 bottom-[calc(3.5rem+max(0.5rem,env(safe-area-inset-bottom)))] z-30 border-t border-border bg-card px-4 py-3 shadow-lg lg:hidden" role="region" aria-label="Récapitulatif">
                    <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
                        <div className="min-w-0">
                            <p className="text-xl font-extrabold tabular-nums text-foreground-strong">{plan ? formatFcfa(plan.price) : '—'}</p>
                            <p className="flex items-center gap-1 text-sm text-muted-foreground">
                                <CalendarDays size={14} aria-hidden="true" />
                                {plan && start && end ? `${daysLabel(plan.days)} · du ${shortDay(start)} au ${shortDay(end)}` : 'Choisissez un jour de début'}
                            </p>
                        </div>
                        <Button variant="primary" disabled={!ready} onClick={() => setPaying(true)}>Payer</Button>
                    </div>
                </div>
            )}

            {paying && plan && start && (
                <PaymentModal
                    isOpen
                    onClose={() => { setPaying(false); void reload(); }}
                    title={`Mise en avant — ${planText(plan)}`}
                    targetType="PROMOTION"
                    targetId={ev.id}
                    planId={plan.id}
                    startDay={start}
                    expectedAmount={plan.price}
                    expectedDays={plan.days}
                    amountFormatted={formatFcfa(plan.price)}
                />
            )}
        </div>
    );
}

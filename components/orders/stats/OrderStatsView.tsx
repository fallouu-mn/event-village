'use client';

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
    AlertTriangle, ArrowDownRight, ArrowRight, ArrowUpRight, Bike, CalendarRange, Clock, Download, Lightbulb, Minus,
    ShoppingBag, Store, TrendingUp, UtensilsCrossed, Wallet,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { LinkButton } from '@/components/ui/LinkButton';
import { EmptyState, ErrorState } from '@/components/ui/EmptyState';
import { FilterChip } from '@/components/ui/FilterChip';
import { PageHeader } from '@/components/ui/PageHeader';
import { Select, TextInput } from '@/components/ui/Field';
import { Skeleton } from '@/components/ui/Skeleton';
import { Tabs, tabId, tabPanelId } from '@/components/ui/Tabs';
import { DataList, type DataColumn } from '@/components/ui/DataList';
import { cn } from '@/components/ui/cn';
import { fetchJson, errorMessage, apiErrorOf } from '@/components/partner/fetch-json';
import { formatFcfa, formatInteger } from '@/lib/format';
import { ColumnChart, HeatChart, RankBars, SplitBar, type BarPoint } from './StatsCharts';
import {
    PERIOD_CHOICES, WATCH_FLAG_LABELS, WEEKDAYS, WEEKDAYS_SHORT, bucketLabel, bucketLongLabel, changeSentence, hourLabel,
    isIsoDay, partnerAdvice, peakSentence, periodLabel, periodParam, plural, trendOf, weekdayName,
    type Advice, type OrderStats, type StatsCourier, type StatsPartnerOption, type StatsPeriodKind, type StatsWatchItem,
} from '@/lib/orders/stats-types';

/**
 * Lot 12e-1 — statistiques des commandes, écran partagé par la partenaire (/partner/orders/stats) et l'administration
 * (/admin/orders/stats). Pensé pour une restauratrice qui regarde ses chiffres sur son téléphone entre deux services :
 *  - en haut, quatre chiffres clés en grand (ventes en ligne, commandes, panier moyen, espèces à la remise) avec une
 *    flèche et une phrase simple (« 12 % de plus que les 7 jours précédents ») ;
 *  - changement de période en un geste (puces), dates au choix (366 jours au plus, la base refuse au-delà) ;
 *  - onglets : vue d'ensemble (courbe, conseils, issues, répartition, temps, argent), plats, heures de pointe, livreurs ;
 *    pour l'administration, « À surveiller » en premier ;
 *  - chaque graphique dit ce qu'il faut retenir ; état vide accueillant ; squelettes de même taille (aucun saut) ;
 *    chiffres qui s'animent brièvement (300 ms, rien si « réduire les animations »).
 * Tous les montants, moyennes, parts et évolutions viennent de la base (order_stats_partner, order_stats_admin) ; rien
 * n'est calculé ici. Aucune donnée de client n'est lue ni affichée.
 */

export type StatsAudience = 'partner' | 'admin';

type TabKey = 'ensemble' | 'surveiller' | 'plats' | 'heures' | 'livreurs';

const TAB_LABELS: Record<TabKey, string> = {
    ensemble: 'Vue d’ensemble',
    surveiller: 'À surveiller',
    plats: 'Plats',
    heures: 'Heures de pointe',
    livreurs: 'Livreurs',
};

export interface StatsInitial {
    period: StatsPeriodKind;
    from: string;
    to: string;
    venueId: string;
    partnerId: string;
    tab: string;
}

// ── Chiffre qui compte brièvement (300 ms) jusqu'à sa valeur ─────────────────────────────────────────────────────
const useBeforePaint = typeof window === 'undefined' ? useEffect : useLayoutEffect;
const COUNT_MS = 300;

function CountUp({ to, format }: { to: number; format: (n: number) => string }) {
    const [frame, setFrame] = useState<string | null>(null);
    useBeforePaint(() => {
        if (!Number.isFinite(to) || to === 0 || typeof window.matchMedia !== 'function'
            || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
        let raf = 0;
        let start: number | null = null;
        const step = (now: number) => {
            if (start === null) start = now;
            const t = Math.min(1, (now - start) / COUNT_MS);
            if (t >= 1) { setFrame(null); return; }
            setFrame(format(Math.round(to * (1 - Math.pow(1 - t, 3)))));
            raf = window.requestAnimationFrame(step);
        };
        setFrame(format(0));
        raf = window.requestAnimationFrame(step);
        return () => { window.cancelAnimationFrame(raf); setFrame(null); };
    }, [to]);
    const final = format(to);
    if (frame === null) return <>{final}</>;
    return (
        <>
            <span className="sr-only">{final}</span>
            <span aria-hidden="true" className="inline-grid">
                <span className="invisible [grid-area:1/1]">{final}</span>
                <span className="[grid-area:1/1]">{frame}</span>
            </span>
        </>
    );
}

// ── Chiffre clé ──────────────────────────────────────────────────────────────────────────────────────────────────
function KeyFigure({ label, value, format, change, kind, icon, note, testId }: {
    label: string;
    value: number;
    format: (n: number) => string;
    change: number | null;
    kind: StatsPeriodKind;
    icon: React.ReactNode;
    note?: string;
    testId: string;
}) {
    const t = trendOf(change);
    const Arrow = t === 'up' ? ArrowUpRight : t === 'down' ? ArrowDownRight : t === 'flat' ? ArrowRight : Minus;
    return (
        <div data-testid={testId} className="flex min-w-0 flex-col gap-2 rounded-2xl border border-border bg-card p-3 xs:p-4 sm:p-5">
            <div className="flex items-start justify-between gap-2">
                <p className="min-w-0 break-words text-sm font-medium leading-snug text-muted-foreground hyphens-auto">{label}</p>
                <span className="hidden h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-text xs:flex" aria-hidden="true">{icon}</span>
            </div>
            <p className="break-words text-xl font-bold leading-tight tracking-tight text-foreground-strong tabular-nums xs:text-2xl sm:text-3xl">
                <CountUp to={value} format={format} />
            </p>
            <p className={cn('flex items-start gap-1 text-sm leading-snug',
                t === 'up' ? 'text-success-text' : t === 'down' ? 'text-danger-text' : 'text-muted-foreground')}>
                <Arrow size={16} className="mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span className="min-w-0 break-words">{changeSentence(change, kind)}</span>
            </p>
            {note && <p className="break-words text-sm leading-snug text-muted-foreground">{note}</p>}
        </div>
    );
}

function Panel({ title, icon, children, aside, testId, takeaway }: {
    title: string;
    icon: React.ReactNode;
    children: React.ReactNode;
    aside?: React.ReactNode;
    testId?: string;
    /** Phrase de ce qu'il faut retenir, sous le titre. */
    takeaway?: string | null;
}) {
    const id = `stats-${testId ?? title.toLowerCase().normalize('NFD').replace(/[^a-z]+/g, '-')}`;
    return (
        <section aria-labelledby={id} data-testid={testId} className="flex min-w-0 flex-col gap-4 rounded-2xl border border-border bg-card p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0 flex-1 basis-48">
                    <h2 id={id} className="flex items-center gap-2 text-lg font-bold text-foreground-strong">
                        <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-text" aria-hidden="true">{icon}</span>
                        <span className="min-w-0 break-words">{title}</span>
                    </h2>
                    {takeaway && <p className="mt-2 break-words text-base font-semibold leading-snug text-foreground">{takeaway}</p>}
                </div>
                {aside}
            </div>
            {children}
        </section>
    );
}

function Row({ label, value, strong = false, hint }: { label: string; value: React.ReactNode; strong?: boolean; hint?: string }) {
    return (
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 border-t border-border py-2.5 first:border-t-0">
            <dt className="min-w-0 break-words text-sm text-muted-foreground">
                {label}
                {hint && <span className="block text-sm text-muted-foreground/90">{hint}</span>}
            </dt>
            <dd className={cn('text-sm tabular-nums text-foreground-strong', strong && 'text-base font-bold')}>{value}</dd>
        </div>
    );
}

function Rate({ label, count, pct, tone }: { label: string; count: number; pct: number; tone: 'danger' | 'warning' | 'neutral' }) {
    return (
        <div className="flex min-w-0 flex-col gap-1 rounded-xl bg-muted px-3 py-3">
            <dt className="min-w-0 break-words text-sm text-muted-foreground">{label}</dt>
            <dd className="flex flex-wrap items-baseline gap-x-2">
                <span className="text-xl font-bold tabular-nums text-foreground-strong">{formatInteger(count)}</span>
                <span className={cn('text-sm font-semibold tabular-nums',
                    tone === 'danger' && count > 0 ? 'text-danger-text' : tone === 'warning' && count > 0 ? 'text-warning-text' : 'text-muted-foreground')}>
                    {`${pct} %`}
                </span>
            </dd>
        </div>
    );
}

const minutesText = (m: number | null) => (m === null ? 'pas encore mesuré' : `${formatInteger(m)} min`);
const ordersText = (n: number) => `${formatInteger(n)} ${plural(n, 'commande', 'commandes')}`;

function AdviceList({ items }: { items: Advice[] }) {
    if (items.length === 0) return null;
    return (
        <Panel title="Nos conseils" icon={<Lightbulb size={18} />} testId="stats-conseils">
            <ul className="flex flex-col gap-3">
                {items.map((a) => (
                    <li key={a.id} className={cn('flex flex-col gap-2 rounded-xl border p-3 sm:flex-row sm:items-center sm:justify-between',
                        a.tone === 'warning' ? 'border-warning-border bg-warning-soft' : a.tone === 'success' ? 'border-success-border bg-success-soft' : 'border-info-border bg-info-soft')}>
                        <p className={cn('min-w-0 break-words text-sm leading-relaxed',
                            a.tone === 'warning' ? 'text-warning-text' : a.tone === 'success' ? 'text-success-text' : 'text-info-text')}>{a.text}</p>
                        {a.href && a.action && <LinkButton href={a.href} variant="secondary" size="sm" className="self-start sm:self-auto">{a.action}</LinkButton>}
                    </li>
                ))}
            </ul>
        </Panel>
    );
}

// ── Recherche d'une partenaire (administration ; T2 : au lieu d'une liste coupée) ─────────────────────────────────
function PartnerPicker({ selectedId, selectedName, onChoose }: { selectedId: string; selectedName: string | null; onChoose: (id: string) => void }) {
    const [q, setQ] = useState('');
    const [results, setResults] = useState<StatsPartnerOption[] | null>(null);
    const [searchError, setSearchError] = useState<string | null>(null);
    const seqRef = useRef(0);

    useEffect(() => {
        const text = q.trim();
        if (text.length < 2) { setResults(null); setSearchError(null); return undefined; }
        const mine = ++seqRef.current;
        const timer = window.setTimeout(() => {
            fetchJson<{ partners: StatsPartnerOption[] }>(`/api/admin/orders/stats/partenaires?${new URLSearchParams({ q: text }).toString()}`)
                .then((body) => { if (mine === seqRef.current) { setResults(body.partners); setSearchError(null); } })
                .catch((err) => { if (mine === seqRef.current) setSearchError(errorMessage(err, 'Recherche momentanément indisponible.')); });
        }, 300);
        return () => window.clearTimeout(timer);
    }, [q]);

    if (selectedId) {
        return (
            <div className="flex min-w-0 flex-col gap-1.5">
                <p className="text-sm font-semibold text-foreground-strong">Partenaire</p>
                <div className="flex min-h-11 flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-card px-3 py-2">
                    <span className="min-w-0 break-words text-base text-foreground-strong" data-testid="partenaire-choisie">{selectedName ?? 'Partenaire choisie'}</span>
                    <Button variant="ghost" size="sm" onClick={() => onChoose('')}>Toutes les partenaires</Button>
                </div>
            </div>
        );
    }
    return (
        <div className="flex min-w-0 flex-col gap-2">
            <TextInput id="stats-partenaire" label="Partenaire" type="search" value={q} onChange={(e) => setQ(e.target.value)}
                hint="Toutes les partenaires ; tapez au moins deux lettres d’un nom pour en choisir une" autoComplete="off" />
            {searchError && <p role="alert" className="text-sm text-danger-text">{searchError}</p>}
            {results && (
                results.length === 0
                    ? <p className="text-sm text-muted-foreground" aria-live="polite">Aucune partenaire ne porte ce nom.</p>
                    : (
                        <ul className="flex flex-col gap-1" aria-label="Partenaires trouvées">
                            {results.map((r) => (
                                <li key={r.id}>
                                    <Button variant="secondary" size="sm" fullWidth className="justify-start" onClick={() => onChoose(r.id)}>{r.name}</Button>
                                </li>
                            ))}
                        </ul>
                    )
            )}
        </div>
    );
}

// ── Squelette (même gabarit que l'écran chargé) ─────────────────────────────────────────────────────────────────
function StatsSkeleton() {
    return (
        <div role="status" aria-busy="true" aria-label="Chargement des statistiques" className="flex flex-col gap-4">
            <div className="grid grid-cols-[repeat(auto-fit,minmax(9.5rem,1fr))] gap-2 xs:gap-3">
                {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-3 xs:p-4 sm:p-5">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-8 w-28" />
                        <Skeleton className="h-4 w-full" />
                    </div>
                ))}
            </div>
            <Skeleton className="h-11 w-full rounded-xl" />
            <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 sm:p-5">
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-12 w-40" />
                <Skeleton className="h-44 w-full" />
            </div>
        </div>
    );
}

// ── Vue ──────────────────────────────────────────────────────────────────────────────────────────────────────────
export function OrderStatsView({ audience, initial }: { audience: StatsAudience; initial: StatsInitial }) {
    const router = useRouter();
    const pathname = usePathname();
    const base = audience === 'partner' ? '/api/partner/orders/stats' : '/api/admin/orders/stats';
    const tabs: TabKey[] = audience === 'partner' ? ['ensemble', 'plats', 'heures', 'livreurs'] : ['ensemble', 'surveiller', 'plats', 'heures', 'livreurs'];

    const [period, setPeriod] = useState<StatsPeriodKind>(initial.period);
    const [from, setFrom] = useState(initial.from);
    const [to, setTo] = useState(initial.to);
    const [dateError, setDateError] = useState<string | null>(null);
    const [venueId, setVenueId] = useState(initial.venueId);
    const [partnerId, setPartnerId] = useState(initial.partnerId);
    const [tab, setTab] = useState<TabKey>(tabs.includes(initial.tab as TabKey) ? (initial.tab as TabKey) : 'ensemble');
    const [stats, setStats] = useState<OrderStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [exporting, setExporting] = useState(false);
    const [exportError, setExportError] = useState<string | null>(null);
    // « Voir plus » (correctifs après contre-vérification, T2) : listes de l'écran jusqu'à 500 lignes ; remis à zéro à chaque
    // changement de période ou de périmètre
    const [more, setMore] = useState(false);
    const moreRef = useRef(false);
    const seq = useRef(0);

    const query = useCallback((p: StatsPeriodKind, f: string, t: string, v: string, pa: string): URLSearchParams => {
        const sp = new URLSearchParams({ periode: periodParam(p) });
        if (p === 'DATES') { sp.set('du', f); sp.set('au', t); }
        if (v) sp.set('etablissement', v);
        if (audience === 'admin' && pa) sp.set('partenaire', pa);
        return sp;
    }, [audience]);

    const load = useCallback(async (p: StatsPeriodKind, f: string, t: string, v: string, pa: string, wantMore = false) => {
        const mine = ++seq.current;
        moreRef.current = wantMore;
        setMore(wantMore);
        setLoading(true);
        setError(null);
        try {
            const sp = query(p, f, t, v, pa);
            if (wantMore) sp.set('plus', '1');
            const body = await fetchJson<{ stats: OrderStats }>(`${base}?${sp.toString()}`);
            if (mine === seq.current) setStats(body.stats);
        } catch (err) {
            if (mine === seq.current) setError(errorMessage(err, 'Statistiques momentanément indisponibles.'));
        } finally {
            if (mine === seq.current) setLoading(false);
        }
    }, [base, query]);

    // Adresse partageable (période, établissement, onglet), sans rechargement de la page
    const syncUrl = useCallback((p: StatsPeriodKind, f: string, t: string, v: string, pa: string, tb: TabKey) => {
        const sp = query(p, f, t, v, pa);
        if (tb !== 'ensemble') sp.set('vue', tb);
        router.replace(`${pathname}?${sp.toString()}`, { scroll: false });
    }, [pathname, query, router]);

    useEffect(() => {
        if (initial.period === 'DATES' && !(isIsoDay(initial.from) && isIsoDay(initial.to))) {
            setPeriod('7J');
            void load('7J', '', '', initial.venueId, initial.partnerId);
            return;
        }
        void load(initial.period, initial.from, initial.to, initial.venueId, initial.partnerId);
        // Premier chargement seulement (les changements passent par les gestes ci-dessous)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const choosePeriod = (p: StatsPeriodKind) => {
        setPeriod(p);
        setDateError(null);
        if (p === 'DATES') return; // le formulaire des dates s'ouvre ; rien n'est chargé avant « Afficher »
        syncUrl(p, from, to, venueId, partnerId, tab);
        void load(p, from, to, venueId, partnerId);
    };

    const submitDates = (e: React.FormEvent) => {
        e.preventDefault();
        if (!isIsoDay(from) || !isIsoDay(to)) { setDateError('Choisissez une date de début et une date de fin.'); return; }
        if (from > to) { setDateError('La date de début doit précéder la date de fin.'); return; }
        setDateError(null);
        syncUrl('DATES', from, to, venueId, partnerId, tab);
        void load('DATES', from, to, venueId, partnerId);
    };

    const chooseVenue = (v: string) => {
        setVenueId(v);
        syncUrl(period, from, to, v, partnerId, tab);
        void load(period, from, to, v, partnerId);
    };

    const choosePartner = (pa: string) => {
        setPartnerId(pa);
        setVenueId('');
        syncUrl(period, from, to, '', pa, tab);
        void load(period, from, to, '', pa);
    };

    const showMore = () => { void load(period, from, to, venueId, partnerId, true); };

    const chooseTab = (t: string) => {
        const k = t as TabKey;
        setTab(k);
        syncUrl(period, from, to, venueId, partnerId, k);
    };

    const download = async () => {
        setExporting(true);
        setExportError(null);
        try {
            const res = await fetch(`${base}/export?${query(period, from, to, venueId, partnerId).toString()}`, { cache: 'no-store' });
            if (!res.ok) throw await apiErrorOf(res);
            const blob = await res.blob();
            const name = /filename="([^"]+)"/.exec(res.headers.get('content-disposition') ?? '')?.[1] ?? 'releve-commandes.xlsx';
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = name;
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
        } catch (err) {
            setExportError(errorMessage(err, 'Relevé momentanément indisponible.'));
        } finally {
            setExporting(false);
        }
    };

    const s = stats;
    const venues = audience === 'partner' ? s?.venues ?? [] : s?.filters?.find((p) => p.id === partnerId)?.venues ?? [];
    const title = audience === 'partner' ? 'Statistiques des commandes' : 'Statistiques des commandes';
    const description = audience === 'partner'
        ? 'Vos ventes, vos plats et vos heures chargées, en heure de Dakar.'
        : 'Toute la plateforme, par partenaire ou par établissement ; ceux qui posent problème en tête.';

    return (
        <div className="mx-auto flex max-w-5xl flex-col gap-5 pb-16">
            <PageHeader
                title={title}
                description={description}
                back={audience === 'partner' ? { href: '/partner/orders', label: 'Retour aux commandes' } : { href: '/admin/orders', label: 'Retour aux commandes' }}
                actions={(
                    <Button variant="secondary" size="sm" leftIcon={<Download size={16} />} onClick={() => void download()} isLoading={exporting} disabled={loading || !!error}>
                        Télécharger le relevé
                    </Button>
                )}
            />
            {exportError && <p role="alert" className="rounded-xl border border-danger-border bg-danger-soft px-3 py-2 text-sm text-danger-text">{exportError}</p>}

            {/* Période et périmètre */}
            <section aria-labelledby="stats-periode" className="flex flex-col gap-3">
                <h2 id="stats-periode" className="sr-only">Période</h2>
                <div className="-mx-4 overflow-x-auto px-4 no-scrollbar sm:mx-0 sm:px-0">
                    <div className="flex w-max gap-2" role="group" aria-label="Période">
                        {PERIOD_CHOICES.map((c) => (
                            <FilterChip key={c.key} pressed={period === c.key} onClick={() => choosePeriod(c.key)}>{c.label}</FilterChip>
                        ))}
                    </div>
                </div>
                {period === 'DATES' && (
                    <form noValidate onSubmit={submitDates} className="grid grid-cols-1 items-end gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
                        <TextInput id="stats-du" type="date" label="Du" value={from} onChange={(e) => setFrom(e.target.value)} required />
                        <TextInput id="stats-au" type="date" label="Au" value={to} onChange={(e) => setTo(e.target.value)} required
                            hint="Un an au plus" error={dateError ?? undefined} />
                        <Button type="submit" variant="primary" leftIcon={<CalendarRange size={16} />}>Afficher</Button>
                    </form>
                )}
                {(audience === 'admin' || venues.length > 1 || venueId) && (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {audience === 'admin' && (
                            <PartnerPicker selectedId={partnerId} selectedName={partnerId ? s?.scope.partner_name ?? null : null} onChoose={choosePartner} />
                        )}
                        {(audience === 'partner' || partnerId) && (
                            <Select id="stats-etablissement" label="Établissement" value={venueId} onChange={(e) => chooseVenue(e.target.value)}
                                options={[{ value: '', label: 'Tous les établissements' }, ...venues.map((v) => ({ value: v.id, label: v.name }))]} />
                        )}
                    </div>
                )}
                {s && !loading && (
                    <p className="text-sm text-muted-foreground" data-testid="stats-periode-texte">
                        {`Commandes reçues ${periodLabel(s.period)}${s.scope.venue_name ? ` · ${s.scope.venue_name}` : ''}${audience === 'admin' && s.scope.partner_name && !s.scope.venue_name ? ` · ${s.scope.partner_name}` : ''}.`}
                    </p>
                )}
            </section>

            {loading && <StatsSkeleton />}
            {error && !loading && (
                <ErrorState title="Statistiques indisponibles" description={error} onRetry={() => void load(period, from, to, venueId, partnerId)} />
            )}

            {s && !loading && !error && (
                <>
                    <section aria-labelledby="stats-chiffres">
                        <h2 id="stats-chiffres" className="sr-only">Chiffres clés</h2>
                        <div className="grid grid-cols-[repeat(auto-fit,minmax(9.5rem,1fr))] gap-2 xs:gap-3">
                            <KeyFigure testId="chiffre-ventes" label="Ventes en ligne" value={s.figures.online_net} format={formatFcfa} change={s.changes.online_net}
                                kind={s.period.kind} icon={<TrendingUp size={18} />}
                                note={salesNote(s, audience)} />
                            <KeyFigure testId="chiffre-commandes" label="Commandes" value={s.figures.orders} format={formatInteger} change={s.changes.orders}
                                kind={s.period.kind} icon={<ShoppingBag size={18} />}
                                note={`${formatInteger(s.figures.handed)} ${plural(s.figures.handed, 'remise', 'remises')} au client.`} />
                            <KeyFigure testId="chiffre-panier" label="Panier moyen" value={s.figures.basket} format={formatFcfa} change={s.changes.basket}
                                kind={s.period.kind} icon={<UtensilsCrossed size={18} />} />
                            <KeyFigure testId="chiffre-especes" label="Espèces à la remise" value={s.figures.cash} format={formatFcfa} change={s.changes.cash}
                                kind={s.period.kind} icon={<Wallet size={18} />} note="Hors Event Village." />
                        </div>
                    </section>

                    <Tabs tabs={tabs.map((t) => ({ id: t, label: TAB_LABELS[t], count: t === 'surveiller' ? s.watch?.flagged : undefined }))}
                        value={tab} onChange={chooseTab} ariaLabel="Statistiques" idPrefix="stats" />
                    <div role="tabpanel" id={tabPanelId('stats', tab)} aria-labelledby={tabId('stats', tab)} className="flex flex-col gap-4">
                        {s.figures.orders === 0 && s.figures.online_net === 0 && s.figures.cash === 0 && s.figures.refunded === 0 ? (
                            <EmptyState
                                icon={<ShoppingBag size={28} />}
                                title={audience === 'partner' ? 'Vos premières commandes apparaîtront ici' : 'Aucune commande sur cette période'}
                                description={s.period.kind === '30J' || s.period.kind === 'DATES'
                                    ? `Aucune commande reçue ${periodLabel(s.period)}. Dès la première, vos ventes, vos plats et vos heures chargées s’afficheront ici.`
                                    : `Aucune commande reçue ${periodLabel(s.period)}. Essayez une période plus longue.`}
                                actionLabel={s.period.kind === '30J' || s.period.kind === 'DATES' ? undefined : 'Voir les 30 derniers jours'}
                                onAction={s.period.kind === '30J' || s.period.kind === 'DATES' ? undefined : () => choosePeriod('30J')}
                            />
                        ) : (
                            <>
                                {tab === 'ensemble' && <Overview s={s} audience={audience} />}
                                {tab === 'surveiller' && s.watch && <Watch s={s} more={more} onMore={showMore} />}
                                {tab === 'plats' && <Dishes s={s} audience={audience} more={more} onMore={showMore} />}
                                {tab === 'heures' && <Hours s={s} audience={audience} />}
                                {tab === 'livreurs' && <Couriers s={s} audience={audience} more={more} onMore={showMore} />}
                            </>
                        )}
                    </div>
                </>
            )}
        </div>
    );
}

// ── Onglets ──────────────────────────────────────────────────────────────────────────────────────────────────────
function seriesPoints(s: OrderStats, metric: 'orders' | 'online_net'): BarPoint[] {
    return s.detail.series.map((p) => ({
        key: p.start,
        label: bucketLabel(p.start, s.detail.bucket),
        longLabel: bucketLongLabel(p.start, s.detail.bucket),
        value: metric === 'orders' ? p.orders : p.online_net,
        display: metric === 'orders' ? ordersText(p.orders) : formatFcfa(p.online_net),
    }));
}

function Overview({ s, audience }: { s: OrderStats; audience: StatsAudience }) {
    const [metric, setMetric] = useState<'orders' | 'online_net'>('orders');
    const d = s.detail;
    const o = d.outcomes;
    const busiest = d.series.reduce<typeof d.series[number] | null>((b, p) => (p.orders > (b?.orders ?? 0) ? p : b), null);
    const takeaway = busiest && busiest.orders > 0
        ? `${d.bucket === 'HEURE' ? 'Le plus de commandes' : audience === 'partner' ? 'Votre meilleur moment' : 'Le meilleur moment'} : ${bucketLongLabel(busiest.start, d.bucket)}, ${ordersText(busiest.orders)}.`
        : null;
    const advice = audience === 'partner' ? partnerAdvice(s, formatFcfa) : [];
    return (
        <>
            <Panel title={d.bucket === 'HEURE' ? 'Heure par heure' : d.bucket === 'JOUR' ? 'Jour par jour' : d.bucket === 'SEMAINE' ? 'Semaine par semaine' : 'Mois par mois'}
                icon={<TrendingUp size={18} />} testId="stats-courbe" takeaway={takeaway}
                aside={(
                    <div className="flex gap-2" role="group" aria-label="Afficher">
                        <FilterChip pressed={metric === 'orders'} onClick={() => setMetric('orders')}>Commandes</FilterChip>
                        <FilterChip pressed={metric === 'online_net'} onClick={() => setMetric('online_net')}>Ventes</FilterChip>
                    </div>
                )}>
                <ColumnChart key={metric} points={seriesPoints(s, metric)} title={metric === 'orders' ? 'Commandes reçues' : 'Ventes en ligne nettes'}
                    labelEvery={d.bucket === 'HEURE' ? 3 : undefined} labelPx={d.bucket === 'HEURE' ? 48 : 64} />
            </Panel>

            <AdviceList items={advice} />

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Panel title="Issue des commandes" icon={<AlertTriangle size={18} />} testId="stats-issues"
                    takeaway={`${o.handed_pct} % des commandes ont été remises au client.`}>
                    <dl className="grid grid-cols-2 gap-2">
                        <Rate label="Annulées" count={o.cancelled} pct={o.cancelled_pct} tone="warning" />
                        <Rate label="Refusées" count={o.refused} pct={o.refused_pct} tone="danger" />
                        <Rate label="Sans réponse" count={o.no_response} pct={o.no_response_pct} tone="danger" />
                        <Rate label="Client absent" count={o.absent} pct={o.absent_pct} tone="warning" />
                    </dl>
                    <dl>
                        <Row label="Annulées par le client" value={formatInteger(o.cancelled_client)} />
                        <Row label={audience === 'partner' ? 'Annulées par vous' : 'Annulées par l’établissement'} value={formatInteger(o.cancelled_partner)} />
                        <Row label="Annulées par Event Village" value={formatInteger(o.cancelled_ev)} />
                        <Row label="Encore en cours" value={formatInteger(o.ongoing)} />
                        <Row label="Signalées par un client" value={`${formatInteger(d.issues.orders)} · ${d.issues.orders_pct} %`} />
                    </dl>
                </Panel>

                <Panel title="Répartition" icon={<Store size={18} />} testId="stats-repartition"
                    takeaway={d.modes.delivery_pct >= d.modes.pickup_pct && d.modes.delivery_pct >= d.modes.onsite_pct
                        ? `${d.modes.delivery_pct} % de livraisons.` : d.modes.pickup_pct >= d.modes.onsite_pct
                            ? `${d.modes.pickup_pct} % de commandes à emporter.` : `${d.modes.onsite_pct} % de commandes sur place.`}>
                    <SplitBar caption="Livraison, à emporter, sur place" parts={[
                        { key: 'l', label: 'Livraison', count: d.modes.delivery, pct: d.modes.delivery_pct, display: formatInteger(d.modes.delivery) },
                        { key: 'r', label: 'À emporter', count: d.modes.pickup, pct: d.modes.pickup_pct, display: formatInteger(d.modes.pickup) },
                        { key: 's', label: 'Sur place', count: d.modes.onsite, pct: d.modes.onsite_pct, display: formatInteger(d.modes.onsite) },
                    ]} />
                    <SplitBar caption="Paiement en ligne ou en espèces" parts={[
                        { key: 'e', label: 'Payées en ligne', count: d.payments.online, pct: d.payments.online_pct, display: formatInteger(d.payments.online) },
                        { key: 'a', label: 'Acompte en ligne, reste en espèces', count: d.payments.deposit, pct: d.payments.deposit_pct, display: formatInteger(d.payments.deposit) },
                        { key: 'd', label: 'Payées en espèces à la remise', count: d.payments.handover, pct: d.payments.handover_pct, display: formatInteger(d.payments.handover) },
                    ]} />
                </Panel>

                <Panel title="Temps moyens" icon={<Clock size={18} />} testId="stats-temps">
                    <dl>
                        <Row label="Réponse à une commande" value={minutesText(d.times.response_minutes)} strong />
                        <Row label="Préparation" value={minutesText(d.times.prep_minutes)} />
                        <Row label="Livraison (départ → remise)" value={minutesText(d.times.delivery_minutes)} />
                        <Row label="Remises plus de 10 min après l’heure prévue" value={`${formatInteger(d.times.late)} · ${d.times.late_pct} %`} />
                    </dl>
                </Panel>

                <Panel title="Argent" icon={<Wallet size={18} />} testId="stats-argent">
                    <dl>
                        <Row label="Ventes en ligne" value={formatFcfa(s.figures.online_sales)} />
                        <Row label="Repris pour des remboursements" value={formatFcfa(s.figures.taken_back)} />
                        {(s.figures.taken_back_debt ?? 0) > 0 && (
                            <Row label={audience === 'partner' ? 'À reprendre sur vos prochaines ventes' : 'À reprendre sur les prochaines ventes des établissements'}
                                hint="Le solde ne suffisait pas au moment du remboursement" value={formatFcfa(s.figures.taken_back_debt ?? 0)} />
                        )}
                        <Row label="Ventes en ligne nettes" value={formatFcfa(s.figures.online_net)} strong />
                        <Row label="Espèces reçues à la remise" hint="Hors Event Village" value={formatFcfa(s.figures.cash)} />
                        <Row label="Remboursés aux clients" value={`${formatFcfa(s.figures.refunded)} · ${formatInteger(s.figures.refunds)}`} />
                        <Row label={audience === 'partner' ? 'dont repris sur vos ventes' : 'dont repris sur les établissements'} value={formatFcfa(s.figures.refunded_taken_back)} />
                        {(s.figures.refunded_debt ?? 0) > 0 && (
                            <Row label={audience === 'partner' ? 'dont à reprendre sur vos prochaines ventes' : 'dont à reprendre sur les prochaines ventes'} value={formatFcfa(s.figures.refunded_debt ?? 0)} />
                        )}
                        <Row label="dont pris en charge par Event Village" value={formatFcfa(s.figures.refunded_by_event_village)} />
                        {audience === 'admin' && s.orphans && s.orphans.payments > 0 && (
                            <Row label="Paiements remboursés sans commande" hint="Payés trop tard ou deux fois : rendus aux clients, jamais des ventes"
                                value={`${formatFcfa(s.orphans.refunded)} · ${formatInteger(s.orphans.payments)}`} />
                        )}
                    </dl>
                    <p className="text-sm text-muted-foreground">Les montants sont datés du jour où l’argent bouge ; les commandes, du jour où elles sont reçues.</p>
                </Panel>
            </div>
        </>
    );
}

/** « 5 plats sur 1 240 » et « Voir plus » (T2) ; au plus large, renvoie au relevé. */
function MoreLine({ shown, total, what, more, onMore }: { shown: number; total: number; what: string; more: boolean; onMore: () => void }) {
    if (shown >= total) return null;
    return (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
            <p className="text-sm tabular-nums text-muted-foreground">
                {more ? `${formatInteger(shown)} ${what} sur ${formatInteger(total)} : le relevé les donne toutes.` : `${formatInteger(shown)} ${what} sur ${formatInteger(total)}.`}
            </p>
            {!more && <Button variant="secondary" size="sm" onClick={onMore}>Voir plus</Button>}
        </div>
    );
}

/** Phrase sous les ventes en ligne : reprises passées et reprises à faire (T1b). */
function salesNote(s: OrderStats, audience: StatsAudience): string | undefined {
    const debt = s.figures.taken_back_debt ?? 0;
    if (s.figures.taken_back <= 0 && debt <= 0) return undefined;
    const parts: string[] = [];
    if (s.figures.taken_back > 0) parts.push(`${formatFcfa(s.figures.taken_back)} repris pour des remboursements`);
    if (debt > 0) parts.push(`${formatFcfa(debt)} à reprendre sur ${audience === 'partner' ? 'vos' : 'les'} prochaines ventes`);
    return `Après ${parts.join(' et ')}.`;
}

function Dishes({ s, audience, more, onMore }: { s: OrderStats; audience: StatsAudience; more: boolean; onMore: () => void }) {
    const p = s.detail.products;
    const withVenue = audience === 'admin' && !s.scope.venue_id;
    const top = p.top[0];
    return (
        <>
            <Panel title="Les plus vendus" icon={<UtensilsCrossed size={18} />} testId="stats-plats"
                takeaway={top ? `${audience === 'partner' ? 'Votre plat star' : 'Le plat le plus vendu'} : ${top.name}, ${formatInteger(top.quantity)} vendus.` : 'Aucun plat remis sur la période.'}
                aside={<span className="text-sm tabular-nums text-muted-foreground">{`${formatInteger(p.quantity)} ${plural(p.quantity, 'plat vendu', 'plats vendus')}`}</span>}>
                {p.top.length > 0 && (
                    <RankBars caption="Plats les plus vendus" items={p.top.map((x, i) => ({
                        key: `${i}-${x.name}`, label: x.name, sub: withVenue ? x.venue_name : null, pct: x.share_pct,
                        primary: `${formatInteger(x.quantity)} vendus`, secondary: formatFcfa(x.amount),
                    }))} />
                )}
                <MoreLine shown={p.top.length} total={p.sold} what={plural(p.sold, 'plat', 'plats')} more={more} onMore={onMore} />
            </Panel>
            {p.low.length > 0 && (
                <Panel title="Les moins vendus" icon={<ArrowDownRight size={18} />} testId="stats-plats-moins">
                    <RankBars caption="Plats les moins vendus" tone="muted" items={p.low.map((x, i) => ({
                        key: `${i}-${x.name}`, label: x.name, sub: withVenue ? x.venue_name : null, pct: x.share_pct,
                        primary: `${formatInteger(x.quantity)} ${plural(x.quantity, 'vendu', 'vendus')}`, secondary: formatFcfa(x.amount),
                    }))} />
                </Panel>
            )}
            {p.unsold > 0 && (
                <Panel title="Jamais commandés sur la période" icon={<Minus size={18} />} testId="stats-invendus"
                    takeaway={`${formatInteger(p.unsold)} ${plural(p.unsold, 'plat en vente n’a', 'plats en vente n’ont')} reçu aucune commande.`}>
                    <ul className="flex flex-wrap gap-2">
                        {p.unsold_names.map((name) => <li key={name} className="rounded-full border border-border bg-muted px-3 py-1.5 text-sm text-foreground">{name}</li>)}
                    </ul>
                    <MoreLine shown={p.unsold_names.length} total={p.unsold} what={plural(p.unsold, 'plat jamais commandé', 'plats jamais commandés')} more={more} onMore={onMore} />
                    {audience === 'partner' && <LinkButton href="/partner/products" variant="secondary" size="sm" className="self-start">Ouvrir le catalogue</LinkButton>}
                </Panel>
            )}
        </>
    );
}

function Hours({ s, audience }: { s: OrderStats; audience: StatsAudience }) {
    const d = s.detail;
    const hours: BarPoint[] = d.by_hour.map((n, h) => ({ key: String(h), label: hourLabel(h), longLabel: `de ${hourLabel(h)} à ${hourLabel((h + 1) % 24)}`, value: n, display: ordersText(n) }));
    const days: BarPoint[] = d.by_weekday.map((n, i) => ({ key: String(i), label: WEEKDAYS_SHORT[i], longLabel: WEEKDAYS[i], value: n, display: ordersText(n) }));
    return (
        <>
            <Panel title="Heures de pointe" icon={<Clock size={18} />} testId="stats-heures" takeaway={peakSentence(d, audience === 'partner')}>
                <HeatChart grid={d.heatmap} rows={WEEKDAYS_SHORT} title="Commandes reçues par jour et par heure"
                    describe={(r, h, v) => `${weekdayName(r + 1)} ${hourLabel(h)} : ${ordersText(v)}`} />
            </Panel>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Panel title="Par heure" icon={<Clock size={18} />} testId="stats-par-heure"
                    takeaway={d.peak.hour ? `Le plus chargé : vers ${hourLabel(d.peak.hour.hour)}.` : null}>
                    <ColumnChart points={hours} title="Commandes reçues par heure" labelEvery={3} labelPx={48} highlight={d.peak.hour?.hour} />
                </Panel>
                <Panel title="Par jour de la semaine" icon={<CalendarRange size={18} />} testId="stats-par-jour"
                    takeaway={d.peak.day ? `Le jour le plus chargé : le ${weekdayName(d.peak.day.weekday)}.` : null}>
                    <ColumnChart points={days} title="Commandes reçues par jour de la semaine" labelPx={36} highlight={d.peak.day ? d.peak.day.weekday - 1 : undefined} />
                </Panel>
            </div>
        </>
    );
}

function Couriers({ s, audience, more, onMore }: { s: OrderStats; audience: StatsAudience; more: boolean; onMore: () => void }) {
    const list = s.detail.couriers;
    const columns: DataColumn<StatsCourier>[] = [
        { key: 'name', header: 'Livreur', render: (c) => <span className="font-semibold text-foreground-strong">{c.name}</span>, hideOnCard: true },
        { key: 'deliveries', header: 'Livraisons', align: 'right', render: (c) => formatInteger(c.deliveries) },
        { key: 'late', header: 'En retard', align: 'right', render: (c) => `${formatInteger(c.late)} · ${c.late_pct} %` },
        { key: 'minutes', header: 'Temps moyen', align: 'right', render: (c) => minutesText(c.minutes) },
        { key: 'absents', header: 'Clients absents', align: 'right', render: (c) => formatInteger(c.absents) },
        { key: 'cash', header: 'Espèces encaissées', align: 'right', render: (c) => formatFcfa(c.cash) },
        { key: 'remitted', header: 'Remises', align: 'right', render: (c) => formatFcfa(c.remitted) },
        {
            key: 'to_remit', header: 'À remettre', align: 'right',
            render: (c) => <span className={cn('tabular-nums', c.to_remit > 0 ? 'font-semibold text-warning-text' : 'text-foreground')}>{formatFcfa(c.to_remit)}</span>,
        },
    ];
    const best = list[0];
    return (
        <Panel title="Résultats des livreurs" icon={<Bike size={18} />} testId="stats-livreurs"
            takeaway={best && best.deliveries > 0 ? `${best.name} a fait le plus de livraisons : ${formatInteger(best.deliveries)}.` : null}>
            <DataList items={list} columns={columns} getKey={(c) => `${c.name}-${c.deliveries}-${c.cash}`} caption="Résultats des livreurs sur la période"
                cardTitle={(c) => c.name} breakpoint="lg"
                empty={<EmptyState icon={<Bike size={28} />} title="Aucune livraison sur la période"
                    description={audience === 'partner' ? 'Les livraisons de vos livreurs apparaîtront ici.' : 'Les livraisons des livreurs apparaîtront ici.'}
                    actionLabel={audience === 'partner' ? 'Gérer mes livreurs' : undefined} actionHref={audience === 'partner' ? '/partner/orders/livreurs' : undefined} />} />
            <MoreLine shown={list.length} total={s.detail.couriers_total ?? list.length} what={plural(s.detail.couriers_total ?? list.length, 'livreur', 'livreurs')} more={more} onMore={onMore} />
            <p className="text-sm text-muted-foreground">En retard : remise plus de 10 minutes après l’heure prévue. Espèces : reste payé à la remise et encaissé par le livreur.</p>
        </Panel>
    );
}

function Watch({ s, more, onMore }: { s: OrderStats; more: boolean; onMore: () => void }) {
    const w = s.watch!;
    const columns: DataColumn<StatsWatchItem>[] = [
        {
            key: 'venue', header: 'Établissement', hideOnCard: true,
            render: (v) => (
                <span className="flex flex-col">
                    <span className="font-semibold text-foreground-strong">{v.venue_name}</span>
                    <span className="text-sm text-muted-foreground">{v.partner_name}</span>
                </span>
            ),
        },
        { key: 'orders', header: 'Commandes', align: 'right', render: (v) => formatInteger(v.orders) },
        { key: 'cancelled', header: 'Refus ou annulations', align: 'right', render: (v) => `${formatInteger(v.cancelled)} · ${v.cancelled_pct} %` },
        { key: 'no_response', header: 'Sans réponse', align: 'right', render: (v) => `${formatInteger(v.no_response)} · ${v.no_response_pct} %` },
        { key: 'absent', header: 'Clients absents', align: 'right', render: (v) => `${formatInteger(v.absent)} · ${v.absent_pct} %` },
        { key: 'issues', header: 'Signalements', align: 'right', render: (v) => `${formatInteger(v.issues)} · ${v.issues_pct} %` },
        {
            key: 'flags', header: 'À surveiller',
            render: (v) => (v.flags.length === 0 ? <span className="text-muted-foreground">Rien à signaler</span> : (
                <ul className="flex flex-col gap-1">
                    {v.flags.map((f) => (
                        <li key={f} className="flex items-start gap-1.5 text-sm font-semibold text-danger-text">
                            <AlertTriangle size={14} className="mt-0.5 flex-shrink-0" aria-hidden="true" />{WATCH_FLAG_LABELS[f]}
                        </li>
                    ))}
                </ul>
            )),
        },
    ];
    return (
        <Panel title="Établissements à surveiller" icon={<AlertTriangle size={18} />} testId="stats-surveiller"
            takeaway={w.flagged > 0
                ? `${formatInteger(w.flagged)} ${plural(w.flagged, 'établissement pose', 'établissements posent')} problème sur ${formatInteger(w.venues)}.`
                : `Aucun établissement ne pose problème (${formatInteger(w.venues)} ${plural(w.venues, 'a reçu', 'ont reçu')} des commandes).`}>
            <DataList items={w.items} columns={columns} getKey={(v) => v.venue_id} caption="Établissements, ceux qui posent problème en tête"
                cardTitle={(v) => `${v.venue_name} · ${v.partner_name}`} breakpoint="xl"
                empty={<EmptyState icon={<Store size={28} />} title="Aucune commande sur la période" description="Les établissements apparaîtront ici dès leurs premières commandes." />} />
            <MoreLine shown={w.items.length} total={w.venues} what={plural(w.venues, 'établissement', 'établissements')} more={more} onMore={onMore} />
            <p className="text-sm text-muted-foreground">
                {`Signalé à partir de ${w.min_orders} commandes : refus ou annulations par l’établissement ${w.thresholds.cancelled_pct} % et plus, sans réponse ${w.thresholds.no_response_pct} % et plus, clients absents ${w.thresholds.absent_pct} % et plus, signalements ${w.thresholds.issues_pct} % et plus.`}
            </p>
        </Panel>
    );
}

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Building2, Calendar, CalendarClock, Plus, Utensils, Wallet, type LucideIcon } from 'lucide-react';
import { LinkButton } from '@/components/ui/LinkButton';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatDate, formatFcfa, formatInteger } from '@/lib/format';
import { useFeatureFlags } from '@/lib/features/client';
import { spaceHome, spaceLabel, writeActiveSpace, type PartnerSpace } from '@/lib/partner/activity-spaces';

/**
 * Lot 13e (A.4) — « Toutes mes activités » du tableau de bord : une carte par activité (ventes du mois, nombre de
 * ventes), le solde disponible et la prochaine échéance de l'offre, communs à la fiche. Lu par GET /api/partner/overview
 * (montants calculés par la base). « Ouvrir » choisit l'activité (gardée sur l'appareil) et ouvre sa page.
 */
interface Overview {
    activities: string[];
    spaces: Array<{ key: PartnerSpace; sales: number; count: number; items: number }>;
    balance: { withdrawable: number; pending: number } | null;
    subscription: { label: string; coveredUntil: string | null; tone: string } | null;
}

const ICONS: Record<PartnerSpace, LucideIcon> = { EVENEMENTS: Calendar, SALLES: Building2, RESTAURANT: Utensils };

export function ActivitiesOverview() {
    const flags = useFeatureFlags();
    const [data, setData] = useState<Overview | null>(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        let alive = true;
        fetch('/api/partner/overview', { cache: 'no-store' })
            .then(async (res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const body = (await res.json()) as Overview;
                if (alive) setData(body);
            })
            .catch((err: unknown) => {
                console.error('[toutes mes activités] lecture impossible :', err instanceof Error ? err.message : String(err));
                if (alive) setFailed(true);
            });
        return () => { alive = false; };
    }, []);

    if (failed) return null;
    const open = { tables: flags?.tables === true, orders: flags?.orders === true };

    return (
        <section id="activites" aria-labelledby="activites-titre" className="scroll-mt-20 space-y-3">
            <div className="flex flex-wrap items-end justify-between gap-2">
                <h2 id="activites-titre" className="text-lg font-bold text-foreground-strong">Toutes mes activités</h2>
                <LinkButton href="/partner/profile#activites" variant="ghost" size="sm" leftIcon={<Plus size={16} />}>
                    Ajouter une activité
                </LinkButton>
            </div>
            {!data ? (
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    <Skeleton className="h-32 rounded-xl" />
                    <Skeleton className="h-32 rounded-xl" />
                </div>
            ) : (
                <>
                    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {data.spaces.map((s) => {
                            const Icon = ICONS[s.key];
                            return (
                                <li key={s.key}>
                                    <Link
                                        href={spaceHome(s.key, open)}
                                        onClick={() => writeActiveSpace(s.key)}
                                        className="group flex h-full flex-col gap-3 rounded-xl border border-border bg-card p-4 shadow-sm transition-shadow duration-fast ease-standard hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    >
                                        <span className="flex items-center gap-3">
                                            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-text" aria-hidden="true">
                                                <Icon size={20} />
                                            </span>
                                            <span className="min-w-0 flex-1 text-base font-bold text-foreground-strong">{spaceLabel(s.key, data.activities)}</span>
                                            <ArrowRight size={18} aria-hidden="true" className="flex-shrink-0 text-muted-foreground transition-transform duration-fast ease-standard group-hover:translate-x-0.5" />
                                        </span>
                                        <span className="space-y-0.5">
                                            <span className="block text-sm text-muted-foreground">Ventes du mois</span>
                                            <span className="block text-xl font-bold tabular-nums text-foreground-strong">{formatFcfa(s.sales)}</span>
                                            <span className="block text-sm tabular-nums text-muted-foreground">{`${formatInteger(s.count)} ${s.count > 1 ? 'ventes' : 'vente'}`}</span>
                                        </span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                    <div className="grid gap-3 sm:grid-cols-2">
                        <Link
                            href="/partner/finance"
                            className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                            <Wallet size={20} aria-hidden="true" className="flex-shrink-0 text-primary-text" />
                            <span className="min-w-0">
                                <span className="block text-sm text-muted-foreground">Solde disponible, commun à toutes vos activités</span>
                                <span className="block text-base font-bold tabular-nums text-foreground-strong">
                                    {data.balance ? formatFcfa(data.balance.withdrawable) : 'Après la validation de votre fiche'}
                                </span>
                            </span>
                        </Link>
                        <Link
                            href="/partner/subscription"
                            className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                            <CalendarClock size={20} aria-hidden="true" className="flex-shrink-0 text-primary-text" />
                            <span className="min-w-0">
                                <span className="block text-sm text-muted-foreground">Prochaine échéance</span>
                                <span className="block text-base font-bold text-foreground-strong">
                                    {data.subscription?.coveredUntil
                                        ? <>{`${data.subscription.label} jusqu’au `}<time dateTime={data.subscription.coveredUntil} className="tabular-nums">{formatDate(data.subscription.coveredUntil)}</time></>
                                        : data.subscription?.label ?? 'Aucune échéance'}
                                </span>
                            </span>
                        </Link>
                    </div>
                </>
            )}
        </section>
    );
}

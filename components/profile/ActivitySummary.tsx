'use client';

/**
 * Lot « Ajustements du cahier des charges » (décision de Fallou du 05/12, point 5, § 157) — synthèse du client, lisible en
 * un coup d'œil : dépenses du mois et de l'année, sorties de l'année, commissions gagnées et disponibles. Chiffres lus en
 * une fois (GET /api/account/activity, une requête agrégée en base) ; rien n'est calculé ici. Lecture impossible : la
 * carte ne s'affiche pas (« rien plutôt que faux »). Commissions montrées seulement si le compte en a déjà gagné.
 */
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/components/ui/cn';
import { formatFcfa, formatInteger } from '@/lib/format';

interface Activity {
    spentMonth: number;
    spentYear: number;
    outingsYear: number;
    commissionsEarned: number;
    commissionsAvailable: number;
    year: number;
}

function Figure({ label, value, hint, className }: { label: string; value: string; hint?: string; className?: string }) {
    return (
        <div className={cn('min-w-0 rounded-xl bg-muted px-3 py-2.5', className)}>
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="text-lg font-bold tabular-nums text-foreground-strong">{value}</dd>
            {hint && <dd className="text-sm text-muted-foreground">{hint}</dd>}
        </div>
    );
}

export function ActivitySummary() {
    const [activity, setActivity] = useState<Activity | null>(null);
    const [state, setState] = useState<'loading' | 'ready' | 'none'>('loading');

    useEffect(() => {
        let alive = true;
        (async () => {
            try {
                const res = await fetch('/api/account/activity', { cache: 'no-store' });
                const body = res.ok ? ((await res.json()) as { activity?: Activity }) : null;
                if (!alive) return;
                if (body?.activity) {
                    setActivity(body.activity);
                    setState('ready');
                } else {
                    setState('none');
                }
            } catch {
                if (alive) setState('none');
            }
        })();
        return () => { alive = false; };
    }, []);

    if (state === 'none') return null;
    if (state === 'loading' || !activity) {
        // Hauteur de la carte chargée (téléphone et ordinateur) : le formulaire du profil, dessous, ne descend pas sous la barre
        return <div className="h-[242px] animate-pulse rounded-2xl border border-border bg-card shadow-sm" role="status" aria-label="Chargement de votre synthèse" />;
    }

    const outings = activity.outingsYear;
    const hasCommissions = activity.commissionsEarned > 0 || activity.commissionsAvailable > 0;
    return (
        <section aria-labelledby="profil-synthese" className="space-y-3 rounded-2xl border border-border bg-card p-5 shadow-sm">
            <h2 id="profil-synthese" className="text-base font-semibold text-foreground-strong">{`Votre année ${activity.year}`}</h2>
            <dl className="grid grid-cols-2 gap-2">
                <Figure label="Ce mois-ci" value={formatFcfa(activity.spentMonth)} hint="dépensés" />
                <Figure label="Cette année" value={formatFcfa(activity.spentYear)} hint="dépensés" />
                <Figure className="col-span-2" label="Sorties cette année"
                    value={outings === 0 ? 'Pas encore de sortie' : `${formatInteger(outings)} sortie${outings > 1 ? 's' : ''}`}
                    hint={outings === 0 ? 'Votre premier événement vous attend.' : undefined} />
                {hasCommissions && (
                    <>
                        <Figure label="Commissions gagnées" value={formatFcfa(activity.commissionsEarned)} />
                        <Figure label="Solde disponible" value={formatFcfa(activity.commissionsAvailable)} />
                    </>
                )}
            </dl>
            {hasCommissions && (
                <Link href="/wallet" className="inline-flex min-h-11 items-center text-sm font-semibold text-primary-text underline-offset-4 hover:underline">
                    Voir mon portefeuille
                </Link>
            )}
        </section>
    );
}

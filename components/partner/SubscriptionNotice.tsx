'use client';

/**
 * Lot 13a-1 — bandeau doux du tableau de bord : offre ou essai qui se termine dans 7 jours ou moins, ou offre arrivée à son
 * terme. Tout vient de GET /api/partner/subscription (jours restants calculés au serveur). Le bouton de renouvellement est
 * dans le message ; jamais de ton menaçant : les ventes en cours continuent. Rien n'est affiché si la lecture échoue
 * (l'écran « Mon abonnement » reste la source complète).
 */
import React, { useEffect, useState } from 'react';
import { CalendarClock } from 'lucide-react';
import { LinkButton } from '@/components/ui/LinkButton';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { formatDate, formatInteger } from '@/lib/format';

interface NoticeState {
    blocked: boolean;
    daysLeft: number | null;
    coveredUntil: string | null;
    trialActive: boolean;
    current: { planName: string } | null;
}

export function SubscriptionNotice() {
    const [state, setState] = useState<NoticeState | null>(null);

    useEffect(() => {
        let alive = true;
        fetch('/api/partner/subscription', { cache: 'no-store' })
            .then(async (res) => {
                if (!res.ok) {
                    console.error('[SubscriptionNotice] lecture refusée, HTTP', res.status);
                    return;
                }
                const body = (await res.json()) as { state?: NoticeState };
                if (alive && body.state) setState(body.state);
            })
            .catch((err: unknown) => {
                console.error('[SubscriptionNotice] abonnement illisible :', err instanceof Error ? err.message : String(err));
            });
        return () => { alive = false; };
    }, []);

    if (!state) return null;
    if (state.blocked) {
        return (
            <StatusBanner tone="warning" title="Votre offre est arrivée à son terme" icon={<CalendarClock size={20} />}>
                <p>Vos ventes en cours, vos réservations et vos retraits continuent normalement. Pour mettre de nouveau en ligne vos événements et vos produits, renouvelez votre offre.</p>
                <div className="mt-3"><LinkButton href="/partner/subscription" variant="primary" size="sm">Renouveler mon offre</LinkButton></div>
            </StatusBanner>
        );
    }
    if (state.daysLeft === null || state.daysLeft > 7 || !state.coveredUntil) return null;
    const what = state.current ? `Votre offre ${state.current.planName}` : 'Votre essai gratuit';
    return (
        <StatusBanner tone="info" title={`${what} se termine bientôt`} icon={<CalendarClock size={20} />}>
            <p className="tabular-nums">
                Encore {formatInteger(state.daysLeft)} jour{state.daysLeft > 1 ? 's' : ''}, jusqu’au <time dateTime={state.coveredUntil}>{formatDate(state.coveredUntil)}</time>.
                Renouvelez dès maintenant pour continuer sans interruption.
            </p>
            <div className="mt-3"><LinkButton href="/partner/subscription" variant="primary" size="sm">{state.current ? 'Renouveler mon offre' : 'Choisir mon offre'}</LinkButton></div>
        </StatusBanner>
    );
}

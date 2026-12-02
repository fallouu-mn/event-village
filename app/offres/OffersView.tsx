'use client';

/**
 * Lot 13a-1 — cartes des offres de la page publique, avec la bascule mois / trimestre. Sur téléphone, défilement
 * horizontal avec arrêt sur chaque carte (la page elle-même ne défile jamais à l'horizontale) ; à partir de 768 px, trois
 * colonnes. Les prix et l'économie arrivent tout prêts du serveur.
 */
import React, { useState } from 'react';
import { LinkButton } from '@/components/ui/LinkButton';
import { PlanCard, PlanPeriodToggle, type PlanPeriod } from '@/components/subscriptions/PlanCard';
import type { PublicPlan } from '@/lib/subscriptions/subscription-view';

export function OffersView({ plans }: { plans: PublicPlan[] }) {
    const [period, setPeriod] = useState<PlanPeriod>('MONTHLY');
    return (
        <section aria-labelledby="offres-liste" className="space-y-6">
            <h2 id="offres-liste" className="sr-only">Les offres</h2>
            <div className="flex justify-center">
                <PlanPeriodToggle value={period} onChange={setPeriod} />
            </div>
            <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 motion-safe:scroll-smooth md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
                {plans.map((plan) => (
                    <li key={plan.id} className="w-[85%] flex-shrink-0 snap-center md:w-auto">
                        <PlanCard plan={plan} period={period} headingLevel="h3">
                            <LinkButton href="/partner/register" variant={plan.recommended ? 'primary' : 'secondary'} fullWidth>
                                Commencer l’essai gratuit
                            </LinkButton>
                        </PlanCard>
                    </li>
                ))}
            </ul>
        </section>
    );
}

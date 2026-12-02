/**
 * Lot 13a-1 — carte d'une offre (page publique /offres et « Mon abonnement »).
 * Présentation seule : prix, économie du trimestre et limites arrivent tout prêts du serveur (lib/subscriptions/
 * subscription-view.ts) ; rien n'est calculé ici. L'offre conseillée est mise en valeur par un liseré de la marque et une
 * pastille (jamais par la couleur seule). Les actions (boutons) sont passées par la page.
 */
import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/components/ui/cn';
import { formatFcfa } from '@/lib/format';

export type PlanPeriod = 'MONTHLY' | 'QUARTERLY';

export interface PlanCardData {
    id: string;
    name: string;
    description: string | null;
    priceMonthly: number;
    priceQuarterly: number | null;
    quarterlySaving: number;
    benefits: string[];
    limits: string[];
    recommended: boolean;
}

interface PlanCardProps {
    plan: PlanCardData;
    period: PlanPeriod;
    /** Pastille en plus (« Votre offre »). */
    tag?: string | null;
    /** Mise en avant de la carte (offre en cours). */
    current?: boolean;
    children?: React.ReactNode;
    headingLevel?: 'h2' | 'h3';
}

export function PlanCard({ plan, period, tag, current = false, children, headingLevel = 'h3' }: PlanCardProps) {
    const quarterly = period === 'QUARTERLY' && plan.priceQuarterly !== null;
    const price = quarterly ? plan.priceQuarterly! : plan.priceMonthly;
    const Heading = headingLevel;
    const highlighted = plan.recommended || current;
    return (
        <article
            aria-labelledby={`offre-${plan.id}`}
            className={cn(
                'relative flex h-full flex-col gap-5 rounded-2xl border bg-card p-6 shadow-sm transition-shadow duration-200',
                highlighted ? 'border-2 border-primary-text shadow-md' : 'border-border',
            )}
        >
            <div className="flex flex-wrap items-center gap-2">
                <Heading id={`offre-${plan.id}`} className="text-xl font-bold text-foreground-strong">{plan.name}</Heading>
                {plan.recommended && (
                    <Badge variant="brand" size="sm" icon={<Sparkles size={12} aria-hidden="true" />}>Conseillée</Badge>
                )}
                {tag && <Badge variant="success" size="sm">{tag}</Badge>}
            </div>
            {plan.description && <p className="text-sm leading-relaxed text-muted-foreground">{plan.description}</p>}
            <div>
                <p className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-4xl font-extrabold tracking-tight tabular-nums text-foreground-strong">{formatFcfa(price)}</span>
                    <span className="text-sm text-muted-foreground">{quarterly ? 'pour 3 mois' : 'par mois'}</span>
                </p>
                {quarterly && plan.quarterlySaving > 0 ? (
                    <p className="mt-1 text-sm font-medium tabular-nums text-success-text">Vous économisez {formatFcfa(plan.quarterlySaving)}</p>
                ) : period === 'QUARTERLY' && plan.priceQuarterly === null ? (
                    <p className="mt-1 text-sm text-muted-foreground">Au mois seulement</p>
                ) : (
                    <p className="mt-1 text-sm text-muted-foreground">Sans engagement</p>
                )}
            </div>
            <ul className="space-y-2.5" aria-label={`Ce que comprend l’offre ${plan.name}`}>
                {[...plan.limits, ...plan.benefits].map((item, i) => (
                    <li key={`${i}-${item}`} className="flex items-start gap-2.5 text-sm text-foreground">
                        <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-success-soft text-success-text" aria-hidden="true">
                            <Check size={13} strokeWidth={3} />
                        </span>
                        <span>{item}</span>
                    </li>
                ))}
            </ul>
            {children && <div className="mt-auto flex flex-col gap-2 pt-2">{children}</div>}
        </article>
    );
}

/** Choix de la durée affichée : au mois ou au trimestre (boutons à bascule, 44 px). */
export function PlanPeriodToggle({ value, onChange }: { value: PlanPeriod; onChange: (p: PlanPeriod) => void }) {
    const options: Array<{ key: PlanPeriod; label: string }> = [
        { key: 'MONTHLY', label: 'Au mois' },
        { key: 'QUARTERLY', label: 'Au trimestre' },
    ];
    return (
        <div role="group" aria-label="Durée affichée" className="inline-flex rounded-full border border-border bg-muted p-1">
            {options.map((o) => (
                <button
                    key={o.key}
                    type="button"
                    aria-pressed={value === o.key}
                    onClick={() => onChange(o.key)}
                    className={cn(
                        'min-h-11 cursor-pointer rounded-full px-5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        value === o.key ? 'bg-card text-foreground-strong shadow-sm' : 'text-muted-foreground hover:text-foreground-strong',
                    )}
                >
                    {o.label}
                </button>
            ))}
        </div>
    );
}

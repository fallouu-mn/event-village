'use client';

/**
 * Lot 13a-1 — bandeau doux du tableau de bord : offre ou essai qui se termine dans 7 jours ou moins, ou offre arrivée à son
 * terme. Tout vient de GET /api/partner/subscription (jours restants calculés au serveur). Le bouton de renouvellement est
 * dans le message ; jamais de ton menaçant : les ventes en cours continuent. Rien n'est affiché si la lecture échoue
 * (l'écran « Mon abonnement » reste la source complète).
 * Ajustements du cahier (05/12) : abonnement facultatif (réglage du super-administrateur, coupé par défaut). Alors, rien
 * n'est bloqué : le bandeau parle des avantages de l'offre conseillée (lus dans l'offre elle-même), jamais d'une fin de
 * publication ; il s'affiche dans les 7 derniers jours de l'essai ou de l'offre, et après l'essai tant qu'aucune offre n'est prise.
 */
import React, { useEffect, useState } from 'react';
import { CalendarClock, Sparkles } from 'lucide-react';
import { LinkButton } from '@/components/ui/LinkButton';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { formatDate, formatInteger } from '@/lib/format';

interface NoticeState {
    blocked: boolean;
    /** Abonnement obligatoire (réglage du super-administrateur) ; faux = rien n'est bloqué. */
    required?: boolean;
    code?: string;
    daysLeft: number | null;
    coveredUntil: string | null;
    trialActive: boolean;
    current: { planName: string } | null;
}

interface NoticeOffer { name: string; recommended: boolean; benefits: string[] }

/** Deux avantages de l'offre conseillée (sinon de la première), tels que le super-administrateur les a écrits. */
function highlight(offers: NoticeOffer[]): { name: string; benefits: string[] } | null {
    const offer = offers.find((o) => o.recommended) ?? offers[0];
    if (!offer) return null;
    return { name: offer.name, benefits: offer.benefits.filter((b) => b.trim() !== '').slice(0, 2) };
}

export function SubscriptionNotice() {
    const [state, setState] = useState<NoticeState | null>(null);
    const [offers, setOffers] = useState<NoticeOffer[]>([]);

    useEffect(() => {
        let alive = true;
        fetch('/api/partner/subscription', { cache: 'no-store' })
            .then(async (res) => {
                if (!res.ok) {
                    console.error('[SubscriptionNotice] lecture refusée, HTTP', res.status);
                    return;
                }
                const body = (await res.json()) as { state?: NoticeState; offers?: NoticeOffer[] };
                if (alive && body.state) setState(body.state);
                if (alive && Array.isArray(body.offers)) setOffers(body.offers);
            })
            .catch((err: unknown) => {
                console.error('[SubscriptionNotice] abonnement illisible :', err instanceof Error ? err.message : String(err));
            });
        return () => { alive = false; };
    }, []);

    if (!state) return null;
    if (state.required === false) return <FreeNotice state={state} offer={highlight(offers)} />;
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

/** Abonnement facultatif : invitation douce, les avantages de l'offre et rien d'autre. */
function FreeNotice({ state, offer }: { state: NoticeState; offer: { name: string; benefits: string[] } | null }) {
    const ending = state.daysLeft !== null && state.daysLeft <= 7 && state.coveredUntil !== null;
    const withoutOffer = state.code === 'EXPIRE' && !state.current;
    if (!ending && !withoutOffer) return null;
    const title = state.current
        ? `Votre offre ${state.current.planName} se termine bientôt`
        : withoutOffer ? 'Profitez d’une offre Event Village' : 'Votre essai gratuit se termine bientôt';
    return (
        <StatusBanner tone="info" title={title} icon={<Sparkles size={20} />}>
            <p className="tabular-nums">
                {ending && state.coveredUntil ? (
                    <>Encore {formatInteger(state.daysLeft ?? 0)} jour{(state.daysLeft ?? 0) > 1 ? 's' : ''}, jusqu’au <time dateTime={state.coveredUntil}>{formatDate(state.coveredUntil)}</time>. </>
                ) : null}
                Tout continue comme aujourd’hui : vous publiez vos événements et vos produits librement.
            </p>
            {offer && offer.benefits.length > 0 && (
                <p className="mt-2">Avec l’offre {offer.name} : {offer.benefits.join(' · ')}.</p>
            )}
            <div className="mt-3"><LinkButton href="/partner/subscription#offres" variant="secondary" size="sm">Découvrir les offres</LinkButton></div>
        </StatusBanner>
    );
}

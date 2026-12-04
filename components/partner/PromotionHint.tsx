'use client';

import React, { useEffect, useState } from 'react';
import { Megaphone } from 'lucide-react';
import { LinkButton } from '@/components/ui/LinkButton';
import { formatFcfa } from '@/lib/format';
import { lowestPlanPrice, type PromotionPartnerBody } from '@/lib/promotions/mise-en-avant-view';
import { fetchJson } from './fetch-json';

/**
 * Complément 2 du lot 13b : carte discrète « Faites-la connaître » à la dernière étape (« Vérifier ») de la création ou de
 * la modification d'un événement. Facultative : elle ne bloque rien, ne s'affiche qu'avec au moins un forfait proposé
 * (prix le plus bas réglé par le super-admin, lu sur /api/partner/promotions) et disparaît sans bruit en cas d'échec.
 * Aucun prix n'est inventé : sans réponse, aucune carte.
 */
export function PromotionHint({ eventId }: { eventId: string | null }) {
    const [price, setPrice] = useState<number | null>(null);

    useEffect(() => {
        let alive = true;
        fetchJson<PromotionPartnerBody>('/api/partner/promotions')
            .then((body) => { if (alive) setPrice(lowestPlanPrice(body.plans)); })
            .catch(() => { /* carte facultative : rien à afficher */ });
        return () => { alive = false; };
    }, []);

    if (price === null) return null;
    return (
        <aside aria-label="Mise en avant" className="mt-4 flex flex-col gap-3 rounded-2xl border border-dashed border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-foreground-strong">
                    <Megaphone size={18} aria-hidden="true" />
                </span>
                <p className="text-sm text-muted-foreground">
                    <span className="block font-semibold text-foreground-strong">Faites-la connaître</span>
                    Mise en avant dès <span className="whitespace-nowrap font-semibold tabular-nums text-foreground-strong">{formatFcfa(price)}</span>
                    {' '}: votre sortie en tête de l’accueil pendant quelques jours. Facultatif.
                </p>
            </div>
            <LinkButton href={eventId ? `/partner/mise-en-avant/${eventId}` : '/partner/mise-en-avant'} variant="secondary" size="sm" className="shrink-0">
                Voir les formules
            </LinkButton>
        </aside>
    );
}

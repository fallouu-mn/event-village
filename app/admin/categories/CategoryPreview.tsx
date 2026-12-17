'use client';

import React from 'react';
import { categoryIcon } from '@/components/events/category-icons';
import { cn } from '@/components/ui/cn';
import { FALLBACK_COLOR, isCategoryColor } from '@/lib/events/event-categories';
import { countText } from '@/lib/events/home-categories';
import { POSTER_FADE_ATTR } from '@/lib/ui/poster-fade';

/** Ce que montre un rond. */
export interface RondLook {
    shortName: string;
    photo: string | null;
    icon: string;
    color: string;
}

/** Le rond de l'accueil, à l'identique (balisage et classes d'app/_accueil/CategoryRow.tsx) : photo sous le voile avec son icône, sinon icône sur couleur. */
export function Rond({ look }: { look: RondLook }) {
    const Icon = categoryIcon(look.icon);
    return (
        <span className="ev-rond block flex-shrink-0" data-ton={isCategoryColor(look.color) ? look.color : FALLBACK_COLOR} aria-hidden="true">
            <span className="ev-rond-fond">
                <Icon key={look.icon} size={28} strokeWidth={1.75} className="ev-rond-icone" />
                {look.photo && (
                    <React.Fragment key={look.photo}>
                        {/* eslint-disable-next-line @next/next/no-img-element -- photo de 40 Ko au plus, parfois pas encore enregistrée (data:) */}
                        <img src={look.photo} alt="" className="ev-rond-photo" {...{ [POSTER_FADE_ATTR]: '' }} />
                        <span className="ev-rond-voile"><Icon key={look.icon} size={16} strokeWidth={2.2} /></span>
                    </React.Fragment>
                )}
            </span>
        </span>
    );
}

function RondAvecTexte({ look, total, className }: { look: RondLook; total: number; className?: string }) {
    return (
        <span className={cn('ev-rond-lien', className)}>
            <Rond look={look} />
            <span className="ev-rond-texte">
                <small className="ev-rond-nom">{look.shortName || 'Nom court'}</small>
                <small className="ev-rond-nombre">{countText(total)}</small>
            </span>
        </span>
    );
}

export interface Neighbour { look: RondLook; total: number }

/**
 * Aperçu en direct, en clair et en sombre à la fois : la catégorie entre ses vraies voisines de l'accueil (sur téléphone, seule).
 * Une seule image pour un lecteur d'écran : tout ce qu'elle montre est dit par les champs.
 */
export function CategoryPreview({ look, total, before, after }: { look: RondLook; total: number; before: Neighbour | null; after: Neighbour | null }) {
    return (
        <div role="img" aria-label="Aperçu du rond sur l’accueil, en clair et en sombre" className="grid grid-cols-2 gap-3 lg:grid-cols-1">
            {(['clair', 'sombre'] as const).map((theme) => (
                <div key={theme} className={cn('flex flex-col gap-3 overflow-hidden rounded-xl border border-border px-2 pb-4 pt-3 sm:px-4', `ev-cat-${theme}`)}>
                    <small className="ev-rond-nombre px-1">{theme === 'clair' ? 'En clair' : 'En sombre'}</small>
                    <div className="ev-cat-voisins">
                        {before && <RondAvecTexte look={before.look} total={before.total} className="ev-cat-voisine" />}
                        <div className="ev-cat-vivant"><RondAvecTexte look={look} total={total} /></div>
                        {after && <RondAvecTexte look={after.look} total={after.total} className="ev-cat-voisine" />}
                    </div>
                </div>
            ))}
        </div>
    );
}

import React from 'react';
import Link from 'next/link';
import { CardImage } from '@/components/ui/CardImage';
import { cn } from '@/components/ui/cn';
import { formatFcfa } from '@/lib/format';
import { dishVisualSrc } from '@/lib/orders/dish-visual';
import { fewPortionsText, type DailyDish } from '@/lib/orders/daily-dishes';
import { foldText } from '@/lib/text/fold';
import { DishesCityFirst } from './DishesCityFirst';

/**
 * Lot 12e-2 — rangée « Plats du jour » (accueil, liste des restaurants filtrée « Plats du jour »). Composant serveur, aucun
 * JavaScript sauf l'îlot qui fait passer devant les plats de la ville du client (ordre CSS, rien d'autre ne bouge).
 * Défile au doigt sur téléphone (scroll-snap, comme les autres rangées), grille dès 640 px. Photo du plat au format
 * réservé (aspect 4/3), chargée en différé (jamais prioritaire : la rangée est sous le premier écran) ; sans photo, le
 * visuel dessiné du plat. « Aujourd'hui » discret sur la photo ; portions restantes seulement quand il en reste peu.
 * Prix et portions : ceux de la base, rien d'inventé.
 */

export const DISH_ROW = '-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto overscroll-x-contain px-4 pb-2 no-scrollbar sm:mx-0 sm:grid sm:snap-none sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4';
const DISH_SIZES = '(max-width: 640px) 62vw, (max-width: 1024px) 33vw, 300px';

// Carte en `relative` (run 1088) : le texte réservé aux lecteurs d'écran (sr-only, position absolue) reste dans la rangée
// qui défile ; sans elle, celui de la dernière carte élargissait la page au téléphone (document de 410 px à 320 px).
export function DailyDishCard({ dish }: { dish: DailyDish & { href: string } }) {
    const few = fewPortionsText(dish.portionsLeft);
    return (
        <Link
            href={dish.href}
            prefetch={false}
            className="ev-press group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-fast hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
            <span className="relative block aspect-[4/3] w-full flex-shrink-0 overflow-hidden bg-muted">
                {dish.image ? (
                    <CardImage as="span" src={dish.image} alt="" sizes={DISH_SIZES} aspectClass="" className="absolute inset-0" imgClassName="transition-transform duration-slow ease-out group-hover:scale-[1.03]" />
                ) : (
                    <span className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary-soft to-muted" aria-hidden="true">
                        {/* eslint-disable-next-line @next/next/no-img-element -- dessin local (SVG) du plat, aucune optimisation utile */}
                        <img src={dishVisualSrc(dish.visual)} alt="" width={160} height={120} loading="lazy" decoding="async" className="h-3/4 w-3/4 object-contain" />
                    </span>
                )}
                <small className="absolute left-2 top-2 rounded-full bg-card/90 px-2.5 py-0.5 text-caption font-semibold text-foreground-strong shadow-sm" aria-hidden="true">
                    Aujourd’hui
                </small>
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-1 p-3 sm:p-4">
                <span className="sr-only">Plat du jour : </span>
                <span className="text-base font-bold leading-snug text-foreground-strong">{dish.name}</span>
                <span className="text-sm text-muted-foreground">
                    {dish.venue.name}
                    {dish.venue.city ? `, ${dish.venue.city}` : ''}
                </span>
                <span className="mt-auto flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 pt-1.5">
                    <span className="text-base font-bold tabular-nums text-foreground-strong">{formatFcfa(dish.price)}</span>
                    {few && <span className="text-sm font-medium text-warning-text">{few}</span>}
                </span>
            </span>
        </Link>
    );
}

export function DailyDishRow({ dishes, id, className }: { dishes: Array<DailyDish & { href: string }>; id: string; className?: string }) {
    return (
        <>
            <ul id={id} data-ev-dishes="" className={cn(DISH_ROW, 'ev-stagger', className)}>
                {dishes.map((d) => (
                    <li key={d.id} data-ev-city={d.venue.city ? foldText(d.venue.city) : undefined} className="w-[62%] flex-none snap-start sm:w-auto">
                        <DailyDishCard dish={d} />
                    </li>
                ))}
            </ul>
            <DishesCityFirst listId={id} />
        </>
    );
}

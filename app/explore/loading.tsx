import { Skeleton, EventCardSkeleton } from '@/components/ui/Skeleton';

/**
 * Lot design 2a : la forme du contenu réel. Design 2c (D18, après D4 de la 2b) : champ de recherche de 48 px aux coins
 * arrondis et bouton « Filtres » sur la même ligne, une seule rangée de puces de 44 px, grille 2 colonnes sur téléphone.
 */
export default function Loading() {
  return (
    <div role="status" aria-busy="true" className="space-y-6 pb-24 ev-fade-in lg:pb-12">
      <div className="space-y-3">
        <div className="flex items-start gap-2">
          <Skeleton className="h-12 min-w-0 flex-1 rounded-xl" />
          <Skeleton className="h-12 w-28 flex-shrink-0 rounded-full" />
        </div>
        <div className="flex gap-2 overflow-hidden">
          {['w-28', 'w-24', 'w-32', 'w-24', 'w-28'].map((w, i) => (
            <Skeleton key={i} className={`h-11 ${w} rounded-full flex-shrink-0`} />
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <EventCardSkeleton key={i} />
        ))}
      </div>
      <span className="sr-only">Chargement…</span>
    </div>
  );
}

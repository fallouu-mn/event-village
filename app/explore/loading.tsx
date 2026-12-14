import { Skeleton, EventCardSkeleton } from '@/components/ui/Skeleton';

/** Lot design 2a : la forme du contenu réel (recherche pilule, puces de 44 px, grille 2 colonnes sur téléphone). */
export default function Loading() {
  return (
    <div role="status" aria-busy="true" className="space-y-6 ev-fade-in">
      <Skeleton className="h-12 w-full rounded-full" />
      <div className="flex gap-2 overflow-hidden">
        {['w-28', 'w-24', 'w-32', 'w-24', 'w-28'].map((w, i) => (
          <Skeleton key={i} className={`h-11 ${w} rounded-full flex-shrink-0`} />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <EventCardSkeleton key={i} />
        ))}
      </div>
      <span className="sr-only">Chargement…</span>
    </div>
  );
}

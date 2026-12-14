import { Skeleton, TicketSkeleton } from '@/components/ui/Skeleton';

/**
 * Lot design 2a : la forme du portefeuille réel (un billet à la fois sur téléphone, onglets de 44 px
 * avec la place de leurs compteurs réservée) — avant, ce squelette dessinait une liste verticale.
 */
export default function Loading() {
  return (
    <div role="status" aria-busy="true" className="space-y-5 ev-fade-in">
      <div className="space-y-2">
        <Skeleton className="h-8 w-40 rounded-lg" />
        <Skeleton className="h-4 w-72 max-w-full rounded-md" />
      </div>
      <div className="flex gap-2">
        <Skeleton className="h-11 w-32 rounded-full" />
        <Skeleton className="h-11 w-40 rounded-full" />
        <Skeleton className="h-11 w-32 rounded-full" />
        <Skeleton className="h-11 w-32 rounded-full" />
      </div>
      <TicketSkeleton />
      <span className="sr-only">Chargement…</span>
    </div>
  );
}

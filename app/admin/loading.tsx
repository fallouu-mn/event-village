import { KpiCardSkeleton } from '@/components/ui/KpiCard';
import { Skeleton } from '@/components/ui/Skeleton';

/**
 * Design 1a (point 7) : squelette de l'administration (titre, indicateurs, tableau dense).
 * Design 2c (KPI admin) : indicateurs à la forme compacte (pastille d'icône, libellé, valeur), même grille que le tableau de bord ;
 * le squelette est celui de KpiCard compact (même forme exacte, arrondi de la charte des composants partagés).
 */
export default function Loading() {
  return (
    <div role="status" aria-busy="true" className="space-y-6">
      <Skeleton className="h-9 w-56 rounded-lg" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <KpiCardSkeleton key={i} compact />
        ))}
      </div>
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <Skeleton className="h-11 w-full rounded-none" />
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 border-t border-border px-4 py-3">
            <Skeleton className="h-4 w-1/4 rounded-md" />
            <Skeleton className="h-4 w-1/5 rounded-md" />
            <Skeleton className="ml-auto h-6 w-20 rounded-full" />
          </div>
        ))}
      </div>
      <span className="sr-only">Chargement…</span>
    </div>
  );
}

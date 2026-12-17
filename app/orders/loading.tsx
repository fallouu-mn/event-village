import { Skeleton } from '@/components/ui/Skeleton';

/** Même forme que la page : titre et son texte, deux boutons, onglets, puis trois cartes séparées. */
export default function Loading() {
  return (
    <div role="status" aria-busy="true" className="space-y-6">
      <div className="space-y-3">
        <Skeleton className="h-9 w-48 rounded-xl" />
        <Skeleton className="h-4 w-full max-w-md rounded-md" />
        <div className="flex gap-2">
          <Skeleton className="h-11 w-28 rounded-full" />
          <Skeleton className="h-11 w-48 rounded-full" />
        </div>
      </div>
      <Skeleton className="h-11 w-full max-w-md rounded-full" />
      <div className="space-y-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="space-y-3 rounded-3xl border border-border bg-card p-5">
            <div className="flex items-center justify-between gap-3">
              <Skeleton className="h-6 w-2/5 rounded-md" />
              <Skeleton className="h-6 w-24 rounded-full" />
            </div>
            <Skeleton className="h-4 w-3/5 rounded-md" />
            <Skeleton className="h-5 w-1/3 rounded-md" />
          </div>
        ))}
      </div>
      <span className="sr-only">Chargement de vos commandes…</span>
    </div>
  );
}

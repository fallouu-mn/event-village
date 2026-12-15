import { Skeleton } from '@/components/ui/Skeleton';

/**
 * Chargement de la fiche (navigation depuis une carte) : mêmes tailles que la page, rien ne saute à l'arrivée.
 * Design 2c (D18) : la forme du haut immersif (bloc plein cadre, retour et actions rondes, affiche 4:5, titre et infos),
 * puis le panneau qui remonte sur lui et la colonne d'achat.
 */
export default function Loading() {
  return (
    <div role="status" aria-busy="true">
      <div className="-mx-4 -mt-4 bg-muted px-4 pb-14 pt-3 sm:mx-0 sm:mt-0 sm:rounded-3xl sm:px-6 sm:pb-16 lg:px-10 lg:pt-6">
        <div className="flex items-center justify-between gap-3">
          <Skeleton className="h-11 w-40 rounded-full bg-card/70" />
          <div className="flex items-center gap-2">
            <Skeleton className="h-11 w-11 rounded-full bg-card/70" />
            <Skeleton className="h-11 w-11 rounded-full bg-card/70" />
          </div>
        </div>
        <div className="mt-5 grid items-end gap-6 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-10">
          <Skeleton className="mx-auto aspect-[4/5] w-full max-w-[min(76vw,380px)] rounded-2xl bg-card/70 lg:mx-0 lg:max-w-none" />
          <div className="min-w-0 space-y-4 lg:pb-4">
            <Skeleton className="h-7 w-28 rounded-full bg-card/70" />
            <Skeleton className="h-9 w-4/5 rounded-xl bg-card/70" />
            <Skeleton className="h-5 w-1/2 rounded-md bg-card/70" />
            <Skeleton className="h-11 w-3/4 rounded-md bg-card/70" />
            <Skeleton className="h-11 w-2/3 rounded-md bg-card/70" />
          </div>
        </div>
      </div>
      <div className="relative z-[1] -mx-4 -mt-8 rounded-t-[28px] bg-background px-4 pt-6 sm:mx-0 sm:-mt-10 sm:rounded-3xl sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
          <div className="min-w-0 space-y-6 lg:col-span-2">
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Skeleton className="h-11 w-11 flex-shrink-0 rounded-xl" />
                  <div className="flex-1 space-y-2 pt-0.5">
                    <Skeleton className="h-5 w-2/3 rounded-md" />
                    <Skeleton className="h-4 w-1/3 rounded-md" />
                  </div>
                </div>
              ))}
            </div>
            <Skeleton className="h-32 w-full rounded-xl" />
          </div>
          <Skeleton className="h-80 w-full rounded-xl" />
        </div>
      </div>
      <span className="sr-only">Chargement…</span>
    </div>
  );
}

import { PhotoCard } from '@/components/ui/PhotoCard';
import { exploreHref } from '@/lib/events/catalog-filters';
import type { HomeCategorySection } from '@/lib/events/catalog-home';
import type { CatalogEventDto } from '@/lib/events/catalog.server';

/**
 * Lot « Finitions », refait au lot design 2c — catégories de l'accueil en CARTES-PHOTOS (même famille et même voile que
 * les portes d'entrée) : seulement les catégories qui ont des sorties à venir (sections.byCategory du catalogue déjà lu et
 * mis en cache 60 s : aucune lecture de plus par page), défilement horizontal au doigt au téléphone et téléphone en
 * paysage, grille 4 colonnes dès 640 px (décision 7, tous appareils) ;
 * chaque carte mène à Explorer déjà filtré (?categorie=) et dit le vrai nombre de sorties.
 * Sans mise en avant, les catégories ouvrent la page : leur première image est alors prioritaire (`firstPriority`,
 * l'élément principal du premier écran, comme la première porte l'était sans héros).
 * Une catégorie sans photo connue reprend celle des concerts (le référentiel n'a que quatre catégories).
 */
const CATEGORY_PHOTOS: Readonly<Record<string, string>> = {
    CONCERT: '/accueil/categorie-concert.jpg',
    FESTIVAL: '/accueil/categorie-festival.jpg',
    FOOD: '/accueil/categorie-food.jpg',
    SALLE: '/accueil/categorie-salle.jpg',
};

function outings(n: number): string {
    return n === 1 ? '1 sortie' : `${n} sorties`;
}

export function CategoryRow({ categories, firstPriority = false }: { categories: HomeCategorySection<CatalogEventDto>[]; firstPriority?: boolean }) {
    const visible = categories.filter((c) => c.total > 0);
    if (visible.length === 0) return null;
    return (
        <section aria-labelledby="categories-titre" className="space-y-4">
            <h2 id="categories-titre" className="text-xl font-bold tracking-tight text-foreground-strong sm:text-2xl">Catégories</h2>
            <ul className="ev-categories-liste no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto overscroll-x-contain px-4 pb-1 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-4 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0">
                {visible.map((c, i) => (
                    <li key={c.id} className="ev-categories-carte w-[44%] flex-none snap-start sm:w-auto">
                        <PhotoCard
                            priority={firstPriority && i === 0}
                            href={exploreHref({ categorie: c.id })}
                            src={CATEGORY_PHOTOS[c.id] ?? CATEGORY_PHOTOS.CONCERT}
                            title={c.label}
                            hint={outings(c.total)}
                            sizes="(max-width: 640px) 44vw, (max-width: 1280px) 25vw, 300px"
                            className="aspect-[4/3] sm:aspect-[16/10]"
                            titleClassName="text-sm sm:text-base"
                        />
                    </li>
                ))}
            </ul>
        </section>
    );
}

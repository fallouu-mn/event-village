import { getImageProps } from 'next/image';
import Link from 'next/link';
import { Music, PartyPopper, Star, Ticket, Utensils, type LucideIcon } from 'lucide-react';
import { homeCategories, type CategoryIcon } from '@/lib/events/home-categories';
import type { HomeCategorySection } from '@/lib/events/catalog-home';
import type { CatalogEventDto } from '@/lib/events/catalog.server';
import { POSTER_FADE_ATTR } from '@/lib/ui/poster-fade';

/**
 * Catégories en ronds (accueil v3, « option 3 » retenue par Fallou) : anneau orange net, vraie photo sous le voile
 * brun-orangé de la marque, petite icône fine en bas du rond ; dessous, le libellé et le nombre d'événements à venir.
 * Sous la photo, le rond a toujours sa couleur et son icône au centre : sans photo, pendant le chargement ou si elle ne se
 * charge pas, le rond n'est jamais vide (la photo et son voile arrivent en fondu par-dessus).
 * La liste vient d'une seule fonction (lib/events/home-categories.ts). Composant serveur, aucun JavaScript.
 */
const ICONS: Readonly<Record<CategoryIcon, LucideIcon>> = {
  musique: Music,
  festival: Star,
  repas: Utensils,
  reception: PartyPopper,
  autre: Ticket,
};

export function CategoryRow({ categories }: { categories: HomeCategorySection<CatalogEventDto>[] }) {
  const list = homeCategories(categories);
  if (list.length === 0) return null;
  return (
    <section aria-labelledby="categories-titre" className="ev-section ev-section-categories">
      <h2 id="categories-titre" className="ev-titre">Catégories</h2>
      <ul className="ev-ronds no-scrollbar">
        {list.map((c) => {
          const Icon = ICONS[c.icon];
          const photo = c.photo
            ? getImageProps({ src: c.photo, alt: '', width: 128, height: 128, style: { objectPosition: c.cadrage, transformOrigin: c.cadrage, transform: `scale(${c.zoom})` }, className: 'ev-rond-photo' }).props
            : null;
          return (
            <li key={c.id}>
              <Link href={c.href} prefetch={false} className="ev-rond-lien">
                <span className="ev-rond" data-ton={c.ton}>
                  <span className="ev-rond-fond">
                    <Icon size={28} strokeWidth={1.75} aria-hidden="true" className="ev-rond-icone" />
                    {photo && (
                      <>
                        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- props de next/image (srcset, tailles), photo décorative */}
                        <img {...photo} {...{ [POSTER_FADE_ATTR]: '' }} />
                        <span className="ev-rond-voile"><Icon size={16} strokeWidth={2.2} aria-hidden="true" /></span>
                      </>
                    )}
                  </span>
                </span>
                <span className="ev-rond-texte">
                  <small className="ev-rond-nom">{c.label}</small>
                  <small className="ev-rond-nombre">{c.nombre}</small>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

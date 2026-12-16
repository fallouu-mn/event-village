import { getImageProps } from 'next/image';
import Link from 'next/link';
import { DISHES_FILTER_HREF } from '@/components/tables/client/search-filters';
import { dishCountText } from '@/lib/orders/daily-dishes';
import { POSTER_FADE_ATTR } from '@/lib/ui/poster-fade';

/**
 * « Réserver » (accueil v3, maquette) : Salles de fête et Restaurants et tables en grandes photos réelles, voile de marque
 * dense sous le texte, titre fort. Chacune seulement si son service est ouvert (interrupteurs lus avec la page, gardés 60 s) ;
 * aucun service ouvert : pas de section. Composant serveur, aucun JavaScript.
 *
 * Lot 12e-2 : pastille « 3 plats du jour » sur Restaurants et tables (nombre exact des plats du jour montrables ; absente à 0
 * ou si le nombre n'est pas sûr) ; avec elle, la carte mène à la liste filtrée « Plats du jour » et se lit « Restaurants et
 * tables, 3 plats du jour aujourd'hui ». Elle est posée sur la photo : rien ne saute.
 */
type Door = { key: string; label: string; hint: string; href: string; photo: string; cadrage: string };

export function HomeDoors({ tablesEnabled, hallsEnabled, dishCount = null }: {
  tablesEnabled: boolean;
  hallsEnabled: boolean;
  /** Lot 12e-2 : nombre exact des plats du jour d'aujourd'hui (null : inconnu, aucune pastille). */
  dishCount?: number | null;
}) {
  const dishes = dishCount !== null && dishCount > 0 ? dishCount : 0;
  const doors: Door[] = [
    ...(hallsEnabled ? [{ key: 'salles', label: 'Salles de fête', hint: 'Mariages, baptêmes, anniversaires', href: '/halls', photo: 'porte-salles', cadrage: '50% 50%' }] : []),
    ...(tablesEnabled ? [{ key: 'restaurants', label: 'Restaurants et tables', hint: 'Réservez votre table ce soir', href: '/tables', photo: 'porte-restaurants', cadrage: '50% 0%' }] : []),
  ];
  if (doors.length === 0) return null;

  return (
    <section aria-labelledby="reserver-titre" className="ev-section">
      <h2 id="reserver-titre" className="ev-titre">Réserver</h2>
      <ul className="ev-portes" data-portes={doors.length}>
        {doors.map((d) => {
          const pill = d.key === 'restaurants' && dishes > 0;
          const photo = getImageProps({ src: `/accueil/${d.photo}.webp`, alt: '', fill: true, sizes: doors.length > 1 ? '(max-width: 1200px) 50vw, 560px' : '(max-width: 1200px) 100vw, 1136px', style: { objectPosition: d.cadrage }, className: 'ev-porte-photo' }).props;
          // Téléphone (moins de 640 px) : une carte par ligne, photo cadrée plus serré
          const mobile = getImageProps({ src: `/accueil/${d.photo}-mobile.webp`, alt: '', fill: true, sizes: '100vw' }).props;
          return (
            <li key={d.key}>
              <Link
                href={pill ? DISHES_FILTER_HREF : d.href}
                prefetch={false}
                aria-label={pill ? `${d.label}, ${dishCountText(dishes)} aujourd’hui` : undefined}
                className="ev-porte"
              >
                <picture>
                  <source media="(max-width: 639px)" srcSet={mobile.srcSet} sizes={mobile.sizes} />
                  {/* eslint-disable-next-line jsx-a11y/alt-text -- props de next/image (srcset, tailles), photo décorative */}
                  <img {...photo} {...{ [POSTER_FADE_ATTR]: '' }} />
                </picture>
                <span className="ev-porte-texte">
                  <b className="ev-porte-titre">{d.label}</b>
                  <small className="ev-porte-aide">{d.hint}</small>
                </span>
                {pill && <small data-ev-dish-pill="" aria-hidden="true" className="ev-dish-pill">{dishCountText(dishes)}</small>}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

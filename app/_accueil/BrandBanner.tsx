import { getImageProps } from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/**
 * Accueil v3 — sans aucune mise en avant payée, le grand bandeau de marque prend la place d'« À la une » (demandé par Fallou) :
 * belle photo d'ambiance, phrase courte, « Explorer les sorties » et, en petit pour les organisateurs, « Mettez votre événement à
 * la une ». Sa photo est alors l'élément principal du premier écran (LCP) : demandée tout de suite, en priorité haute.
 */
export function BrandBanner() {
  const photo = getImageProps({
    src: '/accueil/porte-evenements.webp', alt: '', fill: true, priority: true, fetchPriority: 'high',
    sizes: '(max-width: 1200px) 100vw, 1136px', className: 'ev-marque-photo',
  }).props;
  // Téléphone (moins de 640 px) : photo en hauteur, au format 4:5 du bandeau
  const mobile = getImageProps({ src: '/accueil/porte-evenements-mobile.webp', alt: '', fill: true, sizes: '100vw' }).props;
  return (
    <section aria-labelledby="marque-titre" className="ev-marque">
      <picture>
        <source media="(max-width: 639px)" srcSet={mobile.srcSet} sizes={mobile.sizes} />
        {/* eslint-disable-next-line jsx-a11y/alt-text -- props de next/image (srcset, tailles), photo décorative */}
        <img {...photo} />
      </picture>
      <div className="ev-marque-texte">
        <h2 id="marque-titre" className="ev-marque-titre">Trouvez votre prochaine sortie.</h2>
        <Link href="/explore" prefetch={false} className="ev-bouton ev-marque-bouton">
          Explorer les sorties <ArrowRight size={18} strokeWidth={2.4} aria-hidden="true" />
        </Link>
        <Link href="/partner/register" prefetch={false} className="ev-marque-lien">Mettez votre événement à la une</Link>
      </div>
    </section>
  );
}

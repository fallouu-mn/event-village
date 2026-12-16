import { getImageProps } from 'next/image';
import { eventImageSrc } from '@/lib/events/event-image';
import { POSTER_FADE_ATTR } from '@/lib/ui/poster-fade';

/**
 * Accueil v3 — une affiche, TOUJOURS ENTIÈRE, jamais rognée (règle de Fallou), quel que soit son format : posée entière dans
 * son cadre, sur la petite image floutée de la même affiche (posterBlur, 24 px enregistrés : déjà douce une fois agrandie,
 * aucun filtre à calculer, aucun second téléchargement) ou, sans elle, sur sa couleur (--poster, posée par le parent).
 * Le cadre (format, arrondi) vient de l'appelant. Composant serveur, aucun JavaScript.
 */
export function Poster({ url, blur, sizes, priority = false }: { url: string | null; blur: string | null | undefined; sizes: string; priority?: boolean }) {
  const image = getImageProps({
    src: eventImageSrc(url), alt: '', fill: true, sizes, priority,
    fetchPriority: priority ? 'high' : undefined,
    className: 'ev-affiche absolute inset-0 h-full w-full object-contain',
  }).props;
  return (
    <>
      {blur && (
        // eslint-disable-next-line @next/next/no-img-element -- image floutée de 24 px en adresse data:, aucun téléchargement
        <img src={blur} alt="" aria-hidden="true" className="ev-affiche-fond absolute inset-0 h-full w-full object-cover" />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- props de next/image (srcset, tailles), sans composant client */}
      <img {...image} {...(priority ? {} : { [POSTER_FADE_ATTR]: '' })} />
    </>
  );
}

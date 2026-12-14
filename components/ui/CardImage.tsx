import React from 'react';
import Image from 'next/image';
import { cn } from './cn';
import { POSTER_FADE_ATTR } from '@/lib/ui/poster-fade';

export interface CardImageProps {
  src: string;
  alt: string;
  /** Format réservé (aucun saut) : 16/10 photos, 4/5 affiches, 1/1 vignettes, 21/9 plateaux. */
  aspectClass?: string;
  /** Largeur d'affichage pour le `srcset` (« 100vw » sur mobile pleine largeur…). */
  sizes?: string;
  /** Première image du premier écran seulement. */
  priority?: boolean;
  /** Aperçu flou minuscule pendant le chargement (data URL) ; sans lui, le fond `muted` tient la place. */
  blurDataURL?: string;
  className?: string;
  imgClassName?: string;
}

/**
 * Lot design 2a — l'image de carte partagée : cadre au format réservé (rien ne saute), fond `muted`
 * (ou la couleur d'affiche du parent) pendant le chargement, fondu d'arrivée de 250 ms
 * (`data-ev-fade`, posé par le script de app/layout.tsx), `object-cover` par défaut.
 * Les affiches d'événements gardent `EventCard` (elles ne se recadrent jamais : `object-contain`).
 */
export const CardImage: React.FC<CardImageProps> = ({
  src,
  alt,
  aspectClass = 'aspect-[16/10]',
  sizes = '100vw',
  priority = false,
  blurDataURL,
  className,
  imgClassName,
}) => (
  <div className={cn('relative w-full overflow-hidden bg-muted', aspectClass, className)}>
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      fetchPriority={priority ? 'high' : undefined}
      loading={priority ? undefined : 'lazy'}
      sizes={sizes}
      placeholder={blurDataURL ? 'blur' : 'empty'}
      blurDataURL={blurDataURL}
      className={cn('object-cover', imgClassName)}
      {...{ [POSTER_FADE_ATTR]: '' }}
    />
  </div>
);

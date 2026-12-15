import React from 'react';
import Image from 'next/image';
import { cn } from './cn';
import { POSTER_FADE_ATTR } from '@/lib/ui/poster-fade';

export interface CardImageProps {
  src: string;
  alt: string;
  /** Format réservé (aucun saut) : 16/10 photos, 4/5 affiches, 1/1 vignettes, 21/9 plateaux. */
  aspectClass?: string;
  /** Largeur d'affichage pour le `srcset` (« 100vw » sur mobile pleine largeur…) : obligatoire, il borne le poids servi. */
  sizes: string;
  /** Première image du premier écran seulement. */
  priority?: boolean;
  /** Aperçu flou minuscule pendant le chargement (data URL) ; sans lui, le fond `muted` tient la place. */
  blurDataURL?: string;
  className?: string;
  imgClassName?: string;
  /** `span` dans un lien, un bouton ou une ligne de texte (un `div` n'y est pas permis). */
  as?: 'div' | 'span';
  /** Ce qui se pose sur l'image (badge, compteur de photos). */
  children?: React.ReactNode;
}

/**
 * Lot design 2a — l'image de carte partagée : cadre au format réservé (rien ne saute), fond `muted`
 * (ou la couleur d'affiche du parent) pendant le chargement, fondu d'arrivée de 250 ms
 * (`data-ev-fade`, posé par le script de app/layout.tsx ; jamais sur l'image prioritaire, qui est souvent le LCP),
 * `object-cover` par défaut.
 * Les affiches d'événements gardent `EventCard` (elles ne se recadrent jamais : `object-contain`).
 *
 * Lot design 2c (D10, reste de la 2b) : la même image pour toutes les cartes (salles, établissements, plats, produits,
 * prestataires, réservations, billets, page publique). Dans un cadre déjà dessiné par la carte (vignette, repli sans photo) :
 * `aspectClass=""` et `className="absolute inset-0"`. `sizes` reste obligatoire : il borne le poids servi.
 */
export const CardImage: React.FC<CardImageProps> = ({
  src,
  alt,
  aspectClass = 'aspect-[16/10]',
  sizes,
  priority = false,
  blurDataURL,
  className,
  imgClassName,
  as: Frame = 'div',
  children,
}) => (
  <Frame className={cn('relative w-full overflow-hidden bg-muted', Frame === 'span' && 'block', aspectClass, className)}>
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
      {...(priority ? {} : { [POSTER_FADE_ATTR]: '' })}
    />
    {children}
  </Frame>
);

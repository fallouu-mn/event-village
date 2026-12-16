import React from 'react';
import { getImageProps } from 'next/image';
import Link from 'next/link';
import { cn } from '@/components/ui/cn';
import { HAPTIC_ATTR } from '@/lib/ui/haptics';
import { POSTER_FADE_ATTR } from '@/lib/ui/poster-fade';

/**
 * Lot design 2c — carte-photo de l'accueil (portes d'entrée, catégories) : une vraie photo de la famille de
 * `public/accueil/` (docs/design/credits-images.md), le voile de marque brun-orangé, le titre en gras posé dessus et une
 * ligne d'aide courte. Composant serveur, AUCUN JavaScript : toute la carte est un seul lien (nom accessible = titre et
 * aide ; la photo est décorative, `alt` vide, le texte porte le sens).
 *
 * - Chargement : fond du voile foncé tout de suite (jamais de trou blanc), photo en fondu (script de app/layout.tsx),
 *   chargement différé — sauf `priority` explicite de l'appelant (premier élément de l'accueil quand aucun héros
 *   n'est là : demandé tout de suite, sans fondu).
 * - Poids : `sizes` borné par l'appelant ; Next sert l'AVIF à la taille de la carte (≤ 40 Ko, mesures au fichier des crédits).
 * - Toucher : léger zoom de la photo (200 ms, transform seul, coupé par « réduire les animations ») ; vibration courte sur
 *   Android (attribut lu par l'îlot HapticTouch, idée C).
 * - Contraste : texte blanc dans le quart bas, sur la partie dense du voile (≥ 4,5:1 même sur une zone claire).
 */
export function PhotoCard({
  href,
  src,
  title,
  hint,
  sizes,
  className,
  titleClassName,
  ariaLabel,
  dose,
  priority = false,
  children,
}: {
  href: string;
  /** Chemin d'une photo de public/accueil (ex. `/accueil/porte-salles.webp`). */
  src: string;
  title: string;
  hint?: string | null;
  /** Largeur affichée (attribut `sizes`), bornée : la carte ne demande jamais plus que sa taille. */
  sizes: string;
  /** Format et taille de la carte (ex. `aspect-[4/3]`). */
  className?: string;
  titleClassName?: string;
  /** Nom accessible quand le texte visible ne suffit pas (pastille masquée aux lecteurs d'écran). */
  ariaLabel?: string;
  /** Dosage du voile (vitrine) : A par défaut, B plus dense. */
  dose?: 'a' | 'b';
  /** Pastille posée sur la photo (ex. nombre de plats du jour), en surimpression : rien ne saute. */
  children?: React.ReactNode;
  /** Photo demandée tout de suite (élément principal quand aucun héros ne précède la carte). */
  priority?: boolean;
}) {
  const image = getImageProps({ src, alt: '', fill: true, sizes, priority, fetchPriority: priority ? 'high' : undefined, className: 'object-cover' }).props;
  return (
    <Link
      href={href}
      prefetch={false}
      aria-label={ariaLabel}
      {...{ [HAPTIC_ATTR]: '' }}
      className={cn(
        'ev-photo group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        className,
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- props de next/image (srcset, tailles), photo décorative */}
      <img {...image} {...(priority ? {} : { [POSTER_FADE_ATTR]: '' })} />
      <span className="ev-voile" data-dose={dose === 'b' ? 'b' : undefined} aria-hidden="true" />
      {children}
      <span className="absolute inset-x-0 bottom-0 z-[2] p-3 text-on-tone sm:p-4">
        <span className={cn('block text-base font-bold leading-tight tracking-tight sm:text-lg', titleClassName)}>{title}</span>
        {hint && <span className="mt-0.5 block text-sm leading-snug text-on-tone/85 [overflow-wrap:anywhere]">{hint}</span>}
      </span>
    </Link>
  );
}

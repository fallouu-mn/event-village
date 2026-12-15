import React from 'react';
import { cn } from './cn';

/**
 * Squelettes de chargement sur les tokens du système de design : bloc `muted`, pulsation en
 * `motion-safe:` seulement (prefers-reduced-motion respecté), cartes `bg-card border-border`.
 * Décoratifs : les écrans qui les affichent portent eux-mêmes l'annonce « Chargement… » (role="status").
 *
 * Lot design 2a : chaque patron dessine la forme exacte du contenu attendu (mêmes aspects, mêmes
 * rayons, mêmes hauteurs) pour qu'aucun saut ne survive à l'arrivée des données — la carte événement
 * est en 4:5 (design 1d), le billet est un portefeuille à QR, pas une liste.
 */
export const Skeleton: React.FC<{ className?: string }> = ({ className }) => (
  <div aria-hidden="true" className={cn('rounded-xl bg-muted motion-safe:animate-pulse', className)} />
);

/** Carte d'un squelette : même surface, même bordure et même arrondi (20 px) que les cartes des écrans. */
export const SKELETON_CARD = 'rounded-2xl border border-border bg-card shadow-sm';

export const EventCardSkeleton: React.FC = () => (
  <div className={cn(SKELETON_CARD, 'overflow-hidden')}>
    <Skeleton className="aspect-[4/5] w-full rounded-none" />
    <div className="space-y-2.5 p-4">
      <Skeleton className="h-4 w-1/3 rounded-md" />
      <Skeleton className="h-5 w-4/5 rounded-md" />
      <Skeleton className="h-5 w-3/5 rounded-md" />
      <Skeleton className="h-4 w-1/2 rounded-md" />
      <Skeleton className="mt-3 h-7 w-28 rounded-full" />
    </div>
  </div>
);

export const HallCardSkeleton: React.FC = () => (
  <div className={cn(SKELETON_CARD, 'overflow-hidden')}>
    <Skeleton className="aspect-[16/10] w-full rounded-none" />
    <div className="space-y-2.5 p-4">
      <Skeleton className="h-5 w-3/4 rounded-md" />
      <Skeleton className="h-4 w-1/2 rounded-md" />
      <Skeleton className="h-4 w-2/3 rounded-md" />
      <Skeleton className="mt-3 h-7 w-32 rounded-full" />
    </div>
  </div>
);

export const ProductRowSkeleton: React.FC = () => (
  <div className={cn(SKELETON_CARD, 'flex items-center gap-4 p-3')}>
    <Skeleton className="h-24 w-24 flex-shrink-0 rounded-xl" />
    <div className="min-w-0 flex-1 space-y-2.5">
      <Skeleton className="h-5 w-3/4 rounded-md" />
      <Skeleton className="h-4 w-1/2 rounded-md" />
      <Skeleton className="h-4 w-2/3 rounded-md" />
    </div>
    <Skeleton className="h-7 w-24 flex-shrink-0 rounded-full" />
  </div>
);

export const StatCardSkeleton: React.FC = () => (
  <div className="space-y-3 rounded-xl border border-border bg-card p-5 shadow-sm">
    <div className="flex items-center justify-between">
      <Skeleton className="h-10 w-10 rounded-full" />
      <Skeleton className="h-5 w-16 rounded-full" />
    </div>
    <Skeleton className="h-7 w-24 rounded-md" />
    <Skeleton className="h-4 w-32 rounded-md" />
  </div>
);

export const ListRowSkeleton: React.FC<{ lines?: number }> = ({ lines = 2 }) => (
  <div className="flex items-center gap-4 border-b border-border py-3 last:border-0">
    <Skeleton className="h-10 w-10 flex-shrink-0 rounded-full" />
    <div className="flex-1 space-y-2">
      <Skeleton className="h-4 w-3/4 rounded-md" />
      {lines >= 2 && <Skeleton className="h-4 w-1/2 rounded-md" />}
    </div>
    <Skeleton className="h-6 w-16 flex-shrink-0 rounded-full" />
  </div>
);

export const TicketSkeleton: React.FC = () => (
  <div className={cn(SKELETON_CARD, 'overflow-hidden')}>
    <div className="flex gap-4 p-4">
      <Skeleton className="h-14 w-14 flex-shrink-0 rounded-xl" />
      <div className="min-w-0 flex-1 space-y-2.5 pt-1">
        <Skeleton className="h-4 w-1/3 rounded-md" />
        <Skeleton className="h-5 w-4/5 rounded-md" />
        <Skeleton className="h-4 w-1/2 rounded-md" />
      </div>
    </div>
    <div className="ticket-divider-dashed mx-4" />
    <div className="flex flex-col items-center gap-4 p-4">
      <Skeleton className="h-[190px] w-[190px] rounded-xl" />
      <div className="flex w-full items-center justify-between">
        <Skeleton className="h-7 w-24 rounded-full" />
        <Skeleton className="h-11 w-32 rounded-full" />
      </div>
    </div>
  </div>
);

/**
 * Lot design 2c (D18) : rangée de « Mes réservations » (salles et tables) : vignette 96 × 80 dès 400 px, état, nom,
 * période, montant payé, chevron — la forme de ReservationItem, pas celle d'un billet à QR.
 */
export const ReservationRowSkeleton: React.FC = () => (
  <div className="flex gap-4 rounded-xl border border-border bg-card p-4 shadow-sm">
    <Skeleton className="hidden h-20 w-24 flex-shrink-0 rounded-lg min-[400px]:block" />
    <div className="min-w-0 flex-1 space-y-2">
      <Skeleton className="h-6 w-24 rounded-full" />
      <Skeleton className="h-5 w-3/4 rounded-md" />
      <Skeleton className="h-4 w-2/3 rounded-md" />
      <Skeleton className="h-4 w-1/2 rounded-md" />
    </div>
    <Skeleton className="h-5 w-5 flex-shrink-0 self-center rounded-md" />
  </div>
);

export const ProfileCardSkeleton: React.FC = () => (
  <div className={cn(SKELETON_CARD, 'p-6')}>
    <div className="flex flex-col items-center space-y-3 text-center">
      <Skeleton className="h-20 w-20 rounded-full" />
      <Skeleton className="h-6 w-36 rounded-md" />
      <Skeleton className="h-4 w-24 rounded-md" />
      <div className="flex gap-3 pt-2">
        <Skeleton className="h-11 w-28 rounded-full" />
        <Skeleton className="h-11 w-28 rounded-full" />
      </div>
    </div>
  </div>
);

export const HeroSkeleton: React.FC = () => (
  <div className="space-y-4">
    <Skeleton className="mx-auto aspect-[4/5] w-full max-w-sm rounded-2xl" />
    <div className="space-y-2">
      <Skeleton className="h-4 w-28 rounded-full" />
      <Skeleton className="h-7 w-3/4 rounded-md" />
      <Skeleton className="h-5 w-1/2 rounded-md" />
    </div>
  </div>
);

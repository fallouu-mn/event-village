'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Expand, Shrink } from 'lucide-react';
import { IconButton } from './IconButton';
import { Modal } from './Modal';
import { cn } from './cn';
import { IconSwap } from './IconSwap';
import { EVENT_IMAGE_PLACEHOLDER } from '@/lib/events/event-image';

export interface GalleryProps {
  photos: readonly string[];
  name: string;
  /** Image affichée quand `photos` est vide (défaut : le visuel neutre local). */
  emptySrc?: string;
  className?: string;
}

function prefersReducedMotion(): boolean {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

/**
 * Lot design 2a — galerie photo partagée (remplace les trois implémentations salle / restaurant / admin) :
 * défilement horizontal aimanté au doigt, flèches 44 px, clavier (flèches dans la zone), points de
 * position et annonce « Photo 2 sur 5 », vignettes sur écran large, et plein écran au toucher
 * (photos suivantes glissées, zoom par boutons). Format réservé 16/10 : rien ne saute.
 * Seule la première photo est prioritaire ; les autres sont différées.
 */
export function Gallery({ photos, name, emptySrc = EVENT_IMAGE_PLACEHOLDER, className }: GalleryProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const list = photos.length > 0 ? [...photos] : [emptySrc];
  const count = list.length;
  const many = count > 1;

  const goTo = useCallback(
    (next: number) => {
      const el = trackRef.current;
      const target = ((next % count) + count) % count;
      setIndex(target);
      if (el) el.scrollTo({ left: target * el.clientWidth, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    },
    [count],
  );

  // Position lue au défilement (snap) : l'annonce « Photo x sur y » suit le doigt.
  useEffect(() => {
    const el = trackRef.current;
    if (!el || !many) return undefined;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const i = Math.round(el.scrollLeft / Math.max(1, el.clientWidth));
        setIndex(Math.min(count - 1, Math.max(0, i)));
      });
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      el.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [many, count]);

  // Le plein écran repart de la photo vue dans la galerie, et y revient à la fermeture (jamais au montage).
  const wasOpenRef = useRef(false);
  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      setZoomed(false);
      const el = lightboxRef.current;
      if (el) el.scrollTo({ left: index * el.clientWidth });
      return;
    }
    if (!wasOpenRef.current) return;
    wasOpenRef.current = false;
    if (trackRef.current) trackRef.current.scrollTo({ left: index * trackRef.current.clientWidth });
    openButtonRef.current?.focus({ preventScroll: true });
    // index lu à l'ouverture/fermeture seulement
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const onTrackScroll = () => {
    const el = lightboxRef.current;
    if (!el || !many) return;
    const i = Math.round(el.scrollLeft / Math.max(1, el.clientWidth));
    setIndex(Math.min(count - 1, Math.max(0, i)));
  };

  const goLightbox = useCallback(
    (next: number) => {
      const el = lightboxRef.current;
      const target = ((next % count) + count) % count;
      setIndex(target);
      setZoomed(false);
      if (el) el.scrollTo({ left: target * el.clientWidth, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    },
    [count],
  );

  const currentAlt = count > 1 ? `Photo ${index + 1} sur ${count} de ${name}` : `Photo de ${name}`;

  return (
    <section aria-label={`Photos de ${name}`} className={cn('flex flex-col gap-3', className)}>
      <div
        className="relative -mx-4 aspect-[16/10] touch-pan-y overflow-hidden bg-muted outline-none focus-visible:ring-2 focus-visible:ring-ring sm:mx-0 sm:rounded-xl sm:border sm:border-border"
        tabIndex={many ? 0 : undefined}
        onKeyDown={(e) => {
          if (!many || open) return;
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            goTo(index - 1);
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            goTo(index + 1);
          }
        }}
      >
        <div ref={trackRef} className="no-scrollbar flex h-full snap-x snap-mandatory overflow-x-auto">
          {list.map((src, i) => (
            <button
              key={`${src}-${i}`}
              type="button"
              onClick={() => {
                setIndex(i);
                setOpen(true);
              }}
              aria-label={`Agrandir la photo ${i + 1} sur ${count}`}
              className="relative h-full min-w-full cursor-zoom-in snap-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
            >
              <Image
                src={src}
                alt={i === index ? currentAlt : ''}
                fill
                priority={i === 0}
                fetchPriority={i === 0 ? 'high' : undefined}
                loading={i === 0 ? undefined : 'lazy'}
                sizes="(min-width: 1024px) 60vw, 100vw"
                draggable={false}
                className="object-cover"
              />
            </button>
          ))}
        </div>

        {many && (
          <>
            <span className="absolute inset-y-0 left-2 flex items-center">
              <IconButton aria-label="Photo précédente" className="border border-border bg-card/90 shadow-sm" onClick={() => goTo(index - 1)}>
                <ChevronLeft size={20} />
              </IconButton>
            </span>
            <span className="absolute inset-y-0 right-2 flex items-center">
              <IconButton aria-label="Photo suivante" className="border border-border bg-card/90 shadow-sm" onClick={() => goTo(index + 1)}>
                <ChevronRight size={20} />
              </IconButton>
            </span>
            <span aria-hidden="true" className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {list.map((_, i) => (
                <span key={i} className={cn('h-2 w-2 rounded-full bg-primary-foreground-large transition-[transform,opacity] duration-base ease-out', i === index ? 'scale-125' : 'opacity-50')} />
              ))}
            </span>
          </>
        )}

        <button
          ref={openButtonRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Voir les photos en plein écran"
          className="absolute right-3 top-3 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground-strong shadow-sm transition-colors duration-fast hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Expand size={18} aria-hidden="true" />
        </button>
        <span aria-live="polite" className="sr-only">
          Photo {index + 1} sur {count}
        </span>
      </div>

      {many && (
        <div className="hidden gap-2 sm:flex" role="group" aria-label="Choisir une photo">
          {list.map((src, i) => (
            <button
              key={`thumb-${src}-${i}`}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Photo ${i + 1}`}
              aria-current={i === index ? 'true' : undefined}
              className={cn(
                'relative h-16 w-24 flex-shrink-0 cursor-pointer overflow-hidden rounded-lg border transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                i === index ? 'border-primary ring-2 ring-ring ring-offset-2 ring-offset-background' : 'border-border hover:border-input',
              )}
            >
              <Image src={src} alt="" fill sizes="96px" loading="lazy" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      <Modal isOpen={open} onClose={() => setOpen(false)} title={name} fullScreen>
        <div className="flex h-full flex-col">
          <div
            ref={lightboxRef}
            onScroll={onTrackScroll}
            className={cn('no-scrollbar relative flex-1 touch-pan-y', zoomed ? 'overflow-auto' : 'snap-x snap-mandatory overflow-x-auto')}
          >
            <div className={cn('flex h-full', zoomed && 'items-center')}>
              {list.map((src, i) => (
                <div key={`big-${src}-${i}`} className="relative h-full min-w-full snap-center">
                  <Image
                    src={src}
                    alt={i === index ? currentAlt : ''}
                    fill
                    priority={i === index}
                    loading={i === index ? undefined : 'lazy'}
                    sizes="100vw"
                    draggable={false}
                    className={cn('object-contain transition-transform duration-base ease-out motion-reduce:transition-none', zoomed && i === index && 'scale-[1.8]')}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-shrink-0 items-center justify-between gap-2 border-t border-border px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
            <span className="text-sm font-semibold tabular-nums text-foreground-strong" aria-live="polite">
              Photo {index + 1} sur {count}
            </span>
            <span className="flex items-center gap-2">
              {many && (
                <>
                  <IconButton aria-label="Photo précédente" variant="secondary" onClick={() => goLightbox(index - 1)}>
                    <ChevronLeft size={20} />
                  </IconButton>
                  <IconButton aria-label="Photo suivante" variant="secondary" onClick={() => goLightbox(index + 1)}>
                    <ChevronRight size={20} />
                  </IconButton>
                </>
              )}
              <IconButton aria-label={zoomed ? 'Réduire le zoom' : 'Zoomer sur la photo'} variant="secondary" aria-pressed={zoomed} onClick={() => setZoomed((z) => !z)}>
                <IconSwap on={zoomed} off={<Expand size={18} />} onIcon={<Shrink size={18} />} />
              </IconButton>
            </span>
          </div>
        </div>
      </Modal>
    </section>
  );
}

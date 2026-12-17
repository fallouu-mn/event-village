'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CardImage } from '@/components/ui/CardImage';
import { IconButton } from '@/components/ui/IconButton';
import { eventImageSrc } from '@/lib/events/event-image';

/**
 * Lot 13e (B.4) — photos d'un prestataire : mosaïque (place réservée, chargement à la demande sauf rien en priorité) et
 * plein écran natif (<dialog>) au toucher, avec « Photo précédente » / « Photo suivante », flèches du clavier et
 * Échap. Le focus revient sur la photo touchée à la fermeture.
 */
export interface WallPhoto { id: string; url: string; caption: string | null }

export function PhotoWall({ photos, owner }: { photos: WallPhoto[]; owner: string }) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const openerRef = useRef<HTMLButtonElement | null>(null);
    const [index, setIndex] = useState<number | null>(null);
    const count = photos.length;

    const close = useCallback(() => dialogRef.current?.close(), []);
    const go = useCallback((delta: number) => setIndex((i) => (i === null ? i : (i + delta + count) % count)), [count]);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (index !== null && dialog && !dialog.open) dialog.showModal();
    }, [index]);

    const current = index === null ? null : photos[index];
    const alt = (i: number): string => photos[i]?.caption ?? `Photo ${i + 1} sur ${count} de ${owner}`;

    return (
        <>
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
                {photos.map((p, i) => (
                    <li key={p.id} className={i === 0 && count >= 3 ? 'col-span-2 sm:col-span-2 sm:row-span-2' : undefined}>
                        <button
                            type="button"
                            onClick={(e) => {
                                openerRef.current = e.currentTarget;
                                setIndex(i);
                            }}
                            aria-label={`Agrandir : ${alt(i)}`}
                            className="ev-press relative block aspect-square w-full overflow-hidden rounded-xl bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                        >
                            <CardImage
                                as="span"
                                src={eventImageSrc(p.url)}
                                alt=""
                                sizes={i === 0 && count >= 3 ? '(min-width: 640px) 66vw, 100vw' : '(min-width: 640px) 33vw, 50vw'}
                                aspectClass=""
                                className="absolute inset-0"
                            />
                        </button>
                    </li>
                ))}
            </ul>
            <dialog
                ref={dialogRef}
                aria-label={`Photos de ${owner}`}
                onClose={() => {
                    setIndex(null);
                    openerRef.current?.focus();
                }}
                onKeyDown={(e) => {
                    if (count < 2) return;
                    if (e.key === 'ArrowLeft') go(-1);
                    else if (e.key === 'ArrowRight') go(1);
                }}
                onClick={(e) => {
                    if (e.target === e.currentTarget) close();
                }}
                className="ev-fenetre m-auto h-[100dvh] max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-scrim/90"
            >
                {current && index !== null && (
                    <div className="flex h-full flex-col">
                        <div className="flex items-center justify-between gap-3 p-3 text-on-tone">
                            <p className="text-sm font-semibold tabular-nums" aria-live="polite">{`Photo ${index + 1} sur ${count}`}</p>
                            <IconButton aria-label="Fermer les photos" variant="secondary" onClick={close} autoFocus>
                                <X size={20} />
                            </IconButton>
                        </div>
                        <div className="relative min-h-0 flex-1">
                            <Image src={eventImageSrc(current.url)} alt={alt(index)} fill sizes="100vw" className="object-contain" />
                        </div>
                        {current.caption && <p className="px-4 pt-2 text-center text-sm text-on-tone">{current.caption}</p>}
                        {count > 1 && (
                            <div className="flex justify-center gap-4 p-4">
                                <IconButton aria-label="Photo précédente" variant="secondary" onClick={() => go(-1)}>
                                    <ChevronLeft size={22} />
                                </IconButton>
                                <IconButton aria-label="Photo suivante" variant="secondary" onClick={() => go(1)}>
                                    <ChevronRight size={22} />
                                </IconButton>
                            </div>
                        )}
                    </div>
                )}
            </dialog>
        </>
    );
}

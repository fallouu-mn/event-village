'use client';

import { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { VIDEO_PROVIDER_LABELS, videoEmbedUrl, type VideoProvider } from '@/lib/partner-page/video';

/**
 * Lot 13e (B.4) — vidéo d'un prestataire (lien YouTube, TikTok, Instagram ou Facebook). Vignette légère : rien n'est
 * demandé au site de la vidéo avant le toucher (ni cadre, ni image, ni script) ; « Lire la vidéo » pose alors le lecteur
 * du site à la même place (format réservé : rien ne saute). Le lien d'origine reste proposé à côté.
 */
const TALL: ReadonlySet<VideoProvider> = new Set(['TIKTOK', 'INSTAGRAM']);

export function VideoTile({ provider, url, videoRef, caption, owner }: {
    provider: VideoProvider;
    url: string;
    videoRef: string;
    caption: string | null;
    owner: string;
}) {
    const [playing, setPlaying] = useState(false);
    const site = VIDEO_PROVIDER_LABELS[provider];
    const title = caption ?? `Vidéo de ${owner} sur ${site}`;
    const frame = TALL.has(provider) ? 'aspect-[9/16] max-h-[560px]' : 'aspect-video';
    const embed = videoEmbedUrl({ provider, url, ref: videoRef });
    return (
        <figure className="space-y-2">
            <div className={`relative mx-auto w-full overflow-hidden rounded-2xl bg-muted ${frame}`}>
                {playing && embed ? (
                    <iframe
                        src={embed}
                        title={title}
                        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                        allowFullScreen
                        referrerPolicy="strict-origin-when-cross-origin"
                        className="absolute inset-0 h-full w-full border-0"
                        data-ev-video-frame=""
                    />
                ) : (
                    <button
                        type="button"
                        onClick={() => (embed ? setPlaying(true) : window.open(url, '_blank', 'noopener,noreferrer'))}
                        aria-label={`Lire la vidéo : ${title}`}
                        className="ev-press group absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-primary-soft to-muted p-4 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                    >
                        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md transition-transform duration-fast ease-standard group-hover:scale-105" aria-hidden="true">
                            <Play size={28} className="ml-1" />
                        </span>
                        <span className="text-sm font-semibold text-foreground-strong">{`Lire la vidéo ${site}`}</span>
                    </button>
                )}
            </div>
            <figcaption className="flex items-start justify-between gap-3 text-sm">
                <span className="min-w-0 break-words text-foreground">{caption ?? site}</span>
                <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="inline-flex min-h-11 flex-shrink-0 items-center gap-1.5 rounded-lg px-2 font-semibold text-primary-text hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                    {`Voir sur ${site}`}
                    <ExternalLink size={14} aria-hidden="true" />
                    <span className="sr-only">(nouvel onglet)</span>
                </a>
            </figcaption>
        </figure>
    );
}

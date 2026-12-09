import Image from 'next/image';
import { Clock, Mail, MapPin, Phone, Star } from 'lucide-react';
import { partnerActivityLabel } from '@/lib/partner/activity-labels';
import { eventImageSrc, isProjectStorageImage } from '@/lib/events/event-image';

/**
 * Lot 13e (B.2) — haut de la page publique d'un prestataire : couverture large (place réservée, rien ne saute), logo rond
 * qui chevauche la couverture, nom, lieu, note des avis, activités, présentation et contact professionnel (seulement
 * celui que le prestataire a choisi de montrer). Sans état ni effet : rendu par le serveur sur la page publique, et par
 * l'écran « Ma page publique » pour l'aperçu en direct.
 */
export interface PartnerHeroData {
    name: string;
    logoUrl: string | null;
    coverUrl: string | null;
    city: string | null;
    neighborhood: string | null;
    description: string | null;
    activities: readonly string[];
    publicPhone: string | null;
    publicEmail: string | null;
    publicHours: string | null;
    rating?: { count: number; average: number | null } | null;
}

/** « +221771234567 » → « 77 123 45 67 ». */
export function displayPhone(e164: string): string {
    const local = e164.replace(/^\+221/, '');
    return /^\d{9}$/.test(local) ? `${local.slice(0, 2)} ${local.slice(2, 5)} ${local.slice(5, 7)} ${local.slice(7)}` : e164;
}

/** Note sur 5 à une décimale, virgule française (« 4,6 »). */
export function ratingText(average: number): string {
    return (Math.round(average * 10) / 10).toFixed(1).replace('.', ',');
}

function initials(name: string): string {
    const words = name.trim().split(/\s+/).filter(Boolean);
    return (words.length > 1 ? `${words[0][0]}${words[1][0]}` : name.trim().slice(0, 2)).toUpperCase();
}

const CONTACT = 'ev-press inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-semibold text-foreground-strong hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background';

export function PartnerHero({ data, headingId, preview = false }: { data: PartnerHeroData; headingId: string; preview?: boolean }) {
    const place = [data.neighborhood, data.city].filter(Boolean).join(', ');
    const cover = isProjectStorageImage(data.coverUrl) ? data.coverUrl : null;
    const logo = isProjectStorageImage(data.logoUrl) ? data.logoUrl : null;
    const rating = data.rating && data.rating.count > 0 && data.rating.average !== null ? data.rating : null;
    const Heading = preview ? 'p' : 'h1';
    return (
        <section aria-labelledby={headingId} className={preview ? '' : '-mx-4 -mt-4 sm:mx-0 sm:mt-0'}>
            <div className={`relative w-full overflow-hidden bg-gradient-to-br from-primary-soft to-muted ${preview ? 'aspect-[16/7] rounded-t-2xl' : 'aspect-[16/7] sm:aspect-[3/1] sm:rounded-3xl'}`}>
                {cover && (
                    <Image
                        src={eventImageSrc(cover)}
                        alt=""
                        fill
                        priority={!preview}
                        fetchPriority={preview ? undefined : 'high'}
                        sizes={preview ? '(min-width: 1024px) 480px, 100vw' : '(min-width: 1280px) 1200px, 100vw'}
                        className="object-cover"
                    />
                )}
            </div>
            <div className={preview ? 'px-4 pb-4' : 'px-4 sm:px-6'}>
                <div className={`relative flex-shrink-0 overflow-hidden rounded-full border-4 border-background bg-card shadow-md ${preview ? '-mt-10 h-20 w-20' : '-mt-12 h-24 w-24 sm:-mt-16 sm:h-32 sm:w-32'}`}>
                    {logo ? (
                        <Image src={eventImageSrc(logo)} alt={`Logo de ${data.name}`} fill sizes="128px" className="object-cover" />
                    ) : (
                        <span className="flex h-full w-full items-center justify-center bg-primary-soft text-2xl font-bold text-primary-text sm:text-3xl" aria-hidden="true">
                            {initials(data.name || 'EV')}
                        </span>
                    )}
                </div>
                <div className="mt-3 space-y-3">
                    <div className="space-y-1.5">
                        <Heading id={headingId} className="break-words text-2xl font-bold tracking-tight text-foreground-strong sm:text-3xl">
                            {data.name || 'Votre nom'}
                        </Heading>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                            {place && (
                                <span className="inline-flex items-center gap-1.5">
                                    <MapPin size={16} aria-hidden="true" />
                                    {place}
                                </span>
                            )}
                            {rating && rating.average !== null && (
                                <a href="#avis" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-foreground-strong hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                                    <Star size={16} className="fill-current text-primary-text" aria-hidden="true" />
                                    <span className="tabular-nums">{ratingText(rating.average)}</span>
                                    <span className="font-normal tabular-nums text-muted-foreground">{`(${rating.count} avis)`}</span>
                                </a>
                            )}
                        </div>
                    </div>
                    {data.activities.length > 0 && (
                        <ul className="flex flex-wrap gap-2" aria-label="Activités">
                            {data.activities.map((a) => (
                                <li key={a} className="rounded-full bg-primary-soft px-3 py-1 text-sm font-medium text-primary-text">
                                    {partnerActivityLabel(a)}
                                </li>
                            ))}
                        </ul>
                    )}
                    {data.description && (
                        <p className="max-w-prose whitespace-pre-line break-words text-base leading-relaxed text-foreground">{data.description}</p>
                    )}
                    {data.publicHours && (
                        <p className="flex items-start gap-2 text-sm text-foreground">
                            <Clock size={16} className="mt-0.5 flex-shrink-0 text-muted-foreground" aria-hidden="true" />
                            <span className="whitespace-pre-line break-words">{data.publicHours}</span>
                        </p>
                    )}
                    {(data.publicPhone || data.publicEmail) && (
                        <div className="flex flex-wrap gap-2">
                            {data.publicPhone && (
                                <a href={`tel:${data.publicPhone}`} className={CONTACT}>
                                    <Phone size={16} aria-hidden="true" />
                                    <span className="tabular-nums">{displayPhone(data.publicPhone)}</span>
                                </a>
                            )}
                            {data.publicEmail && (
                                <a href={`mailto:${data.publicEmail}`} className={`${CONTACT} min-w-0`}>
                                    <Mail size={16} className="flex-shrink-0" aria-hidden="true" />
                                    <span className="truncate">{data.publicEmail}</span>
                                </a>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}

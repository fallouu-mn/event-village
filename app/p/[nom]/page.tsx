import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CalendarDays, MapPin, Star, Users, UtensilsCrossed } from 'lucide-react';
import { CardRow, SectionHead } from '@/app/_accueil/sections';
import { ShareButton } from '@/components/event-page/ShareButton';
import { PartnerHero, ratingText } from '@/components/partner-page/PartnerHero';
import { PhotoWall } from '@/components/partner-page/PhotoWall';
import { VideoTile } from '@/components/partner-page/VideoTile';
import { eventImageSrc, isProjectStorageImage } from '@/lib/events/event-image';
import { SITE_SHARE_IMAGE } from '@/lib/events/share-preview.server';
import { formatDate, formatFcfa } from '@/lib/format';
import { WEEKDAYS } from '@/lib/orders/stats-types';
import { VENUE_KIND_LABELS } from '@/lib/tables/booking';
import { readPublicPartnerPage, type PublicPartnerPage, type PublicPartnerVenue } from '@/lib/partner-page/public-page.server';
import type { VideoProvider } from '@/lib/partner-page/video';
import { reportHref } from '@/lib/legal/reports';

/**
 * Lot 13e (B.2) — page publique d'un prestataire, /p/<nom-court>.
 *  - Composant serveur mis en cache 60 s (invalidé à chaque modification par le prestataire ou par l'équipe) ; seuls le
 *    partage, la mosaïque des photos et les vidéos sont des îlots du navigateur.
 *  - Haut : couverture large, logo rond qui chevauche, nom, lieu, note, activités, présentation, contact professionnel
 *    facultatif. Barre de sections collante (Événements, Salles, Restaurant, Avis, Photos) avec « Partager » toujours
 *    visible.
 *  - Vie privée : rien d'autre que ce que rend public.partner_public_page (jamais le numéro, l'adresse ni l'e-mail de
 *    l'inscription). Fiche non validée, suspendue ou refusée : 404 (layout).
 */

export const revalidate = 60;

export function generateStaticParams(): Array<{ nom: string }> {
    return [];
}

async function pageOf(nom: string): Promise<PublicPartnerPage> {
    const read = await readPublicPartnerPage(nom);
    if (read.status !== 'FOUND') notFound();
    return read.page;
}

function summary(page: PublicPartnerPage): string {
    const p = page.partner;
    if (p.description) return p.description.length > 160 ? `${p.description.slice(0, 157).trimEnd()}…` : p.description;
    const place = [p.neighborhood, p.city].filter(Boolean).join(', ');
    return `Événements, lieux et avis de ${p.name}${place ? ` à ${place}` : ''} sur Event Village.`;
}

export async function generateMetadata(props: { params: Promise<{ nom: string }> }): Promise<Metadata> {
    const { nom } = await props.params;
    const read = await readPublicPartnerPage(nom);
    if (read.status !== 'FOUND') return { title: 'Prestataire — Event Village', robots: { index: false } };
    const page = read.page;
    const title = `${page.partner.name} — Event Village`;
    const description = summary(page);
    const share = [page.partner.coverUrl, page.partner.logoUrl].find((u) => isProjectStorageImage(u));
    const images = share ? [{ url: share, alt: page.partner.name }] : [{ ...SITE_SHARE_IMAGE }];
    return {
        title,
        description,
        alternates: { canonical: `/p/${page.partner.slug}` },
        robots: { index: true, follow: true },
        openGraph: { title: page.partner.name, description, images, type: 'profile' },
        twitter: { card: 'summary_large_image', title: page.partner.name, description, images: images.map((i) => i.url) },
    };
}

function Section({ id, title, hint, children }: { id: string; title: string; hint?: string; children: ReactNode }) {
    return (
        <section id={id} aria-labelledby={`${id}-titre`} className="scroll-mt-32 space-y-4">
            <SectionHead id={`${id}-titre`} title={title} hint={hint} />
            {children}
        </section>
    );
}

function Stars({ rating, size = 16 }: { rating: number; size?: number }) {
    return (
        <span className="inline-flex items-center gap-0.5 text-primary-text" aria-label={`${rating} sur 5`} role="img">
            {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={size} aria-hidden="true" className={i <= rating ? 'fill-current' : 'text-border'} />
            ))}
        </span>
    );
}

function hoursLines(hours: PublicPartnerVenue['hours']): string[] {
    const byDay = new Map<number, string[]>();
    for (const h of hours) byDay.set(h.weekday, [...(byDay.get(h.weekday) ?? []), `${h.opensAt} – ${h.closesAt}`]);
    return [...byDay.entries()].sort((a, b) => a[0] - b[0])
        .map(([day, ranges]) => `${WEEKDAYS[(day - 1 + 7) % 7] ?? ''} : ${ranges.join(', ')}`);
}

const CARD_LINK = 'group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow duration-fast ease-standard hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';
const CHIP_LINK = 'ev-press inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

export default async function PartnerPublicPage(props: { params: Promise<{ nom: string }> }) {
    const { nom } = await props.params;
    const page = await pageOf(nom);
    const { partner, events, halls, venues, reviews, venueReviews, photos, videos, flags } = page;
    const sections = [
        events.length > 0 && { id: 'evenements', label: 'Événements' },
        halls.length > 0 && { id: 'salles', label: 'Salles' },
        venues.length > 0 && { id: 'restaurant', label: 'Restaurant' },
        (reviews.count > 0 || venueReviews.count > 0) && { id: 'avis', label: 'Avis' },
        photos.length + videos.length > 0 && { id: 'photos', label: videos.length > 0 && photos.length === 0 ? 'Vidéos' : 'Photos' },
    ].filter((s): s is { id: string; label: string } => !!s);

    return (
        <div className="space-y-8 pb-6">
            <PartnerHero
                headingId="prestataire-nom"
                data={{ ...partner, activities: page.activities, rating: reviews }}
            />

            <nav aria-label="Sections de la page" className="sticky top-[61px] z-10 -mx-4 flex items-center gap-2 border-b border-border bg-background px-4 py-1.5 sm:mx-0 sm:rounded-2xl sm:border sm:px-2">
                <ul className="no-scrollbar flex min-w-0 flex-1 gap-1 overflow-x-auto">
                    {sections.map((s) => (
                        <li key={s.id} className="flex-none">
                            <a href={`#${s.id}`} className={CHIP_LINK}>{s.label}</a>
                        </li>
                    ))}
                </ul>
                <ShareButton title={partner.name} label="Partager la page" copied="Lien de la page copié." surface />
            </nav>

            {sections.length === 0 && (
                <p className="rounded-xl border border-border bg-card p-5 text-base text-muted-foreground">
                    {`${partner.name} n’a pas encore d’événement à venir. Revenez bientôt.`}
                </p>
            )}

            {events.length > 0 && (
                <Section id="evenements" title="Prochains événements">
                    <CardRow events={events} />
                </Section>
            )}

            {halls.length > 0 && (
                <Section id="salles" title="Salles">
                    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {halls.map((h) => (
                            <li key={h.id}>
                                <Link href={`/halls/${h.id}`} prefetch={false} className={CARD_LINK}>
                                    <div className="relative aspect-[16/10] w-full bg-muted">
                                        <Image src={eventImageSrc(h.photo)} alt="" fill loading="lazy" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                                    </div>
                                    <div className="space-y-1 p-4">
                                        <h3 className="break-words text-lg font-bold text-foreground-strong group-hover:underline">{h.name}</h3>
                                        {h.city && (
                                            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                                                <MapPin size={16} aria-hidden="true" />
                                                {h.city}
                                            </p>
                                        )}
                                        <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                                            <Users size={16} aria-hidden="true" />
                                            <span className="tabular-nums">{`Jusqu’à ${h.capacity} invités`}</span>
                                        </p>
                                        <p className="pt-1 text-base font-semibold tabular-nums text-foreground-strong">{`${formatFcfa(h.pricePerDay)} la journée`}</p>
                                    </div>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </Section>
            )}

            {venues.length > 0 && (
                <Section id="restaurant" title="Restaurant">
                    <ul className="grid gap-4 sm:grid-cols-2">
                        {venues.map((v) => {
                            const lines = hoursLines(v.hours);
                            return (
                                <li key={v.id} className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                                    <div className="relative aspect-[16/9] w-full bg-muted">
                                        <Image src={eventImageSrc(v.photo)} alt="" fill loading="lazy" sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
                                    </div>
                                    <div className="flex flex-1 flex-col gap-3 p-4">
                                        <div className="space-y-1">
                                            <h3 className="break-words text-lg font-bold text-foreground-strong">{v.name}</h3>
                                            <p className="text-sm text-muted-foreground">{[VENUE_KIND_LABELS[v.kind] ?? 'Établissement', v.city].filter(Boolean).join(' · ')}</p>
                                        </div>
                                        {lines.length > 0 && (
                                            <ul className="space-y-0.5 text-sm text-foreground" aria-label="Horaires d’ouverture">
                                                {lines.map((l) => <li key={l} className="tabular-nums first-letter:uppercase">{l}</li>)}
                                            </ul>
                                        )}
                                        <div className="mt-auto flex flex-wrap gap-2">
                                            {flags.tables && (
                                                <Link href={`/tables/${v.id}`} prefetch={false} className="ev-press inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                                                    <CalendarDays size={16} aria-hidden="true" />
                                                    Réserver une table
                                                </Link>
                                            )}
                                            {flags.orders && (
                                                <Link href={`/restaurants/${v.id}/menu`} prefetch={false} className="ev-press inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-semibold text-foreground-strong hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                                                    <UtensilsCrossed size={16} aria-hidden="true" />
                                                    Voir la carte
                                                </Link>
                                            )}
                                        </div>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </Section>
            )}

            {(reviews.count > 0 || venueReviews.count > 0) && (
                <Section id="avis" title="Avis">
                    {reviews.count > 0 && reviews.average !== null && (
                        <>
                            <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
                                <p className="text-4xl font-bold tabular-nums text-foreground-strong">{ratingText(reviews.average)}</p>
                                <div className="space-y-1">
                                    <Stars rating={Math.round(reviews.average)} size={18} />
                                    <p className="text-sm tabular-nums text-muted-foreground">
                                        {reviews.count > 1 ? `${reviews.count} avis de clients venus à un événement` : '1 avis d’un client venu à un événement'}
                                    </p>
                                </div>
                            </div>
                            <ul className="space-y-3">
                                {reviews.latest.map((r) => (
                                    <li key={r.id} className="space-y-2 rounded-xl border border-border bg-card p-4">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <p className="font-semibold text-foreground-strong">{r.author}</p>
                                            <Stars rating={r.rating} />
                                        </div>
                                        {r.comment && <p className="whitespace-pre-line break-words text-base text-foreground">{r.comment}</p>}
                                        <p className="text-sm text-muted-foreground">
                                            {r.eventTitle ? `${r.eventTitle} · ` : ''}
                                            <time dateTime={r.createdAt}>{formatDate(r.createdAt)}</time>
                                        </p>
                                        {r.reply && (
                                            <div className="space-y-1 rounded-lg bg-muted/60 p-3">
                                                <p className="text-sm font-semibold text-foreground-strong">{`Réponse de ${partner.name}`}</p>
                                                <p className="whitespace-pre-line break-words text-base text-foreground">{r.reply.body}</p>
                                                <p className="text-sm text-muted-foreground">
                                                    <time dateTime={r.reply.createdAt}>{formatDate(r.reply.createdAt)}</time>
                                                </p>
                                            </div>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                    {venueReviews.count > 0 && venueReviews.average !== null && (
                        <>
                            <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
                                <p className="text-4xl font-bold tabular-nums text-foreground-strong">{ratingText(venueReviews.average)}</p>
                                <div className="space-y-1">
                                    <Stars rating={Math.round(venueReviews.average)} size={18} />
                                    <p className="text-sm tabular-nums text-muted-foreground">
                                        {venueReviews.count > 1 ? `${venueReviews.count} avis de clients venus dans ses lieux` : '1 avis d’un client venu dans ses lieux'}
                                    </p>
                                </div>
                            </div>
                            <ul className="space-y-3">
                                {venueReviews.latest.map((r) => (
                                    <li key={r.id} className="space-y-2 rounded-xl border border-border bg-card p-4">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <p className="font-semibold text-foreground-strong">{r.author}</p>
                                            <Stars rating={r.rating} />
                                        </div>
                                        {r.comment && <p className="whitespace-pre-line break-words text-base text-foreground">{r.comment}</p>}
                                        <p className="text-sm text-muted-foreground">
                                            {r.placeName ? `${r.placeName} · ` : ''}
                                            <time dateTime={r.createdAt}>{formatDate(r.createdAt)}</time>
                                        </p>
                                        {r.reply && (
                                            <div className="space-y-1 rounded-lg bg-muted/60 p-3">
                                                <p className="text-sm font-semibold text-foreground-strong">{`Réponse de ${partner.name}`}</p>
                                                <p className="whitespace-pre-line break-words text-base text-foreground">{r.reply.body}</p>
                                                <p className="text-sm text-muted-foreground">
                                                    <time dateTime={r.reply.createdAt}>{formatDate(r.reply.createdAt)}</time>
                                                </p>
                                            </div>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                </Section>
            )}

            {photos.length + videos.length > 0 && (
                <Section id="photos" title={videos.length > 0 && photos.length > 0 ? 'Photos et vidéos' : videos.length > 0 ? 'Vidéos' : 'Photos'}>
                    {photos.length > 0 && <PhotoWall photos={photos} owner={partner.name} />}
                    {videos.length > 0 && (
                        <ul className="grid gap-4 sm:grid-cols-2">
                            {videos.map((v) => (
                                <li key={v.id}>
                                    <VideoTile provider={v.provider as VideoProvider} url={v.url} videoRef={v.ref} caption={v.caption} owner={partner.name} />
                                </li>
                            ))}
                        </ul>
                    )}
                </Section>
            )}

            {/* Lot « Nettoyage et passation » (C5) : signaler la page, relié aux signalements de « Légal A » (lien simple, rendu
                par le serveur, aucun script) */}
            <p className="text-sm text-muted-foreground">
                Un problème avec cette page ?{' '}
                <a href={reportHref('PARTNER', partner.id)} data-testid="signaler-page" className="font-semibold text-primary-text underline underline-offset-4">Signaler cette page</a>
            </p>
        </div>
    );
}

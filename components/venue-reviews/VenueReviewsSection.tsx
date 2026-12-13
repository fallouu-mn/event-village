import { Star } from 'lucide-react';
import { formatDate } from '@/lib/format';
import { venueReviewsSummary, type VenueReviewsSummary } from '@/lib/venue-reviews/server';

/**
 * Lot « Finitions » — avis vérifiés d'une salle ou d'un établissement, sur sa fiche publique : moyenne, nombre,
 * derniers avis (prénom et initiale de l'auteur), réponse du prestataire sous l'avis quand elle existe.
 * Aucun avis visible : rien ne s'affiche. Composant serveur (aucun JavaScript ajouté).
 */

function Stars({ rating, size = 16 }: { rating: number; size?: number }) {
    return (
        <span className="inline-flex items-center gap-0.5 text-primary-text" aria-label={`${rating} sur 5`} role="img">
            {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={size} aria-hidden="true" className={i <= rating ? 'fill-current' : 'text-border'} />
            ))}
        </span>
    );
}

export function VenueReviewsList({ summary, partnerName }: { summary: VenueReviewsSummary; partnerName?: string | null }) {
    if (summary.count === 0 || summary.average === null) return null;
    const avg = summary.average.toFixed(1).replace('.', ',');
    return (
        <section aria-labelledby="avis-lieu-titre" className="space-y-3">
            <h2 id="avis-lieu-titre" className="text-xl font-bold text-foreground-strong">Avis</h2>
            <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
                <p className="text-4xl font-bold tabular-nums text-foreground-strong">{avg}</p>
                <div className="space-y-1">
                    <Stars rating={Math.round(summary.average)} size={18} />
                    <p className="text-sm tabular-nums text-muted-foreground">
                        {summary.count > 1 ? `${summary.count} avis de clients venus ici` : '1 avis d’un client venu ici'}
                    </p>
                </div>
            </div>
            <ul className="space-y-3">
                {summary.latest.map((r) => (
                    <li key={r.id} className="space-y-2 rounded-xl border border-border bg-card p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="font-semibold text-foreground-strong">{r.author}</p>
                            <Stars rating={r.rating} />
                        </div>
                        {r.comment && <p className="whitespace-pre-line break-words text-base text-foreground">{r.comment}</p>}
                        <p className="text-sm text-muted-foreground">
                            <time dateTime={r.createdAt}>{formatDate(r.createdAt)}</time>
                        </p>
                        {r.reply && (
                            <div className="space-y-1 rounded-lg bg-muted/60 p-3">
                                <p className="text-sm font-semibold text-foreground-strong">
                                    {partnerName ? `Réponse de ${partnerName}` : 'Réponse du prestataire'}
                                </p>
                                <p className="whitespace-pre-line break-words text-base text-foreground">{r.reply.body}</p>
                                <p className="text-sm text-muted-foreground">
                                    <time dateTime={r.reply.createdAt}>{formatDate(r.reply.createdAt)}</time>
                                </p>
                            </div>
                        )}
                    </li>
                ))}
            </ul>
        </section>
    );
}

export async function VenueReviewsSection({ hallId, venueId, partnerName }: { hallId?: string; venueId?: string; partnerName?: string | null }) {
    let summary: VenueReviewsSummary;
    try {
        summary = await venueReviewsSummary(venueId ? { venueId } : { hallId });
    } catch (err) {
        console.error('[avis lieu] résumé illisible :', err instanceof Error ? err.message : String(err));
        return null;
    }
    return <VenueReviewsList summary={summary} partnerName={partnerName} />;
}

'use client';

import { useCallback, useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Field';
import { EmptyState, ErrorState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { useToast } from '@/components/ui/Toast';
import { errorMessage, fetchJson, sendJson } from '@/components/partner/fetch-json';
import { formatDateTime } from '@/lib/format';

/**
 * Lot « Finitions » — « Avis clients » : les avis vérifiés reçus (événements, salles, établissements) et la réponse
 * publique du prestataire sous chacun. Une seule réponse par avis, elle se corrige pendant 48 heures ; l'auteur de
 * l'avis est prévenu par la cloche et le push à la première réponse.
 */
interface InboxReview {
    id: string;
    rating: number;
    comment: string | null;
    created_at: string;
    author: string;
    place_name: string;
    kind_title: string;
    reply_id: string | null;
    reply_body: string | null;
    reply_created_at: string | null;
    reply_editable: boolean;
}

function Stars({ rating }: { rating: number }) {
    return (
        <span className="inline-flex items-center gap-0.5 text-primary-text" aria-label={`${rating} sur 5`} role="img">
            {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={16} aria-hidden="true" className={i <= rating ? 'fill-current' : 'text-border'} />
            ))}
        </span>
    );
}

function ReviewCard({ review, venue, onDone }: { review: InboxReview; venue: boolean; onDone: () => Promise<void> }) {
    const toast = useToast();
    const [draft, setDraft] = useState(review.reply_body ?? '');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const save = async (): Promise<void> => {
        const body = draft.trim();
        if (!body) { setError('Écrivez votre réponse.'); return; }
        setBusy(true);
        setError(null);
        try {
            if (review.reply_id) {
                await sendJson('/api/partner/reviews/reply', 'PATCH', { reply_id: review.reply_id, body });
                toast.success('Réponse corrigée.');
            } else {
                await sendJson('/api/partner/reviews/reply', 'POST', venue
                    ? { venue_review_id: review.id, body }
                    : { partner_review_id: review.id, body });
                toast.success('Réponse publiée. Le client est prévenu.');
            }
            await onDone();
        } catch (err) {
            setError(errorMessage(err, 'La réponse n’a pas pu être enregistrée.'));
        } finally {
            setBusy(false);
        }
    };

    return (
        <li className="space-y-3 rounded-xl border border-border bg-card p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold text-foreground-strong">
                    {review.author}
                    <span className="font-normal text-muted-foreground">{` · ${review.place_name}`}</span>
                </p>
                <Stars rating={review.rating} />
            </div>
            {review.comment && <p className="whitespace-pre-line break-words text-base text-foreground">{review.comment}</p>}
            <p className="text-sm text-muted-foreground">
                <time dateTime={review.created_at} className="tabular-nums">{formatDateTime(review.created_at)}</time>
            </p>
            {review.reply_id && !review.reply_editable ? (
                <div className="space-y-1 rounded-lg bg-muted/60 p-3">
                    <p className="text-sm font-semibold text-foreground-strong">Votre réponse</p>
                    <p className="whitespace-pre-line break-words text-base text-foreground">{review.reply_body}</p>
                </div>
            ) : (
                <div className="space-y-2">
                    <Textarea
                        label={review.reply_id ? 'Corriger votre réponse' : 'Votre réponse publique'}
                        hint="Une seule réponse par avis, modifiable pendant 48 heures. 500 caractères au plus, sans numéro ni adresse."
                        rows={3}
                        maxLength={500}
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                    />
                    {error && <p role="alert" className="text-sm font-medium text-danger-text">{error}</p>}
                    <Button variant="secondary" size="sm" isLoading={busy} onClick={() => void save()}>
                        {review.reply_id ? 'Enregistrer la correction' : 'Publier ma réponse'}
                    </Button>
                </div>
            )}
        </li>
    );
}

export default function PartnerReviewsPage() {
    const [data, setData] = useState<{ event_reviews: InboxReview[]; venue_reviews: InboxReview[] } | null>(null);
    const [error, setError] = useState<string | null>(null);

    const load = useCallback(async () => {
        setError(null);
        try {
            const r = await fetchJson<{ event_reviews: InboxReview[]; venue_reviews: InboxReview[] }>('/api/partner/reviews');
            setData(r);
        } catch (err) {
            setError(errorMessage(err, 'Les avis n’ont pas pu être chargés.'));
        }
    }, []);
    useEffect(() => { void load(); }, [load]);

    const empty = data !== null && data.event_reviews.length === 0 && data.venue_reviews.length === 0;

    return (
        <div className="mx-auto max-w-3xl space-y-6 pb-24 pt-6">
            <PageHeader
                title="Avis clients"
                description="Les avis vérifiés de vos clients, et votre réponse publique sous chacun. Le client est prévenu dès la publication."
            />
            {error ? (
                <ErrorState title="Avis indisponibles" description={error} onRetry={() => void load()} />
            ) : !data ? (
                <div className="space-y-3" role="status" aria-busy="true"><span className="sr-only">Chargement…</span><Skeleton className="h-40 rounded-xl" /></div>
            ) : empty ? (
                <EmptyState title="Aucun avis pour le moment" description="Les avis vérifiés de vos clients apparaîtront ici." />
            ) : (
                <>
                    {data.event_reviews.length > 0 && (
                        <section aria-labelledby="avis-ev-titre" className="space-y-3">
                            <h2 id="avis-ev-titre" className="text-lg font-bold text-foreground-strong">Événements</h2>
                            <ul className="space-y-3">
                                {data.event_reviews.map((r) => <ReviewCard key={`ev-${r.id}`} review={r} venue={false} onDone={load} />)}
                            </ul>
                        </section>
                    )}
                    {data.venue_reviews.length > 0 && (
                        <section aria-labelledby="avis-lieu-titre" className="space-y-3">
                            <h2 id="avis-lieu-titre" className="text-lg font-bold text-foreground-strong">Salles et établissements</h2>
                            <ul className="space-y-3">
                                {data.venue_reviews.map((r) => <ReviewCard key={`lieu-${r.id}`} review={r} venue onDone={load} />)}
                            </ul>
                        </section>
                    )}
                </>
            )}
        </div>
    );
}

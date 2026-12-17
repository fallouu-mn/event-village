'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Star } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ReasonDialog } from '@/components/ui/ReasonDialog';
import { EmptyState, ErrorState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { useToast } from '@/components/ui/Toast';
import { errorMessage, fetchJson, sendJson } from '@/components/partner/fetch-json';
import { formatDateTime } from '@/lib/format';

/**
 * Lot 13e + lot « Finitions » — derniers avis laissés par des clients venus (événements, salles, établissements) et
 * réponses des prestataires. Le super-administrateur, ou un administrateur qui valide les partenaires, masque un
 * avis ou une réponse (motif obligatoire, journalisé) ou le réaffiche.
 */
interface AdminReview {
    id: string;
    rating: number;
    comment: string | null;
    status: 'VISIBLE' | 'MASQUE';
    hiddenReason: string | null;
    createdAt: string;
    partnerName: string;
    partnerSlug: string | null;
    eventTitle?: string;
    placeName?: string;
    author: string;
}

interface AdminReply {
    id: string;
    body: string;
    status: 'VISIBLE' | 'MASQUE';
    hiddenReason: string | null;
    createdAt: string;
    reviewKind: string;
}

type HideTarget =
    | { kind: 'event'; item: AdminReview }
    | { kind: 'venue'; item: AdminReview }
    | { kind: 'reply'; item: AdminReply };

export default function AdminReviewsPage() {
    const toast = useToast();
    const [reviews, setReviews] = useState<AdminReview[] | null>(null);
    const [venueReviews, setVenueReviews] = useState<AdminReview[]>([]);
    const [replies, setReplies] = useState<AdminReply[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [hiding, setHiding] = useState<HideTarget | null>(null);
    const [busy, setBusy] = useState(false);
    /** Ligne dont le bouton a été touché : elle seule tourne, les autres attendent (règle 1). */
    const [busyKey, setBusyKey] = useState<string | null>(null);
    const [dialogError, setDialogError] = useState<string | undefined>(undefined);

    const load = useCallback(async () => {
        setError(null);
        try {
            const r = await fetchJson<{ reviews: AdminReview[]; venueReviews?: AdminReview[]; replies?: AdminReply[] }>('/api/admin/reviews');
            setReviews(r.reviews);
            setVenueReviews(r.venueReviews ?? []);
            setReplies(r.replies ?? []);
        } catch (err) {
            setError(errorMessage(err, 'Les avis n’ont pas pu être chargés.'));
        }
    }, []);
    useEffect(() => { void load(); }, [load]);

    const endpointOf = (t: HideTarget): string => t.kind === 'event'
        ? `/api/admin/reviews/${t.item.id}`
        : t.kind === 'venue'
          ? `/api/admin/reviews/lieu/${t.item.id}`
          : `/api/admin/reviews/reponse/${t.item.id}`;

    const decide = async (target: HideTarget, hidden: boolean, reason: string | null): Promise<void> => {
        setBusy(true);
        setBusyKey(`${target.kind}-${target.item.id}`);
        setDialogError(undefined);
        try {
            await sendJson(endpointOf(target), 'PATCH', { hidden, reason });
            toast.success(hidden ? 'Masqué.' : 'De nouveau visible.');
            setHiding(null);
            await load();
        } catch (err) {
            const message = errorMessage(err, 'La décision n’a pas pu être enregistrée.');
            if (hidden) setDialogError(message);
            else toast.error(message);
        } finally {
            setBusy(false);
        }
    };

    const nothing = reviews !== null && reviews.length === 0 && venueReviews.length === 0 && replies.length === 0;

    const reviewCard = (r: AdminReview, kind: 'event' | 'venue') => (
        <li key={`${kind}-${r.id}`} className="space-y-2 rounded-xl border border-border bg-card p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold text-foreground-strong">
                    {r.partnerSlug ? (
                        <Link href={`/p/${r.partnerSlug}`} className="underline underline-offset-4">{r.partnerName}</Link>
                    ) : r.partnerName}
                    <span className="font-normal text-muted-foreground">{` · ${kind === 'event' ? (r.eventTitle ?? '') : (r.placeName ?? '')}`}</span>
                </p>
                {r.status === 'MASQUE' ? <Badge variant="warning">Masqué</Badge> : <Badge variant="success">Visible</Badge>}
            </div>
            <p className="flex items-center gap-1 text-sm text-foreground" aria-label={`${r.rating} sur 5`}>
                {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={16} aria-hidden="true" className={i <= r.rating ? 'fill-current text-primary-text' : 'text-border'} />
                ))}
                <span className="ml-2 text-muted-foreground">{r.author}</span>
            </p>
            {r.comment && <p className="whitespace-pre-line break-words text-base text-foreground">{r.comment}</p>}
            {r.status === 'MASQUE' && r.hiddenReason && <p className="text-sm text-muted-foreground">{`Motif : ${r.hiddenReason}`}</p>}
            <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm text-muted-foreground"><time dateTime={r.createdAt} className="tabular-nums">{formatDateTime(r.createdAt)}</time></p>
                {r.status === 'MASQUE' ? (
                    <Button variant="secondary" size="sm" isLoading={busy && busyKey === `${kind}-${r.id}`} disabled={busy} onClick={() => void decide({ kind, item: r }, false, null)}>Réafficher</Button>
                ) : (
                    <Button variant="secondary" size="sm" onClick={() => { setDialogError(undefined); setHiding({ kind, item: r }); }}>Masquer</Button>
                )}
            </div>
        </li>
    );

    return (
        <div className="space-y-6">
            <PageHeader title="Avis" description="Les 100 derniers avis vérifiés (événements, salles, établissements) et réponses des prestataires." />
            {error ? (
                <ErrorState title="Avis indisponibles" description={error} onRetry={() => void load()} />
            ) : reviews === null ? (
                <Skeleton className="h-48 rounded-xl" />
            ) : nothing ? (
                <EmptyState title="Aucun avis pour le moment" description="Les avis apparaissent ici dès qu’un client en publie un." />
            ) : (
                <>
                    {reviews.length > 0 && (
                        <section aria-labelledby="avis-ev-titre" className="space-y-3">
                            <h2 id="avis-ev-titre" className="text-lg font-bold text-foreground-strong">Événements</h2>
                            <ul className="space-y-3">{reviews.map((r) => reviewCard(r, 'event'))}</ul>
                        </section>
                    )}
                    {venueReviews.length > 0 && (
                        <section aria-labelledby="avis-lieu-titre" className="space-y-3">
                            <h2 id="avis-lieu-titre" className="text-lg font-bold text-foreground-strong">Salles et établissements</h2>
                            <ul className="space-y-3">{venueReviews.map((r) => reviewCard(r, 'venue'))}</ul>
                        </section>
                    )}
                    {replies.length > 0 && (
                        <section aria-labelledby="reponses-titre" className="space-y-3">
                            <h2 id="reponses-titre" className="text-lg font-bold text-foreground-strong">Réponses des prestataires</h2>
                            <ul className="space-y-3">
                                {replies.map((r) => (
                                    <li key={`rep-${r.id}`} className="space-y-2 rounded-xl border border-border bg-card p-4">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <p className="font-semibold text-foreground-strong">
                                                Réponse à un avis <span className="font-normal text-muted-foreground">{`· ${r.reviewKind}`}</span>
                                            </p>
                                            {r.status === 'MASQUE' ? <Badge variant="warning">Masquée</Badge> : <Badge variant="success">Visible</Badge>}
                                        </div>
                                        <p className="whitespace-pre-line break-words text-base text-foreground">{r.body}</p>
                                        {r.status === 'MASQUE' && r.hiddenReason && <p className="text-sm text-muted-foreground">{`Motif : ${r.hiddenReason}`}</p>}
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <p className="text-sm text-muted-foreground"><time dateTime={r.createdAt} className="tabular-nums">{formatDateTime(r.createdAt)}</time></p>
                                            {r.status === 'MASQUE' ? (
                                                <Button variant="secondary" size="sm" isLoading={busy && busyKey === `reply-${r.id}`} disabled={busy} onClick={() => void decide({ kind: 'reply', item: r }, false, null)}>Réafficher</Button>
                                            ) : (
                                                <Button variant="secondary" size="sm" onClick={() => { setDialogError(undefined); setHiding({ kind: 'reply', item: r }); }}>Masquer</Button>
                                            )}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}
                </>
            )}
            <ReasonDialog
                isOpen={hiding !== null}
                onClose={() => setHiding(null)}
                title={hiding?.kind === 'reply' ? 'Masquer cette réponse' : 'Masquer cet avis'}
                description="Il n’apparaîtra plus publiquement ni dans la note. Le motif est gardé au journal."
                label="Motif"
                minLength={5}
                maxLength={300}
                confirmLabel="Masquer"
                variant="danger"
                isLoading={busy}
                error={dialogError}
                onConfirm={(reason) => { if (hiding) void decide(hiding, true, reason); }}
            />
        </div>
    );
}

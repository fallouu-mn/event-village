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
 * Lot 13e (avis vérifiés) — derniers avis laissés sur les pages publiques. Le super-administrateur, ou un administrateur
 * qui valide les partenaires, masque un avis (motif obligatoire, journalisé) ou le réaffiche. Un avis masqué ne compte
 * plus dans la note de la page.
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
    eventTitle: string;
    author: string;
}

export default function AdminReviewsPage() {
    const toast = useToast();
    const [reviews, setReviews] = useState<AdminReview[] | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [hiding, setHiding] = useState<AdminReview | null>(null);
    const [busy, setBusy] = useState(false);
    const [dialogError, setDialogError] = useState<string | undefined>(undefined);

    const load = useCallback(async () => {
        setError(null);
        try {
            const r = await fetchJson<{ reviews: AdminReview[] }>('/api/admin/reviews');
            setReviews(r.reviews);
        } catch (err) {
            setError(errorMessage(err, 'Les avis n’ont pas pu être chargés.'));
        }
    }, []);
    useEffect(() => { void load(); }, [load]);

    const decide = async (review: AdminReview, hidden: boolean, reason: string | null): Promise<void> => {
        setBusy(true);
        setDialogError(undefined);
        try {
            await sendJson(`/api/admin/reviews/${review.id}`, 'PATCH', { hidden, reason });
            toast.success(hidden ? 'Avis masqué.' : 'Avis de nouveau visible.');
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

    return (
        <div className="space-y-6">
            <PageHeader title="Avis" description="Les 100 derniers avis laissés par des clients venus à un événement." />
            {error ? (
                <ErrorState title="Avis indisponibles" description={error} onRetry={() => void load()} />
            ) : !reviews ? (
                <Skeleton className="h-48 rounded-xl" />
            ) : reviews.length === 0 ? (
                <EmptyState title="Aucun avis pour le moment" description="Les avis apparaissent ici dès qu’un client en publie un." />
            ) : (
                <ul className="space-y-3">
                    {reviews.map((r) => (
                        <li key={r.id} className="space-y-2 rounded-xl border border-border bg-card p-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <p className="font-semibold text-foreground-strong">
                                    {r.partnerSlug ? (
                                        <Link href={`/p/${r.partnerSlug}`} className="underline underline-offset-4">{r.partnerName}</Link>
                                    ) : r.partnerName}
                                    <span className="font-normal text-muted-foreground">{` · ${r.eventTitle}`}</span>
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
                                    <Button variant="secondary" size="sm" isLoading={busy} onClick={() => void decide(r, false, null)}>Réafficher</Button>
                                ) : (
                                    <Button variant="secondary" size="sm" onClick={() => { setDialogError(undefined); setHiding(r); }}>Masquer</Button>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>
            )}
            <ReasonDialog
                isOpen={hiding !== null}
                onClose={() => setHiding(null)}
                title="Masquer cet avis"
                description="L’avis n’apparaîtra plus sur la page publique ni dans la note. Le motif est gardé au journal."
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

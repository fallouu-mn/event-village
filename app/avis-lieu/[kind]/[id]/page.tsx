'use client';

import { use, useEffect, useState } from 'react';
import { CheckCircle2, Star } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Field';
import { LinkButton } from '@/components/ui/LinkButton';
import { ErrorState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { cn } from '@/components/ui/cn';
import { errorMessage, sendJson } from '@/components/partner/fetch-json';
import { lightVibration } from '@/lib/ui/haptics';

/**
 * Lot « Finitions » — « Donner mon avis » sur une salle ou un établissement, depuis la cloche (invitation) ou le
 * détail de la réservation ou de la commande : 1 à 5 étoiles, 500 caractères, une fois par réservation ou commande,
 * dans les 90 jours. Le serveur vérifie tout ; le texte passe par la modération (aucun numéro ni e-mail).
 */
interface Eligibility {
    eligible: boolean;
    reason: string | null;
    place_name: string | null;
    partner_name: string | null;
    partner_slug: string | null;
    hall_id: string | null;
    venue_id: string | null;
    review: { rating: number; comment: string | null } | null;
}

const REASONS: Record<string, string> = {
    ALREADY_REVIEWED: 'Vous avez déjà donné votre avis. Merci !',
    NOT_HELD: 'Un avis se donne après votre venue : cette réservation ou commande ne la prouve pas.',
    NOT_FINISHED: 'Vous pourrez donner votre avis après la fin de la réservation.',
    TOO_LATE: 'Les avis se donnent dans les 90 jours qui suivent.',
    PARTNER_UNAVAILABLE: 'Les avis sur ce lieu ne sont pas ouverts pour le moment.',
    OWN_PLACE: 'Vous ne pouvez pas donner un avis sur votre propre lieu.',
};

const RATING_WORDS = ['', 'Décevant', 'Moyen', 'Bien', 'Très bien', 'Excellent'];

export default function VenueReviewPage({ params }: { params: Promise<{ kind: string; id: string }> }) {
    const { kind, id } = use(params);
    const [info, setInfo] = useState<Eligibility | null>(null);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [attempt, setAttempt] = useState(0);
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [sent, setSent] = useState(false);

    useEffect(() => {
        let alive = true;
        setLoadError(null);
        fetch(`/api/venue-reviews/${encodeURIComponent(kind)}/${encodeURIComponent(id)}`, { cache: 'no-store' })
            .then(async (res) => {
                const body = (await res.json().catch(() => ({}))) as Eligibility & { error?: string };
                if (!res.ok) throw new Error(typeof body.error === 'string' ? body.error : 'Avis momentanément indisponible.');
                if (alive) setInfo(body);
            })
            .catch((err: unknown) => {
                console.error('[avis lieu] lecture impossible :', err instanceof Error ? err.message : String(err));
                if (alive) setLoadError(errorMessage(err, 'Avis momentanément indisponible.'));
            });
        return () => { alive = false; };
    }, [kind, id, attempt]);

    if (loadError) return <ErrorState title="L’avis n’a pas pu être ouvert" description={loadError} onRetry={() => setAttempt((n) => n + 1)} />;
    if (!info) {
        return (
            <div className="mx-auto max-w-xl space-y-4">
                <Skeleton className="h-10 w-2/3 rounded-lg" />
                <Skeleton className="h-48 rounded-xl" />
            </div>
        );
    }

    const about = [info.place_name, info.partner_name].filter(Boolean).join(' · ');
    const ficheHref = info.hall_id ? `/halls/${info.hall_id}` : info.venue_id ? `/tables/${info.venue_id}` : null;

    if (sent) {
        return (
            <section className="mx-auto max-w-xl space-y-4 rounded-xl border border-border bg-card p-6 text-center" role="status">
                <CheckCircle2 size={40} aria-hidden="true" className="mx-auto text-success-text" />
                <h1 className="text-2xl font-bold text-foreground-strong">Merci pour votre avis</h1>
                <p className="text-base text-muted-foreground">Il aide d’autres personnes à choisir leurs sorties.</p>
                <div className="flex flex-wrap justify-center gap-3">
                    {ficheHref && <LinkButton href={ficheHref}>Voir le lieu</LinkButton>}
                    {info.partner_slug && <LinkButton href={`/p/${info.partner_slug}#avis`} variant="secondary">{`Voir la page de ${info.partner_name ?? 'le prestataire'}`}</LinkButton>}
                </div>
            </section>
        );
    }

    const submit = async (): Promise<void> => {
        setError(null);
        if (rating < 1) { setError('Choisissez une note de 1 à 5 étoiles.'); return; }
        setBusy(true);
        try {
            await sendJson(`/api/venue-reviews/${encodeURIComponent(kind)}/${encodeURIComponent(id)}`, 'POST', { rating, comment: comment.trim() || null });
            lightVibration();
            setSent(true);
        } catch (err) {
            setError(errorMessage(err, 'Votre avis n’a pas pu être enregistré. Réessayez.'));
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="mx-auto max-w-xl space-y-6">
            <PageHeader title="Donner mon avis" description={about || undefined} back={{ href: ficheHref ?? '/', label: 'Retour' }} />
            {!info.eligible ? (
                <StatusBanner tone="info" title="Avis non disponible">
                    {REASONS[info.reason ?? ''] ?? 'Cet avis n’est pas disponible.'}
                </StatusBanner>
            ) : (
                <form
                    className="space-y-5 rounded-xl border border-border bg-card p-4 sm:p-6"
                    onSubmit={(e) => {
                        e.preventDefault();
                        void submit();
                    }}
                >
                    <fieldset className="space-y-2">
                        <legend className="text-base font-semibold text-foreground-strong">Votre note</legend>
                        <div role="radiogroup" aria-label="Note sur 5" className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((n) => (
                                <button
                                    key={n}
                                    type="button"
                                    role="radio"
                                    aria-checked={rating === n}
                                    aria-label={`${n} sur 5 : ${RATING_WORDS[n]}`}
                                    onClick={() => setRating(n)}
                                    className="ev-press flex h-12 w-12 items-center justify-center rounded-xl text-primary-text hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                    <Star size={30} aria-hidden="true" className={cn('transition-[fill,color] duration-fast', n <= rating ? 'fill-current' : 'text-border')} />
                                </button>
                            ))}
                        </div>
                        <p className="min-h-6 text-sm font-semibold text-foreground" aria-live="polite">{RATING_WORDS[rating] ?? ''}</p>
                    </fieldset>
                    <Textarea
                        label="Votre avis"
                        hint="Facultatif. 500 caractères au plus, sans numéro ni adresse."
                        rows={4}
                        maxLength={500}
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                    />
                    <p className="text-right text-sm tabular-nums text-muted-foreground">{`${comment.length} / 500`}</p>
                    {error && <p role="alert" className="text-sm font-medium text-danger-text">{error}</p>}
                    <Button type="submit" fullWidth isLoading={busy}>Publier mon avis</Button>
                    <p className="text-sm text-muted-foreground">Votre prénom et l’initiale de votre nom s’affichent avec votre avis.</p>
                </form>
            )}
        </div>
    );
}

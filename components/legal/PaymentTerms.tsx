'use client';

import React, { useEffect, useState } from 'react';
import { Info } from 'lucide-react';
import { NO_WITHDRAWAL_LABEL, needsNoWithdrawal, paymentTermsLines, sellerLine, type PaymentContext, type PaymentService } from '@/lib/legal/payment-terms';

/**
 * Lot « Légal A » (G2, G4, G21 ; décisions Q6, Q8, Q9) — encadré court avant chaque paiement : une icône, deux lignes
 * exactes selon le service (règles servies par le serveur, GET /api/legal/payment-context), le vendeur, « Voir les
 * conditions », puis les cases : « J'accepte les conditions générales » une fois par version (jamais cochée d'avance), et
 * pour un billet ou une table d'un événement « Je comprends qu'il n'y a pas de droit de rétractation » à chaque paiement.
 *
 * `onChange` reçoit l'état : `ready` (paiement permis) et `legal`, le champ à joindre au corps du paiement. Chargé à la
 * demande avec la fenêtre de paiement (jamais au premier affichage d'une page budgétée).
 */

export interface PaymentLegalState {
    ready: boolean;
    legal: { conditionsVersion: string | null; noWithdrawal: boolean } | null;
}

export function PaymentTerms({ service, id, venue, paysLater, onChange }: {
    service: PaymentService;
    /** Événement, réservation ou commande (selon le service) ; rien pour un abonnement. */
    id?: string | null;
    /** Établissement d'une commande pas encore créée. */
    venue?: string | null;
    /** Commande pas encore créée : une part restera à payer plus tard. */
    paysLater?: boolean;
    onChange: (state: PaymentLegalState) => void;
}) {
    const [ctx, setCtx] = useState<PaymentContext | null>(null);
    const [failed, setFailed] = useState(false);
    const [terms, setTerms] = useState(false);
    const [noWithdrawal, setNoWithdrawal] = useState(false);

    useEffect(() => {
        let alive = true;
        const q = new URLSearchParams({ service });
        if (id) q.set('id', id);
        if (venue) q.set('venue', venue);
        if (paysLater) q.set('later', '1');
        setFailed(false);
        fetch(`/api/legal/payment-context?${q.toString()}`, { cache: 'no-store', credentials: 'same-origin' })
            .then(async (res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return (await res.json()) as PaymentContext;
            })
            .then((c) => { if (alive) setCtx(c); })
            .catch((err: unknown) => {
                console.error('[PaymentTerms] conditions illisibles :', err instanceof Error ? err.message : String(err));
                if (alive) setFailed(true);
            });
        return () => { alive = false; };
    }, [service, id, venue, paysLater]);

    const needNw = needsNoWithdrawal(service);
    const ready = Boolean(ctx) && (ctx!.accepted || terms) && (!needNw || noWithdrawal);
    useEffect(() => {
        onChange({
            ready,
            legal: ctx ? { conditionsVersion: ctx.accepted ? null : ctx.conditionsVersion, noWithdrawal: needNw && noWithdrawal } : null,
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [ready, ctx, noWithdrawal, terms]);

    if (failed) {
        return (
            <p className="rounded-2xl border border-warning-border bg-warning-soft p-3 text-sm text-warning-text" role="alert">
                Les conditions de cet achat n’ont pas pu être chargées : fermez puis rouvrez la fenêtre de paiement.
            </p>
        );
    }
    if (!ctx) return <div className="h-24 animate-pulse rounded-2xl bg-muted" aria-hidden="true" />;

    const { title, lines } = paymentTermsLines(service, ctx);
    return (
        <div className="space-y-3" data-testid="payment-terms">
            <div className="flex gap-3 rounded-2xl border border-border bg-muted/60 p-3">
                <Info size={18} aria-hidden="true" className="mt-0.5 flex-shrink-0 text-primary-text" />
                <div className="min-w-0 space-y-1 text-sm leading-snug">
                    <p className="font-semibold text-foreground-strong">{title}</p>
                    {lines.map((l) => <p key={l} className="text-foreground">{l}</p>)}
                    <p className="text-muted-foreground">{sellerLine(service, ctx.seller)}</p>
                    <a href="/conditions" target="_blank" rel="noopener" className="inline-flex min-h-11 items-center font-semibold text-primary-text underline underline-offset-4">
                        Voir les conditions
                    </a>
                </div>
            </div>
            {!ctx.accepted && (
                <label className="flex min-h-11 cursor-pointer items-start gap-3 text-sm text-foreground">
                    <input
                        type="checkbox"
                        checked={terms}
                        onChange={(e) => setTerms(e.target.checked)}
                        className="mt-0.5 h-5 w-5 flex-shrink-0 rounded border-input accent-primary"
                        data-testid="accept-conditions"
                    />
                    <span>J’accepte les <a href="/conditions" target="_blank" rel="noopener" className="font-semibold text-primary-text underline underline-offset-4">conditions générales</a> (version {ctx.conditionsVersion}).</span>
                </label>
            )}
            {needNw && (
                <label className="flex min-h-11 cursor-pointer items-start gap-3 text-sm text-foreground">
                    <input
                        type="checkbox"
                        checked={noWithdrawal}
                        onChange={(e) => setNoWithdrawal(e.target.checked)}
                        className="mt-0.5 h-5 w-5 flex-shrink-0 rounded border-input accent-primary"
                        data-testid="accept-no-withdrawal"
                    />
                    <span>{NO_WITHDRAWAL_LABEL}.</span>
                </label>
            )}
        </div>
    );
}

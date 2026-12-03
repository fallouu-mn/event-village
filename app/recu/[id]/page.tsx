'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Download, Printer, ReceiptText } from 'lucide-react';
import { ErrorState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { errorMessage, fetchJson } from '@/components/partner/fetch-json';
import { formatDateTime, formatFcfa } from '@/lib/format';
import { eventVillageIdentity, operatorText, receiptSellerText, receiptStatusText, type Receipt } from '@/lib/legal/receipt';

/**
 * Lot « Légal A » (G5 ; décisions Q6 et Q16) — reçu d'un paiement, sobre et imprimable. Tout vient du serveur
 * (GET /api/payments/<id>/receipt, préparé en base) : aucun montant calculé ici. PDF téléchargeable, impression propre
 * (menus et pied de page masqués).
 */

const PRINT_CSS = '@media print{header,nav,footer,aside,[data-receipt-chrome]{display:none!important}main{padding:0!important;max-width:none!important}}';

export default function ReceiptPage() {
    const params = useParams<{ id: string }>();
    const id = typeof params?.id === 'string' ? params.id : '';
    const [r, setR] = useState<Receipt | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let alive = true;
        fetchJson<Receipt>(`/api/payments/${encodeURIComponent(id)}/receipt`)
            .then((data) => { if (alive) setR(data); })
            .catch((err: unknown) => { if (alive) setError(errorMessage(err, 'Reçu introuvable.')); });
        return () => { alive = false; };
    }, [id]);

    if (error) return <ErrorState title="Reçu introuvable" description={error} onRetry={() => window.location.reload()} />;
    if (!r) return <div className="mx-auto max-w-2xl space-y-3 py-8"><Skeleton className="h-10 w-1/2" /><Skeleton className="h-72 w-full" /></div>;

    const partner = r.target !== 'SUBSCRIPTION' && r.target !== 'PROMOTION' && r.seller;
    return (
        <div className="mx-auto w-full max-w-2xl space-y-5 py-4 sm:py-8">
            <style>{PRINT_CSS}</style>
            <div className="flex flex-wrap items-center justify-between gap-3" data-receipt-chrome="">
                <h1 className="flex items-center gap-2 text-2xl font-bold text-foreground-strong">
                    <ReceiptText size={24} aria-hidden="true" className="text-primary-text" />
                    Reçu
                </h1>
                <div className="flex gap-2">
                    <a href={`/api/payments/${encodeURIComponent(r.payment_id)}/receipt?format=pdf`} download className="inline-flex min-h-11 items-center gap-2 rounded-2xl border border-border bg-card px-3 text-sm font-semibold text-foreground-strong hover:border-primary-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                        <Download size={16} aria-hidden="true" />
                        PDF
                    </a>
                    <button type="button" onClick={() => window.print()} className="inline-flex min-h-11 items-center gap-2 rounded-2xl border border-border bg-card px-3 text-sm font-semibold text-foreground-strong hover:border-primary-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                        <Printer size={16} aria-hidden="true" />
                        Imprimer
                    </button>
                </div>
            </div>

            <article className="space-y-5 rounded-3xl border border-border bg-card p-5 sm:p-7" data-testid="receipt">
                <header className="space-y-1 border-b border-border pb-4">
                    <p className="text-sm text-muted-foreground">Reçu n° <span className="font-semibold tabular-nums text-foreground-strong">{r.receipt_number}</span></p>
                    <p className="text-sm text-muted-foreground">Commande n° <span className="break-all font-semibold tabular-nums text-foreground-strong">{r.order_number}</span></p>
                    <p className="text-sm text-muted-foreground">Payé le {formatDateTime(r.paid_at)} — <span className="font-semibold text-foreground-strong">{receiptStatusText(r)}</span></p>
                </header>

                <section className="space-y-1">
                    <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Vendu par</h2>
                    <p className="text-base font-semibold text-foreground-strong">{receiptSellerText(r)}</p>
                    {partner && <p className="text-sm text-muted-foreground">Event Village agit au nom et pour le compte du vendeur. Les frais de service sont vendus par Event Village.</p>}
                </section>

                <section className="space-y-2">
                    <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Détail</h2>
                    <ul className="space-y-1.5 text-sm">
                        {r.lines.map((l, i) => (
                            l.kind === 'HEADING' ? <li key={i} className="pt-1 font-semibold text-foreground-strong">{l.label}</li>
                                : l.kind === 'NOTE' ? <li key={i} className="text-muted-foreground">{l.label}</li>
                                    : (
                                        <li key={i} className="flex items-baseline justify-between gap-3">
                                            <span className="min-w-0 break-words text-foreground">{l.quantity && l.quantity > 1 ? `${l.quantity} × ` : ''}{l.label}</span>
                                            {typeof l.amount === 'number' && <span className="whitespace-nowrap tabular-nums text-foreground-strong">{formatFcfa(l.amount)}</span>}
                                        </li>
                                    )
                        ))}
                    </ul>
                </section>

                <dl className="space-y-1.5 border-t border-border pt-4 text-sm">
                    {partner && (
                        <>
                            <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Part du vendeur</dt><dd className="tabular-nums text-foreground-strong">{formatFcfa(r.amounts.seller_part)}</dd></div>
                            <div className="flex justify-between gap-3">
                                <dt className="text-muted-foreground">Frais de service Event Village{r.amounts.service_fee_rate !== null ? ` (${String(r.amounts.service_fee_rate).replace('.', ',')} %)` : ''}</dt>
                                <dd className="tabular-nums text-foreground-strong">{formatFcfa(r.amounts.service_fee)}</dd>
                            </div>
                        </>
                    )}
                    <div className="flex justify-between gap-3 border-t border-border pt-2">
                        <dt className="font-semibold text-foreground-strong">{r.vat.applicable ? 'Montant TTC' : 'Total payé'}</dt>
                        <dd className="text-lg font-bold tabular-nums text-foreground-strong" data-testid="receipt-total">{formatFcfa(r.amounts.total)}</dd>
                    </div>
                    {r.vat.applicable && (
                        <div className="flex justify-between gap-3">
                            <dt className="text-muted-foreground">dont TVA {String(r.vat.rate).replace('.', ',')} % sur ce que vend Event Village</dt>
                            <dd className="tabular-nums text-foreground-strong" data-testid="receipt-vat">{formatFcfa(r.vat.amount)}</dd>
                        </div>
                    )}
                    {r.amounts.refunded > 0 && (
                        <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Déjà remboursé</dt><dd className="tabular-nums text-foreground-strong">{formatFcfa(r.amounts.refunded)}</dd></div>
                    )}
                </dl>

                <p className="text-sm text-foreground">Moyen de paiement : {operatorText(r.operator, r.payer_phone_end)}</p>

                <footer className="space-y-0.5 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
                    {eventVillageIdentity(r).map((l) => <p key={l}>{l}</p>)}
                </footer>
            </article>
        </div>
    );
}

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, LogIn, ReceiptText, RotateCcw, Wallet } from 'lucide-react';
import { useAuth } from '@/components/providers/AuthProvider';
import { useServerData } from '@/components/partner/useServerData';
import { Badge, type BadgeVariant } from '@/components/ui/Badge';
import { EmptyState, ErrorState } from '@/components/ui/EmptyState';
import { KpiCard } from '@/components/ui/KpiCard';
import { PageHeader } from '@/components/ui/PageHeader';
import { Pagination } from '@/components/ui/Pagination';
import { formatDateTime, formatFcfa } from '@/lib/format';
import Loading from './loading';

/**
 * Mes paiements (lot 9, tâche 9.2, contrat 4.3 et 5.3) : liste paginée par le serveur et totaux calculés par lui.
 * Chaque ligne est un lien vers la page de statut ; l'identifiant ne sert qu'à ce lien, jamais à l'affichage.
 * Date, libellé, montant, opérateur et statut viennent déjà traduits de la route.
 *
 * Une seule liste pour toutes les largeurs : DataList rendrait deux fois chaque lien, le premier masqué sur mobile.
 * Design 1b (point 8) : « Remboursement en cours » dès qu'un billet du paiement l'est (demande faite, argent pas encore
 * versé : décidé par la route) ; pastille orange (en attente), liste en cascade, pression au toucher.
 */

interface PaymentRow {
  id: string;
  created_at: string;
  amount: number;
  refunded_amount: number;
  operator_label: string;
  status_label: string;
  target_label: string;
  event_title: string | null;
  /** Lot « Légal A » (G5) : reçu disponible (paiement en ligne abouti). */
  has_receipt?: boolean;
}

interface PaymentsResponse {
  items: PaymentRow[];
  page: number;
  page_size: number;
  total_count: number;
  total_paid: number;
  total_refunded: number;
}

/** Ton de la pastille selon le libellé servi par la route ; le libellé reste toujours écrit. */
const STATUS_VARIANTS: Record<string, BadgeVariant> = {
  Confirmé: 'success',
  'En attente': 'warning',
  Échoué: 'danger',
  // Design 1b (point 8) : dès qu'un billet du paiement est en remboursement (règle de GET /api/account/payments)
  'Remboursement en cours': 'warning',
  Remboursé: 'info',
  'Remboursé en partie': 'info',
};

export default function PaymentsPage() {
  const { isAuthenticated, isLoading: isAuthLoading } = useAuth();
  const [page, setPage] = useState(1);
  const { data, error, loading, refreshing, reload } = useServerData<PaymentsResponse>(
    isAuthenticated ? `/api/account/payments?page=${page}` : null,
  );

  if (isAuthLoading) return <Loading />;

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-lg pb-24 pt-6 lg:pb-12">
        <EmptyState
          icon={<LogIn size={28} />}
          title="Connectez-vous pour voir vos paiements"
          description="L’historique de vos paiements et de vos remboursements est lié à votre compte."
          actionLabel="Se connecter"
          actionHref="/login?redirect=%2Fprofile%2Fpayments"
        />
      </div>
    );
  }

  const header = <PageHeader title="Mes paiements" back={{ href: '/profile', label: 'Mon profil' }} />;

  if (error && !data) {
    return (
      <div className="mx-auto max-w-2xl pb-24 lg:pb-12">
        {header}
        <ErrorState title="Vos paiements n’ont pas pu être chargés" description={error} onRetry={() => void reload()} isRetrying={refreshing || loading} />
      </div>
    );
  }

  if (loading || !data) return <Loading />;

  return (
    <div className="mx-auto max-w-2xl space-y-5 pb-24 lg:pb-12">
      {header}

      {data.total_count === 0 ? (
        <EmptyState
          icon={<ReceiptText size={28} />}
          title="Aucun paiement pour le moment"
          description="Vos paiements apparaîtront ici dès votre premier achat."
          actionLabel="Découvrir les événements"
          actionHref="/explore"
        />
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            <KpiCard label="Total payé" value={formatFcfa(data.total_paid)} tone="brand" icon={<Wallet size={18} />} />
            <KpiCard label="Total remboursé" value={formatFcfa(data.total_refunded)} tone="info" icon={<RotateCcw size={18} />} />
          </div>

          <ul className="ev-stagger space-y-3" aria-label="Liste de vos paiements">
            {data.items.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/paiement/${item.id}`}
                  className="ev-press group flex min-h-11 items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm transition-colors duration-200 hover:border-primary-text/40 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="min-w-0 flex-1 space-y-1">
                    <span className="block break-words text-sm font-semibold text-foreground-strong group-hover:text-primary-text">{item.event_title ?? item.target_label}</span>
                    <span className="block text-sm text-muted-foreground">
                      <time dateTime={item.created_at} className="tabular-nums">{formatDateTime(item.created_at)}</time>
                    </span>
                    <span className="block text-sm text-muted-foreground">{item.operator_label}</span>
                    {item.refunded_amount > 0 && item.refunded_amount !== item.amount && (
                      <span className="block text-sm text-muted-foreground tabular-nums">{`Remboursé : ${formatFcfa(item.refunded_amount)}`}</span>
                    )}
                  </span>
                  <span className="flex flex-shrink-0 flex-col items-end gap-1.5">
                    <span className="text-sm font-bold text-foreground-strong tabular-nums">{formatFcfa(item.amount)}</span>
                    <Badge variant={STATUS_VARIANTS[item.status_label] ?? 'neutral'} className="whitespace-nowrap">{item.status_label}</Badge>
                  </span>
                  <ChevronRight size={18} className="flex-shrink-0 text-muted-foreground group-hover:text-primary-text" aria-hidden="true" />
                </Link>
                {item.has_receipt && (
                  <a href={`/recu/${item.id}`} className="mt-1 inline-flex min-h-11 items-center gap-1.5 px-1 text-sm font-semibold text-primary-text underline underline-offset-4">
                    <ReceiptText size={16} aria-hidden="true" />
                    Reçu
                  </a>
                )}
              </li>
            ))}
          </ul>

          <Pagination
            page={data.page}
            pageSize={data.page_size}
            total={data.total_count}
            onPageChange={setPage}
            isLoading={loading || refreshing}
            ariaLabel="Pagination de vos paiements"
          />
        </>
      )}
    </div>
  );
}

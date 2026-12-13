'use client';

import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Banknote, Download, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { DataList, type DataColumn } from '@/components/ui/DataList';
import { EmptyState, ErrorState } from '@/components/ui/EmptyState';
import { Select, TextInput } from '@/components/ui/Field';
import { PageHeader } from '@/components/ui/PageHeader';
import { Pagination } from '@/components/ui/Pagination';
import { Skeleton } from '@/components/ui/Skeleton';
import { useAuth } from '@/components/providers/AuthProvider';
import { permissionMissingMessage } from '@/lib/admin/permission-labels';
import { formatDateTime, formatFcfaPrecise, formatInteger } from '@/lib/format';

interface WithdrawalItem {
  id: string;
  createdAt: string;
  accountKind: string;
  ownerName: string;
  ownerPhone: string;
  grossAmount: number;
  feeAmount: number;
  netAmount: number;
  status: string;
  effectiveStatus: string;
}

const STATUS_LABELS: Record<string, string> = {
  PENDING: 'En attente',
  PROCESSING: 'En cours',
  PAID: 'Versé',
  REJECTED: 'Refusé',
  CANCELLED: 'Annulé',
};

const PAGE_SIZE = 20;

/** Lot 13g-1 (décision 6) — tous les retraits, filtres et export CSV (journalisé côté serveur). */
export default function AdminRetraitsPage() {
  const fieldId = useId();
  const { hasPermission, isLoading: authLoading } = useAuth();
  const canRead = !authLoading && (hasPermission('payments.read') || hasPermission('refunds.manage'));
  const [accountFilter, setAccountFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [page, setPage] = useState(1);
  const [items, setItems] = useState<WithdrawalItem[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const lastRequest = useRef(0);

  const filtersQuery = useCallback(() => {
    const params = new URLSearchParams();
    if (accountFilter !== 'ALL') params.set('account', accountFilter);
    if (statusFilter !== 'ALL') params.set('status', statusFilter);
    if (fromDate) params.set('from', fromDate);
    if (toDate) params.set('to', toDate);
    return params;
  }, [accountFilter, statusFilter, fromDate, toDate]);

  const fetchItems = useCallback(async () => {
    const request = ++lastRequest.current;
    setIsLoading(true);
    setLoadError(false);
    try {
      const params = filtersQuery();
      params.set('page', String(page));
      const res = await fetch(`/api/admin/withdrawals?${params.toString()}`, { cache: 'no-store' });
      const body = await res.json().catch(() => null);
      if (!res.ok || !Array.isArray(body?.items)) throw new Error(`lecture refusée, HTTP ${res.status}`);
      if (request === lastRequest.current) {
        setItems(body.items as WithdrawalItem[]);
        setTotal(typeof body.total === 'number' ? body.total : body.items.length);
      }
    } catch (err) {
      console.error('[AdminRetraits] erreur de chargement :', err);
      if (request === lastRequest.current) setLoadError(true);
    } finally {
      if (request === lastRequest.current) setIsLoading(false);
    }
  }, [filtersQuery, page]);

  useEffect(() => {
    if (canRead) void fetchItems();
  }, [fetchItems, canRead]);

  const exportCsv = () => {
    const params = filtersQuery();
    params.set('export', 'csv');
    window.open(`/api/admin/withdrawals?${params.toString()}`, '_blank', 'noopener');
  };

  const columns: DataColumn<WithdrawalItem>[] = [
    { key: 'date', header: 'Date', render: (w) => <time dateTime={w.createdAt} className="whitespace-nowrap tabular-nums text-muted-foreground">{formatDateTime(w.createdAt)}</time> },
    {
      key: 'owner', header: 'Bénéficiaire', className: 'min-w-[11rem]',
      render: (w) => (
        <span className="flex min-w-0 flex-col">
          <span className="break-words font-semibold text-foreground-strong">{w.ownerName}</span>
          <span className="text-sm text-muted-foreground">{w.ownerPhone}</span>
        </span>
      ),
    },
    { key: 'account', header: 'Compte', render: (w) => (w.accountKind === 'ORGANISATEUR' ? 'Organisateur' : 'Parrainage') },
    {
      key: 'amount', header: 'Net versé', align: 'right',
      render: (w) => (
        <span className="flex flex-col items-end">
          <span className="font-semibold tabular-nums text-foreground-strong">{formatFcfaPrecise(w.netAmount)}</span>
          <span className="text-sm tabular-nums text-muted-foreground">brut {formatFcfaPrecise(w.grossAmount)} · frais {formatFcfaPrecise(w.feeAmount)}</span>
        </span>
      ),
    },
    { key: 'status', header: 'Statut', render: (w) => STATUS_LABELS[w.effectiveStatus] ?? w.effectiveStatus },
  ];

  const renderCard = (w: WithdrawalItem) => (
    <div className="flex flex-col gap-1 text-sm">
      <p className="font-semibold text-foreground-strong">{w.ownerName} <span className="font-normal text-muted-foreground">· {w.ownerPhone}</span></p>
      <p className="text-muted-foreground">{w.accountKind === 'ORGANISATEUR' ? 'Organisateur' : 'Parrainage'} · {formatDateTime(w.createdAt)}</p>
      <p className="tabular-nums"><span className="font-semibold text-foreground-strong">{formatFcfaPrecise(w.netAmount)}</span> · {STATUS_LABELS[w.effectiveStatus] ?? w.effectiveStatus}</p>
    </div>
  );

  return (
    <div className="flex flex-col gap-6 pb-16">
      <PageHeader
        title="Retraits"
        description="Tous les retraits des partenaires et des parrains, du plus récent au plus ancien."
        back={{ href: '/admin/dashboard', label: 'Accueil de l’administration' }}
        actions={!authLoading && canRead ? (
          <>
            <Button variant="secondary" size="sm" onClick={() => void fetchItems()} isLoading={isLoading} leftIcon={<RefreshCw size={16} aria-hidden="true" />}>
              Actualiser
            </Button>
            <Button variant="primary" size="sm" onClick={exportCsv} leftIcon={<Download size={16} aria-hidden="true" />}>
              Exporter (CSV)
            </Button>
          </>
        ) : undefined}
      />

      {!authLoading && !canRead ? (
        <p className="text-sm text-muted-foreground">{permissionMissingMessage('payments.read')}</p>
      ) : (
        <>
          <Card className="flex flex-col gap-4 p-4 sm:p-5 md:flex-row md:flex-wrap md:items-end">
            <Select
              id={`${fieldId}-compte`}
              label="Compte"
              value={accountFilter}
              onChange={(e) => { setAccountFilter(e.target.value); setPage(1); }}
              options={[
                { value: 'ALL', label: 'Tous les comptes' },
                { value: 'ORGANISATEUR', label: 'Organisateur' },
                { value: 'PARRAINAGE', label: 'Parrainage' },
              ]}
              fieldClassName="md:w-52"
            />
            <Select
              id={`${fieldId}-statut`}
              label="Statut enregistré"
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
              options={[
                { value: 'ALL', label: 'Tous les statuts' },
                ...Object.entries(STATUS_LABELS).map(([value, label]) => ({ value, label })),
              ]}
              fieldClassName="md:w-52"
            />
            <TextInput id={`${fieldId}-from`} label="Du" type="date" value={fromDate} onChange={(e) => { setFromDate(e.target.value); setPage(1); }} fieldClassName="md:w-44" />
            <TextInput id={`${fieldId}-to`} label="Au" type="date" value={toDate} min={fromDate || undefined} onChange={(e) => { setToDate(e.target.value); setPage(1); }} fieldClassName="md:w-44" />
            {!loadError && !isLoading && (
              <p className="text-sm text-muted-foreground md:ml-auto md:pb-3" aria-live="polite">
                <span className="font-semibold tabular-nums text-foreground-strong">{formatInteger(total)}</span> retrait{total > 1 ? 's' : ''}
              </p>
            )}
          </Card>

          {isLoading && items.length === 0 ? (
            <div role="status" aria-label="Chargement des retraits" className="flex flex-col gap-3">
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-20 w-full" />
            </div>
          ) : loadError ? (
            <ErrorState title="Retraits indisponibles" description="La lecture des retraits a échoué : réessayez." onRetry={() => void fetchItems()} isRetrying={isLoading} />
          ) : (
            <>
              <DataList
                items={items}
                columns={columns}
                getKey={(w) => w.id}
                caption="Retraits"
                renderCard={renderCard}
                breakpoint="xl"
                empty={<EmptyState icon={<Banknote size={28} />} title="Aucun retrait" description="Aucun retrait ne correspond à ces filtres." />}
              />
              <Pagination page={page} pageSize={PAGE_SIZE} total={total} onPageChange={setPage} ariaLabel="Pages des retraits" isLoading={isLoading} />
            </>
          )}
        </>
      )}
    </div>
  );
}

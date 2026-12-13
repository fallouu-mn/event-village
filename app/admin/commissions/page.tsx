'use client';

import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Download, HandCoins, RefreshCw } from 'lucide-react';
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

interface CommissionItem {
  id: string;
  createdAt: string;
  sponsorName: string;
  sponsorPhone: string;
  referredName: string;
  generation: string;
  type: string;
  amount: number;
  status: string;
}

const STATUS_LABELS: Record<string, string> = {
  PENDING: 'En attente',
  AVAILABLE: 'Disponible',
  PAID: 'Versée',
  CANCELLED: 'Annulée',
};

const PAGE_SIZE = 20;

/** Lot 13g-1 (décision 6) — toutes les commissions de parrainage, filtres et export CSV (journalisé). */
export default function AdminCommissionsPage() {
  const fieldId = useId();
  const { hasPermission, isLoading: authLoading } = useAuth();
  const canRead = !authLoading && (hasPermission('payments.read') || hasPermission('referrals.manage'));
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [page, setPage] = useState(1);
  const [items, setItems] = useState<CommissionItem[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const lastRequest = useRef(0);

  const filtersQuery = useCallback(() => {
    const params = new URLSearchParams();
    if (statusFilter !== 'ALL') params.set('status', statusFilter);
    if (fromDate) params.set('from', fromDate);
    if (toDate) params.set('to', toDate);
    return params;
  }, [statusFilter, fromDate, toDate]);

  const fetchItems = useCallback(async () => {
    const request = ++lastRequest.current;
    setIsLoading(true);
    setLoadError(false);
    try {
      const params = filtersQuery();
      params.set('page', String(page));
      const res = await fetch(`/api/admin/commissions?${params.toString()}`, { cache: 'no-store' });
      const body = await res.json().catch(() => null);
      if (!res.ok || !Array.isArray(body?.items)) throw new Error(`lecture refusée, HTTP ${res.status}`);
      if (request === lastRequest.current) {
        setItems(body.items as CommissionItem[]);
        setTotal(typeof body.total === 'number' ? body.total : body.items.length);
      }
    } catch (err) {
      console.error('[AdminCommissions] erreur de chargement :', err);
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
    window.open(`/api/admin/commissions?${params.toString()}`, '_blank', 'noopener');
  };

  const columns: DataColumn<CommissionItem>[] = [
    { key: 'date', header: 'Date', render: (c) => <time dateTime={c.createdAt} className="whitespace-nowrap tabular-nums text-muted-foreground">{formatDateTime(c.createdAt)}</time> },
    {
      key: 'sponsor', header: 'Parrain', className: 'min-w-[11rem]',
      render: (c) => (
        <span className="flex min-w-0 flex-col">
          <span className="break-words font-semibold text-foreground-strong">{c.sponsorName}</span>
          <span className="text-sm text-muted-foreground">{c.sponsorPhone}</span>
        </span>
      ),
    },
    { key: 'referred', header: 'Filleul', render: (c) => c.referredName },
    { key: 'generation', header: 'Génération', render: (c) => `${c.generation} · ${c.type}` },
    { key: 'amount', header: 'Montant', align: 'right', render: (c) => <span className="font-semibold tabular-nums text-foreground-strong">{formatFcfaPrecise(c.amount)}</span> },
    {
      key: 'status', header: 'Statut',
      render: (c) => {
        const statusLabel = STATUS_LABELS[c.status] ?? 'Statut inconnu';
        return statusLabel;
      },
    },
  ];

  const renderCard = (c: CommissionItem) => {
    const statusLabel = STATUS_LABELS[c.status] ?? 'Statut inconnu';
    return (
      <div className="flex flex-col gap-1 text-sm">
        <p className="font-semibold text-foreground-strong">{c.sponsorName} <span className="font-normal text-muted-foreground">· {c.sponsorPhone}</span></p>
        <p className="text-muted-foreground">Pour {c.referredName} · {c.generation} · {formatDateTime(c.createdAt)}</p>
        <p className="tabular-nums"><span className="font-semibold text-foreground-strong">{formatFcfaPrecise(c.amount)}</span> · {statusLabel}</p>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-6 pb-16">
      <PageHeader
        title="Commissions de parrainage"
        description="Toutes les commissions générées, du plus récent au plus ancien."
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
              id={`${fieldId}-statut`}
              label="Statut"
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
                <span className="font-semibold tabular-nums text-foreground-strong">{formatInteger(total)}</span> commission{total > 1 ? 's' : ''}
              </p>
            )}
          </Card>

          {isLoading && items.length === 0 ? (
            <div role="status" aria-label="Chargement des commissions" className="flex flex-col gap-3">
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-20 w-full" />
            </div>
          ) : loadError ? (
            <ErrorState title="Commissions indisponibles" description="La lecture des commissions a échoué : réessayez." onRetry={() => void fetchItems()} isRetrying={isLoading} />
          ) : (
            <>
              <DataList
                items={items}
                columns={columns}
                getKey={(c) => c.id}
                caption="Commissions de parrainage"
                renderCard={renderCard}
                breakpoint="xl"
                empty={<EmptyState icon={<HandCoins size={28} />} title="Aucune commission" description="Aucune commission ne correspond à ces filtres." />}
              />
              <Pagination page={page} pageSize={PAGE_SIZE} total={total} onPageChange={setPage} ariaLabel="Pages des commissions" isLoading={isLoading} />
            </>
          )}
        </>
      )}
    </div>
  );
}

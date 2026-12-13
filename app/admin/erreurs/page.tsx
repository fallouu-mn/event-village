'use client';

import { useCallback, useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { DataList, type DataColumn } from '@/components/ui/DataList';
import { EmptyState, ErrorState } from '@/components/ui/EmptyState';
import { PageHeader } from '@/components/ui/PageHeader';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatDateTime, formatInteger } from '@/lib/format';

interface AppErrorGroup {
  id: string;
  source: string;
  error_name: string;
  message: string;
  path: string | null;
  count: number;
  first_seen_at: string;
  last_seen_at: string;
}

/**
 * Lot « Préparation de la production » — suivi des erreurs, réservé au
 * super-administrateur (la route répond 403 sinon). Les messages affichés
 * sont ceux déjà assainis à l'enregistrement : jamais de numéro, d'e-mail,
 * de code ni de jeton. Une erreur nouvelle ou un seuil franchi a déjà
 * alerté les administrateurs (cloche et e-mail ; SMS seulement en pic).
 * Chaque ligne porte l'ancre `erreur-<groupe>` visée par les liens des avis.
 */
export default function AdminErreursPage() {
  const [groups, setGroups] = useState<AppErrorGroup[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);
  const [loadError, setLoadError] = useState(false);

  const load = useCallback(async () => {
    setIsLoading(true);
    setLoadError(false);
    setForbidden(false);
    try {
      const res = await fetch('/api/admin/errors?limit=100');
      if (res.status === 403) {
        setForbidden(true);
        return;
      }
      if (!res.ok) throw new Error(`lecture refusée, HTTP ${res.status}`);
      const data = (await res.json()) as { groups?: AppErrorGroup[] };
      setGroups(data.groups ?? []);
    } catch {
      setLoadError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const columns: DataColumn<AppErrorGroup>[] = [
    {
      key: 'source',
      header: 'Source',
      render: (group) => (
        <span id={`erreur-${group.id}`} className="block scroll-mt-24">
          {group.source === 'CLIENT' ? 'Navigateur' : 'Serveur'}
        </span>
      ),
    },
    {
      key: 'erreur',
      header: 'Erreur',
      render: (group) => (
        <span>
          <span className="font-semibold">{group.error_name}</span>
          <span className="block">{group.message}</span>
          {group.path ? <span className="block opacity-70">{group.path}</span> : null}
        </span>
      ),
    },
    {
      key: 'occurrences',
      header: 'Occurrences',
      render: (group) => <span className="tabular-nums">{formatInteger(group.count)}</span>,
    },
    {
      key: 'derniere',
      header: 'Dernière apparition',
      render: (group) => <span className="tabular-nums">{formatDateTime(group.last_seen_at)}</span>,
    },
  ];

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6">
      <PageHeader
        title="Suivi des erreurs"
        description="Erreurs du serveur et des navigateurs, regroupées par type. Une erreur nouvelle alerte les administrateurs par la cloche et par e-mail ; un pic ajoute un SMS groupé."
        actions={
          <Button type="button" variant="secondary" size="sm" onClick={() => void load()}>
            <RefreshCw aria-hidden="true" /> Réessayer
          </Button>
        }
      />
      {forbidden ? (
        <Card>
          <p>Le suivi des erreurs est réservé au super-administrateur.</p>
        </Card>
      ) : loadError ? (
        <ErrorState onRetry={() => void load()} />
      ) : isLoading ? (
        <Skeleton />
      ) : groups.length === 0 ? (
        <EmptyState title="Aucune erreur enregistrée" description="Aucune erreur n'a été remontée pour le moment." />
      ) : (
        <DataList
          items={groups}
          columns={columns}
          getKey={(group) => group.id}
          caption="Erreurs regroupées par type"
          breakpoint="xl"
        />
      )}
    </main>
  );
}

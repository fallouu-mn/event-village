'use client';

import { useCallback, useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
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
        <Card>
          <p>Le suivi des erreurs est momentanément indisponible. Réessayez dans un instant.</p>
        </Card>
      ) : isLoading ? (
        <Skeleton />
      ) : groups.length === 0 ? (
        <Card>
          <p>Aucune erreur enregistrée pour le moment.</p>
        </Card>
      ) : (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr>
                  <th scope="col" className="px-3 py-2">Source</th>
                  <th scope="col" className="px-3 py-2">Erreur</th>
                  <th scope="col" className="px-3 py-2">Occurrences</th>
                  <th scope="col" className="px-3 py-2">Dernière apparition</th>
                </tr>
              </thead>
              <tbody>
                {groups.map((group) => (
                  <tr key={group.id} id={`erreur-${group.id}`} className="scroll-mt-24 border-t">
                    <td className="px-3 py-2">{group.source === 'CLIENT' ? 'Navigateur' : 'Serveur'}</td>
                    <td className="px-3 py-2">
                      <span className="font-medium">{group.error_name}</span>
                      <span className="block">{group.message}</span>
                      {group.path ? <span className="block opacity-70">{group.path}</span> : null}
                    </td>
                    <td className="px-3 py-2">{formatInteger(group.count)}</td>
                    <td className="px-3 py-2">{formatDateTime(group.last_seen_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </main>
  );
}

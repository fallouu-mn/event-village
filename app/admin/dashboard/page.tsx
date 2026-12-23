'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  Award,
  Building2,
  DollarSign,
  RefreshCw,
  Ticket,
  Users,
} from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { KpiCard } from '@/components/ui/KpiCard';
import { Button } from '@/components/ui/Button';
import { LinkButton } from '@/components/ui/LinkButton';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { ErrorState } from '@/components/ui/EmptyState';
import { LiveIndicator } from '@/components/ui/LiveIndicator';
import { useToast } from '@/components/ui/Toast';
import { useAuth } from '@/components/providers/AuthProvider';
import { TodoToday } from '@/components/admin/TodoToday';
import { ADMIN_PERMISSIONS } from '@/lib/admin/permissions';
import { permissionMissingMessage } from '@/lib/admin/permission-labels';
import { useRealtimeRefresh } from '@/hooks/useRealtimeRefresh';
import { toastMessages } from '@/lib/messages/toast-messages';
import { formatDateTime, formatFcfaPrecise, formatInteger, formatTime } from '@/lib/format';

/**
 * Lot 13g-1 — tableau de bord de l'administration, dans cet ordre :
 *  1. « À faire maintenant » (TodoToday : une carte par file à traiter, rien d'autre quand tout est à jour) ;
 *  2. quatre chiffres clés de la période choisie (7 jours, 30 jours, ce mois-ci) avec variation par rapport
 *     à la période précédente comparable, lus sur GET /api/admin/metrics?period= ;
 *  3. ventes par jour (billets créés, jour de Dakar) et fil d'activité récente (admin_signals).
 * L'argent qui attend n'apparaît qu'une fois : dans la carte « À faire maintenant », qui mène à la page Finance.
 * Les candidatures vivent sur /admin/partners ; cette page n'en garde que la carte compteur de TodoToday.
 * Temps réel : une inscription de partenaire ou une soumission d'événement (admin_signals) recharge les
 * compteurs, sans recharger la page. L'indicateur d'en-tête dit l'heure de dernière lecture.
 */

type Phase = 'loading' | 'ready' | 'error';

type DashboardPeriod = '7d' | '30d' | 'month';

const PERIOD_OPTIONS: Array<{ key: DashboardPeriod; label: string }> = [
  { key: '7d', label: '7 jours' },
  { key: '30d', label: '30 jours' },
  { key: 'month', label: 'Ce mois-ci' },
];

interface AdminKPIs {
  earnedMonth: number | null;
  encashedMonth: number | null;
  month: { label: string; range: string };
  validatedPartners: number;
  pendingPartners: number;
  rejectedPartners: number;
  totalPartners: number;
  totalUsers: number;
  clientsCount: number;
  activeAmbassadors: number;
  period?: {
    key: string;
    label: string;
    range: string;
    previous: { label: string; range: string };
  };
  earned?: number | null;
  earnedPrevious?: number | null;
  ticketsSold?: number;
  ticketsSoldPrevious?: number;
  newUsers?: number;
  newUsersPrevious?: number;
  newPartners?: number;
  newPartnersPrevious?: number;
  salesByDay?: Array<{ day: string; count: number }>;
  recentActivity?: Array<{ kind: string; label: string; createdAt: string }>;
}

function readError(body: unknown): string | null {
  if (body && typeof body === 'object' && typeof (body as { error?: unknown }).error === 'string') {
    return (body as { error: string }).error;
  }
  return null;
}

/** Variation sur la période précédente comparable : « +12 % vs période précédente (X avant) », jamais de division par zéro. */
function variationText(current: number | undefined, previous: number | undefined, format: (n: number) => string): string {
  if (current === undefined || previous === undefined) return 'Variation indisponible.';
  if (previous === 0) return current === 0 ? 'Aucun sur les deux périodes.' : '0 sur la période précédente.';
  const pct = Math.round(((current - previous) / previous) * 100);
  const sign = pct > 0 ? `+${pct} %` : pct < 0 ? `−${Math.abs(pct)} %` : 'Stable';
  return `${sign} vs période précédente (${format(previous)} avant).`;
}

export default function AdminDashboardPage() {
  const toast = useToast();
  const { hasRole, hasPermission, isLoading: authLoading } = useAuth();
  // Finition 3b (E-29, E-34) : chaque bloc selon ses droits, décidé une fois la session lue (jamais de faux refus).
  const canReadStats = !authLoading && hasPermission('statistics.read');
  const seesMoney = hasRole('SUPERADMIN');

  const [periodKey, setPeriodKey] = useState<DashboardPeriod>('month');
  const [kpis, setKpis] = useState<AdminKPIs | null>(null);
  const [metricsPhase, setMetricsPhase] = useState<Phase>('loading');
  const [configWarning, setConfigWarning] = useState<string | null>(null);
  /** Lot 9 ter (R49) : heure du dernier chargement réussi des indicateurs ; les ventes ne sont pas suivies en temps réel. */
  const [lastLoadedAt, setLastLoadedAt] = useState<Date | null>(null);
  /** Relecture de « À faire maintenant » au bouton « Actualiser » et aux signaux temps réel. */
  const [todoSignal, setTodoSignal] = useState(0);

  const loadMetrics: (silent: boolean) => Promise<void> = useCallback(async (silent: boolean) => {
    if (!silent) setMetricsPhase('loading');
    try {
      const res = await fetch(`/api/admin/metrics?period=${periodKey}`, { cache: 'no-store' });
      const body = await res.json().catch(() => null);
      if (!res.ok || !body?.kpis) throw new Error(readError(body) ?? 'Indicateurs indisponibles');
      setKpis(body.kpis as AdminKPIs);
      setConfigWarning(typeof body.configWarning === 'string' ? body.configWarning : null);
      setMetricsPhase('ready');
      setLastLoadedAt(new Date());
    } catch (err) {
      console.error('[admin/dashboard] indicateurs en échec', err);
      if (silent) toast.error(toastMessages.admin.loadError, { onRetry: () => void loadMetrics(true) });
      else setMetricsPhase('error');
    }
  }, [toast, periodKey]);

  useEffect(() => {
    if (canReadStats) void loadMetrics(false);
  }, [loadMetrics, canReadStats]);

  const refreshAll = useCallback(async () => {
    setTodoSignal((n) => n + 1);
    if (canReadStats) await loadMetrics(true);
  }, [loadMetrics, canReadStats]);

  const { status: liveStatus } = useRealtimeRefresh({
    channelKey: 'admin-tableau-de-bord',
    // Lot 6 (contrat C6) : seuls les signaux de la file du tableau de bord rechargent la page ; les
    // signaux de la boîte d'envoi (échecs, volume de SMS) relèvent de la page Notifications.
    subscriptions: [{ table: 'admin_signals', event: 'INSERT', filter: 'kind=in.(EVENT_SUBMITTED,PARTNER_REGISTERED)' }],
    onSignal: refreshAll,
  });

  const salesByDay = kpis?.salesByDay ?? [];
  const salesTotal = salesByDay.reduce((sum, s) => sum + s.count, 0);
  const salesMax = Math.max(1, ...salesByDay.map((s) => s.count));
  const recentActivity = kpis?.recentActivity ?? [];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Tableau de bord"
        description="Dossiers à traiter et vue d’ensemble de la plateforme."
        actions={(
          <>
            <LiveIndicator status={liveStatus} salesLive={false} updatedTime={lastLoadedAt ? formatTime(lastLoadedAt) : null} />
            <Button variant="secondary" size="sm" leftIcon={<RefreshCw size={16} />} onClick={() => void refreshAll()}>
              Actualiser
            </Button>
          </>
        )}
      />

      {configWarning && (
        <StatusBanner tone="warning" title="Configuration à compléter">
          {configWarning}
        </StatusBanner>
      )}

      {/* Finition 3b (E-29) : « À faire maintenant » en tête, lu par une seule route serveur (lignes selon les droits) */}
      {!authLoading && <TodoToday signal={todoSignal} hasAnyRight={ADMIN_PERMISSIONS.some((perm) => hasPermission(perm))} isSuperadmin={hasRole('SUPERADMIN')} />}

      <section aria-labelledby="indicateurs" className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="indicateurs" className="text-lg font-bold tracking-tight text-foreground-strong">Indicateurs</h2>
          <div role="group" aria-label="Période des indicateurs" className="flex flex-wrap gap-2">
            {PERIOD_OPTIONS.map((option) => (
              <Button
                key={option.key}
                variant={periodKey === option.key ? 'primary' : 'secondary'}
                size="sm"
                aria-pressed={periodKey === option.key}
                onClick={() => setPeriodKey(option.key)}
              >
                {option.label}
              </Button>
            ))}
          </div>
        </div>
        {kpis?.period && (
          <p className="text-sm text-muted-foreground">
            {kpis.period.label} — {kpis.period.range}. Chaque variation compare à la période précédente comparable ({kpis.period.previous.range}).
          </p>
        )}
        {!authLoading && !canReadStats ? (
          <p className="text-sm text-muted-foreground">{permissionMissingMessage('statistics.read')}</p>
        ) : metricsPhase === 'error' && !kpis ? (
          <ErrorState
            title="Indicateurs indisponibles"
            description="Impossible de charger les indicateurs de la plateforme pour le moment. Réessayez dans un instant."
            onRetry={() => void loadMetrics(false)}
          />
        ) : (
          <>
            <div className={seesMoney ? 'grid gap-3 sm:grid-cols-2 lg:grid-cols-4' : 'grid gap-3 sm:grid-cols-2 lg:grid-cols-3'}>
              {/* Lot « Droits admin — A » (Q10) : les montants sont réservés au super-administrateur (la route ne les rend pas) */}
              {seesMoney && (
                <KpiCard
                  compact
                  label="Frais encaissés"
                  value={kpis ? formatFcfaPrecise(kpis.earned ?? 0) : '—'}
                  hint={kpis ? variationText(kpis.earned ?? undefined, kpis.earnedPrevious ?? undefined, formatFcfaPrecise) : undefined}
                  icon={<DollarSign size={18} />}
                  tone="brand"
                  loading={!kpis}
                />
              )}
              <KpiCard
                compact
                label="Billets vendus"
                value={kpis?.ticketsSold !== undefined ? formatInteger(kpis.ticketsSold) : '—'}
                hint={kpis ? variationText(kpis.ticketsSold, kpis.ticketsSoldPrevious, formatInteger) : undefined}
                icon={<Ticket size={18} />}
                tone="info"
                loading={!kpis}
              />
              <KpiCard
                compact
                label="Nouveaux comptes"
                value={kpis?.newUsers !== undefined ? formatInteger(kpis.newUsers) : '—'}
                hint={kpis ? variationText(kpis.newUsers, kpis.newUsersPrevious, formatInteger) : undefined}
                icon={<Users size={18} />}
                tone="success"
                loading={!kpis}
              />
              <KpiCard
                compact
                label="Nouveaux partenaires"
                value={kpis?.newPartners !== undefined ? formatInteger(kpis.newPartners) : '—'}
                hint={kpis ? variationText(kpis.newPartners, kpis.newPartnersPrevious, formatInteger) : undefined}
                icon={<Building2 size={18} />}
                loading={!kpis}
              />
            </div>

            <div className="grid gap-3 lg:grid-cols-3">
              <section aria-labelledby="ventes-par-jour" className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 sm:p-5 lg:col-span-2">
                <div>
                  <h3 id="ventes-par-jour" className="text-base font-semibold text-foreground-strong">Ventes par jour</h3>
                  <p className="text-sm text-muted-foreground">Billets créés chaque jour de la période (heure de Dakar).</p>
                </div>
                {salesTotal > 0 && salesByDay.length > 0 ? (
                  <>
                    <div
                      role="img"
                      aria-label={`Ventes par jour : ${formatInteger(salesTotal)} billets du ${salesByDay[0].day} au ${salesByDay[salesByDay.length - 1].day}`}
                      className="flex h-36 items-end gap-1"
                    >
                      {salesByDay.map((s) => (
                        <div
                          key={s.day}
                          title={`${s.day} : ${formatInteger(s.count)} billet(s)`}
                          className="min-w-0 flex-1 rounded-t bg-primary-soft"
                          style={{ height: `${Math.max(3, Math.round((s.count / salesMax) * 100))}%` }}
                        />
                      ))}
                    </div>
                    <div className="flex items-center justify-between gap-3 text-sm tabular-nums text-muted-foreground">
                      <span>{salesByDay[0].day}</span>
                      <span className="font-semibold text-foreground-strong">{formatInteger(salesTotal)} billet(s)</span>
                      <span>{salesByDay[salesByDay.length - 1].day}</span>
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-muted-foreground">Aucun billet vendu sur cette période.</p>
                )}
              </section>

              <section aria-labelledby="activite-recente" className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 sm:p-5">
                <h3 id="activite-recente" className="text-base font-semibold text-foreground-strong">Activité récente</h3>
                {recentActivity.length > 0 ? (
                  <ul className="flex flex-col gap-3">
                    {recentActivity.map((a, i) => (
                      <li key={`${a.kind}-${a.createdAt}-${i}`} className="flex items-start gap-2.5 text-sm">
                        <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-primary-text" aria-hidden="true" />
                        <span className="min-w-0">
                          <span className="break-words font-medium text-foreground-strong">{a.label}</span>{' '}
                          <time dateTime={a.createdAt} className="whitespace-nowrap tabular-nums text-muted-foreground">{formatDateTime(a.createdAt)}</time>
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground">Aucune activité récente.</p>
                )}
              </section>
            </div>
          </>
        )}
      </section>

      {/* Finition 3b (E-34) : candidatures seulement avec partners.read (la route décide toujours) */}
      <section aria-labelledby="raccourcis" className="flex flex-col gap-3">
        <h2 id="raccourcis" className="text-lg font-bold tracking-tight text-foreground-strong">Raccourcis</h2>
        <div className="flex flex-wrap gap-2">
          <LinkButton href="/admin/referral" variant="secondary" leftIcon={<Award size={16} />}>
            Parrainage et ambassadeurs
          </LinkButton>
          {hasRole('SUPERADMIN') && (
            <LinkButton href="/admin/audit" variant="secondary" leftIcon={<Activity size={16} />}>
              Journal d’audit
            </LinkButton>
          )}
          <LinkButton href="/admin/services" variant="secondary" leftIcon={<Building2 size={16} />}>
            Catalogues et services
          </LinkButton>
        </div>
      </section>

    </div>
  );
}

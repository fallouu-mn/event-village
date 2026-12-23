'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Building2,
  CheckCircle2,
  ExternalLink,
  Eye,
  FileText,
  Mail,
  MapPin,
  PauseCircle,
  Phone,
  PlayCircle,
  RefreshCw,
  XCircle,
} from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Tabs, TabPanel, useTabParam, type TabItem } from '@/components/ui/Tabs';
import { DataList, type DataColumn } from '@/components/ui/DataList';
import { Badge, type BadgeVariant } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { ReasonDialog } from '@/components/ui/ReasonDialog';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { EmptyState, ErrorState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { useToast } from '@/components/ui/Toast';
import { useAuth } from '@/components/providers/AuthProvider';
import { PartnerStatusDialog, type PartnerStatusResult, type PartnerStatusTarget } from '@/components/admin/PartnerStatusDialog';
import { permissionMissingMessage } from '@/lib/admin/permission-labels';
import { useRealtimeRefresh } from '@/hooks/useRealtimeRefresh';
import { toastMessages } from '@/lib/messages/toast-messages';
import { formatDateTime, formatInteger, toDakarDateTimeLocal } from '@/lib/format';
import { noticesText } from '@/lib/admin/confirmations';

/**
 * Lot 13g-1 — candidatures des partenaires, extraites du tableau de bord vers leur page
 * (/admin/partners) : le tableau de bord ne garde qu'une carte compteur dans « À faire maintenant ».
 * Comportement inchangé : file par statut (GET /api/admin/partners), dossier avec pièces KYC
 * (URL signée à la demande), valider/refuser/suspendre/réactiver avec motif journalisé.
 * Lien profond `?partenaires=EN_ATTENTE&dossier=<partnerId>` : la fiche s'ouvre.
 */

interface PartnerActivity {
  activity_type: string;
  is_active: boolean;
}

interface PartnerUser {
  id: string;
  first_name: string | null;
  last_name: string | null;
  phone: string | null;
  email: string | null;
}

interface PartnerItem {
  id: string;
  user_id: string;
  company_name: string;
  commercial_name?: string | null;
  description?: string | null;
  address?: string | null;
  city?: string | null;
  phone?: string | null;
  email?: string | null;
  id_card_url?: string | null;
  business_doc_url?: string | null;
  is_verified: boolean;
  phone_verified?: boolean | null;
  ninea?: string | null;
  rccm?: string | null;
  resubmitted_at?: string | null;
  rejection_reason?: string | null;
  status: string;
  created_at: string;
  users?: PartnerUser | null;
  partner_activities?: PartnerActivity[] | null;
}

type Phase = 'loading' | 'ready' | 'error';

const ACTIVITY_LABELS: Record<string, string> = {
  RESTAURANT: 'Restaurant',
  TRAITEUR: 'Traiteur',
  SALLE: 'Salle de fête',
  ORGANISATEUR: 'Organisateur',
  PRESTATAIRE: 'Prestataire',
  PATISSERIE: 'Pâtisserie',
  ETABLISSEMENT_ALIMENTAIRE: 'Alimentaire',
  AUTRE: 'Autre',
};

const PARTNER_STATUS: Record<string, { label: string; variant: BadgeVariant }> = {
  EN_ATTENTE: { label: 'En attente', variant: 'warning' },
  VALIDE: { label: 'Validé', variant: 'success' },
  REJETE: { label: 'Refusé', variant: 'danger' },
  SUSPENDU: { label: 'Suspendu', variant: 'danger' },
};

const PARTNER_TABS = ['EN_ATTENTE', 'VALIDE', 'REJETE', 'ALL'] as const;
type PartnerTab = (typeof PARTNER_TABS)[number];
const PARTNERS_ID_PREFIX = 'admin-partenaires';

function partnerStatus(status: string): { label: string; variant: BadgeVariant } {
  return PARTNER_STATUS[status] ?? { label: 'Statut inconnu', variant: 'neutral' };
}

function readError(body: unknown): string | null {
  if (body && typeof body === 'object' && typeof (body as { error?: unknown }).error === 'string') {
    return (body as { error: string }).error;
  }
  return null;
}

function managerName(p: PartnerItem): string {
  const name = p.users ? `${p.users.first_name ?? ''} ${p.users.last_name ?? ''}`.trim() : '';
  return name || 'Non renseigné';
}

function activitiesOf(p: PartnerItem): string[] {
  return (p.partner_activities ?? []).map((a) => ACTIVITY_LABELS[a.activity_type] ?? 'Autre');
}

function PartnersSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Chargement des partenaires" className="flex flex-col gap-3">
      {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-20 w-full" />)}
    </div>
  );
}

export function PartnerCandidatesSection() {
  const toast = useToast();
  const { hasPermission, hasRole, isLoading: authLoading } = useAuth();
  const canReadPartners = !authLoading && hasPermission('partners.read');
  const canValidate = hasPermission('partners.validate');
  const canSuspend = hasRole('SUPERADMIN');

  const [partnerCounts, setPartnerCounts] = useState<Record<string, number> | null>(null);

  const [activeTab, setActiveTab] = useTabParam<PartnerTab>(PARTNER_TABS, 'EN_ATTENTE', 'partenaires');
  const [partners, setPartners] = useState<PartnerItem[]>([]);
  const [partnersPhase, setPartnersPhase] = useState<Phase>('loading');
  const [partnersError, setPartnersError] = useState<string | null>(null);
  const [isRetrying, setIsRetrying] = useState(false);

  const [selectedPartner, setSelectedPartner] = useState<PartnerItem | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [openingId, setOpeningId] = useState<string | null>(null);
  const [loadingDoc, setLoadingDoc] = useState<string | null>(null);
  const [partnerToValidate, setPartnerToValidate] = useState<PartnerItem | null>(null);
  const [partnerToReject, setPartnerToReject] = useState<PartnerItem | null>(null);
  const [isActionLoading, setIsActionLoading] = useState(false);
  const [rejectError, setRejectError] = useState<string | null>(null);
  const [statusChange, setStatusChange] = useState<{ partner: PartnerItem; target: PartnerStatusTarget } | null>(null);

  const partnersSeq = useRef(0);
  const deepLinkRef = useRef<string | null | undefined>(undefined);
  const retryPartnersSilentRef = useRef<() => void>(() => {});

  // Visionneuse sécurisée de documents KYC (URL signée demandée par dossier et type de pièce).
  const handleViewDocument = async (partnerId: string, docType: 'id_card' | 'business_doc', filePath: string | null | undefined, docName: string) => {
    if (!filePath) return;
    setLoadingDoc(docType);
    try {
      const res = await fetch(`/api/partner/documents/signed-url?partnerId=${encodeURIComponent(partnerId)}&docType=${docType}`);
      const data = await res.json();
      if (data?.code === 'AUDIT_UNAVAILABLE') {
        toast.error(String(data.error), { onRetry: () => void handleViewDocument(partnerId, docType, filePath, docName) });
        return;
      }
      if (!res.ok || !data.signedUrl) {
        throw new Error(data.error || `Impossible de générer le lien de consultation (${docName}).`);
      }
      window.open(data.signedUrl, '_blank', 'noopener,noreferrer');
    } catch (err) {
      console.error(`[admin/partners] ouverture du document « ${docName} » en échec`, err);
      toast.error(toastMessages.admin.docLoadError, { onRetry: () => void handleViewDocument(partnerId, docType, filePath, docName) });
    } finally {
      setLoadingDoc(null);
    }
  };

  const loadPartners = useCallback(async (silent: boolean) => {
    const seq = ++partnersSeq.current;
    if (!silent) {
      setPartnersPhase('loading');
      setPartnersError(null);
    }
    try {
      const res = await fetch(`/api/admin/partners?status=${activeTab}`, { cache: 'no-store' });
      const body = await res.json().catch(() => null);
      if (seq !== partnersSeq.current) return;
      if (!res.ok || !Array.isArray(body?.partners)) {
        throw new Error(res.status === 403 ? 'Votre compte n’a pas l’autorisation de consulter les partenaires.' : 'Impossible de charger les partenaires pour le moment.');
      }
      setPartners(body.partners as PartnerItem[]);
      setPartnerCounts(body.counts && typeof body.counts === 'object' ? body.counts as Record<string, number> : null);
      setPartnersPhase('ready');
    } catch (err) {
      if (seq !== partnersSeq.current) return;
      console.error('[admin/partners] liste des partenaires en échec', err);
      if (silent) {
        toast.error(toastMessages.admin.loadError, { onRetry: () => retryPartnersSilentRef.current() });
        return;
      }
      setPartnersError(err instanceof Error && !/fetch|network/i.test(err.message) ? err.message : 'Le serveur ne répond pas. Vérifiez votre connexion, puis réessayez.');
      setPartnersPhase('error');
    }
  }, [activeTab, toast]);

  useEffect(() => {
    retryPartnersSilentRef.current = () => void loadPartners(true);
  }, [loadPartners]);

  useEffect(() => {
    if (canReadPartners) void loadPartners(false);
  }, [loadPartners, canReadPartners]);

  const refreshAll = useCallback(async () => {
    await loadPartners(true);
  }, [loadPartners]);

  useRealtimeRefresh({
    channelKey: 'admin-partenaires',
    subscriptions: [{ table: 'admin_signals', event: 'INSERT', filter: 'kind=in.(PARTNER_REGISTERED)' }],
    onSignal: refreshAll,
  });

  const retryPartners = async (): Promise<void> => {
    setIsRetrying(true);
    try {
      await loadPartners(false);
    } finally {
      setIsRetrying(false);
    }
  };

  const updatePartnerStatus = async (partner: PartnerItem, payload: { status: string; reason?: string }): Promise<string | null> => {
    try {
      const res = await fetch(`/api/admin/partners/${partner.id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const body = await res.json().catch(() => null);
      if (!res.ok) return readError(body) ?? 'La mise à jour du partenaire a échoué. Réessayez dans un instant.';
      return null;
    } catch (err) {
      console.error('[admin/partners] mise à jour du partenaire en échec', err);
      return 'Le serveur ne répond pas. Vérifiez votre connexion, puis réessayez.';
    }
  };

  const confirmValidate = async (): Promise<void> => {
    const partner = partnerToValidate;
    if (!partner) return;
    setIsActionLoading(true);
    const error = await updatePartnerStatus(partner, { status: 'VALIDE' });
    setIsActionLoading(false);
    if (error) {
      toast.error(error, { onRetry: () => void confirmValidate() });
      return;
    }
    toast.success(toastMessages.admin.partnerValidated(partner.company_name));
    setPartnerToValidate(null);
    setIsDetailsModalOpen(false);
    await refreshAll();
  };

  const confirmReject = async (reason: string): Promise<void> => {
    const partner = partnerToReject;
    if (!partner) return;
    setIsActionLoading(true);
    setRejectError(null);
    const error = await updatePartnerStatus(partner, { status: 'REJETE', reason });
    setIsActionLoading(false);
    if (error) {
      setRejectError(error);
      return;
    }
    toast.success(toastMessages.admin.partnerRejected(partner.company_name));
    setPartnerToReject(null);
    setIsDetailsModalOpen(false);
    await refreshAll();
  };

  // Lot B2 : le dossier est demandé au serveur à chaque ouverture (l'ouverture est écrite au journal) ; sans réponse, il ne
  // s'ouvre pas.
  const openDetails = useCallback(async (partnerId: string): Promise<void> => {
    setOpeningId(partnerId);
    try {
      const res = await fetch(`/api/admin/partners/${encodeURIComponent(partnerId)}`, { cache: 'no-store' });
      const body = await res.json().catch(() => null);
      if (!res.ok || !body?.partner) {
        toast.error(readError(body) ?? 'Le dossier n’a pas pu être ouvert. Réessayez dans un instant.');
        return;
      }
      setSelectedPartner(body.partner as PartnerItem);
      setIsDetailsModalOpen(true);
    } catch (err) {
      console.error('[admin/partners] ouverture du dossier en échec', err);
      toast.error('Le serveur ne répond pas. Vérifiez votre connexion, puis réessayez.');
    } finally {
      setOpeningId(null);
    }
  }, [toast]);

  const askValidate = (partner: PartnerItem): void => {
    setIsDetailsModalOpen(false);
    setPartnerToValidate(partner);
  };

  const askReject = (partner: PartnerItem): void => {
    setIsDetailsModalOpen(false);
    setRejectError(null);
    setPartnerToReject(partner);
  };

  const askStatusChange = (partner: PartnerItem, target: PartnerStatusTarget): void => {
    setIsDetailsModalOpen(false);
    setStatusChange({ partner, target });
  };

  const statusChanged = async (result: PartnerStatusResult): Promise<void> => {
    const name = statusChange?.partner.company_name ?? 'Le partenaire';
    setStatusChange(null);
    if (result.status === 'SUSPENDU') {
      toast.success(`${name} est suspendu. Événements suspendus avec le compte : ${formatInteger(result.eventsSuspended)}.`);
    } else {
      const left = result.eventsLeftSuspended > 0 ? ` Restés suspendus : ${formatInteger(result.eventsLeftSuspended)}.` : '';
      toast.success(`${name} est réactivé. Événements remis en ligne : ${formatInteger(result.eventsRestored)}.${left}`);
    }
    await refreshAll();
  };

  // Lien profond ?dossier=<partnerId> : la fiche s'ouvre une fois la liste chargée.
  useEffect(() => {
    if (deepLinkRef.current === undefined) {
      deepLinkRef.current = new URLSearchParams(window.location.search).get('dossier');
    }
    const wanted = deepLinkRef.current;
    if (!wanted || partnersPhase !== 'ready') return;
    deepLinkRef.current = null;
    const found = partners.find((p) => p.id === wanted);
    if (found) {
      void openDetails(found.id);
    } else {
      toast.error('Ce partenaire n’apparaît pas dans la liste affichée. Choisissez l’onglet « Tous » puis ouvrez son dossier.');
    }
  }, [partners, partnersPhase, toast, openDetails]);

  const tabs: TabItem[] = useMemo(() => [
    { id: 'EN_ATTENTE', label: 'En attente', count: partnerCounts?.EN_ATTENTE },
    { id: 'VALIDE', label: 'Validés', count: partnerCounts?.VALIDE },
    { id: 'REJETE', label: 'Refusés', count: partnerCounts?.REJETE },
    { id: 'ALL', label: 'Tous', count: partnerCounts?.ALL },
  ], [partnerCounts]);

  const partnerActions = (partner: PartnerItem, full = false) => (
    <div className={full ? 'grid grid-cols-1 gap-2 sm:grid-cols-3' : 'flex flex-wrap justify-end gap-2'}>
      <Button variant="secondary" size="sm" leftIcon={<Eye size={16} />} onClick={() => void openDetails(partner.id)} isLoading={openingId === partner.id}>
        Dossier
      </Button>
      {canValidate && partner.status === 'EN_ATTENTE' && (
        <Button variant="primary" size="sm" leftIcon={<CheckCircle2 size={16} />} onClick={() => askValidate(partner)} disabled={isActionLoading}>
          Valider
        </Button>
      )}
      {canValidate && partner.status === 'EN_ATTENTE' && (
        <Button variant="ghost" size="sm" leftIcon={<XCircle size={16} />} onClick={() => askReject(partner)} disabled={isActionLoading} className="text-danger-text">
          Refuser
        </Button>
      )}
    </div>
  );

  const partnerColumns: DataColumn<PartnerItem>[] = [
    {
      key: 'company',
      header: 'Partenaire',
      render: (p) => (
        <div className="flex min-w-0 flex-col gap-1">
          <span className="font-semibold text-foreground-strong">{p.company_name}</span>
          {p.commercial_name && p.commercial_name !== p.company_name && <span className="text-sm text-muted-foreground">{p.commercial_name}</span>}
          {activitiesOf(p).length > 0 && (
            <span className="flex flex-wrap gap-1">
              {activitiesOf(p).map((a, i) => <Badge key={`${a}-${i}`} variant="brand" size="sm">{a}</Badge>)}
            </span>
          )}
        </div>
      ),
    },
    {
      key: 'contact',
      header: 'Responsable',
      render: (p) => (
        <div className="flex min-w-0 flex-col gap-0.5 text-sm">
          <span className="text-foreground-strong">{managerName(p)}</span>
          {(p.phone || p.users?.phone) && <span className="text-muted-foreground">{p.phone || p.users?.phone}</span>}
          {p.city && <span className="text-muted-foreground">{p.city}</span>}
        </div>
      ),
    },
    { key: 'state', header: 'Statut', render: (p) => <Badge variant={partnerStatus(p.status).variant} size="sm">{partnerStatus(p.status).label}</Badge> },
    {
      key: 'created',
      header: 'Inscrit le',
      render: (p) => <time dateTime={toDakarDateTimeLocal(p.created_at)} className="whitespace-nowrap text-sm tabular-nums text-muted-foreground">{formatDateTime(p.created_at)}</time>,
    },
    { key: 'actions', header: 'Actions', align: 'right', render: (p) => partnerActions(p) },
  ];

  const renderPartnerCard = (p: PartnerItem) => (
    <div className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="break-words text-base font-semibold text-foreground-strong">{p.company_name}</p>
          <p className="text-sm text-muted-foreground">{managerName(p)}{p.city ? ` · ${p.city}` : ''}</p>
        </div>
        <Badge variant={partnerStatus(p.status).variant} size="sm" className="flex-shrink-0">{partnerStatus(p.status).label}</Badge>
      </div>
      {activitiesOf(p).length > 0 && (
        <div className="flex flex-wrap gap-1">
          {activitiesOf(p).map((a, i) => <Badge key={`${a}-${i}`} variant="brand" size="sm">{a}</Badge>)}
        </div>
      )}
      <p className="text-sm text-muted-foreground">
        Inscrit le <time dateTime={toDakarDateTimeLocal(p.created_at)} className="tabular-nums">{formatDateTime(p.created_at)}</time>
      </p>
      {partnerActions(p, true)}
    </div>
  );

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Partenaires"
        description="Candidatures et dossiers des organisateurs, restaurants et gestionnaires de salles."
        actions={(
          <Button variant="secondary" size="sm" leftIcon={<RefreshCw size={16} />} onClick={() => void refreshAll()}>
            Actualiser
          </Button>
        )}
      />

      {!authLoading && !canReadPartners ? (
        <p className="text-sm text-muted-foreground">{permissionMissingMessage('partners.read')}</p>
      ) : (
        <section id="partenaires" aria-labelledby="partenaires-titre" className="flex scroll-mt-20 flex-col gap-3 rounded-xl border border-border bg-card p-4 sm:p-6">
          <div>
            <h2 id="partenaires-titre" className="text-lg font-bold tracking-tight text-foreground-strong">Candidatures des partenaires</h2>
            <p className="mt-1 text-sm text-muted-foreground">Validez ou refusez les organisateurs, restaurants et gestionnaires de salles après examen de leur dossier.</p>
          </div>

          <Tabs
            tabs={tabs}
            value={activeTab}
            onChange={(next) => {
              if ((PARTNER_TABS as readonly string[]).includes(next)) setActiveTab(next as PartnerTab);
            }}
            ariaLabel="Statut des candidatures"
            idPrefix={PARTNERS_ID_PREFIX}
          />

          <TabPanel idPrefix={PARTNERS_ID_PREFIX} tabIdValue={activeTab}>
            {partnersPhase === 'loading' && <PartnersSkeleton />}
            {partnersPhase === 'error' && (
              <ErrorState
                title="Candidatures indisponibles"
                description={partnersError ?? undefined}
                onRetry={() => void retryPartners()}
                isRetrying={isRetrying}
              />
            )}
            {partnersPhase === 'ready' && (
              <DataList
                items={partners}
                columns={partnerColumns} breakpoint="xl"
                getKey={(p) => p.id}
                caption="Candidatures des partenaires"
                renderCard={renderPartnerCard}
                empty={(
                  <EmptyState
                    icon={<Building2 size={28} />}
                    title={activeTab === 'EN_ATTENTE' ? 'Aucune candidature en attente' : 'Aucune candidature'}
                    description={activeTab === 'EN_ATTENTE'
                      ? 'Les nouvelles inscriptions « Devenir partenaire » apparaissent ici dès leur réception, avec leurs pièces justificatives.'
                      : 'Aucun partenaire ne correspond à ce filtre.'}
                  />
                )}
              />
            )}
          </TabPanel>
        </section>
      )}

      {selectedPartner && (
        <Modal
          isOpen={isDetailsModalOpen}
          onClose={() => setIsDetailsModalOpen(false)}
          title="Dossier du partenaire"
          subtitle={selectedPartner.company_name}
          icon={<Building2 size={20} />}
          maxWidth="3xl"
          footer={(
            <>
              <Button variant="secondary" onClick={() => setIsDetailsModalOpen(false)} className="flex-1 sm:flex-none">
                Fermer
              </Button>
              {canSuspend && selectedPartner.status === 'VALIDE' && (
                <Button variant="danger" leftIcon={<PauseCircle size={16} />} onClick={() => askStatusChange(selectedPartner, 'SUSPENDU')} className="flex-1 sm:flex-none">
                  Suspendre
                </Button>
              )}
              {canValidate && selectedPartner.status === 'SUSPENDU' && (
                <Button variant="primary" leftIcon={<PlayCircle size={16} />} onClick={() => askStatusChange(selectedPartner, 'VALIDE')} className="flex-1 sm:flex-none">
                  Réactiver
                </Button>
              )}
              {canValidate && selectedPartner.status === 'EN_ATTENTE' && (
                <Button variant="ghost" leftIcon={<XCircle size={16} />} onClick={() => askReject(selectedPartner)} className="flex-1 text-danger-text sm:flex-none">
                  Refuser
                </Button>
              )}
              {canValidate && selectedPartner.status === 'EN_ATTENTE' && (
                <Button variant="primary" leftIcon={<CheckCircle2 size={16} />} onClick={() => askValidate(selectedPartner)} className="flex-1 sm:flex-none">
                  Valider la candidature
                </Button>
              )}
            </>
          )}
        >
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={partnerStatus(selectedPartner.status).variant}>{partnerStatus(selectedPartner.status).label}</Badge>
              {activitiesOf(selectedPartner).map((a, i) => <Badge key={`${a}-${i}`} variant="brand">{a}</Badge>)}
            </div>

            {selectedPartner.status === 'REJETE' && (
              <StatusBanner tone="danger" title="Motif du refus">
                {selectedPartner.rejection_reason || 'Aucun motif enregistré.'}
                {selectedPartner.resubmitted_at
                  ? ' Le partenaire a déjà complété son dossier une fois.'
                  : ' Le partenaire peut compléter son dossier une fois depuis son tableau de bord.'}
              </StatusBanner>
            )}

            <section aria-labelledby="dossier-structure">
              <h3 id="dossier-structure" className="mb-2 text-base font-semibold text-foreground-strong">Structure</h3>
              <dl className="grid gap-3 rounded-xl border border-border bg-background p-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <dt className="text-sm text-muted-foreground">Raison sociale</dt>
                  <dd className="break-words text-base font-medium text-foreground-strong">{selectedPartner.company_name}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-sm text-muted-foreground">Nom commercial</dt>
                  <dd className="break-words text-base font-medium text-foreground-strong">{selectedPartner.commercial_name || 'Identique à la raison sociale'}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-sm text-muted-foreground">Ville</dt>
                  <dd className="flex items-center gap-1.5 break-words text-base font-medium text-foreground-strong">
                    <MapPin size={16} className="flex-shrink-0 text-muted-foreground" aria-hidden="true" />
                    {selectedPartner.city || 'Non renseignée'}
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-sm text-muted-foreground">Adresse</dt>
                  <dd className="break-words text-base font-medium text-foreground-strong">{selectedPartner.address || 'Non renseignée'}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-sm text-muted-foreground">NINEA</dt>
                  <dd className="break-words text-base font-medium text-foreground-strong">{selectedPartner.ninea || 'Non renseigné'}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-sm text-muted-foreground">RCCM</dt>
                  <dd className="break-words text-base font-medium text-foreground-strong">{selectedPartner.rccm || 'Non renseigné'}</dd>
                </div>
              </dl>
              {selectedPartner.resubmitted_at && (
                <p className="mt-2 text-sm text-muted-foreground">
                  Dossier complété par le partenaire le{' '}
                  <time dateTime={toDakarDateTimeLocal(selectedPartner.resubmitted_at)} className="tabular-nums">{formatDateTime(selectedPartner.resubmitted_at)}</time>
                  {' '}après un refus.
                </p>
              )}
            </section>

            <section aria-labelledby="dossier-contact">
              <h3 id="dossier-contact" className="mb-2 text-base font-semibold text-foreground-strong">Responsable du compte</h3>
              <dl className="grid gap-3 rounded-xl border border-border bg-background p-4 sm:grid-cols-3">
                <div className="min-w-0">
                  <dt className="text-sm text-muted-foreground">Nom</dt>
                  <dd className="break-words text-base font-medium text-foreground-strong">{managerName(selectedPartner)}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                    Téléphone
                    {selectedPartner.phone_verified ? (
                      <Badge variant="success" size="sm" icon={<CheckCircle2 size={12} aria-hidden="true" />}>Numéro vérifié</Badge>
                    ) : (
                      <Badge variant="neutral" size="sm">Numéro non vérifié</Badge>
                    )}
                  </dt>
                  <dd className="text-base font-medium">
                    {(selectedPartner.phone || selectedPartner.users?.phone) ? (
                      <a href={`tel:${selectedPartner.phone || selectedPartner.users?.phone}`} className="inline-flex min-h-11 items-center gap-1.5 text-primary-text underline-offset-4 hover:underline">
                        <Phone size={16} aria-hidden="true" />
                        {selectedPartner.phone || selectedPartner.users?.phone}
                      </a>
                    ) : <span className="text-muted-foreground">Non renseigné</span>}
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-sm text-muted-foreground">Email</dt>
                  <dd className="text-base font-medium">
                    {(selectedPartner.email || selectedPartner.users?.email) ? (
                      <a href={`mailto:${selectedPartner.email || selectedPartner.users?.email}`} className="inline-flex min-h-11 items-center gap-1.5 break-all text-primary-text underline-offset-4 hover:underline">
                        <Mail size={16} className="flex-shrink-0" aria-hidden="true" />
                        {selectedPartner.email || selectedPartner.users?.email}
                      </a>
                    ) : <span className="text-muted-foreground">Non renseigné</span>}
                  </dd>
                </div>
              </dl>
            </section>

            {selectedPartner.description && (
              <section aria-labelledby="dossier-activite">
                <h3 id="dossier-activite" className="mb-2 text-base font-semibold text-foreground-strong">Présentation de l’activité</h3>
                <p className="whitespace-pre-line break-words rounded-xl border border-border bg-background p-4 text-base leading-relaxed text-foreground-strong">
                  {selectedPartner.description}
                </p>
              </section>
            )}

            <section aria-labelledby="dossier-pieces">
              <h3 id="dossier-pieces" className="mb-2 text-base font-semibold text-foreground-strong">Pièces justificatives</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-text" aria-hidden="true">
                      <FileText size={18} />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-base font-semibold text-foreground-strong">Pièce d’identité</p>
                      <p className="truncate text-sm text-muted-foreground">{selectedPartner.id_card_url ? 'Document téléversé' : 'Non fournie'}</p>
                    </div>
                  </div>
                  {selectedPartner.id_card_url ? (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleViewDocument(selectedPartner.id, 'id_card', selectedPartner.id_card_url, 'Pièce d’identité')}
                      isLoading={loadingDoc === 'id_card'}
                      rightIcon={<ExternalLink size={16} />}
                      aria-label="Ouvrir la pièce d’identité dans un nouvel onglet"
                    >
                      Ouvrir
                    </Button>
                  ) : (
                    <Badge variant="neutral" size="sm">Absente</Badge>
                  )}
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-info-soft text-info-text" aria-hidden="true">
                      <FileText size={18} />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-base font-semibold text-foreground-strong">NINEA ou RCCM</p>
                      <p className="truncate text-sm text-muted-foreground">{selectedPartner.business_doc_url ? 'Document téléversé' : 'Non fourni'}</p>
                    </div>
                  </div>
                  {selectedPartner.business_doc_url ? (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleViewDocument(selectedPartner.id, 'business_doc', selectedPartner.business_doc_url, 'NINEA/RCCM')}
                      isLoading={loadingDoc === 'business_doc'}
                      rightIcon={<ExternalLink size={16} />}
                      aria-label="Ouvrir le NINEA ou le RCCM dans un nouvel onglet"
                    >
                      Ouvrir
                    </Button>
                  ) : (
                    <Badge variant="neutral" size="sm">Absent</Badge>
                  )}
                </div>
              </div>
            </section>
          </div>
        </Modal>
      )}

      <PartnerStatusDialog
        partner={statusChange?.partner ?? null}
        target={statusChange?.target ?? 'SUSPENDU'}
        onClose={() => setStatusChange(null)}
        onDone={(result) => void statusChanged(result)}
      />

      <ConfirmDialog
        isOpen={!!partnerToValidate}
        onClose={() => {
          if (!isActionLoading) setPartnerToValidate(null);
        }}
        onConfirm={() => void confirmValidate()}
        title="Valider la candidature ?"
        message={partnerToValidate
          ? `« ${partnerToValidate.company_name} » pourra créer des événements ; chacun passera encore par votre validation avant d’être publié. ${noticesText('partner_validate')}`
          : undefined}
        confirmLabel="Valider la candidature"
        isLoading={isActionLoading}
      />

      <ReasonDialog
        isOpen={!!partnerToReject}
        onClose={() => {
          if (!isActionLoading) setPartnerToReject(null);
        }}
        onConfirm={(reason) => void confirmReject(reason)}
        title="Refuser la candidature"
        description={partnerToReject ? `« ${partnerToReject.company_name} » revient à son dossier et pourra le compléter. ${noticesText('partner_reject')} Mettez l’essentiel au début du motif : le SMS n’en garde que le début.` : undefined}
        label="Motif du refus"
        hint="Au moins 3 caractères. Par exemple : NINEA manquant ou illisible, activité non éligible."
        confirmLabel="Refuser la candidature"
        variant="danger"
        isLoading={isActionLoading}
        error={rejectError ?? undefined}
      />
    </div>
  );
}

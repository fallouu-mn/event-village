'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { MessageSquare, Plus, RefreshCw } from 'lucide-react';
import { AdminCampaignSettings, type CampaignSettingsData } from '@/components/campaigns/AdminCampaignSettings';
import { AdminCampaignWizard } from '@/components/campaigns/AdminCampaignWizard';
import { CampaignList } from '@/components/campaigns/CampaignList';
import type { CampaignRow } from '@/components/campaigns/campaign-labels';
import { errorMessage, fetchJson } from '@/components/partner/fetch-json';
import { Button } from '@/components/ui/Button';
import { EmptyState, ErrorState } from '@/components/ui/EmptyState';
import { PageHeader } from '@/components/ui/PageHeader';
import { Skeleton } from '@/components/ui/Skeleton';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { TabPanel, Tabs, useTabParam } from '@/components/ui/Tabs';

/**
 * Campagnes de communication (admin, permission communications.manage). Lot 13f-1 : l'envoi est ouvert. Trois onglets :
 *  - Campagnes : création en trois étapes (message, destinataires, envoi), liste avec pause, reprise et annulation ;
 *  - Organisateurs (super-administrateur) : toutes les campagnes des organisateurs, suspension avec motif ;
 *  - Réglages : plage d'envoi, budget des SMS, rythme, limite par semaine, mots interdits, sites autorisés, émetteurs,
 *    SMS accordés aux organisateurs (changement : super-administrateur, motif, journal).
 * Les campagnes ne touchent jamais les avis de service et ne partent qu'aux personnes qui ont donné leur accord.
 */

const TABS = ['campagnes', 'organisateurs', 'reglages'] as const;
type Tab = (typeof TABS)[number];
const ID = 'campagnes-admin';

function ListSkeleton() {
    return (
        <div className="space-y-3" aria-busy="true">
            <span className="sr-only">Chargement…</span>
            {[1, 2, 3].map((i) => <Skeleton key={i} className="h-32 rounded-xl" />)}
        </div>
    );
}

export default function AdminCommunicationsPage() {
    const [tab, setTab] = useTabParam<Tab>(TABS, 'campagnes');
    const [settings, setSettings] = useState<CampaignSettingsData | null>(null);
    const [settingsError, setSettingsError] = useState<string | null>(null);
    const [campaigns, setCampaigns] = useState<CampaignRow[] | null>(null);
    const [campaignsError, setCampaignsError] = useState<string | null>(null);
    const [partnerRows, setPartnerRows] = useState<CampaignRow[] | null>(null);
    const [partnerError, setPartnerError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [editor, setEditor] = useState<{ draft: CampaignRow | null } | null>(null);

    const loadSettings = useCallback(async () => {
        try {
            const r = await fetchJson<CampaignSettingsData>('/api/admin/communications/reglages', { cache: 'no-store' });
            setSettings(r);
            setSettingsError(null);
        } catch (err) {
            setSettingsError(errorMessage(err, 'Réglages indisponibles. Réessayez dans un instant.'));
        }
    }, []);

    const loadCampaigns = useCallback(async () => {
        try {
            const r = await fetchJson<{ campaigns: CampaignRow[] }>('/api/admin/communications', { cache: 'no-store' });
            setCampaigns(r.campaigns);
            setCampaignsError(null);
        } catch (err) {
            setCampaignsError(errorMessage(err, 'Campagnes indisponibles. Réessayez dans un instant.'));
        }
    }, []);

    const loadPartners = useCallback(async () => {
        try {
            const r = await fetchJson<{ campaigns: CampaignRow[] }>('/api/admin/communications/organisateurs', { cache: 'no-store' });
            setPartnerRows(r.campaigns);
            setPartnerError(null);
        } catch (err) {
            setPartnerError(errorMessage(err, 'Campagnes des organisateurs indisponibles. Réessayez dans un instant.'));
        }
    }, []);

    const refresh = useCallback(async () => {
        setLoading(true);
        await Promise.all([loadSettings(), loadCampaigns()]);
        setLoading(false);
    }, [loadSettings, loadCampaigns]);

    useEffect(() => { void refresh(); }, [refresh]);

    const canEdit = settings?.can_edit === true;
    useEffect(() => {
        if (canEdit && tab === 'organisateurs' && partnerRows === null) void loadPartners();
    }, [canEdit, tab, partnerRows, loadPartners]);

    const tabs = [
        { id: 'campagnes', label: 'Campagnes' },
        ...(canEdit ? [{ id: 'organisateurs', label: 'Organisateurs' }] : []),
        { id: 'reglages', label: 'Réglages' },
    ];
    const current: Tab = tab === 'organisateurs' && !canEdit ? 'campagnes' : tab;

    return (
        <div className="space-y-6 pb-24 lg:pb-12">
            <PageHeader
                title="Campagnes de communication"
                description="Écrivez aux clients, aux partenaires ou aux Ambassadeurs qui ont accepté les messages d’Event Village."
                back={{ href: '/admin/dashboard', label: 'Administration' }}
                actions={(
                    <Button variant="secondary" onClick={() => { void refresh(); if (partnerRows !== null) void loadPartners(); }} isLoading={loading}
                        leftIcon={<RefreshCw size={18} aria-hidden="true" />}>
                        Actualiser
                    </Button>
                )}
            />

            <Tabs tabs={tabs} value={current} onChange={(id) => setTab(id as Tab)} ariaLabel="Campagnes" idPrefix={ID} />

            {current === 'campagnes' && (
                <TabPanel idPrefix={ID} tabIdValue="campagnes" className="space-y-4">
                    {editor ? (
                        settings ? (
                            <AdminCampaignWizard
                                key={editor.draft?.id ?? 'nouvelle'}
                                senders={settings.senders}
                                draft={editor.draft}
                                onDone={() => { setEditor(null); void loadCampaigns(); }}
                                onCancel={() => setEditor(null)}
                            />
                        ) : settingsError ? (
                            <ErrorState title="Émetteurs indisponibles" description={settingsError} onRetry={() => void loadSettings()} />
                        ) : <ListSkeleton />
                    ) : (
                        <>
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <p className="text-sm text-muted-foreground">Les avis de service (billets, paiements, sécurité) ne sont jamais concernés.</p>
                                <Button leftIcon={<Plus className="h-4 w-4" aria-hidden="true" />} onClick={() => setEditor({ draft: null })}>Nouvelle campagne</Button>
                            </div>
                            {campaignsError && campaigns === null ? (
                                <ErrorState title="Campagnes indisponibles" description={campaignsError} onRetry={() => void loadCampaigns()} />
                            ) : campaigns === null ? <ListSkeleton /> : (
                                <>
                                    {campaignsError && <StatusBanner tone="danger" announce="alert" title="Liste non actualisée">{campaignsError}</StatusBanner>}
                                    {campaigns.length === 0
                                        ? <EmptyState icon={<MessageSquare size={28} />} title="Aucune campagne" description="Vos campagnes apparaîtront ici, avec leurs nombres d’envois." />
                                        : (
                                            <CampaignList rows={campaigns} controlUrl={(id) => `/api/admin/communications/${id}/controle`}
                                                onEdit={(row) => setEditor({ draft: row })} onChanged={() => void loadCampaigns()} />
                                        )}
                                </>
                            )}
                        </>
                    )}
                </TabPanel>
            )}

            {current === 'organisateurs' && (
                <TabPanel idPrefix={ID} tabIdValue="organisateurs" className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                        Campagnes que les organisateurs envoient à leurs clients. Vous pouvez suspendre une campagne en cours, avec un motif.
                    </p>
                    {partnerError && partnerRows === null ? (
                        <ErrorState title="Campagnes indisponibles" description={partnerError} onRetry={() => void loadPartners()} />
                    ) : partnerRows === null ? <ListSkeleton /> : partnerRows.length === 0
                        ? <EmptyState icon={<MessageSquare size={28} />} title="Aucune campagne d’organisateur" description="Les campagnes des organisateurs apparaîtront ici." />
                        : (
                            <CampaignList rows={partnerRows} showPartner canSuspend ownerControls={false}
                                controlUrl={(id) => `/api/admin/communications/${id}/controle`} onChanged={() => void loadPartners()} />
                        )}
                </TabPanel>
            )}

            {current === 'reglages' && (
                <TabPanel idPrefix={ID} tabIdValue="reglages">
                    {settingsError && settings === null
                        ? <ErrorState title="Réglages indisponibles" description={settingsError} onRetry={() => void loadSettings()} />
                        : settings === null ? <ListSkeleton /> : <AdminCampaignSettings data={settings} onChanged={() => void loadSettings()} />}
                </TabPanel>
            )}
        </div>
    );
}

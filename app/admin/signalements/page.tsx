'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Flag } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { Tabs } from '@/components/ui/Tabs';
import { ReasonDialog } from '@/components/ui/ReasonDialog';
import { EmptyState, ErrorState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { useToast } from '@/components/ui/Toast';
import { errorMessage, fetchJson, sendJson } from '@/components/partner/fetch-json';
import { formatDateTime } from '@/lib/format';
import { REPORT_REASON_LABEL, REPORT_TARGET_LABEL, type ReportReason, type ReportTarget } from '@/lib/legal/reports';

/**
 * Lot « Légal A » (G28) — file des signalements de contenus. Chaque administrateur voit les sortes de fiches qu'il modère
 * (événements : events.write ; salles et établissements : halls.validate ; plats : partners.validate ; le
 * super-administrateur : tout). La suite donnée (« Traité » : contenu retiré ou corrigé ; « Rejeté ») est motivée.
 */

interface Report {
    id: string;
    target_type: ReportTarget;
    target_id: string;
    reason: ReportReason;
    details: string | null;
    status: 'NOUVEAU' | 'TRAITE' | 'REJETE';
    handled_at: string | null;
    handled_note: string | null;
    created_at: string;
    title: string | null;
    target_slug?: string | null;
}

const TABS = [
    { id: 'NOUVEAU', label: 'À traiter' },
    { id: 'TRAITE', label: 'Traités' },
    { id: 'REJETE', label: 'Rejetés' },
];

function targetHref(r: Report): string | null {
    if (r.target_type === 'EVENT') return `/admin/events/${r.target_id}`;
    if (r.target_type === 'HALL') return `/halls/${r.target_id}`;
    if (r.target_type === 'VENUE') return `/tables/${r.target_id}`;
    // Lot « Nettoyage et passation » (C5) : page publique du prestataire, si elle existe encore
    if (r.target_type === 'PARTNER') return r.target_slug ? `/p/${encodeURIComponent(r.target_slug)}` : null;
    return '/admin/products';
}

export default function SignalementsPage() {
    const toast = useToast();
    const [tab, setTab] = useState('NOUVEAU');
    const [reports, setReports] = useState<Report[] | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [deciding, setDeciding] = useState<{ report: Report; status: 'TRAITE' | 'REJETE' } | null>(null);
    const [busy, setBusy] = useState(false);

    const load = useCallback(async (statut: string) => {
        setReports(null);
        try {
            const r = await fetchJson<{ reports: Report[] }>(`/api/admin/reports?statut=${statut}`);
            setReports(r.reports);
            setError(null);
        } catch (err) {
            setError(errorMessage(err, 'Signalements indisponibles.'));
        }
    }, []);
    useEffect(() => { void load(tab); }, [load, tab]);

    return (
        <div className="mx-auto w-full max-w-4xl space-y-6">
            <PageHeader title="Signalements" description="Fiches signalées par les utilisateurs. Retirez vite un contenu manifestement illégal." />
            <Tabs tabs={TABS} value={tab} onChange={setTab} ariaLabel="Signalements par état" />
            {error ? (
                <ErrorState title="Signalements indisponibles" description={error} onRetry={() => void load(tab)} />
            ) : !reports ? (
                <div className="space-y-3"><Skeleton className="h-24 w-full" /><Skeleton className="h-24 w-full" /></div>
            ) : reports.length === 0 ? (
                <EmptyState icon={<Flag size={24} aria-hidden="true" />} title={tab === 'NOUVEAU' ? 'Aucun signalement à traiter' : 'Aucun signalement ici'} description="Les nouveaux signalements arrivent aussi dans la cloche." />
            ) : (
                <ul className="space-y-3">
                    {reports.map((r) => {
                        const href = targetHref(r);
                        return (
                            <li key={r.id} className="space-y-3 rounded-xl border border-border bg-card p-5">
                                <div className="flex flex-wrap items-start justify-between gap-2">
                                    <div className="min-w-0 space-y-1">
                                        <p className="text-sm text-muted-foreground">{REPORT_TARGET_LABEL[r.target_type]} — {formatDateTime(r.created_at)}</p>
                                        <p className="break-words text-base font-bold text-foreground-strong">
                                            {href ? <Link href={href} className="underline underline-offset-4">{r.title ?? 'Fiche introuvable'}</Link> : (r.title ?? 'Fiche introuvable')}
                                        </p>
                                        <p className="text-sm font-semibold text-primary-text">{REPORT_REASON_LABEL[r.reason]}</p>
                                    </div>
                                    {r.status === 'NOUVEAU' && (
                                        <div className="flex flex-wrap gap-2">
                                            <Button variant="secondary" onClick={() => setDeciding({ report: r, status: 'REJETE' })}>Rejeter</Button>
                                            <Button onClick={() => setDeciding({ report: r, status: 'TRAITE' })}>Marquer traité</Button>
                                        </div>
                                    )}
                                </div>
                                {r.details && <p className="break-words rounded-xl bg-muted p-3 text-sm leading-relaxed text-foreground">{r.details}</p>}
                                {r.handled_note && <p className="text-sm text-muted-foreground">Suite donnée ({r.handled_at ? formatDateTime(r.handled_at) : ''}) : {r.handled_note}</p>}
                            </li>
                        );
                    })}
                </ul>
            )}
            <ReasonDialog
                isOpen={deciding !== null}
                onClose={() => setDeciding(null)}
                title={deciding?.status === 'TRAITE' ? 'Signalement traité' : 'Rejeter le signalement'}
                description={deciding?.status === 'TRAITE' ? 'Dites ce qui a été fait : contenu retiré, fiche corrigée, partenaire prévenu…' : 'Dites pourquoi le contenu reste en ligne.'}
                label="Suite donnée"
                minLength={5}
                confirmLabel={deciding?.status === 'TRAITE' ? 'Marquer traité' : 'Rejeter'}
                variant={deciding?.status === 'REJETE' ? 'danger' : 'primary'}
                isLoading={busy}
                onConfirm={async (note) => {
                    if (!deciding) return;
                    setBusy(true);
                    try {
                        await sendJson('/api/admin/reports', 'PATCH', { id: deciding.report.id, status: deciding.status, note });
                        toast.success(deciding.status === 'TRAITE' ? 'Signalement marqué traité.' : 'Signalement rejeté.');
                        setDeciding(null);
                        await load(tab);
                    } catch (err) {
                        toast.error(errorMessage(err, 'Suite non enregistrée.'));
                    } finally {
                        setBusy(false);
                    }
                }}
            />
        </div>
    );
}

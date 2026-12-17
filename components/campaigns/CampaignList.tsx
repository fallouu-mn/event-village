'use client';

import React, { useState } from 'react';
import { Ban, Pause, Pencil, Play, ShieldOff } from 'lucide-react';
import { useIdentityConfirm } from '@/components/admin/IdentityConfirm';
import { errorMessage, sendJson } from '@/components/partner/fetch-json';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { IconSwap } from '@/components/ui/IconSwap';
import { ReasonDialog } from '@/components/ui/ReasonDialog';
import { useToast } from '@/components/ui/Toast';
import { formatDateTime, formatInteger } from '@/lib/format';
import { CHANNEL_LABELS, statusMeta, type CampaignChannel, type CampaignRow } from './campaign-labels';

/**
 * Lot 13f-1 — liste des campagnes (Event Village, organisateurs) : état, canaux, nombres prévus, envoyés, non remis,
 * désabonnements ; pause, reprise, annulation (confirmée) ; suspension par le super-administrateur (motif obligatoire, mot de
 * passe et code administrateur). Jamais la liste des destinataires. La base refuse toute action qui ne convient pas à l'état.
 */

type Action = 'PAUSE' | 'RESUME' | 'CANCEL' | 'SUSPEND';

const DONE_MESSAGES: Record<Action, string> = {
    PAUSE: 'Campagne en pause : plus rien ne part jusqu’à la reprise.',
    RESUME: 'Campagne reprise.',
    CANCEL: 'Campagne annulée : ce qui n’était pas parti ne partira pas.',
    SUSPEND: 'Campagne suspendue.',
};

function channelsText(channels: readonly string[]): string {
    const labels = channels.map((c) => CHANNEL_LABELS[c as CampaignChannel]).filter(Boolean);
    return labels.length > 0 ? labels.join(', ') : 'Aucun canal';
}

function Progress({ row }: { row: CampaignRow }) {
    const s = row.stats ?? {};
    const total = s.total ?? 0;
    if (total === 0) return null;
    const done = (s.sent ?? 0) + (s.failed ?? 0) + (s.skipped ?? 0) + (s.cancelled ?? 0);
    const pct = Math.min(100, Math.round((done / total) * 100));
    return (
        <div className="space-y-1">
            <div className="h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}
                aria-label={`Messages traités : ${pct} %`}>
                <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
            </div>
            <p className="text-sm tabular-nums text-muted-foreground">{`${formatInteger(done)} message${done > 1 ? 's' : ''} traité${done > 1 ? 's' : ''} sur ${formatInteger(total)}`}</p>
        </div>
    );
}

export function CampaignList({ rows, controlUrl, canSuspend = false, ownerControls = true, showPartner = false, onEdit, onChanged }: {
    rows: CampaignRow[];
    /** Pause, reprise, annulation : propriétaire de la campagne seulement (le super-administrateur ne fait que suspendre). */
    ownerControls?: boolean;
    controlUrl: (id: string) => string;
    canSuspend?: boolean;
    showPartner?: boolean;
    onEdit?: (row: CampaignRow) => void;
    onChanged: () => void;
}) {
    const toast = useToast();
    const identity = useIdentityConfirm();
    const [busy, setBusy] = useState<string | null>(null);
    const [cancelRow, setCancelRow] = useState<CampaignRow | null>(null);
    const [suspendRow, setSuspendRow] = useState<CampaignRow | null>(null);
    const [dialogError, setDialogError] = useState<string | undefined>(undefined);

    async function act(row: CampaignRow, action: Action, reason?: string): Promise<boolean> {
        setBusy(`${row.id}:${action}`);
        setDialogError(undefined);
        try {
            const done = await identity.run(() => sendJson(controlUrl(row.id), 'POST', { action, ...(reason ? { reason } : {}) }));
            if (done === null) return false;
            toast.success(DONE_MESSAGES[action]);
            onChanged();
            return true;
        } catch (err) {
            const msg = errorMessage(err);
            if (action === 'SUSPEND' || action === 'CANCEL') setDialogError(msg);
            else toast.error(msg);
            return false;
        } finally {
            setBusy(null);
        }
    }

    return (
        <>
            <ul className="space-y-3">
                {rows.map((row) => {
                    const meta = statusMeta(row.status);
                    const s = row.stats ?? {};
                    const live = row.status === 'RUNNING' || row.status === 'SCHEDULED';
                    return (
                        <li key={row.id} className="space-y-3 rounded-xl border border-border bg-card p-4">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                                <div className="min-w-0 space-y-1">
                                    <h3 className="break-words text-base font-semibold text-foreground-strong">{row.title}</h3>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <Badge variant={meta.variant} size="sm">{meta.label}</Badge>
                                        <span className="text-sm text-muted-foreground">{showPartner && row.partner_name ? row.partner_name : row.sender}</span>
                                    </div>
                                </div>
                                <time dateTime={row.created_at} className="text-sm tabular-nums text-muted-foreground">{formatDateTime(row.created_at)}</time>
                            </div>
                            <p className="line-clamp-3 whitespace-pre-line break-words text-sm text-foreground">{row.message}</p>
                            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-4">
                                <div className="col-span-2 sm:col-span-4">
                                    <dt className="sr-only">Canaux</dt>
                                    <dd className="text-muted-foreground">{channelsText(row.channels)}</dd>
                                </div>
                                {row.status === 'SCHEDULED' && row.scheduled_at && (
                                    <div className="col-span-2">
                                        <dt className="text-muted-foreground">Départ prévu</dt>
                                        <dd className="font-semibold tabular-nums text-foreground-strong">{formatDateTime(row.scheduled_at)}</dd>
                                    </div>
                                )}
                                {row.people !== null && (
                                    <div>
                                        <dt className="text-muted-foreground">Personnes</dt>
                                        <dd className="font-semibold tabular-nums text-foreground-strong">{formatInteger(row.people)}</dd>
                                    </div>
                                )}
                                {(s.total ?? 0) > 0 && (
                                    <>
                                        <div>
                                            <dt className="text-muted-foreground">Envoyés</dt>
                                            <dd className="font-semibold tabular-nums text-foreground-strong">{formatInteger(s.sent ?? 0)}</dd>
                                        </div>
                                        <div>
                                            <dt className="text-muted-foreground">Non remis</dt>
                                            <dd className="font-semibold tabular-nums text-foreground-strong">{formatInteger((s.failed ?? 0) + (s.skipped ?? 0))}</dd>
                                        </div>
                                        <div>
                                            <dt className="text-muted-foreground">Désabonnements</dt>
                                            <dd className="font-semibold tabular-nums text-foreground-strong">{formatInteger(row.unsubscribed ?? 0)}</dd>
                                        </div>
                                    </>
                                )}
                            </dl>
                            {(row.status === 'RUNNING' || row.status === 'PAUSED' || row.status === 'DONE') && <Progress row={row} />}
                            {row.stop_reason && (row.status === 'SUSPENDED' || row.status === 'CANCELLED') && (
                                <p className="text-sm text-muted-foreground">Motif : {row.stop_reason}</p>
                            )}
                            <div className="flex flex-wrap gap-2">
                                {row.status === 'DRAFT' && onEdit && (
                                    <Button size="sm" variant="secondary" leftIcon={<Pencil className="h-4 w-4" aria-hidden="true" />} onClick={() => onEdit(row)}>
                                        Reprendre
                                    </Button>
                                )}
                                {/* Pause et reprise : un seul bouton qui change d'état sur place (il garde le focus) */}
                                {ownerControls && (row.status === 'RUNNING' || row.status === 'PAUSED') && (
                                    <Button size="sm" variant="secondary"
                                        leftIcon={<IconSwap on={row.status === 'PAUSED'} off={<Pause className="h-4 w-4" aria-hidden="true" />} onIcon={<Play className="h-4 w-4" aria-hidden="true" />} />}
                                        isLoading={busy === `${row.id}:PAUSE` || busy === `${row.id}:RESUME`}
                                        onClick={() => void act(row, row.status === 'PAUSED' ? 'RESUME' : 'PAUSE')}>
                                        {row.status === 'PAUSED' ? 'Reprendre l’envoi' : 'Mettre en pause'}
                                    </Button>
                                )}
                                {ownerControls && (live || row.status === 'PAUSED') && (
                                    <Button size="sm" variant="ghost" leftIcon={<Ban className="h-4 w-4" aria-hidden="true" />}
                                        onClick={() => { setDialogError(undefined); setCancelRow(row); }}>Annuler</Button>
                                )}
                                {canSuspend && (live || row.status === 'PAUSED') && (
                                    <Button size="sm" variant="danger" leftIcon={<ShieldOff className="h-4 w-4" aria-hidden="true" />}
                                        onClick={() => { setDialogError(undefined); setSuspendRow(row); }}>Suspendre</Button>
                                )}
                            </div>
                        </li>
                    );
                })}
            </ul>

            <ConfirmDialog
                isOpen={cancelRow !== null}
                onClose={() => setCancelRow(null)}
                onConfirm={() => { if (cancelRow) void act(cancelRow, 'CANCEL').then((ok) => { if (ok) setCancelRow(null); }); }}
                title="Annuler cette campagne ?"
                message={dialogError ?? 'Les messages déjà partis restent reçus ; les autres ne partiront pas. Une campagne annulée ne peut pas repartir.'}
                confirmLabel="Annuler la campagne"
                cancelLabel="Garder la campagne"
                variant="danger"
                isLoading={cancelRow !== null && busy === `${cancelRow.id}:CANCEL`}
            />
            <ReasonDialog
                isOpen={suspendRow !== null}
                onClose={() => setSuspendRow(null)}
                onConfirm={(reason) => { if (suspendRow) void act(suspendRow, 'SUSPEND', reason).then((ok) => { if (ok) setSuspendRow(null); }); }}
                title="Suspendre cette campagne ?"
                description="Plus aucun message ne part. L’organisateur voit la campagne suspendue et le motif."
                label="Motif de la suspension"
                confirmLabel="Suspendre"
                variant="danger"
                minLength={3}
                maxLength={500}
                error={dialogError}
                isLoading={suspendRow !== null && busy === `${suspendRow.id}:SUSPEND`}
            />
            {identity.dialog}
        </>
    );
}

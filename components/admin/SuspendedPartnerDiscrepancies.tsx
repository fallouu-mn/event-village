'use client';

import React, { useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { ShieldCheck } from 'lucide-react';
import { ApiError, errorMessage, sendJson } from '@/components/partner/fetch-json';
import { PilotageSection } from '@/components/partner/pilotage/PilotageBlocks';
import type { CashShift, PilotageCash } from '@/components/partner/pilotage/types';
import { useServerData } from '@/components/partner/useServerData';
import { Button } from '@/components/ui/Button';
import { ErrorState } from '@/components/ui/EmptyState';
import { ListMotion } from '@/components/ui/ListMotion';
import { ReasonDialog } from '@/components/ui/ReasonDialog';
import { useToast } from '@/components/ui/Toast';
import { formatDateTime } from '@/lib/format';
import { ecartCaisseText } from '@/lib/partner/ecart-caisse';

/** Boîte « mot de passe » chargée à la demande. */
const PasswordConfirmDialog = dynamic(() => import('@/components/auth/PasswordConfirmDialog').then((m) => m.PasswordConfirmDialog), { ssr: false });

/**
 * Lot « Droits admin — A » (C2, décision de Fallou du 23/12) — écarts de caisse d'un partenaire SUSPENDU, sur la fiche
 * d'administration de l'événement. Le partenaire valide lui-même ses écarts ; suspendu, il ne le peut plus : le SUPERADMIN seul
 * valide alors à sa place, avec un motif et son mot de passe. La base revérifie les trois, écrit le journal et prévient le
 * partenaire (POST /api/admin/shifts/[id]/validate-discrepancy). La page ne monte ce bloc que pour un SUPERADMIN et une fiche
 * suspendue ; sans écart en attente, il n'affiche rien. Le pilotage, lui, reste en lecture seule pour l'administration.
 */
export function SuspendedPartnerDiscrepancies({ eventId }: { eventId: string }) {
    const toast = useToast();
    const { data, error, loading, refreshing, reload } = useServerData<PilotageCash>(`/api/partner/events/${eventId}/pilotage/cash`);
    const [target, setTarget] = useState<CashShift | null>(null);
    const [sending, setSending] = useState(false);
    const [refusal, setRefusal] = useState<string | undefined>(undefined);
    const [askPassword, setAskPassword] = useState(false);
    /** Motif en attente du mot de passe : l'envoi repart avec lui, sans nouvelle saisie. */
    const waitingReason = useRef('');

    const validate = async (reason: string): Promise<void> => {
        if (!target || sending) return;
        setSending(true);
        setRefusal(undefined);
        try {
            await sendJson(`/api/admin/shifts/${target.id}/validate-discrepancy`, 'POST', { reason });
            toast.success('Écart validé. Le partenaire est prévenu.');
            setTarget(null);
            await reload();
        } catch (err) {
            if (err instanceof ApiError && err.code === 'PASSWORD_CONFIRMATION_REQUIRED') {
                waitingReason.current = reason;
                setAskPassword(true);
                return;
            }
            setRefusal(errorMessage(err, 'L’écart n’a pas pu être validé. Réessayez.'));
        } finally {
            setSending(false);
        }
    };

    if (loading) return null;
    if (error || !data) {
        return <ErrorState title="Écarts de caisse indisponibles" description={error ?? undefined} onRetry={() => void reload()} isRetrying={refreshing} className="my-0" />;
    }
    const pending = data.shifts.filter((s) => s.status === 'CLOTURE' && Number(s.difference ?? 0) !== 0 && !s.discrepancy_validated_at);
    if (pending.length === 0) return null;

    return (
        <PilotageSection
            title="Écarts de caisse à valider"
            description="Le partenaire est suspendu : il ne peut plus valider l’écart de ses caisses. Vous pouvez le faire à sa place, avec un motif."
        >
            <ListMotion aria-label="Écarts de caisse du partenaire suspendu" className="flex flex-col divide-y divide-border rounded-xl border border-border bg-card">
                {pending.map((s) => {
                    const name = s.controller_name || 'Compte sans nom';
                    return (
                        <li key={s.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                            <div className="min-w-0 space-y-1 text-sm">
                                <p className="font-semibold text-foreground-strong">
                                    {name} · <span className="tabular-nums">{ecartCaisseText(Number(s.difference))}</span>
                                </p>
                                {s.justification && <p className="text-muted-foreground">« {s.justification} »</p>}
                                {s.closed_at && (
                                    <p className="text-muted-foreground">Fermée le <time dateTime={s.closed_at}>{formatDateTime(s.closed_at)}</time></p>
                                )}
                            </div>
                            <Button variant="secondary" leftIcon={<ShieldCheck size={18} aria-hidden="true" />}
                                onClick={() => { setRefusal(undefined); setTarget(s); }} aria-label={`Valider l’écart de la caisse de ${name}`}>
                                Valider l’écart
                            </Button>
                        </li>
                    );
                })}
            </ListMotion>

            <ReasonDialog
                isOpen={target !== null}
                onClose={() => {
                    if (!sending) setTarget(null);
                }}
                onConfirm={(reason) => void validate(reason)}
                title="Valider cet écart de caisse ?"
                description={target ? `Caisse de ${target.controller_name || 'Compte sans nom'} : ${ecartCaisseText(Number(target.difference)).replace(/^Il /, 'il ')}. Cette validation est définitive. Le partenaire en est prévenu.` : undefined}
                label="Motif (obligatoire)"
                hint="Au moins 3 caractères. Le partenaire le lit dans son avis ; il reste dans le journal."
                confirmLabel="Valider l’écart"
                isLoading={sending}
                error={refusal}
            />
            {askPassword && (
                <PasswordConfirmDialog
                    isOpen
                    onClose={() => {
                        setAskPassword(false);
                        setRefusal('Votre mot de passe est demandé pour continuer.');
                    }}
                    onConfirmed={() => {
                        setAskPassword(false);
                        void validate(waitingReason.current);
                    }}
                />
            )}
        </PilotageSection>
    );
}

export default SuspendedPartnerDiscrepancies;

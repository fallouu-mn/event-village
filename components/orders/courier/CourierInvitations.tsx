'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Bike, ChevronRight, LogIn, UserPlus } from 'lucide-react';
import Link from '@/components/ui/IntentLink';
import { EmptyState, ErrorState } from '@/components/ui/EmptyState';
import { PageHeader } from '@/components/ui/PageHeader';
import { Skeleton } from '@/components/ui/Skeleton';
import { useAuth } from '@/components/providers/AuthProvider';
import { errorMessage, fetchJson } from '@/components/partner/fetch-json';
import { COURIER_PATHS, hourText, readDay, type CourierInvitationRef } from './courier-view';
import { ListMotion } from '@/components/ui/ListMotion';

/**
 * Lot 12d — invitations en attente du compte (/courier/invitations, lien du SMS d'invitation d'un livreur) :
 * GET /api/courier/orders (`invitations`). Une seule : ouverte tout de suite ; aucune : message simple et lien vers
 * « Mes livraisons » ; plusieurs : la liste, une invitation par ligne.
 */

const dayText = (iso: string | null): string => {
    if (!iso) return '';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return `${String(d.getUTCDate()).padStart(2, '0')}/${String(d.getUTCMonth() + 1).padStart(2, '0')} à ${hourText(iso)}`;
};

export function CourierInvitations() {
    const router = useRouter();
    const { isAuthenticated, isLoading: authLoading } = useAuth();
    const [list, setList] = useState<CourierInvitationRef[] | null>(null);
    const [error, setError] = useState<string | null>(null);

    const load = useCallback(async () => {
        setError(null);
        try {
            const day = readDay(await fetchJson<unknown>(COURIER_PATHS.apiDay));
            if (!day) {
                setError('Vos invitations n’ont pas pu être affichées. Réessayez.');
                return;
            }
            if (day.invitations.length === 1) {
                router.replace(COURIER_PATHS.invitation(day.invitations[0].id));
                return;
            }
            setList(day.invitations);
        } catch (err) {
            setError(errorMessage(err, 'Vos invitations ne se chargent pas. Réessayez.'));
        }
    }, [router]);

    useEffect(() => {
        if (authLoading || !isAuthenticated) return;
        void load();
    }, [authLoading, isAuthenticated, load]);

    if (!authLoading && !isAuthenticated) {
        return (
            <div className="mx-auto max-w-lg pb-24 pt-6 lg:pb-12">
                <EmptyState
                    icon={<LogIn size={28} />}
                    title="Connectez-vous"
                    description="Connectez-vous avec le numéro invité pour répondre à l’invitation."
                    actionLabel="Se connecter"
                    actionHref={`/login?redirect=${encodeURIComponent(COURIER_PATHS.invitations)}`}
                />
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-lg space-y-5 pb-24 pt-2 lg:pb-12">
            <PageHeader title="Invitations à livrer" />
            {error ? (
                <ErrorState title="Invitations indisponibles" description={error} onRetry={() => void load()} />
            ) : list === null ? (
                <div role="status" aria-busy="true" className="space-y-3">
                    <Skeleton className="h-20 rounded-3xl" />
                    <span className="sr-only">Chargement de vos invitations…</span>
                </div>
            ) : list.length === 0 ? (
                <EmptyState
                    icon={<Bike size={28} />}
                    title="Aucune invitation en attente."
                    description="Quand un établissement vous invite à livrer, l’invitation apparaît ici."
                    actionLabel="Mes livraisons"
                    actionHref={COURIER_PATHS.home}
                />
            ) : (
                <ListMotion className="space-y-3" aria-label="Invitations en attente">
                    {list.map((inv) => (
                        <li key={inv.id}>
                            <Link
                                href={COURIER_PATHS.invitation(inv.id)}
                                className="flex min-h-14 items-center gap-3 rounded-3xl border-2 border-primary bg-primary-soft p-4 text-primary-text transition-colors duration-fast ease-standard focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring"
                            >
                                <UserPlus size={22} aria-hidden="true" className="flex-shrink-0" />
                                <span className="min-w-0 flex-1">
                                    <span className="block break-words text-base font-bold">{inv.partnerName} vous invite à livrer</span>
                                    {inv.invitedAt && <span className="block text-sm tabular-nums text-foreground-strong">Invitation du {dayText(inv.invitedAt)}</span>}
                                </span>
                                <ChevronRight size={22} aria-hidden="true" className="flex-shrink-0" />
                            </Link>
                        </li>
                    ))}
                </ListMotion>
            )}
        </div>
    );
}

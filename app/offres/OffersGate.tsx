'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/components/providers/AuthProvider';
import { fetchJson } from '@/components/partner/fetch-json';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import type { PublicPlan } from '@/lib/subscriptions/subscription-view';
import { OffersView } from './OffersView';

/**
 * Complément 2 du lot 13b : page publique des offres COUPÉE par le super-administrateur. Le serveur n'écrit aucune offre
 * dans la page ; un organisateur connecté les lit sur /api/partner/offres (réservée aux organisateurs), tout autre
 * visiteur voit seulement que la page est réservée.
 */
export function OffersGate() {
    const { isLoading, isAuthenticated, profile, hasAnyRole } = useAuth();
    // Mêmes rôles que l'espace organisateur (lib/auth/roles.ts n'est pas importé : il tire le client Supabase serveur)
    const partner = hasAnyRole(['PARTENAIRE', 'ADMIN', 'SUPERADMIN']);
    const [plans, setPlans] = useState<PublicPlan[] | null>(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        if (!partner) return undefined;
        let alive = true;
        fetchJson<{ plans: PublicPlan[] }>('/api/partner/offres')
            .then((body) => { if (alive) setPlans(body.plans ?? []); })
            .catch(() => { if (alive) setFailed(true); });
        return () => { alive = false; };
    }, [partner]);

    if (isLoading || (isAuthenticated && !profile) || (partner && plans === null && !failed)) {
        return <Skeleton className="h-64 w-full rounded-xl" />;
    }
    if (!partner) {
        return (
            <EmptyState
                title="Page réservée aux organisateurs"
                description="Les offres sont présentées aux organisateurs connectés à leur espace."
                actionLabel={isAuthenticated ? 'Retour à l’accueil' : 'Se connecter'}
                actionHref={isAuthenticated ? '/' : '/login'}
            />
        );
    }
    if (failed || !plans || plans.length === 0) {
        return (
            <EmptyState
                title={failed ? 'Offres momentanément indisponibles' : 'Aucune offre n’est encore publiée'}
                description={failed ? 'Rechargez la page dans un instant.' : 'Les offres Event Village apparaîtront ici dès leur publication.'}
            />
        );
    }
    return <OffersView plans={plans} />;
}

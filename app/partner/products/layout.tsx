import type { ReactNode } from 'react';
import { ServiceSoonContent } from '@/components/ui/SpecialPage';
import { getFeatureFlags } from '@/lib/features/flags';

export const dynamic = 'force-dynamic';

/**
 * Lot 7 (7.3, D55, D56) : garde de l'interrupteur SUPERADMIN features.orders_enabled (produits et menu du partenaire). Service fermé : 404 propre
 * (app/not-found.tsx), sans supprimer ni la page ni les données. Interrupteurs lus en base à chaque requête.
 */
export default async function FeatureGuardLayout({ children }: { children: ReactNode }) {
    const flags = await getFeatureFlags();
    if (!flags.orders) return <ServiceSoonContent />;
    return <>{children}</>;
}

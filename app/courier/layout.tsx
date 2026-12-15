import type { ReactNode } from 'react';
import { ServiceSoonContent } from '@/components/ui/SpecialPage';
import { getFeatureFlags } from '@/lib/features/flags';

export const dynamic = 'force-dynamic';

/**
 * Lot 12d : garde de l'interrupteur SUPERADMIN features.orders_enabled pour l'espace du livreur (livraisons, invitations),
 * comme app/partner/orders/layout.tsx. Service fermé : 404 propre (app/not-found.tsx), sans supprimer ni la page ni les
 * données. Interrupteurs lus en base à chaque requête.
 *
 * Design 2c (D20) : écran de travail plein cadre, comme le scanner : pas de pied de page public sous la tournée
 * (marqueur `data-ev-terrain`, règle de app/globals.css).
 */
export default async function CourierFeatureGuardLayout({ children }: { children: ReactNode }) {
    const flags = await getFeatureFlags();
    if (!flags.orders) return <ServiceSoonContent />;
    return (
        <>
            {children}
            <span data-ev-terrain="" hidden />
        </>
    );
}

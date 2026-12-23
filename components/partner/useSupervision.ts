'use client';

import { useAuth } from '@/components/providers/AuthProvider';

/**
 * Lot « Droits admin — A » (I2, M1) — vue de supervision : un compte d'administration sans fiche partenaire regarde l'espace
 * d'un partenaire. Même règle que la garde du serveur (isAdminOnlyAccount, lib/auth/admin-boundary.ts) : il lit tout, il n'agit
 * pas. Les écrans du pilotage ne lui montrent aucun bouton d'action ; ses gestes d'administration sont dans /admin.
 */
export function useSupervision(): boolean {
    const { hasAnyRole, hasRole } = useAuth();
    return hasAnyRole(['ADMIN', 'SUPERADMIN']) && !hasRole('PARTENAIRE');
}

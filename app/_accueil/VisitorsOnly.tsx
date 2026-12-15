'use client';

import { useEffect } from 'react';
import { useAuth } from '@/components/providers/AuthProvider';

/**
 * Lot design 2c (décision 6) — « Comment ça marche » pour les visiteurs seulement. La page est en cache et la même pour
 * tous : le serveur rend la section (visiteurs, et sans JavaScript) ; cet îlot la masque une fois le compte connu. La
 * section est bas de page : la masquer ne fait rien sauter dans le premier écran.
 */
export function VisitorsOnly({ targetId }: { targetId: string }) {
  const { user, isLoading } = useAuth();
  useEffect(() => {
    if (isLoading) return;
    const el = document.getElementById(targetId);
    if (el && el.hidden !== Boolean(user)) el.hidden = Boolean(user);
  }, [targetId, user, isLoading]);
  return null;
}

'use client';

import { useEffect } from 'react';
import { startHomeBanner } from '@/lib/ui/home-banner-motion';

/**
 * Accueil B — îlot du bandeau : ne rend rien, démarre le mouvement sur les vues écrites par le serveur (HomeBanner) une fois
 * la page prête. Aucune donnée, aucun rendu côté navigateur : la première vue affichée est celle du HTML, rien ne saute.
 */
export function BannerRotator({ rootId }: { rootId: string }) {
  useEffect(() => {
    const root = document.getElementById(rootId);
    return root ? startHomeBanner(root) : undefined;
  }, [rootId]);
  return null;
}

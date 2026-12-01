import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

/**
 * Lot « Légal B » (G16) : lien court « STOP » des SMS facultatifs (« /s »). Redirige vers le réglage des avis du profil ;
 * sans session, le middleware passe par la connexion puis revient ici. Aucune donnée lue.
 */
export const dynamic = 'force-dynamic';

export const metadata: Metadata = { title: 'Réglage des avis — Event Village', robots: { index: false } };

export default function StopShortLinkPage(): never {
    redirect('/profile/notifications');
}

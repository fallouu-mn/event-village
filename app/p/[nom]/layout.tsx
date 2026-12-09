import type { ReactNode } from 'react';
import { notFound, permanentRedirect } from 'next/navigation';
import { readPublicPartnerPage } from '@/lib/partner-page/public-page.server';

/**
 * Lot 13e (B.1, B.3) — garde de la page publique d'un prestataire, comme celle de la fiche d'un événement : un vrai 404
 * (rien ne laisse paraître la fiche) si le nom court est inconnu ou si la fiche n'est pas validée (en attente, suspendue,
 * refusée) ; un ancien nom court renvoie définitivement (308) vers le nouveau. Même lecture en cache que la page.
 */
export default async function PartnerPublicLayout(props: { params: Promise<{ nom: string }>; children: ReactNode }) {
    const { nom } = await props.params;
    const read = await readPublicPartnerPage(nom);
    if (read.status === 'REDIRECT') permanentRedirect(`/p/${read.slug}`);
    if (read.status === 'NOT_FOUND') notFound();
    return props.children;
}

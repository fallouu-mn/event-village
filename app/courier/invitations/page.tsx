import type { Metadata } from 'next';
import { CourierInvitations } from '@/components/orders/courier/CourierInvitations';

/**
 * Lot 12d — invitations à livrer en attente (/courier/invitations, lien du SMS d'invitation d'un livreur du lot avis) :
 * une seule ouvre directement son invitation ; aucune : message simple et lien vers « Mes livraisons ». Garde du service :
 * app/courier/layout.tsx.
 */
export const dynamic = 'force-dynamic';

export const metadata: Metadata = { title: 'Invitations à livrer — Event Village', robots: { index: false } };

export default function CourierInvitationsPage() {
    return <CourierInvitations />;
}

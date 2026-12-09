import { Store } from 'lucide-react';
import { EmptyState } from '@/components/ui/EmptyState';

/** Lot 13e (B.3) : prestataire inconnu, en attente, suspendu ou refusé (404, sans autre indice). */
export default function PartnerPageNotFound() {
    return (
        <EmptyState
            icon={<Store size={28} />}
            title="Page introuvable"
            description="Ce prestataire n’existe pas ou sa page n’est pas disponible. D’autres prestataires vous attendent."
            actionLabel="Voir les prestataires"
            actionHref="/explore/prestataires"
        />
    );
}

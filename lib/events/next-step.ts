/**
 * Lot « Pouce » — l'action principale d'un événement selon son état, la même règle pour la carte de « Mes événements » et
 * pour sa fiche. Les changements de statut viennent toujours du serveur (event_actions) : ici, on choisit seulement lequel se
 * montre en premier ; tous les autres restent sous « Plus ». Aucun droit n'est décidé ici.
 */
export interface NextStepEvent {
    status: string;
    start_date: string | null;
    can_edit: boolean;
    refused: boolean;
    actions: ReadonlyArray<{ to: string }>;
}

export type NextStep =
    /** Changement de statut proposé par le serveur (soumettre, publier, retirer de la validation). */
    | { kind: 'transition'; to: string }
    | { kind: 'modifier' }
    | { kind: 'ventes' }
    | { kind: 'entrees' }
    | { kind: 'cloture' }
    | { kind: 'remboursements' }
    | { kind: 'fiche' };

/** Jour de Dakar (UTC toute l'année), AAAA-MM-JJ. */
export function dakarDay(now: Date = new Date()): string {
    return now.toISOString().slice(0, 10);
}

export function nextStep(e: NextStepEvent, today: string | null): NextStep {
    const can = (to: string): boolean => e.actions.some((a) => a.to === to);
    // Refusé : corriger d'abord, renvoyer ensuite
    if (e.refused && e.can_edit) return { kind: 'modifier' };
    if (can('PUBLIE')) return { kind: 'transition', to: 'PUBLIE' };
    if (can('EN_ATTENTE')) return { kind: 'transition', to: 'EN_ATTENTE' };
    switch (e.status) {
        case 'BROUILLON': return e.can_edit ? { kind: 'modifier' } : { kind: 'fiche' };
        case 'EN_ATTENTE': return can('BROUILLON') ? { kind: 'transition', to: 'BROUILLON' } : { kind: 'fiche' };
        case 'PUBLIE': return today !== null && e.start_date === today ? { kind: 'entrees' } : { kind: 'ventes' };
        case 'SUSPENDU': return { kind: 'ventes' };
        case 'TERMINE': return { kind: 'cloture' };
        case 'ANNULE': return { kind: 'remboursements' };
        default: return { kind: 'fiche' };
    }
}

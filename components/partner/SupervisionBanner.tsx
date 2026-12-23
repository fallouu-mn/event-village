'use client';

import React from 'react';
import { Eye } from 'lucide-react';
import { LinkButton } from '@/components/ui/LinkButton';

export const SUPERVISION_TITLE = 'Lecture seule — vue de supervision';

/** Bandeau de la vue de supervision : fixe en tête de l'espace partenaire, avec le retour vers l'administration. */
export function SupervisionBanner({ adminHref }: { adminHref: string }) {
    return (
        <div
            role="note"
            aria-label={SUPERVISION_TITLE}
            data-testid="bandeau-supervision"
            className="mx-auto mt-4 flex w-full max-w-6xl flex-col gap-3 rounded-2xl border border-info-border bg-info-soft p-4 text-info-text sm:flex-row sm:items-center sm:justify-between"
        >
            <div className="flex min-w-0 items-start gap-3">
                <Eye size={20} className="mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div className="min-w-0 text-sm">
                    <p className="font-semibold">{SUPERVISION_TITLE}</p>
                    <p>Vous regardez l’espace d’un partenaire : lui seul agit ici. Vos actions sont dans l’administration.</p>
                </div>
            </div>
            <LinkButton href={adminHref} variant="secondary" size="sm" className="w-full sm:w-auto">Retour à l’administration</LinkButton>
        </div>
    );
}

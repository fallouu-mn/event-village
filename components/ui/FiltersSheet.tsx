'use client';

import React, { useId } from 'react';
import { RotateCcw } from 'lucide-react';
import { Button } from './Button';
import { Modal } from './Modal';

/**
 * Lot « Pouce », côté client (décision 3) — feuille de filtres d'Explorer, partagée avec la recherche de salles et de tables :
 * « Tout effacer » et « Voir les résultats » en pied, toujours visibles. `onApply` : les choix ne partent qu'au toucher de
 * « Voir les résultats » (ou d'Entrée) ; `false` garde la feuille ouverte (choix à corriger). Sans lui (Explorer), chaque
 * choix s'applique aussitôt et le bouton ne fait que fermer. Explorer la charge juste après son affichage (next/dynamic) :
 * elle ne pèse pas sur son code de départ, et le bouton « Filtres » est dans FiltersButton.tsx.
 */
export function FiltersSheet({ open, onClose, onClear, onApply, subtitle, initialFocusRef, children }: {
  open: boolean;
  onClose: () => void;
  onClear: () => void;
  onApply?: () => boolean;
  subtitle: string;
  initialFocusRef?: React.RefObject<HTMLElement>;
  children: React.ReactNode;
}) {
  const formId = useId();
  return (
    <Modal
      isOpen={open}
      onClose={onClose}
      title="Filtres"
      subtitle={subtitle}
      maxWidth="md"
      initialFocusRef={initialFocusRef}
      footer={(
        <div className="flex w-full flex-wrap gap-2 sm:justify-between">
          <Button type="button" variant="ghost" onClick={() => { onClear(); onClose(); }} leftIcon={<RotateCcw size={16} />} className="min-h-12">
            Tout effacer
          </Button>
          <Button type={onApply ? 'submit' : 'button'} form={onApply ? formId : undefined} onClick={onApply ? undefined : onClose} className="min-h-12 flex-1 sm:flex-none">
            Voir les résultats
          </Button>
        </div>
      )}
    >
      {onApply ? (
        <form id={formId} noValidate className="space-y-4" onSubmit={(e) => { e.preventDefault(); if (onApply()) onClose(); }}>
          {children}
        </form>
      ) : <div className="space-y-4">{children}</div>}
    </Modal>
  );
}

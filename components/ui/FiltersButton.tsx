'use client';

import React from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { Button } from './Button';
import { cn } from './cn';

/** Bouton « Filtres » à côté de la recherche, avec le nombre de filtres actifs. */
export function FiltersButton({ count, onClick, className }: { count: number; onClick: () => void; className?: string }) {
  return (
    <Button
      type="button"
      variant="secondary"
      size="sm"
      className={cn('min-h-12 flex-shrink-0', className)}
      onClick={onClick}
      leftIcon={<SlidersHorizontal size={16} aria-hidden="true" />}
    >
      Filtres
      {count > 0 && (
        <small className="inline-flex min-w-5 items-center justify-center rounded-full bg-primary-soft px-1.5 text-caption font-bold tabular-nums text-primary-text">
          {count} actif{count > 1 ? 's' : ''}
        </small>
      )}
    </Button>
  );
}

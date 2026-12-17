import React from 'react';
import { Check } from 'lucide-react';
import { cn } from './cn';
import { IconSwap } from './IconSwap';

export interface StepperStep {
  id: string;
  /** Libellé court (« Billets », « Vérification ») : entier sur ordinateur, masqué sur téléphone sauf l'étape courante. */
  label: string;
}

export interface StepperProps {
  steps: readonly StepperStep[];
  /** Étape courante (id) : marquée `aria-current="step"`. */
  current: string;
  /** Retour aux étapes déjà franchies (boutons) ; sinon simple indicateur. */
  onSelect?: (id: string) => void;
  /** Nom de la liste pour les lecteurs d'écran (« Étapes de la campagne »). */
  label?: string;
  /** Légende « Étape n sur N — libellé » sur téléphone ; à couper quand l'écran l'écrit déjà au-dessus. */
  caption?: boolean;
  className?: string;
}

/**
 * Lot design 2a — indicateur d'étapes partagé (remplace les trois dessins de wizards existants :
 * cercles numérotés de la création d'événement, tirets de l'inscription, pastilles des campagnes).
 * Étape finie = coche, courante = numéro en orange (texte sombre gras, 5,12:1), à venir = contour.
 * Sur téléphone, seul le libellé de l'étape courante est écrit ; les pastilles restent tactiles (44 px)
 * quand `onSelect` est fourni.
 */
export const Stepper: React.FC<StepperProps> = ({ steps, current, onSelect, label = 'Étapes', caption = true, className }) => {
  const currentIndex = Math.max(0, steps.findIndex((s) => s.id === current));
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <ol aria-label={label} className="flex items-center gap-0">
        {steps.map((step, i) => {
          const done = i < currentIndex;
          const active = step.id === current;
          const clickable = Boolean(onSelect) && done;
          const content = (
            <>
              <span
                aria-hidden="true"
                className={cn(
                  'grid h-8 w-8 flex-shrink-0 place-items-center rounded-full border text-sm font-bold tabular-nums transition-colors duration-fast',
                  active && 'border-primary bg-primary text-primary-foreground',
                  done && 'border-primary bg-primary-soft text-primary-text',
                  !active && !done && 'border-input bg-card text-muted-foreground',
                )}
              >
                <IconSwap on={done} off={i + 1} onIcon={<Check size={16} strokeWidth={3} />} />
              </span>
              <span className="sr-only">
                {step.label}
                {done ? ' (terminée)' : active ? ' (étape courante)' : ''}
              </span>
            </>
          );
          return (
            <React.Fragment key={step.id}>
              {i > 0 && <span aria-hidden="true" className="h-0.5 min-w-3 flex-1 bg-border"><span className={cn('block h-full origin-left bg-primary transition-transform duration-slow ease-out', i <= currentIndex ? 'scale-x-100' : 'scale-x-0')} /></span>}
              <li className="flex flex-shrink-0 items-center">
                {clickable ? (
                  <button
                    type="button"
                    onClick={() => onSelect?.(step.id)}
                    aria-label={`Revenir à l'étape ${i + 1} : ${step.label}`}
                    className="grid min-h-11 min-w-11 cursor-pointer place-items-center rounded-full transition-transform duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-safe:active:scale-95"
                  >
                    {content}
                  </button>
                ) : (
                  <span aria-current={active ? 'step' : undefined} className="grid h-11 w-11 place-items-center">
                    {content}
                  </span>
                )}
              </li>
            </React.Fragment>
          );
        })}
      </ol>
      {caption && (
        <p className="text-sm font-semibold text-foreground-strong sm:hidden" aria-hidden="true">
          Étape {currentIndex + 1} sur {steps.length} — {steps[currentIndex]?.label}
        </p>
      )}
    </div>
  );
};

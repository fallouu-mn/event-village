import React from 'react';
import { cn } from './cn';
import { Spinner } from './Spinner';

export type IconButtonVariant = 'ghost' | 'secondary' | 'primary' | 'danger';

export interface IconButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label' | 'children'> {
  /** Nom accessible obligatoire : un bouton icône n'a pas de texte visible (contrat Q). */
  'aria-label': string;
  children: React.ReactNode;
  variant?: IconButtonVariant;
  isLoading?: boolean;
}

const variants: Record<IconButtonVariant, string> = {
  ghost: 'bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground-strong',
  secondary: 'bg-background text-foreground-strong hover:bg-border border border-border',
  primary: 'bg-primary text-primary-foreground hover:bg-primary-hover',
  danger: 'bg-transparent text-danger-text hover:bg-danger-soft',
};

/** Bouton icône de 44 × 44 px, l'icône est masquée aux lecteurs d'écran (le nom vient d'aria-label). */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { 'aria-label': label, children, variant = 'ghost', isLoading = false, className, disabled, type = 'button', ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      data-ev-action=""
      aria-label={label}
      aria-busy={isLoading || undefined}
      disabled={disabled || isLoading}
      className={cn(
        'relative inline-flex h-11 w-11 min-h-11 min-w-11 flex-shrink-0 items-center justify-center rounded-full cursor-pointer transition-colors duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card',
        'disabled:cursor-not-allowed disabled:opacity-50',
        variants[variant],
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className="inline-flex items-center justify-center">
        <span className="ev-attente" data-charge={isLoading ? '' : undefined}>
          <span>{children}</span>
          {isLoading && <span className="ev-icone-entre"><Spinner size={16} /></span>}
        </span>
      </span>
    </button>
  );
});

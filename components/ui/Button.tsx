import React from 'react';
import { cn } from './cn';
import { Spinner } from './Spinner';

/**
 * Lot design 2a (décision de Fallou) : famille resserrée — primaire, secondaire, fantôme, danger, et le
 * dégradé RÉSERVÉ à l'appel « Devenir partenaire » de l'accueil (une seule utilisation dans l'application).
 * Les anciennes variantes `glass`, `dark` (zéro usage) et `outline` (migrée en `secondary`) sont retirées.
 * Toutes les tailles sont des pilules, cibles ≥ 44 px (lg : 56 px, à portée du pouce).
 */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'gradient';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

/**
 * Lot 5 (contrat Q) : cible d'au moins 44 px à toutes les tailles (min-h-11, icône 44 × 44).
 * Design 1e (orange de marque #F05A1A, mêmes valeurs en clair et en sombre) : principal plein `primary` en orange ; texte
 * #1A1A1A en petite et moyenne taille (5,12:1), blanc GRAS de 19 px en grande taille (PRIMARY_LARGE, « grand texte » du
 * WCAG : 3,40:1). Secondaire : fond de carte, texte orange foncé (#C2410C en clair 5,18:1, #FA7036 en sombre). Grand
 * bouton (`gradient`) : UN SEUL par écran ; dégradé signature tout orange #F05A1A → #D9480F, pilule de 56 px, texte blanc
 * gras de 19 px (3,40:1 au pire point, jamais plus petit). Focus : anneau orange doublé d'un liseré sombre
 * (app/globals.css). Appui : léger enfoncement à 98 %, 150 ms, coupé si « réduire les animations ».
 * Lot « Mouvement et retours » : attente sur place (icône → indicateur, largeur inchangée) ; au succès de l'action, la coche
 * se dessine dans le bouton touché (`data-ev-action`, lib/ui/retour.ts).
 */
const baseStyles =
  'relative inline-flex min-h-11 items-center justify-center gap-2 font-semibold cursor-pointer select-none transition-[background-color,border-color,color,filter,transform] duration-fast ease-standard motion-safe:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background';

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary-hover border border-transparent shadow-sm',
  secondary: 'bg-card text-primary-text hover:bg-primary-soft border border-border',
  ghost: 'bg-transparent text-foreground-strong hover:bg-muted border border-transparent',
  danger: 'bg-danger text-on-tone hover:bg-danger/90 border border-transparent shadow-sm',
  gradient:
    'bg-gradient-to-r from-gradient-from to-gradient-to text-gradient-foreground font-bold text-[1.1875rem] leading-tight shadow-gradient hover:brightness-110 border border-transparent',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'min-h-11 px-4 text-sm rounded-full gap-1.5',
  md: 'min-h-11 px-5 text-sm rounded-full',
  lg: 'min-h-14 px-7 text-base rounded-full gap-2.5',
  icon: 'min-h-11 min-w-11 h-11 w-11 p-0 rounded-full',
};

/** Design 1e : bouton principal en grande taille, blanc gras de 19 px sur l'orange (« grand texte », ≥ 3:1). */
const PRIMARY_LARGE = 'text-primary-foreground-large font-bold text-[1.1875rem] leading-tight';

/** Taille du grand bouton, quelle que soit `size` : pilule de 56 px, texte de 19 px (jamais réduit). */
const GRADIENT_SIZE = 'min-h-14 px-7 gap-2.5 rounded-full';

/** Classes d'un bouton, partagées avec LinkButton (lien stylé en bouton, sans <button> imbriqué). */
export function buttonClasses(options: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
} = {}): string {
  const { variant = 'primary', size = 'md', fullWidth = false, className } = options;
  const classes = cn(baseStyles, variant === 'gradient' ? GRADIENT_SIZE : sizes[size], variants[variant], variant === 'primary' && size === 'lg' && PRIMARY_LARGE, fullWidth && 'w-full', className);
  // Design 1e (run 537) : le blanc sur l'orange n'est permis qu'en grand texte (gras de 19 px) ; si la classe locale réduit
  // le texte (boutons du scanner en 14 px), le texte repasse en #1A1A1A (5,12:1)
  if (classes.includes('text-primary-foreground-large') && !/(^|\s)text-\[1\.1875rem\](\s|$)/.test(classes)) {
    return classes.replace('text-primary-foreground-large', 'text-primary-foreground');
  }
  return classes;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  isLoading = false,
  leftIcon,
  rightIcon,
  className,
  disabled,
  ...props
}) => {
  const hasLabel = children !== undefined && children !== null && children !== false;
  return (
    <button
      data-ev-action=""
      className={buttonClasses({ variant, size, fullWidth, className: isLoading ? cn(className, 'disabled:opacity-80') : className })}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      {...props}
    >
      {(leftIcon || (isLoading && !hasLabel)) && (
        <span className="ev-attente" data-charge={isLoading ? '' : undefined} aria-hidden="true">
          <span>{leftIcon}</span>
          {isLoading && <span className="ev-icone-entre"><Spinner size={16} /></span>}
        </span>
      )}
      {hasLabel && (
        <span className="ev-libelle min-w-0" data-charge={isLoading && !leftIcon ? '' : undefined}>
          {isLoading && !leftIcon && <span className="ev-icone-entre" aria-hidden="true"><Spinner size={16} /></span>}
          {children}
        </span>
      )}
      {rightIcon && (
        <span className={cn('inline-flex flex-shrink-0 items-center', isLoading && 'opacity-0')} aria-hidden="true">{rightIcon}</span>
      )}
    </button>
  );
};

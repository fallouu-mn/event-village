import React, { useEffect, useMemo, useRef } from 'react';
import { TextInput, type TextInputProps } from './Field';
import { cn } from './cn';

/**
 * Lot design 2a — champ de date partagé : le natif reste (clavier et calendrier du téléphone,
 * valeur ISO `YYYY-MM-DD`), mais l'aide annonce le format lu (« sam. 20 déc. 2026 ») au lieu du
 * « dd/mm/yyyy » anglais que certains navigateurs affichent quand la locale suit l'OS.
 * L'écran qui possède la date peut fournir son propre `hint`.
 */
export const DateField = React.forwardRef<HTMLInputElement, TextInputProps>(function DateField(
  { hint, type = 'date', ...props },
  ref,
) {
  return <TextInput ref={ref} type={type} hint={hint ?? 'Format : jour / mois / année.'} {...props} />;
});

const WEEKDAYS = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'] as const;
const MONTHS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'] as const;

/** Jour ISO (`YYYY-MM-DD`) → libellé court français, sans décalage de fuseau (dates locales). */
export function shortDayLabel(iso: string): { weekday: string; day: string; month: string; full: string } {
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(y ?? 2000, (m ?? 1) - 1, d ?? 1);
  return {
    weekday: WEEKDAYS[date.getDay()] ?? '',
    day: String(d ?? ''),
    month: MONTHS[(m ?? 1) - 1] ?? '',
    full: `${WEEKDAYS[date.getDay()] ?? ''} ${d ?? ''} ${MONTHS[(m ?? 1) - 1] ?? ''} ${y ?? ''}`,
  };
}

export interface DayStripProps {
  /** Jour choisi, ISO `YYYY-MM-DD`. */
  value: string;
  onChange: (iso: string) => void;
  /** Premier jour proposé (ISO) ; défaut : aujourd'hui. */
  from?: string;
  /** Nombre de jours proposés (défaut 14). */
  days?: number;
  /** Jours non sélectionnables (fermés) : affichés atténués, jamais focusables. */
  isDisabled?: (iso: string) => boolean;
  /** Nom accessible (« Choisir un jour »). */
  label: string;
  className?: string;
}

function toIso(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Lot design 2a — rangée de jours défilante partagée (remplace la bande de jours maison des tables) :
 * défilement horizontal aimanté, fondu de sortie à droite, jour choisi en orange plein, jours fermés
 * atténués et non sélectionnables. Le jour choisi est ramené dans l'écran au montage.
 */
export const DayStrip: React.FC<DayStripProps> = ({ value, onChange, from, days = 14, isDisabled, label, className }) => {
  const stripRef = useRef<HTMLDivElement>(null);
  const items = useMemo(() => {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    if (from) {
      const [y, m, d] = from.split('-').map(Number);
      start.setFullYear(y ?? start.getFullYear(), (m ?? 1) - 1, d ?? start.getDate());
    }
    return Array.from({ length: days }, (_, i) => {
      const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      const iso = toIso(date);
      return { iso, ...shortDayLabel(iso), disabled: Boolean(isDisabled?.(iso)) };
    });
  }, [from, days, isDisabled]);

  useEffect(() => {
    const strip = stripRef.current;
    const selected = strip?.querySelector<HTMLElement>('[data-day-selected="true"]');
    if (strip && selected) {
      strip.scrollLeft = selected.offsetLeft - Math.max(0, (strip.clientWidth - selected.clientWidth) / 2);
    }
  }, []);

  return (
    <div
      ref={stripRef}
      role="radiogroup"
      aria-label={label}
      className={cn(
        'no-scrollbar flex snap-x snap-proximity gap-2 overflow-x-auto scroll-smooth pb-1 [-webkit-mask-image:linear-gradient(90deg,#000_88%,transparent)] [mask-image:linear-gradient(90deg,#000_88%,transparent)]',
        className,
      )}
    >
      {items.map((item) => {
        const selected = item.iso === value;
        return (
          <button
            key={item.iso}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={item.full}
            data-day-selected={selected ? 'true' : undefined}
            disabled={item.disabled}
            onClick={() => onChange(item.iso)}
            className={cn(
              'flex min-h-11 w-[4.25rem] flex-shrink-0 cursor-pointer snap-start flex-col items-center justify-center rounded-xl border px-2 py-2 transition-colors duration-fast ease-standard',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
              'disabled:cursor-not-allowed disabled:opacity-50',
              selected
                ? 'border-primary bg-primary text-primary-foreground-large'
                : 'border-border bg-card text-foreground hover:border-input hover:bg-muted',
            )}
          >
            <span className={cn('text-sm font-semibold leading-tight', selected ? 'text-primary-foreground' : 'text-muted-foreground')}>{item.weekday}</span>
            <span className={cn('text-xl font-extrabold leading-tight tabular-nums', selected && 'text-primary-foreground')}>{item.day}</span>
            <span className={cn('text-sm leading-tight', selected ? 'text-primary-foreground' : 'text-muted-foreground')}>{item.month}</span>
          </button>
        );
      })}
    </div>
  );
};

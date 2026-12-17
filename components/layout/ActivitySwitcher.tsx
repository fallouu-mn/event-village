'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Building2, Calendar, Check, ChevronDown, LayoutGrid, Utensils, type LucideIcon } from 'lucide-react';
import {
    ACTIVE_SPACE_EVENT, readActiveSpace, spaceHome, spaceLabel, writeActiveSpace, type ActiveSpace, type PartnerSpace,
} from '@/lib/partner/activity-spaces';

/**
 * Lot 13e (A.3) — sélecteur d'activité de l'en-tête de l'espace professionnel (fiche à plusieurs activités seulement ;
 * chargé à la demande par AppLayout). Icône et nom de l'activité ; le choix est gardé sur l'appareil et ne fait que
 * filtrer le menu : le solde, l'abonnement et la validation restent ceux de la fiche. Choisir une activité ouvre sa page.
 */
const ICONS: Record<ActiveSpace, LucideIcon> = { TOUTES: LayoutGrid, EVENEMENTS: Calendar, SALLES: Building2, RESTAURANT: Utensils };

export function ActivitySwitcher({ spaces, activities, flags }: {
    spaces: readonly PartnerSpace[];
    activities: readonly string[];
    flags: { tables: boolean; orders: boolean };
}) {
    const router = useRouter();
    const [active, setActive] = useState<ActiveSpace>('TOUTES');
    const [open, setOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const sync = (): void => {
            const v = readActiveSpace();
            setActive(v === 'TOUTES' || spaces.includes(v) ? v : 'TOUTES');
        };
        sync();
        window.addEventListener(ACTIVE_SPACE_EVENT, sync);
        return () => window.removeEventListener(ACTIVE_SPACE_EVENT, sync);
    }, [spaces]);

    useEffect(() => {
        if (!open) return undefined;
        const onDown = (e: PointerEvent): void => {
            if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
        };
        const onKey = (e: KeyboardEvent): void => {
            if (e.key === 'Escape') setOpen(false);
        };
        document.addEventListener('pointerdown', onDown);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('pointerdown', onDown);
            document.removeEventListener('keydown', onKey);
        };
    }, [open]);

    const label = (s: ActiveSpace): string => (s === 'TOUTES' ? 'Toutes mes activités' : spaceLabel(s, activities));
    const Icon = ICONS[active];
    const choices: ActiveSpace[] = ['TOUTES', ...spaces];

    return (
        <div ref={rootRef} className="relative">
            <button
                type="button"
                aria-expanded={open}
                aria-haspopup="true"
                aria-label={`Activité : ${label(active)}. Changer d’activité`}
                onClick={() => setOpen((v) => !v)}
                className="ev-press inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-border bg-card px-3 text-sm font-semibold text-foreground-strong hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
                <Icon size={18} aria-hidden="true" className="flex-shrink-0 text-primary-text" />
                <span className="hidden max-w-[11rem] truncate sm:inline" aria-hidden="true">{label(active)}</span>
                <ChevronDown size={16} aria-hidden="true" data-ouvert={open ? '' : undefined} className="ev-chevron hidden flex-shrink-0 text-muted-foreground sm:block" />
            </button>
            {open && (
                <ul className="ev-arrive ev-menu-voile absolute left-0 top-full z-30 mt-2 w-64 space-y-0.5 rounded-xl border border-border bg-popover p-1.5 shadow-lg" aria-label="Mes activités">
                    {choices.map((s) => {
                        const ChoiceIcon = ICONS[s];
                        const current = s === active;
                        return (
                            <li key={s}>
                                <button
                                    type="button"
                                    aria-pressed={current}
                                    onClick={() => {
                                        writeActiveSpace(s);
                                        setOpen(false);
                                        router.push(spaceHome(s, flags));
                                    }}
                                    className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-base text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                    <ChoiceIcon size={18} aria-hidden="true" className="flex-shrink-0 text-primary-text" />
                                    <span className="min-w-0 flex-1 truncate">{label(s)}</span>
                                    {current && <Check size={16} aria-hidden="true" className="flex-shrink-0 text-primary-text" />}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}

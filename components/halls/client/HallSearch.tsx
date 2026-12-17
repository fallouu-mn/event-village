'use client';

/**
 * Lot 10b (point 2) : recherche des salles. Les filtres vivent dans l'adresse (/halls?city=…&date=…) : lien partageable,
 * retour arrière qui rend la recherche précédente. La recherche elle-même est faite par le serveur (page /halls) ; cet écran
 * ne fait que changer l'adresse. Pendant le chargement, les résultats restent visibles, atténués et annoncés occupés.
 *
 * Lot « Pouce », côté client (décision 3) : comme Explorer, le texte et « Filtres » (avec le nombre de filtres actifs) sur une
 * ligne, la date en puce ; ville, date, jours, invités, prix et tri dans la feuille, appliqués par « Voir les résultats ».
 */
import React, { useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { CalendarDays } from 'lucide-react';
import { FilteredSearch } from '@/components/search/FilteredSearch';
import { FilterChip } from '@/components/ui/FilterChip';
import { FiltersSheet } from '@/components/ui/FiltersSheet';
import { Select, TextInput } from '@/components/ui/Field';
import { DateField, shortDayLabel } from '@/components/ui/DateField';

import { EMPTY_FILTERS, activeCount, filtersQuery, type HallFilters } from './search-filters';

export { EMPTY_FILTERS, filtersQuery, type HallFilters };
const DAY_OPTIONS = Array.from({ length: 30 }, (_, i) => ({ value: String(i + 1), label: i === 0 ? '1 jour' : `${i + 1} jours` }));
const SORT_OPTIONS = [
    { value: 'recent', label: 'Les plus récentes' },
    { value: 'price', label: 'Les moins chères' },
];

/** « Quand ? », ou la période cherchée : « sam. 20 déc. · 2 jours ». */
function whenLabel(f: HallFilters): string {
    if (!f.date) return 'Quand ?';
    const d = shortDayLabel(f.date);
    const days = Number(f.days) || 1;
    return `${d.weekday} ${d.day} ${d.month}${days > 1 ? ` · ${days} jours` : ''}`;
}

export function HallSearch({ cities, initial, today, children }: { cities: string[]; initial: HallFilters; today: string; children: React.ReactNode }) {
    const router = useRouter();
    const [pending, startTransition] = useTransition();
    /** Choix de la feuille, repris de l'adresse à chaque ouverture ; null : feuille fermée. */
    const [draft, setDraft] = useState<HallFilters | null>(null);
    /** Feuille ouverte par « Quand ? » : la date d'abord. */
    const [onDate, setOnDate] = useState(false);
    const dateRef = useRef<HTMLInputElement>(null);

    const go = (next: HallFilters, replace = false) => {
        const query = filtersQuery(next);
        const href = query ? `/halls?${query}` : '/halls';
        startTransition(() => (replace ? router.replace(href, { scroll: false }) : router.push(href, { scroll: false })));
    };
    const openFilters = (dateFirst: boolean) => { setOnDate(dateFirst); setDraft(initial); };

    const f = draft ?? initial;
    const set = <K extends keyof HallFilters>(key: K, value: HallFilters[K]) => setDraft((prev) => ({ ...(prev ?? initial), [key]: value }));

    const cityOptions = [{ value: '', label: 'Toutes les villes' }, ...cities.map((c) => ({ value: c, label: c }))];
    if (f.city && !cities.includes(f.city)) cityOptions.push({ value: f.city, label: f.city });

    return (
        <>
            <FilteredSearch
                name="Rechercher une salle"
                label="Nom de la salle ou quartier"
                query={initial.q}
                onQuery={(q, typing) => go({ ...initial, q }, typing)}
                count={activeCount(initial)}
                onOpenFilters={() => openFilters(false)}
                pending={pending}
                chips={(
                    <FilterChip pressed={Boolean(initial.date)} onClick={() => openFilters(true)} className="ev-press">
                        <CalendarDays size={16} aria-hidden="true" />
                        {whenLabel(initial)}
                    </FilterChip>
                )}
            >
                {children}
            </FilteredSearch>

            <FiltersSheet
                open={draft !== null}
                onClose={() => setDraft(null)}
                onClear={() => go(EMPTY_FILTERS)}
                onApply={() => { go({ ...f, q: initial.q }); return true; }}
                subtitle="Seules les salles libres à votre date s’affichent."
                initialFocusRef={onDate ? (dateRef as React.RefObject<HTMLElement>) : undefined}
            >
                <Select label="Ville" value={f.city} onChange={(e) => set('city', e.target.value)} options={cityOptions} />
                <div className="grid gap-4 sm:grid-cols-2">
                    <DateField ref={dateRef} label="Date de la fête" min={today} value={f.date} onChange={(e) => set('date', e.target.value)} />
                    <Select
                        label="Nombre de jours"
                        value={f.days || '1'}
                        onChange={(e) => set('days', e.target.value)}
                        options={DAY_OPTIONS}
                        disabled={!f.date}
                        hint={f.date ? undefined : 'Choisissez d’abord une date.'}
                    />
                    <TextInput
                        label="Nombre d’invités"
                        type="number"
                        inputMode="numeric"
                        min={1}
                        step={1}
                        value={f.capacity}
                        onChange={(e) => set('capacity', e.target.value)}
                        placeholder="Par exemple 200"
                    />
                    <TextInput
                        label="Prix maximum par jour (F CFA)"
                        type="number"
                        inputMode="numeric"
                        min={0}
                        step={1000}
                        value={f.priceMax}
                        onChange={(e) => set('priceMax', e.target.value)}
                        placeholder="Par exemple 300000"
                    />
                </div>
                <Select label="Trier par" value={f.sort} onChange={(e) => set('sort', e.target.value === 'price' ? 'price' : 'recent')} options={SORT_OPTIONS} />
            </FiltersSheet>
        </>
    );
}

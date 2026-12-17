'use client';

/**
 * Lot 11b (écrans du client) : recherche des établissements. Les filtres vivent dans l'adresse
 * (/tables?city=…&date=…&time=…&guests=…) : lien partageable, retour arrière qui rend la recherche précédente. La
 * recherche elle-même est faite par le serveur (page /tables) ; cet écran ne fait que changer l'adresse. Pendant le
 * chargement, les résultats restent visibles, atténués et annoncés occupés.
 *
 * Lot « Pouce », côté client (décision 3) : comme Explorer, le texte et « Filtres » (avec le nombre de filtres actifs) sur une
 * ligne. La première puce dit le moment cherché (« Aujourd'hui · 2 personnes ») et ouvre la feuille ; « Plats du jour » reste à
 * une touche. Jour, heure, personnes, ville, genre et tables libres : dans la feuille, appliqués par « Voir les résultats ».
 */
import React, { useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { CalendarDays } from 'lucide-react';
import { FilteredSearch } from '@/components/search/FilteredSearch';
import { FilterChip } from '@/components/ui/FilterChip';
import { FiltersSheet } from '@/components/ui/FiltersSheet';
import { Select, TextInput } from '@/components/ui/Field';
import { shortDayLabel } from '@/components/ui/DateField';
import { Switch } from '@/components/ui/Switch';
import { hmText } from '@/lib/tables/views';
import { DEFAULT_GUESTS, EMPTY_FILTERS, KINDS, MAX_GUESTS, QUARTER_TIMES, activeCount, filtersQuery, type VenueFilters } from './search-filters';

const TIME_OPTIONS = [{ value: '', label: 'Toute la journée' }, ...QUARTER_TIMES.map((t) => ({ value: t, label: hmText(t) }))];

/** Moment cherché : « Aujourd'hui · 2 personnes », « sam. 20 déc. · 20 h · 4 personnes ». */
function whenLabel(f: VenueFilters): string {
    const d = f.date ? shortDayLabel(f.date) : null;
    const guests = Number(f.guests) || DEFAULT_GUESTS;
    return [
        d ? `${d.weekday} ${d.day} ${d.month}` : 'Aujourd’hui',
        f.time ? hmText(f.time) : null,
        guests > 1 ? `${guests} personnes` : '1 personne',
    ].filter(Boolean).join(' · ');
}

export function VenueSearch({ cities, initial, today, maxDate, dishCount = 0, children }: {
    cities: string[];
    initial: VenueFilters;
    today: string;
    maxDate: string;
    /** Lot 12e-2 : plats du jour d'aujourd'hui (filtre « Plats du jour » proposé s'il y en a, ou s'il est déjà choisi). */
    dishCount?: number;
    children: React.ReactNode;
}) {
    const router = useRouter();
    const [pending, startTransition] = useTransition();
    /** Choix de la feuille, repris de l'adresse à chaque ouverture ; null : feuille fermée. */
    const [draft, setDraft] = useState<VenueFilters | null>(null);
    const [guestsError, setGuestsError] = useState<string | null>(null);
    const dateRef = useRef<HTMLInputElement>(null);

    const go = (next: VenueFilters, replace = false) => {
        const query = filtersQuery(next);
        const href = query ? `/tables?${query}` : '/tables';
        startTransition(() => (replace ? router.replace(href, { scroll: false }) : router.push(href, { scroll: false })));
    };
    const openFilters = () => { setGuestsError(null); setDraft(initial); };

    const f = draft ?? initial;
    const set = <K extends keyof VenueFilters>(key: K, value: VenueFilters[K]) => setDraft((prev) => ({ ...(prev ?? initial), [key]: value }));

    const apply = (): boolean => {
        const g = f.guests.trim();
        if (g && !(/^\d{1,2}$/.test(g) && Number(g) >= 1 && Number(g) <= MAX_GUESTS)) {
            setGuestsError(`Indiquez un nombre de personnes entre 1 et ${MAX_GUESTS}.`);
            return false;
        }
        go({ ...f, q: initial.q });
        return true;
    };

    const cityOptions = [{ value: '', label: 'Toutes les villes' }, ...cities.map((c) => ({ value: c, label: c }))];
    if (f.city && !cities.includes(f.city)) cityOptions.push({ value: f.city, label: f.city });

    return (
        <>
            <FilteredSearch
                name="Rechercher une table"
                label="Nom du restaurant ou quartier"
                query={initial.q}
                onQuery={(q, typing) => go({ ...initial, q }, typing)}
                count={activeCount(initial)}
                onOpenFilters={openFilters}
                pending={pending}
                chips={(
                    <>
                        <FilterChip pressed={Boolean(initial.date || initial.time || initial.guests)} onClick={openFilters} className="ev-press">
                            <CalendarDays size={16} aria-hidden="true" />
                            {whenLabel(initial)}
                        </FilterChip>
                        {(dishCount > 0 || initial.dishes) && (
                            <FilterChip pressed={initial.dishes} onClick={() => go({ ...initial, dishes: !initial.dishes })} className="ev-press">
                                Plats du jour
                                {dishCount > 0 && <span className="tabular-nums">{dishCount}</span>}
                            </FilterChip>
                        )}
                    </>
                )}
            >
                {children}
            </FilteredSearch>

            <FiltersSheet
                open={draft !== null}
                onClose={() => setDraft(null)}
                onClear={() => go(EMPTY_FILTERS)}
                onApply={apply}
                subtitle="Votre jour, votre heure, votre table."
                initialFocusRef={dateRef as React.RefObject<HTMLElement>}
            >
                <div className="grid gap-4 sm:grid-cols-2">
                    <TextInput
                        ref={dateRef}
                        label="Jour"
                        type="date"
                        min={today}
                        max={maxDate}
                        value={f.date || today}
                        onChange={(e) => set('date', e.target.value === today ? '' : e.target.value)}
                    />
                    <Select label="Heure" value={f.time} onChange={(e) => set('time', e.target.value)} options={TIME_OPTIONS} />
                    <TextInput
                        label="Personnes"
                        type="number"
                        inputMode="numeric"
                        min={1}
                        max={MAX_GUESTS}
                        step={1}
                        value={f.guests}
                        placeholder={String(DEFAULT_GUESTS)}
                        onChange={(e) => {
                            setGuestsError(null);
                            set('guests', e.target.value.replace(/\D/g, '').slice(0, 2));
                        }}
                        error={guestsError ?? undefined}
                    />
                    <Select label="Ville" value={f.city} onChange={(e) => set('city', e.target.value)} options={cityOptions} />
                </div>
                <fieldset className="min-w-0">
                    <legend className="mb-2 text-sm font-semibold text-foreground-strong">Genre</legend>
                    <div className="flex flex-wrap gap-2">
                        <FilterChip pressed={f.kind === ''} onClick={() => set('kind', '')}>Tous</FilterChip>
                        {KINDS.map((k) => (
                            <FilterChip key={k.value} pressed={f.kind === k.value} onClick={() => set('kind', f.kind === k.value ? '' : k.value)}>
                                {k.label}
                            </FilterChip>
                        ))}
                    </div>
                </fieldset>
                <Switch
                    label="Seulement les tables libres"
                    description="Cache les établissements complets à ce moment-là."
                    checked={f.available}
                    onChange={(v) => set('available', v)}
                />
            </FiltersSheet>
        </>
    );
}

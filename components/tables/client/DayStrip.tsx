'use client';

/**
 * Lot 11b (écrans du client), repris au lot design 2b (D9) : la rangée de jours est celle, partagée, de
 * components/ui/DateField (DayStrip : défilement aimanté, fondu de sortie, jour choisi en orange plein, cible de
 * 44 px), complétée par le champ « Autre jour » qui va jusqu'à 90 jours.
 */
import React from 'react';
import { TextInput } from '@/components/ui/Field';
import { DayStrip as SharedDayStrip } from '@/components/ui/DateField';
import { dayText } from '@/lib/tables/views';

const STRIP_DAYS = 14;
const MAX_DAYS = 90;

function addDays(day: string, n: number): string {
    return new Date(Date.parse(`${day}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);
}

export function DayStrip({ value, today, onChange }: { value: string; today: string; onChange: (day: string) => void }) {
    const inStrip = value >= today && value <= addDays(today, STRIP_DAYS - 1);

    return (
        <fieldset className="min-w-0 space-y-2">
            <legend className="mb-2 text-sm font-semibold text-foreground-strong">Jour</legend>
            <SharedDayStrip value={value} from={today} days={STRIP_DAYS} onChange={onChange} label="Choisir un jour" />
            <TextInput
                label="Autre jour…"
                type="date"
                min={today}
                max={addDays(today, MAX_DAYS)}
                value={inStrip ? '' : value}
                onChange={(e) => {
                    if (e.target.value) onChange(e.target.value);
                }}
                hint={inStrip ? 'Jusqu’à 90 jours à l’avance.' : dayText(value)}
            />
        </fieldset>
    );
}

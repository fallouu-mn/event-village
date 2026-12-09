'use client';

import { useEffect } from 'react';
import { CITY_EVENT, readLocalCity } from '@/lib/events/city-preference';
import { foldText } from '@/lib/text/fold';

/**
 * Lot 12e-2 — plats du jour de la ville du client d'abord, quand elle est connue : ville gardée sur l'appareil
 * (lib/events/city-preference), ou ville du profil annoncée par « Près de chez vous » (évènement `ev:city`). La page reste
 * la même pour tous (HTML en cache, aucune ville dedans) : seul l'ordre CSS des cartes change sur le téléphone, sans
 * requête ni rendu. Ville inconnue : l'ordre du serveur.
 */
export function DishesCityFirst({ listId }: { listId: string }) {
    useEffect(() => {
        const apply = (city: string | null) => {
            const list = document.getElementById(listId);
            if (!list || !city) return;
            const key = foldText(city);
            for (const li of Array.from(list.children) as HTMLElement[]) {
                li.style.order = li.dataset.evCity === key ? '-1' : '';
            }
        };
        apply(readLocalCity());
        const onCity = (e: Event) => apply(typeof (e as CustomEvent).detail === 'string' ? (e as CustomEvent<string>).detail : null);
        window.addEventListener(CITY_EVENT, onCity);
        return () => window.removeEventListener(CITY_EVENT, onCity);
    }, [listId]);
    return null;
}

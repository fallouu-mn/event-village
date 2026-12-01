'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Printer, Search, X } from 'lucide-react';

/**
 * Lot « Légal A » — recherche dans la page et impression d'un texte légal (îlot client, pages légales seulement, hors des
 * pages budgétées). Le texte est rendu par le serveur (LegalBody) ; la recherche masque les sections qui ne contiennent
 * pas les mots cherchés (sans tenir compte des accents ni des majuscules) et dit combien restent.
 */
const fold = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export function LegalTools() {
    const [query, setQuery] = useState('');
    const [found, setFound] = useState<number | null>(null);
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => {
            const sections = Array.from(document.querySelectorAll<HTMLElement>('#legal-body [data-legal-section]'));
            const words = fold(query).split(/\s+/).filter((w) => w.length >= 2);
            if (words.length === 0) {
                sections.forEach((s) => { s.hidden = false; });
                setFound(null);
                return;
            }
            let n = 0;
            for (const s of sections) {
                const text = fold(s.textContent ?? '');
                const match = words.every((w) => text.includes(w));
                s.hidden = !match;
                if (match) n += 1;
            }
            setFound(n);
        }, 150);
        return () => { if (timer.current) clearTimeout(timer.current); };
    }, [query]);

    return (
        <div className="space-y-2 print:hidden">
            <div className="flex items-center gap-2">
                <label className="relative flex min-h-11 flex-1 items-center">
                    <span className="sr-only">Chercher dans la page</span>
                    <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-3 text-muted-foreground" />
                    <input
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Chercher dans la page"
                        className="min-h-11 w-full rounded-2xl border border-input bg-card pl-10 pr-10 text-[15px] text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                    {query !== '' && (
                        <button
                            type="button"
                            onClick={() => setQuery('')}
                            className="absolute right-1 flex h-9 w-9 items-center justify-center rounded-xl text-muted-foreground hover:text-foreground-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            aria-label="Effacer la recherche"
                        >
                            <X size={18} aria-hidden="true" />
                        </button>
                    )}
                </label>
                <button
                    type="button"
                    onClick={() => window.print()}
                    className="flex min-h-11 items-center gap-2 rounded-2xl border border-border bg-card px-3 text-sm font-semibold text-foreground-strong hover:border-primary-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                    <Printer size={18} aria-hidden="true" />
                    <span className="hidden sm:inline">Imprimer</span>
                    <span className="sr-only sm:hidden">Imprimer</span>
                </button>
            </div>
            <p className="min-h-5 text-sm text-muted-foreground" aria-live="polite">
                {found === null ? '' : found === 0 ? 'Aucun passage ne contient ces mots.' : found === 1 ? '1 passage trouvé.' : `${found} passages trouvés.`}
            </p>
        </div>
    );
}

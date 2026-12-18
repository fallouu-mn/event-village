'use client';

import React, { useEffect, useRef, useState } from 'react';
import { FiltersButton } from '@/components/ui/FiltersButton';
import { SearchField } from '@/components/ui/SearchField';
import { cn } from '@/components/ui/cn';

const TYPING_DELAY_MS = 400;

/**
 * Lot « Pouce », côté client (décision 3) — haut des recherches de salles et de tables, comme Explorer : le texte et le bouton
 * « Filtres » sur une ligne, une rangée de puces, les résultats. Le texte part après la frappe, ou tout de suite avec la touche
 * « Rechercher » du clavier. Les filtres vivent dans l'adresse : le champ ne suit l'adresse que si elle change d'ailleurs
 * (retour arrière, filtres effacés), jamais pendant la frappe.
 */
export function FilteredSearch({ name, label, query, onQuery, count, onOpenFilters, chips, pending, children }: {
  /** Nom de la zone de recherche, lu par les lecteurs d'écran. */
  name: string;
  label: string;
  query: string;
  /** `typing` : envoyé pendant la frappe (l'adresse est remplacée, pas empilée dans l'historique). */
  onQuery: (q: string, typing: boolean) => void;
  count: number;
  onOpenFilters: () => void;
  chips: React.ReactNode;
  pending: boolean;
  children: React.ReactNode;
}) {
  const [text, setText] = useState(query);
  const sent = useRef(query);

  useEffect(() => {
    if (query === sent.current) return;
    sent.current = query;
    setText(query);
  }, [query]);

  const send = (typing: boolean): void => {
    const next = text.trim();
    if (next === sent.current) return;
    sent.current = next;
    onQuery(next, typing);
  };
  // Filtres de l'adresse lus au moment de l'envoi, pas au moment de la frappe
  const sendRef = useRef(send);
  sendRef.current = send;
  useEffect(() => {
    if (text.trim() === sent.current) return undefined;
    const timer = window.setTimeout(() => sendRef.current(true), TYPING_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [text]);

  return (
    <div className="space-y-6">
      <form role="search" aria-label={name} className="space-y-3" onSubmit={(e) => { e.preventDefault(); send(false); }}>
        <div className="flex items-start gap-2">
          <SearchField
            label={label}
            hideLabel
            placeholder="Nom ou quartier"
            enterKeyHint="search"
            maxLength={80}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onClear={() => setText('')}
            fieldClassName="min-w-0 flex-1"
          />
          <FiltersButton count={count} onClick={onOpenFilters} />
        </div>
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {chips}
        </div>
      </form>

      <div aria-busy={pending} className={cn('transition-opacity duration-base ease-standard', pending && 'opacity-60')}>
        <p className="sr-only" role="status">{pending ? 'Recherche en cours…' : ''}</p>
        {children}
      </div>
    </div>
  );
}

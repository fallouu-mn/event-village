'use client';

import React, { useEffect, useRef } from 'react';
import { watchList } from '@/lib/ui/liste';
import { cn } from './cn';

/**
 * Lot « Mouvement et retours » — liste dont les lignes partent, arrivent et changent de place en glissant (lib/ui/liste.ts).
 * S'emploie à la place du `<ul>`, du `<ol>` ou du `<div>` : mêmes classes, mêmes attributs, mêmes enfants (clés stables).
 */
export function ListMotion({ as: Tag = 'ul', className, children, ...props }: { as?: 'ul' | 'ol' | 'div' } & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => (ref.current ? watchList(ref.current) : undefined), []);
  return React.createElement(Tag, { ...props, ref, className: cn('relative', className) }, children);
}

'use client';

import React, { createContext, lazy, Suspense, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { actionSucceeded, watchActions } from '@/lib/ui/retour';
import { warmWhenIdle } from '@/lib/ui/warm-when-idle';

// Cartes, icônes et minuterie : chargées au premier toast (et préchargées quand le navigateur est libre), jamais avec la page
// Hors ligne, le morceau peut manquer (absent du cache du service worker) : repli minimal en texte, jamais d'erreur.
const loadToastList = () => import('./ToastCard').catch(() => ({ default: ToastListFallback }));
const ToastList = lazy(loadToastList);

function ToastListFallback({ toasts }: { toasts: ToastItem[]; onDismiss: (id: string) => void }) {
  return (
    <>
      {toasts.map((t) => (
        <p key={t.id} role={t.type === 'error' || t.type === 'warning' ? 'alert' : 'status'} className="pointer-events-auto rounded-xl border border-border bg-popover p-3 text-sm text-foreground shadow-popover">
          {t.message}
        </p>
      ))}
    </>
  );
}

/**
 * Design 1a (direction.md, section 6) — LE système de retours de toute l'application.
 *
 *  - Réussite : se ferme seule après 4 s ; minuterie en pause au survol et tant que le focus est dans le message (WCAG 2.2.1).
 *  - Action qui se défait : `toast.success(message, { onUndo })` ou `toast.undoable(message, onUndo)` : 6 s, bouton
 *    « Annuler ». Jamais après un paiement, un versement ou un SMS parti (la confirmation avant suffit).
 *  - Erreur générale (réseau, serveur) : `toast.error(message, { onRetry })` RESTE jusqu'à sa fermeture, avec « Réessayer »
 *    quand l'action peut être relancée. Une erreur d'un champ ne passe JAMAIS par un toast : elle va sous le champ (Field).
 *  - Trois toasts au plus ; en bas de l'écran sur téléphone (au-dessus de la barre du bas), en haut à droite sur ordinateur ;
 *    annoncés aux lecteurs d'écran (`status` pour une réussite ou une information, `alert` pour une erreur ou une alerte).
 *  - Jamais de code technique : un message qui en a l'air (CODE_EN_CAPITALES, « HTTP 500 », « Error: », JSON, balise) est
 *    remplacé par une phrase simple (garde-fou ; les textes viennent normalement de lib/api/public-error et de la base).
 * Animations : arrivée 200 ms décélérée, départ 150 ms accéléré, coupées si « réduire les animations » (app/globals.css).
 * Affichage (ToastCard.tsx) chargé à la demande : la zone annoncée aux lecteurs d'écran est, elle, présente dès la page.
 */
export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastOptions {
  /** Erreur générale : bouton « Réessayer » qui relance l'action. */
  onRetry?: () => void;
  /** Action qui se défait : bouton « Annuler » (le toast reste alors 6 s). */
  onUndo?: () => void;
}

export interface ToastItem {
  id: string;
  type: ToastType;
  message: string;
  /** null : le toast reste jusqu'à sa fermeture. */
  durationMs: number | null;
  action: { label: 'Annuler' | 'Réessayer'; run: () => void } | null;
  createdAt: number;
}

export interface ToastContextType {
  toast: {
    success: (message: string, options?: ToastOptions) => void;
    undoable: (message: string, onUndo: () => void) => void;
    error: (message: string, options?: ToastOptions) => void;
    info: (message: string) => void;
    warning: (message: string, options?: ToastOptions) => void;
  };
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const TOAST_DURATIONS = { success: 4000, undoable: 6000, info: 4000, warning: 6000 } as const;
export const MAX_TOASTS = 3;
// Lot « Avis », phase 2 (2h) : garde-fou « jamais de code technique » sorti dans ./human-message (petits modules), réexporté ici
import { GENERIC_ERROR, humanToastMessage } from './human-message';
export { GENERIC_ERROR, humanToastMessage };

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const addToast = useCallback((type: ToastType, raw: string, options: ToastOptions = {}) => {
    if (!raw || typeof raw !== 'string') return;
    const message = humanToastMessage(raw);
    const action = options.onUndo
      ? { label: 'Annuler' as const, run: options.onUndo }
      : options.onRetry ? { label: 'Réessayer' as const, run: options.onRetry } : null;
    const durationMs = type === 'error' || (type === 'warning' && options.onRetry)
      ? null
      : options.onUndo ? TOAST_DURATIONS.undoable : TOAST_DURATIONS[type];
    const item: ToastItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type,
      message,
      durationMs,
      action,
      createdAt: Date.now(),
    };
    setToasts((prev) => [...prev.slice(-(MAX_TOASTS - 1)), item]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Préchargement quand le navigateur est libre, jamais pendant le chargement du premier écran d'une page (design 1b,
  // scanner : lib/ui/warm-when-idle.ts). Sans réseau : rien (le morceau viendra au premier toast, ou le repli en texte).
  useEffect(() => warmWhenIdle(() => { void loadToastList(); }), []);

  // Lot « Mouvement et retours » : dernier bouton touché (la coche s'y dessine au succès) ; rebond des rangées, chargé à
  // part quand le navigateur est libre, sur Android seulement (l'iPhone l'a d'origine)
  useEffect(() => watchActions(), []);
  useEffect(() => {
    let stop: (() => void) | undefined;
    let gone = false;
    if (!/Android/i.test(navigator.userAgent)) return undefined;
    const cancel = warmWhenIdle(() => {
      import('@/lib/ui/rebond')
        .then((m) => { if (!gone && m.wantsRebound()) stop = m.armRebound(); })
        .catch(() => undefined); // hors ligne : pas de rebond, jamais d'erreur
    });
    return () => { gone = true; cancel(); stop?.(); };
  }, []);

  const toast = useMemo<ToastContextType['toast']>(
    () => ({
      success: (msg, options) => { addToast('success', msg, options); actionSucceeded(); },
      undoable: (msg, onUndo) => { addToast('success', msg, { onUndo }); actionSucceeded(); },
      error: (msg, options) => addToast('error', msg, options),
      info: (msg) => addToast('info', msg),
      warning: (msg, options) => addToast('warning', msg, options),
    }),
    [addToast],
  );

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      {/* Téléphone : en bas, au-dessus de la barre de navigation ; ordinateur : en haut à droite, sous l'en-tête */}
      <div className="pointer-events-none fixed inset-x-4 bottom-24 z-[100] flex flex-col gap-3 sm:inset-x-auto sm:right-5 sm:w-full sm:max-w-md lg:bottom-auto lg:top-20">
        {toasts.length > 0 && (
          <Suspense fallback={null}>
            <ToastList toasts={toasts} onDismiss={removeToast} />
          </Suspense>
        )}
      </div>
    </ToastContext.Provider>
  );
};

// Repli hors provider : référence stable (évite de relancer les effets qui dépendent de `toast`)
const NOOP_TOAST: ToastContextType['toast'] = {
  success: () => {},
  undoable: () => {},
  error: () => {},
  info: () => {},
  warning: () => {},
};

export const useToast = (): ToastContextType['toast'] => {
  const context = useContext(ToastContext);
  if (!context) {
    return NOOP_TOAST;
  }
  return context.toast;
};

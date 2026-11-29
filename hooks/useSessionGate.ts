'use client';

/**
 * Lot « poids 2 » (décision du 29/11, option A) — l'aide commune des gestes qui dépendent du compte.
 *
 * La session lue dans le cookie est annoncée juste après l'hydratation (lib/auth/auth-state.ts) : pendant ce court moment,
 * AuthProvider dit « session pas encore connue » (sessionState « unknown »). Un geste qui décide sur la session (cloche,
 * menu du compte, favori, acheter, réserver, commander, choisir sa ville…) ne doit jamais la traiter en visiteur :
 *  - session connue : le geste agit tout de suite, comme avant ;
 *  - session pas encore connue : le bouton passe « en cours » (aria-busy, attribut data-ev-session-wait : opacité réduite
 *    en 150 ms, aucune taille changée, coupé si « réduire les animations »), le geste attend la réponse, puis agit selon
 *    elle, avec l'état du dernier rendu (connecté ou visiteur) ;
 *  - pas de réponse en 3 s : le geste agit comme avant (visiteur, ou ce que son code décide sans session).
 *
 * Un seul geste en attente à la fois par appel du crochet ; les touchers répétés pendant l'attente sont ignorés.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { useAuth } from '@/components/providers/AuthProvider';

/** Attente au plus de la session, après quoi le geste agit comme avant. */
export const SESSION_WAIT_MS = 3_000;

/** Attributs de l'état « en cours » d'un bouton qui attend la session. */
export function sessionWaitProps(on: boolean): { 'aria-busy'?: true; 'data-ev-session-wait'?: '' } {
    return on ? { 'aria-busy': true, 'data-ev-session-wait': '' } : {};
}

/** Même état « en cours » posé sur un élément du document (gestes délégués, comme les cœurs des favoris). */
export function markSessionWait(el: Element | null | undefined, on: boolean): void {
    if (!el) return;
    if (on) {
        el.setAttribute('aria-busy', 'true');
        el.setAttribute('data-ev-session-wait', '');
    } else {
        el.removeAttribute('aria-busy');
        el.removeAttribute('data-ev-session-wait');
    }
}

/**
 * `handler` : le geste, réécrit à chaque rendu (il lit l'état du compte de son rendu) ; `onWait` : décoration facultative
 * pendant l'attente (élément du document). Rend `run` (à appeler au toucher), `pending` et `waitProps` (à poser sur le
 * bouton).
 */
export function useSessionGate<A extends unknown[]>(
    handler: (...args: A) => unknown,
    onWait?: (on: boolean, ...args: A) => void,
): { run: (...args: A) => void; pending: boolean; waitProps: ReturnType<typeof sessionWaitProps> } {
    const { sessionState, waitForSession } = useAuth();
    const handlerRef = useRef(handler);
    handlerRef.current = handler;
    const onWaitRef = useRef(onWait);
    onWaitRef.current = onWait;
    const unknownRef = useRef(sessionState === 'unknown');
    unknownRef.current = sessionState === 'unknown';
    const waitingRef = useRef(false);
    const aliveRef = useRef(true);
    const [pending, setPending] = useState(false);

    useEffect(() => {
        aliveRef.current = true;
        return () => {
            aliveRef.current = false;
        };
    }, []);

    const run = useCallback((...args: A): void => {
        if (!unknownRef.current) {
            void handlerRef.current(...args);
            return;
        }
        if (waitingRef.current) return;
        waitingRef.current = true;
        setPending(true);
        onWaitRef.current?.(true, ...args);
        void waitForSession(SESSION_WAIT_MS).then(() => {
            // Un tour de plus : le geste part avec l'état du compte du rendu qui suit l'annonce
            setTimeout(() => {
                waitingRef.current = false;
                onWaitRef.current?.(false, ...args);
                if (!aliveRef.current) return;
                setPending(false);
                void handlerRef.current(...args);
            }, 0);
        });
    }, [waitForSession]);

    return { run, pending, waitProps: sessionWaitProps(pending) };
}

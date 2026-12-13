'use client';

/**
 * Lot « Glisser pour payer » — barre unique de confirmation de TOUS les paiements (billets, salles, tables, commandes,
 * abonnement). Elle remplace le bouton « Payer » une fois l'opérateur choisi ; la logique d'argent des écrans (routes,
 * clé d'idempotence, messages du serveur) ne change pas : la barre appelle `onConfirm`, qui est l'ancien clic.
 *
 *  - Glisser la poignée : le remplissage orange suit le doigt ; au-delà de 85 % la poignée se verrouille au bout, une
 *    vibration courte confirme, la barre dit « Paiement en cours… » ; en dessous, la poignée revient (ressort).
 *  - Pendant le glissement, AUCUNE mise à jour de l'état React : positions écrites dans le style (transform) par
 *    requestAnimationFrame, mesures lues une seule fois à l'appui. `touch-action: pan-y` : le défilement vertical de la
 *    page reste libre, même en partant de la barre.
 *  - Clavier : la poignée prend le focus ; Entrée ou Espace valident, la flèche droite avance, la flèche gauche ramène.
 *    Lecteurs d'écran : bouton « Payer 15 000 francs avec Wave » ; leur activation vaut le geste complet.
 *  - Toucher sans glisser : trois appuis rapprochés (un tiers chacun) ; jamais un appui seul (lib/ui/swipe-to-pay.ts).
 *  - Lot UX-B : bouton visible « Confirmer le paiement » sous la barre — même porte (garde anti-double, raison de
 *    blocage), pour qui ne devine pas le geste ; le glissement reste le chemin principal.
 *  - Verrouillée après validation : un second geste est ignoré tant que le paiement n'a pas répondu. Échec : la poignée
 *    revient au début, un message court invite à recommencer.
 *  - Grisée, avec sa raison écrite dessous, tant que le paiement n'est pas possible (opérateur à choisir…).
 *  - Pulsation de la flèche à l'arrêt : 3 fois puis immobile. « Réduire les animations » : ni ressort ni pulsation,
 *    validation et retour immédiats.
 */

import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, ChevronsRight, Info, Loader2, RotateCcw } from 'lucide-react';
import { cn } from '@/components/ui/cn';
import { Button } from '@/components/ui/Button';
import { formatFcfa } from '@/lib/format';
import { lightVibration } from '@/lib/ui/haptics';
import {
    SWIPE_KEY_STEP,
    SWIPE_MOVE_SLOP,
    SWIPE_TAP_IDLE_MS,
    SWIPE_TAP_STEP,
    clampSwipe,
    createSwipeGate,
    swipeReached,
    swipeSpokenLabel,
    swipeStep,
} from '@/lib/ui/swipe-to-pay';

export interface SwipeToPayProps {
    /** Montant affiché sous « Glisser pour payer » et dit aux lecteurs d'écran ; null : aucun montant connu ici. */
    amount: number | null;
    /**
     * Texte affiché sous « Glisser pour payer » quand `amount` est null (solde de commande : reste connu, frais en
     * plus calculés ensuite par le serveur — jamais présentés comme le total exact).
     */
    amountLabel?: string | null;
    /** Opérateur choisi (« Wave », « Orange Money ») : nom du bouton pour les lecteurs d'écran. */
    operatorLabel?: string | null;
    /** Lance le paiement (l'ancien clic sur « Payer ») ; la barre reste verrouillée jusqu'à sa fin. */
    onConfirm: () => void | Promise<void>;
    /** Paiement en cours côté écran (la barre reste verrouillée tant que c'est vrai). */
    busy?: boolean;
    /** Raison pour laquelle on ne peut pas encore payer : barre grisée, raison écrite dessous. */
    disabledReason?: string | null;
    /** Le dernier essai n'a pas abouti (message affiché par l'écran) : invitation courte à recommencer. */
    failed?: boolean;
    /**
     * Dans une fenêtre qui défile (corps de Modal, marge p-4 / sm:p-6) : barre collée au bord bas, au-dessus de la zone sûre.
     * Chromium colle un élément `sticky` au bord intérieur de la marge : décalage négatif égal à la marge (run 1018).
     */
    sticky?: boolean;
    className?: string;
}

/** Retour de la poignée : ressort léger (petit dépassement), 420 ms. */
const SPRING = 'transform 420ms cubic-bezier(0.34, 1.56, 0.64, 1)';
/** Arrivée au bout ou pas du clavier : 180 ms, sans dépassement. */
const SNAP = 'transform 180ms cubic-bezier(0.2, 0, 0, 1)';
/** Largeur occupée par la poignée au repos (56 px + 2 × 4 px de marge) : le remplissage l'entoure. */
const KNOB_SPAN = '4rem';

function reducedMotion(): boolean {
    return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function SwipeToPay({
    amount,
    amountLabel = null,
    operatorLabel = null,
    onConfirm,
    busy = false,
    disabledReason = null,
    failed = false,
    sticky = false,
    className,
}: SwipeToPayProps) {
    const uid = useId();
    const hintId = `${uid}-aide`;
    const reasonId = `${uid}-raison`;
    const trackRef = useRef<HTMLDivElement>(null);
    const knobRef = useRef<HTMLButtonElement>(null);
    const fillRef = useRef<HTMLSpanElement>(null);
    const labelRef = useRef<HTMLSpanElement>(null);
    const [gate] = useState(createSwipeGate);
    // État du geste, hors de React : aucun rendu pendant le glissement
    const drag = useRef({ active: false, pointerId: -1, startX: 0, base: 0, x: 0, max: 0, moved: false, frame: 0 });
    const suppressClick = useRef(false);
    const tapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const [pending, setPending] = useState(false);

    const locked = pending || busy;
    const blocked = disabledReason !== null && !locked;

    /** Course disponible (px), lue à l'appui seulement. */
    const measure = useCallback((): number => {
        const track = trackRef.current;
        const knob = knobRef.current;
        if (!track || !knob) return 0;
        return Math.max(0, track.clientWidth - knob.offsetWidth - 2 * knob.offsetLeft);
    }, []);

    /** Écrit la position dans le style (transform), sans rendu React. */
    const paint = useCallback((x: number, mode: 'none' | 'spring' | 'snap') => {
        const knob = knobRef.current;
        const fill = fillRef.current;
        const label = labelRef.current;
        const max = drag.current.max;
        const transition = mode === 'none' || reducedMotion() ? 'none' : mode === 'spring' ? SPRING : SNAP;
        if (knob) {
            knob.style.transition = transition;
            knob.style.transform = `translate3d(${x}px, 0, 0)`;
        }
        if (fill) {
            fill.style.transition = transition;
            fill.style.transform = `translate3d(calc(-100% + ${KNOB_SPAN} + ${x}px), 0, 0)`;
        }
        if (label) label.style.opacity = String(max > 0 ? Math.max(0, 1 - (x / max) * 1.6) : 1);
        drag.current.x = x;
    }, []);

    const clearTapTimer = () => {
        if (tapTimer.current !== null) {
            clearTimeout(tapTimer.current);
            tapTimer.current = null;
        }
    };

    const confirm = useCallback(() => {
        if (blocked || locked || !gate.enter()) return;
        clearTapTimer();
        drag.current.max = drag.current.max || measure();
        paint(drag.current.max, 'snap');
        lightVibration();
        setPending(true);
        Promise.resolve()
            .then(() => onConfirm())
            .catch((err: unknown) => {
                console.error('[glisser pour payer] lancement du paiement impossible :', err instanceof Error ? err.message : String(err));
            })
            .finally(() => setPending(false));
    }, [blocked, locked, gate, measure, onConfirm, paint]);

    // Paiement en cours (y compris relancé par l'écran, après la vérification du numéro) : poignée au bout. Fin du paiement
    // sans changement d'écran (refus, erreur, saisie à corriger) : la poignée revient au début
    const wasLocked = useRef(false);
    useEffect(() => {
        if (locked) {
            wasLocked.current = true;
            drag.current.max = measure();
            paint(drag.current.max, 'snap');
            return;
        }
        if (!wasLocked.current) return;
        wasLocked.current = false;
        gate.release();
        paint(0, 'spring');
    }, [locked, gate, measure, paint]);

    useEffect(() => () => {
        clearTapTimer();
        cancelAnimationFrame(drag.current.frame);
    }, []);

    const back = (mode: 'spring' | 'snap') => {
        clearTapTimer();
        paint(0, mode);
    };

    const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
        suppressClick.current = false;
        if (blocked || locked || (e.pointerType === 'mouse' && e.button !== 0)) return;
        clearTapTimer();
        const d = drag.current;
        d.active = true;
        d.pointerId = e.pointerId;
        d.startX = e.clientX;
        d.base = d.x;
        d.moved = false;
        d.max = measure();
        e.currentTarget.setPointerCapture(e.pointerId);
        e.currentTarget.dataset.drag = '1';
    };

    const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
        const d = drag.current;
        if (!d.active || e.pointerId !== d.pointerId) return;
        const dx = e.clientX - d.startX;
        if (!d.moved && Math.abs(dx) < SWIPE_MOVE_SLOP) return;
        d.moved = true;
        const x = clampSwipe(d.base + dx, d.max);
        cancelAnimationFrame(d.frame);
        d.frame = requestAnimationFrame(() => paint(x, 'none'));
    };

    const endDrag = (e: React.PointerEvent<HTMLButtonElement>, cancelled: boolean) => {
        const d = drag.current;
        if (!d.active || e.pointerId !== d.pointerId) return;
        d.active = false;
        delete e.currentTarget.dataset.drag;
        if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
        if (!d.moved) return; // simple appui : traité par onClick
        suppressClick.current = true;
        cancelAnimationFrame(d.frame);
        const x = clampSwipe(d.base + (e.clientX - d.startX), d.max);
        if (!cancelled && swipeReached(x, d.max)) confirm();
        else back('spring');
    };

    const onClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (suppressClick.current) {
            suppressClick.current = false;
            return;
        }
        if (blocked || locked) return;
        // Activation sans pointeur (lecteur d'écran) : équivalent du geste complet
        if (e.detail === 0) {
            confirm();
            return;
        }
        // Appui sans glisser : un tiers de la course ; trois appuis rapprochés pour payer
        const d = drag.current;
        d.max = measure();
        const x = swipeStep(d.x, d.max, SWIPE_TAP_STEP);
        if (swipeReached(x, d.max)) {
            confirm();
            return;
        }
        paint(x, 'snap');
        clearTapTimer();
        tapTimer.current = setTimeout(() => back('spring'), SWIPE_TAP_IDLE_MS);
    };

    const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            confirm();
            return;
        }
        if (blocked || locked) return;
        const d = drag.current;
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            clearTapTimer();
            d.max = measure();
            const x = swipeStep(d.x, d.max, SWIPE_KEY_STEP);
            if (swipeReached(x, d.max)) confirm();
            else paint(x, 'snap');
        } else if (e.key === 'ArrowLeft' || e.key === 'Home') {
            e.preventDefault();
            back('snap');
        }
    };

    const label = locked ? 'Paiement en cours' : swipeSpokenLabel(amount, operatorLabel);
    const describedBy = [hintId, blocked ? reasonId : null].filter(Boolean).join(' ');

    return (
        <div
            data-testid="glisser-payer"
            className={cn(
                sticky &&
                    'sticky -bottom-4 z-10 -mx-4 -mb-4 border-t border-border bg-popover px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 sm:-bottom-6 sm:-mx-6 sm:-mb-6 sm:px-6 sm:pb-6',
                className,
            )}
        >
            <div
                ref={trackRef}
                className={cn(
                    'relative h-16 w-full touch-pan-y select-none overflow-hidden rounded-full',
                    blocked ? 'bg-muted' : 'bg-foreground-strong shadow-md',
                )}
            >
                {/* Remplissage orange : son bord droit suit la poignée (au repos, un anneau autour d'elle) */}
                <span
                    ref={fillRef}
                    aria-hidden="true"
                    className={cn('absolute inset-y-0 left-0 w-full rounded-full bg-primary', blocked && 'invisible')}
                    style={{ transform: `translate3d(calc(-100% + ${KNOB_SPAN}), 0, 0)` }}
                />

                {/* Clés distinctes : sans elles, React réutilise le même <span>, dont le glissement a mis l'opacité à 0 (le
                    texte « Paiement en cours… » restait invisible, capture du run 1020) */}
                {locked ? (
                    <span
                        key="en-cours"
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 flex items-center justify-center pl-4 pr-16 text-base font-bold text-primary-foreground"
                    >
                        Paiement en cours…
                    </span>
                ) : (
                    <span
                        key="repos"
                        ref={labelRef}
                        aria-hidden="true"
                        className={cn(
                            'pointer-events-none absolute inset-0 flex flex-col items-center justify-center pl-16 pr-12 text-center leading-tight',
                            blocked ? 'text-muted-foreground' : 'text-background',
                        )}
                    >
                        <span className="text-base font-bold">Glisser pour payer</span>
                        {amount !== null && <span className={cn('text-sm font-semibold tabular-nums', !blocked && 'opacity-80')}>{formatFcfa(amount)}</span>}
                        {amount === null && amountLabel && <span className={cn('text-sm font-semibold tabular-nums', !blocked && 'opacity-80')}>{amountLabel}</span>}
                    </span>
                )}

                {!locked && (
                    <ChevronsRight
                        aria-hidden="true"
                        size={22}
                        className={cn('pointer-events-none absolute right-4 top-1/2 -translate-y-1/2', blocked ? 'text-muted-foreground opacity-60' : 'ev-swipe-chevrons text-background')}
                    />
                )}

                <button
                    ref={knobRef}
                    type="button"
                    aria-label={label}
                    aria-describedby={describedBy}
                    aria-disabled={blocked || locked ? true : undefined}
                    aria-busy={locked || undefined}
                    onPointerDown={onPointerDown}
                    onPointerMove={onPointerMove}
                    onPointerUp={(e) => endDrag(e, false)}
                    onPointerCancel={(e) => endDrag(e, true)}
                    onClick={onClick}
                    onKeyDown={onKeyDown}
                    className={cn(
                        'ev-swipe-knob absolute left-1 top-1 flex h-14 w-14 touch-pan-y items-center justify-center rounded-full will-change-transform',
                        'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring',
                        blocked
                            ? 'cursor-not-allowed border border-border bg-card text-muted-foreground'
                            : 'cursor-grab bg-background text-foreground-strong shadow-lg active:cursor-grabbing',
                    )}
                >
                    {locked ? (
                        <Loader2 size={24} aria-hidden="true" className="motion-safe:animate-spin" />
                    ) : (
                        <ArrowRight size={24} strokeWidth={2.5} aria-hidden="true" className={blocked ? undefined : 'ev-swipe-nudge'} />
                    )}
                </button>
            </div>

            {!locked && (
                <Button type="button" variant="secondary" fullWidth className="mt-2" disabled={blocked} onClick={confirm} data-testid="confirmer-paiement">
                    Confirmer le paiement
                </Button>
            )}

            <span id={hintId} className="sr-only">
                Faites glisser la flèche jusqu’au bout, touchez-la trois fois, utilisez le bouton « Confirmer le paiement », ou appuyez sur Entrée.
            </span>
            {blocked && (
                <p id={reasonId} className="mt-2 flex items-start justify-center gap-2 text-center text-sm text-muted-foreground">
                    <Info size={16} aria-hidden="true" className="mt-0.5 flex-shrink-0" />
                    <span>{disabledReason}</span>
                </p>
            )}
            {failed && !locked && !blocked && (
                <p role="status" className="mt-2 flex items-start justify-center gap-2 text-center text-sm text-foreground">
                    <RotateCcw size={16} aria-hidden="true" className="mt-0.5 flex-shrink-0 text-primary-text" />
                    <span>Le paiement n’est pas parti. Lisez le message plus haut, puis réessayez.</span>
                </p>
            )}
        </div>
    );
}

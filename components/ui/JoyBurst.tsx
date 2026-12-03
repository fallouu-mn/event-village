'use client';

/**
 * Petit lot « joie/confettis » — explosion de joie après un paiement réussi (rapport : docs/confettis-rapport.md).
 * Règles (quand, combien, couleurs, mouvement) : lib/ui/joie.ts. Ce composant n'est JAMAIS dans le premier affichage
 * d'une page : il est chargé à part (next/dynamic) au moment de la fête, puis démonté.
 *
 *  - Gerbe de confettis dessinée dans un canvas (au plus 120 pièces, une seule boucle requestAnimationFrame), partie du
 *    bas au centre, qui tourne en retombant et s'efface : 1,5 s au total. Vibration courte quand le téléphone le permet.
 *    Aucun son.
 *  - Ne fait jamais attendre : calque fixe sans pointeur, rien n'est caché ni décalé, aucun clic bloqué. Un toucher (ou
 *    une touche du clavier) n'importe où arrête tout aussitôt.
 *  - « Réduire les animations » : aucun confetti, seulement le message et sa coche, en fondu.
 *  - Accessibilité : le dessin est masqué aux lecteurs d'écran ; le message est annoncé (zone status posée vide, texte
 *    écrit juste après, pour que l'annonce parte à coup sûr).
 *  - Fin : boucle arrêtée, écouteurs retirés, canvas ramené à 0 × 0, pièces oubliées, puis `onDone` (la page démonte).
 */
import React, { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { lightVibration } from '@/lib/ui/haptics';
import {
  JOY_COLORS,
  JOY_EDGE,
  JOY_MESSAGE_MS,
  createJoyPieces,
  joyMessageTop,
  joyOpacity,
  prefersReducedMotion,
  stepJoyPiece,
  type JoyColor,
  type JoyPiece,
} from '@/lib/ui/joie';

const FILL: Record<JoyColor, string> = Object.fromEntries(
  Object.entries(JOY_COLORS).map(([name, [r, g, b]]) => [name, `rgb(${r}, ${g}, ${b})`]),
) as Record<JoyColor, string>;
/** Liseré gris moyen des pièces noires et blanches : visibles sur fond clair comme sur fond sombre. */
const EDGE = `rgba(${JOY_EDGE.join(', ')})`;
const MESSAGE_FADE_MS = 300;

/**
 * `anchorId` : repère de la page sous lequel poser la pastille (sur /paiement : le titre, le rond vert « confirmé » au-dessus
 * reste visible) ; sans repère utilisable, la pastille reste en haut de l'écran.
 */
export function JoyBurst({ message, onDone, anchorId }: { message: string; onDone: () => void; anchorId?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  const [reduced] = useState(prefersReducedMotion);
  const [spoken, setSpoken] = useState('');
  const [shown, setShown] = useState(false);
  const [top, setTop] = useState<number | null>(null);

  useEffect(() => {
    let frame = 0;
    let finished = false;
    let pieces: JoyPiece[] = [];
    const timers: number[] = [];
    const canvas = canvasRef.current;

    const freeCanvas = (): void => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      pieces = [];
      if (canvas) {
        canvas.width = 0;
        canvas.height = 0;
      }
    };

    const finish = (): void => {
      if (finished) return;
      finished = true;
      freeCanvas();
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener('pointerdown', stopNow, true);
      window.removeEventListener('keydown', stopNow, true);
      document.removeEventListener('visibilitychange', onHidden);
      setShown(false);
      timers.push(window.setTimeout(() => doneRef.current(), MESSAGE_FADE_MS));
    };
    // Un toucher n'importe où : tout s'arrête, le toucher lui-même passe normalement (écouteur passif, rien d'empêché).
    function stopNow(): void {
      finish();
    }
    function onHidden(): void {
      if (document.visibilityState === 'hidden') finish();
    }

    window.addEventListener('pointerdown', stopNow, { capture: true, passive: true });
    window.addEventListener('keydown', stopNow, true);
    document.addEventListener('visibilitychange', onHidden);

    lightVibration();
    // Zone status d'abord vide, texte ensuite : l'annonce part même quand la zone vient d'apparaître.
    timers.push(window.setTimeout(() => {
      if (anchorId) {
        const anchor = document.getElementById(anchorId);
        setTop(joyMessageTop(anchor ? anchor.getBoundingClientRect().bottom : null, window.innerHeight));
      }
      setSpoken(message);
      setShown(true);
    }, 60));
    timers.push(window.setTimeout(finish, JOY_MESSAGE_MS));

    const ctx = !reduced && canvas ? canvas.getContext('2d') : null;
    if (ctx && canvas) {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      pieces = createJoyPieces(width, height);
      const start = performance.now();
      let last = start;

      const draw = (now: number): void => {
        const t = now - start;
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const alpha = joyOpacity(t);
        if (alpha <= 0) {
          freeCanvas();
          return;
        }
        ctx.globalAlpha = alpha;
        ctx.lineWidth = 1;
        ctx.strokeStyle = EDGE;
        for (const p of pieces) {
          stepJoyPiece(p, dt);
          if (p.y > height + 24) continue;
          const c = Math.cos(p.angle);
          const s = Math.sin(p.angle);
          const k = Math.cos(p.tilt);
          // rotation puis bascule (largeur apparente k) : le confetti tourne sur lui-même en tombant
          ctx.setTransform(c * dpr, s * dpr, -s * k * dpr, c * k * dpr, p.x * dpr, p.y * dpr);
          ctx.fillStyle = FILL[p.color];
          ctx.beginPath();
          if (p.round) ctx.ellipse(0, 0, p.w / 2, p.w / 2, 0, 0, Math.PI * 2);
          else ctx.rect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.fill();
          if (p.color === 'blanc' || p.color === 'noir') ctx.stroke();
        }
        frame = window.requestAnimationFrame(draw);
      };
      frame = window.requestAnimationFrame(draw);
    }

    return () => {
      finished = true;
      freeCanvas();
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener('pointerdown', stopNow, true);
      window.removeEventListener('keydown', stopNow, true);
      document.removeEventListener('visibilitychange', onHidden);
    };
  }, [message, reduced, anchorId]);

  return (
    <>
      {!reduced && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          data-ev-joie=""
          className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
        />
      )}
      <div
        className={`pointer-events-none fixed inset-x-0 z-[61] flex justify-center px-4 ${top === null ? 'top-[max(5rem,18vh)]' : ''}`}
        style={top === null ? undefined : { top }}
      >
        <p
          role="status"
          aria-live="polite"
          aria-atomic="true"
          data-ev-joie-message=""
          className={`flex items-center gap-2.5 rounded-full border border-border bg-card py-2.5 pl-2.5 pr-5 text-base font-semibold text-foreground-strong shadow-lg transition-[opacity,transform] duration-300 ease-out motion-reduce:transform-none ${shown ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}
        >
          {spoken && (
            <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-vif text-brand-vif-foreground">
              <Check size={16} strokeWidth={3} />
            </span>
          )}
          {spoken}
        </p>
      </div>
    </>
  );
}

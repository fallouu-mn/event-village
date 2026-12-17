import { reducedMotion } from './mouvement';

/**
 * Lot « Mouvement et retours » (règle 4) — rebond en bout de défilement des rangées, des carrousels, des feuilles et des
 * listes internes. JAMAIS la page entière : seul un élément qui défile à l'intérieur de la page est concerné.
 *
 * L'iPhone a déjà ce rebond partout : rien n'y est ajouté. Android ne l'a que pour la page ; ce module le donne au reste.
 *  - au bout, le doigt qui tire encore déplace la rangée de moins en moins (36 px au plus), puis elle revient en 280 ms ;
 *  - une rangée lancée qui touche son bout avance d'un petit pas et revient ;
 *  - écouteurs passifs : le défilement n'est jamais retenu ; rien n'est mesuré tant que le doigt n'a pas bougé de 6 px ;
 *  - transform seulement. Ni carte, ni plan de salle, ni élément `data-ev-sans-rebond`.
 * Module chargé quand le navigateur est libre, sur Android tactile seulement (components/ui/Toast.tsx).
 */
export const REBOUND_MAX_PX = 36;
export const REBOUND_BACK_MS = 280;
const START_PX = 6;
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

/** Déplacement affiché pour `pull` px tirés au-delà du bord : suit le doigt puis résiste, jamais plus de REBOUND_MAX_PX. */
export function reboundOffset(pull: number): number {
    const d = REBOUND_MAX_PX * (1 - 1 / ((Math.abs(pull) * 0.55) / REBOUND_MAX_PX + 1));
    return Math.sign(pull) * Math.round(d * 10) / 10;
}

/** Petit pas d'une rangée lancée (px/ms) qui touche son bout : 0 si elle arrive doucement. */
export function reboundKick(speed: number): number {
    return Math.abs(speed) < 0.4 ? 0 : Math.sign(speed) * Math.min(18, Math.abs(speed) * 8);
}

type Axis = 'x' | 'y';

function scrollerOf(from: Element | null, axis: Axis): HTMLElement | null {
    for (let el = from; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
        if (!(el instanceof HTMLElement)) continue;
        if (el.matches('.leaflet-container, [data-ev-sans-rebond], [role="slider"], .ev-swipe-knob')) return null;
        const room = axis === 'x' ? el.scrollWidth - el.clientWidth : el.scrollHeight - el.clientHeight;
        if (room <= 1) continue;
        const style = getComputedStyle(el);
        const flow = axis === 'x' ? style.overflowX : style.overflowY;
        if (flow !== 'auto' && flow !== 'scroll') continue;
        // Liste qui rend le défilement à la page une fois au bout : c'est la page qui bouge, rien à ajouter
        if (axis === 'y' && style.overscrollBehaviorY === 'auto') return null;
        // Un élément déjà déplacé par son écran (carrousel maison) garde son propre mouvement
        return style.transform === 'none' && !style.touchAction.includes('none') ? el : null;
    }
    return null;
}

const position = (el: HTMLElement, axis: Axis): number => (axis === 'x' ? el.scrollLeft : el.scrollTop);
const limit = (el: HTMLElement, axis: Axis): number => (axis === 'x' ? el.scrollWidth - el.clientWidth : el.scrollHeight - el.clientHeight);
const move = (axis: Axis, px: number): string => (axis === 'x' ? `translateX(${px}px)` : `translateY(${px}px)`);

export function armRebound(): () => void {
    let start: { x: number; y: number; target: Element | null } | null = null;
    let axis: Axis | null = null;
    let el: HTMLElement | null = null;
    let origin = 0;
    let shown = 0;
    let last = { pos: 0, at: 0, speed: 0 };
    let stopFling: (() => void) | null = null;

    const back = (): void => {
        if (el && axis && shown !== 0) {
            el.style.transform = '';
            el.animate([{ transform: move(axis, shown) }, { transform: 'none' }], { duration: REBOUND_BACK_MS, easing: EASE });
        }
        shown = 0;
    };
    const reset = (): void => { start = null; axis = null; el = null; };

    const onStart = (e: TouchEvent): void => {
        stopFling?.();
        back();
        reset();
        if (e.touches.length !== 1 || reducedMotion()) return;
        start = { x: e.touches[0].clientX, y: e.touches[0].clientY, target: e.target as Element | null };
    };
    const onMove = (e: TouchEvent): void => {
        if (!start || e.touches.length !== 1) return;
        const { clientX, clientY } = e.touches[0];
        if (!axis) {
            const dx = clientX - start.x;
            const dy = clientY - start.y;
            if (Math.max(Math.abs(dx), Math.abs(dy)) < START_PX) return;
            axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
            el = scrollerOf(start.target, axis);
            if (!el) { start = null; return; }
            last = { pos: position(el, axis), at: e.timeStamp, speed: 0 };
        }
        if (!el) return;
        const finger = axis === 'x' ? clientX : clientY;
        const pos = position(el, axis);
        const dt = e.timeStamp - last.at;
        if (dt > 0) last = { pos, at: e.timeStamp, speed: (last.pos - pos) / dt };
        const atStart = pos <= 0.5;
        const atEnd = pos >= limit(el, axis) - 1;
        // `origin` : place du doigt quand le bord a été atteint ; tirer commence là, jamais d'à-coup
        if (!atStart && !atEnd) { origin = finger; if (shown !== 0) back(); return; }
        if (shown === 0 && origin === 0) origin = finger;
        const pull = finger - origin;
        if ((pull > 0 && !atStart) || (pull < 0 && !atEnd)) { origin = finger; if (shown !== 0) back(); return; }
        shown = reboundOffset(pull);
        el.style.transform = shown === 0 ? '' : move(axis, shown);
    };
    const onEnd = (): void => {
        origin = 0;
        const row = el;
        const way = axis;
        if (shown !== 0) back();
        else if (row && way && Math.abs(last.speed) > 0.1) stopFling = watchFling(row, way);
        reset();
    };

    document.addEventListener('touchstart', onStart, { passive: true });
    document.addEventListener('touchmove', onMove, { passive: true });
    document.addEventListener('touchend', onEnd, { passive: true });
    document.addEventListener('touchcancel', onEnd, { passive: true });
    return () => {
        stopFling?.();
        document.removeEventListener('touchstart', onStart);
        document.removeEventListener('touchmove', onMove);
        document.removeEventListener('touchend', onEnd);
        document.removeEventListener('touchcancel', onEnd);
    };
}

/** Élan après le doigt : au moment où la rangée touche son bout, un petit pas et retour. Une fois, puis plus rien. */
function watchFling(el: HTMLElement, axis: Axis): () => void {
    let pos = position(el, axis);
    let at = performance.now();
    const stop = (): void => { el.removeEventListener('scroll', onScroll); window.clearTimeout(timer); };
    const onScroll = (): void => {
        const now = performance.now();
        const next = position(el, axis);
        const speed = now > at ? (pos - next) / (now - at) : 0;
        pos = next;
        at = now;
        if (next > 0.5 && next < limit(el, axis) - 1) return;
        stop();
        const kick = reboundKick(speed);
        if (kick !== 0) el.animate([{ transform: 'none' }, { transform: move(axis, kick), easing: EASE }, { transform: 'none' }], { duration: 300, easing: 'ease-out' });
    };
    const timer = window.setTimeout(stop, 2_500);
    el.addEventListener('scroll', onScroll, { passive: true });
    return stop;
}

/** Android tactile, sans « réduire les animations » : les seuls appareils qui n'ont pas déjà ce rebond. */
export function wantsRebound(): boolean {
    return /Android/i.test(navigator.userAgent) && matchMedia('(pointer: coarse)').matches && !reducedMotion();
}

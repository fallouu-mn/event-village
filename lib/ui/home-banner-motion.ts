/**
 * Accueil B — mouvement du bandeau de l'accueil, sans bibliothèque ni React (îlot BannerRotator : quelques centaines
 * d'octets). Le serveur écrit toutes les vues ; ce module ne fait que poser des attributs, le CSS (app/globals.css,
 * « Accueil B ») fait le reste :
 *  - [data-ev-slide] : une vue ; [data-on] = vue visible, [data-near] = la suivante (invisible, son affiche se charge),
 *    [data-prev] = celle qui part (visible le temps du fondu) ; l'affiche des autres n'est pas affichée (chargement différé :
 *    elle n'est pas demandée) ;
 *  - [data-ev-halo] (accueil v3) : halo de la couleur de l'affiche, un calque par vue ; [data-on] = celui de la vue affichée ;
 *  - [data-ev-dot] : un point décoratif (accueil v3 : façon iOS, dans la bande [data-ev-dots], haute de 44 px : la toucher va
 *    au point le plus proche) ; [data-on] sur celui de la vue affichée. Une animation invisible de 5 s sur ce point
 *    (app/globals.css) tient le temps quand le bandeau tourne ([data-ev-run]) ; sa fin fait passer à la vue suivante : le
 *    temps est tenu par le navigateur, la pause aussi (animation-play-state) ;
 *  - [data-ev-hold] : en pause (toucher, souris, clavier dedans, onglet caché, bandeau hors de l'écran, bouton) ;
 *  - [data-ev-still] : « réduire les animations » : aucune rotation, la première vue reste, les points marchent.
 * Annonce polie du titre seulement quand la personne change elle-même de vue, jamais à chaque rotation automatique.
 * Accueil v3 : les boutons précédent/suivant ([data-ev-prev]/[data-ev-next]) marchent au clic, et les flèches du clavier
 * partout dans la section. Choisir soi-même une vue (bouton, clavier, points, balayage) arrête la rotation : elle reprend par
 * le bouton de pause. Au doigt, la carte suit un peu le mouvement (résistance douce) et revient. « Réduire les animations »
 * coupe toujours la rotation et ce suivi.
 */

const SWIPE_MIN_PX = 40;
const FADE_MS = 300;
/** Part du mouvement du doigt rendue par la carte (résistance). */
const DRAG_RATIO = 0.28;

type Reason = 'hover' | 'focus' | 'touch' | 'hidden' | 'offscreen' | 'user';

/** Élément affiché (une vue masquée n'a aucune boîte). */
function shown(el: HTMLElement): boolean {
    return el.getClientRects().length > 0;
}

export function startHomeBanner(root: HTMLElement): () => void {
    const allSlides = (): HTMLElement[] => Array.from(root.querySelectorAll<HTMLElement>('[data-ev-slide]'));
    const slides = (): HTMLElement[] => allSlides().filter(shown);
    const dots = (): HTMLElement[] => Array.from(root.querySelectorAll<HTMLElement>('[data-ev-dot]')).filter(shown);
    const pauseButton = root.querySelector<HTMLButtonElement>('[data-ev-pause]');
    // Lot design 2c : zone d'annonce [data-ev-say] (et non plus [data-ev-live], attribut des badges « En cours » que l'îlot
    // CardLiveBadges masquait : l'annonce n'était plus lue)
    const live = root.querySelector<HTMLElement>('[data-ev-say]');
    const track = root.querySelector<HTMLElement>('[data-ev-track]');
    if (allSlides().length < 2) return () => {};

    const holds = new Set<Reason>();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cleanups: Array<() => void> = [];
    const on = <E extends Event>(el: EventTarget, type: string, fn: (e: E) => void, opts?: AddEventListenerOptions): void => {
        el.addEventListener(type, fn as EventListener, opts);
        cleanups.push(() => el.removeEventListener(type, fn as EventListener, opts));
    };
    let fadeTimer = 0;

    const current = (): number => Math.max(0, slides().findIndex((s) => s.hasAttribute('data-on')));

    const sync = (): void => {
        if (holds.size > 0) root.setAttribute('data-ev-hold', '');
        else root.removeAttribute('data-ev-hold');
        const still = reduced.matches;
        root.toggleAttribute('data-ev-still', still);
        root.toggleAttribute('data-ev-run', !still);
        if (pauseButton) {
            const paused = holds.has('user');
            pauseButton.setAttribute('aria-label', paused ? 'Reprendre le défilement' : 'Mettre en pause le défilement');
            pauseButton.setAttribute('aria-pressed', paused ? 'true' : 'false');
        }
    };
    const hold = (reason: Reason, value: boolean): void => {
        if (value) holds.add(reason);
        else holds.delete(reason);
        sync();
    };

    /** Point et halo de la vue affichée. */
    const mark = (index: number): void => {
        dots().forEach((d, i) => d.toggleAttribute('data-on', i === index));
        root.querySelectorAll('[data-ev-halo]').forEach((h, i) => h.toggleAttribute('data-on', i === index));
    };

    /** Affiche la vue `index` ; `byUser` : annoncée aux lecteurs d'écran, et la rotation s'arrête. */
    const go = (index: number, byUser: boolean): void => {
        const all = slides();
        const n = all.length;
        if (n < 2) return;
        const next = ((index % n) + n) % n;
        const from = current();
        if (next === from) return;
        window.clearTimeout(fadeTimer);
        // Vues masquées : jamais affichées
        allSlides().forEach((s) => {
            if (all.includes(s)) return;
            s.removeAttribute('data-on');
            s.removeAttribute('data-near');
            s.removeAttribute('data-prev');
            s.setAttribute('aria-hidden', 'true');
            s.inert = true;
        });
        all.forEach((s, i) => {
            s.removeAttribute('data-prev');
            s.toggleAttribute('data-on', i === next);
            s.toggleAttribute('data-near', i === (next + 1) % n && i !== next);
            if (i === from) s.setAttribute('data-prev', '');
            s.setAttribute('aria-hidden', i === next ? 'false' : 'true');
            s.inert = i !== next;
        });
        fadeTimer = window.setTimeout(() => all[from]?.removeAttribute('data-prev'), FADE_MS);
        mark(next);
        if (!byUser) return;
        hold('user', true);
        if (live) live.textContent = all[next].getAttribute('data-title') ?? '';
    };

    // Fin des 5 s du point affiché : vue suivante (jamais en « réduire les animations », jamais en pause)
    on(root, 'animationend', (e: AnimationEvent) => {
        const target = e.target as HTMLElement | null;
        if (!target?.hasAttribute('data-ev-dot') || reduced.matches || holds.size > 0) return;
        go(current() + 1, false);
    });

    // Points et flèches (délégation : les vues et les points peuvent être réécrits par le serveur à une relecture de la page)
    on(root, 'click', (e: MouseEvent) => {
        const target = e.target as Element | null;
        if (target?.closest?.('[data-ev-prev]')) go(current() - 1, true);
        else if (target?.closest?.('[data-ev-next]')) go(current() + 1, true);
        else {
            // Bande des points : le point le plus proche du toucher
            if (!target?.closest?.('[data-ev-dots]')) return;
            const gap = dots().map((d) => { const r = d.getBoundingClientRect(); return Math.abs(r.left + r.width / 2 - e.clientX); });
            go(gap.indexOf(Math.min(...gap)), true);
        }
    });
    on(root, 'keydown', (e: KeyboardEvent) => {
        if ((e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') || e.altKey || e.ctrlKey || e.metaKey) return;
        e.preventDefault();
        // Clavier sur le lien de la vue : le focus suit la vue affichée (celle qui part devient inerte)
        const inSlide = (e.target as Element | null)?.closest?.('[data-ev-slide]');
        go(current() + (e.key === 'ArrowRight' ? 1 : -1), true);
        if (inSlide) slides()[current()]?.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
    });
    // Bouton de pause (« Mettre en pause le défilement » / « Reprendre le défilement »)
    if (pauseButton) on(pauseButton, 'click', () => hold('user', !holds.has('user')));

    // Pauses : souris, clavier, toucher
    on(root, 'pointerenter', (e: PointerEvent) => { if (e.pointerType === 'mouse') hold('hover', true); });
    on(root, 'pointerleave', (e: PointerEvent) => { if (e.pointerType === 'mouse') hold('hover', false); });
    on(root, 'focusin', () => hold('focus', true));
    on(root, 'focusout', (e: FocusEvent) => { if (!root.contains(e.relatedTarget as Node | null)) hold('focus', false); });

    // Balayage du doigt sur les vues (touch-action: pan-y : le défilement vertical de la page reste au navigateur)
    let start: { x: number; y: number } | null = null;
    let swiped = false;
    if (track) {
        on(track, 'pointerdown', (e: PointerEvent) => {
            if (e.pointerType === 'mouse') return;
            start = { x: e.clientX, y: e.clientY };
            swiped = false;
            hold('touch', true);
        });
        on(track, 'pointermove', (e: PointerEvent) => {
            if (!start || reduced.matches) return;
            const dx = e.clientX - start.x;
            if (Math.abs(dx) <= Math.abs(e.clientY - start.y)) return;
            track.toggleAttribute('data-ev-drag', true);
            track.style.transform = `translateX(${Math.round(dx * DRAG_RATIO)}px)`;
        }, { passive: true });
        const end = (e: PointerEvent): void => {
            if (!start) return;
            const dx = e.clientX - start.x;
            const dy = e.clientY - start.y;
            start = null;
            track.removeAttribute('data-ev-drag');
            track.style.transform = '';
            hold('touch', false);
            if (e.type === 'pointerup' && Math.abs(dx) >= SWIPE_MIN_PX && Math.abs(dx) > Math.abs(dy) * 1.5) {
                swiped = true;
                go(current() + (dx < 0 ? 1 : -1), true);
            }
        };
        on(track, 'pointerup', end);
        on(track, 'pointercancel', end);
        // Un balayage n'ouvre pas l'événement sous le doigt
        on(track, 'click', (e: MouseEvent) => {
            if (!swiped) return;
            swiped = false;
            e.preventDefault();
            e.stopPropagation();
        }, { capture: true });
    }

    // Onglet caché, bandeau hors de l'écran
    on(document, 'visibilitychange', () => hold('hidden', document.visibilityState === 'hidden'));
    hold('hidden', document.visibilityState === 'hidden');
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(([entry]) => hold('offscreen', !entry.isIntersecting));
        io.observe(root);
        cleanups.push(() => io.disconnect());
    }
    on(reduced, 'change', () => sync());


    // Relecture de la page (temps réel de l'accueil) : si le serveur réécrit les vues, une seule reste affichée, les points suivent
    if (track && 'MutationObserver' in window) {
        const mo = new MutationObserver(() => {
            const all = slides();
            const i = current();
            all.forEach((s, k) => {
                s.removeAttribute('data-prev');
                s.toggleAttribute('data-on', k === i);
                s.toggleAttribute('data-near', all.length > 1 && k === (i + 1) % all.length && k !== i);
                s.setAttribute('aria-hidden', k === i ? 'false' : 'true');
                s.inert = k !== i;
            });
            mark(i);
        });
        mo.observe(track, { childList: true });
        cleanups.push(() => mo.disconnect());
    }

    // Affiche de la 2e vue demandée une fois la page au repos (les suivantes juste avant leur tour, par data-near)
    const prepareNext = (): void => {
        const all = slides();
        const i = current();
        all[(i + 1) % all.length]?.setAttribute('data-near', '');
    };
    if (document.readyState === 'complete') window.setTimeout(prepareNext, 1_000);
    else on(window, 'load', () => window.setTimeout(prepareNext, 1_000), { once: true });

    sync();
    return () => {
        window.clearTimeout(fadeTimer);
        cleanups.forEach((fn) => fn());
        root.removeAttribute('data-ev-run');
        root.removeAttribute('data-ev-hold');
    };
}

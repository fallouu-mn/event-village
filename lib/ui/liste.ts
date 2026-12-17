import { reducedMotion } from './mouvement';

/**
 * Lot « Mouvement et retours » (règles 2 et 5) — une ligne retirée d'une liste ne disparaît plus d'un coup : une copie inerte
 * s'efface à sa place (150 ms) pendant que les voisines glissent pour refermer l'espace ; une ligne ajoutée arrive de 8 px ;
 * deux lignes échangées (monter, descendre) se croisent. La page, elle, est déjà à jour : rien n'attend l'animation.
 *
 * L'observateur passe après le rendu et AVANT l'image suivante : on compare les places d'avant et d'après, puis on joue la
 * différence en transform (jamais en hauteur : aucun calcul de mise en page pendant le mouvement).
 * Rien avec « réduire les animations », ni au-delà de MAX_ROWS lignes (une page entière qui change n'est pas un geste).
 */
export const ROW_MOVE_MS = 220;
export const ROW_LEAVE_MS = 150;
export const MAX_ROWS = 40;
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

interface Place { x: number; y: number; w: number; h: number }

export function watchList(list: HTMLElement): () => void {
    if (typeof list.animate !== 'function' || typeof ResizeObserver === 'undefined') return () => undefined;
    const places = new Map<HTMLElement, Place>();

    // Places comptées depuis la liste, défilement interne compris : la page peut défiler sans les fausser
    const measure = (): void => {
        places.clear();
        const box = list.getBoundingClientRect();
        for (const el of list.children) {
            if (!(el instanceof HTMLElement) || el.hasAttribute('data-ev-depart')) continue;
            const r = el.getBoundingClientRect();
            places.set(el, { x: r.left - box.left + list.scrollLeft, y: r.top - box.top + list.scrollTop, w: r.width, h: r.height });
        }
    };

    const onChange = (records: MutationRecord[]): void => {
        const own = records.every((m) => [...m.addedNodes, ...m.removedNodes].every((n) => n instanceof HTMLElement && n.hasAttribute('data-ev-depart')));
        if (own) return;
        const before = new Map(places);
        measure();
        const gone = [...before.keys()].filter((el) => !el.isConnected);
        const come = [...places.keys()].filter((el) => !before.has(el));
        // Tout a changé (filtre, autre page, premier remplissage) : ce n'est pas une ligne qui part
        const kept = places.size - come.length;
        if (reducedMotion() || before.size === 0 || kept === 0 && gone.length + come.length > 1 || places.size + gone.length > MAX_ROWS) return;

        for (const [el, now] of places) {
            const was = before.get(el);
            if (!was) {
                el.animate([{ opacity: 0, transform: 'translateY(-8px)' }, { opacity: 1, transform: 'none' }], { duration: ROW_MOVE_MS, easing: EASE });
            } else if (Math.abs(was.x - now.x) > 1 || Math.abs(was.y - now.y) > 1) {
                el.animate([{ transform: `translate(${was.x - now.x}px, ${was.y - now.y}px)` }, { transform: 'none' }], { duration: ROW_MOVE_MS, easing: EASE });
            }
        }
        if (getComputedStyle(list).position === 'static') return; // pas de repère pour poser la copie : les voisines glissent seules
        for (const el of gone) {
            const was = before.get(el) as Place;
            const ghost = el.cloneNode(true) as HTMLElement;
            for (const n of [ghost, ...ghost.querySelectorAll('*')]) for (const name of ['id', 'role', 'name', 'for', 'aria-live', 'data-testid']) n.removeAttribute(name);
            ghost.inert = true;
            ghost.setAttribute('aria-hidden', 'true');
            ghost.setAttribute('data-ev-depart', '');
            ghost.style.cssText += `;position:absolute;margin:0;left:${was.x}px;top:${was.y}px;width:${was.w}px;height:${was.h}px;pointer-events:none;`;
            list.append(ghost);
            ghost.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-8px)' }], { duration: ROW_LEAVE_MS, easing: 'ease-in', fill: 'forwards' });
            window.setTimeout(() => ghost.remove(), ROW_LEAVE_MS);
        }
    };

    measure();
    const mutations = new MutationObserver(onChange);
    mutations.observe(list, { childList: true });
    const sizes = new ResizeObserver(measure);
    sizes.observe(list);
    return () => { mutations.disconnect(); sizes.disconnect(); };
}

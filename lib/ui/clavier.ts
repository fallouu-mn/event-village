/**
 * Lot « Pouce », côté client (décision 5) — barres et fenêtres au-dessus du clavier du téléphone. Le clavier recouvre la page
 * sans la raccourcir (iPhone, et Chrome sur Android) : un élément fixé en bas passe dessous. La place prise par le clavier
 * est lue sur `visualViewport` et écrite dans `--ev-clavier` (html) : ActionBar et Modal s'y posent. Sans clavier, 0.
 * Un seul écouteur, quel que soit le nombre de barres ouvertes. Le champ en cours de saisie n'est jamais caché par la barre :
 * vérifié quand elle paraît, quand le clavier s'ouvre et à chaque champ atteint (ordinateur compris, touche Tab).
 */
export const KEYBOARD_VAR = '--ev-clavier';
/** En dessous : barre d'adresse du navigateur qui se replie, pas un clavier. */
const MIN_KEYBOARD = 120;
/** Hauteur d'une barre d'action et sa marge : le champ en cours de saisie reste au-dessus. */
const BAR = 96;

let users = 0;
let stop: (() => void) | null = null;

/** Champ en cours de saisie caché par la barre ou le clavier : ramené juste au-dessus. */
function keepFieldVisible(visibleBottom: number): void {
    const field = document.activeElement;
    if (!(field instanceof HTMLElement) || !field.matches('input, textarea, select')) return;
    const body = field.closest<HTMLElement>('[data-modal-corps]');
    if (!body && document.querySelector('[data-modal-corps]')) return; // champ derrière la fenêtre : la page ne bouge pas
    const bar = document.querySelector('[data-ev-barre]');
    const bottom = body ? body.getBoundingClientRect().bottom - 16 : visibleBottom - (bar && bar.getClientRects().length > 0 ? BAR : 16);
    const hidden = field.getBoundingClientRect().bottom - bottom;
    if (hidden > 0) (body ?? window).scrollBy(0, hidden);
}

function start(view: VisualViewport): () => void {
    const root = document.documentElement;
    let shown = 0;
    const update = (): void => {
        // Page agrandie avec deux doigts : la zone visible est plus petite sans qu'aucun clavier ne soit ouvert
        const covered = view.scale > 1.05 ? 0 : Math.round(window.innerHeight - view.height - view.offsetTop);
        const next = covered >= MIN_KEYBOARD ? covered : 0;
        if (next === shown) return;
        const opening = shown === 0;
        shown = next;
        if (next === 0) root.style.removeProperty(KEYBOARD_VAR);
        else root.style.setProperty(KEYBOARD_VAR, `${next}px`);
        if (opening) keepFieldVisible(view.offsetTop + view.height);
    };
    const check = (): void => keepFieldVisible(view.offsetTop + view.height);
    // Case ou liste touchée à la souris : jamais déplacée pendant le clic (:focus-visible), il se perdrait
    const onFocus = (e: FocusEvent): void => { if (e.target instanceof Element && e.target.matches(':focus-visible')) check(); };
    view.addEventListener('resize', update);
    view.addEventListener('scroll', update);
    document.addEventListener('focusin', onFocus);
    update();
    if (shown === 0) check();
    return () => {
        document.removeEventListener('focusin', onFocus);
        view.removeEventListener('resize', update);
        view.removeEventListener('scroll', update);
        root.style.removeProperty(KEYBOARD_VAR);
    };
}

/** À appeler quand une barre ou une fenêtre s'affiche ; rend la fonction d'arrêt. */
export function followKeyboard(): () => void {
    users += 1;
    if (users === 1 && window.visualViewport) stop = start(window.visualViewport);
    return () => {
        users -= 1;
        if (users > 0) return;
        stop?.();
        stop = null;
    };
}

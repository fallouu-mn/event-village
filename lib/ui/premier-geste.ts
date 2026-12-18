/**
 * Lot « Mes billets rapide » — premier toucher : les billets sont dans le HTML du serveur, donc visibles AVANT que le
 * JavaScript ne soit arrivé (2 à 3 s de plus sur un réseau lent). Un bouton touché pendant ce temps ne ferait rien.
 *
 * LISTE FERMÉE (question de Fallou du 16/12) : seuls les boutons d'AFFICHAGE marqués un par un `data-ev-rejouable="<clé>"` sont
 * refaits : l'aide au transfert, « Plus » sous un billet (il ouvre une liste) et les onglets de Mes billets. Un bouton non marqué n'est JAMAIS refait : transfert,
 * remboursement, annulation de transfert, billet reçu (accepter, refuser), paiement, ni aucun autre ; la personne le touche de
 * nouveau. Ne jamais poser cette marque sur une action (tests/schema/mes-billets-rapide.test.ts, B).
 *
 * Script de quelques octets posé dans <head> (app/layout.tsx) : il note le DERNIER toucher s'il vise un bouton marqué ; tout
 * autre toucher efface la note. Quand la page est prête, elle refait ce toucher une seule fois (`replayGesture`). Si React a
 * déjà traité le toucher (bloc repris entre-temps), `forgetGesture` l'a effacé : jamais deux fois. Au-delà de `MAX_AGE_MS`, le
 * toucher est oublié (il n'aurait plus de sens pour la personne).
 */
export const GESTURE_ATTR = 'data-ev-rejouable';
const MAX_AGE_MS = 10_000;

interface Gesture { b: HTMLButtonElement; t: number }
type GestureWindow = Window & { __evGeste?: Gesture | null };

export const GESTURE_BOOT_SCRIPT = `(function(){try{document.addEventListener('click',function(e){var b=e.target&&e.target.closest&&e.target.closest('button,a');window.__evGeste=b&&b.hasAttribute('${GESTURE_ATTR}')&&!b.disabled?{b:b,t:Date.now()}:null},true)}catch(e){}})();`;

/** Toucher traité par la page elle-même : rien à refaire. */
export function forgetGesture(): void {
    (window as GestureWindow).__evGeste = null;
}

/**
 * Refait le toucher noté, s'il y en a un, dans `root`. Un bouton redessiné entre-temps est retrouvé par sa clé, parmi les seuls
 * boutons marqués (jamais par son texte). Vrai : plus rien à refaire. Faux : React n'a pas encore repris cette partie de la
 * page (le toucher, noté de nouveau par le script, n'a pas été effacé par `forgetGesture`) : à refaire plus tard.
 */
export function replayGesture(root: HTMLElement | null): boolean {
    const w = window as GestureWindow;
    const g = w.__evGeste;
    w.__evGeste = null;
    if (!root || !g || Date.now() - g.t > MAX_AGE_MS) return true;
    const key = g.b.getAttribute(GESTURE_ATTR);
    if (!key) return true;
    const target = root.contains(g.b) ? g.b : Array.from(root.querySelectorAll<HTMLButtonElement>(`button[${GESTURE_ATTR}]`)).find((b) => b.getAttribute(GESTURE_ATTR) === key);
    if (!target || target.disabled) return true;
    target.click();
    const again = w.__evGeste as Gesture | null | undefined;
    if (!again) return true;
    again.t = g.t; // âge du toucher de la personne : oublié au bout de MAX_AGE_MS, quoi qu'il arrive
    return false;
}

/** Refait le toucher noté dès que la page peut le traiter (essais toutes les 100 ms) ; rend une fonction d'arrêt. */
export function replayWhenReady(root: HTMLElement | null): () => void {
    let timer: ReturnType<typeof setTimeout>;
    const attempt = (): void => { if (!replayGesture(root)) timer = setTimeout(attempt, 100); };
    timer = setTimeout(attempt, 0);
    return () => clearTimeout(timer);
}

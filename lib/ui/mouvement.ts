/**
 * Lot « Mouvement et retours » — la personne a-t-elle demandé de réduire les animations ? Réglage du téléphone, ou
 * interrupteur de /vitrine-design (attribut posé sur <html>), qui montre chaque brique dans les deux cas. Les animations CSS
 * suivent la même règle dans app/globals.css.
 */
export const REDUCED_ATTR = 'data-ev-reduit';

export function reducedMotion(): boolean {
    return matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.hasAttribute(REDUCED_ATTR);
}

/**
 * Lot « Mes billets rapide » — affiche tout de suite une partie de page déjà reçue du serveur.
 *
 * React envoie l'écran d'abord, puis la liste dans la même réponse ; il garde cette liste cachée jusqu'à 300 ms après le premier
 * affichage (pour grouper les arrivées). Si le JavaScript est prêt avant, l'annonce de la session trouve la liste « encore en
 * attente » : React jette alors le HTML reçu et redessine tous les billets lui-même (run 1217 : tâches de plus, et chaque
 * billet deux fois dans la page pendant un instant). Appelée quand l'écran est repris, cette fonction fait faire à React cette
 * révélation sans attendre, avec SA fonction ($RV) et SA file ($RB), posées par le serveur dans la page.
 *
 * Ces deux noms sont internes à React : s'ils changent, rien n'est fait et React révèle la liste à son heure, comme avant
 * (tests/schema/mes-billets-rapide.test.ts le signale à la montée de version).
 */
type RevealWindow = Window & { $RB?: unknown; $RV?: unknown };

export function revealStreamedHtml(): void {
    const w = window as RevealWindow;
    if (typeof w.$RV !== 'function' || !Array.isArray(w.$RB) || w.$RB.length === 0) return;
    (w.$RV as (queue: unknown[]) => void)(w.$RB);
}

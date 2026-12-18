/** Onglets de Mes billets, lus par la page serveur (onglet demandé) et par la vue (navigateur). */
// Lot 11c-b : « tables » (« Ma table » du titulaire d'une table d'événement, montré seulement s'il en a une)
// Lot « Pouce », côté client (décision 2) : « Tous » et « Historique » fondus en « Passés ». Un billet est dans un onglet, et un
// seul : « À venir » (valable, événement pas terminé) ou « Passés » (tout le reste). L'adresse `?tab=historique` reste celle de
// « Passés » : des avis déjà envoyés y mènent ; l'ancienne adresse `?tab=tous` ouvre « À venir », comme toute adresse inconnue.
export const TABS = ['a-venir', 'historique', 'recus', 'tables'] as const;
export type TabKey = typeof TABS[number];

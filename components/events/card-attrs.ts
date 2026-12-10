/**
 * Noms d'attributs posés par EventCard (rendue par le serveur sur l'accueil) et lus par les îlots de la page (CardLink.tsx,
 * CardLiveBadge.tsx). Fichier SANS « use client », et il doit le rester : une constante importée d'un fichier « use client »
 * par un composant serveur n'est pas sa valeur mais une fonction d'erreur ; l'attribut n'était alors jamais écrit dans la
 * page (badge « En cours », compte à rebours, transition et préchargement des cartes absents de l'accueil).
 * Test : tests/schema/frontiere-client-serveur.test.ts.
 */

/** Lien de chaque carte (valeur : id de l'événement). */
export const CARD_LINK_ATTR = 'data-ev-card-link';

/** Badge « En cours » (rendu masqué par le serveur). */
export const LIVE_BADGE_ATTR = 'data-ev-live';

/** Design 1d (point 4) : compte à rebours de la carte (rendu masqué et vide par le serveur, rempli à l'heure du téléphone). */
export const CARD_COUNTDOWN_ATTR = 'data-ev-countdown';

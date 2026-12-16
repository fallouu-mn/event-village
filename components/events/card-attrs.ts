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

/**
 * Lot design 2c (urgence réelle) : « Ce soir · 20:00 », « Demain · 20:00 » à la place de la date (rendu masqué et vide par
 * le serveur, rempli à l'heure du téléphone par CardLiveBadges ; la date d'à côté est alors masquée).
 */
export const CARD_WHEN_ATTR = 'data-ev-when';

/** Lot design 2c : compte à rebours borné (ms) — le héros de l'accueil ne l'affiche qu'à moins de 48 h du début. */
export const COUNTDOWN_WITHIN_ATTR = 'data-within';

/**
 * Lot design 2c (nouvel accueil) : pastille « Ce soir », « Aujourd’hui » ou « Demain » des cartes mises en avant (rendue
 * masquée et vide par le serveur ; remplie et montrée à l'heure du téléphone par CardLiveBadges ; rien sinon).
 */
export const CARD_RELATIVE_ATTR = 'data-ev-relatif';

/**
 * Accueil v3 (bloc « À la une ») : posé à côté de CARD_WHEN_ATTR ou de CARD_RELATIVE_ATTR, il étend leur libellé aux six jours
 * suivants : « Ce samedi · 21:00 » pour la date, « Ce samedi · dans 3 jours » pour la pastille.
 */
export const CARD_WEEK_ATTR = 'data-ev-semaine';

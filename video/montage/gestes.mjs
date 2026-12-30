// Les instants du film, en secondes : une seule source pour l'image (scenes.mjs) ET le son (video/son). Un geste et son bruit ne peuvent
// donc pas se décaler. T(n) = n-ième temps de la musique après le premier geste.
export const DEPART = 7.8;
export const TEMPS = 60 / 115.3;
export const T = (n) => DEPART + n * TEMPS;

// Appuis du doigt (bruit : un petit clic)
export const APPUIS = {
    reserver: T(23) - 0.12, choisir: T(31) - 0.1,
    plusUn: T(32) + 0.36, plusDeux: T(32) + 1.0, acheter: T(36) - 0.42,
    om: T(37) + 0.42, wave: T(39) + 0.42,
    qr: T(59) + 0.1,
    salle: T(86) - 0.5, photo2: T(87) + 0.1, photo3: T(89) + 0.02,
    jour: T(95) + 0.1, reserverSalle: T(98) + 0.02,
    ajouter: T(121) + 0.1, panier: T(122) + 0.08, livraison: T(123) + 0.1, commander: T(125) + 0.12,
    remettre: T(141) + 0.05,
    duree: T(152) + 0.1, payerUne: T(154) + 0.02,
};
// « Glisser pour payer » : [début, fin du geste] ; l'orange remplit l'image dans la foulée
export const BARRES = {
    billet: [T(42) + 0.32, T(44) + 0.02],
    salle: [T(100) + 0.3, T(102) + 0.0],
    commande: [T(126) + 0.2, T(127) + 0.2],
};
export const OUVERTURE = [DEPART, DEPART + 0.62]; // le dernier point de « on attend… » part à droite
export const SUIVI = { ACCEPTEE: T(131), EN_PREPARATION: T(132.5), PRETE: T(134), EN_ROUTE: T(135.5) };
export const CODE = [T(138.6), T(139.1), T(139.6), T(140.1)]; // les quatre chiffres
export const QR = { trois: T(60.4), deux: T(62), un: T(63.6), neuf: T(65.2) };
export const ENTREES = Array.from({ length: 12 }, (_, i) => T(159) + i * TEMPS * 0.75);
export const VERBES = [T(6), T(8), T(10)];
export const RANGS = [T(168), T(170), T(172)]; // les bras se lèvent, rang après rang
export const PAIEMENTS = { billet: T(50), salle: T(104), commande: T(128) }; // « Paiement confirmé » à l'écran
export const SCAN = T(72);
export const UNE = T(156);
export const LOGO = { naissance: T(2), fin: T(176) };
export const REPRISE = 105.9; // « On sort. On fête. On mange. » revient, puis plus rien ne bouge

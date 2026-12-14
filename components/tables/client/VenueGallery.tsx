'use client';

/**
 * Lot design 2b (D17, décision de Fallou) : la galerie des établissements n'a plus son implémentation propre ;
 * elle passe à la galerie partagée de components/ui/Gallery (même geste au doigt, flèches 44 px, clavier,
 * vignettes sur écran large) et gagne le plein écran avec zoom, comme la fiche salle.
 */
export { Gallery as VenueGallery } from '@/components/ui/Gallery';

'use client';

/**
 * Design 1b (point 8, contrat avec le lot FICHE) — fête sur Mes billets (`/tickets?tab=a-venir&fete=1`), chargée à la
 * demande, seulement quand le paramètre est là : billet gratuit réservé, ou paiement confirmé vu depuis la fiche de
 * l'événement. Un paiement suivi sur /paiement/<id> y a déjà eu sa fête : cette page-là n'envoie plus ?fete=1.
 *
 * Lot « joie/confettis » (rapport : docs/confettis-rapport.md) : la gerbe de 300 ms laisse la place à l'explosion de joie
 * commune (components/ui/JoyBurst, chargée à part) : confettis aux couleurs d'Event Village en 1,5 s, message
 * « C'est réservé ! » annoncé aux lecteurs d'écran, vibration courte, aucun confetti si le téléphone demande de réduire
 * les animations, calque sans pointeur (les billets et leur QR restent visibles et touchables dessous).
 *  - Une seule fois : `onDone` retire le paramètre de l'adresse (la page s'en charge), un rechargement ne la rejoue pas.
 */
import React from 'react';
import { JoyBurst } from '@/components/ui/JoyBurst';
import { joyMessage } from '@/lib/ui/joie';

export const CELEBRATION_MESSAGE = joyMessage('billet-gratuit');

export function PurchaseCelebration({ onDone }: { onDone: () => void }) {
  return <JoyBurst message={CELEBRATION_MESSAGE} onDone={onDone} />;
}

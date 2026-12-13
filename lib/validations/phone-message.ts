/**
 * Lot 9 bis (R76, glossaire §4) : un seul texte pour un numéro de mobile invalide, importé par les écrans et les routes.
 * Module propre, sans import (lot UX-A) : les écrans client prennent la constante sans embarquer les schémas
 * zod de `auth.ts` ; `auth.ts` la ré-exporte pour ses usages existants.
 */
export const INVALID_SN_PHONE_MESSAGE = 'Numéro de mobile sénégalais invalide. Exemple : 77 123 45 67.';

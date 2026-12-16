/**
 * Lot « Mes billets rapide » — lecture et affichage des numéros sénégalais, sortis tels quels de `auth.ts` (qui les ré-exporte).
 * Module propre, sans import, comme `phone-message.ts` : la fenêtre de transfert prenait ces deux fonctions dans `auth.ts` et
 * embarquait avec elles toute la bibliothèque zod (25 Ko compressés, 100 ms de travail au téléphone de référence).
 */

/**
 * Normalise un numéro de téléphone sénégalais vers le format E.164 (+221XXXXXXXXX)
 */
export function normalizePhoneNumber(phone: string): string {
    const cleaned = phone.replace(/[\s\-\(\)\.]/g, '');
    if (cleaned.startsWith('+221')) {
        return cleaned;
    }
    if (cleaned.startsWith('221') && cleaned.length === 12) {
        return `+${cleaned}`;
    }
    if (cleaned.startsWith('00221') && cleaned.length === 14) {
        return `+${cleaned.substring(2)}`;
    }
    if (/^[7][05678]\d{7}$/.test(cleaned)) {
        return `+221${cleaned}`;
    }
    return cleaned;
}

/** Neuf chiffres d'un numéro sénégalais de contact : mobiles 70, 75, 76, 77, 78 et fixes 30, 33. */
const SENEGAL_CONTACT_DIGITS = /^(?:7[05678]|3[03])\d{7}$/;

/**
 * Lot 9 ter (R96) — téléphone de contact d'un événement (mobile ou fixe sénégalais) au format E.164
 * (+221XXXXXXXXX), ou null si la saisie n'en est pas un. Préfixes +221, 00221 et 221 acceptés, ainsi que les
 * espaces, points, tirets et parenthèses.
 */
export function toSenegaleseContactE164(phone: string): string | null {
    let digits = phone.trim().replace(/[\s\-().]/g, '');
    if (digits.startsWith('+221')) digits = digits.slice(4);
    else if (digits.startsWith('00221')) digits = digits.slice(5);
    else if (digits.startsWith('221') && digits.length === 12) digits = digits.slice(3);
    return SENEGAL_CONTACT_DIGITS.test(digits) ? `+221${digits}` : null;
}

/**
 * Lot 9 ter (R96) — affichage d'un numéro sénégalais de contact : « 77 123 45 67 » ; null si la valeur n'est pas un
 * numéro sénégalais reconnu (une ancienne saisie libre s'affiche alors telle quelle).
 */
export function formatSnPhone(phone: string): string | null {
    const e164 = toSenegaleseContactE164(phone);
    if (!e164) return null;
    const d = e164.slice(4);
    return `${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5, 7)} ${d.slice(7, 9)}`;
}

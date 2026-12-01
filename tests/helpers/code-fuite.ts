/**
 * Lot « Next 16 » (complément, run 962 de main) — un code secret à 4 chiffres (code de retrait d'une commande) est-il
 * rendu dans une réponse JSON ?
 *
 * L'ancien contrôle, `JSON.stringify(body).includes(code)`, cherchait les 4 chiffres n'importe où dans le texte : un code
 * tiré au hasard comme « 2026 », « 0214 » ou « 1459 » se trouve aussi dans une date (« 2026-12-01T02:14:59Z »), une heure,
 * un identifiant ou un montant, et le test devenait rouge sans aucune fuite (run 962 de main, l12a-commandes « le code
 * n'est jamais rendu par la route »).
 *
 * Contrôle exact, sans rien laisser passer de ce qu'une route qui « renvoie le code » enverrait :
 *  - un champ dont la VALEUR est le code (texte égal au code, espaces de bord retirés), à n'importe quelle profondeur,
 *    tableaux compris ;
 *  - un champ numérique dont le NOM parle de code (`code`, `handover_code`, `codeRetrait`…) et dont la valeur, écrite sur
 *    autant de chiffres que le code, est le code (le code est du texte, mais une route pourrait le convertir) ;
 *  - un texte où le code est un MOT ENTIER ISOLÉ : découpé aux espaces, chaque mot débarrassé de sa ponctuation de bord
 *    (« code 1234. », « (1234) », « « 1234 » », « code : 1234 ») ; une date, une heure, un identifiant ou un numéro de
 *    commande qui contiennent ces 4 chiffres collés à d'autres caractères ne sont pas un mot isolé ;
 *  - le NOM d'un champ égal au code (objet indexé par le code).
 *
 * Rend la liste des chemins où le code paraît (`$.order.code`, `$.messages[2]`…) : vide si aucune fuite.
 */
const PONCTUATION_DE_BORD = /^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu;

export function codeLeaks(value: unknown, code: string, path = '$', key = ''): string[] {
    if (!/^\d{4}$/.test(code)) throw new Error(`codeLeaks : code à 4 chiffres attendu (reçu ${JSON.stringify(code)})`);
    if (typeof value === 'string') {
        if (value.trim() === code) return [path];
        const words = value.split(/\s+/).map((w) => w.replace(PONCTUATION_DE_BORD, ''));
        return words.includes(code) ? [path] : [];
    }
    if (typeof value === 'number') {
        return /code/i.test(key) && Number.isInteger(value) && value >= 0 && String(value).padStart(code.length, '0') === code ? [path] : [];
    }
    if (Array.isArray(value)) return value.flatMap((v, i) => codeLeaks(v, code, `${path}[${i}]`, key));
    if (value !== null && typeof value === 'object') {
        return Object.entries(value as Record<string, unknown>).flatMap(([k, v]) => [
            ...(k.trim() === code ? [`${path}{clé ${k}}`] : []),
            ...codeLeaks(v, code, `${path}.${k}`, k),
        ]);
    }
    return [];
}

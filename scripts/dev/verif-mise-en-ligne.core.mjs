/**
 * Lot « Légal A » — cœur pur de `npm run verif:mise-en-ligne` (garde de mise en ligne, docs/deploiement-projet-neuf.md,
 * section 9 bis). Aucun réseau ici : lecture de la réponse de public.legal_launch_check et rendu.
 *
 * Refus de la production tant que :
 *  (a) un réglage « Informations légales » obligatoire est vide : identité de l'exploitant exigée par la loi n° 2008-08,
 *      art. 5 et 10 (nom ou raison sociale, adresse du siège, email, téléphone, RCCM ou NINEA) ;
 *  (b) le réglage « Textes validés par le juriste » n'est pas coché par le super-administrateur.
 * Le numéro de récépissé de la CDP est FACULTATIF (décision du 29/11/2026) : jamais bloquant.
 *
 * Codes de sortie : 0 mise en ligne permise ; 1 refusée (liste de ce qui manque) ; 2 contrôle impossible.
 * Le lot « Légal B » y ajoute le contrôle des tâches de purge planifiées.
 */

export const RPC_PATH = '/rest/v1/rpc/legal_launch_check';
export const TAG = '[mise-en-ligne]';
export const EXIT_OK = 0;
export const EXIT_REFUSED = 1;
export const EXIT_IMPOSSIBLE = 2;

/**
 * Réponse de la RPC → { ok, missing } ou erreur nommée (réponse illisible, fonction absente).
 * @param {number} status
 * @param {string} text
 * @returns {{ ok: boolean, missing: string[] }}
 */
export function readLaunchReply(status, text) {
    if (status === 404 || /legal_launch_check/.test(text) && /not find|does not exist|introuvable/i.test(text)) {
        throw new Error('fonction legal_launch_check absente : appliquez les migrations 20270115 (lot « Légal A »).');
    }
    if (status < 200 || status >= 300) throw new Error(`réponse HTTP ${status} de la base.`);
    let body;
    try {
        body = JSON.parse(text);
    } catch {
        throw new Error('réponse illisible de la base.');
    }
    if (!body || typeof body.ok !== 'boolean' || !Array.isArray(body.missing) || !body.missing.every((m) => typeof m === 'string')) {
        throw new Error('réponse inattendue de legal_launch_check.');
    }
    return { ok: body.ok, missing: body.missing };
}

/**
 * Lignes affichées et code de sortie.
 * @param {{ ok: boolean, missing: string[] }} reply
 * @returns {{ lines: string[], exitCode: number }}
 */
export function launchReport(reply) {
    if (reply.ok && reply.missing.length === 0) {
        return { lines: [`${TAG} Mise en ligne permise : identité de l'exploitant complète, textes validés par le juriste.`], exitCode: EXIT_OK };
    }
    return {
        lines: [
            `${TAG} MISE EN LIGNE REFUSÉE. À compléter par le super-administrateur (Administration, « Informations légales ») :`,
            ...reply.missing.map((m) => `${TAG}   - ${m}`),
        ],
        exitCode: EXIT_REFUSED,
    };
}

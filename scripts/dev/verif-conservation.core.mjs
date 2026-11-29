/**
 * Lot « Légal B » — cœur pur de `npm run verif:conservation` (garde des purges, écart G12 ; docs/deploiement-projet-neuf.md,
 * section 7.2 bis). Aucun réseau ici : lecture de la réponse de public.retention_schedule_check et rendu.
 * Refus de la production tant que la tâche de purge ev_retention n'est pas planifiée et active (pg_cron).
 * Codes de sortie : 0 purges planifiées ; 1 refusée ; 2 contrôle impossible.
 */

export const RPC_PATH = '/rest/v1/rpc/retention_schedule_check';
export const TAG = '[conservation]';
export const EXIT_OK = 0;
export const EXIT_REFUSED = 1;
export const EXIT_IMPOSSIBLE = 2;

/**
 * @param {number} status
 * @param {string} text
 * @returns {{ ok: boolean, missing: string[], lastRunAt: string | null }}
 */
export function readScheduleReply(status, text) {
    if (status === 404 || (/retention_schedule_check/.test(text) && /not find|does not exist|introuvable/i.test(text))) {
        throw new Error('fonction retention_schedule_check absente : appliquez les migrations 20270116 (lot « Légal B »).');
    }
    if (status < 200 || status >= 300) throw new Error(`réponse HTTP ${status} de la base.`);
    let body;
    try {
        body = JSON.parse(text);
    } catch {
        throw new Error('réponse illisible de la base.');
    }
    if (!body || typeof body.ok !== 'boolean' || !Array.isArray(body.missing) || !body.missing.every((m) => typeof m === 'string')) {
        throw new Error('réponse inattendue de retention_schedule_check.');
    }
    return { ok: body.ok, missing: body.missing, lastRunAt: typeof body.last_run_at === 'string' ? body.last_run_at : null };
}

/**
 * @param {{ ok: boolean, missing: string[], lastRunAt: string | null }} reply
 * @returns {{ lines: string[], exitCode: number }}
 */
export function scheduleReport(reply) {
    if (reply.ok && reply.missing.length === 0) {
        const last = reply.lastRunAt ? ` Dernière purge : ${reply.lastRunAt}.` : ' Aucune purge encore passée : vérifier le compte rendu demain.';
        return { lines: [`${TAG} Purges planifiées (tâche ev_retention active).${last}`], exitCode: EXIT_OK };
    }
    return {
        lines: [`${TAG} MISE EN LIGNE REFUSÉE : tâche de purge ev_retention non planifiée.`, ...reply.missing.map((m) => `${TAG}   - ${m}`)],
        exitCode: EXIT_REFUSED,
    };
}

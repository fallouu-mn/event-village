#!/usr/bin/env node
/**
 * Lot « Légal B » — npm run verif:conservation : garde des purges (docs/deploiement-projet-neuf.md, section 7.2 bis).
 * Lit `.env.local` du dossier de travail (scripts/dev/env-local.mjs, aucune valeur affichée), puis UN SEUL appel en
 * lecture : la RPC STABLE public.retention_schedule_check, avec la clé service_role. Rien n'est écrit.
 * Sortie : 0 purges planifiées ; 1 refusée ; 2 contrôle impossible.
 */
import { EXIT_IMPOSSIBLE, RPC_PATH, TAG, readScheduleReply, scheduleReport } from './verif-conservation.core.mjs';
import { loadLocalEnv } from './env-local.mjs';

function impossible(message) {
    console.error(`${TAG} contrôle impossible : ${message}`);
    process.exitCode = EXIT_IMPOSSIBLE;
}

async function main() {
    let url;
    let key;
    try {
        loadLocalEnv({ required: ['NEXT_PUBLIC_SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY'] });
        url = String(process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').replace(/\/+$/, '');
        key = String(process.env.SUPABASE_SERVICE_ROLE_KEY ?? '');
        if (!/^https?:\/\//.test(url) || key === '') throw new Error('NEXT_PUBLIC_SUPABASE_URL ou SUPABASE_SERVICE_ROLE_KEY illisible.');
    } catch (err) {
        impossible(err instanceof Error ? err.message : String(err));
        return;
    }
    let status;
    let text;
    try {
        const res = await fetch(`${url}${RPC_PATH}`, {
            method: 'POST',
            headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Accept: 'application/json' },
            body: '{}',
            signal: AbortSignal.timeout(15_000),
        });
        status = res.status;
        text = await res.text();
    } catch (err) {
        impossible(`connexion impossible à la base (${err instanceof Error ? err.name : 'erreur réseau'}).`);
        return;
    }
    try {
        const { lines, exitCode } = scheduleReport(readScheduleReply(status, text));
        for (const l of lines) (exitCode === 0 ? console.log : console.error)(l);
        process.exitCode = exitCode;
    } catch (err) {
        impossible(err instanceof Error ? err.message : String(err));
    }
}

await main();

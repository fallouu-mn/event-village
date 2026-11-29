#!/usr/bin/env node
/**
 * Lot « Légal A » — npm run verif:mise-en-ligne : garde de mise en ligne (docs/deploiement-projet-neuf.md, section 9 bis).
 *
 * Lit `.env.local` du dossier de travail (scripts/dev/env-local.mjs, aucune valeur affichée), puis fait UN SEUL appel en
 * lecture : la RPC STABLE public.legal_launch_check, avec la clé service_role. Rien n'est écrit.
 * Sortie : 0 mise en ligne permise ; 1 refusée (ce qui manque est listé) ; 2 contrôle impossible.
 */
import { EXIT_IMPOSSIBLE, RPC_PATH, TAG, launchReport, readLaunchReply } from './verif-mise-en-ligne.core.mjs';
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
        const { lines, exitCode } = launchReport(readLaunchReply(status, text));
        for (const l of lines) (exitCode === 0 ? console.log : console.error)(l);
        process.exitCode = exitCode;
    } catch (err) {
        impossible(err instanceof Error ? err.message : String(err));
    }
}

await main();

/**
 * Lot 8 (contrat 15.5, L79, AR2), lot 9 (AR6, T29), lot 9 bis (T5), lot 9 ter (D.3.2) — invariants (a) à (w), puis x1 à x13, de la recette, sur la base LOCALE du parcours, dans un
 * processus à part : jamais d'import du dépôt dans Playwright (alias @/ en CI, run 71). Lancé par e2e/support/parcours.ts :
 *
 *   EV_ENV_FILE=.env.e2e node --import tsx --import ./tests/helpers/env.ts scripts/e2e/invariants-run.ts <libellé>
 *
 * tests/helpers/env.ts installe les faux adaptateurs : une ligne due de la boîte d'envoi partirait ici dans le vide au lieu
 * d'aller aux faux services. La recette vide donc la boîte par la vraie route avant cet appel, et ce script rend le nombre
 * de lignes qu'il a trouvées dues, que la recette exige à 0. Ce passage précède assertLot9terInvariants (lot 9 ter, D.3.2 :
 * (a) à (w) par assertLot9bisInvariants, schéma du lot 9 ter, puis (x1) à (x13)), dont l'envoyeur ne trouve alors plus rien.
 *
 * Sortie : journaux [INVARIANT-…], puis une dernière ligne JSON { label, reserved } ; code 1 sur violation. Jamais d'appel
 * pendant un paiement en cours : la chaîne purge les réservations et passe le cron de fin d'événement.
 */
import { dispatchPendingNotifications } from '../../tests/helpers/notification-invariants';
import { assertLot9terInvariants } from '../../tests/helpers/lot9ter-invariants';
import { inspect } from '../../tests/helpers/db';

const TAG = '[invariants-run]';

interface DueRow { id: string; type: string; channel: string; status: string; next_attempt_at: string | null; attempts: number; late: boolean }

/**
 * Lot « Next 16 » (runs 975 et 977) : lignes que l'envoyeur trouverait à cet instant (PENDING échue ou SENDING laissée), avec,
 * pour chacune, si elle était DÉJÀ due au dernier passage à vide de la vraie route (`drainedAt`, EV_OUTBOX_DRAINED_AT). Seules
 * celles-là sont une faute (ligne oubliée par la vraie route) ; une échéance tombée entre ce passage et ce script (quelques
 * secondes de démarrage) n'en est pas une. Une ligne SENDING est toujours une faute (rien n'envoie plus rien à ce moment).
 */
async function dueRows(drainedAt: string): Promise<DueRow[]> {
    return inspect(async (c) => (await c.query<DueRow>(
        `SELECT o.id::text, o.type::text, o.channel::text, o.status::text, o.next_attempt_at::text, o.attempts,
                (o.status = 'SENDING' OR o.next_attempt_at <= $1::timestamptz) AS late
           FROM public.notification_outbox o
          WHERE o.origin = 'OUTBOX' AND ((o.status = 'PENDING' AND o.next_attempt_at <= now()) OR o.status = 'SENDING')
          ORDER BY o.next_attempt_at NULLS FIRST, o.id`, [drainedAt])).rows);
}

async function main(): Promise<void> {
    const label = (process.argv[2] ?? '').trim();
    if (!/^[a-z0-9-]{1,60}$/.test(label)) throw new Error(`${TAG} libellé attendu en minuscules et tirets, reçu « ${label} »`);
    if (process.env.EV_TEST_GUARD !== '1') throw new Error(`${TAG} garde-fou de test non chargé : --import ./tests/helpers/env.ts obligatoire.`);
    const drainedAt = (process.env.EV_OUTBOX_DRAINED_AT ?? '').trim();
    if (!Number.isFinite(Date.parse(drainedAt))) throw new Error(`${TAG} EV_OUTBOX_DRAINED_AT absente ou illisible (« ${drainedAt} ») : heure du dernier passage à vide de la vraie route`);
    const due = await dueRows(drainedAt);
    for (const r of due) {
        console.log(`[INVARIANT-ENVOI] ${label} — ${r.late ? 'OUBLIÉE par la vraie route' : 'devenue due après son dernier passage'} : ${r.type} ${r.channel} ${r.status}, échéance ${r.next_attempt_at ?? '—'}, ${r.attempts} essai(s), ${r.id}`);
    }
    const pending = await dispatchPendingNotifications();
    console.log(`[INVARIANT-ENVOI] ${label} — dernier passage à vide ${drainedAt} ; envoyeur : ${pending.claimed} réservée(s), ${pending.reclaimed} reprise(s) ; dues trouvées : ${due.length}, dont ${due.filter((r) => r.late).length} déjà dues au dernier passage`);
    const reserved = due.filter((r) => r.late).length;
    await assertLot9terInvariants(label);
    process.stdout.write(`${JSON.stringify({ label, reserved })}\n`);
}

main().then(() => process.exit(0), (err: unknown) => {
    process.stderr.write(`${err instanceof Error ? err.stack ?? err.message : String(err)}\n`);
    process.exit(1);
});

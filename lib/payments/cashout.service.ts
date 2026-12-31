/**
 * Lot 2 — module commun des envois d'argent (cashout SamirPay) : remboursements après échec de
 * confirmation et annulation d'événement ; lot 3 : remboursement d'un billet (TICKET_REFUND,
 * clé REFUND-TKT-<billet>) et retraits organisateur / parrainage (WITHDRAWAL, clé WITHDRAWAL-<id>).
 *
 * Machine à états (table cashouts, clé unique par opération, ex. REFUND-<paymentId>) :
 *   A_ENVOYER → ENVOYE (identifiant SamirPay reçu) → CONFIRME
 *             → ECHOUE (refus explicite de SamirPay)
 *             → INCERTAIN (délai dépassé, 5xx, réponse illisible) : JAMAIS de nouvel envoi
 *               automatique ; alerte admin et vérification manuelle.
 * L'envoi est réservé par une mise à jour conditionnelle (send_started_at) : deux envois
 * simultanés ne produisent qu'un seul appel SamirPay. Opérateur, numéro (9 chiffres), prénom et
 * nom viennent du paiement et du compte : s'il en manque un, l'envoi reste bloqué (blocked_reason)
 * et les administrateurs sont alertés. Le solde partenaire est vérifié avant l'envoi (fail-closed).
 * Lot 3 : les effets d'un envoi confirmé ou refusé sont appliqués en base par cashout_finalize
 * (billets REMBOURSE, paiement PARTIAL puis REFUNDED ; retrait PAID, ou REJECTED avec solde rendu).
 * Le client n'est prévenu du versement qu'à sa confirmation.
 * Lot 6 (J2.2) : aucun message n'est écrit ici. Le trigger trg_cashouts_notify met en file, dans la
 * transaction de chaque changement de statut ou de motif de blocage, les avis au bénéficiaire, au
 * partenaire (remboursements d'une annulation) et aux administrateurs ; ce module garde le journal
 * d'audit des alertes (lib/admin/alerts.ts).
 * Lot 8 (L28, L33) : une opération simulée ne part jamais en réel, une opération réelle ne part jamais vers le
 * faux service (cashoutSendRefusal, avant tout appel SamirPay ; garde en base trg_cashouts_simulation_guard).
 * Lot 9 bis (tâche 1, B5 à B8, B19, R105) :
 *  - tout versement resté à envoyer (tous types) est repris par payments-reconcile (resumeUnsent), le blocage
 *    SOLDE_INSUFFISANT compris quand le solde revient ;
 *  - un lot (annulation, reprise) part ligne par ligne tant que le solde estimé couvre la ligne ; au premier manque,
 *    cette ligne et les suivantes sont bloquées SOLDE_INSUFFISANT, un seul audit CASHOUT_BATCH_PARTIAL ;
 *  - attempt_count est incrémenté à chaque envoi réel (une seconde alerte après un second refus) ;
 *  - un refus SamirPay sans débit (INSUFFICIENT_BALANCE, ACCOUNT_LIMIT) bloque la ligne (SOLDE_INSUFFISANT,
 *    LIMITE_COMPTE) et lève sa réservation, au lieu de la passer ECHOUE ;
 *  - le retrait d'un bénéficiaire non ACTIF ne part pas (skipped ACCOUNT_SUSPENDED), il repart à la réactivation :
 *    un seul contrôle, ici, pour l'envoi, la reprise et « Renvoyer ».
 * Lot P1 (D2) : l'issue (CONFIRME, ECHOUE) et ses effets s'écrivent ensemble, par cashout_settle (une transaction). Si cette
 * écriture échoue, rien n'est à moitié fait et l'issue connue est gardée pour la reprise automatique :
 *  - envoi réussi : ENVOYE avec l'identifiant SamirPay, relu puis soldé par confirmSent ;
 *  - envoi refusé : la ligne reste réservée, marquée REFUS_A_APPLIQUER, soldée par cashouts_effects_resume (resumeEffects).
 * Contre-vérification du lot P1 : toute écriture qui suit un envoi vise CET envoi (thisAttempt, p_attempt), jamais un renvoi fait
 * entre-temps (B-1) ; l'identifiant d'un envoi parti est écrit en trois essais, puis rendu dans l'erreur (I-2, recordSent) ; une
 * transaction reçue pour une ligne déjà close est signalée aux administrateurs (I-3, reportSecondTransaction).
 * Lot P1-bis :
 *  - R-4 : une seconde transaction reçue pour une ligne encore à envoyer la bloque (SECONDE_TRANSACTION, en base) ; seule une
 *    décision d'administrateur la débloque ;
 *  - une décision porte sur l'envoi que le serveur vient de relire (seen_attempt, seen_transaction_id) : deux « Renvoyer » en même
 *    temps n'en font qu'un ;
 *  - R-3 : envoi resté sans réponse alors que la ligne est déjà close : avis aux administrateurs (cashout_unanswered) ;
 *  - M-3 : un INCERTAIN qui a un identifiant SamirPay est relu par confirmSent : « réussi » le solde ; « échoué » ne solde rien
 *    (décision de Fallou : il peut redevenir « réussi »), la ligne attend un administrateur ;
 *  - « Renvoyer » relit d'abord toutes les transactions connues du versement (readKnown) : une réussie le confirme sans renvoi ;
 *  - seconde transaction signalée, puis nouvel envoi en échec : la base ne rend rien et bloque la ligne (`held`) ;
 *  - versement marqué versé à tort : « Marquer vérifié » exige « réussi » relu chez SamirPay ; « Remettre à payer » (adminRepay).
 */
import { logAdminAlert } from '@/lib/admin/alerts';
import { PublicError } from '@/lib/api/public-error';
import { isSimulationRun } from '@/lib/integrations/simulation';
import { samirPayClient } from '@/lib/samirpay/client';
import { isSamirPayError, type SamirPayCashoutResult, type SamirPayOperatorName } from '@/lib/samirpay/types';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { maskPhone } from './payer-phone';
import { rpcWithRetry } from './rpc';

export type CashoutStatus = 'A_ENVOYER' | 'ENVOYE' | 'CONFIRME' | 'ECHOUE' | 'INCERTAIN';
export type CashoutKind = 'REFUND' | 'EVENT_CANCELLATION_REFUND' | 'TICKET_REFUND' | 'WITHDRAWAL';

export interface CashoutRow {
    id: string;
    kind: CashoutKind;
    idempotency_key: string;
    payment_id: string | null;
    refund_id: string | null;
    withdrawal_id: string | null;
    ticket_id: string | null;
    beneficiary_user_id: string | null;
    operator: SamirPayOperatorName | null;
    phone_number: string | null;
    first_name: string | null;
    last_name: string | null;
    amount: number;
    status: CashoutStatus;
    provider_status: string | null;
    blocked_reason: string | null;
    send_started_at: string | null;
    samirpay_transaction_id: string | null;
    alerted_at: string | null;
    attempt_count: number;
    simulated: boolean;
}

export type SendRefusal = 'SIMULATED' | 'REAL_IN_SIMULATION';

export interface SendOutcome {
    status: CashoutStatus;
    skipped?: 'NOT_A_ENVOYER' | 'BLOCKED' | 'ALREADY_CLAIMED' | 'SOLDE_INSUFFISANT' | 'SOLDE_UNAVAILABLE' | 'ACCOUNT_SUSPENDED'
    /** Lot P1 : refus connu mais pas encore écrit (repris par la tâche) ; envoi remis au passage suivant, faute de temps. */
    | 'EFFECTS_PENDING' | 'TIME_BUDGET' | SendRefusal;
    /** Lot 9 bis (B6) : frais réels renvoyés par SamirPay pour un transfert parti, s'ils sont connus. */
    fees?: number | null;
}

const BLOCK_LABELS: Readonly<Record<string, string>> = {
    OPERATOR_UNKNOWN: 'opérateur du payeur inconnu',
    PHONE_UNKNOWN: 'numéro du payeur inconnu',
    NAME_UNKNOWN: 'prénom ou nom du bénéficiaire manquant',
    SOLDE_INSUFFISANT: 'solde du compte partenaire SamirPay insuffisant',
    SIMULATED: 'opération créée en mode simulé : aucun versement',
    // Lot 9 bis (B5, B19, contrat 5.1)
    LIMITE_COMPTE: 'montant hors des limites du compte SamirPay',
    ACCOUNT_SUSPENDED: 'compte du bénéficiaire suspendu',
    // Lot P1-bis (R-4) : posé et gardé par la base
    SECONDE_TRANSACTION: 'une seconde transaction a été reçue : une décision est attendue',
};

/** Lot P1-bis (R-4) : ligne bloquée parce que SamirPay a annoncé une transaction de plus pour ce versement. */
export const SECOND_TRANSACTION_BLOCK = 'SECONDE_TRANSACTION';

/** Lot 9 bis (contrat 5.1) : motif de blocage en français, jamais le code ; null pour un code inconnu. */
export function cashoutBlockLabel(code: string | null | undefined): string | null {
    return code ? BLOCK_LABELS[code] ?? null : null;
}

/** Âge minimal d'un versement à reprendre (L33, B8) : laisse à l'envoi d'origine le temps d'aboutir. */
const UNSENT_MIN_AGE_MS = 5 * 60_000;

/** Lot 9 bis (B4) : décision d'un administrateur sur un versement à reprendre. */
export type CashoutDecision = 'RESEND' | 'MARK_PAID';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
/** Référence SamirPay d'une transaction (contrat 4.1). */
const REFERENCE_RE = /^TX[A-Za-z0-9]{8}$/;

/** Refus de cashout_admin_decide → statut HTTP (contrat 4.1) ; tout autre code est une panne. */
const DECISION_REFUSALS: Readonly<Record<string, number>> = {
    REASON_REQUIRED: 400,
    REFERENCE_REQUIRED: 400,
    INVALID_FIELD: 400,
    FORBIDDEN: 403,
    SUPERADMIN_ONLY: 403,
    PASSWORD_CONFIRMATION_REQUIRED: 403,
    CASHOUT_NOT_FOUND: 404,
    ALREADY_FINAL: 409,
    NOT_RESENDABLE: 409,
    PROVIDER_PENDING: 409,
    PROVIDER_SAYS_FAILED: 409,
    NAME_STILL_UNKNOWN: 409,
    STALE_ATTEMPT: 409,
    ALREADY_PAID_BACK: 409,
    TRANSACTION_TAKEN: 400,
};

/** Lot P1-bis (M-2) : refus de cashout_alert_clear → statut HTTP ; tout autre code est une panne. */
const ALERT_REFUSALS: Readonly<Record<string, number>> = {
    REASON_REQUIRED: 400,
    FORBIDDEN: 403,
    SUPERADMIN_ONLY: 403,
    PASSWORD_CONFIRMATION_REQUIRED: 403,
    CASHOUT_NOT_FOUND: 404,
    DECISION_REQUIRED: 409,
    NOTHING_TO_CLEAR: 409,
    SEND_NOT_SETTLED: 409,
    STALE_ATTEMPT: 409,
    TRANSACTION_REQUIRED: 400,
    TRANSACTION_TAKEN: 400,
    PROVIDER_PENDING: 409,
    NOT_PAID: 409,
};

/** Lot P1-bis (I-1) : refus de cashout_admin_repay → statut HTTP ; tout autre code est une panne. */
const REPAY_REFUSALS: Readonly<Record<string, number>> = {
    REASON_REQUIRED: 400,
    SUPPORT_REFERENCE_REQUIRED: 400,
    SUPERADMIN_ONLY: 403,
    PASSWORD_CONFIRMATION_REQUIRED: 403,
    CASHOUT_NOT_FOUND: 404,
    NOTHING_TO_REPAY: 409,
    STALE_ATTEMPT: 409,
    ALREADY_PAID: 409,
    PROVIDER_PENDING: 409,
    EFFECTS_MISSING: 409,
};

/** Lot 9 ter (0.3, contrat A.2.3) : refus de cashout_admin_not_sent → statut HTTP ; tout autre code est une panne. */
const NOT_SENT_REFUSALS: Readonly<Record<string, number>> = {
    REASON_REQUIRED: 400,
    SUPPORT_REFERENCE_REQUIRED: 400,
    SUPERADMIN_ONLY: 403,
    PASSWORD_CONFIRMATION_REQUIRED: 403,
    CASHOUT_NOT_FOUND: 404,
    NOT_UNCERTAIN: 409,
    PROVIDER_ID_KNOWN: 409,
};

/** Lot 9 bis (B5, H7) : refus SamirPay sans débit, classés par http-client (SamirPayError.code) → motif de blocage. */
const PROVIDER_BLOCKS: Readonly<Record<string, 'SOLDE_INSUFFISANT' | 'LIMITE_COMPTE'>> = {
    INSUFFICIENT_BALANCE: 'SOLDE_INSUFFISANT',
    ACCOUNT_LIMIT: 'LIMITE_COMPTE',
};

/** Motif du refus d'un transfert par l'opérateur, recopié sur le retrait refusé (R75) : jamais de code technique. */
const OPERATOR_REFUSAL_DETAIL = 'Refusé par l’opérateur Mobile Money';

/** Envoi parti chez SamirPay (ou peut-être parti) : il consomme le solde estimé d'un lot. */
function mayHaveLeft(outcome: SendOutcome): boolean {
    return !outcome.skipped && (outcome.status === 'CONFIRME' || outcome.status === 'ENVOYE' || outcome.status === 'INCERTAIN');
}

/**
 * Lot 8 (L28, AR6) : motif de refus d'envoi, ou null. Une ligne simulée ne part que d'un serveur d'essai, une
 * ligne réelle jamais d'un serveur d'essai, où elle serait marquée versée par le faux service.
 */
export function cashoutSendRefusal(row: Pick<CashoutRow, 'simulated'>, simulationActive: boolean): SendRefusal | null {
    if (row.simulated && !simulationActive) return 'SIMULATED';
    if (!row.simulated && simulationActive) return 'REAL_IN_SIMULATION';
    return null;
}

async function load(id: string): Promise<CashoutRow> {
    const { data, error } = await getServiceRoleClient().from('cashouts').select('*').eq('id', id).single();
    if (error || !data) throw new Error(`Cashout ${id} introuvable : ${error?.message}`);
    return data as CashoutRow;
}

/**
 * `only.from` : la ligne n'est changée que si elle est encore dans ce statut (une issue écrite entre-temps n'est jamais effacée) ;
 * `only.claimedAt` : et si elle est encore sur cet envoi (heure de sa réservation). Rend faux si rien n'a été changé.
 * `only.keepDate` : updated_at ne bouge pas (date « Depuis le » d'un versement incertain).
 */
async function patch(id: string, fields: Record<string, unknown>, only: { from?: CashoutStatus; claimedAt?: string | null; keepDate?: boolean } = {}): Promise<boolean> {
    let query = getServiceRoleClient().from('cashouts').update(only.keepDate ? fields : { ...fields, updated_at: new Date().toISOString() }).eq('id', id);
    if (only.from) query = query.eq('status', only.from);
    if (only.claimedAt) query = query.eq('send_started_at', only.claimedAt);
    const { data, error } = await query.select('id');
    if (error) throw new Error(`Mise à jour du cashout ${id} impossible : ${error.message}`);
    return (data?.length ?? 0) > 0;
}

/** Garde des écritures qui suivent un envoi : ligne encore réservée, et par cet envoi. */
const thisAttempt = (row: CashoutRow) => ({ from: 'A_ENVOYER' as const, claimedAt: row.send_started_at });

/**
 * Journal d'une alerte de cashout (audit_logs) et horodatage alerted_at. Lot 6 (J2.2) : l'avis aux
 * administrateurs est mis en file par le trigger trg_cashouts_notify, dans la transaction qui pose le
 * statut ou le motif de blocage ; il ne s'écrit plus ici.
 */
async function alert(row: CashoutRow, reason: string, detail: string): Promise<void> {
    const logged = await logAdminAlert({
        action: `CASHOUT_${reason}`,
        objectType: 'cashouts',
        objectId: row.id,
        metadata: {
            cashout_id: row.id, kind: row.kind, payment_id: row.payment_id, withdrawal_id: row.withdrawal_id, reason, detail,
            amount: row.amount, phone: maskPhone(row.phone_number),
        },
    });
    if (!logged) console.error(`[cashout] alerte ${reason} de l'envoi ${row.idempotency_key} non journalisée`);
    const { error } = await getServiceRoleClient().from('cashouts').update({ alerted_at: new Date().toISOString() }).eq('id', row.id);
    if (error) console.error(`[cashout] horodatage de l'alerte ${row.id} impossible :`, error.message);
}

/** Marque d'un refus de SamirPay dont l'écriture a échoué : reprise par cashouts_effects_resume (même texte en base). */
export const REFUSAL_TO_APPLY = 'REFUS_A_APPLIQUER';

/** Issue contraire à celle déjà écrite : rien n'est changé, le conflit est au journal. */
class OutcomeConflictError extends Error {
    constructor(message: string, readonly status: CashoutStatus) {
        super(message);
    }
}

/** L'argent est parti chez SamirPay, mais rien n'a pu être écrit en base : l'identifiant ne vit plus que dans cette erreur et au journal. */
class SentNotRecordedError extends Error {
    constructor(row: CashoutRow, readonly transactionId: string, cause: string) {
        super(`Envoi ${row.idempotency_key} parti chez SamirPay (transaction ${transactionId}) mais non enregistré : ne pas le renvoyer (${cause})`);
    }
}

/** L'envoi dont on donne l'issue : la base refuse de l'écrire si la ligne n'est plus dessus (B-1). */
type Attempt = { transaction_id: string } | { send_started_at: string | null };

/**
 * Transaction reçue pour une ligne déjà close, ou renvoyée entre-temps : si la ligne ne la connaît pas, journal et avis aux
 * administrateurs (cashout_second_transaction). Rend le statut de la ligne.
 */
async function reportSecondTransaction(row: Pick<CashoutRow, 'id' | 'idempotency_key'>, provider: Record<string, unknown>): Promise<CashoutStatus> {
    const { data, error } = await rpcWithRetry<{ second: boolean; status: CashoutStatus }>('cashout_second_transaction', { p_cashout_id: row.id, p_provider: provider });
    if (error || !data) throw new Error(`Seconde transaction de l'envoi ${row.idempotency_key} non signalée : ${error?.message ?? 'réponse vide'}`);
    if (data.second) console.error(`[cashout] envoi ${row.idempotency_key} (${data.status}) : transaction ${String(provider.transaction_id)} reçue en plus, administrateurs prévenus`);
    return data.status;
}

/** Lot P1-bis (R-3) : envoi sans réponse d'une ligne close ou renvoyée entre-temps. Un avis non écrit ne change pas l'issue de l'envoi. */
async function reportUnanswered(row: CashoutRow): Promise<void> {
    try {
        const { error } = await rpcWithRetry('cashout_unanswered', { p_cashout_id: row.id });
        if (error) throw new Error(error.message);
    } catch (err) {
        console.error(`[cashout] envoi ${row.idempotency_key} sans réponse, versement déjà clos : administrateurs NON prévenus :`, err instanceof Error ? err.message : String(err));
    }
}

/**
 * Lot P1-bis (M-3) : versements à relire chez SamirPay : ENVOYE du plus anciennement relu au plus récent, et INCERTAIN qui ont un
 * identifiant. La date d'un INCERTAIN ne bouge pas à la lecture (elle dit depuis quand il attend) : les INCERTAIN passent donc
 * à tour de rôle d'un passage à l'autre, un sur deux dans la file, et aucune des deux sortes ne prive l'autre de lecture.
 */
async function toConfirm(limit: number, now: number): Promise<CashoutRow[]> {
    const read = async (status: 'ENVOYE' | 'INCERTAIN') => {
        const { data, error } = await getServiceRoleClient().from('cashouts').select('*').eq('status', status).not('samirpay_transaction_id', 'is', null).eq('simulated', isSimulationRun())
            .order('updated_at', { ascending: true }).order('id', { ascending: true }).limit(limit);
        if (error) throw new Error(`Lecture des envois à confirmer impossible : ${error.message}`);
        return (data ?? []) as CashoutRow[];
    };
    const [sent, unsure] = await Promise.all([read('ENVOYE'), read('INCERTAIN')]);
    const turn = unsure.length > 0 ? Math.floor(now / UNSENT_MIN_AGE_MS) % unsure.length : 0;
    const rotated = [...unsure.slice(turn), ...unsure.slice(0, turn)];
    const queue: CashoutRow[] = [];
    for (let i = 0; i < Math.max(sent.length, rotated.length); i++) queue.push(...sent.slice(i, i + 1), ...rotated.slice(i, i + 1));
    return queue.slice(0, limit);
}

/** Statut d'une transaction chez SamirPay, au moment d'une décision ; NOT_FOUND : SamirPay ne la connaît pas ; null : illisible. */
async function readForDecision(cashoutId: string, transactionId: string): Promise<string | null> {
    try {
        return (await samirPayClient.checkTransactionStatus(transactionId)).status;
    } catch (err) {
        if (isSamirPayError(err) && err.kind === 'NOT_FOUND') return 'NOT_FOUND';
        console.error(`[cashout] statut SamirPay du versement ${cashoutId} illisible avant décision :`, err instanceof Error ? err.message : String(err));
        return null;
    }
}

const statusUnavailable = () => new PublicError('Statut SamirPay momentanément illisible : réessayez dans un instant.', 'PROVIDER_STATUS_UNAVAILABLE', 503);

interface KnownTransactions {
    /** Transactions relues, dont `extra` : la base refuse la décision si elle en connaît une autre. */
    seen: string[];
    statuses: Map<string, string>;
    /** Transactions que SamirPay dit réussies. */
    paid: string[];
}

/**
 * Lot P1-bis (B-1, I-1) : relit chez SamirPay toutes les transactions connues du versement (cashouts_known_transactions : envois
 * remplacés et alertes compris). Un « échoué » peut redevenir « réussi » : c'est la réponse d'aujourd'hui qui compte. Une seule
 * illisible, sans aucune réussie : 503, rien n'est décidé.
 */
async function readKnown(cashoutId: string, extra?: string | null): Promise<KnownTransactions> {
    const { data, error } = await getServiceRoleClient().rpc('cashouts_known_transactions', { p_ids: [cashoutId] });
    if (error) throw new Error(`Transactions connues du versement ${cashoutId} illisibles : ${error.message}`);
    const seen = ((data ?? []) as Array<{ transaction_id: string }>).map((t) => t.transaction_id);
    if (extra && !seen.some((t) => sameTransaction(t, extra))) seen.push(extra);
    const read = await Promise.all(seen.map(async (t) => [t, await readForDecision(cashoutId, t)] as const));
    const paid = read.filter(([, status]) => status === 'SUCCESS').map(([t]) => t);
    if (paid.length === 0 && read.some(([, status]) => status === null)) throw statusUnavailable();
    return { seen, paid, statuses: new Map(read.flatMap(([t, status]) => (status ? [[t.toLowerCase(), status] as const] : []))) };
}

const sameTransaction = (a: string | null | undefined, b: string | null | undefined) => Boolean(a && b) && a!.toLowerCase() === b!.toLowerCase();

/** Refus d'une décision par la base → erreur publique au code et au texte de la RPC ; code hors liste blanche : panne. */
function refusalOf(rpc: string, out: { code?: string; message?: string }, refusals: Readonly<Record<string, number>>): Error {
    const code = String(out.code ?? '');
    if (!(code in refusals) || !out.message) return new Error(`Refus inattendu de ${rpc} : ${JSON.stringify(out).slice(0, 300)}`);
    return new PublicError(out.message, code, refusals[code]);
}

/**
 * Issue d'un envoi : écrite ; périmée (la ligne n'est plus sur cet envoi, rien n'est écrit) ; retenue (lot P1-bis : « échoué » d'un
 * versement incertain, ou d'un envoi dont une autre transaction est dite réussie : rien n'est rendu, un administrateur décide).
 */
interface Settled { state: 'written' | 'stale' | 'held'; status: CashoutStatus }

/**
 * Lot P1 (D2) : issue d'un envoi et ses effets (cashout_settle, en base), dans une seule transaction. Lot 6 (J2.2) : le
 * message au bénéficiaire (remboursement versé, retrait versé ou refusé) est mis en file par le trigger trg_cashouts_notify
 * au changement de statut ; le versement n'est annoncé qu'à la confirmation.
 */
async function settle(row: CashoutRow, attempt: Attempt, outcome: 'CONFIRME' | 'ECHOUE', detail: string, provider: Record<string, unknown>): Promise<Settled> {
    const { data, error } = await rpcWithRetry<{ ok?: boolean; code?: string; status?: CashoutStatus; held?: boolean }>('cashout_settle', {
        p_cashout_id: row.id, p_outcome: outcome, p_detail: detail, p_attempt: attempt, p_provider: provider,
    });
    if (error || !data) throw new Error(`Finalisation de l'envoi ${row.idempotency_key} impossible : ${error?.message ?? 'réponse vide'}`);
    const status = data.status ?? row.status;
    if (data.held === true || data.code === 'DECISION_REQUIRED') {
        console.warn(`[cashout] envoi ${row.idempotency_key} : issue ${outcome} retenue, rien n'est rendu, une décision est attendue (ligne ${status})`);
        return { state: 'held', status };
    }
    if (data.ok === true) return { state: 'written', status };
    if (data.code === 'STALE_ATTEMPT') {
        console.warn(`[cashout] envoi ${row.idempotency_key} : issue ${outcome} d'un envoi remplacé, non écrite (ligne ${data.status})`);
        return { state: 'stale', status };
    }
    // L'autre issue est déjà écrite (par exemple un constat « non versé » pendant l'envoi) : rien n'est changé, tout est journalisé
    const logged = await logAdminAlert({
        action: 'CASHOUT_OUTCOME_CONFLICT', objectType: 'cashouts', objectId: row.id,
        metadata: { cashout_id: row.id, kind: row.kind, amount: row.amount, code: data.code, status: data.status, outcome, provider },
    });
    if (!logged) console.error(`[cashout] issue contraire de l'envoi ${row.idempotency_key} non journalisée`);
    throw new OutcomeConflictError(`Finalisation de l'envoi ${row.idempotency_key} refusée : ${data.code} (${data.status})`, data.status ?? row.status);
}

/** Attentes entre les essais d'enregistrement d'un envoi parti (I-2) : elles tiennent dans les 2 s gardées par sendReserveMs. */
const RECORD_WAITS_MS = [400, 1_200] as const;

/**
 * Envoi parti chez SamirPay : statut ENVOYE et identifiant. Trois essais ; le dernier n'écrit que le statut et l'identifiant
 * (un montant refusé par la base ne doit pas faire perdre l'identifiant). Ligne déjà close ou renvoyée entre-temps : rien n'est
 * effacé, la transaction est signalée si la ligne ne la connaît pas. Rend le statut obtenu.
 */
async function recordSent(row: CashoutRow, res: SamirPayCashoutResult, provider: Record<string, unknown>): Promise<CashoutStatus> {
    const sent = { status: 'ENVOYE', sent_at: new Date().toISOString(), samirpay_transaction_id: res.transactionId, provider_status: res.status };
    const details = {
        ...(provider.fees === undefined ? {} : { samirpay_fees: provider.fees }),
        ...(provider.net_amount === undefined ? {} : { samirpay_net_amount: provider.net_amount }),
        ...(provider.ref_operator === undefined ? {} : { samirpay_ref_operator: provider.ref_operator }),
        ...(provider.reference === undefined ? {} : { samirpay_reference: provider.reference }),
    };
    for (let i = 0; ; i++) {
        const last = i === RECORD_WAITS_MS.length;
        try {
            if (await patch(row.id, last ? sent : { ...sent, ...details }, thisAttempt(row))) return 'ENVOYE';
            return await reportSecondTransaction(row, { ...provider, transaction_id: res.transactionId, provider_status: res.status });
        } catch (err) {
            const message = err instanceof Error ? err.message : String(err);
            console.error(`[cashout] envoi ${row.idempotency_key} parti (transaction ${res.transactionId}), enregistrement ${i + 1}/${RECORD_WAITS_MS.length + 1} en échec :`, message);
            if (last) throw new SentNotRecordedError(row, res.transactionId, message);
            await new Promise((r) => setTimeout(r, RECORD_WAITS_MS[i]));
        }
    }
}

/** Lot 9 bis (B19) : un retrait ne part que vers un compte ACTIF. Lecture en échec : l'erreur remonte. */
async function beneficiaryInactive(row: CashoutRow): Promise<boolean> {
    if (row.kind !== 'WITHDRAWAL' || !row.beneficiary_user_id) return false;
    const { data, error } = await getServiceRoleClient().from('users').select('status').eq('id', row.beneficiary_user_id).maybeSingle();
    if (error) throw new Error(`Statut du bénéficiaire de l'envoi ${row.idempotency_key} illisible : ${error.message}`);
    return !data || data.status !== 'ACTIF';
}

/** Blocage SOLDE_INSUFFISANT posé par un lot, seulement sur une ligne libre (ni bloquée, ni réservée). */
async function blockForBalance(id: string): Promise<boolean> {
    const { data, error } = await getServiceRoleClient().from('cashouts')
        .update({ blocked_reason: 'SOLDE_INSUFFISANT', updated_at: new Date().toISOString() })
        .eq('id', id).eq('status', 'A_ENVOYER').is('blocked_reason', null).is('send_started_at', null)
        .select('id');
    if (error) throw new Error(`Blocage de l'envoi ${id} faute de solde impossible : ${error.message}`);
    return (data?.length ?? 0) > 0;
}

/** Levée conditionnelle du blocage SOLDE_INSUFFISANT avant un nouvel essai (B5, B8). */
async function unblockBalance(id: string): Promise<boolean> {
    const { data, error } = await getServiceRoleClient().from('cashouts')
        .update({ blocked_reason: null, updated_at: new Date().toISOString() })
        .eq('id', id).eq('status', 'A_ENVOYER').eq('blocked_reason', 'SOLDE_INSUFFISANT').is('send_started_at', null)
        .select('id');
    if (error) throw new Error(`Levée du blocage de l'envoi ${id} impossible : ${error.message}`);
    return (data?.length ?? 0) > 0;
}

/** Lot P1 (D1) : limites posées par la tâche payments-reconcile ; absentes ailleurs. */
export interface BatchLimits {
    /** Délai d'une lecture (statut, solde) chez SamirPay ; jamais appliqué à un envoi. */
    readTimeoutMs?: number;
    /** Reste-t-il le temps d'un envoi entier ? */
    maySend?: () => boolean;
}

export class CashoutService {
    /** Crée (ou retrouve) le remboursement du reste d'un paiement : clé REFUND-<paymentId>, unique. */
    static async requestRefund(params: { paymentId: string; reason: string; kind?: CashoutKind }): Promise<CashoutRow | null> {
        const { data: id, error } = await rpcWithRetry<string>('refund_request', { p_payment_id: params.paymentId, p_reason: params.reason, p_kind: params.kind ?? 'REFUND' });
        if (error) throw new Error(`Création du remboursement du paiement ${params.paymentId} impossible : ${error.message}`);
        // Lot 3 : rien à rembourser (tout est déjà remboursé ou en cours, remboursements unitaires compris)
        if (!id) return null;
        const row = await load(id);
        if (row.blocked_reason && !row.alerted_at) await alert(row, 'BLOCKED', BLOCK_LABELS[row.blocked_reason] ?? row.blocked_reason);
        return row;
    }

    /**
     * Lot 3.4 — remboursement d'un billet (ticket_refund_request) : payé en ligne → cashout
     * REFUND-TKT-<billet> au montant de sa part du paiement ; espèces → à rembourser par
     * l'organisateur, aucun cashout ; gratuit → annulé. Le client est prévenu que la demande est
     * en cours ; le versement ne lui est annoncé qu'une fois confirmé.
     */
    static async requestTicketRefund(params: { ticketId: string; actorId: string; reason: string }): Promise<{
        ok: boolean; code?: string; message?: string; mode?: 'CASHOUT' | 'ORGANISATEUR' | 'AUCUN';
        already?: boolean; refundId?: string; cashout?: CashoutRow; amount?: number;
    }> {
        const { data, error } = await rpcWithRetry<Record<string, unknown>>('ticket_refund_request', { p_ticket_id: params.ticketId, p_actor: params.actorId, p_reason: params.reason });
        if (error || !data) throw new Error(`Remboursement du billet ${params.ticketId} impossible : ${error?.message ?? 'réponse vide'}`);
        if (data.ok !== true) return { ok: false, code: String(data.code), message: String(data.message ?? '') };
        const mode = data.mode as 'CASHOUT' | 'ORGANISATEUR' | 'AUCUN';
        const out = { ok: true, mode, already: data.already === true, refundId: (data.refund_id as string | undefined) ?? undefined, amount: Number(data.amount ?? 0) };
        if (mode !== 'CASHOUT' || !data.cashout_id) return out;
        const cashout = await load(String(data.cashout_id));
        // Lot 6 (J2.2) : l'avis « remboursement demandé » est mis en file par trg_cashouts_notify à la
        // création du cashout (TICKET_REFUND), dans la transaction de ticket_refund_request.
        if (!out.already && cashout.blocked_reason && !cashout.alerted_at) {
            await alert(cashout, 'BLOCKED', BLOCK_LABELS[cashout.blocked_reason] ?? cashout.blocked_reason);
        }
        return { ...out, cashout };
    }

    /** Envoie un cashout A_ENVOYER (au plus une fois, quel que soit le nombre d'appels). */
    static async send(cashoutId: string, opts: { skipBalanceCheck?: boolean; readTimeoutMs?: number } = {}): Promise<SendOutcome> {
        let row = await load(cashoutId);
        if (row.status !== 'A_ENVOYER') return { status: row.status, skipped: 'NOT_A_ENVOYER' };
        const refusal = cashoutSendRefusal(row, isSimulationRun());
        if (refusal === 'REAL_IN_SIMULATION') {
            console.error(`[cashout] envoi réel ${row.idempotency_key} refusé par un serveur d'essai : rien n'est écrit, rien ne part`);
            return { status: row.status, skipped: refusal };
        }
        if (refusal === 'SIMULATED') {
            if (row.blocked_reason !== 'SIMULATED') {
                await patch(row.id, { blocked_reason: 'SIMULATED' });
                await alert({ ...row, blocked_reason: 'SIMULATED' }, 'BLOCKED', BLOCK_LABELS.SIMULATED);
            }
            return { status: row.status, skipped: refusal };
        }
        if (row.blocked_reason) {
            if (!row.alerted_at) await alert(row, 'BLOCKED', BLOCK_LABELS[row.blocked_reason] ?? row.blocked_reason);
            return { status: row.status, skipped: 'BLOCKED' };
        }
        if (row.send_started_at) return { status: row.status, skipped: 'ALREADY_CLAIMED' };
        // Lot 9 bis (B19) : retrait d'un compte suspendu : rien ne part, rien n'est écrit ; repris à la réactivation
        if (await beneficiaryInactive(row)) {
            console.warn(`[cashout] retrait ${row.idempotency_key} non envoyé : ${BLOCK_LABELS.ACCOUNT_SUSPENDED}`);
            return { status: row.status, skipped: 'ACCOUNT_SUSPENDED' };
        }

        if (!opts.skipBalanceCheck) {
            let solde: number;
            try {
                solde = (await samirPayClient.getSolde({ timeoutMs: opts.readTimeoutMs })).solde;
            } catch (err) {
                console.error(`[cashout] solde SamirPay indisponible, envoi ${row.idempotency_key} différé :`, err instanceof Error ? err.message : String(err));
                return { status: row.status, skipped: 'SOLDE_UNAVAILABLE' };
            }
            if (solde < Number(row.amount)) {
                await patch(row.id, { blocked_reason: 'SOLDE_INSUFFISANT' });
                row = { ...row, blocked_reason: 'SOLDE_INSUFFISANT' };
                await alert(row, 'BLOCKED', `${BLOCK_LABELS.SOLDE_INSUFFISANT} (${solde} F disponibles)`);
                return { status: row.status, skipped: 'SOLDE_INSUFFISANT' };
            }
        }

        // Réservation de l'envoi : une seule exécution gagne. Lot 9 bis (R105) : une tentative de plus à chaque envoi.
        const { data: claimed, error: claimErr } = await getServiceRoleClient()
            .from('cashouts')
            .update({ send_started_at: new Date().toISOString(), attempt_count: Number(row.attempt_count ?? 0) + 1, updated_at: new Date().toISOString() })
            .eq('id', row.id)
            .eq('status', 'A_ENVOYER')
            .is('send_started_at', null)
            .is('blocked_reason', null)
            .select('*');
        if (claimErr) throw new Error(`Réservation de l'envoi ${row.idempotency_key} impossible : ${claimErr.message}`);
        if (!claimed?.length) return { status: row.status, skipped: 'ALREADY_CLAIMED' };
        row = claimed[0] as CashoutRow;

        let res: SamirPayCashoutResult;
        try {
            res = await samirPayClient.sendCashout({
                phoneNumber: row.phone_number!,
                operatorName: row.operator!,
                amount: Number(row.amount),
                firstName: row.first_name!,
                lastName: row.last_name!,
            });
        } catch (err) {
            return CashoutService.notSent(row, err);
        }

        // SamirPay a répondu avec un identifiant : l'argent est parti (ou en route). La ligne garde cet identifiant ; si la base
        // refuse les trois écritures de recordSent, il est au journal et dans l'erreur levée, et la ligne passera INCERTAIN.
        // Lot 9 bis (H6, X2, fix(9b.H6-SV)) : frais réels, débit total (valeur absolue de netAmount), référence de
        // l'opérateur et référence SamirPay écrits avec l'issue, avant cashout_finalize (cashout_fee_apply y lit
        // samirpay_fees). Une valeur absente n'est jamais inventée : la colonne reste NULL.
        const provider: Record<string, unknown> = {};
        if (res.fees !== undefined && res.fees !== null) provider.fees = res.fees;
        if (res.netAmount !== undefined && res.netAmount !== null) provider.net_amount = Math.abs(res.netAmount);
        if (res.refOperator) provider.ref_operator = res.refOperator;
        if (res.reference) provider.reference = res.reference;
        // Reste S3 : `fees` seulement s'ils sont connus ; sans frais, l'issue garde sa forme du lot 8
        // (essai-simule:514, `{ status: 'CONFIRME' }` exact).
        const outcome = (status: CashoutStatus): SendOutcome => (provider.fees === undefined ? { status } : { status, fees: res.fees });

        if (res.status === 'SUCCESS') {
            try {
                const attempt = { send_started_at: row.send_started_at };
                const settled = await settle(row, attempt, 'CONFIRME', res.transactionId, { ...provider, transaction_id: res.transactionId, provider_status: res.status });
                if (settled.state === 'written') return outcome('CONFIRME');
            } catch (err) {
                if (err instanceof OutcomeConflictError) {
                    console.error('[cashout]', err.message);
                    return outcome('ENVOYE');
                }
                console.error(`[cashout] envoi ${row.idempotency_key} réussi (transaction ${res.transactionId}), effets non écrits : repris par la tâche payments-reconcile :`, err instanceof Error ? err.message : String(err));
            }
        }
        // Ligne close entre-temps : son statut. Sinon l'argent est en route.
        return outcome((await recordSent(row, res, provider)) === 'CONFIRME' ? 'CONFIRME' : 'ENVOYE');
    }

    /** Envoi sans identifiant SamirPay : refus sans débit (bloqué ou échoué), ou issue inconnue (INCERTAIN, jamais renvoyé seul). */
    private static async notSent(row: CashoutRow, err: unknown): Promise<SendOutcome> {
        const message = err instanceof Error ? err.message : String(err);
        // Lot 9 bis (B5, contrat 5.1) : refus 400 « solde insuffisant » ou « hors des limites du compte » : rien n'est
        // débité (v1.2 §5.1). Blocage lisible au lieu d'ECHOUE, réservation levée : le solde manquant est repris par
        // le cron quand il revient, la limite attend « Renvoyer ».
        if (isSamirPayError(err) && err.kind === 'REJECTED' && err.code && PROVIDER_BLOCKS[err.code]) {
            const blockedBy = PROVIDER_BLOCKS[err.code];
            if (!(await patch(row.id, { blocked_reason: blockedBy, send_started_at: null, last_error: message, provider_status: err.code }, thisAttempt(row)))) {
                // Close pendant l'envoi (marquée versée) : rien n'a été débité, l'issue écrite reste
                console.warn(`[cashout] envoi ${row.idempotency_key} refusé sans débit, versement déjà clos entre-temps : rien n'est changé`);
                return { status: (await load(row.id)).status, skipped: 'NOT_A_ENVOYER' };
            }
            await alert({ ...row, blocked_reason: blockedBy }, 'BLOCKED', `${BLOCK_LABELS[blockedBy]} (${message})`);
            return { status: 'A_ENVOYER', skipped: blockedBy === 'SOLDE_INSUFFISANT' ? 'SOLDE_INSUFFISANT' : 'BLOCKED' };
        }
        if (isSamirPayError(err) && (err.kind === 'REJECTED' || err.kind === 'UNAUTHORIZED')) {
            try {
                const attempt = { send_started_at: row.send_started_at };
                const settled = await settle(row, attempt, 'ECHOUE', OPERATOR_REFUSAL_DETAIL, { provider_status: err.kind, last_error: message });
                if (settled.state === 'stale') return { status: (await load(row.id)).status, skipped: 'ALREADY_CLAIMED' };
                if (settled.state === 'held') return { status: settled.status, skipped: 'BLOCKED' };
            } catch (settleErr) {
                if (settleErr instanceof OutcomeConflictError) {
                    console.error('[cashout]', settleErr.message);
                    return { status: settleErr.status, skipped: 'NOT_A_ENVOYER' };
                }
                console.error(`[cashout] envoi ${row.idempotency_key} refusé, refus non écrit : repris par la tâche payments-reconcile :`, settleErr instanceof Error ? settleErr.message : String(settleErr));
                await patch(row.id, { provider_status: REFUSAL_TO_APPLY, last_error: message }, thisAttempt(row));
                return { status: 'A_ENVOYER', skipped: 'EFFECTS_PENDING' };
            }
            await alert({ ...row, status: 'ECHOUE' }, 'REJECTED', `refusé par SamirPay : ${message}`);
            return { status: 'ECHOUE' };
        }
        // Close pendant l'envoi : son issue reste, mais l'argent de cet envoi-ci est peut-être parti : le journal le dit
        const written = await patch(row.id, { status: 'INCERTAIN', last_error: message, provider_status: isSamirPayError(err) ? err.kind : 'INTERNAL' }, thisAttempt(row));
        await alert({ ...row, status: 'INCERTAIN' }, 'UNCERTAIN', `issue incertaine (${message})${written ? '' : ', versement déjà clos pendant l’envoi : issue gardée'}`);
        // Lot P1-bis (R-3) : la ligne n'est plus sur cet envoi : le journal ne suffit pas, les administrateurs sont prévenus une fois
        if (!written) await reportUnanswered(row);
        return { status: 'INCERTAIN' };
    }

    /**
     * Lot de versements (annulation d'un événement, reprise du cron). Lot 9 bis (R52, B6) : solde lu une fois, puis
     * envoi ligne par ligne tant que le solde estimé (solde − montants et frais connus des envois partis) couvre la
     * ligne ; au premier manque, ou au premier refus « solde insuffisant », cette ligne et les suivantes sont bloquées
     * SOLDE_INSUFFISANT (reprises par le cron quand le solde revient), et un seul audit CASHOUT_BATCH_PARTIAL (ou
     * CASHOUT_BATCH_BLOCKED si rien n'est parti) nomme le lot. Une ligne déjà bloquée SOLDE_INSUFFISANT est débloquée
     * seulement si le solde la couvre. Une erreur sur une ligne est journalisée, la ligne reste sans issue dans la
     * réponse (comptée par l'appelant) et les suivantes partent.
     * Lot P1 (D1) : `limits.maySend` faux : la ligne et les suivantes restent telles quelles (TIME_BUDGET), reprises au passage suivant.
     */
    static async sendBatch(cashoutIds: string[], limits: BatchLimits = {}): Promise<Record<string, SendOutcome>> {
        const out: Record<string, SendOutcome> = {};
        if (!cashoutIds.length) return out;
        const rows = await Promise.all(cashoutIds.map(load));
        const simulationActive = isSimulationRun();
        const isEligible = (r: CashoutRow) => r.status === 'A_ENVOYER' && !r.send_started_at && cashoutSendRefusal(r, simulationActive) === null
            && (r.blocked_reason === null || r.blocked_reason === 'SOLDE_INSUFFISANT');
        const trySend = async (id: string, opts: { skipBalanceCheck?: boolean } = {}): Promise<SendOutcome | null> => {
            try {
                return await CashoutService.send(id, opts);
            } catch (err) {
                console.error(`[cashout] envoi ${id} du lot en échec :`, err instanceof Error ? err.message : String(err));
                return null;
            }
        };

        // Lignes refusées par le mode, bloquées pour un autre motif, réservées ou déjà traitées : send les traite
        // sans appel SamirPay (alerte d'un blocage non encore journalisé comprise).
        for (const r of rows.filter((x) => !isEligible(x))) {
            const o = await trySend(r.id);
            if (o) out[r.id] = o;
        }
        const eligible = rows.filter(isEligible);
        if (!eligible.length) return out;

        let solde: number;
        try {
            solde = (await samirPayClient.getSolde({ timeoutMs: limits.readTimeoutMs })).solde;
        } catch (err) {
            console.error('[cashout] solde SamirPay indisponible, lot différé :', err instanceof Error ? err.message : String(err));
            for (const r of eligible) out[r.id] = { status: r.status, skipped: 'SOLDE_UNAVAILABLE' };
            return out;
        }
        const initialSolde = solde;
        let short = false;
        const sent: string[] = [];
        const blocked: string[] = [];
        for (const r of eligible) {
            const amount = Number(r.amount);
            if (limits.maySend && !limits.maySend()) {
                out[r.id] = { status: r.status, skipped: 'TIME_BUDGET' };
                continue;
            }
            if (!short && solde >= amount) {
                if (r.blocked_reason === 'SOLDE_INSUFFISANT' && !(await unblockBalance(r.id))) {
                    out[r.id] = { status: r.status, skipped: 'ALREADY_CLAIMED' };
                    continue;
                }
                const o = await trySend(r.id, { skipBalanceCheck: true });
                if (!o) continue;
                out[r.id] = o;
                if (mayHaveLeft(o)) {
                    solde -= amount + Number(o.fees ?? 0);
                    sent.push(r.id);
                } else if (o.skipped === 'SOLDE_INSUFFISANT') {
                    short = true;
                    blocked.push(r.id);
                }
                continue;
            }
            short = true;
            if (r.blocked_reason !== 'SOLDE_INSUFFISANT' && (await blockForBalance(r.id))) blocked.push(r.id);
            out[r.id] = { status: 'A_ENVOYER', skipped: 'SOLDE_INSUFFISANT' };
        }
        if (blocked.length) {
            // Avis aux administrateurs, au bénéficiaire et au partenaire : trigger trg_cashouts_notify (blocked_reason)
            const logged = await logAdminAlert({
                action: sent.length ? 'CASHOUT_BATCH_PARTIAL' : 'CASHOUT_BATCH_BLOCKED',
                objectType: 'cashouts',
                metadata: { cashout_ids: blocked, sent_ids: sent, solde: initialSolde, solde_estime_restant: solde },
            });
            if (!logged) console.error(`[cashout] blocage de ${blocked.length} versement(s) du lot non journalisé`);
        }
        return out;
    }

    /**
     * Lot 9 bis (R1, B8) — reprise de tous les versements restés à envoyer, tous types : ni réservés, sans motif ou
     * bloqués SOLDE_INSUFFISANT, créés depuis plus de 5 minutes, du même mode de simulation, du plus ancien au plus
     * récent, par sendBatch (solde lu une fois). Appelée par payments-reconcile. Une ligne sans issue (erreur
     * journalisée) est comptée dans `failed`.
     */
    static async resumeUnsent(limit = 50, limits: BatchLimits = {}): Promise<{ checked: number; resumed: number; failed: number; deferred: number }> {
        const before = new Date(Date.now() - UNSENT_MIN_AGE_MS).toISOString();
        const { data, error } = await getServiceRoleClient().from('cashouts').select('id')
            .eq('status', 'A_ENVOYER').is('send_started_at', null)
            .or('blocked_reason.is.null,blocked_reason.eq.SOLDE_INSUFFISANT')
            .lt('created_at', before).eq('simulated', isSimulationRun())
            .order('created_at', { ascending: true }).order('id', { ascending: true }).limit(limit);
        if (error) throw new Error(`Lecture des versements à reprendre impossible : ${error.message}`);
        const ids = (data ?? []).map((r) => String(r.id));
        const outcomes = await CashoutService.sendBatch(ids, limits);
        const resumed = ids.filter((id) => outcomes[id] && mayHaveLeft(outcomes[id])).length;
        const failed = ids.filter((id) => !outcomes[id]).length;
        const deferred = ids.filter((id) => outcomes[id]?.skipped === 'TIME_BUDGET').length;
        return { checked: ids.length, resumed, failed, deferred };
    }

    /**
     * Lot 9 bis (B2 à B4, contrat 4.1) — décision d'un administrateur sur un versement à reprendre : « Renvoyer »
     * (RESEND) ou « Marquer versé » (MARK_PAID). La route a vérifié la session et la permission refunds.manage ; la
     * RPC cashout_admin_decide revérifie le droit, verrouille le versement et écrit l'audit dans sa transaction.
     *  - justification de 10 à 500 caractères ; référence `^TX[A-Za-z0-9]{8}$` ou UUID pour « Marquer versé » ;
     *  - « Renvoyer » : toutes les transactions connues du versement relues juste avant (illisible → 503, rien ne change) ; la RPC en
     *    décide : une réussie → confirmé d'office, sans renvoi ; une en cours → refusé ; sinon renvoyé, une fois ;
     *  - « Marquer versé » : statut de la transaction de la ligne lu juste avant (échouée → refusé) ;
     *  - après un RESEND remis à envoyer : un seul envoi par send (réservation conditionnelle), réponse
     *    `{ ok, status }` avec le statut obtenu ; un envoi en échec laisse la ligne à envoyer, reprise par le cron.
     * Refus : PublicError au code et au texte de la RPC (aucun texte Postgres ne sort).
     * Lot « Droits admin — A » (Q2, C3) : la décision sur un RETRAIT est réservée au SUPERADMIN, avec son mot de passe saisi
     * depuis moins de 10 minutes (`guardWithdrawal`, posé par la route, contrôlé avant tout appel à SamirPay ; la RPC
     * revérifie le rôle et la saisie de cette session) ; le partenaire reçoit le motif (avis WITHDRAWAL_DECIDED_BY_ADMIN).
     */
    static async adminDecide(input: {
        cashoutId: string; actorId: string; sessionId?: string | null; guardWithdrawal?: () => Promise<void>; action: CashoutDecision; reason: unknown; reference?: unknown; fees?: unknown;
    }): Promise<{ ok: boolean; status: CashoutStatus }> {
        if (!UUID_RE.test(input.cashoutId)) throw new PublicError('Versement introuvable.', 'CASHOUT_NOT_FOUND', 404);
        const reason = typeof input.reason === 'string' ? input.reason.trim() : '';
        if (reason.length < 10) throw new PublicError('Indiquez la raison (10 caractères au moins).', 'REASON_REQUIRED', 400);
        if (reason.length > 500) throw new PublicError('La raison ne doit pas dépasser 500 caractères.', 'REASON_REQUIRED', 400);
        let reference: string | null = null;
        let fees: number | null = null;
        if (input.action === 'MARK_PAID') {
            reference = typeof input.reference === 'string' ? input.reference.trim() : '';
            if (!REFERENCE_RE.test(reference) && !UUID_RE.test(reference)) {
                throw new PublicError('Indiquez la référence SamirPay du versement.', 'REFERENCE_REQUIRED', 400);
            }
            if (input.fees !== undefined && input.fees !== null && input.fees !== '') {
                fees = Number(input.fees);
                if (!Number.isFinite(fees) || fees < 0) throw new PublicError('Frais invalides : indiquez un montant positif ou nul.', 'INVALID_FIELD', 400);
            }
        }

        const { data: row, error } = await getServiceRoleClient().from('cashouts')
            .select('id, kind, status, idempotency_key, samirpay_transaction_id, attempt_count').eq('id', input.cashoutId).maybeSingle();
        if (error) throw new Error(`Lecture du versement ${input.cashoutId} impossible : ${error.message}`);
        if (!row) throw new PublicError('Versement introuvable.', 'CASHOUT_NOT_FOUND', 404);

        if (row.kind === 'WITHDRAWAL') await input.guardWithdrawal?.();

        const current = row.samirpay_transaction_id ? String(row.samirpay_transaction_id) : null;
        let providerStatus: string | null = null;
        let paidTransaction: string | null = null;
        let seen: string[] = [];
        if (input.action === 'RESEND' && row.status !== 'CONFIRME') {
            const known = await readKnown(String(row.id));
            seen = known.seen;
            providerStatus = current ? known.statuses.get(current.toLowerCase()) ?? null : null;
            // L'envoi de la ligne est illisible : une autre transaction réussie ne dit pas s'il a payé aussi (m-2)
            if (current && !providerStatus) throw statusUnavailable();
            const others = known.paid.filter((t) => !sameTransaction(t, current));
            // L'envoi de la ligne n'est ni réussi ni en cours : une autre transaction réussie a déjà payé, elle confirme le versement
            if (providerStatus !== 'SUCCESS' && providerStatus !== 'PENDING') {
                paidTransaction = others.shift() ?? null;
                if (!paidTransaction && Array.from(known.statuses.values()).includes('PENDING')) providerStatus = 'PENDING';
            }
            // Payé une fois de plus : signalé, quelle que soit la décision
            for (const t of others) await reportSecondTransaction({ id: String(row.id), idempotency_key: String(row.idempotency_key) }, { transaction_id: t, provider_status: 'SUCCESS' });
        } else if (input.action === 'MARK_PAID' && current && row.status !== 'CONFIRME' && row.status !== 'ECHOUE') {
            providerStatus = await readForDecision(String(row.id), current);
            if (!providerStatus) throw statusUnavailable();
        }

        const { data, error: rpcErr } = await getServiceRoleClient().rpc('cashout_admin_decide', {
            p: { cashout_id: row.id, actor_id: input.actorId, session_id: input.sessionId ?? null, action: input.action, reason, reference, fees, provider_status: providerStatus,
                // Lot P1-bis : l'envoi relu ci-dessus ; la base refuse (STALE_ATTEMPT) si la ligne n'est plus dessus
                seen_attempt: row.attempt_count, seen_transaction_id: row.samirpay_transaction_id, seen_transactions: seen, paid_transaction_id: paidTransaction },
        });
        if (rpcErr || !data) throw new Error(`Décision ${input.action} sur le versement ${row.id} impossible : ${rpcErr?.message ?? 'réponse vide'}`);
        const decided = data as { ok?: boolean; code?: string; message?: string; status?: CashoutStatus };
        if (decided.ok !== true) throw refusalOf('cashout_admin_decide', decided, DECISION_REFUSALS);
        if (input.action === 'MARK_PAID' || decided.status !== 'A_ENVOYER') return { ok: true, status: decided.status ?? 'CONFIRME' };
        return CashoutService.sendDecided(String(row.id));
    }

    /** Envoi d'un versement qu'un administrateur vient de remettre à envoyer (« Renvoyer », « Remettre à payer »). */
    private static async sendDecided(id: string): Promise<{ ok: boolean; status: CashoutStatus }> {
        let outcome: SendOutcome;
        try {
            outcome = await CashoutService.send(id);
        } catch (err) {
            console.error(`[cashout] renvoi du versement ${id} décidé, envoi en échec :`, err instanceof Error ? err.message : String(err));
            if (err instanceof SentNotRecordedError) {
                throw new PublicError(`L’argent est parti chez SamirPay (transaction ${err.transactionId}), mais l’envoi n’a pas pu être enregistré. Notez cet identifiant et ne renvoyez pas ce versement : vérifiez-le auprès de SamirPay, puis marquez-le versé.`, 'CASHOUT_SENT_NOT_RECORDED', 502);
            }
            // Il ne repart tout seul que si l'envoi n'a pas commencé
            const waiting = await load(id).then((r) => r.status === 'A_ENVOYER' && !r.send_started_at, () => false);
            if (!waiting) {
                throw new PublicError('L’envoi a commencé, mais son issue n’est pas connue. Ne renvoyez pas ce versement : vérifiez-le d’abord auprès de SamirPay.', 'CASHOUT_SEND_UNKNOWN', 502);
            }
            throw new PublicError('Versement remis à envoyer, mais l’envoi n’a pas abouti : il repartira automatiquement.', 'CASHOUT_SEND_FAILED', 502);
        }
        return { ok: !outcome.skipped && (outcome.status === 'CONFIRME' || outcome.status === 'ENVOYE'), status: outcome.status };
    }

    /**
     * Lot 9 ter (0.3, contrat A.2.3) — « Constater non versé » : un SUPERADMIN constate, avec le support SamirPay,
     * qu'un versement INCERTAIN sans identifiant SamirPay n'est jamais parti. La route a vérifié la session, le rôle
     * SUPERADMIN et la saisie récente du mot de passe ; la RPC cashout_admin_not_sent revérifie le rôle et la saisie
     * de cette session, verrouille le versement, le passe ECHOUE (remboursement FAILED, retrait REJECTED et montant
     * rendu) et écrit l'audit CASHOUT_NOT_SENT dans la même transaction. Aucun appel SamirPay, rien ne repart :
     * « Renvoyer » reste une décision humaine. Motif de 10 à 500 caractères, référence du support de 1 à 100.
     * Refus : PublicError au code et au texte de la RPC ; tout autre code ou erreur RPC est une panne levée.
     */
    static async adminNotSent(input: {
        cashoutId: string; actorId: string; sessionId: string; reference: unknown; reason: unknown;
    }): Promise<{ ok: true; status: 'ECHOUE'; kind: CashoutKind }> {
        if (!UUID_RE.test(input.cashoutId)) throw new PublicError('Versement introuvable.', 'CASHOUT_NOT_FOUND', 404);
        const reason = typeof input.reason === 'string' ? input.reason.trim() : '';
        const reasonLength = Array.from(reason).length;
        if (reasonLength < 10) throw new PublicError('Indiquez la raison (10 caractères au moins).', 'REASON_REQUIRED', 400);
        if (reasonLength > 500) throw new PublicError('La raison ne doit pas dépasser 500 caractères.', 'REASON_REQUIRED', 400);
        const reference = typeof input.reference === 'string' ? input.reference.trim() : '';
        const referenceChars = Array.from(reference);
        const control = referenceChars.some((ch) => {
            const cp = ch.codePointAt(0) ?? 0;
            return cp < 32 || (cp >= 127 && cp <= 159);
        });
        if (referenceChars.length < 1 || referenceChars.length > 100 || control) {
            throw new PublicError('Indiquez la référence du support SamirPay (100 caractères au plus).', 'SUPPORT_REFERENCE_REQUIRED', 400);
        }

        const { data, error } = await getServiceRoleClient().rpc('cashout_admin_not_sent', {
            p: { cashout_id: input.cashoutId, actor_id: input.actorId, session_id: input.sessionId, reference, reason },
        });
        if (error || !data) throw new Error(`Constat « non versé » du versement ${input.cashoutId} impossible : ${error?.message ?? 'réponse vide'}`);
        const out = data as { ok?: boolean; code?: string; message?: string; status?: string; kind?: CashoutKind };
        if (out.ok !== true) throw refusalOf('cashout_admin_not_sent', out, NOT_SENT_REFUSALS);
        if (out.status !== 'ECHOUE' || !out.kind) throw new Error(`Réponse inattendue de cashout_admin_not_sent : ${JSON.stringify(out).slice(0, 300)}`);
        return { ok: true, status: 'ECHOUE', kind: out.kind };
    }

    /**
     * Lot P1-bis (M-2) — « Marquer vérifié » : une personne a regardé l'alerte d'un versement (seconde transaction, issue contraire)
     * chez SamirPay ; la ligne sort de « Versements à reprendre ». Aucun argent ne bouge. Retrait : super-administrateur et mot
     * de passe récent (`guardWithdrawal`, revérifiés par la base). Versement marqué versé (I-1) : toutes ses transactions connues, et
     * celle qu'on indique (`transactionId`), sont relues ; la base refuse si aucune n'est réussie, et la ligne reste.
     */
    static async adminClearAlert(input: {
        cashoutId: string; actorId: string; sessionId: string | null; guardWithdrawal?: () => Promise<void>; note: unknown; transactionId?: unknown;
    }): Promise<{ ok: true }> {
        if (!UUID_RE.test(input.cashoutId)) throw new PublicError('Versement introuvable.', 'CASHOUT_NOT_FOUND', 404);
        const note = typeof input.note === 'string' ? input.note.trim() : '';
        if (note.length < 10 || note.length > 500) throw new PublicError('Indiquez ce que vous avez vérifié (de 10 à 500 caractères).', 'REASON_REQUIRED', 400);
        const given = typeof input.transactionId === 'string' && input.transactionId.trim() !== '' ? input.transactionId.trim() : null;
        if (given && !UUID_RE.test(given)) throw new PublicError('Indiquez l’identifiant complet de la transaction SamirPay.', 'TRANSACTION_REQUIRED', 400);
        const { data: row, error: readErr } = await getServiceRoleClient().from('cashouts').select('kind, status, attempt_count').eq('id', input.cashoutId).maybeSingle();
        if (readErr) throw new Error(`Lecture du versement ${input.cashoutId} impossible : ${readErr.message}`);
        if (row?.kind === 'WITHDRAWAL') await input.guardWithdrawal?.();
        let transactionId: string | null = null;
        let providerStatus: string | null = null;
        if (row?.status === 'CONFIRME') {
            const known = await readKnown(input.cashoutId, given);
            const pending = known.seen.find((t) => known.statuses.get(t.toLowerCase()) === 'PENDING');
            transactionId = known.paid[0] ?? pending ?? known.seen[0] ?? null;
            providerStatus = transactionId ? known.statuses.get(transactionId.toLowerCase()) ?? null : null;
        }
        const { data, error } = await getServiceRoleClient().rpc('cashout_alert_clear', {
            p: { cashout_id: input.cashoutId, actor_id: input.actorId, session_id: input.sessionId, note,
                seen_attempt: row?.attempt_count ?? null, transaction_id: transactionId, provider_status: providerStatus },
        });
        if (error || !data) throw new Error(`Alerte du versement ${input.cashoutId} non close : ${error?.message ?? 'réponse vide'}`);
        const out = data as { ok?: boolean; code?: string; message?: string };
        if (out.ok === true) return { ok: true };
        throw refusalOf('cashout_alert_clear', out, ALERT_REFUSALS);
    }

    /**
     * Lot P1-bis (I-1) — « Remettre à payer » : un versement marqué versé, qu'aucune transaction réussie ne prouve chez SamirPay,
     * redevient à envoyer, puis part une fois. Toutes ses transactions connues sont relues juste avant. La route a vérifié la session,
     * le rôle SUPERADMIN et la saisie récente du mot de passe ; la RPC cashout_admin_repay les revérifie, contrôle sous verrou que
     * rien n'a changé depuis la relecture, défait les effets du « versé » et écrit l'audit CASHOUT_REPAID dans la même transaction.
     */
    static async adminRepay(input: { cashoutId: string; actorId: string; sessionId: string; reason: unknown; reference: unknown }): Promise<{ ok: boolean; status: CashoutStatus }> {
        if (!UUID_RE.test(input.cashoutId)) throw new PublicError('Versement introuvable.', 'CASHOUT_NOT_FOUND', 404);
        const { data: row, error } = await getServiceRoleClient().from('cashouts').select('status, samirpay_transaction_id, attempt_count').eq('id', input.cashoutId).maybeSingle();
        if (error) throw new Error(`Lecture du versement ${input.cashoutId} impossible : ${error.message}`);
        if (!row) throw new PublicError('Versement introuvable.', 'CASHOUT_NOT_FOUND', 404);
        const known = row.status === 'CONFIRME' ? await readKnown(input.cashoutId) : { seen: [], paid: [], statuses: new Map<string, string>() };
        const statuses = Array.from(known.statuses.values());
        const providerStatus = ['SUCCESS', 'PENDING'].find((s) => statuses.includes(s)) ?? statuses[0] ?? null;
        const { data, error: rpcErr } = await getServiceRoleClient().rpc('cashout_admin_repay', {
            p: { cashout_id: input.cashoutId, actor_id: input.actorId, session_id: input.sessionId, reason: input.reason, reference: input.reference,
                provider_status: providerStatus, seen_attempt: row.attempt_count, seen_transaction_id: row.samirpay_transaction_id, seen_transactions: known.seen },
        });
        if (rpcErr || !data) throw new Error(`Remise à payer du versement ${input.cashoutId} impossible : ${rpcErr?.message ?? 'réponse vide'}`);
        const out = data as { ok?: boolean; code?: string; message?: string };
        if (out.ok !== true) throw refusalOf('cashout_admin_repay', out, REPAY_REFUSALS);
        return CashoutService.sendDecided(input.cashoutId);
    }

    /**
     * Confirmation des envois ENVOYE, et des INCERTAIN qui ont un identifiant (lot P1-bis, M-3), par l'endpoint de statut (réconciliation). Lot P1 : issue et effets écrits ensemble
     * (settle) ; une ligne en erreur reste ENVOYE et sera relue ; la ligne relue la plus anciennement passe d'abord
     * (updated_at), pour qu'une ligne en erreur ne prive jamais les autres. `mayStart` : temps restant du passage. `stale` :
     * issues d'un envoi remplacé pendant la lecture (« Renvoyer » d'un administrateur) : rien n'est écrit, ce n'est pas un échec.
     * Un INCERTAIN dit « échoué » n'est pas soldé : la réponse est gardée sur la ligne, un administrateur décide (B-1).
     */
    static async confirmSent(limit = 50, opts: { readTimeoutMs?: number; mayStart?: () => boolean } = {}): Promise<{ checked: number; confirmed: number; failed: number; stale: number }> {
        const out = { checked: 0, confirmed: 0, failed: 0, stale: 0 };
        for (const row of await toConfirm(limit, Date.now())) {
            if (opts.mayStart && !opts.mayStart()) break;
            out.checked++;
            const transactionId = row.samirpay_transaction_id!;
            const attempt = { transaction_id: transactionId };
            /** Ligne relue sans issue écrite : un ENVOYE repasse en fin de file, un INCERTAIN garde sa date. */
            const reread = (fields: Record<string, unknown> = {}) => (row.status === 'INCERTAIN'
                ? (Object.keys(fields).length > 0 ? patch(row.id, fields, { from: 'INCERTAIN', keepDate: true }) : Promise.resolve(true))
                : patch(row.id, fields, { from: 'ENVOYE' }));
            let paid = false;
            try {
                const s = await samirPayClient.checkTransactionStatus(transactionId, { timeoutMs: opts.readTimeoutMs });
                if (s.status === 'SUCCESS') {
                    paid = true;
                    if ((await settle(row, attempt, 'CONFIRME', transactionId, { provider_status: s.status })).state === 'written') {
                        out.confirmed++;
                    } else {
                        // Dite échouée quand un administrateur l'a renvoyée, réussie maintenant : l'argent est parti deux fois
                        out.stale++;
                        await reportSecondTransaction(row, { transaction_id: transactionId, provider_status: s.status });
                    }
                } else if (s.status === 'FAILED' || s.status === 'CANCELLED') {
                    const settled = await settle(row, attempt, 'ECHOUE', `statut SamirPay ${s.status}`, { provider_status: s.status, last_error: `statut SamirPay ${s.status}` });
                    if (settled.state === 'written') await alert({ ...row, status: 'ECHOUE' }, 'REJECTED', `envoi ${s.status} chez SamirPay`);
                    else if (settled.state === 'stale') out.stale++;
                } else {
                    // Un incertain que SamirPay disait échoué, de nouveau en cours : la ligne ne dit plus « échoué »
                    await reread(row.status === 'INCERTAIN' && row.provider_status && row.provider_status !== s.status ? { provider_status: s.status } : {});
                }
            } catch (err) {
                out.failed++;
                console.error(`[cashout] envoi ${row.idempotency_key} non soldé, relu au prochain passage :`, err instanceof Error ? err.message : String(err));
                try {
                    // Versé, issue non écrite : gardé sur la ligne, pour que personne ne dise « retardé » au bénéficiaire (M-2)
                    await reread(paid ? { provider_status: 'SUCCESS' } : {});
                } catch (patchErr) {
                    console.error(`[cashout] ordre de relecture de l'envoi ${row.idempotency_key} non mis à jour :`, patchErr instanceof Error ? patchErr.message : String(patchErr));
                }
            }
        }
        return out;
    }

    /**
     * Lot P1 (D2) — versements dont l'issue est connue mais pas les effets (laissés à moitié faits avant ce lot, ou refus dont
     * l'écriture a échoué) : repris en base, sans double effet et sans appel à SamirPay.
     */
    static async resumeEffects(limit = 50): Promise<{ resumed: number; failed: number }> {
        const { data, error } = await rpcWithRetry<{ resumed: number; failed: number }>('cashouts_effects_resume', { p_limit: limit });
        if (error || !data) throw new Error(`Reprise des versements sans suite impossible : ${error?.message ?? 'réponse vide'}`);
        if (data.failed > 0) console.error(`[cashout] ${data.failed} versement(s) dont les effets ne s'appliquent pas : voir last_error de la ligne`);
        return data;
    }
}

import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { logAdminList } from '@/lib/admin/consultation-log';
import { apiFailure, PublicError } from '@/lib/api/public-error';
import { UNCONFIRMED_PAYMENT_WINDOW_HOURS } from '@/lib/finance/admin-summary';
import { isSimulationRun } from '@/lib/integrations/simulation';
import { cashoutBlockLabel, SECOND_TRANSACTION_BLOCK } from '@/lib/payments/cashout.service';
import { maskPhone } from '@/lib/payments/payer-phone';
import { REVIEWABLE_STATUSES } from '@/lib/payments/payment-watch';
import { getServiceRoleClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

const MAX_ITEMS = 100;
/**
 * Lot 9 quater (C4) : durée de signalement d'un paiement échoué sans identifiant SamirPay. Finition 3a : constante unique
 * (lib/finance/admin-summary.ts), partagée avec le bloc « Argent qui attend » de l'accueil (même liste, même compte).
 */
const UNCONFIRMED_WINDOW_HOURS = UNCONFIRMED_PAYMENT_WINDOW_HOURS;

type ResumeState = 'ECHOUE' | 'INCERTAIN' | 'BLOQUE' | 'EN_ATTENTE' | 'ENVOYE_NON_CONFIRME';

/** Ligne de public.cashouts_to_resume() (X1). */
interface ResumeLine {
    id: string;
    kind: string;
    state: ResumeState;
    since: string;
    has_provider_id: boolean;
    simulated: boolean;
}

/** Ligne de public.cashouts_to_check() (lot P1-bis, M-2) : versement visé par un avis aux administrateurs. */
interface CheckLine {
    id: string;
    kind: string;
    status: string;
    reason: 'SECOND_TRANSACTION' | 'OUTCOME_CONFLICT' | 'REFUSAL_TO_APPLY' | 'EFFECTS_MISSING';
    cause: 'CONTRARY' | 'NO_ANSWER' | null;
    since: string;
    simulated: boolean;
}

interface CashoutLine {
    id: string;
    kind: string;
    amount: number | string;
    blocked_reason: string | null;
    send_started_at: string | null;
    ticket_id: string | null;
    payment_id: string | null;
    phone_number: string | null;
    first_name: string | null;
    last_name: string | null;
    provider_status: string | null;
    not_sent_at: string | null;
    not_sent_reference: string | null;
}

/** Libellés en français : ni le code du type, ni celui de l'état, ni celui du motif ne quittent le serveur. */
const KIND_LABELS: Readonly<Record<string, string>> = {
    REFUND: 'Remboursement d’un paiement',
    EVENT_CANCELLATION_REFUND: 'Remboursement d’une annulation',
    TICKET_REFUND: 'Remboursement d’un billet',
    WITHDRAWAL: 'Retrait',
};
const STATE_LABELS: Readonly<Record<ResumeState, string>> = {
    ECHOUE: 'Refusé par l’opérateur',
    INCERTAIN: 'Issue incertaine',
    BLOQUE: 'Bloqué',
    EN_ATTENTE: 'En attente depuis plus de 30 min',
    ENVOYE_NON_CONFIRME: 'Envoyé, non confirmé',
};
/** Lot 9 ter (0.3) : libellé d'un versement constaté non versé, tant qu'aucun nouvel envoi n'a suivi le constat. */
const NOT_SENT_STATE_LABEL = 'Non versé (constaté avec le support SamirPay)';
/** Lot « Droits admin — A » (Q2) : un administrateur voit le retrait bloqué, il n'en décide pas. */
const WITHDRAWAL_ADVICE = 'Retrait d’un partenaire : seul un super-administrateur peut en décider.';
const UNKNOWN_BLOCK_LABEL = 'blocage à vérifier';
/** Lot P1-bis (I-1) : versement marqué versé, contredit ou jamais prouvé : le bénéficiaire n'a peut-être rien reçu. */
const PAID_ADVICE = '« Marquer vérifié » relit SamirPay et n’accepte que « réussi ». Sinon, un super-administrateur le remet à payer.';

/** Lot P1-bis (M-2) : ce que l'avis demande de vérifier. `clearable` : une personne le dit vérifié ; sinon la tâche s'en charge. */
function checkOf(check: CheckLine, row: CashoutLine): { label: string; advice: string; clearable: boolean } {
    const blocked = row.blocked_reason === SECOND_TRANSACTION_BLOCK;
    switch (check.reason) {
        case 'SECOND_TRANSACTION':
            // I-2 : tant que l'envoi suivant n'a pas son issue, l'alerte retient l'argent : elle ne se ferme pas à la main
            if (!blocked && (check.status === 'ENVOYE' || check.status === 'INCERTAIN' || (check.status === 'A_ENVOYER' && row.send_started_at !== null))) {
                return { label: 'Seconde transaction reçue', clearable: false, advice: 'SamirPay a annoncé une seconde transaction pendant qu’un autre envoi est en cours : l’argent est peut-être parti deux fois. Attendez l’issue de cet envoi : rien ne sera rendu ni renvoyé sans votre décision.' };
            }
            return blocked
                ? { label: 'Seconde transaction reçue', clearable: false, advice: 'SamirPay a annoncé une seconde transaction pour ce versement : il ne partira pas tout seul. Comparez l’identifiant et la référence de cette transaction avec ceux du versement. « Renvoyer » relit SamirPay d’abord : si l’argent est arrivé, le versement est confirmé sans repartir.' }
                : { label: 'Seconde transaction reçue', clearable: true, advice: 'SamirPay a annoncé une seconde transaction : l’argent est peut-être parti deux fois. Comparez l’identifiant et la référence de cette transaction (journal d’audit) avec ceux du versement, puis marquez la ligne vérifiée.' };
        case 'OUTCOME_CONFLICT':
            if (check.status === 'CONFIRME') {
                return check.cause === 'NO_ANSWER'
                    ? { label: 'Envoi resté sans réponse', clearable: true, advice: `Ce versement a été marqué versé pendant un envoi auquel SamirPay n’a pas répondu. Cherchez-le dans le tableau de bord SamirPay. ${PAID_ADVICE}` }
                    : { label: 'Issue contraire chez SamirPay', clearable: true, advice: `Ce versement est marqué versé, mais SamirPay dit qu’il a échoué : le bénéficiaire n’a peut-être rien reçu. ${PAID_ADVICE}` };
            }
            if (check.cause === 'CONTRARY' && check.status === 'ECHOUE') {
                return check.kind === 'WITHDRAWAL'
                    ? { label: 'Issue contraire chez SamirPay', clearable: true, advice: 'SamirPay dit que ce retrait a été versé, alors que son montant a déjà été rendu au solde : le partenaire l’a peut-être deux fois. Régularisez avec lui, puis marquez la ligne vérifiée.' }
                    : { label: 'Issue contraire chez SamirPay', clearable: true, advice: 'SamirPay dit maintenant que ce versement a réussi. « Renvoyer » relit SamirPay d’abord : s’il est bien réussi, il est confirmé sans repartir.' };
            }
            return check.cause === 'NO_ANSWER'
                ? { label: 'Envoi resté sans réponse', clearable: true, advice: 'Ce versement a été décidé à la main pendant qu’un envoi était en cours, et SamirPay n’a pas répondu à cet envoi : l’argent est peut-être parti. Cherchez-le dans le tableau de bord SamirPay, puis marquez la ligne vérifiée.' }
                : { label: 'Issue contraire chez SamirPay', clearable: true, advice: 'SamirPay dit le contraire de ce qui est écrit ici. Rien n’a été changé : vérifiez le versement dans le tableau de bord SamirPay, puis marquez la ligne vérifiée.' };
        case 'REFUSAL_TO_APPLY':
            return { label: 'Refus à enregistrer', clearable: false, advice: 'SamirPay a refusé ce versement, mais le refus n’a pas pu être enregistré. Un nouvel essai se fait toutes les 5 minutes : ne renvoyez rien, et prévenez l’équipe technique si la ligne reste.' };
        case 'EFFECTS_MISSING':
            return { label: 'Issue à enregistrer', clearable: false, advice: 'SamirPay a donné l’issue de ce versement, mais elle n’a pas pu être enregistrée jusqu’au bout. Un nouvel essai se fait toutes les 5 minutes : ne renvoyez rien, et prévenez l’équipe technique si la ligne reste.' };
    }
}

/** Alerte ouverte sur un versement qu'on peut encore renvoyer : dite dans la boîte de « Renvoyer ». */
const RESEND_WARNING = 'Attention : l’argent de ce versement est peut-être déjà parti une fois. Ne le renvoyez qu’après l’avoir vérifié dans le tableau de bord SamirPay.';

/** Lot P1-bis (B-1) : versement incertain pour lequel SamirPay a répondu « échoué », « annulé » ou un refus : une personne décide. */
const FAILED_AT_PROVIDER = new Set(['FAILED', 'CANCELLED', 'REJECTED', 'UNAUTHORIZED']);
const UNCERTAIN_FAILED_LABEL = 'SamirPay dit « échoué »';

function uncertainButFailed(line: ResumeLine, row: CashoutLine): boolean {
    return line.state === 'INCERTAIN' && row.provider_status !== null && FAILED_AT_PROVIDER.has(row.provider_status);
}

/** Motifs sans destination : rien ne peut repartir, seul « Marquer versé » reste (B3). */
const NO_DESTINATION = new Set(['OPERATOR_UNKNOWN', 'PHONE_UNKNOWN']);

function rowsOf<T>(what: string, res: { data: unknown; error: { message: string } | null }): T[] {
    if (res.error) throw new Error(`${what} : ${res.error.message}`);
    return (res.data ?? []) as T[];
}

function present(values: Array<string | null>): string[] {
    return Array.from(new Set(values.filter((v): v is string => v !== null)));
}

/**
 * Titre de l'événement de chaque ligne. Le rattachement suit event_cancel : le billet du cashout, sinon
 * payments.event_id, sinon les billets du paiement. Sans aucun des trois (retrait, paiement ancien sans billet) : pas de titre.
 */
async function eventTitles(rows: CashoutLine[]): Promise<Map<string, string>> {
    const supabase = getServiceRoleClient();
    const ticketIds = present(rows.map((r) => r.ticket_id));
    const paymentIds = present(rows.map((r) => r.payment_id));

    const eventOfTicket = new Map<string, string>();
    if (ticketIds.length > 0) {
        const tickets = rowsOf<{ id: string; event_id: string }>('billets',
            await supabase.from('tickets').select('id, event_id').in('id', ticketIds));
        for (const t of tickets) eventOfTicket.set(t.id, t.event_id);
    }

    const eventOfPayment = new Map<string, string>();
    if (paymentIds.length > 0) {
        const payments = rowsOf<{ id: string; event_id: string | null }>('paiements',
            await supabase.from('payments').select('id, event_id').in('id', paymentIds));
        for (const p of payments) if (p.event_id) eventOfPayment.set(p.id, p.event_id);
        const withoutEvent = paymentIds.filter((id) => !eventOfPayment.has(id));
        if (withoutEvent.length > 0) {
            const linked = rowsOf<{ payment_id: string; event_id: string }>('billets des paiements',
                await supabase.from('tickets').select('payment_id, event_id').in('payment_id', withoutEvent));
            for (const t of linked) eventOfPayment.set(t.payment_id, t.event_id);
        }
    }

    const eventOf = (r: CashoutLine): string | null =>
        (r.ticket_id ? eventOfTicket.get(r.ticket_id) : undefined) ?? (r.payment_id ? eventOfPayment.get(r.payment_id) : undefined) ?? null;
    const eventIds = present(rows.map(eventOf));
    const titles = new Map<string, string>();
    if (eventIds.length > 0) {
        const events = rowsOf<{ id: string; title: string }>('événements',
            await supabase.from('events').select('id, title').in('id', eventIds));
        for (const e of events) titles.set(e.id, e.title);
    }

    const out = new Map<string, string>();
    for (const r of rows) {
        const eventId = eventOf(r);
        const title = eventId ? titles.get(eventId) : undefined;
        if (title) out.set(r.id, title);
    }
    return out;
}

function blockLabel(line: ResumeLine, row: CashoutLine): string | null {
    if (line.state !== 'BLOQUE') return null;
    const label = cashoutBlockLabel(row.blocked_reason);
    if (label) return label;
    console.warn(`[API /api/admin/refunds] motif de blocage sans libellé sur le cashout ${row.id}`);
    return UNKNOWN_BLOCK_LABEL;
}

/** Bénéficiaire montré : prénom et initiale du nom, numéro masqué ; jamais le numéro complet. */
function beneficiary(row: CashoutLine): string | null {
    const first = row.first_name?.trim();
    const last = row.last_name?.trim();
    const name = first ? `${first}${last ? ` ${last.charAt(0).toUpperCase()}.` : ''}` : null;
    const phone = row.phone_number ? maskPhone(row.phone_number) : null;
    return [name, phone].filter((x): x is string => Boolean(x)).join(' · ') || null;
}

/**
 * Lot 9 ter (0.3, contrat A.2.3) : versement ECHOUE par « Constater non versé », sans nouvel envoi depuis le constat
 * (aucune réservation postérieure). Après « Renvoyer », un nouvel échec garde « Refusé par l’opérateur ».
 */
function constatedNotSent(line: ResumeLine, row: CashoutLine): boolean {
    if (line.state !== 'ECHOUE' || row.not_sent_at === null) return false;
    return row.send_started_at === null || Date.parse(row.send_started_at) <= Date.parse(row.not_sent_at);
}

/**
 * B3 : « Renvoyer » seulement si rien n'est parti. NOW : remboursement refusé (400, aucun débit conservé), blocage
 * levable (solde, limites du compte, nom complété), à envoyer jamais réservé ; AFTER_CHECK : incertain ou envoyé avec
 * identifiant SamirPay, renvoyé seulement si le statut SamirPay dit FAILED ou CANCELLED ; false sinon (B2). Lot P1-bis (B-1) :
 * AFTER_CHECK aussi pour les autres dès qu'une transaction est connue (`known`) : elle est relue avant tout renvoi.
 */
function canResend(line: ResumeLine, row: CashoutLine, known: boolean): 'NOW' | 'AFTER_CHECK' | false {
    const free = known ? 'AFTER_CHECK' : 'NOW';
    switch (line.state) {
        case 'ECHOUE':
            return free;
        case 'BLOQUE':
            return row.blocked_reason && !NO_DESTINATION.has(row.blocked_reason) && cashoutBlockLabel(row.blocked_reason) !== null && row.blocked_reason !== 'SIMULATED' ? free : false;
        case 'EN_ATTENTE':
            return row.send_started_at ? false : free;
        case 'INCERTAIN':
        case 'ENVOYE_NON_CONFIRME':
            return line.has_provider_id ? 'AFTER_CHECK' : false;
    }
}

function advice(line: ResumeLine, row: CashoutLine): string {
    if (constatedNotSent(line, row)) {
        return `Le support SamirPay a confirmé que ce versement n’est pas parti (référence ${row.not_sent_reference ?? ''}) : vous pouvez le renvoyer.`;
    }
    switch (line.state) {
        case 'ECHOUE':
            return 'Refusé par l’opérateur sans débit : vous pouvez le renvoyer.';
        case 'BLOQUE':
            if (row.blocked_reason && NO_DESTINATION.has(row.blocked_reason)) return 'Aucune destination connue : si le versement a été réglé autrement, marquez-le versé avec sa référence.';
            if (row.blocked_reason === 'NAME_UNKNOWN') return 'Complétez le prénom et le nom du bénéficiaire, puis renvoyez le versement.';
            return 'Rien n’est parti : renvoyez-le une fois la cause levée.';
        case 'EN_ATTENTE':
            return 'Rien n’est parti : il repart seul dès que le solde SamirPay est lisible, ou renvoyez-le.';
        case 'INCERTAIN':
        case 'ENVOYE_NON_CONFIRME':
            if (uncertainButFailed(line, row)) {
                return line.has_provider_id
                    ? 'SamirPay dit que ce versement a échoué, mais cette réponse peut encore changer : rien n’a été rendu ni renvoyé. « Renvoyer » relit SamirPay juste avant et ne paie qu’une fois.'
                    : 'SamirPay a refusé cet envoi après l’avoir laissé sans réponse : rien n’a été rendu ni renvoyé. Un super-administrateur peut le constater non versé avec le support SamirPay.';
            }
            return line.has_provider_id
                ? 'Le statut SamirPay est relu avant tout renvoi : renvoyé seulement s’il a échoué.'
                : 'Vérifiez auprès du support SamirPay. Si le versement est parti, marquez-le versé avec sa référence.';
    }
}

/**
 * Lot P1 — paiements où mènent les avis ADMIN_PAYMENT_TO_REVIEW (D3 : encaissé, achat non confirmable) et ADMIN_PAYMENTS_STUCK
 * (D1 : 3 échecs de vérification de suite), tant qu'ils ne sont ni confirmés ni remboursés. Lot P1-bis (point 10) : le
 * super-administrateur clôt un paiement « à vérifier » (`can_close_review`, POST /api/admin/payments/[id]/review).
 */
async function paymentsToCheck(superadmin: boolean) {
    const rows = rowsOf<{ payment_id: string; review_at: string | null; last_failure_at: string | null; payments: { amount: number | string; external_order_id: string | null; payer_phone: string | null } }>(
        'paiements à vérifier',
        await getServiceRoleClient().from('payment_watch')
            .select('payment_id, review_at, last_failure_at, payments!inner(amount, external_order_id, payer_phone, status)')
            .or('review_at.not.is.null,failures.gte.3').in('payments.status', [...REVIEWABLE_STATUSES])
            .order('created_at', { ascending: true }).limit(MAX_ITEMS));
    return rows.map((r) => {
        const reference = r.payments.external_order_id ?? r.payment_id;
        return {
            id: r.payment_id,
            kind: r.review_at ? 'PAYMENT_TO_REVIEW' : 'PAYMENT_STUCK',
            kind_label: r.review_at ? 'Paiement reçu, achat non livré' : 'Paiement non vérifié',
            state: 'A_VERIFIER',
            state_label: r.review_at ? 'À vérifier' : '3 essais ou plus en échec',
            since: r.review_at ?? r.last_failure_at,
            amount: Number(r.payments.amount),
            beneficiary: r.payments.payer_phone ? maskPhone(r.payments.payer_phone) : null,
            event_title: null,
            block_label: null,
            can_resend: false,
            can_mark_paid: false,
            can_mark_not_sent: false,
            ...(r.review_at && superadmin ? { can_close_review: true } : {}),
            advice: r.review_at
                ? `Le client a payé (référence ${reference}), mais son achat n’a pas pu être confirmé. Rien n’a été livré et rien ne partira tout seul : `
                    + (superadmin ? 'vérifiez l’achat, puis livrez-le ou remboursez ce qui a été reçu.' : 'contactez le client ; un super-administrateur décide de livrer l’achat ou de le rembourser.')
                : `La vérification du paiement ${reference} échoue à chaque essai. Regardez son état dans le tableau de bord SamirPay ; les essais continuent, au plus toutes les 30 minutes.`,
        };
    });
}

/**
 * GET /api/admin/refunds?state=to_retry — « Versements à reprendre » (lot 9 bis, B1, X1, contrat 4.1), permission
 * refunds.manage. Lit public.cashouts_to_resume() (tous types, retraits compris) filtrée par le mode du serveur, du plus
 * ancien au plus récent, 100 lignes au plus ; `total` compte toutes les lignes. Le numéro est masqué, last_error et les
 * codes restent en base. Les décisions passent par POST /api/admin/cashouts/[id]/resend et …/mark-paid (B4).
 * Lot 9 ter (0.3, contrat A.2.3) : `can_mark_not_sent` (INCERTAIN sans identifiant SamirPay, lecteur SUPERADMIN) ouvre
 * POST /api/admin/cashouts/[id]/not-sent ; un versement constaté non versé est libellé « Non versé (constaté avec le
 * support SamirPay) » avec la référence du support dans le conseil, jusqu'au nouvel envoi décidé par « Renvoyer ».
 * Lot « Droits admin — A » (Q2, C3) : sur un retrait, les décisions (`can_resend`, `can_mark_paid`, `can_mark_not_sent`) ne sont
 * proposées qu'au SUPERADMIN ; l'administrateur voit la ligne et le conseil dit qui décide.
 * Lot P1-bis (M-2) : chaque avis mène à une ligne. S'y ajoutent les versements de public.cashouts_to_check() (seconde
 * transaction, issue contraire, refus ou effets à enregistrer), une seule ligne par versement. Champs présents seulement quand
 * ils servent : `can_clear_alert` (« Marquer vérifié », POST …/clear-alert), `resend_warning` (« Renvoyer » un versement
 * peut-être déjà parti), `can_close_review` (paiement à vérifier, SUPERADMIN), `can_repay` (« Remettre à payer » un versement marqué
 * versé à tort, POST …/repay, SUPERADMIN), `transaction_field` (« Marquer vérifié » accepte l'identifiant de la transaction qui a
 * payé : OPTIONAL, ou REQUIRED si la base n'en connaît aucune).
 */
export async function GET(request: NextRequest) {
    const auth = await verifyAdminAuth(request, { requiredPermission: 'refunds.manage' });
    if (!auth.authorized || !auth.user) {
        return auth.errorResponse ?? NextResponse.json({ error: 'Accès réservé aux administrateurs.' }, { status: 403 });
    }

    try {
        if (request.nextUrl.searchParams.get('state') !== 'to_retry') {
            throw new PublicError('Liste de versements inconnue.', 'INVALID_STATE', 400);
        }
        const supabase = getServiceRoleClient();
        const listed = await supabase.rpc('cashouts_to_resume', {}, { count: 'exact' })
            .eq('simulated', isSimulationRun())
            .order('since', { ascending: true })
            .order('id', { ascending: true })
            .limit(MAX_ITEMS);
        const lines = rowsOf<ResumeLine>('versements à reprendre', listed);
        if (listed.count === null) throw new Error('versements à reprendre : total absent de la réponse');

        // Lot P1-bis (M-2) : versements visés par un avis ; ceux que la liste ci-dessus contient déjà gardent leur ligne
        const checks = rowsOf<CheckLine>('versements visés par un avis', await supabase.rpc('cashouts_to_check')
            .eq('simulated', isSimulationRun()).order('since', { ascending: true }).order('id', { ascending: true }).limit(MAX_ITEMS));
        const checkById = new Map(checks.map((c) => [c.id, c]));
        const alreadyListed = new Set(checks.length === 0 ? [] : rowsOf<{ id: string }>('versements déjà listés',
            await supabase.rpc('cashouts_to_resume').in('id', checks.map((c) => c.id))).map((r) => r.id));
        const checkOnly = checks.filter((c) => !alreadyListed.has(c.id));

        const ids = [...lines, ...checkOnly].map((l) => l.id);
        const rows = ids.length === 0 ? [] : rowsOf<CashoutLine>('cashouts', await supabase.from('cashouts')
            .select('id, kind, amount, blocked_reason, send_started_at, ticket_id, payment_id, phone_number, first_name, last_name, provider_status, not_sent_at, not_sent_reference')
            .in('id', ids));
        const byId = new Map(rows.map((r) => [r.id, r]));
        const titles = await eventTitles(rows);
        // Lot 9 ter (0.3) : « Constater non versé » réservé au SUPERADMIN ; le serveur décide, l'écran affiche.
        const superadmin = auth.user.roles.includes('SUPERADMIN');
        // Lot P1-bis (R-1) : une transaction gardée dans les alertes du versement vaut identifiant connu
        const knownTransaction = new Set(ids.length === 0 ? [] : rowsOf<{ cashout_id: string }>('transactions des alertes',
            await supabase.from('cashout_alerts').select('cashout_id').in('cashout_id', ids).not('transaction_id', 'is', null)).map((a) => a.cashout_id));
        // Lot P1-bis (B-1) : versements dont une transaction, même d'un envoi remplacé, sera relue avant toute décision
        const readable = new Set(ids.length === 0 ? [] : rowsOf<{ cashout_id: string }>('transactions connues',
            await supabase.rpc('cashouts_known_transactions', { p_ids: ids }).select('cashout_id').limit(1000)).map((t) => t.cashout_id));

        const items = lines.flatMap((line) => {
            const row = byId.get(line.id);
            if (!row) {
                console.warn(`[API /api/admin/refunds] cashout ${line.id} disparu entre deux lectures`);
                return [];
            }
            const decidable = line.kind !== 'WITHDRAWAL' || superadmin;
            const check = checkById.get(line.id);
            const alert = check ? checkOf(check, row) : null;
            const resend = decidable ? canResend(line, row, readable.has(line.id)) : false;
            return [{
                id: line.id,
                kind: line.kind,
                kind_label: KIND_LABELS[line.kind] ?? 'Versement',
                state: line.state,
                state_label: constatedNotSent(line, row) ? NOT_SENT_STATE_LABEL : STATE_LABELS[line.state],
                since: line.since,
                amount: Number(row.amount),
                beneficiary: beneficiary(row),
                event_title: titles.get(row.id) ?? null,
                block_label: blockLabel(line, row) ?? alert?.label ?? (uncertainButFailed(line, row) ? UNCERTAIN_FAILED_LABEL : null),
                can_resend: resend,
                can_mark_paid: decidable,
                can_mark_not_sent: line.state === 'INCERTAIN' && !line.has_provider_id && !knownTransaction.has(line.id) && superadmin,
                ...(alert?.clearable && decidable ? { can_clear_alert: true } : {}),
                ...(resend !== false && (check?.reason === 'SECOND_TRANSACTION' || check?.reason === 'OUTCOME_CONFLICT') ? { resend_warning: RESEND_WARNING } : {}),
                advice: decidable ? alert?.advice ?? advice(line, row) : WITHDRAWAL_ADVICE,
            }];
        });
        const checkItems = checkOnly.flatMap((check) => {
            const row = byId.get(check.id);
            if (!row) {
                console.warn(`[API /api/admin/refunds] cashout ${check.id} disparu entre deux lectures`);
                return [];
            }
            const decidable = check.kind !== 'WITHDRAWAL' || superadmin;
            const alert = checkOf(check, row);
            const markedPaid = check.status === 'CONFIRME' && alert.clearable;
            return [{
                id: check.id,
                kind: check.kind,
                kind_label: KIND_LABELS[check.kind] ?? 'Versement',
                state: 'A_VERIFIER',
                state_label: alert.label,
                since: check.since,
                amount: Number(row.amount),
                beneficiary: beneficiary(row),
                event_title: titles.get(row.id) ?? null,
                block_label: null,
                can_resend: false as const,
                can_mark_paid: false,
                can_mark_not_sent: false,
                ...(alert.clearable && decidable ? { can_clear_alert: true } : {}),
                ...(markedPaid && decidable ? { transaction_field: readable.has(check.id) ? 'OPTIONAL' : 'REQUIRED' } : {}),
                ...(markedPaid && superadmin ? { can_repay: true } : {}),
                advice: decidable ? alert.advice : WITHDRAWAL_ADVICE,
            }];
        });

        // Lot 9 quater (C4 : AUD-29) : un paiement passé FAILED sans identifiant SamirPay (initialisation deux fois hors
        // délai) n'est pas relu par la réconciliation : le statut de l'API v1.2 ne se lit que par l'identifiant SamirPay
        // (§4.3), aucune lecture par orderId. Il est signalé ici pendant 48 h, avec la consigne de vérification.
        const since = new Date(Date.now() - UNCONFIRMED_WINDOW_HOURS * 3_600_000).toISOString();
        const unconfirmed = rowsOf<{ id: string; amount: number | string; created_at: string; external_order_id: string | null; payer_phone: string | null }>(
            'paiements sans identifiant SamirPay',
            await supabase.from('payments')
                .select('id, amount, created_at, external_order_id, payer_phone')
                .eq('status', 'FAILED').is('external_transaction_id', null).gt('created_at', since)
                .order('created_at', { ascending: true }).limit(MAX_ITEMS));
        const unconfirmedItems = unconfirmed.map((p) => ({
            id: p.id,
            kind: 'PAYMENT_UNCONFIRMED',
            kind_label: 'Paiement sans identifiant SamirPay',
            state: 'A_VERIFIER',
            state_label: 'À vérifier chez SamirPay',
            since: p.created_at,
            amount: Number(p.amount),
            beneficiary: p.payer_phone ? maskPhone(p.payer_phone) : null,
            event_title: null,
            block_label: null,
            can_resend: false,
            can_mark_paid: false,
            can_mark_not_sent: false,
            advice: `Le paiement ${p.external_order_id ?? p.id} a échoué sans identifiant SamirPay : le client a peut-être été débité. `
                + 'Cherchez cette référence dans le tableau de bord SamirPay. S’il a été débité, remboursez-le depuis le tableau de bord SamirPay et notez la référence du remboursement ; sinon, rien à faire.',
        }));

        const watchedItems = await paymentsToCheck(superadmin);
        const watchedIds = new Set(watchedItems.map((w) => w.id));
        const extra = [...checkItems, ...watchedItems, ...unconfirmedItems.filter((u) => !watchedIds.has(u.id))];
        await logAdminList(auth.user, 'CASHOUTS_TO_RESUME', { results: listed.count + extra.length });
        return NextResponse.json({ items: [...items, ...extra], total: listed.count + extra.length });
    } catch (err) {
        return apiFailure('GET /api/admin/refunds', err, { message: 'Liste des versements à reprendre momentanément indisponible.', code: 'REFUNDS_UNAVAILABLE' });
    }
}

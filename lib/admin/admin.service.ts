import { getServiceRoleClient } from '@/lib/supabase/server';
import { DELETION_REFUSALS } from '@/lib/admin/account-deletion';
import { PublicError } from '@/lib/api/public-error';
import { invalidatePublicPlaces } from '@/lib/lieux/cache-lieux.server';
import { invalidatePartnerPage } from '@/lib/partner-page/invalidate.server';
import { revokeUserSessions } from '@/lib/auth/sessions';
import { isTechnicalAddress } from '@/lib/notifications/channels';
import { deletedAccountEmail } from '@/lib/auth/technical-email';
import { dispatchNotifications } from '@/lib/notifications/dispatcher';
import { toSenegaleseE164 } from '@/lib/validations/auth';

export interface FinancialReconciliationItem {
    paymentId: string;
    transactionReference: string;
    targetType: string;
    targetId: string;
    /** Total débité au client (prix facial + frais de service). */
    grossAmount: number;
    /** Prix facial (null pour un paiement antérieur au lot 3). */
    facialAmount: number | null;
    serviceFee: number;
    paymentMethod: string;
    aggregatorFee: number;
    /** Taux de frais de service recopié sur le paiement à sa création (null avant le lot 3). */
    platformFeeRate: number | null;
    platformGrossRevenue: number;
    /** Revenu net EV effectif : net − part annulée par les remboursements. */
    platformNetRevenue: number;
    refundedAmount: number;
    partnerPayout: number;
    /** Correctifs de la contre-vérification du lot 10a (T6) : commission d'Event Village sur une salle (0 hors salle), comprise dans le revenu brut. */
    hallCommission: number;
    referralCommissionN1: number;
    referralCommissionN2: number;
    totalReferralCommissions: number;
    discrepancy: number; // 0 if balanced
    status: string;
    createdAt: string;
}

export interface FinancialReconciliationSummary {
    period: string;
    totalTransactionsCount: number;
    totalGrossVolume: number;
    totalServiceFees: number;
    totalAggregatorFees: number;
    totalPlatformNetRevenue: number;
    totalPartnerPayouts: number;
    /** Correctifs de la contre-vérification du lot 10a (T6) : commissions d'Event Village sur les salles. */
    totalHallCommissions: number;
    totalReferralCommissions: number;
    totalWithdrawalsPaid: number;
    totalRefunds: number;
    platformNetBalance: number;
    discrepanciesCount: number;
}

interface ReconciliationPaymentRow {
    id: string;
    transaction_id: string;
    external_transaction_id: string | null;
    payment_target: string;
    operator: string | null;
    status: string;
    amount: number;
    facial_amount: number | null;
    service_fee: number;
    service_fee_rate: number | null;
    aggregator_fee: number;
    gross_event_village_revenue: number;
    net_event_village_revenue: number;
    refunded_net_revenue: number | null;
    refunded_amount: number | null;
    partner_payout_amount: number;
    order_id: string | null;
    hall_reservation_id: string | null;
    table_reservation_id: string | null;
    subscription_plan_id: string | null;
    event_id: string | null;
    created_at: string;
    metadata: Record<string, unknown> | null;
}

/** Statuts d'un paiement dont l'argent a été encaissé (avant ou après remboursement). */
const ENCASHED_STATUSES = ['SUCCESS', 'PARTIAL', 'REFUNDED', 'REFUND_PENDING'];
const PAGE_SIZE = 1000;
const ID_CHUNK = 200;

/**
 * Lit toutes les lignes d'une requête paginée (plafond max_rows de PostgREST) ; toute erreur de
 * lecture est remontée, jamais ignorée.
 */
async function fetchAllRows<T>(
    label: string,
    page: (from: number, to: number) => PromiseLike<{ data: unknown[] | null; error: { message: string } | null }>,
): Promise<T[]> {
    const rows: T[] = [];
    for (let from = 0; ; from += PAGE_SIZE) {
        const { data, error } = await page(from, from + PAGE_SIZE - 1);
        if (error) throw new Error(`Lecture impossible (${label}) : ${error.message}`);
        rows.push(...((data ?? []) as T[]));
        if (!data || data.length < PAGE_SIZE) return rows;
    }
}

export const BLACKLISTED_WORDS = [
    'arnaque',
    'escroc',
    'connard',
    'salope',
    'encule',
    'terroriste',
    'hack',
    'piratage',
    'fake',
    'voler',
    'putain',
    'merde',
];

/**
 * Termes à effacer du journal : distincts, de 2 caractères au moins, les plus longs d'abord (un nom contenu dans un autre ne le
 * coupe pas). Lot B3 : la base ne remplace plus que dans les chaînes, un nom contenu dans « true », « false » ou « null »
 * (« Fal ») n'abîme donc plus la ligne ; jusqu'à 3 caractères, elle ne remplace qu'un mot entier
 * (20270314000003_lb3_journal.sql). Un terme fait de quelques chiffres reste écarté, et signalé au journal du serveur : il
 * effacerait des dates et des montants. Chaque terme est rendu comme il est écrit dans une valeur JSON (guillemets échappés).
 */
export function journalTerms(raw: readonly unknown[]): string[] {
    const terms = [...new Set(raw.filter((t): t is string => typeof t === 'string').map((t) => t.trim()).filter((t) => t.length >= 2))];
    const unsafe = terms.filter((t) => /^[\d.\s-]{1,6}$/.test(t));
    if (unsafe.length > 0) console.warn(`[AdminService] ${unsafe.length} terme(s) trop courts pour être retirés du journal sans risque`);
    return terms.filter((t) => !unsafe.includes(t)).sort((a, b) => b.length - a.length).map((t) => JSON.stringify(t).slice(1, -1));
}

export class AdminService {
    /**
     * Rapprochement financier global (CDC §84, lot 3 contrat G).
     * Paiements plateforme uniquement (is_platform_payment = true) : les espèces et autres paiements
     * hors plateforme ne sont ni un encaissement ni un revenu Event Village (§76). Montants lus tels
     * qu'ils ont été persistés par le moteur financier unique à la création du paiement (jamais
     * recalculés avec des taux courants) ; revenu EV = net − part annulée par les remboursements.
     * Statut « ALL » : paiements encaissés (SUCCESS, PARTIAL, REFUNDED, REFUND_PENDING).
     * Contrôle d'écart par paiement : total = reversement partenaire + revenu brut EV, et
     * revenu brut EV = revenu net EV + frais d'agrégateur.
     * Correctifs de la contre-vérification du lot 10a (T6) : pour une salle, de plus, reversement = facial − commission
     * et revenu brut EV = frais de service + commission (net EV = service + commission − agrégateur).
     */
    static async getFinancialReconciliation(options?: {
        startDate?: string;
        endDate?: string;
        status?: string;
    }): Promise<{
        summary: FinancialReconciliationSummary;
        items: FinancialReconciliationItem[];
    }> {
        const supabase = getServiceRoleClient();
        const status = options?.status && options.status !== 'ALL' ? options.status : null;

        const payments = await fetchAllRows<ReconciliationPaymentRow>('rapprochement : paiements', (from, to) => {
            let q = supabase
                .from('payments')
                .select('id, transaction_id, external_transaction_id, payment_target, operator, status, amount, facial_amount, service_fee, service_fee_rate, aggregator_fee, gross_event_village_revenue, net_event_village_revenue, refunded_net_revenue, refunded_amount, partner_payout_amount, order_id, hall_reservation_id, table_reservation_id, subscription_plan_id, event_id, created_at, metadata')
                .eq('is_platform_payment', true);
            q = status ? q.eq('status', status) : q.in('status', ENCASHED_STATUSES);
            if (options?.startDate) q = q.gte('created_at', options.startDate);
            if (options?.endDate) q = q.lte('created_at', options.endDate);
            return q.order('created_at', { ascending: false }).order('id', { ascending: true }).range(from, to);
        });

        // Commissions de parrainage des paiements retenus (annulées exclues, régularisations négatives incluses)
        const commMap: Record<string, { n1: number; n2: number }> = {};
        const ids = payments.map((p) => p.id);
        for (let i = 0; i < ids.length; i += ID_CHUNK) {
            const chunk = ids.slice(i, i + ID_CHUNK);
            const rows = await fetchAllRows<{ payment_id: string; amount: number; generation: string }>('rapprochement : commissions', (from, to) => supabase
                .from('referral_commissions')
                .select('id, payment_id, amount, generation')
                .in('payment_id', chunk)
                .neq('status', 'CANCELLED')
                .order('id', { ascending: true })
                .range(from, to));
            for (const c of rows) {
                if (!commMap[c.payment_id]) commMap[c.payment_id] = { n1: 0, n2: 0 };
                if (c.generation === 'N1') commMap[c.payment_id].n1 += Number(c.amount);
                if (c.generation === 'N2') commMap[c.payment_id].n2 += Number(c.amount);
            }
        }

        // Retraits versés et remboursements versés par la plateforme, sur la même période
        const withdrawals = await fetchAllRows<{ net_amount: number }>('rapprochement : retraits', (from, to) => {
            let q = supabase.from('withdrawals').select('id, net_amount').eq('status', 'PAID');
            if (options?.startDate) q = q.gte('created_at', options.startDate);
            if (options?.endDate) q = q.lte('created_at', options.endDate);
            return q.order('id', { ascending: true }).range(from, to);
        });
        const refunds = await fetchAllRows<{ amount: number }>('rapprochement : remboursements', (from, to) => {
            let q = supabase.from('refunds').select('id, amount').eq('status', 'PROCESSED').eq('settlement', 'PLATEFORME');
            if (options?.startDate) q = q.gte('created_at', options.startDate);
            if (options?.endDate) q = q.lte('created_at', options.endDate);
            return q.order('id', { ascending: true }).range(from, to);
        });

        const cents = (n: number) => Math.round(n * 100);
        let totalGrossVolume = 0;
        let totalServiceFees = 0;
        let totalAggregatorFees = 0;
        let totalPlatformNetRevenue = 0;
        let totalPartnerPayouts = 0;
        let totalHallCommissions = 0;
        let totalReferralCommissions = 0;
        let discrepanciesCount = 0;

        const items: FinancialReconciliationItem[] = payments.map((p) => {
            const grossAmount = Number(p.amount);
            const serviceFee = Number(p.service_fee);
            const aggregatorFee = Number(p.aggregator_fee);
            const evGross = Number(p.gross_event_village_revenue);
            const evNet = Number(p.net_event_village_revenue);
            const platformNetRevenue = evNet - Number(p.refunded_net_revenue ?? 0);
            const partnerPayout = Number(p.partner_payout_amount);
            const n1 = commMap[p.id]?.n1 ?? 0;
            const n2 = commMap[p.id]?.n2 ?? 0;

            const hallCommission = p.payment_target === 'HALL_RESERVATION' ? Number(p.metadata?.commission_amount ?? 0) : 0;
            const hallGapCents = p.payment_target === 'HALL_RESERVATION' && p.facial_amount !== null
                ? Math.abs(cents(partnerPayout) - (cents(Number(p.facial_amount)) - cents(hallCommission))) + Math.abs(cents(evGross) - (cents(serviceFee) + cents(hallCommission)))
                : 0;
            const gapCents = Math.abs(cents(grossAmount) - cents(partnerPayout + evGross)) + Math.abs(cents(evGross) - cents(evNet + aggregatorFee)) + hallGapCents;
            if (gapCents > 0) discrepanciesCount += 1;

            totalGrossVolume += grossAmount;
            totalServiceFees += serviceFee;
            totalAggregatorFees += aggregatorFee;
            totalPlatformNetRevenue += platformNetRevenue;
            totalPartnerPayouts += partnerPayout;
            totalHallCommissions += hallCommission;
            totalReferralCommissions += n1 + n2;

            return {
                paymentId: p.id,
                transactionReference: p.external_transaction_id || p.transaction_id,
                targetType: p.payment_target,
                targetId: p.order_id || p.hall_reservation_id || p.table_reservation_id || p.subscription_plan_id || p.event_id || '',
                grossAmount,
                facialAmount: p.facial_amount === null ? null : Number(p.facial_amount),
                serviceFee,
                paymentMethod: p.operator || 'SAMIRPAY',
                aggregatorFee,
                platformFeeRate: p.service_fee_rate === null ? null : Number(p.service_fee_rate),
                platformGrossRevenue: evGross,
                platformNetRevenue,
                refundedAmount: Number(p.refunded_amount ?? 0),
                partnerPayout,
                hallCommission,
                referralCommissionN1: n1,
                referralCommissionN2: n2,
                totalReferralCommissions: n1 + n2,
                discrepancy: gapCents / 100,
                status: p.status,
                createdAt: p.created_at,
            };
        });

        const totalWithdrawalsPaid = withdrawals.reduce((acc, w) => acc + Number(w.net_amount), 0);
        const totalRefunds = refunds.reduce((acc, r) => acc + Number(r.amount), 0);

        return {
            summary: {
                period: options?.startDate ? `${options.startDate} au ${options.endDate || 'ce jour'}` : 'Toutes périodes',
                totalTransactionsCount: items.length,
                totalGrossVolume,
                totalServiceFees,
                totalAggregatorFees,
                totalPlatformNetRevenue,
                totalPartnerPayouts,
                totalHallCommissions,
                totalReferralCommissions,
                totalWithdrawalsPaid,
                totalRefunds,
                platformNetBalance: totalPlatformNetRevenue - totalReferralCommissions,
                discrepanciesCount,
            },
            items,
        };
    }

    /**
     * Contrôle et modération du contenu d'une communication (§121-§126)
     */
    static moderateContent(text: string): { isClean: boolean; flaggedWords: string[] } {
        const lower = text.toLowerCase();
        const flaggedWords: string[] = [];

        for (const word of BLACKLISTED_WORDS) {
            const regex = new RegExp(`\\b${word}s?\\b`, 'i');
            if (regex.test(lower)) {
                flaggedWords.push(word);
            }
        }

        return {
            isClean: flaggedWords.length === 0,
            flaggedWords,
        };
    }

    /**
     * Journalisation inaltérable d'une action d'administration.
     * Lot 9 bis (ex-10.0 c, B45, décision D10) : l'erreur d'écriture est lue et LEVÉE (avant : avalée, le client
     * Supabase ne lève pas). L'appelant hors RPC (GoTrue, écritures déjà faites) répond 500 explicite ; l'argent, les
     * rôles et les permissions écrivent leur journal dans la RPC qui agit, dans la même transaction.
     */
    static async logAudit(params: {
        userId?: string;
        userRole: string;
        action: string;
        objectType: string;
        objectId?: string;
        oldValue?: any;
        newValue?: any;
        metadata?: any;
    }) {
        const supabase = getServiceRoleClient();
        const { error } = await supabase.from('audit_logs').insert({
            user_id: params.userId || null,
            user_role: params.userRole,
            action: params.action,
            object_type: params.objectType,
            object_id: params.objectId || null,
            old_value: params.oldValue || null,
            new_value: params.newValue || null,
            metadata: params.metadata || {},
        });
        if (error) {
            console.error(`[AdminService.logAudit] journal ${params.action} non écrit :`, `${error.code ?? ''} ${error.message}`);
            throw new Error(`Journal d'audit ${params.action} non écrit : ${error.message}`);
        }
    }

    /**
     * Anonymisation sécurisée et Soft Delete RGPD d'un utilisateur (super-administrateur)
     * Conserve STRICTEMENT l'intégrité financière (orders, tickets, controller_shifts, payments)
     * Libère l'email et le téléphone côté Auth, bannit le compte et efface l'identité publique.
     */
    /**
     * Lot « Avis », phase 2 (D8) : avis ACCOUNT_ANONYMIZATION_NOTICE (SMS au numéro du compte, email à l'adresse vérifiée) mis
     * en file puis envoyé tout de suite (envoyeur limité à ces lignes), juste avant l'effacement du profil. Une seule
     * tentative (correctif T4 de la contre-vérification) : à la fin de l'anonymisation, les lignes encore en attente sont
     * annulées (ACCOUNT_ANONYMIZED) et le numéro et l'adresse sont retirés de toutes les lignes du compte
     * (scrubAnonymizedOutbox). Échecs de l'avis journalisés, jamais levés.
     */
    private static async noticeBeforeAnonymization(userId: string, phone: unknown, reason: string | null): Promise<void> {
        const supabase = getServiceRoleClient();
        const key = `ACCOUNT_ANONYMIZATION_NOTICE:${userId}:${Date.now()}`;
        const p: Record<string, unknown> = { type: 'ACCOUNT_ANONYMIZATION_NOTICE', key, user_id: userId, data: reason ? { reason } : {} };
        const e164 = typeof phone === 'string' ? toSenegaleseE164(phone) : null;
        if (e164) p.phone = e164;
        const { error } = await supabase.rpc('notif_enqueue', { p });
        if (error) {
            console.error(`[AdminService] avis avant l'anonymisation du compte ${userId} non mis en file :`, error.message);
            return;
        }
        const { data: rows, error: rowsErr } = await supabase.from('notification_outbox').select('id').eq('group_key', key).eq('status', 'PENDING');
        if (rowsErr) {
            console.error(`[AdminService] avis avant l'anonymisation du compte ${userId} : lignes illisibles :`, rowsErr.message);
            return;
        }
        const ids = (rows ?? []).map((r) => String(r.id));
        if (ids.length === 0) return;
        try {
            await dispatchNotifications({ onlyIds: ids });
        } catch (err) {
            console.error(`[AdminService] avis avant l'anonymisation du compte ${userId} non envoyé tout de suite :`, err instanceof Error ? err.message : String(err));
        }
    }

    /**
     * Lot « Avis », phase 2 (correctif T4) : boîte d'envoi d'un compte anonymisé (notification_outbox_anonymize, migration
     * 20261230000007). Les lignes encore en attente ou en cours d'envoi sont annulées (motif ACCOUNT_ANONYMIZED : aucune
     * reprise après l'effacement), puis le numéro et l'adresse écrits dans les lignes du compte sont retirés (NULL). Rend
     * un échec fixe (détail journalisé), jamais levé (nettoyage de la fin, remonté avec les autres retraits).
     */
    private static async scrubAnonymizedOutbox(userId: string): Promise<{ error: { message: string } | null }> {
        const { data, error } = await getServiceRoleClient().rpc('notification_outbox_anonymize', { p_user: userId });
        if (error || (data as { ok?: boolean } | null)?.ok !== true) {
            console.error(`[AdminService] boîte d'envoi du compte anonymisé ${userId} non nettoyée :`, error?.message ?? JSON.stringify(data));
            return { error: { message: 'boîte d’envoi non nettoyée' } };
        }
        return { error: null };
    }

    /**
     * Lot « Droits admin — A » (contre-vérification, I-1) : fiche partenaire suspendue, salles, établissements et produits retirés
     * de la vente, en une seule transaction (account_partner_close, migration 20270310000004). Sans effet pour un compte sans
     * fiche. Un échec arrête la suppression : jamais une vente ouverte pour un compte fermé.
     */
    private static async closePartnerSales(userId: string, actorId: string): Promise<void> {
        const { data, error } = await getServiceRoleClient({ actorId }).rpc('account_partner_close', { p: { user_id: userId, actor_id: actorId } });
        const closed = (data ?? null) as { ok?: boolean; partners?: Array<{ slug?: string | null }> } | null;
        if (error || closed?.ok !== true) {
            throw new Error(`Fermeture des ventes du compte ${userId} impossible : ${error?.message ?? JSON.stringify(data)}`);
        }
        if ((closed.partners ?? []).length === 0) return;
        invalidatePublicPlaces('compte partenaire supprimé');
        invalidatePartnerPage('compte partenaire supprimé', ...(closed.partners ?? []).map((p) => p.slug));
    }

    /**
     * Journal d'un compte supprimé : numéros et adresses e-mail remplacés partout, nom et prénom dans les lignes du compte
     * (audit_logs_pseudonymize). Lot B2 (décision 4) : même chose pour sa fiche partenaire, dont le numéro et l'e-mail peuvent
     * différer de ceux du compte ; dans les lignes de la fiche, aussi le nom, l'adresse et les numéros de l'entreprise. Les
     * valeurs viennent de la base, avant l'effacement ; relancer est sans effet de plus.
     */
    private static async pseudonymizeJournal(userId: string, user: { phone?: unknown; email?: unknown; first_name?: unknown; last_name?: unknown }): Promise<void> {
        const supabase = getServiceRoleClient();
        const { data: sheets, error: sheetsErr } = await supabase.from('partners')
            .select('id, slug, company_name, commercial_name, address, neighborhood, phone, email, public_phone, public_email, ninea, rccm').eq('user_id', userId);
        if (sheetsErr) throw new Error(`Lecture de la fiche avant la pseudonymisation impossible : ${sheetsErr.message}`);

        const phoneCore = (raw: unknown): string => String(raw ?? '').replace(/\D/g, '').slice(-9);
        const realEmail = (raw: unknown): string => (typeof raw === 'string' && !isTechnicalAddress(raw) ? raw.trim() : '');
        const contacts = [
            phoneCore(user.phone), realEmail(user.email),
            ...(sheets ?? []).flatMap((s) => [phoneCore(s.phone), realEmail(s.email), phoneCore(s.public_phone), realEmail(s.public_email)]),
        ];
        const names = [user.first_name, user.last_name];
        const run = async (id: string, terms: unknown[]): Promise<void> => {
            const { data, error } = await supabase.rpc('audit_logs_pseudonymize', { p: { user_id: id, phones: journalTerms(contacts), names: journalTerms(terms) } });
            if (error || (data as { ok?: boolean } | null)?.ok !== true) {
                throw new Error(`Pseudonymisation du journal impossible : ${error?.message ?? JSON.stringify(data)}`);
            }
        };
        await run(userId, names);
        // La fonction vise les lignes dont l'auteur ou l'objet porte l'identifiant donné : ici, celles de la fiche
        for (const s of sheets ?? []) {
            await run(String(s.id), [...names, s.company_name, s.commercial_name, s.slug, s.address, s.neighborhood, s.public_phone, s.ninea, s.rccm]);
        }
    }

    static async anonymizeUser(
        targetUserId: string,
        actor: { id: string; role: string },
        // Lot 13g-1 : suppression par le titulaire lui-même (code SMS vérifié par la route) :
        // les gardes « administrateur » ci-dessous ne s'appliquent pas à son propre compte.
        // Lot « Droits admin — A » (C7) : `reason` et `sessionId` exigés par la base pour un partenaire ou un contrôleur.
        opts: { selfService?: boolean; reason?: string; sessionId?: string | null } = {},
    ): Promise<{ success: boolean; message: string }> {
        const supabase = getServiceRoleClient({ actorId: actor.id }); // M8 : auteur réel au journal automatique

        // 1. Protection : interdiction d'anonymiser son propre compte administrateur
        if (!opts.selfService && targetUserId === actor.id) {
            throw new PublicError('Impossible de supprimer votre propre compte administrateur.');
        }

        // 2. Récupérer les informations du compte cible
        const { data: targetUser, error: findErr } = await supabase
            .from('users')
            .select('id, phone, email, role, first_name, last_name, status')
            .eq('id', targetUserId)
            .maybeSingle();

        if (findErr) {
            throw new Error(`Erreur recherche utilisateur: ${findErr.message}`);
        }

        // Lot 9 quater (B2 : AUD-23, G-02) : rôles lus dans user_roles (jamais l'ancienne colonne users.role), pour la
        // cible comme pour l'appelant ; un compte ADMIN, SUPERADMIN ou PARTENAIRE n'est anonymisé que par un SUPERADMIN.
        const rolesOf = async (userId: string): Promise<string[]> => {
            const { data, error } = await supabase.from('user_roles').select('role').eq('user_id', userId);
            if (error) throw new Error(`Lecture des rôles de ${userId} impossible : ${error.message}`);
            return (data ?? []).map((r) => String(r.role));
        };
        const [targetRoles, actorRoles] = await Promise.all([rolesOf(targetUserId), rolesOf(actor.id)]);
        if (!opts.selfService && targetRoles.some((r) => ['SUPERADMIN', 'ADMIN', 'PARTENAIRE'].includes(r)) && !actorRoles.includes('SUPERADMIN')) {
            throw new PublicError('Seul un super-administrateur peut supprimer un compte administrateur ou partenaire.', 'SUPERADMIN_REQUIRED', 403);
        }

        // Lot « Droits admin — A » (C7) : avant tout effet, mêmes contrôles que la suppression par le titulaire (argent,
        // retrait, dette, événements) plus les ventes à honorer et la caisse ouverte ; motif et mot de passe récent. Un compte
        // client n'est pas concerné (`required` faux).
        let deletionReason: string | null = null;
        if (!opts.selfService) {
            const { data: check, error: checkErr } = await supabase.rpc('admin_account_deletion_check', {
                p: { actor_id: actor.id, user_id: targetUserId, session_id: opts.sessionId ?? null, reason: opts.reason ?? '' },
            });
            const verdict = (check ?? null) as { ok?: boolean; code?: string; message?: string; required?: boolean; reason?: string } | null;
            if (checkErr || !verdict) throw new Error(`Contrôle avant suppression impossible : ${checkErr?.message ?? 'réponse vide'}`);
            if (verdict.ok !== true) {
                const status = DELETION_REFUSALS[String(verdict.code)];
                if (!status || !verdict.message) throw new Error(`Refus inattendu de admin_account_deletion_check : ${JSON.stringify(verdict)}`);
                throw new PublicError(verdict.message, String(verdict.code), status);
            }
            deletionReason = verdict.required ? (verdict.reason ?? null) : (opts.reason?.trim().slice(0, 300) || null);
        }

        // Contre-vérification (I-1) : avant de fermer le compte de connexion, par l'administration comme par le titulaire.
        // Lot B2 (décision 4) : et AVANT la pseudonymisation du journal, car le déclencheur trg_audit_partners y recopie la fiche
        // entière (téléphone et e-mail en clair) au moment où elle est suspendue.
        await AdminService.closePartnerSales(targetUserId, actor.id);

        // Lot 9 quater (A9 : AUD-33) : journal d'audit pseudonymisé AVANT l'effacement du profil (valeurs d'origine) :
        // numéros (forme à 9 chiffres), nom, prénom et adresse réelle remplacés par « [anonymisé] ».
        if (targetUser) await AdminService.pseudonymizeJournal(targetUserId, targetUser);

        const anonymizedEmail = deletedAccountEmail(targetUserId);
        const anonymizedPhone = '000000000';
        const originalPhone = targetUser?.phone;

        // 3. AUTH SUPABASE (Libération de l'Email et du Téléphone + Ban définitif 100 ans)
        // ATTENTION : Ne JAMAIS utiliser auth.admin.deleteUser pour éviter le hard delete en cascade.
        // Lot 1B.9 : l'ancien téléphone synthétique (+000000…) était refusé par GoTrue (format E.164) ;
        // l'erreur, renvoyée et non levée, était ignorée : ni l'email, ni le téléphone, ni le
        // bannissement n'étaient appliqués et le compte restait connectable. Numéro synthétique
        // valide et unique (indicatif 999, non attribué) ; tout échec interrompt l'anonymisation.
        const authPhoneDigits = BigInt(`0x${targetUserId.replace(/-/g, '')}`).toString().slice(-12).padStart(12, '0');
        const { error: authUpdateErr } = await supabase.auth.admin.updateUserById(targetUserId, {
            email: anonymizedEmail,
            email_confirm: true,
            phone: `+999${authPhoneDigits}`,
            phone_confirm: false,
            ban_duration: '876000h', // 100 ans
            user_metadata: {
                is_anonymized: true,
                anonymized_at: new Date().toISOString(),
                first_name: 'Utilisateur',
                last_name: 'Supprimé',
                // Lot « Légal B » (G9) : le code de parrainage posé à l'inscription ne reste pas sur le compte de connexion
                referral_code: null,
            },
        });
        if (authUpdateErr) {
            throw new Error(`Anonymisation du compte de connexion impossible : ${authUpdateErr.message}`);
        }
        // Lot 1C.3 : sessions et jetons de rafraîchissement révoqués explicitement, sans dépendre du bannissement
        if (!(await revokeUserSessions(targetUserId, { reason: 'USER_ANONYMIZED', actorId: actor.id }))) {
            throw new PublicError('Révocation des sessions du compte anonymisé impossible.');
        }

        // Lot « Avis », phase 2 (D8, décision du 27/11 ; correctif T4) : SMS et email juste avant l'effacement du profil, après
        // la dernière étape qui peut échouer (journal pseudonymisé, compte de connexion, sessions) : jamais « votre compte est
        // supprimé » pour un compte qui ne l'est pas. Un échec de l'avis est journalisé et n'empêche pas l'anonymisation.
        // Lot 13g-1 : en auto-suppression, pas d'avis « supprimé par l'équipe » (le titulaire vient de prouver son numéro).
        if (targetUser && !opts.selfService) await AdminService.noticeBeforeAnonymization(targetUserId, targetUser.phone, deletionReason);

        // 4. DB PUBLIQUE users (Anonymisation RGPD)
        let finalStatus = 'SUPPRIME';
        let anonymizedPhoneToUse = anonymizedPhone;
        
        let { error: updateErr } = await supabase
            .from('users')
            .update({
                first_name: 'Utilisateur',
                last_name: 'Supprimé',
                email: anonymizedEmail,
                // Lot 9 bis (R87, G53-6, fix(9b.48-SB)) : plus d'adresse vérifiée ni en attente (contrainte
                // users_email_verified_real_chk de M10 : une adresse technique n'est jamais vérifiée).
                email_verified_at: null,
                email_pending: null,
                phone: anonymizedPhoneToUse,
                status: finalStatus as any,
                referral_status: 'STANDARD',
                updated_at: new Date().toISOString(),
            })
            .eq('id', targetUserId);

        // Si échec sur phone unique (ex: déjà un '000000000' en DB), utiliser phone synthétique unique
        if (updateErr && updateErr.message.includes('users_phone_key')) {
            anonymizedPhoneToUse = `000000_${targetUserId.replace(/-/g, '').slice(0, 8)}`;
            const res = await supabase
                .from('users')
                .update({
                    first_name: 'Utilisateur',
                    last_name: 'Supprimé',
                    email: anonymizedEmail,
                    email_verified_at: null,
                    email_pending: null,
                    phone: anonymizedPhoneToUse,
                    status: finalStatus as any,
                    referral_status: 'STANDARD',
                    updated_at: new Date().toISOString(),
                })
                .eq('id', targetUserId);
            updateErr = res.error;
        }

        if (updateErr) {
            console.warn('[AdminService.anonymizeUser] Erreur status SUPPRIME, repli sur SUSPENDU:', updateErr.message);
            finalStatus = 'SUSPENDU';
            await supabase
                .from('users')
                .update({
                    first_name: 'Utilisateur',
                    last_name: 'Supprimé',
                    email: anonymizedEmail,
                    email_verified_at: null,
                    email_pending: null,
                    phone: anonymizedPhoneToUse,
                    status: finalStatus as any,
                    referral_status: 'STANDARD',
                    updated_at: new Date().toISOString(),
                })
                .eq('id', targetUserId);
        }

        // 5. NETTOYAGE DES AFFECTATIONS ET DES DROITS (Droit à l'oubli opérationnel)
        // Supprimer des équipes d'événements, des rôles d'administration et des permissions (sans toucher
        // aux shifts ni aux commandes). Lot 7 (D19) : admin_permissions par user_id (la colonne admin_id
        // n'existe pas : rien n'était supprimé) ; ADMIN et SUPERADMIN retirés de user_roles, sinon is_admin()
        // reste vrai côté RLS pendant la vie du jeton. Chaque retrait est une requête distincte : le refus
        // du retrait de CONTROLEUR (caisse ouverte, EV409) n'empêche pas le retrait des droits d'administration.
        const cleanups = await Promise.all([
            supabase.from('admin_permissions').delete().eq('user_id', targetUserId),
            supabase.from('user_roles').delete().eq('user_id', targetUserId).in('role', ['ADMIN', 'SUPERADMIN']),
            supabase.from('event_controllers').delete().eq('user_id', targetUserId),
            supabase.from('user_roles').delete().eq('user_id', targetUserId).eq('role', 'CONTROLEUR'),
            originalPhone
                ? supabase
                    .from('otp_codes')
                    .delete()
                    .in('phone', [originalPhone, originalPhone.replace('+', ''), anonymizedPhone]) // lot 1C.1 : plus de filtre texte
                : Promise.resolve({ error: null }),
            AdminService.scrubAnonymizedOutbox(targetUserId),
        ]);
        const cleanupLabels = ['admin_permissions', 'user_roles ADMIN et SUPERADMIN', 'event_controllers', 'user_roles CONTROLEUR', 'otp_codes', 'notification_outbox'];
        const failedCleanups: string[] = [];
        cleanups.forEach((res: { error: { message: string } | null }, i: number) => {
            if (res.error) {
                console.error(`[AdminService.anonymizeUser] nettoyage ${cleanupLabels[i]} :`, res.error.message);
                failedCleanups.push(cleanupLabels[i]);
            }
        });
        // Lot « Légal B » (G8, G9) : après le passage à « Utilisateur Supprimé » et le nettoyage de la file d'envoi —
        // photo, ville, code de parrainage et anciens codes, cloche, contenu des avis, abonnements du navigateur,
        // réglages, vérifications d'email et liens de réinitialisation effacés ; lignes du journal du compte réduites.
        const { data: personal, error: personalErr } = await supabase.rpc('account_anonymize_personal', { p_user: targetUserId });
        if (personalErr || (personal as { ok?: boolean } | null)?.ok !== true) {
            console.error('[AdminService.anonymizeUser] effacements complémentaires :', personalErr?.message ?? JSON.stringify(personal));
            failedCleanups.push('données personnelles');
        }
        // Fichier de la photo (espace avatars, chemin <compte>/<nom>) : retiré par l'API de stockage
        const avatars = await supabase.storage.from('avatars').list(targetUserId, { limit: 100 });
        if (avatars.error) {
            console.error('[AdminService.anonymizeUser] photos du compte :', avatars.error.message);
            failedCleanups.push('photo');
        } else if ((avatars.data ?? []).length > 0) {
            const removed = await supabase.storage.from('avatars').remove(avatars.data.map((f: { name: string }) => `${targetUserId}/${f.name}`));
            if (removed.error) {
                console.error('[AdminService.anonymizeUser] retrait des photos :', removed.error.message);
                failedCleanups.push('photo');
            }
        }
        // Lot 7 (D19) : l'échec d'un retrait est remonté (plus un simple journal). Le compte est déjà
        // SUPPRIME et ses sessions révoquées ; l'anonymisation peut être relancée pour terminer le nettoyage.
        if (failedCleanups.length > 0) {
            await AdminService.logAudit({
                userId: actor.id,
                userRole: actor.role,
                action: 'ANONYMIZE_USER_CLEANUP_FAILED',
                objectType: 'users',
                objectId: targetUserId,
                metadata: { failed: failedCleanups },
            });
            throw new PublicError(`Anonymisation incomplète : retrait impossible (${failedCleanups.join(', ')}). Relancez l'anonymisation ; une caisse ouverte doit d'abord être clôturée.`);
        }

        // 6. Journalisation d'audit inaltérable
        await AdminService.logAudit({
            userId: actor.id,
            userRole: actor.role,
            action: 'ANONYMIZE_USER',
            objectType: 'users',
            objectId: targetUserId,
            // Lot « Légal B » (G8) : jamais l'ancien profil en clair, seulement l'identifiant et le statut
            oldValue: { id: targetUser?.id ?? targetUserId, status: targetUser?.status ?? null },
            newValue: {
                first_name: 'Utilisateur',
                last_name: 'Supprimé',
                email: anonymizedEmail,
                phone: anonymizedPhone,
                status: finalStatus,
            },
            metadata: {
                deleted_by: actor.role,
                ...(deletionReason ? { reason: deletionReason } : {}),
                anonymized_at: new Date().toISOString(),
                rgpd_compliant: true,
                orders_preserved: true,
                tickets_preserved: true,
                shifts_preserved: true,
            },
        });

        return {
            success: true,
            message: `L'utilisateur a été définitivement anonymisé (RGPD). Son email et son téléphone ont été libérés, et son historique financier est préservé.`,
        };
    }

    /**
     * Alias de suppression pour compatibilité (effectue l'anonymisation RGPD sécurisée)
     */
    static async deleteUser(
        targetUserId: string,
        actor: { id: string; role: string },
        opts: { reason?: string; sessionId?: string | null } = {},
    ): Promise<{ success: boolean; message: string }> {
        return this.anonymizeUser(targetUserId, actor, opts);
    }
}


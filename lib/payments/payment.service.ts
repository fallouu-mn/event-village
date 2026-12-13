/**
 * Service de paiement — cibles hors billetterie (commande, réservation de salle ou de table,
 * abonnement). Lot 2 : la billetterie passe par lib/payments/checkout.service.ts ; confirmation,
 * webhook et réconciliation par lib/payments/confirmation.service.ts et webhook.service.ts.
 * Initiation conforme au contrat SamirPay : cashin direct, opérateur Wave ou Orange Money et
 * téléphone payeur (9 chiffres) obligatoires et persistés, callBackUrl portant un jeton propre au
 * paiement. Le montant est toujours relu en base ; le calcul des frais est inchangé (lot 3).
 * Lot 13a-1 : l'abonnement est créé en base (subscription_payment_start), comme les commandes (lot 12a/12b).
 * Lot 13b : la mise en avant d'un événement aussi (promotion_payment_start) ; même envoi à SamirPay (startCashin).
 */
import crypto from 'node:crypto';
import { PublicError } from '@/lib/api/public-error';
import { getServerEnv } from '@/lib/env';
import { cashinReturnUrls, initCashinOnce, initFailureOf, recordAdoptedInit } from './cashin-init';
import { getServiceRoleClient } from '@/lib/supabase/server';
import type { CreatePaymentInput } from '@/lib/validations/payment';
import { hashCallbackToken, paymentView } from './checkout.service';
import { normalizePayerPhone } from './payer-phone';
import { rpcWithRetry } from './rpc';

export class PaymentInputError extends Error {
    constructor(message: string, readonly code: string, readonly httpStatus = 400) {
        super(message);
        this.name = 'PaymentInputError';
    }
}

/** Lot 13a-1 : refus de subscription_payment_start → statut HTTP (texte de la base montré tel quel). */
const SUBSCRIPTION_REFUSAL_STATUS: Readonly<Record<string, number>> = {
    PARTNER_NOT_VALIDATED: 403,
    ACCOUNT_NOT_ACTIVE: 403,
    PAYMENT_PENDING: 409,
    SUBSCRIPTION_PRICE_CHANGED: 409,
    ALREADY_RENEWED: 409,
    IDEMPOTENCY_KEY_REUSED: 409,
    PAYER_PENDING_LIMIT: 429,
};

/** Lot 13b : refus de promotion_payment_start → statut HTTP (texte de la base montré tel quel). */
const PROMOTION_REFUSAL_STATUS: Readonly<Record<string, number>> = {
    PARTNER_NOT_VALIDATED: 403,
    ACCOUNT_NOT_ACTIVE: 403,
    SUBSCRIPTION_REQUIRED: 403,
    NOT_OWNER: 403,
    PAYMENT_PENDING: 409,
    PROMOTION_PRICE_CHANGED: 409,
    PROMOTION_PLAN_CHANGED: 409,
    DAY_FULL: 409,
    EVENT_ALREADY_PROMOTED: 409,
    IDEMPOTENCY_KEY_REUSED: 409,
    PAYER_PENDING_LIMIT: 429,
};

export interface PaymentOutcome {
    status: number;
    body: Record<string, unknown>;
}

export class PaymentService {
    /**
     * Crée et initie le paiement d'une cible hors billetterie. Seul l'abonnement passe encore par ce chemin : salles,
     * tables et commandes ont leur propre création en base (refus ci-dessous). Lot 13a-1 : le paiement d'abonnement est
     * créé EN BASE par subscription_payment_start (montant relu sur l'offre, prorata d'un changement d'offre, clé
     * d'idempotence de l'écran, un seul paiement en attente par fiche) ; aucun montant ne vient de la requête.
     */
    public async createPayment(userId: string, input: CreatePaymentInput, idempotencyKey?: string | null): Promise<PaymentOutcome> {
        if (input.targetType === 'TICKET') {
            throw new PaymentInputError('Les billets se paient par le checkout.', 'USE_TICKET_CHECKOUT');
        }
        switch (input.targetType) {
            case 'ORDER': {
                // Lot 12a : une commande se paie par startOrderPayment (order_payment_create, montant relu sur la commande) ;
                // ce chemin générique lisait un total écrit par la route de création (prix envoyés au serveur, aucun
                // produit réglementé refusé).
                throw new PaymentInputError('Le paiement de cette commande se fait depuis la commande.', 'INVALID_TARGET');
            }

            case 'HALL_RESERVATION': {
                // Lot 10a (S4) : un paiement de salle passe par startHallPayment (hall_payment_create, montant relu sur
                // la réservation : acompte, solde ou totalité) ; ce chemin générique payait le solde avant l'acompte.
                throw new PaymentInputError('Choisissez de payer l’acompte, le solde ou la totalité de la réservation.', 'INVALID_PART');
            }
            case 'TABLE_RESERVATION': {
                // Lot 11a (T3) : un paiement de table passe par startTablePayment (table_payment_create, montant relu sur
                // la réservation) ; ce chemin générique lisait un acompte écrit par la route (5 000 F par personne en dur).
                throw new PaymentInputError('Le paiement de cette réservation se fait depuis la réservation.', 'INVALID_TARGET');
            }

            case 'SUBSCRIPTION':
                return this.createSubscriptionPayment(userId, input, idempotencyKey ?? null);

            case 'PROMOTION':
                return this.createPromotionPayment(userId, input, idempotencyKey ?? null);

            default:
                throw new PublicError('Type de cible de paiement non supporté.');
        }
    }

    /** Téléphone du payeur, clé d'écran et références du paiement (abonnement, mise en avant). */
    private prepareStart(input: CreatePaymentInput, idempotencyKey: string | null) {
        const payerPhone = normalizePayerPhone(input.payerPhone);
        if (!payerPhone) {
            throw new PaymentInputError('Numéro du payeur invalide (mobile sénégalais, 9 chiffres).', 'INVALID_PAYER_PHONE');
        }
        const key = idempotencyKey?.trim() || null;
        if (key !== null && !/^[A-Za-z0-9._:-]{8,128}$/.test(key)) {
            throw new PaymentInputError('Demande illisible : rechargez la page et réessayez.', 'INVALID_IDEMPOTENCY_KEY');
        }
        const ms = Date.now();
        const suffix = crypto.randomBytes(4).toString('hex').toUpperCase();
        return {
            payerPhone, key, externalOrderId: `ORD-EV-${ms}-${suffix}`, transactionId: `TX-EV-${ms}-${suffix}`,
            token: crypto.randomBytes(32).toString('base64url'),
        };
    }

    private async createSubscriptionPayment(userId: string, input: CreatePaymentInput, idempotencyKey: string | null): Promise<PaymentOutcome> {
        const { payerPhone, key, externalOrderId, transactionId, token } = this.prepareStart(input, idempotencyKey);

        // 1. Paiement PENDING créé en base : offre visible, fiche VALIDE, montant relu (période ou prorata). Lot 9 bis
        //    (R8, B25) : le paiement n'écrit jamais le statut du dossier.
        const { data, error } = await rpcWithRetry<Record<string, unknown>>('subscription_payment_start', {
            p: {
                client_id: userId,
                plan_id: input.targetId,
                period: input.period ?? 'MONTHLY',
                mode: input.mode ?? 'SUITE',
                operator: input.operator,
                payer_phone: payerPhone,
                client_idempotency_key: key,
                expected_amount: typeof input.expectedAmount === 'number' ? input.expectedAmount : null,
                callback_token_hash: hashCallbackToken(token),
                transaction_id: transactionId,
                external_order_id: externalOrderId,
            },
        });
        if (error || !data) throw new Error(`Création du paiement d'abonnement impossible : ${error?.message ?? 'réponse vide'}`);
        if (data.ok === true && data.duplicate === true) return this.duplicateOf(String(data.payment_id));
        if (data.ok !== true) {
            const code = String(data.code ?? 'SUBSCRIPTION_REFUSED');
            return refusalOf(data, code, SUBSCRIPTION_REFUSAL_STATUS[code] ?? 400);
        }
        const paymentId = String(data.payment_id);
        const amount = Number(data.amount);
        if (!Number.isInteger(amount) || amount <= 0) throw new Error(`Montant du paiement d'abonnement ${paymentId} invalide : ${String(data.amount)}`);
        return this.startCashin({
            paymentId, amount, externalOrderId, token, operator: input.operator, payerPhone,
            description: `Abonnement ${String(data.plan_name ?? 'Event Village')}`,
        });
    }

    /**
     * Lot 13b : mise en avant d'un événement de la fiche. Paiement et commande EN_ATTENTE créés EN BASE par
     * promotion_payment_start (forfait visible, prix relu, événement éligible, jours retenus sous verrou, clé d'écran) ;
     * l'emplacement n'est activé qu'au succès confirmé (promotion_payment_confirm). Un jour complet rend la prochaine
     * date libre (next_free).
     */
    private async createPromotionPayment(userId: string, input: CreatePaymentInput, idempotencyKey: string | null): Promise<PaymentOutcome> {
        if (!input.planId || !input.startDay) {
            throw new PaymentInputError('Choisissez une durée et une date de début.', 'INVALID_INPUT');
        }
        const { payerPhone, key, externalOrderId, transactionId, token } = this.prepareStart(input, idempotencyKey);
        const { data, error } = await rpcWithRetry<Record<string, unknown>>('promotion_payment_start', {
            p: {
                client_id: userId,
                event_id: input.targetId,
                plan_id: input.planId,
                start_day: input.startDay,
                operator: input.operator,
                payer_phone: payerPhone,
                client_idempotency_key: key,
                expected_amount: typeof input.expectedAmount === 'number' ? input.expectedAmount : null,
                expected_days: typeof input.expectedDays === 'number' ? input.expectedDays : null,
                callback_token_hash: hashCallbackToken(token),
                transaction_id: transactionId,
                external_order_id: externalOrderId,
            },
        });
        if (error || !data) throw new Error(`Création du paiement de mise en avant impossible : ${error?.message ?? 'réponse vide'}`);
        if (data.ok === true && data.duplicate === true) return this.duplicateOf(String(data.payment_id));
        if (data.ok !== true) {
            const code = String(data.code ?? 'PROMOTION_REFUSED');
            const outcome = refusalOf(data, code, PROMOTION_REFUSAL_STATUS[code] ?? 400);
            if (typeof data.next_free === 'string') outcome.body.next_free = data.next_free;
            if (typeof data.days === 'number') outcome.body.days = data.days;
            if (typeof data.day === 'string') outcome.body.day = data.day;
            return outcome;
        }
        const paymentId = String(data.payment_id);
        const amount = Number(data.amount);
        if (!Number.isInteger(amount) || amount <= 0) throw new Error(`Montant du paiement de mise en avant ${paymentId} invalide : ${String(data.amount)}`);
        return this.startCashin({
            paymentId, amount, externalOrderId, token, operator: input.operator, payerPhone,
            description: `Mise en avant ${String(data.event_title ?? 'Event Village')}`,
        });
    }

    /** Même clé d'écran : le paiement déjà créé est rendu tel quel. */
    private async duplicateOf(paymentId: string): Promise<PaymentOutcome> {
        const { data: existing, error: readErr } = await getServiceRoleClient().from('payments').select('*').eq('id', paymentId).maybeSingle();
        if (readErr || !existing) throw new Error(`Lecture du paiement ${paymentId} impossible : ${readErr?.message ?? 'introuvable'}`);
        return { status: 200, body: { success: true, ...paymentView(existing, { duplicate: true }) } };
    }

    /** Envoi à SamirPay d'un paiement créé en base (abonnement, mise en avant). */
    private async startCashin(a: {
        paymentId: string; amount: number; externalOrderId: string; token: string;
        operator: CreatePaymentInput['operator']; payerPhone: string; description: string;
    }): Promise<PaymentOutcome> {
        const env = getServerEnv();
        const supabase = getServiceRoleClient();
        const { paymentId, amount, externalOrderId, token, payerPhone } = a;

        // 2. Cashin direct SamirPay. Lot 9 bis (H4) : une seule relance au même orderId sur un délai dépassé ; 409
        //    porteur de l'identifiant → transaction adoptée, paiement rendu et surveillé, aucun lien pour le client.
        try {
            const outcome = await initCashinOnce({
                amount,
                orderId: externalOrderId,
                callBackUrl: `${env.NEXT_PUBLIC_APP_URL.replace(/\/+$/, '')}/api/webhooks/samirpay?t=${token}`,
                operatorName: a.operator,
                telephone: payerPhone,
                description: a.description.slice(0, 100),
                // Lot 9 ter (0.4) : retour du client vers /paiement/<id>, en https seulement
                ...cashinReturnUrls(env.NEXT_PUBLIC_APP_URL, paymentId),
            });
            if (outcome.kind === 'INITIATED') {
                const init = outcome.init;
                const { data: updated, error: updErr } = await supabase.from('payments')
                    .update({ external_transaction_id: init.transactionId, provider_response: { paymentUrl: init.paymentUrl, deepLinks: init.deepLinks, qrCode: init.qrCode }, provider_status: 'INIT_ACCEPTED' })
                    .eq('id', paymentId).eq('status', 'PENDING').select('*').single();
                if (updErr || !updated) throw new Error(`Enregistrement de l'identifiant SamirPay impossible : ${updErr?.message ?? 'paiement introuvable'}`);
                return { status: 201, body: { success: true, ...paymentView(updated) } };
            }
            await recordAdoptedInit(paymentId, outcome.transactionId);
        } catch (err) {
            // Lot 9 bis (H8) : un 5xx de SamirPay donne PAYMENT_PROVIDER_INTERNAL ; seul un refus explicite est définitif.
            const failure = initFailureOf(err);
            const { error: relErr } = await rpcWithRetry('payment_release', { p_payment_id: paymentId, p_status: 'FAILED', p_reason: failure?.reason ?? 'INIT_INTERNAL' });
            if (relErr) console.error(`[PaymentService] paiement ${paymentId} non marqué FAILED :`, relErr.message);
            if (!failure) throw err;
            throw new PaymentInputError(failure.message, failure.code, failure.status);
        }
        // Transaction existante adoptée : aucun lien pour le client, le paiement rendu reste surveillé.
        throw new PaymentInputError('Le service de paiement ne répond pas : réessayez.', 'PAYMENT_PROVIDER_UNCERTAIN', 502);
    }
}

/** Refus de la base, texte montré tel quel. */
function refusalOf(data: Record<string, unknown>, code: string, status: number): PaymentOutcome {
    return {
        status,
        body: {
            success: false,
            error: typeof data.message === 'string' ? data.message : 'Paiement impossible pour le moment.',
            code,
            ...(data.payment_id ? { payment_id: data.payment_id } : {}),
            ...(data.amount !== undefined ? { amount: Number(data.amount) } : {}),
        },
    };
}

export const paymentService = new PaymentService();

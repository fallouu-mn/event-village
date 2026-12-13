import { z } from 'zod';
import { zodTypeErrors } from '@/lib/validations/zod-messages';

/**
 * Schéma de validation pour la création d'une intention de paiement par la PWA.
 * Note : Le montant (amount) n'est JAMAIS fourni par le client.
 * Il est systématiquement récupéré et vérifié en base PostgreSQL par le backend.
 */
export const CreatePaymentSchema = z.object({
    targetType: z.enum([
        'ORDER',
        'HALL_RESERVATION',
        'TABLE_RESERVATION',
        'TICKET',
        'SUBSCRIPTION',
        'PROMOTION',
    ], zodTypeErrors({ required: 'Type d’achat manquant. Rechargez la page.', invalid: 'Type de paiement non reconnu.' })),
    targetId: z.string().uuid({
        message: 'Achat introuvable. Rechargez la page.',
    }),
    // Lot 2 : Wave ou Orange Money obligatoire ; carte bancaire retirée tant qu'elle n'est pas intégrée.
    operator: z.enum(['WAVE', 'ORANGE_MONEY'], zodTypeErrors({ required: 'Choisissez Wave ou Orange Money.', invalid: 'Choisissez Wave ou Orange Money.' })),
    // Téléphone du payeur, transmis à SamirPay et persisté (normalisé en 9 chiffres côté serveur).
    payerPhone: z.string().min(9, { message: 'Le numéro du payeur est requis.' }),
    // Billet : quantité bornée par MAX_PER_ORDER_CAP, max_per_order contrôlé en base.
    quantity: z.number().int().min(1).max(50).optional(),
    // Lot 10a : réservation de salle, part à payer (acompte, solde ou totalité) ; le montant est lu en base
    part: z.enum(['ACOMPTE', 'SOLDE', 'INTEGRAL']).optional(),
    // Lot 12b : commande, montant AFFICHÉ par l'écran, pour comparaison seulement (le montant payé vient toujours de la
    // base ; s'il diffère, aucun paiement n'est créé et le nouveau montant est rendu)
    expectedAmount: z.number().int().nonnegative().max(100_000_000).optional(),
    // Lot 13a-1 : abonnement, durée payée (mois ou trimestre) et mode : à la suite de la couverture en cours (SUITE :
    // souscrire, renouveler, offre inférieure à l'échéance) ou passage immédiat à une offre supérieure au prorata
    // (CHANGEMENT) ; le montant est toujours relu en base
    period: z.enum(['MONTHLY', 'QUARTERLY']).optional(),
    mode: z.enum(['SUITE', 'CHANGEMENT']).optional(),
    // Lot 13b : mise en avant d'un événement (targetId = l'événement), forfait choisi et premier jour (AAAA-MM-JJ) ;
    // prix, éligibilité et jours libres toujours relus en base
    planId: z.string().uuid({ message: 'Durée introuvable. Rechargez la page.' }).optional(),
    startDay: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, { message: 'Date de début illisible.' }).optional(),
    // durée AFFICHÉE du forfait (comparaison seulement : si le super-administrateur l'a changée, aucun paiement n'est créé)
    expectedDays: z.number().int().min(1).max(30).optional(),
});

export type CreatePaymentInput = z.infer<typeof CreatePaymentSchema>;

/**
 * Webhook SamirPay (contrat API Partenaires v1.0) : POST application/x-www-form-urlencoded,
 * envoyé seulement en cas de succès, sans signature. Contrôles complets dans
 * lib/payments/webhook.service.ts (jeton du callBackUrl, corrélation, statut SamirPay).
 */
export const SamirPayWebhookSchema = z.object({
    transaction_id: z.string().uuid({ message: 'Paiement introuvable.' }),
    order_id: z.string().regex(/^ORD-EV-\d{13}-[0-9A-F]{6,12}$/, { message: 'Référence de commande illisible.' }),
    status: z.literal('success'),
});

export type SamirPayWebhookInput = z.infer<typeof SamirPayWebhookSchema>;

/**
 * Schéma de validation d'une demande de retrait (Cashout) vers Wave / Orange Money.
 * Seuil minimum : 5 000 F CFA conformément au Cahier des Charges V3.0.
 */
export const RequestWithdrawalSchema = z.object({
    amount: z.number(zodTypeErrors({ required: 'Le montant du retrait est requis.', invalid: 'Le montant doit être un nombre.' })).min(5000, {
        message: 'Le montant minimum de retrait est de 5 000 F CFA.',
    }),
    operatorName: z.enum(['WAVE', 'ORANGE_MONEY'], zodTypeErrors({ required: 'Choisissez Wave ou Orange Money.', invalid: 'Choisissez Wave ou Orange Money.' })),
    phoneNumber: z.string().min(8, {
        message: 'Le numéro de téléphone du bénéficiaire est requis (au moins 8 chiffres).',
    }),
    firstName: z.string().min(1, {
        message: 'Le prénom du titulaire du compte est requis.',
    }),
    lastName: z.string().min(1, {
        message: 'Le nom du titulaire du compte est requis.',
    }),
    idempotencyKey: z.string().optional(),
});

export type RequestWithdrawalInput = z.infer<typeof RequestWithdrawalSchema>;


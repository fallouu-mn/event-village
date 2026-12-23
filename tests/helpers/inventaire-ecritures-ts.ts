/**
 * Lot 13-0 bis (C2) — inventaire figé des écritures d'argent faites depuis le code TypeScript (app/, lib/,
 * supabase/functions/), fichier → nombre, relevé par tsMoneyWrites (tests/helpers/ecritures-ts.ts) sur main 656d5e33c.
 *
 * Ces écritures existaient avant les gardes ; elles ne sont pas excusées pour autant : elles passent par la clé de service
 * et sont relues par chaque contre-vérification qui touche le fichier. Une écriture NOUVELLE (au-delà de ce nombre) s'inscrit
 * à ECRITURES_TS (tests/helpers/registres-gardes.ts) ; une écriture retirée oblige à baisser le nombre ici (sinon la place
 * libérée pourrait servir à une écriture nouvelle non inscrite) : tests/audit/lot13-0bis-registres.test.ts exige
 * l'égalité exacte.
 */
export const INVENTAIRE_ECRITURES_TS: Readonly<Record<string, number>> = {
    // Lot « Droits admin — A » (M2) : 'app/api/admin/promotions/route.ts' retiré (1 → 0), l'ancienne route est supprimée
    'app/api/cron/payments-reconcile/route.ts': 1,
    'lib/event-tables/event-tables.server.ts': 1,
    'lib/halls/hall-payment.service.ts': 1,
    'lib/orders/order-payment.service.ts': 1,
    'lib/payments/cashin-init.ts': 1,
    'lib/payments/cashout.service.ts': 5,
    'lib/payments/checkout.service.ts': 1,
    // Lot 13a-1 : 3 → 2 (confirmOtherPayment retiré : l'abonnement est confirmé en base, subscription_payment_confirm)
    'lib/payments/confirmation.service.ts': 2,
    // Lot 13a-1 : 2 → 1 (l'INSERT du paiement d'abonnement passe en base, subscription_payment_start)
    'lib/payments/payment.service.ts': 1,
    'lib/payments/webhook.service.ts': 2,
    'lib/tables/table-payment.service.ts': 1,
};

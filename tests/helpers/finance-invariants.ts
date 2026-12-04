/**
 * Lot 3 — invariant financier, extension de l'invariant global du lot 2 (payment-invariants.ts),
 * vérifié à la fin de chaque suite financière par une requête SQL sur la base LOCALE (lecture seule) :
 *  (d) pour chaque paiement plateforme confirmé (SUCCESS, PARTIAL, REFUNDED) : total = facial + service ;
 *      reversement organisateur = facial (hors abonnement) ; net EV = service − agrégateur (abonnement :
 *      facial − agrégateur) ; correctifs de la contre-vérification du lot 10a (T6, modification signalée au rapport) :
 *      paiement de salle, commission = metadata.commission_amount (= facial × taux figé, arrondi au centime),
 *      reversement = facial − commission, brut EV = service + commission, net EV = service + commission − agrégateur
 *      (sans commission : règles d'origine) ; part remboursée du revenu net = Σ des remboursements demandés (un envoi refusé reste dû) ; montant
 *      remboursé = Σ des remboursements versés ; statut PARTIAL / REFUNDED cohérent avec ce montant ;
 *  (e) pour chaque compte du grand livre : solde total ≥ 0, solde disponible ≥ 0, solde calculé par
 *      finance_account_balance = crédits − débits du grand livre ; chaque paiement plateforme confirmé
 *      (passé par SUCCESS) d'un partenaire a exactement une écriture VENTE égale à son reversement ;
 *  (f) aucune commission non annulée sur un paiement REFUNDED sans régularisation correspondante
 *      (somme des régularisations = − montant de la commission) ;
 *  (g) lot 13a-1 (règle ajoutée, signalée au rapport) : compte ABONNEMENT. Il n'a pas de solde retirable (les retraits
 *      n'acceptent que ORGANISATEUR et PARRAINAGE ; finance_account_balance le refuse) : la comparaison de (e) avec
 *      finance_account_balance porte sur ces deux comptes seulement, le reste de (e) sur tous. Chaque période payée
 *      (partner_subscriptions.payment_id) a exactement une écriture ABONNEMENT égale au montant de son paiement ; chaque
 *      écriture ABONNEMENT porte un paiement d'abonnement passé par SUCCESS et une période.
 *  (h) lot 13b (règle ajoutée, signalée au rapport) : mise en avant. Un paiement PROMOTION suit les règles (d) de
 *      l'abonnement (aucun reversement, net EV = facial − agrégateur) ; le compte MISE_EN_AVANT n'est jamais retirable
 *      (hors finance_account_balance, comme ABONNEMENT). Chaque commande payée activée (promotion_orders PAYE, ACTIVE) a
 *      exactement une écriture MISE_EN_AVANT égale au montant de son paiement ; chaque écriture MISE_EN_AVANT porte un
 *      paiement PROMOTION passé par SUCCESS et une commande ; aucune écriture ORGANISATEUR sur un paiement PROMOTION.
 *      Contre-vérification 13b : seule autre écriture permise sur un paiement PROMOTION, la commission du parrain de
 *      l'organisateur (COMMISSION ou COMMISSION_ANNULEE au compte PARRAINAGE), comme pour l'abonnement ; la clause
 *      interdisait toute écriture autre que MISE_EN_AVANT (rouge au run rapide 1039 pour une commission légitime).
 * La sortie brute est imprimée (rapport du lot 3, section 4).
 */
import assert from 'node:assert/strict';
import { inspect } from './db';
import { assertPaymentInvariants } from './payment-invariants';

export const FINANCE_INVARIANT_SQL = `
WITH refund_sums AS (
    SELECT payment_id,
           sum(net_revenue_reversal) AS reversal,
           sum(amount) FILTER (WHERE status = 'PROCESSED' AND settlement = 'PLATEFORME') AS refunded
      FROM public.refunds WHERE payment_id IS NOT NULL GROUP BY payment_id
), confirmed AS (
    -- Lot 10a, correctifs de la contre-vérification (T6) : commission d'Event Village sur une salle (0 sinon)
    -- Lot 11a (modification signalée au rapport) : de même pour la commission sur l'acompte d'une table
    -- Lot 12a (modification signalée au rapport) : et pour la commission sur une commande
    SELECT p.*, CASE WHEN p.payment_target IN ('HALL_RESERVATION', 'TABLE_RESERVATION', 'ORDER')
                     THEN coalesce(nullif(p.metadata->>'commission_amount', '')::numeric, 0) ELSE 0 END AS commission
      FROM public.payments p
     WHERE p.is_platform_payment AND p.status IN ('SUCCESS', 'PARTIAL', 'REFUNDED')
), credited AS (
    -- paiements passés par SUCCESS (un panier non honorable va de PENDING à REFUND_PENDING puis REFUNDED, sans billet)
    -- Lot 10a (modification signalée au rapport) : de même, un paiement de salle impossible à honorer (date reprise,
    -- réservation annulée ou déjà payée : metadata.refund_reason) va de PENDING à REFUND_PENDING puis REFUNDED, sans vente
    SELECT p.* FROM confirmed p
     WHERE p.status IN ('SUCCESS', 'PARTIAL')
        -- Lot 11a (modification signalée au rapport) : de même pour un paiement de table impossible à honorer
        -- Lot 12a (modification signalée au rapport) : et pour un paiement de commande impossible à honorer
        OR (p.status = 'REFUNDED' AND (p.payment_target NOT IN ('TICKET', 'HALL_RESERVATION', 'TABLE_RESERVATION', 'ORDER')
                                       OR (p.payment_target IN ('HALL_RESERVATION', 'TABLE_RESERVATION', 'ORDER') AND NOT (p.metadata ? 'refund_reason'))
                                       OR EXISTS (SELECT 1 FROM public.tickets t WHERE t.payment_id = p.id)))
), accounts AS (
    SELECT owner_id, account_kind, sum(amount) AS total,
           coalesce(sum(amount) FILTER (WHERE available_at <= now()), 0) AS available
      FROM public.finance_ledger GROUP BY owner_id, account_kind
), sales AS (
    SELECT payment_id, count(*) AS n, sum(amount) AS amount FROM public.finance_ledger
     WHERE entry_type = 'VENTE' GROUP BY payment_id
), regul AS (
    SELECT regularizes_id, sum(amount) AS amount FROM public.referral_commissions
     WHERE kind = 'REGULARISATION' GROUP BY regularizes_id
)
SELECT 'd' AS regle, p.id::text AS objet, format('%s : montants financiers absents (facial %s)', p.payment_target, p.facial_amount) AS detail
  FROM confirmed p WHERE p.facial_amount IS NULL
UNION ALL
SELECT 'd', p.id::text, format('total %s ≠ facial %s + service %s', p.amount, p.facial_amount, p.service_fee)
  FROM confirmed p WHERE p.facial_amount IS NOT NULL AND p.amount <> p.facial_amount + p.service_fee
UNION ALL
SELECT 'd', p.id::text, CASE WHEN p.commission <> 0
                             THEN format('reversement %s ≠ facial %s − commission %s', p.partner_payout_amount, p.facial_amount, p.commission)
                             ELSE format('reversement %s ≠ facial %s', p.partner_payout_amount, p.facial_amount) END
  FROM confirmed p WHERE p.facial_amount IS NOT NULL AND p.payment_target NOT IN ('SUBSCRIPTION', 'PROMOTION') AND p.partner_payout_amount <> p.facial_amount - p.commission
UNION ALL
SELECT 'd', p.id::text, CASE WHEN p.commission <> 0
                             THEN format('net EV %s ≠ service %s + commission %s − agrégateur %s', p.net_event_village_revenue, p.service_fee, p.commission, p.aggregator_fee)
                             ELSE format('net EV %s ≠ %s − agrégateur %s', p.net_event_village_revenue,
                                         CASE WHEN p.payment_target IN ('SUBSCRIPTION', 'PROMOTION') THEN p.facial_amount ELSE p.service_fee END, p.aggregator_fee) END
  FROM confirmed p WHERE p.facial_amount IS NOT NULL
   AND p.net_event_village_revenue <> round((CASE WHEN p.payment_target IN ('SUBSCRIPTION', 'PROMOTION') THEN p.facial_amount ELSE p.service_fee END) + p.commission - p.aggregator_fee, 2)
UNION ALL
-- Lot 10a, correctifs de la contre-vérification (T6) : commission d'une salle cohérente (brut EV, taux figé sur le paiement)
SELECT 'd', p.id::text, format('salle ou table : brut EV %s ≠ service %s + commission %s, ou commission %s ≠ facial %s × %s %%',
       p.gross_event_village_revenue, p.service_fee, p.commission, p.commission, p.facial_amount, p.metadata->>'commission_rate')
  FROM confirmed p WHERE p.facial_amount IS NOT NULL AND p.payment_target IN ('HALL_RESERVATION', 'TABLE_RESERVATION', 'ORDER')
   AND (p.gross_event_village_revenue <> p.service_fee + p.commission
        OR p.commission <> round(p.facial_amount * coalesce(nullif(p.metadata->>'commission_rate', '')::numeric, 0) / 100, 2))
UNION ALL
SELECT 'd', p.id::text, format('part remboursée du net %s ≠ Σ des remboursements %s', p.refunded_net_revenue, coalesce(r.reversal, 0))
  FROM confirmed p LEFT JOIN refund_sums r ON r.payment_id = p.id
 WHERE p.facial_amount IS NOT NULL AND p.refunded_net_revenue <> coalesce(r.reversal, 0)
UNION ALL
SELECT 'd', p.id::text, format('montant remboursé %s ≠ Σ des remboursements versés %s', p.refunded_amount, coalesce(r.refunded, 0))
  FROM confirmed p LEFT JOIN refund_sums r ON r.payment_id = p.id
 WHERE p.facial_amount IS NOT NULL AND p.refunded_amount <> coalesce(r.refunded, 0)
UNION ALL
SELECT 'd', p.id::text, format('statut %s incohérent avec %s remboursé sur %s', p.status, p.refunded_amount, p.amount)
  FROM confirmed p
 WHERE p.facial_amount IS NOT NULL AND (
       (p.status = 'SUCCESS' AND p.refunded_amount > 0)
    OR (p.status = 'PARTIAL' AND NOT (p.refunded_amount > 0 AND p.refunded_amount < p.amount))
    OR (p.status = 'REFUNDED' AND p.refunded_amount < p.amount AND p.payment_target = 'TICKET' AND EXISTS (SELECT 1 FROM public.tickets t WHERE t.payment_id = p.id)))
UNION ALL
SELECT 'e', a.owner_id::text || '/' || a.account_kind, format('solde total %s, disponible %s', a.total, a.available)
  FROM accounts a WHERE a.total < 0 OR a.available < 0
UNION ALL
SELECT 'e', a.owner_id::text || '/' || a.account_kind,
       format('finance_account_balance %s ≠ grand livre (disponible %s, en attente %s)', b.v, a.available, a.total - a.available)
  FROM accounts a CROSS JOIN LATERAL (SELECT public.finance_account_balance(a.owner_id, a.account_kind) AS v) b
 WHERE a.account_kind IN ('ORGANISATEUR', 'PARRAINAGE')
   AND ((b.v->>'available')::numeric <> a.available OR (b.v->>'pending')::numeric <> a.total - a.available)
UNION ALL
SELECT 'e', p.id::text, format('écritures VENTE : %s pour %s, reversement %s', coalesce(s.n, 0), coalesce(s.amount, 0), p.partner_payout_amount)
  FROM credited p LEFT JOIN sales s ON s.payment_id = p.id
 WHERE p.payment_target <> 'SUBSCRIPTION' AND p.partner_id IS NOT NULL AND p.partner_payout_amount > 0
   AND (coalesce(s.n, 0) <> 1 OR s.amount <> p.partner_payout_amount)
UNION ALL
SELECT 'e', s.payment_id::text, 'écriture VENTE sans paiement plateforme confirmé'
  FROM sales s WHERE NOT EXISTS (SELECT 1 FROM credited p WHERE p.id = s.payment_id)
UNION ALL
SELECT 'f', c.id::text, format('commission %s (%s) sur paiement REFUNDED : régularisations %s', c.amount, c.status, coalesce(g.amount, 0))
  FROM public.referral_commissions c
  JOIN public.payments p ON p.id = c.payment_id
  LEFT JOIN regul g ON g.regularizes_id = c.id
 WHERE p.status = 'REFUNDED' AND c.kind = 'COMMISSION' AND c.status <> 'CANCELLED'
   AND coalesce(g.amount, 0) <> -c.amount
UNION ALL
SELECT 'g', s.payment_id::text, format('période payée : %s écriture(s) ABONNEMENT pour %s, paiement %s', count(l.id), coalesce(sum(l.amount), 0), max(p.amount))
  FROM public.partner_subscriptions s
  JOIN public.payments p ON p.id = s.payment_id
  LEFT JOIN public.finance_ledger l ON l.payment_id = s.payment_id AND l.entry_type = 'ABONNEMENT'
 WHERE s.payment_id IS NOT NULL
 GROUP BY s.payment_id
HAVING count(l.id) <> 1 OR coalesce(sum(l.amount), 0) <> max(p.amount)
UNION ALL
SELECT 'g', l.id::text, 'écriture ABONNEMENT sans paiement d’abonnement confirmé ni période'
  FROM public.finance_ledger l
 WHERE l.entry_type = 'ABONNEMENT'
   AND NOT EXISTS (SELECT 1 FROM public.payments p JOIN public.partner_subscriptions s ON s.payment_id = p.id
                    WHERE p.id = l.payment_id AND p.payment_target = 'SUBSCRIPTION' AND p.status IN ('SUCCESS', 'PARTIAL', 'REFUNDED'))
UNION ALL
SELECT 'h', o.payment_id::text, format('mise en avant payée : %s écriture(s) MISE_EN_AVANT pour %s, paiement %s', count(l.id), coalesce(sum(l.amount), 0), max(p.amount))
  FROM public.promotion_orders o
  JOIN public.payments p ON p.id = o.payment_id
  LEFT JOIN public.finance_ledger l ON l.payment_id = o.payment_id AND l.entry_type = 'MISE_EN_AVANT'
 WHERE o.kind = 'PAYE' AND o.status = 'ACTIVE'
 GROUP BY o.payment_id
HAVING count(l.id) <> 1 OR coalesce(sum(l.amount), 0) <> max(p.amount)
UNION ALL
SELECT 'h', l.id::text, 'écriture MISE_EN_AVANT sans paiement de mise en avant confirmé ni commande'
  FROM public.finance_ledger l
 WHERE l.entry_type = 'MISE_EN_AVANT'
   AND NOT EXISTS (SELECT 1 FROM public.payments p JOIN public.promotion_orders o ON o.payment_id = p.id
                    WHERE p.id = l.payment_id AND p.payment_target = 'PROMOTION' AND p.status IN ('SUCCESS', 'PARTIAL', 'REFUNDED'))
UNION ALL
SELECT 'h', l.id::text, format('écriture %s sur un paiement de mise en avant', l.entry_type)
  FROM public.finance_ledger l JOIN public.payments p ON p.id = l.payment_id
 WHERE p.payment_target = 'PROMOTION' AND l.entry_type <> 'MISE_EN_AVANT'
   AND NOT (l.account_kind = 'PARRAINAGE' AND l.entry_type IN ('COMMISSION', 'COMMISSION_ANNULEE'))
ORDER BY 1, 2`;

interface Violation { regle: string; objet: string; detail: string }

export async function financeViolations(): Promise<Violation[]> {
    return inspect(async (db) => (await db.query<Violation>(FINANCE_INVARIANT_SQL)).rows);
}

/** À appeler dans after() de chaque suite financière : invariant du lot 2, puis extension (d)(e)(f). */
export async function assertFinanceInvariants(label: string): Promise<void> {
    await assertPaymentInvariants(label);
    const rows = await financeViolations();
    console.log(`[INVARIANT-FIN] ${label} — (d)(e)(f) : ${rows.length} violation(s)`);
    for (const r of rows) console.log(`[INVARIANT-FIN]   (${r.regle}) ${r.objet} : ${r.detail}`);
    assert.deepEqual(rows, [], `invariant financier violé :\n${rows.map((r) => `(${r.regle}) ${r.objet} : ${r.detail}`).join('\n')}`);
}

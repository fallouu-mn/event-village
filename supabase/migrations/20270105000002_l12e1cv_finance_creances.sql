-- ============================================================================
-- EVENT VILLAGE — LOT 12e-1, correctifs après contre-vérification : créances des remboursements dans la synthèse financière
-- ============================================================================
-- Contre-vérification du lot 12e-1 (docs/audit-lot12e1.md, T1b) : après un retrait, la reprise d'un remboursement sur la
-- part de l'établissement part en créance (fin_ledger_debit : LEAST(montant, solde) au grand livre, le reste en
-- finance_debts REMB-<remboursement>-CREANCE). Les statistiques des commandes comptent désormais cette créance dans
-- « repris sur les ventes » (order_stats_figures, migration 20270105000001) ; l'écran Finances doit dire la même chose.
--  1. finance_partner_summary : RECOPIE de 20261102000005_lot5_pilotage.sql:1184-1244 (dernière définition) ; chaque ligne
--     gardée sauf la dernière ligne du RETURN, déclarée au registre (tests/helpers/recopies-declarees.ts) ; ajouts :
--     créances des remboursements par activité, net et remboursé (organizer_net, refunded, by_target) = grand livre +
--     créance, nouvelles clés refunded_debt et refunded_by_target. available et pending inchangés (disponibilité de
--     l'argent au grand livre).
-- Lecture seule : aucune écriture d'argent, aucun SQL dynamique, aucun droit changé (CREATE OR REPLACE garde les droits).
-- Rejouable : CREATE OR REPLACE. Aucun BEGIN ni COMMIT.
-- ============================================================================

-- Recopie de 20261102000005_lot5_pilotage.sql:1184-1244.
CREATE OR REPLACE FUNCTION public.finance_partner_summary(p_partner_id uuid, p_event_id uuid DEFAULT NULL)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_ledger record;
    v_by_target jsonb;
    v_fees numeric;
    v_cash numeric;
    v_cash_count integer;
    -- Lot 12e-1, correctifs après contre-vérification (T1b) : reprises de remboursements parties en créance
    v_debt numeric;
    v_debt_target jsonb;
    v_refunded_target jsonb;
BEGIN
    SELECT COALESCE(sum(l.amount) FILTER (WHERE l.entry_type IN ('VENTE', 'REMBOURSEMENT')), 0) AS net,
           COALESCE(sum(l.amount) FILTER (WHERE l.entry_type = 'VENTE'), 0) AS sales,
           COALESCE(-sum(l.amount) FILTER (WHERE l.entry_type = 'REMBOURSEMENT'), 0) AS refunded,
           COALESCE(sum(l.amount) FILTER (WHERE l.entry_type IN ('VENTE', 'REMBOURSEMENT') AND l.available_at <= now()), 0) AS available,
           COALESCE(sum(l.amount) FILTER (WHERE l.entry_type IN ('VENTE', 'REMBOURSEMENT') AND l.available_at > now()), 0) AS pending
      INTO v_ledger
      FROM public.finance_ledger l
     WHERE l.partner_id = p_partner_id AND l.account_kind = 'ORGANISATEUR'
       AND (p_event_id IS NULL OR l.event_id = p_event_id);

    SELECT COALESCE(jsonb_object_agg(target, net), '{}'::jsonb) INTO v_by_target
      FROM (SELECT p.payment_target::text AS target, sum(l.amount) AS net
              FROM public.finance_ledger l JOIN public.payments p ON p.id = l.payment_id
             WHERE l.partner_id = p_partner_id AND l.account_kind = 'ORGANISATEUR'
               AND l.entry_type IN ('VENTE', 'REMBOURSEMENT')
               AND (p_event_id IS NULL OR l.event_id = p_event_id)
             GROUP BY p.payment_target) s;

    -- Lot 12e-1, correctifs après contre-vérification (T1b) : quand le solde ne suffit pas, la reprise d'un remboursement
    -- part en créance (REMB-<remboursement>-CREANCE, fin_ledger_debit) ; « repris sur les ventes » = grand livre + créance,
    -- et le net en tient compte (mêmes chiffres que les statistiques des commandes, order_stats_figures)
    SELECT COALESCE(jsonb_object_agg(x.target, x.debt), '{}'::jsonb), COALESCE(sum(x.debt), 0) INTO v_debt_target, v_debt
      FROM (SELECT py.payment_target::text AS target, sum(d.amount) AS debt
              FROM public.refunds r
              JOIN public.payments py ON py.id = r.payment_id
              JOIN public.finance_debts d ON d.source_key = 'REMB-' || r.id::text || '-CREANCE'
             WHERE py.partner_id = p_partner_id AND d.account_kind = 'ORGANISATEUR'
               AND (p_event_id IS NULL OR py.event_id = p_event_id)
             GROUP BY py.payment_target) x;
    SELECT COALESCE(jsonb_object_agg(k.target, COALESCE((v_by_target->>k.target)::numeric, 0) - COALESCE((v_debt_target->>k.target)::numeric, 0)), '{}'::jsonb)
      INTO v_by_target
      FROM (SELECT jsonb_object_keys(v_by_target || v_debt_target) AS target) k;
    SELECT COALESCE(jsonb_object_agg(y.target, y.refunded), '{}'::jsonb) INTO v_refunded_target
      FROM (SELECT z.target, sum(z.amount) AS refunded
              FROM (SELECT p.payment_target::text AS target, -l.amount AS amount
                      FROM public.finance_ledger l JOIN public.payments p ON p.id = l.payment_id
                     WHERE l.partner_id = p_partner_id AND l.account_kind = 'ORGANISATEUR' AND l.entry_type = 'REMBOURSEMENT'
                       AND (p_event_id IS NULL OR l.event_id = p_event_id)
                    UNION ALL
                    SELECT k.key, k.value::numeric FROM jsonb_each_text(v_debt_target) k) z
             GROUP BY z.target) y;
    v_ledger.net := v_ledger.net - v_debt;
    v_ledger.refunded := v_ledger.refunded + v_debt;

    SELECT COALESCE(sum(t.service_fee), 0) INTO v_fees
      FROM public.tickets t
      JOIN public.events e ON e.id = t.event_id
      JOIN public.payments p ON p.id = t.payment_id
     WHERE e.partner_id = p_partner_id AND (p_event_id IS NULL OR t.event_id = p_event_id)
       AND p.is_platform_payment AND t.status IN ('VALIDE', 'UTILISE');

    SELECT COALESCE(sum(t.price), 0), count(*) INTO v_cash, v_cash_count
      FROM public.tickets t
      JOIN public.events e ON e.id = t.event_id
      JOIN public.payments p ON p.id = t.payment_id
     WHERE e.partner_id = p_partner_id AND (p_event_id IS NULL OR t.event_id = p_event_id)
       AND t.price > 0 AND t.status IN ('VALIDE', 'UTILISE')
       AND NOT p.is_platform_payment AND p.status::text = 'SUCCESS';

    RETURN jsonb_build_object(
        'partner_id', p_partner_id,
        'event_id', p_event_id,
        'organizer_net', v_ledger.net,
        'online_sales', v_ledger.sales,
        'refunded', v_ledger.refunded,
        'available', v_ledger.available,
        'pending', v_ledger.pending,
        'by_target', v_by_target,
        'buyer_service_fees', v_fees,
        'cash_sales', v_cash,
        'cash_tickets', v_cash_count,
        -- Lot 12e-1 (T1b) : part des reprises en créance, et reprises par activité (grand livre + créance)
        'refunded_debt', v_debt,
        'refunded_by_target', v_refunded_target);
END;
$$;

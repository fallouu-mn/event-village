-- ============================================================================
-- EVENT VILLAGE — LOT 12e-1, migration 02 : correctifs après contre-vérification (docs/audit-lot12e1.md)
-- ============================================================================
-- Décisions de Fallou du 29/11 :
--  1. T1b — finance_partner_summary : RECOPIE de 20261102000005_lot5_pilotage.sql:1184-1244 (dernière définition) ; chaque
--     ligne gardée sauf la dernière ligne du RETURN, déclarée au registre (tests/helpers/recopies-declarees.ts). Après un
--     retrait, la reprise d'un remboursement sur la part de l'établissement part en créance (fin_ledger_debit :
--     LEAST(montant, solde) au grand livre, le reste en finance_debts REMB-<remboursement>-CREANCE) : l'écran Finances
--     affichait un net trop haut. Le net (organizer_net, by_target) déduit désormais ces créances ; « remboursé »
--     (refunded) reste le grand livre ; nouvelles clés refunded_debt et debt_by_target (« À reprendre sur vos prochaines
--     ventes »). available et pending inchangés (disponibilité de l'argent au grand livre).
--  2. T2 — order_partners_search(p) : fonction NOUVELLE ; recherche d'une partenaire par son nom pour les filtres de
--     l'administration (au lieu d'une liste coupée à 500) ; droit payments.read ; 20 résultats au plus, avec leurs
--     établissements qui prennent ou ont pris des commandes ; aucune donnée de client.
--  3. T4 — order_partner_period_figures(p) : fonction NOUVELLE ; chiffres des commandes de la partenaire du compte sur une
--     plage d'heures (écran « Statistiques de ventes », GET /api/partner/stats) lus par la même fonction que les
--     statistiques des commandes (private.order_stats_figures) : aucun chiffre ne diffère entre les deux écrans.
-- Lecture seule : aucune écriture d'argent, aucun SQL dynamique. Fonctions publiques nouvelles au seul rôle de service ;
-- CREATE OR REPLACE garde les droits de finance_partner_summary. Rejouable. Aucun BEGIN ni COMMIT.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. Recopie de 20261102000005_lot5_pilotage.sql:1184-1244.
-- ----------------------------------------------------------------------------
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

    -- Lot 12e-1, correctifs après contre-vérification (T1b, décision du 29/11) : quand le solde ne suffit pas, la reprise
    -- d'un remboursement part en créance (REMB-<remboursement>-CREANCE, fin_ledger_debit) ; elle n'est pas « remboursée »
    -- (refunded reste le grand livre), elle est à reprendre sur les prochaines ventes ; le net la déduit (organizer_net et
    -- by_target), comme les statistiques des commandes (order_stats_figures)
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
    v_ledger.net := v_ledger.net - v_debt;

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
        -- Lot 12e-1 (T1b) : reprises à faire sur les prochaines ventes (créances), au total et par activité
        'refunded_debt', v_debt,
        'debt_by_target', v_debt_target);
END;
$$;

-- ----------------------------------------------------------------------------
-- 2. Recherche d'une partenaire (filtres de l'administration)
-- ----------------------------------------------------------------------------
-- p : actor_id, q (texte cherché dans le nom commercial ou la raison sociale ; vide : les premières par nom)
CREATE OR REPLACE FUNCTION public.order_partners_search(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor uuid := public.try_uuid(p->>'actor_id');
    v_q     text := NULLIF(left(btrim(COALESCE(p->>'q', '')), 80), '');
    v_items jsonb;
BEGIN
    IF NOT private.order_admin_allowed(v_actor, ARRAY['payments.read']) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'FORBIDDEN', 'message', 'Vous n’avez pas le droit de voir les statistiques des commandes.');
    END IF;
    -- Établissements déjà commandés : parcours en sauts de idx_orders_venue_id (une recherche par établissement distinct)
    WITH RECURSIVE used AS (
        (SELECT o.venue_id FROM public.orders o WHERE o.venue_id IS NOT NULL ORDER BY o.venue_id LIMIT 1)
        UNION ALL
        SELECT (SELECT o.venue_id FROM public.orders o WHERE o.venue_id > u.venue_id ORDER BY o.venue_id LIMIT 1)
          FROM used u WHERE u.venue_id IS NOT NULL
    )
    SELECT COALESCE(jsonb_agg(jsonb_build_object('id', x.id, 'name', x.name, 'venues', x.venues) ORDER BY x.name, x.id), '[]'::jsonb)
      INTO v_items
      FROM (SELECT pa.id, COALESCE(pa.commercial_name, pa.company_name) AS name,
                   jsonb_agg(jsonb_build_object('id', ve.id, 'name', ve.name) ORDER BY ve.name, ve.id) AS venues
              FROM public.partners pa
              JOIN public.venues ve ON ve.partner_id = pa.id
             WHERE (ve.orders_open OR ve.id IN (SELECT u.venue_id FROM used u WHERE u.venue_id IS NOT NULL))
               AND (v_q IS NULL OR COALESCE(pa.commercial_name, '') ILIKE '%' || v_q || '%' OR COALESCE(pa.company_name, '') ILIKE '%' || v_q || '%')
             GROUP BY pa.id
             ORDER BY COALESCE(pa.commercial_name, pa.company_name), pa.id
             LIMIT 20) x;
    RETURN jsonb_build_object('ok', true, 'items', v_items);
END;
$$;

-- ----------------------------------------------------------------------------
-- 3. Chiffres des commandes de la partenaire sur une plage d'heures (écran « Statistiques de ventes »)
-- ----------------------------------------------------------------------------
-- p : actor_id (session), from et to (horodatages ISO, facultatifs ; to inclus, comme l'écran qui l'envoie à 23:59:59.999)
CREATE OR REPLACE FUNCTION public.order_partner_period_figures(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_partner uuid;
    v_from    timestamptz;
    v_to      timestamptz;
BEGIN
    SELECT pa.id INTO v_partner FROM public.partners pa WHERE pa.user_id = v_actor ORDER BY pa.created_at LIMIT 1;
    IF v_actor IS NULL OR v_partner IS NULL OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_actor AND u.status::text = 'ACTIF') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'FORBIDDEN', 'message', 'Réservé aux partenaires.');
    END IF;
    BEGIN
        v_from := COALESCE(NULLIF(p->>'from', '')::timestamptz, '-infinity'::timestamptz);
        v_to := COALESCE(NULLIF(p->>'to', '')::timestamptz + interval '1 millisecond', 'infinity'::timestamptz);
    EXCEPTION WHEN others THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_PERIOD', 'message', 'Période inconnue.');
    END;
    RETURN jsonb_build_object('ok', true, 'figures', private.order_stats_figures(v_partner, NULL, v_from, v_to));
END;
$$;

REVOKE ALL ON FUNCTION public.order_partners_search(jsonb) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.order_partner_period_figures(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.order_partners_search(jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.order_partner_period_figures(jsonb) TO service_role;

-- ============================================================================
-- EVENT VILLAGE — LOT 12d, migration 07 : correctifs après contre-vérification (fonctions nouvelles seulement)
-- ============================================================================
-- Les correctifs T1a, T2, T3, T4, T5 et P1 (décision sur une absence) sont faits en place dans les migrations 01 à 06 du
-- lot (non appliquées) ; ici seulement les fonctions nouvelles qu'ils demandent :
--  1. order_admin_cancel(p) (P1, décision du client) : « Annuler et rembourser » de l'équipe avec le choix de qui prend en
--     charge le remboursement (payer : ETABLISSEMENT ou EVENT_VILLAGE ; par défaut l'établissement seulement si la cause
--     est l'établissement ou son livreur, partner_fault, sinon Event Village) ; écrit dans le motif et sur la commande
--     (orders.refund_payer, par order_close_apply) ; passe par order_cancel (non recopiée : droits, verrous, une seule
--     annulation sous concurrence) avec le réglage de transaction event_village.refund_payer lu par
--     private.order_refund_payment (migration 03) ;
--  2. order_partner_cash(p) et order_cash_remit(p) (idée 12) : espèces encaissées par les livreurs à la remise, à
--     recevoir par la partenaire ; « Remis au restaurant » confirmé par la partenaire avec le montant écrit (refus
--     AMOUNT_CHANGED s'il a changé), une seule fois sous concurrence (verrou de l'établissement) ; aucune écriture d'argent
--     d'Event Village (le reste en espèces ne passe pas par la plateforme).
-- Fonctions publiques au seul rôle de service. Rejouable : CREATE OR REPLACE, REVOKE et GRANT idempotents. Aucun BEGIN ni
-- COMMIT.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. « Annuler et rembourser » de l'équipe, avec le payeur
-- ----------------------------------------------------------------------------
-- p : actor_id, order_id, reason, partner_fault (vrai par défaut, comme order_cancel), payer (ETABLISSEMENT |
-- EVENT_VILLAGE ; absent : selon partner_fault). Rend la réponse d'order_cancel et le payeur retenu.
CREATE OR REPLACE FUNCTION public.order_admin_cancel(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_fault  boolean;
    v_payer  text := upper(NULLIF(btrim(COALESCE(p->>'payer', '')), ''));
    v_reason text := NULLIF(left(btrim(regexp_replace(COALESCE(p->>'reason', ''), '[[:cntrl:]]', ' ', 'g')), 300), '');
    v_res    jsonb;
BEGIN
    BEGIN
        v_fault := COALESCE(NULLIF(p->>'partner_fault', '')::boolean, TRUE);
    EXCEPTION WHEN others THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_BODY', 'message', 'Indiquez si la faute revient à l’établissement.');
    END;
    IF v_payer IS NOT NULL AND v_payer NOT IN ('ETABLISSEMENT', 'EVENT_VILLAGE') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_PAYER', 'message', 'Choisissez qui prend le remboursement en charge : l’établissement ou Event Village.');
    END IF;
    v_payer := COALESCE(v_payer, CASE WHEN v_fault THEN 'ETABLISSEMENT' ELSE 'EVENT_VILLAGE' END);
    -- Motif trop court : refusé par order_cancel avec son propre message (le payeur n'est pas ajouté)
    IF v_reason IS NOT NULL AND length(v_reason) >= 5 THEN
        v_reason := left(v_reason, 300) || CASE v_payer WHEN 'ETABLISSEMENT' THEN ' (remboursement à la charge de l’établissement)'
                                                         ELSE ' (remboursement à la charge d’Event Village)' END;
    END IF;
    PERFORM set_config('event_village.refund_payer', v_payer, true);
    v_res := public.order_cancel(jsonb_build_object('order_id', p->>'order_id', 'actor_id', p->>'actor_id', 'origin', 'EVENT_VILLAGE',
                                                    'reason', COALESCE(v_reason, ''), 'partner_fault', v_fault));
    PERFORM set_config('event_village.refund_payer', '', true);
    IF COALESCE((v_res->>'ok')::boolean, FALSE) THEN
        RETURN v_res || jsonb_build_object('payer', CASE WHEN COALESCE((v_res->>'refund_amount')::numeric, 0) > 0 THEN v_payer END);
    END IF;
    RETURN v_res;
END;
$$;

-- ----------------------------------------------------------------------------
-- 2. Espèces des livreurs à recevoir par la partenaire
-- ----------------------------------------------------------------------------
-- p : actor_id (partenaire propriétaire). Rend { ok, couriers: [{ courier_id, courier_name, venue_id, venue_name, due,
-- orders: [{ id, order_number, amount, handed_over_at }] }] } : espèces notées par un livreur à la remise et pas encore
-- confirmées « Remis au restaurant ».
CREATE OR REPLACE FUNCTION public.order_partner_cash(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor uuid := public.try_uuid(p->>'actor_id');
    v_list  jsonb;
BEGIN
    IF v_actor IS NULL OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_actor AND u.status::text = 'ACTIF') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'FORBIDDEN', 'message', 'Réservé aux partenaires.');
    END IF;
    WITH due AS (
        SELECT o.id, o.order_number, o.onsite_amount AS amount, o.handed_over_at, o.courier_user_id, o.venue_id,
               ve.name AS venue_name, u.first_name, u.last_name
          FROM public.orders o
          JOIN public.partners pa ON pa.id = o.partner_id
          JOIN public.venues ve ON ve.id = o.venue_id
          JOIN public.users u ON u.id = o.courier_user_id
         WHERE pa.user_id = v_actor AND o.order_state = 'REMISE' AND o.courier_user_id IS NOT NULL
           AND o.onsite_recorded_by = o.courier_user_id AND COALESCE(o.onsite_amount, 0) > 0 AND o.cash_remitted_at IS NULL
    )
    SELECT COALESCE(jsonb_agg(jsonb_build_object(
               'courier_id', g.courier_user_id, 'courier_name', private.order_person_short(g.first_name, g.last_name),
               'venue_id', g.venue_id, 'venue_name', g.venue_name, 'due', g.due, 'orders', g.orders)
             ORDER BY g.venue_name, g.first_name, g.courier_user_id), '[]'::jsonb)
      INTO v_list
      FROM (SELECT d.courier_user_id, d.venue_id, d.venue_name, min(d.first_name) AS first_name, min(d.last_name) AS last_name,
                   sum(d.amount) AS due,
                   jsonb_agg(jsonb_build_object('id', d.id, 'order_number', d.order_number, 'amount', d.amount,
                                                'handed_over_at', d.handed_over_at) ORDER BY d.handed_over_at, d.id) AS orders
              FROM due d GROUP BY d.courier_user_id, d.venue_id, d.venue_name) g;
    RETURN jsonb_build_object('ok', true, 'couriers', v_list);
END;
$$;

-- p : actor_id (partenaire propriétaire), courier_id, venue_id, expected_amount (montant écrit sur le bouton). Rend
-- { ok, remitted_amount, count } ; refus NOTHING_TO_REMIT, AMOUNT_CHANGED (avec le montant à jour), VENUE_NOT_FOUND.
CREATE OR REPLACE FUNCTION public.order_cash_remit(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_courier uuid := public.try_uuid(p->>'courier_id');
    v_venue   uuid := public.try_uuid(p->>'venue_id');
    v_owner   jsonb;
    v_ids     uuid[];
    v_due     numeric := 0;
BEGIN
    v_owner := private.order_catalog_owner(v_actor);
    IF NOT (v_owner->>'ok')::boolean THEN
        RETURN v_owner;
    END IF;
    IF v_venue IS NULL OR v_courier IS NULL
       OR NOT EXISTS (SELECT 1 FROM public.venues ve WHERE ve.id = v_venue AND ve.partner_id = (v_owner->>'partner_id')::uuid) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'VENUE_NOT_FOUND', 'message', 'Cet établissement n’existe pas ou n’est pas le vôtre.');
    END IF;
    PERFORM public.order_venue_lock(v_venue);
    SELECT COALESCE(array_agg(o.id ORDER BY o.id), ARRAY[]::uuid[]), COALESCE(sum(o.onsite_amount), 0) INTO v_ids, v_due
      FROM (SELECT x.id, x.onsite_amount FROM public.orders x
             WHERE x.venue_id = v_venue AND x.courier_user_id = v_courier AND x.order_state = 'REMISE'
               AND x.onsite_recorded_by = v_courier AND COALESCE(x.onsite_amount, 0) > 0 AND x.cash_remitted_at IS NULL
             ORDER BY x.id FOR UPDATE) o;
    IF v_due <= 0 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOTHING_TO_REMIT', 'message', 'Ce livreur n’a plus d’espèces à vous remettre.');
    END IF;
    IF NOT (p ? 'expected_amount') OR (p->>'expected_amount') !~ '^[0-9]+(\.0+)?$' OR (p->>'expected_amount')::numeric <> v_due THEN
        RETURN jsonb_build_object('ok', false, 'code', 'AMOUNT_CHANGED', 'amount', v_due,
            'message', format('Le montant à recevoir est maintenant de %s F CFA : vérifiez-le puis confirmez de nouveau.',
                              replace(to_char(v_due, 'FM999G999G999'), ',', ' ')));
    END IF;
    PERFORM set_config('event_village.order_flow', 'on', true);
    UPDATE public.orders SET cash_remitted_at = now(), cash_remitted_by = v_actor, updated_at = now() WHERE id = ANY (v_ids);
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, new_value)
    VALUES (v_actor, 'PARTENAIRE', 'ORDER_CASH_REMITTED', 'venues', v_venue,
            jsonb_build_object('courier_id', v_courier, 'amount', v_due, 'order_ids', to_jsonb(v_ids)));
    RETURN jsonb_build_object('ok', true, 'remitted_amount', v_due, 'count', cardinality(v_ids));
END;
$$;

-- ----------------------------------------------------------------------------
-- 3. Droits
-- ----------------------------------------------------------------------------
REVOKE ALL ON FUNCTION public.order_admin_cancel(jsonb) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.order_partner_cash(jsonb) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.order_cash_remit(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.order_admin_cancel(jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.order_partner_cash(jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.order_cash_remit(jsonb) TO service_role;

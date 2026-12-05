-- ============================================================================
-- EVENT VILLAGE — LOT « Ajustements du cahier des charges », migration 4/5 : Wave et Orange Money directs au guichet (§ 76)
-- ============================================================================
-- Décision de Fallou du 05/12 (point 7) : au guichet de la billetterie, l'organisateur peut noter une vente payée en
-- espèces, ou directement sur son propre Wave ou Orange Money. Même traitement que les espèces : paiement hors plateforme
-- (is_platform_payment faux), aucun frais, aucune écriture au grand livre, aucun argent ne passe par Event Village ;
-- aucune nouvelle route de paiement en ligne.
--  1. counter_sale : recopie de 20261115000003_finition1_controle.sql (dernière définition) : champ method (ESPECES par
--     défaut, WAVE_DIRECT, OM_DIRECT) contrôlé ; moyen écrit sur le paiement (payment_method et offline_payment_method :
--     une ligne déclarée) ; seules les espèces s'ajoutent au total attendu dans la caisse (ajout autour de la ligne
--     d'origine, gardée) ;
--  2. partner_offline_sales_by_method (nouvelle, lecture seule) : ventes hors plateforme d'une fiche (ou d'un événement)
--     par moyen, avec la même règle que finance_partner_summary.cash_sales (billets payants valides ou utilisés, paiement
--     réussi hors plateforme) : la somme des moyens est égale à cash_sales.
-- Écritures d'argent : celles de la recopie (payments), déclarées dans tests/helpers/ecritures-argent.ts.
-- Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

-- counter_sale : recopie de 20261115000003_finition1_controle.sql (dernière définition)
CREATE OR REPLACE FUNCTION public.counter_sale(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_owner boolean;
    v_seller uuid := public.try_uuid(p->>'seller_id');
    v_event uuid := public.try_uuid(p->>'event_id');
    v_items jsonb := p->'items';
    v_key text := NULLIF(btrim(COALESCE(p->>'idempotency_key', '')), '');
    v_phone text := NULLIF(btrim(COALESCE(p->>'buyer_phone', '')), '');
    -- Ajustements du cahier (05/12, § 76) : espèces, Wave ou Orange Money payés directement à l'organisateur
    v_method text := upper(COALESCE(NULLIF(btrim(COALESCE(p->>'method', '')), ''), 'ESPECES'));
    v_store_key text;
    v_problems jsonb;
    v_channel jsonb;
    v_event_problem text;
    sh record;
    prev record;
    v_partner uuid;
    v_amount numeric := 0;
    v_payment uuid;
    v_tx text;
    v_item record;
    v_ticket uuid;
    v_scan uuid;
    v_ids uuid[] := ARRAY[]::uuid[];
    v_scans uuid[] := ARRAY[]::uuid[];
    v_rstatus text;
    v_rreason text;
    -- Lot 9 ter (9t.15) : porte du vendeur
    v_gate uuid;
    v_gate_zone uuid;
    v_gate_kind text;
    v_gate_problems jsonb;
    v_gate_message text;
BEGIN
    IF v_seller IS NULL OR v_event IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Vente incomplète : vendeur et événement requis.');
    END IF;
    IF v_key IS NULL OR v_key !~ '^[A-Za-z0-9_-]{8,100}$' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'IDEMPOTENCY_KEY_REQUIRED', 'message', 'Clé d''idempotence obligatoire.');
    END IF;
    IF v_phone IS NOT NULL AND v_phone !~ '^7[05678][0-9]{7}$' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_PHONE', 'message', 'Numéro de l''acheteur invalide.');
    END IF;
    IF v_method NOT IN ('ESPECES', 'WAVE_DIRECT', 'OM_DIRECT') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_METHOD', 'message', 'Choisissez espèces, Wave ou Orange Money.');
    END IF;
    v_store_key := 'COUNTER:' || v_seller::text || ':' || v_key;

    IF NOT public.fin_setting_bool('access.counter_sale_enabled') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'COUNTER_SALE_DISABLED', 'message', 'La vente au guichet est désactivée.');
    END IF;
    -- Finition 1 (complément 12) : la propriétaire de l'événement (fiche VALIDE) vend sans être affectée ni avoir de porte
    v_owner := EXISTS (SELECT 1 FROM public.events e JOIN public.partners pa ON pa.id = e.partner_id
                         WHERE e.id = v_event AND pa.user_id = v_seller AND pa.status::text = 'VALIDE');
    IF NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_seller AND u.status = 'ACTIF')
       OR (NOT v_owner AND NOT EXISTS (SELECT 1 FROM public.event_controllers ec WHERE ec.event_id = v_event AND ec.user_id = v_seller)) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_ASSIGNED', 'message', 'Vente réservée au contrôleur affecté à l''événement.');
    END IF;
    IF NOT v_owner AND NOT EXISTS (SELECT 1 FROM public.event_controllers ec WHERE ec.event_id = v_event AND ec.user_id = v_seller AND ec.can_accept_cash) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NO_CASH_PERMISSION', 'message', 'Permission espèces requise.');
    END IF;

    -- Rejeu d'une vente déjà enregistrée (réponse identique, même si la caisse a été clôturée depuis)
    SELECT id, transaction_id, amount, shift_id, event_id INTO prev FROM public.payments WHERE idempotency_key = v_store_key;
    IF NOT FOUND THEN
        SELECT * INTO sh FROM public.controller_shifts
         WHERE controller_id = v_seller AND event_id = v_event AND status = 'OUVERT' FOR UPDATE;
        IF NOT FOUND THEN
            RETURN jsonb_build_object('ok', false, 'code', 'NO_OPEN_SHIFT', 'message', 'Ouvrez une caisse avant de vendre.');
        END IF;
        -- Deux appels simultanés avec la même clé : sérialisés par le verrou de la caisse
        SELECT id, transaction_id, amount, shift_id, event_id INTO prev FROM public.payments WHERE idempotency_key = v_store_key;
    END IF;
    IF prev.id IS NOT NULL THEN
        SELECT o.status, o.reason INTO v_rstatus, v_rreason
          FROM public.notification_outbox o WHERE o.idempotency_key = 'COUNTER_RECEIPT:' || prev.id::text || ':SMS';
        RETURN jsonb_build_object('ok', true, 'replayed', true, 'payment_id', prev.id, 'transaction_id', prev.transaction_id,
            'amount', prev.amount, 'shift_id', prev.shift_id, 'event_id', prev.event_id,
            'ticket_ids', COALESCE((SELECT jsonb_agg(t.id ORDER BY t.created_at, t.id) FROM public.tickets t WHERE t.payment_id = prev.id), '[]'::jsonb),
            'scan_ids', COALESCE((SELECT jsonb_agg(s.id ORDER BY s.created_at, s.id) FROM public.ticket_scans s
                                    JOIN public.tickets t ON t.id = s.ticket_id
                                   WHERE t.payment_id = prev.id AND s.accepted), '[]'::jsonb),
            'receipt_queued', v_rstatus IS NOT NULL AND v_rstatus NOT IN ('SKIPPED', 'CANCELLED'),
            'receipt_refusal', CASE WHEN v_rstatus = 'SKIPPED' THEN v_rreason END);
    END IF;

    v_event_problem := public.scan_event_problem(v_event);
    IF v_event_problem IS NOT NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'EVENT_CLOSED', 'result', v_event_problem,
                                  'message', 'Cet événement n''est pas ouvert à la vente au guichet.');
    END IF;
    IF v_items IS NULL OR jsonb_typeof(v_items) <> 'array' OR jsonb_array_length(v_items) = 0 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_ITEMS', 'message', 'Panier vide ou invalide.');
    END IF;
    PERFORM 1 FROM public.ticket_categories
     WHERE id IN (SELECT public.try_uuid(e->>'category_id') FROM jsonb_array_elements(v_items) e) ORDER BY id FOR UPDATE;
    -- Lot 8 (8.0) : canal contrôlé sous le verrou des catégories ; panier mixte refusé en entier
    v_channel := public.ticket_counter_channel_problems(v_event, v_items);
    IF jsonb_array_length(v_channel) > 0 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'CATEGORY_NOT_SOLD_AT_COUNTER', 'problems', v_channel,
                                  'message', 'Une catégorie de ce panier n''est pas vendue au guichet.');
    END IF;
    -- Lot 9 ter (9t.15) : guichet = entrée ; porte du vendeur et règle des zones, rien d'écrit en cas de refus
    -- Finition 1 (complément 12) : la propriétaire vend « toutes les portes » (aucune règle de porte pour elle)
    IF EXISTS (SELECT 1 FROM public.event_zones z WHERE z.event_id = v_event) AND NOT v_owner THEN
        SELECT ec.gate_id INTO v_gate FROM public.event_controllers ec WHERE ec.event_id = v_event AND ec.user_id = v_seller;
        IF v_gate IS NULL THEN
            RETURN jsonb_build_object('ok', false, 'code', 'GATE_REQUIRED',
                'message', 'Aucune porte ne vous est attribuée : demandez à l’organisateur de vous en attribuer une. Rien n’a été vendu.');
        END IF;
        SELECT z.id, z.kind INTO v_gate_zone, v_gate_kind
          FROM public.event_gates eg JOIN public.event_zones z ON z.id = eg.zone_id
         WHERE eg.id = v_gate;
        SELECT COALESCE(jsonb_agg(jsonb_build_object(
                   'category_id', c.id, 'category', c.name,
                   'zones', COALESCE((SELECT jsonb_agg(x.name ORDER BY x.position, lower(btrim(x.name)), x.id)
                                        FROM (SELECT z.name, z.position, z.id
                                                FROM public.event_zones z
                                                JOIN public.zone_categories zc ON zc.zone_id = z.id
                                               WHERE z.event_id = v_event AND z.kind = 'ENTREE' AND zc.category_id = c.id
                                               ORDER BY z.position, lower(btrim(z.name)), z.id
                                               LIMIT 2) x), '[]'::jsonb))
                   ORDER BY c.price, c.name, c.id), '[]'::jsonb)
          INTO v_gate_problems
          FROM public.ticket_categories c
         WHERE c.event_id = v_event
           AND c.id IN (SELECT public.try_uuid(e->>'category_id') FROM jsonb_array_elements(v_items) e)
           AND (v_gate_kind IS DISTINCT FROM 'ENTREE'
                OR NOT EXISTS (SELECT 1 FROM public.zone_categories zc WHERE zc.zone_id = v_gate_zone AND zc.category_id = c.id));
        IF v_gate_kind IS DISTINCT FROM 'ENTREE' THEN
            RETURN jsonb_build_object('ok', false, 'code', 'CATEGORY_NOT_ADMITTED_AT_GATE', 'problems', v_gate_problems,
                'message', 'La vente au guichet se fait à une porte d’entrée : demandez à l’organisateur de changer votre porte.');
        END IF;
        IF jsonb_array_length(v_gate_problems) > 0 THEN
            IF jsonb_array_length(v_gate_problems) = 1 THEN
                v_gate_message := (v_gate_problems->0->>'category') || ' n’entre pas par cette porte'
                    || CASE jsonb_array_length(v_gate_problems->0->'zones')
                           WHEN 0 THEN '.'
                           WHEN 1 THEN ' : vendez-la à ' || (v_gate_problems->0->'zones'->>0) || '.'
                           ELSE ' : vendez-la à ' || (v_gate_problems->0->'zones'->>0) || ' ou ' || (v_gate_problems->0->'zones'->>1) || '.' END;
            ELSE
                SELECT 'Ces catégories n’entrent pas par cette porte : ' || string_agg(x.elem->>'category', ', ' ORDER BY x.ord) || '.'
                  INTO v_gate_message
                  FROM jsonb_array_elements(v_gate_problems) WITH ORDINALITY AS x(elem, ord);
            END IF;
            RETURN jsonb_build_object('ok', false, 'code', 'CATEGORY_NOT_ADMITTED_AT_GATE', 'problems', v_gate_problems,
                                      'message', v_gate_message);
        END IF;
    END IF;
    -- Finition 1 (complément 12) : la propriétaire sur un événement à zones : chaque catégorie vendue doit entrer par une
    -- porte d'entrée (sinon refus, rien d'écrit) ; l'entrée de chaque billet porte cette porte (invariant (x8))
    IF v_owner AND EXISTS (SELECT 1 FROM public.event_zones z WHERE z.event_id = v_event) THEN
        SELECT COALESCE(jsonb_agg(jsonb_build_object('category_id', c.id, 'category', c.name, 'zones', '[]'::jsonb)
                                  ORDER BY c.price, c.name, c.id), '[]'::jsonb)
          INTO v_gate_problems
          FROM public.ticket_categories c
         WHERE c.event_id = v_event
           AND c.id IN (SELECT public.try_uuid(e->>'category_id') FROM jsonb_array_elements(v_items) e)
           AND NOT EXISTS (SELECT 1 FROM public.event_gates eg JOIN public.event_zones z ON z.id = eg.zone_id
                             JOIN public.zone_categories zc ON zc.zone_id = z.id
                            WHERE z.event_id = v_event AND z.kind = 'ENTREE' AND zc.category_id = c.id);
        IF jsonb_array_length(v_gate_problems) > 0 THEN
            RETURN jsonb_build_object('ok', false, 'code', 'CATEGORY_NOT_ADMITTED_AT_GATE', 'problems', v_gate_problems,
                'message', 'Aucune porte d’entrée ne laisse entrer cette catégorie : ajoutez-la à une zone qui a une porte. Rien n’a été vendu.');
        END IF;
    END IF;
    -- Contrôles de vente du lot 2, hors fenêtre de vente en ligne et canal en ligne (vente sur place)
    SELECT COALESCE(jsonb_agg(x), '[]'::jsonb) INTO v_problems
      FROM jsonb_array_elements(public.ticket_sale_problems(v_event, v_items)) x
     WHERE x->>'code' IN ('INVALID_ITEMS', 'EVENT_NOT_FOUND', 'CATEGORY_NOT_FOUND', 'INVALID_QUANTITY', 'CATEGORY_INACTIVE',
                          'MAX_PER_ORDER', 'INSUFFICIENT_STOCK');
    IF jsonb_array_length(v_problems) > 0 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'SALE_CHECK_FAILED', 'problems', v_problems,
                                  'message', 'Vente impossible : vérifiez les catégories et les quantités.');
    END IF;
    SELECT COALESCE(sum(c.price * (e->>'quantity')::int), 0) INTO v_amount
      FROM jsonb_array_elements(v_items) e JOIN public.ticket_categories c ON c.id = (e->>'category_id')::uuid;
    SELECT partner_id INTO v_partner FROM public.events WHERE id = v_event;
    v_tx := 'TX-GUICHET-' || upper(replace(gen_random_uuid()::text, '-', ''));

    INSERT INTO public.payments (transaction_id, client_id, partner_id, event_id, payment_target, amount, currency, payment_method,
                                 is_platform_payment, offline_payment_method, aggregator, facial_amount, aggregator_fee, service_fee,
                                 gross_event_village_revenue, net_event_village_revenue, partner_payout_amount, status, paid_at,
                                 shift_id, payer_phone, idempotency_key, metadata)
    VALUES (v_tx, NULL, v_partner, v_event, 'TICKET', v_amount, 'XOF',
            v_method, FALSE, v_method::public.offline_payment_method_enum, NULL, v_amount, 0, 0, 0, 0, 0, 'SUCCESS', now(), sh.id,
            v_phone, v_store_key, jsonb_build_object('source', 'COUNTER_SALE', 'seller_id', v_seller))
    RETURNING id INTO v_payment;

    FOR v_item IN
        SELECT (e->>'category_id')::uuid AS category_id, (e->>'quantity')::int AS quantity, c.price
          FROM jsonb_array_elements(v_items) e JOIN public.ticket_categories c ON c.id = (e->>'category_id')::uuid
    LOOP
        UPDATE public.ticket_categories SET sold_quantity = sold_quantity + v_item.quantity WHERE id = v_item.category_id;
        FOR i IN 1 .. v_item.quantity LOOP
            INSERT INTO public.tickets (event_id, category_id, user_id, payment_id, ticket_number, price, qr_code, status,
                                        sale_channel, checked_in_at, checked_in_by)
            VALUES (v_event, v_item.category_id, NULL, v_payment,
                    'TCK-' || to_char(now() AT TIME ZONE 'UTC', 'YYYYMMDD') || '-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 10)),
                    v_item.price, 'EV-QR-' || replace(gen_random_uuid()::text, '-', ''), 'UTILISE',
                    'COUNTER', now(), v_seller)
            RETURNING id INTO v_ticket;
            -- Entrée immédiate : scan accepté du vendeur (le trigger ticket_scans_enrich recopie catégorie,
            -- rôle CONTROLEUR et point d'entrée de l'affectation). Lot 9 ter : porte du vendeur (NULL sans zone),
            -- zone et point d'entrée de la porte posés par le même trigger.
            INSERT INTO public.ticket_scans (ticket_id, event_id, scanner_id, result, accepted, method, identity_verified,
                                             payload_hash, shift_id, amount_due, gate_id)
            VALUES (v_ticket, v_event, v_seller, 'valid', TRUE, 'COUNTER', FALSE, NULL, sh.id, v_item.price,
                    COALESCE(v_gate, CASE WHEN v_owner THEN (
                        SELECT eg.id FROM public.event_gates eg JOIN public.event_zones z ON z.id = eg.zone_id
                          JOIN public.zone_categories zc ON zc.zone_id = z.id
                         WHERE z.event_id = v_event AND z.kind = 'ENTREE' AND zc.category_id = v_item.category_id
                         ORDER BY z.position, lower(btrim(z.name)), lower(btrim(eg.name)), eg.id LIMIT 1) END))
            RETURNING id INTO v_scan;
            v_ids := v_ids || v_ticket;
            v_scans := v_scans || v_scan;
        END LOOP;
    END LOOP;
    UPDATE public.payments SET ticket_id = v_ids[1] WHERE id = v_payment;
    -- Ajustements du cahier (05/12, § 76) : seules les espèces entrent dans la caisse
    IF v_method = 'ESPECES' THEN
    UPDATE public.controller_shifts SET expected_cash_total = expected_cash_total + v_amount, updated_at = now() WHERE id = sh.id;
    END IF;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
    VALUES (v_seller, 'CAISSE', 'COUNTER_SALE', 'payments', v_payment,
            jsonb_build_object('event_id', v_event, 'shift_id', sh.id, 'amount', v_amount, 'ticket_ids', to_jsonb(v_ids),
                               'scan_ids', to_jsonb(v_scans), 'buyer_phone_given', v_phone IS NOT NULL));

    -- Lot 6 (J1.3) : reçu SMS au numéro saisi, dans la transaction de la vente (aucun compte rattaché)
    IF v_phone IS NOT NULL THEN
        PERFORM public.notif_enqueue(jsonb_build_object(
            'type', 'COUNTER_RECEIPT', 'key', 'COUNTER_RECEIPT:' || v_payment::text,
            'phone', '+221' || v_phone, 'event_id', v_event, 'shift_id', sh.id,
            'data', COALESCE(public.notif_event_data(v_event), '{}'::jsonb) || jsonb_build_object(
                'payment_id', v_payment, 'ticket_count', cardinality(v_ids), 'amount', v_amount,
                'reference', upper(left(v_payment::text, 8)))));
        SELECT o.status, o.reason INTO v_rstatus, v_rreason
          FROM public.notification_outbox o WHERE o.idempotency_key = 'COUNTER_RECEIPT:' || v_payment::text || ':SMS';
    END IF;

    RETURN jsonb_build_object('ok', true, 'replayed', false, 'payment_id', v_payment, 'transaction_id', v_tx,
                              'ticket_ids', to_jsonb(v_ids), 'scan_ids', to_jsonb(v_scans), 'amount', v_amount,
                              'shift_id', sh.id, 'event_id', v_event,
                              'receipt_queued', v_rstatus IS NOT NULL AND v_rstatus NOT IN ('SKIPPED', 'CANCELLED'),
                              'receipt_refusal', CASE WHEN v_rstatus = 'SKIPPED' THEN v_rreason END);
END;
$$;
REVOKE ALL ON FUNCTION public.counter_sale(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.counter_sale(jsonb) TO service_role;

-- partner_offline_sales_by_method (nouvelle, lecture seule) : [{ method, tickets, amount }] dans l'ordre espèces, Wave,
-- Orange Money, autre ; mêmes billets que finance_partner_summary.cash_sales (ventes d'avant ce lot : espèces)
CREATE OR REPLACE FUNCTION public.partner_offline_sales_by_method(p_partner_id uuid, p_event_id uuid)
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT COALESCE(jsonb_agg(jsonb_build_object('method', x.method, 'tickets', x.tickets, 'amount', x.amount)
                              ORDER BY array_position(ARRAY['ESPECES', 'WAVE_DIRECT', 'OM_DIRECT', 'AUTRE'], x.method)), '[]'::jsonb)
      FROM (SELECT COALESCE(p.offline_payment_method::text, 'ESPECES') AS method, count(*) AS tickets, COALESCE(sum(t.price), 0) AS amount
              FROM public.tickets t
              JOIN public.events e ON e.id = t.event_id
              JOIN public.payments p ON p.id = t.payment_id
             WHERE e.partner_id = p_partner_id AND (p_event_id IS NULL OR t.event_id = p_event_id)
               AND t.price > 0 AND t.status IN ('VALIDE', 'UTILISE')
               AND NOT p.is_platform_payment AND p.status::text = 'SUCCESS'
             GROUP BY 1) x;
$$;
REVOKE ALL ON FUNCTION public.partner_offline_sales_by_method(uuid, uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.partner_offline_sales_by_method(uuid, uuid) TO service_role;

-- ----------------------------------------------------------------------------
-- Recopie : pilotage_compute_cash (20261111000005_lot9quater_argent.sql, dernière définition). La caisse ne compte
-- que les espèces : cash_collected = Σ des paiements EN ESPÈCES rattachés (égal à expected_cash_total, invariants
-- (h) et (l)) ; Wave et Orange Money reçus au guichet à part, dans other_collected (caisse, contrôleur ignoré,
-- totaux). Ventes d'avant ce lot : toutes en espèces, rien ne change pour elles. Lecture seule ; droits inchangés.
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.pilotage_compute_cash(p_event uuid)
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    WITH sh AS (
        SELECT s.id, s.controller_id, s.status::text AS status, s.opened_at, s.closed_at,
               s.opening_float_amount, s.expected_cash_total, s.declared_cash_total, s.discrepancy_amount,
               s.discrepancy_justification, s.closing_confirmed_by_pin, s.discrepancy_validated_at,
               public.pilotage_display_name(u.first_name, u.last_name) AS controller_name,
               COALESCE(p.collected, 0) AS collected,
               COALESCE(p.other_collected, 0) AS other_collected,
               COALESCE(p.scan_n, 0) AS scan_n, COALESCE(p.scan_amount, 0) AS scan_amount,
               COALESCE(p.counter_n, 0) AS counter_n, COALESCE(p.counter_amount, 0) AS counter_amount
          FROM public.controller_shifts s
          LEFT JOIN public.users u ON u.id = s.controller_id
          LEFT JOIN LATERAL (
              SELECT sum(pay.amount) FILTER (WHERE pay.payment_method = 'ESPECES') AS collected,
                     COALESCE(sum(pay.amount) FILTER (WHERE pay.payment_method IS DISTINCT FROM 'ESPECES'), 0) AS other_collected,
                     count(*) FILTER (WHERE pay.metadata->>'source' = 'COUNTER_SALE') AS counter_n,
                     COALESCE(sum(pay.amount) FILTER (WHERE pay.metadata->>'source' = 'COUNTER_SALE'), 0) AS counter_amount,
                     count(*) FILTER (WHERE pay.metadata->>'source' IS DISTINCT FROM 'COUNTER_SALE') AS scan_n,
                     COALESCE(sum(pay.amount) FILTER (WHERE pay.metadata->>'source' IS DISTINCT FROM 'COUNTER_SALE'), 0) AS scan_amount
                FROM public.payments pay
               WHERE pay.shift_id = s.id AND NOT pay.is_platform_payment AND pay.status::text = 'SUCCESS'
          ) p ON TRUE
         WHERE s.event_id = p_event
    )
    SELECT jsonb_build_object(
        'shifts', COALESCE((
            SELECT jsonb_agg(jsonb_build_object(
                       'id', sh.id,
                       'controller_id', sh.controller_id,
                       'controller_name', sh.controller_name,
                       'status', sh.status,
                       'opened_at', sh.opened_at,
                       'closed_at', sh.closed_at,
                       'opening_float', sh.opening_float_amount,
                       'cash_collected', sh.collected,
                       'other_collected', sh.other_collected,
                       'expected', sh.expected_cash_total,
                       'declared', CASE WHEN sh.status = 'OUVERT' THEN NULL ELSE sh.declared_cash_total END,
                       'difference', CASE WHEN sh.status = 'OUVERT' THEN NULL ELSE sh.discrepancy_amount END,
                       'justification', sh.discrepancy_justification,
                       'pin_cosigned', COALESCE(sh.closing_confirmed_by_pin, false),
                       'discrepancy_validated_at', sh.discrepancy_validated_at,
                       'scan_count', sh.scan_n,
                       'scan_amount', sh.scan_amount,
                       'counter_count', sh.counter_n,
                       'counter_amount', sh.counter_amount)
                   ORDER BY sh.opened_at, sh.id)
              FROM sh), '[]'::jsonb),
        'by_controller', COALESCE((
            SELECT jsonb_agg(jsonb_build_object(
                       'controller_id', x.controller_id,
                       'name', x.name,
                       'cash_collected', x.collected,
                       'shifts', x.n,
                       'open_shifts', x.open_n)
                   ORDER BY x.collected DESC, x.controller_id)
              FROM (SELECT controller_id, max(controller_name) AS name, sum(collected) AS collected, count(*) AS n,
                           count(*) FILTER (WHERE status = 'OUVERT') AS open_n
                      FROM sh GROUP BY controller_id) x), '[]'::jsonb),
        'totals', jsonb_build_object(
            'cash_collected', COALESCE((SELECT sum(collected) FROM sh), 0),
            'other_collected', COALESCE((SELECT sum(other_collected) FROM sh), 0),
            'open', (SELECT count(*) FROM sh WHERE status = 'OUVERT'),
            'closed', (SELECT count(*) FROM sh WHERE status <> 'OUVERT'),
            'difference', COALESCE((SELECT sum(discrepancy_amount) FROM sh WHERE status <> 'OUVERT'), 0)))
$$;

REVOKE ALL ON FUNCTION public.pilotage_compute_cash(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.pilotage_compute_cash(uuid) TO service_role;

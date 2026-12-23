-- ============================================================================
-- Lot B3 (C1, 1 sur 3) — F4 : le client ne lit plus qui paie son remboursement
-- (docs/audit/c1-lecture-directe.md § 3 ; décision de Fallou du 23/12 : le client voit le motif et le montant, jamais le
-- payeur)
--
-- Avant : le payeur choisi par l'équipe était collé au motif, en toutes lettres. Le client le lisait dans
-- orders.cancel_reason, order_state_history.note, sur sa page de commande, et dans ses avis ; la copie d'un avis
-- (notifications.metadata) portait aussi « payer » et « partner_amount ».
-- Après : le payeur est dans orders.refund_payer (fermée au client depuis le lot 12d), au journal de l'administration et
-- dans l'avis de l'établissement, nulle part ailleurs.
--
--   1. order_admin_cancel, order_absence_decide : le motif est écrit tel que l'équipe l'a saisi ;
--   2. private.order_close_apply : le journal garde le payeur (le motif ne le porte plus) ; montants et écritures inchangés ;
--   3. order_notify : « payer » et « partner_amount » retirés des avis de toute personne autre que l'établissement ;
--   4. lignes déjà écrites : motif, historique et avis du client nettoyés, mention entière ou coupée ; payeur reporté dans orders.refund_payer s'il y
--      manque et qu'un remboursement a eu lieu. Le journal et refunds.reason ne changent pas (le client ne les lit pas).
--
-- Rejouable. Ni BEGIN ni COMMIT ; aucun SQL dynamique.
-- ============================================================================


-- ----------------------------------------------------------------------------
-- 1. Motif sans le payeur
-- ----------------------------------------------------------------------------
-- Recopie de la dernière définition (20270310000003_ldroa_argent.sql).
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
        v_fault := NULLIF(p->>'partner_fault', '')::boolean;
    EXCEPTION WHEN others THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_BODY', 'message', 'Indiquez si la faute revient à l’établissement.');
    END;
    IF v_payer IS NOT NULL AND v_payer NOT IN ('ETABLISSEMENT', 'EVENT_VILLAGE') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_PAYER', 'message', 'Choisissez qui prend le remboursement en charge : l’établissement ou Event Village.');
    END IF;
    -- Droits admin A (C8a, Q4) : aucun payeur par défaut. S'il y a quelque chose à rembourser, le choix est obligatoire
    -- (commande verrouillée avant la lecture : un paiement confirmé entre-temps est vu)
    IF v_payer IS NULL AND private.order_admin_allowed(public.try_uuid(p->>'actor_id'), ARRAY['refunds.manage'])
       AND public.order_lock(public.try_uuid(p->>'order_id')) IS NOT NULL
       AND EXISTS (SELECT 1 FROM public.payments pp WHERE pp.order_id = public.try_uuid(p->>'order_id') AND pp.status::text = 'SUCCESS' AND pp.amount > 0) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PAYER_REQUIRED', 'message', 'Choisissez qui prend le remboursement en charge : l’établissement ou Event Village.');
    END IF;
    -- Contre-vérification (mineur 2) : la faute de l'établissement n'est jamais supposée
    IF v_fault IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'FAULT_REQUIRED', 'message', 'Indiquez si la faute revient à l’établissement : oui ou non.');
    END IF;
    -- Lot B3 (F4) : le motif est lu par le client ; le payeur va seulement dans orders.refund_payer (order_close_apply)
    PERFORM set_config('event_village.refund_payer', COALESCE(v_payer, ''), true);
    v_res := public.order_cancel(jsonb_build_object('order_id', p->>'order_id', 'actor_id', p->>'actor_id', 'origin', 'EVENT_VILLAGE',
                                                    'reason', COALESCE(v_reason, ''), 'partner_fault', v_fault));
    PERFORM set_config('event_village.refund_payer', '', true);
    IF COALESCE((v_res->>'ok')::boolean, FALSE) THEN
        RETURN v_res || jsonb_build_object('payer', CASE WHEN COALESCE((v_res->>'refund_amount')::numeric, 0) > 0 THEN v_payer END);
    END IF;
    RETURN v_res;
END;
$$;

-- Recopie de la dernière définition (20270310000003_ldroa_argent.sql).
CREATE OR REPLACE FUNCTION public.order_absence_decide(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_order_id uuid := public.try_uuid(p->>'order_id');
    v_actor    uuid := public.try_uuid(p->>'actor_id');
    v_decision text := upper(COALESCE(p->>'decision', ''));
    v_reason   text := NULLIF(left(btrim(regexp_replace(COALESCE(p->>'reason', ''), '[[:cntrl:]]', ' ', 'g')), 300), '');
    v_preview  boolean := COALESCE(jsonb_typeof(p->'preview') = 'boolean' AND (p->>'preview')::boolean, FALSE);
    v_pct      integer;
    v_amount   numeric := 0;
    v_paid     numeric := 0;
    v_role     text;
    o          record;
    v_res      jsonb;
    v_payer    text := upper(NULLIF(btrim(COALESCE(p->>'payer', '')), ''));
    v_partner  numeric := 0;
    v_motive   text;
BEGIN
    IF NOT private.order_admin_allowed(v_actor, ARRAY['refunds.manage']) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'FORBIDDEN', 'message', 'Vous n’avez pas le droit de décider pour cette commande.');
    END IF;
    IF v_decision NOT IN ('TOUT', 'PART', 'RIEN') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_DECISION', 'message', 'Choisissez : rembourser tout, une part, ou rien.');
    END IF;
    IF v_payer IS NOT NULL AND v_payer NOT IN ('ETABLISSEMENT', 'EVENT_VILLAGE') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_PAYER', 'message', 'Choisissez qui prend le remboursement en charge : l’établissement ou Event Village.');
    END IF;
    -- Droits admin A (C8a, Q4) : aucun payeur par défaut, le choix est demandé plus bas s'il y a un montant à rendre
    BEGIN
        v_pct := CASE v_decision WHEN 'TOUT' THEN 100 WHEN 'RIEN' THEN 0 ELSE (p->>'percent')::int END;
    EXCEPTION WHEN others THEN
        v_pct := NULL;
    END;
    IF v_decision = 'PART' AND (v_pct IS NULL OR v_pct NOT BETWEEN 1 AND 99 OR (p->>'percent') !~ '^[0-9]+$') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_PERCENT', 'message', 'Indiquez la part rendue, de 1 à 99 %.');
    END IF;
    IF v_order_id IS NULL OR public.order_lock(v_order_id) IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ORDER_NOT_FOUND', 'message', 'Commande introuvable.');
    END IF;
    SELECT * INTO o FROM public.orders WHERE id = v_order_id FOR UPDATE;
    IF o.absent_decided_at IS NOT NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ALREADY_DECIDED', 'message', 'Une décision a déjà été prise pour cette absence.');
    END IF;
    IF o.order_state <> 'EN_ROUTE' OR o.absent_reported_at IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NO_ABSENCE', 'message', 'Cette commande n’attend pas de décision : elle est remise, close ou le client n’est pas signalé absent.');
    END IF;
    IF o.absent_escalated_at IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ABSENCE_WAITING', 'message',
            format('Le livreur attend encore le client jusqu’à %s : décidez après.', to_char(o.absent_wait_until AT TIME ZONE 'Africa/Dakar', 'HH24:MI')));
    END IF;
    -- Montant rendu : même calcul que order_refund_payment, paiement par paiement encaissé
    SELECT COALESCE(sum(round(pp.amount * v_pct / 100.0)), 0), COALESCE(sum(pp.amount), 0) INTO v_amount, v_paid
      FROM public.payments pp WHERE pp.order_id = o.id AND pp.status::text = 'SUCCESS'
       AND NOT EXISTS (SELECT 1 FROM public.cashouts c WHERE c.idempotency_key = 'REFUND-ORDER-' || pp.id::text);
    -- P1 : part reprise sur les ventes de l'établissement s'il prend en charge (même calcul que order_refund_payment)
    SELECT COALESCE(sum(LEAST(round((COALESCE(pp.facial_amount, 0) - COALESCE(NULLIF(pp.metadata->>'commission_amount', '')::numeric, 0)) * v_pct / 100.0),
                              round(pp.amount * v_pct / 100.0))), 0) INTO v_partner
      FROM public.payments pp WHERE pp.order_id = o.id AND pp.status::text = 'SUCCESS'
       AND NOT EXISTS (SELECT 1 FROM public.cashouts c WHERE c.idempotency_key = 'REFUND-ORDER-' || pp.id::text);
    IF v_preview THEN
        RETURN jsonb_build_object('ok', true, 'preview', true, 'order_id', o.id, 'decision', v_decision, 'percent', v_pct,
                                  'refund_amount', v_amount, 'paid', v_paid, 'default_payer', NULL,
                                  'partner_amount', v_partner);
    END IF;
    IF v_reason IS NULL OR length(v_reason) < 5 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez le motif : il est envoyé au client et à l’établissement.');
    END IF;
    IF NOT (p ? 'expected_amount') OR (p->>'expected_amount') !~ '^[0-9]+(\.0+)?$' OR (p->>'expected_amount')::numeric <> v_amount THEN
        RETURN jsonb_build_object('ok', false, 'code', 'AMOUNT_CHANGED', 'refund_amount', v_amount,
            'message', format('Le montant rendu est maintenant de %s F CFA : vérifiez-le puis confirmez de nouveau.',
                              replace(to_char(v_amount, 'FM999G999G999'), ',', ' ')));
    END IF;
    IF v_amount > 0 AND v_payer IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PAYER_REQUIRED', 'message', 'Choisissez qui prend le remboursement en charge : l’établissement ou Event Village.');
    END IF;
    v_role := private.order_admin_role(v_actor);
    -- P1 : rien à rembourser, aucun payeur
    IF v_amount <= 0 THEN
        v_payer := NULL;
    END IF;
    -- Lot B3 (F4) : le motif est lu par le client ; le payeur va seulement dans orders.refund_payer (order_close_apply)
    v_motive := 'Client absent : ' || v_reason;
    PERFORM set_config('event_village.order_flow', 'on', true);
    PERFORM set_config('event_village.refund_payer', COALESCE(v_payer, ''), true);
    UPDATE public.orders SET absent_decision = v_decision, absent_decided_at = now(), absent_decided_by = v_actor, updated_at = now()
     WHERE id = o.id;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, new_value, metadata)
    VALUES (v_actor, v_role, 'ORDER_ABSENCE_DECIDED', 'orders', o.id,
            jsonb_build_object('decision', v_decision, 'percent', v_pct, 'refund_amount', v_amount, 'payer', v_payer,
                               'partner_amount', CASE WHEN v_payer = 'ETABLISSEMENT' THEN v_partner ELSE 0 END),
            jsonb_build_object('reason', v_reason));
    v_res := private.order_close_apply(o.id, 'NON_RETIREE', 'EVENT_VILLAGE', v_actor, v_role,
                                       v_motive, v_pct, FALSE, 'ABSENT');
    PERFORM set_config('event_village.refund_payer', '', true);
    RETURN v_res || jsonb_build_object('decision', v_decision, 'percent', v_pct, 'payer', v_payer);
END;
$$;


-- ----------------------------------------------------------------------------
-- 2. Le journal garde le payeur
-- ----------------------------------------------------------------------------
-- Recopie de la dernière définition (20261228000003_l12d_absence_signalement.sql).
CREATE OR REPLACE FUNCTION private.order_close_apply(p_order_id uuid, p_state text, p_origin text, p_actor uuid, p_role text,
                                                    p_reason text, p_percent numeric, p_fault boolean DEFAULT FALSE,
                                                    p_notice text DEFAULT NULL)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    o         record;
    v_pay     record;
    v_cashout uuid;
    v_ids     uuid[] := ARRAY[]::uuid[];
    v_refund  numeric := 0;
    v_extra   jsonb;
    v_shown   text;
    -- Lot 12d (P1) : payeur choisi par l'équipe (réglage de la transaction ; absent pour les autres fins)
    v_payer   text := NULLIF(current_setting('event_village.refund_payer', true), '');
    v_partner numeric := 0;
BEGIN
    SELECT * INTO o FROM public.orders WHERE id = p_order_id FOR UPDATE;
    FOR v_pay IN SELECT id FROM public.payments WHERE order_id = o.id AND status::text = 'SUCCESS' ORDER BY paid_at, id LOOP
        v_cashout := private.order_refund_payment(v_pay.id, p_percent, p_reason);
        IF v_cashout IS NOT NULL THEN
            v_ids := v_ids || v_cashout;
        END IF;
    END LOOP;
    SELECT COALESCE(sum(f.amount), 0) INTO v_refund
      FROM public.refunds f JOIN public.payments pp ON pp.id = f.payment_id
     WHERE pp.order_id = o.id AND f.settlement = 'PLATEFORME' AND f.refund_transaction_id LIKE 'REFUND-ORDER-%';
    SELECT COALESCE(sum(f.facial_part), 0) INTO v_partner
      FROM public.refunds f JOIN public.payments pp ON pp.id = f.payment_id
     WHERE pp.order_id = o.id AND f.settlement = 'PLATEFORME' AND f.refund_transaction_id LIKE 'REFUND-ORDER-%';

    -- Produits préparés d'une commande non retirée : rien n'est rendu au stock
    IF p_state <> 'NON_RETIREE' THEN
        PERFORM private.order_release_stock(o.id);
    END IF;
    PERFORM set_config('event_village.order_flow', 'on', true);
    UPDATE public.orders
       SET order_state = p_state, cancel_origin = p_origin, cancel_reason = p_reason, cancelled_by = p_actor,
           closed_at = now(), partner_fault = COALESCE(p_fault, FALSE),
           refund_percent = CASE WHEN o.paid_goods + o.paid_fees > 0 THEN p_percent END,
           refunded_amount = LEAST(v_refund, paid_goods + paid_fees), hold_expires_at = NULL, response_due_at = NULL,
           code_hash = NULL,
           refund_payer = CASE WHEN v_refund > 0 THEN COALESCE(v_payer, refund_payer) ELSE refund_payer END,
           -- Contre-vérification (T1) : commande jamais transmise à la partenaire, coordonnées masquées tout de suite
           delivery_address = CASE WHEN o.received_at IS NULL THEN NULL ELSE delivery_address END,
           contact_phone = CASE WHEN o.received_at IS NULL THEN NULL ELSE contact_phone END,
           delivery_notes = CASE WHEN o.received_at IS NULL THEN NULL ELSE delivery_notes END,
           delivery_latitude = CASE WHEN o.received_at IS NULL THEN NULL ELSE delivery_latitude END,
           delivery_longitude = CASE WHEN o.received_at IS NULL THEN NULL ELSE delivery_longitude END,
           contact_masked_at = CASE WHEN o.received_at IS NULL THEN COALESCE(contact_masked_at, now()) ELSE contact_masked_at END,
           payment_status = CASE WHEN v_refund > 0 THEN 'REFUND_PENDING'
                                 WHEN o.paid_goods + o.paid_fees > 0 THEN o.payment_status::text
                                 ELSE 'CANCELLED' END::public.payment_status_enum,
           updated_at = now()
     WHERE id = o.id;
    PERFORM private.order_log_state(o.id, o.order_state, p_state, p_actor, p_role, p_reason);
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, new_value, metadata)
    VALUES (p_actor, p_role,
            CASE p_state WHEN 'REFUSEE' THEN 'ORDER_REFUSED' WHEN 'SANS_REPONSE' THEN 'ORDER_UNANSWERED'
                         WHEN 'NON_RETIREE' THEN 'ORDER_NOT_COLLECTED' ELSE 'ORDER_CANCELLED' END,
            'orders', o.id,
            jsonb_build_object('order_state', o.order_state, 'paid', o.paid_goods + o.paid_fees),
            jsonb_build_object('order_state', p_state, 'refunded_amount', v_refund, 'refund_percent', p_percent),
            jsonb_build_object('origin', p_origin, 'reason', p_reason, 'partner_fault', COALESCE(p_fault, FALSE), 'cashout_ids', to_jsonb(v_ids))
                -- Lot B3 (F4) : le motif ne porte plus le payeur ; le journal garde le choix de l'équipe
                || CASE WHEN v_payer IS NOT NULL AND v_refund > 0 THEN jsonb_build_object('payer', v_payer) ELSE '{}'::jsonb END);

    v_shown := CASE WHEN p_notice = 'REGLEMENTE' THEN 'REGLEMENTE'
                    WHEN p_state IN ('REFUSEE', 'SANS_REPONSE') THEN p_state ELSE COALESCE(p_origin, p_state) END;
    v_extra := jsonb_strip_nulls(jsonb_build_object(
        'origin', v_shown, 'refund_amount', v_refund,
        'reason', CASE WHEN p_origin IN ('PARTENAIRE', 'EVENT_VILLAGE') OR p_state = 'REFUSEE' THEN p_reason END));
    IF v_payer IS NOT NULL AND v_refund > 0 THEN
        v_extra := v_extra || jsonb_build_object('payer', v_payer, 'partner_amount', v_partner);
    END IF;
    -- Lot 12d : décision sur un client absent : avis propres (client sur ses 4 canaux, partenaire : cloche et téléphone,
    -- et email quand une somme est reprise sur sa part : T4)
    IF p_notice = 'ABSENT' THEN
        v_extra := v_extra || jsonb_build_object('decision', (SELECT x.absent_decision FROM public.orders x WHERE x.id = o.id));
        PERFORM public.order_notify('ORDER_ABSENCE_DECIDED', o.id, 'CLIENT', v_extra);
        PERFORM public.order_notify('ORDER_ABSENCE_DECIDED_PRO', o.id, 'OWNER', v_extra, NULL,
                                    CASE WHEN v_partner > 0 THEN NULL ELSE ARRAY['IN_APP', 'PUSH'] END);
        RETURN jsonb_build_object('ok', true, 'order_id', o.id, 'order_state', p_state,
                                  'refund_percent', CASE WHEN o.paid_goods + o.paid_fees > 0 THEN p_percent ELSE 0 END,
                                  'refund_amount', v_refund, 'paid', o.paid_goods + o.paid_fees, 'cashout_ids', to_jsonb(v_ids));
    END IF;
    IF p_state = 'NON_RETIREE' THEN
        PERFORM public.order_notify('ORDER_NOT_COLLECTED', o.id, 'CLIENT', v_extra);
        PERFORM public.order_notify('ORDER_CANCELLED_PRO', o.id, 'OWNER', v_extra || jsonb_build_object('origin', 'NON_RETIREE'));
    ELSE
        PERFORM public.order_notify('ORDER_CANCELLED', o.id, 'CLIENT', v_extra);
        -- Refus pour produit réglementé : la partenaire est prévenue aussi (elle n'a pas refusé elle-même)
        IF p_origin IS DISTINCT FROM 'PARTENAIRE' AND (p_state <> 'REFUSEE' OR p_notice = 'REGLEMENTE') THEN
            PERFORM public.order_notify('ORDER_CANCELLED_PRO', o.id, 'OWNER', v_extra);
        END IF;
        IF o.courier_user_id IS NOT NULL THEN
            PERFORM public.order_notify('ORDER_COURIER_CANCELLED', o.id, 'COURIER',
                                        jsonb_strip_nulls(jsonb_build_object('origin', p_notice)), o.courier_user_id::text);
        END IF;
    END IF;
    RETURN jsonb_build_object('ok', true, 'order_id', o.id, 'order_state', p_state,
                              'refund_percent', CASE WHEN o.paid_goods + o.paid_fees > 0 THEN p_percent ELSE 0 END,
                              'refund_amount', v_refund, 'paid', o.paid_goods + o.paid_fees, 'cashout_ids', to_jsonb(v_ids));
END;
$$;


-- ----------------------------------------------------------------------------
-- 3. Avis : le payeur seulement pour l'établissement
-- ----------------------------------------------------------------------------
-- Recopie de la dernière définition (20270310000003_ldroa_argent.sql).
CREATE OR REPLACE FUNCTION public.order_notify(p_type text, p_order_id uuid, p_to text, p_extra jsonb DEFAULT '{}'::jsonb,
                                               p_ref text DEFAULT NULL, p_channels text[] DEFAULT NULL)
RETURNS integer
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user uuid;
    v_req  jsonb;
BEGIN
    IF p_to = 'CLIENT' THEN
        SELECT o.client_id INTO v_user FROM public.orders o WHERE o.id = p_order_id;
    ELSIF p_to = 'COURIER' THEN
        SELECT o.courier_user_id INTO v_user FROM public.orders o WHERE o.id = p_order_id;
    ELSE
        SELECT pa.user_id INTO v_user FROM public.orders o JOIN public.partners pa ON pa.id = o.partner_id WHERE o.id = p_order_id;
    END IF;
    IF v_user IS NULL THEN
        RETURN 0;
    END IF;
    v_req := jsonb_build_object(
        'type', p_type, 'key', p_type || ':' || p_order_id::text || ':' || v_user::text || COALESCE(':' || p_ref, ''),
        'user_id', v_user,
        'data', COALESCE(public.order_notif_data(p_order_id), '{}'::jsonb) || jsonb_build_object('recipient_role', p_to)
                -- Lot B3 (F4) : la copie d'un avis (notifications.metadata) est lue par son destinataire ; le payeur du
                -- remboursement et la part reprise à l'établissement ne vont qu'à l'établissement
                || (COALESCE(p_extra, '{}'::jsonb) - CASE WHEN p_to = 'OWNER' THEN ARRAY[]::text[] ELSE ARRAY['payer', 'partner_amount'] END));
    IF p_channels IS NOT NULL THEN
        v_req := v_req || jsonb_build_object('channels', to_jsonb(p_channels));
    END IF;
    -- Droits admin A (I-3) : le livreur sait que c'est Event Village qui a annulé la commande
    IF p_type = 'ORDER_COURIER_CANCELLED'
       AND EXISTS (SELECT 1 FROM public.orders x WHERE x.id = p_order_id AND x.cancel_origin = 'EVENT_VILLAGE') THEN
        v_req := jsonb_set(v_req, '{data,by}', '"ADMIN"'::jsonb);
    END IF;
    RETURN COALESCE(public.notif_enqueue(v_req), 0);
END;
$$;


-- ----------------------------------------------------------------------------
-- 4. Lignes déjà écrites
-- ----------------------------------------------------------------------------
-- Deux fonctions retirées juste après l'appel. La mention est cherchée en fin de motif, et seulement pour une fin décidée
-- par Event Village : un motif écrit par un client ou un établissement n'est jamais touché. Deux formes :
--   entière ;
--   coupée (contre-vérification, I-1) : la mention était ajoutée après un motif de 300 caractères au plus, puis order_cancel
--   recoupait le tout à 300. Un motif de 300 caractères exactement peut donc finir par « (remboursement à la charge de l’étab ».
--   Cette fin n'est retirée que si elle est le début exact d'une des deux mentions.
-- L'historique est nettoyé d'abord : sa note est le motif coupé à 300 caractères (order_log_state).
CREATE OR REPLACE FUNCTION private.order_payer_strip(p_reason text)
RETURNS text
LANGUAGE plpgsql
IMMUTABLE
SET search_path = public
AS $$
DECLARE
    v_partner  text := ' (remboursement à la charge de l’établissement)';
    v_platform text := ' (remboursement à la charge d’Event Village)';
    v_cut      text;
BEGIN
    IF right(p_reason, length(v_partner)) = v_partner THEN
        RETURN left(p_reason, length(p_reason) - length(v_partner));
    END IF;
    IF right(p_reason, length(v_platform)) = v_platform THEN
        RETURN left(p_reason, length(p_reason) - length(v_platform));
    END IF;
    IF length(p_reason) = 300 THEN
        v_cut := substring(p_reason from ' \(remboursement[^()]*$');
        IF v_cut IS NOT NULL AND (starts_with(v_partner, v_cut) OR starts_with(v_platform, v_cut)) THEN
            RETURN left(p_reason, 300 - length(v_cut));
        END IF;
    END IF;
    RETURN p_reason;
END;
$$;
REVOKE ALL ON FUNCTION private.order_payer_strip(text) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION private.order_payer_cleanup()
RETURNS void
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_mark text := ' \(remboursement à la charge (de l’établissement|d’Event Village)\)';
BEGIN
    PERFORM set_config('event_village.order_flow', 'on', true);
    UPDATE public.order_state_history h
       SET note = NULLIF(left(x.clean, 300), '')
      FROM (SELECT o.id, o.cancel_reason, private.order_payer_strip(o.cancel_reason) AS clean
              FROM public.orders o WHERE o.cancel_origin = 'EVENT_VILLAGE' AND o.cancel_reason IS NOT NULL) x
     WHERE x.id = h.order_id AND x.clean <> x.cancel_reason AND h.note = left(x.cancel_reason, 300);
    -- Payeur reporté s'il manque et qu'une somme a été rendue ; une mention coupée avant « de » ou « d’ » ne le dit plus
    UPDATE public.orders o
       SET refund_payer = CASE WHEN o.refund_payer IS NULL AND o.refunded_amount > 0
                               THEN CASE WHEN starts_with(substr(x.cancel_reason, length(x.clean) + 1), ' (remboursement à la charge de') THEN 'ETABLISSEMENT'
                                         WHEN starts_with(substr(x.cancel_reason, length(x.clean) + 1), ' (remboursement à la charge d’') THEN 'EVENT_VILLAGE' END
                               ELSE o.refund_payer END,
           cancel_reason = x.clean
      FROM (SELECT s.id, s.cancel_reason, private.order_payer_strip(s.cancel_reason) AS clean
              FROM public.orders s WHERE s.cancel_origin = 'EVENT_VILLAGE' AND s.cancel_reason IS NOT NULL) x
     WHERE x.id = o.id AND x.clean <> x.cancel_reason;
    -- Avis : le texte porte le motif sans espace autour, fini par un point s'il n'a pas déjà sa ponctuation
    UPDATE public.notifications n
       SET content = regexp_replace(
                         CASE WHEN x.clean <> x.reason
                              THEN replace(replace(n.content, btrim(x.reason) || '.', x.clean || CASE WHEN x.clean ~ '[.!?…]$' THEN '' ELSE '.' END),
                                           btrim(x.reason), x.clean)
                              ELSE n.content END, v_mark, '', 'g'),
           metadata = (n.metadata - ARRAY['payer', 'partner_amount'])
                      || CASE WHEN x.reason IS NOT NULL THEN jsonb_build_object('reason', regexp_replace(x.clean, v_mark, '', 'g')) ELSE '{}'::jsonb END
      FROM (SELECT s.id, s.metadata->>'reason' AS reason, private.order_payer_strip(s.metadata->>'reason') AS clean
              FROM public.notifications s WHERE s.metadata ? 'order_id' AND s.metadata->>'recipient_role' = 'CLIENT') x
     WHERE x.id = n.id
       AND (n.metadata ?| ARRAY['payer', 'partner_amount'] OR n.content ~ v_mark OR x.reason ~ v_mark OR x.clean <> x.reason);
    UPDATE public.notification_outbox b
       SET template_data = (b.template_data - ARRAY['payer', 'partner_amount'])
                           || CASE WHEN x.reason IS NOT NULL THEN jsonb_build_object('reason', regexp_replace(x.clean, v_mark, '', 'g')) ELSE '{}'::jsonb END
      FROM (SELECT s.id, s.template_data->>'reason' AS reason, private.order_payer_strip(s.template_data->>'reason') AS clean
              FROM public.notification_outbox s WHERE s.template_data ? 'order_id' AND s.template_data->>'recipient_role' = 'CLIENT') x
     WHERE x.id = b.id
       AND (b.template_data ?| ARRAY['payer', 'partner_amount'] OR x.reason ~ v_mark OR x.clean <> x.reason);
    PERFORM set_config('event_village.order_flow', '', true);
END;
$$;
REVOKE ALL ON FUNCTION private.order_payer_cleanup() FROM PUBLIC, anon, authenticated;

SELECT private.order_payer_cleanup();
DROP FUNCTION private.order_payer_cleanup();
DROP FUNCTION private.order_payer_strip(text);

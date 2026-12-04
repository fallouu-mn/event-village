-- ============================================================================
-- EVENT VILLAGE — contre-vérification du lot 13b : paiement reçu quand l'événement n'est plus disponible
-- ============================================================================
-- Décision de Fallou (04/12/2026, limite 1 de docs/audit-13b.md refusée) : un paiement de mise en avant confirmé alors
-- que l'événement n'est plus disponible (annulé, retiré, terminé ou déjà commencé) est remboursé en entier par le même
-- chemin que « place plus libre » (refund_request) ; la commande n'est jamais activée (REMBOURSEE, jours rendus, aucune
-- écriture MISE_EN_AVANT) ; l'organisateur reçoit l'avis de remboursement (PAYMENT_REFUND_STARTED, puis REFUND_PAID).
-- Avant : commande activée et écriture au grand livre, puis arrêt par promotion_daily sans remboursement (0 jour montré).
-- Inchangé : un événement qui devient indisponible PENDANT la période arrête la mise en avant sans remboursement.
-- promotion_payment_confirm : recopie de sa dernière définition (20270206000002_l13b_mise_en_avant.sql:616-722), AJOUT
-- SEUL d'un bloc avant le remboursement : motif posé quand l'événement n'est plus PUBLIE ou a commencé.
-- Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

CREATE OR REPLACE FUNCTION public.promotion_payment_confirm(p_payment_id uuid, p_source text)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_pay      record;
    o          record;
    pa         record;
    m          jsonb;
    v_order    uuid;
    v_partner  uuid;
    v_days     jsonb;
    v_blocking text;
    v_cashout  uuid;
BEGIN
    SELECT payment_target::text AS target, metadata INTO v_pay FROM public.payments WHERE id = p_payment_id;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('result', 'NOT_FOUND');
    END IF;
    v_order := public.try_uuid(v_pay.metadata->>'order_id');
    SELECT partner_id INTO v_partner FROM public.promotion_orders WHERE id = v_order;
    IF v_partner IS NOT NULL THEN
        PERFORM 1 FROM public.partners WHERE id = v_partner FOR UPDATE;
    END IF;
    SELECT * INTO v_pay FROM public.payments WHERE id = p_payment_id FOR UPDATE;
    IF v_pay.status::text = 'SUCCESS' THEN
        RETURN jsonb_build_object('result', 'ALREADY_CONFIRMED');
    END IF;
    IF v_pay.status::text IN ('REFUND_PENDING', 'REFUNDED', 'PARTIAL') THEN
        RETURN jsonb_build_object('result', 'REFUND_IN_PROGRESS', 'status', v_pay.status::text);
    END IF;
    IF v_pay.payment_target::text <> 'PROMOTION' THEN
        RETURN jsonb_build_object('result', 'NOT_PROMOTION');
    END IF;
    IF v_pay.status::text NOT IN ('PENDING', 'EXPIRED', 'CANCELLED', 'FAILED') THEN
        RETURN jsonb_build_object('result', 'NOT_CONFIRMABLE', 'status', v_pay.status::text);
    END IF;
    m := COALESCE(v_pay.metadata, '{}'::jsonb);

    PERFORM private.promotion_lock();
    PERFORM private.promotion_release_stale();
    SELECT * INTO o FROM public.promotion_orders WHERE id = v_order AND payment_id = p_payment_id FOR UPDATE;

    IF NOT FOUND THEN
        v_blocking := 'commande de mise en avant introuvable';
    ELSIF v_pay.amount <> (m->>'amount')::numeric OR v_pay.amount <> o.list_price THEN
        v_blocking := 'montant différent de celui de la demande';
    ELSIF o.status = 'EN_ATTENTE' THEN
        v_blocking := NULL;
    ELSIF o.status = 'LIBEREE' THEN
        IF o.start_day < private.promotion_today() THEN
            v_blocking := 'emplacement plus libre : la période a commencé avant la confirmation du paiement';
        ELSE
            v_days := private.promotion_days_refusal(o.event_id, o.start_day, o.end_day);
            IF v_days IS NOT NULL THEN
                v_blocking := CASE WHEN v_days->>'code' = 'EVENT_ALREADY_PROMOTED'
                                   THEN 'paiement en double : l’événement est déjà mis en avant ces jours-là'
                                   ELSE 'emplacement plus libre : jour complet à la réception du paiement' END;
            ELSE
                PERFORM private.promotion_days_take(o.id, o.event_id, o.start_day, o.end_day);
            END IF;
        END IF;
    ELSE
        v_blocking := 'paiement en double : commande déjà traitée';
    END IF;

    -- Contre-vérification 13b (ajout, décision de Fallou) : événement plus disponible à la réception du paiement (annulé,
    -- retiré, terminé ou déjà commencé) : remboursé en entier comme une place plus libre, commande jamais activée
    IF v_blocking IS NULL AND (NOT EXISTS (SELECT 1 FROM public.events e WHERE e.id = o.event_id AND e.status::text = 'PUBLIE')
                               OR public.event_start_at(o.event_id) <= now()) THEN
        v_blocking := 'événement plus disponible à la réception du paiement (annulé, retiré ou déjà commencé)';
    END IF;

    IF v_blocking IS NOT NULL THEN
        IF o.id IS NOT NULL THEN
            UPDATE public.promotion_orders SET status = 'REMBOURSEE', updated_at = now() WHERE id = o.id AND status IN ('EN_ATTENTE', 'LIBEREE');
            DELETE FROM public.promotion_days WHERE order_id = o.id;
        END IF;
        UPDATE public.payments
           SET status = 'REFUND_PENDING', provider_status = 'SUCCESS', provider_final = TRUE, paid_at = now(),
               confirmed_source = p_source, metadata = metadata || jsonb_build_object('refund_reason', v_blocking)
         WHERE id = p_payment_id;
        v_cashout := public.refund_request(p_payment_id, 'Mise en avant : ' || v_blocking, 'REFUND');
        INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
        VALUES (NULL, 'SYSTEM', 'PROMOTION_PAYMENT_REFUNDED', 'events', public.try_uuid(m->>'event_id'),
                jsonb_build_object('payment_id', p_payment_id, 'order_id', o.id, 'amount', v_pay.amount, 'reason', v_blocking, 'source', p_source));
        RETURN jsonb_build_object('result', 'REFUND_REQUIRED', 'reason', v_blocking, 'cashout_id', v_cashout);
    END IF;

    UPDATE public.payments
       SET status = 'SUCCESS', provider_status = 'SUCCESS', provider_final = TRUE, paid_at = now(), confirmed_source = p_source
     WHERE id = p_payment_id;
    UPDATE public.promotion_orders
       SET status = 'ACTIVE', amount_paid = v_pay.amount, activated_at = now(), updated_at = now()
     WHERE id = o.id;

    -- Compte « mise en avant » du grand livre : montant payé, une écriture par paiement (clé unique)
    SELECT id, user_id INTO pa FROM public.partners WHERE id = o.partner_id;
    PERFORM public.fin_ledger_credit(pa.user_id, 'MISE_EN_AVANT', pa.id, 'MISE_EN_AVANT', v_pay.amount, now(),
        jsonb_build_object('payment_id', p_payment_id, 'event_id', o.event_id), 'MISE_EN_AVANT-' || p_payment_id::text,
        format('Mise en avant du %s au %s', private.promotion_day_text(o.start_day), private.promotion_day_text(o.end_day)));

    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, new_value, metadata)
    VALUES (NULL, 'SYSTEM', 'PROMOTION_PAID', 'events', o.event_id,
            jsonb_build_object('order_id', o.id, 'start_day', o.start_day, 'end_day', o.end_day, 'plan', o.plan_code),
            jsonb_build_object('payment_id', p_payment_id, 'amount', v_pay.amount, 'source', p_source));
    RETURN jsonb_build_object('result', 'CONFIRMED', 'order_id', o.id, 'start_day', o.start_day, 'end_day', o.end_day);
END;
$$;
REVOKE ALL ON FUNCTION public.promotion_payment_confirm(uuid, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.promotion_payment_confirm(uuid, text) TO service_role;

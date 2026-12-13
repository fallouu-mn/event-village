-- Lot UX-A (« les mots et les messages », audit UX §4.3-4.4 et §3 A) : les avis disent le fait juste,
-- une seule fois, avec la donnée qui le prouve. Aucune écriture d'argent n'est touchée : seules des
-- conditions de mise en file et des données d'avis changent, dans des fonctions d'avis existantes
-- (recopies déclarées dans tests/helpers/recopies-declarees.ts, lot « uxa »).
--
-- 1. public.notif_payments_other_success : plus d'avis générique de paiement confirmé quand l'avis
--    métier de la même cible annonce déjà le même paiement (salle, table, premier paiement de commande).
-- 2. private.notif_payment_not_completed + private.payment_cart_key : l'échec d'un paiement de mise en
--    avant ou de table d'événement prévient enfin le payeur (la mise en avant était exclue ; la table
--    d'événement est nommée EVENT_TABLE dans les données de l'avis).
-- 3. public.notif_cashouts_notify : le motif codé du versement refusé voyage dans les données de l'avis
--    de refus de retrait (le SMS du catalogue l'affiche en libellé court quand il est lisible).
-- 4. public.content_report_handle : le refus d'un signalement se dit « Refusé » (glossaire).
-- 5. private.subscription_offer_guard : la même coquille « nouvelles offres » corrigée dans le message
--    de refus de publication (le texte reconnu mot pour mot par lib/api/public-error.ts suit le même lot).
--
-- Privilèges inchangés : une recopie garde ceux de la définition précédente.

-- 1. Paiement confirmé générique : supprimé quand l’avis métier annonce déjà le même paiement (§4.3).
CREATE OR REPLACE FUNCTION public.notif_payments_other_success()
RETURNS trigger
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = NEW.client_id) THEN
        RETURN NEW;
    END IF;
    -- Lot UX-A (§4.3) : cible déjà annoncée par son avis métier au même moment — pas de doublon générique.
    -- Salle et table : l'avis de confirmation ou de solde payé suit dans la même transaction.
    -- Commande : le premier paiement est annoncé par l'avis de commande reçue qui suit.
    -- Restent ici : l'abonnement (SMS unique de l'activation), la mise en avant (aucun avis au paiement),
    -- le solde de commande (aucun avis métier au paiement du solde) et les autres cibles.
    IF NEW.payment_target::text IN ('HALL_RESERVATION', 'TABLE_RESERVATION') THEN
        RETURN NEW;
    END IF;
    IF NEW.payment_target::text = 'ORDER' AND COALESCE(NEW.metadata->>'part', 'PREMIER') = 'PREMIER' THEN
        RETURN NEW;
    END IF;
    PERFORM public.notif_enqueue(jsonb_build_object(
        'type', 'PAYMENT_SUCCESS',
        'key', 'PAYMENT_SUCCESS:' || NEW.id::text,
        'user_id', NEW.client_id,
        'data', jsonb_build_object('payment_id', NEW.id, 'amount', NEW.amount, 'payment_target', NEW.payment_target::text)
    ));
    RETURN NEW;
END;
$$;

-- 2. Clé de panier d’un paiement non abouti : branche pour les mises en avant (§4.4).
CREATE OR REPLACE FUNCTION private.payment_cart_key(p_payment uuid)
RETURNS text
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT CASE p.payment_target::text
               WHEN 'TICKET' THEN 'T:' || p.client_id::text || ':' || COALESCE(p.event_id::text, '-') || ':' || md5(COALESCE(
                   (SELECT string_agg(r.category_id::text || ':' || r.quantity, ',' ORDER BY r.category_id::text)
                      FROM public.stock_reservations r WHERE r.payment_id = p.id), p.id::text))
               WHEN 'ORDER' THEN 'O:' || COALESCE(p.order_id::text, p.id::text)
               WHEN 'HALL_RESERVATION' THEN 'H:' || COALESCE(p.hall_reservation_id::text, p.id::text)
               WHEN 'TABLE_RESERVATION' THEN 'R:' || COALESCE(p.table_reservation_id::text, p.id::text)
               WHEN 'SUBSCRIPTION' THEN 'S:' || p.client_id::text || ':' || COALESCE(p.subscription_plan_id::text, '-') || ':'
                                        || to_char(p.created_at AT TIME ZONE 'Africa/Dakar', 'YYYY-MM-DD')
               WHEN 'PROMOTION' THEN 'P:' || COALESCE(p.metadata->>'target_id', p.id::text)
               ELSE 'X:' || p.id::text
           END
      FROM public.payments p
     WHERE p.id = p_payment AND p.client_id IS NOT NULL AND p.is_platform_payment
$$;

-- 3. Paiement non abouti : mise en avant et table d’événement préviennent le payeur (§4.4).
CREATE OR REPLACE FUNCTION private.notif_payment_not_completed()
RETURNS trigger
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_cart   text := private.payment_cart_key(NEW.id);
    v_target text := NEW.payment_target::text;
    v_data   jsonb;
    v_number text;
BEGIN
    -- Lot UX-A (§4.4) : un paiement de table d'événement garde la cible TICKET en base (metadata.event_table) ;
    -- l'avis le nomme pour ce qu'il est. La clé de panier, elle, ne change pas.
    IF v_target = 'TICKET' AND NEW.metadata ? 'event_table' THEN
        v_target := 'EVENT_TABLE';
    END IF;
    IF v_cart IS NULL OR v_target NOT IN ('TICKET', 'EVENT_TABLE', 'ORDER', 'HALL_RESERVATION', 'TABLE_RESERVATION', 'SUBSCRIPTION', 'PROMOTION') THEN
        RETURN NULL;
    END IF;
    IF EXISTS (SELECT 1 FROM public.payments y
                WHERE y.id <> NEW.id AND y.client_id = NEW.client_id AND y.status::text IN ('SUCCESS', 'PARTIAL')
                  AND COALESCE(y.paid_at, y.updated_at) >= NEW.created_at
                  AND private.payment_cart_key(y.id) = v_cart) THEN
        RETURN NULL;
    END IF;
    v_data := jsonb_build_object('payment_id', NEW.id, 'target', v_target, 'amount', NEW.amount);
    IF v_target IN ('TICKET', 'EVENT_TABLE') AND NEW.event_id IS NOT NULL THEN
        v_data := v_data || COALESCE(public.notif_event_data(NEW.event_id), jsonb_build_object('event_id', NEW.event_id));
    ELSIF v_target = 'ORDER' AND NEW.order_id IS NOT NULL THEN
        SELECT o.order_number INTO v_number FROM public.orders o WHERE o.id = NEW.order_id;
        v_data := v_data || jsonb_strip_nulls(jsonb_build_object('order_id', NEW.order_id, 'order_number', v_number));
    ELSIF v_target = 'HALL_RESERVATION' AND NEW.hall_reservation_id IS NOT NULL THEN
        v_data := v_data || jsonb_build_object('reservation_id', NEW.hall_reservation_id);
    ELSIF v_target = 'TABLE_RESERVATION' AND NEW.table_reservation_id IS NOT NULL THEN
        v_data := v_data || jsonb_build_object('reservation_id', NEW.table_reservation_id);
    END IF;
    PERFORM public.notif_enqueue(jsonb_build_object(
        'type', 'PAYMENT_NOT_COMPLETED', 'key', 'PAYMENT_NOT_COMPLETED:' || v_cart,
        'user_id', NEW.client_id, 'event_id', CASE WHEN v_target IN ('TICKET', 'EVENT_TABLE') THEN NEW.event_id END,
        'data', v_data, 'due_at', GREATEST(now() + interval '10 minutes', NEW.created_at + interval '2 hours')));
    RETURN NULL;
END;
$$;

-- 4. Versements : le motif du refus de retrait entre dans les données de l’avis (§4.2).
CREATE OR REPLACE FUNCTION public.notif_cashouts_notify()
RETURNS trigger
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_refund        boolean := NEW.kind IN ('REFUND', 'EVENT_CANCELLATION_REFUND', 'TICKET_REFUND');
    v_status_new    boolean := TG_OP = 'INSERT' OR NEW.status IS DISTINCT FROM OLD.status;
    v_blocked_new   boolean := NEW.status = 'A_ENVOYER' AND NEW.blocked_reason IS NOT NULL
                               AND (TG_OP = 'INSERT' OR OLD.blocked_reason IS NULL);
    -- Lot 9 bis (B1, B11) : retard de plus de 30 minutes posé par cashouts_flag_delayed
    v_delay_new     boolean := TG_OP = 'UPDATE' AND NEW.delay_flagged_at IS NOT NULL AND OLD.delay_flagged_at IS NULL;
    v_event         uuid;
    v_event_data    jsonb := '{}'::jsonb;
    v_partner_user  uuid;
    v_user          uuid;
    v_phone         text;
    v_account_kind  text;
    v_money         jsonb;
    v_day           text := to_char(timezone('Africa/Dakar', now()), 'YYYY-MM-DD');
    -- Lot 9 quater (C1) : frais de l'opérateur retenus sur le remboursement d'un doublon répété
    v_withheld      numeric;
    -- Lot 9 bis (B11) : un seul avis de retard par versement, mis en file en fin de fonction
    v_refund_delayed     boolean := false;
    v_withdrawal_delayed boolean := false;
    -- Lot 9 bis (R30, H1) : paiement remboursé, lu à la création d'un REFUND
    v_pay_amount    numeric;
    v_pay_operator  text;
    v_duplicate_of  text;
    -- Finition 4 : auteur d'un remboursement de billet ; retrait constaté non versé
    v_refund_as     text;
    v_refund_ctx    text;
    v_refund_by     text;
    v_refund_facial numeric;
    v_not_paid      boolean := NEW.provider_status IS NOT DISTINCT FROM 'NON_VERSE';
    -- Lot 10b : réservation de salle du paiement remboursé (avis « Remboursement versé » propre aux salles)
    v_hall_res      uuid;
    -- Lot 11b : réservation de table remboursée (avis de la table, lien vers la réservation)
    v_table_res     uuid;
    -- Lot 12a : commande d'établissement remboursée (avis de la commande)
    v_order_res     uuid;
BEGIN
    IF NOT (v_status_new OR v_blocked_new OR v_delay_new) THEN
        RETURN NEW;
    END IF;

    -- Bénéficiaire : le compte s'il existe encore ; numéro du compte résolu à l'envoi, sinon le numéro
    -- du versement (9 chiffres) pour le SMS.
    IF NEW.beneficiary_user_id IS NOT NULL AND EXISTS (SELECT 1 FROM public.users u WHERE u.id = NEW.beneficiary_user_id) THEN
        v_user := NEW.beneficiary_user_id;
    END IF;
    IF (v_user IS NULL OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_user AND NULLIF(btrim(COALESCE(u.phone, '')), '') IS NOT NULL))
       AND NEW.phone_number ~ '^[0-9]{9}$' THEN
        v_phone := '+221' || NEW.phone_number;
    END IF;

    -- Événement d'un remboursement : celui du paiement, sinon celui du billet.
    IF v_refund THEN
        SELECT p.event_id INTO v_event FROM public.payments p WHERE p.id = NEW.payment_id;
        IF v_event IS NULL AND NEW.ticket_id IS NOT NULL THEN
            SELECT t.event_id INTO v_event FROM public.tickets t WHERE t.id = NEW.ticket_id;
        END IF;
        IF v_event IS NOT NULL THEN
            v_event_data := public.notif_pros_event_data(v_event);
            SELECT pa.user_id INTO v_partner_user
              FROM public.events e JOIN public.partners pa ON pa.id = e.partner_id
             WHERE e.id = v_event;
        END IF;
    ELSE
        SELECT w.account_kind INTO v_account_kind FROM public.withdrawals w WHERE w.id = NEW.withdrawal_id;
    END IF;

    v_money := jsonb_strip_nulls(jsonb_build_object(
        'cashout_id', NEW.id, 'amount', NEW.amount, 'operator', NEW.operator, 'account_kind', v_account_kind));
    IF v_refund THEN
        SELECT p.hall_reservation_id INTO v_hall_res FROM public.payments p
         WHERE p.id = NEW.payment_id AND p.payment_target::text = 'HALL_RESERVATION';
        SELECT p.table_reservation_id INTO v_table_res FROM public.payments p
         WHERE p.id = NEW.payment_id AND p.payment_target::text = 'TABLE_RESERVATION';
        -- Lot 12a : remboursement d'une commande d'établissement (pas une commande de billets)
        SELECT o.id INTO v_order_res FROM public.payments p JOIN public.orders o ON o.id = p.order_id
         WHERE p.id = NEW.payment_id AND p.payment_target::text = 'ORDER' AND o.venue_id IS NOT NULL;
    END IF;

    -- 1. Demande de remboursement d'un billet (création du cashout)
    -- Finition 4 (points 2 et 4) : qui a lancé le remboursement (journal TICKET_REFUND_REQUESTED de ticket_refund_request,
    -- même transaction) : le client (report de plus de 24 h), l'organisatrice, l'administration, ou l'annulation de
    -- l'événement. Lancé par quelqu'un d'autre que le client : SMS et push en plus (le client n'a rien demandé) ; lancé par
    -- le client : l'organisatrice reçoit un avis groupé toutes les 15 minutes, sans nom ni numéro du client.
    IF TG_OP = 'INSERT' AND NEW.kind = 'TICKET_REFUND' THEN
        SELECT a.metadata->>'as', a.metadata->>'context' INTO v_refund_as, v_refund_ctx
          FROM public.audit_logs a
         WHERE a.action = 'TICKET_REFUND_REQUESTED' AND a.object_type = 'tickets' AND a.object_id = NEW.ticket_id
         ORDER BY a.created_at DESC, a.id DESC
         LIMIT 1;
        v_refund_by := CASE WHEN v_refund_ctx = 'CANCELLATION' THEN 'CANCELLATION'
                            WHEN v_refund_as = 'ADMIN' THEN 'ADMIN'
                            WHEN v_refund_as = 'OWNER' THEN 'ORGANIZER'
                            ELSE 'CLIENT' END;
        IF v_user IS NOT NULL THEN
            PERFORM public.notif_enqueue(jsonb_build_object(
                'type', 'REFUND_REQUESTED',
                'key', 'REFUND_REQUESTED:' || NEW.id::text,
                'user_id', v_user,
                'event_id', v_event,
                'data', v_event_data || jsonb_strip_nulls(jsonb_build_object('cashout_id', NEW.id, 'amount', NEW.amount,
                                                                             'operator', NEW.operator, 'by', v_refund_by)),
                'channels', CASE v_refund_by
                                WHEN 'CANCELLATION' THEN jsonb_build_array('IN_APP', 'EMAIL')
                                WHEN 'CLIENT' THEN jsonb_build_array('IN_APP', 'EMAIL', 'PUSH')
                                ELSE jsonb_build_array('IN_APP', 'SMS', 'EMAIL', 'PUSH') END
            ));
        END IF;
        IF v_refund_by = 'CLIENT' AND v_partner_user IS NOT NULL AND v_event IS NOT NULL THEN
            SELECT COALESCE(NULLIF(r.facial_part, 0), NEW.amount) INTO v_refund_facial FROM public.refunds r WHERE r.id = NEW.refund_id;
            PERFORM public.notif_enqueue_grouped(jsonb_build_object(
                'type', 'PARTNER_REFUND_REQUESTS', 'scope', v_event::text || ':' || v_partner_user::text, 'window_minutes', 15,
                'user_id', v_partner_user, 'event_id', v_event, 'data', v_event_data,
                'add', jsonb_build_object('ticket_count', 1, 'amount', COALESCE(v_refund_facial, NEW.amount))));
        END IF;
    END IF;

    -- 1 bis. Lot 9 bis (R30, H1, B11) : paiement encaissé sans billet possible, ou en double du même panier
    --        (payments.metadata.duplicate_of), remboursé : le client est prévenu à la création, avant tout versement.
    -- Lot 10a : le remboursement d'une réservation de salle est annoncé par l'avis de la salle (annulation, délai
    -- dépassé, paiement arrivé trop tard), pas par le texte des billets
    -- Lot 11a : de même pour le remboursement d'une réservation de table
    IF TG_OP = 'INSERT' AND NEW.kind = 'REFUND' AND (v_user IS NOT NULL OR v_phone IS NOT NULL)
       -- Lot 12a : de même pour le remboursement d'une commande (avis de la commande)
       AND v_order_res IS NULL
       AND NOT EXISTS (SELECT 1 FROM public.payments hp WHERE hp.id = NEW.payment_id
                          AND hp.payment_target::text IN ('HALL_RESERVATION', 'TABLE_RESERVATION')) THEN
        SELECT p.amount, p.operator::text, NULLIF(p.metadata->>'duplicate_of', ''),
               NULLIF(p.metadata->>'duplicate_fee_withheld', '')::numeric
          INTO v_pay_amount, v_pay_operator, v_duplicate_of, v_withheld
          FROM public.payments p WHERE p.id = NEW.payment_id;
        PERFORM public.notif_enqueue(jsonb_strip_nulls(jsonb_build_object(
            'type', 'PAYMENT_REFUND_STARTED',
            'key', 'PAYMENT_REFUND_STARTED:' || NEW.id::text,
            'user_id', v_user,
            'phone', v_phone,
            'event_id', v_event,
            'data', v_event_data || jsonb_strip_nulls(jsonb_build_object(
                'cashout_id', NEW.id, 'payment_id', NEW.payment_id, 'amount', COALESCE(v_pay_amount, NEW.amount),
                'operator', COALESCE(NEW.operator::text, v_pay_operator), 'duplicate_of', v_duplicate_of,
                'withheld', CASE WHEN COALESCE(v_withheld, 0) > 0 THEN v_withheld END,
                'refund_amount', CASE WHEN COALESCE(v_withheld, 0) > 0 THEN NEW.amount END))
        )));
    END IF;

    -- 2. Remboursement bloqué (motif posé alors qu'il attend l'envoi)
    IF v_refund AND v_blocked_new THEN
        PERFORM public.notif_enqueue_admins(jsonb_build_object(
            'type', 'ADMIN_REFUND_TO_RETRY',
            'ref', NEW.id::text || ':' || NEW.attempt_count::text || ':BLOQUE',
            'event_id', v_event,
            'data', jsonb_build_object('cashout_id', NEW.id, 'amount', NEW.amount, 'cashout_status', 'BLOQUE',
                                       'blocked_reason', NEW.blocked_reason, 'kind', NEW.kind)
        ));
        INSERT INTO public.admin_signals (kind, ref_id) VALUES ('REFUND_TO_RETRY', NEW.id) ON CONFLICT DO NOTHING;
        IF NEW.kind = 'EVENT_CANCELLATION_REFUND' AND v_partner_user IS NOT NULL THEN
            PERFORM public.notif_enqueue(jsonb_build_object(
                'type', 'CANCEL_REFUNDS_BLOCKED',
                'key', 'CANCEL_REFUNDS_BLOCKED:' || v_event::text || ':' || v_day,
                'user_id', v_partner_user,
                'event_id', v_event,
                'data', v_event_data
            ));
        END IF;
        -- Lot 9 bis (B11) : le bénéficiaire est prévenu du retard, sauf pour une opération simulée (jamais versée)
        IF NEW.blocked_reason <> 'SIMULATED' THEN
            v_refund_delayed := true;
        END IF;
    END IF;

    -- 2 bis. Lot 9 bis (R10, B5) : retrait bloqué (solde, limites du compte, nom manquant)
    IF NOT v_refund AND v_blocked_new AND NEW.blocked_reason <> 'SIMULATED' THEN
        PERFORM public.notif_enqueue_admins(jsonb_build_object(
            'type', 'ADMIN_CASHOUT_TO_RESUME',
            'ref', NEW.id::text || ':' || NEW.attempt_count::text || ':BLOQUE',
            'data', jsonb_build_object('cashout_id', NEW.id, 'amount', NEW.amount, 'kind', NEW.kind,
                                       'cause', 'BLOCKED', 'blocked_reason', NEW.blocked_reason)
        ));
        INSERT INTO public.admin_signals (kind, ref_id) VALUES ('REFUND_TO_RETRY', NEW.id) ON CONFLICT DO NOTHING;
        v_withdrawal_delayed := true;
    END IF;

    -- 2 ter. Lot 9 bis (R1, B1) : versement en retard de plus de 30 minutes, tous types
    IF v_delay_new THEN
        PERFORM public.notif_enqueue_admins(jsonb_build_object(
            'type', 'ADMIN_CASHOUT_TO_RESUME',
            'ref', NEW.id::text || ':' || NEW.attempt_count::text || ':RETARD',
            'event_id', v_event,
            'data', jsonb_build_object('cashout_id', NEW.id, 'amount', NEW.amount, 'kind', NEW.kind, 'cause', 'DELAYED')
        ));
        IF v_refund THEN
            v_refund_delayed := true;
        ELSE
            v_withdrawal_delayed := true;
        END IF;
    END IF;

    -- 3. Statut final ou incertain (mise à jour seulement)
    IF v_status_new AND TG_OP = 'UPDATE' THEN
        IF NEW.status = 'CONFIRME' THEN
            IF v_refund THEN
                IF v_user IS NOT NULL OR v_phone IS NOT NULL THEN
                    -- Lot 10b : remboursement d'une réservation de salle, avis de la salle ; sinon, avis inchangé
                    IF v_hall_res IS NOT NULL THEN
                        PERFORM public.notif_enqueue(jsonb_strip_nulls(jsonb_build_object(
                            'type', 'HALL_REFUND_PAID',
                            'key', 'HALL_REFUND_PAID:' || NEW.id::text,
                            'user_id', v_user,
                            'phone', v_phone,
                            'data', COALESCE(public.hall_notif_data(v_hall_res), '{}'::jsonb) || v_money
                        )));
                    -- Lot 11b : remboursement d'une réservation de table, avis de la table
                    ELSIF v_table_res IS NOT NULL THEN
                        PERFORM public.notif_enqueue(jsonb_strip_nulls(jsonb_build_object(
                            'type', 'TABLE_REFUND_PAID',
                            'key', 'TABLE_REFUND_PAID:' || NEW.id::text,
                            'user_id', v_user,
                            'phone', v_phone,
                            'data', COALESCE(public.table_notif_data(v_table_res), '{}'::jsonb) || v_money
                        )));
                    -- Lot 12a : remboursement d'une commande versé, avis de la commande (étape « remboursée »)
                    ELSIF v_order_res IS NOT NULL THEN
                        PERFORM public.notif_enqueue(jsonb_strip_nulls(jsonb_build_object(
                            'type', 'ORDER_REFUND_PAID',
                            'key', 'ORDER_REFUND_PAID:' || NEW.id::text,
                            'user_id', v_user,
                            'phone', v_phone,
                            'data', COALESCE(public.order_notif_data(v_order_res), '{}'::jsonb) || jsonb_build_object('recipient_role', 'CLIENT') || v_money
                        )));
                    ELSE
                    PERFORM public.notif_enqueue(jsonb_strip_nulls(jsonb_build_object(
                        'type', 'REFUND_PAID',
                        'key', 'REFUND_PAID:' || NEW.id::text,
                        'user_id', v_user,
                        'phone', v_phone,
                        'event_id', v_event,
                        'data', v_event_data || v_money
                    )));
                    END IF;
                END IF;
                IF NEW.kind = 'EVENT_CANCELLATION_REFUND' AND v_event IS NOT NULL AND v_partner_user IS NOT NULL THEN
                    -- Verrou par événement : deux confirmations concurrentes se voient (lecture après le verrou).
                    PERFORM pg_advisory_xact_lock(hashtextextended('notif-cancel-refunds:' || v_event::text, 0));
                    IF NOT EXISTS (
                        SELECT 1 FROM public.cashouts c JOIN public.payments p ON p.id = c.payment_id
                         WHERE p.event_id = v_event AND c.kind = 'EVENT_CANCELLATION_REFUND'
                           AND c.id <> NEW.id AND c.status <> 'CONFIRME'
                    ) THEN
                        PERFORM public.notif_enqueue(jsonb_build_object(
                            'type', 'CANCEL_REFUNDS_DONE',
                            'key', 'CANCEL_REFUNDS_DONE:' || v_event::text,
                            'user_id', v_partner_user,
                            'event_id', v_event,
                            'data', v_event_data
                        ));
                    END IF;
                END IF;
            ELSIF v_user IS NOT NULL OR v_phone IS NOT NULL THEN
                PERFORM public.notif_enqueue(jsonb_strip_nulls(jsonb_build_object(
                    'type', 'WITHDRAWAL_PAID',
                    'key', 'WITHDRAWAL_PAID:' || NEW.id::text,
                    'user_id', v_user,
                    'phone', v_phone,
                    'data', v_money
                )));
            END IF;

        ELSIF NEW.status = 'ECHOUE' THEN
            IF v_refund THEN
                PERFORM public.notif_enqueue_admins(jsonb_build_object(
                    'type', 'ADMIN_REFUND_TO_RETRY',
                    'ref', NEW.id::text || ':' || NEW.attempt_count::text || ':ECHOUE',
                    'event_id', v_event,
                    'data', jsonb_build_object('cashout_id', NEW.id, 'amount', NEW.amount, 'cashout_status', 'ECHOUE', 'kind', NEW.kind)
                ));
                INSERT INTO public.admin_signals (kind, ref_id) VALUES ('REFUND_TO_RETRY', NEW.id) ON CONFLICT DO NOTHING;
                IF NEW.kind = 'EVENT_CANCELLATION_REFUND' AND v_partner_user IS NOT NULL THEN
                    PERFORM public.notif_enqueue(jsonb_build_object(
                        'type', 'CANCEL_REFUNDS_BLOCKED',
                        'key', 'CANCEL_REFUNDS_BLOCKED:' || v_event::text || ':' || v_day,
                        'user_id', v_partner_user,
                        'event_id', v_event,
                        'data', v_event_data
                    ));
                END IF;
                v_refund_delayed := true;
            ELSE
                -- Finition 4 (point 5) : « constaté non versé » (provider_status NON_VERSE) n'est pas un refus de l'opérateur
                IF v_user IS NOT NULL OR v_phone IS NOT NULL THEN
                    PERFORM public.notif_enqueue(jsonb_strip_nulls(jsonb_build_object(
                        'type', 'WITHDRAWAL_REJECTED',
                        'key', 'WITHDRAWAL_REJECTED:' || NEW.id::text,
                        'user_id', v_user,
                        'phone', v_phone,
                        'data', v_money || jsonb_build_object('not_paid', v_not_paid, 'blocked_reason', NEW.blocked_reason)
                    )));
                END IF;
                PERFORM public.notif_enqueue_admins(jsonb_build_object(
                    'type', 'ADMIN_WITHDRAWAL_REJECTED',
                    'ref', NEW.id::text,
                    'data', jsonb_build_object('cashout_id', NEW.id, 'amount', NEW.amount, 'not_paid', v_not_paid)
                ));
            END IF;

        ELSIF NEW.status = 'INCERTAIN' THEN
            IF NOT v_refund AND (v_user IS NOT NULL OR v_phone IS NOT NULL) THEN
                PERFORM public.notif_enqueue(jsonb_strip_nulls(jsonb_build_object(
                    'type', 'WITHDRAWAL_UNCERTAIN',
                    'key', 'WITHDRAWAL_UNCERTAIN:' || NEW.id::text || ':' || NEW.attempt_count::text,
                    'user_id', v_user,
                    'phone', v_phone,
                    'data', v_money
                )));
            END IF;
            PERFORM public.notif_enqueue_admins(jsonb_build_object(
                'type', 'ADMIN_CASHOUT_UNCERTAIN',
                'ref', NEW.id::text || ':' || NEW.attempt_count::text,
                'event_id', v_event,
                'data', jsonb_build_object('cashout_id', NEW.id, 'amount', NEW.amount, 'kind', NEW.kind)
            ));
            INSERT INTO public.admin_signals (kind, ref_id) VALUES ('CASHOUT_UNCERTAIN', NEW.id) ON CONFLICT DO NOTHING;
            IF v_refund THEN
                v_refund_delayed := true;
            END IF;
        END IF;
    END IF;

    -- 4. Lot 9 bis (B11, N1, N2) : avis de retard au bénéficiaire, un seul par versement (clé par versement)
    IF v_refund_delayed AND (v_user IS NOT NULL OR v_phone IS NOT NULL) THEN
        PERFORM public.notif_enqueue(jsonb_strip_nulls(jsonb_build_object(
            'type', 'REFUND_DELAYED',
            'key', 'REFUND_DELAYED:' || NEW.id::text,
            'user_id', v_user,
            'phone', v_phone,
            'event_id', v_event,
            'data', v_event_data || v_money
        )));
    END IF;
    IF v_withdrawal_delayed AND (v_user IS NOT NULL OR v_phone IS NOT NULL) THEN
        PERFORM public.notif_enqueue(jsonb_strip_nulls(jsonb_build_object(
            'type', 'WITHDRAWAL_DELAYED',
            'key', 'WITHDRAWAL_DELAYED:' || NEW.id::text,
            'user_id', v_user,
            'phone', v_phone,
            'data', v_money
        )));
    END IF;

    RETURN NEW;
END;
$$;

-- 5. Signalements : « Refusé » partout (§3, glossaire).
CREATE OR REPLACE FUNCTION public.content_report_handle(p_actor uuid, p_report uuid, p_status text, p_note text)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    r record;
    v_note text := NULLIF(left(btrim(regexp_replace(COALESCE(p_note, ''), '[[:cntrl:]]', ' ', 'g')), 500), '');
BEGIN
    SELECT * INTO r FROM public.content_reports WHERE id = p_report FOR UPDATE;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REPORT_NOT_FOUND', 'message', 'Signalement introuvable.');
    END IF;
    IF NOT public.content_report_can_handle(p_actor, r.target_type) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'FORBIDDEN', 'message', 'Vous n’avez pas le droit de traiter ce signalement.');
    END IF;
    IF upper(COALESCE(p_status, '')) NOT IN ('TRAITE', 'REJETE') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_STATUS', 'message', 'Choisissez « Traité » ou « Refusé ».');
    END IF;
    IF r.status <> 'NOUVEAU' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ALREADY_HANDLED', 'message', 'Ce signalement a déjà été traité.');
    END IF;
    IF v_note IS NULL OR char_length(v_note) < 5 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOTE_REQUIRED', 'message', 'Indiquez en quelques mots la suite donnée.');
    END IF;
    UPDATE public.content_reports
       SET status = upper(p_status), handled_by = p_actor, handled_at = now(), handled_note = v_note
     WHERE id = p_report;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, new_value)
    VALUES (p_actor, 'ADMIN', 'CONTENT_REPORT_HANDLED', 'content_reports', p_report,
            jsonb_build_object('status', upper(p_status), 'target_type', r.target_type, 'target_id', r.target_id));
    RETURN jsonb_build_object('ok', true, 'id', p_report, 'status', upper(p_status));
END;
$$;

-- 6. Garde d'abonnement : le message de refus dit « publier de nouveaux événements et produits » (§2 point 15).
CREATE OR REPLACE FUNCTION private.subscription_offer_guard(p_partner uuid)
RETURNS void
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    IF p_partner IS NOT NULL AND private.subscription_blocked(p_partner) THEN
        RAISE EXCEPTION USING ERRCODE = 'SB001',
            MESSAGE = 'Votre offre Event Village est arrivée à son terme : renouvelez-la depuis « Mon abonnement » pour publier de nouveaux événements et produits. Vos ventes en cours continuent.';
    END IF;
END;
$$;

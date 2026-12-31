-- ============================================================================
-- Lot P1-bis (2/2) — paiements : « à vérifier » jamais annulé, décision du super-administrateur, compte de l'accueil,
-- tâche en retard. Rapport : docs/audit/lot-p1bis.md
--
--  1. M-5 : payment_release refuse de libérer un paiement « à vérifier », sous le verrou du paiement.
--  2. payment_review_close : livrer l'achat (fonctions de confirmation existantes) ou rembourser ce qui a été reçu
--     (refund_request). Super-administrateur, mot de passe récent, note obligatoire, journal.
--  3. finance_admin_waiting : « Argent qui attend » compte les mêmes lignes que « Versements à reprendre ».
--  4. M-6 : task_deferred_record : étapes remises 3 passages de suite : avis aux administrateurs.
-- Sans BEGIN ni COMMIT, rejouable. À appliquer APRÈS 20270317000001 et AVANT le déploiement du code du lot.
-- ============================================================================

INSERT INTO public.notification_types (type, family, topic, channels, audience, suspended_policy, sync_only, admin_permission, night_policy) VALUES
    ('ADMIN_PAYMENT_TASK_LATE', 'ESSENTIAL', NULL, ARRAY['IN_APP','PUSH','EMAIL'], 'ADMIN', 'BLOCK', FALSE, 'refunds.manage', 'DEFER')
ON CONFLICT (type) DO UPDATE SET
    family = EXCLUDED.family, topic = EXCLUDED.topic, channels = EXCLUDED.channels, audience = EXCLUDED.audience,
    suspended_policy = EXCLUDED.suspended_policy, sync_only = EXCLUDED.sync_only, admin_permission = EXCLUDED.admin_permission,
    night_policy = EXCLUDED.night_policy;

-- ----------------------------------------------------------------------------
-- 1. Un paiement « à vérifier » n'est jamais annulé (M-5)
-- ----------------------------------------------------------------------------
-- Recopie de la dernière définition (20261109000005_lot9bis_samirpay.sql), ajout seul.
CREATE OR REPLACE FUNCTION public.payment_release(p_payment_id uuid, p_status text, p_reason text)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_status text;
    v_released integer;
BEGIN
    IF p_status NOT IN ('FAILED', 'CANCELLED', 'EXPIRED') THEN
        RAISE EXCEPTION 'payment_release : statut cible invalide %', p_status;
    END IF;
    SELECT status::text INTO v_status FROM public.payments WHERE id = p_payment_id FOR UPDATE;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('changed', false, 'status', NULL);
    END IF;
    IF v_status <> 'PENDING' THEN
        RETURN jsonb_build_object('changed', false, 'status', v_status);
    END IF;
    -- Lot P1-bis (M-5) : argent encaissé, achat à vérifier : ni annulé, ni échoué, ni expiré, par aucun chemin. Lu sous le
    -- verrou du paiement, que payment_review_mark prend aussi : les deux ne se croisent jamais.
    IF EXISTS (SELECT 1 FROM public.payment_watch w WHERE w.payment_id = p_payment_id AND w.review_at IS NOT NULL) THEN
        RETURN jsonb_build_object('changed', false, 'status', v_status, 'code', 'UNDER_REVIEW');
    END IF;
    PERFORM 1 FROM public.ticket_categories
     WHERE id IN (SELECT category_id FROM public.stock_reservations WHERE payment_id = p_payment_id)
     ORDER BY id FOR UPDATE;
    UPDATE public.payments
       SET status = p_status::public.payment_status_enum,
           provider_status = p_reason,
           provider_final = ((p_status = 'FAILED' AND p_reason IN ('INIT_REJECTED', 'INIT_UNAUTHORIZED'))
                             OR (p_status = 'CANCELLED' AND p_reason LIKE 'PROVIDER_%'))
     WHERE id = p_payment_id;
    UPDATE public.stock_reservations
       SET status = CASE WHEN p_status = 'EXPIRED' THEN 'EXPIRED' ELSE 'RELEASED' END, closed_at = now(), close_reason = p_reason
     WHERE payment_id = p_payment_id AND status = 'ACTIVE';
    GET DIAGNOSTICS v_released = ROW_COUNT;
    RETURN jsonb_build_object('changed', true, 'status', p_status, 'released', v_released);
END;
$$;

-- ----------------------------------------------------------------------------
-- 2. Clore un paiement « à vérifier »
-- ----------------------------------------------------------------------------
ALTER TABLE public.payment_watch
    ADD COLUMN IF NOT EXISTS closed_at TIMESTAMPTZ,
    ADD COLUMN IF NOT EXISTS closed_by UUID,
    ADD COLUMN IF NOT EXISTS closed_decision TEXT,
    ADD COLUMN IF NOT EXISTS closed_note TEXT;
ALTER TABLE public.payment_watch DROP CONSTRAINT IF EXISTS payment_watch_closed_check;
ALTER TABLE public.payment_watch ADD CONSTRAINT payment_watch_closed_check CHECK (closed_decision IS NULL OR closed_decision IN ('DELIVER', 'REFUND'));
COMMENT ON TABLE public.payment_watch IS
    'Lot P1 : suivi interne des paiements (échecs de vérification de suite, prochain essai, mise « à vérifier »). Aucun montant. Écrite par les fonctions payment_reconcile_*, payments_reconcile_alert, payment_review_mark et payment_review_close (lot P1-bis) seules.';

-- Réservations d'un paiement de billets qui n'en a plus : refaites depuis le panier gardé sur le paiement (checkout_items), au
-- prix et au taux de frais du paiement, seulement si le total retombe exactement sur les montants payés. Elles naissent
-- « échues » : payment_confirm vérifie alors qu'il reste de la place, comme pour un paiement tardif. Rend faux si impossible.
CREATE OR REPLACE FUNCTION private.payment_review_restore_items(p_payment_id uuid)
RETURNS boolean
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_pay   record;
    v_event uuid;
    v_items jsonb;
    v_ok    boolean;
BEGIN
    -- Événement, puis paiement : même ordre des verrous que payment_confirm. Les réservations se lisent après : une autre décision
    -- vient peut-être de les refaire
    SELECT COALESCE(p.event_id, (SELECT c.event_id FROM public.stock_reservations r JOIN public.ticket_categories c ON c.id = r.category_id
                                  WHERE r.payment_id = p.id LIMIT 1)) INTO v_event FROM public.payments p WHERE p.id = p_payment_id;
    PERFORM 1 FROM public.events WHERE id = v_event FOR NO KEY UPDATE;
    SELECT id, event_id, amount, facial_amount, service_fee, service_fee_rate, metadata INTO v_pay FROM public.payments WHERE id = p_payment_id FOR UPDATE;
    IF EXISTS (SELECT 1 FROM public.stock_reservations r WHERE r.payment_id = p_payment_id) THEN
        RETURN true;
    END IF;
    IF jsonb_typeof(v_pay.metadata->'checkout_items') IS DISTINCT FROM 'array' THEN
        RETURN false;
    END IF;
    SELECT jsonb_agg(jsonb_build_object('category_id', c.id, 'quantity', (e.i->>'quantity')::int, 'unit_price', (e.i->>'unit_price')::numeric,
                                        'unit_fee', public.fin_round_up((e.i->>'unit_price')::numeric * COALESCE(v_pay.service_fee_rate, 0) / 100)))
      INTO v_items
      FROM jsonb_array_elements(v_pay.metadata->'checkout_items') AS e(i)
      JOIN public.ticket_categories c ON c.id = public.try_uuid(e.i->>'category_id') AND c.event_id = v_pay.event_id AND c.kind <> 'TABLE';
    IF v_items IS NULL OR jsonb_array_length(v_items) <> jsonb_array_length(v_pay.metadata->'checkout_items')
       OR (SELECT count(DISTINCT x.l->>'category_id') FROM jsonb_array_elements(v_items) AS x(l)) <> jsonb_array_length(v_items) THEN
        RETURN false;
    END IF;
    SELECT sum((l->>'quantity')::int * (l->>'unit_price')::numeric) = v_pay.facial_amount
           AND sum((l->>'quantity')::int * (l->>'unit_fee')::numeric) = v_pay.service_fee
           AND sum((l->>'quantity')::int * ((l->>'unit_price')::numeric + (l->>'unit_fee')::numeric)) = v_pay.amount
      INTO v_ok FROM jsonb_array_elements(v_items) AS x(l);
    IF v_ok IS DISTINCT FROM true THEN
        RETURN false;
    END IF;
    INSERT INTO public.stock_reservations (payment_id, category_id, quantity, unit_price, unit_service_fee, status, expires_at, closed_at, close_reason)
    SELECT p_payment_id, (l->>'category_id')::uuid, (l->>'quantity')::int, (l->>'unit_price')::numeric, (l->>'unit_fee')::numeric,
           'EXPIRED', now(), now(), 'ADMIN_REVIEW'
      FROM jsonb_array_elements(v_items) AS x(l);
    RETURN true;
END;
$$;
REVOKE ALL ON FUNCTION private.payment_review_restore_items(uuid) FROM PUBLIC, anon, authenticated;

-- p = { payment_id, actor_id, session_id, decision: 'DELIVER' | 'REFUND', note, provider_status, seen_transaction_id }.
-- provider_status et seen_transaction_id : statut SamirPay que le serveur vient de lire, et la transaction lue. Sans succès
-- constaté chez SamirPay, rien n'est livré ni remboursé.
-- DELIVER : la fonction de confirmation de la cible. Si elle ne livre pas (événement annulé, plus de
-- place…), tout ce qu'elle a écrit est annulé et le refus dit pourquoi : la décision de rembourser reste à prendre.
-- REFUND : paiement « remboursement en cours » et refund_request (montant reçu, moins ce qui est déjà remboursé), comme les
-- fonctions de confirmation le font pour un achat impossible. L'envoi part ensuite par CashoutService.
-- Ordre des verrous, le même que les confirmations et que payment_review_mark : cible de l'achat, paiement, puis payment_watch.
-- Deux décisions en même temps : la seconde attend le paiement, puis trouve le dossier clos ; ce qu'elle a commencé est annulé.
CREATE OR REPLACE FUNCTION public.payment_review_close(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_id       uuid := public.try_uuid(p->>'payment_id');
    v_actor    uuid := public.try_uuid(p->>'actor_id');
    v_decision text := COALESCE(p->>'decision', '');
    v_note     text := btrim(COALESCE(p->>'note', ''));
    v_watch    record;
    v_pay      record;
    v_out      jsonb;
    v_status   text;
    v_cashout  uuid;
BEGIN
    IF v_decision NOT IN ('DELIVER', 'REFUND') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_FIELD', 'message', 'Décision inconnue.');
    END IF;
    IF char_length(v_note) < 10 OR char_length(v_note) > 500 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Écrivez une note (de 10 à 500 caractères).');
    END IF;
    IF v_actor IS NULL OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_actor AND u.status::text = 'ACTIF')
       OR NOT EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = v_actor AND r.role::text = 'SUPERADMIN') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'SUPERADMIN_ONLY', 'message', 'Seul un super-administrateur décide d’un paiement à vérifier.');
    END IF;
    IF NOT private.admin_password_fresh(v_actor, public.try_uuid(p->>'session_id')) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PASSWORD_CONFIRMATION_REQUIRED', 'message', 'Par sécurité, saisissez votre mot de passe pour continuer.');
    END IF;

    SELECT review_at, review_reason INTO v_watch FROM public.payment_watch WHERE payment_id = v_id;
    SELECT id, status::text AS status, amount, payment_target::text AS target, external_transaction_id, event_id INTO v_pay FROM public.payments WHERE id = v_id;
    IF v_pay.id IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PAYMENT_NOT_FOUND', 'message', 'Paiement introuvable.');
    END IF;
    IF v_watch.review_at IS NULL OR v_pay.status NOT IN ('PENDING', 'FAILED', 'CANCELLED', 'EXPIRED') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_UNDER_REVIEW', 'message', CASE WHEN v_pay.status IN ('REFUND_PENDING', 'REFUNDED', 'PARTIAL')
            THEN 'Ce paiement est déjà remboursé, ou en cours de remboursement : relisez la liste.' ELSE 'Ce paiement n’est plus à vérifier : relisez la liste.' END);
    END IF;
    IF v_pay.external_transaction_id IS NULL OR p->>'seen_transaction_id' IS DISTINCT FROM v_pay.external_transaction_id
       OR p->>'provider_status' IS DISTINCT FROM 'SUCCESS' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PROVIDER_NOT_PAID',
            'message', 'SamirPay ne dit pas que ce paiement est reçu : rien n’est livré ni remboursé. Vérifiez-le dans le tableau de bord SamirPay.');
    END IF;

    BEGIN
        IF v_decision = 'DELIVER' THEN
            IF v_pay.target = 'TICKET' THEN
                PERFORM private.payment_review_restore_items(v_id);
                v_out := public.payment_confirm(v_id, 'ADMIN_REVIEW');
            ELSIF v_pay.target = 'HALL_RESERVATION' THEN
                v_out := public.hall_payment_confirm(v_id, 'ADMIN_REVIEW');
            ELSIF v_pay.target = 'TABLE_RESERVATION' THEN
                v_out := public.table_payment_confirm(v_id, 'ADMIN_REVIEW');
            ELSIF v_pay.target = 'ORDER' THEN
                v_out := public.order_payment_confirm(v_id, 'ADMIN_REVIEW');
            ELSIF v_pay.target = 'SUBSCRIPTION' THEN
                v_out := public.subscription_payment_confirm(v_id, 'ADMIN_REVIEW');
            ELSIF v_pay.target = 'PROMOTION' THEN
                v_out := public.promotion_payment_confirm(v_id, 'ADMIN_REVIEW');
            END IF;
            -- Déjà confirmé : un autre chemin vient de livrer cet achat
            IF COALESCE(v_out->>'result', '') NOT IN ('CONFIRMED', 'ALREADY_CONFIRMED') THEN
                RAISE EXCEPTION USING ERRCODE = 'EV422', MESSAGE = COALESCE(regexp_replace(v_out->>'reason', ' \([0-9a-f-]{36}\)', ''), 'l’achat d’origine est introuvable');
            END IF;
        ELSE
            SELECT p2.status::text INTO v_status FROM public.payments p2 WHERE p2.id = v_id FOR UPDATE;
            IF v_status NOT IN ('PENDING', 'FAILED', 'CANCELLED', 'EXPIRED') THEN
                RAISE EXCEPTION USING ERRCODE = 'EV409', MESSAGE = 'paiement déjà réglé';
            END IF;
            -- Places encore retenues : rendues à la vente, comme payment_confirm le fait pour un panier impossible à honorer
            PERFORM 1 FROM public.ticket_categories
             WHERE id IN (SELECT category_id FROM public.stock_reservations WHERE payment_id = v_id)
             ORDER BY id FOR UPDATE;
            UPDATE public.stock_reservations SET status = 'RELEASED', closed_at = now(), close_reason = 'REFUND'
             WHERE payment_id = v_id AND status = 'ACTIVE';
            UPDATE public.payments
               SET status = 'REFUND_PENDING', provider_status = 'SUCCESS', provider_final = TRUE, paid_at = now(),
                   confirmed_source = 'ADMIN_REVIEW',
                   metadata = COALESCE(metadata, '{}'::jsonb) || jsonb_build_object('refund_reason', 'achat non livré après vérification')
             WHERE id = v_id;
            v_cashout := public.refund_request(v_id, 'Paiement à vérifier : remboursé par décision d’un super-administrateur', 'REFUND');
            IF v_cashout IS NULL THEN
                RAISE EXCEPTION 'Paiement % : aucun montant à rembourser', v_id;
            END IF;
            v_out := jsonb_build_object('result', 'REFUND_REQUIRED');
        END IF;

        -- Le paiement est verrouillé (par la confirmation, ou ci-dessus) : une seule décision clôt le dossier
        UPDATE public.payment_watch
           SET review_at = NULL, failures = 0, next_attempt_at = NULL, failures_alerted_at = NULL,
               closed_at = now(), closed_by = v_actor, closed_decision = v_decision, closed_note = v_note
         WHERE payment_id = v_id AND review_at IS NOT NULL;
        IF NOT FOUND THEN
            RAISE EXCEPTION USING ERRCODE = 'EV409', MESSAGE = 'dossier déjà clos';
        END IF;
    EXCEPTION WHEN SQLSTATE 'EV422' OR SQLSTATE 'EV409' THEN
        -- Livré ou remboursé entre-temps par un autre chemin : le dire, sans conseiller un second remboursement
        IF SQLSTATE = 'EV422' AND NOT EXISTS (SELECT 1 FROM public.payments p2 WHERE p2.id = v_id
                                                AND p2.status::text IN ('SUCCESS', 'REFUND_PENDING', 'REFUNDED', 'PARTIAL')) THEN
            RETURN jsonb_build_object('ok', false, 'code', 'NOT_DELIVERABLE',
                'message', 'Cet achat ne peut pas être livré : ' || SQLERRM || '. Remboursez plutôt le paiement.');
        END IF;
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_UNDER_REVIEW',
            'message', CASE WHEN EXISTS (SELECT 1 FROM public.payments p2 WHERE p2.id = v_id AND p2.status::text IN ('REFUND_PENDING', 'REFUNDED', 'PARTIAL'))
                            THEN 'Ce paiement est déjà remboursé, ou en cours de remboursement : relisez la liste.'
                            ELSE 'Ce paiement n’est plus à vérifier : relisez la liste.' END);
    END;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
    VALUES (v_actor, 'SUPERADMIN', CASE v_decision WHEN 'DELIVER' THEN 'PAYMENT_REVIEW_DELIVERED' ELSE 'PAYMENT_REVIEW_REFUNDED' END, 'payments', v_id,
            jsonb_strip_nulls(jsonb_build_object('reason', v_note, 'previous_status', v_pay.status, 'review_reason', v_watch.review_reason,
                'target', v_pay.target, 'amount', v_pay.amount, 'cashout_id', v_cashout, 'result', v_out->>'result')));
    RETURN jsonb_strip_nulls(jsonb_build_object('ok', true, 'decision', v_decision, 'result', v_out->>'result', 'target', v_pay.target,
                                                'cashout_id', v_cashout, 'event_id', v_pay.event_id));
END;
$$;
COMMENT ON FUNCTION public.payment_review_close(jsonb) IS
    'Lot P1-bis : décision d''un super-administrateur sur un paiement « à vérifier » : livrer l''achat ou rembourser ce qui a été reçu ; note et journal d''audit. Service_role seul.';
REVOKE ALL ON FUNCTION public.payment_review_close(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.payment_review_close(jsonb) TO service_role;

-- ----------------------------------------------------------------------------
-- 3. Accueil de l'administration : « Argent qui attend »
-- ----------------------------------------------------------------------------
-- Recopie de la dernière définition (20261117000003_f3a_synthese.sql). Mêmes lignes que « Versements à reprendre » : versements à reprendre ou visés
-- par un avis, paiements reçus à vérifier, paiements non vérifiés après 3 essais. Un paiement n'est compté qu'une fois.
CREATE OR REPLACE FUNCTION public.finance_admin_waiting(p_simulated boolean, p_unconfirmed_hours integer)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_resume record;
    v_unconfirmed record;
    v_refunds record;
    v_debts record;
    -- Lot P1-bis : paiements reçus dont l'achat est à vérifier, ou non vérifiés après 3 essais
    v_watched record;
BEGIN
    SELECT count(*)::integer AS n, COALESCE(sum(c.amount), 0) AS amount INTO v_resume
      FROM (SELECT q.id, q.simulated FROM public.cashouts_to_resume() q UNION SELECT k.id, k.simulated FROM public.cashouts_to_check() k) r
      JOIN public.cashouts c ON c.id = r.id
     WHERE r.simulated = COALESCE(p_simulated, FALSE);
    SELECT count(*)::integer AS n, COALESCE(sum(p.amount), 0) AS amount INTO v_unconfirmed
      FROM public.payments p
     WHERE p.status::text = 'FAILED' AND p.external_transaction_id IS NULL
       AND p.created_at > now() - make_interval(hours => GREATEST(COALESCE(p_unconfirmed_hours, 48), 1))
       AND NOT EXISTS (SELECT 1 FROM public.payment_watch w WHERE w.payment_id = p.id AND (w.review_at IS NOT NULL OR w.failures >= 3));
    SELECT count(*)::integer AS n, COALESCE(sum(p.amount), 0) AS amount, count(*) FILTER (WHERE w.review_at IS NOT NULL)::integer AS reviews INTO v_watched
      FROM public.payment_watch w JOIN public.payments p ON p.id = w.payment_id
     WHERE (w.review_at IS NOT NULL OR w.failures >= 3) AND p.status::text IN ('PENDING', 'FAILED', 'CANCELLED', 'EXPIRED');
    SELECT count(*)::integer AS n, COALESCE(sum(c.amount), 0) AS amount INTO v_refunds
      FROM public.cashouts c
     WHERE c.kind IN ('REFUND', 'EVENT_CANCELLATION_REFUND', 'TICKET_REFUND')
       AND c.status IN ('A_ENVOYER', 'ENVOYE', 'INCERTAIN', 'ECHOUE');
    SELECT count(*)::integer AS n, COALESCE(sum(d.remaining), 0) AS amount INTO v_debts
      FROM public.finance_debts d WHERE d.remaining > 0;

    RETURN jsonb_build_object(
        'to_resume', jsonb_build_object('count', v_resume.n + v_unconfirmed.n + v_watched.n, 'amount', v_resume.amount + v_unconfirmed.amount + v_watched.amount,
                                        'cashouts', v_resume.n, 'unconfirmed_payments', v_unconfirmed.n, 'watched_payments', v_watched.n, 'payments_to_review', v_watched.reviews),
        'refunds_to_pay', jsonb_build_object('count', v_refunds.n, 'amount', v_refunds.amount),
        'debts', jsonb_build_object('count', v_debts.n, 'amount', v_debts.amount));
END;
$$;

-- ----------------------------------------------------------------------------
-- 4. Tâche des paiements en retard (M-6)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.task_watch (
    task TEXT PRIMARY KEY,
    deferred_runs INTEGER NOT NULL DEFAULT 0 CHECK (deferred_runs >= 0),
    deferred_steps TEXT[] NOT NULL DEFAULT '{}',
    alerted_at TIMESTAMPTZ,
    last_alerted_at TIMESTAMPTZ,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.task_watch ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.task_watch FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT ON TABLE public.task_watch TO service_role;
COMMENT ON TABLE public.task_watch IS
    'Lot P1-bis (M-6) : passages de suite où une tâche a remis des étapes faute de temps. Aucun montant. Écrite par task_deferred_record seule.';

-- Un passage de la tâche : étapes remises (vide : tout a été fait, la série s'arrête). Au 3e passage de suite, un avis aux
-- administrateurs : un par série, et au plus un par heure si les séries se suivent.
CREATE OR REPLACE FUNCTION public.task_deferred_record(p_task text, p_steps text[], p_now timestamptz DEFAULT now())
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_steps text[] := COALESCE(p_steps, '{}');
    w       record;
    v_alert boolean;
BEGIN
    INSERT INTO public.task_watch AS t (task, deferred_runs, deferred_steps, updated_at)
    VALUES (p_task, CASE WHEN cardinality(v_steps) > 0 THEN 1 ELSE 0 END, v_steps, p_now)
    ON CONFLICT (task) DO UPDATE
       SET deferred_runs = CASE WHEN cardinality(v_steps) > 0 THEN t.deferred_runs + 1 ELSE 0 END,
           deferred_steps = v_steps, updated_at = p_now,
           alerted_at = CASE WHEN cardinality(v_steps) > 0 THEN t.alerted_at END
    RETURNING t.deferred_runs, t.alerted_at, t.last_alerted_at INTO w;
    v_alert := w.deferred_runs >= 3 AND w.alerted_at IS NULL AND (w.last_alerted_at IS NULL OR w.last_alerted_at <= p_now - interval '1 hour');
    IF v_alert THEN
        UPDATE public.task_watch SET alerted_at = p_now, last_alerted_at = p_now WHERE task = p_task;
        PERFORM public.notif_enqueue_admins(jsonb_build_object(
            'type', 'ADMIN_PAYMENT_TASK_LATE', 'ref', p_task || ':' || floor(extract(epoch FROM p_now))::text,
            'data', jsonb_build_object('count', w.deferred_runs)));
        INSERT INTO public.audit_logs (user_role, action, object_type, metadata)
        VALUES ('SYSTEM', 'PAYMENT_TASK_LATE', 'task_watch', jsonb_build_object('task', p_task, 'runs', w.deferred_runs, 'steps', to_jsonb(v_steps)));
    END IF;
    RETURN jsonb_build_object('runs', w.deferred_runs, 'alerted', v_alert);
END;
$$;
COMMENT ON FUNCTION public.task_deferred_record(text, text[], timestamptz) IS
    'Lot P1-bis (M-6) : étapes remises par un passage de la tâche ; avis aux administrateurs au 3e passage de suite. Service_role seul.';
REVOKE ALL ON FUNCTION public.task_deferred_record(text, text[], timestamptz) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.task_deferred_record(text, text[], timestamptz) TO service_role;

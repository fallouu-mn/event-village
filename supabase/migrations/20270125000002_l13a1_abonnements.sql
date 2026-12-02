-- ============================================================================
-- EVENT VILLAGE — LOT 13a-1, migration 2/4 : état de l'abonnement, essai unique, paiement (devis, création, confirmation)
-- ============================================================================
-- Même chemin de paiement que les commandes (lot 12a/12b) : le paiement est créé EN BASE, son montant est relu en base
-- (jamais fourni par la requête), puis le cashin SamirPay existant est lancé par le serveur ; la confirmation passe par
-- reconcilePayment (webhook, route de statut, réconciliation), qui appelle subscription_payment_confirm.
--  1. private.subscription_chain_end(partenaire, instant) : fin de la couverture continue (essai, puis périodes qui se
--     suivent) qui contient cet instant ; NULL si rien ne le couvre (expiré) ;
--  2. public.subscription_state(partenaire) : état lisible (ESSAI, ABONNE, EXPIRE, SANS_ESSAI), période en cours,
--     période suivante, limites effectives ;
--  3. private.subscription_blocked(partenaire) : vrai si la fiche est VALIDE, l'essai a commencé et plus rien ne la
--     couvre. Un essai jamais commencé ne bloque pas (il commence à la validation, migration 2, et à la première visite
--     du tableau de bord) ;
--  4. private.subscription_quote_for : montant d'une période (prix catalogue figé) ou d'un passage immédiat à une offre
--     supérieure : (prix nouvelle offre − prix payé de l'offre en cours) × jours entiers restants ÷ jours de la période,
--     arrondi au franc INFÉRIEUR (jamais plus que le prorata exact) ; 100 F au moins ; une offre inférieure prend effet à
--     l'échéance (mode SUITE) ;
--  5. public.subscription_payment_start(p) : clé d'idempotence de l'écran (même clé → même paiement, jamais un second),
--     un seul paiement d'abonnement en attente à la fois par partenaire, montant affiché comparé (refus si différent),
--     3 paiements en attente au plus par numéro payeur et par heure (règle des billets) ;
--  6. public.subscription_payment_confirm(paiement, source) : sous le verrou de la fiche puis du paiement ; une seule fois
--     (ALREADY_CONFIRMED ensuite) ; période créée seulement ici, donc seulement sur un succès confirmé chez SamirPay ;
--     paiement en double (la couverture a été prolongée par un autre paiement depuis sa création, changement d'offre
--     déjà fait) remboursé en entier par refund_request (chemin existant) ; écriture ABONNEMENT au grand livre
--     (fin_ledger_credit, idempotente) ; avis SUBSCRIPTION_ACTIVATED ;
--  7. activate_partner_trial : recopie (ajouts seuls) de 20261103000006_lot6_pros_admin.sql:826-916 : durée réglable
--     (partenaire précis, sinon 90 jours pour un fondateur, sinon durée par défaut), essai refusé si le compte ou le
--     numéro en a déjà eu un sur une autre fiche ;
--  8. déclencheur : l'essai commence à la première validation de la fiche (EN_ATTENTE → VALIDE) ;
--  9. notif_partners_subscription : recopie (ajouts seuls) de 20261103000006_lot6_pros_admin.sql:776-808 : muette pendant
--     une écriture des fonctions d'abonnement (elles mettent leur propre avis en file) ;
-- 10. fiches VALIDE sans essai commencé : essai ouvert (rattrapage, une fois).
-- Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

-- ── 1. Fin de la couverture continue ────────────────────────────────────────
CREATE OR REPLACE FUNCTION private.subscription_chain_end(p_partner uuid, p_at timestamptz)
RETURNS timestamptz
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_cursor timestamptz := p_at;
    v_found  boolean := false;
    v_next   timestamptz;
    v_trial  record;
    i        integer := 0;
BEGIN
    SELECT trial_started_at, trial_ends_at INTO v_trial FROM public.partners WHERE id = p_partner;
    IF v_trial.trial_started_at IS NOT NULL AND v_trial.trial_started_at <= p_at AND v_trial.trial_ends_at > p_at THEN
        v_cursor := v_trial.trial_ends_at;
        v_found := true;
    END IF;
    LOOP
        i := i + 1;
        SELECT max(COALESCE(s.replaced_at, s.ends_at)) INTO v_next
          FROM public.partner_subscriptions s
         WHERE s.partner_id = p_partner AND s.starts_at <= v_cursor + interval '1 second'
           AND COALESCE(s.replaced_at, s.ends_at) > v_cursor;
        EXIT WHEN v_next IS NULL OR i > 200;
        v_cursor := v_next;
        v_found := true;
    END LOOP;
    RETURN CASE WHEN v_found THEN v_cursor ELSE NULL END;
END;
$$;
REVOKE ALL ON FUNCTION private.subscription_chain_end(uuid, timestamptz) FROM PUBLIC, anon, authenticated, service_role;

-- ── 2. État lisible ─────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.subscription_state(p_partner uuid)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    pa      record;
    cur     record;
    nxt     record;
    pl      record;
    v_end   timestamptz;
    v_trial boolean;
    v_state text;
    v_ev    integer;
    v_pr    integer;
BEGIN
    SELECT id, status::text AS status, trial_started_at, trial_ends_at, is_founder INTO pa FROM public.partners WHERE id = p_partner;
    IF NOT FOUND THEN
        RETURN NULL;
    END IF;
    v_end := private.subscription_chain_end(p_partner, now());
    v_trial := pa.trial_started_at IS NOT NULL AND pa.trial_started_at <= now() AND pa.trial_ends_at > now();
    SELECT * INTO cur FROM public.partner_subscriptions s
     WHERE s.partner_id = p_partner AND s.starts_at <= now() AND COALESCE(s.replaced_at, s.ends_at) > now()
     ORDER BY s.starts_at DESC LIMIT 1;
    SELECT * INTO nxt FROM public.partner_subscriptions s
     WHERE s.partner_id = p_partner AND s.starts_at > now() AND s.replaced_at IS NULL
     ORDER BY s.starts_at LIMIT 1;
    v_state := CASE
        WHEN cur.id IS NOT NULL THEN 'ABONNE'
        WHEN v_trial THEN 'ESSAI'
        WHEN pa.trial_started_at IS NULL AND v_end IS NULL THEN 'SANS_ESSAI'
        ELSE 'EXPIRE' END;
    -- Limites : aucune pendant l'essai ; sinon la plus généreuse de l'offre figée et de l'offre actuelle (vide = illimité)
    IF cur.id IS NOT NULL THEN
        SELECT true AS found, max_active_events, max_active_products INTO pl FROM public.subscription_plans WHERE id = cur.plan_id;
        v_ev := CASE WHEN cur.max_active_events IS NULL THEN NULL
                     WHEN pl.found AND pl.max_active_events IS NULL THEN NULL
                     ELSE GREATEST(cur.max_active_events, COALESCE(pl.max_active_events, 0)) END;
        v_pr := CASE WHEN cur.max_active_products IS NULL THEN NULL
                     WHEN pl.found AND pl.max_active_products IS NULL THEN NULL
                     ELSE GREATEST(cur.max_active_products, COALESCE(pl.max_active_products, 0)) END;
    END IF;
    RETURN jsonb_build_object(
        'partner_id', pa.id,
        'state', v_state,
        'partner_status', pa.status,
        'is_founder', pa.is_founder,
        'trial_started_at', pa.trial_started_at,
        'trial_ends_at', pa.trial_ends_at,
        'trial_active', v_trial,
        'covered_until', v_end,
        'blocked', pa.status = 'VALIDE' AND pa.trial_started_at IS NOT NULL AND v_end IS NULL,
        'current', CASE WHEN cur.id IS NULL THEN NULL ELSE jsonb_build_object(
            'id', cur.id, 'plan_id', cur.plan_id, 'plan_code', cur.plan_code, 'plan_name', cur.plan_name, 'period', cur.period,
            'period_days', cur.period_days, 'kind', cur.kind, 'list_price', cur.list_price, 'amount_paid', cur.amount_paid,
            'starts_at', cur.starts_at, 'ends_at', cur.ends_at) END,
        'next', CASE WHEN nxt.id IS NULL THEN NULL ELSE jsonb_build_object(
            'id', nxt.id, 'plan_id', nxt.plan_id, 'plan_code', nxt.plan_code, 'plan_name', nxt.plan_name, 'period', nxt.period,
            'kind', nxt.kind, 'starts_at', nxt.starts_at, 'ends_at', nxt.ends_at) END,
        'max_active_events', v_ev,
        'max_active_products', v_pr,
        'limited', cur.id IS NOT NULL AND NOT v_trial);
END;
$$;
REVOKE ALL ON FUNCTION public.subscription_state(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.subscription_state(uuid) TO service_role;

-- ── 3. Blocage à l'expiration ───────────────────────────────────────────────
CREATE OR REPLACE FUNCTION private.subscription_blocked(p_partner uuid)
RETURNS boolean
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    pa record;
BEGIN
    SELECT status::text AS status, trial_started_at INTO pa FROM public.partners WHERE id = p_partner;
    IF NOT FOUND OR pa.status <> 'VALIDE' OR pa.trial_started_at IS NULL THEN
        RETURN false;
    END IF;
    RETURN private.subscription_chain_end(p_partner, now()) IS NULL;
END;
$$;
REVOKE ALL ON FUNCTION private.subscription_blocked(uuid) FROM PUBLIC, anon, authenticated, service_role;

-- ── 4. Devis ────────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION private.subscription_quote_for(p_partner uuid, p_plan uuid, p_period text, p_mode text, p_at timestamptz)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_period text := upper(COALESCE(NULLIF(btrim(p_period), ''), 'MONTHLY'));
    v_mode   text := upper(COALESCE(NULLIF(btrim(p_mode), ''), 'SUITE'));
    pl       record;
    pa       record;
    cur      record;
    fut      record;
    v_list   numeric;
    v_days   integer;
    v_end    timestamptz;
    v_start  timestamptz;
    v_left   integer;
    v_amount numeric;
BEGIN
    SELECT id, status::text AS status INTO pa FROM public.partners WHERE id = p_partner;
    IF NOT FOUND OR pa.status <> 'VALIDE' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PARTNER_NOT_VALIDATED', 'message', 'Abonnement réservé aux comptes partenaires validés.');
    END IF;
    SELECT * INTO pl FROM public.subscription_plans WHERE id = p_plan;
    IF NOT FOUND OR NOT pl.is_active THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PLAN_UNAVAILABLE', 'message', 'Cette offre n’est plus proposée. Choisissez-en une autre.');
    END IF;
    IF v_mode NOT IN ('SUITE', 'CHANGEMENT') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_MODE', 'message', 'Demande illisible : rechargez la page et réessayez.');
    END IF;
    SELECT * INTO fut FROM public.partner_subscriptions s
     WHERE s.partner_id = p_partner AND s.starts_at > p_at AND s.replaced_at IS NULL
     ORDER BY s.starts_at LIMIT 1;

    IF v_mode = 'SUITE' THEN
        IF v_period NOT IN ('MONTHLY', 'QUARTERLY') THEN
            RETURN jsonb_build_object('ok', false, 'code', 'INVALID_PERIOD', 'message', 'Choisissez un paiement au mois ou au trimestre.');
        END IF;
        v_list := CASE v_period WHEN 'MONTHLY' THEN pl.price ELSE pl.price_quarterly END;
        IF v_list IS NULL OR v_list <= 0 THEN
            RETURN jsonb_build_object('ok', false, 'code', 'PERIOD_UNAVAILABLE', 'message', 'Cette offre ne se paie pas pour cette durée.');
        END IF;
        IF fut.id IS NOT NULL THEN
            RETURN jsonb_build_object('ok', false, 'code', 'ALREADY_RENEWED',
                'message', format('Votre offre est déjà renouvelée jusqu’au %s.', to_char(fut.ends_at AT TIME ZONE 'Africa/Dakar', 'DD/MM/YYYY')));
        END IF;
        v_days := CASE v_period WHEN 'MONTHLY' THEN 30 ELSE 90 END;
        v_end := private.subscription_chain_end(p_partner, p_at);
        v_start := COALESCE(v_end, p_at);
        RETURN jsonb_build_object('ok', true, 'mode', 'SUITE', 'plan_id', pl.id, 'plan_code', pl.code, 'plan_name', pl.name,
            'period', v_period, 'period_days', v_days, 'list_price', v_list, 'amount', v_list,
            'starts_at', v_start, 'ends_at', v_start + make_interval(days => v_days), 'base_end', v_end,
            'max_active_events', pl.max_active_events, 'max_active_products', pl.max_active_products);
    END IF;

    -- Passage immédiat à une offre supérieure, pour les jours restants de la période payée en cours
    SELECT * INTO cur FROM public.partner_subscriptions s
     WHERE s.partner_id = p_partner AND s.starts_at <= p_at AND COALESCE(s.replaced_at, s.ends_at) > p_at
     ORDER BY s.starts_at DESC LIMIT 1;
    IF NOT FOUND OR cur.kind = 'OFFERT' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NO_PAID_OFFER',
            'message', 'Le changement immédiat se fait pendant une offre payée. Choisissez votre nouvelle offre pour la suite.');
    END IF;
    IF fut.id IS NOT NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ALREADY_RENEWED',
            'message', format('Votre offre est déjà renouvelée jusqu’au %s : le changement se fera à cette date.', to_char(fut.ends_at AT TIME ZONE 'Africa/Dakar', 'DD/MM/YYYY')));
    END IF;
    v_list := CASE cur.period WHEN 'QUARTERLY' THEN pl.price_quarterly ELSE pl.price END;
    IF v_list IS NULL OR v_list <= 0 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PERIOD_UNAVAILABLE', 'message', 'Cette offre ne se paie pas pour cette durée.');
    END IF;
    IF pl.id = cur.plan_id OR v_list <= cur.list_price THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_AN_UPGRADE',
            'message', 'Choisissez une offre supérieure à votre offre actuelle. Une offre inférieure prend effet à votre prochaine échéance.');
    END IF;
    v_left := floor(extract(epoch FROM (cur.ends_at - p_at)) / 86400)::integer;
    v_amount := floor((v_list - cur.list_price) * v_left / cur.period_days);
    IF v_left < 1 OR v_amount < 100 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'TOO_LATE_TO_CHANGE',
            'message', 'Votre offre se termine bientôt : choisissez votre nouvelle offre pour la suite.');
    END IF;
    RETURN jsonb_build_object('ok', true, 'mode', 'CHANGEMENT', 'plan_id', pl.id, 'plan_code', pl.code, 'plan_name', pl.name,
        'period', cur.period, 'period_days', cur.period_days, 'list_price', v_list, 'amount', v_amount,
        'starts_at', p_at, 'ends_at', cur.ends_at, 'base_end', cur.ends_at, 'replaces', cur.id,
        'remaining_days', v_left, 'current_list_price', cur.list_price, 'current_plan_name', cur.plan_name,
        'max_active_events', pl.max_active_events, 'max_active_products', pl.max_active_products);
END;
$$;
REVOKE ALL ON FUNCTION private.subscription_quote_for(uuid, uuid, text, text, timestamptz) FROM PUBLIC, anon, authenticated, service_role;

-- Devis pour l'écran (p : { partner_id, plan_id, period, mode })
CREATE OR REPLACE FUNCTION public.subscription_quote(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    IF public.try_uuid(p->>'partner_id') IS NULL OR public.try_uuid(p->>'plan_id') IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Demande illisible : rechargez la page et réessayez.');
    END IF;
    RETURN private.subscription_quote_for(public.try_uuid(p->>'partner_id'), public.try_uuid(p->>'plan_id'), p->>'period', p->>'mode', now());
END;
$$;
REVOKE ALL ON FUNCTION public.subscription_quote(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.subscription_quote(jsonb) TO service_role;

-- ── 5. Création du paiement ─────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.subscription_payment_start(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_client   uuid := public.try_uuid(p->>'client_id');
    v_plan     uuid := public.try_uuid(p->>'plan_id');
    v_period   text := upper(COALESCE(NULLIF(btrim(p->>'period'), ''), 'MONTHLY'));
    v_mode     text := upper(COALESCE(NULLIF(btrim(p->>'mode'), ''), 'SUITE'));
    v_operator text := NULLIF(p->>'operator', '');
    v_key      text := NULLIF(btrim(COALESCE(p->>'client_idempotency_key', '')), '');
    v_expected numeric;
    v_partner  uuid;
    v_existing record;
    v_pending  uuid;
    v_payer_pending integer;
    q          jsonb;
    f          jsonb;
    v_amount   numeric;
    v_payment  uuid;
BEGIN
    IF jsonb_typeof(p->'expected_amount') = 'number' THEN
        v_expected := (p->>'expected_amount')::numeric;
    END IF;
    IF v_key IS NOT NULL AND char_length(v_key) NOT BETWEEN 8 AND 128 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_REQUEST_KEY', 'message', 'Demande illisible : rechargez la page et réessayez.');
    END IF;
    IF v_operator IS NULL OR v_operator NOT IN ('WAVE', 'ORANGE_MONEY') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'OPERATOR_REQUIRED', 'message', 'Choisissez Wave ou Orange Money.');
    END IF;
    IF v_client IS NULL OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_client AND u.status::text = 'ACTIF') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ACCOUNT_NOT_ACTIVE', 'message', 'Votre compte ne permet pas de payer pour le moment.');
    END IF;
    SELECT id INTO v_partner FROM public.partners WHERE user_id = v_client;
    IF v_partner IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PARTNER_NOT_VALIDATED', 'message', 'Abonnement réservé aux comptes partenaires validés.');
    END IF;
    IF v_plan IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PLAN_UNAVAILABLE', 'message', 'Cette offre n’est plus proposée. Choisissez-en une autre.');
    END IF;

    -- Même clé d'écran : le même paiement, jamais un second (double toucher, deux onglets, rejeu)
    IF v_key IS NOT NULL THEN
        PERFORM pg_advisory_xact_lock(hashtextextended('subscription_payment_key:' || v_client::text || ':' || v_key, 0));
        SELECT id, payment_target::text AS target, metadata INTO v_existing
          FROM public.payments WHERE client_id = v_client AND client_idempotency_key = v_key;
        IF FOUND THEN
            IF v_existing.target <> 'SUBSCRIPTION' OR v_existing.metadata->>'plan_id' IS DISTINCT FROM v_plan::text
               OR v_existing.metadata->>'mode' IS DISTINCT FROM v_mode
               OR (v_mode = 'SUITE' AND v_existing.metadata->>'period' IS DISTINCT FROM v_period) THEN
                RETURN jsonb_build_object('ok', false, 'code', 'IDEMPOTENCY_KEY_REUSED',
                    'message', 'Cette demande de paiement ne correspond pas à cette offre : rechargez la page et réessayez.');
            END IF;
            RETURN jsonb_build_object('ok', true, 'duplicate', true, 'payment_id', v_existing.id);
        END IF;
    END IF;

    -- Une demande à la fois par fiche : verrou de la fiche (création et confirmation)
    PERFORM 1 FROM public.partners WHERE id = v_partner FOR UPDATE;
    SELECT id INTO v_pending FROM public.payments
     WHERE partner_id = v_partner AND payment_target::text = 'SUBSCRIPTION' AND status::text = 'PENDING'
       AND created_at > now() - interval '60 minutes'
     ORDER BY created_at DESC LIMIT 1;
    IF FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PAYMENT_PENDING', 'payment_id', v_pending,
            'message', 'Un paiement de votre abonnement est déjà en cours. Terminez-le ou attendez quelques minutes.');
    END IF;

    q := private.subscription_quote_for(v_partner, v_plan, v_period, v_mode, now());
    IF NOT (q->>'ok')::boolean THEN
        RETURN q;
    END IF;
    v_amount := (q->>'amount')::numeric;
    IF v_expected IS NOT NULL AND v_expected <> v_amount THEN
        RETURN jsonb_build_object('ok', false, 'code', 'SUBSCRIPTION_PRICE_CHANGED', 'amount', v_amount,
            'message', 'Le montant à payer a changé. Vérifiez avant de payer.');
    END IF;

    -- Règle des billets : 3 paiements en attente au plus par numéro payeur et par heure
    IF NULLIF(p->>'payer_phone', '') IS NOT NULL THEN
        PERFORM pg_advisory_xact_lock(hashtext('checkout-payer:' || (p->>'payer_phone')));
        SELECT count(*) INTO v_payer_pending FROM public.payments
         WHERE payer_phone = p->>'payer_phone' AND status::text = 'PENDING' AND created_at > now() - interval '1 hour';
        IF v_payer_pending >= 3 THEN
            RETURN jsonb_build_object('ok', false, 'code', 'PAYER_PENDING_LIMIT',
                'message', 'Un paiement est déjà en attente pour ce numéro. Terminez-le ou attendez quelques minutes.');
        END IF;
    END IF;

    -- Moteur financier unique (lot 3) : aucun frais de service sur un abonnement, aucun reversement
    f := public.finance_compute('SUBSCRIPTION', jsonb_build_array(jsonb_build_object('unit_price', v_amount, 'quantity', 1)), v_operator);

    INSERT INTO public.payments (
        transaction_id, external_order_id, client_id, partner_id, subscription_plan_id, payment_target, amount, currency,
        is_platform_payment, aggregator, facial_amount, aggregator_fee, service_fee, gross_event_village_revenue,
        net_event_village_revenue, partner_payout_amount, service_fee_rate, aggregator_fee_rate,
        payout_delay_hours, payout_hold_enabled, status, idempotency_key, client_idempotency_key,
        operator, payer_phone, callback_token_hash, metadata
    ) VALUES (
        p->>'transaction_id', p->>'external_order_id', v_client, v_partner, v_plan, 'SUBSCRIPTION', (f->>'total_amount')::numeric, 'XOF',
        TRUE, 'SAMIRPAY', (f->>'facial_amount')::numeric, (f->>'aggregator_fee')::numeric, (f->>'service_fee')::numeric,
        (f->>'gross_event_village_revenue')::numeric, (f->>'net_event_village_revenue')::numeric, (f->>'partner_payout_amount')::numeric,
        COALESCE((f->>'service_fee_rate')::numeric, 0), (f->>'aggregator_fee_rate')::numeric,
        public.fin_setting_num('finance.payout_delay_hours')::int, public.fin_setting_bool('finance.payout_hold_enabled'),
        'PENDING', 'IDEMP-' || (p->>'external_order_id'), v_key,
        v_operator, NULLIF(p->>'payer_phone', ''), p->>'callback_token_hash',
        jsonb_build_object('target_type', 'SUBSCRIPTION', 'target_id', v_plan) || (q - 'ok')
    )
    RETURNING id INTO v_payment;

    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
    VALUES (v_client, 'PARTENAIRE', 'SUBSCRIPTION_PAYMENT_STARTED', 'partners', v_partner,
            jsonb_build_object('payment_id', v_payment, 'amount', v_amount, 'plan', q->>'plan_code', 'period', q->>'period', 'mode', q->>'mode'));

    RETURN jsonb_build_object('ok', true, 'payment_id', v_payment, 'amount', (f->>'total_amount')::numeric) || (q - 'ok' - 'amount');
END;
$$;
REVOKE ALL ON FUNCTION public.subscription_payment_start(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.subscription_payment_start(jsonb) TO service_role;

-- ── 6. Confirmation ─────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.subscription_payment_confirm(p_payment_id uuid, p_source text)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_pay      record;
    pa         record;
    cur        record;
    pl         record;
    m          jsonb;
    v_mode     text;
    v_base     timestamptz;
    v_end      timestamptz;
    v_start    timestamptz;
    v_stop     timestamptz;
    v_days     integer;
    v_blocking text;
    v_cashout  uuid;
    v_sub      uuid;
BEGIN
    SELECT partner_id INTO v_pay FROM public.payments WHERE id = p_payment_id;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('result', 'NOT_FOUND');
    END IF;
    IF v_pay.partner_id IS NOT NULL THEN
        PERFORM 1 FROM public.partners WHERE id = v_pay.partner_id FOR UPDATE;
    END IF;
    SELECT * INTO v_pay FROM public.payments WHERE id = p_payment_id FOR UPDATE;
    IF v_pay.status::text = 'SUCCESS' THEN
        RETURN jsonb_build_object('result', 'ALREADY_CONFIRMED');
    END IF;
    IF v_pay.status::text IN ('REFUND_PENDING', 'REFUNDED', 'PARTIAL') THEN
        RETURN jsonb_build_object('result', 'REFUND_IN_PROGRESS', 'status', v_pay.status::text);
    END IF;
    IF v_pay.payment_target::text <> 'SUBSCRIPTION' THEN
        RETURN jsonb_build_object('result', 'NOT_SUBSCRIPTION');
    END IF;
    IF v_pay.status::text NOT IN ('PENDING', 'EXPIRED', 'CANCELLED', 'FAILED') THEN
        RETURN jsonb_build_object('result', 'NOT_CONFIRMABLE', 'status', v_pay.status::text);
    END IF;
    SELECT * INTO pa FROM public.partners WHERE id = v_pay.partner_id;
    IF NOT FOUND THEN
        SELECT * INTO pa FROM public.partners WHERE user_id = v_pay.client_id;
    END IF;
    m := COALESCE(v_pay.metadata, '{}'::jsonb);
    v_mode := m->>'mode';
    SELECT * INTO pl FROM public.subscription_plans WHERE id = COALESCE(public.try_uuid(m->>'plan_id'), v_pay.subscription_plan_id);

    IF pa.id IS NULL THEN
        v_blocking := 'fiche partenaire introuvable';
    ELSIF v_mode IS NULL THEN
        -- Paiement créé avant ce lot (ancien chemin) : une période d'un mois de l'offre payée, à la suite de la couverture
        IF pl.id IS NULL THEN
            v_blocking := 'offre introuvable';
        END IF;
    ELSIF v_pay.amount <> (m->>'amount')::numeric THEN
        v_blocking := 'montant différent de celui de la demande';
    ELSIF v_mode = 'SUITE' THEN
        v_base := (m->>'base_end')::timestamptz;
        v_end := private.subscription_chain_end(pa.id, now());
        IF v_end IS NOT NULL AND (v_base IS NULL OR v_end > v_base + interval '1 minute') THEN
            v_blocking := 'paiement en double : la période est déjà couverte par un autre paiement';
        END IF;
    ELSIF v_mode = 'CHANGEMENT' THEN
        SELECT * INTO cur FROM public.partner_subscriptions WHERE id = public.try_uuid(m->>'replaces') FOR UPDATE;
        IF NOT FOUND OR cur.replaced_at IS NOT NULL OR cur.ends_at <= now() THEN
            v_blocking := 'paiement en double : le changement d’offre est déjà fait ou la période est finie';
        END IF;
    ELSE
        v_blocking := 'demande illisible';
    END IF;

    IF v_blocking IS NOT NULL THEN
        UPDATE public.payments
           SET status = 'REFUND_PENDING', provider_status = 'SUCCESS', provider_final = TRUE, paid_at = now(),
               confirmed_source = p_source, metadata = metadata || jsonb_build_object('refund_reason', v_blocking)
         WHERE id = p_payment_id;
        v_cashout := public.refund_request(p_payment_id, 'Abonnement : ' || v_blocking, 'REFUND');
        INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
        VALUES (NULL, 'SYSTEM', 'SUBSCRIPTION_PAYMENT_REFUNDED', 'partners', pa.id,
                jsonb_build_object('payment_id', p_payment_id, 'amount', v_pay.amount, 'reason', v_blocking, 'source', p_source));
        RETURN jsonb_build_object('result', 'REFUND_REQUIRED', 'reason', v_blocking, 'cashout_id', v_cashout);
    END IF;

    UPDATE public.payments
       SET status = 'SUCCESS', provider_status = 'SUCCESS', provider_final = TRUE, paid_at = now(), confirmed_source = p_source
     WHERE id = p_payment_id;

    PERFORM set_config('event_village.subscription_flow', 'on', true);
    IF v_mode = 'CHANGEMENT' THEN
        INSERT INTO public.partner_subscriptions (partner_id, plan_id, plan_code, plan_name, period, period_days, kind, list_price,
                                                  amount_paid, max_active_events, max_active_products, starts_at, ends_at, payment_id)
        VALUES (pa.id, pl.id, COALESCE(m->>'plan_code', pl.code), COALESCE(m->>'plan_name', pl.name), cur.period, cur.period_days,
                'CHANGEMENT', (m->>'list_price')::numeric, v_pay.amount,
                (m->>'max_active_events')::integer, (m->>'max_active_products')::integer, now(), cur.ends_at, p_payment_id)
        RETURNING id, starts_at, ends_at INTO v_sub, v_start, v_stop;
        UPDATE public.partner_subscriptions SET replaced_at = now(), replaced_by = v_sub WHERE id = cur.id;
    ELSE
        v_days := COALESCE((m->>'period_days')::integer, 30);
        v_start := COALESCE(private.subscription_chain_end(pa.id, now()), now());
        INSERT INTO public.partner_subscriptions (partner_id, plan_id, plan_code, plan_name, period, period_days, kind, list_price,
                                                  amount_paid, max_active_events, max_active_products, starts_at, ends_at, payment_id)
        VALUES (pa.id, pl.id, COALESCE(m->>'plan_code', pl.code), COALESCE(m->>'plan_name', pl.name), COALESCE(m->>'period', 'MONTHLY'),
                v_days, 'PAYE', COALESCE((m->>'list_price')::numeric, v_pay.amount), v_pay.amount,
                CASE WHEN m ? 'max_active_events' THEN (m->>'max_active_events')::integer ELSE pl.max_active_events END,
                CASE WHEN m ? 'max_active_products' THEN (m->>'max_active_products')::integer ELSE pl.max_active_products END,
                v_start, v_start + make_interval(days => v_days), p_payment_id)
        RETURNING id, starts_at, ends_at INTO v_sub, v_start, v_stop;
    END IF;
    IF v_start <= now() AND pl.id IS NOT NULL THEN
        UPDATE public.partners SET subscription_plan_id = pl.id, updated_at = now() WHERE id = pa.id;
    END IF;

    -- Compte « abonnements » du grand livre : montant payé, une écriture par paiement (clé unique)
    PERFORM public.fin_ledger_credit(pa.user_id, 'ABONNEMENT', pa.id, 'ABONNEMENT', v_pay.amount, now(),
        jsonb_build_object('payment_id', p_payment_id), 'ABONNEMENT-' || p_payment_id::text,
        format('Abonnement %s du %s au %s', COALESCE(m->>'plan_name', pl.name),
               to_char(v_start AT TIME ZONE 'Africa/Dakar', 'DD/MM/YYYY'), to_char(v_stop AT TIME ZONE 'Africa/Dakar', 'DD/MM/YYYY')));

    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, new_value, metadata)
    VALUES (NULL, 'SYSTEM', 'SUBSCRIPTION_PAID', 'partners', pa.id,
            jsonb_build_object('subscription_id', v_sub, 'plan', COALESCE(m->>'plan_code', pl.code), 'starts_at', v_start, 'ends_at', v_stop),
            jsonb_build_object('payment_id', p_payment_id, 'amount', v_pay.amount, 'mode', COALESCE(v_mode, 'SUITE'), 'source', p_source));

    PERFORM public.notif_enqueue(jsonb_build_object(
        'type', 'SUBSCRIPTION_ACTIVATED',
        'key', 'SUBSCRIPTION_ACTIVATED:' || v_sub::text,
        'user_id', pa.user_id,
        'data', jsonb_build_object('partner_id', pa.id, 'plan_id', pl.id, 'plan', COALESCE(m->>'plan_name', pl.name),
                                   'days', GREATEST(1, ceil(extract(epoch FROM (v_stop - GREATEST(v_start, now()))) / 86400)::integer))
    ));
    RETURN jsonb_build_object('result', 'CONFIRMED', 'subscription_id', v_sub, 'starts_at', v_start, 'ends_at', v_stop);
END;
$$;
REVOKE ALL ON FUNCTION public.subscription_payment_confirm(uuid, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.subscription_payment_confirm(uuid, text) TO service_role;

-- ── 7. Essai : outils ───────────────────────────────────────────────────────
-- Empreinte du numéro du compte (9 derniers chiffres), NULL sans numéro
CREATE OR REPLACE FUNCTION private.subscription_phone_hash(p_user uuid)
RETURNS text
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT CASE WHEN length(regexp_replace(COALESCE(u.phone, ''), '\D', '', 'g')) >= 9
                THEN encode(sha256(convert_to(right(regexp_replace(u.phone, '\D', '', 'g'), 9), 'UTF8')), 'hex') END
      FROM public.users u WHERE u.id = p_user;
$$;
REVOKE ALL ON FUNCTION private.subscription_phone_hash(uuid) FROM PUBLIC, anon, authenticated, service_role;

-- Durée de l'essai d'une fiche : durée propre, sinon 90 jours au moins pour un fondateur, sinon durée par défaut
CREATE OR REPLACE FUNCTION private.subscription_trial_days(p_partner uuid)
RETURNS integer
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT COALESCE(pa.trial_days,
                    CASE WHEN pa.is_founder THEN GREATEST(90, COALESCE((SELECT s.trial_days FROM public.subscription_settings s WHERE s.id), 60))
                         ELSE COALESCE((SELECT s.trial_days FROM public.subscription_settings s WHERE s.id), 60) END)
      FROM public.partners pa WHERE pa.id = p_partner;
$$;
REVOKE ALL ON FUNCTION private.subscription_trial_days(uuid) FROM PUBLIC, anon, authenticated, service_role;

-- Un essai a-t-il déjà été accordé à ce compte ou à ce numéro, sur une AUTRE fiche ?
CREATE OR REPLACE FUNCTION private.subscription_trial_used(p_partner uuid, p_user uuid, p_phone_hash text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT EXISTS (SELECT 1 FROM public.subscription_trial_grants g
                    WHERE NOT g.refused AND g.partner_id IS DISTINCT FROM p_partner
                      AND (g.user_id = p_user OR (p_phone_hash IS NOT NULL AND g.phone_hash = p_phone_hash)));
$$;
REVOKE ALL ON FUNCTION private.subscription_trial_used(uuid, uuid, text) FROM PUBLIC, anon, authenticated, service_role;

-- ----------------------------------------------------------------------------
-- activate_partner_trial : recopie intégrale de 20261103000006_lot6_pros_admin.sql:826-916, ajouts seuls :
-- durée lue par private.subscription_trial_days (après la règle d'origine 60/90) ; essai refusé (0 jour, compte rendu)
-- si le compte ou son numéro a déjà eu un essai sur une autre fiche ; essai inscrit à subscription_trial_grants ;
-- TRIAL_STARTED seulement pour un essai d'au moins un jour.
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.activate_partner_trial(p_partner_id UUID)
RETURNS JSONB
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_partner RECORD;
    v_trial_days INT := 60;
    v_started_at TIMESTAMPTZ;
    v_ends_at TIMESTAMPTZ;
    v_phone_hash TEXT;
    v_refused BOOLEAN := FALSE;
BEGIN
    SELECT * INTO v_partner FROM public.partners WHERE id = p_partner_id FOR UPDATE;

    IF NOT FOUND THEN
        RETURN jsonb_build_object('success', false, 'error', 'Partenaire introuvable');
    END IF;

    -- Si la période d'essai a déjà été démarrée, on ne la recalcule PAS (IDEMPOTENCE STRICTE)
    IF v_partner.trial_started_at IS NOT NULL THEN
        RETURN jsonb_build_object(
            'success', true,
            'is_new_activation', false,
            'trial_started_at', v_partner.trial_started_at,
            'trial_ends_at', v_partner.trial_ends_at,
            'status', v_partner.status
        );
    END IF;

    -- Durée : 90 jours si Founder, sinon 60 jours Standard
    IF v_partner.is_founder = TRUE THEN
        v_trial_days := 90;
    ELSE
        v_trial_days := 60;
    END IF;

    -- Lot 13a-1 : durée réglable (fiche précise, fondateur, durée par défaut) ; un essai par compte et par numéro
    v_trial_days := COALESCE(private.subscription_trial_days(p_partner_id), v_trial_days);
    v_phone_hash := private.subscription_phone_hash(v_partner.user_id);
    IF private.subscription_trial_used(p_partner_id, v_partner.user_id, v_phone_hash) THEN
        v_trial_days := 0;
        v_refused := TRUE;
    END IF;

    v_started_at := now();
    v_ends_at := now() + (v_trial_days || ' days')::INTERVAL;

    -- Mise à jour du partenaire et synchronisation de son compte utilisateur
    UPDATE public.partners
    SET
        trial_started_at = v_started_at,
        trial_ends_at = v_ends_at,
        updated_at = now()
    WHERE id = p_partner_id;

    INSERT INTO public.subscription_trial_grants (partner_id, user_id, phone_hash, days, refused)
    VALUES (p_partner_id, v_partner.user_id, v_phone_hash, v_trial_days, v_refused);

    UPDATE public.users
    SET
        status = 'ACTIF',
        updated_at = now()
    WHERE id = v_partner.user_id AND status::text = 'EN_ATTENTE';

    -- Journal d'audit de la première activation
    INSERT INTO public.audit_logs (
        user_id,
        user_role,
        action,
        object_type,
        object_id,
        new_value,
        metadata
    ) VALUES (
        v_partner.user_id,
        'PARTENAIRE',
        'FIRST_ACTIVATION',
        'partners',
        p_partner_id,
        jsonb_build_object('trial_days', v_trial_days, 'trial_ends_at', v_ends_at),
        jsonb_build_object('is_founder', v_partner.is_founder)
        || jsonb_build_object('trial_refused', v_refused)
    );

    -- Lot 6 (J2.8) : avis de début d'essai (in-app, SMS), une fois par partenaire.
    IF v_trial_days > 0 THEN
    PERFORM public.notif_enqueue(jsonb_build_object(
        'type', 'TRIAL_STARTED',
        'key', 'TRIAL_STARTED:' || p_partner_id::text,
        'user_id', v_partner.user_id,
        'data', jsonb_build_object('partner_id', p_partner_id, 'days', v_trial_days)
    ));
    END IF;

    RETURN jsonb_build_object(
        'success', true,
        'is_new_activation', true,
        'trial_days', v_trial_days,
        'trial_started_at', v_started_at,
        'trial_ends_at', v_ends_at,
        'status', v_partner.status
    );
END;
$$;

-- ── 8. L'essai commence à la première validation de la fiche ────────────────
CREATE OR REPLACE FUNCTION private.partner_trial_on_validation()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    PERFORM public.activate_partner_trial(NEW.id);
    RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION private.partner_trial_on_validation() FROM PUBLIC, anon, authenticated, service_role;

DROP TRIGGER IF EXISTS trg_partners_trial_on_validation ON public.partners;
CREATE TRIGGER trg_partners_trial_on_validation
    AFTER UPDATE OF status ON public.partners
    FOR EACH ROW
    WHEN (OLD.status::text = 'EN_ATTENTE' AND NEW.status::text = 'VALIDE' AND NEW.trial_started_at IS NULL)
    EXECUTE FUNCTION private.partner_trial_on_validation();

-- ----------------------------------------------------------------------------
-- notif_partners_subscription : recopie intégrale de 20261103000006_lot6_pros_admin.sql:776-808, ajout seul : aucun
-- avis pendant une écriture des fonctions d'abonnement (réglage de transaction event_village.subscription_flow, posé
-- par subscription_payment_confirm et les fonctions du super-administrateur, qui mettent leur propre avis en file).
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.notif_partners_subscription()
RETURNS trigger
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_plan_name text;
    v_period    text;
    v_days      integer;
BEGIN
    IF COALESCE(current_setting('event_village.subscription_flow', true), '') = 'on' THEN
        RETURN NEW;
    END IF;
    IF NEW.user_id IS NULL OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = NEW.user_id) THEN
        RETURN NEW;
    END IF;
    SELECT sp.name, sp.billing_period INTO v_plan_name, v_period FROM public.subscription_plans sp WHERE sp.id = NEW.subscription_plan_id;
    v_days := CASE
        WHEN NEW.trial_ends_at IS NOT NULL AND NEW.trial_ends_at > now()
            THEN ceil(extract(epoch FROM (NEW.trial_ends_at - now())) / 86400)::integer
        WHEN upper(COALESCE(v_period, '')) IN ('YEARLY', 'ANNUAL', 'ANNUEL') THEN 365
        ELSE 30
    END;
    PERFORM public.notif_enqueue(jsonb_build_object(
        'type', 'SUBSCRIPTION_ACTIVATED',
        'key', 'SUBSCRIPTION_ACTIVATED:' || NEW.id::text || ':' || NEW.subscription_plan_id::text || ':'
               || COALESCE(floor(extract(epoch FROM NEW.trial_ends_at))::bigint::text, 'sans-echeance'),
        'user_id', NEW.user_id,
        'data', jsonb_build_object('partner_id', NEW.id, 'plan_id', NEW.subscription_plan_id,
                                   'plan', COALESCE(v_plan_name, 'Event Village'), 'days', v_days)
    ));
    RETURN NEW;
END;
$$;

-- ── 10. Rattrapage : fiches validées sans essai commencé ────────────────────
DO $$
DECLARE
    r record;
BEGIN
    FOR r IN SELECT id FROM public.partners WHERE status::text = 'VALIDE' AND trial_started_at IS NULL ORDER BY created_at LOOP
        PERFORM public.activate_partner_trial(r.id);
    END LOOP;
END;
$$;

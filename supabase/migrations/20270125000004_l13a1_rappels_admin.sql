-- ============================================================================
-- EVENT VILLAGE — LOT 13a-1, migration 4/4 : rappels, avis, écrans (partenaire et super-administrateur)
-- ============================================================================
--  1. Quatre avis, étapes importantes (cloche, SMS, e-mail à une adresse vérifiée, notification), reportés la nuit
--     (1 h-7 h, night_policy DEFER), indispensables (jamais coupés faute d'accord) :
--     SUBSCRIPTION_TRIAL_ENDING (J-7 et J-3), SUBSCRIPTION_TRIAL_ENDED, SUBSCRIPTION_EXPIRING (J-7 et J-3),
--     SUBSCRIPTION_EXPIRED ;
--  2. public.subscription_daily(p) : appelée par la tâche planifiée existante /api/cron/reminders (toutes les 5 min),
--     à partir de 9 h (heure de Dakar) : rappels J-7, J-3 et de fin, une seule fois chacun (subscription_reminders, clé
--     primaire, puis clé de la boîte d'envoi) ; plan affiché sur la fiche tenu à jour quand une période payée d'avance
--     commence ;
--  3. public.subscription_partner_view(compte) : tout l'écran « Mon abonnement » en une lecture (état, offres avec leurs
--     montants exacts, historique des périodes et des paiements) ;
--  4. fonctions du super-administrateur (rôle SUPERADMIN vérifié en base ; écriture : mot de passe et code administrateur
--     revérifiés par admin_identity_check, motif obligatoire, journal) : vue d'ensemble, modification d'une offre (avec
--     historique ; le prix payé des abonnements en cours ne change jamais : il est figé dans partner_subscriptions),
--     durée de l'essai par défaut, durée de l'essai d'une fiche, période offerte (fondatrice).
-- Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

-- ── 1. Registre des avis ────────────────────────────────────────────────────
INSERT INTO public.notification_types (type, family, topic, channels, audience, suspended_policy, sync_only, admin_permission, night_policy) VALUES
    ('SUBSCRIPTION_TRIAL_ENDING', 'ESSENTIAL', NULL, ARRAY['IN_APP', 'SMS', 'EMAIL', 'PUSH'], 'PARTNER', 'BLOCK', FALSE, NULL, 'DEFER'),
    ('SUBSCRIPTION_TRIAL_ENDED',  'ESSENTIAL', NULL, ARRAY['IN_APP', 'SMS', 'EMAIL', 'PUSH'], 'PARTNER', 'BLOCK', FALSE, NULL, 'DEFER'),
    ('SUBSCRIPTION_EXPIRING',     'ESSENTIAL', NULL, ARRAY['IN_APP', 'SMS', 'EMAIL', 'PUSH'], 'PARTNER', 'BLOCK', FALSE, NULL, 'DEFER'),
    ('SUBSCRIPTION_EXPIRED',      'ESSENTIAL', NULL, ARRAY['IN_APP', 'SMS', 'EMAIL', 'PUSH'], 'PARTNER', 'BLOCK', FALSE, NULL, 'DEFER')
ON CONFLICT (type) DO UPDATE SET family = EXCLUDED.family, topic = EXCLUDED.topic, channels = EXCLUDED.channels,
    audience = EXCLUDED.audience, suspended_policy = EXCLUDED.suspended_policy, sync_only = EXCLUDED.sync_only,
    admin_permission = EXCLUDED.admin_permission, night_policy = EXCLUDED.night_policy;

-- ── 2. Tâche quotidienne ────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.subscription_daily(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_now     timestamptz := COALESCE(NULLIF(p->>'now', '')::timestamptz, now());
    v_only    uuid[] := ARRAY(SELECT public.try_uuid(x) FROM jsonb_array_elements_text(COALESCE(p->'only_partner_ids', '[]'::jsonb)) AS x);
    r         record;
    v_end     timestamptz;
    v_last    timestamptz;
    v_kind    text;
    v_step    text;
    v_type    text;
    v_plan    text;
    v_rows    integer;
    v_created integer := 0;
    v_synced  integer := 0;
BEGIN
    IF v_now < now() - interval '1 minute' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_NOW', 'message', 'Heure simulée dans le passé.');
    END IF;

    -- Plan affiché sur la fiche : celui de la période en cours (période payée d'avance qui commence)
    PERFORM set_config('event_village.subscription_flow', 'on', true);
    UPDATE public.partners pa SET subscription_plan_id = s.plan_id, updated_at = now()
      FROM public.partner_subscriptions s
     WHERE s.partner_id = pa.id AND s.starts_at <= v_now AND COALESCE(s.replaced_at, s.ends_at) > v_now AND s.plan_id IS NOT NULL
       AND pa.subscription_plan_id IS DISTINCT FROM s.plan_id
       AND (cardinality(v_only) = 0 OR pa.id = ANY (v_only));
    GET DIAGNOSTICS v_synced = ROW_COUNT;

    IF extract(hour FROM v_now AT TIME ZONE 'Africa/Dakar') < 9 THEN
        RETURN jsonb_build_object('ok', true, 'created', 0, 'synced', v_synced);
    END IF;

    FOR r IN
        SELECT pa.id, pa.user_id, pa.trial_started_at, pa.trial_ends_at
          FROM public.partners pa
         WHERE pa.status::text = 'VALIDE' AND pa.trial_started_at IS NOT NULL
           AND (cardinality(v_only) = 0 OR pa.id = ANY (v_only))
           AND (pa.trial_ends_at BETWEEN v_now - interval '3 days' AND v_now + interval '8 days'
                OR EXISTS (SELECT 1 FROM public.partner_subscriptions s
                            WHERE s.partner_id = pa.id
                              AND COALESCE(s.replaced_at, s.ends_at) BETWEEN v_now - interval '3 days' AND v_now + interval '8 days'))
         ORDER BY pa.id
    LOOP
        v_end := private.subscription_chain_end(r.id, v_now);
        IF v_end IS NOT NULL THEN
            v_last := v_end;
            IF v_end - v_now > interval '7 days' THEN
                CONTINUE;
            END IF;
            v_step := CASE WHEN v_end - v_now <= interval '3 days' THEN 'J3' ELSE 'J7' END;
        ELSE
            SELECT GREATEST(r.trial_ends_at, max(COALESCE(s.replaced_at, s.ends_at))) INTO v_last
              FROM public.partner_subscriptions s WHERE s.partner_id = r.id AND COALESCE(s.replaced_at, s.ends_at) <= v_now;
            v_last := COALESCE(v_last, r.trial_ends_at);
            IF v_last IS NULL OR v_last < v_now - interval '3 days' OR v_last > v_now THEN
                CONTINUE;
            END IF;
            v_step := 'FIN';
        END IF;
        -- Essai ou offre : la dernière période de la couverture
        SELECT s.plan_name INTO v_plan FROM public.partner_subscriptions s
         WHERE s.partner_id = r.id AND COALESCE(s.replaced_at, s.ends_at) = v_last
         ORDER BY s.starts_at DESC LIMIT 1;
        v_kind := CASE WHEN v_plan IS NULL THEN 'ESSAI' ELSE 'OFFRE' END;
        -- Essai refusé (compte ou numéro qui en a déjà eu un : zéro jour) : aucun avis d'essai
        IF v_kind = 'ESSAI' AND r.trial_ends_at <= r.trial_started_at THEN
            CONTINUE;
        END IF;
        v_type := CASE v_kind || ':' || CASE WHEN v_step = 'FIN' THEN 'FIN' ELSE 'AVANT' END
            WHEN 'ESSAI:AVANT' THEN 'SUBSCRIPTION_TRIAL_ENDING' WHEN 'ESSAI:FIN' THEN 'SUBSCRIPTION_TRIAL_ENDED'
            WHEN 'OFFRE:AVANT' THEN 'SUBSCRIPTION_EXPIRING' ELSE 'SUBSCRIPTION_EXPIRED' END;

        INSERT INTO public.subscription_reminders (partner_id, ends_at, step, kind) VALUES (r.id, v_last, v_step, v_kind)
        ON CONFLICT DO NOTHING;
        GET DIAGNOSTICS v_rows = ROW_COUNT;
        -- Un J-3 passé rend le J-7 sans objet (couverture de moins de 3 jours) : jamais envoyé après
        IF v_step = 'J3' THEN
            INSERT INTO public.subscription_reminders (partner_id, ends_at, step, kind) VALUES (r.id, v_last, 'J7', v_kind)
            ON CONFLICT DO NOTHING;
        END IF;
        IF v_rows = 1 THEN
            v_created := v_created + public.notif_enqueue(jsonb_build_object(
                'type', v_type,
                'key', v_type || ':' || r.id::text || ':' || floor(extract(epoch FROM v_last))::bigint::text || ':' || v_step,
                'user_id', r.user_id, 'now', v_now,
                'data', jsonb_build_object('ends_at', v_last, 'days', GREATEST(0, ceil(extract(epoch FROM (v_last - v_now)) / 86400)::integer))
                        || CASE WHEN v_plan IS NULL THEN '{}'::jsonb ELSE jsonb_build_object('plan', v_plan) END));
        END IF;
    END LOOP;
    RETURN jsonb_build_object('ok', true, 'created', v_created, 'synced', v_synced);
END;
$$;
REVOKE ALL ON FUNCTION public.subscription_daily(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.subscription_daily(jsonb) TO service_role;

-- ── 3. Écran « Mon abonnement » ─────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.subscription_partner_view(p_user uuid)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_partner uuid;
    s         jsonb;
    v_plans   jsonb;
    v_history jsonb;
    v_payments jsonb;
BEGIN
    SELECT id INTO v_partner FROM public.partners WHERE user_id = p_user;
    IF v_partner IS NULL THEN
        RETURN NULL;
    END IF;
    s := public.subscription_state(v_partner);
    SELECT COALESCE(jsonb_agg(jsonb_build_object(
               'id', pl.id, 'code', pl.code, 'name', pl.name, 'description', pl.description,
               'price_monthly', pl.price, 'price_quarterly', pl.price_quarterly, 'benefits', pl.benefits,
               'max_active_events', pl.max_active_events, 'max_active_products', pl.max_active_products,
               'is_recommended', pl.is_recommended,
               'quote_monthly', private.subscription_quote_for(v_partner, pl.id, 'MONTHLY', 'SUITE', now()),
               'quote_quarterly', private.subscription_quote_for(v_partner, pl.id, 'QUARTERLY', 'SUITE', now()),
               'quote_change', private.subscription_quote_for(v_partner, pl.id, NULL, 'CHANGEMENT', now()))
               ORDER BY pl.display_order, pl.price), '[]'::jsonb)
      INTO v_plans FROM public.subscription_plans pl WHERE pl.is_active;
    SELECT COALESCE(jsonb_agg(jsonb_build_object(
               'id', x.id, 'plan_name', x.plan_name, 'period', x.period, 'kind', x.kind, 'amount_paid', x.amount_paid,
               'starts_at', x.starts_at, 'ends_at', COALESCE(x.replaced_at, x.ends_at), 'payment_id', x.payment_id, 'reason',
               CASE WHEN x.kind = 'OFFERT' THEN x.reason END) ORDER BY x.starts_at DESC), '[]'::jsonb)
      INTO v_history FROM (SELECT * FROM public.partner_subscriptions WHERE partner_id = v_partner ORDER BY starts_at DESC LIMIT 50) x;
    SELECT COALESCE(jsonb_agg(jsonb_build_object(
               'id', y.id, 'amount', y.amount, 'status', y.status::text, 'operator', y.operator::text,
               'created_at', y.created_at, 'paid_at', y.paid_at, 'plan_name', y.metadata->>'plan_name',
               'period', y.metadata->>'period', 'mode', y.metadata->>'mode') ORDER BY y.created_at DESC), '[]'::jsonb)
      INTO v_payments FROM (SELECT * FROM public.payments WHERE partner_id = v_partner AND payment_target::text = 'SUBSCRIPTION'
                             AND status::text IN ('SUCCESS', 'PENDING', 'REFUND_PENDING', 'REFUNDED')
                             ORDER BY created_at DESC LIMIT 30) y;
    RETURN jsonb_build_object('state', s, 'plans', v_plans, 'history', v_history, 'payments', v_payments,
                              'trial_days_default', (SELECT trial_days FROM public.subscription_settings WHERE id));
END;
$$;
REVOKE ALL ON FUNCTION public.subscription_partner_view(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.subscription_partner_view(uuid) TO service_role;

-- ── 4. Super-administrateur ─────────────────────────────────────────────────
-- Refus : compte non SUPERADMIN ou inactif ; écriture : mot de passe et code administrateur récents (admin_identity_check)
CREATE OR REPLACE FUNCTION private.subscription_admin_refusal(p jsonb, p_identity boolean)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor    uuid := public.try_uuid(p->>'actor_id');
    v_identity text;
BEGIN
    IF v_actor IS NULL
       OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_actor AND u.status::text = 'ACTIF')
       OR NOT EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = v_actor AND r.role::text = 'SUPERADMIN') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'SUPERADMIN_ONLY', 'message', 'Seul un super-administrateur gère les offres et les abonnements.');
    END IF;
    IF p_identity THEN
        v_identity := public.admin_identity_check(jsonb_build_object('user_id', v_actor, 'session_id', p->>'session_id', 'device_key', p->>'device_key'));
        IF v_identity IS NOT NULL THEN
            RETURN jsonb_build_object('ok', false, 'code', v_identity,
                'message', CASE v_identity WHEN 'PASSWORD_CONFIRMATION_REQUIRED' THEN 'Par sécurité, saisissez votre mot de passe pour continuer.'
                                           ELSE 'Par sécurité, saisissez le code administrateur reçu par SMS pour continuer.' END);
        END IF;
    END IF;
    RETURN NULL;
END;
$$;
REVOKE ALL ON FUNCTION private.subscription_admin_refusal(jsonb, boolean) FROM PUBLIC, anon, authenticated, service_role;

-- Motif : 3 à 500 caractères, sans caractère de contrôle ; NULL si invalide
CREATE OR REPLACE FUNCTION private.subscription_reason(p_value jsonb)
RETURNS text
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
    SELECT CASE WHEN jsonb_typeof(p_value) = 'string'
                 AND char_length(btrim(p_value #>> '{}')) BETWEEN 3 AND 500
                 AND (p_value #>> '{}') !~ '[[:cntrl:]]'
                THEN btrim(p_value #>> '{}') END;
$$;
REVOKE ALL ON FUNCTION private.subscription_reason(jsonb) FROM PUBLIC, anon, authenticated, service_role;

-- Vue d'ensemble : offres (visibles et masquées), réglage, historique des offres, abonnements qui expirent
CREATE OR REPLACE FUNCTION public.admin_subscription_overview(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_refusal jsonb := private.subscription_admin_refusal(p, false);
    v_plans   jsonb;
    v_changes jsonb;
    v_expiring jsonb;
    v_offered jsonb;
BEGIN
    IF v_refusal IS NOT NULL THEN RETURN v_refusal; END IF;
    SELECT COALESCE(jsonb_agg(jsonb_build_object(
               'id', pl.id, 'code', pl.code, 'name', pl.name, 'description', pl.description, 'price_monthly', pl.price,
               'price_quarterly', pl.price_quarterly, 'benefits', pl.benefits, 'max_active_events', pl.max_active_events,
               'max_active_products', pl.max_active_products, 'display_order', pl.display_order, 'is_active', pl.is_active,
               'is_recommended', pl.is_recommended, 'updated_at', pl.updated_at,
               'active_subscriptions', (SELECT count(*) FROM public.partner_subscriptions s
                                         WHERE s.plan_id = pl.id AND s.starts_at <= now() AND COALESCE(s.replaced_at, s.ends_at) > now()))
               ORDER BY pl.display_order, pl.price), '[]'::jsonb)
      INTO v_plans FROM public.subscription_plans pl WHERE pl.code !~ '^TEST-';
    SELECT COALESCE(jsonb_agg(jsonb_build_object('id', c.id, 'plan_code', c.plan_code, 'actor_id', c.actor_id, 'reason', c.reason,
               'before', c.before_value, 'after', c.after_value, 'created_at', c.created_at) ORDER BY c.created_at DESC), '[]'::jsonb)
      INTO v_changes FROM (SELECT * FROM public.subscription_plan_changes ORDER BY created_at DESC LIMIT 30) c;
    SELECT COALESCE(jsonb_agg(z ORDER BY z->>'covered_until' NULLS FIRST), '[]'::jsonb) INTO v_expiring FROM (
        SELECT jsonb_build_object('partner_id', pa.id, 'name', COALESCE(pa.commercial_name, pa.company_name),
                   'covered_until', private.subscription_chain_end(pa.id, now()),
                   'ended_at', GREATEST(pa.trial_ends_at, (SELECT max(COALESCE(s.replaced_at, s.ends_at)) FROM public.partner_subscriptions s WHERE s.partner_id = pa.id)),
                   'plan_name', (SELECT s.plan_name FROM public.partner_subscriptions s WHERE s.partner_id = pa.id ORDER BY s.ends_at DESC LIMIT 1),
                   'is_founder', pa.is_founder, 'trial_days', pa.trial_days) AS z
          FROM public.partners pa
         WHERE pa.status::text = 'VALIDE' AND pa.trial_started_at IS NOT NULL
           AND GREATEST(pa.trial_ends_at, (SELECT max(COALESCE(s.replaced_at, s.ends_at)) FROM public.partner_subscriptions s WHERE s.partner_id = pa.id))
               BETWEEN now() - interval '30 days' AND now() + interval '14 days'
         LIMIT 200) q;
    SELECT COALESCE(jsonb_agg(jsonb_build_object('id', s.id, 'partner_id', s.partner_id,
               'name', (SELECT COALESCE(pa.commercial_name, pa.company_name) FROM public.partners pa WHERE pa.id = s.partner_id),
               'plan_name', s.plan_name, 'starts_at', s.starts_at, 'ends_at', s.ends_at, 'reason', s.reason, 'created_at', s.created_at)
               ORDER BY s.created_at DESC), '[]'::jsonb)
      INTO v_offered FROM (SELECT * FROM public.partner_subscriptions WHERE kind = 'OFFERT' ORDER BY created_at DESC LIMIT 50) s;
    RETURN jsonb_build_object('ok', true, 'plans', v_plans, 'changes', v_changes, 'expiring', v_expiring, 'offered', v_offered,
                              'trial_days', (SELECT trial_days FROM public.subscription_settings WHERE id));
END;
$$;
REVOKE ALL ON FUNCTION public.admin_subscription_overview(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_subscription_overview(jsonb) TO service_role;

-- Recherche d'une fiche validée par son nom (période offerte, durée de l'essai)
CREATE OR REPLACE FUNCTION public.admin_subscription_partner_search(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_refusal jsonb := private.subscription_admin_refusal(p, false);
    v_q       text := btrim(COALESCE(p->>'q', ''));
    v_rows    jsonb;
BEGIN
    IF v_refusal IS NOT NULL THEN RETURN v_refusal; END IF;
    IF char_length(v_q) < 2 OR char_length(v_q) > 80 THEN
        RETURN jsonb_build_object('ok', true, 'partners', '[]'::jsonb);
    END IF;
    SELECT COALESCE(jsonb_agg(z), '[]'::jsonb) INTO v_rows FROM (
        SELECT jsonb_build_object('partner_id', pa.id, 'name', COALESCE(pa.commercial_name, pa.company_name), 'city', pa.city,
                   'is_founder', pa.is_founder, 'trial_days', pa.trial_days, 'state', public.subscription_state(pa.id)) AS z
          FROM public.partners pa
         WHERE pa.status::text = 'VALIDE'
           AND (pa.company_name ILIKE '%' || replace(replace(v_q, '%', ''), '_', '') || '%'
                OR pa.commercial_name ILIKE '%' || replace(replace(v_q, '%', ''), '_', '') || '%')
         ORDER BY pa.company_name LIMIT 10) q;
    RETURN jsonb_build_object('ok', true, 'partners', v_rows);
END;
$$;
REVOKE ALL ON FUNCTION public.admin_subscription_partner_search(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_subscription_partner_search(jsonb) TO service_role;

-- Modifier une offre : nom, texte, prix, avantages, limites, ordre, visible, conseillée. Historique avant/après.
CREATE OR REPLACE FUNCTION public.admin_subscription_plan_save(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_refusal jsonb := private.subscription_admin_refusal(p, true);
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_plan    uuid := public.try_uuid(p->>'plan_id');
    v_reason  text := private.subscription_reason(p->'reason');
    old       record;
    v_name    text := btrim(COALESCE(p->>'name', ''));
    v_desc    text := NULLIF(btrim(COALESCE(p->>'description', '')), '');
    v_month   numeric;
    v_quarter numeric;
    v_events  integer;
    v_products integer;
    v_order   integer;
    v_benefits jsonb := COALESCE(p->'benefits', '[]'::jsonb);
    v_before  jsonb;
    v_after   jsonb;
BEGIN
    IF v_refusal IS NOT NULL THEN RETURN v_refusal; END IF;
    IF v_reason IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez le motif du changement (3 à 500 caractères).');
    END IF;
    SELECT * INTO old FROM public.subscription_plans WHERE id = v_plan FOR UPDATE;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PLAN_NOT_FOUND', 'message', 'Offre introuvable : rechargez la page.');
    END IF;
    IF char_length(v_name) NOT BETWEEN 2 AND 40 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_NAME', 'message', 'Le nom de l’offre compte de 2 à 40 caractères.');
    END IF;
    IF v_desc IS NOT NULL AND char_length(v_desc) > 300 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_DESCRIPTION', 'message', 'Le texte de présentation compte 300 caractères au plus.');
    END IF;
    IF jsonb_typeof(p->'price_monthly') <> 'number' OR (p->>'price_monthly')::numeric <> trunc((p->>'price_monthly')::numeric)
       OR (p->>'price_monthly')::numeric NOT BETWEEN 100 AND 10000000 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_PRICE', 'message', 'Le prix mensuel est un nombre entier de francs, de 100 à 10 000 000.');
    END IF;
    v_month := (p->>'price_monthly')::numeric;
    IF jsonb_typeof(p->'price_quarterly') = 'number' THEN
        v_quarter := (p->>'price_quarterly')::numeric;
        IF v_quarter <> trunc(v_quarter) OR v_quarter NOT BETWEEN 100 AND 30000000 THEN
            RETURN jsonb_build_object('ok', false, 'code', 'INVALID_PRICE', 'message', 'Le prix trimestriel est un nombre entier de francs, de 100 à 30 000 000.');
        END IF;
    ELSIF p ? 'price_quarterly' AND jsonb_typeof(p->'price_quarterly') <> 'null' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_PRICE', 'message', 'Le prix trimestriel est un nombre entier de francs, ou vide.');
    END IF;
    IF jsonb_typeof(p->'max_active_events') = 'number' THEN
        v_events := (p->>'max_active_events')::numeric::integer;
        IF (p->>'max_active_events')::numeric <> v_events OR v_events NOT BETWEEN 0 AND 100000 THEN
            RETURN jsonb_build_object('ok', false, 'code', 'INVALID_LIMIT', 'message', 'Le nombre d’événements en ligne est un nombre entier, ou vide pour « sans limite ».');
        END IF;
    END IF;
    IF jsonb_typeof(p->'max_active_products') = 'number' THEN
        v_products := (p->>'max_active_products')::numeric::integer;
        IF (p->>'max_active_products')::numeric <> v_products OR v_products NOT BETWEEN 0 AND 100000 THEN
            RETURN jsonb_build_object('ok', false, 'code', 'INVALID_LIMIT', 'message', 'Le nombre de produits en vente est un nombre entier, ou vide pour « sans limite ».');
        END IF;
    END IF;
    IF jsonb_typeof(p->'display_order') = 'number' AND (p->>'display_order')::numeric = trunc((p->>'display_order')::numeric) THEN
        v_order := (p->>'display_order')::numeric::integer;
    END IF;
    IF v_order IS NULL OR v_order NOT BETWEEN 0 AND 1000 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_ORDER', 'message', 'L’ordre d’affichage est un nombre de 0 à 1 000.');
    END IF;
    IF jsonb_typeof(v_benefits) <> 'array' OR jsonb_array_length(v_benefits) > 10
       OR EXISTS (SELECT 1 FROM jsonb_array_elements(v_benefits) b
                   WHERE jsonb_typeof(b) <> 'string' OR char_length(btrim(b #>> '{}')) NOT BETWEEN 2 AND 120 OR (b #>> '{}') ~ '[[:cntrl:]]') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_BENEFITS', 'message', 'Dix avantages au plus, de 2 à 120 caractères chacun.');
    END IF;
    IF jsonb_typeof(p->'is_active') <> 'boolean' OR jsonb_typeof(p->'is_recommended') <> 'boolean' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Demande incomplète : rechargez la page.');
    END IF;
    SELECT jsonb_agg(to_jsonb(btrim(b #>> '{}'))) INTO v_benefits FROM jsonb_array_elements(v_benefits) b;
    v_benefits := COALESCE(v_benefits, '[]'::jsonb);

    v_before := jsonb_build_object('name', old.name, 'description', old.description, 'price_monthly', old.price,
        'price_quarterly', old.price_quarterly, 'benefits', old.benefits, 'max_active_events', old.max_active_events,
        'max_active_products', old.max_active_products, 'display_order', old.display_order, 'is_active', old.is_active,
        'is_recommended', old.is_recommended);
    v_after := jsonb_build_object('name', v_name, 'description', v_desc, 'price_monthly', v_month, 'price_quarterly', v_quarter,
        'benefits', v_benefits, 'max_active_events', v_events, 'max_active_products', v_products, 'display_order', v_order,
        'is_active', (p->>'is_active')::boolean, 'is_recommended', (p->>'is_recommended')::boolean);
    IF v_before = v_after THEN
        RETURN jsonb_build_object('ok', true, 'changed', false, 'plan_id', v_plan);
    END IF;

    UPDATE public.subscription_plans
       SET name = v_name, description = v_desc, price = v_month, price_quarterly = v_quarter, benefits = v_benefits,
           max_active_events = v_events, max_active_products = v_products, display_order = v_order,
           is_active = (p->>'is_active')::boolean, is_recommended = (p->>'is_recommended')::boolean, updated_at = now()
     WHERE id = v_plan;
    IF (p->>'is_recommended')::boolean THEN
        UPDATE public.subscription_plans SET is_recommended = false, updated_at = now() WHERE id <> v_plan AND is_recommended;
    END IF;
    INSERT INTO public.subscription_plan_changes (plan_id, plan_code, actor_id, before_value, after_value, reason)
    VALUES (v_plan, old.code, v_actor, v_before, v_after, v_reason);
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, new_value, metadata)
    VALUES (v_actor, 'SUPERADMIN', 'SUBSCRIPTION_PLAN_UPDATED', 'subscription_plans', v_plan, v_before, v_after,
            jsonb_build_object('reason', v_reason, 'session_id', p->>'session_id'));
    RETURN jsonb_build_object('ok', true, 'changed', true, 'plan_id', v_plan);
END;
$$;
REVOKE ALL ON FUNCTION public.admin_subscription_plan_save(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_subscription_plan_save(jsonb) TO service_role;

-- Durée de l'essai : par défaut (partner_id absent) ou pour une fiche précise (vide = règle générale)
CREATE OR REPLACE FUNCTION public.admin_subscription_trial_set(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_refusal jsonb := private.subscription_admin_refusal(p, true);
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_partner uuid := public.try_uuid(p->>'partner_id');
    v_reason  text := private.subscription_reason(p->'reason');
    v_days    integer;
    pa        record;
    v_old     integer;
BEGIN
    IF v_refusal IS NOT NULL THEN RETURN v_refusal; END IF;
    IF v_reason IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez le motif du changement (3 à 500 caractères).');
    END IF;
    IF jsonb_typeof(p->'days') = 'number' THEN
        v_days := (p->>'days')::numeric::integer;
        IF (p->>'days')::numeric <> v_days OR v_days NOT BETWEEN 0 AND 365 THEN
            RETURN jsonb_build_object('ok', false, 'code', 'INVALID_DAYS', 'message', 'La durée de l’essai est un nombre de jours, de 0 à 365.');
        END IF;
    ELSIF v_partner IS NULL OR jsonb_typeof(p->'days') IS DISTINCT FROM 'null' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_DAYS', 'message', 'La durée de l’essai est un nombre de jours, de 0 à 365.');
    END IF;

    IF v_partner IS NULL THEN
        SELECT trial_days INTO v_old FROM public.subscription_settings WHERE id;
        UPDATE public.subscription_settings SET trial_days = v_days, updated_at = now(), updated_by = v_actor WHERE id;
        INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, new_value, metadata)
        VALUES (v_actor, 'SUPERADMIN', 'SUBSCRIPTION_TRIAL_DEFAULT_SET', 'subscription_settings', NULL,
                jsonb_build_object('trial_days', v_old), jsonb_build_object('trial_days', v_days), jsonb_build_object('reason', v_reason));
        RETURN jsonb_build_object('ok', true, 'trial_days', v_days);
    END IF;

    SELECT * INTO pa FROM public.partners WHERE id = v_partner FOR UPDATE;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PARTNER_NOT_FOUND', 'message', 'Fiche partenaire introuvable.');
    END IF;
    UPDATE public.partners SET trial_days = v_days, updated_at = now() WHERE id = v_partner;
    -- Essai commencé : sa fin suit la nouvelle durée (durée propre, ou règle générale si elle est vidée)
    IF pa.trial_started_at IS NOT NULL THEN
        UPDATE public.partners SET trial_ends_at = trial_started_at + make_interval(days => private.subscription_trial_days(v_partner))
         WHERE id = v_partner;
    END IF;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, new_value, metadata)
    VALUES (v_actor, 'SUPERADMIN', 'SUBSCRIPTION_TRIAL_PARTNER_SET', 'partners', v_partner,
            jsonb_build_object('trial_days', pa.trial_days, 'trial_ends_at', pa.trial_ends_at),
            jsonb_build_object('trial_days', v_days, 'trial_ends_at', (SELECT trial_ends_at FROM public.partners WHERE id = v_partner)),
            jsonb_build_object('reason', v_reason));
    RETURN jsonb_build_object('ok', true, 'partner_id', v_partner, 'trial_days', v_days,
                              'trial_ends_at', (SELECT trial_ends_at FROM public.partners WHERE id = v_partner));
END;
$$;
REVOKE ALL ON FUNCTION public.admin_subscription_trial_set(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_subscription_trial_set(jsonb) TO service_role;

-- Période offerte (fondatrice, geste) : sans paiement, à la suite de la couverture en cours, durée et motif notés
CREATE OR REPLACE FUNCTION public.admin_subscription_grant(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_refusal jsonb := private.subscription_admin_refusal(p, true);
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_partner uuid := public.try_uuid(p->>'partner_id');
    v_plan    uuid := public.try_uuid(p->>'plan_id');
    v_reason  text := private.subscription_reason(p->'reason');
    v_founder boolean := COALESCE((p->>'founder')::boolean, false);
    v_days    integer;
    pa        record;
    pl        record;
    v_start   timestamptz;
    v_sub     uuid;
BEGIN
    IF v_refusal IS NOT NULL THEN RETURN v_refusal; END IF;
    IF v_reason IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez le motif de la période offerte (3 à 500 caractères).');
    END IF;
    IF jsonb_typeof(p->'days') <> 'number' OR (p->>'days')::numeric <> trunc((p->>'days')::numeric)
       OR (p->>'days')::numeric NOT BETWEEN 1 AND 730 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_DAYS', 'message', 'La période offerte compte de 1 à 730 jours.');
    END IF;
    v_days := (p->>'days')::integer;
    SELECT * INTO pa FROM public.partners WHERE id = v_partner FOR UPDATE;
    IF NOT FOUND OR pa.status::text <> 'VALIDE' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PARTNER_NOT_VALIDATED', 'message', 'Une période offerte s’accorde à une fiche validée.');
    END IF;
    SELECT * INTO pl FROM public.subscription_plans WHERE id = v_plan;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PLAN_NOT_FOUND', 'message', 'Offre introuvable : rechargez la page.');
    END IF;
    IF EXISTS (SELECT 1 FROM public.partner_subscriptions s WHERE s.partner_id = v_partner AND s.starts_at > now() AND s.replaced_at IS NULL) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ALREADY_RENEWED', 'message', 'Cette fiche a déjà une période à venir : accordez la période offerte après celle-ci.');
    END IF;
    v_start := COALESCE(private.subscription_chain_end(v_partner, now()), now());
    PERFORM set_config('event_village.subscription_flow', 'on', true);
    INSERT INTO public.partner_subscriptions (partner_id, plan_id, plan_code, plan_name, period, period_days, kind, list_price, amount_paid,
                                              max_active_events, max_active_products, starts_at, ends_at, granted_by, reason)
    VALUES (v_partner, pl.id, pl.code, pl.name, 'OFFERT', v_days, 'OFFERT', pl.price, 0, pl.max_active_events, pl.max_active_products,
            v_start, v_start + make_interval(days => v_days), v_actor, v_reason)
    RETURNING id INTO v_sub;
    UPDATE public.partners
       SET is_founder = is_founder OR v_founder,
           subscription_plan_id = CASE WHEN v_start <= now() THEN pl.id ELSE subscription_plan_id END,
           updated_at = now()
     WHERE id = v_partner;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, new_value, metadata)
    VALUES (v_actor, 'SUPERADMIN', 'SUBSCRIPTION_GRANTED', 'partners', v_partner,
            jsonb_build_object('subscription_id', v_sub, 'plan', pl.code, 'days', v_days, 'starts_at', v_start, 'founder', v_founder),
            jsonb_build_object('reason', v_reason));
    PERFORM public.notif_enqueue(jsonb_build_object(
        'type', 'SUBSCRIPTION_ACTIVATED', 'key', 'SUBSCRIPTION_ACTIVATED:' || v_sub::text, 'user_id', pa.user_id,
        'data', jsonb_build_object('partner_id', v_partner, 'plan_id', pl.id, 'plan', pl.name, 'days', v_days)));
    RETURN jsonb_build_object('ok', true, 'subscription_id', v_sub, 'starts_at', v_start, 'ends_at', v_start + make_interval(days => v_days));
END;
$$;
REVOKE ALL ON FUNCTION public.admin_subscription_grant(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_subscription_grant(jsonb) TO service_role;

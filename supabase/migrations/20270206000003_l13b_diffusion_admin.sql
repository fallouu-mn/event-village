-- ============================================================================
-- EVENT VILLAGE — LOT 13b, migration 3/3 : diffusion, tâche quotidienne, rappels, écrans (organisateur, super-admin)
-- ============================================================================
--  1. public.promotion_rank(events) : champ calculé lu DANS la requête existante du catalogue public (aucune lecture de
--     plus) : rang de passage en tête (0 = premier) des événements mis en avant aujourd'hui, NULL sinon ; la tournée
--     avance d'un cran chaque minute (le catalogue est relu au plus toutes les 60 s) : chaque sortie payante passe en tête
--     à tour de rôle, aucune n'est cachée ;
--  2. deux avis, étapes importantes (cloche, SMS, e-mail à une adresse vérifiée, notification), reportés la nuit :
--     PROMOTION_ENDING (veille de la fin), PROMOTION_ENDED (fin) ;
--  3. public.promotion_daily(p) : appelée par /api/cron/reminders (toutes les 5 min) : jours retenus par un paiement qui
--     n'aboutit pas rendus ; mise en avant arrêtée (sans remboursement) quand l'événement n'est plus disponible (annulé,
--     retiré, terminé, commencé) et jours suivants rendus ; rappels de la veille (à partir de 9 h) et de la fin ;
--  4. public.promotion_partner_view(p) : tout l'écran de l'organisateur en une lecture (forfaits, calendrier d'un
--     événement, commandes, mises en avant en cours) ;
--  5. super-administrateur (rôle SUPERADMIN vérifié en base ; écriture : mot de passe et code administrateur revérifiés,
--     motif obligatoire, journal) : vue d'ensemble et planning, forfaits (ajout, nom, durée, prix, visible, retrait), emplacements simultanés, mise en
--     avant offerte, prolongation (panne d'affichage) ;
--  6. payment_receipt : recopie de 20270126000002_l13a1cv_recu.sql:12-150, AJOUTS SEULS : libellé d'une mise en avant
--     (événement et jours), vendue par Event Village (aucune part vendeur), base de TVA = montant payé.
--  7. complément 2 : réglage « Page publique des offres visible » (subscription_settings.public_offers_visible, vrai par
--     défaut) et public.admin_offers_visibility_set(p) (SUPERADMIN, mot de passe et code administrateur revérifiés,
--     motif, journal) ; coupé, /offres n'est montrée qu'aux organisateurs connectés.
-- Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

-- ── 1. Rang de passage en tête (champ calculé du catalogue) ─────────────────
CREATE OR REPLACE FUNCTION public.promotion_rank(e public.events)
RETURNS integer
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    WITH act AS (
        SELECT o.event_id,
               row_number() OVER (ORDER BY COALESCE(o.activated_at, o.created_at), o.id) - 1 AS pos,
               count(*) OVER () AS n
          FROM public.promotion_orders o
         WHERE o.status = 'ACTIVE' AND o.stopped_at IS NULL
           AND (now() AT TIME ZONE 'Africa/Dakar')::date BETWEEN o.start_day AND o.end_day
    )
    SELECT ((((a.pos - floor(extract(epoch FROM now()) / 60)::bigint) % a.n) + a.n) % a.n)::integer
      FROM act a WHERE a.event_id = e.id
     LIMIT 1;
$$;
REVOKE ALL ON FUNCTION public.promotion_rank(public.events) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.promotion_rank(public.events) TO service_role;

-- ── 2. Registre des avis ────────────────────────────────────────────────────
INSERT INTO public.notification_types (type, family, topic, channels, audience, suspended_policy, sync_only, admin_permission, night_policy) VALUES
    ('PROMOTION_ENDING', 'ESSENTIAL', NULL, ARRAY['IN_APP', 'SMS', 'EMAIL', 'PUSH'], 'PARTNER', 'BLOCK', FALSE, NULL, 'DEFER'),
    ('PROMOTION_ENDED',  'ESSENTIAL', NULL, ARRAY['IN_APP', 'SMS', 'EMAIL', 'PUSH'], 'PARTNER', 'BLOCK', FALSE, NULL, 'DEFER')
ON CONFLICT (type) DO UPDATE SET family = EXCLUDED.family, topic = EXCLUDED.topic, channels = EXCLUDED.channels,
    audience = EXCLUDED.audience, suspended_policy = EXCLUDED.suspended_policy, sync_only = EXCLUDED.sync_only,
    admin_permission = EXCLUDED.admin_permission, night_policy = EXCLUDED.night_policy;

-- ── 3. Tâche quotidienne ────────────────────────────────────────────────────
-- p : { now (heure simulée, jamais dans le passé), only_order_ids (tests) }
CREATE OR REPLACE FUNCTION public.promotion_daily(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_now      timestamptz := COALESCE(NULLIF(p->>'now', '')::timestamptz, now());
    v_only     uuid[] := ARRAY(SELECT public.try_uuid(x) FROM jsonb_array_elements_text(COALESCE(p->'only_order_ids', '[]'::jsonb)) AS x);
    v_today    date;
    r          record;
    v_code     text;
    v_type     text;
    v_step     text;
    v_rows     integer;
    v_released integer;
    v_stopped  integer := 0;
    v_created  integer := 0;
BEGIN
    IF v_now < now() - interval '1 minute' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_NOW', 'message', 'Heure simulée dans le passé.');
    END IF;
    v_today := (v_now AT TIME ZONE 'Africa/Dakar')::date;
    PERFORM private.promotion_lock();
    v_released := private.promotion_release_stale();

    -- Événement plus disponible : mise en avant arrêtée (aucun remboursement), jours d'aujourd'hui et suivants rendus
    FOR r IN
        SELECT o.id, e.status::text AS ev_status, public.event_start_at(e.id) AS ev_start
          FROM public.promotion_orders o JOIN public.events e ON e.id = o.event_id
         WHERE o.status = 'ACTIVE' AND o.stopped_at IS NULL AND o.end_day >= v_today
           AND (cardinality(v_only) = 0 OR o.id = ANY (v_only))
         ORDER BY o.id
         FOR UPDATE OF o
    LOOP
        v_code := CASE WHEN r.ev_status = 'ANNULE' THEN 'EVENT_CANCELLED'
                       WHEN r.ev_status = 'TERMINE' THEN 'EVENT_FINISHED'
                       WHEN r.ev_status <> 'PUBLIE' THEN 'EVENT_UNPUBLISHED'
                       WHEN r.ev_start <= v_now THEN 'EVENT_STARTED' END;
        IF v_code IS NOT NULL THEN
            UPDATE public.promotion_orders SET stopped_at = v_now, stopped_code = v_code, updated_at = now() WHERE id = r.id;
            DELETE FROM public.promotion_days WHERE order_id = r.id AND day >= v_today;
            INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
            VALUES (NULL, 'SYSTEM', 'PROMOTION_STOPPED', 'promotion_orders', r.id, jsonb_build_object('code', v_code));
            v_stopped := v_stopped + 1;
        END IF;
    END LOOP;

    -- Rappels : veille de la fin (à partir de 9 h), fin (le lendemain du dernier jour, dans les 3 jours) ; aucun rappel
    -- quand une autre mise en avant du même événement prend la suite le lendemain
    FOR r IN
        SELECT o.id, o.end_day, o.event_id, pa.user_id, e.title
          FROM public.promotion_orders o
          JOIN public.partners pa ON pa.id = o.partner_id
          JOIN public.events e ON e.id = o.event_id
         WHERE o.status = 'ACTIVE' AND o.stopped_at IS NULL
           AND o.end_day BETWEEN v_today - 3 AND v_today + 1
           AND (cardinality(v_only) = 0 OR o.id = ANY (v_only))
           AND NOT EXISTS (SELECT 1 FROM public.promotion_orders x
                            WHERE x.event_id = o.event_id AND x.id <> o.id AND x.status IN ('ACTIVE', 'EN_ATTENTE')
                              AND x.stopped_at IS NULL AND x.start_day = o.end_day + 1)
         ORDER BY o.id
    LOOP
        IF r.end_day = v_today + 1 AND extract(hour FROM v_now AT TIME ZONE 'Africa/Dakar') >= 9 THEN
            v_step := 'VEILLE';
            v_type := 'PROMOTION_ENDING';
        ELSIF r.end_day < v_today THEN
            v_step := 'FIN';
            v_type := 'PROMOTION_ENDED';
        ELSE
            CONTINUE;
        END IF;
        INSERT INTO public.promotion_reminders (order_id, end_day, step) VALUES (r.id, r.end_day, v_step) ON CONFLICT DO NOTHING;
        GET DIAGNOSTICS v_rows = ROW_COUNT;
        IF v_rows = 1 AND r.user_id IS NOT NULL THEN
            v_created := v_created + public.notif_enqueue(jsonb_build_object(
                'type', v_type,
                'key', v_type || ':' || r.id::text || ':' || r.end_day::text,
                'user_id', r.user_id, 'now', v_now,
                'data', jsonb_build_object('order_id', r.id, 'event_id', r.event_id, 'title', r.title, 'end_day', r.end_day)));
        END IF;
    END LOOP;
    RETURN jsonb_build_object('ok', true, 'released', v_released, 'stopped', v_stopped, 'created', v_created);
END;
$$;
REVOKE ALL ON FUNCTION public.promotion_daily(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.promotion_daily(jsonb) TO service_role;

-- ── 4. Écran de l'organisateur ──────────────────────────────────────────────
-- Jours occupés valides (sans le verrou : lecture) : commandes actives non arrêtées, et paiements qui attendent depuis
-- moins de 15 minutes
CREATE OR REPLACE FUNCTION private.promotion_day_counts(p_from date, p_to date)
RETURNS TABLE (day date, taken integer)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT d.day, count(*)::integer
      FROM public.promotion_days d
      JOIN public.promotion_orders o ON o.id = d.order_id
      LEFT JOIN public.payments y ON y.id = o.payment_id
     WHERE d.day BETWEEN p_from AND p_to
       AND (o.status = 'ACTIVE'
            OR (o.status = 'EN_ATTENTE' AND y.status::text = 'PENDING' AND y.created_at > now() - interval '15 minutes'))
     GROUP BY d.day;
$$;
REVOKE ALL ON FUNCTION private.promotion_day_counts(date, date) FROM PUBLIC, anon, authenticated, service_role;

-- p : { user_id, event_id (facultatif) }
CREATE OR REPLACE FUNCTION public.promotion_partner_view(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user    uuid := public.try_uuid(p->>'user_id');
    v_event   uuid := public.try_uuid(p->>'event_id');
    v_today   date := private.promotion_today();
    v_max     integer := private.promotion_max_slots();
    pa        record;
    ev        record;
    v_plans   jsonb;
    v_orders  jsonb;
    v_running jsonb;
    v_event_j jsonb;
    v_cal     jsonb;
    v_active  jsonb;
    v_refusal jsonb;
    v_after   date;
BEGIN
    SELECT id, status::text AS status INTO pa FROM public.partners WHERE user_id = v_user;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PARTNER_NOT_FOUND', 'message', 'Profil organisateur introuvable.');
    END IF;
    SELECT COALESCE(jsonb_agg(jsonb_build_object('id', pl.id, 'code', pl.code, 'name', pl.name, 'days', pl.days, 'price', pl.price)
                              ORDER BY pl.display_order, pl.days), '[]'::jsonb)
      INTO v_plans FROM public.promotion_plans pl WHERE pl.is_active;

    SELECT COALESCE(jsonb_agg(jsonb_build_object(
               'id', o.id, 'event_id', o.event_id, 'event_title', e.title, 'plan_code', o.plan_code, 'days', o.days,
               'extra_days', o.extra_days, 'start_day', o.start_day, 'end_day', o.end_day, 'kind', o.kind, 'status', o.status,
               'amount_paid', o.amount_paid, 'list_price', o.list_price, 'payment_id', o.payment_id,
               'paid_at', y.paid_at, 'payment_status', y.status::text, 'stopped_code', o.stopped_code, 'created_at', o.created_at)
             ORDER BY o.created_at DESC), '[]'::jsonb)
      INTO v_orders
      FROM (SELECT * FROM public.promotion_orders WHERE partner_id = pa.id ORDER BY created_at DESC LIMIT 50) o
      JOIN public.events e ON e.id = o.event_id
      LEFT JOIN public.payments y ON y.id = o.payment_id;

    -- Mises en avant en cours ou à venir, par événement (pastille de « Mes événements »)
    SELECT COALESCE(jsonb_agg(jsonb_build_object('event_id', x.event_id, 'start_day', x.start_day, 'end_day', x.end_day,
                                                 'days_left', x.end_day - v_today + 1)), '[]'::jsonb)
      INTO v_running
      FROM (SELECT o.event_id, min(o.start_day) AS start_day, max(o.end_day) AS end_day
              FROM public.promotion_orders o
             WHERE o.partner_id = pa.id AND o.status = 'ACTIVE' AND o.stopped_at IS NULL AND o.end_day >= v_today
             GROUP BY o.event_id) x;

    IF v_event IS NOT NULL THEN
        SELECT id, title, start_date, image_url, city, location INTO ev FROM public.events WHERE id = v_event AND partner_id = pa.id;
        IF FOUND THEN
            v_refusal := private.promotion_event_refusal(pa.id, v_event);
            SELECT jsonb_build_object('start_day', min(o.start_day), 'end_day', max(o.end_day), 'days_left', max(o.end_day) - v_today + 1)
              INTO v_active
              FROM public.promotion_orders o
             WHERE o.event_id = v_event AND o.status = 'ACTIVE' AND o.stopped_at IS NULL AND o.end_day >= v_today;
            IF v_active->>'end_day' IS NULL THEN
                v_active := NULL;
            END IF;
            -- Calendrier : aujourd'hui et les 60 jours suivants
            SELECT jsonb_agg(jsonb_build_object('day', g.day::date, 'state',
                       CASE WHEN g.day::date > ev.start_date THEN 'APRES'
                            WHEN EXISTS (SELECT 1 FROM public.promotion_days d JOIN public.promotion_orders o ON o.id = d.order_id
                                          LEFT JOIN public.payments y ON y.id = o.payment_id
                                          WHERE d.day = g.day::date AND d.event_id = v_event
                                            AND (o.status = 'ACTIVE' OR (o.status = 'EN_ATTENTE' AND y.status::text = 'PENDING'
                                                 AND y.created_at > now() - interval '15 minutes'))) THEN 'DEJA'
                            WHEN COALESCE(c.taken, 0) >= v_max THEN 'COMPLET'
                            ELSE 'LIBRE' END) ORDER BY g.day)
              INTO v_cal
              FROM generate_series(v_today::timestamp, (v_today + 60)::timestamp, interval '1 day') AS g(day)
              LEFT JOIN private.promotion_day_counts(v_today, v_today + 60) c ON c.day = g.day::date;
            v_after := CASE WHEN v_active IS NULL THEN NULL ELSE (v_active->>'end_day')::date + 1 END;
            v_event_j := jsonb_build_object('id', ev.id, 'title', ev.title, 'day', ev.start_date, 'image_url', ev.image_url,
                'city', ev.city, 'location', ev.location,
                'eligible', v_refusal IS NULL, 'refusal', v_refusal, 'active', v_active, 'extend_from', v_after,
                'calendar', COALESCE(v_cal, '[]'::jsonb));
        END IF;
    END IF;

    RETURN jsonb_build_object('ok', true, 'partner_id', pa.id, 'today', v_today, 'max_slots', v_max, 'plans', v_plans,
        'orders', v_orders, 'running', v_running, 'event', v_event_j);
END;
$$;
REVOKE ALL ON FUNCTION public.promotion_partner_view(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.promotion_partner_view(jsonb) TO service_role;

-- ── 5. Super-administrateur ─────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION private.promotion_admin_refusal(p jsonb, p_identity boolean)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_refusal jsonb := private.subscription_admin_refusal(p, p_identity);
BEGIN
    IF v_refusal IS NOT NULL AND v_refusal->>'code' = 'SUPERADMIN_ONLY' THEN
        RETURN v_refusal || jsonb_build_object('message', 'Seul un super-administrateur gère la mise en avant.');
    END IF;
    RETURN v_refusal;
END;
$$;
REVOKE ALL ON FUNCTION private.promotion_admin_refusal(jsonb, boolean) FROM PUBLIC, anon, authenticated, service_role;

-- Vue d'ensemble : forfaits, réglage, planning des 30 prochains jours, mises en avant en cours, journal
CREATE OR REPLACE FUNCTION public.promotion_admin_view(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_refusal jsonb := private.promotion_admin_refusal(p, false);
    v_today   date := private.promotion_today();
    v_plans   jsonb;
    v_plan_j  jsonb;
    v_running jsonb;
    v_actions jsonb;
BEGIN
    IF v_refusal IS NOT NULL THEN RETURN v_refusal; END IF;
    SELECT COALESCE(jsonb_agg(jsonb_build_object('id', pl.id, 'code', pl.code, 'name', pl.name, 'days', pl.days, 'price', pl.price,
                                                 'is_active', pl.is_active, 'updated_at', pl.updated_at)
                              ORDER BY pl.display_order, pl.days), '[]'::jsonb)
      INTO v_plans FROM public.promotion_plans pl;
    SELECT jsonb_agg(jsonb_build_object('day', g.day::date, 'items', COALESCE((
               SELECT jsonb_agg(jsonb_build_object('order_id', o.id, 'event_id', o.event_id, 'event_title', e.title,
                                                   'organizer', pa.commercial_name, 'kind', o.kind, 'status', o.status)
                                ORDER BY d.slot)
                 FROM public.promotion_days d
                 JOIN public.promotion_orders o ON o.id = d.order_id
                 JOIN public.events e ON e.id = d.event_id
                 JOIN public.partners pa ON pa.id = o.partner_id
                WHERE d.day = g.day::date AND o.status IN ('ACTIVE', 'EN_ATTENTE')), '[]'::jsonb)) ORDER BY g.day)
      INTO v_plan_j
      FROM generate_series(v_today::timestamp, (v_today + 29)::timestamp, interval '1 day') AS g(day);
    SELECT COALESCE(jsonb_agg(jsonb_build_object('order_id', o.id, 'event_id', o.event_id, 'event_title', e.title,
                                                 'organizer', pa.commercial_name, 'kind', o.kind, 'start_day', o.start_day,
                                                 'end_day', o.end_day, 'extra_days', o.extra_days, 'amount_paid', o.amount_paid,
                                                 'event_day', e.start_date)
                              ORDER BY o.start_day, o.id), '[]'::jsonb)
      INTO v_running
      FROM public.promotion_orders o
      JOIN public.events e ON e.id = o.event_id
      JOIN public.partners pa ON pa.id = o.partner_id
     WHERE o.status = 'ACTIVE' AND o.stopped_at IS NULL AND o.end_day >= v_today;
    SELECT COALESCE(jsonb_agg(jsonb_build_object('id', a.id, 'kind', a.kind, 'order_id', a.order_id, 'before', a.before_value,
                                                 'after', a.after_value, 'reason', a.reason, 'created_at', a.created_at)
                              ORDER BY a.created_at DESC), '[]'::jsonb)
      INTO v_actions
      FROM (SELECT * FROM public.promotion_admin_actions ORDER BY created_at DESC LIMIT 50) a;
    RETURN jsonb_build_object('ok', true, 'today', v_today, 'max_slots', private.promotion_max_slots(), 'plans', v_plans,
        'planning', COALESCE(v_plan_j, '[]'::jsonb), 'running', v_running, 'actions', v_actions);
END;
$$;
REVOKE ALL ON FUNCTION public.promotion_admin_view(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.promotion_admin_view(jsonb) TO service_role;

-- Forfait : ajout (sans plan_id) ou changement (plan_id) du nom (2 à 40 caractères, unique), de la durée (1 à 30 jours),
-- du prix (entier, 100 à 10 000 000) et de la visibilité ; 6 forfaits au plus, au moins un visible. Les commandes gardent
-- la durée et le prix vus au paiement (copiés dans promotion_orders) ; motif et avant / après au journal.
-- p : { actor_id, session_id, device_id, plan_id (facultatif), name, days, price, is_active, reason }
CREATE OR REPLACE FUNCTION public.admin_promotion_plan_save(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_refusal jsonb := private.promotion_admin_refusal(p, true);
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_reason  text := private.subscription_reason(p->'reason');
    v_plan_id uuid := public.try_uuid(p->>'plan_id');
    v_name    text := btrim(regexp_replace(COALESCE(p->>'name', ''), '\s+', ' ', 'g'));
    old       record;
    v_days    integer;
    v_price   numeric;
    v_active  boolean;
    v_id      uuid;
    v_code    text;
    v_before  jsonb;
    v_after   jsonb;
BEGIN
    IF v_refusal IS NOT NULL THEN RETURN v_refusal; END IF;
    IF v_reason IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez le motif du changement (3 à 500 caractères).');
    END IF;
    IF char_length(v_name) NOT BETWEEN 2 AND 40 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_NAME', 'message', 'Le nom du forfait compte de 2 à 40 caractères.');
    END IF;
    IF jsonb_typeof(p->'days') <> 'number' OR (p->>'days') !~ '^\d{1,2}$' OR (p->>'days')::integer NOT BETWEEN 1 AND 30 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_DAYS', 'message', 'La durée est un nombre entier de jours, de 1 à 30.');
    END IF;
    IF jsonb_typeof(p->'price') <> 'number' OR (p->>'price')::numeric <> trunc((p->>'price')::numeric)
       OR (p->>'price')::numeric NOT BETWEEN 100 AND 10000000 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_PRICE', 'message', 'Le prix est un nombre entier de francs, de 100 à 10 000 000.');
    END IF;
    IF jsonb_typeof(p->'is_active') <> 'boolean' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Demande incomplète : rechargez la page.');
    END IF;
    v_days := (p->>'days')::integer;
    v_price := (p->>'price')::numeric;
    v_active := (p->>'is_active')::boolean;

    -- Verrou des forfaits : ajouts, changements et retraits l'un après l'autre (plafond, dernier visible, nom unique)
    PERFORM pg_advisory_xact_lock(hashtextextended('promotion_plans', 0));
    IF v_plan_id IS NOT NULL THEN
        SELECT * INTO old FROM public.promotion_plans WHERE id = v_plan_id FOR UPDATE;
        IF NOT FOUND THEN
            RETURN jsonb_build_object('ok', false, 'code', 'PLAN_NOT_FOUND', 'message', 'Forfait introuvable : rechargez la page.');
        END IF;
    ELSIF p ? 'plan_id' AND p->>'plan_id' IS NOT NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PLAN_NOT_FOUND', 'message', 'Forfait introuvable : rechargez la page.');
    ELSIF (SELECT count(*) FROM public.promotion_plans) >= 6 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PLAN_LIMIT', 'message', 'Six forfaits au plus : retirez-en un avant d’en ajouter un autre.');
    END IF;
    IF EXISTS (SELECT 1 FROM public.promotion_plans WHERE lower(btrim(name)) = lower(v_name) AND id IS DISTINCT FROM v_plan_id) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PLAN_NAME_TAKEN', 'message', 'Un autre forfait porte déjà ce nom.');
    END IF;
    IF NOT v_active AND NOT EXISTS (SELECT 1 FROM public.promotion_plans WHERE is_active AND id IS DISTINCT FROM v_plan_id) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'LAST_PLAN', 'message', 'Gardez au moins un forfait proposé aux organisateurs.');
    END IF;

    v_after := jsonb_build_object('name', v_name, 'days', v_days, 'price', v_price, 'is_active', v_active);
    IF v_plan_id IS NULL THEN
        v_id := gen_random_uuid();
        v_code := 'F' || upper(substr(replace(v_id::text, '-', ''), 1, 8));
        INSERT INTO public.promotion_plans (id, code, name, days, price, is_active, display_order, updated_by)
        VALUES (v_id, v_code, v_name, v_days, v_price, v_active,
                COALESCE((SELECT max(display_order) FROM public.promotion_plans), 0) + 1, v_actor);
        INSERT INTO public.promotion_admin_actions (kind, actor_id, before_value, after_value, reason)
        VALUES ('FORFAIT_AJOUTE', v_actor, NULL, v_after || jsonb_build_object('code', v_code), v_reason);
        INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, new_value, metadata)
        VALUES (v_actor, 'SUPERADMIN', 'PROMOTION_PLAN_CREATED', 'promotion_plans', v_id, v_after, jsonb_build_object('reason', v_reason));
        RETURN jsonb_build_object('ok', true, 'plan_id', v_id, 'created', true);
    END IF;

    v_before := jsonb_build_object('name', old.name, 'days', old.days, 'price', old.price, 'is_active', old.is_active);
    UPDATE public.promotion_plans SET name = v_name, days = v_days, price = v_price, is_active = v_active,
                                      updated_at = now(), updated_by = v_actor
     WHERE id = old.id;
    INSERT INTO public.promotion_admin_actions (kind, actor_id, before_value, after_value, reason)
    VALUES ('FORFAIT', v_actor, v_before || jsonb_build_object('code', old.code), v_after || jsonb_build_object('code', old.code), v_reason);
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, new_value, metadata)
    VALUES (v_actor, 'SUPERADMIN', 'PROMOTION_PLAN_UPDATED', 'promotion_plans', old.id, v_before, v_after, jsonb_build_object('reason', v_reason));
    RETURN jsonb_build_object('ok', true, 'plan_id', old.id, 'created', false);
END;
$$;
REVOKE ALL ON FUNCTION public.admin_promotion_plan_save(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_promotion_plan_save(jsonb) TO service_role;

-- Forfait retiré : plus proposé ni affiché (les commandes gardent code, durée et prix ; plan_id passe à NULL) ;
-- au moins un forfait visible reste ; motif et valeurs retirées au journal.
-- p : { actor_id, session_id, device_id, plan_id, reason }
CREATE OR REPLACE FUNCTION public.admin_promotion_plan_remove(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_refusal jsonb := private.promotion_admin_refusal(p, true);
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_reason  text := private.subscription_reason(p->'reason');
    old       record;
    v_before  jsonb;
BEGIN
    IF v_refusal IS NOT NULL THEN RETURN v_refusal; END IF;
    IF v_reason IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez le motif du retrait (3 à 500 caractères).');
    END IF;
    PERFORM pg_advisory_xact_lock(hashtextextended('promotion_plans', 0));
    SELECT * INTO old FROM public.promotion_plans WHERE id = public.try_uuid(p->>'plan_id') FOR UPDATE;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PLAN_NOT_FOUND', 'message', 'Forfait introuvable : rechargez la page.');
    END IF;
    IF NOT EXISTS (SELECT 1 FROM public.promotion_plans WHERE is_active AND id <> old.id) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'LAST_PLAN', 'message', 'Gardez au moins un forfait proposé aux organisateurs.');
    END IF;
    v_before := jsonb_build_object('code', old.code, 'name', old.name, 'days', old.days, 'price', old.price, 'is_active', old.is_active);
    DELETE FROM public.promotion_plans WHERE id = old.id;
    INSERT INTO public.promotion_admin_actions (kind, actor_id, before_value, after_value, reason)
    VALUES ('FORFAIT_RETIRE', v_actor, v_before, jsonb_build_object('removed', true), v_reason);
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, metadata)
    VALUES (v_actor, 'SUPERADMIN', 'PROMOTION_PLAN_REMOVED', 'promotion_plans', old.id, v_before, jsonb_build_object('reason', v_reason));
    RETURN jsonb_build_object('ok', true, 'plan_id', old.id);
END;
$$;
REVOKE ALL ON FUNCTION public.admin_promotion_plan_remove(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_promotion_plan_remove(jsonb) TO service_role;

-- Emplacements payants simultanés (1 à 10) ; une baisse ne retire aucune mise en avant déjà réservée
CREATE OR REPLACE FUNCTION public.admin_promotion_settings_save(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_refusal jsonb := private.promotion_admin_refusal(p, true);
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_reason  text := private.subscription_reason(p->'reason');
    v_old     integer;
    v_new     integer;
BEGIN
    IF v_refusal IS NOT NULL THEN RETURN v_refusal; END IF;
    IF v_reason IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez le motif du changement (3 à 500 caractères).');
    END IF;
    IF jsonb_typeof(p->'max_slots') <> 'number' OR (p->>'max_slots')::numeric <> trunc((p->>'max_slots')::numeric)
       OR (p->>'max_slots')::numeric NOT BETWEEN 1 AND 10 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_SLOTS', 'message', 'Le nombre d’emplacements payants est un nombre entier de 1 à 10.');
    END IF;
    v_new := (p->>'max_slots')::numeric::integer;
    PERFORM private.promotion_lock();
    SELECT max_slots INTO v_old FROM public.promotion_settings WHERE id FOR UPDATE;
    UPDATE public.promotion_settings SET max_slots = v_new, updated_at = now(), updated_by = v_actor WHERE id;
    INSERT INTO public.promotion_admin_actions (kind, actor_id, before_value, after_value, reason)
    VALUES ('EMPLACEMENTS', v_actor, jsonb_build_object('max_slots', v_old), jsonb_build_object('max_slots', v_new), v_reason);
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, new_value, metadata)
    VALUES (v_actor, 'SUPERADMIN', 'PROMOTION_SLOTS_UPDATED', 'promotion_settings', NULL,
            jsonb_build_object('max_slots', v_old), jsonb_build_object('max_slots', v_new), jsonb_build_object('reason', v_reason));
    RETURN jsonb_build_object('ok', true, 'max_slots', v_new);
END;
$$;
REVOKE ALL ON FUNCTION public.admin_promotion_settings_save(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_promotion_settings_save(jsonb) TO service_role;

-- Mise en avant offerte : événement éligible, jours libres, aucun paiement, durée et motif notés
-- p : { actor_id, session_id, device_key, event_id, days (1 à 60), start_day, reason }
CREATE OR REPLACE FUNCTION public.admin_promotion_grant(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_refusal jsonb := private.promotion_admin_refusal(p, true);
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_event   uuid := public.try_uuid(p->>'event_id');
    v_reason  text := private.subscription_reason(p->'reason');
    v_today   date := private.promotion_today();
    v_start   date;
    v_days    integer;
    v_end     date;
    ev        record;
    v_order   uuid := gen_random_uuid();
    v_check   jsonb;
    v_next    date;
BEGIN
    IF v_refusal IS NOT NULL THEN RETURN v_refusal; END IF;
    IF v_reason IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez le motif de ce geste (3 à 500 caractères).');
    END IF;
    IF jsonb_typeof(p->'days') <> 'number' OR (p->>'days')::numeric <> trunc((p->>'days')::numeric) OR (p->>'days')::numeric NOT BETWEEN 1 AND 60 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_DAYS', 'message', 'La durée offerte est un nombre entier de 1 à 60 jours.');
    END IF;
    v_days := (p->>'days')::numeric::integer;
    IF COALESCE(p->>'start_day', '') ~ '^\d{4}-\d{2}-\d{2}$' THEN
        BEGIN
            v_start := (p->>'start_day')::date;
        EXCEPTION WHEN others THEN
            v_start := NULL;
        END;
    END IF;
    IF v_start IS NULL OR v_start < v_today OR v_start > v_today + 60 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_START', 'message', 'Choisissez un jour de début entre aujourd’hui et les 60 prochains jours.');
    END IF;
    SELECT id, partner_id, start_date INTO ev FROM public.events WHERE id = v_event;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'EVENT_NOT_FOUND', 'message', 'Événement introuvable : rechargez la page.');
    END IF;
    v_check := private.promotion_event_refusal(ev.partner_id, v_event);
    IF v_check IS NOT NULL THEN
        RETURN v_check;
    END IF;
    v_end := v_start + v_days - 1;
    IF v_end > ev.start_date THEN
        RETURN jsonb_build_object('ok', false, 'code', 'AFTER_EVENT',
            'message', format('L’événement a lieu le %s : la mise en avant doit se terminer au plus tard ce jour-là.', private.promotion_day_text(ev.start_date)));
    END IF;
    PERFORM private.promotion_lock();
    PERFORM private.promotion_release_stale();
    v_check := private.promotion_days_refusal(v_event, v_start, v_end);
    IF v_check IS NOT NULL THEN
        v_next := private.promotion_next_free(v_event, v_days, v_start);
        RETURN v_check || jsonb_build_object('next_free', v_next,
            'message', (v_check->>'message') || CASE WHEN v_next IS NULL THEN ' Aucune autre date libre avant l’événement.'
                                                     ELSE format(' Prochaine date libre : le %s.', private.promotion_day_text(v_next)) END);
    END IF;
    INSERT INTO public.promotion_orders (id, partner_id, event_id, plan_id, plan_code, days, start_day, end_day, kind, status,
                                         list_price, amount_paid, granted_by, reason, activated_at)
    VALUES (v_order, ev.partner_id, v_event, NULL, 'OFFERT', v_days, v_start, v_end, 'OFFERT', 'ACTIVE', 0, 0, v_actor, v_reason, now());
    PERFORM private.promotion_days_take(v_order, v_event, v_start, v_end);
    INSERT INTO public.promotion_admin_actions (kind, actor_id, order_id, after_value, reason)
    VALUES ('OFFERTE', v_actor, v_order, jsonb_build_object('event_id', v_event, 'days', v_days, 'start_day', v_start, 'end_day', v_end), v_reason);
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, new_value, metadata)
    VALUES (v_actor, 'SUPERADMIN', 'PROMOTION_GRANTED', 'events', v_event,
            jsonb_build_object('order_id', v_order, 'start_day', v_start, 'end_day', v_end), jsonb_build_object('reason', v_reason));
    RETURN jsonb_build_object('ok', true, 'order_id', v_order, 'start_day', v_start, 'end_day', v_end);
END;
$$;
REVOKE ALL ON FUNCTION public.admin_promotion_grant(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_promotion_grant(jsonb) TO service_role;

-- Prolongation (Event Village n'a pas pu afficher : panne) : jours ajoutés à la suite d'une mise en avant en cours ou à
-- venir, jamais après le jour de l'événement, seulement sur des jours libres ; aucun paiement
-- p : { actor_id, session_id, device_key, order_id, days (1 à 14), reason }
CREATE OR REPLACE FUNCTION public.admin_promotion_extend(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_refusal jsonb := private.promotion_admin_refusal(p, true);
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_reason  text := private.subscription_reason(p->'reason');
    v_days    integer;
    o         record;
    v_event_day date;
    v_from    date;
    v_to      date;
    v_check   jsonb;
BEGIN
    IF v_refusal IS NOT NULL THEN RETURN v_refusal; END IF;
    IF v_reason IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez le motif de la prolongation (3 à 500 caractères).');
    END IF;
    IF jsonb_typeof(p->'days') <> 'number' OR (p->>'days')::numeric <> trunc((p->>'days')::numeric) OR (p->>'days')::numeric NOT BETWEEN 1 AND 14 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_DAYS', 'message', 'La prolongation est un nombre entier de 1 à 14 jours.');
    END IF;
    v_days := (p->>'days')::numeric::integer;
    PERFORM private.promotion_lock();
    PERFORM private.promotion_release_stale();
    SELECT * INTO o FROM public.promotion_orders WHERE id = public.try_uuid(p->>'order_id') FOR UPDATE;
    IF NOT FOUND OR o.status <> 'ACTIVE' OR o.stopped_at IS NOT NULL OR o.end_day < private.promotion_today() THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_RUNNING',
            'message', 'Seule une mise en avant en cours ou à venir se prolonge. Pour une mise en avant terminée, offrez de nouveaux jours.');
    END IF;
    IF o.extra_days + v_days > 60 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_DAYS', 'message', 'Cette mise en avant a déjà été prolongée au maximum.');
    END IF;
    SELECT start_date INTO v_event_day FROM public.events WHERE id = o.event_id;
    v_from := o.end_day + 1;
    v_to := o.end_day + v_days;
    IF v_to > v_event_day THEN
        RETURN jsonb_build_object('ok', false, 'code', 'AFTER_EVENT',
            'message', format('L’événement a lieu le %s : la prolongation doit se terminer au plus tard ce jour-là.', private.promotion_day_text(v_event_day)));
    END IF;
    v_check := private.promotion_days_refusal(o.event_id, v_from, v_to);
    IF v_check IS NOT NULL THEN
        RETURN v_check;
    END IF;
    PERFORM private.promotion_days_take(o.id, o.event_id, v_from, v_to);
    UPDATE public.promotion_orders SET extra_days = extra_days + v_days, end_day = v_to, updated_at = now() WHERE id = o.id;
    INSERT INTO public.promotion_admin_actions (kind, actor_id, order_id, before_value, after_value, reason)
    VALUES ('PROLONGATION', v_actor, o.id, jsonb_build_object('end_day', o.end_day, 'extra_days', o.extra_days),
            jsonb_build_object('end_day', v_to, 'extra_days', o.extra_days + v_days), v_reason);
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, new_value, metadata)
    VALUES (v_actor, 'SUPERADMIN', 'PROMOTION_EXTENDED', 'promotion_orders', o.id,
            jsonb_build_object('end_day', o.end_day), jsonb_build_object('end_day', v_to), jsonb_build_object('reason', v_reason, 'days', v_days));
    RETURN jsonb_build_object('ok', true, 'order_id', o.id, 'end_day', v_to);
END;
$$;
REVOKE ALL ON FUNCTION public.admin_promotion_extend(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_promotion_extend(jsonb) TO service_role;

-- ── 6. Reçu ─────────────────────────────────────────────────────────────────
-- payment_receipt : recopie intégrale de 20270126000002_l13a1cv_recu.sql:12-150, AJOUTS SEULS (trois blocs marqués
-- « Lot 13b (ajout) ») : libellé de la mise en avant, aucune part vendeur, base de TVA = montant payé. Lecture seule.
CREATE OR REPLACE FUNCTION public.payment_receipt(p_payment uuid, p_user uuid)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    p          record;
    v_partner  uuid;
    pa         record;
    v_legal    jsonb;
    v_lines    jsonb := '[]'::jsonb;
    v_facial   numeric;
    v_vat_on   boolean;
    v_rate     numeric;
    v_base     numeric;
    v_vat      numeric := 0;
    v_label    text;
    v_seller   jsonb;
BEGIN
    SELECT * INTO p FROM public.payments WHERE id = p_payment;
    IF NOT FOUND OR p_user IS NULL OR p.client_id <> p_user THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_FOUND', 'message', 'Reçu introuvable.');
    END IF;
    IF NOT COALESCE(p.is_platform_payment, FALSE) OR p.status::text NOT IN ('SUCCESS', 'PARTIAL', 'REFUND_PENDING', 'REFUNDED') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_PAID', 'message', 'Ce paiement n’a pas abouti : il n’a pas de reçu.');
    END IF;

    SELECT jsonb_object_agg(replace(s.key, 'legal.', ''), btrim(s.value)) INTO v_legal FROM public.legal_settings s;
    v_legal := COALESCE(v_legal, '{}'::jsonb);

    -- Détail selon l'achat (libellés seulement ; les montants des lignes sont ceux enregistrés à la vente)
    IF p.payment_target::text = 'TICKET' THEN
        SELECT e.title || ' — ' || to_char(public.event_start_at(e.id) AT TIME ZONE 'Africa/Dakar', 'DD/MM/YYYY HH24:MI')
          INTO v_label FROM public.events e WHERE e.id = p.event_id;
        v_lines := v_lines || jsonb_build_array(jsonb_build_object('label', COALESCE(v_label, 'Billets'), 'kind', 'HEADING'));
        IF EXISTS (SELECT 1 FROM public.event_table_bookings b WHERE b.payment_id = p.id) THEN
            SELECT v_lines || COALESCE(jsonb_agg(jsonb_build_object('label', format('Table de %s places', b.seats), 'quantity', 1,
                                                                    'amount', COALESCE(p.facial_amount, p.amount - p.service_fee))), '[]'::jsonb)
              INTO v_lines FROM public.event_table_bookings b WHERE b.payment_id = p.id;
        ELSE
            SELECT v_lines || COALESCE(jsonb_agg(jsonb_build_object('label', x.name, 'quantity', x.n, 'unit_price', x.price,
                                                                    'amount', x.n * x.price) ORDER BY x.name, x.price), '[]'::jsonb)
              INTO v_lines
              FROM (SELECT c.name, t.price, count(*)::int AS n
                      FROM public.tickets t JOIN public.ticket_categories c ON c.id = t.category_id
                     WHERE t.payment_id = p.id
                     GROUP BY c.name, t.price) x;
        END IF;
        v_partner := COALESCE(p.partner_id, (SELECT e.partner_id FROM public.events e WHERE e.id = p.event_id));
    ELSIF p.payment_target::text = 'HALL_RESERVATION' THEN
        SELECT format('Salle « %s », %s', h.name,
                      CASE WHEN hr.start_date = hr.end_date THEN 'le ' || to_char(hr.start_date, 'DD/MM/YYYY')
                           ELSE 'du ' || to_char(hr.start_date, 'DD/MM/YYYY') || ' au ' || to_char(hr.end_date, 'DD/MM/YYYY') END)
                 || CASE upper(COALESCE(p.metadata->>'part', '')) WHEN 'ACOMPTE' THEN ' — acompte' WHEN 'SOLDE' THEN ' — solde'
                                                                   WHEN 'INTEGRAL' THEN ' — totalité' ELSE '' END,
               hr.partner_id
          INTO v_label, v_partner
          FROM public.hall_reservations hr JOIN public.halls h ON h.id = hr.hall_id
         WHERE hr.id = p.hall_reservation_id;
        v_lines := jsonb_build_array(jsonb_build_object('label', COALESCE(v_label, 'Réservation de salle'), 'quantity', 1,
                                                        'amount', COALESCE(p.facial_amount, p.amount - p.service_fee)));
    ELSIF p.payment_target::text = 'TABLE_RESERVATION' THEN
        SELECT format('Table chez « %s », le %s, %s personne(s) — acompte', v.name,
                      to_char(lower(tr.slot), 'DD/MM/YYYY HH24:MI'), tr.guest_count),
               COALESCE(v.partner_id, tr.partner_id)
          INTO v_label, v_partner
          FROM public.table_reservations tr LEFT JOIN public.venues v ON v.id = tr.venue_id
         WHERE tr.id = p.table_reservation_id;
        v_lines := jsonb_build_array(jsonb_build_object('label', COALESCE(v_label, 'Réservation de table'), 'quantity', 1,
                                                        'amount', COALESCE(p.facial_amount, p.amount - p.service_fee)));
    ELSIF p.payment_target::text = 'ORDER' THEN
        SELECT format('Commande chez « %s »', v.name), o.partner_id INTO v_label, v_partner
          FROM public.orders o LEFT JOIN public.venues v ON v.id = o.venue_id
         WHERE o.id = p.order_id;
        v_lines := jsonb_build_array(jsonb_build_object('label', COALESCE(v_label, 'Commande'), 'kind', 'HEADING'));
        SELECT v_lines || COALESCE(jsonb_agg(jsonb_build_object('label', i.product_name, 'quantity', i.quantity,
                                                                'unit_price', i.unit_price, 'amount', i.total_price)
                                             ORDER BY i.created_at, i.id), '[]'::jsonb)
          INTO v_lines FROM public.order_items i WHERE i.order_id = p.order_id;
        IF upper(COALESCE(p.metadata->>'part', '')) = 'SOLDE' THEN
            v_lines := v_lines || jsonb_build_array(jsonb_build_object('label', 'Solde payé en ligne', 'kind', 'NOTE'));
        ELSIF COALESCE(p.facial_amount, p.amount - p.service_fee) < COALESCE((SELECT o.goods_total FROM public.orders o WHERE o.id = p.order_id), 0) THEN
            v_lines := v_lines || jsonb_build_array(jsonb_build_object('label', 'Part payée en ligne (le reste se règle à la remise)', 'kind', 'NOTE'));
        END IF;
    ELSIF p.payment_target::text = 'SUBSCRIPTION' THEN
        SELECT 'Abonnement ' || sp.name INTO v_label FROM public.subscription_plans sp WHERE sp.id = p.subscription_plan_id;
        v_label := COALESCE('Abonnement ' || NULLIF(btrim(COALESCE(p.metadata->>'plan_name', '')), ''), v_label);
        v_lines := jsonb_build_array(jsonb_build_object('label', COALESCE(v_label, 'Abonnement'), 'quantity', 1, 'amount', p.amount));
        v_partner := NULL;
    -- Lot 13b (ajout) : mise en avant payante, vendue par Event Village (événement et jours payés)
    ELSIF p.payment_target::text = 'PROMOTION' THEN
        SELECT format('Mise en avant de « %s » sur l’accueil, du %s au %s', e.title, to_char(o.start_day, 'DD/MM/YYYY'),
                      to_char(o.start_day + o.days - 1, 'DD/MM/YYYY'))
          INTO v_label FROM public.promotion_orders o JOIN public.events e ON e.id = o.event_id WHERE o.payment_id = p.id;
        v_lines := jsonb_build_array(jsonb_build_object('label', COALESCE(v_label, 'Mise en avant'), 'quantity', 1, 'amount', p.amount));
        v_partner := NULL;
    END IF;

    IF p.payment_target::text = 'SUBSCRIPTION' THEN
        v_facial := 0;
        v_seller := NULL;
    ELSE
        v_facial := COALESCE(p.facial_amount, p.amount - p.service_fee);
        SELECT pt.commercial_name, pt.company_name, pt.ninea INTO pa FROM public.partners pt WHERE pt.id = v_partner;
        v_seller := jsonb_build_object(
            'name', COALESCE(NULLIF(btrim(COALESCE(pa.commercial_name, '')), ''), 'Partenaire Event Village'),
            'legal_name', NULLIF(btrim(COALESCE(pa.company_name, '')), ''),
            'ninea', NULLIF(btrim(COALESCE(pa.ninea, '')), ''));
    END IF;
    -- Lot 13b (ajout) : mise en avant, aucune part vendeur, vendue par Event Village
    IF p.payment_target::text = 'PROMOTION' THEN
        v_facial := 0;
        v_seller := NULL;
    END IF;

    v_vat_on := COALESCE(v_legal->>'tva_assujettie', 'false') = 'true';
    v_rate := COALESCE(NULLIF(v_legal->>'tva_taux', '')::numeric, 18);
    v_base := CASE WHEN p.payment_target::text = 'SUBSCRIPTION' THEN p.amount ELSE COALESCE(p.service_fee, 0) END;
    -- Lot 13b (ajout) : mise en avant, base de TVA = montant payé (service d'Event Village)
    IF p.payment_target::text = 'PROMOTION' THEN
        v_base := p.amount;
    END IF;
    IF v_vat_on AND v_rate > 0 THEN
        v_vat := round(v_base * v_rate / (100 + v_rate));
    END IF;

    RETURN jsonb_build_object(
        'ok', true,
        'payment_id', p.id,
        'receipt_number', 'REC-' || to_char(COALESCE(p.paid_at, p.created_at) AT TIME ZONE 'Africa/Dakar', 'YYYYMMDD') || '-'
                          || upper(left(replace(p.id::text, '-', ''), 8)),
        'order_number', COALESCE(p.external_order_id, p.transaction_id),
        'paid_at', COALESCE(p.paid_at, p.created_at),
        'target', p.payment_target::text,
        'status', p.status::text,
        'operator', p.operator,
        'payer_phone_end', CASE WHEN p.payer_phone IS NOT NULL AND length(p.payer_phone) >= 2 THEN right(p.payer_phone, 2) END,
        'lines', v_lines,
        'seller', v_seller,
        'amounts', jsonb_build_object(
            'seller_part', v_facial,
            'service_fee', COALESCE(p.service_fee, 0),
            'service_fee_rate', p.service_fee_rate,
            'total', p.amount,
            'refunded', COALESCE(p.refunded_amount, 0),
            'currency', COALESCE(p.currency, 'XOF')),
        'vat', jsonb_build_object('applicable', v_vat_on, 'rate', v_rate, 'base', v_base, 'amount', v_vat),
        'event_village', jsonb_build_object(
            'raison_sociale', NULLIF(v_legal->>'raison_sociale', ''), 'forme', NULLIF(v_legal->>'forme', ''),
            'siege', NULLIF(v_legal->>'siege', ''), 'rccm', NULLIF(v_legal->>'rccm', ''), 'ninea', NULLIF(v_legal->>'ninea', ''),
            'email', NULLIF(v_legal->>'email', ''), 'telephone', NULLIF(v_legal->>'telephone', '')));
END;
$$;
REVOKE ALL ON FUNCTION public.payment_receipt(uuid, uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.payment_receipt(uuid, uuid) TO service_role;

-- ── 7. Page publique des offres (complément 2) ───────────────────────────────
ALTER TABLE public.subscription_settings ADD COLUMN IF NOT EXISTS public_offers_visible boolean NOT NULL DEFAULT true;

CREATE OR REPLACE FUNCTION public.admin_offers_visibility_set(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_refusal jsonb := private.subscription_admin_refusal(p, true);
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_reason  text := private.subscription_reason(p->'reason');
    v_old     boolean;
    v_new     boolean;
BEGIN
    IF v_refusal IS NOT NULL THEN RETURN v_refusal; END IF;
    IF v_reason IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez le motif du changement (3 à 500 caractères).');
    END IF;
    IF jsonb_typeof(p->'visible') IS DISTINCT FROM 'boolean' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Choisissez « visible » ou « coupée ».');
    END IF;
    v_new := (p->>'visible')::boolean;
    SELECT public_offers_visible INTO v_old FROM public.subscription_settings WHERE id FOR UPDATE;
    UPDATE public.subscription_settings SET public_offers_visible = v_new, updated_at = now(), updated_by = v_actor WHERE id;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, new_value, metadata)
    VALUES (v_actor, 'SUPERADMIN', 'SUBSCRIPTION_PUBLIC_OFFERS_SET', 'subscription_settings', NULL,
            jsonb_build_object('public_offers_visible', v_old), jsonb_build_object('public_offers_visible', v_new),
            jsonb_build_object('reason', v_reason));
    RETURN jsonb_build_object('ok', true, 'public_offers_visible', v_new);
END;
$$;
REVOKE ALL ON FUNCTION public.admin_offers_visibility_set(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_offers_visibility_set(jsonb) TO service_role;

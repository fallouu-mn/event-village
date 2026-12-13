-- ============================================================================
-- LOT « PRÉPARATION DE LA PRODUCTION » (1/1 erreurs) : suivi des erreurs sans
-- service tiers obligatoire (décisions de Fallou : charge, suivi des erreurs, CSP).
--
-- 1. public.app_error_groups : une ligne par type d'erreur (empreinte calculée
--    côté serveur sur le nom, le message assaini et la source ; jamais le
--    chemin, qui varie). Compteur, première et dernière apparition, alertes
--    déjà parties. public.app_error_events : une ligne par occurrence
--    (groupe, chemin seul, date), pour le pic des 10 dernières minutes.
--    Aucune donnée personnelle n'est acceptée : l'appelant (TypeScript,
--    service_role seul) assainit le message (adresses, numéros, codes et
--    jetons retirés) ; la fonction ci-dessous borne encore chaque champ et
--    ne garde du chemin que la partie avant « ? ».
-- 2. public.app_error_record(p) : enregistre une occurrence (montée du
--    compteur en une seule écriture), puis alerte les administrateurs par la
--    boîte d'envoi existante (public.notif_enqueue) :
--      - erreur nouvelle (compteur à 1) ou seuil franchi (20, 40, 60…,
--        chaque seuil alerté une seule fois) : ADMIN_APP_ERROR
--        (cloche + e-mail, jamais de SMS) ;
--      - pic (20 occurrences en 10 minutes, un SMS par heure au plus par
--        groupe) : ADMIN_APP_ERROR_SPIKE (SMS seul, c'est le SMS « groupé »
--        de la consigne : une ligne par administrateur et par pic).
--    Destinataires : public.notif_admin_recipients(NULL), c'est-à-dire les
--    comptes ACTIF administrateurs et super-administrateurs. La page
--    /admin/erreurs, elle, est réservée au super-administrateur (route API).
-- 3. Recopie de public.retention_purge (dernière définition :
--    20270116000004_llegalb_conservation.sql) : ajout seul, avant l'étape
--    des paiements anciens, de la purge des erreurs de plus de 30 jours
--    (événements puis groupes). Toutes les autres lignes sont recopiées
--    telles quelles, dans le même ordre. Redéfinition d'une fonction
--    d'argent inscrite à REDEFINITIONS_ARGENT (tests/helpers/
--    registres-gardes.ts) : elle appelle la purge des paiements anciens,
--    inchangée, et n'ajoute que les deux purges ci-dessus.
-- Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.app_error_groups (
    id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    fingerprint     text NOT NULL UNIQUE,
    source          text NOT NULL CHECK (source IN ('SERVER', 'CLIENT')),
    error_name      text NOT NULL,
    message         text NOT NULL,
    path            text,
    count           bigint NOT NULL DEFAULT 0 CHECK (count >= 0),
    first_seen_at   timestamptz NOT NULL DEFAULT now(),
    last_seen_at    timestamptz NOT NULL DEFAULT now(),
    last_alerted_at timestamptz,
    threshold_alerted_count bigint NOT NULL DEFAULT 0,
    spike_alerted_at timestamptz
);
CREATE INDEX IF NOT EXISTS app_error_groups_last_seen_idx ON public.app_error_groups (last_seen_at DESC);

CREATE TABLE IF NOT EXISTS public.app_error_events (
    id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    group_id   uuid NOT NULL REFERENCES public.app_error_groups (id) ON DELETE CASCADE,
    path       text,
    created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS app_error_events_group_time_idx ON public.app_error_events (group_id, created_at DESC);
CREATE INDEX IF NOT EXISTS app_error_events_created_idx ON public.app_error_events (created_at);

ALTER TABLE public.app_error_groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.app_error_events ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.app_error_groups FROM PUBLIC, anon, authenticated;
REVOKE ALL ON TABLE public.app_error_events FROM PUBLIC, anon, authenticated;
REVOKE ALL ON SEQUENCE public.app_error_events_id_seq FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.app_error_groups TO service_role;
GRANT SELECT ON TABLE public.app_error_events TO service_role;

-- Registre des avis : cloche + e-mail pour une erreur nouvelle ou un seuil
-- franchi ; SMS seul, groupé par pic, pour un pic.
INSERT INTO public.notification_types (type, family, topic, channels, audience, suspended_policy, sync_only, admin_permission, night_policy) VALUES
    ('ADMIN_APP_ERROR', 'ESSENTIAL', NULL, ARRAY['IN_APP', 'EMAIL'], 'ADMIN', 'BLOCK', FALSE, NULL, 'DEFER'),
    ('ADMIN_APP_ERROR_SPIKE', 'ESSENTIAL', NULL, ARRAY['SMS'], 'ADMIN', 'BLOCK', FALSE, NULL, 'DEFER')
ON CONFLICT (type) DO UPDATE SET
    family = EXCLUDED.family, topic = EXCLUDED.topic, channels = EXCLUDED.channels, audience = EXCLUDED.audience,
    suspended_policy = EXCLUDED.suspended_policy, sync_only = EXCLUDED.sync_only, admin_permission = EXCLUDED.admin_permission,
    night_policy = EXCLUDED.night_policy;

CREATE OR REPLACE FUNCTION public.app_error_record(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_source text := upper(COALESCE(p->>'source', ''));
    v_fp text := COALESCE(p->>'fingerprint', '');
    v_name text := left(NULLIF(btrim(COALESCE(p->>'error_name', '')), ''), 80);
    v_message text := left(btrim(COALESCE(p->>'message', '')), 300);
    v_path text := left(split_part(COALESCE(p->>'path', ''), '?', 1), 200);
    v_group record;
    v_recent integer;
    v_admin uuid;
    v_alert boolean := false;
    v_reason text := '';
BEGIN
    IF v_source NOT IN ('SERVER', 'CLIENT') OR v_fp !~ '^[0-9a-f]{40,64}$' OR v_name IS NULL OR v_message = '' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_ERROR');
    END IF;
    IF v_path = '' OR left(v_path, 1) <> '/' THEN
        v_path := NULL;
    END IF;

    INSERT INTO public.app_error_groups (fingerprint, source, error_name, message, path, count, first_seen_at, last_seen_at)
    VALUES (v_fp, v_source, v_name, v_message, v_path, 1, now(), now())
    ON CONFLICT (fingerprint) DO UPDATE
        SET count = public.app_error_groups.count + 1,
            last_seen_at = now(),
            path = COALESCE(EXCLUDED.path, public.app_error_groups.path)
    RETURNING id, count, source, error_name, path, last_alerted_at, threshold_alerted_count, spike_alerted_at INTO v_group;

    INSERT INTO public.app_error_events (group_id, path) VALUES (v_group.id, v_path);

    IF v_group.count = 1 THEN
        v_alert := true;
        v_reason := 'NEW';
    ELSIF v_group.count >= 20 AND v_group.count % 20 = 0
          AND v_group.threshold_alerted_count < v_group.count THEN
        v_alert := true;
        v_reason := 'SEUIL' || v_group.count::text;
    END IF;

    IF v_alert THEN
        UPDATE public.app_error_groups
           SET last_alerted_at = now(),
               threshold_alerted_count = CASE WHEN v_reason LIKE 'SEUIL%' THEN v_group.count
                                              ELSE threshold_alerted_count END
         WHERE id = v_group.id;
        FOR v_admin IN SELECT x.admin_id FROM public.notif_admin_recipients(NULL) AS x(admin_id) LOOP
            PERFORM public.notif_enqueue(jsonb_build_object(
                'type', 'ADMIN_APP_ERROR',
                'key', 'ADMIN_APP_ERROR:' || v_group.id::text || ':' || v_admin::text || ':' || v_reason,
                'user_id', v_admin,
                'data', jsonb_build_object('group_id', v_group.id, 'source', v_group.source,
                                           'error_name', v_group.error_name, 'count', v_group.count,
                                           'path', COALESCE(v_path, v_group.path))));
        END LOOP;
    END IF;

    SELECT count(*) INTO v_recent
      FROM public.app_error_events e
     WHERE e.group_id = v_group.id AND e.created_at >= now() - interval '10 minutes';
    IF v_recent >= 20
       AND (v_group.spike_alerted_at IS NULL OR v_group.spike_alerted_at < now() - interval '1 hour') THEN
        UPDATE public.app_error_groups SET spike_alerted_at = now() WHERE id = v_group.id;
        FOR v_admin IN SELECT x.admin_id FROM public.notif_admin_recipients(NULL) AS x(admin_id) LOOP
            PERFORM public.notif_enqueue(jsonb_build_object(
                'type', 'ADMIN_APP_ERROR_SPIKE',
                'key', 'ADMIN_APP_ERROR_SPIKE:' || v_group.id::text || ':' || v_admin::text || ':' || to_char(now(), 'YYYYMMDDHH24'),
                'user_id', v_admin,
                'data', jsonb_build_object('group_id', v_group.id, 'error_name', v_group.error_name,
                                           'count', v_recent)));
        END LOOP;
    END IF;

    RETURN jsonb_build_object('ok', true, 'group_id', v_group.id, 'count', v_group.count,
                              'is_new', v_group.count = 1, 'alerted', v_alert);
END;
$$;
REVOKE ALL ON FUNCTION public.app_error_record(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.app_error_record(jsonb) TO service_role;

-- Toutes les purges en base. p_now : horloge des tests (défaut now()) ; p_money : étape des paiements de plus de 10 ans
-- (défaut oui ; non pour un essai qui ne doit pas toucher les paiements des autres). Compte rendu par purge, sans contenu.
DROP FUNCTION IF EXISTS public.retention_purge(timestamptz);
CREATE OR REPLACE FUNCTION public.retention_purge(p_now timestamptz DEFAULT now(), p_money boolean DEFAULT true)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_now timestamptz := COALESCE(p_now, now());
    v_run uuid := gen_random_uuid();
    v_out jsonb := '{}'::jsonb;
    v_n integer;
    v_money jsonb;
BEGIN
    DELETE FROM public.otp_codes WHERE created_at < v_now - interval '24 hours';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('otp_codes', v_n);
    DELETE FROM public.email_verifications WHERE COALESCE(expires_at, created_at) < v_now - interval '24 hours';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('email_verifications', v_n);
    DELETE FROM public.password_reset_links WHERE COALESCE(expires_at, created_at) < v_now - interval '24 hours';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('password_reset_links', v_n);
    DELETE FROM public.quota_counters WHERE window_start < v_now - interval '2 days';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('quota_counters', v_n);
    DELETE FROM public.auth_login_attempts WHERE created_at < v_now - interval '1 day';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('auth_login_attempts', v_n);
    DELETE FROM public.place_search_cache WHERE created_at < v_now - interval '30 days';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('place_search_cache', v_n);

    DELETE FROM public.notifications WHERE created_at < v_now - interval '12 months';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('notifications', v_n);
    DELETE FROM public.notification_outbox
     WHERE created_at < v_now - interval '12 months' AND status IN ('SENT', 'SKIPPED', 'CANCELLED', 'UNCERTAIN', 'FAILED');
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('notification_outbox', v_n);

    DELETE FROM public.audit_logs
     WHERE created_at < v_now - interval '12 months' AND NOT public.audit_is_money(object_type, action);
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('audit_logs', v_n);
    UPDATE public.audit_logs SET ip_address = NULL, user_agent = NULL, metadata = metadata - 'ip'
     WHERE created_at < v_now - interval '12 months' AND public.audit_is_money(object_type, action)
       AND (ip_address IS NOT NULL OR user_agent IS NOT NULL OR COALESCE(metadata ? 'ip', false));
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('audit_logs_ip', v_n);
    DELETE FROM public.audit_logs
     WHERE created_at < v_now - interval '10 years' AND public.audit_is_money(object_type, action);
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('audit_logs_money', v_n);

    DELETE FROM public.ticket_scans s
     WHERE s.event_id IS NOT NULL AND public.event_start_at(s.event_id) < v_now - interval '12 months';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('ticket_scans', v_n);
    DELETE FROM public.scan_incidents i
     WHERE COALESCE(public.event_start_at(i.event_id), i.occurred_at) < v_now - interval '12 months';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('scan_incidents', v_n);
    DELETE FROM public.ticket_offline_downloads d
     WHERE COALESCE(public.event_start_at(d.event_id), d.downloaded_at) < v_now - interval '12 months';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('ticket_offline_downloads', v_n);
    PERFORM set_config('event_village.retention', 'on', true);
    DELETE FROM public.participant_exports WHERE created_at < v_now - interval '12 months';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('participant_exports', v_n);
    PERFORM set_config('event_village.retention', '', true);
    UPDATE public.ticket_transfers tt SET to_phone_or_email = '[effacé]'
     WHERE tt.to_phone_or_email <> '[effacé]'
       AND COALESCE((SELECT public.event_start_at(t.event_id) FROM public.tickets t WHERE t.id = tt.ticket_id), tt.created_at)
           < v_now - interval '12 months';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('ticket_transfers', v_n);

    DELETE FROM public.push_subscriptions
     WHERE GREATEST(created_at, COALESCE(updated_at, created_at), COALESCE(last_success_at, created_at)) < v_now - interval '6 months';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('push_subscriptions', v_n);

    UPDATE public.hall_reservations SET notes = NULL
     WHERE notes IS NOT NULL AND end_date < (v_now - interval '3 months')::date;
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('hall_reservations', v_n);
    UPDATE public.table_reservations SET special_requests = NULL
     WHERE special_requests IS NOT NULL AND reservation_date < (v_now - interval '3 months')::date;
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('table_reservations', v_n);

    -- Lot préparation production : erreurs de plus de 30 jours retirées (événements, puis groupes sans activité).
    DELETE FROM public.app_error_events WHERE created_at < v_now - interval '30 days';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('app_error_events', v_n);
    DELETE FROM public.app_error_groups WHERE last_seen_at < v_now - interval '30 days';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('app_error_groups', v_n);

    v_money := CASE WHEN COALESCE(p_money, true) THEN public.retention_money_anonymize(v_now)
                    ELSE jsonb_build_object('payments', 0, 'cashouts', 0, 'withdrawals', 0, 'audit_logs', 0) END;
    v_out := v_out || jsonb_build_object('money_payments', (v_money->>'payments')::int, 'money_cashouts', (v_money->>'cashouts')::int,
                                         'money_withdrawals', (v_money->>'withdrawals')::int, 'money_audit_logs', (v_money->>'audit_logs')::int);

    INSERT INTO public.retention_purge_runs (run_id, job, rows_affected, ran_at)
    SELECT v_run, e.key, (e.value)::int, now() FROM jsonb_each_text(v_out) AS e;
    RETURN jsonb_build_object('ok', true, 'run_id', v_run, 'counts', v_out);
END;
$$;
REVOKE ALL ON FUNCTION public.retention_purge(timestamptz, boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.retention_purge(timestamptz, boolean) TO service_role;

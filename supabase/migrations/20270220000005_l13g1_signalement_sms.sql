-- Lot 13g-1 (décision 9) — les signalements de contenu rejoignent le SMS groupé des administrateurs.
--
-- 1. Registre : nouveau type ADMIN_CONTENT_REPORTED_SMS (SMS seul, reporté la nuit), comme ADMIN_MONEY_SMS.
-- 2. private.notif_admin_report_sms : fusion par administrateur sur le modèle de
--    private.notif_admin_money_sms (20261230000004) — une ligne PENDING par administrateur, compteur
--    report_count et références dédupliquées ; au plus un SMS par 30 minutes et par administrateur.
-- 3. Recopie de public.content_report_create (dernière définition : 20270218000001_lnet_petits_restes.sql:72) :
--    ajout pur d'un seul PERFORM dans la boucle des administrateurs destinataires, après l'alerte de cloche
--    existante (inchangée). Aucune ligne existante n'est modifiée ni retirée.

INSERT INTO public.notification_types (type, family, topic, channels, audience, suspended_policy, sync_only, admin_permission, night_policy) VALUES
    ('ADMIN_CONTENT_REPORTED_SMS', 'ESSENTIAL', NULL, ARRAY['SMS'], 'ADMIN', 'BLOCK', FALSE, NULL, 'DEFER')
ON CONFLICT (type) DO UPDATE SET
    family = EXCLUDED.family, topic = EXCLUDED.topic, channels = EXCLUDED.channels, audience = EXCLUDED.audience,
    suspended_policy = EXCLUDED.suspended_policy, sync_only = EXCLUDED.sync_only, admin_permission = EXCLUDED.admin_permission,
    night_policy = EXCLUDED.night_policy;

CREATE OR REPLACE FUNCTION private.notif_admin_report_sms(p_admin uuid, p_ref text)
RETURNS void
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_row  record;
    v_last timestamptz;
    v_refs jsonb;
BEGIN
    IF p_admin IS NULL OR p_ref IS NULL THEN
        RETURN;
    END IF;
    PERFORM pg_advisory_xact_lock(hashtext('notif.admin_report_sms:' || p_admin::text));
    SELECT o.id, o.template_data INTO v_row
      FROM public.notification_outbox o
     WHERE o.type = 'ADMIN_CONTENT_REPORTED_SMS' AND o.channel = 'SMS' AND o.recipient_user_id = p_admin AND o.status = 'PENDING'
     ORDER BY o.due_at, o.id
     LIMIT 1
       FOR UPDATE;
    IF FOUND THEN
        v_refs := COALESCE(v_row.template_data->'refs', '[]'::jsonb);
        IF NOT (v_refs ? p_ref) THEN
            UPDATE public.notification_outbox
               SET template_data = v_row.template_data
                                   || jsonb_build_object('report_count', COALESCE((v_row.template_data->>'report_count')::integer, 0) + 1, 'refs', v_refs || to_jsonb(p_ref))
             WHERE id = v_row.id;
        END IF;
        RETURN;
    END IF;
    SELECT max(COALESCE(o.sent_at, o.claimed_at, o.finished_at)) INTO v_last
      FROM public.notification_outbox o
     WHERE o.type = 'ADMIN_CONTENT_REPORTED_SMS' AND o.channel = 'SMS' AND o.recipient_user_id = p_admin
       AND o.status IN ('SENDING', 'SENT', 'UNCERTAIN');
    PERFORM public.notif_enqueue(jsonb_build_object(
        'type', 'ADMIN_CONTENT_REPORTED_SMS',
        'key', 'ADMIN_CONTENT_REPORTED_SMS:' || p_admin::text || ':' || gen_random_uuid()::text,
        'user_id', p_admin,
        'due_at', GREATEST(now(), COALESCE(v_last + interval '30 minutes', now())),
        'data', jsonb_build_object('report_count', 1, 'refs', jsonb_build_array(p_ref))));
END;
$$;
REVOKE ALL ON FUNCTION private.notif_admin_report_sms(uuid, text) FROM PUBLIC, anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION public.content_report_create(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_reporter uuid := public.try_uuid(p->>'reporter_id');
    v_type text := upper(COALESCE(p->>'target_type', ''));
    v_target uuid := public.try_uuid(p->>'target_id');
    v_reason text := upper(COALESCE(p->>'reason', ''));
    v_details text := NULLIF(left(btrim(regexp_replace(COALESCE(p->>'details', ''), '[[:cntrl:]]', ' ', 'g')), 1000), '');
    v_title text;
    v_id uuid;
    v_admin uuid;
BEGIN
    IF v_reporter IS NULL OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_reporter AND u.status::text = 'ACTIF') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ACCOUNT_INACTIVE', 'message', 'Votre compte ne permet pas de signaler un contenu.');
    END IF;
    IF v_type NOT IN ('EVENT', 'HALL', 'VENUE', 'PRODUCT', 'PARTNER') OR v_target IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'TARGET_NOT_FOUND', 'message', 'Page introuvable.');
    END IF;
    IF v_reason NOT IN ('ILLEGAL', 'HATE', 'FRAUD', 'MISLEADING', 'SHOCKING', 'RIGHTS', 'OTHER') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Choisissez un motif.');
    END IF;
    IF v_reason = 'OTHER' AND (v_details IS NULL OR char_length(v_details) < 10) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'DETAILS_REQUIRED', 'message', 'Décrivez le problème en quelques mots (10 caractères au moins).');
    END IF;
    v_title := public.content_report_target_title(v_type, v_target);
    IF v_title IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'TARGET_NOT_FOUND', 'message', 'Page introuvable.');
    END IF;
    SELECT c.id INTO v_id FROM public.content_reports c
     WHERE c.reporter_id = v_reporter AND c.target_type = v_type AND c.target_id = v_target AND c.status = 'NOUVEAU';
    IF FOUND THEN
        RETURN jsonb_build_object('ok', true, 'id', v_id, 'duplicate', true);
    END IF;
    INSERT INTO public.content_reports (reporter_id, target_type, target_id, reason, details)
    VALUES (v_reporter, v_type, v_target, v_reason, v_details)
    RETURNING id INTO v_id;
    FOR v_admin IN SELECT x.admin_id FROM public.notif_admin_recipients(public.content_report_permission(v_type)) AS x(admin_id) LOOP
        PERFORM public.notif_enqueue(jsonb_build_object(
            'type', 'ADMIN_CONTENT_REPORTED',
            'key', 'ADMIN_CONTENT_REPORTED:' || v_id::text || ':' || v_admin::text,
            'user_id', v_admin,
            'data', jsonb_build_object('report_id', v_id, 'target_type', v_type, 'target_id', v_target, 'title', v_title,
                                       'reason', v_reason)));
        PERFORM private.notif_admin_report_sms(v_admin, v_id::text);
    END LOOP;
    PERFORM public.notif_enqueue(jsonb_build_object(
        'type', 'CONTENT_REPORT_RECEIVED',
        'key', 'CONTENT_REPORT_RECEIVED:' || v_id::text,
        'user_id', v_reporter,
        'data', jsonb_build_object('report_id', v_id, 'target_type', v_type, 'title', v_title)));
    RETURN jsonb_build_object('ok', true, 'id', v_id, 'duplicate', false);
END;
$$;
REVOKE ALL ON FUNCTION public.content_report_create(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.content_report_create(jsonb) TO service_role;


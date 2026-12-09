-- ============================================================================
-- EVENT VILLAGE — LOT « NETTOYAGE ET DOSSIER DE PASSATION » : PETITS RESTES C3, C4, C5
-- ============================================================================
-- C3. Rappels des favoris (FAVORITE_TOMORROW, FAVORITE_FEW_LEFT) revérifiés au moment d'envoyer, dans
--     notification_outbox_claim (un rappel peut attendre la fin de la nuit) : événement retiré, annulé ou commencé,
--     billet acheté entre-temps (VALIDE, UTILISE, en cours de remboursement), plus aucune place en vente en ligne :
--     annulé (CANCELLED), motifs EVENT_NOT_PUBLISHED, EVENT_STARTED, ALREADY_HAS_TICKET, NO_SEATS_LEFT.
-- C4. « Il reste peu de places » nomme la catégorie : favorite_reminders_run ajoute category_name (la catégorie basse en
--     places la plus basse) aux données du rappel.
-- C5. « Signaler cette page » sur /p/<nom> : sorte de fiche PARTNER (page publique d'un prestataire validé), modérée par
--     les administrateurs qui valident les partenaires (partners.validate) ; contrainte de content_reports élargie.
-- Recopies (dernière définition, chaque ligne gardée dans l'ordre ; lignes changées déclarées dans
-- tests/helpers/recopies-declarees.ts) :
--  - notification_outbox_claim : 20270212000003_l13f1_recopies.sql:21-449 (ajouts seuls) ;
--  - favorite_reminders_run : 20270205000001_ltheme_rappels_favoris.sql:65-168 (une ligne changée : data) ;
--  - content_report_permission : 20270115000005_llegala_signalements.sql:46-56 (une ligne coupée en deux) ;
--  - content_report_target_title : 20270115000005_llegala_signalements.sql:74-93 (ajouts seuls) ;
--  - content_report_create : 20270115000005_llegala_signalements.sql:98-156 (une ligne changée : sorte PARTNER admise).
-- C6 (complément du 09/12). Email refusé par Resend pour limite atteinte (HTTP 429, débit ou quota du jour) : la tentative
--     est rendue par notification_outbox_mark (motif EMAIL_RATE_LIMITED), l'email repart après le délai annoncé, jamais
--     d'échec définitif pour cette raison ; SMS, cloche et notifications du téléphone ont leurs propres lignes.
--     Recopie de notification_outbox_mark : 20261103000002_lot6_outbox.sql:1085-1223 (ajouts seuls).
-- Aucune écriture d'argent nouvelle. Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

-- ── C5. Sorte de fiche PARTNER ──────────────────────────────────────────────
ALTER TABLE public.content_reports DROP CONSTRAINT IF EXISTS content_reports_target_type_check;
ALTER TABLE public.content_reports ADD CONSTRAINT content_reports_target_type_check
    CHECK (target_type IN ('EVENT', 'HALL', 'VENUE', 'PRODUCT', 'PARTNER'));

-- Recopie de 20270115000005_llegala_signalements.sql:46-56
CREATE OR REPLACE FUNCTION public.content_report_permission(p_target_type text)
RETURNS text
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
    SELECT CASE p_target_type WHEN 'EVENT' THEN 'events.write' WHEN 'HALL' THEN 'halls.validate'
                              WHEN 'VENUE' THEN 'halls.validate' WHEN 'PRODUCT' THEN 'partners.validate'
                              WHEN 'PARTNER' THEN 'partners.validate' END;
$$;
REVOKE ALL ON FUNCTION public.content_report_permission(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.content_report_permission(text) TO service_role;

-- Recopie de 20270115000005_llegala_signalements.sql:74-93
CREATE OR REPLACE FUNCTION public.content_report_target_title(p_target_type text, p_target_id uuid)
RETURNS text
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v text;
BEGIN
    IF p_target_type = 'EVENT' THEN SELECT e.title INTO v FROM public.events e WHERE e.id = p_target_id;
    ELSIF p_target_type = 'HALL' THEN SELECT h.name INTO v FROM public.halls h WHERE h.id = p_target_id;
    ELSIF p_target_type = 'VENUE' THEN SELECT vn.name INTO v FROM public.venues vn WHERE vn.id = p_target_id;
    ELSIF p_target_type = 'PRODUCT' THEN SELECT pr.name INTO v FROM public.products pr WHERE pr.id = p_target_id;
    -- Lot « Nettoyage et passation » (C5) : page publique d'un prestataire (/p/<nom>), nom commercial seulement, page visible
    ELSIF p_target_type = 'PARTNER' THEN
        SELECT COALESCE(NULLIF(btrim(pa.commercial_name), ''), 'Partenaire Event Village') INTO v FROM public.partners pa
         WHERE pa.id = p_target_id AND pa.status::text = 'VALIDE' AND pa.slug IS NOT NULL;
    END IF;
    RETURN v;
END;
$$;
REVOKE ALL ON FUNCTION public.content_report_target_title(text, uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.content_report_target_title(text, uuid) TO service_role;

-- Recopie de 20270115000005_llegala_signalements.sql:98-156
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

-- ── C3. notification_outbox_claim ───────────────────────────────────────────
-- Recopie de 20270212000003_l13f1_recopies.sql:21-449
CREATE OR REPLACE FUNCTION public.notification_outbox_claim(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_now         timestamptz;
    v_limit       integer;
    v_only_ids    uuid[];
    v_only_events uuid[];
    v_token       uuid := gen_random_uuid();
    r             record;
    v_ustatus     text;
    v_uphone      text;
    v_uemail      text;
    v_ufirst      text;
    v_blocked     boolean;
    v_pref        boolean;
    v_pref_json   jsonb;
    v_found_event boolean;
    v_estatus     text;
    v_etitle      text;
    v_eloc        text;
    v_ecity       text;
    v_estart      timestamptz;
    v_emulti      boolean;
    v_event_json  jsonb;
    v_holder      jsonb;
    v_valid       uuid[];
    v_quiet       jsonb;
    v_qs          integer;
    v_qe          integer;
    v_in_quiet    boolean;
    v_sibling     text;
    v_phone       text;
    v_email       text;
    v_vemail      text;
    v_email_json  jsonb;
    v_outcome     text;
    v_reason      text;
    v_tpl_start   timestamptz;
    v_decision    jsonb;
    v_cap         integer;
    v_bday        date;
    v_budget_day  date;
    v_budget_used integer := 0;
    v_budget      jsonb;
    v_claimed     jsonb := '[]'::jsonb;
    n_examined    integer := 0;
    n_skipped     integer := 0;
    n_cancelled   integer := 0;
    n_waiting     integer := 0;
    n_reclaimed   integer := 0;
    n_uncertain   integer := 0;
    n_failed      integer := 0;
    v_campaign    text;
BEGIN
    v_now := COALESCE(NULLIF(p->>'now', '')::timestamptz, now());
    IF v_now < now() - interval '1 minute' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_NOW',
            'message', 'Horloge refusée : une heure dans le passé n''est jamais acceptée.');
    END IF;
    v_limit := LEAST(GREATEST(COALESCE(NULLIF(p->>'limit', '')::integer, 100), 1), 500);
    IF jsonb_typeof(p->'only_ids') = 'array' THEN
        v_only_ids := ARRAY(SELECT x::uuid FROM jsonb_array_elements_text(p->'only_ids') AS x);
    END IF;
    IF jsonb_typeof(p->'only_event_ids') = 'array' THEN
        v_only_events := ARRAY(SELECT x::uuid FROM jsonb_array_elements_text(p->'only_event_ids') AS x);
    END IF;

    -- 1. Reprise des lignes SENDING de plus de 10 minutes (envoyeur interrompu). Un SMS n'est jamais
    --    renvoyé : il devient UNCERTAIN. Les autres canaux repartent (IN_APP idempotent par notification_id,
    --    EMAIL par Idempotency-Key, PUSH par tag), ou passent FAILED à la dernière tentative.
    FOR r IN
        SELECT o.id, o.type, o.channel, o.attempts, o.max_attempts, o.claimed_at
          FROM public.notification_outbox o
         WHERE o.status = 'SENDING'
           AND o.claimed_at < v_now - interval '10 minutes'
           AND (v_only_ids IS NULL OR o.id = ANY (v_only_ids))
           AND (v_only_events IS NULL OR o.event_id = ANY (v_only_events))
         ORDER BY o.claimed_at, o.id
           FOR UPDATE SKIP LOCKED
    LOOP
        n_reclaimed := n_reclaimed + 1;
        IF r.channel = 'SMS' THEN
            UPDATE public.notification_outbox
               SET status = 'UNCERTAIN', reason = 'SENDING_INTERRUPTED',
                   reason_detail = 'Envoi interrompu après la réservation : issue inconnue, jamais renvoyé automatiquement.',
                   sent_at = r.claimed_at, finished_at = v_now
             WHERE id = r.id;
            n_uncertain := n_uncertain + 1;
        ELSIF r.attempts >= r.max_attempts THEN
            UPDATE public.notification_outbox
               SET status = 'FAILED', reason = 'SENDING_INTERRUPTED',
                   reason_detail = 'Envoi interrompu à la dernière tentative.', finished_at = v_now
             WHERE id = r.id;
            PERFORM public.notif_failed_alert(r.id, r.type, r.channel, 'SENDING_INTERRUPTED', r.attempts, v_now);
            n_failed := n_failed + 1;
        ELSE
            UPDATE public.notification_outbox
               SET status = 'PENDING', next_attempt_at = v_now, claim_token = NULL
             WHERE id = r.id;
        END IF;
    END LOOP;

    -- 2. Candidats dus, IN_APP d'abord (instantané), puis PUSH, EMAIL, SMS.
    FOR r IN
        SELECT o.id, o.idempotency_key, o.group_key, o.type, o.family, o.topic, o.channel,
               o.recipient_user_id, o.recipient_phone, o.recipient_email, o.event_id, o.actor_id, o.shift_id,
               o.template_data, o.attempts, o.max_attempts, o.due_at, t.suspended_policy,
               t.night_policy
          FROM public.notification_outbox o
          JOIN public.notification_types t ON t.type = o.type
         WHERE o.status = 'PENDING' AND o.origin = 'OUTBOX' AND o.next_attempt_at <= v_now
           AND (v_only_ids IS NULL OR o.id = ANY (v_only_ids))
           AND (v_only_events IS NULL OR o.event_id = ANY (v_only_events))
         -- Lot 13f-1 : les avis de service passent devant les messages de campagne
         ORDER BY (o.type IN ('CAMPAIGN_EV', 'CAMPAIGN_PARTNER')), CASE o.channel WHEN 'IN_APP' THEN 1 WHEN 'PUSH' THEN 2 WHEN 'EMAIL' THEN 3 ELSE 4 END,
                  o.next_attempt_at, o.id
         LIMIT v_limit
           FOR UPDATE OF o SKIP LOCKED
    LOOP
        n_examined := n_examined + 1;
        v_outcome := 'SEND';
        v_reason := NULL;
        v_ustatus := NULL; v_uphone := NULL; v_uemail := NULL; v_ufirst := NULL;
        v_blocked := false;
        v_pref := NULL; v_pref_json := NULL;
        v_found_event := false;
        v_estatus := NULL; v_etitle := NULL; v_eloc := NULL; v_ecity := NULL; v_estart := NULL; v_emulti := false;
        v_event_json := NULL; v_holder := NULL; v_quiet := NULL; v_sibling := NULL;
        v_phone := NULL; v_email := NULL;
        v_vemail := NULL; v_email_json := NULL;
        v_cap := NULL; v_budget := NULL;

        IF r.recipient_user_id IS NOT NULL THEN
            SELECT u.status::text, u.phone, u.email, u.first_name
              INTO v_ustatus, v_uphone, v_uemail, v_ufirst
              FROM public.users u WHERE u.id = r.recipient_user_id;
            v_blocked := public.notif_account_blocked(r.recipient_user_id);
        END IF;
        v_phone := COALESCE(r.recipient_phone, NULLIF(btrim(COALESCE(v_uphone, '')), ''));
        v_email := COALESCE(r.recipient_email, v_uemail);
        -- Lot 9 bis (R87, B96, w12) : adresse vérifiée du compte relue à la réservation.
        IF r.channel = 'EMAIL' THEN
            v_vemail := public.notif_verified_email(r.recipient_user_id);
            v_email_json := jsonb_build_object('verified',
                v_email IS NOT NULL AND v_vemail IS NOT NULL AND lower(v_email) = lower(v_vemail));
        END IF;

        IF r.family = 'OPTIONAL' THEN
            IF r.recipient_user_id IS NULL THEN
                v_pref := TRUE;
            ELSE
                v_pref := public.notif_preference_enabled(r.recipient_user_id, r.topic, r.channel);
            END IF;
            v_pref_json := jsonb_build_object('topic', r.topic, 'channel', r.channel, 'enabled', v_pref);
        END IF;

        IF r.event_id IS NOT NULL THEN
            SELECT e.status::text, e.title, e.location, e.city, public.event_start_at(e.id),
                   (e.end_date IS NOT NULL AND e.end_date > e.start_date)
              INTO v_estatus, v_etitle, v_eloc, v_ecity, v_estart, v_emulti
              FROM public.events e WHERE e.id = r.event_id;
            v_found_event := FOUND;
            IF v_found_event THEN
                v_event_json := jsonb_build_object('id', r.event_id, 'status', v_estatus, 'start_at', v_estart);
            END IF;
        END IF;

        -- Revérification : premier cas vrai.
        IF v_blocked AND r.suspended_policy = 'BLOCK' THEN
            v_outcome := 'SKIP'; v_reason := 'ACCOUNT_SUSPENDED';
        ELSIF r.family = 'OPTIONAL' AND v_pref IS FALSE THEN
            v_outcome := 'SKIP'; v_reason := 'PREFERENCE_DISABLED';
        END IF;

        -- Lot 13f-1 : message de campagne revérifié au moment d'envoyer (campagne annulée, suspendue ou en pause, hors de la
        -- plage d'envoi, accord retiré, organisateur coupé par la personne) : annulé, rien ne part
        IF v_outcome = 'SEND' AND r.type IN ('CAMPAIGN_EV', 'CAMPAIGN_PARTNER') THEN
            v_campaign := private.campaign_claim_check(r.recipient_user_id, r.template_data, v_now);
            IF v_campaign IS NOT NULL THEN
                v_outcome := 'CANCEL'; v_reason := v_campaign;
            END IF;
        END IF;

        IF v_outcome = 'SEND' AND r.type IN ('REMINDER_J1', 'REMINDER_H3', 'CONTROLLER_REMINDER') THEN
            v_tpl_start := public.notif_try_timestamptz(r.template_data->>'start_at');
            IF r.type = 'CONTROLLER_REMINDER'
               AND NOT EXISTS (SELECT 1 FROM public.event_controllers ec
                                WHERE ec.id::text = r.template_data->>'assignment_id'
                                  AND ec.user_id = r.recipient_user_id
                                  AND ec.event_id = r.event_id) THEN
                v_outcome := 'CANCEL'; v_reason := 'NO_LONGER_ASSIGNED';
            ELSIF NOT v_found_event OR v_estatus <> 'PUBLIE' THEN
                v_outcome := 'CANCEL'; v_reason := 'EVENT_NOT_PUBLISHED';
            ELSIF r.template_data ? 'start_at' AND v_tpl_start IS DISTINCT FROM v_estart THEN
                v_outcome := 'CANCEL'; v_reason := 'EVENT_RESCHEDULED';
            ELSIF v_estart <= v_now THEN
                v_outcome := 'CANCEL'; v_reason := 'EVENT_STARTED';
            -- Finition 4 (point 1) : pas de rappel à moins de 30 minutes du début
            ELSIF v_estart - interval '30 minutes' <= v_now THEN
                v_outcome := 'CANCEL'; v_reason := 'TOO_CLOSE_TO_START';
            ELSIF r.type IN ('REMINDER_J1', 'REMINDER_H3') THEN
                v_valid := ARRAY(SELECT t.id FROM public.tickets t
                                  WHERE t.event_id = r.event_id AND t.user_id = r.recipient_user_id
                                    AND t.status::text = 'VALIDE'
                                  ORDER BY t.id);
                v_holder := jsonb_build_object('valid_ticket_ids', to_jsonb(v_valid));
                IF cardinality(v_valid) = 0 THEN
                    v_outcome := 'SKIP'; v_reason := 'NO_VALID_TICKET';
                END IF;
            END IF;
        ELSIF v_outcome = 'SEND' AND r.type = 'EVENT_CHANGED' THEN
            IF NOT v_found_event OR v_estatus NOT IN ('VALIDE', 'PUBLIE', 'SUSPENDU') THEN
                v_outcome := 'CANCEL'; v_reason := 'NO_LONGER_RELEVANT';
            ELSIF r.recipient_user_id IS NOT NULL
                  -- Avis phase 2 (2b, A1) : le titulaire d'une table encore active est prévenu même sans billet
                  AND NOT EXISTS (SELECT 1 FROM public.event_table_bookings b
                                   WHERE b.event_id = r.event_id AND b.holder_id = r.recipient_user_id AND b.status = 'ACTIVE')
                  AND NOT EXISTS (SELECT 1 FROM public.tickets t
                                   WHERE t.event_id = r.event_id AND t.user_id = r.recipient_user_id
                                     AND (t.status::text = 'VALIDE' OR (v_emulti AND t.status::text = 'UTILISE'))) THEN
                v_outcome := 'SKIP'; v_reason := 'NO_VALID_TICKET';
            END IF;
        -- Finition 4 (point 2) : la catégorie complète encore en attente quand l'événement entier est complet n'est plus
        -- envoyée : « événement complet » (qui nomme la dernière catégorie) la remplace, un seul message.
        ELSIF v_outcome = 'SEND' AND r.type = 'CATEGORY_SOLD_OUT'
              AND EXISTS (SELECT 1 FROM public.notification_outbox s
                           WHERE s.type = 'EVENT_SOLD_OUT' AND s.event_id = r.event_id
                             AND s.recipient_user_id IS NOT DISTINCT FROM r.recipient_user_id
                             AND s.channel = r.channel AND s.status <> 'CANCELLED') THEN
            v_outcome := 'CANCEL'; v_reason := 'SUPERSEDED';
        -- Finition 4 (point 3) : merci du lendemain sans objet si l'événement est annulé ou supprimé
        ELSIF v_outcome = 'SEND' AND r.type = 'ENTRY_THANKS' AND (NOT v_found_event OR v_estatus = 'ANNULE') THEN
            v_outcome := 'CANCEL'; v_reason := 'NO_LONGER_RELEVANT';
        -- Lot « Nettoyage et passation » (C3) : rappel d'un favori revérifié AU MOMENT D'ENVOYER (il peut attendre la fin de la
        -- nuit) : événement retiré, annulé ou commencé, billet acheté entre-temps, plus aucune place en vente en ligne : annulé.
        ELSIF v_outcome = 'SEND' AND r.type IN ('FAVORITE_TOMORROW', 'FAVORITE_FEW_LEFT') THEN
            IF NOT v_found_event OR v_estatus <> 'PUBLIE' THEN
                v_outcome := 'CANCEL'; v_reason := 'EVENT_NOT_PUBLISHED';
            ELSIF v_estart <= v_now THEN
                v_outcome := 'CANCEL'; v_reason := 'EVENT_STARTED';
            ELSIF EXISTS (SELECT 1 FROM public.tickets t
                           WHERE t.event_id = r.event_id AND t.user_id = r.recipient_user_id
                             AND t.status::text IN ('VALIDE', 'UTILISE', 'REMBOURSEMENT_EN_COURS')) THEN
                v_outcome := 'CANCEL'; v_reason := 'ALREADY_HAS_TICKET';
            ELSIF NOT EXISTS (SELECT 1 FROM public.ticket_categories k
                               WHERE k.event_id = r.event_id AND k.is_active AND k.sale_online
                                 AND (k.sale_start IS NULL OR k.sale_start <= v_now)
                                 AND (k.sale_end IS NULL OR k.sale_end > v_now)
                                 AND k.total_quantity - k.sold_quantity - COALESCE(k.held_quantity, 0) > 0) THEN
                v_outcome := 'CANCEL'; v_reason := 'NO_SEATS_LEFT';
            END IF;
        END IF;

        -- Finition 4 (point 1) : nuit. Un SMS ou un push d'un type non urgent (night_policy DEFER : toute la famille OPTIONAL,
        -- ADMIN_REVIEW_SMS et les avis sans urgence) réservé pendant la plage réglée est reporté à sa fin (DEFER, motif NIGHT) :
        -- toujours en attente, aucune tentative ni aucun budget consommé ; revérifié en entier à la fin de la plage. Placé avant
        -- l'attente du push (IF_NO_PUSH) : le SMS d'un rappel de nuit est reporté tout de suite, pas après 15 minutes d'attente.
        -- Remplace l'issue SKIP QUIET_HOURS des SMS facultatifs et le cas ADMIN_NIGHT du correctif main-414.
        IF v_outcome = 'SEND' AND r.channel IN ('SMS', 'PUSH') AND r.night_policy = 'DEFER' THEN
            v_qs := public.notif_setting_int('notif.sms_quiet_start');
            v_qe := public.notif_setting_int('notif.sms_quiet_end');
            IF v_qs IS NOT NULL AND v_qe IS NOT NULL THEN
                v_in_quiet := public.notif_in_quiet_hours(v_now, v_qs, v_qe);
                v_quiet := jsonb_build_object('start', v_qs, 'end', v_qe,
                    'hour', extract(hour FROM (v_now AT TIME ZONE 'Africa/Dakar'))::integer, 'in_quiet', v_in_quiet);
                -- Finition 4, règle du 20/11 : un avis lié à un événement qui commence dans moins de 12 h ou qui est en cours
                -- n'attend pas la fin de la nuit (instantané quiet.event_soon)
                IF v_in_quiet AND public.notif_event_soon(r.event_id, r.template_data, v_now) THEN
                    v_quiet := v_quiet || jsonb_build_object('event_soon', true);
                ELSIF v_in_quiet THEN
                    v_outcome := 'DEFER'; v_reason := 'NIGHT';
                    v_quiet := v_quiet || jsonb_build_object('until', public.notif_quiet_end_at(v_now, v_qs, v_qe));
                END IF;
            END IF;
        END IF;

        -- Contre-vérification de la finition 4 (T1, T2) : avis d'état au porteur revérifié AU MOMENT D'ENVOYER (après la décision
        -- de nuit : un avis reporté la nuit l'est à 07:00). Événement terminé (statut ou fin passée) : annulé (EVENT_TERMINE) ;
        -- état qui n'est plus celui annoncé (suspendu puis annulé ou repris, repris puis suspendu) : annulé (NO_LONGER_RELEVANT).
        IF v_outcome = 'SEND' AND r.type IN ('EVENT_SUSPENDED_HOLDER', 'EVENT_REACTIVATED_HOLDER') THEN
            IF v_found_event AND (v_estatus = 'TERMINE' OR v_now >= public.event_end_at(r.event_id)) THEN
                v_outcome := 'CANCEL'; v_reason := 'EVENT_TERMINE';
            ELSIF v_found_event
                  AND ((r.type = 'EVENT_SUSPENDED_HOLDER' AND v_estatus IS DISTINCT FROM 'SUSPENDU')
                       OR (r.type = 'EVENT_REACTIVATED_HOLDER' AND v_estatus IS DISTINCT FROM 'PUBLIE')) THEN
                v_outcome := 'CANCEL'; v_reason := 'NO_LONGER_RELEVANT';
            END IF;
        END IF;

        IF v_outcome = 'SEND' AND r.channel = 'SMS' THEN
            IF v_phone IS NULL THEN
                v_outcome := 'SKIP'; v_reason := 'NO_PHONE';
            ELSIF r.family = 'OPTIONAL'
                  AND (public.notif_setting_int('notif.sms_quiet_start') IS NULL OR public.notif_setting_int('notif.sms_quiet_end') IS NULL) THEN
                v_outcome := 'SKIP'; v_reason := 'SETTING_MISSING';
            END IF;

            -- Rappel en IF_NO_PUSH : le SMS attend le résultat de la ligne PUSH du même groupe tant qu'elle
            -- n'est pas terminale et au plus 15 min après l'échéance (amendement 7) ; dans le doute il part.
            IF v_outcome = 'SEND' AND r.type IN ('REMINDER_J1', 'REMINDER_H3', 'CONTROLLER_REMINDER')
               AND r.template_data->>'sms_policy' = 'IF_NO_PUSH' THEN
                SELECT s.status INTO v_sibling
                  FROM public.notification_outbox s
                 WHERE s.group_key = r.group_key AND s.channel = 'PUSH' AND s.id <> r.id
                 ORDER BY s.created_at, s.id LIMIT 1;
                IF v_sibling IS NULL THEN
                    v_sibling := 'ABSENT';
                END IF;
                IF v_sibling = 'SENT' THEN
                    v_outcome := 'SKIP'; v_reason := 'PUSH_DELIVERED';
                ELSIF v_sibling IN ('PENDING', 'SENDING') AND v_now < r.due_at + interval '15 minutes' THEN
                    v_outcome := 'WAIT';
                END IF;
            END IF;

            -- Affectation d'un compte invité il y a moins d'une heure : l'invitation a déjà prévenu.
            IF v_outcome = 'SEND' AND r.type = 'CONTROLLER_ASSIGNED'
               AND EXISTS (SELECT 1 FROM public.notification_outbox i
                            WHERE i.type = 'CONTROLLER_INVITE' AND i.status IN ('SENT', 'UNCERTAIN')
                              AND (i.recipient_user_id = r.recipient_user_id OR i.recipient_phone = v_phone)
                              AND COALESCE(i.sent_at, i.finished_at) > v_now - interval '1 hour') THEN
                v_outcome := 'SKIP'; v_reason := 'COVERED_BY_INVITATION';
            END IF;
        ELSIF v_outcome = 'SEND' AND r.channel = 'EMAIL' THEN
            IF v_email IS NULL OR position('@' IN v_email) <= 1 OR v_email ~* '@(([a-z0-9-]+\.)*eventvillage\.sn|([a-z0-9-]+\.)*invalid)$' THEN
                v_outcome := 'SKIP'; v_reason := 'NO_REAL_EMAIL';
            ELSIF (v_email_json->>'verified')::boolean IS NOT TRUE THEN
                v_outcome := 'SKIP'; v_reason := 'EMAIL_NOT_VERIFIED';
            END IF;
        END IF;

        IF v_outcome = 'SEND' AND r.attempts >= r.max_attempts THEN
            -- Garde : une ligne en attente qui a épuisé ses tentatives ne repart pas.
            v_outcome := 'FAIL';
            v_reason := CASE r.channel WHEN 'SMS' THEN 'SMS_PROVIDER_ERROR' WHEN 'EMAIL' THEN 'EMAIL_PROVIDER_ERROR'
                                       WHEN 'PUSH' THEN 'PUSH_PROVIDER_ERROR' ELSE 'TEMPLATE_ERROR' END;
        END IF;

        -- Lot 7 (7.0 a, D13) : budget des SMS optionnels du jour de Dakar de l'horloge de l'envoyeur. Lu une
        -- fois par jour et par appel, sous verrou consultatif (deux envoyeurs simultanés ne dépassent pas le
        -- plafond), puis incrémenté à chaque ligne réservée. Une ligne qui ne part pas ici ne consomme rien.
        -- Lot 13f-1 : les SMS de campagne ont leur propre budget (mensuel, contrôlé à la confirmation) et ne comptent pas ici
        IF v_outcome = 'SEND' AND r.channel = 'SMS' AND r.family = 'OPTIONAL' AND r.type NOT IN ('CAMPAIGN_EV', 'CAMPAIGN_PARTNER') THEN
            v_cap := public.notif_setting_int('notif.sms_optional_daily_cap');
            IF v_cap IS NULL THEN
                v_outcome := 'SKIP'; v_reason := 'SETTING_MISSING';
            ELSE
                v_bday := (v_now AT TIME ZONE 'Africa/Dakar')::date;
                IF v_budget_day IS DISTINCT FROM v_bday THEN
                    PERFORM pg_advisory_xact_lock(hashtext('notif.sms_optional_cap:' || v_bday::text));
                    v_budget_used := public.notif_sms_optional_used(v_bday);
                    v_budget_day := v_bday;
                END IF;
                v_budget := jsonb_build_object('day', v_bday, 'cap', v_cap, 'used_before', v_budget_used);
                IF v_budget_used >= v_cap THEN
                    v_outcome := 'SKIP'; v_reason := 'SMS_OPTIONAL_CAP';
                ELSE
                    v_budget_used := v_budget_used + 1;
                END IF;
            END IF;
        END IF;

        v_decision := jsonb_strip_nulls(jsonb_build_object(
            'at', v_now, 'stage', 'CLAIM', 'outcome', v_outcome, 'reason', v_reason,
            'family', r.family, 'topic', r.topic,
            'account', CASE WHEN r.recipient_user_id IS NULL THEN NULL ELSE jsonb_build_object('status', v_ustatus, 'blocked', v_blocked) END,
            'preference', v_pref_json,
            'event', v_event_json,
            'holder', v_holder,
            'quiet', v_quiet,
            'sms_policy', r.template_data->'sms_policy',
            'push_sibling', v_sibling,
            'sms_budget', v_budget,
            'email', v_email_json
        ));

        IF v_outcome = 'SKIP' THEN
            UPDATE public.notification_outbox
               SET status = 'SKIPPED', reason = v_reason, finished_at = v_now, decision = v_decision
             WHERE id = r.id;
            n_skipped := n_skipped + 1;
        ELSIF v_outcome = 'CANCEL' THEN
            UPDATE public.notification_outbox
               SET status = 'CANCELLED', reason = v_reason, finished_at = v_now, decision = v_decision
             WHERE id = r.id;
            n_cancelled := n_cancelled + 1;
        ELSIF v_outcome = 'DEFER' THEN
            -- Finition 4 : reporté à la fin de la plage de nuit, toujours en attente (aucune tentative ni aucun budget consommé)
            UPDATE public.notification_outbox
               SET due_at = (v_quiet->>'until')::timestamptz, next_attempt_at = (v_quiet->>'until')::timestamptz,
                   decision = v_decision
             WHERE id = r.id;
            n_waiting := n_waiting + 1;
        ELSIF v_outcome = 'WAIT' THEN
            UPDATE public.notification_outbox
               SET next_attempt_at = v_now + interval '1 minute', decision = v_decision
             WHERE id = r.id;
            n_waiting := n_waiting + 1;
        ELSIF v_outcome = 'FAIL' THEN
            UPDATE public.notification_outbox
               SET status = 'FAILED', reason = v_reason,
                   reason_detail = 'Tentatives épuisées avant un nouvel envoi.', finished_at = v_now, decision = v_decision
             WHERE id = r.id;
            PERFORM public.notif_failed_alert(r.id, r.type, r.channel, v_reason, r.attempts, v_now);
            n_failed := n_failed + 1;
        ELSE
            UPDATE public.notification_outbox
               SET status = 'SENDING', attempts = attempts + 1, claimed_at = v_now, claim_token = v_token, decision = v_decision
             WHERE id = r.id;
            v_claimed := v_claimed || jsonb_build_array(jsonb_build_object(
                'id', r.id,
                'claim_token', v_token,
                'type', r.type,
                'channel', r.channel,
                'family', r.family,
                'topic', r.topic,
                'group_key', r.group_key,
                'idempotency_key', r.idempotency_key,
                'attempts', r.attempts + 1,
                'max_attempts', r.max_attempts,
                'due_at', r.due_at,
                'recipient', jsonb_build_object('user_id', r.recipient_user_id, 'phone', v_phone, 'email', v_email, 'first_name', v_ufirst),
                'event', CASE WHEN v_found_event THEN jsonb_build_object(
                             'id', r.event_id, 'title', v_etitle, 'start_at', v_estart, 'location', v_eloc, 'city', v_ecity)
                         END,
                'actor_id', r.actor_id,
                'shift_id', r.shift_id,
                'template_data', r.template_data,
                'sms_optional_cap', v_cap
            ));
        END IF;
    END LOOP;

    RETURN jsonb_build_object(
        'ok', true, 'now', v_now, 'claimed', v_claimed, 'examined', n_examined,
        'skipped', n_skipped, 'cancelled', n_cancelled, 'reclaimed', n_reclaimed,
        'uncertain', n_uncertain, 'waiting', n_waiting, 'failed', n_failed
    );
END;
$$;
REVOKE ALL ON FUNCTION public.notification_outbox_claim(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.notification_outbox_claim(jsonb) TO service_role;

-- ── C4. favorite_reminders_run ──────────────────────────────────────────────
-- Recopie de 20270205000001_ltheme_rappels_favoris.sql:65-168
CREATE OR REPLACE FUNCTION public.favorite_reminders_run(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_now      timestamptz := COALESCE(NULLIF(p->>'now', '')::timestamptz, now());
    v_only     uuid[] := ARRAY(SELECT public.try_uuid(x) FROM jsonb_array_elements_text(COALESCE(p->'only_event_ids', '[]'::jsonb)) AS x);
    v_day      date;
    v_hour     integer;
    v_qs       integer;
    v_qe       integer;
    v_night    boolean := false;
    r          record;
    v_rows     integer;
    v_tomorrow integer := 0;
    v_few      integer := 0;
    v_cat      text;
BEGIN
    IF v_now < now() - interval '1 minute' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_NOW', 'message', 'Heure simulée dans le passé.');
    END IF;
    -- Un seul passage à la fois : un second passage parallèle attend la fin du premier, puis ne trouve plus rien
    PERFORM pg_advisory_xact_lock(hashtext('public.favorite_reminders_run'));
    v_day  := (v_now AT TIME ZONE 'Africa/Dakar')::date;
    v_hour := extract(hour FROM v_now AT TIME ZONE 'Africa/Dakar')::integer;
    v_qs := public.notif_setting_int('notif.sms_quiet_start');
    v_qe := public.notif_setting_int('notif.sms_quiet_end');
    IF v_qs IS NOT NULL AND v_qe IS NOT NULL THEN
        v_night := public.notif_in_quiet_hours(v_now, v_qs, v_qe);
    END IF;

    FOR r IN
        WITH cand AS (
            -- « C'est demain » : la veille du début, à partir de 18 h (heure de Dakar)
            SELECT f.user_id, f.event_id, 'TOMORROW'::text AS kind, public.event_start_at(f.event_id) AS start_at
              FROM public.event_favorites f
             WHERE v_hour >= 18
               AND (public.event_start_at(f.event_id) AT TIME ZONE 'Africa/Dakar')::date = v_day + 1
            UNION ALL
            -- « Il reste peu de places » : une catégorie en vente en ligne à 10 % de ses places ou moins (20 au plus)
            SELECT f.user_id, f.event_id, 'FEW_LEFT'::text, public.event_start_at(f.event_id)
              FROM public.event_favorites f
             WHERE EXISTS (SELECT 1 FROM public.ticket_categories c
                            WHERE c.event_id = f.event_id AND c.is_active AND c.sale_online
                              AND (c.sale_start IS NULL OR c.sale_start <= v_now)
                              AND (c.sale_end IS NULL OR c.sale_end > v_now)
                              AND c.total_quantity - c.sold_quantity - COALESCE(c.held_quantity, 0) > 0
                              AND c.total_quantity - c.sold_quantity - COALESCE(c.held_quantity, 0) <= LEAST(c.total_quantity * 0.10, 20))
        ), eligible AS (
            SELECT c.user_id, c.event_id, c.kind, c.start_at,
                   row_number() OVER (PARTITION BY c.user_id ORDER BY c.start_at, CASE c.kind WHEN 'TOMORROW' THEN 0 ELSE 1 END, c.event_id) AS rang
              FROM cand c
              JOIN public.events e ON e.id = c.event_id
              JOIN public.users u ON u.id = c.user_id
             WHERE e.status::text = 'PUBLIE'
               AND c.start_at > v_now
               AND (cardinality(v_only) = 0 OR c.event_id = ANY (v_only))
               AND u.status::text = 'ACTIF'
               -- réglage « Rappels de mes favoris » coupé : rien n'est préparé
               AND (public.notif_preference_enabled(c.user_id, 'FAVORITES', 'IN_APP')
                    OR public.notif_preference_enabled(c.user_id, 'FAVORITES', 'PUSH'))
               -- complet : plus aucune place en vente en ligne
               AND EXISTS (SELECT 1 FROM public.ticket_categories k
                            WHERE k.event_id = c.event_id AND k.is_active AND k.sale_online
                              AND (k.sale_start IS NULL OR k.sale_start <= v_now)
                              AND (k.sale_end IS NULL OR k.sale_end > v_now)
                              AND k.total_quantity - k.sold_quantity - COALESCE(k.held_quantity, 0) > 0)
               -- le client a déjà un billet
               AND NOT EXISTS (SELECT 1 FROM public.tickets t
                                WHERE t.event_id = c.event_id AND t.user_id = c.user_id
                                  AND t.status::text IN ('VALIDE', 'UTILISE', 'REMBOURSEMENT_EN_COURS'))
               -- déjà rappelé (une fois par sorte)
               AND NOT EXISTS (SELECT 1 FROM public.favorite_reminders fr
                                WHERE fr.user_id = c.user_id AND fr.event_id = c.event_id AND fr.kind = c.kind)
               -- nuit : reporté à la fin de la plage, sauf événement qui commence dans moins de 12 h
               AND (NOT v_night OR c.start_at <= v_now + interval '12 hours')
        )
        SELECT el.user_id, el.event_id, el.kind
          FROM eligible el
         WHERE el.rang <= 2 - (SELECT count(*) FROM public.favorite_reminders fr WHERE fr.user_id = el.user_id AND fr.sent_day = v_day)
         ORDER BY el.user_id, el.rang
    LOOP
        INSERT INTO public.favorite_reminders (user_id, event_id, kind, sent_day) VALUES (r.user_id, r.event_id, r.kind, v_day)
        ON CONFLICT DO NOTHING;
        GET DIAGNOSTICS v_rows = ROW_COUNT;
        CONTINUE WHEN v_rows = 0;
        -- Lot « Nettoyage et passation » (C4) : « Il reste peu de places » nomme la catégorie (la plus basse en places)
        v_cat := NULL;
        IF r.kind = 'FEW_LEFT' THEN
            SELECT c.name INTO v_cat FROM public.ticket_categories c
             WHERE c.event_id = r.event_id AND c.is_active AND c.sale_online
               AND (c.sale_start IS NULL OR c.sale_start <= v_now)
               AND (c.sale_end IS NULL OR c.sale_end > v_now)
               AND c.total_quantity - c.sold_quantity - COALESCE(c.held_quantity, 0) > 0
               AND c.total_quantity - c.sold_quantity - COALESCE(c.held_quantity, 0) <= LEAST(c.total_quantity * 0.10, 20)
             ORDER BY c.total_quantity - c.sold_quantity - COALESCE(c.held_quantity, 0), c.name, c.id
             LIMIT 1;
        END IF;
        PERFORM public.notif_enqueue(jsonb_build_object(
            'type', 'FAVORITE_' || r.kind,
            'key', 'FAVORITE_' || r.kind || ':' || r.event_id::text || ':' || r.user_id::text,
            'user_id', r.user_id, 'event_id', r.event_id, 'now', v_now,
            'data', COALESCE(public.notif_event_data(r.event_id), '{}'::jsonb) || COALESCE(jsonb_build_object('category_name', v_cat), '{}'::jsonb)));
        IF r.kind = 'TOMORROW' THEN
            v_tomorrow := v_tomorrow + 1;
        ELSE
            v_few := v_few + 1;
        END IF;
    END LOOP;
    RETURN jsonb_build_object('ok', true, 'tomorrow', v_tomorrow, 'few_left', v_few, 'night', v_night);
END;
$$;
REVOKE ALL ON FUNCTION public.favorite_reminders_run(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.favorite_reminders_run(jsonb) TO service_role;

-- ── C6. notification_outbox_mark ────────────────────────────────────────────
-- Recopie de 20261103000002_lot6_outbox.sql:1085-1223
CREATE OR REPLACE FUNCTION public.notification_outbox_mark(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_now       timestamptz;
    v_item      jsonb;
    v_id        uuid;
    v_token     uuid;
    v_outcome   text;
    v_reason    text;
    v_detail    text;
    v_provider  text;
    v_in_app    jsonb;
    v_nid       uuid;
    v_wait      numeric;
    v_after     numeric;
    v_decision  jsonb;
    r           record;
    n_marked    integer := 0;
    n_stale     integer := 0;
    v_failed    jsonb := '[]'::jsonb;
BEGIN
    v_now := COALESCE(NULLIF(p->>'now', '')::timestamptz, now());
    IF v_now < now() - interval '1 minute' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_NOW',
            'message', 'Horloge refusée : une heure dans le passé n''est jamais acceptée.');
    END IF;
    IF p ? 'results' AND jsonb_typeof(p->'results') <> 'array' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Résultats d''envoi illisibles.');
    END IF;
    -- Validation de tout le lot avant toute écriture.
    FOR v_item IN SELECT x FROM jsonb_array_elements(COALESCE(p->'results', '[]'::jsonb)) AS x LOOP
        IF jsonb_typeof(v_item) <> 'object'
           OR COALESCE(v_item->>'id', '') !~* '^[0-9a-f-]{36}$'
           OR COALESCE(v_item->>'claim_token', '') !~* '^[0-9a-f-]{36}$'
           OR COALESCE(v_item->>'outcome', '') NOT IN ('SENT', 'RETRY', 'FAILED', 'SKIPPED', 'UNCERTAIN') THEN
            RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Résultat d''envoi incomplet.');
        END IF;
    END LOOP;

    FOR v_item IN SELECT x FROM jsonb_array_elements(COALESCE(p->'results', '[]'::jsonb)) AS x LOOP
        v_id := (v_item->>'id')::uuid;
        v_token := (v_item->>'claim_token')::uuid;
        SELECT o.id, o.type, o.channel, o.status, o.claim_token, o.attempts, o.max_attempts,
               o.recipient_user_id, o.notification_id, o.decision
          INTO r
          FROM public.notification_outbox o WHERE o.id = v_id
           FOR UPDATE;
        IF NOT FOUND THEN
            n_stale := n_stale + 1;
            CONTINUE;
        END IF;
        IF r.status <> 'SENDING' OR r.claim_token IS DISTINCT FROM v_token THEN
            n_stale := n_stale + 1;
            CONTINUE;
        END IF;

        v_outcome := v_item->>'outcome';
        v_reason := NULLIF(btrim(COALESCE(v_item->>'reason', '')), '');
        v_detail := NULLIF(left(COALESCE(v_item->>'detail', ''), 500), '');
        v_provider := NULLIF(left(COALESCE(v_item->>'provider_message_id', ''), 200), '');
        v_decision := COALESCE(r.decision, '{}'::jsonb)
            || CASE WHEN jsonb_typeof(v_item->'delivery') = 'object' THEN jsonb_build_object('delivery', v_item->'delivery') ELSE '{}'::jsonb END;

        IF v_outcome = 'SENT' AND r.channel = 'IN_APP' AND r.notification_id IS NULL THEN
            v_in_app := v_item->'in_app';
            IF jsonb_typeof(v_in_app) <> 'object'
               OR NULLIF(btrim(COALESCE(v_in_app->>'type', '')), '') IS NULL
               OR NULLIF(btrim(COALESCE(v_in_app->>'title', '')), '') IS NULL
               OR NULLIF(btrim(COALESCE(v_in_app->>'content', '')), '') IS NULL THEN
                v_outcome := 'FAILED';
                v_reason := 'TEMPLATE_ERROR';
                v_detail := 'Notification de l''application sans type, titre ou contenu.';
            END IF;
        END IF;

        -- Lot « Nettoyage et passation » : limite d'envoi des emails atteinte (HTTP 429 de Resend, débit ou quota) : la
        -- tentative est rendue, jamais d'échec définitif pour cette raison (aucun email perdu) ; nouvel essai après le délai
        -- annoncé par le fournisseur (1 min au moins, 4 h au plus). Les autres canaux ont leurs propres lignes : rien ne les attend.
        IF v_outcome = 'RETRY' AND r.channel = 'EMAIL' AND v_reason = 'EMAIL_RATE_LIMITED' THEN
            v_after := 60;
            IF COALESCE(v_item->>'retry_after_seconds', '') ~ '^[0-9]+(\.[0-9]+)?$' THEN
                v_after := GREATEST(LEAST((v_item->>'retry_after_seconds')::numeric, 14400), 60);
            END IF;
            UPDATE public.notification_outbox
               SET status = 'PENDING', claim_token = NULL, attempts = GREATEST(attempts - 1, 0), reason = v_reason,
                   reason_detail = v_detail, next_attempt_at = v_now + make_interval(secs => v_after::double precision),
                   decision = v_decision
             WHERE id = r.id;
            n_marked := n_marked + 1;
            CONTINUE;
        END IF;
        IF v_outcome = 'RETRY' AND r.attempts >= r.max_attempts THEN
            v_outcome := 'FAILED';
        END IF;
        IF v_outcome IN ('RETRY', 'FAILED') AND v_reason IS NULL THEN
            v_reason := CASE r.channel WHEN 'SMS' THEN 'SMS_PROVIDER_ERROR' WHEN 'EMAIL' THEN 'EMAIL_PROVIDER_ERROR'
                                       WHEN 'PUSH' THEN 'PUSH_PROVIDER_ERROR' ELSE 'TEMPLATE_ERROR' END;
        ELSIF v_outcome = 'UNCERTAIN' AND v_reason IS NULL THEN
            v_reason := 'PROVIDER_TIMEOUT';
        ELSIF v_outcome = 'SKIPPED' AND v_reason IS NULL THEN
            v_outcome := 'FAILED';
            v_reason := 'TEMPLATE_ERROR';
            v_detail := COALESCE(v_detail, 'Ligne écartée sans motif par l''envoyeur.');
        END IF;

        IF v_outcome = 'SENT' THEN
            v_nid := r.notification_id;
            IF r.channel = 'IN_APP' AND v_nid IS NULL THEN
                INSERT INTO public.notifications (user_id, type, title, content, channel, status, sent_at, metadata)
                VALUES (r.recipient_user_id, v_in_app->>'type', v_in_app->>'title', v_in_app->>'content', 'IN_APP', 'SENT', v_now,
                        CASE WHEN jsonb_typeof(v_in_app->'metadata') = 'object' THEN v_in_app->'metadata' ELSE '{}'::jsonb END)
                RETURNING id INTO v_nid;
            END IF;
            UPDATE public.notification_outbox
               SET status = 'SENT', sent_at = v_now, finished_at = v_now, provider_message_id = v_provider,
                   notification_id = v_nid, reason = NULL, reason_detail = NULL, decision = v_decision
             WHERE id = r.id;
        ELSIF v_outcome = 'RETRY' THEN
            v_wait := CASE r.attempts WHEN 1 THEN 60 WHEN 2 THEN 300 WHEN 3 THEN 900 WHEN 4 THEN 3600 ELSE 14400 END;
            v_after := NULL;
            IF COALESCE(v_item->>'retry_after_seconds', '') ~ '^[0-9]+(\.[0-9]+)?$' THEN
                v_after := LEAST((v_item->>'retry_after_seconds')::numeric, 14400);
            END IF;
            UPDATE public.notification_outbox
               SET status = 'PENDING', claim_token = NULL, reason = v_reason, reason_detail = v_detail,
                   next_attempt_at = v_now + make_interval(secs => GREATEST(v_wait, COALESCE(v_after, 0))::double precision),
                   decision = v_decision
             WHERE id = r.id;
        ELSIF v_outcome = 'FAILED' THEN
            UPDATE public.notification_outbox
               SET status = 'FAILED', reason = v_reason, reason_detail = v_detail, finished_at = v_now, decision = v_decision
             WHERE id = r.id;
            PERFORM public.notif_failed_alert(r.id, r.type, r.channel, v_reason, r.attempts, v_now);
            v_failed := v_failed || jsonb_build_array(r.id);
        ELSIF v_outcome = 'SKIPPED' THEN
            UPDATE public.notification_outbox
               SET status = 'SKIPPED', reason = v_reason, reason_detail = v_detail, finished_at = v_now, decision = v_decision
             WHERE id = r.id;
        ELSE -- UNCERTAIN : l'envoi est peut-être parti (et facturé) ; jamais renvoyé, jamais relancé.
            UPDATE public.notification_outbox
               SET status = 'UNCERTAIN', reason = v_reason, reason_detail = v_detail, provider_message_id = v_provider,
                   sent_at = v_now, finished_at = v_now, decision = v_decision
             WHERE id = r.id;
        END IF;
        n_marked := n_marked + 1;
    END LOOP;

    RETURN jsonb_build_object('ok', true, 'marked', n_marked, 'stale', n_stale, 'failed_ids', v_failed);
END;
$$;

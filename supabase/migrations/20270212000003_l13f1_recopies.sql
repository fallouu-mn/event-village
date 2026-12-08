-- ============================================================================
-- EVENT VILLAGE — LOT 13f-1 (3/3) : CAMPAGNES DE MESSAGES — RECOPIES
-- ============================================================================
-- Recopies (dernière définition, chaque ligne gardée dans l'ordre ; lignes changées déclarées dans
-- tests/helpers/recopies-declarees.ts et citées au rapport docs/lot13f1-rapport.md) :
--  1. public.notification_outbox_claim (20261230000001_avis_titulaires_table.sql) : les avis de service passent devant les
--     campagnes (tri) ; une campagne est revérifiée au moment d'envoyer (private.campaign_claim_check : annulée, suspendue,
--     en pause, hors de la plage d'envoi, accord retiré, organisateur coupé) ; les SMS de campagne ne comptent pas dans le
--     budget quotidien des SMS facultatifs (ils ont leur budget mensuel, contrôlé à la confirmation) ;
--  2. public.notif_sms_optional_used (20261105000002_lot7_sms.sql) : même règle pour le compteur du jour ;
--  3. public.notification_preferences_get, public.notification_preference_set, public.notif_optional_consent_set
--     (20270205000001_ltheme_rappels_favoris.sql) : sujets facultatifs nouveaux EV_NEWS (« Nouveautés d'Event Village »)
--     et PARTNER_NEWS (« Messages des organisateurs ») ;
--  4. comptes qui ont déjà donné leur accord : les deux sujets nouveaux reçoivent, canal par canal, le réglage de leurs
--     « Rappels avant l'événement » (comme au lot theme pour FAVORITES).
-- Les avis de service (famille ESSENTIAL) ne sont jamais touchés. Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

-- ── 1. notification_outbox_claim ────────────────────────────────────────────
-- Recopie de 20261230000001_avis_titulaires_table.sql:786-1200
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

-- ── 2. notif_sms_optional_used ──────────────────────────────────────────────
-- Recopie de 20261105000002_lot7_sms.sql : une ligne ajoutée (les SMS de campagne ont leur propre budget)
CREATE OR REPLACE FUNCTION public.notif_sms_optional_used(p_day date)
RETURNS integer
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT count(*)::integer
      FROM public.notification_outbox o
     WHERE o.channel = 'SMS' AND o.family = 'OPTIONAL' AND o.status IN ('SENDING', 'SENT', 'UNCERTAIN')
       AND o.type NOT IN ('CAMPAIGN_EV', 'CAMPAIGN_PARTNER')
       AND o.claimed_at >= (p_day::timestamp AT TIME ZONE 'Africa/Dakar')
       AND o.claimed_at <  ((p_day + 1)::timestamp AT TIME ZONE 'Africa/Dakar')
$$;

-- ── 3. Préférences : sujets EV_NEWS et PARTNER_NEWS ─────────────────────────
-- Recopies de 20270205000001_ltheme_rappels_favoris.sql:173-271 (une ligne change dans chacune)
CREATE OR REPLACE FUNCTION public.notification_preferences_get(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user   uuid;
    v_topics jsonb;
BEGIN
    IF COALESCE(p->>'user_id', '') !~* '^[0-9a-f-]{36}$' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Compte absent.');
    END IF;
    v_user := (p->>'user_id')::uuid;
    SELECT jsonb_agg(jsonb_build_object(
               'topic', t.topic,
               'channels', jsonb_build_object(
                   'IN_APP', public.notif_preference_enabled(v_user, t.topic, 'IN_APP'),
                   'SMS',    public.notif_preference_enabled(v_user, t.topic, 'SMS'),
                   'EMAIL',  public.notif_preference_enabled(v_user, t.topic, 'EMAIL'),
                   'PUSH',   public.notif_preference_enabled(v_user, t.topic, 'PUSH'))
           ) ORDER BY t.ord)
      INTO v_topics
      FROM (VALUES ('REMINDERS', 1), ('FAVORITES', 2), ('EVENT_UPDATES', 3), ('AFTER_EVENT', 4), ('PRO_ACTIVITY', 5), ('SALES_SUMMARY', 6), ('EV_NEWS', 7), ('PARTNER_NEWS', 8)) AS t(topic, ord);
    RETURN jsonb_build_object(
        'ok', true,
        'topics', COALESCE(v_topics, '[]'::jsonb),
        'is_partner', EXISTS (SELECT 1 FROM public.partners pa WHERE pa.user_id = v_user)
    );
END;
$$;

-- notification_preference_set : sujets EV_NEWS et PARTNER_NEWS acceptés, canal par canal
CREATE OR REPLACE FUNCTION public.notification_preference_set(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user    uuid;
    v_topic   text := p->>'topic';
    v_channel text := p->>'channel';
BEGIN
    IF COALESCE(p->>'user_id', '') !~* '^[0-9a-f-]{36}$'
       OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = (p->>'user_id')::uuid) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Compte absent.');
    END IF;
    v_user := (p->>'user_id')::uuid;
    IF v_topic IS NULL OR v_topic NOT IN ('REMINDERS', 'EVENT_UPDATES', 'PRO_ACTIVITY', 'SALES_SUMMARY', 'AFTER_EVENT', 'FAVORITES', 'EV_NEWS', 'PARTNER_NEWS')
       OR v_channel IS NULL OR v_channel NOT IN ('IN_APP', 'SMS', 'EMAIL', 'PUSH')
       OR jsonb_typeof(p->'enabled') IS DISTINCT FROM 'boolean' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_PREFERENCE',
            'message', 'Préférence inconnue : seuls les rappels, les changements d''un événement, les messages après l''événement, l''activité des ventes et le résumé du matin se règlent, canal par canal.');
    END IF;
    INSERT INTO public.notification_preferences (user_id, topic, channel, enabled, updated_at)
    VALUES (v_user, v_topic, v_channel, (p->>'enabled')::boolean, now())
    ON CONFLICT (user_id, topic, channel) DO UPDATE SET enabled = EXCLUDED.enabled, updated_at = now();
    -- « Rappels de mes favoris » : un seul interrupteur, les quatre canaux du sujet suivent
    IF v_topic = 'FAVORITES' THEN
        INSERT INTO public.notification_preferences (user_id, topic, channel, enabled, updated_at)
        SELECT v_user, 'FAVORITES', c.channel, (p->>'enabled')::boolean, now()
          FROM (VALUES ('IN_APP'), ('SMS'), ('EMAIL'), ('PUSH')) AS c(channel)
        ON CONFLICT (user_id, topic, channel) DO UPDATE SET enabled = EXCLUDED.enabled, updated_at = now();
    END IF;
    RETURN jsonb_build_object('ok', true);
END;
$$;

-- notif_optional_consent_set : l'accord pour les avis facultatifs règle aussi EV_NEWS et PARTNER_NEWS
CREATE OR REPLACE FUNCTION public.notif_optional_consent_set(p_user uuid, p_accept boolean)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_rows integer;
BEGIN
    IF p_user IS NULL OR p_accept IS NULL OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = p_user) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Compte absent.');
    END IF;
    INSERT INTO public.notification_preferences (user_id, topic, channel, enabled, updated_at)
    SELECT p_user, t.topic, c.channel, p_accept, now()
      FROM (VALUES ('REMINDERS'), ('EVENT_UPDATES'), ('AFTER_EVENT'), ('PRO_ACTIVITY'), ('SALES_SUMMARY'), ('FAVORITES'), ('EV_NEWS'), ('PARTNER_NEWS')) AS t(topic)
     CROSS JOIN (VALUES ('IN_APP'), ('SMS'), ('EMAIL'), ('PUSH')) AS c(channel)
    ON CONFLICT (user_id, topic, channel) DO UPDATE SET enabled = EXCLUDED.enabled, updated_at = now();
    GET DIAGNOSTICS v_rows = ROW_COUNT;
    UPDATE public.users
       SET optional_consent_at = CASE WHEN p_accept THEN COALESCE(optional_consent_at, now()) END
     WHERE id = p_user;
    RETURN jsonb_build_object('ok', true, 'accepted', p_accept, 'preferences', v_rows);
END;
$$;
REVOKE ALL ON FUNCTION public.notif_optional_consent_set(uuid, boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.notif_optional_consent_set(uuid, boolean) TO service_role;

-- ── 4. Comptes qui ont déjà donné leur accord ───────────────────────────────
-- « Nouveautés d'Event Village » et « Messages des organisateurs » réglés comme leurs « Rappels avant l'événement », canal
-- par canal ; un réglage déjà enregistré (migration rejouée, désabonnement) n'est jamais écrasé.
INSERT INTO public.notification_preferences (user_id, topic, channel, enabled, updated_at)
SELECT np.user_id, t.topic, np.channel, np.enabled, now()
  FROM public.notification_preferences np
  JOIN public.users u ON u.id = np.user_id
 CROSS JOIN (VALUES ('EV_NEWS'), ('PARTNER_NEWS')) AS t(topic)
 WHERE np.topic = 'REMINDERS' AND u.optional_consent_at IS NOT NULL
ON CONFLICT (user_id, topic, channel) DO NOTHING;

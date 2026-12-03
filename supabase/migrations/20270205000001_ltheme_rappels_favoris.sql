-- ============================================================================
-- EVENT VILLAGE — LOT « theme/animation » (partie B) : rappels des favoris
-- ============================================================================
-- Choix du chef de projet : DEUX rappels seulement, jamais plus, en cloche et notification du téléphone (petite étape :
-- ni SMS ni e-mail), à un client qui a mis l'événement en favori et n'a pas de billet :
--  - FAVORITE_TOMORROW « C'est demain » : la veille de l'événement, à partir de 18 h (heure de Dakar) ;
--  - FAVORITE_FEW_LEFT « Il reste peu de places » : une catégorie encore en vente en ligne n'a plus que 10 % de ses places
--    ou moins (20 places au plus : le seuil le plus petit en places).
-- Garde-fous : un rappel de chaque sorte par client et par événement (favorite_reminders, clé primaire, puis clé de la
-- boîte d'envoi) ; deux rappels de favoris par client et par jour de Dakar au plus, le plus proche de l'événement d'abord ;
-- rien pour un événement passé, complet (plus aucune place en vente en ligne), annulé ou retiré (statut autre que PUBLIE) ;
-- rien si le client a un billet (VALIDE, UTILISE ou en cours de remboursement) ; règle de nuit du projet : pendant la
-- plage de nuit (notif.sms_quiet_start / _end, 1 h-7 h) rien n'est préparé, le rappel part au premier passage qui suit,
-- sauf événement qui commence dans moins de 12 h ; types reportés la nuit (night_policy DEFER) en plus.
-- Deux passages de la tâche en parallèle : verrou consultatif de transaction, le second attend la fin du premier puis ne
-- trouve plus rien à envoyer (clé primaire et clé de la boîte d'envoi en dernier rempart).
-- Réglage du client : sujet facultatif nouveau FAVORITES « Rappels de mes favoris », un seul interrupteur (les quatre canaux
-- du sujet suivent) ; respecté par la fonction (aucun rappel préparé si coupé) et par notif_enqueue (PREFERENCE_DISABLED).
-- Lot « Légal B » (G16, G17, Q19) : comme tout avis facultatif, activé avec l'accord pour les avis facultatifs (case de
-- l'inscription ou réglage du profil) ; les comptes qui ont déjà donné cet accord le reçoivent activé (canal par canal,
-- comme leurs « Rappels avant l'événement »).
--  1. sujet FAVORITES (contraintes du registre et des préférences) ; 2. deux types d'avis ; 3. table favorite_reminders ;
--  4. public.favorite_reminders_run(p) : appelée par la tâche planifiée existante /api/cron/reminders (toutes les 5 min) ;
--  5. recopies (dernière définition, aucune ligne perdue sauf celles déclarées) : notification_preferences_get et
--     notification_preference_set (20261125000001_f4_registre.sql), notif_optional_consent_set
--     (20270116000002_llegalb_avis.sql) ; 6. réglage des comptes qui ont déjà donné leur accord.
-- Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

-- ── 1. Sujet « Rappels de mes favoris » ─────────────────────────────────────
ALTER TABLE public.notification_types DROP CONSTRAINT IF EXISTS notification_types_topic_chk;
ALTER TABLE public.notification_types ADD CONSTRAINT notification_types_topic_chk
    CHECK (topic IN ('REMINDERS', 'EVENT_UPDATES', 'PRO_ACTIVITY', 'SALES_SUMMARY', 'AFTER_EVENT', 'FAVORITES'));

ALTER TABLE public.notification_preferences DROP CONSTRAINT IF EXISTS notification_preferences_topic_chk;
ALTER TABLE public.notification_preferences ADD CONSTRAINT notification_preferences_topic_chk
    CHECK (topic IN ('REMINDERS', 'EVENT_UPDATES', 'PRO_ACTIVITY', 'SALES_SUMMARY', 'AFTER_EVENT', 'FAVORITES'));

-- ── 2. Registre des avis ────────────────────────────────────────────────────
INSERT INTO public.notification_types (type, family, topic, channels, audience, suspended_policy, sync_only, admin_permission, night_policy) VALUES
    ('FAVORITE_TOMORROW', 'OPTIONAL', 'FAVORITES', ARRAY['IN_APP', 'PUSH'], 'CLIENT', 'BLOCK', FALSE, NULL, 'DEFER'),
    ('FAVORITE_FEW_LEFT', 'OPTIONAL', 'FAVORITES', ARRAY['IN_APP', 'PUSH'], 'CLIENT', 'BLOCK', FALSE, NULL, 'DEFER')
ON CONFLICT (type) DO UPDATE SET family = EXCLUDED.family, topic = EXCLUDED.topic, channels = EXCLUDED.channels,
    audience = EXCLUDED.audience, suspended_policy = EXCLUDED.suspended_policy, sync_only = EXCLUDED.sync_only,
    admin_permission = EXCLUDED.admin_permission, night_policy = EXCLUDED.night_policy;

-- ── 3. Rappels déjà préparés ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.favorite_reminders (
    user_id    uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    event_id   uuid NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
    kind       text NOT NULL CHECK (kind IN ('TOMORROW', 'FEW_LEFT')),
    sent_day   date NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (user_id, event_id, kind)
);
CREATE INDEX IF NOT EXISTS favorite_reminders_user_day ON public.favorite_reminders (user_id, sent_day);
ALTER TABLE public.favorite_reminders ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.favorite_reminders FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT ON TABLE public.favorite_reminders TO service_role;
COMMENT ON TABLE public.favorite_reminders IS
    'Lot « theme/animation » : rappels des favoris déjà préparés (un par client, événement et sorte ; sent_day = jour de Dakar, plafond de deux par jour). Écrite par favorite_reminders_run seulement.';

-- ── 4. Préparation des rappels (tâche planifiée /api/cron/reminders) ────────
-- p : now (facultatif, tests ; jamais dans le passé), only_event_ids (facultatif, tests).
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
        PERFORM public.notif_enqueue(jsonb_build_object(
            'type', 'FAVORITE_' || r.kind,
            'key', 'FAVORITE_' || r.kind || ':' || r.event_id::text || ':' || r.user_id::text,
            'user_id', r.user_id, 'event_id', r.event_id, 'now', v_now,
            'data', COALESCE(public.notif_event_data(r.event_id), '{}'::jsonb)));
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

-- ── 5. Recopies ─────────────────────────────────────────────────────────────
-- Recopie de notification_preferences_get (20261125000001_f4_registre.sql) : une ligne change, le sujet FAVORITES est lu
-- en deuxième place (après les rappels avant l'événement).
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
      FROM (VALUES ('REMINDERS', 1), ('FAVORITES', 2), ('EVENT_UPDATES', 3), ('AFTER_EVENT', 4), ('PRO_ACTIVITY', 5), ('SALES_SUMMARY', 6)) AS t(topic, ord);
    RETURN jsonb_build_object(
        'ok', true,
        'topics', COALESCE(v_topics, '[]'::jsonb),
        'is_partner', EXISTS (SELECT 1 FROM public.partners pa WHERE pa.user_id = v_user)
    );
END;
$$;

-- Recopie de notification_preference_set (20261125000001_f4_registre.sql) : une ligne change (sujet FAVORITES accepté) ;
-- lignes ajoutées : « Rappels de mes favoris » n'a qu'un interrupteur, les quatre canaux du sujet suivent ensemble.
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
    IF v_topic IS NULL OR v_topic NOT IN ('REMINDERS', 'EVENT_UPDATES', 'PRO_ACTIVITY', 'SALES_SUMMARY', 'AFTER_EVENT', 'FAVORITES')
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

-- Recopie de notif_optional_consent_set (20270116000002_llegalb_avis.sql) : une ligne change, l'accord règle aussi le
-- sujet FAVORITES.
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
      FROM (VALUES ('REMINDERS'), ('EVENT_UPDATES'), ('AFTER_EVENT'), ('PRO_ACTIVITY'), ('SALES_SUMMARY'), ('FAVORITES')) AS t(topic)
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

-- ── 6. Comptes qui ont déjà donné leur accord ───────────────────────────────
-- « Rappels de mes favoris » activé comme leurs « Rappels avant l'événement », canal par canal ; un réglage déjà
-- enregistré (migration rejouée) n'est jamais écrasé.
INSERT INTO public.notification_preferences (user_id, topic, channel, enabled, updated_at)
SELECT np.user_id, 'FAVORITES', np.channel, np.enabled, now()
  FROM public.notification_preferences np
  JOIN public.users u ON u.id = np.user_id
 WHERE np.topic = 'REMINDERS' AND u.optional_consent_at IS NOT NULL
ON CONFLICT (user_id, topic, channel) DO NOTHING;

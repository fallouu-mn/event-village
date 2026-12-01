-- ============================================================================
-- EVENT VILLAGE — LOT « LÉGAL B » (2/5) : AVIS FACULTATIFS COUPÉS SANS ACCORD (écarts G16, G17 ; décision Q19)
-- ============================================================================
-- Décision du 29/11/2026 : les avis FACULTATIFS (sujets REMINDERS, EVENT_UPDATES, AFTER_EVENT, PRO_ACTIVITY,
-- SALES_SUMMARY, dont « Merci du lendemain ») sont coupés tant que la personne ne les a pas acceptés. Les comptes
-- existants gardent leurs réglages enregistrés ; sans réglage enregistré, les facultatifs sont coupés. Les avis
-- INDISPENSABLES ne changent pas (aucun avis retiré : seul le défaut des facultatifs change).
--  - Recopie de public.notif_preference_enabled (dernière définition : 20261103000002_lot6_outbox.sql:389-398) : une seule
--    ligne change, le défaut sans ligne passe de TRUE à FALSE (registre des recopies). Tous les lecteurs suivent :
--    notif_enqueue, notification_outbox_claim, notif_upsert_aggregated_sms, notification_reminders_schedule,
--    notification_preferences_get (écran des réglages). Fonction ordinaire (lecture seule, aucun écrivain).
--  - users.optional_consent_at : date de l'accord (case « Recevoir aussi les rappels et nouveautés facultatifs » de
--    l'inscription, ou réglage du profil) ; NULL = pas d'accord. L'écran « Communications » ne compte que ces comptes.
--  - public.notif_optional_consent_set(p_user, p_accept) : pose (ou retire) l'accord et règle d'un coup tous les sujets
--    facultatifs sur tous les canaux.
-- Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

-- Préférence d'un sujet optionnel sur un canal : coupée sans ligne (lot « Légal B », accord exigé).
CREATE OR REPLACE FUNCTION public.notif_preference_enabled(p_user uuid, p_topic text, p_channel text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT COALESCE((SELECT np.enabled FROM public.notification_preferences np
                      WHERE np.user_id = p_user AND np.topic = p_topic AND np.channel = p_channel), FALSE)
$$;

ALTER TABLE public.users ADD COLUMN IF NOT EXISTS optional_consent_at TIMESTAMPTZ;
COMMENT ON COLUMN public.users.optional_consent_at IS
    'Lot « Légal B » (G16, G17) : date de l’accord pour les avis facultatifs (rappels, nouveautés) ; NULL = aucun accord.';

-- Accord pour les avis facultatifs : tous les sujets facultatifs, tous les canaux, activés (p_accept) ou coupés.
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
      FROM (VALUES ('REMINDERS'), ('EVENT_UPDATES'), ('AFTER_EVENT'), ('PRO_ACTIVITY'), ('SALES_SUMMARY')) AS t(topic)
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

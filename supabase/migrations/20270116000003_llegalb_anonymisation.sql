-- ============================================================================
-- EVENT VILLAGE — LOT « LÉGAL B » (3/5) : ANONYMISATION COMPLÈTE D'UN COMPTE (écarts G8 et G9)
-- ============================================================================
-- Appelée par l'anonymisation (lib/admin/admin.service.ts), APRÈS le passage du compte à « Utilisateur Supprimé » :
-- efface ce qui restait (G9) et réduit les lignes du journal écrites par le déclencheur du compte (G8).
--  - users : photo (adresse), ville, code de parrainage, accord des avis facultatifs ; date d'anonymisation posée
--    (users.anonymized_at, sert aussi à la durée de conservation des pièces d'un partenaire) ;
--  - anciens codes de parrainage tirés du numéro (referral_code_aliases) ;
--  - cloche (notifications) ; contenu des avis terminés de la file d'envoi (template_data vidé ; numéro et email vidés par
--    notification_outbox_anonymize) ; abonnements aux notifications du navigateur ; réglages des avis ; vérifications
--    d'email et liens de réinitialisation ;
--  - journal : lignes du compte écrites par le déclencheur trg_audit_users et ligne ANONYMIZE_USER réduites
--    (public.audit_user_row_minimal, migration 1/5).
-- Gardés : paiements, billets, réservations et commandes (durée légale de 10 ans, partie 6 de la politique), sans le nom.
-- Le fichier de la photo (espace avatars) est retiré par l'application (API de stockage), pas ici.
-- Refus si le compte n'a pas déjà été anonymisé (garde contre un appel par erreur). Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

ALTER TABLE public.users ADD COLUMN IF NOT EXISTS anonymized_at TIMESTAMPTZ;
COMMENT ON COLUMN public.users.anonymized_at IS
    'Lot « Légal B » (G9, G13) : date de l’anonymisation du compte ; NULL sinon.';

CREATE OR REPLACE FUNCTION public.account_anonymize_personal(p_user uuid)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    u record;
    v_counts jsonb := '{}'::jsonb;
    v_n integer;
BEGIN
    SELECT id, first_name, last_name, phone, avatar_url INTO u FROM public.users WHERE id = p_user FOR UPDATE;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'USER_NOT_FOUND', 'message', 'Compte introuvable.');
    END IF;
    IF u.first_name IS DISTINCT FROM 'Utilisateur' OR u.last_name IS DISTINCT FROM 'Supprimé' OR COALESCE(u.phone, '') NOT LIKE '000000%' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_ANONYMIZED', 'message', 'Le compte doit d’abord être anonymisé.');
    END IF;

    UPDATE public.users
       SET avatar_url = NULL, city = NULL, referral_code = NULL, optional_consent_at = NULL,
           anonymized_at = COALESCE(anonymized_at, now())
     WHERE id = p_user;

    DELETE FROM public.referral_code_aliases WHERE user_id = p_user;
    GET DIAGNOSTICS v_n = ROW_COUNT; v_counts := v_counts || jsonb_build_object('referral_code_aliases', v_n);
    DELETE FROM public.notifications WHERE user_id = p_user;
    GET DIAGNOSTICS v_n = ROW_COUNT; v_counts := v_counts || jsonb_build_object('notifications', v_n);
    -- Lignes terminées seulement : l'avis « compte anonymisé », encore en attente, part avec son contenu
    UPDATE public.notification_outbox SET template_data = '{}'::jsonb
     WHERE recipient_user_id = p_user AND template_data <> '{}'::jsonb AND status NOT IN ('PENDING', 'SENDING');
    GET DIAGNOSTICS v_n = ROW_COUNT; v_counts := v_counts || jsonb_build_object('notification_outbox', v_n);
    DELETE FROM public.push_subscriptions WHERE user_id = p_user;
    GET DIAGNOSTICS v_n = ROW_COUNT; v_counts := v_counts || jsonb_build_object('push_subscriptions', v_n);
    DELETE FROM public.notification_preferences WHERE user_id = p_user;
    GET DIAGNOSTICS v_n = ROW_COUNT; v_counts := v_counts || jsonb_build_object('notification_preferences', v_n);
    DELETE FROM public.email_verifications WHERE user_id = p_user;
    GET DIAGNOSTICS v_n = ROW_COUNT; v_counts := v_counts || jsonb_build_object('email_verifications', v_n);
    DELETE FROM public.password_reset_links WHERE user_id = p_user;
    GET DIAGNOSTICS v_n = ROW_COUNT; v_counts := v_counts || jsonb_build_object('password_reset_links', v_n);

    UPDATE public.audit_logs a
       SET old_value = public.audit_user_row_minimal(a.old_value),
           new_value = public.audit_user_row_minimal(a.new_value)
     WHERE a.object_type = 'users' AND a.object_id = p_user AND a.action IN ('INSERT', 'UPDATE', 'DELETE')
       AND (a.old_value IS DISTINCT FROM public.audit_user_row_minimal(a.old_value)
            OR a.new_value IS DISTINCT FROM public.audit_user_row_minimal(a.new_value));
    UPDATE public.audit_logs a
       SET old_value = jsonb_strip_nulls(jsonb_build_object('id', a.old_value->'id', 'status', a.old_value->'status'))
     WHERE a.action = 'ANONYMIZE_USER' AND a.object_id = p_user AND jsonb_typeof(a.old_value) = 'object'
       AND EXISTS (SELECT 1 FROM jsonb_object_keys(a.old_value) AS k(key) WHERE k.key NOT IN ('id', 'status'));

    RETURN jsonb_build_object('ok', true, 'had_avatar', u.avatar_url IS NOT NULL, 'counts', v_counts);
END;
$$;
REVOKE ALL ON FUNCTION public.account_anonymize_personal(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.account_anonymize_personal(uuid) TO service_role;

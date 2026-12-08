-- ============================================================================
-- EVENT VILLAGE — LOT « ADMINISTRATEURS PAR E-MAIL » (décision de Fallou du 08/12/2026)
-- ============================================================================
-- Le SMS seul ne suffit plus à réinitialiser un compte ADMIN ou SUPERADMIN (duplicata de carte SIM : le SMS de
-- réinitialisation et le code de l'appareil arrivent au même téléphone) ; ces comptes passent par le lien e-mail.
--  1. private.admin_email_verified(uuid) : le compte a une adresse e-mail vérifiée (users.email_verified_at posé, jamais
--     sur une adresse technique : contrainte users_email_verified_real_chk).
--  2. public.user_roles_set (recopie de 20261120000009_f3d_cv_role_admin.sql:15-127, ajouts seuls) : ADMIN et
--     SUPERADMIN ne se donnent qu'à un compte à l'adresse vérifiée (EMAIL_NOT_VERIFIED), quel que soit le chemin
--     (« Changer le rôle », création d'un administrateur).
--  3. public.admin_role_change (recopie de 20261120000003_f3d_role.sql:178-321, ajouts seuls) : même refus, dit avant
--     toute confirmation.
--  4. public.account_recovery_open (recopie de 20261112000004_lot9quinquies_recuperation.sql:26-46, ajouts seuls) : un
--     code SMS « Mot de passe oublié » n'ouvre jamais la récupération d'un compte ADMIN ou SUPERADMIN (ADMIN_EMAIL_ONLY) ;
--     les autorisations déjà ouvertes pour ces comptes sont retirées.
--  5. Avis à l'application : nombre de comptes d'administration actifs sans adresse vérifiée (aucune donnée personnelle).
-- Les autres rôles ne changent pas. Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

-- ── 1. Adresse e-mail vérifiée ──────────────────────────────────────────────
CREATE OR REPLACE FUNCTION private.admin_email_verified(p_user uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SET search_path = public
AS $$
    SELECT EXISTS (SELECT 1 FROM public.users u
                    WHERE u.id = p_user AND u.email IS NOT NULL AND u.email_verified_at IS NOT NULL);
$$;
REVOKE ALL ON FUNCTION private.admin_email_verified(uuid) FROM PUBLIC, anon, authenticated, service_role;

-- ── 2. user_roles_set ───────────────────────────────────────────────────────
-- Recopie de 20261120000009_f3d_cv_role_admin.sql:15-127
CREATE OR REPLACE FUNCTION public.user_roles_set(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user uuid := public.try_uuid(p->>'user_id');
    v_actor uuid := public.try_uuid(p->>'actor_id');
    v_target text[];
    v_before text[];
    v_invalid text[];
    v_actor_super boolean;
    -- Migration 14
    v_staff boolean;
    v_shift jsonb;
    v_hint text;
    v_text text;
BEGIN
    IF v_user IS NULL OR v_actor IS NULL OR jsonb_typeof(p->'roles') IS DISTINCT FROM 'array' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Changement de rôles incomplet.');
    END IF;
    IF NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_actor AND u.status = 'ACTIF')
       OR NOT EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = v_actor AND r.role IN ('ADMIN', 'SUPERADMIN')) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'FORBIDDEN', 'message', 'Changement de rôles réservé à un administrateur actif.');
    END IF;
    v_actor_super := EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = v_actor AND r.role = 'SUPERADMIN');

    SELECT array_agg(DISTINCT x ORDER BY x) INTO v_target
      FROM (SELECT jsonb_array_elements_text(p->'roles') AS x UNION SELECT 'CLIENT') s;
    SELECT array_agg(x ORDER BY x) INTO v_invalid
      FROM unnest(v_target) AS x
     WHERE x NOT IN (SELECT unnest(enum_range(NULL::public.user_role))::text);
    IF v_invalid IS NOT NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_ROLE', 'roles', to_jsonb(v_invalid), 'message', 'Rôle inconnu.');
    END IF;

    PERFORM 1 FROM public.users WHERE id = v_user FOR UPDATE;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'USER_NOT_FOUND', 'message', 'Compte introuvable.');
    END IF;
    SELECT COALESCE(array_agg(role::text ORDER BY role::text), ARRAY[]::text[]) INTO v_before
      FROM public.user_roles WHERE user_id = v_user;
    IF NOT v_actor_super AND ('SUPERADMIN' = ANY (v_target) OR 'SUPERADMIN' = ANY (v_before)) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'SUPERADMIN_REQUIRED', 'message', 'Seul un superadmin peut attribuer ou retirer le rôle de superadmin.');
    END IF;
    IF NOT v_actor_super AND (('ADMIN' = ANY (v_target)) IS DISTINCT FROM ('ADMIN' = ANY (v_before))) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ADMIN_ROLE_SUPERADMIN_ONLY',
                                  'message', 'Seul un superadmin peut créer un administrateur ou changer ce rôle.');
    END IF;
    -- Finition 3d (point 3) : le rôle SUPERADMIN ne se donne et ne se retire que par admin_role_change (mot de passe,
    -- code, motif, dernier SUPERADMIN, alerte), qui lève le drapeau event_village.role_screen le temps de cet appel.
    IF ('SUPERADMIN' = ANY (v_target)) IS DISTINCT FROM ('SUPERADMIN' = ANY (v_before))
       AND COALESCE(current_setting('event_village.role_screen', true), '') <> 'on' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ROLE_SCREEN_REQUIRED',
                                  'message', 'Le rôle de Superadmin se donne et se retire depuis « Changer le rôle », sur la ligne du compte.');
    END IF;
    -- Finition 3d (contre-vérification, T4) : le rôle ADMIN est gardé de même. Il ne se donne et ne se retire que par
    -- admin_role_change, ou à la création du compte par admin_account_admin_role : mot de passe et code administrateur de
    -- moins de 10 minutes, revérifiés en base dans les deux cas.
    IF ('ADMIN' = ANY (v_target)) IS DISTINCT FROM ('ADMIN' = ANY (v_before))
       AND COALESCE(current_setting('event_village.role_screen', true), '') <> 'on' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ROLE_SCREEN_REQUIRED',
                                  'message', 'Le rôle d’administrateur se donne à la création du compte ou depuis « Changer le rôle », avec votre mot de passe et le code administrateur.');
    END IF;

    -- Migration 14 : un compte d'administration n'est jamais contrôleur. Avec ADMIN ou SUPERADMIN, CONTROLEUR est retiré.
    -- Une caisse ouverte refuse la promotion (rien ne change). Sinon, l'insertion du rôle déclenche, dans cette transaction,
    -- controller_staff_promotion_apply (affectations, invitations en attente, sessions, journal, avis aux organisatrices),
    -- avec l'auteur lu dans event_village.actor_id.
    v_staff := 'ADMIN' = ANY (v_target) OR 'SUPERADMIN' = ANY (v_target);
    IF v_staff THEN
        v_target := array_remove(v_target, 'CONTROLEUR');
        v_shift := public.controller_staff_open_shift(v_user);
        IF v_shift IS NOT NULL THEN
            RETURN jsonb_build_object('ok', false, 'code', 'CONTROLLER_HAS_OPEN_SHIFT', 'event_id', v_shift->'event_id',
                                      'event_title', v_shift->'title', 'message', v_shift->>'message');
        END IF;
    END IF;

    -- Lot « administrateurs par e-mail » (décision de Fallou du 08/12) : l'entrée dans l'administration (ADMIN ou SUPERADMIN
    -- sans rôle d'administration avant) et la nomination en SUPERADMIN exigent une adresse e-mail vérifiée (seul chemin de
    -- réinitialisation d'un compte d'administration) ; un retrait (SUPERADMIN → ADMIN, vers client) ne demande rien.
    IF ((('SUPERADMIN' = ANY (v_target)) AND NOT ('SUPERADMIN' = ANY (v_before)))
        OR (('ADMIN' = ANY (v_target)) AND NOT ('ADMIN' = ANY (v_before)) AND NOT ('SUPERADMIN' = ANY (v_before))))
       AND NOT private.admin_email_verified(v_user) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'EMAIL_NOT_VERIFIED',
                                  'message', 'Un compte d’administration exige une adresse e-mail vérifiée (la réinitialisation du mot de passe passe par elle) : le titulaire ajoute son adresse et la vérifie depuis son profil, puis vous recommencez.');
    END IF;

    PERFORM set_config('event_village.actor_id', v_actor::text, true);

    BEGIN
        DELETE FROM public.user_roles WHERE user_id = v_user AND NOT (role::text = ANY (v_target));
        INSERT INTO public.user_roles (user_id, role)
        SELECT v_user, x::public.user_role FROM unnest(v_target) AS x
        ON CONFLICT (user_id, role) DO NOTHING;
    EXCEPTION WHEN SQLSTATE 'EV409' THEN
        -- Migration 14 : caisse ouverte entre la vérification et l'écriture (promotion) : le texte de la promotion
        GET STACKED DIAGNOSTICS v_hint = PG_EXCEPTION_HINT, v_text = MESSAGE_TEXT;
        RETURN jsonb_build_object('ok', false, 'code', 'CONTROLLER_HAS_OPEN_SHIFT',
                                  'message', CASE WHEN v_hint = 'STAFF_PROMOTION_OPEN_SHIFT' THEN v_text
                                                  ELSE 'Ce contrôleur a une caisse ouverte : clôturez-la avant de lui retirer ce rôle.' END);
    END;

    -- Lot 9 bis (ex-10.0 c, B45, tâche 19) : journal ROLES_SET dans la transaction, avec l'acteur ; s'il ne s'écrit
    -- pas, l'erreur remonte et aucun rôle n'est changé.
    IF v_target IS DISTINCT FROM v_before THEN
        INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, new_value, metadata)
        VALUES (v_actor, CASE WHEN v_actor_super THEN 'SUPERADMIN' ELSE 'ADMIN' END, 'ROLES_SET', 'users', v_user,
                jsonb_build_object('roles', to_jsonb(v_before)), jsonb_build_object('roles', to_jsonb(v_target)),
                jsonb_build_object(
                    'added', COALESCE((SELECT jsonb_agg(x ORDER BY x) FROM unnest(v_target) x WHERE NOT (x = ANY (v_before))), '[]'::jsonb),
                    'removed', COALESCE((SELECT jsonb_agg(x ORDER BY x) FROM unnest(v_before) x WHERE NOT (x = ANY (v_target))), '[]'::jsonb)));
    END IF;

    RETURN jsonb_build_object('ok', true,
        'before', to_jsonb(v_before),
        'after', to_jsonb(v_target),
        'added', COALESCE((SELECT jsonb_agg(x ORDER BY x) FROM unnest(v_target) x WHERE NOT (x = ANY (v_before))), '[]'::jsonb),
        'removed', COALESCE((SELECT jsonb_agg(x ORDER BY x) FROM unnest(v_before) x WHERE NOT (x = ANY (v_target))), '[]'::jsonb));
END;
$$;
REVOKE ALL ON FUNCTION public.user_roles_set(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.user_roles_set(jsonb) TO service_role;

-- ── 3. admin_role_change ────────────────────────────────────────────────────
-- Recopie de 20261120000003_f3d_role.sql:178-321
CREATE OR REPLACE FUNCTION public.admin_role_change(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor      uuid := public.try_uuid(p->>'actor_id');
    v_user       uuid := public.try_uuid(p->>'user_id');
    v_role       text := upper(btrim(COALESCE(p->>'role', '')));
    v_reason     text := NULLIF(btrim(COALESCE(p->>'reason', '')), '');
    v_confirm    boolean := COALESCE(p->>'confirm_staff_promotion', '') = 'true';
    v_identity   text;
    v_status     text;
    v_before     text[];
    v_level      text;
    v_target     text[];
    v_others     integer;
    v_preview    jsonb;
    v_set        jsonb;
    v_sessions   integer := 0;
    v_user_name  text;
    v_actor_name text;
    v_sa         record;
BEGIN
    IF v_actor IS NULL OR v_user IS NULL OR v_role NOT IN ('CLIENT', 'ADMIN', 'SUPERADMIN') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Changement de rôle incomplet.');
    END IF;
    -- Verrou sur toutes les lignes SUPERADMIN : deux Superadmins qui se retirent l'un l'autre en même temps, le second
    -- attend le premier, puis n'est plus SUPERADMIN (refusé ci-dessous).
    PERFORM 1 FROM public.user_roles r WHERE r.role::text = 'SUPERADMIN' ORDER BY r.user_id FOR UPDATE;
    IF NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_actor AND u.status::text = 'ACTIF')
       OR NOT EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = v_actor AND r.role::text = 'SUPERADMIN') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'SUPERADMIN_ONLY', 'message', 'Seul un Superadmin change le rôle d’un compte.');
    END IF;
    v_identity := public.admin_identity_check(jsonb_build_object('user_id', v_actor, 'session_id', p->>'session_id', 'device_key', p->>'device_key'));
    IF v_identity IS NOT NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', v_identity,
            'message', CASE v_identity WHEN 'PASSWORD_CONFIRMATION_REQUIRED' THEN 'Par sécurité, saisissez votre mot de passe pour continuer.'
                                       ELSE 'Par sécurité, saisissez le code administrateur reçu par SMS pour continuer.' END);
    END IF;
    IF v_reason IS NULL OR char_length(v_reason) < 3 OR char_length(v_reason) > 500 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez le motif (3 à 500 caractères).');
    END IF;

    SELECT u.status::text INTO v_status FROM public.users u WHERE u.id = v_user FOR UPDATE;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'USER_NOT_FOUND', 'message', 'Compte introuvable.');
    END IF;
    SELECT COALESCE(array_agg(r.role::text ORDER BY r.role::text), ARRAY[]::text[]) INTO v_before
      FROM public.user_roles r WHERE r.user_id = v_user;
    v_level := CASE WHEN 'SUPERADMIN' = ANY (v_before) THEN 'SUPERADMIN' WHEN 'ADMIN' = ANY (v_before) THEN 'ADMIN' ELSE 'CLIENT' END;

    IF v_user = v_actor AND NOT (v_level = 'SUPERADMIN' AND v_role = 'ADMIN') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'SELF_ROLE_CHANGE',
                                  'message', 'Votre propre rôle ne se change pas ici, sauf pour quitter le rôle de Superadmin.');
    END IF;
    IF v_level = v_role THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NO_CHANGE', 'message', 'Ce compte a déjà ce rôle.');
    END IF;
    IF NOT ((v_level = 'CLIENT' AND v_role = 'ADMIN') OR (v_level = 'ADMIN' AND v_role IN ('CLIENT', 'SUPERADMIN'))
            OR (v_level = 'SUPERADMIN' AND v_role = 'ADMIN')) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'TRANSITION_NOT_ALLOWED',
                                  'message', 'Ce changement se fait en deux temps : passez d’abord par Administrateur.');
    END IF;
    IF v_level = 'CLIENT' AND 'PARTENAIRE' = ANY (v_before) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PARTNER_ACCOUNT',
                                  'message', 'Un compte d’organisatrice ne devient pas administrateur : créez un compte à part.');
    END IF;
    IF v_level = 'CLIENT' AND v_status <> 'ACTIF' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ACCOUNT_NOT_ACTIVE', 'message', 'Seul un compte actif devient administrateur.');
    END IF;
    IF v_level = 'SUPERADMIN' THEN
        SELECT count(*) INTO v_others
          FROM public.user_roles r JOIN public.users u ON u.id = r.user_id
         WHERE r.role::text = 'SUPERADMIN' AND r.user_id <> v_user AND u.status::text = 'ACTIF';
        IF v_others = 0 THEN
            RETURN jsonb_build_object('ok', false, 'code', 'LAST_SUPERADMIN',
                                      'message', 'C’est le dernier Superadmin actif : nommez d’abord un autre Superadmin.');
        END IF;
    END IF;
    -- Contrôleur qui devient administrateur : la confirmation de la finition 1 d'abord (nombre d'organisatrices)
    IF v_level = 'CLIENT' THEN
        v_preview := public.controller_staff_promotion_preview(jsonb_build_object('user_id', v_user));
        IF jsonb_typeof(v_preview->'open_shift') = 'object' THEN
            RETURN jsonb_build_object('ok', false, 'code', 'CONTROLLER_HAS_OPEN_SHIFT', 'message', v_preview->'open_shift'->>'message');
        END IF;
        IF COALESCE((v_preview->>'organizers')::integer, 0) > 0 AND NOT v_confirm THEN
            RETURN jsonb_build_object('ok', false, 'code', 'STAFF_PROMOTION_CONFIRMATION', 'requires_confirmation', true,
                                      'organizers', (v_preview->>'organizers')::integer);
        END IF;
    END IF;
    -- Lot « administrateurs par e-mail » : une promotion (client → administrateur, administrateur → super-administrateur)
    -- exige l'adresse e-mail vérifiée du compte, après les refus et la confirmation existants, avant toute écriture
    -- (refus redit par user_roles_set)
    IF ((v_level = 'CLIENT' AND v_role = 'ADMIN') OR v_role = 'SUPERADMIN') AND NOT private.admin_email_verified(v_user) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'EMAIL_NOT_VERIFIED',
                                  'message', 'Un compte d’administration exige une adresse e-mail vérifiée (la réinitialisation du mot de passe passe par elle) : le titulaire ajoute son adresse et la vérifie depuis son profil, puis vous recommencez.');
    END IF;

    v_target := CASE v_role
        WHEN 'CLIENT' THEN ARRAY(SELECT x FROM unnest(v_before) AS x WHERE x NOT IN ('ADMIN', 'SUPERADMIN'))
        WHEN 'ADMIN' THEN ARRAY(SELECT x FROM unnest(v_before) AS x WHERE x <> 'SUPERADMIN') || ARRAY['ADMIN']
        ELSE ARRAY(SELECT x FROM unnest(v_before) AS x WHERE x <> 'ADMIN') || ARRAY['SUPERADMIN'] END;
    PERFORM set_config('event_village.role_screen', 'on', true);
    v_set := public.user_roles_set(jsonb_build_object('user_id', v_user, 'actor_id', v_actor, 'roles', to_jsonb(v_target)));
    PERFORM set_config('event_village.role_screen', 'off', true);
    IF (v_set->>'ok') IS DISTINCT FROM 'true' THEN
        RETURN v_set;
    END IF;

    -- Retrait d'un rôle d'administration (vers client, ou SUPERADMIN → ADMIN) : droits effacés (un ADMIN repart sans aucun
    -- droit), sessions et appareils de confiance révoqués, codes de secours annulés
    IF v_role = 'CLIENT' OR v_level = 'SUPERADMIN' THEN
        DELETE FROM public.admin_permissions WHERE user_id = v_user;
        v_sessions := public.revoke_user_sessions(v_user);
        DELETE FROM public.admin_devices WHERE user_id = v_user;
        IF to_regclass('public.admin_backup_codes') IS NOT NULL THEN
            UPDATE public.admin_backup_codes SET revoked_at = clock_timestamp()
             WHERE user_id = v_user AND used_at IS NULL AND revoked_at IS NULL;
        END IF;
    END IF;

    SELECT NULLIF(btrim(concat_ws(' ', u.first_name, u.last_name)), '') INTO v_user_name FROM public.users u WHERE u.id = v_user;
    SELECT NULLIF(btrim(concat_ws(' ', u.first_name, u.last_name)), '') INTO v_actor_name FROM public.users u WHERE u.id = v_actor;
    -- Promotion en SUPERADMIN : alerte à chaque SUPERADMIN actif (l'auteur compris), sauf au compte promu
    IF v_role = 'SUPERADMIN' THEN
        FOR v_sa IN
            SELECT r.user_id FROM public.user_roles r JOIN public.users u ON u.id = r.user_id
             WHERE r.role::text = 'SUPERADMIN' AND u.status::text = 'ACTIF' AND r.user_id <> v_user
             ORDER BY r.user_id
        LOOP
            PERFORM public.notif_enqueue(jsonb_build_object(
                'type', 'SUPERADMIN_PROMOTED',
                'key', 'SUPERADMIN_PROMOTED:' || v_user::text || ':' || txid_current()::text || ':' || v_sa.user_id::text,
                'user_id', v_sa.user_id, 'actor_id', v_actor,
                'data', jsonb_build_object('user_name', COALESCE(v_user_name, 'Un compte'), 'actor_name', COALESCE(v_actor_name, 'un Superadmin'))));
        END LOOP;
    END IF;

    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, new_value, metadata)
    VALUES (v_actor, 'SUPERADMIN', 'ADMIN_ROLE_CHANGED', 'users', v_user,
            jsonb_build_object('role', v_level, 'roles', v_set->'before'),
            jsonb_build_object('role', v_role, 'roles', v_set->'after'),
            jsonb_build_object('reason', v_reason, 'sessions_revoked', v_sessions));

    RETURN jsonb_build_object('ok', true, 'role_before', v_level, 'role_after', v_role,
                              'before', v_set->'before', 'after', v_set->'after', 'sessions_revoked', v_sessions);
END;
$$;
REVOKE ALL ON FUNCTION public.admin_role_change(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_role_change(jsonb) TO service_role;

-- ── 4. account_recovery_open ────────────────────────────────────────────────
-- Recopie de 20261112000004_lot9quinquies_recuperation.sql:26-46
CREATE OR REPLACE FUNCTION public.account_recovery_open(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user    uuid := public.try_uuid(p->>'user_id');
    v_now     timestamptz := clock_timestamp();
    v_expires timestamptz := clock_timestamp() + interval '10 minutes';
BEGIN
    IF v_user IS NULL OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_user) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT');
    END IF;
    -- Lot « administrateurs par e-mail » : un compte ADMIN ou SUPERADMIN ne se réinitialise jamais par le seul code SMS
    -- (duplicata de carte SIM : le SMS et le code de l'appareil arrivent au même téléphone) ; seul le lien e-mail vaut
    IF EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = v_user AND r.role::text IN ('ADMIN', 'SUPERADMIN')) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ADMIN_EMAIL_ONLY');
    END IF;
    INSERT INTO public.account_recovery_grants (user_id, expires_at, issued_at)
    VALUES (v_user, v_expires, v_now)
    ON CONFLICT (user_id) DO UPDATE SET expires_at = EXCLUDED.expires_at, issued_at = EXCLUDED.issued_at;
    RETURN jsonb_build_object('ok', true, 'expires_at', v_expires);
END;
$$;
REVOKE ALL ON FUNCTION public.account_recovery_open(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.account_recovery_open(jsonb) TO service_role;

-- Autorisations de récupération par SMS déjà ouvertes pour un compte d'administration : retirées (10 minutes au plus)
DELETE FROM public.account_recovery_grants g
 USING public.user_roles r
 WHERE r.user_id = g.user_id AND r.role::text IN ('ADMIN', 'SUPERADMIN');

-- ── 5. Comptes d'administration sans adresse vérifiée (nombre seulement) ────
DO $$
DECLARE
    v_count integer;
BEGIN
    SELECT count(DISTINCT r.user_id) INTO v_count
      FROM public.user_roles r JOIN public.users u ON u.id = r.user_id
     WHERE r.role::text IN ('ADMIN', 'SUPERADMIN') AND u.status::text <> 'SUPPRIME'
       AND NOT private.admin_email_verified(r.user_id);
    RAISE NOTICE 'Comptes d''administration sans adresse e-mail vérifiée : % (liste dans Administration, Utilisateurs)', v_count;
END;
$$;

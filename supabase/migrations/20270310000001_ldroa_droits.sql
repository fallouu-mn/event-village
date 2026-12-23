-- Lot « Droits admin — A » (docs/audit/droits-admin-partenaires.md, décisions de Fallou du 22/12/2026) — 1/4 : droits,
-- rôles et journal.
--   C4 : les rôles Partenaire et Contrôleur ne se donnent ni ne se retirent depuis l'écran des comptes ;
--   M4 : deux droits trompeurs retirés (lignes existantes gardées dans le journal) ;
--   M5 : toutes les lectures de droits passent par admin_can (jamais l'ancienne colonne users.role) ;
--   M8 : le journal automatique enregistre l'auteur réel d'une écriture faite par le serveur.
-- Rejouable. Aucune table créée, aucune ligne d'argent touchée.

-- ── Aides internes ──────────────────────────────────────────────────────────────────────────────────────────────────
-- Superadministrateur au compte actif (user_roles, jamais users.role).
CREATE OR REPLACE FUNCTION private.admin_is_super(p_actor uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT p_actor IS NOT NULL
       AND EXISTS (SELECT 1 FROM public.users u WHERE u.id = p_actor AND u.status::text = 'ACTIF')
       AND EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = p_actor AND r.role::text = 'SUPERADMIN')
$$;
REVOKE ALL ON FUNCTION private.admin_is_super(uuid) FROM PUBLIC, anon, authenticated;

-- Mot de passe saisi dans cette session depuis moins de 10 minutes (même règle que cashout_admin_not_sent, D9).
CREATE OR REPLACE FUNCTION private.admin_password_fresh(p_actor uuid, p_session uuid)
RETURNS boolean
LANGUAGE sql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT p_actor IS NOT NULL AND p_session IS NOT NULL AND EXISTS (
        SELECT 1 FROM public.password_confirmations pc
         WHERE pc.session_id = p_session AND pc.user_id = p_actor
           AND pc.confirmed_at > clock_timestamp() - interval '10 minutes')
$$;
REVOKE ALL ON FUNCTION private.admin_password_fresh(uuid, uuid) FROM PUBLIC, anon, authenticated;

-- ── M5 : une seule lecture des droits ───────────────────────────────────────────────────────────────────────────────
-- Recopie de la dernière définition (0007_superadmin_complete.sql).
CREATE OR REPLACE FUNCTION public.has_admin_permission(p_user_id UUID, p_permission TEXT)
RETURNS BOOLEAN AS $$
BEGIN
    -- Droits admin A (M5) : même réponse que admin_can (user_roles et admin_permissions), plus jamais users.role
    RETURN COALESCE(public.admin_can(p_user_id, p_permission), FALSE);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, extensions;

-- Recopie de la dernière définition (20270212000002_l13f1_campagnes_fonctions.sql).
CREATE OR REPLACE FUNCTION private.campaign_is_manager(p_user uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SET search_path = public
AS $$
    SELECT p_user IS NOT NULL
       AND EXISTS (SELECT 1 FROM public.users u WHERE u.id = p_user AND u.status::text = 'ACTIF')
       AND COALESCE(public.admin_can(p_user, 'communications.manage'), FALSE);
$$;

-- Recopie de la dernière définition (20261103000002_lot6_outbox.sql).
CREATE OR REPLACE FUNCTION public.notif_admin_recipients(p_permission text)
RETURNS SETOF uuid
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT u.id
      FROM public.users u
     WHERE u.status::text = 'ACTIF'
       AND (
            EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = u.id AND r.role::text = 'SUPERADMIN')
         OR (
            EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = u.id AND r.role::text = 'ADMIN')
            AND (p_permission IS NULL
                 OR public.admin_can(u.id, p_permission))
         )
       )
     ORDER BY u.id
$$;

-- ── M4 : deux droits retirés de la grille ───────────────────────────────────────────────────────────────────────────
-- « Contrôler les entrées et tenir une caisse » ne donne plus rien (l'administration ne scanne ni ne vend) ;
-- « Suspendre les partenaires » ne suffisait pas (superadministrateur seul). Les lignes sont recopiées au journal.
INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, metadata)
SELECT NULL, 'SYSTEM', 'PERMISSIONS_RETIRED', 'admin_permissions', ap.user_id,
       jsonb_build_object('permissions', jsonb_agg(ap.permission ORDER BY ap.permission)),
       jsonb_build_object('reason', 'Lot Droits admin A : droits sans effet retirés de la grille')
  FROM public.admin_permissions ap
 WHERE ap.permission IN ('access.operate', 'partners.suspend')
 GROUP BY ap.user_id;
DELETE FROM public.admin_permissions WHERE permission IN ('access.operate', 'partners.suspend');

-- ── C4 : rôles Partenaire et Contrôleur ─────────────────────────────────────────────────────────────────────────────
-- Recopie de la dernière définition (20270220000001_l13g1_roles.sql).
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

    -- Droits admin A (C4) : le rôle Partenaire suit la fiche du partenaire, le rôle Contrôleur suit l'invitation du
    -- partenaire. L'écran des comptes ne les donne ni ne les retire ; seule la promotion d'un compte en administrateur
    -- (admin_role_change, drapeau event_village.role_screen) les retire, plus bas.
    IF ('PARTENAIRE' = ANY (v_target)) IS DISTINCT FROM ('PARTENAIRE' = ANY (v_before))
       AND COALESCE(current_setting('event_village.role_screen', true), '') <> 'on' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PARTNER_ROLE_FOLLOWS_SHEET',
                                  'message', 'Le rôle Partenaire suit la fiche du partenaire : il ne se donne ni ne se retire ici.');
    END IF;
    IF ('CONTROLEUR' = ANY (v_target)) IS DISTINCT FROM ('CONTROLEUR' = ANY (v_before))
       AND COALESCE(current_setting('event_village.role_screen', true), '') <> 'on' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'CONTROLLER_ROLE_FOLLOWS_INVITATION',
                                  'message', 'Le rôle Contrôleur suit l’invitation du partenaire : il ne se donne ni ne se retire ici.');
    END IF;

    -- Migration 14 : un compte d'administration n'est jamais contrôleur. Avec ADMIN ou SUPERADMIN, CONTROLEUR est retiré.
    -- Une caisse ouverte refuse la promotion (rien ne change). Sinon, l'insertion du rôle déclenche, dans cette transaction,
    -- controller_staff_promotion_apply (affectations, invitations en attente, sessions, journal, avis aux organisatrices),
    -- avec l'auteur lu dans event_village.actor_id.
    v_staff := 'ADMIN' = ANY (v_target) OR 'SUPERADMIN' = ANY (v_target);
    IF v_staff THEN
        v_target := array_remove(array_remove(v_target, 'CONTROLEUR'), 'PARTENAIRE');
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

-- ── M8 : auteur réel dans le journal automatique ────────────────────────────────────────────────────────────────────
-- Le serveur écrit avec la clé de service : auth.uid() est vide. L'auteur est alors celui que la fonction SQL a nommé
-- (event_village.actor_id), sinon celui que le serveur annonce dans l'en-tête x-ev-actor. L'en-tête n'est cru que pour le
-- rôle service_role : un compte qui appelle la REST lui-même ne peut pas se faire passer pour un autre.
CREATE OR REPLACE FUNCTION private.audit_actor()
RETURNS uuid
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor   uuid := public.try_uuid(NULLIF(current_setting('event_village.actor_id', true), ''));
    v_headers text := current_setting('request.headers', true);
BEGIN
    IF v_actor IS NULL AND COALESCE(current_setting('role', true), '') = 'service_role' AND COALESCE(v_headers, '') <> '' THEN
        v_actor := public.try_uuid(v_headers::jsonb ->> 'x-ev-actor');
    END IF;
    IF v_actor IS NULL OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_actor) THEN
        RETURN NULL;
    END IF;
    RETURN v_actor;
EXCEPTION WHEN invalid_text_representation THEN
    RETURN NULL;   -- en-têtes illisibles : auteur inconnu, l'écriture suivie n'est jamais bloquée
END;
$$;
REVOKE ALL ON FUNCTION private.audit_actor() FROM PUBLIC, anon, authenticated;

-- Recopie de la dernière définition (20260906000004_user_roles_multi_role.sql).
CREATE OR REPLACE FUNCTION public.audit_log_changes()
RETURNS TRIGGER AS $$
DECLARE
    v_user_id UUID := auth.uid();
    v_user_role TEXT := 'SYSTEM';
    v_old_data JSONB := NULL;
    v_new_data JSONB := NULL;
    v_object_id UUID;
BEGIN
    -- Droits admin A (M8) : écriture faite par le serveur, auteur réel
    IF v_user_id IS NULL THEN
        v_user_id := private.audit_actor();
    END IF;
    IF v_user_id IS NOT NULL THEN
        -- Lire le rôle prioritaire depuis user_roles au lieu de users.role
        SELECT CASE
            WHEN EXISTS (SELECT 1 FROM user_roles WHERE user_id = v_user_id AND role = 'SUPERADMIN') THEN 'SUPERADMIN'
            WHEN EXISTS (SELECT 1 FROM user_roles WHERE user_id = v_user_id AND role = 'ADMIN')      THEN 'ADMIN'
            WHEN EXISTS (SELECT 1 FROM user_roles WHERE user_id = v_user_id AND role = 'PARTENAIRE') THEN 'PARTENAIRE'
            WHEN EXISTS (SELECT 1 FROM user_roles WHERE user_id = v_user_id AND role = 'CONTROLEUR') THEN 'CONTROLEUR'
            ELSE 'CLIENT'
        END INTO v_user_role;
    END IF;

    IF (TG_OP = 'DELETE') THEN
        v_old_data := to_jsonb(OLD);
        v_object_id := OLD.id;
    ELSIF (TG_OP = 'UPDATE') THEN
        v_old_data := to_jsonb(OLD);
        v_new_data := to_jsonb(NEW);
        v_object_id := NEW.id;
    ELSIF (TG_OP = 'INSERT') THEN
        v_new_data := to_jsonb(NEW);
        v_object_id := NEW.id;
    END IF;

    INSERT INTO audit_logs (
        user_id,
        user_role,
        action,
        object_type,
        object_id,
        old_value,
        new_value
    ) VALUES (
        v_user_id,
        v_user_role,
        TG_OP,
        TG_TABLE_NAME,
        v_object_id,
        v_old_data,
        v_new_data
    );

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, auth, extensions;

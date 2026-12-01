-- ============================================================================
-- EVENT VILLAGE — LOT « LÉGAL A » (5/6) : SIGNALER UN CONTENU (écart G28 de docs/legal/a-verifier.md)
-- ============================================================================
-- Loi n° 2008-08, art. 3-5 : dispositif de signalement « facilement accessible et visible ». Consigne, point 8 :
-- lien « Signaler » sur les fiches d'événement, de salle, d'établissement et de plat → formulaire court (motif en
-- puces, texte) → file pour l'administration (cloche et notification aux administrateurs qui modèrent) ; accusé de
-- réception à la personne ; quota (posé par la route, quota_reserve).
-- Administrateurs qui modèrent, selon la fiche : événement → events.write ; salle et établissement → halls.validate ;
-- plat → partners.validate (mêmes droits que la validation de ces fiches) ; le super-administrateur toujours.
-- Écrit par le rôle de service seulement (routes serveur, après la session). Aucune écriture d'argent.
-- Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

INSERT INTO public.notification_types (type, family, topic, channels, audience, suspended_policy, sync_only, admin_permission, night_policy) VALUES
    ('ADMIN_CONTENT_REPORTED', 'ESSENTIAL', NULL, ARRAY['IN_APP','PUSH','EMAIL'], 'ADMIN', 'BLOCK', FALSE, 'events.write', 'DEFER'),
    ('CONTENT_REPORT_RECEIVED', 'ESSENTIAL', NULL, ARRAY['IN_APP','EMAIL'], 'CLIENT', 'ALLOW', FALSE, NULL, 'SEND')
ON CONFLICT (type) DO UPDATE SET
    family = EXCLUDED.family, topic = EXCLUDED.topic, channels = EXCLUDED.channels, audience = EXCLUDED.audience,
    suspended_policy = EXCLUDED.suspended_policy, sync_only = EXCLUDED.sync_only, admin_permission = EXCLUDED.admin_permission,
    night_policy = EXCLUDED.night_policy;

CREATE TABLE IF NOT EXISTS public.content_reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reporter_id UUID NOT NULL REFERENCES public.users(id) ON DELETE RESTRICT,
    target_type TEXT NOT NULL CHECK (target_type IN ('EVENT', 'HALL', 'VENUE', 'PRODUCT')),
    target_id UUID NOT NULL,
    reason TEXT NOT NULL CHECK (reason IN ('ILLEGAL', 'HATE', 'FRAUD', 'MISLEADING', 'SHOCKING', 'RIGHTS', 'OTHER')),
    details TEXT CHECK (details IS NULL OR char_length(details) <= 1000),
    status TEXT NOT NULL DEFAULT 'NOUVEAU' CHECK (status IN ('NOUVEAU', 'TRAITE', 'REJETE')),
    handled_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
    handled_at TIMESTAMPTZ,
    handled_note TEXT CHECK (handled_note IS NULL OR char_length(handled_note) <= 500),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT content_reports_handled CHECK ((status = 'NOUVEAU') = (handled_at IS NULL))
);
CREATE INDEX IF NOT EXISTS content_reports_queue_idx ON public.content_reports (status, created_at DESC);
CREATE INDEX IF NOT EXISTS content_reports_target_idx ON public.content_reports (target_type, target_id);
CREATE UNIQUE INDEX IF NOT EXISTS content_reports_open_once ON public.content_reports (reporter_id, target_type, target_id)
    WHERE status = 'NOUVEAU';

ALTER TABLE public.content_reports ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.content_reports FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.content_reports TO service_role;

-- Droit de modération d'une sorte de fiche
CREATE OR REPLACE FUNCTION public.content_report_permission(p_target_type text)
RETURNS text
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
    SELECT CASE p_target_type WHEN 'EVENT' THEN 'events.write' WHEN 'HALL' THEN 'halls.validate'
                              WHEN 'VENUE' THEN 'halls.validate' WHEN 'PRODUCT' THEN 'partners.validate' END;
$$;
REVOKE ALL ON FUNCTION public.content_report_permission(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.content_report_permission(text) TO service_role;

-- L'administrateur peut-il modérer cette sorte de fiche ?
CREATE OR REPLACE FUNCTION public.content_report_can_handle(p_actor uuid, p_target_type text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT EXISTS (SELECT 1 FROM public.users u WHERE u.id = p_actor AND u.status::text = 'ACTIF')
       AND (EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = p_actor AND r.role::text = 'SUPERADMIN')
            OR public.has_admin_permission(p_actor, public.content_report_permission(p_target_type)));
$$;
REVOKE ALL ON FUNCTION public.content_report_can_handle(uuid, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.content_report_can_handle(uuid, text) TO service_role;

-- Nom de la fiche signalée (NULL si elle n'existe pas). Jamais le nom légal d'un partenaire.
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
    END IF;
    RETURN v;
END;
$$;
REVOKE ALL ON FUNCTION public.content_report_target_title(text, uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.content_report_target_title(text, uuid) TO service_role;

-- Dépôt d'un signalement. p : reporter_id, target_type, target_id, reason, details. Un même compte n'a qu'un signalement
-- ouvert par fiche (le second renvoie le premier, sans nouvel avis). Avis : alerte aux administrateurs qui modèrent cette
-- sorte de fiche ; accusé de réception au compte.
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
    IF v_type NOT IN ('EVENT', 'HALL', 'VENUE', 'PRODUCT') OR v_target IS NULL THEN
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

-- Suite donnée par un administrateur qui modère cette sorte de fiche : TRAITE (contenu retiré ou corrigé) ou REJETE
CREATE OR REPLACE FUNCTION public.content_report_handle(p_actor uuid, p_report uuid, p_status text, p_note text)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    r record;
    v_note text := NULLIF(left(btrim(regexp_replace(COALESCE(p_note, ''), '[[:cntrl:]]', ' ', 'g')), 500), '');
BEGIN
    SELECT * INTO r FROM public.content_reports WHERE id = p_report FOR UPDATE;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REPORT_NOT_FOUND', 'message', 'Signalement introuvable.');
    END IF;
    IF NOT public.content_report_can_handle(p_actor, r.target_type) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'FORBIDDEN', 'message', 'Vous n’avez pas le droit de traiter ce signalement.');
    END IF;
    IF upper(COALESCE(p_status, '')) NOT IN ('TRAITE', 'REJETE') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_STATUS', 'message', 'Choisissez « Traité » ou « Rejeté ».');
    END IF;
    IF r.status <> 'NOUVEAU' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ALREADY_HANDLED', 'message', 'Ce signalement a déjà été traité.');
    END IF;
    IF v_note IS NULL OR char_length(v_note) < 5 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOTE_REQUIRED', 'message', 'Indiquez en quelques mots la suite donnée.');
    END IF;
    UPDATE public.content_reports
       SET status = upper(p_status), handled_by = p_actor, handled_at = now(), handled_note = v_note
     WHERE id = p_report;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, new_value)
    VALUES (p_actor, 'ADMIN', 'CONTENT_REPORT_HANDLED', 'content_reports', p_report,
            jsonb_build_object('status', upper(p_status), 'target_type', r.target_type, 'target_id', r.target_id));
    RETURN jsonb_build_object('ok', true, 'id', p_report, 'status', upper(p_status));
END;
$$;
REVOKE ALL ON FUNCTION public.content_report_handle(uuid, uuid, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.content_report_handle(uuid, uuid, text, text) TO service_role;

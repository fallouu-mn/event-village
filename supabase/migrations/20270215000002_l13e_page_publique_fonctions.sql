-- ============================================================================
-- EVENT VILLAGE — LOT 13e, migration 2/3 : page publique du prestataire (fonctions)
-- ============================================================================
-- Toutes les fonctions sont SECURITY DEFINER, au rôle de service seul (les routes lisent le compte connecté) ; aucune
-- ne lit ni n'écrit une table d'argent, sauf partner_media_plan qui LIT l'offre en cours (partner_subscriptions).
--  - nom court : forme ^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$ ; jamais « Event Village » sous aucune variante (même règle
--    que les émetteurs de 13f-1, private.campaign_sender_reserved) ni un mot de l'application ; unique parmi les noms
--    actuels ET les anciens noms des autres fiches (un ancien lien ne mène jamais chez quelqu'un d'autre) ; l'ancien nom
--    est gardé et redirige. Les mots refusés par la modération sont contrôlés par la route (lib/campaigns/moderation.ts) ;
--  - nom court donné à l'inscription (déclencheur) et aux fiches existantes (rattrapage une fois, ici) ;
--  - photos et vidéos : nombre limité par l'offre en cours (partner_media_limits), STARTER sans abonnement en cours ;
--    au-delà, refus LIMIT_REACHED avec l'offre supérieure ; la page publique n'affiche jamais plus que la limite ;
--  - page publique : fiche VALIDE seulement (sinon NOT_FOUND), jamais le numéro ni l'adresse de l'inscription ;
--  - avis : billet du compte, scanné (UTILISE), événement fini depuis moins de 90 jours, fiche VALIDE, pas sa propre
--    fiche, un avis par personne et par événement ; masqué par le super-administrateur ou un administrateur qui valide
--    les partenaires.
-- Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

-- ── Outils du nom court ─────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION private.partner_slug_from_name(p_name text)
RETURNS text
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
    SELECT btrim(left(btrim(regexp_replace(
               lower(translate(COALESCE(p_name, ''), 'ÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÑÒÓÔÕÖØÙÚÛÜÝŸŒàáâãäåæçèéêëìíîïñòóôõöøùúûüýÿœ', 'AAAAAAACEEEEIIIINOOOOOOUUUUYYOaaaaaaaceeeeiiiinoooooouuuuyyo')),
               '[^a-z0-9]+', '-', 'g'), '-'), 34), '-');
$$;
REVOKE ALL ON FUNCTION private.partner_slug_from_name(text) FROM PUBLIC, anon, authenticated, service_role;

-- Nom réservé : « Event Village » sous toute variante (13f-1) ou mot de l'application
CREATE OR REPLACE FUNCTION private.partner_slug_reserved(p_slug text)
RETURNS boolean
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
    SELECT private.campaign_sender_reserved(p_slug)
        -- pluriels et mots séparés (« les-events-villages »)
        OR regexp_replace(lower(COALESCE(p_slug, '')), '[^a-z0-9]', '', 'g') ~ 'events?villages?'
        OR replace(COALESCE(p_slug, ''), '-', '') IN ('admin', 'administration', 'api', 'p', 'pro', 'partner', 'partenaire',
            'partenaires', 'prestataire', 'prestataires', 'support', 'aide', 'contact', 'explore', 'explorer', 'offres',
            'connexion', 'inscription', 'compte', 'evenement', 'evenements', 'events', 'billets', 'tickets', 'avis',
            'superadmin', 'moderateur', 'officiel', 'null', 'undefined');
$$;
REVOKE ALL ON FUNCTION private.partner_slug_reserved(text) FROM PUBLIC, anon, authenticated, service_role;

-- Nom pris par une AUTRE fiche (nom actuel ou ancien nom)
CREATE OR REPLACE FUNCTION private.partner_slug_taken(p_slug text, p_partner uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SET search_path = public
AS $$
    SELECT EXISTS (SELECT 1 FROM public.partners pa WHERE pa.slug = p_slug AND pa.id IS DISTINCT FROM p_partner)
        OR EXISTS (SELECT 1 FROM public.partner_slug_history h WHERE h.slug = p_slug AND h.partner_id IS DISTINCT FROM p_partner);
$$;
REVOKE ALL ON FUNCTION private.partner_slug_taken(text, uuid) FROM PUBLIC, anon, authenticated, service_role;

-- Nom court libre tiré du nom de la fiche (« prestataire » si le nom est trop court ou réservé), suffixe sinon
CREATE OR REPLACE FUNCTION private.partner_slug_generate(p_name text, p_partner uuid)
RETURNS text
LANGUAGE plpgsql
VOLATILE
SET search_path = public
AS $$
DECLARE
    v_base text := private.partner_slug_from_name(p_name);
    v_try  text;
    v_n    integer := 1;
BEGIN
    IF v_base IS NULL OR char_length(v_base) < 3 OR private.partner_slug_reserved(v_base) THEN
        v_base := 'prestataire';
    END IF;
    v_try := v_base;
    WHILE private.partner_slug_taken(v_try, p_partner) LOOP
        v_n := v_n + 1;
        v_try := v_base || '-' || v_n::text;
    END LOOP;
    RETURN v_try;
END;
$$;
REVOKE ALL ON FUNCTION private.partner_slug_generate(text, uuid) FROM PUBLIC, anon, authenticated, service_role;

-- Inscription : nom court donné à toute fiche nouvelle qui n'en a pas (verrou : deux inscriptions du même nom en même
-- temps ne prennent jamais le même nom ; la seconde attend la fin de la première)
CREATE OR REPLACE FUNCTION private.partners_slug_default()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    IF NEW.slug IS NULL THEN
        PERFORM pg_advisory_xact_lock(hashtextextended('l13e-partner-slug', 0));
        NEW.slug := private.partner_slug_generate(COALESCE(NULLIF(btrim(NEW.commercial_name), ''), NEW.company_name), NEW.id);
    END IF;
    RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION private.partners_slug_default() FROM PUBLIC, anon, authenticated, service_role;
DROP TRIGGER IF EXISTS trg_partners_slug_default_l13e ON public.partners;
CREATE TRIGGER trg_partners_slug_default_l13e
    BEFORE INSERT ON public.partners
    FOR EACH ROW EXECUTE FUNCTION private.partners_slug_default();

-- Rattrapage des fiches existantes, une fois (rejeu : plus aucune fiche sans nom, rien n'est changé)
CREATE OR REPLACE FUNCTION private.partner_slug_backfill()
RETURNS integer
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    r record;
    v_count integer := 0;
BEGIN
    PERFORM pg_advisory_xact_lock(hashtextextended('l13e-partner-slug', 0));
    FOR r IN SELECT pa.id, COALESCE(NULLIF(btrim(pa.commercial_name), ''), pa.company_name) AS name
               FROM public.partners pa WHERE pa.slug IS NULL ORDER BY pa.created_at, pa.id LOOP
        UPDATE public.partners SET slug = private.partner_slug_generate(r.name, r.id) WHERE id = r.id;
        v_count := v_count + 1;
    END LOOP;
    RETURN v_count;
END;
$$;
REVOKE ALL ON FUNCTION private.partner_slug_backfill() FROM PUBLIC, anon, authenticated, service_role;
SELECT private.partner_slug_backfill();

-- Fiche d'un compte (même règle que le reste de l'application : la plus ancienne)
CREATE OR REPLACE FUNCTION private.partner_of_user(p_user uuid)
RETURNS uuid
LANGUAGE sql
STABLE
SET search_path = public
AS $$
    SELECT pa.id FROM public.partners pa WHERE pa.user_id = p_user ORDER BY pa.created_at, pa.id LIMIT 1;
$$;
REVOKE ALL ON FUNCTION private.partner_of_user(uuid) FROM PUBLIC, anon, authenticated, service_role;

-- ── Nom court choisi par le partenaire ───────────────────────────────────────
CREATE OR REPLACE FUNCTION public.partner_slug_set(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user    uuid := public.try_uuid(p->>'user_id');
    v_slug    text := lower(btrim(COALESCE(p->>'slug', '')));
    v_partner uuid;
    v_old     text;
BEGIN
    v_partner := private.partner_of_user(v_user);
    IF v_user IS NULL OR v_partner IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_PARTNER', 'message', 'Aucune fiche professionnelle pour ce compte.');
    END IF;
    IF v_slug !~ '^[a-z0-9]([a-z0-9-]{1,38})[a-z0-9]$' OR v_slug ~ '--' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_SLUG',
                                  'message', 'De 3 à 40 caractères : lettres sans accent, chiffres et tirets, sans tiret au début ni à la fin.');
    END IF;
    IF private.partner_slug_reserved(v_slug) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'SLUG_RESERVED', 'message', 'Ce nom est réservé : choisissez-en un autre.');
    END IF;
    PERFORM pg_advisory_xact_lock(hashtextextended('l13e-partner-slug', 0));
    SELECT slug INTO v_old FROM public.partners WHERE id = v_partner FOR UPDATE;
    IF v_old = v_slug THEN
        RETURN jsonb_build_object('ok', true, 'slug', v_slug, 'changed', false);
    END IF;
    IF private.partner_slug_taken(v_slug, v_partner) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'SLUG_TAKEN', 'message', 'Ce nom est déjà pris : essayez une variante.');
    END IF;
    IF v_old IS NOT NULL THEN
        INSERT INTO public.partner_slug_history (slug, partner_id) VALUES (v_old, v_partner)
        ON CONFLICT (slug) DO UPDATE SET replaced_at = now() WHERE public.partner_slug_history.partner_id = EXCLUDED.partner_id;
    END IF;
    -- Reprise d'un de ses propres anciens noms : il redevient le nom actuel
    DELETE FROM public.partner_slug_history WHERE slug = v_slug AND partner_id = v_partner;
    UPDATE public.partners SET slug = v_slug WHERE id = v_partner;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, new_value)
    VALUES (v_user, 'PARTENAIRE', 'PARTNER_SLUG_CHANGED', 'partners', v_partner,
            jsonb_build_object('slug', v_old), jsonb_build_object('slug', v_slug));
    RETURN jsonb_build_object('ok', true, 'slug', v_slug, 'previous', v_old, 'changed', true);
END;
$$;

-- ── Informations publiques (contact professionnel facultatif, quartier, horaires) : seules les clés reçues changent ──
CREATE OR REPLACE FUNCTION public.partner_public_info_set(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user    uuid := public.try_uuid(p->>'user_id');
    v_partner uuid := private.partner_of_user(public.try_uuid(p->>'user_id'));
BEGIN
    IF v_user IS NULL OR v_partner IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_PARTNER', 'message', 'Aucune fiche professionnelle pour ce compte.');
    END IF;
    UPDATE public.partners
       SET neighborhood = CASE WHEN p ? 'neighborhood' THEN NULLIF(btrim(COALESCE(p->>'neighborhood', '')), '') ELSE neighborhood END,
           public_phone = CASE WHEN p ? 'public_phone' THEN NULLIF(btrim(COALESCE(p->>'public_phone', '')), '') ELSE public_phone END,
           public_email = CASE WHEN p ? 'public_email' THEN NULLIF(lower(btrim(COALESCE(p->>'public_email', ''))), '') ELSE public_email END,
           public_hours = CASE WHEN p ? 'public_hours' THEN NULLIF(btrim(COALESCE(p->>'public_hours', '')), '') ELSE public_hours END
     WHERE id = v_partner;
    RETURN jsonb_build_object('ok', true);
END;
$$;

-- ── Photos et vidéos ────────────────────────────────────────────────────────
-- Offre en cours de la fiche (période payée ou offerte en cours), STARTER sinon (abonnement facultatif, essai, expiré)
CREATE OR REPLACE FUNCTION private.partner_media_plan(p_partner uuid)
RETURNS text
LANGUAGE sql
STABLE
SET search_path = public
AS $$
    SELECT COALESCE((SELECT s.plan_code FROM public.partner_subscriptions s
                      WHERE s.partner_id = p_partner AND s.starts_at <= now() AND COALESCE(s.replaced_at, s.ends_at) > now()
                        AND s.plan_code IN ('STARTER', 'BUSINESS', 'PREMIUM')
                      ORDER BY s.starts_at DESC LIMIT 1), 'STARTER');
$$;
REVOKE ALL ON FUNCTION private.partner_media_plan(uuid) FROM PUBLIC, anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION public.partner_media_quota(p_partner uuid)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_code text := private.partner_media_plan(p_partner);
    v_lim  record;
    v_next record;
BEGIN
    SELECT l.max_photos, l.max_videos, sp.name INTO v_lim
      FROM public.partner_media_limits l LEFT JOIN public.subscription_plans sp ON sp.code = l.plan_code
     WHERE l.plan_code = v_code;
    -- Offre supérieure : la première, dans l'ordre des offres, qui permet plus de photos ou de vidéos
    SELECT l.plan_code, l.max_photos, l.max_videos, sp.name INTO v_next
      FROM public.partner_media_limits l LEFT JOIN public.subscription_plans sp ON sp.code = l.plan_code
     WHERE (l.max_photos > COALESCE(v_lim.max_photos, 0) OR l.max_videos > COALESCE(v_lim.max_videos, 0))
       AND COALESCE(sp.is_active, true)
     ORDER BY COALESCE(sp.display_order, 100), l.max_photos, l.max_videos LIMIT 1;
    RETURN jsonb_build_object(
        'plan_code', v_code,
        'plan_name', COALESCE(v_lim.name, initcap(lower(v_code))),
        'max_photos', COALESCE(v_lim.max_photos, 0),
        'max_videos', COALESCE(v_lim.max_videos, 0),
        'photos', (SELECT count(*) FROM public.partner_media m WHERE m.partner_id = p_partner AND m.kind = 'PHOTO'),
        'videos', (SELECT count(*) FROM public.partner_media m WHERE m.partner_id = p_partner AND m.kind = 'VIDEO'),
        'next_plan', CASE WHEN v_next.plan_code IS NULL THEN NULL ELSE jsonb_build_object(
            'code', v_next.plan_code, 'name', COALESCE(v_next.name, initcap(lower(v_next.plan_code))),
            'max_photos', v_next.max_photos, 'max_videos', v_next.max_videos) END);
END;
$$;

CREATE OR REPLACE FUNCTION public.partner_media_add(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user    uuid := public.try_uuid(p->>'user_id');
    v_kind    text := upper(COALESCE(p->>'kind', ''));
    v_partner uuid;
    v_status  text;
    v_quota   jsonb;
    v_count   integer;
    v_limit   integer;
    v_id      uuid;
BEGIN
    v_partner := private.partner_of_user(v_user);
    IF v_user IS NULL OR v_partner IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_PARTNER', 'message', 'Aucune fiche professionnelle pour ce compte.');
    END IF;
    IF v_kind NOT IN ('PHOTO', 'VIDEO') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Photo ou vidéo attendue.');
    END IF;
    -- Verrou de la fiche : deux ajouts simultanés ne dépassent jamais la limite
    SELECT status::text INTO v_status FROM public.partners WHERE id = v_partner FOR UPDATE;
    IF v_status IN ('SUSPENDU', 'REJETE') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PARTNER_NOT_ALLOWED', 'message', 'Votre page ne peut pas être modifiée pour le moment.');
    END IF;
    v_quota := public.partner_media_quota(v_partner);
    v_count := CASE WHEN v_kind = 'PHOTO' THEN (v_quota->>'photos')::integer ELSE (v_quota->>'videos')::integer END;
    v_limit := CASE WHEN v_kind = 'PHOTO' THEN (v_quota->>'max_photos')::integer ELSE (v_quota->>'max_videos')::integer END;
    IF v_count >= v_limit THEN
        RETURN jsonb_build_object('ok', false, 'code', 'LIMIT_REACHED', 'kind', v_kind, 'limit', v_limit,
                                  'plan_name', v_quota->>'plan_name', 'next_plan', v_quota->'next_plan',
                                  'message', 'Limite de votre offre atteinte.');
    END IF;
    BEGIN
        INSERT INTO public.partner_media (partner_id, kind, image_url, video_provider, video_url, video_ref, caption, position)
        VALUES (v_partner, v_kind,
                CASE WHEN v_kind = 'PHOTO' THEN NULLIF(btrim(COALESCE(p->>'image_url', '')), '') END,
                CASE WHEN v_kind = 'VIDEO' THEN NULLIF(upper(btrim(COALESCE(p->>'video_provider', ''))), '') END,
                CASE WHEN v_kind = 'VIDEO' THEN NULLIF(btrim(COALESCE(p->>'video_url', '')), '') END,
                CASE WHEN v_kind = 'VIDEO' THEN NULLIF(btrim(COALESCE(p->>'video_ref', '')), '') END,
                NULLIF(btrim(COALESCE(p->>'caption', '')), ''),
                COALESCE((SELECT max(m.position) + 1 FROM public.partner_media m WHERE m.partner_id = v_partner AND m.kind = v_kind), 0))
        RETURNING id INTO v_id;
    EXCEPTION WHEN check_violation THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Photo ou lien de vidéo non reconnu.');
    END;
    RETURN jsonb_build_object('ok', true, 'id', v_id);
END;
$$;

CREATE OR REPLACE FUNCTION public.partner_media_remove(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_partner uuid := private.partner_of_user(public.try_uuid(p->>'user_id'));
    v_media   uuid := public.try_uuid(p->>'media_id');
BEGIN
    IF v_partner IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_PARTNER', 'message', 'Aucune fiche professionnelle pour ce compte.');
    END IF;
    DELETE FROM public.partner_media WHERE id = v_media AND partner_id = v_partner;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_FOUND', 'message', 'Élément introuvable.');
    END IF;
    RETURN jsonb_build_object('ok', true);
END;
$$;

-- Déplacer d'une place (vers le début ou vers la fin), parmi les éléments du même genre
CREATE OR REPLACE FUNCTION public.partner_media_move(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_partner uuid := private.partner_of_user(public.try_uuid(p->>'user_id'));
    v_media   uuid := public.try_uuid(p->>'media_id');
    v_up      boolean := upper(COALESCE(p->>'direction', '')) = 'UP';
    m         record;
    o         record;
    v_pos     integer;
BEGIN
    IF v_partner IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_PARTNER', 'message', 'Aucune fiche professionnelle pour ce compte.');
    END IF;
    PERFORM 1 FROM public.partners WHERE id = v_partner FOR UPDATE;
    SELECT id, kind, position, created_at INTO m FROM public.partner_media WHERE id = v_media AND partner_id = v_partner;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_FOUND', 'message', 'Élément introuvable.');
    END IF;
    -- Positions renumérotées 0..n-1 d'abord (positions égales possibles après des retraits)
    UPDATE public.partner_media x SET position = s.rn - 1
      FROM (SELECT id, row_number() OVER (ORDER BY position, created_at, id) AS rn
              FROM public.partner_media WHERE partner_id = v_partner AND kind = m.kind) s
     WHERE x.id = s.id;
    SELECT position INTO v_pos FROM public.partner_media WHERE id = v_media;
    SELECT id, position INTO o FROM public.partner_media
     WHERE partner_id = v_partner AND kind = m.kind
       AND position = CASE WHEN v_up THEN v_pos - 1 ELSE v_pos + 1 END;
    IF FOUND THEN
        UPDATE public.partner_media SET position = o.position WHERE id = v_media;
        UPDATE public.partner_media SET position = v_pos WHERE id = o.id;
    END IF;
    RETURN jsonb_build_object('ok', true);
END;
$$;

-- Limites par offre, réglées par le super-administrateur (journal avec motif)
CREATE OR REPLACE FUNCTION public.admin_partner_media_limits_set(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor  uuid := public.try_uuid(p->>'actor_id');
    v_code   text := upper(COALESCE(p->>'plan_code', ''));
    v_photos integer;
    v_videos integer;
    v_reason text := NULLIF(btrim(COALESCE(p->>'reason', '')), '');
    v_old    record;
BEGIN
    IF v_actor IS NULL OR NOT EXISTS (
        SELECT 1 FROM public.users u WHERE u.id = v_actor AND u.status::text = 'ACTIF'
           AND EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = u.id AND r.role::text = 'SUPERADMIN')) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'FORBIDDEN', 'message', 'Réservé au super-administrateur.');
    END IF;
    IF (p->>'max_photos') !~ '^[0-9]{1,3}$' OR (p->>'max_videos') !~ '^[0-9]{1,2}$' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Nombres entiers attendus : photos de 0 à 200, vidéos de 0 à 50.');
    END IF;
    v_photos := (p->>'max_photos')::integer;
    v_videos := (p->>'max_videos')::integer;
    IF v_photos > 200 OR v_videos > 50 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Nombres entiers attendus : photos de 0 à 200, vidéos de 0 à 50.');
    END IF;
    IF v_reason IS NULL OR char_length(v_reason) < 5 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez le motif du changement (5 caractères au moins).');
    END IF;
    SELECT max_photos, max_videos INTO v_old FROM public.partner_media_limits WHERE plan_code = v_code FOR UPDATE;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_FOUND', 'message', 'Offre inconnue.');
    END IF;
    UPDATE public.partner_media_limits
       SET max_photos = v_photos, max_videos = v_videos, updated_at = now(), updated_by = v_actor
     WHERE plan_code = v_code;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, new_value, metadata)
    VALUES (v_actor, 'SUPERADMIN', 'PARTNER_MEDIA_LIMITS_CHANGED', 'partner_media_limits', NULL,
            jsonb_build_object('plan_code', v_code, 'max_photos', v_old.max_photos, 'max_videos', v_old.max_videos),
            jsonb_build_object('plan_code', v_code, 'max_photos', v_photos, 'max_videos', v_videos),
            jsonb_build_object('motif', v_reason));
    RETURN jsonb_build_object('ok', true, 'plan_code', v_code, 'max_photos', v_photos, 'max_videos', v_videos);
END;
$$;

-- ── Avis ────────────────────────────────────────────────────────────────────
-- Prénom et initiale de l'auteur (jamais le nom entier)
CREATE OR REPLACE FUNCTION private.review_author_label(p_user uuid)
RETURNS text
LANGUAGE sql
STABLE
SET search_path = public
AS $$
    SELECT COALESCE(NULLIF(btrim(u.first_name), ''), 'Client')
           || CASE WHEN NULLIF(btrim(u.last_name), '') IS NULL THEN '' ELSE ' ' || upper(left(btrim(u.last_name), 1)) || '.' END
      FROM public.users u WHERE u.id = p_user;
$$;
REVOKE ALL ON FUNCTION private.review_author_label(uuid) FROM PUBLIC, anon, authenticated, service_role;

-- Un billet ouvre-t-il un avis ? Réponse lisible par l'écran « Donner mon avis »
CREATE OR REPLACE FUNCTION public.partner_review_eligibility(p_user uuid, p_ticket uuid)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    t     record;
    v_end timestamptz;
    v_rev record;
BEGIN
    SELECT tk.id, tk.user_id, tk.status::text AS status, e.id AS event_id, e.title, e.partner_id,
           pa.user_id AS owner_id, pa.status::text AS partner_status,
           COALESCE(NULLIF(btrim(pa.commercial_name), ''), 'Partenaire Event Village') AS partner_name, pa.slug
      INTO t
      FROM public.tickets tk JOIN public.events e ON e.id = tk.event_id JOIN public.partners pa ON pa.id = e.partner_id
     WHERE tk.id = p_ticket;
    IF NOT FOUND OR t.user_id IS DISTINCT FROM p_user THEN
        RETURN jsonb_build_object('eligible', false, 'code', 'NOT_FOUND');
    END IF;
    SELECT id, rating, comment, status INTO v_rev FROM public.partner_reviews WHERE user_id = p_user AND event_id = t.event_id;
    v_end := public.event_end_at(t.event_id);
    RETURN jsonb_build_object(
        'eligible', v_rev.id IS NULL AND t.status = 'UTILISE' AND v_end IS NOT NULL AND v_end <= now()
                    AND v_end > now() - interval '90 days' AND t.partner_status = 'VALIDE' AND t.owner_id IS DISTINCT FROM p_user,
        'code', CASE WHEN v_rev.id IS NOT NULL THEN 'ALREADY_REVIEWED'
                     WHEN t.status <> 'UTILISE' THEN 'NOT_SCANNED'
                     WHEN v_end IS NULL OR v_end > now() THEN 'NOT_ENDED'
                     WHEN v_end <= now() - interval '90 days' THEN 'TOO_LATE'
                     WHEN t.partner_status <> 'VALIDE' THEN 'PARTNER_UNAVAILABLE'
                     WHEN t.owner_id = p_user THEN 'OWN_PARTNER'
                     ELSE 'OK' END,
        'event_id', t.event_id, 'event_title', t.title, 'partner_name', t.partner_name,
        'partner_slug', CASE WHEN t.partner_status = 'VALIDE' THEN t.slug END,
        'review', CASE WHEN v_rev.id IS NULL THEN NULL ELSE jsonb_build_object('rating', v_rev.rating, 'comment', v_rev.comment, 'status', v_rev.status) END);
END;
$$;

CREATE OR REPLACE FUNCTION public.partner_review_submit(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user    uuid := public.try_uuid(p->>'user_id');
    v_ticket  uuid := public.try_uuid(p->>'ticket_id');
    v_rating  text := btrim(COALESCE(p->>'rating', ''));
    v_comment text := NULLIF(btrim(COALESCE(p->>'comment', '')), '');
    v_elig    jsonb;
    v_partner uuid;
    v_id      uuid;
BEGIN
    IF v_user IS NULL OR v_ticket IS NULL OR v_rating !~ '^[1-5]$' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Choisissez une note de 1 à 5 étoiles.');
    END IF;
    IF v_comment IS NOT NULL AND char_length(v_comment) > 500 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Votre avis fait 500 caractères au plus.');
    END IF;
    v_elig := public.partner_review_eligibility(v_user, v_ticket);
    IF NOT COALESCE((v_elig->>'eligible')::boolean, false) THEN
        RETURN jsonb_build_object('ok', false, 'code', v_elig->>'code', 'message', CASE v_elig->>'code'
            WHEN 'ALREADY_REVIEWED' THEN 'Vous avez déjà donné votre avis sur cet événement. Merci !'
            WHEN 'NOT_SCANNED' THEN 'Un avis se donne après être venu : votre billet n’a pas été scanné à l’entrée.'
            WHEN 'NOT_ENDED' THEN 'Vous pourrez donner votre avis à la fin de l’événement.'
            WHEN 'TOO_LATE' THEN 'Les avis se donnent dans les 90 jours après l’événement.'
            WHEN 'OWN_PARTNER' THEN 'Vous ne pouvez pas noter votre propre activité.'
            ELSE 'Cet avis ne peut pas être enregistré.' END);
    END IF;
    SELECT e.partner_id INTO v_partner FROM public.events e WHERE e.id = (v_elig->>'event_id')::uuid;
    INSERT INTO public.partner_reviews (partner_id, event_id, user_id, ticket_id, rating, comment)
    VALUES (v_partner, (v_elig->>'event_id')::uuid, v_user, v_ticket, v_rating::smallint, v_comment)
    ON CONFLICT ON CONSTRAINT uq_partner_reviews_user_event DO NOTHING
    RETURNING id INTO v_id;
    IF v_id IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ALREADY_REVIEWED', 'message', 'Vous avez déjà donné votre avis sur cet événement. Merci !');
    END IF;
    RETURN jsonb_build_object('ok', true, 'id', v_id, 'partner_slug', v_elig->>'partner_slug');
END;
$$;

-- Masquer ou remettre un avis (super-administrateur, ou administrateur qui valide les partenaires)
CREATE OR REPLACE FUNCTION public.admin_partner_review_hide(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor  uuid := public.try_uuid(p->>'actor_id');
    v_review uuid := public.try_uuid(p->>'review_id');
    v_hide   boolean := COALESCE((p->>'hidden')::boolean, true);
    v_reason text := NULLIF(btrim(COALESCE(p->>'reason', '')), '');
    v_super  boolean;
BEGIN
    SELECT EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = v_actor AND r.role::text = 'SUPERADMIN') INTO v_super;
    IF v_actor IS NULL OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_actor AND u.status::text = 'ACTIF')
       OR NOT (v_super OR COALESCE(public.admin_can(v_actor, 'partners.validate'), false)) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'FORBIDDEN', 'message', 'Action réservée à l’administration.');
    END IF;
    IF v_hide AND (v_reason IS NULL OR char_length(v_reason) < 5) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez le motif (5 caractères au moins).');
    END IF;
    UPDATE public.partner_reviews
       SET status = CASE WHEN v_hide THEN 'MASQUE' ELSE 'VISIBLE' END,
           hidden_reason = CASE WHEN v_hide THEN left(v_reason, 300) END,
           hidden_by = CASE WHEN v_hide THEN v_actor END,
           hidden_at = CASE WHEN v_hide THEN now() END
     WHERE id = v_review;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_FOUND', 'message', 'Avis introuvable.');
    END IF;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
    VALUES (v_actor, CASE WHEN v_super THEN 'SUPERADMIN' ELSE 'ADMIN' END,
            CASE WHEN v_hide THEN 'PARTNER_REVIEW_HIDDEN' ELSE 'PARTNER_REVIEW_SHOWN' END, 'partner_reviews', v_review,
            jsonb_build_object('motif', v_reason));
    RETURN jsonb_build_object('ok', true);
END;
$$;

-- ── Page publique et recherche ──────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.partner_public_page(p_slug text)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_slug  text := lower(btrim(COALESCE(p_slug, '')));
    pa      record;
    v_hist  uuid;
    v_quota jsonb;
BEGIN
    SELECT * INTO pa FROM public.partners WHERE slug = v_slug;
    IF NOT FOUND THEN
        SELECT partner_id INTO v_hist FROM public.partner_slug_history WHERE slug = v_slug;
        IF v_hist IS NOT NULL THEN
            SELECT * INTO pa FROM public.partners WHERE id = v_hist;
            IF FOUND AND pa.status::text = 'VALIDE' AND pa.slug IS NOT NULL THEN
                RETURN jsonb_build_object('status', 'REDIRECT', 'slug', pa.slug);
            END IF;
        END IF;
        RETURN jsonb_build_object('status', 'NOT_FOUND');
    END IF;
    IF pa.status::text <> 'VALIDE' THEN
        RETURN jsonb_build_object('status', 'NOT_FOUND');
    END IF;
    v_quota := public.partner_media_quota(pa.id);
    -- Jamais user_id, phone, email, address, latitude/longitude ni pièces : seulement le contact PUBLIC facultatif
    RETURN jsonb_build_object(
        'status', 'FOUND',
        'partner', jsonb_build_object(
            'id', pa.id, 'slug', pa.slug,
            'name', COALESCE(NULLIF(btrim(pa.commercial_name), ''), 'Partenaire Event Village'),
            'description', pa.description, 'logo_url', pa.logo_url, 'cover_url', pa.cover_url,
            'city', pa.city, 'neighborhood', pa.neighborhood, 'public_phone', pa.public_phone,
            'public_email', pa.public_email, 'public_hours', pa.public_hours),
        'activities', COALESCE((SELECT jsonb_agg(a.activity_type::text ORDER BY a.activity_type::text)
                                  FROM public.partner_activities a WHERE a.partner_id = pa.id AND a.is_active), '[]'::jsonb),
        'photos', COALESCE((SELECT jsonb_agg(jsonb_build_object('id', m.id, 'url', m.image_url, 'caption', m.caption) ORDER BY m.position, m.created_at)
                              FROM (SELECT * FROM public.partner_media WHERE partner_id = pa.id AND kind = 'PHOTO'
                                     ORDER BY position, created_at LIMIT (v_quota->>'max_photos')::integer) m), '[]'::jsonb),
        'videos', COALESCE((SELECT jsonb_agg(jsonb_build_object('id', m.id, 'provider', m.video_provider, 'url', m.video_url,
                                                                'ref', m.video_ref, 'caption', m.caption) ORDER BY m.position, m.created_at)
                              FROM (SELECT * FROM public.partner_media WHERE partner_id = pa.id AND kind = 'VIDEO'
                                     ORDER BY position, created_at LIMIT (v_quota->>'max_videos')::integer) m), '[]'::jsonb),
        'reviews', jsonb_build_object(
            'count', (SELECT count(*) FROM public.partner_reviews r WHERE r.partner_id = pa.id AND r.status = 'VISIBLE'),
            'average', (SELECT round(avg(r.rating)::numeric, 1) FROM public.partner_reviews r WHERE r.partner_id = pa.id AND r.status = 'VISIBLE'),
            'latest', COALESCE((SELECT jsonb_agg(x ORDER BY x.created_at DESC) FROM (
                SELECT r.id, r.rating, r.comment, r.created_at, private.review_author_label(r.user_id) AS author, e.title AS event_title
                  FROM public.partner_reviews r JOIN public.events e ON e.id = r.event_id
                 WHERE r.partner_id = pa.id AND r.status = 'VISIBLE'
                 ORDER BY r.created_at DESC LIMIT 5) x), '[]'::jsonb)));
END;
$$;

-- Prestataires validés, par nom, activité et ville ; recherche par sous-chaîne (aucun joker : % et _ sont du texte)
CREATE OR REPLACE FUNCTION public.partner_public_search(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_q        text := lower(btrim(COALESCE(p->>'q', '')));
    v_activity text := NULLIF(upper(btrim(COALESCE(p->>'activity', ''))), '');
    v_city     text := lower(NULLIF(btrim(COALESCE(p->>'city', '')), ''));
    v_limit    integer := LEAST(GREATEST(CASE WHEN p->>'limit' ~ '^[0-9]{1,4}$' THEN (p->>'limit')::integer ELSE 24 END, 1), 48);
    v_offset   integer := CASE WHEN p->>'offset' ~ '^[0-9]{1,6}$' THEN (p->>'offset')::integer ELSE 0 END;
    v_total    integer;
    v_items    jsonb;
BEGIN
    WITH found AS (
        SELECT pa.id, pa.slug, COALESCE(NULLIF(btrim(pa.commercial_name), ''), 'Partenaire Event Village') AS name,
               pa.logo_url, pa.city, pa.neighborhood, pa.created_at
          FROM public.partners pa
         WHERE pa.status::text = 'VALIDE' AND pa.slug IS NOT NULL
           AND (v_q = '' OR position(v_q IN lower(COALESCE(pa.commercial_name, ''))) > 0
                OR position(v_q IN lower(COALESCE(pa.neighborhood, ''))) > 0)
           AND (v_city IS NULL OR lower(btrim(COALESCE(pa.city, ''))) = v_city)
           AND (v_activity IS NULL OR EXISTS (SELECT 1 FROM public.partner_activities a
                                               WHERE a.partner_id = pa.id AND a.is_active AND a.activity_type::text = v_activity))
    )
    SELECT (SELECT count(*) FROM found),
           COALESCE((SELECT jsonb_agg(jsonb_build_object(
                        'slug', f.slug, 'name', f.name, 'logo_url', f.logo_url, 'city', f.city, 'neighborhood', f.neighborhood,
                        'activities', COALESCE((SELECT jsonb_agg(a.activity_type::text ORDER BY a.activity_type::text)
                                                  FROM public.partner_activities a WHERE a.partner_id = f.id AND a.is_active), '[]'::jsonb),
                        'reviews_count', (SELECT count(*) FROM public.partner_reviews r WHERE r.partner_id = f.id AND r.status = 'VISIBLE'),
                        'rating', (SELECT round(avg(r.rating)::numeric, 1) FROM public.partner_reviews r WHERE r.partner_id = f.id AND r.status = 'VISIBLE'))
                        ORDER BY f.name, f.created_at)
                      FROM (SELECT * FROM found ORDER BY name, created_at LIMIT v_limit OFFSET v_offset) f), '[]'::jsonb)
      INTO v_total, v_items;
    RETURN jsonb_build_object('total', v_total, 'items', v_items);
END;
$$;

-- Fiche → nom court public (lien « Proposé par … »), seulement pour une fiche VALIDE
CREATE OR REPLACE FUNCTION public.partner_public_slugs(p_partners uuid[])
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT COALESCE(jsonb_object_agg(pa.id::text, pa.slug), '{}'::jsonb)
      FROM public.partners pa
     WHERE pa.id = ANY (COALESCE(p_partners, ARRAY[]::uuid[])) AND pa.status::text = 'VALIDE' AND pa.slug IS NOT NULL;
$$;

-- ── Droits : rôle de service seul ───────────────────────────────────────────
REVOKE ALL ON FUNCTION public.partner_slug_set(jsonb) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.partner_public_info_set(jsonb) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.partner_media_quota(uuid) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.partner_media_add(jsonb) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.partner_media_remove(jsonb) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.partner_media_move(jsonb) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.admin_partner_media_limits_set(jsonb) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.partner_review_eligibility(uuid, uuid) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.partner_review_submit(jsonb) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.admin_partner_review_hide(jsonb) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.partner_public_page(text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.partner_public_search(jsonb) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.partner_public_slugs(uuid[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.partner_slug_set(jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.partner_public_info_set(jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.partner_media_quota(uuid) TO service_role;
GRANT EXECUTE ON FUNCTION public.partner_media_add(jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.partner_media_remove(jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.partner_media_move(jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.admin_partner_media_limits_set(jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.partner_review_eligibility(uuid, uuid) TO service_role;
GRANT EXECUTE ON FUNCTION public.partner_review_submit(jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.admin_partner_review_hide(jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.partner_public_page(text) TO service_role;
GRANT EXECUTE ON FUNCTION public.partner_public_search(jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.partner_public_slugs(uuid[]) TO service_role;

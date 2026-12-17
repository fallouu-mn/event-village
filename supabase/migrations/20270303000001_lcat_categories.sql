-- ============================================================================
-- EVENT VILLAGE — LOT « CATÉGORIES », migration 01 : catégories d'événement gérées par le super-administrateur
-- ============================================================================
-- Avant : quatre catégories écrites dans le code et dans un type énuméré (20260902000002_event_category.sql). Après : une
-- table, lue par l'accueil, Explorer, la recherche, les libellés et le formulaire de la partenaire.
--  1. public.event_categories : identifiant stable (ne change jamais, même renommée), nom, nom court (sous le rond de
--     l'accueil), ordre, visible, photo, icône, couleur. Les quatre catégories d'aujourd'hui y entrent avec leurs noms,
--     photos, icônes et couleurs de l'accueil v3 : rien ne change à l'écran. Une table déjà remplie n'est jamais réécrite.
--  2. public.events.category : la même valeur, en texte, tenue par une clé étrangère (ON DELETE RESTRICT). Aucune valeur ne
--     change ; un événement ne peut plus citer une catégorie absente, une catégorie citée ne peut pas disparaître.
--     Le type énuméré reste en place, sans usage : d'anciennes migrations rejouées par les tests le citent encore.
--  3. RLS active, aucune politique : anon et authenticated n'ont aucun droit ; service_role (le serveur) ne fait que LIRE.
--     Toute écriture passe par les fonctions ci-dessous (SECURITY DEFINER, service_role seulement), qui revérifient le
--     super-administrateur actif, son mot de passe et son code de moins de 10 minutes (admin_identity_check), et
--     journalisent chaque action (audit_logs, object_type 'event_categories').
--  4. Règles : 30 catégories au plus, deux noms identiques refusés, au moins une catégorie visible, suppression refusée dès
--     qu'un événement (de tout statut) utilise la catégorie.
-- Sans BEGIN ni COMMIT ; rejouable (IF NOT EXISTS, CREATE OR REPLACE, droits idempotents).
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. Table et reprise des quatre catégories
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.event_categories (
    id          text PRIMARY KEY,
    name        text NOT NULL,
    short_name  text NOT NULL,
    sort_order  integer NOT NULL,
    is_visible  boolean NOT NULL DEFAULT TRUE,
    photo_url   text,
    icon        text NOT NULL,
    color       text NOT NULL,
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.event_categories DROP CONSTRAINT IF EXISTS event_categories_id_check;
ALTER TABLE public.event_categories ADD CONSTRAINT event_categories_id_check CHECK (id ~ '^[A-Z][A-Z0-9_]{1,39}$');
ALTER TABLE public.event_categories DROP CONSTRAINT IF EXISTS event_categories_name_check;
ALTER TABLE public.event_categories ADD CONSTRAINT event_categories_name_check
    CHECK (char_length(name) BETWEEN 2 AND 40 AND name = btrim(name)
           AND name !~ '[\u0001-\u001f\u007f-\u009f؜‎‏‪-‮⁦-⁩]');
ALTER TABLE public.event_categories DROP CONSTRAINT IF EXISTS event_categories_short_name_check;
ALTER TABLE public.event_categories ADD CONSTRAINT event_categories_short_name_check
    CHECK (char_length(short_name) BETWEEN 2 AND 12 AND short_name = btrim(short_name)
           AND short_name !~ '[\u0001-\u001f\u007f-\u009f؜‎‏‪-‮⁦-⁩]');
ALTER TABLE public.event_categories DROP CONSTRAINT IF EXISTS event_categories_sort_order_check;
ALTER TABLE public.event_categories ADD CONSTRAINT event_categories_sort_order_check CHECK (sort_order BETWEEN 1 AND 1000);
-- Photo : une des quatre d'origine (servies par le site) ou un fichier de la route de dépôt du super-administrateur
ALTER TABLE public.event_categories DROP CONSTRAINT IF EXISTS event_categories_photo_url_check;
ALTER TABLE public.event_categories ADD CONSTRAINT event_categories_photo_url_check
    CHECK (photo_url IS NULL
           OR photo_url ~ '^/accueil/categorie-[a-z0-9-]{1,40}\.webp$'
           OR photo_url ~ '^https?://[^/?#]+/storage/v1/object/public/public-images/categories/[0-9]{13}_[0-9a-f]{8}\.webp$');
ALTER TABLE public.event_categories DROP CONSTRAINT IF EXISTS event_categories_icon_check;
ALTER TABLE public.event_categories ADD CONSTRAINT event_categories_icon_check CHECK (icon ~ '^[a-z][a-z0-9-]{1,39}$');
ALTER TABLE public.event_categories DROP CONSTRAINT IF EXISTS event_categories_color_check;
ALTER TABLE public.event_categories ADD CONSTRAINT event_categories_color_check CHECK (color ~ '^[a-z]{2,20}$');

CREATE UNIQUE INDEX IF NOT EXISTS event_categories_name_unique ON public.event_categories (lower(name));

COMMENT ON TABLE public.event_categories IS
    'Lot « Catégories » : catégories d''événement, gérées par le super-administrateur. Écriture seulement par les fonctions event_categor* (SECURITY DEFINER).';
COMMENT ON COLUMN public.event_categories.id IS 'Identifiant stable, cité par events.category et par les adresses d''Explorer ; jamais modifié.';
COMMENT ON COLUMN public.event_categories.icon IS 'Nom d''une icône Lucide de la liste du code (lib/events/event-categories.ts).';
COMMENT ON COLUMN public.event_categories.color IS 'Nom d''une couleur de la palette fixe du code (contrastes AA vérifiés).';

-- Seulement si la table est vide : un rejeu ne fait pas revenir une catégorie supprimée depuis
INSERT INTO public.event_categories (id, name, short_name, sort_order, is_visible, photo_url, icon, color)
SELECT v.id, v.name, v.short_name, v.sort_order, TRUE, v.photo_url, v.icon, v.color
  FROM (VALUES
    ('CONCERT',  'Concerts & Musique',   'Musique',     1, '/accueil/categorie-concert.webp',  'music',        'orange'),
    ('FESTIVAL', 'Festivals',            'Festivals',   2, '/accueil/categorie-festival.webp', 'star',         'violet'),
    ('FOOD',     'Gastronomie & Tables', 'Gastronomie', 3, '/accueil/categorie-food.webp',     'utensils',     'rose'),
    ('SALLE',    'Salles & Réceptions',  'Réceptions',  4, '/accueil/categorie-salle.webp',    'party-popper', 'turquoise')
  ) AS v(id, name, short_name, sort_order, photo_url, icon, color)
 WHERE NOT EXISTS (SELECT 1 FROM public.event_categories);

ALTER TABLE public.event_categories ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.event_categories FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT ON TABLE public.event_categories TO service_role;

-- ----------------------------------------------------------------------------
-- 2. events.category : même valeur, en texte, tenue par la table
-- ----------------------------------------------------------------------------
ALTER TABLE public.events ALTER COLUMN category TYPE text USING category::text;
ALTER TABLE public.events DROP CONSTRAINT IF EXISTS events_category_fkey;
ALTER TABLE public.events ADD CONSTRAINT events_category_fkey
    FOREIGN KEY (category) REFERENCES public.event_categories (id) ON UPDATE RESTRICT ON DELETE RESTRICT;
CREATE INDEX IF NOT EXISTS idx_events_category ON public.events (category);
COMMENT ON TYPE public.event_category IS
    'Sans usage depuis le lot « Catégories » (events.category est un texte tenu par event_categories) ; gardé car d''anciennes migrations rejouées le citent.';

-- ----------------------------------------------------------------------------
-- 3. Aides internes (schéma private, exécutables par aucun rôle de l'API)
-- ----------------------------------------------------------------------------
-- Super-administrateur actif (user_roles), puis mot de passe et code de moins de 10 minutes ; NULL s'il peut agir.
CREATE OR REPLACE FUNCTION private.event_category_actor_refusal(p jsonb, p_identity boolean)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor    uuid := public.try_uuid(p->>'actor_id');
    v_identity text;
BEGIN
    IF v_actor IS NULL
       OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_actor AND u.status::text = 'ACTIF')
       OR NOT EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = v_actor AND r.role::text = 'SUPERADMIN') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'SUPERADMIN_ONLY', 'message', 'Seul un super-administrateur gère les catégories.');
    END IF;
    IF p_identity THEN
        v_identity := public.admin_identity_check(jsonb_build_object('user_id', v_actor, 'session_id', p->>'session_id', 'device_key', p->>'device_key'));
        IF v_identity IS NOT NULL THEN
            RETURN jsonb_build_object('ok', false, 'code', v_identity,
                'message', CASE v_identity WHEN 'PASSWORD_CONFIRMATION_REQUIRED' THEN 'Par sécurité, saisissez votre mot de passe pour continuer.'
                                           ELSE 'Par sécurité, saisissez le code administrateur reçu par SMS pour continuer.' END);
        END IF;
    END IF;
    RETURN NULL;
END;
$$;
REVOKE ALL ON FUNCTION private.event_category_actor_refusal(jsonb, boolean) FROM PUBLIC, anon, authenticated, service_role;

-- Champs saisis, nettoyés et contrôlés : { ok: true, name, short_name, icon, color, photo_url } ou le refus (champ compris).
CREATE OR REPLACE FUNCTION private.event_category_fields(p jsonb, p_except text)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_hidden text := '[\u0001-\u001f\u007f-\u009f؜‎‏‪-‮⁦-⁩]';
    v_name   text := btrim(regexp_replace(COALESCE(p->>'name', ''), '\s+', ' ', 'g'));
    v_short  text := btrim(regexp_replace(COALESCE(p->>'short_name', ''), '\s+', ' ', 'g'));
    v_icon   text := btrim(COALESCE(p->>'icon', ''));
    v_color  text := btrim(COALESCE(p->>'color', ''));
    v_photo  text := NULLIF(btrim(COALESCE(p->>'photo_url', '')), '');
BEGIN
    IF char_length(v_name) NOT BETWEEN 2 AND 40 OR v_name ~ v_hidden THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_NAME', 'field', 'name', 'message', 'Le nom compte de 2 à 40 caractères.');
    END IF;
    IF v_short = '' AND char_length(v_name) <= 12 THEN
        v_short := v_name;
    END IF;
    IF char_length(v_short) NOT BETWEEN 2 AND 12 OR v_short ~ v_hidden THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_SHORT_NAME', 'field', 'short_name',
                                  'message', 'Le nom court compte de 2 à 12 caractères : il tient sous le rond de l’accueil.');
    END IF;
    IF v_icon !~ '^[a-z][a-z0-9-]{1,39}$' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_ICON', 'field', 'icon', 'message', 'Choisissez une icône dans la liste.');
    END IF;
    IF v_color !~ '^[a-z]{2,20}$' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_COLOR', 'field', 'color', 'message', 'Choisissez une couleur dans la palette.');
    END IF;
    IF v_photo IS NOT NULL
       AND v_photo !~ '^/accueil/categorie-[a-z0-9-]{1,40}\.webp$'
       AND v_photo !~ '^https?://[^/?#]+/storage/v1/object/public/public-images/categories/[0-9]{13}_[0-9a-f]{8}\.webp$' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_PHOTO', 'field', 'photo_url', 'message', 'La photo doit être déposée depuis cette page.');
    END IF;
    IF EXISTS (SELECT 1 FROM public.event_categories c WHERE lower(c.name) = lower(v_name) AND c.id IS DISTINCT FROM p_except) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NAME_TAKEN', 'field', 'name', 'message', 'Une autre catégorie porte déjà ce nom.');
    END IF;
    RETURN jsonb_build_object('ok', true, 'name', v_name, 'short_name', v_short, 'icon', v_icon, 'color', v_color, 'photo_url', v_photo);
END;
$$;
REVOKE ALL ON FUNCTION private.event_category_fields(jsonb, text) FROM PUBLIC, anon, authenticated, service_role;

-- Identifiant stable tiré du nom (« Théâtre & Danse » → THEATRE_DANSE), unique.
CREATE OR REPLACE FUNCTION private.event_category_new_id(p_name text)
RETURNS text
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_base text := p_name;
    v_id   text;
    v_n    integer := 1;
BEGIN
    v_base := replace(replace(replace(replace(v_base, 'œ', 'oe'), 'Œ', 'OE'), 'æ', 'ae'), 'Æ', 'AE');
    v_base := translate(v_base, 'àâäáãåçéèêëíîïìñóôöòõúûüùÿýÀÂÄÁÃÅÇÉÈÊËÍÎÏÌÑÓÔÖÒÕÚÛÜÙŸÝ',
                                'aaaaaaceeeeiiiinooooouuuuyyAAAAAACEEEEIIIINOOOOOUUUUYY');
    v_base := btrim(regexp_replace(upper(v_base), '[^A-Z0-9]+', '_', 'g'), '_');
    IF v_base !~ '^[A-Z][A-Z0-9_]' THEN
        v_base := 'CATEGORIE_' || v_base;
    END IF;
    v_base := btrim(left(v_base, 36), '_');
    v_id := v_base;
    WHILE EXISTS (SELECT 1 FROM public.event_categories c WHERE c.id = v_id) LOOP
        v_n := v_n + 1;
        v_id := v_base || '_' || v_n;
    END LOOP;
    RETURN v_id;
END;
$$;
REVOKE ALL ON FUNCTION private.event_category_new_id(text) FROM PUBLIC, anon, authenticated, service_role;

-- Une ligne du journal. object_id reste vide (l'identifiant d'une catégorie est un texte) : identifiant et nom dans metadata.
CREATE OR REPLACE FUNCTION private.event_category_log(p_actor uuid, p_action text, p_id text, p_name text, p_old jsonb, p_new jsonb)
RETURNS void
LANGUAGE sql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, new_value, metadata)
    VALUES (p_actor, 'SUPERADMIN', p_action, 'event_categories', NULL, p_old, p_new,
            jsonb_strip_nulls(jsonb_build_object('category_id', p_id, 'category_name', p_name)));
$$;
REVOKE ALL ON FUNCTION private.event_category_log(uuid, text, text, text, jsonb, jsonb) FROM PUBLIC, anon, authenticated, service_role;

-- ----------------------------------------------------------------------------
-- 4. Lecture de l'écran super-administrateur : toutes les catégories et leur usage
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.event_categories_admin_list(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_refusal jsonb := private.event_category_actor_refusal(p, false);
BEGIN
    IF v_refusal IS NOT NULL THEN RETURN v_refusal; END IF;
    RETURN jsonb_build_object('ok', true, 'categories', (
        SELECT COALESCE(jsonb_agg(to_jsonb(c) || jsonb_build_object(
                   'events_total', COALESCE(u.total, 0), 'events_upcoming', COALESCE(u.upcoming, 0)) ORDER BY c.sort_order, c.id), '[]'::jsonb)
          FROM public.event_categories c
          LEFT JOIN (SELECT e.category, count(*)::integer AS total,
                            (count(*) FILTER (WHERE e.status::text = 'PUBLIE' AND public.event_end_at(e.id) > now()))::integer AS upcoming
                       FROM public.events e WHERE e.category IS NOT NULL GROUP BY e.category) u ON u.category = c.id));
END;
$$;
REVOKE ALL ON FUNCTION public.event_categories_admin_list(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.event_categories_admin_list(jsonb) TO service_role;

-- ----------------------------------------------------------------------------
-- 5. Écritures du super-administrateur
-- ----------------------------------------------------------------------------
-- Créer, à la fin de la liste. p : { actor_id, session_id, device_key, name, short_name?, icon, color, photo_url?, is_visible? }
CREATE OR REPLACE FUNCTION public.event_category_create(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_refusal jsonb := private.event_category_actor_refusal(p, true);
    v_fields  jsonb;
    c         public.event_categories%ROWTYPE;
BEGIN
    IF v_refusal IS NOT NULL THEN RETURN v_refusal; END IF;
    PERFORM pg_advisory_xact_lock(hashtext('public.event_categories'));
    v_fields := private.event_category_fields(p, NULL);
    IF (v_fields->>'ok')::boolean IS NOT TRUE THEN RETURN v_fields; END IF;
    IF (SELECT count(*) FROM public.event_categories) >= 30 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'LIMIT_REACHED', 'message', 'La liste compte déjà 30 catégories : supprimez-en une qui ne sert pas.');
    END IF;
    INSERT INTO public.event_categories (id, name, short_name, sort_order, is_visible, photo_url, icon, color)
    VALUES (private.event_category_new_id(v_fields->>'name'), v_fields->>'name', v_fields->>'short_name',
            (SELECT COALESCE(max(x.sort_order), 0) + 1 FROM public.event_categories x),
            COALESCE(p->'is_visible', 'true'::jsonb) <> 'false'::jsonb, v_fields->>'photo_url', v_fields->>'icon', v_fields->>'color')
    RETURNING * INTO c;
    PERFORM private.event_category_log(v_actor, 'EVENT_CATEGORY_CREATED', c.id, c.name, NULL, to_jsonb(c));
    RETURN jsonb_build_object('ok', true, 'category', to_jsonb(c));
END;
$$;
REVOKE ALL ON FUNCTION public.event_category_create(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.event_category_create(jsonb) TO service_role;

-- Modifier nom, nom court, icône, couleur, photo (l'identifiant ne change jamais). Rien de changé : rien d'écrit ni de journalisé.
CREATE OR REPLACE FUNCTION public.event_category_update(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_refusal jsonb := private.event_category_actor_refusal(p, true);
    v_fields  jsonb;
    v_old     public.event_categories%ROWTYPE;
    c         public.event_categories%ROWTYPE;
BEGIN
    IF v_refusal IS NOT NULL THEN RETURN v_refusal; END IF;
    PERFORM pg_advisory_xact_lock(hashtext('public.event_categories'));
    SELECT * INTO v_old FROM public.event_categories x WHERE x.id = p->>'id';
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_FOUND', 'message', 'Cette catégorie n’existe plus : rechargez la page.');
    END IF;
    v_fields := private.event_category_fields(p, v_old.id);
    IF (v_fields->>'ok')::boolean IS NOT TRUE THEN RETURN v_fields; END IF;
    UPDATE public.event_categories x
       SET name = v_fields->>'name', short_name = v_fields->>'short_name', icon = v_fields->>'icon', color = v_fields->>'color',
           photo_url = v_fields->>'photo_url', updated_at = now()
     WHERE x.id = v_old.id
       AND (x.name <> v_fields->>'name' OR x.short_name <> v_fields->>'short_name' OR x.icon <> v_fields->>'icon'
            OR x.color <> v_fields->>'color' OR x.photo_url IS DISTINCT FROM v_fields->>'photo_url')
    RETURNING * INTO c;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', true, 'changed', false, 'category', to_jsonb(v_old));
    END IF;
    PERFORM private.event_category_log(v_actor, 'EVENT_CATEGORY_UPDATED', c.id, c.name, to_jsonb(v_old), to_jsonb(c));
    RETURN jsonb_build_object('ok', true, 'changed', true, 'category', to_jsonb(c));
END;
$$;
REVOKE ALL ON FUNCTION public.event_category_update(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.event_category_update(jsonb) TO service_role;

-- Masquer ou réafficher. p : { actor_id, session_id, device_key, id, is_visible }. Les événements gardent leur catégorie.
CREATE OR REPLACE FUNCTION public.event_category_set_visible(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_refusal jsonb := private.event_category_actor_refusal(p, true);
    v_visible boolean;
    v_old     public.event_categories%ROWTYPE;
    c         public.event_categories%ROWTYPE;
BEGIN
    IF v_refusal IS NOT NULL THEN RETURN v_refusal; END IF;
    IF jsonb_typeof(p->'is_visible') IS DISTINCT FROM 'boolean' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Demande incomplète.');
    END IF;
    v_visible := (p->>'is_visible')::boolean;
    PERFORM pg_advisory_xact_lock(hashtext('public.event_categories'));
    SELECT * INTO v_old FROM public.event_categories x WHERE x.id = p->>'id';
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_FOUND', 'message', 'Cette catégorie n’existe plus : rechargez la page.');
    END IF;
    IF v_old.is_visible = v_visible THEN
        RETURN jsonb_build_object('ok', true, 'changed', false, 'category', to_jsonb(v_old));
    END IF;
    IF NOT v_visible AND NOT EXISTS (SELECT 1 FROM public.event_categories x WHERE x.is_visible AND x.id <> v_old.id) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'LAST_VISIBLE',
                                  'message', 'Gardez au moins une catégorie visible : sans elle, aucun événement ne pourrait être créé.');
    END IF;
    UPDATE public.event_categories x SET is_visible = v_visible, updated_at = now() WHERE x.id = v_old.id RETURNING * INTO c;
    PERFORM private.event_category_log(v_actor, CASE WHEN v_visible THEN 'EVENT_CATEGORY_SHOWN' ELSE 'EVENT_CATEGORY_HIDDEN' END,
                                       c.id, c.name, jsonb_build_object('is_visible', v_old.is_visible), jsonb_build_object('is_visible', c.is_visible));
    RETURN jsonb_build_object('ok', true, 'changed', true, 'category', to_jsonb(c));
END;
$$;
REVOKE ALL ON FUNCTION public.event_category_set_visible(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.event_category_set_visible(jsonb) TO service_role;

-- Nouvel ordre. p : { actor_id, session_id, device_key, ids: [toutes les catégories, dans l'ordre] } ; liste différente de
-- celle de la base : ORDER_STALE, rien n'est écrit.
CREATE OR REPLACE FUNCTION public.event_categories_reorder(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_refusal jsonb := private.event_category_actor_refusal(p, true);
    v_ids     text[];
    v_before  text[];
BEGIN
    IF v_refusal IS NOT NULL THEN RETURN v_refusal; END IF;
    IF jsonb_typeof(p->'ids') IS DISTINCT FROM 'array' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Ordre illisible.');
    END IF;
    SELECT array_agg(t.x ORDER BY t.o) INTO v_ids FROM jsonb_array_elements_text(p->'ids') WITH ORDINALITY AS t(x, o);
    PERFORM pg_advisory_xact_lock(hashtext('public.event_categories'));
    SELECT array_agg(c.id ORDER BY c.sort_order, c.id) INTO v_before FROM public.event_categories c;
    IF (SELECT array_agg(i ORDER BY i) FROM unnest(v_ids) AS i) IS DISTINCT FROM (SELECT array_agg(i ORDER BY i) FROM unnest(v_before) AS i) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ORDER_STALE', 'message', 'La liste a changé entre-temps : la voici à jour, recommencez.');
    END IF;
    IF v_ids = v_before THEN
        RETURN jsonb_build_object('ok', true, 'changed', false);
    END IF;
    UPDATE public.event_categories c
       SET sort_order = s.o::integer, updated_at = now()
      FROM unnest(v_ids) WITH ORDINALITY AS s(id, o)
     WHERE c.id = s.id AND c.sort_order <> s.o;
    PERFORM private.event_category_log(v_actor, 'EVENT_CATEGORY_REORDERED', NULL, NULL,
                                       jsonb_build_object('order', to_jsonb(v_before)), jsonb_build_object('order', to_jsonb(v_ids)));
    RETURN jsonb_build_object('ok', true, 'changed', true);
END;
$$;
REVOKE ALL ON FUNCTION public.event_categories_reorder(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.event_categories_reorder(jsonb) TO service_role;

-- Supprimer une catégorie jamais utilisée. Utilisée par un événement, quel que soit son statut : CATEGORY_USED (la masquer).
CREATE OR REPLACE FUNCTION public.event_category_delete(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_refusal jsonb := private.event_category_actor_refusal(p, true);
    v_used    integer;
    c         public.event_categories%ROWTYPE;
BEGIN
    IF v_refusal IS NOT NULL THEN RETURN v_refusal; END IF;
    PERFORM pg_advisory_xact_lock(hashtext('public.event_categories'));
    -- Un événement en cours d'enregistrement tient la ligne (FOR KEY SHARE, event_create et event_update) : on l'attend
    SELECT * INTO c FROM public.event_categories x WHERE x.id = p->>'id' FOR UPDATE;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_FOUND', 'message', 'Cette catégorie n’existe plus : rechargez la page.');
    END IF;
    SELECT count(*)::integer INTO v_used FROM public.events e WHERE e.category = c.id;
    IF v_used > 0 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'CATEGORY_USED', 'events_total', v_used,
            'message', format('%s : cette catégorie ne peut pas être supprimée. Masquez-la pour ne plus la proposer.',
                              CASE WHEN v_used = 1 THEN 'Un événement l’utilise' ELSE v_used || ' événements l’utilisent' END));
    END IF;
    IF c.is_visible AND NOT EXISTS (SELECT 1 FROM public.event_categories x WHERE x.is_visible AND x.id <> c.id) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'LAST_VISIBLE',
                                  'message', 'Gardez au moins une catégorie visible : sans elle, aucun événement ne pourrait être créé.');
    END IF;
    DELETE FROM public.event_categories x WHERE x.id = c.id;
    UPDATE public.event_categories x
       SET sort_order = s.rn
      FROM (SELECT y.id, row_number() OVER (ORDER BY y.sort_order, y.id)::integer AS rn FROM public.event_categories y) s
     WHERE x.id = s.id AND x.sort_order <> s.rn;
    PERFORM private.event_category_log(v_actor, 'EVENT_CATEGORY_DELETED', c.id, c.name, to_jsonb(c), NULL);
    RETURN jsonb_build_object('ok', true, 'id', c.id, 'photo_url', c.photo_url);
END;
$$;
REVOKE ALL ON FUNCTION public.event_category_delete(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.event_category_delete(jsonb) TO service_role;

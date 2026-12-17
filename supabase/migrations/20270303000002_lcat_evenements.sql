-- ============================================================================
-- EVENT VILLAGE — LOT « CATÉGORIES », migration 02 : création et modification d'un événement lisent la table
-- ============================================================================
--  1. event_create : recopie de 20261119000005_f2b_zones_creation.sql (dernière définition) ; la catégorie est un texte,
--     refusée si elle n'existe pas ou n'est plus visible.
--  2. event_update : recopie de 20261201000007_l11c_cv_correctifs.sql (dernière définition) ; même contrôle quand la catégorie
--     CHANGE ; inchangée, elle est gardée même masquée depuis. La catégorie reste figée après la première vente.
--  3. storage_public_citations : recopie de 20270215000004_l13e_photos_citees.sql (dernière définition) ; les photos des
--     catégories comptent comme citées (la purge du stockage ne les efface jamais).
-- Chaque ligne des définitions d'origine est gardée dans le même ordre, sauf les lignes déclarées dans
-- tests/helpers/recopies-declarees.ts. Sans BEGIN ni COMMIT ; rejouable ; droits gardés (idempotents).
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. Création
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.event_create(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor uuid := public.try_uuid(p->>'actor_id');
    v_ev jsonb := p->'event';
    v_cats jsonb := COALESCE(p->'ticket_categories', '[]'::jsonb);
    -- Finition 2b (B) : portes et zones réglées dès la création (catégories désignées par leur ordre)
    v_zones_in jsonb := p->'zones';
    v_resolved jsonb;
    v_zone_refusal jsonb;
    v_zone_result jsonb;
    v_detail text;
    v_cat_id uuid;
    v_cat_ids uuid[] := ARRAY[]::uuid[];
    v_zone_count integer := 0;
    z jsonb;
    r jsonb;
    i integer;
    j integer;
    v_partner record;
    v_key text;
    v_title text;
    v_category text;
    v_description text;
    v_start_date date;
    v_start_time time;
    v_end_date date;
    v_end_time time;
    v_location text;
    v_city text;
    v_lat double precision;
    v_lng double precision;
    v_image text;
    v_capacity integer;
    v_program jsonb;
    v_practical jsonb;
    v_start timestamptz;
    v_end timestamptz;
    v_cat jsonb;
    v_norm jsonb;
    v_idx integer;
    v_names text[] := ARRAY[]::text[];
    v_normalized jsonb := '[]'::jsonb;
    v_active_sum integer := 0;
    v_slug text;
    v_event_id uuid;
    v_row jsonb;
    v_refusal jsonb;
BEGIN
    -- Finition 2a (1a) : fiche SUSPENDU, événements en lecture seule pour la partenaire (l'admin events.write garde ses actions)
    IF public.partner_actor_suspended(public.try_uuid(p->>'actor_id')) THEN
        RETURN public.event_edit_refusal('PARTNER_SUSPENDED', 'Votre compte organisateur est suspendu : vos événements ne sont plus modifiables. Contactez le support.');
    END IF;
    IF v_actor IS NULL THEN
        RETURN public.event_edit_refusal('PARTNER_NOT_FOUND', 'Seul un organisateur disposant d''un profil partenaire peut créer un événement.');
    END IF;
    SELECT pa.id, pa.status::text AS status, u.status::text AS user_status INTO v_partner
      FROM public.partners pa JOIN public.users u ON u.id = pa.user_id
     WHERE pa.user_id = v_actor;
    IF NOT FOUND THEN
        RETURN public.event_edit_refusal('PARTNER_NOT_FOUND', 'Seul un organisateur disposant d''un profil partenaire peut créer un événement.');
    END IF;
    IF v_partner.user_status <> 'ACTIF' THEN
        RETURN public.event_edit_refusal('ACCOUNT_NOT_ACTIVE', 'Votre compte n''est pas actif.');
    END IF;
    IF v_partner.status <> 'VALIDE' THEN
        RETURN public.event_edit_refusal('PARTNER_NOT_VALIDATED', 'Votre profil d''organisateur doit être validé avant de créer un événement.');
    END IF;

    IF v_ev IS NULL OR jsonb_typeof(v_ev) <> 'object' THEN
        RETURN public.event_edit_refusal('INVALID_INPUT', 'Les informations de l''événement sont illisibles.');
    END IF;
    IF jsonb_typeof(v_cats) <> 'array' OR jsonb_array_length(v_cats) > 50 THEN
        RETURN public.event_edit_refusal('INVALID_INPUT', 'Les catégories de billets sont illisibles (50 au plus).', 'ticket_categories');
    END IF;
    SELECT k INTO v_key FROM jsonb_object_keys(v_ev) AS k
     WHERE k <> ALL (ARRAY['title', 'category', 'description', 'start_date', 'start_time', 'end_date', 'end_time', 'location', 'city',
                           'latitude', 'longitude', 'image_url', 'capacity', 'program', 'practical_info'])
     ORDER BY k LIMIT 1;
    IF v_key IS NOT NULL THEN
        RETURN public.event_edit_refusal('FIELD_NOT_EDITABLE', 'Ce champ ne peut pas être fourni à la création d''un événement.', v_key);
    END IF;

    BEGIN
        v_title := btrim(v_ev->>'title');
        v_key := 'category';
        v_category := NULLIF(btrim(COALESCE(v_ev->>'category', '')), '');
        v_key := NULL;
        v_description := NULLIF(btrim(COALESCE(v_ev->>'description', '')), '');
        v_start_date := (v_ev->>'start_date')::date;
        v_start_time := (v_ev->>'start_time')::time;
        v_end_date := NULLIF(v_ev->>'end_date', '')::date;
        v_end_time := NULLIF(v_ev->>'end_time', '')::time;
        v_location := btrim(v_ev->>'location');
        v_city := btrim(v_ev->>'city');
        v_lat := (v_ev->>'latitude')::double precision;
        v_lng := (v_ev->>'longitude')::double precision;
        v_image := NULLIF(btrim(COALESCE(v_ev->>'image_url', '')), '');
        v_capacity := (v_ev->>'capacity')::integer;
    EXCEPTION WHEN invalid_text_representation OR invalid_datetime_format OR datetime_field_overflow OR numeric_value_out_of_range THEN
        IF v_key = 'category' THEN
            RETURN public.event_edit_refusal('INVALID_INPUT', 'Choisissez un type d''événement dans la liste.', 'category');
        END IF;
        RETURN public.event_edit_refusal('INVALID_INPUT', 'Une valeur de l''événement est illisible.');
    END;
    v_program := COALESCE(v_ev->'program', '[]'::jsonb);
    v_practical := COALESCE(v_ev->'practical_info', '{}'::jsonb);

    -- Finition 2a (3) : position du lieu, latitude et longitude ensemble ou aucune, au Sénégal (contrôlée en premier)
    v_refusal := public.event_position_refusal(v_lat, v_lng);
    IF v_refusal IS NOT NULL THEN
        RETURN v_refusal;
    END IF;

    IF v_title IS NULL OR char_length(v_title) < 3 OR char_length(v_title) > 120 THEN
        RETURN public.event_edit_refusal('INVALID_INPUT', 'Le titre compte de 3 à 120 caractères.', 'title');
    END IF;
    IF v_category IS NULL THEN
        RETURN public.event_edit_refusal('INVALID_INPUT', 'Choisissez un type d''événement dans la liste.', 'category');
    END IF;
    -- Lot « Catégories » : la catégorie existe et est visible ; tenue jusqu'à la fin de la création (une suppression attend)
    PERFORM 1 FROM public.event_categories ec WHERE ec.id = v_category AND ec.is_visible FOR KEY SHARE;
    IF NOT FOUND THEN
        RETURN public.event_edit_refusal('INVALID_INPUT', 'Ce type d''événement n''est plus proposé : choisissez-en un autre dans la liste.', 'category');
    END IF;
    IF v_description IS NOT NULL AND char_length(v_description) > 5000 THEN
        RETURN public.event_edit_refusal('INVALID_INPUT', 'La description ne dépasse pas 5 000 caractères.', 'description');
    END IF;
    IF v_location IS NULL OR char_length(v_location) < 2 OR char_length(v_location) > 200 THEN
        RETURN public.event_edit_refusal('INVALID_INPUT', 'Le lieu compte de 2 à 200 caractères.', 'location');
    END IF;
    IF v_city IS NULL OR char_length(v_city) < 2 OR char_length(v_city) > 80 THEN
        RETURN public.event_edit_refusal('INVALID_INPUT', 'La ville compte de 2 à 80 caractères.', 'city');
    END IF;
    IF v_capacity IS NOT NULL AND (v_capacity < 1 OR v_capacity > 100000) THEN
        RETURN public.event_edit_refusal('INVALID_INPUT', 'La jauge est un nombre entier de 1 à 100 000.', 'capacity');
    END IF;
    IF NOT public.event_poster_path_ok(v_image, v_partner.id) THEN
        RETURN public.event_edit_refusal('IMAGE_ORIGIN_INVALID', 'L''affiche doit être déposée depuis le formulaire de l''événement.', 'image_url');
    END IF;
    IF jsonb_typeof(v_program) <> 'array' OR jsonb_array_length(v_program) > 50 THEN
        RETURN public.event_edit_refusal('INVALID_INPUT', 'Le programme compte 50 lignes au plus.', 'program');
    END IF;
    IF jsonb_typeof(v_practical) <> 'object' THEN
        RETURN public.event_edit_refusal('INVALID_INPUT', 'Les informations pratiques sont illisibles.', 'practical_info');
    END IF;

    IF v_end_time IS NOT NULL AND v_end_date IS NULL THEN
        RETURN public.event_edit_refusal('END_DATE_REQUIRED', 'Indiquez la date de fin pour l''heure de fin saisie.', 'end_date');
    END IF;
    v_start := (v_start_date + v_start_time) AT TIME ZONE 'Africa/Dakar';
    IF v_start <= now() THEN
        RETURN public.event_edit_refusal('EVENT_START_PAST', 'Le début de l''événement doit être dans le futur (heure de Dakar).', 'start_date');
    END IF;
    v_end := public.event_end_from_v2(v_start_date, v_start_time, v_end_date, v_end_time);
    IF v_end_date IS NOT NULL AND v_end <= v_start THEN
        RETURN public.event_edit_refusal('EVENT_END_BEFORE_START', 'La fin de l''événement doit être postérieure à son début.',
                                         CASE WHEN v_end_time IS NOT NULL THEN 'end_time' ELSE 'end_date' END);
    END IF;

    -- Catégories : toutes contrôlées avant la moindre écriture (tout ou rien)
    FOR v_cat, v_idx IN SELECT x.e, (x.o - 1)::int FROM jsonb_array_elements(v_cats) WITH ORDINALITY AS x(e, o) LOOP
        v_norm := public.ticket_category_normalize(v_cat, v_end, format('ticket_categories.%s.', v_idx));
        IF (v_norm->>'ok')::boolean IS NOT TRUE THEN
            RETURN v_norm;
        END IF;
        IF lower(v_norm->>'name') = ANY (v_names) THEN
            RETURN public.event_edit_refusal('CATEGORY_NAME_TAKEN',
                format('Deux catégories portent le nom « %s » : chaque nom doit être unique.', v_norm->>'name'),
                format('ticket_categories.%s.name', v_idx));
        END IF;
        v_names := array_append(v_names, lower(v_norm->>'name'));
        IF (v_norm->>'is_active')::boolean THEN
            v_active_sum := v_active_sum + (v_norm->>'total_quantity')::integer;
        END IF;
        v_normalized := v_normalized || jsonb_build_array(v_norm);
    END LOOP;
    IF v_capacity IS NOT NULL AND v_active_sum > v_capacity THEN
        RETURN public.event_edit_refusal('QUOTA_ABOVE_CAPACITY',
            format('La somme des quotas des catégories actives (%s) dépasse la jauge (%s).', v_active_sum, v_capacity), 'capacity');
    END IF;

    -- Finition 2b (B) : forme des zones de la création, avant toute écriture. Chaque zone désigne ses catégories par leur
    -- ordre dans ticket_categories (category_refs : 0 pour la première) ; les règles des zones sont celles de
    -- event_zones_save (fonctions communes event_zones_form_refusal et event_zones_write), appliquées une fois les
    -- catégories insérées.
    IF v_zones_in IS NOT NULL AND jsonb_typeof(v_zones_in) <> 'null' THEN
        IF jsonb_typeof(v_zones_in) <> 'array' THEN
            RETURN public.event_edit_refusal('INVALID_INPUT', 'Les portes et les zones sont illisibles.', 'zones');
        END IF;
        FOR i IN 0 .. jsonb_array_length(v_zones_in) - 1 LOOP
            z := v_zones_in->i;
            IF jsonb_typeof(z) <> 'object' OR jsonb_typeof(z->'category_refs') IS DISTINCT FROM 'array' THEN
                RETURN public.event_edit_refusal('INVALID_INPUT', 'Les portes et les zones sont illisibles.', 'zones.' || i);
            END IF;
            FOR j IN 0 .. jsonb_array_length(z->'category_refs') - 1 LOOP
                r := z->'category_refs'->j;
                IF jsonb_typeof(r) <> 'number' OR r::text !~ '^[0-9]{1,2}$' OR r::text::integer >= jsonb_array_length(v_normalized) THEN
                    RETURN public.event_edit_refusal('INVALID_INPUT', 'Une zone cite une catégorie de billets inconnue.', 'zones.' || i || '.category_refs');
                END IF;
            END LOOP;
        END LOOP;
        v_zone_count := jsonb_array_length(v_zones_in);
    END IF;

    v_slug := btrim(regexp_replace(lower(v_title), '[^a-z0-9]+', '-', 'g'), '-');
    IF v_slug = '' THEN v_slug := 'evenement'; END IF;
    v_slug := left(v_slug, 60) || '-' || substr(replace(gen_random_uuid()::text, '-', ''), 1, 10);

    -- Finition 2b (B) : écritures dans un bloc ; un refus des zones annule l'événement et ses catégories (sous-transaction
    -- du bloc), puis le refus est rendu tel quel
    BEGIN
    -- Statut forcé à BROUILLON par trg_events_force_draft, historique NULL → BROUILLON par trg_events_log_creation
    INSERT INTO public.events (partner_id, title, slug, category, description, start_date, start_time, end_date, end_time,
                               location, city, latitude, longitude, image_url, gallery_urls, capacity, program, practical_info, services)
    VALUES (v_partner.id, v_title, v_slug, v_category, v_description, v_start_date, v_start_time, v_end_date, v_end_time,
            v_location, v_city, v_lat, v_lng, v_image, '{}', v_capacity, v_program, v_practical,
            '{"ticketing": true, "tableBooking": false, "communication": false}'::jsonb)
    RETURNING id INTO v_event_id;

    -- Finition 2b (A) : catégories insérées une par une, dans l'ordre reçu, avec leur couleur au contrôle et leur consigne
    -- d'entrée (couleur absente : posée par la base)
    FOR v_cat IN SELECT x.e FROM jsonb_array_elements(v_normalized) WITH ORDINALITY AS x(e, o) ORDER BY x.o LOOP
        INSERT INTO public.ticket_categories (event_id, name, description, price, total_quantity, sold_quantity, max_per_order,
                                              sale_start, sale_end, sale_online, sale_counter, is_active, scan_color, entry_instruction)
        VALUES (v_event_id, v_cat->>'name', v_cat->>'description', (v_cat->>'price')::numeric, (v_cat->>'total_quantity')::integer, 0,
                (v_cat->>'max_per_order')::integer, (v_cat->>'sale_start')::timestamptz, (v_cat->>'sale_end')::timestamptz,
                (v_cat->>'sale_online')::boolean, (v_cat->>'sale_counter')::boolean, (v_cat->>'is_active')::boolean,
                v_cat->>'scan_color', v_cat->>'entry_instruction')
        RETURNING id INTO v_cat_id;
        v_cat_ids := v_cat_ids || v_cat_id;
    END LOOP;

    -- Finition 2b (B) : zones APRÈS les catégories (sinon trg_ticket_categories_zone_admit admettrait chaque catégorie
    -- dans chaque zone d'entrée) ; mêmes règles que l'enregistrement des zones
    IF v_zone_count > 0 THEN
        SELECT jsonb_agg(jsonb_build_object(
                   'name', x.zone_in->'name', 'kind', x.zone_in->'kind', 'position', x.zone_in->'position',
                   'category_ids', (SELECT COALESCE(jsonb_agg(to_jsonb(v_cat_ids[(c.ref_txt)::integer + 1]) ORDER BY c.ref_pos), '[]'::jsonb)
                                      FROM jsonb_array_elements_text(x.zone_in->'category_refs') WITH ORDINALITY AS c(ref_txt, ref_pos)),
                   'gates', x.zone_in->'gates') ORDER BY x.zone_pos)
          INTO v_resolved
          FROM jsonb_array_elements(v_zones_in) WITH ORDINALITY AS x(zone_in, zone_pos);
        v_zone_refusal := public.event_zones_form_refusal(v_resolved);
        IF v_zone_refusal IS NULL THEN
            v_zone_result := public.event_zones_write(v_event_id, v_actor, v_resolved, TRUE);
            IF (v_zone_result->>'ok')::boolean IS NOT TRUE THEN
                v_zone_refusal := v_zone_result;
            END IF;
        END IF;
        IF v_zone_refusal IS NOT NULL THEN
            RAISE EXCEPTION 'EVENT_ZONES_REFUSED' USING ERRCODE = 'EVZ22', DETAIL = v_zone_refusal::text;
        END IF;
    END IF;

    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
    VALUES (v_actor, 'PARTENAIRE', 'EVENT_CREATED', 'EVENT', v_event_id,
            jsonb_build_object('categories', jsonb_array_length(v_normalized), 'zones', v_zone_count));
    EXCEPTION WHEN SQLSTATE 'EVZ22' THEN
        GET STACKED DIAGNOSTICS v_detail = PG_EXCEPTION_DETAIL;
        RETURN v_detail::jsonb;
    END;

    SELECT to_jsonb(ev) INTO v_row FROM public.events ev WHERE ev.id = v_event_id;
    RETURN jsonb_build_object('ok', true, 'event_id', v_event_id, 'event', v_row);
END;
$$;
REVOKE ALL ON FUNCTION public.event_create(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.event_create(jsonb) TO service_role;

-- ----------------------------------------------------------------------------
-- 2. Modification
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.event_update(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_event uuid := public.try_uuid(p->>'event_id');
    v_actor uuid := public.try_uuid(p->>'actor_id');
    v_patch jsonb := p->'patch';
    v_expected timestamptz;
    e public.events%ROWTYPE;
    a record;
    v_key text;
    v_forbidden text[] := ARRAY['status', 'services', 'gallery_urls', 'ticket_categories', 'slug', 'partner_id', 'is_featured',
                                'featured_until', 'id', 'created_at', 'updated_at'];
    v_allowed text[] := ARRAY['title', 'category', 'description', 'start_date', 'start_time', 'end_date', 'end_time', 'location',
                              'city', 'latitude', 'longitude', 'image_url', 'capacity', 'program', 'practical_info'];
    n_title text;
    n_category text;
    n_description text;
    n_start_date date;
    n_start_time time;
    n_end_date date;
    n_end_time time;
    n_location text;
    n_city text;
    n_lat double precision;
    n_lng double precision;
    n_image text;
    n_capacity integer;
    n_program jsonb;
    n_practical jsonb;
    v_post boolean;
    v_has_sales boolean;
    v_start_changed boolean;
    v_dates_changed boolean;
    v_new_start timestamptz;
    v_old_start timestamptz;
    v_old_end timestamptz;
    v_new_end timestamptz;
    v_engaged integer;
    v_quota integer;
    v_late jsonb;
    v_late_names text;
    v_changed text[] := ARRAY[]::text[];
    v_labels text[] := ARRAY[]::text[];
    v_sms boolean := false;
    v_holders uuid[];
    v_notified integer := 0;
    v_phones integer := 0;
    v_sms_queued integer := 0;
    v_version integer;
    v_row jsonb;
    v_holder uuid;
    v_nkey text;
    v_data jsonb;
    v_hdata jsonb;
    v_drop text[] := ARRAY['migrated_from'];
    v_pending_id uuid;
    v_pending_data jsonb;
    v_urgent boolean := false;
    v_due timestamptz;
    v_ch text;
    n record;
    v_refusal jsonb;
    -- Correctifs de la contre-vérification (T3, T4) : avis de lieu
    v_ann_lat double precision;
    v_ann_lng double precision;
    v_last_sent timestamptz;
    v_held_before text[];
    v_moved boolean := false;
    v_place text[];
    v_held text[] := ARRAY[]::text[];
    v_notify jsonb;
    v_place_at timestamptz;
    -- Finition 2b (D) : cadence des avis de lieu et de date ; heure réelle et nombre de SMS de l'avis
    v_hold_until timestamptz;
    v_notice_at timestamptz;
    v_notice_held boolean := false;
    v_notice_recipients integer := 0;
BEGIN
    -- Finition 2a (1a) : fiche SUSPENDU, événements en lecture seule pour la partenaire (l'admin events.write garde ses actions)
    IF public.partner_owner_suspended(public.try_uuid(p->>'event_id'), public.try_uuid(p->>'actor_id')) THEN
        RETURN public.event_edit_refusal('PARTNER_SUSPENDED', 'Votre compte organisateur est suspendu : vos événements ne sont plus modifiables. Contactez le support.');
    END IF;
    IF v_event IS NULL THEN
        RETURN public.event_edit_refusal('EVENT_NOT_FOUND', 'Événement introuvable.');
    END IF;
    IF v_patch IS NULL OR jsonb_typeof(v_patch) <> 'object' THEN
        RETURN public.event_edit_refusal('INVALID_INPUT', 'Les modifications de l''événement sont illisibles.');
    END IF;
    BEGIN
        v_expected := (p->>'expected_updated_at')::timestamptz;
    EXCEPTION WHEN invalid_text_representation OR invalid_datetime_format OR datetime_field_overflow THEN
        v_expected := NULL;
    END;
    IF v_expected IS NULL THEN
        RETURN public.event_edit_refusal('EXPECTED_VERSION_REQUIRED', 'Version de l''événement manquante : rechargez la page puis recommencez.');
    END IF;

    SELECT * INTO e FROM public.events WHERE id = v_event FOR NO KEY UPDATE;
    IF NOT FOUND THEN
        RETURN public.event_edit_refusal('EVENT_NOT_FOUND', 'Événement introuvable.');
    END IF;
    SELECT * INTO a FROM public.event_actor_profile(v_event, v_actor);
    IF NOT a.is_owner THEN
        IF a.is_staff THEN
            RETURN public.event_edit_refusal('ADMIN_CANNOT_EDIT', 'Seul l''organisateur modifie son événement ; l''administration agit par les changements de statut.');
        END IF;
        RETURN public.event_edit_refusal('EVENT_NOT_FOUND', 'Événement introuvable.');
    END IF;
    IF NOT a.is_active THEN
        RETURN public.event_edit_refusal('ACCOUNT_NOT_ACTIVE', 'Votre compte n''est pas actif.');
    END IF;

    SELECT k INTO v_key FROM jsonb_object_keys(v_patch) AS k
     WHERE k = ANY (v_forbidden) OR k <> ALL (v_allowed)
     ORDER BY k LIMIT 1;
    IF v_key IS NOT NULL THEN
        RETURN public.event_edit_refusal('FIELD_NOT_EDITABLE', 'Ce champ ne se modifie pas depuis le formulaire de l''événement.', v_key);
    END IF;

    IF e.status::text = 'EN_ATTENTE' THEN
        RETURN public.event_edit_refusal('WITHDRAW_TO_EDIT', 'L''événement est en cours de validation : retirez-le de la validation pour le modifier.');
    END IF;
    IF e.status::text IN ('TERMINE', 'ANNULE') THEN
        RETURN public.event_edit_refusal('EVENT_LOCKED', 'Un événement terminé ou annulé ne peut plus être modifié.');
    END IF;
    IF e.updated_at IS DISTINCT FROM v_expected THEN
        RETURN public.event_edit_refusal('EDIT_CONFLICT', 'L''événement a été modifié entre-temps : rechargez la page pour voir la dernière version.');
    END IF;
    v_post := e.status::text IN ('VALIDE', 'PUBLIE', 'SUSPENDU');
    -- Correctifs de la contre-vérification (T3, T4) : position annoncée, départ du dernier avis de lieu et retenue de
    -- l'événement, verrouillés jusqu'à la fin de la modification (l'envoyeur les met à jour au départ d'un avis)
    IF v_post THEN
        INSERT INTO public.event_place_notices (event_id) VALUES (v_event) ON CONFLICT (event_id) DO NOTHING;
        SELECT pn.announced_latitude, pn.announced_longitude, pn.last_sent_at, pn.held_fields
          INTO v_ann_lat, v_ann_lng, v_last_sent, v_held_before
          FROM public.event_place_notices pn
         WHERE pn.event_id = v_event
           FOR UPDATE;
        -- Contre-vérification 2b (4d) : un SMS d'avis en cours d'envoi (réservé par l'envoyeur, SENDING, marqué SENT
        -- seulement en fin de lot) compte comme parti à son heure de réservation
        v_last_sent := GREATEST(v_last_sent,
                                (SELECT max(o.claimed_at) FROM public.notification_outbox o
                                  WHERE o.event_id = v_event AND o.type = 'EVENT_CHANGED' AND o.channel = 'SMS'
                                    AND o.status = 'SENDING'));
        -- Aucune position annoncée (événement validé sans repère) : le repère actuel en tient lieu
        IF v_ann_lat IS NULL OR v_ann_lng IS NULL THEN
            v_ann_lat := e.latitude;
            v_ann_lng := e.longitude;
        END IF;
    END IF;

    -- Nouvelles valeurs (colonnes absentes du patch : inchangées)
    n_title := e.title; n_category := e.category; n_description := e.description;
    n_start_date := e.start_date; n_start_time := e.start_time; n_end_date := e.end_date; n_end_time := e.end_time;
    n_location := e.location; n_city := e.city; n_lat := e.latitude; n_lng := e.longitude; n_image := e.image_url;
    n_capacity := e.capacity; n_program := e.program; n_practical := e.practical_info;
    BEGIN
        IF v_patch ? 'title' THEN n_title := btrim(v_patch->>'title'); END IF;
        v_key := 'category';
        IF v_patch ? 'category' THEN n_category := NULLIF(btrim(COALESCE(v_patch->>'category', '')), ''); END IF;
        v_key := NULL;
        IF v_patch ? 'description' THEN n_description := NULLIF(btrim(COALESCE(v_patch->>'description', '')), ''); END IF;
        IF v_patch ? 'start_date' THEN n_start_date := (v_patch->>'start_date')::date; END IF;
        IF v_patch ? 'start_time' THEN n_start_time := (v_patch->>'start_time')::time; END IF;
        IF v_patch ? 'end_date' THEN n_end_date := NULLIF(v_patch->>'end_date', '')::date; END IF;
        IF v_patch ? 'end_time' THEN n_end_time := NULLIF(v_patch->>'end_time', '')::time; END IF;
        IF v_patch ? 'location' THEN n_location := btrim(v_patch->>'location'); END IF;
        IF v_patch ? 'city' THEN n_city := btrim(v_patch->>'city'); END IF;
        IF v_patch ? 'latitude' THEN n_lat := (v_patch->>'latitude')::double precision; END IF;
        IF v_patch ? 'longitude' THEN n_lng := (v_patch->>'longitude')::double precision; END IF;
        IF v_patch ? 'image_url' THEN n_image := NULLIF(btrim(COALESCE(v_patch->>'image_url', '')), ''); END IF;
        IF v_patch ? 'capacity' THEN n_capacity := (v_patch->>'capacity')::integer; END IF;
    EXCEPTION WHEN invalid_text_representation OR invalid_datetime_format OR datetime_field_overflow OR numeric_value_out_of_range THEN
        IF v_key = 'category' THEN
            RETURN public.event_edit_refusal('INVALID_INPUT', 'Choisissez un type d''événement dans la liste.', 'category');
        END IF;
        RETURN public.event_edit_refusal('INVALID_INPUT', 'Une valeur modifiée est illisible.');
    END;
    IF v_patch ? 'program' THEN
        n_program := CASE jsonb_typeof(v_patch->'program') WHEN 'array' THEN v_patch->'program' WHEN 'null' THEN '[]'::jsonb END;
        IF n_program IS NULL OR jsonb_array_length(n_program) > 50 THEN
            RETURN public.event_edit_refusal('INVALID_INPUT', 'Le programme compte 50 lignes au plus.', 'program');
        END IF;
    END IF;
    IF v_patch ? 'practical_info' THEN
        n_practical := CASE jsonb_typeof(v_patch->'practical_info') WHEN 'object' THEN v_patch->'practical_info' WHEN 'null' THEN '{}'::jsonb END;
        IF n_practical IS NULL THEN
            RETURN public.event_edit_refusal('INVALID_INPUT', 'Les informations pratiques sont illisibles.', 'practical_info');
        END IF;
    END IF;
    -- Heure renvoyée par le formulaire en HH:mm : identique à la minute près = inchangée (R29)
    IF n_start_time IS NOT NULL AND e.start_time IS NOT NULL AND to_char(n_start_time, 'HH24:MI') = to_char(e.start_time, 'HH24:MI') THEN
        n_start_time := e.start_time;
    END IF;
    IF n_end_time IS NOT NULL AND e.end_time IS NOT NULL AND to_char(n_end_time, 'HH24:MI') = to_char(e.end_time, 'HH24:MI') THEN
        n_end_time := e.end_time;
    END IF;

    -- Défense : bornes de F1 (déjà contrôlées par le schéma partagé), sur les seuls champs envoyés
    IF v_patch ? 'title' AND (n_title IS NULL OR char_length(n_title) < 3 OR char_length(n_title) > 120) THEN
        RETURN public.event_edit_refusal('INVALID_INPUT', 'Le titre compte de 3 à 120 caractères.', 'title');
    END IF;
    IF v_patch ? 'category' AND n_category IS NULL THEN
        RETURN public.event_edit_refusal('INVALID_INPUT', 'Choisissez un type d''événement dans la liste.', 'category');
    END IF;
    -- Lot « Catégories » : une catégorie CHANGÉE existe et est visible ; inchangée, elle est gardée même masquée depuis
    IF n_category IS DISTINCT FROM e.category THEN
        PERFORM 1 FROM public.event_categories ec WHERE ec.id = n_category AND ec.is_visible FOR KEY SHARE;
        IF NOT FOUND THEN
            RETURN public.event_edit_refusal('INVALID_INPUT', 'Ce type d''événement n''est plus proposé : choisissez-en un autre dans la liste.', 'category');
        END IF;
    END IF;
    IF v_patch ? 'description' AND n_description IS NOT NULL AND char_length(n_description) > 5000 THEN
        RETURN public.event_edit_refusal('INVALID_INPUT', 'La description ne dépasse pas 5 000 caractères.', 'description');
    END IF;
    IF v_patch ? 'location' AND (n_location IS NULL OR char_length(n_location) < 2 OR char_length(n_location) > 200) THEN
        RETURN public.event_edit_refusal('INVALID_INPUT', 'Le lieu compte de 2 à 200 caractères.', 'location');
    END IF;
    IF v_patch ? 'city' AND (n_city IS NULL OR char_length(n_city) < 2 OR char_length(n_city) > 80) THEN
        RETURN public.event_edit_refusal('INVALID_INPUT', 'La ville compte de 2 à 80 caractères.', 'city');
    END IF;
    IF n_start_date IS NULL OR n_start_time IS NULL THEN
        RETURN public.event_edit_refusal('INVALID_INPUT', 'La date et l''heure de début sont obligatoires.', 'start_date');
    END IF;
    -- Finition 2a (3) : position du lieu. Latitude et longitude voyagent ensemble, au Sénégal ; une fois l'événement
    -- validé, le repère se déplace mais ne se retire plus. Un événement ancien sans position reste modifiable tant que la
    -- modification ne touche pas la position.
    IF (v_patch ? 'latitude') <> (v_patch ? 'longitude') THEN
        RETURN public.event_edit_refusal('POSITION_INCOMPLETE', 'La position du lieu est incomplète : touchez la carte pour placer le repère.',
                                         CASE WHEN v_patch ? 'latitude' THEN 'longitude' ELSE 'latitude' END);
    END IF;
    IF v_patch ? 'latitude' THEN
        v_refusal := public.event_position_refusal(n_lat, n_lng);
        IF v_refusal IS NOT NULL THEN
            RETURN v_refusal;
        END IF;
        IF v_post AND n_lat IS NULL AND e.latitude IS NOT NULL THEN
            RETURN public.event_edit_refusal('POSITION_REQUIRED', 'Le repère du lieu ne peut plus être retiré après la validation : déplacez-le si le lieu change.', 'latitude');
        END IF;
    END IF;
    IF n_capacity IS NOT NULL AND (n_capacity < 1 OR n_capacity > 100000) THEN
        RETURN public.event_edit_refusal('INVALID_INPUT', 'La jauge est un nombre entier de 1 à 100 000.', 'capacity');
    END IF;
    IF n_image IS DISTINCT FROM e.image_url AND NOT public.event_poster_path_ok(n_image, e.partner_id) THEN
        RETURN public.event_edit_refusal('IMAGE_ORIGIN_INVALID', 'L''affiche doit être déposée depuis le formulaire de l''événement.', 'image_url');
    END IF;

    -- Dates (Africa/Dakar) : début dans le futur s'il change, fin après le début
    v_start_changed := n_start_date IS DISTINCT FROM e.start_date OR n_start_time IS DISTINCT FROM e.start_time;
    v_dates_changed := v_start_changed OR n_end_date IS DISTINCT FROM e.end_date OR n_end_time IS DISTINCT FROM e.end_time;
    IF n_end_time IS NOT NULL AND n_end_date IS NULL THEN
        RETURN public.event_edit_refusal('END_DATE_REQUIRED', 'Indiquez la date de fin pour l''heure de fin saisie.', 'end_date');
    END IF;
    v_new_start := (n_start_date + n_start_time) AT TIME ZONE 'Africa/Dakar';
    v_old_start := (e.start_date + e.start_time) AT TIME ZONE 'Africa/Dakar';
    IF v_start_changed AND v_new_start <= now() THEN
        RETURN public.event_edit_refusal('EVENT_START_PAST', 'Le nouveau début de l''événement doit être dans le futur (heure de Dakar).', 'start_date');
    END IF;
    -- Lot 9 bis (R16, B47, X7) : fin par event_end_from_v2 (M08), même règle que event_end_at (sans fin : début + 6 h)
    v_old_end := public.event_end_from_v2(e.start_date, e.start_time, e.end_date, e.end_time);
    v_new_end := public.event_end_from_v2(n_start_date, n_start_time, n_end_date, n_end_time);
    IF v_dates_changed AND n_end_date IS NOT NULL AND v_new_end <= v_new_start THEN
        RETURN public.event_edit_refusal('EVENT_END_BEFORE_START', 'La fin de l''événement doit être postérieure à son début.',
                                         CASE WHEN n_end_time IS NOT NULL THEN 'end_time' ELSE 'end_date' END);
    END IF;

    PERFORM 1 FROM public.ticket_categories WHERE event_id = v_event ORDER BY id FOR UPDATE;
    v_has_sales := public.event_has_sales(v_event);

    -- Verrouillés dès qu'il y a des ventes : catégorie d'événement, jauge supprimée ou sous vendus + réservés
    IF v_has_sales AND n_category IS DISTINCT FROM e.category THEN
        RETURN public.event_edit_refusal('LOCKED_AFTER_SALES', 'La catégorie de l''événement ne change plus : des billets ont été vendus ou réservés.', 'category');
    END IF;
    IF n_capacity IS DISTINCT FROM e.capacity THEN
        -- Lot 11c-a : la capacité compte les places des tables ; obligatoire dès qu'un type de table existe
        IF n_capacity IS NULL AND EXISTS (SELECT 1 FROM public.ticket_categories c WHERE c.event_id = v_event AND c.kind = 'TABLE') THEN
            RETURN public.event_edit_refusal('CAPACITY_REQUIRED', 'La capacité totale ne peut pas être retirée : l’événement vend des tables.', 'capacity');
        END IF;
        -- Lot 11c-a : vendus, réservés et quotas comptés en places (une table compte ses places)
        SELECT COALESCE(sum((c.sold_quantity + c.held_quantity) * c.seats_per_unit), 0)::int
          INTO v_engaged
          FROM public.ticket_categories c WHERE c.event_id = v_event;
        -- CV 11c-a (T1) : la capacité ne descend pas sous la jauge (catégories arrêtées : places vendues ou en paiement)
        v_quota := private.event_seats_gauge(v_event);
        IF v_has_sales AND n_capacity IS NULL THEN
            RETURN public.event_edit_refusal('LOCKED_AFTER_SALES', 'La jauge ne peut plus être supprimée : des billets ont été vendus ou réservés.', 'capacity');
        END IF;
        IF v_has_sales AND n_capacity < v_engaged THEN
            RETURN public.event_edit_refusal('LOCKED_AFTER_SALES',
                format('La jauge ne peut pas descendre sous %s : billets vendus et paiements en cours compris.', v_engaged), 'capacity');
        END IF;
        -- Refus précis quand des places vendues de catégories arrêtées comptent (sinon le refus d'origine ci-dessous)
        IF n_capacity IS NOT NULL AND n_capacity < v_quota
           AND EXISTS (SELECT 1 FROM public.ticket_categories x WHERE x.event_id = v_event AND NOT x.is_active AND x.sold_quantity + x.held_quantity > 0) THEN
            RETURN public.event_edit_refusal('CAPACITY_BELOW_QUOTAS',
                format('La jauge ne peut pas descendre sous %s places : quantités des catégories actives et places déjà vendues ou en paiement des catégories arrêtées. Baissez d''abord les quotas.', v_quota), 'capacity');
        END IF;
        IF n_capacity IS NOT NULL AND n_capacity < v_quota THEN
            RETURN public.event_edit_refusal('CAPACITY_BELOW_QUOTAS',
                format('La jauge ne peut pas descendre sous la somme des quotas des catégories actives (%s) : baissez d''abord les quotas.', v_quota), 'capacity');
        END IF;
    END IF;

    -- Une fin de vente ne dépasse jamais la fin de l'événement
    IF v_dates_changed THEN
        SELECT jsonb_agg(jsonb_build_object('id', c.id, 'name', c.name, 'sale_end', c.sale_end) ORDER BY c.name, c.id),
               string_agg(format('« %s »', c.name), ', ' ORDER BY c.name, c.id)
          INTO v_late, v_late_names
          FROM public.ticket_categories c
         WHERE c.event_id = v_event AND c.sale_end IS NOT NULL AND c.sale_end > v_new_end;
        IF v_late IS NOT NULL THEN
            RETURN public.event_edit_refusal('SALE_END_AFTER_EVENT',
                format('La fin de vente de %s dépasse la nouvelle fin de l''événement : avancez d''abord la fin de vente.', v_late_names),
                CASE WHEN v_patch ? 'end_time' THEN 'end_time' WHEN v_patch ? 'end_date' THEN 'end_date' ELSE 'start_date' END,
                jsonb_build_object('categories', v_late));
        END IF;
        -- Lot 9 bis (R94, B61) : un début de vente précède toujours la fin de l'événement
        SELECT jsonb_agg(jsonb_build_object('id', c.id, 'name', c.name, 'sale_start', c.sale_start) ORDER BY c.name, c.id)
          INTO v_late
          FROM public.ticket_categories c
         WHERE c.event_id = v_event AND c.sale_start IS NOT NULL AND c.sale_start >= v_new_end;
        IF v_late IS NOT NULL THEN
            RETURN public.event_edit_refusal('SALE_START_AFTER_EVENT', 'Le début de vente doit précéder la fin de l’événement.',
                CASE WHEN v_patch ? 'end_time' THEN 'end_time' WHEN v_patch ? 'end_date' THEN 'end_date' ELSE 'start_date' END,
                jsonb_build_object('categories', v_late));
        END IF;
    END IF;

    -- Champs notifiés (après publication) : titre, dates et heures, lieu, ville, adresse
    IF v_post THEN
        IF n_title IS DISTINCT FROM e.title THEN
            v_changed := array_append(v_changed, 'title'); v_labels := array_append(v_labels, 'le titre');
        END IF;
        IF n_start_date IS DISTINCT FROM e.start_date OR n_end_date IS DISTINCT FROM e.end_date THEN
            IF n_start_date IS DISTINCT FROM e.start_date THEN v_changed := array_append(v_changed, 'start_date'); END IF;
            IF n_end_date IS DISTINCT FROM e.end_date THEN v_changed := array_append(v_changed, 'end_date'); END IF;
            v_labels := array_append(v_labels, 'la date');
        END IF;
        IF n_start_time IS DISTINCT FROM e.start_time OR n_end_time IS DISTINCT FROM e.end_time THEN
            IF n_start_time IS DISTINCT FROM e.start_time THEN v_changed := array_append(v_changed, 'start_time'); END IF;
            IF n_end_time IS DISTINCT FROM e.end_time THEN v_changed := array_append(v_changed, 'end_time'); END IF;
            v_labels := array_append(v_labels, 'l''horaire');
        END IF;
        IF n_location IS DISTINCT FROM e.location OR n_city IS DISTINCT FROM e.city
           OR NULLIF(btrim(COALESCE(n_practical->>'address', '')), '') IS DISTINCT FROM NULLIF(btrim(COALESCE(e.practical_info->>'address', '')), '') THEN
            IF n_location IS DISTINCT FROM e.location THEN v_changed := array_append(v_changed, 'location'); END IF;
            IF n_city IS DISTINCT FROM e.city THEN v_changed := array_append(v_changed, 'city'); END IF;
            IF NULLIF(btrim(COALESCE(n_practical->>'address', '')), '') IS DISTINCT FROM NULLIF(btrim(COALESCE(e.practical_info->>'address', '')), '') THEN
                v_changed := array_append(v_changed, 'address');
            END IF;
            v_labels := array_append(v_labels, 'le lieu');
        END IF;
        -- Finition 2a (3), correctifs de la contre-vérification (T3) : repère à plus de 200 m de la DERNIÈRE POSITION
        -- ANNONCÉE (et non du repère précédent : des petits pas ne contournent plus l'avis) = changement de lieu (mêmes
        -- avis aux détenteurs, mêmes règles d'envoi) ; en deçà, personne n'est prévenu
        v_moved := n_lat IS DISTINCT FROM e.latitude OR n_lng IS DISTINCT FROM e.longitude;
        IF v_moved AND v_ann_lat IS NOT NULL AND v_ann_lng IS NOT NULL AND n_lat IS NOT NULL AND n_lng IS NOT NULL
           AND public.geo_distance_m(v_ann_lat, v_ann_lng, n_lat, n_lng) > 200 THEN
            v_changed := array_append(v_changed, 'position');
            IF NOT ('le lieu' = ANY (v_labels)) THEN
                v_labels := array_append(v_labels, 'le lieu');
            END IF;
        END IF;
        -- Correctifs de la contre-vérification (T4) : repère revenu à moins de 200 m de la position annoncée → l'avis de
        -- lieu encore en attente (et la retenue) perd « position » ; une ligne qui n'a plus rien à dire est annulée
        IF v_moved AND v_ann_lat IS NOT NULL AND v_ann_lng IS NOT NULL AND n_lat IS NOT NULL AND n_lng IS NOT NULL
           AND public.geo_distance_m(v_ann_lat, v_ann_lng, n_lat, n_lng) <= 200 THEN
            PERFORM public.event_place_notice_revert(v_event);
            v_held_before := array_remove(v_held_before, 'position');
        END IF;
        -- Finition 2b (D, E-28) : cadence des avis par SMS de lieu ET de date : au plus un par détenteur et par événement par
        -- heure glissante (départ du dernier avis : event_place_notices.last_sent_at, posé par tout SMS EVENT_CHANGED de
        -- lieu ou de date). Un avis parti il y a moins d'une heure et aucun SMS en attente : les champs de lieu et de date
        -- sont retenus et partent ensemble à l'heure dite (event_place_notices_release, appelée par l'envoyeur) ; le titre
        -- part comme avant. À moins d'une heure du début (ancien ou nouveau) : jamais retenu, l'avis part tout de suite
        -- (event_change_notify plafonne alors à 2 SMS par détenteur depuis le début moins une heure). Une retenue dont
        -- l'heure est passée (pas encore libérée) est jointe à cet avis.
        -- Contre-vérification 2b (4d) : le départ du dernier avis compte les SMS en cours d'envoi (ci-dessus), et un avis
        -- parti ou en cours d'envoi depuis moins d'une heure retient même si d'autres SMS d'avis sont encore en attente
        -- (lot partiellement envoyé : les fusionner renvoyait un SMS 10 minutes après aux détenteurs déjà servis)
        v_urgent := v_old_start < now() + interval '1 hour' OR v_new_start < now() + interval '1 hour';
        v_place := ARRAY(SELECT f FROM unnest(v_changed) AS f
                          WHERE f IN ('location', 'city', 'address', 'position', 'start_date', 'start_time', 'end_date', 'end_time'));
        IF cardinality(v_place) > 0 THEN
            IF NOT v_urgent AND v_last_sent IS NOT NULL AND v_last_sent > now() - interval '1 hour' THEN
                v_held := v_place;
                v_changed := ARRAY(SELECT f FROM unnest(v_changed) AS f WHERE NOT f = ANY (v_place));
                -- Une retenue n'est jamais raccourcie (repoussée au départ d'un SMS réservé plus tôt : notif_place_notice_sent)
                UPDATE public.event_place_notices
                   SET held_fields = ARRAY(SELECT DISTINCT f FROM unnest(held_fields || v_place) AS f ORDER BY f),
                       held_until = GREATEST(held_until, v_last_sent + interval '1 hour'), updated_at = now()
                 WHERE event_id = v_event
                RETURNING held_until INTO v_hold_until;
                IF v_place && ARRAY['location', 'city', 'address', 'position']::text[] THEN
                    v_place_at := v_hold_until;
                END IF;
            ELSIF cardinality(COALESCE(v_held_before, ARRAY[]::text[])) > 0 THEN
                -- Retenue encore là (heure passée, pas encore libérée, ou début à moins d'une heure) : jointe à cet avis
                v_changed := v_changed || ARRAY(SELECT f FROM unnest(v_held_before) AS f WHERE NOT f = ANY (v_changed));
                UPDATE public.event_place_notices SET held_fields = '{}'::text[], held_until = NULL, updated_at = now()
                 WHERE event_id = v_event;
            END IF;
        END IF;
        v_sms := EXISTS (SELECT 1 FROM unnest(v_changed) AS f WHERE f <> 'title');
    END IF;
    v_version := e.notify_version + CASE WHEN cardinality(v_changed) > 0 THEN 1 ELSE 0 END;

    UPDATE public.events
       SET title = n_title, category = n_category, description = n_description,
           start_date = n_start_date, start_time = n_start_time, end_date = n_end_date, end_time = n_end_time,
           location = n_location, city = n_city, latitude = n_lat, longitude = n_lng, image_url = n_image,
           capacity = n_capacity, program = n_program, practical_info = n_practical, notify_version = v_version,
           updated_at = now()
     WHERE id = v_event;

    -- Lot 9 bis (R32, B23) : changement de début journalisé ; le droit au remboursement d'un report se mesure depuis
    -- le début en vigueur à l'achat (ticket_postponement_refund_open, M06). Ordre : events NKU → catégories →
    -- event_start_changes (clé étrangère vers l'événement déjà tenu) → boîte d'envoi.
    IF v_start_changed THEN
        INSERT INTO public.event_start_changes (event_id, old_start_at, new_start_at, actor_id)
        VALUES (v_event, v_old_start, v_new_start, v_actor);
    END IF;

    -- Fonds : une fin qui recule repousse la disponibilité des crédits VENTE pas encore disponibles ; jamais d'avancement
    IF v_new_end > v_old_end THEN
        UPDATE public.finance_ledger l
           SET available_at = GREATEST(l.available_at, public.fin_payout_available_at(l.payment_id))
         WHERE l.entry_type = 'VENTE' AND l.available_at > now()
           AND l.payment_id IN (SELECT py.id FROM public.payments py WHERE py.event_id = v_event);
    END IF;

    -- Porteurs, numéros sans compte et contrôleurs prévenus : event_change_notify (correctifs de la contre-vérification,
    -- T3 et T4 : bloc déplacé de cette fonction, inchangé hormis l'avis de lieu regroupé dans l'application et en push)
    IF cardinality(v_changed) > 0 THEN
        -- Données du modèle EVENT_CHANGED (valeurs d'après la modification, nouvelles valeurs des champs changés)
        v_data := jsonb_strip_nulls(jsonb_build_object(
            'event_id', v_event, 'title', n_title, 'start_at', v_new_start, 'location', n_location, 'city', n_city,
            'changed_fields', to_jsonb(v_changed),
            'new_start_at', CASE WHEN v_start_changed THEN v_new_start END,
            'new_end_at', CASE WHEN 'end_date' = ANY (v_changed) OR 'end_time' = ANY (v_changed) THEN v_new_end END,
            'new_location', CASE WHEN 'location' = ANY (v_changed) THEN n_location END,
            'new_address', CASE WHEN 'address' = ANY (v_changed) THEN NULLIF(btrim(COALESCE(n_practical->>'address', '')), '') END,
            'new_city', CASE WHEN 'city' = ANY (v_changed) THEN n_city END,
            'old_title', CASE WHEN 'title' = ANY (v_changed) THEN e.title END,
            -- Lot 9 bis (R80) : adresse retirée (variante « adresse retirée, lieu … » du SMS)
            'address_cleared', CASE WHEN 'address' = ANY (v_changed)
                                         AND NULLIF(btrim(COALESCE(n_practical->>'address', '')), '') IS NULL THEN true END,
            -- T3 : repère de cet avis ; il devient la position annoncée au départ du SMS
            'new_position', CASE WHEN 'position' = ANY (v_changed) THEN jsonb_build_object('latitude', n_lat, 'longitude', n_lng) END));
        -- Lot 9 bis (R80) : à la fusion, une adresse changée de nouveau remplace l'ancienne (posée ou retirée)
        v_drop := ARRAY['migrated_from']
                  || CASE WHEN 'address' = ANY (v_changed) THEN ARRAY['new_address', 'address_cleared'] ELSE ARRAY[]::text[] END;
        -- Lot 9 bis (B71) : SMS dû dans 10 minutes, tout de suite si l'ancien ou le nouveau début est à moins d'une heure
        v_urgent := v_old_start < now() + interval '1 hour' OR v_new_start < now() + interval '1 hour';
        v_due := CASE WHEN v_urgent THEN now() ELSE now() + interval '10 minutes' END;
        -- T4 : avis qui touche au lieu, regroupé : il part (application, push, SMS) à l'échéance de la fenêtre
        IF v_changed && ARRAY['location', 'city', 'address', 'position']::text[] THEN
            v_place_at := v_due;
        END IF;
        v_notify := public.event_change_notify(jsonb_build_object(
            'event_id', v_event, 'changed', to_jsonb(v_changed), 'data', v_data, 'drop', to_jsonb(v_drop),
            'urgent', v_urgent, 'due', v_due, 'key_suffix', 'v' || v_version::text,
            -- Finition 2b (D) : plafond de 2 SMS par détenteur dans la dernière heure avant le début
            'last_hour_from', CASE WHEN v_urgent THEN LEAST(v_old_start, v_new_start) - interval '1 hour' END,
            'multi_day', n_end_date IS NOT NULL AND n_end_date > n_start_date));
        v_notified := COALESCE((v_notify->>'notified_holders')::integer, 0);
        v_phones := COALESCE((v_notify->>'notified_phones')::integer, 0);
        v_sms_queued := COALESCE((v_notify->>'sms_queued')::integer, 0);
        -- Heure réelle de l'avis de lieu : celle de la fenêtre déjà ouverte s'il a été regroupé dans un avis en attente
        IF v_place_at IS NOT NULL THEN
            SELECT COALESCE(min(o.due_at), v_place_at) INTO v_place_at
              FROM public.notification_outbox o
             WHERE o.event_id = v_event AND o.type = 'EVENT_CHANGED' AND o.status = 'PENDING'
               AND o.template_data->'changed_fields' ?| ARRAY['location', 'city', 'address', 'position'];
        END IF;
    END IF;

    -- Finition 2b (D, E-28) : heure réelle de l'avis par SMS (fenêtre en cours, retenue d'une heure, ou tout de suite) et
    -- nombre de SMS (fenêtre « Prévenir » et bilan de l'enregistrement)
    IF cardinality(v_held) > 0 THEN
        v_notice_held := true;
        v_notice_at := v_hold_until;
        v_notice_recipients := public.event_notice_recipient_count(v_event, n_end_date IS NOT NULL AND n_end_date > n_start_date);
    ELSIF v_sms THEN
        SELECT min(o.due_at) INTO v_notice_at
          FROM public.notification_outbox o
         WHERE o.event_id = v_event AND o.type = 'EVENT_CHANGED' AND o.channel = 'SMS' AND o.status = 'PENDING';
        v_notice_recipients := v_sms_queued;
    END IF;

    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
    VALUES (v_actor, 'PARTENAIRE', CASE WHEN v_post THEN 'EVENT_LIVE_UPDATED' ELSE 'EVENT_UPDATED' END, 'EVENT', v_event,
            jsonb_build_object('status', e.status::text,
                               'fields', (SELECT COALESCE(jsonb_agg(k ORDER BY k), '[]'::jsonb) FROM jsonb_object_keys(v_patch) AS k),
                               'notified_fields', to_jsonb(v_changed), 'notified_holders', v_notified, 'notified_phones', v_phones,
                               'sms_queued', v_sms_queued, 'end_moved_later', v_new_end > v_old_end,
                               -- T4 : champs de lieu retenus par la cadence d'une heure (partent avec l'avis suivant)
                               'place_held', to_jsonb(v_held)));

    SELECT to_jsonb(ev) INTO v_row FROM public.events ev WHERE ev.id = v_event;
    RETURN jsonb_build_object('ok', true, 'event', v_row, 'notified_holders', v_notified, 'notified_phones', v_phones,
                              'sms_queued', v_sms_queued, 'changed_fields', to_jsonb(v_changed),
                              -- T4 : heure de l'avis de lieu (fenêtre de 10 minutes, ou fin de la retenue d'une heure)
                              'place_notice_at', v_place_at,
                              'place_notice_held', v_held && ARRAY['location', 'city', 'address', 'position']::text[],
                              -- Finition 2b (D) : avis par SMS (lieu ou date) : heure réelle, tout de suite, retenu, nombre de SMS
                              'sms_notice_at', v_notice_at,
                              'sms_notice_immediate', v_notice_at IS NOT NULL AND v_notice_at <= now(),
                              'sms_notice_held', v_notice_held,
                              'sms_recipients', v_notice_recipients);
END;
$$;
REVOKE ALL ON FUNCTION public.event_update(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.event_update(jsonb) TO service_role;

-- ----------------------------------------------------------------------------
-- 3. Photos citées
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.storage_public_citations()
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT COALESCE(jsonb_agg(DISTINCT x.v ORDER BY x.v), '[]'::jsonb)
      FROM (
            SELECT e.image_url AS v FROM public.events e
            UNION ALL SELECT g FROM public.events e, unnest(e.gallery_urls) AS g
            UNION ALL SELECT s.image_url FROM public.public_event_state s
            UNION ALL SELECT i FROM public.halls h, unnest(h.images) AS i
            -- Lot 11b : photos des établissements (dossier venues/<partenaire>/)
            UNION ALL SELECT i FROM public.venues ve, unnest(ve.photos) AS i
            -- Lot 13e : photos des pages publiques des prestataires (partner_media, photos déposées)
            UNION ALL SELECT m.image_url FROM public.partner_media m
            -- Lot « Catégories » : photos des catégories d'événement (dossier categories/)
            UNION ALL SELECT ec.photo_url FROM public.event_categories ec
            UNION ALL SELECT i FROM public.products pr, unnest(pr.images) AS i
            UNION ALL SELECT pa.logo_url FROM public.partners pa
            UNION ALL SELECT pa.cover_url FROM public.partners pa
            UNION ALL SELECT pa.id_card_url FROM public.partners pa
            UNION ALL SELECT pa.business_doc_url FROM public.partners pa
            UNION ALL SELECT u.avatar_url FROM public.users u
           ) x
     WHERE x.v IS NOT NULL AND x.v LIKE '%public-images%'
$$;
REVOKE ALL ON FUNCTION public.storage_public_citations() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.storage_public_citations() TO service_role;

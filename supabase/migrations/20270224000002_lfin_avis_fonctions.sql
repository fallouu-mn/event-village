-- Lot « Finitions » — fonctions des avis de salles et d'établissements, des réponses, du masquage et des invitations.
-- Mêmes règles que les avis d'événements (lot 13e) : service_role seul, éligibilité revérifiée à l'enregistrement,
-- prénom et initiale de l'auteur (private.review_author_label), masquage admin avec motif journalisé.

-- Une réservation honorée ou une commande remise ouvre-t-elle un avis ? Réponse lisible par l'écran « Donner mon avis ».
CREATE OR REPLACE FUNCTION public.venue_review_eligibility(p_user uuid, p_source_kind text, p_source_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_kind      text := upper(btrim(COALESCE(p_source_kind, '')));
    v_client    uuid;
    v_partner   uuid;
    v_owner     uuid;
    v_pstatus   text;
    v_slug      text;
    v_pname     text;
    v_place     text;
    v_target    text;
    v_hall      uuid;
    v_venue     uuid;
    v_held      timestamptz;
    v_honoured  boolean := false;
    v_rev       record;
    v_code      text;
BEGIN
    IF p_source_id IS NULL OR v_kind NOT IN ('SALLE', 'TABLE', 'COMMANDE') THEN
        RETURN jsonb_build_object('eligible', false, 'code', 'NOT_FOUND');
    END IF;
    IF v_kind = 'SALLE' THEN
        SELECT hr.client_id, hr.partner_id, pa.user_id, pa.status::text, pa.slug,
               COALESCE(NULLIF(btrim(pa.commercial_name), ''), 'Partenaire Event Village'),
               h.name, upper(hr.slot), hr.hall_id,
               hr.booking_state IN ('ACOMPTE_PAYE', 'PAYEE')
          INTO v_client, v_partner, v_owner, v_pstatus, v_slug, v_pname, v_place, v_held, v_hall, v_honoured
          FROM public.hall_reservations hr
          JOIN public.halls h ON h.id = hr.hall_id
          JOIN public.partners pa ON pa.id = hr.partner_id
         WHERE hr.id = p_source_id;
        v_target := 'SALLE';
    ELSIF v_kind = 'TABLE' THEN
        SELECT tr.client_id, tr.partner_id, pa.user_id, pa.status::text, pa.slug,
               COALESCE(NULLIF(btrim(pa.commercial_name), ''), 'Partenaire Event Village'),
               ve.name, COALESCE(tr.arrived_at, upper(tr.slot)), tr.venue_id,
               tr.booking_state = 'ARRIVEE'
          INTO v_client, v_partner, v_owner, v_pstatus, v_slug, v_pname, v_place, v_held, v_venue, v_honoured
          FROM public.table_reservations tr
          JOIN public.venues ve ON ve.id = tr.venue_id
          JOIN public.partners pa ON pa.id = tr.partner_id
         WHERE tr.id = p_source_id;
        v_target := 'ETABLISSEMENT';
    ELSE
        SELECT o.client_id, o.partner_id, pa.user_id, pa.status::text, pa.slug,
               COALESCE(NULLIF(btrim(pa.commercial_name), ''), 'Partenaire Event Village'),
               ve.name, o.handed_over_at, o.venue_id,
               o.order_state = 'REMISE'
          INTO v_client, v_partner, v_owner, v_pstatus, v_slug, v_pname, v_place, v_held, v_venue, v_honoured
          FROM public.orders o
          JOIN public.venues ve ON ve.id = o.venue_id
          JOIN public.partners pa ON pa.id = o.partner_id
         WHERE o.id = p_source_id AND o.venue_id IS NOT NULL;
        v_target := 'ETABLISSEMENT';
    END IF;
    IF v_client IS NULL OR v_client IS DISTINCT FROM p_user THEN
        RETURN jsonb_build_object('eligible', false, 'code', 'NOT_FOUND');
    END IF;
    SELECT id, rating, comment, status INTO v_rev FROM public.venue_reviews
     WHERE (v_kind = 'SALLE' AND hall_reservation_id = p_source_id)
        OR (v_kind = 'TABLE' AND table_reservation_id = p_source_id)
        OR (v_kind = 'COMMANDE' AND order_id = p_source_id);
    v_code := CASE
        WHEN v_rev.id IS NOT NULL THEN 'ALREADY_REVIEWED'
        WHEN NOT v_honoured THEN 'NOT_HELD'
        WHEN v_held IS NULL OR v_held > now() THEN 'NOT_FINISHED'
        WHEN v_held <= now() - interval '90 days' THEN 'TOO_LATE'
        WHEN v_pstatus <> 'VALIDE' THEN 'PARTNER_UNAVAILABLE'
        WHEN v_owner = p_user THEN 'OWN_PLACE'
        ELSE 'OK' END;
    RETURN jsonb_build_object(
        'eligible', v_code = 'OK',
        'code', v_code,
        'source_kind', v_kind, 'source_id', p_source_id,
        'target_kind', v_target, 'hall_id', v_hall, 'venue_id', v_venue,
        'partner_id', v_partner, 'partner_name', v_pname,
        'partner_slug', CASE WHEN v_pstatus = 'VALIDE' THEN v_slug END,
        'place_name', v_place, 'held_at', v_held,
        'review', CASE WHEN v_rev.id IS NULL THEN NULL ELSE jsonb_build_object(
            'id', v_rev.id, 'rating', v_rev.rating, 'comment', v_rev.comment, 'status', v_rev.status) END);
END;
$$;

CREATE OR REPLACE FUNCTION public.venue_review_submit(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user    uuid := public.try_uuid(p->>'user_id');
    v_kind    text := upper(btrim(COALESCE(p->>'source_kind', '')));
    v_source  uuid := public.try_uuid(p->>'source_id');
    v_rating  text := btrim(COALESCE(p->>'rating', ''));
    v_comment text := NULLIF(btrim(COALESCE(p->>'comment', '')), '');
    v_elig    jsonb;
    v_id      uuid;
BEGIN
    IF v_user IS NULL OR v_source IS NULL OR v_kind NOT IN ('SALLE', 'TABLE', 'COMMANDE')
       OR v_rating !~ '^[1-5]$' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Choisissez une note de 1 à 5 étoiles.');
    END IF;
    IF v_comment IS NOT NULL AND char_length(v_comment) > 500 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Votre avis fait 500 caractères au plus.');
    END IF;
    v_elig := public.venue_review_eligibility(v_user, v_kind, v_source);
    IF NOT COALESCE((v_elig->>'eligible')::boolean, false) THEN
        RETURN jsonb_build_object('ok', false, 'code', v_elig->>'code', 'message', CASE v_elig->>'code'
            WHEN 'ALREADY_REVIEWED' THEN 'Vous avez déjà donné votre avis. Merci !'
            WHEN 'NOT_HELD' THEN 'Un avis se donne après votre venue : cette réservation ou commande ne la prouve pas.'
            WHEN 'NOT_FINISHED' THEN 'Vous pourrez donner votre avis après la fin de la réservation.'
            WHEN 'TOO_LATE' THEN 'Les avis se donnent dans les 90 jours qui suivent.'
            WHEN 'OWN_PLACE' THEN 'Vous ne pouvez pas noter votre propre lieu.'
            ELSE 'Cet avis ne peut pas être enregistré.' END);
    END IF;
    BEGIN
        INSERT INTO public.venue_reviews (partner_id, target_kind, hall_id, venue_id, user_id,
                hall_reservation_id, table_reservation_id, order_id, rating, comment)
        VALUES ((v_elig->>'partner_id')::uuid, v_elig->>'target_kind',
                NULLIF(v_elig->>'hall_id', '')::uuid, NULLIF(v_elig->>'venue_id', '')::uuid, v_user,
                CASE WHEN v_kind = 'SALLE' THEN v_source END,
                CASE WHEN v_kind = 'TABLE' THEN v_source END,
                CASE WHEN v_kind = 'COMMANDE' THEN v_source END,
                v_rating::smallint, v_comment)
        RETURNING id INTO v_id;
    EXCEPTION WHEN unique_violation THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ALREADY_REVIEWED', 'message', 'Vous avez déjà donné votre avis. Merci !');
    END;
    RETURN jsonb_build_object('ok', true, 'id', v_id,
        'target_kind', v_elig->>'target_kind',
        'hall_id', v_elig->>'hall_id', 'venue_id', v_elig->>'venue_id',
        'partner_slug', v_elig->>'partner_slug');
END;
$$;

-- Résumé public d'une salle, d'un établissement ou d'un prestataire (avis visibles seulement, réponse visible comprise).
CREATE OR REPLACE FUNCTION public.venue_reviews_summary(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_hall    uuid := public.try_uuid(p->>'hall_id');
    v_venue   uuid := public.try_uuid(p->>'venue_id');
    v_partner uuid := public.try_uuid(p->>'partner_id');
    v_limit   integer := LEAST(GREATEST(CASE WHEN p->>'limit' ~ '^[0-9]{1,3}$' THEN (p->>'limit')::integer ELSE 5 END, 1), 20);
BEGIN
    RETURN jsonb_build_object(
        'count', (SELECT count(*) FROM public.venue_reviews r
                   WHERE r.status = 'VISIBLE'
                     AND ((v_hall IS NOT NULL AND r.hall_id = v_hall)
                          OR (v_venue IS NOT NULL AND r.venue_id = v_venue)
                          OR (v_partner IS NOT NULL AND r.partner_id = v_partner))),
        'average', (SELECT round(avg(r.rating)::numeric, 1) FROM public.venue_reviews r
                     WHERE r.status = 'VISIBLE'
                       AND ((v_hall IS NOT NULL AND r.hall_id = v_hall)
                            OR (v_venue IS NOT NULL AND r.venue_id = v_venue)
                            OR (v_partner IS NOT NULL AND r.partner_id = v_partner))),
        'latest', COALESCE((SELECT jsonb_agg(x ORDER BY x.created_at DESC) FROM (
            SELECT r.id, r.rating, r.comment, r.created_at, r.target_kind,
                   private.review_author_label(r.user_id) AS author,
                   COALESCE(h.name, ve.name) AS place_name, r.hall_id, r.venue_id,
                   CASE WHEN rep.id IS NULL THEN NULL ELSE jsonb_build_object(
                       'id', rep.id, 'body', rep.body, 'created_at', rep.created_at, 'updated_at', rep.updated_at) END AS reply
              FROM public.venue_reviews r
              LEFT JOIN public.halls h ON h.id = r.hall_id
              LEFT JOIN public.venues ve ON ve.id = r.venue_id
              LEFT JOIN public.review_replies rep ON rep.venue_review_id = r.id AND rep.status = 'VISIBLE'
             WHERE r.status = 'VISIBLE'
               AND ((v_hall IS NOT NULL AND r.hall_id = v_hall)
                    OR (v_venue IS NOT NULL AND r.venue_id = v_venue)
                    OR (v_partner IS NOT NULL AND r.partner_id = v_partner))
             ORDER BY r.created_at DESC LIMIT v_limit) x), '[]'::jsonb));
END;
$$;

-- Réponses visibles aux avis d'événements affichés (page publique du prestataire) : { "<avis>": {body, ...} }.
CREATE OR REPLACE FUNCTION public.review_replies_for(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_ids uuid[] := CASE WHEN jsonb_typeof(p->'partner_review_ids') = 'array'
        THEN ARRAY(SELECT NULLIF(btrim(x), '')::uuid FROM jsonb_array_elements_text(p->'partner_review_ids') x
                    WHERE NULLIF(btrim(x), '') ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$')
        ELSE ARRAY[]::uuid[] END;
BEGIN
    RETURN COALESCE((SELECT jsonb_object_agg(rep.partner_review_id::text, jsonb_build_object(
                'id', rep.id, 'body', rep.body, 'created_at', rep.created_at, 'updated_at', rep.updated_at))
             FROM public.review_replies rep
            WHERE rep.status = 'VISIBLE' AND rep.partner_review_id = ANY (v_ids)), '{}'::jsonb);
END;
$$;

-- Avis reçus par le prestataire connecté (réponse à donner ou à corriger dans les 48 heures).
CREATE OR REPLACE FUNCTION public.partner_reviews_inbox(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user uuid := public.try_uuid(p->>'user_id');
    v_partner uuid;
BEGIN
    SELECT pa.id INTO v_partner FROM public.partners pa
     WHERE pa.user_id = v_user AND pa.status::text = 'VALIDE'
     ORDER BY pa.created_at LIMIT 1;
    IF v_partner IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_PARTNER');
    END IF;
    RETURN jsonb_build_object('ok', true, 'partner_id', v_partner,
        'event_reviews', COALESCE((SELECT jsonb_agg(x ORDER BY x.created_at DESC) FROM (
            SELECT r.id, r.rating, r.comment, r.created_at, private.review_author_label(r.user_id) AS author,
                   e.title AS place_name, 'EVENEMENT'::text AS kind_title,
                   rep.id AS reply_id, rep.body AS reply_body, rep.created_at AS reply_created_at,
                   (rep.id IS NOT NULL AND rep.status = 'VISIBLE' AND now() < rep.created_at + interval '48 hours') AS reply_editable
              FROM public.partner_reviews r
              JOIN public.events e ON e.id = r.event_id
              LEFT JOIN public.review_replies rep ON rep.partner_review_id = r.id
             WHERE r.partner_id = v_partner AND r.status = 'VISIBLE'
             ORDER BY r.created_at DESC LIMIT 50) x), '[]'::jsonb),
        'venue_reviews', COALESCE((SELECT jsonb_agg(x ORDER BY x.created_at DESC) FROM (
            SELECT r.id, r.rating, r.comment, r.created_at, private.review_author_label(r.user_id) AS author,
                   COALESCE(h.name, ve.name) AS place_name, r.target_kind AS kind_title,
                   rep.id AS reply_id, rep.body AS reply_body, rep.created_at AS reply_created_at,
                   (rep.id IS NOT NULL AND rep.status = 'VISIBLE' AND now() < rep.created_at + interval '48 hours') AS reply_editable
              FROM public.venue_reviews r
              LEFT JOIN public.halls h ON h.id = r.hall_id
              LEFT JOIN public.venues ve ON ve.id = r.venue_id
              LEFT JOIN public.review_replies rep ON rep.venue_review_id = r.id
             WHERE r.partner_id = v_partner AND r.status = 'VISIBLE'
             ORDER BY r.created_at DESC LIMIT 50) x), '[]'::jsonb));
END;
$$;

-- Répondre à un avis : une seule réponse publique par avis ; l'auteur est prévenu (cloche et push).
CREATE OR REPLACE FUNCTION public.review_reply_submit(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user    uuid := public.try_uuid(p->>'user_id');
    v_pre     uuid := public.try_uuid(p->>'partner_review_id');
    v_vre     uuid := public.try_uuid(p->>'venue_review_id');
    v_body    text := NULLIF(btrim(COALESCE(p->>'body', '')), '');
    v_partner uuid;
    v_rpartner uuid;
    v_author  uuid;
    v_place   text;
    v_kind    text;
    v_hall    uuid;
    v_venue   uuid;
    v_slug    text;
    v_status  text;
    v_id      uuid;
BEGIN
    IF v_user IS NULL OR (v_pre IS NULL) = (v_vre IS NULL) OR v_body IS NULL OR char_length(v_body) > 500 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Écrivez votre réponse (500 caractères au plus).');
    END IF;
    SELECT pa.id, pa.slug INTO v_partner, v_slug FROM public.partners pa
     WHERE pa.user_id = v_user AND pa.status::text = 'VALIDE' ORDER BY pa.created_at LIMIT 1;
    IF v_partner IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_PARTNER', 'message', 'Réponse réservée au prestataire du lieu ou de la sortie.');
    END IF;
    IF v_pre IS NOT NULL THEN
        SELECT r.partner_id, r.user_id, e.title, 'EVENEMENT', r.status INTO v_rpartner, v_author, v_place, v_kind, v_status
          FROM public.partner_reviews r JOIN public.events e ON e.id = r.event_id WHERE r.id = v_pre;
    ELSE
        SELECT r.partner_id, r.user_id, COALESCE(h.name, ve.name), r.target_kind, r.status
          INTO v_rpartner, v_author, v_place, v_kind, v_status
          FROM public.venue_reviews r
          LEFT JOIN public.halls h ON h.id = r.hall_id
          LEFT JOIN public.venues ve ON ve.id = r.venue_id
         WHERE r.id = v_vre;
        SELECT vr.hall_id, vr.venue_id INTO v_hall, v_venue FROM public.venue_reviews vr WHERE vr.id = v_vre;
    END IF;
    IF v_rpartner IS NULL OR v_rpartner IS DISTINCT FROM v_partner THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_FOUND', 'message', 'Avis introuvable.');
    END IF;
    IF v_status <> 'VISIBLE' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REVIEW_HIDDEN', 'message', 'Cet avis n’est plus visible : aucune réponse possible.');
    END IF;
    BEGIN
        INSERT INTO public.review_replies (partner_review_id, venue_review_id, partner_id, author_id, body)
        VALUES (v_pre, v_vre, v_partner, v_user, v_body) RETURNING id INTO v_id;
    EXCEPTION WHEN unique_violation THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ALREADY_REPLIED', 'message', 'Vous avez déjà répondu à cet avis.');
    END;
    PERFORM public.notif_enqueue(jsonb_build_object(
        'type', 'REVIEW_REPLY_RECEIVED',
        'key', 'review-reply:' || v_id::text,
        'user_id', v_author,
        'data', jsonb_build_object(
            'review_id', COALESCE(v_pre, v_vre), 'kind', v_kind,
            'place_name', COALESCE(v_place, 'votre avis'),
            'hall_id', v_hall, 'venue_id', v_venue, 'partner_slug', v_slug)));
    RETURN jsonb_build_object('ok', true, 'id', v_id);
END;
$$;

-- Corriger sa réponse pendant 48 heures (visible seulement ; un masquage de l'administration ne se corrige pas).
CREATE OR REPLACE FUNCTION public.review_reply_update(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user uuid := public.try_uuid(p->>'user_id');
    v_id   uuid := public.try_uuid(p->>'reply_id');
    v_body text := NULLIF(btrim(COALESCE(p->>'body', '')), '');
    v_rep  record;
BEGIN
    IF v_user IS NULL OR v_id IS NULL OR v_body IS NULL OR char_length(v_body) > 500 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Écrivez votre réponse (500 caractères au plus).');
    END IF;
    SELECT * INTO v_rep FROM public.review_replies WHERE id = v_id;
    IF NOT FOUND OR v_rep.author_id IS DISTINCT FROM v_user THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_FOUND', 'message', 'Réponse introuvable.');
    END IF;
    IF v_rep.status <> 'VISIBLE' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REPLY_HIDDEN', 'message', 'Cette réponse est masquée par l’administration.');
    END IF;
    IF now() >= v_rep.created_at + interval '48 hours' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'TOO_LATE', 'message', 'Une réponse se corrige dans les 48 heures.');
    END IF;
    UPDATE public.review_replies SET body = v_body, updated_at = now() WHERE id = v_id;
    RETURN jsonb_build_object('ok', true, 'id', v_id);
END;
$$;

-- Masquer ou remettre un avis de lieu (super-administrateur, ou administrateur qui valide les partenaires).
CREATE OR REPLACE FUNCTION public.admin_venue_review_hide(p jsonb)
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
    UPDATE public.venue_reviews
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
            CASE WHEN v_hide THEN 'VENUE_REVIEW_HIDDEN' ELSE 'VENUE_REVIEW_SHOWN' END, 'venue_reviews', v_review,
            jsonb_build_object('motif', v_reason));
    RETURN jsonb_build_object('ok', true);
END;
$$;

-- Masquer ou remettre une réponse (super-administrateur, ou administrateur qui valide les partenaires).
CREATE OR REPLACE FUNCTION public.admin_review_reply_hide(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor  uuid := public.try_uuid(p->>'actor_id');
    v_reply  uuid := public.try_uuid(p->>'reply_id');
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
    UPDATE public.review_replies
       SET status = CASE WHEN v_hide THEN 'MASQUE' ELSE 'VISIBLE' END,
           hidden_reason = CASE WHEN v_hide THEN left(v_reason, 300) END,
           hidden_by = CASE WHEN v_hide THEN v_actor END,
           hidden_at = CASE WHEN v_hide THEN now() END
     WHERE id = v_reply;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_FOUND', 'message', 'Réponse introuvable.');
    END IF;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
    VALUES (v_actor, CASE WHEN v_super THEN 'SUPERADMIN' ELSE 'ADMIN' END,
            CASE WHEN v_hide THEN 'REVIEW_REPLY_HIDDEN' ELSE 'REVIEW_REPLY_SHOWN' END, 'review_replies', v_reply,
            jsonb_build_object('motif', v_reason));
    RETURN jsonb_build_object('ok', true);
END;
$$;

-- Invitation à donner son avis, après coup : une cloche et un push par réservation ou commande honorée sans avis.
-- Idempotente (clé stable par source) ; appelée pour le compte à l'ouverture de ses avis (voir la route des avis).
CREATE OR REPLACE FUNCTION public.venue_review_invite_enqueue(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user   uuid := public.try_uuid(p->>'user_id');
    v_sent   integer := 0;
    r        record;
BEGIN
    IF v_user IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT');
    END IF;
    FOR r IN
        SELECT 'SALLE' AS kind, hr.id AS source_id, h.name AS place_name, hr.hall_id AS hall_id, NULL::uuid AS venue_id, pa.slug
          FROM public.hall_reservations hr
          JOIN public.halls h ON h.id = hr.hall_id
          JOIN public.partners pa ON pa.id = hr.partner_id AND pa.status::text = 'VALIDE'
         WHERE hr.client_id = v_user AND hr.booking_state IN ('ACOMPTE_PAYE', 'PAYEE')
           AND upper(hr.slot) IS NOT NULL AND upper(hr.slot) <= now() AND upper(hr.slot) > now() - interval '90 days'
           AND pa.user_id IS DISTINCT FROM v_user
           AND NOT EXISTS (SELECT 1 FROM public.venue_reviews vr WHERE vr.hall_reservation_id = hr.id)
        UNION ALL
        SELECT 'TABLE', tr.id, ve.name, NULL, tr.venue_id, pa.slug
          FROM public.table_reservations tr
          JOIN public.venues ve ON ve.id = tr.venue_id
          JOIN public.partners pa ON pa.id = tr.partner_id AND pa.status::text = 'VALIDE'
         WHERE tr.client_id = v_user AND tr.booking_state = 'ARRIVEE'
           AND COALESCE(tr.arrived_at, upper(tr.slot)) > now() - interval '90 days'
           AND pa.user_id IS DISTINCT FROM v_user
           AND NOT EXISTS (SELECT 1 FROM public.venue_reviews vr WHERE vr.table_reservation_id = tr.id)
        UNION ALL
        SELECT 'COMMANDE', o.id, ve.name, NULL, o.venue_id, pa.slug
          FROM public.orders o
          JOIN public.venues ve ON ve.id = o.venue_id
          JOIN public.partners pa ON pa.id = o.partner_id AND pa.status::text = 'VALIDE'
         WHERE o.client_id = v_user AND o.order_state = 'REMISE' AND o.venue_id IS NOT NULL
           AND o.handed_over_at IS NOT NULL AND o.handed_over_at > now() - interval '90 days'
           AND pa.user_id IS DISTINCT FROM v_user
           AND NOT EXISTS (SELECT 1 FROM public.venue_reviews vr WHERE vr.order_id = o.id)
    LOOP
        PERFORM public.notif_enqueue(jsonb_build_object(
            'type', 'VENUE_REVIEW_INVITE',
            'key', 'venue-review-invite:' || r.kind || ':' || r.source_id::text,
            'user_id', v_user,
            'data', jsonb_build_object(
                'source_kind', r.kind, 'source_id', r.source_id, 'place_name', r.place_name,
                'hall_id', r.hall_id, 'venue_id', r.venue_id, 'partner_slug', r.slug)));
        v_sent := v_sent + 1;
    END LOOP;
    RETURN jsonb_build_object('ok', true, 'candidates', v_sent);
END;
$$;

REVOKE ALL ON FUNCTION public.venue_review_eligibility(uuid, text, uuid) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.venue_review_submit(jsonb) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.venue_reviews_summary(jsonb) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.review_replies_for(jsonb) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.partner_reviews_inbox(jsonb) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.review_reply_submit(jsonb) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.review_reply_update(jsonb) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.admin_venue_review_hide(jsonb) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.admin_review_reply_hide(jsonb) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.venue_review_invite_enqueue(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.venue_review_eligibility(uuid, text, uuid) TO service_role;
GRANT EXECUTE ON FUNCTION public.venue_review_submit(jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.venue_reviews_summary(jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.review_replies_for(jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.partner_reviews_inbox(jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.review_reply_submit(jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.review_reply_update(jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.admin_venue_review_hide(jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.admin_review_reply_hide(jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.venue_review_invite_enqueue(jsonb) TO service_role;

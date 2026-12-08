-- ============================================================================
-- EVENT VILLAGE — LOT 13e, migration 3/3 : un compte, plusieurs activités
-- ============================================================================
-- Décision de Fallou du 08/12 (réponse à la question du lot) : le modèle en place est gardé — UNE fiche partenaire par
-- compte, avec plusieurs activités (partner_activities) ; une validation, un solde et un abonnement pour la fiche. Le
-- grand livre tient le solde par compte : aucune fonction d'argent n'est touchée.
--  - partner_open_for_user : une cliente ouvre son espace professionnel depuis son compte (« Ajouter une activité »),
--    sans second compte : fiche EN_ATTENTE (validation habituelle), activités, pièces (mêmes jetons que l'inscription),
--    rôle PARTENAIRE ajouté ; le compte reste ACTIF (ses billets, commandes et son portefeuille ne changent pas) ;
--    refus si le compte a déjà une fiche (verrou par compte : deux envois simultanés ne créent jamais deux fiches) ;
--  - partner_activity_overview : chiffres du mois par espace (événements, salles, restaurant et commerce), LECTURE
--    seule du grand livre et des paiements de la fiche, pour le tableau « Toutes mes activités ».
-- Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

CREATE OR REPLACE FUNCTION public.partner_open_for_user(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user       uuid := public.try_uuid(p->>'user_id');
    v_partner    jsonb := p->'partner';
    v_u          record;
    v_partner_id uuid;
    v_activities text[];
    v_upload_ids uuid[];
    v_claimed    integer;
BEGIN
    IF v_user IS NULL OR jsonb_typeof(v_partner) IS DISTINCT FROM 'object'
       OR jsonb_typeof(p->'activities') IS DISTINCT FROM 'array'
       OR jsonb_typeof(p->'upload_ids') IS DISTINCT FROM 'array' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Demande incomplète.');
    END IF;
    SELECT COALESCE(array_agg(DISTINCT x ORDER BY x), ARRAY[]::text[]) INTO v_activities
      FROM jsonb_array_elements_text(p->'activities') AS x;
    IF cardinality(v_activities) = 0 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Choisissez au moins une activité.');
    END IF;
    SELECT COALESCE(array_agg(public.try_uuid(x)), ARRAY[]::uuid[]) INTO v_upload_ids
      FROM jsonb_array_elements_text(p->'upload_ids') AS x;

    -- Un seul envoi à la fois par compte
    PERFORM pg_advisory_xact_lock(hashtextextended('l13e-open:' || v_user::text, 0));
    SELECT id, phone, status::text AS status, phone_verified_at INTO v_u FROM public.users WHERE id = v_user;
    IF NOT FOUND OR v_u.status <> 'ACTIF' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ACCOUNT_NOT_ACTIVE', 'message', 'Votre compte doit être actif.');
    END IF;
    IF EXISTS (SELECT 1 FROM public.partners pa WHERE pa.user_id = v_user) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ALREADY_PARTNER',
                                  'message', 'Votre compte a déjà un espace professionnel : ajoutez l’activité depuis votre profil professionnel.');
    END IF;

    BEGIN
        INSERT INTO public.partners (user_id, company_name, commercial_name, description, address, city, neighborhood, phone, email,
                                     id_card_url, business_doc_url, status, is_verified, phone_verified)
        VALUES (v_user, v_partner->>'company_name', v_partner->>'commercial_name', NULLIF(btrim(COALESCE(v_partner->>'description', '')), ''),
                NULL, v_partner->>'city', NULLIF(btrim(COALESCE(v_partner->>'neighborhood', '')), ''), v_u.phone,
                NULLIF(lower(btrim(COALESCE(v_partner->>'email', ''))), ''),
                v_partner->>'id_card_url', v_partner->>'business_doc_url',
                'EN_ATTENTE'::public.partner_status, FALSE, v_u.phone_verified_at IS NOT NULL)
        RETURNING id INTO v_partner_id;

        INSERT INTO public.partner_activities (partner_id, activity_type, is_active)
        SELECT v_partner_id, x::public.partner_activity_type, TRUE FROM unnest(v_activities) AS x;

        UPDATE public.partner_document_uploads
           SET claimed_partner_id = v_partner_id, claimed_at = now()
         WHERE id = ANY (v_upload_ids) AND claimed_at IS NULL AND expires_at > now();
        GET DIAGNOSTICS v_claimed = ROW_COUNT;
        IF v_claimed <> 2 THEN
            RAISE EXCEPTION USING ERRCODE = 'EV409', MESSAGE = 'Pièces justificatives déjà utilisées ou expirées.';
        END IF;

        INSERT INTO public.user_roles (user_id, role) VALUES (v_user, 'PARTENAIRE'::public.user_role)
        ON CONFLICT ON CONSTRAINT uq_user_role DO NOTHING;

        INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, new_value, metadata)
        VALUES (v_user, 'CLIENT', 'PARTNER_REGISTRATION', 'partners', v_partner_id,
                jsonb_build_object('company_name', v_partner->>'company_name', 'status', 'EN_ATTENTE', 'activities', to_jsonb(v_activities)),
                jsonb_build_object('ip', COALESCE(p->>'ip', 'inconnue'), 'origine', 'compte client existant'));
    EXCEPTION WHEN SQLSTATE 'EV409' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_DOCUMENT_UPLOAD',
                                  'message', 'Pièces justificatives déjà utilisées ou expirées : déposez-les à nouveau.');
    WHEN invalid_text_representation THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Activité inconnue.');
    END;
    RETURN jsonb_build_object('ok', true, 'partner_id', v_partner_id);
END;
$$;

-- Chiffres du mois (heure de Dakar) par espace : ventes = écritures VENTE et REMBOURSEMENT du mois au compte de la fiche
-- (part qui revient au partenaire, ventes en ligne) + ventes au guichet réussies du mois (montant encaissé) ; rien
-- pour les abonnements ni les mises en avant (dépenses du partenaire).
CREATE OR REPLACE FUNCTION public.partner_activity_overview(p_user uuid)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_partner uuid := private.partner_of_user(p_user);
    v_month   timestamptz := date_trunc('month', now() AT TIME ZONE 'Africa/Dakar') AT TIME ZONE 'Africa/Dakar';
    v_online  jsonb;
    v_counter jsonb;
BEGIN
    IF v_partner IS NULL THEN
        RETURN NULL;
    END IF;
    SELECT COALESCE(jsonb_object_agg(s.space, jsonb_build_object('amount', s.amount, 'count', s.cnt)), '{}'::jsonb) INTO v_online
      FROM (SELECT CASE WHEN py.payment_target::text = 'TICKET' THEN 'EVENEMENTS'
                        WHEN py.payment_target::text = 'HALL_RESERVATION' THEN 'SALLES'
                        ELSE 'RESTAURANT' END AS space,
                   sum(l.amount) AS amount,
                   count(DISTINCT py.id) FILTER (WHERE l.entry_type = 'VENTE') AS cnt
              FROM public.finance_ledger l JOIN public.payments py ON py.id = l.payment_id
             WHERE l.partner_id = v_partner AND l.account_kind = 'ORGANISATEUR'
               AND l.entry_type IN ('VENTE', 'REMBOURSEMENT') AND l.created_at >= v_month
               AND py.payment_target::text IN ('TICKET', 'HALL_RESERVATION', 'TABLE_RESERVATION', 'ORDER')
             GROUP BY 1) s;
    SELECT COALESCE(jsonb_object_agg(s.space, jsonb_build_object('amount', s.amount, 'count', s.cnt)), '{}'::jsonb) INTO v_counter
      FROM (SELECT CASE WHEN py.payment_target::text = 'TICKET' THEN 'EVENEMENTS'
                        WHEN py.payment_target::text = 'HALL_RESERVATION' THEN 'SALLES'
                        ELSE 'RESTAURANT' END AS space,
                   sum(py.amount - COALESCE(py.refunded_amount, 0)) AS amount, count(*) AS cnt
              FROM public.payments py
             WHERE NOT py.is_platform_payment AND py.status::text = 'SUCCESS'
               AND COALESCE(py.paid_at, py.created_at) >= v_month
               AND py.payment_target::text IN ('TICKET', 'HALL_RESERVATION', 'TABLE_RESERVATION', 'ORDER')
               AND (py.partner_id = v_partner
                    OR (py.partner_id IS NULL AND EXISTS (SELECT 1 FROM public.events e WHERE e.id = py.event_id AND e.partner_id = v_partner)))
             GROUP BY 1) s;
    RETURN jsonb_build_object(
        'partner_id', v_partner,
        'month_start', v_month,
        'spaces', jsonb_build_object(
            'EVENEMENTS', jsonb_build_object(
                'sales', COALESCE((v_online->'EVENEMENTS'->>'amount')::numeric, 0) + COALESCE((v_counter->'EVENEMENTS'->>'amount')::numeric, 0),
                'count', COALESCE((v_online->'EVENEMENTS'->>'count')::integer, 0) + COALESCE((v_counter->'EVENEMENTS'->>'count')::integer, 0),
                'items', (SELECT count(*) FROM public.events e WHERE e.partner_id = v_partner AND e.status::text = 'PUBLIE'
                                                             AND COALESCE(public.event_end_at(e.id), now()) > now())),
            'SALLES', jsonb_build_object(
                'sales', COALESCE((v_online->'SALLES'->>'amount')::numeric, 0) + COALESCE((v_counter->'SALLES'->>'amount')::numeric, 0),
                'count', COALESCE((v_online->'SALLES'->>'count')::integer, 0) + COALESCE((v_counter->'SALLES'->>'count')::integer, 0),
                'items', (SELECT count(*) FROM public.halls h WHERE h.partner_id = v_partner AND h.is_active)),
            'RESTAURANT', jsonb_build_object(
                'sales', COALESCE((v_online->'RESTAURANT'->>'amount')::numeric, 0) + COALESCE((v_counter->'RESTAURANT'->>'amount')::numeric, 0),
                'count', COALESCE((v_online->'RESTAURANT'->>'count')::integer, 0) + COALESCE((v_counter->'RESTAURANT'->>'count')::integer, 0),
                'items', (SELECT count(*) FROM public.venues v WHERE v.partner_id = v_partner AND v.is_active))));
END;
$$;

REVOKE ALL ON FUNCTION public.partner_open_for_user(jsonb) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.partner_activity_overview(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.partner_open_for_user(jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.partner_activity_overview(uuid) TO service_role;

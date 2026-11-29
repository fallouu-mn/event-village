-- ============================================================================
-- EVENT VILLAGE — LOT 13c-1 (parrainage des prestataires), migration 2 sur 3 : inscription pro et avis
-- ============================================================================
-- Décisions du client du 28/11 : une prestataire inscrite avec le lien « Inviter un prestataire » (ou le code saisi) est
-- rattachée à son parrain par une relation CLIENT_TO_PRESTATAIRE, créée à l'inscription ; une personne invitée comme
-- cliente qui devient partenaire plus tard garde sa relation CLIENT_TO_CLIENT (la nature du lien à l'inscription décide).
--
--  1. partner_register_finalize (recopie de 20261109000004_lot9bis_droits.sql:559-630, dernière définition ; ce fichier
--     est gelé, la recopie vit ici) : p.referral_code facultatif. S'il est présent, DANS LA MÊME TRANSACTION que le profil
--     et la fiche (même bloc, après la fiche) :
--       - parrain lu par referral_code_resolve (code ou ancien code ; compte suspendu ou supprimé refusé) ; inconnu, ou
--         le compte lui-même → tout est annulé, { ok:false, code:'REFERRAL_CODE_UNKNOWN' } (la route a déjà refusé un code
--         inconnu avant la consommation du code SMS : ceci ne sert qu'à une course) ;
--       - statut du parrain, taux N1 et N2 et durée figés depuis referral_config (statut ACTUEL du parrain, type
--         CLIENT_TO_PRESTATAIRE, actif) : 7 / 2 / 24 mois ou, pour un Ambassadeur, 10 / 3 / 36 mois ; barème absent → erreur
--         (jamais un repli silencieux), la route retire le compte ;
--       - relation insérée ON CONFLICT ON CONSTRAINT uq_referred_user DO NOTHING : une seule relation par filleul, même
--         sous concurrence ; garde-fous existants inchangés (chk_no_self_referral, trg_check_circular_referral sur INSERT et UPDATE) ;
--     aucune ligne d'origine perdue : seules des lignes sont ajoutées (variables, bloc du parrainage, refus EV422) ;
--  2. private.notif_referral_signup (recopie de 20261230000005_avis_parrainage_paiement.sql:48-65, seule définition) :
--     REFERRAL_SIGNUP porte { kind: 'PROVIDER' } pour une relation CLIENT_TO_PRESTATAIRE (variante du texte : « Un
--     prestataire s'est inscrit avec votre lien… ») ; relation cliente : données vides, comme avant (ligne déclarée) ;
--  3. REFERRAL_PROVIDER_VALIDATED (petite étape : cloche et notification, reportée la nuit) : à la première validation de
--     la fiche d'une prestataire parrainée par une relation CLIENT_TO_PRESTATAIRE active, au parrain, une fois par
--     relation (clé REFERRAL_PROVIDER_VALIDATED:<relation>) ; jamais le nom de la prestataire ni son numéro (données vides) ;
--     private.notif_referral_provider_validated, déclencheur AFTER UPDATE OF status ON partners.
-- Aucune écriture d'argent. Sans BEGIN ni COMMIT, rejouable. Fonctions private à aucun rôle de l'API ; recopies publiques :
-- droits inchangés (CREATE OR REPLACE), au rôle de service seul.
--
-- CORRECTIF APRÈS LA CONTRE-VÉRIFICATION (T1 de docs/audit-lot13c1.md ; décision de Fallou du 29/11), lignes ajoutées
-- seulement : relation refusée si le numéro du compte ou de la fiche est celui du parrain, ou si le parrain et la
-- prestataire ont déjà payé l'un avec le numéro de l'autre (private.referral_links, migration 4) ; l'inscription continue
-- sans parrain (réponse { ok, partner_id, referral: 'REFUSED' } ; la route dit « Ce code ne peut pas être utilisé pour ce
-- compte. ») ; cas écrit au journal (audit_logs, REFERRAL_RELATION_REFUSED).
-- ============================================================================


-- ============================================================================
-- 1. partner_register_finalize (recopie de 20261109000004_lot9bis_droits.sql:559-630)
-- ============================================================================
-- p : { …champs d'origine…, referral_code? } → { ok, partner_id } ou { ok:false, code:'INVALID_DOCUMENT_UPLOAD' |
--     'REFERRAL_CODE_UNKNOWN', message }.
CREATE OR REPLACE FUNCTION public.partner_register_finalize(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user uuid := public.try_uuid(p->>'user_id');
    v_partner jsonb := p->'partner';
    v_partner_id uuid;
    v_activities text[];
    v_upload_ids uuid[];
    v_claimed integer;
    -- Lot 13c-1 : parrainage de la prestataire (code du lien « Inviter un prestataire » ou saisi)
    v_ref_code text := NULLIF(btrim(COALESCE(p->>'referral_code', '')), '');
    v_sponsor jsonb;
    v_sponsor_id uuid;
    v_config record;
    -- Correctifs après la contre-vérification (T1) : relation refusée pour un parrain lié par un numéro
    v_links text[];
    v_ref_refused boolean := false;
BEGIN
    IF v_user IS NULL OR jsonb_typeof(v_partner) IS DISTINCT FROM 'object'
       OR jsonb_typeof(p->'activities') IS DISTINCT FROM 'array'
       OR jsonb_typeof(p->'upload_ids') IS DISTINCT FROM 'array' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Inscription partenaire incomplète.');
    END IF;

    SELECT COALESCE(array_agg(DISTINCT x ORDER BY x), ARRAY[]::text[]) INTO v_activities
      FROM jsonb_array_elements_text(p->'activities') AS x;
    SELECT COALESCE(array_agg(public.try_uuid(x)), ARRAY[]::uuid[]) INTO v_upload_ids
      FROM jsonb_array_elements_text(p->'upload_ids') AS x;

    BEGIN
        -- Reste S3 (R87, A33) : l'adresse saisie attend son lien dans users.email_pending, écrite ici avec le reste
        -- (plus d'écriture REST de la route après la RPC, ecritures-ignorees:338) ; colonne créée par M10, lue à
        -- l'exécution seulement.
        INSERT INTO public.users (id, first_name, last_name, phone, email, email_pending, role, status, referral_status,
                                  phone_verified_at, updated_at)
        VALUES (v_user, p->>'first_name', p->>'last_name', p->>'phone', p->>'email',
                NULLIF(lower(btrim(COALESCE(p->>'email_pending', ''))), ''),
                'PARTENAIRE'::public.user_role, 'EN_ATTENTE'::public.user_status, 'STANDARD'::public.referral_status, now(), now())
        ON CONFLICT (id) DO UPDATE
           SET first_name = EXCLUDED.first_name, last_name = EXCLUDED.last_name, phone = EXCLUDED.phone, email = EXCLUDED.email,
               email_pending = EXCLUDED.email_pending,
               role = EXCLUDED.role, status = EXCLUDED.status, referral_status = EXCLUDED.referral_status,
               phone_verified_at = EXCLUDED.phone_verified_at, updated_at = EXCLUDED.updated_at;

        INSERT INTO public.partners (user_id, company_name, commercial_name, description, address, city, phone, email,
                                     id_card_url, business_doc_url, status, is_verified, phone_verified, ninea, rccm)
        VALUES (v_user, v_partner->>'company_name', v_partner->>'commercial_name', v_partner->>'description', v_partner->>'address',
                v_partner->>'city', v_partner->>'phone', v_partner->>'email', v_partner->>'id_card_url', v_partner->>'business_doc_url',
                'EN_ATTENTE'::public.partner_status, FALSE, TRUE,
                NULLIF(btrim(COALESCE(v_partner->>'ninea', '')), ''), NULLIF(btrim(COALESCE(v_partner->>'rccm', '')), ''))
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

        -- Lot 13c-1 : relation de parrainage de la prestataire, dans la même transaction que la fiche. Statut du parrain,
        -- taux et durée figés à cet instant (grille CLIENT_TO_PRESTATAIRE du statut actuel du parrain) ; une seule relation
        -- par filleul (uq_referred_user), même sous concurrence ; boucle et auto-parrainage refusés par les gardes existantes.
        IF v_ref_code IS NOT NULL THEN
            v_sponsor := public.referral_code_resolve(v_ref_code);
            v_sponsor_id := public.try_uuid(v_sponsor->>'sponsor_id');
            IF COALESCE((v_sponsor->>'found')::boolean, false) IS NOT TRUE OR v_sponsor_id IS NULL OR v_sponsor_id = v_user THEN
                RAISE EXCEPTION USING ERRCODE = 'EV422', MESSAGE = 'Code d’invitation inconnu.';
            END IF;
            SELECT rc.rate_n1, rc.rate_n2, rc.duration_months INTO v_config
              FROM public.referral_config rc
             WHERE rc.sponsor_status = (v_sponsor->>'referral_status')::public.referral_status
               AND rc.referral_type = 'CLIENT_TO_PRESTATAIRE' AND rc.is_active;
            IF NOT FOUND THEN
                RAISE EXCEPTION 'Barème de parrainage des prestataires absent pour le statut %.', v_sponsor->>'referral_status';
            END IF;
            -- Correctifs après la contre-vérification (T1) : numéro du compte ou de la fiche celui du parrain, ou parrain et
            -- prestataire qui ont déjà payé l'un avec le numéro de l'autre → relation refusée, l'inscription continue sans
            -- parrain (la route dit « Ce code ne peut pas être utilisé pour ce compte. ») ; cas écrit au journal
            v_links := private.referral_links(v_sponsor_id, v_user, v_partner_id);
            v_ref_refused := cardinality(v_links) > 0;
            IF v_ref_refused THEN
                INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
                VALUES (v_user, 'PARTENAIRE', 'REFERRAL_RELATION_REFUSED', 'partners', v_partner_id,
                        jsonb_build_object('parrain', v_sponsor_id, 'prestataire', v_user, 'fiche', v_partner_id,
                                           'liens', to_jsonb(v_links), 'effet', 'inscription sans parrain'));
            END IF;
            IF NOT v_ref_refused THEN
            INSERT INTO public.referral_relationships (sponsor_id, referred_id, referral_type, sponsor_status_at_creation,
                                                       rate_n1_at_creation, rate_n2_at_creation, duration_months, start_date,
                                                       expires_at, is_active)
            VALUES (v_sponsor_id, v_user, 'CLIENT_TO_PRESTATAIRE', (v_sponsor->>'referral_status')::public.referral_status,
                    v_config.rate_n1, v_config.rate_n2, v_config.duration_months, now(),
                    now() + make_interval(months => v_config.duration_months), TRUE)
            ON CONFLICT ON CONSTRAINT uq_referred_user DO NOTHING;
            END IF;
        END IF;

        INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, new_value, metadata)
        VALUES (v_user, 'PARTENAIRE', 'PARTNER_REGISTRATION', 'partners', v_partner_id,
                jsonb_build_object('company_name', v_partner->>'company_name', 'status', 'EN_ATTENTE', 'activities', to_jsonb(v_activities)),
                jsonb_build_object('ip', COALESCE(p->>'ip', 'inconnue')));
    EXCEPTION WHEN SQLSTATE 'EV409' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_DOCUMENT_UPLOAD',
                                  'message', 'Pièces justificatives déjà utilisées ou expirées : déposez-les à nouveau.');
    WHEN SQLSTATE 'EV422' THEN
        -- Lot 13c-1 : code d'invitation devenu inconnu entre la vérification de la route et l'enregistrement : rien n'est écrit
        RETURN jsonb_build_object('ok', false, 'code', 'REFERRAL_CODE_UNKNOWN',
                                  'message', 'Code d’invitation inconnu : vérifiez-le ou laissez le champ vide.');
    END;

    IF v_ref_refused THEN
        RETURN jsonb_build_object('ok', true, 'partner_id', v_partner_id, 'referral', 'REFUSED');
    END IF;
    RETURN jsonb_build_object('ok', true, 'partner_id', v_partner_id);
END;
$$;


-- ============================================================================
-- 2. private.notif_referral_signup (recopie de 20261230000005_avis_parrainage_paiement.sql:48-65)
-- Changement : données { kind: 'PROVIDER' } pour une relation CLIENT_TO_PRESTATAIRE (ligne déclarée) ; relation cliente :
-- données vides, comme avant. Jamais le nom ni le numéro du filleul. Droits inchangés (CREATE OR REPLACE).
-- ============================================================================
CREATE OR REPLACE FUNCTION private.notif_referral_signup()
RETURNS trigger
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    IF NEW.sponsor_id IS NULL OR NEW.sponsor_id = NEW.referred_id THEN
        RETURN NULL;
    END IF;
    PERFORM public.notif_enqueue(jsonb_build_object(
        'type', 'REFERRAL_SIGNUP', 'key', 'REFERRAL_SIGNUP:' || NEW.id::text,
        'user_id', NEW.sponsor_id,
        'data', CASE WHEN NEW.referral_type = 'CLIENT_TO_PRESTATAIRE' THEN jsonb_build_object('kind', 'PROVIDER') ELSE '{}'::jsonb END));
    RETURN NULL;
END;
$$;
REVOKE ALL ON FUNCTION private.notif_referral_signup() FROM PUBLIC, anon, authenticated, service_role;


-- ============================================================================
-- 3. REFERRAL_PROVIDER_VALIDATED : la fiche d'une prestataire parrainée est validée (petite étape : cloche et notification)
-- ============================================================================
INSERT INTO public.notification_types (type, family, topic, channels, audience, suspended_policy, sync_only, admin_permission, night_policy) VALUES
    ('REFERRAL_PROVIDER_VALIDATED', 'ESSENTIAL', NULL, ARRAY['IN_APP','PUSH'], 'CLIENT', 'BLOCK', FALSE, NULL, 'DEFER')
ON CONFLICT (type) DO UPDATE SET
    family = EXCLUDED.family, topic = EXCLUDED.topic, channels = EXCLUDED.channels, audience = EXCLUDED.audience,
    suspended_policy = EXCLUDED.suspended_policy, sync_only = EXCLUDED.sync_only, admin_permission = EXCLUDED.admin_permission,
    night_policy = EXCLUDED.night_policy;

-- Première validation seulement (clé par relation : une revalidation après une suspension ne renvoie rien) ; relation
-- CLIENT_TO_PRESTATAIRE active du propriétaire de la fiche ; données vides (jamais le nom de la prestataire ni son numéro).
CREATE OR REPLACE FUNCTION private.notif_referral_provider_validated()
RETURNS trigger
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_rel record;
BEGIN
    IF NEW.status::text <> 'VALIDE' OR OLD.status::text = 'VALIDE' THEN
        RETURN NULL;
    END IF;
    SELECT rr.id, rr.sponsor_id INTO v_rel
      FROM public.referral_relationships rr
     WHERE rr.referred_id = NEW.user_id AND rr.referral_type = 'CLIENT_TO_PRESTATAIRE'
       AND rr.is_active AND rr.expires_at >= now() AND rr.sponsor_id <> NEW.user_id;
    IF NOT FOUND THEN
        RETURN NULL;
    END IF;
    PERFORM public.notif_enqueue(jsonb_build_object(
        'type', 'REFERRAL_PROVIDER_VALIDATED', 'key', 'REFERRAL_PROVIDER_VALIDATED:' || v_rel.id::text,
        'user_id', v_rel.sponsor_id, 'data', '{}'::jsonb));
    RETURN NULL;
END;
$$;
REVOKE ALL ON FUNCTION private.notif_referral_provider_validated() FROM PUBLIC, anon, authenticated, service_role;

DROP TRIGGER IF EXISTS trg_referral_provider_validated_notify ON public.partners;
CREATE TRIGGER trg_referral_provider_validated_notify
    AFTER UPDATE OF status ON public.partners
    FOR EACH ROW EXECUTE FUNCTION private.notif_referral_provider_validated();

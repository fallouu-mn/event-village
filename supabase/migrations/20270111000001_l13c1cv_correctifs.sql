-- ============================================================================
-- EVENT VILLAGE — LOT 13c-1, CORRECTIFS DE LA CONTRE-VÉRIFICATION (docs/audit-lot13c1.md, T1)
-- ============================================================================
-- T1 (moyen) — auto-parrainage d'une prestataire par un second compte lié. Une prestataire qui s'inscrit avec le lien d'un
-- second compte à elle touchait, par ce compte, 7 % (10 % d'un Ambassadeur) du revenu net d'Event Village sur chacune de
-- ses ventes. Trois liens lisibles en base ferment le cas (referral_self_payer : numéro du compte, ou numéro déjà utilisé
-- par ce compte pour payer) :
--   a. le parrain a déjà payé avec le numéro de la propriétaire de la fiche ;
--   b. la propriétaire a déjà payé avec le numéro du parrain ;
--   c. le numéro de contact de la fiche (partners.phone) est celui du parrain, ou un numéro avec lequel il a payé.
--
--  1. calculate_referral_commissions (recopie de 20270110000003_l13c1_commissions.sql:44-234, dernière définition) : côté
--     vendeur, juste après la lecture de la relation CLIENT_TO_PRESTATAIRE (v_rel_v1), si l'un des trois liens est vrai :
--     sortie (aucune commission N1 ni N2 côté vendeur ; le côté acheteur, déjà calculé, est inchangé). Lignes AJOUTÉES
--     seulement, dans l'ordre : aucune ligne au registre des recopies. Comportement : la commission est simplement à 0 ;
--     ni mise en attente, ni écran de vérification.
--  2. partner_register_finalize (recopie de 20270110000002_l13c1_inscription.sql:37-142, dernière définition) : la relation
--     n'est pas créée si le numéro de la fiche (ou du compte) est celui du parrain ou un numéro avec lequel il a payé ;
--     l'inscription se fait normalement, sans parrain. Lignes ajoutées seulement (un IF autour de l'INSERT existant).
--
-- LIMITE CONNUE : un troisième numéro, jamais utilisé par l'un ni par l'autre pour payer, passe encore. La fermeture
-- complète demande un registre des liens entre comptes (numéros, appareil, pièce d'identité), relu par le calcul et montré
-- à l'administration (idée 1 de docs/audit-lot13c1.md), hors de ce lot.
--
-- Écritures d'argent : celles de calculate_referral_commissions (referral_commissions), déclarées dans
-- tests/helpers/ecritures-argent.ts. Aucun EXECUTE, aucun GRANT ni REVOKE (droits gardés par CREATE OR REPLACE).
-- Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================


-- ============================================================================
-- 1. calculate_referral_commissions (recopie de 20270110000003_l13c1_commissions.sql:44-234)
-- ============================================================================
CREATE OR REPLACE FUNCTION public.calculate_referral_commissions(p_payment_id uuid)
RETURNS void
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_payment record;
    v_rel_n1 record;
    v_rel_n2 record;
    v_available timestamptz;
    v_amount numeric;
    v_id uuid;
    v_calc numeric;
    v_budget numeric;
    -- Lot 13c-1 : côté vendeur (parrainage de la prestataire propriétaire de payments.partner_id)
    v_owner uuid;
    v_rel_v1 record;
    v_rel_v2 record;
    v_paid uuid[] := ARRAY[]::uuid[];
BEGIN
    SELECT * INTO v_payment FROM public.payments WHERE id = p_payment_id;
    IF NOT FOUND THEN
        RAISE EXCEPTION 'Paiement % introuvable : commissions de parrainage non calculées.', p_payment_id;
    END IF;
    IF v_payment.status <> 'SUCCESS' OR NOT v_payment.is_platform_payment THEN
        RETURN;
    END IF;
    IF v_payment.net_event_village_revenue IS NULL OR v_payment.net_event_village_revenue <= 0 THEN
        RETURN;
    END IF;
    -- Lot 13c-1 : budget commun aux deux côtés et aux deux niveaux, consommé dans l'ordre de priorité
    -- acheteur N1 → acheteur N2 → vendeur N1 → vendeur N2 (le côté acheteur est servi d'abord : ses montants ne changent pas)
    v_budget := v_payment.net_event_village_revenue;
    -- Lot 9 bis (R106, B12) : commission d'un billet disponible après la fin de l'événement + délai réglé, jamais
    -- avant la confirmation + délai ; abonnement et paiement sans événement : règle inchangée.
    IF v_payment.payment_target::text = 'TICKET' AND v_payment.event_id IS NOT NULL THEN
        v_available := GREATEST(now(), public.fin_event_end(v_payment.event_id))
                       + make_interval(days => public.fin_setting_num('finance.referral_availability_days')::int);
    ELSIF v_payment.payment_target::text = 'HALL_RESERVATION' AND v_payment.hall_reservation_id IS NOT NULL THEN
        -- Lot 10a (§100) : commission d'une réservation de salle disponible après la fin de la réservation + délai réglé
        v_available := GREATEST(now(), COALESCE((SELECT upper(r.slot) AT TIME ZONE 'Africa/Dakar' FROM public.hall_reservations r
                                                  WHERE r.id = v_payment.hall_reservation_id), now()))
                       + make_interval(days => public.fin_setting_num('finance.referral_availability_days')::int);
    ELSIF v_payment.payment_target::text = 'TABLE_RESERVATION' AND v_payment.table_reservation_id IS NOT NULL THEN
        -- Lot 11a (§82) : commission d'une réservation de table disponible après la fin du créneau + délai réglé
        v_available := GREATEST(now(), COALESCE((SELECT upper(r.slot) AT TIME ZONE 'Africa/Dakar' FROM public.table_reservations r
                                                  WHERE r.id = v_payment.table_reservation_id), now()))
                       + make_interval(days => public.fin_setting_num('finance.referral_availability_days')::int);
    ELSIF v_payment.payment_target::text = 'ORDER' AND v_payment.order_id IS NOT NULL
          AND EXISTS (SELECT 1 FROM public.orders o WHERE o.id = v_payment.order_id AND o.venue_id IS NOT NULL) THEN
        -- Lot 12a : commission d'une commande disponible après l'heure prévue de la remise + délai réglé
        v_available := GREATEST(now(), COALESCE((SELECT o.scheduled_for FROM public.orders o WHERE o.id = v_payment.order_id), now()))
                       + make_interval(days => public.fin_setting_num('finance.referral_availability_days')::int);
    ELSE
        v_available := now() + make_interval(days => public.fin_setting_num('finance.referral_availability_days')::int);
    END IF;

    -- Lot 13c-1 : côté acheteur, règle d'origine, dans un bloc (une relation absente passe au côté vendeur au lieu de sortir)
    <<acheteur>>
    BEGIN
    SELECT * INTO v_rel_n1 FROM public.referral_relationships
     WHERE referred_id = v_payment.client_id AND is_active = TRUE AND expires_at >= now();
    IF NOT FOUND THEN
        EXIT acheteur;
    END IF;
    v_calc := public.fin_round_2(v_payment.net_event_village_revenue * v_rel_n1.rate_n1_at_creation / 100);
    v_amount := LEAST(v_calc, v_payment.net_event_village_revenue);
    -- Lot 9 quater (C5 : AUD-30) : aucune commission si le numéro payeur est celui du parrain ou un numéro qu'il a déjà
    -- utilisé pour payer (auto-parrainage par un second compte)
    IF public.referral_self_payer(v_rel_n1.sponsor_id, v_payment.payer_phone) THEN
        v_amount := 0;
    END IF;
    v_budget := v_payment.net_event_village_revenue - v_amount;
    IF v_amount > 0 THEN
        INSERT INTO public.referral_commissions (sponsor_id, referred_id, generation, referral_type, payment_id, eligible_net_revenue,
                                                 commission_rate, amount, status, idempotency_key, available_at, kind, uncapped_amount)
        VALUES (v_rel_n1.sponsor_id, v_payment.client_id, 'N1', v_rel_n1.referral_type, v_payment.id, v_payment.net_event_village_revenue,
                v_rel_n1.rate_n1_at_creation, v_amount, 'PENDING', 'COMM_N1_' || v_payment.id || '_' || v_rel_n1.sponsor_id, v_available, 'COMMISSION',
                CASE WHEN v_calc > v_amount THEN v_calc END)
        ON CONFLICT (idempotency_key) DO NOTHING
        RETURNING id INTO v_id;
        IF v_id IS NOT NULL THEN
            PERFORM public.fin_ledger_credit(v_rel_n1.sponsor_id, 'PARRAINAGE', NULL, 'COMMISSION', v_amount, v_available,
                                             jsonb_build_object('payment_id', v_payment.id, 'commission_id', v_id, 'event_id', v_payment.event_id),
                                             'COMM-' || v_id::text, 'Commission de parrainage N1');
        END IF;
    END IF;
    IF v_amount > 0 THEN
        v_paid := v_paid || v_rel_n1.sponsor_id;
    END IF;

    SELECT * INTO v_rel_n2 FROM public.referral_relationships
     WHERE referred_id = v_rel_n1.sponsor_id AND is_active = TRUE AND expires_at >= now();
    IF NOT FOUND THEN
        EXIT acheteur;
    END IF;
    v_id := NULL;
    v_calc := public.fin_round_2(v_payment.net_event_village_revenue * v_rel_n1.rate_n2_at_creation / 100);
    v_amount := LEAST(v_calc, v_budget);
    IF public.referral_self_payer(v_rel_n2.sponsor_id, v_payment.payer_phone) THEN
        v_amount := 0;
    END IF;
    IF v_amount > 0 THEN
        INSERT INTO public.referral_commissions (sponsor_id, referred_id, generation, referral_type, payment_id, eligible_net_revenue,
                                                 commission_rate, amount, status, idempotency_key, available_at, kind, uncapped_amount)
        VALUES (v_rel_n2.sponsor_id, v_payment.client_id, 'N2', v_rel_n1.referral_type, v_payment.id, v_payment.net_event_village_revenue,
                v_rel_n1.rate_n2_at_creation, v_amount, 'PENDING', 'COMM_N2_' || v_payment.id || '_' || v_rel_n2.sponsor_id, v_available, 'COMMISSION',
                CASE WHEN v_calc > v_amount THEN v_calc END)
        ON CONFLICT (idempotency_key) DO NOTHING
        RETURNING id INTO v_id;
        IF v_id IS NOT NULL THEN
            PERFORM public.fin_ledger_credit(v_rel_n2.sponsor_id, 'PARRAINAGE', NULL, 'COMMISSION', v_amount, v_available,
                                             jsonb_build_object('payment_id', v_payment.id, 'commission_id', v_id, 'event_id', v_payment.event_id),
                                             'COMM-' || v_id::text, 'Commission de parrainage N2');
        END IF;
    END IF;
    IF v_amount > 0 THEN
        v_paid := v_paid || v_rel_n2.sponsor_id;
    END IF;
    v_budget := v_budget - v_amount;
    END acheteur;

    -- Lot 13c-1 : côté vendeur. Parrain de la propriétaire de la fiche qui vend (payments.partner_id), seulement par une
    -- relation CLIENT_TO_PRESTATAIRE (une cliente devenue partenaire n'ouvre aucun droit côté vendeur), N1 et N2 aux taux
    -- figés de CETTE relation, sur le reste du budget. Rien pour un achat de la propriétaire elle-même (son compte, son
    -- numéro ou un numéro qu'elle a déjà utilisé pour payer : un abonnement payé par la prestataire est déjà compté côté
    -- acheteur, au taux de sa relation) ; rien pour un parrain qui paie lui-même (compte ou numéro) ; jamais une seconde
    -- commission à un parrain déjà servi pour ce paiement.
    SELECT pa.user_id INTO v_owner FROM public.partners pa WHERE pa.id = v_payment.partner_id;
    IF v_owner IS NULL OR v_owner = v_payment.client_id OR public.referral_self_payer(v_owner, v_payment.payer_phone) THEN
        RETURN;
    END IF;
    SELECT * INTO v_rel_v1 FROM public.referral_relationships
     WHERE referred_id = v_owner AND referral_type = 'CLIENT_TO_PRESTATAIRE' AND is_active = TRUE AND expires_at >= now();
    IF NOT FOUND THEN
        RETURN;
    END IF;
    -- Correctifs de la contre-vérification (T1) : parrain lié à la propriétaire de la fiche → rien côté vendeur (ni N1, ni N2).
    -- a. le parrain a déjà payé avec le numéro de la propriétaire ; b. la propriétaire a déjà payé avec le numéro du parrain ;
    -- c. le numéro de la fiche est celui du parrain ou un numéro avec lequel il a payé. Limite : un 3e numéro jamais utilisé passe.
    IF public.referral_self_payer(v_rel_v1.sponsor_id, (SELECT u.phone FROM public.users u WHERE u.id = v_owner))
       OR public.referral_self_payer(v_owner, (SELECT u.phone FROM public.users u WHERE u.id = v_rel_v1.sponsor_id))
       OR public.referral_self_payer(v_rel_v1.sponsor_id, (SELECT pa.phone FROM public.partners pa WHERE pa.id = v_payment.partner_id)) THEN
        RETURN;
    END IF;
    v_id := NULL;
    v_calc := public.fin_round_2(v_payment.net_event_village_revenue * v_rel_v1.rate_n1_at_creation / 100);
    v_amount := LEAST(v_calc, v_budget);
    IF v_rel_v1.sponsor_id = v_payment.client_id OR v_rel_v1.sponsor_id = ANY (v_paid)
       OR public.referral_self_payer(v_rel_v1.sponsor_id, v_payment.payer_phone) THEN
        v_amount := 0;
    END IF;
    IF v_amount > 0 THEN
        INSERT INTO public.referral_commissions (sponsor_id, referred_id, generation, referral_type, payment_id, eligible_net_revenue,
                                                 commission_rate, amount, status, idempotency_key, available_at, kind, uncapped_amount, side)
        VALUES (v_rel_v1.sponsor_id, v_owner, 'N1', v_rel_v1.referral_type, v_payment.id, v_payment.net_event_village_revenue,
                v_rel_v1.rate_n1_at_creation, v_amount, 'PENDING', 'COMM_V_N1_' || v_payment.id || '_' || v_rel_v1.sponsor_id, v_available, 'COMMISSION',
                CASE WHEN v_calc > v_amount THEN v_calc END, 'SELLER')
        ON CONFLICT (idempotency_key) DO NOTHING
        RETURNING id INTO v_id;
        IF v_id IS NOT NULL THEN
            PERFORM public.fin_ledger_credit(v_rel_v1.sponsor_id, 'PARRAINAGE', NULL, 'COMMISSION', v_amount, v_available,
                                             jsonb_build_object('payment_id', v_payment.id, 'commission_id', v_id, 'event_id', v_payment.event_id),
                                             'COMM-' || v_id::text, 'Commission de parrainage N1 sur les ventes d''un prestataire invité');
        END IF;
        v_paid := v_paid || v_rel_v1.sponsor_id;
    END IF;
    v_budget := v_budget - v_amount;

    SELECT * INTO v_rel_v2 FROM public.referral_relationships
     WHERE referred_id = v_rel_v1.sponsor_id AND is_active = TRUE AND expires_at >= now();
    IF NOT FOUND THEN
        RETURN;
    END IF;
    v_id := NULL;
    v_calc := public.fin_round_2(v_payment.net_event_village_revenue * v_rel_v1.rate_n2_at_creation / 100);
    v_amount := LEAST(v_calc, v_budget);
    IF v_rel_v2.sponsor_id = v_payment.client_id OR v_rel_v2.sponsor_id = v_owner OR v_rel_v2.sponsor_id = ANY (v_paid)
       OR public.referral_self_payer(v_rel_v2.sponsor_id, v_payment.payer_phone) THEN
        v_amount := 0;
    END IF;
    IF v_amount > 0 THEN
        INSERT INTO public.referral_commissions (sponsor_id, referred_id, generation, referral_type, payment_id, eligible_net_revenue,
                                                 commission_rate, amount, status, idempotency_key, available_at, kind, uncapped_amount, side)
        VALUES (v_rel_v2.sponsor_id, v_owner, 'N2', v_rel_v1.referral_type, v_payment.id, v_payment.net_event_village_revenue,
                v_rel_v1.rate_n2_at_creation, v_amount, 'PENDING', 'COMM_V_N2_' || v_payment.id || '_' || v_rel_v2.sponsor_id, v_available, 'COMMISSION',
                CASE WHEN v_calc > v_amount THEN v_calc END, 'SELLER')
        ON CONFLICT (idempotency_key) DO NOTHING
        RETURNING id INTO v_id;
        IF v_id IS NOT NULL THEN
            PERFORM public.fin_ledger_credit(v_rel_v2.sponsor_id, 'PARRAINAGE', NULL, 'COMMISSION', v_amount, v_available,
                                             jsonb_build_object('payment_id', v_payment.id, 'commission_id', v_id, 'event_id', v_payment.event_id),
                                             'COMM-' || v_id::text, 'Commission de parrainage N2 sur les ventes d''un prestataire invité');
        END IF;
    END IF;
END;
$$;


-- ============================================================================
-- 2. partner_register_finalize (recopie de 20270110000002_l13c1_inscription.sql:37-142)
-- ============================================================================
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
            -- Correctifs de la contre-vérification (T1) : pas de relation si le numéro de la fiche ou du compte est celui du
            -- parrain, ou un numéro avec lequel il a payé (second compte de la même personne) ; l'inscription se fait sans parrain
            IF NOT public.referral_self_payer(v_sponsor_id, v_partner->>'phone')
               AND NOT public.referral_self_payer(v_sponsor_id, p->>'phone') THEN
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

    RETURN jsonb_build_object('ok', true, 'partner_id', v_partner_id);
END;
$$;

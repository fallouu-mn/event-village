-- Lot « Droits admin — A » (décisions de Fallou du 22/12/2026) — 4/4 : suppression du compte d'un partenaire ou d'un
-- contrôleur par l'administration (C7). Mêmes contrôles que la suppression par le titulaire
-- (lib/account/deletion-preconditions.ts), plus les ventes encore à honorer ; motif et mot de passe récent exigés.
-- Contre-vérification (I-1) : à la suppression, par l'administration ou par le titulaire, la fiche est suspendue et tout ce
-- qu'elle vend est retiré de la vente, dans la même opération (account_partner_close).
-- Lecture seule sur l'argent : aucune ligne d'argent écrite. Rejouable.

CREATE OR REPLACE FUNCTION public.admin_account_deletion_check(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor    uuid := public.try_uuid(p->>'actor_id');
    v_user     uuid := public.try_uuid(p->>'user_id');
    v_session  uuid := public.try_uuid(p->>'session_id');
    v_reason   text := left(btrim(regexp_replace(COALESCE(p->>'reason', ''), '[[:cntrl:]]', ' ', 'g')), 300);
    v_partner  uuid;
    v_is_partner boolean;
    v_is_controller boolean;
    v_kind     text;
    v_bal      jsonb;
    v_money    numeric := 0;
    v_wait     numeric := 0;
    v_progress numeric := 0;
    v_debt     numeric := 0;
    v_n        integer;
    v_title    text;
    v_blockers jsonb := '[]'::jsonb;
BEGIN
    IF v_actor IS NULL OR v_user IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Suppression incomplète.');
    END IF;
    IF NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_actor AND u.status::text = 'ACTIF')
       OR NOT COALESCE(public.admin_can(v_actor, 'users.write'), FALSE) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'FORBIDDEN', 'message', 'Action non autorisée : votre compte n’a pas la permission « Gérer les comptes ».');
    END IF;
    SELECT pa.id INTO v_partner FROM public.partners pa WHERE pa.user_id = v_user ORDER BY pa.created_at LIMIT 1;
    v_is_partner := v_partner IS NOT NULL OR EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = v_user AND r.role::text = 'PARTENAIRE');
    v_is_controller := EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = v_user AND r.role::text = 'CONTROLEUR');
    -- Compte client (ou d'administration) : règles d'avant, rien à contrôler ici
    IF NOT (v_is_partner OR v_is_controller) THEN
        RETURN jsonb_build_object('ok', true, 'required', false);
    END IF;
    IF v_is_partner AND NOT private.admin_is_super(v_actor) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'SUPERADMIN_REQUIRED', 'message', 'Seul un super-administrateur peut supprimer un compte administrateur ou partenaire.');
    END IF;
    IF char_length(v_reason) < 10 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez le motif de la suppression (10 caractères au moins) : le titulaire le reçoit.');
    END IF;
    IF NOT private.admin_password_fresh(v_actor, v_session) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PASSWORD_CONFIRMATION_REQUIRED', 'message', 'Par sécurité, saisissez votre mot de passe pour continuer.');
    END IF;

    -- Argent : soldes du grand livre (vente et parrainage), en attente compris
    FOREACH v_kind IN ARRAY CASE WHEN v_is_partner THEN ARRAY['ORGANISATEUR', 'PARRAINAGE'] ELSE ARRAY['PARRAINAGE'] END LOOP
        v_bal := public.finance_account_balance(v_user, v_kind);
        v_money := v_money + GREATEST((v_bal->>'available')::numeric, 0);
        v_wait := v_wait + GREATEST((v_bal->>'pending')::numeric, 0);
        v_progress := v_progress + (v_bal->>'in_progress')::numeric;
        v_debt := v_debt + (v_bal->>'debt')::numeric;
    END LOOP;
    IF v_money > 0 THEN
        v_blockers := v_blockers || jsonb_build_object('code', 'WITHDRAWABLE_BALANCE', 'message',
            format('Il reste %s F CFA sur ce compte : son titulaire doit d’abord les retirer.', replace(to_char(v_money, 'FM999G999G999'), ',', ' ')));
    END IF;
    IF v_wait > 0 THEN
        v_blockers := v_blockers || jsonb_build_object('code', 'PENDING_BALANCE', 'message',
            format('%s F CFA de ventes ne sont pas encore disponibles : attendez leur versement.', replace(to_char(v_wait, 'FM999G999G999'), ',', ' ')));
    END IF;
    IF v_progress > 0 THEN
        v_blockers := v_blockers || jsonb_build_object('code', 'WITHDRAWAL_IN_PROGRESS', 'message', 'Un retrait est en cours : attendez son issue.');
    END IF;
    IF v_debt > 0 THEN
        v_blockers := v_blockers || jsonb_build_object('code', 'ACCOUNT_DEBT', 'message',
            format('Ce compte doit encore %s F CFA à Event Village.', replace(to_char(v_debt, 'FM999G999G999'), ',', ' ')));
    END IF;

    -- Ventes et réservations encore à honorer
    IF v_partner IS NOT NULL THEN
        SELECT count(*)::int, min(e.title) INTO v_n, v_title FROM public.events e
         -- Un brouillon ne bloque pas : personne n'y a acheté, et l'administration ne peut ni l'annuler ni le supprimer
         WHERE e.partner_id = v_partner AND e.status::text NOT IN ('TERMINE', 'ANNULE', 'BROUILLON') AND public.event_end_at(e.id) > now();
        IF v_n > 0 THEN
            v_blockers := v_blockers || jsonb_build_object('code', 'UPCOMING_ORGANIZED_EVENT', 'message',
                CASE WHEN v_n = 1 THEN format('Un événement à venir est encore ouvert : « %s ».', v_title) ELSE format('%s événements à venir sont encore ouverts.', v_n) END);
        END IF;
        SELECT count(*)::int INTO v_n FROM public.hall_reservations h
         WHERE h.partner_id = v_partner AND h.booking_state IN ('EN_ATTENTE_PAIEMENT', 'ACOMPTE_PAYE', 'PAYEE') AND upper(h.slot) > public.hall_dakar_now();
        IF v_n > 0 THEN
            v_blockers := v_blockers || jsonb_build_object('code', 'UPCOMING_HALL_RESERVATION', 'message', format('Réservations de salle à venir : %s.', v_n));
        END IF;
        SELECT count(*)::int INTO v_n FROM public.table_reservations t
         WHERE t.partner_id = v_partner AND t.booking_state IN ('EN_ATTENTE_PAIEMENT', 'EN_ATTENTE_ACCEPTATION', 'CONFIRMEE') AND upper(t.slot) > public.hall_dakar_now();
        IF v_n > 0 THEN
            v_blockers := v_blockers || jsonb_build_object('code', 'UPCOMING_TABLE_RESERVATION', 'message', format('Réservations de table à venir : %s.', v_n));
        END IF;
        SELECT count(*)::int INTO v_n FROM public.orders o
         WHERE o.partner_id = v_partner AND o.order_state IN ('EN_ATTENTE_PAIEMENT', 'RECUE', 'ACCEPTEE', 'EN_PREPARATION', 'PRETE', 'EN_ROUTE');
        IF v_n > 0 THEN
            v_blockers := v_blockers || jsonb_build_object('code', 'OPEN_ORDER', 'message', format('Commandes en cours : %s.', v_n));
        END IF;
        -- Espèces d'un événement annulé que l'organisatrice doit encore rendre (même liste que event_cash_refunds)
        SELECT count(*)::int INTO v_n
          FROM public.payments py JOIN public.events e ON e.id = py.event_id
         WHERE e.partner_id = v_partner AND e.status::text = 'ANNULE' AND NOT py.is_platform_payment AND py.payment_target::text = 'TICKET'
           AND py.status::text = 'SUCCESS' AND py.amount > 0
           AND NOT EXISTS (SELECT 1 FROM public.event_cash_refund_marks m WHERE m.payment_id = py.id);
        IF v_n > 0 THEN
            v_blockers := v_blockers || jsonb_build_object('code', 'CASH_REFUND_DUE', 'message', format('Ventes en espèces d’un événement annulé encore à rembourser : %s.', v_n));
        END IF;
    END IF;
    IF EXISTS (SELECT 1 FROM public.controller_shifts s WHERE s.status = 'OUVERT' AND (s.controller_id = v_user OR s.partner_id = v_partner)) THEN
        v_blockers := v_blockers || jsonb_build_object('code', 'OPEN_SHIFT', 'message', 'Une caisse est encore ouverte : elle doit être clôturée.');
    END IF;

    IF jsonb_array_length(v_blockers) > 0 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ACCOUNT_NOT_FREE', 'blockers', v_blockers, 'message',
            'Ce compte ne peut pas être supprimé pour le moment. ' || (SELECT string_agg(b->>'message', ' ' ORDER BY o) FROM jsonb_array_elements(v_blockers) WITH ORDINALITY AS x(b, o)));
    END IF;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
    VALUES (v_actor, CASE WHEN private.admin_is_super(v_actor) THEN 'SUPERADMIN' ELSE 'ADMIN' END, 'PRO_ACCOUNT_DELETION_AUTHORIZED', 'users', v_user,
            jsonb_build_object('reason', v_reason, 'partner', v_is_partner, 'controller', v_is_controller));
    RETURN jsonb_build_object('ok', true, 'required', true, 'reason', v_reason);
END;
$$;
REVOKE ALL ON FUNCTION public.admin_account_deletion_check(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_account_deletion_check(jsonb) TO service_role;

-- ── I-1 : fiche suspendue et ventes fermées au moment de la suppression ──────────────────────────────────────────────────
-- Appelée par lib/admin/admin.service.ts (anonymizeUser), pour la suppression par l'administration ET par le titulaire, juste
-- avant la fermeture du compte de connexion : jamais une vente ouverte pour un compte fermé. Tout ou rien, rejouable (un
-- second appel ne change rien). Les réservations déjà prises ne sont pas touchées.
CREATE OR REPLACE FUNCTION public.account_partner_close(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user     uuid := public.try_uuid(p->>'user_id');
    v_actor    uuid := public.try_uuid(p->>'actor_id');
    v_old      text;
    v_role     text;
    v_halls    integer := 0;
    v_venues   integer := 0;
    v_products integer := 0;
    v_n        integer;
    v_partners jsonb := '[]'::jsonb;
    pa         record;
BEGIN
    IF v_user IS NULL OR v_actor IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Fermeture incomplète.');
    END IF;
    IF v_actor IS DISTINCT FROM v_user AND NOT private.admin_is_super(v_actor)
       AND EXISTS (SELECT 1 FROM public.partners x WHERE x.user_id = v_user) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'FORBIDDEN', 'message', 'Seul un super-administrateur ou le titulaire ferme une fiche partenaire.');
    END IF;
    v_role := CASE WHEN v_actor = v_user THEN 'PARTENAIRE' ELSE 'SUPERADMIN' END;
    FOR pa IN
        SELECT x.id, x.slug, x.status::text AS status FROM public.partners x WHERE x.user_id = v_user ORDER BY x.id FOR NO KEY UPDATE OF x
    LOOP
        v_old := pa.status;
        UPDATE public.partners
           SET status = 'SUSPENDU'::public.partner_status, is_verified = FALSE, suspended_reason = 'Compte supprimé', updated_at = now()
         WHERE id = pa.id AND status::text <> 'SUSPENDU';
        -- Le titulaire a l'avis de suppression de son compte, pas celui d'une suspension
        UPDATE public.notification_outbox
           SET status = 'CANCELLED', reason = 'ACCOUNT_DELETED', finished_at = now()
         WHERE recipient_user_id = v_user AND status = 'PENDING'
           AND idempotency_key LIKE 'PARTNER_SUSPENDED:' || pa.id::text || ':tx' || txid_current()::text || '%';
        -- Une fiche refusée n'est déjà plus en vente : la modifier la remettrait en file de validation (gardes de validation)
        UPDATE public.halls SET is_active = FALSE, updated_at = now()
         WHERE partner_id = pa.id AND is_active AND validation_status <> 'REFUSEE';
        GET DIAGNOSTICS v_n = ROW_COUNT;
        v_halls := v_halls + v_n;
        UPDATE public.venues SET is_active = FALSE, orders_open = FALSE, updated_at = now()
         WHERE partner_id = pa.id AND (is_active OR orders_open) AND validation_status <> 'REFUSEE';
        GET DIAGNOSTICS v_n = ROW_COUNT;
        v_venues := v_venues + v_n;
        UPDATE public.products SET status = 'INDISPONIBLE'::public.product_status, updated_at = now()
         WHERE partner_id = pa.id AND archived_at IS NULL AND status::text IN ('DISPONIBLE', 'EPUISE');
        GET DIAGNOSTICS v_n = ROW_COUNT;
        v_products := v_products + v_n;
        v_partners := v_partners || jsonb_build_object('id', pa.id, 'slug', pa.slug, 'old_status', v_old);
        IF v_old <> 'SUSPENDU' OR v_halls + v_venues + v_products > 0 THEN
            INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, new_value, metadata)
            VALUES (v_actor, v_role, 'PARTNER_CLOSED_WITH_ACCOUNT', 'partners', pa.id, jsonb_build_object('status', v_old),
                    jsonb_build_object('status', 'SUSPENDU'), jsonb_build_object('halls', v_halls, 'venues', v_venues, 'products', v_products));
        END IF;
    END LOOP;
    RETURN jsonb_build_object('ok', true, 'partners', v_partners, 'halls', v_halls, 'venues', v_venues, 'products', v_products);
END;
$$;
REVOKE ALL ON FUNCTION public.account_partner_close(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.account_partner_close(jsonb) TO service_role;

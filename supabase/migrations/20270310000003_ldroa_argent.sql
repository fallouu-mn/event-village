-- Lot « Droits admin — A » (décisions de Fallou du 22/12/2026) — 3/4 : décisions d'argent de l'administration.
--   C3 (Q2) : retrait bloqué (renvoyer, marquer versé, constater non versé) : superadministrateur seul, mot de passe récent,
--             motif ; le bénéficiaire reçoit un avis qui nomme l'administration et donne le motif ;
--   Q3 : remboursement d'un billet, annulation d'une réservation de salle ou de table par l'administration : raison d'une
--        liste fermée, suivie d'un commentaire ; le partenaire est prévenu ;
--   C8a (Q4) : aucun payeur par défaut à l'annulation d'une commande ni au jugement d'une absence ;
--   C8b (Q5) : espèces rendues déclarées par le superadministrateur seul, organisatrice suspendue ou injoignable.
-- Montants, calculs, écritures et ordre des verrous inchangés. Rejouable.

-- ── Q3 : liste fermée des raisons ───────────────────────────────────────────────────────────────────────────────────
-- Même liste que lib/admin/refund-motives.ts (égalité vérifiée par tests/schema/ldroa-statique.test.ts).
CREATE OR REPLACE FUNCTION private.admin_refund_reason_ok(p_reason text)
RETURNS boolean
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
    SELECT EXISTS (
        SELECT 1 FROM unnest(ARRAY[
            'Demande du client : achat en double ou par erreur',
            'Demande du client : ne peut plus venir',
            'Demande du client : prestation non assurée ou non conforme',
            'Modération : contenu ou partenaire contraire aux règles',
            'Modération : opération irrégulière'
        ]) AS m(label)
         WHERE starts_with(COALESCE(p_reason, ''), m.label || ' — ')
           AND char_length(btrim(substr(p_reason, char_length(m.label || ' — ') + 1))) >= 5)
$$;
REVOKE ALL ON FUNCTION private.admin_refund_reason_ok(text) FROM PUBLIC, anon, authenticated;

-- ── C3 : avis au bénéficiaire d'un retrait ──────────────────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION private.withdrawal_decision_notice(p_cashout uuid, p_decision text, p_reason text, p_actor uuid)
RETURNS void
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    c record;
BEGIN
    SELECT x.id, x.kind, x.amount, x.beneficiary_user_id,
           (SELECT w.account_kind FROM public.withdrawals w WHERE w.id = x.withdrawal_id OR w.cashout_id = x.id LIMIT 1) AS account_kind
      INTO c FROM public.cashouts x WHERE x.id = p_cashout;
    IF c.id IS NULL OR c.kind <> 'WITHDRAWAL' OR c.beneficiary_user_id IS NULL THEN
        RETURN;
    END IF;
    PERFORM public.notif_enqueue(jsonb_build_object(
        'type', 'WITHDRAWAL_DECIDED_BY_ADMIN', 'key', 'WITHDRAWAL_DECIDED_BY_ADMIN:' || c.id::text || ':' || txid_current()::text,
        'user_id', c.beneficiary_user_id, 'actor_id', p_actor,
        'data', jsonb_strip_nulls(jsonb_build_object('cashout_id', c.id, 'decision', p_decision, 'amount', c.amount,
                                                     'reason', p_reason, 'account_kind', c.account_kind))));
END;
$$;
REVOKE ALL ON FUNCTION private.withdrawal_decision_notice(uuid, text, text, uuid) FROM PUBLIC, anon, authenticated;

-- Recopie de la dernière définition (20261109000007_lot9bis_versements.sql).
CREATE OR REPLACE FUNCTION public.cashout_admin_decide(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_id        uuid;
    v_actor     uuid;
    v_action    text := upper(btrim(COALESCE(p->>'action', '')));
    v_reason    text := btrim(COALESCE(p->>'reason', ''));
    v_ref       text := NULLIF(btrim(COALESCE(p->>'reference', '')), '');
    v_fees      numeric;
    v_provider  text := upper(NULLIF(btrim(COALESCE(p->>'provider_status', '')), ''));
    v_ustatus   text;
    v_super     boolean;
    v_allowed   boolean;
    v_role      text;
    c           record;
    v_first     text;
    v_last      text;
    v_name_fix  boolean := false;
    v_session   uuid := public.try_uuid(p->>'session_id');
BEGIN
    BEGIN
        v_id := NULLIF(p->>'cashout_id', '')::uuid;
        v_actor := NULLIF(p->>'actor_id', '')::uuid;
    EXCEPTION WHEN invalid_text_representation THEN
        RETURN jsonb_build_object('ok', false, 'code', 'CASHOUT_NOT_FOUND', 'message', 'Versement introuvable.');
    END;
    IF v_action NOT IN ('RESEND', 'MARK_PAID') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_FIELD', 'message', 'Décision inconnue.');
    END IF;
    IF char_length(v_reason) < 10 OR char_length(v_reason) > 500 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez la raison (10 caractères au moins).');
    END IF;

    -- Administrateur ACTIF : SUPERADMIN, ou ADMIN avec la permission refunds.manage (jamais users.role)
    SELECT u.status::text INTO v_ustatus FROM public.users u WHERE u.id = v_actor;
    v_super := EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = v_actor AND r.role::text = 'SUPERADMIN');
    v_allowed := COALESCE(public.admin_can(v_actor, 'refunds.manage'), FALSE);   -- Droits admin A (M5)
    IF v_actor IS NULL OR v_ustatus IS DISTINCT FROM 'ACTIF' OR NOT v_allowed THEN
        RETURN jsonb_build_object('ok', false, 'code', 'FORBIDDEN', 'message', 'Action non autorisée.');
    END IF;
    v_role := CASE WHEN v_super THEN 'SUPERADMIN' ELSE 'ADMIN' END;

    IF v_action = 'MARK_PAID' THEN
        IF v_ref IS NULL OR NOT (v_ref ~ '^TX[A-Za-z0-9]{8}$'
                                 OR v_ref ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$') THEN
            RETURN jsonb_build_object('ok', false, 'code', 'REFERENCE_REQUIRED', 'message', 'Indiquez la référence SamirPay du versement.');
        END IF;
        IF NULLIF(btrim(COALESCE(p->>'fees', '')), '') IS NOT NULL THEN
            BEGIN
                v_fees := (p->>'fees')::numeric;
            EXCEPTION WHEN invalid_text_representation THEN
                v_fees := -1;
            END;
            IF v_fees < 0 THEN
                RETURN jsonb_build_object('ok', false, 'code', 'INVALID_FIELD', 'message', 'Frais invalides : indiquez un montant positif ou nul.');
            END IF;
        END IF;
    END IF;

    SELECT * INTO c FROM public.cashouts WHERE cashouts.id = v_id FOR UPDATE;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'CASHOUT_NOT_FOUND', 'message', 'Versement introuvable.');
    END IF;
    -- Droits admin A (C3, Q2) : l'argent d'un retrait appartient au partenaire (ou au parrain) : superadministrateur seul,
    -- mot de passe saisi dans cette session depuis moins de 10 minutes
    IF c.kind = 'WITHDRAWAL' AND NOT v_super THEN
        RETURN jsonb_build_object('ok', false, 'code', 'SUPERADMIN_ONLY',
            'message', 'Seul un super-administrateur décide d’un retrait bloqué.');
    END IF;
    IF c.kind = 'WITHDRAWAL' AND NOT private.admin_password_fresh(v_actor, v_session) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PASSWORD_CONFIRMATION_REQUIRED',
            'message', 'Par sécurité, saisissez votre mot de passe pour continuer.');
    END IF;
    IF c.status = 'CONFIRME' OR (c.kind = 'WITHDRAWAL' AND c.status = 'ECHOUE') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ALREADY_FINAL',
            'message', 'Ce versement est déjà clos : aucune décision n’est possible.');
    END IF;

    IF v_action = 'RESEND' THEN
        -- B3 : renvoi seulement si rien n'est parti
        IF c.status IN ('INCERTAIN', 'ENVOYE') THEN
            IF c.samirpay_transaction_id IS NULL THEN
                RETURN jsonb_build_object('ok', false, 'code', 'NOT_RESENDABLE',
                    'message', 'Ce versement ne peut pas être renvoyé : rien ne prouve qu’il n’est pas parti. Vérifiez auprès du support SamirPay, puis marquez-le versé s’il l’est.');
            END IF;
            IF v_provider = 'PENDING' THEN
                RETURN jsonb_build_object('ok', false, 'code', 'PROVIDER_PENDING',
                    'message', 'SamirPay indique que ce versement est encore en cours : attendez son issue.');
            END IF;
            -- B3 : SamirPay dit SUCCESS → confirmé d'office, rien ne repart ; la décision reste journalisée
            IF v_provider = 'SUCCESS' THEN
                UPDATE public.cashouts
                   SET status = 'CONFIRME', confirmed_at = now(), provider_status = 'SUCCESS', last_error = NULL, updated_at = now()
                 WHERE cashouts.id = c.id;
                PERFORM public.cashout_finalize(c.id, 'CONFIRME', c.samirpay_transaction_id);
                INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
                VALUES (v_actor, v_role, 'CASHOUT_RESENT', 'cashouts', c.id, jsonb_strip_nulls(jsonb_build_object(
                    'reason', v_reason, 'previous_status', c.status, 'samirpay_transaction_id', c.samirpay_transaction_id,
                    'provider_status', v_provider, 'outcome', 'CONFIRME_PAR_SAMIRPAY', 'kind', c.kind, 'amount', c.amount)));
                PERFORM private.withdrawal_decision_notice(c.id, 'CONFIRME_PAR_SAMIRPAY', v_reason, v_actor);
                RETURN jsonb_build_object('ok', true, 'status', 'CONFIRME', 'confirmed_by_provider', true);
            END IF;
            IF v_provider IS NULL OR v_provider NOT IN ('FAILED', 'CANCELLED') THEN
                RETURN jsonb_build_object('ok', false, 'code', 'NOT_RESENDABLE',
                    'message', 'Ce versement ne peut pas être renvoyé : rien ne prouve qu’il n’est pas parti. Vérifiez auprès du support SamirPay, puis marquez-le versé s’il l’est.');
            END IF;
        ELSIF c.status = 'A_ENVOYER' THEN
            IF c.send_started_at IS NOT NULL THEN
                RETURN jsonb_build_object('ok', false, 'code', 'NOT_RESENDABLE',
                    'message', 'Ce versement ne peut pas être renvoyé : rien ne prouve qu’il n’est pas parti. Vérifiez auprès du support SamirPay, puis marquez-le versé s’il l’est.');
            END IF;
            IF c.blocked_reason = 'SIMULATED' THEN
                RETURN jsonb_build_object('ok', false, 'code', 'NOT_RESENDABLE',
                    'message', 'Ce versement a été créé en mode simulé : il ne part jamais en réel.');
            END IF;
            IF c.blocked_reason IN ('OPERATOR_UNKNOWN', 'PHONE_UNKNOWN') THEN
                RETURN jsonb_build_object('ok', false, 'code', 'NOT_RESENDABLE',
                    'message', 'Ce versement ne peut pas être renvoyé : l’opérateur ou le numéro du bénéficiaire est inconnu. Marquez-le versé s’il a été réglé autrement.');
            END IF;
            IF c.blocked_reason = 'NAME_UNKNOWN' THEN
                SELECT NULLIF(btrim(u.first_name), ''), NULLIF(btrim(u.last_name), '') INTO v_first, v_last
                  FROM public.users u WHERE u.id = c.beneficiary_user_id;
                IF v_first IS NULL OR v_last IS NULL THEN
                    RETURN jsonb_build_object('ok', false, 'code', 'NAME_STILL_UNKNOWN',
                        'message', 'Le prénom ou le nom du bénéficiaire manque encore : complétez son profil, puis renvoyez le versement.');
                END IF;
                v_name_fix := true;
            END IF;
        END IF;

        UPDATE public.cashouts
           SET status = 'A_ENVOYER', blocked_reason = NULL, send_started_at = NULL, sent_at = NULL, last_error = NULL,
               samirpay_transaction_id = NULL, provider_status = NULL, delay_flagged_at = NULL, alerted_at = NULL,
               first_name = CASE WHEN v_name_fix THEN v_first ELSE first_name END,
               last_name = CASE WHEN v_name_fix THEN v_last ELSE last_name END,
               updated_at = now()
         WHERE cashouts.id = c.id;
        IF c.refund_id IS NOT NULL THEN
            UPDATE public.refunds SET status = 'PENDING', updated_at = now() WHERE refunds.id = c.refund_id AND status = 'FAILED';
        END IF;
        INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
        VALUES (v_actor, v_role, 'CASHOUT_RESENT', 'cashouts', c.id, jsonb_strip_nulls(jsonb_build_object(
            'reason', v_reason, 'previous_status', c.status, 'blocked_reason', c.blocked_reason,
            'samirpay_transaction_id', c.samirpay_transaction_id, 'provider_status', v_provider,
            'kind', c.kind, 'amount', c.amount)));
        PERFORM private.withdrawal_decision_notice(c.id, 'RENVOYE', v_reason, v_actor);
        RETURN jsonb_build_object('ok', true, 'status', 'A_ENVOYER');
    END IF;

    -- MARK_PAID : versé hors de l'envoi automatique, sur la foi de la référence SamirPay
    IF c.status IN ('INCERTAIN', 'ENVOYE') AND v_provider IN ('FAILED', 'CANCELLED') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PROVIDER_SAYS_FAILED',
            'message', 'SamirPay indique que ce versement a échoué : renvoyez-le plutôt.');
    END IF;
    UPDATE public.cashouts
       SET status = 'CONFIRME', confirmed_at = now(), provider_status = 'MANUEL', samirpay_reference = v_ref,
           samirpay_fees = COALESCE(v_fees, samirpay_fees), blocked_reason = NULL, last_error = NULL, updated_at = now()
     WHERE cashouts.id = c.id;
    PERFORM public.cashout_finalize(c.id, 'CONFIRME', v_ref);
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
    VALUES (v_actor, v_role, 'CASHOUT_MARKED_PAID', 'cashouts', c.id, jsonb_strip_nulls(jsonb_build_object(
        'reason', v_reason, 'reference', v_ref, 'fees', v_fees, 'previous_status', c.status,
        'blocked_reason', c.blocked_reason, 'provider_status', v_provider, 'kind', c.kind, 'amount', c.amount)));
    PERFORM private.withdrawal_decision_notice(c.id, 'MARQUE_VERSE', v_reason, v_actor);
    RETURN jsonb_build_object('ok', true, 'status', 'CONFIRME');
END;
$$;

-- Recopie de la dernière définition (20261110000005_lot9ter_argent.sql).
CREATE OR REPLACE FUNCTION public.cashout_admin_not_sent(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_id      uuid := public.try_uuid(p->>'cashout_id');
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_session uuid := public.try_uuid(p->>'session_id');
    v_reason  text := btrim(COALESCE(p->>'reason', ''));
    v_ref     text := btrim(COALESCE(p->>'reference', ''));
    c         record;
BEGIN
    IF v_id IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'CASHOUT_NOT_FOUND', 'message', 'Versement introuvable.');
    END IF;
    IF char_length(v_reason) < 10 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez la raison (10 caractères au moins).');
    END IF;
    IF char_length(v_reason) > 500 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'La raison ne doit pas dépasser 500 caractères.');
    END IF;
    IF char_length(v_ref) NOT BETWEEN 1 AND 100 OR v_ref ~ '[[:cntrl:]]' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'SUPPORT_REFERENCE_REQUIRED',
            'message', 'Indiquez la référence du support SamirPay (100 caractères au plus).');
    END IF;

    -- Acteur, sans verrou : SUPERADMIN par user_roles (jamais users.role), compte ACTIF
    IF v_actor IS NULL
       OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_actor AND u.status::text = 'ACTIF')
       OR NOT EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = v_actor AND r.role::text = 'SUPERADMIN') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'SUPERADMIN_ONLY',
            'message', 'Seul un superadmin peut constater qu’un versement n’est pas parti.');
    END IF;

    -- Mot de passe saisi dans cette session depuis moins de 10 minutes (deuxième contrôle, D9)
    IF v_session IS NULL OR NOT EXISTS (
        SELECT 1 FROM public.password_confirmations pc
         WHERE pc.session_id = v_session AND pc.user_id = v_actor
           AND pc.confirmed_at > clock_timestamp() - interval '10 minutes') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PASSWORD_CONFIRMATION_REQUIRED',
            'message', 'Par sécurité, saisissez votre mot de passe pour continuer.');
    END IF;

    SELECT * INTO c FROM public.cashouts WHERE cashouts.id = v_id FOR UPDATE;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'CASHOUT_NOT_FOUND', 'message', 'Versement introuvable.');
    END IF;
    -- Après le verrou : un second constat concurrent voit l'ECHOUE du premier
    IF c.status <> 'INCERTAIN' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_UNCERTAIN',
            'message', 'Ce versement n’est plus à l’issue incertaine : relisez la liste.');
    END IF;
    IF c.samirpay_transaction_id IS NOT NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PROVIDER_ID_KNOWN',
            'message', 'SamirPay a un identifiant pour ce versement : son statut fait foi. Renvoyez-le (le statut est relu d’abord) ou marquez-le versé.');
    END IF;

    -- Transition journalisée par trg_audit_cashouts ; avis par trg_cashouts_notify (inchangés)
    UPDATE public.cashouts
       SET status = 'ECHOUE', provider_status = 'NON_VERSE', last_error = 'Non versé : constaté avec le support SamirPay',
           not_sent_reference = v_ref, not_sent_reason = v_reason, not_sent_at = now(), not_sent_by = v_actor,
           updated_at = now()
     WHERE cashouts.id = c.id;
    PERFORM public.cashout_finalize(c.id, 'ECHOUE', 'Non versé (constaté avec le support SamirPay)');

    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
    VALUES (v_actor, 'SUPERADMIN', 'CASHOUT_NOT_SENT', 'cashouts', c.id, jsonb_build_object(
        'reference', v_ref, 'reason', v_reason, 'previous_status', c.status, 'kind', c.kind, 'amount', c.amount,
        'attempt_count', c.attempt_count, 'last_error', c.last_error));

    -- Droits admin A (C3) : le bénéficiaire d'un retrait sait qui a décidé et pourquoi
    PERFORM private.withdrawal_decision_notice(c.id, 'NON_VERSE', v_reason, v_actor);
    RETURN jsonb_build_object('ok', true, 'status', 'ECHOUE', 'kind', c.kind);
END;
$$;

-- ── Q3 : billet, salle, table ───────────────────────────────────────────────────────────────────────────────────────
-- Recopie de la dernière définition (20261201000005_l11c_remboursement.sql).
CREATE OR REPLACE FUNCTION public.ticket_refund_request(p_ticket_id uuid, p_actor uuid, p_reason text)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_key text := 'REFUND-TKT-' || p_ticket_id::text;
    v_payment_id uuid;
    v_category uuid;
    p record;
    t record;
    v_ref record;
    v_user record;
    v_blocked text;
    v_refund uuid;
    v_cashout uuid;
    v_share numeric;
    v_prev_amount numeric;
    v_prev_agg numeric;
    v_agg_share numeric;
    v_bearer text;
    v_apply jsonb;
    v_platform boolean;
    v_ev record;
    v_is_owner boolean;
    v_is_staff boolean;
    v_is_holder boolean;
    v_active boolean;
    v_as text;
    v_ctx text;
    v_mode text;
    v_amount numeric;
    v_tr record;
    v_data jsonb;
    v_target uuid;
    v_inv_phone text;
    v_payer uuid;
    v_holder_notice boolean := FALSE;
    v_cat_name text;
BEGIN
    -- Finition 2a (1a) : fiche SUSPENDU, événements en lecture seule pour la partenaire (l'admin events.write garde ses actions)
    -- alias tk : la fonction déclare une variable t (référence « t.event_id » ambiguë pour PL/pgSQL)
    IF public.partner_owner_suspended((SELECT tk.event_id FROM public.tickets tk WHERE tk.id = p_ticket_id), p_actor) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PARTNER_SUSPENDED', 'message', 'Votre compte organisateur est suspendu : vos événements ne sont plus modifiables. Contactez le support.');
    END IF;
    SELECT payment_id, category_id INTO v_payment_id, v_category FROM public.tickets WHERE id = p_ticket_id;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'TICKET_NOT_FOUND', 'message', 'Billet introuvable.');
    END IF;
    IF v_payment_id IS NOT NULL THEN
        SELECT * INTO p FROM public.payments WHERE id = v_payment_id FOR UPDATE;
    END IF;
    PERFORM 1 FROM public.ticket_categories WHERE id = v_category FOR NO KEY UPDATE;
    -- Lot 9 bis (R61, 3.3) : transferts en attente du billet avant le billet (ordre de ticket_transfer_accept)
    PERFORM 1 FROM public.ticket_transfers x
     WHERE x.ticket_id = p_ticket_id AND x.status::text = 'PENDING'
     ORDER BY x.id
       FOR UPDATE OF x;
    SELECT * INTO t FROM public.tickets WHERE id = p_ticket_id FOR UPDATE;
    -- Lot 11c-a : une place d'une table ne se rembourse jamais seule (table entière au report, à la demande du
    -- titulaire : event_table_postponement_refund ; annulation de l'événement : paiement entier)
    IF t.event_table_booking_id IS NOT NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'TABLE_SEAT_NOT_ALONE', 'message', 'Cette place fait partie d’une table : seule la table entière se rembourse, à la demande de son titulaire.');
    END IF;

    -- Lot 9 bis (R11, B21) : qui agit, sur quel événement (lecture sans verrou, comme event_transition)
    SELECT e.id, e.status::text AS status, pa.user_id AS owner_id INTO v_ev
      FROM public.events e JOIN public.partners pa ON pa.id = e.partner_id
     WHERE e.id = t.event_id;
    v_is_owner := p_actor IS NOT NULL AND v_ev.owner_id IS NOT DISTINCT FROM p_actor;
    v_is_staff := p_actor IS NOT NULL AND EXISTS (SELECT 1 FROM public.user_roles r
                                                   WHERE r.user_id = p_actor AND r.role::text IN ('ADMIN', 'SUPERADMIN'));
    v_is_holder := p_actor IS NOT NULL AND t.user_id IS NOT DISTINCT FROM p_actor;
    v_active := EXISTS (SELECT 1 FROM public.users u WHERE u.id = p_actor AND u.status::text = 'ACTIF');

    SELECT * INTO v_ref FROM public.refunds WHERE refund_transaction_id = v_key;
    IF FOUND AND (v_is_owner OR v_is_staff OR v_is_holder) THEN
        RETURN jsonb_build_object('ok', true, 'already', true,
            'mode', CASE WHEN v_ref.settlement = 'ORGANISATEUR' THEN 'ORGANISATEUR' ELSE 'CASHOUT' END,
            'refund_id', v_ref.id, 'cashout_id', v_ref.cashout_id, 'amount', v_ref.amount);
    END IF;

    IF v_ev.status = 'ANNULE' THEN
        -- Contexte d'annulation (event_cancel) : aucune règle de date, l'acteur a été contrôlé par event_cancel
        v_ctx := 'CANCELLATION';
        v_as := CASE WHEN v_is_owner THEN 'OWNER' WHEN v_is_staff THEN 'ADMIN' END;
    ELSIF NOT v_active THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ACCOUNT_NOT_ACTIVE', 'message', 'Votre compte n’est pas actif.');
    -- Contre-vérification (mineur 1) : un administrateur qui demande pour SON billet, après un report, est un porteur comme un
    -- autre. Motif fixe de la route du porteur (app/api/tickets/[id]/refund), jamais une raison de la liste fermée
    ELSIF public.admin_can(p_actor, 'refunds.manage') AND NOT (v_is_holder AND COALESCE(p_reason, '') = 'Report de l’événement') THEN
        -- Droits admin A (Q3) : seulement sur demande du client ou en modération, raison d'une liste fermée
        IF NOT private.admin_refund_reason_ok(p_reason) THEN
                RETURN jsonb_build_object('ok', false, 'code', 'REFUND_MOTIVE_REQUIRED',
                'message', 'Choisissez la raison dans la liste (demande du client ou modération), puis ajoutez un commentaire de 5 caractères au moins.');
        END IF;
        v_ctx := 'DIRECT';
        v_as := 'ADMIN';
    ELSIF v_is_owner THEN
        IF now() > public.event_end_at(v_ev.id) THEN
            RETURN jsonb_build_object('ok', false, 'code', 'REFUND_CLOSED_AFTER_EVENT',
                'message', 'L’événement est terminé : seul Event Village peut encore rembourser ce billet. Contactez le support.');
        END IF;
        v_ctx := 'DIRECT';
        v_as := 'OWNER';
    ELSIF v_is_holder THEN
        -- Lot 9 bis (R32, B23) : le porteur, seulement quand un report de plus de 24 h lui ouvre le droit
        IF NOT public.ticket_postponement_refund_open(t.id) THEN
            RETURN jsonb_build_object('ok', false, 'code', 'POSTPONEMENT_REFUND_CLOSED',
                'message', 'Ce billet n’ouvre pas de remboursement : l’événement n’a pas été reporté de plus de 24 h, ou il a commencé.');
        END IF;
        v_ctx := 'POSTPONEMENT';
        v_as := 'HOLDER';
    END IF;
    IF v_as IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'FORBIDDEN',
                                  'message', 'Remboursement réservé à l’organisateur ou à un administrateur habilité.');
    END IF;

    IF t.status::text <> 'VALIDE' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'TICKET_NOT_REFUNDABLE', 'status', t.status::text,
                                  'message', format('Billet %s : remboursement impossible.', t.status));
    END IF;

    -- Branche du billet et refus du paiement, décidés avant toute écriture
    IF v_payment_id IS NOT NULL THEN
        v_platform := p.is_platform_payment;
    END IF;
    IF COALESCE(t.price, 0) = 0 THEN
        -- Billet gratuit ou invitation : annulé, rien à rembourser
        v_mode := 'AUCUN';
        v_amount := 0;
    ELSIF NOT COALESCE(v_platform, FALSE) THEN
        -- Billet payé hors plateforme (espèces) : à rembourser par l'organisateur, aucun cashout
        v_mode := 'ORGANISATEUR';
        v_amount := t.price;
    ELSE
        IF p.status::text NOT IN ('SUCCESS', 'PARTIAL') THEN
            RETURN jsonb_build_object('ok', false, 'code', 'PAYMENT_NOT_REFUNDABLE', 'status', p.status::text,
                                      'message', 'Le paiement de ce billet ne peut pas être remboursé.');
        END IF;
        -- Part du paiement correspondant au billet, jamais au-delà du reste à rembourser
        SELECT COALESCE(sum(amount), 0), COALESCE(sum(aggregator_fee_share), 0) INTO v_prev_amount, v_prev_agg
          FROM public.refunds WHERE payment_id = p.id AND settlement = 'PLATEFORME';
        v_share := LEAST(t.price + t.service_fee, p.amount - v_prev_amount);
        IF v_share <= 0 THEN
            RETURN jsonb_build_object('ok', false, 'code', 'ALREADY_REFUNDED', 'message', 'Ce paiement est déjà entièrement remboursé.');
        END IF;
        v_mode := 'CASHOUT';
        v_amount := v_share;
    END IF;

    -- Lot 9 ter (9t.2, consigne 0.2, B-D4) : porteur actuel d'un billet transféré et accepté (transfert CLAIMED avec
    -- expéditeur), qui n'est pas le payeur (règle R13), d'un billet remboursé à l'acheteur d'origine ou par
    -- l'organisateur, hors annulation de l'événement (les porteurs y reçoivent EVENT_CANCELLED). Lecture des transferts
    -- CLAIMED sans verrou (lignes terminales) ; p n'est lu que si le billet a un paiement.
    IF v_payment_id IS NOT NULL THEN
        v_payer := p.client_id;
    END IF;
    v_holder_notice := v_ctx <> 'CANCELLATION' AND v_mode IN ('CASHOUT', 'ORGANISATEUR')
        AND t.user_id IS NOT NULL AND t.user_id IS DISTINCT FROM v_payer
        AND EXISTS (SELECT 1 FROM public.ticket_transfers x
                     WHERE x.ticket_id = t.id AND x.status::text = 'CLAIMED' AND x.from_user_id IS NOT NULL);

    -- Lot 9 bis (B45, contrat 6.3) : journal dans la transaction ; un échec du journal annule le remboursement
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
    VALUES (p_actor, CASE v_as WHEN 'OWNER' THEN 'PARTENAIRE' WHEN 'ADMIN' THEN 'ADMIN' ELSE 'CLIENT' END,
            'TICKET_REFUND_REQUESTED', 'tickets', t.id,
            jsonb_build_object('as', v_as, 'context', v_ctx, 'reason', COALESCE(p_reason, 'Remboursement'),
                               'mode', v_mode, 'amount', v_amount, 'event_id', t.event_id, 'payment_id', v_payment_id));

    -- Droits admin A (Q3) : l'organisatrice sait que l'administration a remboursé ou annulé ce billet, et pourquoi
    IF v_as = 'ADMIN' AND v_ctx = 'DIRECT' AND v_ev.owner_id IS NOT NULL THEN
        PERFORM public.notif_enqueue(jsonb_build_object(
            'type', 'TICKET_REFUNDED_BY_ADMIN', 'key', 'TICKET_REFUNDED_BY_ADMIN:' || t.id::text,
            'user_id', v_ev.owner_id, 'actor_id', p_actor, 'event_id', t.event_id,
            'data', COALESCE(public.notif_event_data(t.event_id), '{}'::jsonb)
                    || jsonb_build_object('ticket_id', t.id, 'ticket_number', t.ticket_number, 'mode', v_mode,
                                          'amount', v_amount, 'reason', left(p_reason, 300))));
    END IF;

    -- Lot 9 bis (R61, B24, B53) : le transfert en attente est annulé dans la même transaction, le billet déverrouillé ;
    -- le destinataire d'un vrai transfert (avec expéditeur) est prévenu (TRANSFER_REVOKED : SMS au numéro, in-app,
    -- push et email au compte vérifié de ce numéro). event_cancel a déjà révoqué les siens (contexte d'annulation).
    FOR v_tr IN
        UPDATE public.ticket_transfers x
           SET status = 'CANCELLED', cancelled_at = now()
         WHERE x.ticket_id = t.id AND x.status::text = 'PENDING'
        RETURNING x.id, x.from_user_id, x.to_phone_or_email
    LOOP
        IF v_ctx <> 'CANCELLATION' AND v_tr.from_user_id IS NOT NULL AND v_tr.to_phone_or_email ~ '^\+221[0-9]{9}$' THEN
            v_data := COALESCE(public.notif_event_data(t.event_id), '{}'::jsonb)
                      || jsonb_build_object('transfer_id', v_tr.id, 'ticket_id', t.id);
            -- Contre-vérification (I-3) : une décision de l'administration est dite à chaque personne prévenue
            IF v_as = 'ADMIN' THEN v_data := v_data || jsonb_build_object('by', 'ADMIN'); END IF;
            PERFORM public.notif_enqueue(jsonb_build_object(
                'type', 'TRANSFER_REVOKED', 'key', 'TRANSFER_REVOKED:' || v_tr.id::text,
                'phone', v_tr.to_phone_or_email, 'actor_id', p_actor, 'event_id', t.event_id,
                'data', v_data, 'channels', jsonb_build_array('SMS')));
            SELECT u.id INTO v_target
              FROM public.users u
             WHERE u.phone = v_tr.to_phone_or_email AND u.id IS DISTINCT FROM v_tr.from_user_id
               AND public.ticket_transfer_identity(v_tr.to_phone_or_email, u.id) = 'MATCH'
             ORDER BY u.id
             LIMIT 1;
            IF v_target IS NOT NULL THEN
                PERFORM public.notif_enqueue(jsonb_build_object(
                    'type', 'TRANSFER_REVOKED', 'key', 'TRANSFER_REVOKED:' || v_tr.id::text,
                    'user_id', v_target, 'actor_id', p_actor, 'event_id', t.event_id,
                    'data', v_data, 'channels', jsonb_build_array('IN_APP', 'PUSH', 'EMAIL')));
            END IF;
        END IF;
        -- Invitation encore à réclamer (aucun expéditeur) : son numéro reçoit TICKET_CANCELLED ci-dessous (R22)
        IF v_tr.from_user_id IS NULL AND v_tr.to_phone_or_email ~ '^\+221[0-9]{9}$' THEN
            v_inv_phone := v_tr.to_phone_or_email;
        END IF;
    END LOOP;
    IF t.transfer_locked THEN
        UPDATE public.tickets SET transfer_locked = FALSE, updated_at = now() WHERE id = t.id;
    END IF;

    -- Lot 9 bis (R22, B73, N18) : billet gratuit, invitation ou payé en espèces annulé hors annulation de
    -- l'événement → TICKET_CANCELLED au porteur (in-app, SMS, email du registre) ou au numéro de l'invitation
    -- non réclamée (SMS) ; en contexte d'annulation, les porteurs ont EVENT_CANCELLED (trigger, M09).
    -- Lot 9 ter (9t.2, B-D2) : sauf quand le porteur actuel reçoit TICKET_REFUNDED_HOLDER (billet en espèces transféré).
    IF v_ctx <> 'CANCELLATION' AND v_mode IN ('AUCUN', 'ORGANISATEUR') AND (t.user_id IS NOT NULL OR v_inv_phone IS NOT NULL) AND NOT v_holder_notice THEN
        v_data := COALESCE(public.notif_event_data(t.event_id), '{}'::jsonb)
                  || jsonb_build_object('ticket_id', t.id,
                                        'kind', CASE WHEN v_mode = 'ORGANISATEUR' THEN 'CASH'
                                                     WHEN t.sale_channel = 'INVITATION' THEN 'INVITATION'
                                                     ELSE 'FREE' END);
        IF v_as = 'ADMIN' THEN v_data := v_data || jsonb_build_object('by', 'ADMIN'); END IF;
        IF t.user_id IS NOT NULL THEN
            PERFORM public.notif_enqueue(jsonb_build_object(
                'type', 'TICKET_CANCELLED', 'key', 'TICKET_CANCELLED:' || t.id::text,
                'user_id', t.user_id, 'actor_id', p_actor, 'event_id', t.event_id, 'data', v_data));
        ELSE
            PERFORM public.notif_enqueue(jsonb_build_object(
                'type', 'TICKET_CANCELLED', 'key', 'TICKET_CANCELLED:' || t.id::text,
                'phone', v_inv_phone, 'event_id', t.event_id, 'data', v_data, 'channels', jsonb_build_array('SMS')));
        END IF;
    END IF;

    -- Lot 9 ter (9t.2, consigne 0.2, N1) : le porteur actuel est prévenu (SMS, cloche, push, email du registre) ;
    -- l'acheteur d'origine garde REFUND_REQUESTED (trigger des versements). Une seule série : le rejeu « already »
    -- sort plus haut, et la clé TICKET_REFUNDED_HOLDER:<billet> est unique par canal.
    IF v_holder_notice THEN
        SELECT c.name INTO v_cat_name FROM public.ticket_categories c WHERE c.id = t.category_id;
        PERFORM public.notif_enqueue(jsonb_build_object(
            'type', 'TICKET_REFUNDED_HOLDER', 'key', 'TICKET_REFUNDED_HOLDER:' || t.id::text,
            'user_id', t.user_id, 'actor_id', p_actor, 'event_id', t.event_id,
            'data', COALESCE(public.notif_event_data(t.event_id), '{}'::jsonb)
                    || CASE WHEN v_as = 'ADMIN' THEN jsonb_build_object('by', 'ADMIN') ELSE '{}'::jsonb END
                    || jsonb_build_object('ticket_id', t.id, 'category', v_cat_name)));
    END IF;

    IF v_mode = 'AUCUN' THEN
        UPDATE public.tickets SET status = 'ANNULE' WHERE id = t.id;
        UPDATE public.ticket_categories SET sold_quantity = GREATEST(sold_quantity - 1, 0) WHERE id = t.category_id;
        RETURN jsonb_build_object('ok', true, 'mode', 'AUCUN', 'amount', 0);
    END IF;

    IF v_mode = 'ORGANISATEUR' THEN
        INSERT INTO public.refunds (payment_id, ticket_id, refund_transaction_id, amount, reason, status, settlement, processed_by, kind, facial_part)
        VALUES (v_payment_id, t.id, v_key, t.price, COALESCE(p_reason, 'Remboursement'), 'PENDING', 'ORGANISATEUR', p_actor, 'TICKET_REFUND', t.price)
        RETURNING id INTO v_refund;
        UPDATE public.tickets SET status = 'ANNULE' WHERE id = t.id;
        UPDATE public.ticket_categories SET sold_quantity = GREATEST(sold_quantity - 1, 0) WHERE id = t.category_id;
        RETURN jsonb_build_object('ok', true, 'mode', 'ORGANISATEUR', 'refund_id', v_refund, 'amount', t.price);
    END IF;

    v_agg_share := CASE WHEN v_prev_amount + v_share >= p.amount THEN p.aggregator_fee - v_prev_agg
                        ELSE public.fin_round_2(p.aggregator_fee * v_share / p.amount) END;
    v_bearer := public.fin_setting_text('finance.cancellation_aggregator_fee_bearer');

    SELECT first_name, last_name INTO v_user FROM public.users WHERE id = p.client_id;
    v_blocked := CASE
        WHEN p.operator IS NULL THEN 'OPERATOR_UNKNOWN'
        WHEN p.payer_phone IS NULL THEN 'PHONE_UNKNOWN'
        WHEN NULLIF(btrim(v_user.first_name), '') IS NULL OR NULLIF(btrim(v_user.last_name), '') IS NULL THEN 'NAME_UNKNOWN'
        ELSE NULL END;

    INSERT INTO public.refunds (payment_id, ticket_id, refund_transaction_id, amount, reason, status, settlement, processed_by,
                                kind, facial_part, service_part, aggregator_fee_share, aggregator_fee_bearer, net_revenue_reversal)
    VALUES (p.id, t.id, v_key, v_share, COALESCE(p_reason, 'Remboursement'), 'PENDING', 'PLATEFORME', p_actor,
            'TICKET_REFUND', t.price, t.service_fee, v_agg_share, v_bearer,
            CASE WHEN v_bearer = 'ORGANISATEUR' THEN t.service_fee - v_agg_share ELSE t.service_fee END)
    RETURNING id INTO v_refund;
    INSERT INTO public.cashouts (kind, idempotency_key, payment_id, refund_id, ticket_id, beneficiary_user_id, operator, phone_number,
                                 first_name, last_name, amount, blocked_reason)
    VALUES ('TICKET_REFUND', v_key, p.id, v_refund, t.id, p.client_id, p.operator, p.payer_phone,
            NULLIF(btrim(v_user.first_name), ''), NULLIF(btrim(v_user.last_name), ''), v_share, v_blocked)
    RETURNING id INTO v_cashout;
    UPDATE public.refunds SET cashout_id = v_cashout WHERE id = v_refund;
    UPDATE public.tickets SET status = 'REMBOURSEMENT_EN_COURS' WHERE id = t.id;
    UPDATE public.ticket_categories SET sold_quantity = GREATEST(sold_quantity - 1, 0) WHERE id = t.category_id;
    v_apply := public.fin_refund_apply(v_refund);
    RETURN jsonb_build_object('ok', true, 'mode', 'CASHOUT', 'refund_id', v_refund, 'cashout_id', v_cashout,
                              'amount', v_share, 'blocked_reason', v_blocked, 'debt', COALESCE(v_apply->'debt', '0'::jsonb));
END;
$$;

-- Recopie de la dernière définition (20261126000004_l10b_cv_correctifs.sql).
CREATE OR REPLACE FUNCTION public.hall_reservation_cancel(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_res_id uuid := public.try_uuid(p->>'reservation_id');
    v_actor  uuid := public.try_uuid(p->>'actor_id');
    v_origin text := upper(COALESCE(p->>'origin', ''));
    v_reason text := NULLIF(left(btrim(regexp_replace(COALESCE(p->>'reason', ''), '[[:cntrl:]]', ' ', 'g')), 300), '');
    r        record;
    v_pct    numeric;
BEGIN
    IF v_origin NOT IN ('CLIENT', 'SALLE', 'EVENT_VILLAGE') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_ORIGIN', 'message', 'Annulation refusée.');
    END IF;
    SELECT hall_id INTO r FROM public.hall_reservations WHERE id = v_res_id;
    IF v_res_id IS NULL OR NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'RESERVATION_NOT_FOUND', 'message', 'Réservation introuvable.');
    END IF;
    PERFORM pg_advisory_xact_lock(hashtextextended('hall_reservations:' || r.hall_id::text, 0));
    SELECT hr.*, pa.user_id AS owner_id INTO r
      FROM public.hall_reservations hr JOIN public.partners pa ON pa.id = hr.partner_id
     WHERE hr.id = v_res_id FOR UPDATE OF hr;

    -- Droits : le client sur la sienne, la salle sur celles de ses salles, Event Village avec le droit des remboursements
    IF v_origin = 'CLIENT' AND (v_actor IS NULL OR v_actor <> r.client_id) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'RESERVATION_NOT_FOUND', 'message', 'Réservation introuvable.');
    END IF;
    IF v_origin = 'SALLE' AND (v_actor IS NULL OR v_actor <> r.owner_id
        OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_actor AND u.status::text = 'ACTIF')) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'RESERVATION_NOT_FOUND', 'message', 'Réservation introuvable.');
    END IF;
    -- Contre-vérification du lot 10b (T1) : une fiche partenaire non VALIDE (suspendue) n'annule plus ; Event Village
    -- annule pour elle (motif, remboursement total)
    IF v_origin = 'SALLE' AND NOT EXISTS (SELECT 1 FROM public.partners pa WHERE pa.id = r.partner_id AND pa.status::text = 'VALIDE') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PARTNER_SUSPENDED',
            'message', 'Votre compte organisateur est suspendu : l’annulation d’une réservation passe par Event Village. Contactez le support.');
    END IF;
    -- Event Village : droit des remboursements seul (Droits admin A, C5 : plus d'écriture par le catalogue des services)
    IF v_origin = 'EVENT_VILLAGE' AND (v_actor IS NULL
        OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_actor AND u.status::text = 'ACTIF')
        OR NOT COALESCE(public.admin_can(v_actor, 'refunds.manage'), FALSE)) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'FORBIDDEN', 'message', 'Vous n’avez pas le droit d’annuler cette réservation.');
    END IF;
    IF v_origin IN ('SALLE', 'EVENT_VILLAGE') AND (v_reason IS NULL OR length(v_reason) < 5) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez le motif de l’annulation : il est envoyé au client.');
    END IF;
    -- Droits admin A (Q3) : seulement sur demande du client ou en modération, raison d'une liste fermée
    IF v_origin = 'EVENT_VILLAGE' AND NOT private.admin_refund_reason_ok(v_reason) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REFUND_MOTIVE_REQUIRED',
            'message', 'Choisissez la raison dans la liste (demande du client ou modération), puis ajoutez un commentaire de 5 caractères au moins.');
    END IF;
    IF r.booking_state NOT IN ('EN_ATTENTE_PAIEMENT', 'ACOMPTE_PAYE', 'PAYEE') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_CANCELLABLE', 'message', 'Cette réservation est déjà annulée ou terminée.');
    END IF;
    IF v_origin IN ('CLIENT', 'SALLE') AND lower(r.slot) <= public.hall_dakar_now() THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ALREADY_STARTED', 'message', 'La réservation a déjà commencé : elle ne peut plus être annulée ici. Contactez le support.');
    END IF;
    IF v_origin = 'EVENT_VILLAGE' AND upper(r.slot) <= public.hall_dakar_now() THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ALREADY_ENDED', 'message', 'La réservation est terminée : elle ne peut plus être annulée.');
    END IF;

    -- Part remboursée : règle figée sur la réservation pour le client, tout pour la salle et Event Village
    v_pct := CASE WHEN v_origin = 'CLIENT' THEN public.hall_cancel_percent(r.cancellation_terms, lower(r.slot), public.hall_dakar_now())
                  ELSE 100 END;
    RETURN public.hall_cancel_apply(r.id, v_origin, v_actor, COALESCE(v_reason, 'Annulation par le client'), v_pct);
END;
$$;

-- Recopie de la dernière définition (20261129000007_l11b_cv_absence_annulation.sql).
CREATE OR REPLACE FUNCTION public.table_reservation_cancel(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_res_id uuid := public.try_uuid(p->>'reservation_id');
    v_actor  uuid := public.try_uuid(p->>'actor_id');
    v_origin text := upper(COALESCE(p->>'origin', ''));
    v_reason text := NULLIF(left(btrim(regexp_replace(COALESCE(p->>'reason', ''), '[[:cntrl:]]', ' ', 'g')), 300), '');
    r        record;
    v_pct    numeric;
    v_state  text;
    -- Contre-vérification du lot 11b (T3) : montant rendu annoncé par l'aperçu, et montant rendu maintenant
    v_expect numeric;
    v_refund numeric;
BEGIN
    IF v_origin NOT IN ('CLIENT', 'ETABLISSEMENT', 'EVENT_VILLAGE') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_ORIGIN', 'message', 'Annulation refusée.');
    END IF;
    IF v_res_id IS NULL OR public.table_lock_reservation(v_res_id) IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'RESERVATION_NOT_FOUND', 'message', 'Réservation introuvable.');
    END IF;
    SELECT tr.*, pa.user_id AS owner_id INTO r
      FROM public.table_reservations tr JOIN public.partners pa ON pa.id = tr.partner_id
     WHERE tr.id = v_res_id FOR UPDATE OF tr;

    -- Droits : le client sur la sienne, l'établissement sur celles de ses établissements, Event Village avec le seul droit
    -- des remboursements
    IF v_origin = 'CLIENT' AND (v_actor IS NULL OR v_actor <> r.client_id) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'RESERVATION_NOT_FOUND', 'message', 'Réservation introuvable.');
    END IF;
    IF v_origin = 'ETABLISSEMENT' AND (v_actor IS NULL OR v_actor <> r.owner_id
        OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_actor AND u.status::text = 'ACTIF')) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'RESERVATION_NOT_FOUND', 'message', 'Réservation introuvable.');
    END IF;
    -- Lot 11b (F1) : l'établissement annule seulement avec une fiche partenaire VALIDE
    IF v_origin = 'ETABLISSEMENT' AND public.table_partner_fiche_refusal(r.partner_id) IS NOT NULL THEN
        RETURN public.table_partner_fiche_refusal(r.partner_id);
    END IF;
    IF v_origin = 'EVENT_VILLAGE' AND (v_actor IS NULL
        OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_actor AND u.status::text = 'ACTIF')
        OR NOT COALESCE(public.admin_can(v_actor, 'refunds.manage'), FALSE)) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'FORBIDDEN', 'message', 'Vous n’avez pas le droit d’annuler cette réservation.');
    END IF;
    IF v_origin IN ('ETABLISSEMENT', 'EVENT_VILLAGE') AND (v_reason IS NULL OR length(v_reason) < 5) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez le motif : il est envoyé au client.');
    END IF;
    -- Droits admin A (Q3) : seulement sur demande du client ou en modération, raison d'une liste fermée
    IF v_origin = 'EVENT_VILLAGE' AND NOT private.admin_refund_reason_ok(v_reason) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REFUND_MOTIVE_REQUIRED',
            'message', 'Choisissez la raison dans la liste (demande du client ou modération), puis ajoutez un commentaire de 5 caractères au moins.');
    END IF;
    IF r.booking_state NOT IN ('EN_ATTENTE_PAIEMENT', 'EN_ATTENTE_ACCEPTATION', 'CONFIRMEE') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_CANCELLABLE', 'message', 'Cette réservation est déjà annulée ou terminée.');
    END IF;
    IF v_origin IN ('CLIENT', 'ETABLISSEMENT') AND lower(r.slot) <= public.hall_dakar_now() THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ALREADY_STARTED', 'message', 'L’heure de la réservation est passée : elle ne peut plus être annulée.');
    END IF;
    IF v_origin = 'EVENT_VILLAGE' AND upper(r.slot) <= public.hall_dakar_now() THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ALREADY_ENDED', 'message', 'La réservation est terminée : elle ne peut plus être annulée.');
    END IF;

    -- Contre-vérification de la 11a (T3) : une demande que l'établissement n'a pas encore acceptée est rendue en entier,
    -- quelle que soit l'heure ; la règle des tables.cancel_free_hours ne vaut que pour une réservation confirmée
    v_pct := CASE WHEN v_origin = 'CLIENT' AND r.booking_state <> 'EN_ATTENTE_ACCEPTATION'
                  THEN public.table_client_refund_percent(lower(r.slot), public.hall_dakar_now(), public.fin_setting_num('tables.cancel_free_hours'))
                  ELSE 100 END;
    -- Contre-vérification du lot 11b (T3) : le client a confirmé le montant de l'aperçu ; s'il a changé depuis (heure de
    -- l'annulation gratuite passée entre-temps), rien n'est annulé : le nouveau montant est rendu pour une nouvelle
    -- confirmation. Même calcul que table_cancel_preview et table_refund_payment (arrondi de chaque paiement encaissé).
    IF v_origin = 'CLIENT' AND p ? 'expected_refund' THEN
        IF COALESCE(p->>'expected_refund', '') !~ '^[0-9]{1,12}([.][0-9]{1,2})?$' THEN
            RETURN jsonb_build_object('ok', false, 'code', 'INVALID_AMOUNT', 'message', 'Montant de l’aperçu illisible : affichez de nouveau l’annulation.');
        END IF;
        v_expect := (p->>'expected_refund')::numeric;
        SELECT COALESCE(sum(round(py.amount * v_pct / 100)), 0) INTO v_refund
          FROM public.payments py
         WHERE py.table_reservation_id = r.id AND py.status::text = 'SUCCESS'
           AND NOT EXISTS (SELECT 1 FROM public.refunds f WHERE f.payment_id = py.id AND f.refund_transaction_id = 'REFUND-TABLE-' || py.id::text);
        IF v_refund <> v_expect THEN
            RETURN jsonb_build_object('ok', false, 'code', 'PREVIEW_CHANGED',
                'message', 'Le montant rendu a changé depuis l’affichage : vérifiez le nouveau montant avant de confirmer l’annulation.',
                'refund_amount', v_refund, 'kept_amount', GREATEST(r.paid_amount - r.refunded_amount - v_refund, 0));
        END IF;
    END IF;
    v_state := CASE v_origin WHEN 'CLIENT' THEN 'ANNULEE_CLIENT' WHEN 'ETABLISSEMENT' THEN 'ANNULEE_ETABLISSEMENT' ELSE 'ANNULEE_EV' END;
    RETURN public.table_close_apply(r.id, v_state, v_origin, v_actor, COALESCE(v_reason, 'Annulation par le client'), v_pct)
           || jsonb_build_object('cancel_free_hours', public.fin_setting_num('tables.cancel_free_hours'));
END;
$$;

-- ── I-3 : l'avis au livreur d'une commande annulée par l'administration la nomme ────────────────────────────────────────────
-- Recopie de la dernière définition (20261130000004_l12a_devis_commande.sql), ajout seul.
CREATE OR REPLACE FUNCTION public.order_notify(p_type text, p_order_id uuid, p_to text, p_extra jsonb DEFAULT '{}'::jsonb,
                                               p_ref text DEFAULT NULL, p_channels text[] DEFAULT NULL)
RETURNS integer
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user uuid;
    v_req  jsonb;
BEGIN
    IF p_to = 'CLIENT' THEN
        SELECT o.client_id INTO v_user FROM public.orders o WHERE o.id = p_order_id;
    ELSIF p_to = 'COURIER' THEN
        SELECT o.courier_user_id INTO v_user FROM public.orders o WHERE o.id = p_order_id;
    ELSE
        SELECT pa.user_id INTO v_user FROM public.orders o JOIN public.partners pa ON pa.id = o.partner_id WHERE o.id = p_order_id;
    END IF;
    IF v_user IS NULL THEN
        RETURN 0;
    END IF;
    v_req := jsonb_build_object(
        'type', p_type, 'key', p_type || ':' || p_order_id::text || ':' || v_user::text || COALESCE(':' || p_ref, ''),
        'user_id', v_user,
        'data', COALESCE(public.order_notif_data(p_order_id), '{}'::jsonb) || jsonb_build_object('recipient_role', p_to)
                || COALESCE(p_extra, '{}'::jsonb));
    IF p_channels IS NOT NULL THEN
        v_req := v_req || jsonb_build_object('channels', to_jsonb(p_channels));
    END IF;
    -- Droits admin A (I-3) : le livreur sait que c'est Event Village qui a annulé la commande
    IF p_type = 'ORDER_COURIER_CANCELLED'
       AND EXISTS (SELECT 1 FROM public.orders x WHERE x.id = p_order_id AND x.cancel_origin = 'EVENT_VILLAGE') THEN
        v_req := jsonb_set(v_req, '{data,by}', '"ADMIN"'::jsonb);
    END IF;
    RETURN COALESCE(public.notif_enqueue(v_req), 0);
END;
$$;
REVOKE ALL ON FUNCTION public.order_notify(text, uuid, text, jsonb, text, text[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.order_notify(text, uuid, text, jsonb, text, text[]) TO service_role;

-- ── C5 : une commande non payée ne s'annule plus avec le droit des événements (contre-vérification, mineur 3) ────────────
-- Recopie de la dernière définition (20261130000006_l12a_etapes.sql).
CREATE OR REPLACE FUNCTION public.order_cancel(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_order_id uuid := public.try_uuid(p->>'order_id');
    v_actor    uuid := public.try_uuid(p->>'actor_id');
    v_origin   text := upper(COALESCE(p->>'origin', ''));
    v_reason   text := NULLIF(left(btrim(regexp_replace(COALESCE(p->>'reason', ''), '[[:cntrl:]]', ' ', 'g')), 300), '');
    v_fault    boolean := COALESCE(NULLIF(p->>'partner_fault', '')::boolean, TRUE);
    o          record;
    v_role     text;
BEGIN
    IF v_origin NOT IN ('CLIENT', 'PARTENAIRE', 'EVENT_VILLAGE') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_ORIGIN', 'message', 'Annulation refusée.');
    END IF;
    IF v_order_id IS NULL OR public.order_lock(v_order_id) IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ORDER_NOT_FOUND', 'message', 'Commande introuvable.');
    END IF;
    SELECT od.*, pa.user_id AS owner_id, pa.status::text AS partner_status INTO o
      FROM public.orders od JOIN public.partners pa ON pa.id = od.partner_id
     WHERE od.id = v_order_id FOR UPDATE OF od;

    IF v_origin = 'CLIENT' AND (v_actor IS NULL OR v_actor <> o.client_id) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ORDER_NOT_FOUND', 'message', 'Commande introuvable.');
    END IF;
    -- Contre-vérification (T1) : la partenaire n'agit que sur une commande qui lui a été transmise (received_at)
    IF v_origin = 'PARTENAIRE' AND (v_actor IS NULL OR v_actor <> o.owner_id OR o.received_at IS NULL
        OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_actor AND u.status::text = 'ACTIF')) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ORDER_NOT_FOUND', 'message', 'Commande introuvable.');
    END IF;
    IF v_origin = 'PARTENAIRE' AND o.partner_status <> 'VALIDE' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PARTNER_SUSPENDED', 'message', 'Votre fiche est suspendue : vos commandes sont en lecture seule.');
    END IF;
    IF v_origin = 'EVENT_VILLAGE' AND (v_actor IS NULL
        OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_actor AND u.status::text = 'ACTIF')
        OR NOT (EXISTS (SELECT 1 FROM public.user_roles ur WHERE ur.user_id = v_actor AND ur.role::text = 'SUPERADMIN')
                -- Droits admin A (C5, contre-vérification mineur 3) : droit des remboursements seul, commande payée ou non
                OR COALESCE(public.admin_can(v_actor, 'refunds.manage'), FALSE))) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'FORBIDDEN', 'message', 'Vous n’avez pas le droit d’annuler cette commande.');
    END IF;
    IF v_origin IN ('PARTENAIRE', 'EVENT_VILLAGE') AND (v_reason IS NULL OR length(v_reason) < 5) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez le motif : il est envoyé au client.');
    END IF;
    IF o.order_state NOT IN ('EN_ATTENTE_PAIEMENT', 'RECUE', 'ACCEPTEE', 'EN_PREPARATION', 'PRETE', 'EN_ROUTE') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_CANCELLABLE', 'message', 'Cette commande est déjà annulée ou terminée.');
    END IF;
    -- Décision du client : annulation gratuite par le client avant le début de la préparation ; ensuite non (sauf faute
    -- de la partenaire, constatée par Event Village)
    IF v_origin = 'CLIENT' AND o.order_state NOT IN ('EN_ATTENTE_PAIEMENT', 'RECUE', 'ACCEPTEE') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PREPARATION_STARTED',
            'message', 'La préparation a commencé : la commande ne peut plus être annulée. En cas de problème, contactez Event Village depuis la commande.');
    END IF;
    v_role := CASE v_origin WHEN 'CLIENT' THEN 'CLIENT' WHEN 'PARTENAIRE' THEN 'PARTENAIRE'
                   ELSE CASE WHEN EXISTS (SELECT 1 FROM public.user_roles ur WHERE ur.user_id = v_actor AND ur.role::text = 'SUPERADMIN')
                             THEN 'SUPERADMIN' ELSE 'ADMIN' END END;
    RETURN private.order_close_apply(o.id,
        CASE v_origin WHEN 'CLIENT' THEN 'ANNULEE_CLIENT' WHEN 'PARTENAIRE' THEN 'ANNULEE_PARTENAIRE' ELSE 'ANNULEE_EV' END,
        v_origin, v_actor, v_role, COALESCE(v_reason, 'Annulation par le client'), 100,
        CASE WHEN v_origin = 'PARTENAIRE' THEN TRUE WHEN v_origin = 'EVENT_VILLAGE' THEN v_fault ELSE FALSE END);
END;
$$;
REVOKE ALL ON FUNCTION public.order_cancel(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.order_cancel(jsonb) TO service_role;

-- ── C8a : payeur d'un remboursement de commande, toujours choisi ────────────────────────────────────────────────────
-- Recopie de la dernière définition (20261228000007_l12d_cv_correctifs.sql).
CREATE OR REPLACE FUNCTION public.order_admin_cancel(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_fault  boolean;
    v_payer  text := upper(NULLIF(btrim(COALESCE(p->>'payer', '')), ''));
    v_reason text := NULLIF(left(btrim(regexp_replace(COALESCE(p->>'reason', ''), '[[:cntrl:]]', ' ', 'g')), 300), '');
    v_res    jsonb;
BEGIN
    BEGIN
        v_fault := NULLIF(p->>'partner_fault', '')::boolean;
    EXCEPTION WHEN others THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_BODY', 'message', 'Indiquez si la faute revient à l’établissement.');
    END;
    IF v_payer IS NOT NULL AND v_payer NOT IN ('ETABLISSEMENT', 'EVENT_VILLAGE') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_PAYER', 'message', 'Choisissez qui prend le remboursement en charge : l’établissement ou Event Village.');
    END IF;
    -- Droits admin A (C8a, Q4) : aucun payeur par défaut. S'il y a quelque chose à rembourser, le choix est obligatoire
    -- (commande verrouillée avant la lecture : un paiement confirmé entre-temps est vu)
    IF v_payer IS NULL AND private.order_admin_allowed(public.try_uuid(p->>'actor_id'), ARRAY['refunds.manage'])
       AND public.order_lock(public.try_uuid(p->>'order_id')) IS NOT NULL
       AND EXISTS (SELECT 1 FROM public.payments pp WHERE pp.order_id = public.try_uuid(p->>'order_id') AND pp.status::text = 'SUCCESS' AND pp.amount > 0) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PAYER_REQUIRED', 'message', 'Choisissez qui prend le remboursement en charge : l’établissement ou Event Village.');
    END IF;
    -- Contre-vérification (mineur 2) : la faute de l'établissement n'est jamais supposée
    IF v_fault IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'FAULT_REQUIRED', 'message', 'Indiquez si la faute revient à l’établissement : oui ou non.');
    END IF;
    -- Motif trop court : refusé par order_cancel avec son propre message (le payeur n'est pas ajouté)
    IF v_reason IS NOT NULL AND length(v_reason) >= 5 AND v_payer IS NOT NULL THEN
        v_reason := left(v_reason, 300) || CASE v_payer WHEN 'ETABLISSEMENT' THEN ' (remboursement à la charge de l’établissement)'
                                                         ELSE ' (remboursement à la charge d’Event Village)' END;
    END IF;
    PERFORM set_config('event_village.refund_payer', COALESCE(v_payer, ''), true);
    v_res := public.order_cancel(jsonb_build_object('order_id', p->>'order_id', 'actor_id', p->>'actor_id', 'origin', 'EVENT_VILLAGE',
                                                    'reason', COALESCE(v_reason, ''), 'partner_fault', v_fault));
    PERFORM set_config('event_village.refund_payer', '', true);
    IF COALESCE((v_res->>'ok')::boolean, FALSE) THEN
        RETURN v_res || jsonb_build_object('payer', CASE WHEN COALESCE((v_res->>'refund_amount')::numeric, 0) > 0 THEN v_payer END);
    END IF;
    RETURN v_res;
END;
$$;

-- Recopie de la dernière définition (20261228000003_l12d_absence_signalement.sql).
CREATE OR REPLACE FUNCTION public.order_absence_decide(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_order_id uuid := public.try_uuid(p->>'order_id');
    v_actor    uuid := public.try_uuid(p->>'actor_id');
    v_decision text := upper(COALESCE(p->>'decision', ''));
    v_reason   text := NULLIF(left(btrim(regexp_replace(COALESCE(p->>'reason', ''), '[[:cntrl:]]', ' ', 'g')), 300), '');
    v_preview  boolean := COALESCE(jsonb_typeof(p->'preview') = 'boolean' AND (p->>'preview')::boolean, FALSE);
    v_pct      integer;
    v_amount   numeric := 0;
    v_paid     numeric := 0;
    v_role     text;
    o          record;
    v_res      jsonb;
    v_payer    text := upper(NULLIF(btrim(COALESCE(p->>'payer', '')), ''));
    v_partner  numeric := 0;
    v_motive   text;
BEGIN
    IF NOT private.order_admin_allowed(v_actor, ARRAY['refunds.manage']) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'FORBIDDEN', 'message', 'Vous n’avez pas le droit de décider pour cette commande.');
    END IF;
    IF v_decision NOT IN ('TOUT', 'PART', 'RIEN') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_DECISION', 'message', 'Choisissez : rembourser tout, une part, ou rien.');
    END IF;
    IF v_payer IS NOT NULL AND v_payer NOT IN ('ETABLISSEMENT', 'EVENT_VILLAGE') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_PAYER', 'message', 'Choisissez qui prend le remboursement en charge : l’établissement ou Event Village.');
    END IF;
    -- Droits admin A (C8a, Q4) : aucun payeur par défaut, le choix est demandé plus bas s'il y a un montant à rendre
    BEGIN
        v_pct := CASE v_decision WHEN 'TOUT' THEN 100 WHEN 'RIEN' THEN 0 ELSE (p->>'percent')::int END;
    EXCEPTION WHEN others THEN
        v_pct := NULL;
    END;
    IF v_decision = 'PART' AND (v_pct IS NULL OR v_pct NOT BETWEEN 1 AND 99 OR (p->>'percent') !~ '^[0-9]+$') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_PERCENT', 'message', 'Indiquez la part rendue, de 1 à 99 %.');
    END IF;
    IF v_order_id IS NULL OR public.order_lock(v_order_id) IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ORDER_NOT_FOUND', 'message', 'Commande introuvable.');
    END IF;
    SELECT * INTO o FROM public.orders WHERE id = v_order_id FOR UPDATE;
    IF o.absent_decided_at IS NOT NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ALREADY_DECIDED', 'message', 'Une décision a déjà été prise pour cette absence.');
    END IF;
    IF o.order_state <> 'EN_ROUTE' OR o.absent_reported_at IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NO_ABSENCE', 'message', 'Cette commande n’attend pas de décision : elle est remise, close ou le client n’est pas signalé absent.');
    END IF;
    IF o.absent_escalated_at IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ABSENCE_WAITING', 'message',
            format('Le livreur attend encore le client jusqu’à %s : décidez après.', to_char(o.absent_wait_until AT TIME ZONE 'Africa/Dakar', 'HH24:MI')));
    END IF;
    -- Montant rendu : même calcul que order_refund_payment, paiement par paiement encaissé
    SELECT COALESCE(sum(round(pp.amount * v_pct / 100.0)), 0), COALESCE(sum(pp.amount), 0) INTO v_amount, v_paid
      FROM public.payments pp WHERE pp.order_id = o.id AND pp.status::text = 'SUCCESS'
       AND NOT EXISTS (SELECT 1 FROM public.cashouts c WHERE c.idempotency_key = 'REFUND-ORDER-' || pp.id::text);
    -- P1 : part reprise sur les ventes de l'établissement s'il prend en charge (même calcul que order_refund_payment)
    SELECT COALESCE(sum(LEAST(round((COALESCE(pp.facial_amount, 0) - COALESCE(NULLIF(pp.metadata->>'commission_amount', '')::numeric, 0)) * v_pct / 100.0),
                              round(pp.amount * v_pct / 100.0))), 0) INTO v_partner
      FROM public.payments pp WHERE pp.order_id = o.id AND pp.status::text = 'SUCCESS'
       AND NOT EXISTS (SELECT 1 FROM public.cashouts c WHERE c.idempotency_key = 'REFUND-ORDER-' || pp.id::text);
    IF v_preview THEN
        RETURN jsonb_build_object('ok', true, 'preview', true, 'order_id', o.id, 'decision', v_decision, 'percent', v_pct,
                                  'refund_amount', v_amount, 'paid', v_paid, 'default_payer', NULL,
                                  'partner_amount', v_partner);
    END IF;
    IF v_reason IS NULL OR length(v_reason) < 5 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez le motif : il est envoyé au client et à l’établissement.');
    END IF;
    IF NOT (p ? 'expected_amount') OR (p->>'expected_amount') !~ '^[0-9]+(\.0+)?$' OR (p->>'expected_amount')::numeric <> v_amount THEN
        RETURN jsonb_build_object('ok', false, 'code', 'AMOUNT_CHANGED', 'refund_amount', v_amount,
            'message', format('Le montant rendu est maintenant de %s F CFA : vérifiez-le puis confirmez de nouveau.',
                              replace(to_char(v_amount, 'FM999G999G999'), ',', ' ')));
    END IF;
    IF v_amount > 0 AND v_payer IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PAYER_REQUIRED', 'message', 'Choisissez qui prend le remboursement en charge : l’établissement ou Event Village.');
    END IF;
    v_role := private.order_admin_role(v_actor);
    -- P1 : payeur écrit dans le motif (rien à rembourser : aucun payeur)
    IF v_amount <= 0 THEN
        v_payer := NULL;
    END IF;
    v_motive := 'Client absent : ' || v_reason || CASE v_payer
        WHEN 'ETABLISSEMENT' THEN ' (remboursement à la charge de l’établissement)'
        WHEN 'EVENT_VILLAGE' THEN ' (remboursement à la charge d’Event Village)' ELSE '' END;
    PERFORM set_config('event_village.order_flow', 'on', true);
    PERFORM set_config('event_village.refund_payer', COALESCE(v_payer, ''), true);
    UPDATE public.orders SET absent_decision = v_decision, absent_decided_at = now(), absent_decided_by = v_actor, updated_at = now()
     WHERE id = o.id;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, new_value, metadata)
    VALUES (v_actor, v_role, 'ORDER_ABSENCE_DECIDED', 'orders', o.id,
            jsonb_build_object('decision', v_decision, 'percent', v_pct, 'refund_amount', v_amount, 'payer', v_payer,
                               'partner_amount', CASE WHEN v_payer = 'ETABLISSEMENT' THEN v_partner ELSE 0 END),
            jsonb_build_object('reason', v_reason));
    v_res := private.order_close_apply(o.id, 'NON_RETIREE', 'EVENT_VILLAGE', v_actor, v_role,
                                       v_motive, v_pct, FALSE, 'ABSENT');
    PERFORM set_config('event_village.refund_payer', '', true);
    RETURN v_res || jsonb_build_object('decision', v_decision, 'percent', v_pct, 'payer', v_payer);
END;
$$;

-- ── C8b : espèces rendues déclarées par l'administration ────────────────────────────────────────────────────────────
-- Recopie de la dernière définition (20261120000002_f3d_especes.sql).
CREATE OR REPLACE FUNCTION public.event_cash_refund_mark_admin(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_event   uuid := public.try_uuid(p->>'event_id');
    v_payment uuid := public.try_uuid(p->>'payment_id');
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_reason  text := NULLIF(btrim(COALESCE(p->>'reason', '')), '');
    v_status  text;
    v_owner   uuid;
    v_amount  numeric;
    v_role    text;
    -- Droits admin A (C8b, Q5) : pourquoi l'organisatrice ne le fait pas elle-même
    v_situation text := upper(COALESCE(p->>'situation', ''));
    v_partner_status text;
    m         record;
BEGIN
    IF NOT private.admin_is_super(v_actor) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'SUPERADMIN_ONLY',
                                  'message', 'Seul un super-administrateur déclare des espèces rendues à la place de l’organisatrice.');
    END IF;
    IF v_reason IS NULL OR char_length(v_reason) < 3 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez le motif (3 caractères au moins).');
    END IF;
    IF char_length(v_reason) > 500 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Le motif est limité à 500 caractères.');
    END IF;
    SELECT e.status::text, pa.user_id INTO v_status, v_owner
      FROM public.events e JOIN public.partners pa ON pa.id = e.partner_id
     WHERE e.id = v_event;
    IF v_event IS NULL OR NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'EVENT_NOT_FOUND', 'message', 'Événement introuvable.');
    END IF;
    IF v_status <> 'ANNULE' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'EVENT_NOT_CANCELLED',
                                  'message', 'La liste des espèces à rembourser n’existe que pour un événement annulé.');
    END IF;
    -- Droits admin A (C8b, Q5) : seulement si l'organisatrice est suspendue (vérifié ici) ou injoignable (case cochée)
    SELECT pa.status::text INTO v_partner_status
      FROM public.events e JOIN public.partners pa ON pa.id = e.partner_id WHERE e.id = v_event;
    IF v_situation NOT IN ('SUSPENDUE', 'INJOIGNABLE') OR (v_situation = 'SUSPENDUE' AND v_partner_status IS DISTINCT FROM 'SUSPENDU') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ORGANIZER_AVAILABLE',
            'message', 'L’organisatrice déclare elle-même les espèces rendues. Vous ne le faites que si elle est suspendue ou injoignable.');
    END IF;
    v_reason := left(CASE v_situation WHEN 'SUSPENDUE' THEN 'Organisatrice suspendue' ELSE 'Organisatrice injoignable' END || ' — ' || v_reason, 500);
    SELECT pay.amount INTO v_amount
      FROM public.payments pay
     WHERE pay.id = v_payment AND pay.event_id = v_event AND NOT pay.is_platform_payment
       AND pay.payment_target::text = 'TICKET' AND pay.status::text = 'SUCCESS' AND pay.amount > 0;
    IF v_payment IS NULL OR NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PAYMENT_NOT_FOUND', 'message', 'Vente introuvable dans la liste des espèces à rembourser.');
    END IF;
    v_role := CASE WHEN EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = v_actor AND r.role::text = 'SUPERADMIN')
                   THEN 'SUPERADMIN' ELSE 'ADMIN' END;

    SELECT * INTO m FROM public.event_cash_refund_marks WHERE payment_id = v_payment;
    IF NOT FOUND THEN
        BEGIN
            INSERT INTO public.event_cash_refund_marks (payment_id, event_id, marked_by, note)
            VALUES (v_payment, v_event, v_actor, v_reason)
            RETURNING * INTO m;
            INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
            VALUES (v_actor, v_role, 'CASH_REFUND_MARKED', 'payments', v_payment,
                    jsonb_build_object('event_id', v_event, 'payment_id', v_payment, 'amount', v_amount, 'note', v_reason,
                                       'reason', v_reason, 'by_admin', true));
            IF v_owner IS NOT NULL THEN
                PERFORM public.notif_enqueue(jsonb_build_object(
                    'type', 'CASH_REFUND_MARKED_BY_ADMIN', 'key', 'CASH_REFUND_MARKED_BY_ADMIN:' || v_payment::text,
                    'user_id', v_owner, 'event_id', v_event, 'actor_id', v_actor,
                    'data', COALESCE(public.notif_event_data(v_event), '{}'::jsonb) || jsonb_build_object(
                        'payment_id', v_payment, 'reference', upper(left(v_payment::text, 8)), 'amount', v_amount, 'reason', v_reason)));
            END IF;
            RETURN jsonb_build_object('ok', true,
                'mark', jsonb_build_object('payment_id', m.payment_id, 'refunded_at', m.marked_at, 'refunded_by_id', m.marked_by,
                                           'refunded_by', (SELECT NULLIF(btrim(concat_ws(' ', u.first_name, u.last_name)), '')
                                                             FROM public.users u WHERE u.id = m.marked_by),
                                           'note', m.note));
        EXCEPTION WHEN unique_violation THEN
            -- Course sur la clé primaire : la marque concurrente fait foi (lue ci-dessous)
            SELECT * INTO m FROM public.event_cash_refund_marks WHERE payment_id = v_payment;
        END;
    END IF;
    RETURN jsonb_build_object('ok', true, 'code', 'ALREADY_MARKED',
        'message', 'Cette vente est déjà marquée remboursée.',
        'mark', jsonb_build_object('payment_id', m.payment_id, 'refunded_at', m.marked_at, 'refunded_by_id', m.marked_by,
                                   'refunded_by', (SELECT NULLIF(btrim(concat_ws(' ', u.first_name, u.last_name)), '')
                                                     FROM public.users u WHERE u.id = m.marked_by),
                                   'note', m.note));
END;
$$;

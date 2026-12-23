-- Lot « Droits admin — A » (décisions de Fallou du 22/12/2026) — 2/4 : événements, caisse, exports, avis masqués.
--   C2 : l'écart de caisse se valide par le partenaire ; le superadministrateur ne le fait que si la fiche du partenaire est
--        suspendue, avec mot de passe et motif, partenaire prévenu (décision du 23/12) ;
--   I1 : l'administration ne publie plus et ne termine plus un événement ; « Réactiver » exige un motif, envoyé au partenaire ;
--   M3 : un avis ou une réponse masqué par l'administration est annoncé au partenaire, avec le motif ;
--   M6 : consultation des invités, de l'équipe et des absents inscrite au journal ;
--   M7 : à l'annulation par l'administration, un motif destiné au partenaire est exigé et envoyé ;
--   Q9 : export des participants avec téléphones et emails : superadministrateur seul, partenaire prévenu ; tout export fait
--        par l'administration, même sans contacts, est inscrit au journal (décision du 23/12) ;
--   contre-vérification : une campagne suspendue par l'administration est annoncée au partenaire, avec le motif.
-- Rejouable.

-- ── Types d'avis ────────────────────────────────────────────────────────────────────────────────────────────────────
INSERT INTO public.notification_types (type, family, topic, channels, audience, suspended_policy, sync_only, admin_permission, night_policy)
VALUES
    ('WITHDRAWAL_DECIDED_BY_ADMIN', 'ESSENTIAL', NULL, ARRAY['IN_APP', 'PUSH', 'EMAIL'], 'ANY', 'ALLOW', FALSE, NULL, 'DEFER'),
    ('TICKET_REFUNDED_BY_ADMIN', 'ESSENTIAL', NULL, ARRAY['IN_APP', 'PUSH', 'EMAIL'], 'PARTNER', 'ALLOW', FALSE, NULL, 'DEFER'),
    ('PARTICIPANTS_EXPORTED_BY_ADMIN', 'ESSENTIAL', NULL, ARRAY['IN_APP', 'PUSH', 'EMAIL'], 'PARTNER', 'ALLOW', FALSE, NULL, 'DEFER'),
    ('REVIEW_HIDDEN_BY_ADMIN', 'ESSENTIAL', NULL, ARRAY['IN_APP', 'PUSH', 'EMAIL'], 'PARTNER', 'ALLOW', FALSE, NULL, 'DEFER'),
    ('SHIFT_DISCREPANCY_VALIDATED_BY_ADMIN', 'ESSENTIAL', NULL, ARRAY['IN_APP', 'PUSH', 'EMAIL'], 'PARTNER', 'ALLOW', FALSE, NULL, 'DEFER'),
    ('CAMPAIGN_SUSPENDED_BY_ADMIN', 'ESSENTIAL', NULL, ARRAY['IN_APP', 'PUSH', 'EMAIL'], 'PARTNER', 'ALLOW', FALSE, NULL, 'DEFER')
ON CONFLICT (type) DO UPDATE
   SET family = EXCLUDED.family, topic = EXCLUDED.topic, channels = EXCLUDED.channels, audience = EXCLUDED.audience,
       suspended_policy = EXCLUDED.suspended_policy, sync_only = EXCLUDED.sync_only,
       admin_permission = EXCLUDED.admin_permission, night_policy = EXCLUDED.night_policy;

-- ── C2 : écart de caisse ────────────────────────────────────────────────────────────────────────────────────────────
-- Recopie de la dernière définition (20261116000005_f2acv_ecart_caisse.sql).
CREATE OR REPLACE FUNCTION public.shift_discrepancy_validate(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_shift uuid := public.try_uuid(p->>'shift_id');
    v_actor uuid := public.try_uuid(p->>'actor_id');
    sh record;
    v_owner boolean;
    v_admin boolean;
    v_reason text := NULLIF(btrim(COALESCE(p->>'reason', '')), '');
BEGIN
    -- Correctifs de la contre-vérification (T2) : fiche SUSPENDU, caisses de ses événements en lecture seule pour la
    -- partenaire (l'admin events.write garde la validation), contrôlé avant tout le reste
    IF public.partner_owner_suspended((SELECT s.event_id FROM public.controller_shifts s WHERE s.id = v_shift), v_actor) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PARTNER_SUSPENDED', 'message', 'Votre compte organisateur est suspendu : vos événements ne sont plus modifiables. Contactez le support.');
    END IF;
    IF v_shift IS NULL OR v_actor IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Caisse ou compte manquant.');
    END IF;
    SELECT s.id, s.status::text AS status, s.partner_id, s.discrepancy_amount, s.discrepancy_validated_at, s.event_id
      INTO sh FROM public.controller_shifts s WHERE s.id = v_shift FOR UPDATE;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'SHIFT_NOT_FOUND', 'message', 'Caisse introuvable.');
    END IF;
    v_owner := EXISTS (SELECT 1 FROM public.partners pa JOIN public.users u ON u.id = pa.user_id
                        WHERE pa.id = sh.partner_id AND pa.user_id = v_actor AND u.status::text = 'ACTIF');
    -- Droits admin A (C2) : l'administration voit la caisse, le partenaire valide l'écart. Seule exception (23/12) : le
    -- superadministrateur, si la fiche du partenaire est suspendue, avec un motif et son mot de passe saisi récemment
    v_admin := NOT v_owner AND EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = v_actor AND r.role::text IN ('ADMIN', 'SUPERADMIN'));
    IF v_admin THEN
        IF NOT private.admin_is_super(v_actor) THEN
            RETURN jsonb_build_object('ok', false, 'code', 'ADMIN_CANNOT_VALIDATE', 'message', 'L’écart de caisse se valide par le partenaire : l’administration le consulte seulement.');
        END IF;
        IF NOT EXISTS (SELECT 1 FROM public.partners pa WHERE pa.id = sh.partner_id AND pa.status::text = 'SUSPENDU') THEN
            RETURN jsonb_build_object('ok', false, 'code', 'PARTNER_NOT_SUSPENDED', 'message', 'Le partenaire valide lui-même l’écart de sa caisse. Vous ne le faites à sa place que si sa fiche est suspendue.');
        END IF;
        IF v_reason IS NULL OR char_length(v_reason) < 3 THEN
            RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez le motif (3 caractères au moins).');
        END IF;
        IF char_length(v_reason) > 500 THEN
            RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Le motif est limité à 500 caractères.');
        END IF;
        IF NOT private.admin_password_fresh(v_actor, public.try_uuid(p->>'session_id')) THEN
            RETURN jsonb_build_object('ok', false, 'code', 'PASSWORD_CONFIRMATION_REQUIRED', 'message', 'Pour continuer, saisissez votre mot de passe. Il reste valable 10 minutes.');
        END IF;
    END IF;
    IF NOT (v_owner OR v_admin) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'SHIFT_NOT_FOUND', 'message', 'Caisse introuvable.');
    END IF;
    IF sh.status <> 'CLOTURE' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'SHIFT_NOT_CLOSED', 'message', 'La caisse n''est pas encore fermée.');
    END IF;
    IF COALESCE(sh.discrepancy_amount, 0) = 0 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NO_DISCREPANCY', 'message', 'Cette caisse n''a pas d''écart à valider.');
    END IF;
    IF sh.discrepancy_validated_at IS NOT NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ALREADY_VALIDATED', 'message', 'L''écart de cette caisse est déjà validé.');
    END IF;
    UPDATE public.controller_shifts
       SET discrepancy_validated_at = now(), discrepancy_validated_by = v_actor, updated_at = now()
     WHERE id = v_shift;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
    VALUES (v_actor, CASE WHEN v_owner THEN 'PARTENAIRE' ELSE 'SUPERADMIN' END, 'SHIFT_DISCREPANCY_VALIDATED', 'controller_shifts', v_shift,
            jsonb_build_object('event_id', sh.event_id, 'discrepancy', sh.discrepancy_amount)
            || CASE WHEN v_admin THEN jsonb_build_object('reason', v_reason, 'by_admin', true) ELSE '{}'::jsonb END);
    -- Droits admin A (C2) : le partenaire suspendu est prévenu, avec le motif (l'avis du contrôleur part du déclencheur existant)
    PERFORM public.notif_enqueue(jsonb_build_object(
                'type', 'SHIFT_DISCREPANCY_VALIDATED_BY_ADMIN', 'key', 'SHIFT_DISCREPANCY_VALIDATED_BY_ADMIN:' || v_shift::text,
                'user_id', pa.user_id, 'event_id', sh.event_id, 'shift_id', v_shift, 'actor_id', v_actor,
                'data', COALESCE(public.notif_event_data(sh.event_id), '{}'::jsonb) || jsonb_build_object(
                    'shift_id', v_shift, 'difference', sh.discrepancy_amount, 'reason', v_reason,
                    'controller_name', COALESCE((SELECT NULLIF(btrim(concat_ws(' ', u.first_name, u.last_name)), '')
                                                   FROM public.controller_shifts s JOIN public.users u ON u.id = s.controller_id
                                                  WHERE s.id = v_shift), 'votre contrôleur'))))
       FROM public.partners pa
      WHERE v_admin AND pa.id = sh.partner_id AND pa.user_id IS NOT NULL;
    RETURN jsonb_build_object('ok', true, 'shift_id', v_shift, 'discrepancy', sh.discrepancy_amount, 'validated_at', now());
END;
$$;

-- ── I1 : transitions de l'administration ────────────────────────────────────────────────────────────────────────────
-- event_transition, event_actions et event_status_apply lisent cette table : l'écran, l'API et la base suivent.
DELETE FROM public.event_status_transitions
 WHERE actor_kind = 'ADMIN' AND channel = 'TRANSITION'
   AND ((from_status = 'VALIDE' AND to_status = 'PUBLIE') OR (from_status = 'PUBLIE' AND to_status = 'TERMINE'));
UPDATE public.event_status_transitions SET reason_required = TRUE
 WHERE actor_kind = 'ADMIN' AND channel = 'TRANSITION' AND from_status = 'SUSPENDU' AND to_status = 'PUBLIE';

-- ── M7 : motif destiné au partenaire ────────────────────────────────────────────────────────────────────────────────
ALTER TABLE public.event_cancellations ADD COLUMN IF NOT EXISTS partner_reason text;
COMMENT ON COLUMN public.event_cancellations.partner_reason IS
    'Motif écrit pour le partenaire quand l’administration annule son événement (envoyé dans EVENT_CANCELLED_BY_ADMIN). NULL : annulation par le partenaire.';

-- Recopie de la dernière définition (20261116000001_f2a_fiche_suspendue.sql).
CREATE OR REPLACE FUNCTION public.event_cancel(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_event uuid;
    v_actor uuid;
    v_notice text := btrim(COALESCE(p->>'public_notice', ''));
    v_internal text := btrim(COALESCE(p->>'internal_reason', ''));
    v_confirm text := btrim(COALESCE(p->>'confirm_title', ''));
    -- Droits admin A (M7) : motif écrit pour le partenaire
    v_partner_reason text := left(btrim(COALESCE(p->>'partner_reason', '')), 500);
    e record;
    a record;
    r record;
    v_role text;
    v_cancellation uuid;
    v_reason text;
    v_cashout uuid;
    v_cashouts uuid[] := ARRAY[]::uuid[];
    v_res jsonb;
    v_holders uuid[];
    v_notified integer;
BEGIN
    -- Finition 2a (1a) : fiche SUSPENDU, événements en lecture seule pour la partenaire (l'admin events.write garde ses actions)
    IF public.partner_owner_suspended(public.try_uuid(p->>'event_id'), public.try_uuid(p->>'actor_id')) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PARTNER_SUSPENDED', 'message', 'Votre compte organisateur est suspendu : vos événements ne sont plus modifiables. Contactez le support.');
    END IF;
    BEGIN
        v_event := (p->>'event_id')::uuid;
        v_actor := (p->>'actor_id')::uuid;
    EXCEPTION WHEN invalid_text_representation THEN
        RETURN jsonb_build_object('ok', false, 'code', 'EVENT_NOT_FOUND', 'message', 'Événement introuvable.');
    END;
    SELECT id, partner_id, status, title INTO e FROM public.events WHERE id = v_event FOR NO KEY UPDATE;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'EVENT_NOT_FOUND', 'message', 'Événement introuvable.');
    END IF;
    SELECT * INTO a FROM public.event_actor_profile(v_event, v_actor);
    IF NOT (a.is_owner OR a.is_staff) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'TRANSITION_NOT_ALLOWED', 'role_missing', true,
                                  'message', 'Seuls l''organisateur de l''événement et les administrateurs peuvent l''annuler.');
    END IF;
    IF NOT a.is_active THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ACCOUNT_NOT_ACTIVE', 'message', 'Votre compte n''est pas actif.');
    END IF;
    IF a.is_owner AND EXISTS (SELECT 1 FROM public.event_status_transitions t
                               WHERE t.from_status = e.status AND t.to_status = 'ANNULE' AND t.actor_kind = 'PARTENAIRE' AND t.channel = 'CANCELLATION') THEN
        v_role := 'PARTENAIRE';
    ELSIF a.is_staff AND EXISTS (SELECT 1 FROM public.event_status_transitions t
                                  WHERE t.from_status = e.status AND t.to_status = 'ANNULE' AND t.actor_kind = 'ADMIN' AND t.channel = 'CANCELLATION') THEN
        v_role := 'ADMIN';
    END IF;
    IF v_role IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'TRANSITION_NOT_ALLOWED',
            'message', CASE WHEN e.status = 'ANNULE' THEN 'Cet événement est déjà annulé.'
                            ELSE format('Un événement « %s » ne peut pas être annulé.', public.event_status_label(e.status::text)) END);
    END IF;
    IF v_confirm IS DISTINCT FROM btrim(e.title) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'TITLE_MISMATCH',
                                  'message', 'Le titre saisi ne correspond pas au titre de l''événement.');
    END IF;
    IF char_length(v_notice) < 10 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PUBLIC_NOTICE_REQUIRED',
                                  'message', 'L''avis public doit comporter au moins 10 caractères.');
    END IF;
    IF char_length(v_internal) < 3 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INTERNAL_REASON_REQUIRED',
                                  'message', 'Le motif interne doit comporter au moins 3 caractères.');
    END IF;
    -- Droits admin A (M7) : l'administration explique sa décision au partenaire
    IF v_role = 'ADMIN' AND char_length(v_partner_reason) < 10 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PARTNER_REASON_REQUIRED',
                                  'message', 'Écrivez le motif destiné au partenaire (10 caractères au moins) : il le reçoit avec l''avis d''annulation.');
    END IF;

    -- Lot 8 (8.2 b) : paiements avant catégories (ordre unique, contrat 2.3)
    PERFORM 1 FROM public.payments pay
     WHERE pay.event_id = v_event
        OR pay.id IN (SELECT t.payment_id FROM public.tickets t WHERE t.event_id = v_event AND t.payment_id IS NOT NULL)
     ORDER BY pay.id FOR UPDATE OF pay;

    PERFORM 1 FROM public.ticket_categories WHERE event_id = v_event ORDER BY id FOR NO KEY UPDATE;

    -- Lot 7 (D20) : transferts en attente puis billets de l'événement verrouillés avant la lecture des
    -- porteurs (même ordre que ticket_transfer_initiate et ticket_transfer_claim : transfert, puis billet).
    PERFORM 1 FROM public.ticket_transfers x
     WHERE x.status::text = 'PENDING'
       AND x.ticket_id IN (SELECT t.id FROM public.tickets t WHERE t.event_id = v_event)
     ORDER BY x.id
       FOR UPDATE OF x;
    PERFORM 1 FROM public.tickets t WHERE t.event_id = v_event ORDER BY t.id FOR UPDATE OF t;

    SELECT array_agg(DISTINCT t.user_id) INTO v_holders FROM public.tickets t
     WHERE t.event_id = v_event AND t.user_id IS NOT NULL AND t.status::text IN ('VALIDE', 'UTILISE');

    -- Une ligne restée d'une annulation non aboutie (statut non annulé) est remplacée
    INSERT INTO public.event_cancellations (event_id, cancelled_by, internal_reason, public_notice, cancelled_at, updated_at)
    VALUES (v_event, v_actor, v_internal, v_notice, now(), now())
    ON CONFLICT (event_id) DO UPDATE
       SET cancelled_by = EXCLUDED.cancelled_by, internal_reason = EXCLUDED.internal_reason,
           public_notice = EXCLUDED.public_notice, cancelled_at = EXCLUDED.cancelled_at, updated_at = now()
    RETURNING id INTO v_cancellation;
    UPDATE public.event_cancellations SET partner_reason = CASE WHEN v_role = 'ADMIN' THEN v_partner_reason END WHERE id = v_cancellation;

    PERFORM public.event_status_apply(v_event, e.status, 'ANNULE', v_actor, v_role, NULL, 'CANCELLATION');

    -- Transferts en attente révoqués
    UPDATE public.ticket_transfers SET status = 'CANCELLED', cancelled_at = now()
     WHERE status::text = 'PENDING' AND ticket_id IN (SELECT id FROM public.tickets WHERE event_id = v_event);
    UPDATE public.tickets SET transfer_locked = FALSE WHERE event_id = v_event AND transfer_locked;

    v_reason := format('Annulation de l''événement « %s »', e.title);

    -- Paiements en ligne : le reste dû au client (refund_request, lot 3)
    FOR r IN
        SELECT pay.id FROM public.payments pay
         WHERE pay.is_platform_payment AND pay.payment_target::text = 'TICKET'
           AND pay.status::text IN ('SUCCESS', 'PARTIAL') AND pay.amount > 0
           AND (pay.event_id = v_event
                OR pay.id IN (SELECT t.payment_id FROM public.tickets t WHERE t.event_id = v_event AND t.payment_id IS NOT NULL))
         ORDER BY pay.id
           FOR UPDATE OF pay
    LOOP
        v_cashout := public.refund_request(r.id, v_reason, 'EVENT_CANCELLATION_REFUND');
        IF v_cashout IS NOT NULL THEN
            v_cashouts := array_append(v_cashouts, v_cashout);
        END IF;
    END LOOP;

    -- Billets encore valables : espèces → remboursement par l'organisateur, gratuits et invitations
    -- → annulés (ticket_refund_request, lot 3) ; billet « à régler sur place » jamais payé → annulé.
    FOR r IN
        SELECT t.id, t.payment_id, t.order_id, t.price, t.category_id FROM public.tickets t
         WHERE t.event_id = v_event AND t.status::text = 'VALIDE'
         ORDER BY t.id
    LOOP
        IF r.payment_id IS NULL AND r.order_id IS NOT NULL AND COALESCE(r.price, 0) > 0 THEN
            UPDATE public.tickets SET status = 'ANNULE', updated_at = now() WHERE id = r.id AND status::text = 'VALIDE';
            UPDATE public.ticket_categories SET sold_quantity = GREATEST(sold_quantity - 1, 0) WHERE id = r.category_id;
        ELSE
            v_res := public.ticket_refund_request(r.id, v_actor, v_reason);
            IF COALESCE((v_res->>'ok')::boolean, false) AND v_res->>'cashout_id' IS NOT NULL THEN
                v_cashouts := array_append(v_cashouts, (v_res->>'cashout_id')::uuid);
            END IF;
        END IF;
    END LOOP;
    -- Reste (paiement déjà en remboursement, etc.) : aucun billet ne reste VALIDE sur un événement annulé
    UPDATE public.tickets SET status = 'ANNULE', updated_at = now() WHERE event_id = v_event AND status::text = 'VALIDE';

    -- Lot 6 : avis EVENT_CANCELLED aux porteurs mis en file par trg_event_status_notify (ligne d'historique
    -- de l'annulation, même transaction, porteurs lus avant toute modification des billets).
    v_notified := COALESCE(cardinality(v_holders), 0);

    RETURN jsonb_build_object('ok', true, 'event_id', v_event, 'cancellation_id', v_cancellation, 'actor_role', v_role,
                              'cashout_ids', to_jsonb(v_cashouts), 'holders_notified', v_notified, 'title', e.title);
END;
$$;

-- Recopie de la dernière définition (20261230000001_avis_titulaires_table.sql).
CREATE OR REPLACE FUNCTION public.notif_event_status_changed()
RETURNS trigger
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_old text := NEW.old_status::text;
    v_new text := NEW.new_status::text;
    v_owner uuid;
    v_company text;
    v_data jsonb;
    v_notice text;
    v_recipients uuid[];
    v_user uuid;
    v_open integer;
    v_cascade boolean := COALESCE(current_setting('ev.partner_cascade', true), '') = '1';
    h record;
    n record;
BEGIN
    IF NEW.channel = 'CREATION' OR v_old IS NULL THEN
        RETURN NULL;
    END IF;
    v_data := public.notif_event_data(NEW.event_id);
    IF v_data IS NULL THEN
        RETURN NULL;   -- événement absent (cascade) : rien à prévenir
    END IF;
    SELECT pa.user_id, pa.company_name INTO v_owner, v_company
      FROM public.events e JOIN public.partners pa ON pa.id = e.partner_id
     WHERE e.id = NEW.event_id;

    IF v_old = 'BROUILLON' AND v_new = 'EN_ATTENTE' THEN
        PERFORM public.notif_enqueue_admins(jsonb_build_object(
            'type', 'ADMIN_EVENT_SUBMITTED', 'ref', NEW.id::text, 'event_id', NEW.event_id,
            'data', v_data || jsonb_strip_nulls(jsonb_build_object('company', v_company))));
        -- Lot 9 bis (R95, B76) : accusé de soumission à la propriétaire
        IF v_owner IS NOT NULL THEN
            PERFORM public.notif_enqueue(jsonb_build_object(
                'type', 'EVENT_SUBMITTED_ACK', 'key', 'EVENT_SUBMITTED_ACK:' || NEW.id::text,
                'user_id', v_owner, 'event_id', NEW.event_id, 'data', v_data));
        END IF;

    ELSIF v_old = 'EN_ATTENTE' AND v_new = 'BROUILLON' AND NEW.actor_role = 'ADMIN' THEN
        IF v_owner IS NOT NULL THEN
            PERFORM public.notif_enqueue(jsonb_build_object(
                'type', 'EVENT_REJECTED', 'key', 'EVENT_REJECTED:' || NEW.id::text,
                'user_id', v_owner, 'event_id', NEW.event_id,
                'data', v_data || jsonb_strip_nulls(jsonb_build_object('reason', NEW.reason))));
        END IF;

    ELSIF v_old = 'EN_ATTENTE' AND v_new = 'VALIDE' THEN
        IF v_owner IS NOT NULL THEN
            PERFORM public.notif_enqueue(jsonb_build_object(
                'type', 'EVENT_VALIDATED', 'key', 'EVENT_VALIDATED:' || NEW.id::text,
                'user_id', v_owner, 'event_id', NEW.event_id, 'data', v_data));
        END IF;

    ELSIF v_old = 'VALIDE' AND v_new = 'PUBLIE' AND NEW.actor_role = 'ADMIN' THEN
        IF v_owner IS NOT NULL THEN
            PERFORM public.notif_enqueue(jsonb_build_object(
                'type', 'EVENT_PUBLISHED_BY_ADMIN', 'key', 'EVENT_PUBLISHED_BY_ADMIN:' || NEW.id::text,
                'user_id', v_owner, 'event_id', NEW.event_id, 'data', v_data));
        END IF;

    ELSIF v_old = 'PUBLIE' AND v_new = 'SUSPENDU' THEN
        -- Lot 9 bis (A7, B17) : transition d'une cascade de suspension de la partenaire (marqueur posé par
        -- partner_status_set, M06) : aucun avis par événement à la partenaire, qui a déjà celui de son compte.
        IF v_owner IS NOT NULL AND NOT v_cascade THEN
            PERFORM public.notif_enqueue(jsonb_build_object(
                'type', 'EVENT_SUSPENDED', 'key', 'EVENT_SUSPENDED:' || NEW.id::text,
                'user_id', v_owner, 'event_id', NEW.event_id,
                'data', v_data || jsonb_strip_nulls(jsonb_build_object('reason', NEW.reason))));
        END IF;
        FOR h IN
            SELECT DISTINCT t.user_id FROM public.tickets t
             WHERE t.event_id = NEW.event_id AND t.user_id IS NOT NULL AND t.status::text IN ('VALIDE', 'UTILISE')
             ORDER BY t.user_id
        LOOP
            -- Avis phase 2 (2b, correctif T1) : bascules répétées bornées (jamais la première suspension)
            PERFORM private.notif_holder_status_sms_cap('EVENT_SUSPENDED_HOLDER', 'EVENT_SUSPENDED_HOLDER:' || NEW.id::text || ':' || h.user_id::text,
                                                         h.user_id, NEW.event_id, v_data);
            PERFORM public.notif_enqueue(jsonb_build_object(
                'type', 'EVENT_SUSPENDED_HOLDER', 'key', 'EVENT_SUSPENDED_HOLDER:' || NEW.id::text || ':' || h.user_id::text,
                'user_id', h.user_id, 'event_id', NEW.event_id, 'data', v_data));
        END LOOP;
        -- Avis phase 2 (2b, A1) : titulaires des tables actives sans billet
        PERFORM private.notif_table_holders_status('EVENT_SUSPENDED_HOLDER', NEW.id::text, NEW.event_id, v_data);
        -- Lot 9 bis (R33, B72) : contrôleurs affectés (affectations acceptées), in-app et email, jamais de SMS
        FOR h IN
            SELECT ec.user_id FROM public.event_controllers ec WHERE ec.event_id = NEW.event_id ORDER BY ec.user_id
        LOOP
            PERFORM public.notif_enqueue(jsonb_build_object(
                'type', 'CONTROLLER_EVENT_STATUS', 'key', 'CONTROLLER_EVENT_STATUS:' || NEW.id::text || ':' || h.user_id::text,
                'user_id', h.user_id, 'event_id', NEW.event_id, 'data', v_data || jsonb_build_object('status', v_new)));
        END LOOP;

    ELSIF v_old = 'SUSPENDU' AND v_new = 'PUBLIE' THEN
        -- Lot 9 bis (A7, B17) : réactivation en cascade, aucun avis par événement à la partenaire
        IF v_owner IS NOT NULL AND NOT v_cascade THEN
            PERFORM public.notif_enqueue(jsonb_build_object(
                'type', 'EVENT_REACTIVATED', 'key', 'EVENT_REACTIVATED:' || NEW.id::text,
                -- Droits admin A (I1) : motif de la réactivation
                'user_id', v_owner, 'event_id', NEW.event_id, 'data', v_data || jsonb_strip_nulls(jsonb_build_object('reason', NULLIF(btrim(COALESCE(NEW.reason, '')), '')))));
        END IF;
        FOR h IN
            SELECT DISTINCT t.user_id FROM public.tickets t
             WHERE t.event_id = NEW.event_id AND t.user_id IS NOT NULL AND t.status::text IN ('VALIDE', 'UTILISE')
             ORDER BY t.user_id
        LOOP
            -- Avis phase 2 (2b, correctif T1) : bascules répétées bornées entre suspension et reprise
            PERFORM private.notif_holder_status_sms_cap('EVENT_REACTIVATED_HOLDER', 'EVENT_REACTIVATED_HOLDER:' || NEW.id::text || ':' || h.user_id::text,
                                                         h.user_id, NEW.event_id, v_data);
            PERFORM public.notif_enqueue(jsonb_build_object(
                'type', 'EVENT_REACTIVATED_HOLDER', 'key', 'EVENT_REACTIVATED_HOLDER:' || NEW.id::text || ':' || h.user_id::text,
                'user_id', h.user_id, 'event_id', NEW.event_id, 'data', v_data));
        END LOOP;
        -- Avis phase 2 (2b, A1) : titulaires des tables actives sans billet
        PERFORM private.notif_table_holders_status('EVENT_REACTIVATED_HOLDER', NEW.id::text, NEW.event_id, v_data);
        -- Lot 9 bis (R33, B72) : contrôleurs affectés, in-app et email
        FOR h IN
            SELECT ec.user_id FROM public.event_controllers ec WHERE ec.event_id = NEW.event_id ORDER BY ec.user_id
        LOOP
            PERFORM public.notif_enqueue(jsonb_build_object(
                'type', 'CONTROLLER_EVENT_STATUS', 'key', 'CONTROLLER_EVENT_STATUS:' || NEW.id::text || ':' || h.user_id::text,
                'user_id', h.user_id, 'event_id', NEW.event_id, 'data', v_data || jsonb_build_object('status', v_new)));
        END LOOP;

    ELSIF v_new = 'ANNULE' THEN
        -- Avis public écrit par event_cancel avant la transition ; porteurs lus avant toute modification des
        -- billets (event_cancel ne les annule qu'après) ; mode de remboursement par porteur.
        -- Lot 9 bis (R13, B70) : destinataires = porteurs ∪ acheteurs d'origine (payeurs des paiements en ligne de
        -- billets encore valables, remboursés par event_cancel) ; mode par destinataire, premier vrai : AUTO pour le
        -- payeur (son remboursement est réel, prioritaire), TRANSFERRED pour le porteur d'un billet payé par un autre
        -- compte, ORGANIZER et NONE inchangés.
        SELECT c.public_notice INTO v_notice FROM public.event_cancellations c WHERE c.event_id = NEW.event_id;
        -- Droits admin A (contre-vérification, I-3) : acheteurs et contrôleurs lisent aussi que la décision vient d'Event Village
        IF NEW.actor_role = 'ADMIN' THEN v_data := v_data || jsonb_build_object('by', 'ADMIN'); END IF;
        SELECT COALESCE(array_agg(x.uid ORDER BY x.uid), ARRAY[]::uuid[]) INTO v_recipients
          FROM (SELECT t.user_id AS uid FROM public.tickets t
                 WHERE t.event_id = NEW.event_id AND t.user_id IS NOT NULL AND t.status::text IN ('VALIDE', 'UTILISE')
                UNION
                SELECT py.client_id FROM public.tickets t
                  JOIN public.payments py ON py.id = t.payment_id
                 WHERE t.event_id = NEW.event_id AND t.status::text IN ('VALIDE', 'UTILISE') AND COALESCE(t.price, 0) > 0
                   AND py.client_id IS NOT NULL AND py.is_platform_payment AND py.payment_target::text = 'TICKET'
                   AND py.status::text IN ('SUCCESS', 'PARTIAL') AND py.amount > 0) x;
        FOREACH v_user IN ARRAY v_recipients LOOP
            PERFORM public.notif_enqueue(jsonb_build_object(
                'type', 'EVENT_CANCELLED', 'key', 'EVENT_CANCELLED:' || NEW.event_id::text || ':' || v_user::text,
                'user_id', v_user, 'event_id', NEW.event_id,
                'data', v_data || jsonb_strip_nulls(jsonb_build_object(
                    'public_notice', NULLIF(btrim(COALESCE(v_notice, '')), ''),
                    'refund_mode', CASE
                        WHEN EXISTS (SELECT 1 FROM public.tickets t
                                       JOIN public.payments py ON py.id = t.payment_id
                                      WHERE t.event_id = NEW.event_id AND py.client_id = v_user
                                        AND t.status::text IN ('VALIDE', 'UTILISE') AND COALESCE(t.price, 0) > 0
                                        AND py.is_platform_payment AND py.payment_target::text = 'TICKET'
                                        AND py.status::text IN ('SUCCESS', 'PARTIAL') AND py.amount > 0) THEN 'AUTO'
                        WHEN EXISTS (SELECT 1 FROM public.tickets t
                                       JOIN public.payments py ON py.id = t.payment_id
                                      WHERE t.event_id = NEW.event_id AND t.user_id = v_user
                                        AND t.status::text IN ('VALIDE', 'UTILISE') AND py.is_platform_payment
                                        AND COALESCE(t.price, 0) > 0
                                        AND py.client_id IS DISTINCT FROM v_user) THEN 'TRANSFERRED'
                        WHEN EXISTS (SELECT 1 FROM public.tickets t
                                      WHERE t.event_id = NEW.event_id AND t.user_id = v_user
                                        AND t.status::text IN ('VALIDE', 'UTILISE') AND t.payment_id IS NULL
                                        AND t.order_id IS NOT NULL AND COALESCE(t.price, 0) > 0) THEN 'ORGANIZER'
                        ELSE 'NONE' END))));
        END LOOP;

        -- Lot 9 bis (R12, B69 ; R81) : numéros sans compte, une ligne SMS par numéro, sans lien. Invitation non
        -- réclamée et (R23) destinataire d'un transfert révoqué → NONE ; acheteur au guichet (numéro saisi, vente
        -- payée en espèces) → ORGANIZER, prioritaire.
        -- Les numéros des comptes déjà prévenus ci-dessus sont retirés. Aucun numéro dans les données.
        FOR n IN
            SELECT x.phone,
                   CASE WHEN bool_or(x.src = 'COUNTER') THEN 'ORGANIZER' ELSE 'NONE' END AS mode,
                   (array_agg(x.ticket_id ORDER BY x.ticket_id))[1] AS ticket_id
              FROM (SELECT tr.to_phone_or_email AS phone, 'INVITATION'::text AS src, t.id AS ticket_id
                      FROM public.ticket_transfers tr
                      JOIN public.tickets t ON t.id = tr.ticket_id
                     WHERE t.event_id = NEW.event_id AND tr.status::text = 'PENDING' AND tr.from_user_id IS NULL
                       AND t.user_id IS NULL AND t.status::text = 'VALIDE'
                    UNION ALL
                    SELECT '+221' || py.payer_phone, 'COUNTER', t.id
                      FROM public.tickets t
                      JOIN public.payments py ON py.id = t.payment_id
                     WHERE t.event_id = NEW.event_id AND t.sale_channel::text = 'COUNTER' AND NOT py.is_platform_payment
                       AND py.payer_phone ~ '^7[05678][0-9]{7}$'
                       AND t.status::text IN ('VALIDE', 'UTILISE') AND COALESCE(t.price, 0) > 0
                    UNION ALL
                    -- Lot 9 bis (R23, B73) : destinataire d'un transfert en attente, révoqué par event_cancel
                    SELECT tr.to_phone_or_email, 'TRANSFER', t.id
                      FROM public.ticket_transfers tr
                      JOIN public.tickets t ON t.id = tr.ticket_id
                     WHERE t.event_id = NEW.event_id AND tr.status::text = 'PENDING' AND tr.from_user_id IS NOT NULL
                       AND t.status::text = 'VALIDE') x
             WHERE x.phone ~ '^\+221[0-9]{9}$'
               AND NOT EXISTS (SELECT 1 FROM public.users u
                                WHERE u.id = ANY (v_recipients) AND u.phone IN (x.phone, substr(x.phone, 2)))
             GROUP BY x.phone
             ORDER BY x.phone
        LOOP
            PERFORM public.notif_enqueue(jsonb_build_object(
                'type', 'EVENT_CANCELLED', 'key', 'EVENT_CANCELLED:' || NEW.event_id::text || ':t' || n.ticket_id::text,
                'phone', n.phone, 'event_id', NEW.event_id, 'channels', jsonb_build_array('SMS'),
                'data', v_data || jsonb_strip_nulls(jsonb_build_object(
                    'public_notice', NULLIF(btrim(COALESCE(v_notice, '')), ''),
                    'refund_mode', n.mode, 'recipient_kind', 'PHONE', 'ticket_id', n.ticket_id))));
        END LOOP;

        -- Lot 9 bis (R15, B72) : annulation par un admin → la propriétaire, avec l'avis public (jamais le motif
        -- interne), avant tout versement ; annulation par la partenaire → admins events.read, motif interne.
        IF NEW.actor_role = 'ADMIN' THEN
            IF v_owner IS NOT NULL THEN
                PERFORM public.notif_enqueue(jsonb_build_object(
                    'type', 'EVENT_CANCELLED_BY_ADMIN', 'key', 'EVENT_CANCELLED_BY_ADMIN:' || NEW.id::text,
                    'user_id', v_owner, 'event_id', NEW.event_id,
                    'data', v_data || jsonb_strip_nulls(jsonb_build_object('public_notice', NULLIF(btrim(COALESCE(v_notice, '')), ''),
                        -- Droits admin A (M7) : motif écrit pour le partenaire (jamais le motif interne)
                        'reason', (SELECT NULLIF(btrim(COALESCE(c.partner_reason, '')), '') FROM public.event_cancellations c WHERE c.event_id = NEW.event_id)))));
            END IF;
        ELSIF NEW.actor_role = 'PARTENAIRE' THEN
            PERFORM public.notif_enqueue_admins(jsonb_build_object(
                'type', 'ADMIN_EVENT_CANCELLED', 'ref', NEW.id::text, 'event_id', NEW.event_id,
                'data', v_data || jsonb_strip_nulls(jsonb_build_object(
                    'company', v_company,
                    'reason', (SELECT NULLIF(btrim(COALESCE(c.internal_reason, '')), '')
                                 FROM public.event_cancellations c WHERE c.event_id = NEW.event_id)))));
        END IF;

        -- Lot 9 bis (R33, B72) : contrôleurs affectés (affectations acceptées), SMS et in-app
        FOR h IN
            SELECT ec.user_id FROM public.event_controllers ec WHERE ec.event_id = NEW.event_id ORDER BY ec.user_id
        LOOP
            PERFORM public.notif_enqueue(jsonb_build_object(
                'type', 'CONTROLLER_EVENT_CANCELLED', 'key', 'CONTROLLER_EVENT_CANCELLED:' || NEW.event_id::text || ':' || h.user_id::text,
                'user_id', h.user_id, 'event_id', NEW.event_id, 'data', v_data));
        END LOOP;

    ELSIF v_new = 'TERMINE' THEN
        -- Lot 9 bis (R72, B77, X11) : un seul avis par cas à la propriétaire. Les rappels en attente sont annulés par
        -- trg_notif_cancel_on_status. Caisses encore ouvertes lues sans verrou (shift_close passe par la caisse).
        SELECT count(*)::integer INTO v_open
          FROM public.controller_shifts s WHERE s.event_id = NEW.event_id AND s.status = 'OUVERT';
        IF v_old = 'PUBLIE' AND v_open = 0 AND v_owner IS NOT NULL THEN
            PERFORM public.notif_enqueue(jsonb_build_object(
                'type', 'EVENT_FINISHED', 'key', 'EVENT_FINISHED:' || NEW.event_id::text,
                'user_id', v_owner, 'event_id', NEW.event_id, 'data', v_data));
        END IF;
        -- Lot 9 bis (R3, B46, X10) : un événement suspendu clos par l'administration. Porteurs (billets VALIDE ou
        -- UTILISE) : EVENT_CLOSED_HOLDER sans motif ; propriétaire : EVENT_CLOSED_BY_ADMIN avec le motif de l'admin.
        IF v_old = 'SUSPENDU' THEN
            FOR h IN
                SELECT DISTINCT t.user_id FROM public.tickets t
                 WHERE t.event_id = NEW.event_id AND t.user_id IS NOT NULL AND t.status::text IN ('VALIDE', 'UTILISE')
                 ORDER BY t.user_id
            LOOP
                PERFORM public.notif_enqueue(jsonb_build_object(
                    'type', 'EVENT_CLOSED_HOLDER', 'key', 'EVENT_CLOSED_HOLDER:' || NEW.id::text || ':' || h.user_id::text,
                    'user_id', h.user_id, 'event_id', NEW.event_id, 'data', v_data));
            END LOOP;
            -- Avis phase 2 (2b, A1) : titulaires des tables actives sans billet
            PERFORM private.notif_table_holders_status('EVENT_CLOSED_HOLDER', NEW.id::text, NEW.event_id, v_data);
            IF v_owner IS NOT NULL THEN
                PERFORM public.notif_enqueue(jsonb_build_object(
                    'type', 'EVENT_CLOSED_BY_ADMIN', 'key', 'EVENT_CLOSED_BY_ADMIN:' || NEW.id::text,
                    'user_id', v_owner, 'event_id', NEW.event_id,
                    'data', v_data || jsonb_strip_nulls(jsonb_build_object('reason', NULLIF(btrim(COALESCE(NEW.reason, '')), '')))));
            END IF;
        END IF;
        -- Lot 9 bis (R43, B50, X11) : caisse encore ouverte au passage à TERMINE (depuis PUBLIE ou SUSPENDU), jamais
        -- à l'annulation : SHIFT_OPEN_AT_END à la propriétaire, nombre de caisses ouvertes.
        IF v_open > 0 AND v_owner IS NOT NULL THEN
            PERFORM public.notif_enqueue(jsonb_build_object(
                'type', 'SHIFT_OPEN_AT_END', 'key', 'SHIFT_OPEN_AT_END:' || NEW.id::text,
                'user_id', v_owner, 'event_id', NEW.event_id,
                'data', v_data || jsonb_build_object('open_shifts', v_open)));
        END IF;
    END IF;
    RETURN NULL;
END;
$$;

-- ── Q9 : export des participants avec contacts ──────────────────────────────────────────────────────────────────────
-- Recopie de la dernière définition (20261110000010_lot9ter_pilotage.sql).
CREATE OR REPLACE FUNCTION public.participants_export(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_event uuid := public.try_uuid(p->>'event_id');
    v_actor uuid := public.try_uuid(p->>'actor_id');
    v_purpose text := NULLIF(btrim(COALESCE(p->>'purpose', '')), '');
    v_contacts boolean;
    v_code text;
    v_title text;
    v_rows jsonb;
    v_count integer;
    v_export uuid;
    v_configured boolean;
BEGIN
    -- Droits admin A (Q9) : téléphones et emails des participants pour l'administration = superadministrateur seul
    IF p->'include_contacts' = 'true'::jsonb
       AND v_event IS NOT NULL AND v_actor IS NOT NULL
       AND EXISTS (SELECT 1 FROM public.events WHERE id = v_event)
       AND NOT (SELECT pr.is_owner FROM public.event_actor_profile_perm(v_event, v_actor, 'partners.read') pr)
       AND EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = v_actor AND r.role::text IN ('ADMIN', 'SUPERADMIN'))
       AND NOT private.admin_is_super(v_actor) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'SUPERADMIN_ONLY',
            'message', 'Seul un super-administrateur exporte les participants avec leurs téléphones et leurs emails.');
    END IF;
    v_code := public.pilotage_access(v_event, v_actor);
    IF v_code IS NOT NULL THEN
        RETURN public.pilotage_refusal(v_code);
    END IF;
    IF jsonb_typeof(p->'include_contacts') IS DISTINCT FROM 'boolean' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT',
                                  'message', 'Indiquez si le téléphone et l’email doivent figurer dans l’export.');
    END IF;
    v_contacts := (p->>'include_contacts')::boolean;
    IF v_contacts AND (v_purpose IS NULL OR v_purpose NOT IN ('URGENT_EVENT_INFO', 'SAFETY_AND_RECEPTION')) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PURPOSE_REQUIRED',
            'message', 'Pour exporter le téléphone et l’email, choisissez une finalité : information urgente sur l’événement, ou sécurité et accueil.');
    END IF;
    IF NOT v_contacts THEN
        v_purpose := NULL;
    END IF;
    SELECT title INTO v_title FROM public.events WHERE id = v_event;
    -- Lot 9 ter (9t.18) : sans zone, un billet entré l'est par la zone implicite « Entrée »
    v_configured := EXISTS (SELECT 1 FROM public.event_zones z WHERE z.event_id = v_event);

    -- Participants = billets VALIDE et UTILISE, invitations comprises ; ni paiement, ni prix, ni numéro de billet
    SELECT COALESCE(jsonb_agg(r.line ORDER BY r.sort_name NULLS LAST, r.category, r.created_at, r.id), '[]'::jsonb), count(*)
      INTO v_rows, v_count
      FROM (
          SELECT tk.id, tk.created_at, c.name AS category,
                 public.pilotage_display_name(u.first_name, u.last_name) AS sort_name,
                 jsonb_build_object(
                     'name', COALESCE(public.pilotage_display_name(u.first_name, u.last_name),
                                      CASE WHEN tk.user_id IS NULL AND tk.sale_channel = 'INVITATION' AND tk.status::text = 'UTILISE' THEN 'Invité, entré par la liste'
                                           WHEN tk.user_id IS NULL AND tk.sale_channel = 'INVITATION' THEN 'Invitation en attente'
                                           WHEN tk.user_id IS NULL THEN 'Vente au guichet' ELSE 'Participant sans nom' END),
                     'category', c.name,
                     'origin', public.ticket_origin_label(public.ticket_origin(tk.sale_channel, tk.price,
                                                                               pay.id IS NOT NULL AND NOT pay.is_platform_payment)),
                     'status', public.pilotage_ticket_status_label(tk.status::text),
                     'entered_at', CASE WHEN tk.status::text = 'UTILISE' THEN
                                       COALESCE(to_char(COALESCE(tk.checked_in_at, sc.created_at) AT TIME ZONE 'Africa/Dakar', 'DD/MM/YYYY HH24:MI'),
                                                'Entrée enregistrée')
                                   END,
                     'zone', COALESCE(z.name, CASE WHEN tk.status::text = 'UTILISE' AND NOT v_configured THEN 'Entrée' END),
                     'gate', COALESCE(g.name, sc.entry_point))
                 || CASE WHEN v_contacts THEN jsonb_build_object('phone', u.phone, 'email', u.email) ELSE '{}'::jsonb END AS line
            FROM public.tickets tk
            JOIN public.ticket_categories c ON c.id = tk.category_id
            LEFT JOIN public.users u ON u.id = tk.user_id
            LEFT JOIN public.payments pay ON pay.id = tk.payment_id
            LEFT JOIN LATERAL (SELECT x.created_at, x.zone_id, x.gate_id, x.entry_point FROM public.ticket_scans x
                                WHERE x.ticket_id = tk.id AND x.accepted ORDER BY x.created_at LIMIT 1) sc ON TRUE
            LEFT JOIN public.event_zones z ON z.id = sc.zone_id
            LEFT JOIN public.event_gates g ON g.id = sc.gate_id
           WHERE tk.event_id = v_event AND tk.status::text IN ('VALIDE', 'UTILISE')
      ) r;

    INSERT INTO public.participant_exports (event_id, actor_id, include_contacts, purpose, row_count)
    VALUES (v_event, v_actor, v_contacts, v_purpose, v_count)
    RETURNING id INTO v_export;

    -- Droits admin A (Q9, décision du 23/12) : tout export fait par l'administration est au journal, avec ou sans contacts
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
    SELECT v_actor, CASE WHEN private.admin_is_super(v_actor) THEN 'SUPERADMIN' ELSE 'ADMIN' END, 'PARTICIPANTS_EXPORTED', 'events', v_event,
           jsonb_strip_nulls(jsonb_build_object('event_id', v_event, 'export_id', v_export, 'include_contacts', v_contacts,
                                                'purpose', v_purpose, 'row_count', v_count, 'by_admin', true))
     WHERE NOT EXISTS (SELECT 1 FROM public.events e JOIN public.partners pa ON pa.id = e.partner_id
                        WHERE e.id = v_event AND pa.user_id = v_actor);

    -- Droits admin A (Q9) : le partenaire est prévenu d'un export avec contacts fait par l'administration
    IF v_contacts THEN
        PERFORM public.notif_enqueue(jsonb_build_object(
                    'type', 'PARTICIPANTS_EXPORTED_BY_ADMIN', 'key', 'PARTICIPANTS_EXPORTED_BY_ADMIN:' || v_export::text,
                    'user_id', pa.user_id, 'event_id', v_event, 'actor_id', v_actor,
                    'data', COALESCE(public.notif_event_data(v_event), '{}'::jsonb) || jsonb_build_object('purpose', v_purpose, 'row_count', v_count)))
           FROM public.events e JOIN public.partners pa ON pa.id = e.partner_id
          WHERE e.id = v_event AND pa.user_id IS NOT NULL AND pa.user_id <> v_actor;
    END IF;

    RETURN jsonb_build_object('ok', true, 'export_id', v_export, 'event_id', v_event, 'title', v_title,
                              'include_contacts', v_contacts, 'purpose', v_purpose, 'row_count', v_count, 'rows', v_rows);
END;
$$;

-- ── M3 : avis et réponses masqués ───────────────────────────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION private.review_hidden_notice(p_kind text, p_id uuid, p_reason text, p_actor uuid)
RETURNS void
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_partner uuid;
    v_owner   uuid;
BEGIN
    v_partner := CASE p_kind
        WHEN 'PARTENAIRE' THEN (SELECT x.partner_id FROM public.partner_reviews x WHERE x.id = p_id)
        WHEN 'LIEU' THEN (SELECT x.partner_id FROM public.venue_reviews x WHERE x.id = p_id)
        WHEN 'REPONSE' THEN (SELECT x.partner_id FROM public.review_replies x WHERE x.id = p_id) END;
    SELECT pa.user_id INTO v_owner FROM public.partners pa WHERE pa.id = v_partner;
    IF v_owner IS NULL THEN
        RETURN;
    END IF;
    PERFORM public.notif_enqueue(jsonb_build_object(
        'type', 'REVIEW_HIDDEN_BY_ADMIN', 'key', 'REVIEW_HIDDEN_BY_ADMIN:' || p_id::text || ':' || txid_current()::text,
        'user_id', v_owner, 'actor_id', p_actor,
        'data', jsonb_build_object('kind', p_kind, 'reason', left(p_reason, 300))));
END;
$$;
REVOKE ALL ON FUNCTION private.review_hidden_notice(text, uuid, text, uuid) FROM PUBLIC, anon, authenticated;

-- Recopie de la dernière définition (20270215000002_l13e_page_publique_fonctions.sql).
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
    -- Droits admin A (M3) : le partenaire est prévenu, avec le motif
    IF v_hide THEN
        PERFORM private.review_hidden_notice('PARTENAIRE', v_review, v_reason, v_actor);
    END IF;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
    VALUES (v_actor, CASE WHEN v_super THEN 'SUPERADMIN' ELSE 'ADMIN' END,
            CASE WHEN v_hide THEN 'PARTNER_REVIEW_HIDDEN' ELSE 'PARTNER_REVIEW_SHOWN' END, 'partner_reviews', v_review,
            jsonb_build_object('motif', v_reason));
    RETURN jsonb_build_object('ok', true);
END;
$$;

-- Recopie de la dernière définition (20270224000002_lfin_avis_fonctions.sql).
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
    -- Droits admin A (M3) : le partenaire est prévenu, avec le motif
    IF v_hide THEN
        PERFORM private.review_hidden_notice('LIEU', v_review, v_reason, v_actor);
    END IF;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
    VALUES (v_actor, CASE WHEN v_super THEN 'SUPERADMIN' ELSE 'ADMIN' END,
            CASE WHEN v_hide THEN 'VENUE_REVIEW_HIDDEN' ELSE 'VENUE_REVIEW_SHOWN' END, 'venue_reviews', v_review,
            jsonb_build_object('motif', v_reason));
    RETURN jsonb_build_object('ok', true);
END;
$$;

-- Recopie de la dernière définition (20270224000002_lfin_avis_fonctions.sql).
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
    -- Droits admin A (M3) : le partenaire est prévenu, avec le motif
    IF v_hide THEN
        PERFORM private.review_hidden_notice('REPONSE', v_reply, v_reason, v_actor);
    END IF;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
    VALUES (v_actor, CASE WHEN v_super THEN 'SUPERADMIN' ELSE 'ADMIN' END,
            CASE WHEN v_hide THEN 'REVIEW_REPLY_HIDDEN' ELSE 'REVIEW_REPLY_SHOWN' END, 'review_replies', v_reply,
            jsonb_build_object('motif', v_reason));
    RETURN jsonb_build_object('ok', true);
END;
$$;

-- ── M6 : consultations de l'administration ──────────────────────────────────────────────────────────────────────────
-- Une ligne au journal par lecteur, par objet et par liste, au plus une fois toutes les 10 minutes (l'écran relit
-- la liste seul). Un compte sans rôle d'administration n'est jamais journalisé ici.
CREATE OR REPLACE FUNCTION public.admin_consultation_log(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor  uuid := public.try_uuid(p->>'actor_id');
    v_object uuid := public.try_uuid(p->>'object_id');
    v_type   text := p->>'object_type';
    v_kind   text := upper(COALESCE(p->>'kind', ''));
    v_super  boolean;
BEGIN
    IF v_actor IS NULL OR v_object IS NULL OR v_type IS NULL OR v_type NOT IN ('events', 'partners')
       OR v_kind NOT IN ('INVITES', 'EQUIPE', 'ABSENTS') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Consultation incomplète.');
    END IF;
    IF NOT EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = v_actor AND r.role::text IN ('ADMIN', 'SUPERADMIN')) THEN
        RETURN jsonb_build_object('ok', true, 'logged', false);
    END IF;
    v_super := EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = v_actor AND r.role::text = 'SUPERADMIN');
    IF EXISTS (SELECT 1 FROM public.audit_logs a
                WHERE a.user_id = v_actor AND a.action = 'PARTNER_DATA_VIEWED' AND a.object_type = v_type AND a.object_id = v_object
                  AND a.metadata->>'kind' = v_kind AND a.created_at > now() - interval '10 minutes') THEN
        RETURN jsonb_build_object('ok', true, 'logged', false);
    END IF;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
    VALUES (v_actor, CASE WHEN v_super THEN 'SUPERADMIN' ELSE 'ADMIN' END, 'PARTNER_DATA_VIEWED', v_type, v_object,
            jsonb_build_object('kind', v_kind));
    RETURN jsonb_build_object('ok', true, 'logged', true);
END;
$$;
REVOKE ALL ON FUNCTION public.admin_consultation_log(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_consultation_log(jsonb) TO service_role;

-- ── C6 : billet ou justificatif d'un client ouvert pour l'aider ─────────────────────────────────────────────────────
-- Droit « Consulter les paiements », motif, et une ligne au journal par ouverture ; rien n'est rendu sans elle.
CREATE OR REPLACE FUNCTION public.admin_document_open(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor  uuid := public.try_uuid(p->>'actor_id');
    v_id     uuid := public.try_uuid(p->>'id');
    v_kind   text := upper(COALESCE(p->>'kind', ''));
    v_reason text := left(btrim(regexp_replace(COALESCE(p->>'reason', ''), '[[:cntrl:]]', ' ', 'g')), 300);
    v_client uuid;
BEGIN
    IF NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_actor AND u.status::text = 'ACTIF')
       OR NOT COALESCE(public.admin_can(v_actor, 'payments.read'), FALSE) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'FORBIDDEN', 'message', 'Action non autorisée : votre compte n’a pas la permission « Consulter les paiements ».');
    END IF;
    IF v_kind NOT IN ('BILLET', 'SALLE') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Document inconnu.');
    END IF;
    IF char_length(v_reason) < 5 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez pourquoi vous ouvrez ce document (5 caractères au moins).');
    END IF;
    IF v_kind = 'BILLET' THEN
        SELECT t.user_id INTO v_client FROM public.tickets t WHERE t.id = v_id;
    ELSE
        SELECT h.client_id INTO v_client FROM public.hall_reservations h WHERE h.id = v_id;
    END IF;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_FOUND', 'message', 'Document introuvable.');
    END IF;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
    VALUES (v_actor, CASE WHEN EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = v_actor AND r.role::text = 'SUPERADMIN') THEN 'SUPERADMIN' ELSE 'ADMIN' END,
            'CLIENT_DOCUMENT_OPENED', CASE v_kind WHEN 'BILLET' THEN 'tickets' ELSE 'hall_reservations' END, v_id,
            jsonb_build_object('reason', v_reason, 'client_id', v_client));
    RETURN jsonb_build_object('ok', true, 'client_id', v_client);
END;
$$;
REVOKE ALL ON FUNCTION public.admin_document_open(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_document_open(jsonb) TO service_role;

-- ── Campagne d'un partenaire suspendue par l'administration : le partenaire est prévenu (contre-vérification, mineur 4) ──
-- Recopie de la dernière définition (20270212000002_l13f1_campagnes_fonctions.sql).
CREATE OR REPLACE FUNCTION public.campaign_control(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_id      uuid := public.try_uuid(p->>'campaign_id');
    v_action  text := COALESCE(p->>'action', '');
    v_now     timestamptz := private.campaign_now(p);
    v_reason  text;
    v_role    text;
    v_refusal jsonb;
    v_next    text;
    c         public.campaigns%ROWTYPE;
BEGIN
    IF v_now IS NULL THEN
        RETURN private.campaign_refusal('INVALID_NOW', 'Heure simulée dans le passé.');
    END IF;
    IF v_action NOT IN ('PAUSE', 'RESUME', 'CANCEL', 'SUSPEND') THEN
        RETURN private.campaign_refusal('INVALID_INPUT', 'Action inconnue.');
    END IF;
    SELECT * INTO c FROM public.campaigns WHERE id = v_id FOR UPDATE;
    IF NOT FOUND THEN
        RETURN private.campaign_refusal('NOT_FOUND', 'Campagne introuvable.');
    END IF;
    IF v_action = 'SUSPEND' THEN
        IF c.kind <> 'PARTNER' OR NOT private.campaign_is_superadmin(v_actor) THEN
            RETURN private.campaign_refusal('FORBIDDEN', 'Seul un super-administrateur suspend la campagne d''un organisateur.');
        END IF;
        v_refusal := private.campaign_identity_refusal(p, v_actor);
        IF v_refusal IS NOT NULL THEN
            RETURN v_refusal;
        END IF;
        v_reason := private.campaign_reason(p->'reason');
        IF v_reason IS NULL THEN
            RETURN private.campaign_refusal('REASON_REQUIRED', 'Indiquez le motif de la suspension (3 à 500 caractères).');
        END IF;
        v_role := 'SUPERADMIN';
    ELSIF c.kind = 'EV' THEN
        IF NOT private.campaign_is_manager(v_actor) THEN
            RETURN private.campaign_refusal('FORBIDDEN', 'Accès réservé aux administrateurs qui gèrent les communications.');
        END IF;
        v_role := CASE WHEN private.campaign_is_superadmin(v_actor) THEN 'SUPERADMIN' ELSE 'ADMIN' END;
        v_reason := private.campaign_reason(p->'reason');
    ELSE
        IF private.campaign_partner_of(v_actor) IS DISTINCT FROM c.partner_id THEN
            RETURN private.campaign_refusal('NOT_FOUND', 'Campagne introuvable.');
        END IF;
        v_role := 'PARTENAIRE';
        v_reason := private.campaign_reason(p->'reason');
    END IF;

    v_next := CASE
        WHEN v_action = 'PAUSE' AND c.status = 'RUNNING' THEN 'PAUSED'
        WHEN v_action = 'RESUME' AND c.status = 'PAUSED' THEN 'RUNNING'
        WHEN v_action = 'CANCEL' AND c.status IN ('DRAFT', 'SCHEDULED', 'RUNNING', 'PAUSED') THEN 'CANCELLED'
        WHEN v_action = 'SUSPEND' AND c.status IN ('SCHEDULED', 'RUNNING', 'PAUSED') THEN 'SUSPENDED' END;
    IF v_next IS NULL THEN
        RETURN private.campaign_refusal('INVALID_STATE', 'Cette action n''est pas possible dans l''état actuel de la campagne.');
    END IF;

    UPDATE public.campaigns
       SET status = v_next,
           paused_at = CASE WHEN v_next = 'PAUSED' THEN v_now END,
           stopped_at = CASE WHEN v_next IN ('CANCELLED', 'SUSPENDED') THEN v_now ELSE stopped_at END,
           stopped_by = CASE WHEN v_next IN ('CANCELLED', 'SUSPENDED') THEN v_actor ELSE stopped_by END,
           stop_reason = CASE WHEN v_next IN ('CANCELLED', 'SUSPENDED') THEN v_reason ELSE stop_reason END,
           updated_at = now()
     WHERE id = c.id;
    IF v_next IN ('CANCELLED', 'SUSPENDED') THEN
        -- Personne en attente ne recevra plus rien ; les messages déjà en file sont annulés au moment d'envoyer
        UPDATE public.campaign_recipients
           SET status = 'CANCELLED', reason = CASE v_next WHEN 'SUSPENDED' THEN 'CAMPAIGN_SUSPENDED' ELSE 'CAMPAIGN_CANCELLED' END, done_at = v_now
         WHERE campaign_id = c.id AND status = 'PENDING';
    END IF;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, new_value, metadata)
    VALUES (v_actor, v_role, 'CAMPAIGN_' || v_action, 'campaigns', c.id, jsonb_build_object('status', c.status),
            jsonb_build_object('status', v_next), jsonb_build_object('kind', c.kind, 'partner_id', c.partner_id, 'reason', v_reason));
    -- Droits admin A (contre-vérification, mineur 4) : le partenaire sait que l'administration a suspendu sa campagne, et pourquoi
    IF v_action = 'SUSPEND' THEN
        PERFORM public.notif_enqueue(jsonb_build_object(
            'type', 'CAMPAIGN_SUSPENDED_BY_ADMIN', 'key', 'CAMPAIGN_SUSPENDED_BY_ADMIN:' || c.id::text,
            'user_id', pa.user_id, 'actor_id', v_actor,
            'data', jsonb_build_object('campaign_id', c.id, 'campaign_title', c.title, 'reason', v_reason)))
           FROM public.partners pa WHERE pa.id = c.partner_id AND pa.user_id IS NOT NULL;
    END IF;
    RETURN jsonb_build_object('ok', true, 'campaign_id', c.id, 'status', v_next);
END;
$$;
REVOKE ALL ON FUNCTION public.campaign_control(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.campaign_control(jsonb) TO service_role;

-- ── Abonnement offert : l'avis dit qu'Event Village l'offre (contre-vérification, I-3) ──────────────────────────────────
-- Recopie de la dernière définition (20270210000001_lcdc_abonnement_facultatif.sql).
CREATE OR REPLACE FUNCTION public.admin_subscription_grant(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_refusal jsonb := private.subscription_admin_refusal(p, true);
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_partner uuid := public.try_uuid(p->>'partner_id');
    v_plan    uuid := public.try_uuid(p->>'plan_id');
    v_reason  text := private.subscription_reason(p->'reason');
    v_founder boolean := COALESCE((p->>'founder')::boolean, false);
    v_days    integer;
    pa        record;
    pl        record;
    v_start   timestamptz;
    v_sub     uuid;
BEGIN
    IF v_refusal IS NOT NULL THEN RETURN v_refusal; END IF;
    IF v_reason IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez le motif de la période offerte (3 à 500 caractères).');
    END IF;
    IF jsonb_typeof(p->'days') <> 'number' OR (p->>'days')::numeric <> trunc((p->>'days')::numeric)
       OR (p->>'days')::numeric NOT BETWEEN 1 AND 730 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_DAYS', 'message', 'La période offerte compte de 1 à 730 jours.');
    END IF;
    v_days := (p->>'days')::integer;
    -- Ajustements du cahier (05/12) : une période offerte compte au plus 90 jours (offre Founders)
    IF v_days > 90 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'GRANT_TOO_LONG', 'message', 'Une période offerte compte au plus 90 jours (offre Founders). Choisissez 90 jours ou moins.');
    END IF;
    SELECT * INTO pa FROM public.partners WHERE id = v_partner FOR UPDATE;
    IF NOT FOUND OR pa.status::text <> 'VALIDE' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PARTNER_NOT_VALIDATED', 'message', 'Une période offerte s’accorde à une fiche validée.');
    END IF;
    SELECT * INTO pl FROM public.subscription_plans WHERE id = v_plan;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PLAN_NOT_FOUND', 'message', 'Offre introuvable : rechargez la page.');
    END IF;
    IF EXISTS (SELECT 1 FROM public.partner_subscriptions s WHERE s.partner_id = v_partner AND s.starts_at > now() AND s.replaced_at IS NULL) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ALREADY_RENEWED', 'message', 'Cette fiche a déjà une période à venir : accordez la période offerte après celle-ci.');
    END IF;
    v_start := COALESCE(private.subscription_chain_end(v_partner, now()), now());
    PERFORM set_config('event_village.subscription_flow', 'on', true);
    INSERT INTO public.partner_subscriptions (partner_id, plan_id, plan_code, plan_name, period, period_days, kind, list_price, amount_paid,
                                              max_active_events, max_active_products, starts_at, ends_at, granted_by, reason)
    VALUES (v_partner, pl.id, pl.code, pl.name, 'OFFERT', v_days, 'OFFERT', pl.price, 0, pl.max_active_events, pl.max_active_products,
            v_start, v_start + make_interval(days => v_days), v_actor, v_reason)
    RETURNING id INTO v_sub;
    UPDATE public.partners
       SET is_founder = is_founder OR v_founder,
           subscription_plan_id = CASE WHEN v_start <= now() THEN pl.id ELSE subscription_plan_id END,
           updated_at = now()
     WHERE id = v_partner;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, new_value, metadata)
    VALUES (v_actor, 'SUPERADMIN', 'SUBSCRIPTION_GRANTED', 'partners', v_partner,
            jsonb_build_object('subscription_id', v_sub, 'plan', pl.code, 'days', v_days, 'starts_at', v_start, 'founder', v_founder),
            jsonb_build_object('reason', v_reason));
    PERFORM public.notif_enqueue(jsonb_build_object(
        'type', 'SUBSCRIPTION_ACTIVATED', 'key', 'SUBSCRIPTION_ACTIVATED:' || v_sub::text, 'user_id', pa.user_id,
        'data', jsonb_build_object('partner_id', v_partner, 'plan_id', pl.id, 'plan', pl.name, 'days', v_days, 'by', 'ADMIN')));
    RETURN jsonb_build_object('ok', true, 'subscription_id', v_sub, 'starts_at', v_start, 'ends_at', v_start + make_interval(days => v_days));
END;
$$;
REVOKE ALL ON FUNCTION public.admin_subscription_grant(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_subscription_grant(jsonb) TO service_role;

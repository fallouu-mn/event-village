-- ============================================================================
-- EVENT VILLAGE — LOT « LÉGAL A » (4/6) : REMBOURSEMENTS (décisions Q8 et Q9 du 29/11/2026 ; écarts G6 et G7)
-- ============================================================================
--  1. Changement de VILLE d'un événement (Q8) : il ouvre le remboursement aux détenteurs, comme un report de plus de
--     24 h (même règle, même écran « Me faire rembourser », même avis). Journal event_city_changes (déclencheur sur
--     events, aucune fonction de l'événement recopiée) et prédicat event_city_changed_since ; recopies, PAR AJOUT DE
--     LIGNES SEULEMENT (aucune ligne d'origine changée ni retirée, rien au registre des recopies) :
--       - public.ticket_postponement_refund_open, de 20261201000005_l11c_remboursement.sql:304-348 ;
--       - private.event_table_postponement_window, de 20261201000005_l11c_remboursement.sql:351-389.
--     Ces deux prédicats sont lus par le remboursement du porteur (ticket_refund_request, event_table_postponement_refund)
--     et par l'avis EVENT_CHANGED (refund_open, event_change_notify) : rien d'autre à recopier. Aucune écriture d'argent.
--  2. Rétractation des salles (Q8) : 7 jours ouvrables (lundi à samedi) après la réservation, remboursement total, tant
--     que le début est à plus de 7 jours ouvrables. Échéance posée à la création (colonne retract_until, déclencheur) ;
--     exercée par une action À PART (hall_reservation_retract → hall_cancel_apply à 100 %, fonction de remboursement
--     existante). L'annulation ordinaire (hall_reservation_cancel, règle de la salle) ne change pas : aucune fonction
--     d'argent recopiée, et les montants des tests d'audit des salles (cv10a-*) restent ceux de la règle.
--  3. Alerte de l'équipe (Q9) : remboursement de la plateforme non versé 10 jours après sa décision → ADMIN_REFUND_OVERDUE
--     (cloche et notification) aux administrateurs refunds.manage, une fois par remboursement (refund_overdue_alert,
--     appelée par la tâche payments-reconcile). Lecture seule de refunds.
-- Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. Changement de ville
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.event_city_changes (
    id BIGSERIAL PRIMARY KEY,
    event_id UUID NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
    old_city TEXT,
    new_city TEXT,
    changed_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS event_city_changes_event_idx ON public.event_city_changes (event_id, changed_at, id);
ALTER TABLE public.event_city_changes ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.event_city_changes FROM PUBLIC, anon, authenticated;
REVOKE ALL ON SEQUENCE public.event_city_changes_id_seq FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.event_city_changes TO service_role;

-- Ville comparée sans tenir compte des majuscules ni des espaces de tête et de fin
CREATE OR REPLACE FUNCTION public.event_city_key(p_city text)
RETURNS text
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
    SELECT lower(regexp_replace(btrim(COALESCE(p_city, '')), '\s+', ' ', 'g'));
$$;
REVOKE ALL ON FUNCTION public.event_city_key(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.event_city_key(text) TO service_role;

CREATE OR REPLACE FUNCTION private.event_city_changes_log()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    IF public.event_city_key(OLD.city) IS DISTINCT FROM public.event_city_key(NEW.city) THEN
        INSERT INTO public.event_city_changes (event_id, old_city, new_city) VALUES (NEW.id, OLD.city, NEW.city);
    END IF;
    RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION private.event_city_changes_log() FROM PUBLIC, anon, authenticated, service_role;
DROP TRIGGER IF EXISTS trg_event_city_changes_log ON public.events;
CREATE TRIGGER trg_event_city_changes_log
    AFTER UPDATE OF city ON public.events
    FOR EACH ROW EXECUTE FUNCTION private.event_city_changes_log();

-- L'événement est-il aujourd'hui dans une autre ville que celle en vigueur à l'achat (p_since) ? Ville à l'achat :
-- ancienne ville du premier changement enregistré après l'achat (même principe que le report, event_start_changes).
CREATE OR REPLACE FUNCTION public.event_city_changed_since(p_event uuid, p_since timestamptz)
RETURNS boolean
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_base text;
    v_now  text;
BEGIN
    SELECT c.old_city INTO v_base
      FROM public.event_city_changes c
     WHERE c.event_id = p_event AND c.changed_at > p_since
     ORDER BY c.changed_at, c.id
     LIMIT 1;
    IF NOT FOUND THEN
        RETURN FALSE;
    END IF;
    SELECT e.city INTO v_now FROM public.events e WHERE e.id = p_event;
    RETURN public.event_city_key(v_base) <> public.event_city_key(v_now);
END;
$$;
REVOKE ALL ON FUNCTION public.event_city_changed_since(uuid, timestamptz) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.event_city_changed_since(uuid, timestamptz) TO service_role;

-- Recopie de 20261201000005_l11c_remboursement.sql:304-348 (ajout seul : le changement de ville)
CREATE OR REPLACE FUNCTION public.ticket_postponement_refund_open(p_ticket uuid)
RETURNS boolean
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    r       record;
    v_start timestamptz;
    v_base  timestamptz;
BEGIN
    -- Lot 11c-a : une place d'une table ne se rembourse pas seule (event_table_postponement_window pour la table)
    IF EXISTS (SELECT 1 FROM public.tickets x WHERE x.id = p_ticket AND x.event_table_booking_id IS NOT NULL) THEN
        RETURN FALSE;
    END IF;
    SELECT t.id, t.status::text AS status, t.price, t.event_id, e.status::text AS event_status,
           pay.created_at AS bought_at, pay.is_platform_payment, pay.status::text AS pay_status,
           pay.payment_target::text AS target
      INTO r
      FROM public.tickets t
      JOIN public.events e ON e.id = t.event_id
      JOIN public.payments pay ON pay.id = t.payment_id
     WHERE t.id = p_ticket;
    IF NOT FOUND THEN
        RETURN FALSE;
    END IF;
    IF r.status <> 'VALIDE' OR COALESCE(r.price, 0) <= 0 OR NOT COALESCE(r.is_platform_payment, FALSE)
       OR r.pay_status NOT IN ('SUCCESS', 'PARTIAL') OR r.target <> 'TICKET'
       OR r.event_status NOT IN ('PUBLIE', 'SUSPENDU') THEN
        RETURN FALSE;
    END IF;
    v_start := public.event_start_at(r.event_id);
    IF v_start IS NULL OR now() >= v_start THEN
        RETURN FALSE;
    END IF;
    -- Lot « Légal A » (Q8) : un déplacement dans une autre ville depuis l'achat ouvre le même droit qu'un report de plus
    -- de 24 h (même règle, même écran « Me faire rembourser », même avis EVENT_CHANGED avec refund_open)
    IF public.event_city_changed_since(r.event_id, r.bought_at) THEN
        RETURN TRUE;
    END IF;
    -- Début en vigueur à l'achat : ancien début du premier changement enregistré après l'achat
    SELECT c.old_start_at INTO v_base
      FROM public.event_start_changes c
     WHERE c.event_id = r.event_id AND c.changed_at > r.bought_at
     ORDER BY c.changed_at, c.id
     LIMIT 1;
    RETURN v_base IS NOT NULL AND v_start - v_base > interval '24 hours';
END;
$$;

-- Recopie de 20261201000005_l11c_remboursement.sql:351-389 (ajout seul : le changement de ville)
CREATE OR REPLACE FUNCTION private.event_table_postponement_window(p_booking uuid)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    r       record;
    v_start timestamptz;
    v_base  timestamptz;
BEGIN
    SELECT b.status, b.event_id, e.status::text AS event_status, pay.created_at AS bought_at, pay.is_platform_payment,
           pay.status::text AS pay_status, pay.payment_target::text AS target, pay.amount
      INTO r
      FROM public.event_table_bookings b
      JOIN public.events e ON e.id = b.event_id
      JOIN public.payments pay ON pay.id = b.payment_id
     WHERE b.id = p_booking;
    IF NOT FOUND OR r.status <> 'ACTIVE' OR NOT COALESCE(r.is_platform_payment, FALSE) OR COALESCE(r.amount, 0) <= 0
       OR r.pay_status NOT IN ('SUCCESS', 'PARTIAL') OR r.target <> 'TICKET' OR r.event_status NOT IN ('PUBLIE', 'SUSPENDU') THEN
        RETURN jsonb_build_object('open', false);
    END IF;
    v_start := public.event_start_at(r.event_id);
    IF v_start IS NULL OR now() >= v_start THEN
        RETURN jsonb_build_object('open', false);
    END IF;
    -- Lot « Légal A » (Q8) : déplacement dans une autre ville depuis l'achat, même droit qu'un report de plus de 24 h
    IF public.event_city_changed_since(r.event_id, r.bought_at) THEN
        RETURN jsonb_build_object('open', true, 'until', v_start, 'amount', r.amount);
    END IF;
    -- Début en vigueur à l'achat : ancien début du premier changement enregistré après l'achat
    SELECT c.old_start_at INTO v_base
      FROM public.event_start_changes c
     WHERE c.event_id = r.event_id AND c.changed_at > r.bought_at
     ORDER BY c.changed_at, c.id
     LIMIT 1;
    IF v_base IS NULL OR v_start - v_base <= interval '24 hours' THEN
        RETURN jsonb_build_object('open', false);
    END IF;
    RETURN jsonb_build_object('open', true, 'until', v_start, 'amount', r.amount);
END;
$$;

REVOKE ALL ON FUNCTION private.event_table_postponement_window(uuid) FROM PUBLIC, anon, authenticated, service_role;

-- ----------------------------------------------------------------------------
-- 2. Rétractation des salles
-- ----------------------------------------------------------------------------
-- Décale une heure de Dakar de n jours ouvrables (lundi à samedi ; jours fériés non décomptés), vers l'avant ou l'arrière
CREATE OR REPLACE FUNCTION public.business_days_shift(p_at timestamp, p_days integer)
RETURNS timestamp
LANGUAGE plpgsql
IMMUTABLE
SET search_path = public
AS $$
DECLARE
    v timestamp := p_at;
    k integer := abs(COALESCE(p_days, 0));
    step interval := CASE WHEN COALESCE(p_days, 0) >= 0 THEN interval '1 day' ELSE interval '-1 day' END;
BEGIN
    IF p_at IS NULL THEN
        RETURN NULL;
    END IF;
    WHILE k > 0 LOOP
        v := v + step;
        IF EXTRACT(ISODOW FROM v) <> 7 THEN
            k := k - 1;
        END IF;
    END LOOP;
    RETURN v;
END;
$$;
REVOKE ALL ON FUNCTION public.business_days_shift(timestamp, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.business_days_shift(timestamp, integer) TO service_role;

ALTER TABLE public.hall_reservations ADD COLUMN IF NOT EXISTS retract_until TIMESTAMP;
COMMENT ON COLUMN public.hall_reservations.retract_until IS
    'Lot « Légal A » (Q8) : fin du droit de rétractation (heure de Dakar) = le plus tôt de « création + 7 jours ouvrables » et « début − 7 jours ouvrables » ; NULL si aucun droit (début trop proche, ou réservation antérieure au lot).';

-- Échéance de la rétractation posée à la création de la réservation (heure de Dakar)
CREATE OR REPLACE FUNCTION private.hall_reservation_retract_stamp()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
DECLARE
    v_now   timestamp := public.hall_dakar_now();
    v_start timestamp;
    v_until timestamp;
BEGIN
    -- slot est une colonne générée (hall_slot des dates) : pas encore calculée dans un déclencheur BEFORE, d'où le calcul
    -- du début depuis les mêmes colonnes
    IF NEW.start_date IS NULL OR NEW.end_date IS NULL THEN
        NEW.retract_until := NULL;
        RETURN NEW;
    END IF;
    v_start := lower(public.hall_slot(NEW.start_date, NEW.end_date, NEW.start_time, NEW.end_time));
    v_until := LEAST(public.business_days_shift(v_now, 7), public.business_days_shift(v_start, -7));
    NEW.retract_until := CASE WHEN v_until > v_now THEN v_until END;
    RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION private.hall_reservation_retract_stamp() FROM PUBLIC, anon, authenticated, service_role;
DROP TRIGGER IF EXISTS trg_hall_reservation_retract_stamp ON public.hall_reservations;
CREATE TRIGGER trg_hall_reservation_retract_stamp
    BEFORE INSERT ON public.hall_reservations
    FOR EACH ROW EXECUTE FUNCTION private.hall_reservation_retract_stamp();

-- Fenêtre de rétractation d'une réservation : { open, until, refund } ; refund = tout ce qui a été payé (frais compris)
CREATE OR REPLACE FUNCTION public.hall_retract_window(p_reservation uuid, p_user uuid)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    r record;
BEGIN
    SELECT hr.client_id, hr.booking_state, hr.slot, hr.retract_until, hr.paid_amount INTO r
      FROM public.hall_reservations hr WHERE hr.id = p_reservation;
    IF NOT FOUND OR p_user IS NULL OR r.client_id <> p_user THEN
        RETURN jsonb_build_object('open', false);
    END IF;
    IF r.retract_until IS NULL OR r.booking_state NOT IN ('EN_ATTENTE_PAIEMENT', 'ACOMPTE_PAYE', 'PAYEE')
       OR public.hall_dakar_now() > r.retract_until OR lower(r.slot) <= public.hall_dakar_now() THEN
        RETURN jsonb_build_object('open', false, 'until', r.retract_until);
    END IF;
    RETURN jsonb_build_object('open', true, 'until', r.retract_until, 'refund', COALESCE(r.paid_amount, 0));
END;
$$;
REVOKE ALL ON FUNCTION public.hall_retract_window(uuid, uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.hall_retract_window(uuid, uuid) TO service_role;

-- Rétractation par le client : mêmes verrou et contrôles que l'annulation par le client (hall_reservation_cancel,
-- origine CLIENT), puis la fonction de remboursement existante (hall_cancel_apply) à 100 %.
CREATE OR REPLACE FUNCTION public.hall_reservation_retract(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_res_id uuid := public.try_uuid(p->>'reservation_id');
    v_actor  uuid := public.try_uuid(p->>'actor_id');
    r        record;
BEGIN
    SELECT hall_id INTO r FROM public.hall_reservations WHERE id = v_res_id;
    IF v_res_id IS NULL OR NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'RESERVATION_NOT_FOUND', 'message', 'Réservation introuvable.');
    END IF;
    PERFORM pg_advisory_xact_lock(hashtextextended('hall_reservations:' || r.hall_id::text, 0));
    SELECT hr.* INTO r FROM public.hall_reservations hr WHERE hr.id = v_res_id FOR UPDATE OF hr;
    IF v_actor IS NULL OR v_actor <> r.client_id THEN
        RETURN jsonb_build_object('ok', false, 'code', 'RESERVATION_NOT_FOUND', 'message', 'Réservation introuvable.');
    END IF;
    IF r.booking_state NOT IN ('EN_ATTENTE_PAIEMENT', 'ACOMPTE_PAYE', 'PAYEE') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_CANCELLABLE', 'message', 'Cette réservation est déjà annulée ou terminée.');
    END IF;
    IF lower(r.slot) <= public.hall_dakar_now() THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ALREADY_STARTED', 'message', 'La réservation a déjà commencé : elle ne peut plus être annulée ici. Contactez le support.');
    END IF;
    IF r.retract_until IS NULL OR public.hall_dakar_now() > r.retract_until THEN
        RETURN jsonb_build_object('ok', false, 'code', 'RETRACT_CLOSED',
            'message', 'Le délai de rétractation est passé : la règle d’annulation de la salle s’applique.');
    END IF;
    RETURN public.hall_cancel_apply(r.id, 'CLIENT', v_actor, 'Rétractation du client (7 jours ouvrables)', 100);
END;
$$;
REVOKE ALL ON FUNCTION public.hall_reservation_retract(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.hall_reservation_retract(jsonb) TO service_role;

-- ----------------------------------------------------------------------------
-- 3. Remboursement non versé 10 jours après sa décision : alerte de l'équipe (Q9)
-- ----------------------------------------------------------------------------
INSERT INTO public.notification_types (type, family, topic, channels, audience, suspended_policy, sync_only, admin_permission, night_policy) VALUES
    ('ADMIN_REFUND_OVERDUE', 'ESSENTIAL', NULL, ARRAY['IN_APP','PUSH','EMAIL'], 'ADMIN', 'BLOCK', FALSE, 'refunds.manage', 'DEFER')
ON CONFLICT (type) DO UPDATE SET
    family = EXCLUDED.family, topic = EXCLUDED.topic, channels = EXCLUDED.channels, audience = EXCLUDED.audience,
    suspended_policy = EXCLUDED.suspended_policy, sync_only = EXCLUDED.sync_only, admin_permission = EXCLUDED.admin_permission,
    night_policy = EXCLUDED.night_policy;

CREATE TABLE IF NOT EXISTS public.refund_overdue_alerts (
    refund_id UUID PRIMARY KEY REFERENCES public.refunds(id) ON DELETE CASCADE,
    alerted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    recipients INTEGER NOT NULL DEFAULT 0
);
ALTER TABLE public.refund_overdue_alerts ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.refund_overdue_alerts FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.refund_overdue_alerts TO service_role;

-- Remboursements de la plateforme (settlement PLATEFORME) pas encore versés (statut autre que PROCESSED) dont la décision
-- date de 10 jours ou plus : une alerte par remboursement, jamais deux. p_now : horloge des tests (défaut now()).
-- Les remboursements faits par l'organisateur (espèces du guichet) ne sont jamais concernés.
CREATE OR REPLACE FUNCTION public.refund_overdue_alert(p_now timestamptz DEFAULT now())
RETURNS integer
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    r record;
    v_count integer := 0;
    v_sent integer;
BEGIN
    FOR r IN
        SELECT rf.id, rf.amount, rf.created_at, rf.payment_id
          FROM public.refunds rf
         WHERE rf.settlement = 'PLATEFORME' AND rf.status::text <> 'PROCESSED'
           AND rf.created_at <= COALESCE(p_now, now()) - interval '10 days'
           AND NOT EXISTS (SELECT 1 FROM public.refund_overdue_alerts a WHERE a.refund_id = rf.id)
         ORDER BY rf.created_at, rf.id
         LIMIT 200
    LOOP
        v_sent := public.notif_enqueue_admins(jsonb_build_object(
            'type', 'ADMIN_REFUND_OVERDUE', 'ref', r.id,
            'data', jsonb_build_object('refund_id', r.id, 'payment_id', r.payment_id, 'amount', r.amount,
                                       'decided_at', r.created_at, 'days', 10)));
        INSERT INTO public.refund_overdue_alerts (refund_id, recipients) VALUES (r.id, COALESCE(v_sent, 0))
        ON CONFLICT (refund_id) DO NOTHING;
        v_count := v_count + 1;
    END LOOP;
    RETURN v_count;
END;
$$;
REVOKE ALL ON FUNCTION public.refund_overdue_alert(timestamptz) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.refund_overdue_alert(timestamptz) TO service_role;

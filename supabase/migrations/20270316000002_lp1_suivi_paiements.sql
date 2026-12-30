-- ============================================================================
-- Lot P1 (défauts D1 et D3) — suivi des paiements : échecs de vérification et paiements « à vérifier ».
-- Rapport : docs/audit/lot-p1.md
--
-- Une table à part, payment_watch, plutôt que des colonnes de payments : un client lit ses paiements avec sa session
-- (payments_read), et ces informations sont internes. Aucun montant, aucune écriture d'argent : le statut du paiement ne
-- change pas, seul le suivi dit « à vérifier ».
--
--  D1. payments_reconcile_due : paiements à vérifier, ceux dont la dernière tentative est la plus ancienne d'abord, sans ceux
--      dont l'attente court encore (4, 9, 19 puis 29 minutes) ni ceux « à vérifier ».
--      payment_reconcile_failed / payment_reconcile_ok : compte des échecs de suite ; payments_reconcile_alert : un avis
--      aux administrateurs après 3 échecs, au plus un par heure ; les paiements suivants sont groupés dans le prochain.
--  D3. payment_review_mark : paiement encaissé que la base refuse de confirmer : mis « à vérifier », avis aux
--      administrateurs et ligne du journal dans la même transaction. Rien n'est livré, rien n'est remboursé.
-- Sans BEGIN ni COMMIT, rejouable. À appliquer AVANT le déploiement du code du lot.
-- ============================================================================

INSERT INTO public.notification_types (type, family, topic, channels, audience, suspended_policy, sync_only, admin_permission, night_policy) VALUES
    ('ADMIN_PAYMENT_TO_REVIEW', 'ESSENTIAL', NULL, ARRAY['IN_APP','PUSH','EMAIL'], 'ADMIN', 'BLOCK', FALSE, 'refunds.manage', 'DEFER'),
    ('ADMIN_PAYMENTS_STUCK', 'ESSENTIAL', NULL, ARRAY['IN_APP','PUSH','EMAIL'], 'ADMIN', 'BLOCK', FALSE, 'refunds.manage', 'DEFER')
ON CONFLICT (type) DO UPDATE SET
    family = EXCLUDED.family, topic = EXCLUDED.topic, channels = EXCLUDED.channels, audience = EXCLUDED.audience,
    suspended_policy = EXCLUDED.suspended_policy, sync_only = EXCLUDED.sync_only, admin_permission = EXCLUDED.admin_permission,
    night_policy = EXCLUDED.night_policy;

CREATE TABLE IF NOT EXISTS public.payment_watch (
    payment_id UUID PRIMARY KEY REFERENCES public.payments(id) ON DELETE CASCADE,
    failures INTEGER NOT NULL DEFAULT 0 CHECK (failures >= 0),
    last_error TEXT,
    last_failure_at TIMESTAMPTZ,
    next_attempt_at TIMESTAMPTZ,
    failures_alerted_at TIMESTAMPTZ,
    last_alerted_at TIMESTAMPTZ,
    review_at TIMESTAMPTZ,
    review_reason TEXT,
    review_source TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS payment_watch_review_idx ON public.payment_watch (review_at) WHERE review_at IS NOT NULL;
CREATE INDEX IF NOT EXISTS payment_watch_failures_idx ON public.payment_watch (failures) WHERE failures > 0;
CREATE INDEX IF NOT EXISTS payment_watch_alerted_idx ON public.payment_watch (last_alerted_at) WHERE last_alerted_at IS NOT NULL;
ALTER TABLE public.payment_watch ENABLE ROW LEVEL SECURITY;
-- service_role compris : ses droits par défaut permettraient d'écrire sans passer par les fonctions
REVOKE ALL ON TABLE public.payment_watch FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT ON TABLE public.payment_watch TO service_role;
COMMENT ON TABLE public.payment_watch IS
    'Lot P1 : suivi interne des paiements (échecs de vérification de suite, prochain essai, mise « à vérifier »). Aucun montant. Écrite par les fonctions payment_reconcile_*, payments_reconcile_alert et payment_review_mark seules.';

-- ----------------------------------------------------------------------------
-- D1. File des paiements à vérifier
-- ----------------------------------------------------------------------------
-- p_kind : PENDING (en attente, créés avant p_before), LATE (expirés, annulés ou en échec non définitif, créés après
-- p_after, pas relus depuis p_before), ORPHAN (en attente sans identifiant du prestataire, créés avant p_before).
CREATE OR REPLACE FUNCTION public.payments_reconcile_due(
    p_kind text, p_before timestamptz, p_after timestamptz, p_limit integer, p_now timestamptz DEFAULT now())
RETURNS TABLE (payment jsonb, failures integer)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    IF p_kind IS NULL OR p_kind NOT IN ('PENDING', 'LATE', 'ORPHAN') THEN
        RAISE EXCEPTION 'File de paiements inconnue : %', COALESCE(p_kind, '(vide)');
    END IF;
    RETURN QUERY
        SELECT to_jsonb(p), COALESCE(w.failures, 0)
          FROM public.payments p
          LEFT JOIN public.payment_watch w ON w.payment_id = p.id
         WHERE w.review_at IS NULL
           AND (w.next_attempt_at IS NULL OR w.next_attempt_at <= p_now)
           AND CASE p_kind
                   WHEN 'PENDING' THEN p.status = 'PENDING' AND p.external_transaction_id IS NOT NULL AND p.created_at < p_before
                   WHEN 'ORPHAN' THEN p.status = 'PENDING' AND p.external_transaction_id IS NULL AND p.created_at < p_before
                   ELSE p.status IN ('EXPIRED', 'CANCELLED', 'FAILED') AND p.provider_final = FALSE
                        AND p.external_transaction_id IS NOT NULL AND p.created_at > p_after
                        AND (p.last_reconciled_at IS NULL OR p.last_reconciled_at < p_before)
               END
         ORDER BY GREATEST(p.last_reconciled_at, w.last_failure_at) ASC NULLS FIRST, p.created_at, p.id
         LIMIT GREATEST(COALESCE(p_limit, 50), 1);
END;
$$;
REVOKE ALL ON FUNCTION public.payments_reconcile_due(text, timestamptz, timestamptz, integer, timestamptz) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.payments_reconcile_due(text, timestamptz, timestamptz, integer, timestamptz) TO service_role;

-- Un échec de plus. Prochain essai dans 5, 10, 20 puis 30 minutes, moins une minute : la tâche passe toutes les 5 minutes,
-- sans cette minute un passage sur deux serait manqué. Rend le nombre d'échecs de suite.
CREATE OR REPLACE FUNCTION public.payment_reconcile_failed(p_payment_id uuid, p_error text, p_now timestamptz DEFAULT now())
RETURNS integer
LANGUAGE sql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
    INSERT INTO public.payment_watch AS w (payment_id, failures, last_error, last_failure_at, next_attempt_at)
    VALUES (p_payment_id, 1, left(p_error, 500), p_now, p_now + interval '4 minutes')
    ON CONFLICT (payment_id) DO UPDATE
       SET failures = w.failures + 1, last_error = EXCLUDED.last_error, last_failure_at = EXCLUDED.last_failure_at,
           next_attempt_at = p_now + make_interval(mins => LEAST(5 * power(2, LEAST(w.failures, 10))::int, 30) - 1)
    RETURNING w.failures;
$$;
REVOKE ALL ON FUNCTION public.payment_reconcile_failed(uuid, text, timestamptz) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.payment_reconcile_failed(uuid, text, timestamptz) TO service_role;

-- Vérification réussie : le compte repart de zéro (une nouvelle série d'échecs alertera de nouveau)
CREATE OR REPLACE FUNCTION public.payment_reconcile_ok(p_payment_id uuid)
RETURNS void
LANGUAGE sql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
    UPDATE public.payment_watch
       SET failures = 0, last_error = NULL, next_attempt_at = NULL, failures_alerted_at = NULL
     WHERE payment_id = p_payment_id AND failures > 0;
$$;
REVOKE ALL ON FUNCTION public.payment_reconcile_ok(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.payment_reconcile_ok(uuid) TO service_role;

-- Paiements en échec 3 fois de suite ou plus, pas encore signalés : un seul avis pour tous (une panne du prestataire en touche
-- beaucoup à la fois), une ligne du journal par paiement. Au plus un avis par heure (contre-vérification, I-1) : pendant une
-- panne, les paiements atteignent 3 échecs les uns après les autres ; ceux qui suivent restent non signalés et partent
-- ensemble dans l'avis suivant. L'heure du dernier avis est last_alerted_at, que la guérison d'un paiement n'efface pas
-- (failures_alerted_at, elle, dit si la série d'échecs en cours est signalée). Rend le nombre de paiements signalés.
CREATE OR REPLACE FUNCTION public.payments_reconcile_alert()
RETURNS integer
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_ids    uuid[];
    v_amount numeric;
BEGIN
    -- Deux passages en même temps : le second attend le premier et voit son avis
    PERFORM pg_advisory_xact_lock(hashtext('payments_reconcile_alert'));
    IF EXISTS (SELECT 1 FROM public.payment_watch w WHERE w.last_alerted_at > now() - interval '1 hour') THEN
        RETURN 0;
    END IF;
    WITH stuck AS (
        SELECT w.payment_id
          FROM public.payment_watch w
         WHERE w.failures >= 3 AND w.failures_alerted_at IS NULL AND w.review_at IS NULL
         ORDER BY w.last_failure_at, w.payment_id
         LIMIT 500
           FOR UPDATE SKIP LOCKED
    ), marked AS (
        UPDATE public.payment_watch w SET failures_alerted_at = now(), last_alerted_at = now()
          FROM stuck WHERE w.payment_id = stuck.payment_id
        RETURNING w.payment_id
    )
    SELECT array_agg(m.payment_id ORDER BY m.payment_id), sum(p.amount) INTO v_ids, v_amount
      FROM marked m JOIN public.payments p ON p.id = m.payment_id;
    IF v_ids IS NULL THEN
        RETURN 0;
    END IF;
    PERFORM public.notif_enqueue_admins(jsonb_build_object(
        'type', 'ADMIN_PAYMENTS_STUCK',
        'ref', v_ids[1]::text || ':' || floor(extract(epoch FROM clock_timestamp()))::text,
        'data', jsonb_build_object('payment_id', v_ids[1], 'count', cardinality(v_ids), 'amount', v_amount)));
    INSERT INTO public.audit_logs (user_role, action, object_type, object_id, metadata)
    SELECT 'SYSTEM', 'PAYMENT_RECONCILE_STUCK', 'payments', w.payment_id,
           jsonb_build_object('failures', w.failures, 'last_error', w.last_error)
      FROM public.payment_watch w WHERE w.payment_id = ANY (v_ids);
    RETURN cardinality(v_ids);
END;
$$;
REVOKE ALL ON FUNCTION public.payments_reconcile_alert() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.payments_reconcile_alert() TO service_role;

-- ----------------------------------------------------------------------------
-- D3. Paiement encaissé, achat non confirmable
-- ----------------------------------------------------------------------------
-- Le paiement est verrouillé : s'il vient d'être confirmé ou remboursé par ailleurs, rien n'est marqué. Marqué une fois :
-- un second appel ne renvoie pas d'avis. Le statut du paiement ne change pas.
CREATE OR REPLACE FUNCTION public.payment_review_mark(p_payment_id uuid, p_reason text, p_source text)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_pay record;
BEGIN
    SELECT id, status::text AS status, amount, payment_target::text AS target INTO v_pay
      FROM public.payments WHERE id = p_payment_id FOR UPDATE;
    IF NOT FOUND THEN
        RAISE EXCEPTION 'Paiement introuvable : %', p_payment_id;
    END IF;
    IF v_pay.status NOT IN ('PENDING', 'FAILED', 'CANCELLED', 'EXPIRED') THEN
        RETURN jsonb_build_object('under_review', false, 'status', v_pay.status);
    END IF;
    IF EXISTS (SELECT 1 FROM public.payment_watch w WHERE w.payment_id = p_payment_id AND w.review_at IS NOT NULL) THEN
        RETURN jsonb_build_object('under_review', true, 'new', false, 'status', v_pay.status);
    END IF;
    INSERT INTO public.payment_watch (payment_id, review_at, review_reason, review_source)
    VALUES (p_payment_id, now(), left(p_reason, 200), left(p_source, 50))
    ON CONFLICT (payment_id) DO UPDATE
       SET review_at = EXCLUDED.review_at, review_reason = EXCLUDED.review_reason, review_source = EXCLUDED.review_source;
    PERFORM public.notif_enqueue_admins(jsonb_build_object(
        'type', 'ADMIN_PAYMENT_TO_REVIEW', 'ref', p_payment_id,
        'data', jsonb_build_object('payment_id', p_payment_id, 'amount', v_pay.amount, 'target', v_pay.target)));
    INSERT INTO public.audit_logs (user_role, action, object_type, object_id, metadata)
    VALUES ('SYSTEM', 'PAYMENT_TO_REVIEW', 'payments', p_payment_id, jsonb_build_object(
        'reason', p_reason, 'source', p_source, 'status', v_pay.status, 'target', v_pay.target, 'amount', v_pay.amount));
    RETURN jsonb_build_object('under_review', true, 'new', true, 'status', v_pay.status);
END;
$$;
REVOKE ALL ON FUNCTION public.payment_review_mark(uuid, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.payment_review_mark(uuid, text, text) TO service_role;

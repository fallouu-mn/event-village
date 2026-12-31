-- ============================================================================
-- Lot P1-bis (1/2) — versements : fermer ce que la contre-vérification de P1 a laissé. Rapport : docs/audit/lot-p1bis.md
--
--  1. public.cashout_alerts : alertes ouvertes d'un versement (seconde transaction, issue contraire). Aucun montant. Elle sert à
--     prévenir une seule fois, à garder la ligne dans « Versements à reprendre » et à savoir qu'une transaction est connue.
--  2. R-4 : seconde transaction sur un versement pas encore parti : ligne bloquée (SECONDE_TRANSACTION). Un déclencheur garantit
--     que seule une décision d'administrateur lève ce blocage, quel que soit le code qui écrit.
--  3. M-4, R-3 : issue contraire, ou aucune réponse pour un versement déjà clos : un avis par cause et par transaction.
--     Versement incertain dit « échoué » : rien n'est rendu, un administrateur décide. Seconde transaction signalée et nouvel
--     envoi en échec : rien n'est rendu non plus, la ligne reste bloquée sur la première transaction.
--  4. M-2 : avis propre à une reprise en échec ; jamais « retardé » à une personne payée ou peut-être payée ;
--     cashouts_to_check() rend les versements visés par un avis ; cashout_alert_clear() les sort de la liste.
--  5. Double « Renvoyer » : cashout_admin_decide compare l'envoi relu par le serveur à celui de la ligne, sous verrou.
--     « Renvoyer » : une transaction connue que SamirPay dit réussie confirme le versement au lieu d'en envoyer un autre.
--  6. R-1 : « Constater non versé » refusé si une transaction est connue pour ce versement.
--  7. Versement marqué versé à tort : « Marquer vérifié » refusé si SamirPay ne dit pas « réussi » ; cashout_admin_repay le remet à payer.
-- Recopies : tests/helpers/recopies-declarees.ts et REDEFINITIONS_ARGENT. Droits inchangés pour les fonctions recopiées.
-- Sans BEGIN ni COMMIT, rejouable. À appliquer AVANT le déploiement du code du lot.
-- ============================================================================

INSERT INTO public.notification_types (type, family, topic, channels, audience, suspended_policy, sync_only, admin_permission, night_policy) VALUES
    ('ADMIN_CASHOUT_OUTCOME_CONFLICT', 'ESSENTIAL', NULL, ARRAY['IN_APP','PUSH','EMAIL'], 'ADMIN', 'BLOCK', FALSE, 'refunds.manage', 'DEFER')
ON CONFLICT (type) DO UPDATE SET
    family = EXCLUDED.family, topic = EXCLUDED.topic, channels = EXCLUDED.channels, audience = EXCLUDED.audience,
    suspended_policy = EXCLUDED.suspended_policy, sync_only = EXCLUDED.sync_only, admin_permission = EXCLUDED.admin_permission,
    night_policy = EXCLUDED.night_policy;

-- ----------------------------------------------------------------------------
-- 1. Alertes ouvertes d'un versement
-- ----------------------------------------------------------------------------
-- ref : la transaction (en minuscules) pour SECOND_TRANSACTION ; cause, statut du versement et transaction (ou numéro d'envoi) pour
-- OUTCOME_CONFLICT : une cause ou une transaction nouvelle rouvre donc une alerte, la même ne se répète jamais.
-- transaction_id : seulement une transaction que SamirPay a dite réussie (R-1).
CREATE TABLE IF NOT EXISTS public.cashout_alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cashout_id UUID NOT NULL REFERENCES public.cashouts(id) ON DELETE CASCADE,
    kind TEXT NOT NULL CHECK (kind IN ('SECOND_TRANSACTION', 'OUTCOME_CONFLICT')),
    ref TEXT NOT NULL DEFAULT '',
    transaction_id TEXT,
    cause TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    cleared_at TIMESTAMPTZ,
    cleared_by UUID,
    cleared_note TEXT,
    UNIQUE (cashout_id, kind, ref)
);
CREATE INDEX IF NOT EXISTS cashout_alerts_open_idx ON public.cashout_alerts (cashout_id) WHERE cleared_at IS NULL;
ALTER TABLE public.cashout_alerts ENABLE ROW LEVEL SECURITY;
-- service_role compris : ses droits par défaut permettraient d'écrire sans passer par les fonctions
REVOKE ALL ON TABLE public.cashout_alerts FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT ON TABLE public.cashout_alerts TO service_role;
COMMENT ON TABLE public.cashout_alerts IS
    'Lot P1-bis : alertes d''un versement (seconde transaction, issue contraire), ouvertes tant que personne ne les a vérifiées. Aucun montant. Écrite par les fonctions de la base seules.';

-- p_transaction_id : ferme les seules alertes de cette transaction ; sans lui, toutes celles du versement.
CREATE OR REPLACE FUNCTION private.cashout_alerts_close(p_cashout_id uuid, p_actor uuid, p_note text, p_transaction_id text DEFAULT NULL)
RETURNS integer
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_closed integer;
BEGIN
    UPDATE public.cashout_alerts SET cleared_at = now(), cleared_by = p_actor, cleared_note = left(p_note, 500)
     WHERE cashout_id = p_cashout_id AND cleared_at IS NULL
       AND (p_transaction_id IS NULL OR lower(transaction_id) = lower(p_transaction_id));
    GET DIAGNOSTICS v_closed = ROW_COUNT;
    RETURN v_closed;
END;
$$;
REVOKE ALL ON FUNCTION private.cashout_alerts_close(uuid, uuid, text, text) FROM PUBLIC, anon, authenticated;

-- Cette transaction appartient-elle à un autre versement, ou à un paiement ? Elle ne prouve alors rien pour celui-ci (R-1).
-- « Donnée » : par SamirPay (ligne, alertes, envois remplacés gardés au journal). « Saisie » : par une personne (« Marquer versé »,
-- « Marquer vérifié »). Donnée pour ce versement : à lui. Sinon, à celui pour qui SamirPay l'a donnée ; à défaut, au premier pour
-- qui on l'a saisie. Lecture seule.
CREATE OR REPLACE FUNCTION private.cashout_transaction_taken(p_cashout_id uuid, p_transaction_id text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    WITH uses AS (
        SELECT c.id AS cashout_id, true AS given, c.created_at AS at FROM public.cashouts c WHERE lower(c.samirpay_transaction_id) = lower(p_transaction_id)
        UNION ALL
        SELECT a.cashout_id, true, a.created_at FROM public.cashout_alerts a WHERE lower(a.transaction_id) = lower(p_transaction_id)
        UNION ALL
        SELECT c.id, false, COALESCE(c.confirmed_at, c.created_at) FROM public.cashouts c WHERE lower(c.samirpay_reference) = lower(p_transaction_id)
        UNION ALL
        SELECT l.object_id, k.given, l.created_at
          FROM public.audit_logs l
         CROSS JOIN LATERAL (VALUES (l.metadata->>'samirpay_transaction_id', true), (l.metadata->'provider'->>'transaction_id', true),
                                    (l.metadata->>'transaction_id', l.action <> 'CASHOUT_ALERT_CLEARED'), (l.metadata->>'samirpay_reference', false),
                                    (CASE WHEN l.action = 'CASHOUT_MARKED_PAID' THEN l.metadata->>'reference' END, false)) k(value, given)
         WHERE l.object_type = 'cashouts' AND lower(k.value) = lower(p_transaction_id)
           AND l.action IN ('CASHOUT_RESENT', 'CASHOUT_REPAID', 'CASHOUT_HELD', 'CASHOUT_OUTCOME_CONFLICT', 'CASHOUT_MARKED_PAID', 'CASHOUT_ALERT_CLEARED')
    )
    SELECT NOT EXISTS (SELECT 1 FROM uses m WHERE m.cashout_id = p_cashout_id AND m.given)
       AND (EXISTS (SELECT 1 FROM public.payments x WHERE lower(x.external_transaction_id) = lower(p_transaction_id))
            OR EXISTS (SELECT 1 FROM uses o WHERE o.cashout_id <> p_cashout_id
                          AND (o.given OR NOT EXISTS (SELECT 1 FROM uses m WHERE m.cashout_id = p_cashout_id AND m.at <= o.at))))
$$;
REVOKE ALL ON FUNCTION private.cashout_transaction_taken(uuid, text) FROM PUBLIC, anon, authenticated;

-- Toutes les transactions que la base connaît pour ces versements : celle de la ligne, la référence si c'est un identifiant, les
-- alertes, et celles qu'un renvoi, une remise à payer ou un blocage a retirées de la ligne (gardées au journal). « Renvoyer »,
-- « Marquer vérifié » et « Remettre à payer » les relisent toutes chez SamirPay avant d'agir. Une référence saisie par une personne n'y
-- est pas si elle appartient à un autre versement ou à un paiement (R-1).
CREATE OR REPLACE FUNCTION public.cashouts_known_transactions(p_ids uuid[])
RETURNS TABLE (cashout_id uuid, transaction_id text)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT DISTINCT ON (t.cashout_id, lower(t.transaction_id)) t.cashout_id, t.transaction_id
      FROM (
        SELECT c.id, NULLIF(btrim(k.value), ''), k.typed
          FROM public.cashouts c
         CROSS JOIN LATERAL (VALUES (c.samirpay_transaction_id, false), (public.try_uuid(c.samirpay_reference)::text, true)) k(value, typed)
         WHERE c.id = ANY (p_ids)
        UNION ALL
        SELECT a.cashout_id, NULLIF(btrim(a.transaction_id), ''), false FROM public.cashout_alerts a WHERE a.cashout_id = ANY (p_ids)
        UNION ALL
        SELECT l.object_id, NULLIF(btrim(k.value), ''), k.typed
          FROM public.audit_logs l
         CROSS JOIN LATERAL (VALUES (l.metadata->>'samirpay_transaction_id', false), (public.try_uuid(l.metadata->>'samirpay_reference')::text, true),
                                    (l.metadata->>'transaction_id', false), (l.metadata->'provider'->>'transaction_id', false)) k(value, typed)
         WHERE l.object_type = 'cashouts' AND l.object_id = ANY (p_ids)
           AND l.action IN ('CASHOUT_RESENT', 'CASHOUT_REPAID', 'CASHOUT_HELD', 'CASHOUT_OUTCOME_CONFLICT')
      ) t(cashout_id, transaction_id, typed)
     WHERE t.transaction_id IS NOT NULL
       AND NOT (t.typed AND private.cashout_transaction_taken(t.cashout_id, t.transaction_id))
     ORDER BY t.cashout_id, lower(t.transaction_id)
$$;
COMMENT ON FUNCTION public.cashouts_known_transactions(uuid[]) IS
    'Lot P1-bis (B-1, I-1) : toutes les transactions du prestataire connues pour ces versements, envois remplacés compris. Lecture seule. Service_role seul.';
REVOKE ALL ON FUNCTION public.cashouts_known_transactions(uuid[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cashouts_known_transactions(uuid[]) TO service_role;

-- ----------------------------------------------------------------------------
-- 2. Seconde transaction : blocage qu'aucun envoi automatique ne lève (R-4)
-- ----------------------------------------------------------------------------
-- Un envoi déjà en vol peut encore répondre « solde insuffisant » et vouloir reposer un motif repris tout seul : le motif
-- SECONDE_TRANSACTION reste. Il s'efface quand la ligne quitte l'état « à envoyer » (issue écrite), et par la seule décision
-- d'un administrateur, que cashout_admin_decide annonce pour ce versement et cette transaction de la base.
CREATE OR REPLACE FUNCTION private.cashout_second_transaction_guard()
RETURNS trigger
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    IF NEW.status <> 'A_ENVOYER' THEN
        NEW.blocked_reason := NULL;
    ELSIF COALESCE(current_setting('event_village.cashout_decision', true), '') <> OLD.id::text THEN
        NEW.blocked_reason := OLD.blocked_reason;
    END IF;
    RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION private.cashout_second_transaction_guard() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS trg_cashouts_second_transaction_guard ON public.cashouts;
CREATE TRIGGER trg_cashouts_second_transaction_guard
    BEFORE UPDATE ON public.cashouts
    FOR EACH ROW WHEN (OLD.blocked_reason = 'SECONDE_TRANSACTION')
    EXECUTE FUNCTION private.cashout_second_transaction_guard();

-- Recopie de la dernière définition (20270316000001_lp1_versements.sql).
CREATE OR REPLACE FUNCTION public.cashout_second_transaction(p_cashout_id uuid, p_provider jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_row   record;
    v_trans text := NULLIF(btrim(p_provider->>'transaction_id'), '');
    v_ref   text := NULLIF(btrim(p_provider->>'reference'), '');
BEGIN
    SELECT id, status, kind, amount, samirpay_transaction_id, samirpay_reference INTO v_row
      FROM public.cashouts WHERE id = p_cashout_id FOR UPDATE;
    IF NOT FOUND THEN
        RAISE EXCEPTION 'Versement introuvable : %', p_cashout_id;
    END IF;
    IF v_trans IS NULL OR COALESCE(lower(v_trans) IN (lower(v_row.samirpay_transaction_id), lower(v_row.samirpay_reference)), false)
       OR COALESCE(lower(v_ref) = lower(v_row.samirpay_reference), false) THEN
        RETURN jsonb_build_object('second', false, 'status', v_row.status);
    END IF;
    INSERT INTO public.audit_logs (user_role, action, object_type, object_id, metadata)
    VALUES ('SYSTEM', 'CASHOUT_OUTCOME_CONFLICT', 'cashouts', v_row.id, jsonb_build_object(
        'code', 'SECOND_TRANSACTION', 'transaction_id', v_trans, 'status', v_row.status, 'kind', v_row.kind, 'amount', v_row.amount, 'provider', p_provider,
        'known_transaction_id', v_row.samirpay_transaction_id, 'known_reference', v_row.samirpay_reference));
    -- Lot P1-bis (M-2) : la ligne reste dans « Versements à reprendre » tant que personne n'a dit l'avoir vérifiée
    INSERT INTO public.cashout_alerts (cashout_id, kind, ref, transaction_id)
    VALUES (v_row.id, 'SECOND_TRANSACTION', lower(v_trans), v_trans)
    ON CONFLICT (cashout_id, kind, ref) DO NOTHING;
    -- Lot P1-bis (R-4) : pas encore parti (ou en train de partir) : plus aucun envoi automatique, un administrateur décide
    UPDATE public.cashouts SET blocked_reason = 'SECONDE_TRANSACTION', updated_at = now()
     WHERE id = v_row.id AND status = 'A_ENVOYER'
       -- Transaction déjà vérifiée par un administrateur : le même message reçu de nouveau ne rebloque pas la ligne
       AND EXISTS (SELECT 1 FROM public.cashout_alerts ca WHERE ca.cashout_id = v_row.id AND ca.kind = 'SECOND_TRANSACTION'
                                                        AND ca.ref = lower(v_trans) AND ca.cleared_at IS NULL);
    PERFORM public.notif_enqueue_admins(jsonb_build_object(
        'type', 'ADMIN_CASHOUT_SECOND_TRANSACTION', 'ref', v_row.id::text || ':' || v_trans,
        'data', jsonb_build_object('cashout_id', v_row.id, 'amount', v_row.amount, 'blocked', v_row.status = 'A_ENVOYER')));
    RETURN jsonb_build_object('second', true, 'status', v_row.status);
END;
$$;
COMMENT ON FUNCTION public.cashout_second_transaction(uuid, jsonb) IS
    'Lots P1 (I-3) et P1-bis (R-4) : transaction du prestataire reçue pour un versement déjà clos ou renvoyé : journal, alerte et avis aux administrateurs ; un versement encore à envoyer est bloqué. Service_role seul.';
REVOKE ALL ON FUNCTION public.cashout_second_transaction(uuid, jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cashout_second_transaction(uuid, jsonb) TO service_role;

-- ----------------------------------------------------------------------------
-- 3. Issue contraire, ou aucune réponse pour un versement déjà clos (M-4, R-3)
-- ----------------------------------------------------------------------------
-- p_cause : CONTRARY (SamirPay dit l'inverse de ce qui est écrit) ou NO_ANSWER (clos pendant un envoi resté sans réponse).
-- Le versement est déjà verrouillé par l'appelant. p_paid : SamirPay dit cette transaction réussie (elle est alors gardée, R-1).
-- Rend vrai si l'alerte est nouvelle : un avis par cause, par statut du versement et par transaction (ou par envoi, sans transaction).
CREATE OR REPLACE FUNCTION private.cashout_outcome_conflict(p_cashout_id uuid, p_cause text, p_transaction_id text, p_paid boolean)
RETURNS boolean
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_row record;
    v_ref text;
BEGIN
    SELECT id, status, kind, amount, attempt_count INTO v_row FROM public.cashouts WHERE id = p_cashout_id;
    v_ref := p_cause || ':' || v_row.status || ':' || COALESCE(lower(p_transaction_id), 'envoi-' || v_row.attempt_count::text);
    INSERT INTO public.cashout_alerts (cashout_id, kind, ref, transaction_id, cause)
    VALUES (p_cashout_id, 'OUTCOME_CONFLICT', v_ref, CASE WHEN p_paid THEN p_transaction_id END, p_cause)
    ON CONFLICT (cashout_id, kind, ref) DO NOTHING;
    IF NOT FOUND THEN
        RETURN false;
    END IF;
    PERFORM public.notif_enqueue_admins(jsonb_build_object(
        'type', 'ADMIN_CASHOUT_OUTCOME_CONFLICT', 'ref', v_row.id::text || ':' || v_ref,
        'data', jsonb_build_object('cashout_id', v_row.id, 'amount', v_row.amount, 'kind', v_row.kind, 'cause', p_cause, 'cashout_status', v_row.status)));
    RETURN true;
END;
$$;
REVOKE ALL ON FUNCTION private.cashout_outcome_conflict(uuid, text, text, boolean) FROM PUBLIC, anon, authenticated;

-- Envoi resté sans réponse alors que la ligne n'est plus dessus (marquée versée, constatée non versée ou renvoyée entre-temps) :
-- l'argent de cet envoi est peut-être parti. Une ligne INCERTAIN a déjà son avis. Aucun versement n'est modifié.
CREATE OR REPLACE FUNCTION public.cashout_unanswered(p_cashout_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_status text;
BEGIN
    SELECT status INTO v_status FROM public.cashouts WHERE id = p_cashout_id FOR UPDATE;
    IF NOT FOUND THEN
        RAISE EXCEPTION 'Versement introuvable : %', p_cashout_id;
    END IF;
    IF v_status = 'INCERTAIN' THEN
        RETURN jsonb_build_object('alerted', false, 'status', v_status);
    END IF;
    RETURN jsonb_build_object('alerted', private.cashout_outcome_conflict(p_cashout_id, 'NO_ANSWER', NULL, false), 'status', v_status);
END;
$$;
COMMENT ON FUNCTION public.cashout_unanswered(uuid) IS
    'Lot P1-bis (R-3) : envoi sans réponse d''un versement clos entre-temps : alerte et avis aux administrateurs, une fois par envoi. Ne modifie aucun versement. Service_role seul.';
REVOKE ALL ON FUNCTION public.cashout_unanswered(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cashout_unanswered(uuid) TO service_role;

-- Recopie de la dernière définition (20270316000001_lp1_versements.sql), ajout seul.
CREATE OR REPLACE FUNCTION public.cashout_settle(
    p_cashout_id uuid, p_outcome text, p_detail text, p_attempt jsonb, p_provider jsonb DEFAULT '{}'::jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_row     record;
    v_in      jsonb := COALESCE(p_provider, '{}'::jsonb);
    v_effects jsonb;
    v_same    boolean;
    v_paid    text;
BEGIN
    IF p_outcome IS NULL OR p_outcome NOT IN ('CONFIRME', 'ECHOUE') THEN
        RAISE EXCEPTION 'Issue de versement inconnue : %', COALESCE(p_outcome, '(vide)');
    END IF;
    SELECT id, status, send_started_at, samirpay_transaction_id INTO v_row FROM public.cashouts WHERE id = p_cashout_id FOR UPDATE;
    IF NOT FOUND THEN
        RAISE EXCEPTION 'Versement introuvable : %', p_cashout_id;
    END IF;
    IF p_attempt->>'transaction_id' IS NOT NULL THEN
        v_same := v_row.samirpay_transaction_id IS NOT DISTINCT FROM p_attempt->>'transaction_id';
    ELSIF p_attempt ? 'send_started_at' THEN
        v_same := v_row.send_started_at IS NOT DISTINCT FROM (p_attempt->>'send_started_at')::timestamptz;
    ELSE
        RAISE EXCEPTION 'Envoi concerné non précisé pour le versement %', p_cashout_id;
    END IF;
    IF NOT v_same THEN
        RETURN jsonb_build_object('ok', false, 'code', 'STALE_ATTEMPT', 'status', v_row.status);
    END IF;
    IF v_row.status IN ('CONFIRME', 'ECHOUE') AND v_row.status <> p_outcome THEN
        -- Lot P1-bis (M-4) : issue contraire à celle déjà écrite : avis aux administrateurs, une fois par transaction
        PERFORM private.cashout_outcome_conflict(v_row.id, 'CONTRARY',
            COALESCE(NULLIF(v_in->>'transaction_id', ''), p_attempt->>'transaction_id', v_row.samirpay_transaction_id), p_outcome = 'CONFIRME');
        RETURN jsonb_build_object('ok', false, 'code', 'ALREADY_FINAL', 'status', v_row.status);
    END IF;
    IF v_row.status = 'A_ENVOYER' AND v_row.send_started_at IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_SENT', 'status', v_row.status);
    END IF;
    -- Lot P1-bis (B-1, décision de Fallou) : versement incertain dit « échoué » : un « échoué » peut redevenir « réussi ». Rien n'est
    -- rendu : la réponse est gardée sur la ligne, qui reste à reprendre, et un administrateur décide
    IF v_row.status = 'INCERTAIN' AND p_outcome = 'ECHOUE' THEN
        UPDATE public.cashouts
           SET provider_status = COALESCE(NULLIF(v_in->>'provider_status', ''), provider_status),
               last_error = COALESCE(NULLIF(v_in->>'last_error', ''), last_error)
         WHERE id = v_row.id AND provider_status IS DISTINCT FROM NULLIF(v_in->>'provider_status', '');
        IF FOUND THEN
            INSERT INTO public.audit_logs (user_role, action, object_type, object_id, metadata)
            VALUES ('SYSTEM', 'CASHOUT_TO_DECIDE', 'cashouts', v_row.id, jsonb_strip_nulls(jsonb_build_object(
                'status', v_row.status, 'samirpay_transaction_id', v_row.samirpay_transaction_id, 'provider_status', v_in->>'provider_status')));
        END IF;
        RETURN jsonb_build_object('ok', false, 'code', 'DECISION_REQUIRED', 'status', v_row.status);
    END IF;
    -- Lot P1-bis (I-2) : une seconde transaction, dite réussie, attend une décision : l'échec de cet envoi-ci ne rend rien.
    -- La ligne reste bloquée, sur l'identifiant de cette transaction ; celui de l'envoi en échec est gardé au journal
    IF v_row.status <> p_outcome AND p_outcome = 'ECHOUE' THEN
        SELECT ca.transaction_id INTO v_paid FROM public.cashout_alerts ca
         WHERE ca.cashout_id = v_row.id AND ca.kind = 'SECOND_TRANSACTION' AND ca.cleared_at IS NULL
         ORDER BY ca.created_at, ca.id LIMIT 1;
        IF v_paid IS NOT NULL THEN
            UPDATE public.cashouts
               SET status = 'A_ENVOYER', blocked_reason = 'SECONDE_TRANSACTION', send_started_at = NULL, sent_at = NULL,
                   samirpay_transaction_id = v_paid, samirpay_reference = NULL,
                   provider_status = COALESCE(NULLIF(v_in->>'provider_status', ''), provider_status),
                   last_error = COALESCE(NULLIF(v_in->>'last_error', ''), last_error),
                   updated_at = now()
             WHERE id = v_row.id;
            INSERT INTO public.audit_logs (user_role, action, object_type, object_id, metadata)
            VALUES ('SYSTEM', 'CASHOUT_HELD', 'cashouts', v_row.id, jsonb_strip_nulls(jsonb_build_object(
                'previous_status', v_row.status, 'samirpay_transaction_id', v_row.samirpay_transaction_id,
                'provider_status', v_in->>'provider_status', 'kept_transaction_id', v_paid)));
            RETURN jsonb_build_object('ok', true, 'status', 'A_ENVOYER', 'held', true, 'already', false);
        END IF;
    END IF;
    IF v_row.status <> p_outcome THEN
        UPDATE public.cashouts
           SET status = p_outcome,
               sent_at = CASE WHEN p_outcome = 'CONFIRME' THEN COALESCE(sent_at, now()) ELSE sent_at END,
               confirmed_at = CASE WHEN p_outcome = 'CONFIRME' THEN now() ELSE confirmed_at END,
               samirpay_transaction_id = COALESCE(NULLIF(v_in->>'transaction_id', ''), samirpay_transaction_id),
               samirpay_fees = COALESCE((v_in->>'fees')::numeric, samirpay_fees),
               samirpay_net_amount = COALESCE((v_in->>'net_amount')::numeric, samirpay_net_amount),
               samirpay_ref_operator = COALESCE(NULLIF(v_in->>'ref_operator', ''), samirpay_ref_operator),
               samirpay_reference = COALESCE(NULLIF(v_in->>'reference', ''), samirpay_reference),
               provider_status = COALESCE(NULLIF(v_in->>'provider_status', ''), provider_status),
               last_error = COALESCE(NULLIF(v_in->>'last_error', ''), last_error),
               updated_at = now()
         WHERE id = v_row.id;
    ELSIF p_outcome = 'CONFIRME' AND NULLIF(v_in->>'transaction_id', '') IS NOT NULL THEN
        -- Déjà versé (par exemple marqué à la main pendant l'envoi) : une transaction inconnue de la ligne est signalée
        PERFORM public.cashout_second_transaction(v_row.id, v_in);
    END IF;
    -- Une erreur ici annule aussi l'issue écrite ci-dessus : le versement reste dans son état d'avant et sera repris
    v_effects := public.cashout_finalize(v_row.id, p_outcome, p_detail);
    RETURN jsonb_build_object('ok', true, 'status', p_outcome, 'already', v_row.status = p_outcome, 'effects', v_effects);
END;
$$;

-- ----------------------------------------------------------------------------
-- 4. Reprise en échec, avis au bénéficiaire, liste des versements visés par un avis (M-2)
-- ----------------------------------------------------------------------------
-- Recopie de la dernière définition (20270316000001_lp1_versements.sql).
CREATE OR REPLACE FUNCTION public.cashouts_effects_resume(p_limit integer DEFAULT 50)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_line    record;
    v_reply   jsonb;
    v_resumed integer := 0;
    v_failed  integer := 0;
    v_error   text;
BEGIN
    FOR v_line IN
        SELECT ca.id, ca.status, ca.kind, ca.amount, ca.send_started_at, ca.samirpay_transaction_id, ca.samirpay_reference
          FROM public.cashouts ca
          LEFT JOIN public.refunds rf ON rf.id = ca.refund_id
          LEFT JOIN public.withdrawals wd ON wd.id = ca.withdrawal_id
         WHERE ca.simulated = public.ev_request_simulated()
           AND ((ca.status = 'A_ENVOYER' AND ca.send_started_at IS NOT NULL AND ca.provider_status = 'REFUS_A_APPLIQUER')
             OR (ca.status = 'CONFIRME' AND rf.status::text <> 'PROCESSED' AND COALESCE(rf.cashout_id, ca.id) = ca.id)
             OR (ca.status = 'ECHOUE' AND rf.status::text = 'PENDING' AND COALESCE(rf.cashout_id, ca.id) = ca.id)
             OR (ca.status IN ('CONFIRME', 'ECHOUE') AND wd.status::text IN ('PENDING', 'PROCESSING')))
         ORDER BY ca.updated_at, ca.id
         LIMIT GREATEST(COALESCE(p_limit, 50), 1)
           FOR UPDATE OF ca SKIP LOCKED
    LOOP
        BEGIN
            v_reply := public.cashout_settle(
                v_line.id,
                CASE WHEN v_line.status = 'CONFIRME' THEN 'CONFIRME' ELSE 'ECHOUE' END,
                CASE WHEN v_line.status = 'CONFIRME' THEN COALESCE(v_line.samirpay_transaction_id, v_line.samirpay_reference)
                     ELSE 'Refusé par l’opérateur Mobile Money' END,
                jsonb_build_object('send_started_at', v_line.send_started_at),
                CASE WHEN v_line.status = 'A_ENVOYER' THEN jsonb_build_object('provider_status', 'REJECTED') ELSE '{}'::jsonb END);
            IF v_reply->>'ok' IS DISTINCT FROM 'true' THEN
                RAISE EXCEPTION 'issue refusée (%)', v_reply->>'code';
            END IF;
            INSERT INTO public.audit_logs (user_role, action, object_type, object_id, metadata)
            VALUES ('SYSTEM', 'CASHOUT_EFFECTS_RESUMED', 'cashouts', v_line.id, jsonb_build_object(
                'previous_status', v_line.status, 'status', v_reply->>'status', 'kind', v_line.kind, 'amount', v_line.amount));
            v_resumed := v_resumed + 1;
        EXCEPTION WHEN OTHERS THEN
            v_error := SQLERRM;
            v_failed := v_failed + 1;
            RAISE WARNING 'cashouts_effects_resume : versement % non repris : %', v_line.id, v_error;
            BEGIN
                UPDATE public.cashouts
                   SET last_error = left('effets non appliqués : ' || v_error, 500),
                       updated_at = clock_timestamp()
                 WHERE id = v_line.id;
                -- Lot P1-bis (M-2) : avis propre à la reprise, une fois par envoi, même si un retard était déjà signalé ;
                -- jamais d'avis « retardé » au bénéficiaire, qui est peut-être déjà payé
                PERFORM public.notif_enqueue_admins(jsonb_build_object(
                    'type', 'ADMIN_CASHOUT_TO_RESUME',
                    'ref', (SELECT x.id::text || ':' || x.attempt_count::text FROM public.cashouts x WHERE x.id = v_line.id) || ':EFFETS',
                    'data', jsonb_build_object('cashout_id', v_line.id, 'amount', v_line.amount, 'kind', v_line.kind, 'cause', 'EFFECTS')));
            EXCEPTION WHEN OTHERS THEN
                RAISE WARNING 'cashouts_effects_resume : versement % non signalé : %', v_line.id, SQLERRM;
            END;
        END;
    END LOOP;
    RETURN jsonb_build_object('resumed', v_resumed, 'failed', v_failed);
END;
$$;

-- Recopie de la dernière définition (20270301000001_uxa_mots_messages.sql), ajouts seuls.
CREATE OR REPLACE FUNCTION public.notif_cashouts_notify()
RETURNS trigger
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_refund        boolean := NEW.kind IN ('REFUND', 'EVENT_CANCELLATION_REFUND', 'TICKET_REFUND');
    v_status_new    boolean := TG_OP = 'INSERT' OR NEW.status IS DISTINCT FROM OLD.status;
    v_blocked_new   boolean := NEW.status = 'A_ENVOYER' AND NEW.blocked_reason IS NOT NULL
                               AND (TG_OP = 'INSERT' OR OLD.blocked_reason IS NULL);
    -- Lot 9 bis (B1, B11) : retard de plus de 30 minutes posé par cashouts_flag_delayed
    v_delay_new     boolean := TG_OP = 'UPDATE' AND NEW.delay_flagged_at IS NOT NULL AND OLD.delay_flagged_at IS NULL;
    v_event         uuid;
    v_event_data    jsonb := '{}'::jsonb;
    v_partner_user  uuid;
    v_user          uuid;
    v_phone         text;
    v_account_kind  text;
    v_money         jsonb;
    v_day           text := to_char(timezone('Africa/Dakar', now()), 'YYYY-MM-DD');
    -- Lot 9 quater (C1) : frais de l'opérateur retenus sur le remboursement d'un doublon répété
    v_withheld      numeric;
    -- Lot 9 bis (B11) : un seul avis de retard par versement, mis en file en fin de fonction
    v_refund_delayed     boolean := false;
    v_withdrawal_delayed boolean := false;
    -- Lot 9 bis (R30, H1) : paiement remboursé, lu à la création d'un REFUND
    v_pay_amount    numeric;
    v_pay_operator  text;
    v_duplicate_of  text;
    -- Finition 4 : auteur d'un remboursement de billet ; retrait constaté non versé
    v_refund_as     text;
    v_refund_ctx    text;
    v_refund_by     text;
    v_refund_facial numeric;
    v_not_paid      boolean := NEW.provider_status IS NOT DISTINCT FROM 'NON_VERSE';
    -- Lot 10b : réservation de salle du paiement remboursé (avis « Remboursement versé » propre aux salles)
    v_hall_res      uuid;
    -- Lot 11b : réservation de table remboursée (avis de la table, lien vers la réservation)
    v_table_res     uuid;
    -- Lot 12a : commande d'établissement remboursée (avis de la commande)
    v_order_res     uuid;
    -- Lot P1-bis (M-2) : bénéficiaire payé, ou peut-être déjà payé
    v_maybe_paid    boolean;
BEGIN
    IF NOT (v_status_new OR v_blocked_new OR v_delay_new) THEN
        RETURN NEW;
    END IF;
    v_maybe_paid := NEW.status = 'CONFIRME' OR NEW.provider_status IS NOT DISTINCT FROM 'SUCCESS'
        OR EXISTS (SELECT 1 FROM public.cashout_alerts ca WHERE ca.cashout_id = NEW.id AND ca.kind = 'SECOND_TRANSACTION' AND ca.cleared_at IS NULL);
    -- Lot P1-bis (R-4) : ce blocage a déjà son avis aux administrateurs (ADMIN_CASHOUT_SECOND_TRANSACTION)
    IF NEW.blocked_reason = 'SECONDE_TRANSACTION' THEN
        v_blocked_new := false;
    END IF;

    -- Bénéficiaire : le compte s'il existe encore ; numéro du compte résolu à l'envoi, sinon le numéro
    -- du versement (9 chiffres) pour le SMS.
    IF NEW.beneficiary_user_id IS NOT NULL AND EXISTS (SELECT 1 FROM public.users u WHERE u.id = NEW.beneficiary_user_id) THEN
        v_user := NEW.beneficiary_user_id;
    END IF;
    IF (v_user IS NULL OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_user AND NULLIF(btrim(COALESCE(u.phone, '')), '') IS NOT NULL))
       AND NEW.phone_number ~ '^[0-9]{9}$' THEN
        v_phone := '+221' || NEW.phone_number;
    END IF;

    -- Événement d'un remboursement : celui du paiement, sinon celui du billet.
    IF v_refund THEN
        SELECT p.event_id INTO v_event FROM public.payments p WHERE p.id = NEW.payment_id;
        IF v_event IS NULL AND NEW.ticket_id IS NOT NULL THEN
            SELECT t.event_id INTO v_event FROM public.tickets t WHERE t.id = NEW.ticket_id;
        END IF;
        IF v_event IS NOT NULL THEN
            v_event_data := public.notif_pros_event_data(v_event);
            SELECT pa.user_id INTO v_partner_user
              FROM public.events e JOIN public.partners pa ON pa.id = e.partner_id
             WHERE e.id = v_event;
        END IF;
    ELSE
        SELECT w.account_kind INTO v_account_kind FROM public.withdrawals w WHERE w.id = NEW.withdrawal_id;
    END IF;

    v_money := jsonb_strip_nulls(jsonb_build_object(
        'cashout_id', NEW.id, 'amount', NEW.amount, 'operator', NEW.operator, 'account_kind', v_account_kind));
    IF v_refund THEN
        SELECT p.hall_reservation_id INTO v_hall_res FROM public.payments p
         WHERE p.id = NEW.payment_id AND p.payment_target::text = 'HALL_RESERVATION';
        SELECT p.table_reservation_id INTO v_table_res FROM public.payments p
         WHERE p.id = NEW.payment_id AND p.payment_target::text = 'TABLE_RESERVATION';
        -- Lot 12a : remboursement d'une commande d'établissement (pas une commande de billets)
        SELECT o.id INTO v_order_res FROM public.payments p JOIN public.orders o ON o.id = p.order_id
         WHERE p.id = NEW.payment_id AND p.payment_target::text = 'ORDER' AND o.venue_id IS NOT NULL;
    END IF;

    -- 1. Demande de remboursement d'un billet (création du cashout)
    -- Finition 4 (points 2 et 4) : qui a lancé le remboursement (journal TICKET_REFUND_REQUESTED de ticket_refund_request,
    -- même transaction) : le client (report de plus de 24 h), l'organisatrice, l'administration, ou l'annulation de
    -- l'événement. Lancé par quelqu'un d'autre que le client : SMS et push en plus (le client n'a rien demandé) ; lancé par
    -- le client : l'organisatrice reçoit un avis groupé toutes les 15 minutes, sans nom ni numéro du client.
    IF TG_OP = 'INSERT' AND NEW.kind = 'TICKET_REFUND' THEN
        SELECT a.metadata->>'as', a.metadata->>'context' INTO v_refund_as, v_refund_ctx
          FROM public.audit_logs a
         WHERE a.action = 'TICKET_REFUND_REQUESTED' AND a.object_type = 'tickets' AND a.object_id = NEW.ticket_id
         ORDER BY a.created_at DESC, a.id DESC
         LIMIT 1;
        v_refund_by := CASE WHEN v_refund_ctx = 'CANCELLATION' THEN 'CANCELLATION'
                            WHEN v_refund_as = 'ADMIN' THEN 'ADMIN'
                            WHEN v_refund_as = 'OWNER' THEN 'ORGANIZER'
                            ELSE 'CLIENT' END;
        IF v_user IS NOT NULL THEN
            PERFORM public.notif_enqueue(jsonb_build_object(
                'type', 'REFUND_REQUESTED',
                'key', 'REFUND_REQUESTED:' || NEW.id::text,
                'user_id', v_user,
                'event_id', v_event,
                'data', v_event_data || jsonb_strip_nulls(jsonb_build_object('cashout_id', NEW.id, 'amount', NEW.amount,
                                                                             'operator', NEW.operator, 'by', v_refund_by)),
                'channels', CASE v_refund_by
                                WHEN 'CANCELLATION' THEN jsonb_build_array('IN_APP', 'EMAIL')
                                WHEN 'CLIENT' THEN jsonb_build_array('IN_APP', 'EMAIL', 'PUSH')
                                ELSE jsonb_build_array('IN_APP', 'SMS', 'EMAIL', 'PUSH') END
            ));
        END IF;
        IF v_refund_by = 'CLIENT' AND v_partner_user IS NOT NULL AND v_event IS NOT NULL THEN
            SELECT COALESCE(NULLIF(r.facial_part, 0), NEW.amount) INTO v_refund_facial FROM public.refunds r WHERE r.id = NEW.refund_id;
            PERFORM public.notif_enqueue_grouped(jsonb_build_object(
                'type', 'PARTNER_REFUND_REQUESTS', 'scope', v_event::text || ':' || v_partner_user::text, 'window_minutes', 15,
                'user_id', v_partner_user, 'event_id', v_event, 'data', v_event_data,
                'add', jsonb_build_object('ticket_count', 1, 'amount', COALESCE(v_refund_facial, NEW.amount))));
        END IF;
    END IF;

    -- 1 bis. Lot 9 bis (R30, H1, B11) : paiement encaissé sans billet possible, ou en double du même panier
    --        (payments.metadata.duplicate_of), remboursé : le client est prévenu à la création, avant tout versement.
    -- Lot 10a : le remboursement d'une réservation de salle est annoncé par l'avis de la salle (annulation, délai
    -- dépassé, paiement arrivé trop tard), pas par le texte des billets
    -- Lot 11a : de même pour le remboursement d'une réservation de table
    IF TG_OP = 'INSERT' AND NEW.kind = 'REFUND' AND (v_user IS NOT NULL OR v_phone IS NOT NULL)
       -- Lot 12a : de même pour le remboursement d'une commande (avis de la commande)
       AND v_order_res IS NULL
       AND NOT EXISTS (SELECT 1 FROM public.payments hp WHERE hp.id = NEW.payment_id
                          AND hp.payment_target::text IN ('HALL_RESERVATION', 'TABLE_RESERVATION')) THEN
        SELECT p.amount, p.operator::text, NULLIF(p.metadata->>'duplicate_of', ''),
               NULLIF(p.metadata->>'duplicate_fee_withheld', '')::numeric
          INTO v_pay_amount, v_pay_operator, v_duplicate_of, v_withheld
          FROM public.payments p WHERE p.id = NEW.payment_id;
        PERFORM public.notif_enqueue(jsonb_strip_nulls(jsonb_build_object(
            'type', 'PAYMENT_REFUND_STARTED',
            'key', 'PAYMENT_REFUND_STARTED:' || NEW.id::text,
            'user_id', v_user,
            'phone', v_phone,
            'event_id', v_event,
            'data', v_event_data || jsonb_strip_nulls(jsonb_build_object(
                'cashout_id', NEW.id, 'payment_id', NEW.payment_id, 'amount', COALESCE(v_pay_amount, NEW.amount),
                'operator', COALESCE(NEW.operator::text, v_pay_operator), 'duplicate_of', v_duplicate_of,
                'withheld', CASE WHEN COALESCE(v_withheld, 0) > 0 THEN v_withheld END,
                'refund_amount', CASE WHEN COALESCE(v_withheld, 0) > 0 THEN NEW.amount END))
        )));
    END IF;

    -- 2. Remboursement bloqué (motif posé alors qu'il attend l'envoi)
    IF v_refund AND v_blocked_new THEN
        PERFORM public.notif_enqueue_admins(jsonb_build_object(
            'type', 'ADMIN_REFUND_TO_RETRY',
            'ref', NEW.id::text || ':' || NEW.attempt_count::text || ':BLOQUE',
            'event_id', v_event,
            'data', jsonb_build_object('cashout_id', NEW.id, 'amount', NEW.amount, 'cashout_status', 'BLOQUE',
                                       'blocked_reason', NEW.blocked_reason, 'kind', NEW.kind)
        ));
        INSERT INTO public.admin_signals (kind, ref_id) VALUES ('REFUND_TO_RETRY', NEW.id) ON CONFLICT DO NOTHING;
        IF NEW.kind = 'EVENT_CANCELLATION_REFUND' AND v_partner_user IS NOT NULL THEN
            PERFORM public.notif_enqueue(jsonb_build_object(
                'type', 'CANCEL_REFUNDS_BLOCKED',
                'key', 'CANCEL_REFUNDS_BLOCKED:' || v_event::text || ':' || v_day,
                'user_id', v_partner_user,
                'event_id', v_event,
                'data', v_event_data
            ));
        END IF;
        -- Lot 9 bis (B11) : le bénéficiaire est prévenu du retard, sauf pour une opération simulée (jamais versée)
        IF NEW.blocked_reason <> 'SIMULATED' THEN
            v_refund_delayed := true;
        END IF;
    END IF;

    -- 2 bis. Lot 9 bis (R10, B5) : retrait bloqué (solde, limites du compte, nom manquant)
    IF NOT v_refund AND v_blocked_new AND NEW.blocked_reason <> 'SIMULATED' THEN
        PERFORM public.notif_enqueue_admins(jsonb_build_object(
            'type', 'ADMIN_CASHOUT_TO_RESUME',
            'ref', NEW.id::text || ':' || NEW.attempt_count::text || ':BLOQUE',
            'data', jsonb_build_object('cashout_id', NEW.id, 'amount', NEW.amount, 'kind', NEW.kind,
                                       'cause', 'BLOCKED', 'blocked_reason', NEW.blocked_reason)
        ));
        INSERT INTO public.admin_signals (kind, ref_id) VALUES ('REFUND_TO_RETRY', NEW.id) ON CONFLICT DO NOTHING;
        v_withdrawal_delayed := true;
    END IF;

    -- 2 ter. Lot 9 bis (R1, B1) : versement en retard de plus de 30 minutes, tous types
    IF v_delay_new THEN
        PERFORM public.notif_enqueue_admins(jsonb_build_object(
            'type', 'ADMIN_CASHOUT_TO_RESUME',
            'ref', NEW.id::text || ':' || NEW.attempt_count::text || ':RETARD',
            'event_id', v_event,
            'data', jsonb_build_object('cashout_id', NEW.id, 'amount', NEW.amount, 'kind', NEW.kind, 'cause', 'DELAYED')
        ));
        IF v_refund THEN
            v_refund_delayed := true;
        ELSE
            v_withdrawal_delayed := true;
        END IF;
    END IF;

    -- 3. Statut final ou incertain (mise à jour seulement)
    IF v_status_new AND TG_OP = 'UPDATE' THEN
        IF NEW.status = 'CONFIRME' THEN
            IF v_refund THEN
                IF v_user IS NOT NULL OR v_phone IS NOT NULL THEN
                    -- Lot 10b : remboursement d'une réservation de salle, avis de la salle ; sinon, avis inchangé
                    IF v_hall_res IS NOT NULL THEN
                        PERFORM public.notif_enqueue(jsonb_strip_nulls(jsonb_build_object(
                            'type', 'HALL_REFUND_PAID',
                            'key', 'HALL_REFUND_PAID:' || NEW.id::text,
                            'user_id', v_user,
                            'phone', v_phone,
                            'data', COALESCE(public.hall_notif_data(v_hall_res), '{}'::jsonb) || v_money
                        )));
                    -- Lot 11b : remboursement d'une réservation de table, avis de la table
                    ELSIF v_table_res IS NOT NULL THEN
                        PERFORM public.notif_enqueue(jsonb_strip_nulls(jsonb_build_object(
                            'type', 'TABLE_REFUND_PAID',
                            'key', 'TABLE_REFUND_PAID:' || NEW.id::text,
                            'user_id', v_user,
                            'phone', v_phone,
                            'data', COALESCE(public.table_notif_data(v_table_res), '{}'::jsonb) || v_money
                        )));
                    -- Lot 12a : remboursement d'une commande versé, avis de la commande (étape « remboursée »)
                    ELSIF v_order_res IS NOT NULL THEN
                        PERFORM public.notif_enqueue(jsonb_strip_nulls(jsonb_build_object(
                            'type', 'ORDER_REFUND_PAID',
                            'key', 'ORDER_REFUND_PAID:' || NEW.id::text,
                            'user_id', v_user,
                            'phone', v_phone,
                            'data', COALESCE(public.order_notif_data(v_order_res), '{}'::jsonb) || jsonb_build_object('recipient_role', 'CLIENT') || v_money
                        )));
                    ELSE
                    PERFORM public.notif_enqueue(jsonb_strip_nulls(jsonb_build_object(
                        'type', 'REFUND_PAID',
                        'key', 'REFUND_PAID:' || NEW.id::text,
                        'user_id', v_user,
                        'phone', v_phone,
                        'event_id', v_event,
                        'data', v_event_data || v_money
                    )));
                    END IF;
                END IF;
                IF NEW.kind = 'EVENT_CANCELLATION_REFUND' AND v_event IS NOT NULL AND v_partner_user IS NOT NULL THEN
                    -- Verrou par événement : deux confirmations concurrentes se voient (lecture après le verrou).
                    PERFORM pg_advisory_xact_lock(hashtextextended('notif-cancel-refunds:' || v_event::text, 0));
                    IF NOT EXISTS (
                        SELECT 1 FROM public.cashouts c JOIN public.payments p ON p.id = c.payment_id
                         WHERE p.event_id = v_event AND c.kind = 'EVENT_CANCELLATION_REFUND'
                           AND c.id <> NEW.id AND c.status <> 'CONFIRME'
                    ) THEN
                        PERFORM public.notif_enqueue(jsonb_build_object(
                            'type', 'CANCEL_REFUNDS_DONE',
                            'key', 'CANCEL_REFUNDS_DONE:' || v_event::text,
                            'user_id', v_partner_user,
                            'event_id', v_event,
                            'data', v_event_data
                        ));
                    END IF;
                END IF;
            ELSIF v_user IS NOT NULL OR v_phone IS NOT NULL THEN
                PERFORM public.notif_enqueue(jsonb_strip_nulls(jsonb_build_object(
                    'type', 'WITHDRAWAL_PAID',
                    'key', 'WITHDRAWAL_PAID:' || NEW.id::text,
                    'user_id', v_user,
                    'phone', v_phone,
                    'data', v_money
                )));
            END IF;

        ELSIF NEW.status = 'ECHOUE' THEN
            IF v_refund THEN
                PERFORM public.notif_enqueue_admins(jsonb_build_object(
                    'type', 'ADMIN_REFUND_TO_RETRY',
                    'ref', NEW.id::text || ':' || NEW.attempt_count::text || ':ECHOUE',
                    'event_id', v_event,
                    'data', jsonb_build_object('cashout_id', NEW.id, 'amount', NEW.amount, 'cashout_status', 'ECHOUE', 'kind', NEW.kind)
                ));
                INSERT INTO public.admin_signals (kind, ref_id) VALUES ('REFUND_TO_RETRY', NEW.id) ON CONFLICT DO NOTHING;
                IF NEW.kind = 'EVENT_CANCELLATION_REFUND' AND v_partner_user IS NOT NULL THEN
                    PERFORM public.notif_enqueue(jsonb_build_object(
                        'type', 'CANCEL_REFUNDS_BLOCKED',
                        'key', 'CANCEL_REFUNDS_BLOCKED:' || v_event::text || ':' || v_day,
                        'user_id', v_partner_user,
                        'event_id', v_event,
                        'data', v_event_data
                    ));
                END IF;
                v_refund_delayed := true;
            ELSE
                -- Finition 4 (point 5) : « constaté non versé » (provider_status NON_VERSE) n'est pas un refus de l'opérateur
                IF v_user IS NOT NULL OR v_phone IS NOT NULL THEN
                    PERFORM public.notif_enqueue(jsonb_strip_nulls(jsonb_build_object(
                        'type', 'WITHDRAWAL_REJECTED',
                        'key', 'WITHDRAWAL_REJECTED:' || NEW.id::text,
                        'user_id', v_user,
                        'phone', v_phone,
                        'data', v_money || jsonb_build_object('not_paid', v_not_paid, 'blocked_reason', NEW.blocked_reason)
                    )));
                END IF;
                PERFORM public.notif_enqueue_admins(jsonb_build_object(
                    'type', 'ADMIN_WITHDRAWAL_REJECTED',
                    'ref', NEW.id::text,
                    'data', jsonb_build_object('cashout_id', NEW.id, 'amount', NEW.amount, 'not_paid', v_not_paid)
                ));
            END IF;

        ELSIF NEW.status = 'INCERTAIN' THEN
            IF NOT v_refund AND (v_user IS NOT NULL OR v_phone IS NOT NULL) THEN
                PERFORM public.notif_enqueue(jsonb_strip_nulls(jsonb_build_object(
                    'type', 'WITHDRAWAL_UNCERTAIN',
                    'key', 'WITHDRAWAL_UNCERTAIN:' || NEW.id::text || ':' || NEW.attempt_count::text,
                    'user_id', v_user,
                    'phone', v_phone,
                    'data', v_money
                )));
            END IF;
            PERFORM public.notif_enqueue_admins(jsonb_build_object(
                'type', 'ADMIN_CASHOUT_UNCERTAIN',
                'ref', NEW.id::text || ':' || NEW.attempt_count::text,
                'event_id', v_event,
                'data', jsonb_build_object('cashout_id', NEW.id, 'amount', NEW.amount, 'kind', NEW.kind)
            ));
            INSERT INTO public.admin_signals (kind, ref_id) VALUES ('CASHOUT_UNCERTAIN', NEW.id) ON CONFLICT DO NOTHING;
            IF v_refund THEN
                v_refund_delayed := true;
            END IF;
        END IF;
    END IF;

    -- Lot P1-bis (M-2) : jamais « retardé » à une personne payée, ou peut-être déjà payée
    IF v_maybe_paid THEN
        v_refund_delayed := false;
        v_withdrawal_delayed := false;
    END IF;

    -- 4. Lot 9 bis (B11, N1, N2) : avis de retard au bénéficiaire, un seul par versement (clé par versement)
    IF v_refund_delayed AND (v_user IS NOT NULL OR v_phone IS NOT NULL) THEN
        PERFORM public.notif_enqueue(jsonb_strip_nulls(jsonb_build_object(
            'type', 'REFUND_DELAYED',
            'key', 'REFUND_DELAYED:' || NEW.id::text,
            'user_id', v_user,
            'phone', v_phone,
            'event_id', v_event,
            'data', v_event_data || v_money
        )));
    END IF;
    IF v_withdrawal_delayed AND (v_user IS NOT NULL OR v_phone IS NOT NULL) THEN
        PERFORM public.notif_enqueue(jsonb_strip_nulls(jsonb_build_object(
            'type', 'WITHDRAWAL_DELAYED',
            'key', 'WITHDRAWAL_DELAYED:' || NEW.id::text,
            'user_id', v_user,
            'phone', v_phone,
            'data', v_money
        )));
    END IF;

    RETURN NEW;
END;
$$;

-- Versements où mènent les avis, en plus de cashouts_to_resume (qui sert aussi au suivi du partenaire et ne change pas).
-- reason, du plus grave au moins grave : SECOND_TRANSACTION, OUTCOME_CONFLICT (alertes ouvertes, CONTRARY avant NO_ANSWER), REFUSAL_TO_APPLY (refus connu,
-- pas encore écrit), EFFECTS_MISSING (issue écrite, effets absents). Mêmes conditions que cashouts_effects_resume.
CREATE OR REPLACE FUNCTION public.cashouts_to_check()
RETURNS TABLE (id uuid, kind text, status text, reason text, cause text, since timestamptz, simulated boolean)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT DISTINCT ON (x.id) x.id, x.kind, x.status, x.reason, x.cause, x.since, x.simulated
      FROM (
        SELECT c.id, c.kind, c.status, a.kind AS reason, a.cause, a.created_at AS since, c.simulated,
               CASE WHEN a.kind = 'SECOND_TRANSACTION' THEN 1 WHEN a.cause = 'CONTRARY' THEN 2 ELSE 3 END AS rank
          FROM public.cashout_alerts a JOIN public.cashouts c ON c.id = a.cashout_id
         WHERE a.cleared_at IS NULL
        UNION ALL
        SELECT ca.id, ca.kind, ca.status, CASE WHEN ca.status = 'A_ENVOYER' THEN 'REFUSAL_TO_APPLY' ELSE 'EFFECTS_MISSING' END, NULL,
               COALESCE(ca.send_started_at, ca.created_at), ca.simulated, 4
          FROM public.cashouts ca
          LEFT JOIN public.refunds rf ON rf.id = ca.refund_id
          LEFT JOIN public.withdrawals wd ON wd.id = ca.withdrawal_id
         WHERE (ca.status = 'A_ENVOYER' AND ca.send_started_at IS NOT NULL AND ca.provider_status = 'REFUS_A_APPLIQUER')
            OR (ca.status = 'CONFIRME' AND rf.status::text <> 'PROCESSED' AND COALESCE(rf.cashout_id, ca.id) = ca.id)
            OR (ca.status = 'ECHOUE' AND rf.status::text = 'PENDING' AND COALESCE(rf.cashout_id, ca.id) = ca.id)
            OR (ca.status IN ('CONFIRME', 'ECHOUE') AND wd.status::text IN ('PENDING', 'PROCESSING'))
      ) x
     ORDER BY x.id, x.rank, x.since
$$;
COMMENT ON FUNCTION public.cashouts_to_check() IS
    'Lot P1-bis (M-2) : versements visés par un avis aux administrateurs, une ligne chacun : seconde transaction, issue contraire, refus à appliquer, effets absents. Service_role seul.';
REVOKE ALL ON FUNCTION public.cashouts_to_check() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cashouts_to_check() TO service_role;

-- « Marquer vérifié » : une personne a regardé l'alerte chez SamirPay ; la ligne sort de la liste. Aucun argent ne bouge.
-- Versement marqué versé (I-1) : seulement si SamirPay dit « réussi », à l'instant, pour une transaction de ce versement ; sinon la
-- ligne reste, et cashout_admin_repay le remet à payer. p = { cashout_id, actor_id, session_id, note, seen_attempt, transaction_id,
-- provider_status } : transaction et statut relus par le serveur. Retrait : super-administrateur et mot de passe récent, comme les autres décisions.
-- Un versement bloqué par une seconde transaction se décide d'abord (« Renvoyer » ou « Marquer versé »).
CREATE OR REPLACE FUNCTION public.cashout_alert_clear(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_id      uuid := public.try_uuid(p->>'cashout_id');
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_note    text := btrim(COALESCE(p->>'note', ''));
    v_super   boolean;
    v_alerts  jsonb;
    v_trans   text := NULLIF(btrim(COALESCE(p->>'transaction_id', '')), '');
    v_state   text := upper(NULLIF(btrim(COALESCE(p->>'provider_status', '')), ''));
    c         record;
BEGIN
    IF char_length(v_note) < 10 OR char_length(v_note) > 500 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez ce que vous avez vérifié (de 10 à 500 caractères).');
    END IF;
    IF v_actor IS NULL OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_actor AND u.status::text = 'ACTIF')
       OR NOT COALESCE(public.admin_can(v_actor, 'refunds.manage'), FALSE) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'FORBIDDEN', 'message', 'Action non autorisée.');
    END IF;
    v_super := EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = v_actor AND r.role::text = 'SUPERADMIN');
    SELECT id, kind, status, blocked_reason, amount, attempt_count, send_started_at INTO c FROM public.cashouts WHERE cashouts.id = v_id FOR UPDATE;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'CASHOUT_NOT_FOUND', 'message', 'Versement introuvable.');
    END IF;
    IF c.kind = 'WITHDRAWAL' AND NOT v_super THEN
        RETURN jsonb_build_object('ok', false, 'code', 'SUPERADMIN_ONLY', 'message', 'Seul un super-administrateur décide d’un retrait.');
    END IF;
    IF c.kind = 'WITHDRAWAL' AND NOT private.admin_password_fresh(v_actor, public.try_uuid(p->>'session_id')) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PASSWORD_CONFIRMATION_REQUIRED', 'message', 'Par sécurité, saisissez votre mot de passe pour continuer.');
    END IF;
    IF c.status = 'A_ENVOYER' AND c.blocked_reason = 'SECONDE_TRANSACTION' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'DECISION_REQUIRED',
            'message', 'Ce versement est bloqué : décidez d’abord de le renvoyer ou de le marquer versé.');
    END IF;
    SELECT jsonb_agg(jsonb_strip_nulls(jsonb_build_object('kind', a.kind, 'cause', a.cause, 'transaction_id', a.transaction_id)) ORDER BY a.created_at) INTO v_alerts
      FROM public.cashout_alerts a WHERE a.cashout_id = c.id AND a.cleared_at IS NULL;
    IF v_alerts IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOTHING_TO_CLEAR', 'message', 'Ce versement n’a plus rien à vérifier : relisez la liste.');
    END IF;
    -- I-2 : alerte fermée pendant l'envoi suivant, et l'échec de celui-ci rendrait l'argent d'une transaction peut-être payée
    IF (c.status IN ('ENVOYE', 'INCERTAIN') OR (c.status = 'A_ENVOYER' AND c.send_started_at IS NOT NULL))
       AND v_alerts @> '[{"kind": "SECOND_TRANSACTION"}]'::jsonb THEN
        RETURN jsonb_build_object('ok', false, 'code', 'SEND_NOT_SETTLED',
            'message', 'Un autre envoi de ce versement n’a pas encore son issue : attendez-la, ou décidez de cet envoi, avant de marquer vérifié.');
    END IF;
    IF c.status = 'CONFIRME' THEN
        IF (p->>'seen_attempt') IS DISTINCT FROM c.attempt_count::text THEN
            RETURN jsonb_build_object('ok', false, 'code', 'STALE_ATTEMPT',
                'message', 'Ce versement vient de changer : relisez la liste avant de recommencer.');
        END IF;
        IF v_trans IS NULL THEN
            RETURN jsonb_build_object('ok', false, 'code', 'TRANSACTION_REQUIRED',
                'message', 'Aucune transaction SamirPay n’est connue pour ce versement : indiquez l’identifiant de celle qui l’a payé.');
        END IF;
        IF NOT EXISTS (SELECT 1 FROM public.cashouts_known_transactions(ARRAY[c.id]) k WHERE lower(k.transaction_id) = lower(v_trans)) THEN
            IF public.try_uuid(v_trans) IS NULL THEN
                RETURN jsonb_build_object('ok', false, 'code', 'TRANSACTION_REQUIRED', 'message', 'Indiquez l’identifiant complet de la transaction SamirPay.');
            END IF;
        END IF;
        -- R-1 : toute transaction qui sert de preuve, connue ou non ; une seule décision à la fois pour la même transaction
        PERFORM pg_advisory_xact_lock(hashtextextended('cashout_transaction:' || lower(v_trans), 0));
        IF private.cashout_transaction_taken(c.id, v_trans) THEN
            RETURN jsonb_build_object('ok', false, 'code', 'TRANSACTION_TAKEN',
                'message', 'Cette transaction est celle d’un autre versement ou d’un paiement : elle ne prouve rien pour celui-ci.');
        END IF;
        IF v_state = 'PENDING' THEN
            RETURN jsonb_build_object('ok', false, 'code', 'PROVIDER_PENDING',
                'message', 'SamirPay indique que ce versement est encore en cours : attendez son issue.');
        END IF;
        IF v_state IS DISTINCT FROM 'SUCCESS' THEN
            RETURN jsonb_build_object('ok', false, 'code', 'NOT_PAID',
                'message', 'SamirPay ne dit pas que ce versement a réussi : la ligne reste à traiter. Un super-administrateur peut le remettre à payer.');
        END IF;
    END IF;
    PERFORM private.cashout_alerts_close(c.id, v_actor, v_note);
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
    VALUES (v_actor, CASE WHEN v_super THEN 'SUPERADMIN' ELSE 'ADMIN' END, 'CASHOUT_ALERT_CLEARED', 'cashouts', c.id,
            jsonb_strip_nulls(jsonb_build_object('reason', v_note, 'status', c.status, 'kind', c.kind, 'amount', c.amount, 'alerts', v_alerts,
                'transaction_id', v_trans, 'provider_status', v_state)));
    RETURN jsonb_build_object('ok', true, 'status', c.status);
END;
$$;
COMMENT ON FUNCTION public.cashout_alert_clear(jsonb) IS
    'Lot P1-bis (M-2, I-1) : un administrateur dit avoir vérifié l''alerte d''un versement ; refusé pour un versement marqué versé que SamirPay ne dit pas réussi. Note et journal d''audit. Aucun argent ne bouge. Service_role seul.';
REVOKE ALL ON FUNCTION public.cashout_alert_clear(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cashout_alert_clear(jsonb) TO service_role;

-- ----------------------------------------------------------------------------
-- 5. Décisions d'administrateur (double « Renvoyer », R-4, R-1)
-- ----------------------------------------------------------------------------
-- Recopie de la dernière définition (20270310000003_ldroa_argent.sql), ajouts seuls. p reçoit seen_transaction_id et seen_attempt : l'envoi que le
-- serveur vient de relire. Sans eux, la décision est refusée. « Renvoyer » : seen_transactions (toutes les transactions relues) et
-- paid_transaction_id (une autre transaction de ce versement que SamirPay dit réussie) ; provider_status vaut PENDING si l'une est en cours.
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
    v_paid      text := NULLIF(btrim(COALESCE(p->>'paid_transaction_id', '')), '');   -- Lot P1-bis (B-1)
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
    -- Lot P1-bis (B-1) : retrait refusé, montant déjà rendu au solde, et SamirPay dit maintenant qu'il a été payé : rien ne part, avis
    IF v_action = 'RESEND' AND c.kind = 'WITHDRAWAL' AND c.status = 'ECHOUE'
       AND COALESCE(v_paid, CASE WHEN v_provider = 'SUCCESS' THEN c.samirpay_transaction_id END) IS NOT NULL THEN
        PERFORM private.cashout_outcome_conflict(c.id, 'CONTRARY', COALESCE(v_paid, c.samirpay_transaction_id), true);
        RETURN jsonb_build_object('ok', false, 'code', 'ALREADY_PAID_BACK',
            'message', 'SamirPay indique maintenant que ce retrait a été versé, alors que son montant a déjà été rendu au solde. Rien n’est renvoyé : régularisez avec le partenaire.');
    END IF;
    IF c.status = 'CONFIRME' OR (c.kind = 'WITHDRAWAL' AND c.status = 'ECHOUE') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ALREADY_FINAL',
            'message', 'Ce versement est déjà clos : aucune décision n’est possible.');
    END IF;
    -- Lot P1-bis (double « Renvoyer ») : l'envoi que le serveur vient de relire doit être encore celui de la ligne, sous verrou
    IF (p->>'seen_attempt') IS DISTINCT FROM c.attempt_count::text
       OR NULLIF(p->>'seen_transaction_id', '') IS DISTINCT FROM c.samirpay_transaction_id THEN
        RETURN jsonb_build_object('ok', false, 'code', 'STALE_ATTEMPT',
            'message', 'Ce versement vient de changer : quelqu’un l’a renvoyé ou traité pendant votre décision. Relisez la liste avant de recommencer.');
    END IF;
    -- Lot P1-bis (R-4) : seule cette décision lève le blocage « seconde transaction » (trg_cashouts_second_transaction_guard)
    PERFORM set_config('event_village.cashout_decision', c.id::text, true);

    IF v_action = 'RESEND' THEN
        -- Lot P1-bis (B-1) : une transaction de ce versement que le serveur n'a pas relue (reçue pendant la décision) : tout est à relire
        IF EXISTS (SELECT 1 FROM public.cashouts_known_transactions(ARRAY[c.id]) k
                    WHERE lower(k.transaction_id) IS DISTINCT FROM lower(c.samirpay_transaction_id)
                      AND NOT EXISTS (SELECT 1 FROM jsonb_array_elements_text(COALESCE(p->'seen_transactions', '[]'::jsonb)) s(value)
                                       WHERE lower(s.value) = lower(k.transaction_id))) THEN
            RETURN jsonb_build_object('ok', false, 'code', 'STALE_ATTEMPT',
                'message', 'Une autre transaction est connue pour ce versement : relisez la liste avant de recommencer.');
        END IF;
        -- Lot P1-bis (B-1, I-2) : versement échoué ou bloqué dont une transaction est connue, ou autre transaction dite réussie : même
        -- règle que pour un incertain. Réussie : confirmé sans renvoi ; en cours : attendre ; un envoi en vol se décide plus bas
        IF (v_paid IS NOT NULL OR v_provider = 'PENDING' OR (c.samirpay_transaction_id IS NOT NULL AND c.status NOT IN ('INCERTAIN', 'ENVOYE')))
           AND NOT (c.status = 'A_ENVOYER' AND c.send_started_at IS NOT NULL) THEN
            IF v_provider = 'PENDING' THEN
                RETURN jsonb_build_object('ok', false, 'code', 'PROVIDER_PENDING',
                    'message', 'SamirPay indique que ce versement est encore en cours : attendez son issue.');
            END IF;
            IF v_paid IS NULL AND v_provider = 'SUCCESS' THEN
                v_paid := c.samirpay_transaction_id;
            END IF;
            IF v_paid IS NOT NULL THEN
                IF NOT EXISTS (SELECT 1 FROM public.cashouts_known_transactions(ARRAY[c.id]) k WHERE lower(k.transaction_id) = lower(v_paid)) THEN
                    RAISE EXCEPTION 'Transaction % inconnue du versement %', v_paid, c.id;
                END IF;
                UPDATE public.cashouts
                   SET status = 'CONFIRME', confirmed_at = now(), sent_at = COALESCE(sent_at, now()), provider_status = 'SUCCESS', last_error = NULL,
                       blocked_reason = NULL, samirpay_transaction_id = v_paid,
                       samirpay_reference = CASE WHEN lower(v_paid) = lower(c.samirpay_transaction_id) THEN samirpay_reference END, updated_at = now()
                 WHERE cashouts.id = c.id;
                PERFORM public.cashout_finalize(c.id, 'CONFIRME', v_paid);
                INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
                VALUES (v_actor, v_role, 'CASHOUT_RESENT', 'cashouts', c.id, jsonb_strip_nulls(jsonb_build_object(
                    'reason', v_reason, 'previous_status', c.status, 'blocked_reason', c.blocked_reason,
                    'samirpay_transaction_id', c.samirpay_transaction_id, 'paid_transaction_id', v_paid,
                    'provider_status', 'SUCCESS', 'outcome', 'CONFIRME_PAR_SAMIRPAY', 'kind', c.kind, 'amount', c.amount)));
                -- Les seules alertes de cette transaction : une autre encore ouverte reste à vérifier
                PERFORM private.cashout_alerts_close(c.id, v_actor, v_reason, v_paid);
                PERFORM private.withdrawal_decision_notice(c.id, 'CONFIRME_PAR_SAMIRPAY', v_reason, v_actor);
                RETURN jsonb_build_object('ok', true, 'status', 'CONFIRME', 'confirmed_by_provider', true);
            END IF;
            IF v_provider IS NULL OR v_provider NOT IN ('FAILED', 'CANCELLED', 'NOT_FOUND') THEN
                RETURN jsonb_build_object('ok', false, 'code', 'NOT_RESENDABLE',
                    'message', 'Ce versement ne peut pas être renvoyé : rien ne prouve qu’il n’est pas parti. Vérifiez auprès du support SamirPay, puis marquez-le versé s’il l’est.');
            END IF;
        END IF;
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
        IF c.blocked_reason = 'SECONDE_TRANSACTION' THEN
            PERFORM private.cashout_alerts_close(c.id, v_actor, v_reason);
        END IF;
        PERFORM private.withdrawal_decision_notice(c.id, 'RENVOYE', v_reason, v_actor);
        RETURN jsonb_build_object('ok', true, 'status', 'A_ENVOYER');
    END IF;

    -- Lot P1-bis (R-1) : l'identifiant d'un autre versement ou d'un paiement ne prouve pas celui-ci ; deux décisions en même temps
    -- avec le même identifiant : la seconde attend, puis est refusée
    IF public.try_uuid(v_ref) IS NOT NULL THEN
        PERFORM pg_advisory_xact_lock(hashtextextended('cashout_transaction:' || lower(v_ref), 0));
        IF private.cashout_transaction_taken(c.id, v_ref) THEN
            RETURN jsonb_build_object('ok', false, 'code', 'TRANSACTION_TAKEN',
                'message', 'Cet identifiant est celui d’un autre versement ou d’un paiement. Rien n’est changé : recopiez celui de ce versement dans le tableau de bord SamirPay.');
        END IF;
    END IF;
    -- MARK_PAID : versé hors de l'envoi automatique, sur la foi de la référence SamirPay
    IF c.status IN ('INCERTAIN', 'ENVOYE') AND v_provider IN ('FAILED', 'CANCELLED') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PROVIDER_SAYS_FAILED',
            'message', 'SamirPay indique que ce versement a échoué : renvoyez-le plutôt.');
    END IF;
    -- Lot P1-bis (I-2) : même refus pour une ligne bloquée sur une transaction connue
    IF c.status = 'A_ENVOYER' AND c.samirpay_transaction_id IS NOT NULL AND v_provider IN ('FAILED', 'CANCELLED') THEN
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
    IF c.blocked_reason = 'SECONDE_TRANSACTION' THEN
        PERFORM private.cashout_alerts_close(c.id, v_actor, v_reason);
    END IF;
    PERFORM private.withdrawal_decision_notice(c.id, 'MARQUE_VERSE', v_reason, v_actor);
    RETURN jsonb_build_object('ok', true, 'status', 'CONFIRME');
END;
$$;

-- Recopie de la dernière définition (20270310000003_ldroa_argent.sql), ajout seul.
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
    -- Lot P1-bis (R-1) : une transaction reçue pour ce versement et gardée dans ses alertes compte aussi
    IF EXISTS (SELECT 1 FROM public.cashout_alerts ca WHERE ca.cashout_id = c.id AND ca.transaction_id IS NOT NULL) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PROVIDER_ID_KNOWN',
            'message', 'SamirPay a déjà annoncé une transaction réussie pour ce versement : il n’est pas « non versé ». Vérifiez-la, puis marquez-le versé.');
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

-- ----------------------------------------------------------------------------
-- 7. « Remettre à payer » : versement marqué versé à tort (I-1)
-- ----------------------------------------------------------------------------
-- SamirPay ne dit réussie aucune transaction de ce versement, et le support le confirme : le versement redevient à envoyer. Inverse
-- de cashout_finalize('CONFIRME') : remboursement de nouveau en attente, montant remboursé du paiement diminué, billets de
-- nouveau « remboursement en cours », retrait de nouveau en cours. Le grand livre ne bouge pas : la vente a été reprise (ou le retrait
-- débité) à la demande, pas au versement. Des frais SamirPay déjà imputés restent : cashout_fee_apply ne les impute qu'une fois.
-- p = { cashout_id, actor_id, session_id, reason, reference (échange avec le support), seen_attempt, seen_transaction_id,
-- seen_transactions, provider_status } : statut relu par le serveur, le plus favorable de toutes les transactions connues.
CREATE OR REPLACE FUNCTION public.cashout_admin_repay(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_id       uuid := public.try_uuid(p->>'cashout_id');
    v_actor    uuid := public.try_uuid(p->>'actor_id');
    v_reason   text := btrim(COALESCE(p->>'reason', ''));
    v_ref      text := btrim(COALESCE(p->>'reference', ''));
    v_state    text := upper(NULLIF(btrim(COALESCE(p->>'provider_status', '')), ''));
    v_known    text[];
    v_alerts   jsonb;
    v_fees     boolean;
    v_done     boolean;
    v_payment  uuid;
    v_lines    bigint;
    c          record;
    r          record;
BEGIN
    IF char_length(v_reason) < 10 OR char_length(v_reason) > 500 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez la raison (de 10 à 500 caractères).');
    END IF;
    IF char_length(v_ref) NOT BETWEEN 1 AND 100 OR v_ref ~ '[[:cntrl:]]' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'SUPPORT_REFERENCE_REQUIRED',
            'message', 'Indiquez la référence du support SamirPay (100 caractères au plus).');
    END IF;
    IF v_actor IS NULL
       OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_actor AND u.status::text = 'ACTIF')
       OR NOT EXISTS (SELECT 1 FROM public.user_roles x WHERE x.user_id = v_actor AND x.role::text = 'SUPERADMIN') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'SUPERADMIN_ONLY', 'message', 'Seul un super-administrateur remet un versement à payer.');
    END IF;
    IF NOT private.admin_password_fresh(v_actor, public.try_uuid(p->>'session_id')) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PASSWORD_CONFIRMATION_REQUIRED', 'message', 'Par sécurité, saisissez votre mot de passe pour continuer.');
    END IF;

    SELECT * INTO c FROM public.cashouts WHERE cashouts.id = v_id FOR UPDATE;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'CASHOUT_NOT_FOUND', 'message', 'Versement introuvable.');
    END IF;
    SELECT jsonb_agg(jsonb_strip_nulls(jsonb_build_object('kind', a.kind, 'cause', a.cause, 'transaction_id', a.transaction_id)) ORDER BY a.created_at) INTO v_alerts
      FROM public.cashout_alerts a WHERE a.cashout_id = c.id AND a.cleared_at IS NULL;
    IF c.status <> 'CONFIRME' OR v_alerts IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOTHING_TO_REPAY',
            'message', 'Ce versement n’est plus à remettre à payer : relisez la liste.');
    END IF;
    SELECT array_agg(lower(k.transaction_id)) INTO v_known FROM public.cashouts_known_transactions(ARRAY[c.id]) k;
    IF (p->>'seen_attempt') IS DISTINCT FROM c.attempt_count::text
       OR NULLIF(p->>'seen_transaction_id', '') IS DISTINCT FROM c.samirpay_transaction_id
       OR NOT COALESCE(v_known, ARRAY[]::text[]) <@ ARRAY(SELECT lower(s.value) FROM jsonb_array_elements_text(COALESCE(p->'seen_transactions', '[]'::jsonb)) s(value)) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'STALE_ATTEMPT',
            'message', 'Ce versement vient de changer : relisez la liste avant de recommencer.');
    END IF;
    IF v_state = 'SUCCESS' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ALREADY_PAID',
            'message', 'SamirPay indique que ce versement a réussi : il n’y a rien à payer de nouveau. Marquez-le vérifié.');
    END IF;
    IF v_state = 'PENDING' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PROVIDER_PENDING',
            'message', 'SamirPay indique que ce versement est encore en cours : attendez son issue.');
    END IF;
    IF v_known IS NOT NULL AND (v_state IS NULL OR v_state NOT IN ('FAILED', 'CANCELLED', 'NOT_FOUND')) THEN
        RAISE EXCEPTION 'Statut % inattendu pour le versement %', COALESCE(v_state, '(vide)'), c.id;
    END IF;

    v_fees := EXISTS (SELECT 1 FROM public.finance_ledger l WHERE l.source_key = 'CASHOUT_FEE-' || c.id::text)
           OR EXISTS (SELECT 1 FROM public.finance_debts d WHERE d.source_key = 'CASHOUT_FEE-' || c.id::text || '-CREANCE');
    IF c.kind = 'WITHDRAWAL' THEN
        UPDATE public.withdrawals SET status = 'PROCESSING', external_reference = NULL, processed_at = NULL, updated_at = now()
         WHERE id = c.withdrawal_id AND status = 'PAID';
        v_done := FOUND;
    ELSE
        SELECT id, payment_id, ticket_id, amount, status::text AS status INTO r FROM public.refunds WHERE id = c.refund_id FOR UPDATE;
        v_done := COALESCE(r.status = 'PROCESSED', false);
        IF v_done THEN
            UPDATE public.refunds SET status = 'PENDING', external_refund_id = NULL, updated_at = now() WHERE id = r.id;
            SELECT count(*) INTO v_lines FROM public.finance_ledger l WHERE l.payment_id = r.payment_id;
            -- Billet seul : le paiement redevient ce qu'il était, ses autres billets valent toujours. Panier entier : remboursement en cours
            UPDATE public.payments
               SET refunded_amount = refunded_amount - r.amount,
                   status = CASE WHEN refunded_amount - r.amount > 0 THEN 'PARTIAL'::payment_status_enum
                                 WHEN c.kind = 'TICKET_REFUND' THEN 'SUCCESS'::payment_status_enum
                                 ELSE 'REFUND_PENDING'::payment_status_enum END,
                   updated_at = now()
             WHERE id = r.payment_id
            RETURNING id INTO v_payment;
            -- « Réussi » de nouveau : les déclencheurs de la vente repassent. Ils n'écrivent rien pour un paiement déjà compté ; sinon
            -- (parrainage arrivé depuis l'achat), tout est annulé : une vente remboursée ne crédite personne
            IF (SELECT count(*) FROM public.finance_ledger l WHERE l.payment_id = r.payment_id) <> v_lines THEN
                RAISE EXCEPTION 'Versement % : la remise à payer changerait le grand livre du paiement %', c.id, r.payment_id;
            END IF;
            UPDATE public.tickets t SET status = 'REMBOURSEMENT_EN_COURS'
             WHERE t.status = 'REMBOURSE'
               AND CASE WHEN c.kind = 'TICKET_REFUND' THEN t.id = r.ticket_id
                        ELSE t.payment_id = r.payment_id
                             AND NOT EXISTS (SELECT 1 FROM public.refunds x WHERE x.ticket_id = t.id AND x.id <> r.id AND x.status::text = 'PROCESSED') END;
        END IF;
    END IF;
    IF NOT v_done THEN
        RETURN jsonb_build_object('ok', false, 'code', 'EFFECTS_MISSING',
            'message', 'Les effets de ce versement ne sont pas encore tous écrits : ils le seront dans quelques minutes. Réessayez ensuite.');
    END IF;

    UPDATE public.cashouts
       SET status = 'A_ENVOYER', blocked_reason = NULL, send_started_at = NULL, sent_at = NULL, confirmed_at = NULL, last_error = NULL,
           samirpay_transaction_id = NULL, samirpay_reference = NULL, samirpay_ref_operator = NULL, samirpay_net_amount = NULL,
           samirpay_fees = CASE WHEN v_fees THEN samirpay_fees END,
           provider_status = NULL, delay_flagged_at = NULL, alerted_at = NULL, updated_at = now()
     WHERE cashouts.id = c.id;
    PERFORM private.cashout_alerts_close(c.id, v_actor, v_reason);
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
    VALUES (v_actor, 'SUPERADMIN', 'CASHOUT_REPAID', 'cashouts', c.id, jsonb_strip_nulls(jsonb_build_object(
        'reason', v_reason, 'reference', v_ref, 'previous_status', c.status, 'provider_status', v_state,
        'samirpay_transaction_id', c.samirpay_transaction_id, 'samirpay_reference', c.samirpay_reference, 'attempt_count', c.attempt_count,
        'kind', c.kind, 'amount', c.amount, 'payment_id', v_payment, 'alerts', v_alerts, 'fees_kept', CASE WHEN v_fees THEN true END)));
    PERFORM private.withdrawal_decision_notice(c.id, 'REMIS_A_PAYER', v_reason, v_actor);
    RETURN jsonb_build_object('ok', true, 'status', 'A_ENVOYER');
END;
$$;
COMMENT ON FUNCTION public.cashout_admin_repay(jsonb) IS
    'Lot P1-bis (I-1) : versement marqué versé que SamirPay ne dit pas réussi : un super-administrateur (mot de passe récent) le remet à envoyer. Inverse de cashout_finalize(CONFIRME), journal d''audit, grand livre inchangé. Service_role seul.';
REVOKE ALL ON FUNCTION public.cashout_admin_repay(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cashout_admin_repay(jsonb) TO service_role;

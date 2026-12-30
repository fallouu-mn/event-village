-- ============================================================================
-- Lot P1 (défaut D2) — issue d'un versement et ses effets écrits ensemble. Rapport : docs/audit/lot-p1.md
--
-- Avant : le serveur écrivait l'issue (CONFIRME ou ECHOUE), puis appelait cashout_finalize dans une SECONDE transaction.
-- Une coupure entre les deux laissait un remboursement versé « en cours », ou un retrait refusé jamais rendu au partenaire.
--
--  1. public.cashout_settle : issue, champs du prestataire et effets (cashout_finalize) dans UNE transaction, sous verrou.
--     cashout_finalize n'est pas redéfinie. L'appelant dit de QUEL envoi il parle : l'issue d'un ancien envoi ne s'écrit
--     jamais sur le nouveau (contre-vérification, B-1).
--     public.cashout_second_transaction : transaction du prestataire reçue pour un versement déjà clos ou renvoyé entre-temps :
--     journal et avis aux administrateurs (contre-vérification, I-3).
--  2. public.cashouts_effects_resume : reprise, à chaque passage de la tâche payments-reconcile,
--       a. des lignes laissées à moitié faites avant ce lot (issue écrite, effets absents) ;
--       b. des refus directs dont l'écriture a échoué (provider_status REFUS_A_APPLIQUER, posé par le serveur).
--     Les effets ne se doublent pas : remboursement déjà PROCESSED ignoré, retrait déjà clos ignoré, crédit du grand livre
--     unique par clé RETRAIT-ANN-<retrait>.
-- Sans BEGIN ni COMMIT, rejouable. À appliquer AVANT le déploiement du code du lot.
-- ============================================================================

INSERT INTO public.notification_types (type, family, topic, channels, audience, suspended_policy, sync_only, admin_permission, night_policy) VALUES
    ('ADMIN_CASHOUT_SECOND_TRANSACTION', 'ESSENTIAL', NULL, ARRAY['IN_APP','PUSH','EMAIL'], 'ADMIN', 'BLOCK', FALSE, 'refunds.manage', 'DEFER')
ON CONFLICT (type) DO UPDATE SET
    family = EXCLUDED.family, topic = EXCLUDED.topic, channels = EXCLUDED.channels, audience = EXCLUDED.audience,
    suspended_policy = EXCLUDED.suspended_policy, sync_only = EXCLUDED.sync_only, admin_permission = EXCLUDED.admin_permission,
    night_policy = EXCLUDED.night_policy;

-- ----------------------------------------------------------------------------
-- 1. Seconde transaction : l'argent est peut-être parti deux fois
-- ----------------------------------------------------------------------------
-- p_provider : transaction_id et reference rendus par le prestataire. Même transaction que celle de la ligne (identifiant, ou
-- référence saisie par l'administrateur qui l'a marquée versée) : rien à signaler. Sinon : une ligne du journal et un avis par
-- transaction. Aucun versement n'est modifié.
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
        'code', 'SECOND_TRANSACTION', 'status', v_row.status, 'kind', v_row.kind, 'amount', v_row.amount, 'provider', p_provider,
        'known_transaction_id', v_row.samirpay_transaction_id, 'known_reference', v_row.samirpay_reference));
    PERFORM public.notif_enqueue_admins(jsonb_build_object(
        'type', 'ADMIN_CASHOUT_SECOND_TRANSACTION', 'ref', v_row.id::text || ':' || v_trans,
        'data', jsonb_build_object('cashout_id', v_row.id, 'amount', v_row.amount, 'transaction_id', v_trans)));
    RETURN jsonb_build_object('second', true, 'status', v_row.status);
END;
$$;
COMMENT ON FUNCTION public.cashout_second_transaction(uuid, jsonb) IS
    'Lot P1 (contre-vérification, I-3) : transaction du prestataire reçue pour un versement déjà clos ou renvoyé : journal et avis aux administrateurs. Ne modifie aucun versement. Service_role seul.';
REVOKE ALL ON FUNCTION public.cashout_second_transaction(uuid, jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cashout_second_transaction(uuid, jsonb) TO service_role;

-- ----------------------------------------------------------------------------
-- 2. Issue et effets, tout ou rien
-- ----------------------------------------------------------------------------
-- p_attempt : l'envoi dont on donne l'issue, comparé à la ligne SOUS VERROU. transaction_id (issue relue chez le
-- prestataire) ou send_started_at (réponse directe : heure de la réservation de cet envoi). Obligatoire.
-- p_provider : champs rendus par le prestataire, tous facultatifs (transaction_id, provider_status, last_error, fees,
-- net_amount, ref_operator, reference). Une valeur absente laisse la colonne telle quelle, jamais 0 supposé.
-- Refus sans écriture : STALE_ATTEMPT (la ligne n'est plus sur cet envoi : renvoyée entre-temps), ALREADY_FINAL (l'autre
-- issue est déjà écrite), NOT_SENT (jamais réservé à l'envoi).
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
        RETURN jsonb_build_object('ok', false, 'code', 'ALREADY_FINAL', 'status', v_row.status);
    END IF;
    IF v_row.status = 'A_ENVOYER' AND v_row.send_started_at IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_SENT', 'status', v_row.status);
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
COMMENT ON FUNCTION public.cashout_settle(uuid, text, text, jsonb, jsonb) IS
    'Lot P1 (D2) : issue de l''envoi désigné d''un versement (CONFIRME ou ECHOUE), champs du prestataire et effets (cashout_finalize) dans une seule transaction. Service_role seul.';
REVOKE ALL ON FUNCTION public.cashout_settle(uuid, text, text, jsonb, jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cashout_settle(uuid, text, text, jsonb, jsonb) TO service_role;

-- ----------------------------------------------------------------------------
-- 3. Reprise des versements dont l'issue est connue mais pas les effets
-- ----------------------------------------------------------------------------
-- Chaque ligne est verrouillée avant d'être relue, puis traitée dans son propre bloc : une ligne en erreur garde son état,
-- passe en fin de file (updated_at) et est signalée une fois aux administrateurs (delay_flagged_at, trg_cashouts_notify).
-- Ce signalement est lui aussi protégé : s'il échoue, les autres lignes sont quand même reprises (contre-vérification, M-1).
-- Aucun appel au prestataire, aucun envoi.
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
                       delay_flagged_at = COALESCE(delay_flagged_at, now()), updated_at = clock_timestamp()
                 WHERE id = v_line.id;
            EXCEPTION WHEN OTHERS THEN
                RAISE WARNING 'cashouts_effects_resume : versement % non signalé : %', v_line.id, SQLERRM;
            END;
        END;
    END LOOP;
    RETURN jsonb_build_object('resumed', v_resumed, 'failed', v_failed);
END;
$$;
COMMENT ON FUNCTION public.cashouts_effects_resume(integer) IS
    'Lot P1 (D2) : reprend les versements dont l''issue est connue mais pas les effets (remboursement non clos, retrait non rendu, refus non écrit). Sans double effet, sans appel au prestataire. Service_role seul.';
REVOKE ALL ON FUNCTION public.cashouts_effects_resume(integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cashouts_effects_resume(integer) TO service_role;

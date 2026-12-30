-- ============================================================================
-- Lot P1 (défaut D2) — issue d'un versement et ses effets écrits ensemble. Rapport : docs/audit/lot-p1.md
--
-- Avant : le serveur écrivait l'issue (CONFIRME ou ECHOUE), puis appelait cashout_finalize dans une SECONDE transaction.
-- Une coupure entre les deux laissait un remboursement versé « en cours », ou un retrait refusé jamais rendu au partenaire.
--
--  1. public.cashout_settle : issue, champs du prestataire et effets (cashout_finalize) dans UNE transaction, sous verrou.
--     cashout_finalize n'est pas redéfinie.
--  2. public.cashouts_effects_resume : reprise, à chaque passage de la tâche payments-reconcile,
--       a. des lignes laissées à moitié faites avant ce lot (issue écrite, effets absents) ;
--       b. des refus directs dont l'écriture a échoué (provider_status REFUS_A_APPLIQUER, posé par le serveur).
--     Les effets ne se doublent pas : remboursement déjà PROCESSED ignoré, retrait déjà clos ignoré, crédit du grand livre
--     unique par clé RETRAIT-ANN-<retrait>.
-- Sans BEGIN ni COMMIT, rejouable. À appliquer AVANT le déploiement du code du lot.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. Issue et effets, tout ou rien
-- ----------------------------------------------------------------------------
-- p_provider : champs rendus par le prestataire, tous facultatifs (transaction_id, provider_status, last_error, fees,
-- net_amount, ref_operator, reference). Une valeur absente laisse la colonne telle quelle, jamais 0 supposé.
-- Refus sans écriture : ALREADY_FINAL (l'autre issue est déjà écrite), NOT_SENT (jamais réservé à l'envoi).
CREATE OR REPLACE FUNCTION public.cashout_settle(p_cashout_id uuid, p_outcome text, p_detail text, p_provider jsonb DEFAULT '{}'::jsonb)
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
BEGIN
    IF p_outcome IS NULL OR p_outcome NOT IN ('CONFIRME', 'ECHOUE') THEN
        RAISE EXCEPTION 'cashout_settle : issue % inconnue', COALESCE(p_outcome, '(vide)');
    END IF;
    SELECT id, status, send_started_at INTO v_row FROM public.cashouts WHERE id = p_cashout_id FOR UPDATE;
    IF NOT FOUND THEN
        RAISE EXCEPTION 'cashout_settle : versement % introuvable', p_cashout_id;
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
    END IF;
    -- Une erreur ici annule aussi l'issue écrite ci-dessus : le versement reste dans son état d'avant et sera repris
    v_effects := public.cashout_finalize(v_row.id, p_outcome, p_detail);
    RETURN jsonb_build_object('ok', true, 'status', p_outcome, 'already', v_row.status = p_outcome, 'effects', v_effects);
END;
$$;
COMMENT ON FUNCTION public.cashout_settle(uuid, text, text, jsonb) IS
    'Lot P1 (D2) : issue d''un versement (CONFIRME ou ECHOUE), champs du prestataire et effets (cashout_finalize) dans une seule transaction. Service_role seul.';
REVOKE ALL ON FUNCTION public.cashout_settle(uuid, text, text, jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cashout_settle(uuid, text, text, jsonb) TO service_role;

-- ----------------------------------------------------------------------------
-- 2. Reprise des versements dont l'issue est connue mais pas les effets
-- ----------------------------------------------------------------------------
-- Chaque ligne est verrouillée avant d'être relue, puis traitée dans son propre bloc : une ligne en erreur garde son état,
-- passe en fin de file (updated_at) et est signalée une fois aux administrateurs (delay_flagged_at, trg_cashouts_notify).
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
BEGIN
    FOR v_line IN
        SELECT ca.id, ca.status, ca.kind, ca.amount, ca.samirpay_transaction_id, ca.samirpay_reference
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
                CASE WHEN v_line.status = 'A_ENVOYER' THEN jsonb_build_object('provider_status', 'REJECTED') ELSE '{}'::jsonb END);
            IF v_reply->>'ok' IS DISTINCT FROM 'true' THEN
                RAISE EXCEPTION 'issue refusée (%)', v_reply->>'code';
            END IF;
            INSERT INTO public.audit_logs (user_role, action, object_type, object_id, metadata)
            VALUES ('SYSTEM', 'CASHOUT_EFFECTS_RESUMED', 'cashouts', v_line.id, jsonb_build_object(
                'previous_status', v_line.status, 'status', v_reply->>'status', 'kind', v_line.kind, 'amount', v_line.amount));
            v_resumed := v_resumed + 1;
        EXCEPTION WHEN OTHERS THEN
            RAISE WARNING 'cashouts_effects_resume : versement % non repris : %', v_line.id, SQLERRM;
            UPDATE public.cashouts
               SET last_error = left('effets non appliqués : ' || SQLERRM, 500),
                   delay_flagged_at = COALESCE(delay_flagged_at, now()), updated_at = clock_timestamp()
             WHERE id = v_line.id;
            v_failed := v_failed + 1;
        END;
    END LOOP;
    RETURN jsonb_build_object('resumed', v_resumed, 'failed', v_failed);
END;
$$;
COMMENT ON FUNCTION public.cashouts_effects_resume(integer) IS
    'Lot P1 (D2) : reprend les versements dont l''issue est connue mais pas les effets (remboursement non clos, retrait non rendu, refus non écrit). Sans double effet, sans appel au prestataire. Service_role seul.';
REVOKE ALL ON FUNCTION public.cashouts_effects_resume(integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cashouts_effects_resume(integer) TO service_role;

-- ============================================================================
-- EVENT VILLAGE — LOT « LÉGAL B » (4/5) : DURÉES DE CONSERVATION APPLIQUÉES (écarts G11, G12, G13, G15)
-- ============================================================================
-- Durées de la partie 6 de docs/legal/confidentialite.md, validées le 29/11/2026 (valeurs entre crochets adoptées).
-- public.retention_purge(p_now) applique toutes les purges en base, en une fois, idempotente (relancée, elle n'efface
-- rien de plus) ; chaque purge écrit son compte rendu dans retention_purge_runs (nom, nombre de lignes, jamais leur
-- contenu). Appelée chaque heure par la tâche planifiée ev_retention (route /api/cron/retention, supabase/ops/
-- schedule-crons.sql), qui retire aussi les fichiers des pièces des partenaires (API de stockage) :
-- retention_partner_documents_due / _done.
--
-- | Donnée | Durée | Purge |
-- |---|---|---|
-- | Codes à usage unique (empreintes) | 24 h | otp_codes |
-- | Vérifications d'email, liens de réinitialisation | 24 h après leur échéance | email_verifications, password_reset_links |
-- | IP et numéro des demandes de code | 2 jours | quota_counters |
-- | Tentatives de connexion | 1 jour | auth_login_attempts |
-- | Recherches d'adresse | 30 jours | place_search_cache |
-- | Avis reçus (cloche, file d'envoi) | 12 mois | notifications ; notification_outbox (lignes terminées) |
-- | Journal des actions sensibles | 12 mois ; 10 ans pour l'argent | audit_logs (au-delà de 12 mois, l'adresse IP et le
-- |   navigateur des lignes d'argent gardées sont effacés ; l'IP de l'inscription partenaire part avec sa ligne) | |
-- | Journal du contrôle à l'entrée, billets hors ligne | 12 mois après l'événement | ticket_scans, scan_incidents, ticket_offline_downloads |
-- | Exports des participants | 12 mois | participant_exports |
-- | Numéro du destinataire d'un transfert | 12 mois après l'événement | ticket_transfers.to_phone_or_email remplacé |
-- | Inscription aux notifications du navigateur | 6 mois sans usage | push_subscriptions |
-- | Notes d'une réservation de salle ou de table | 3 mois après la date | hall_reservations.notes, table_reservations.special_requests |
-- | Paiements, remboursements, retraits | 10 ans après l'événement, la réservation ou la commande | numéro du payeur et du
-- |   bénéficiaire effacés, lignes du journal de ces objets effacées (retention_money_anonymize) | |
-- | Pièces d'un partenaire | remplacée : effacée ; toutes : 1 an après la fin du partenariat (dossier refusé, ou compte anonymisé) | partner_document_uploads, partners.*_url |
-- Hors de ce fichier : adresse d'une commande (7 jours, order_tick, déjà en place) ; pièces jamais rattachées (24 h,
-- purgeUnclaimedUploads, déjà en place) ; tables du lot « Légal A » (acceptations : 10 ans ; signalements : 12 mois après
-- leur traitement) : purges ajoutées à la fusion des deux lots.
-- Le grand livre ne se purge pas : il ne porte aucune donnée personnelle au-delà de l'identifiant d'un compte, et les
-- soldes en sont la somme (migration 5/5).
-- Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.retention_purge_runs (
    id BIGSERIAL PRIMARY KEY,
    run_id UUID NOT NULL,
    job TEXT NOT NULL,
    rows_affected INTEGER NOT NULL CHECK (rows_affected >= 0),
    ran_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS retention_purge_runs_ran_idx ON public.retention_purge_runs (ran_at DESC);
ALTER TABLE public.retention_purge_runs ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.retention_purge_runs FROM PUBLIC, anon, authenticated;
REVOKE ALL ON SEQUENCE public.retention_purge_runs_id_seq FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.retention_purge_runs TO service_role;

-- Journal des exports de participants, en ajout seul : recopie PAR AJOUT de public.participant_exports_append_only
-- (dernière définition : 20261102000005_lot5_pilotage.sql:60-72, chaque ligne gardée dans le même ordre). La purge de
-- conservation (et elle seule : réglage de transaction posé par retention_purge, que l'API REST ne peut pas poser) peut
-- supprimer les lignes de plus de 12 mois (run complet 982 : EV422, la purge entière échouait dès le premier export ancien).
CREATE OR REPLACE FUNCTION public.participant_exports_append_only()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    IF TG_OP = 'DELETE' AND NOT EXISTS (SELECT 1 FROM public.events e WHERE e.id = OLD.event_id) THEN
        RETURN OLD;
    END IF;
    IF TG_OP = 'DELETE' AND COALESCE(current_setting('event_village.retention', true), '') = 'on' THEN
        RETURN OLD;
    END IF;
    RAISE EXCEPTION 'Le journal des exports de participants est en ajout seul' USING ERRCODE = 'EV422';
END;
$$;

-- Effacer une ligne de la cloche vide notification_outbox.notification_id (ON DELETE SET NULL) : sans cet index, chaque
-- effacement parcourait toute la file d'envoi (run complet 968 puis 976 : purge de plus de 120 s sur la base pleine)
CREATE INDEX IF NOT EXISTS notification_outbox_notification_idx ON public.notification_outbox (notification_id)
    WHERE notification_id IS NOT NULL;

-- Ligne du journal qui touche l'argent (gardée 10 ans) : objet d'une table d'argent, ou action d'argent
CREATE OR REPLACE FUNCTION public.audit_is_money(p_object_type text, p_action text)
RETURNS boolean
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
    SELECT COALESCE(p_object_type, '') IN ('finance_ledger', 'payments', 'cashouts', 'refunds', 'withdrawals', 'referral_commissions',
                                           'referral_commission_payouts', 'finance_debts', 'sponsored_promotions', 'subscription_plans',
                                           'platform_settings', 'event_cash_refund_marks', 'payment_webhook_events', 'orders',
                                           'order_items', 'referral_config')
        OR COALESCE(p_action, '') ~* '(PAYMENT|REFUND|CASHOUT|WITHDRAW|COMMISSION|FINANCE|LEDGER|DEBT|PAYOUT|SETTING|CASH|SUBSCRIPTION|PRICE|FEE)';
$$;
REVOKE ALL ON FUNCTION public.audit_is_money(text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.audit_is_money(text, text) TO service_role;

-- Paiements de plus de 10 ans (après l'événement, la réservation ou la commande) : numéro du payeur et du bénéficiaire
-- effacés ; les lignes du journal de ces objets, écrites par les déclencheurs d'audit avec la ligne entière, effacées.
-- Par lots (p_limit par sorte d'objet et par passage, les plus anciens d'abord : la tâche horaire rattrape le reste) ;
-- p_payment_ids limite à ces paiements (essais, reprise ciblée).
DROP FUNCTION IF EXISTS public.retention_money_anonymize(timestamptz);
CREATE OR REPLACE FUNCTION public.retention_money_anonymize(p_now timestamptz DEFAULT now(), p_limit integer DEFAULT 2000, p_payment_ids uuid[] DEFAULT NULL)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_limit timestamptz := COALESCE(p_now, now()) - interval '10 years';
    v_pay uuid[];
    v_cash uuid[];
    v_wd uuid[];
    v_audit integer;
    v_n integer;
BEGIN
    SELECT COALESCE(array_agg(x.id), ARRAY[]::uuid[]) INTO v_pay
      FROM (SELECT p.id FROM public.payments p
             WHERE p.payer_phone IS NOT NULL AND p.created_at < v_limit
               AND (p_payment_ids IS NULL OR p.id = ANY (p_payment_ids))
               AND (p.event_id IS NULL OR COALESCE(public.event_start_at(p.event_id), p.created_at) < v_limit)
             ORDER BY p.created_at LIMIT GREATEST(COALESCE(p_limit, 2000), 1)) x;
    UPDATE public.payments SET payer_phone = NULL WHERE id = ANY (v_pay);

    SELECT COALESCE(array_agg(x.id), ARRAY[]::uuid[]) INTO v_cash
      FROM (SELECT c.id FROM public.cashouts c
             WHERE c.created_at < v_limit
               AND (c.phone_number IS NOT NULL OR c.first_name IS NOT NULL OR c.last_name IS NOT NULL)
               AND (p_payment_ids IS NULL OR c.payment_id = ANY (p_payment_ids))
               AND (c.payment_id IS NULL OR NOT EXISTS (SELECT 1 FROM public.payments p WHERE p.id = c.payment_id AND p.created_at >= v_limit))
             ORDER BY c.created_at LIMIT GREATEST(COALESCE(p_limit, 2000), 1)) x;
    UPDATE public.cashouts SET phone_number = NULL, first_name = NULL, last_name = NULL WHERE id = ANY (v_cash);

    SELECT COALESCE(array_agg(x.id), ARRAY[]::uuid[]) INTO v_wd
      FROM (SELECT w.id FROM public.withdrawals w
             WHERE w.created_at < v_limit AND w.phone_number IS NOT NULL AND p_payment_ids IS NULL
             ORDER BY w.created_at LIMIT GREATEST(COALESCE(p_limit, 2000), 1)) x;
    UPDATE public.withdrawals SET phone_number = NULL WHERE id = ANY (v_wd);

    -- Trois effacements séparés : chacun suit l'index (object_type, object_id) du journal
    DELETE FROM public.audit_logs a WHERE a.object_type = 'payments' AND a.object_id = ANY (v_pay);
    GET DIAGNOSTICS v_n = ROW_COUNT; v_audit := v_n;
    DELETE FROM public.audit_logs a WHERE a.object_type = 'cashouts' AND a.object_id = ANY (v_cash);
    GET DIAGNOSTICS v_n = ROW_COUNT; v_audit := v_audit + v_n;
    DELETE FROM public.audit_logs a WHERE a.object_type = 'withdrawals' AND a.object_id = ANY (v_wd);
    GET DIAGNOSTICS v_n = ROW_COUNT; v_audit := v_audit + v_n;
    RETURN jsonb_build_object('payments', cardinality(v_pay), 'cashouts', cardinality(v_cash), 'withdrawals', cardinality(v_wd),
                              'audit_logs', v_audit);
END;
$$;
REVOKE ALL ON FUNCTION public.retention_money_anonymize(timestamptz, integer, uuid[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.retention_money_anonymize(timestamptz, integer, uuid[]) TO service_role;

-- Toutes les purges en base. p_now : horloge des tests (défaut now()) ; p_money : étape des paiements de plus de 10 ans
-- (défaut oui ; non pour un essai qui ne doit pas toucher les paiements des autres). Compte rendu par purge, sans contenu.
DROP FUNCTION IF EXISTS public.retention_purge(timestamptz);
CREATE OR REPLACE FUNCTION public.retention_purge(p_now timestamptz DEFAULT now(), p_money boolean DEFAULT true)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_now timestamptz := COALESCE(p_now, now());
    v_run uuid := gen_random_uuid();
    v_out jsonb := '{}'::jsonb;
    v_n integer;
    v_money jsonb;
BEGIN
    DELETE FROM public.otp_codes WHERE created_at < v_now - interval '24 hours';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('otp_codes', v_n);
    DELETE FROM public.email_verifications WHERE COALESCE(expires_at, created_at) < v_now - interval '24 hours';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('email_verifications', v_n);
    DELETE FROM public.password_reset_links WHERE COALESCE(expires_at, created_at) < v_now - interval '24 hours';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('password_reset_links', v_n);
    DELETE FROM public.quota_counters WHERE window_start < v_now - interval '2 days';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('quota_counters', v_n);
    DELETE FROM public.auth_login_attempts WHERE created_at < v_now - interval '1 day';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('auth_login_attempts', v_n);
    DELETE FROM public.place_search_cache WHERE created_at < v_now - interval '30 days';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('place_search_cache', v_n);

    DELETE FROM public.notifications WHERE created_at < v_now - interval '12 months';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('notifications', v_n);
    DELETE FROM public.notification_outbox
     WHERE created_at < v_now - interval '12 months' AND status IN ('SENT', 'SKIPPED', 'CANCELLED', 'UNCERTAIN', 'FAILED');
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('notification_outbox', v_n);

    DELETE FROM public.audit_logs
     WHERE created_at < v_now - interval '12 months' AND NOT public.audit_is_money(object_type, action);
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('audit_logs', v_n);
    UPDATE public.audit_logs SET ip_address = NULL, user_agent = NULL, metadata = metadata - 'ip'
     WHERE created_at < v_now - interval '12 months' AND public.audit_is_money(object_type, action)
       AND (ip_address IS NOT NULL OR user_agent IS NOT NULL OR COALESCE(metadata ? 'ip', false));
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('audit_logs_ip', v_n);
    DELETE FROM public.audit_logs
     WHERE created_at < v_now - interval '10 years' AND public.audit_is_money(object_type, action);
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('audit_logs_money', v_n);

    DELETE FROM public.ticket_scans s
     WHERE s.event_id IS NOT NULL AND public.event_start_at(s.event_id) < v_now - interval '12 months';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('ticket_scans', v_n);
    DELETE FROM public.scan_incidents i
     WHERE COALESCE(public.event_start_at(i.event_id), i.occurred_at) < v_now - interval '12 months';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('scan_incidents', v_n);
    DELETE FROM public.ticket_offline_downloads d
     WHERE COALESCE(public.event_start_at(d.event_id), d.downloaded_at) < v_now - interval '12 months';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('ticket_offline_downloads', v_n);
    PERFORM set_config('event_village.retention', 'on', true);
    DELETE FROM public.participant_exports WHERE created_at < v_now - interval '12 months';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('participant_exports', v_n);
    PERFORM set_config('event_village.retention', '', true);
    UPDATE public.ticket_transfers tt SET to_phone_or_email = '[effacé]'
     WHERE tt.to_phone_or_email <> '[effacé]'
       AND COALESCE((SELECT public.event_start_at(t.event_id) FROM public.tickets t WHERE t.id = tt.ticket_id), tt.created_at)
           < v_now - interval '12 months';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('ticket_transfers', v_n);

    DELETE FROM public.push_subscriptions
     WHERE GREATEST(created_at, COALESCE(updated_at, created_at), COALESCE(last_success_at, created_at)) < v_now - interval '6 months';
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('push_subscriptions', v_n);

    UPDATE public.hall_reservations SET notes = NULL
     WHERE notes IS NOT NULL AND end_date < (v_now - interval '3 months')::date;
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('hall_reservations', v_n);
    UPDATE public.table_reservations SET special_requests = NULL
     WHERE special_requests IS NOT NULL AND reservation_date < (v_now - interval '3 months')::date;
    GET DIAGNOSTICS v_n = ROW_COUNT; v_out := v_out || jsonb_build_object('table_reservations', v_n);

    v_money := CASE WHEN COALESCE(p_money, true) THEN public.retention_money_anonymize(v_now)
                    ELSE jsonb_build_object('payments', 0, 'cashouts', 0, 'withdrawals', 0, 'audit_logs', 0) END;
    v_out := v_out || jsonb_build_object('money_payments', (v_money->>'payments')::int, 'money_cashouts', (v_money->>'cashouts')::int,
                                         'money_withdrawals', (v_money->>'withdrawals')::int, 'money_audit_logs', (v_money->>'audit_logs')::int);

    INSERT INTO public.retention_purge_runs (run_id, job, rows_affected, ran_at)
    SELECT v_run, e.key, (e.value)::int, now() FROM jsonb_each_text(v_out) AS e;
    RETURN jsonb_build_object('ok', true, 'run_id', v_run, 'counts', v_out);
END;
$$;
REVOKE ALL ON FUNCTION public.retention_purge(timestamptz, boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.retention_purge(timestamptz, boolean) TO service_role;

-- Pièces des partenaires à retirer : remplacées (une plus récente du même type est rattachée), ou partenariat fini depuis
-- 1 an (dossier refusé, ou compte du gérant anonymisé). Fichiers retirés par l'application, puis lignes par _done.
CREATE OR REPLACE FUNCTION public.retention_partner_documents_due(p_now timestamptz DEFAULT now())
RETURNS TABLE (kind text, upload_id uuid, partner_id uuid, object_path text)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    WITH ended AS (
        SELECT pa.id FROM public.partners pa LEFT JOIN public.users u ON u.id = pa.user_id
         WHERE (pa.status::text = 'REJETE' AND COALESCE(pa.updated_at, pa.created_at) < COALESCE(p_now, now()) - interval '1 year')
            OR (u.anonymized_at IS NOT NULL AND u.anonymized_at < COALESCE(p_now, now()) - interval '1 year')
    )
    SELECT 'REMPLACEE', d.id, d.claimed_partner_id, d.object_path
      FROM public.partner_document_uploads d
     WHERE d.claimed_partner_id IS NOT NULL AND d.claimed_at IS NOT NULL
       AND d.claimed_partner_id NOT IN (SELECT id FROM ended)
       AND EXISTS (SELECT 1 FROM public.partner_document_uploads n
                    WHERE n.claimed_partner_id = d.claimed_partner_id AND n.doc_type = d.doc_type
                      AND n.claimed_at IS NOT NULL AND (n.claimed_at, n.id) > (d.claimed_at, d.id))
    UNION ALL
    SELECT 'FIN_PARTENARIAT', d.id, d.claimed_partner_id, d.object_path
      FROM public.partner_document_uploads d WHERE d.claimed_partner_id IN (SELECT id FROM ended)
    UNION ALL
    SELECT 'FIN_PARTENARIAT', NULL::uuid, pa.id, x.path
      FROM public.partners pa
     CROSS JOIN LATERAL (VALUES (pa.id_card_url), (pa.business_doc_url)) AS x(path)
     WHERE pa.id IN (SELECT id FROM ended) AND NULLIF(btrim(COALESCE(x.path, '')), '') IS NOT NULL;
$$;
REVOKE ALL ON FUNCTION public.retention_partner_documents_due(timestamptz) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.retention_partner_documents_due(timestamptz) TO service_role;

-- Fichiers retirés : lignes des pièces effacées et adresses de la fiche vidées (seulement si toujours dues), compte rendu.
CREATE OR REPLACE FUNCTION public.retention_partner_documents_done(p_upload_ids uuid[], p_partner_ids uuid[], p_now timestamptz DEFAULT now())
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_uploads integer;
    v_partners integer;
BEGIN
    DELETE FROM public.partner_document_uploads d
     WHERE d.id = ANY (COALESCE(p_upload_ids, ARRAY[]::uuid[]))
       AND d.id IN (SELECT r.upload_id FROM public.retention_partner_documents_due(p_now) r WHERE r.upload_id IS NOT NULL);
    GET DIAGNOSTICS v_uploads = ROW_COUNT;
    UPDATE public.partners pa SET id_card_url = NULL, business_doc_url = NULL
     WHERE pa.id = ANY (COALESCE(p_partner_ids, ARRAY[]::uuid[]))
       AND pa.id IN (SELECT r.partner_id FROM public.retention_partner_documents_due(p_now) r WHERE r.kind = 'FIN_PARTENARIAT')
       AND (pa.id_card_url IS NOT NULL OR pa.business_doc_url IS NOT NULL);
    GET DIAGNOSTICS v_partners = ROW_COUNT;
    INSERT INTO public.retention_purge_runs (run_id, job, rows_affected)
    VALUES (gen_random_uuid(), 'partner_document_uploads', v_uploads), (gen_random_uuid(), 'partners_documents', v_partners);
    RETURN jsonb_build_object('ok', true, 'uploads', v_uploads, 'partners', v_partners);
END;
$$;
REVOKE ALL ON FUNCTION public.retention_partner_documents_done(uuid[], uuid[], timestamptz) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.retention_partner_documents_done(uuid[], uuid[], timestamptz) TO service_role;

-- Garde de déploiement (G12) : la tâche ev_retention est-elle planifiée et active ? (pg_cron absent : non planifiée)
CREATE OR REPLACE FUNCTION public.retention_schedule_check()
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_ok boolean := false;
    v_last timestamptz;
BEGIN
    IF to_regclass('cron.job') IS NOT NULL THEN
        SELECT EXISTS (SELECT 1 FROM cron.job j WHERE j.jobname = 'ev_retention' AND j.active) INTO v_ok;
    END IF;
    SELECT max(ran_at) INTO v_last FROM public.retention_purge_runs;
    RETURN jsonb_build_object('ok', v_ok, 'last_run_at', v_last,
        'missing', CASE WHEN v_ok THEN '[]'::jsonb ELSE jsonb_build_array('Tâche de purge ev_retention planifiée (supabase/ops/schedule-crons.sql)') END);
END;
$$;
REVOKE ALL ON FUNCTION public.retention_schedule_check() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.retention_schedule_check() TO service_role;

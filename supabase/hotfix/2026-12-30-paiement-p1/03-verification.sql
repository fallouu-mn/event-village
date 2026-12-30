-- ============================================================================
-- EVENT VILLAGE — LOT P1 (PAIEMENTS : D1, D2, D3) — 03 : VÉRIFICATION (LECTURE SEULE) — À EXÉCUTER APRÈS LES MIGRATIONS
--   20270316000001_lp1_versements.sql et 20270316000002_lp1_suivi_paiements.sql
-- ============================================================================
-- Une ligne par point : point | statut (OK / ÉCHEC) | detail. Toutes les lignes doivent dire OK.
-- Une seule instruction SELECT (l'éditeur SQL n'affiche que le dernier résultat). Rien n'est écrit.
-- Le point 5 compte les versements encore à moitié faits : la tâche payments-reconcile du nouveau code les termine. Il peut
-- donc dire ÉCHEC juste après les migrations ; relancer ce script 10 minutes après le déploiement du code.
-- ============================================================================

WITH
attendues(nom) AS (
    VALUES ('cashout_settle'), ('cashout_second_transaction'), ('cashouts_effects_resume'), ('payments_reconcile_due'), ('payment_reconcile_failed'),
           ('payment_reconcile_ok'), ('payments_reconcile_alert'), ('payment_review_mark')
),
fns AS (
    SELECT p.oid, p.proname::text AS nom, p.prosrc, p.prosecdef, p.proconfig
      FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace WHERE n.nspname = 'public'
),
moitie AS (
    SELECT ca.id
      FROM public.cashouts ca
      LEFT JOIN public.refunds rf ON rf.id = ca.refund_id
      LEFT JOIN public.withdrawals wd ON wd.id = ca.withdrawal_id
     WHERE NOT ca.simulated
       AND ((ca.status = 'A_ENVOYER' AND ca.send_started_at IS NOT NULL AND ca.provider_status = 'REFUS_A_APPLIQUER')
         OR (ca.status = 'CONFIRME' AND rf.status::text <> 'PROCESSED' AND COALESCE(rf.cashout_id, ca.id) = ca.id)
         OR (ca.status = 'ECHOUE' AND rf.status::text = 'PENDING' AND COALESCE(rf.cashout_id, ca.id) = ca.id)
         OR (ca.status IN ('CONFIRME', 'ECHOUE') AND wd.status::text IN ('PENDING', 'PROCESSING')))
),
checks(point, ok, detail) AS (
    SELECT '1. fonction réservée au serveur : ' || a.nom,
           count(f.oid) = 1
           AND COALESCE(bool_and(f.prosecdef AND 'search_path=public' = ANY (f.proconfig)
                        AND has_function_privilege('service_role', f.oid, 'EXECUTE')
                        AND NOT has_function_privilege('anon', f.oid, 'EXECUTE')
                        AND NOT has_function_privilege('authenticated', f.oid, 'EXECUTE')), false),
           count(f.oid) || ' définition(s)'
      FROM attendues a LEFT JOIN fns f ON f.nom = a.nom GROUP BY a.nom
    UNION ALL
    SELECT '2. issue et effets dans la même fonction', EXISTS (SELECT 1 FROM fns WHERE nom = 'cashout_settle' AND prosrc LIKE '%public.cashout_finalize(%'), 'cashout_settle appelle cashout_finalize'
    UNION ALL
    SELECT '2. l''issue d''un ancien envoi ne s''écrit pas sur le nouveau',
           EXISTS (SELECT 1 FROM fns WHERE nom = 'cashout_settle' AND prosrc LIKE '%STALE_ATTEMPT%'), 'cashout_settle compare l''envoi concerné sous verrou'
    UNION ALL
    SELECT '2. cashout_finalize : une définition, crédit du retrait unique par clé',
           (SELECT count(*) FROM fns WHERE nom = 'cashout_finalize') = 1
           AND EXISTS (SELECT 1 FROM fns WHERE nom = 'cashout_finalize' AND prosrc LIKE '%''RETRAIT-ANN-'' || w.id::text%'), 'inchangée par ce lot'
    UNION ALL
    SELECT '3. suivi des paiements : RLS active, aucune règle, lecture du serveur seul',
           EXISTS (SELECT 1 FROM pg_class WHERE oid = to_regclass('public.payment_watch') AND relrowsecurity)
           AND NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'payment_watch')
           AND NOT EXISTS (SELECT 1 FROM information_schema.role_table_grants
                            WHERE table_schema = 'public' AND table_name = 'payment_watch'
                              AND (grantee IN ('anon', 'authenticated', 'PUBLIC') OR (grantee = 'service_role' AND privilege_type <> 'SELECT')))
           AND EXISTS (SELECT 1 FROM information_schema.role_table_grants
                        WHERE table_schema = 'public' AND table_name = 'payment_watch' AND grantee = 'service_role' AND privilege_type = 'SELECT'),
           'public.payment_watch'
    UNION ALL
    SELECT '3. au plus une alerte de paiements en échec par heure',
           EXISTS (SELECT 1 FROM fns WHERE nom = 'payments_reconcile_alert' AND prosrc LIKE '%last_alerted_at > now() - interval ''1 hour''%'), 'payments_reconcile_alert'
    UNION ALL
    SELECT '4. avis aux administrateurs : ' || x.t,
           EXISTS (SELECT 1 FROM public.notification_types nt WHERE nt.type = x.t AND nt.audience = 'ADMIN' AND nt.admin_permission = 'refunds.manage'
                                                               AND nt.channels @> ARRAY['IN_APP', 'PUSH', 'EMAIL']),
           'cloche, notification, email ; droit refunds.manage'
      FROM (VALUES ('ADMIN_PAYMENT_TO_REVIEW'), ('ADMIN_PAYMENTS_STUCK'), ('ADMIN_CASHOUT_SECOND_TRANSACTION')) AS x(t)
    UNION ALL
    SELECT '5. aucun versement à moitié fait', count(*) = 0, count(*) || ' versement(s) à terminer par la tâche payments-reconcile' FROM moitie
)
SELECT point, CASE WHEN ok THEN 'OK' ELSE 'ÉCHEC' END AS statut, detail FROM checks ORDER BY point;

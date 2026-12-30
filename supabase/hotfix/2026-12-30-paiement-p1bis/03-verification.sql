-- ============================================================================
-- EVENT VILLAGE — LOT P1-BIS (POINTS D'ARGENT LAISSÉS PAR P1) — 03 : VÉRIFICATION (LECTURE SEULE) — À EXÉCUTER APRÈS LES MIGRATIONS
--   20270317000001_lp1bis_versements.sql et 20270317000002_lp1bis_paiements.sql
-- ============================================================================
-- Une ligne par point : point | statut (OK / ÉCHEC) | detail. Toutes les lignes doivent dire OK.
-- Une seule instruction SELECT (l'éditeur SQL n'affiche que le dernier résultat). Rien n'est écrit.
-- Le point 6 informe (toujours OK) : il compte ce que le nouveau code va traiter ou montrer.
-- ============================================================================

WITH
attendues(nom) AS (
    VALUES ('cashout_second_transaction'), ('cashout_settle'), ('cashouts_effects_resume'), ('cashout_unanswered'), ('cashouts_to_check'), ('cashout_alert_clear'),
           ('cashout_admin_decide'), ('cashout_admin_not_sent'), ('payment_release'), ('payment_review_close'), ('finance_admin_waiting'), ('task_deferred_record')
),
fns AS (
    SELECT p.oid, p.proname::text AS nom, p.prosrc, p.prosecdef, p.proconfig
      FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace WHERE n.nspname = 'public'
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
    SELECT '2. seconde transaction : le blocage est gardé par la base',
           EXISTS (SELECT 1 FROM pg_trigger WHERE tgrelid = 'public.cashouts'::regclass AND tgname = 'trg_cashouts_second_transaction_guard' AND tgenabled = 'O')
           AND EXISTS (SELECT 1 FROM fns WHERE nom = 'cashout_second_transaction' AND prosrc LIKE '%''SECONDE_TRANSACTION''%'), 'déclencheur sur public.cashouts'
    UNION ALL
    SELECT '2. deux « Renvoyer » : l''envoi relu est comparé sous verrou',
           EXISTS (SELECT 1 FROM fns WHERE nom = 'cashout_admin_decide' AND prosrc LIKE '%seen_attempt%' AND prosrc LIKE '%STALE_ATTEMPT%'), 'cashout_admin_decide'
    UNION ALL
    SELECT '2. « Constater non versé » refusé si une transaction est connue',
           EXISTS (SELECT 1 FROM fns WHERE nom = 'cashout_admin_not_sent' AND prosrc LIKE '%cashout_alerts%'), 'cashout_admin_not_sent'
    UNION ALL
    SELECT '3. un paiement à vérifier ne s''annule pas',
           EXISTS (SELECT 1 FROM fns WHERE nom = 'payment_release' AND prosrc LIKE '%''UNDER_REVIEW''%'), 'payment_release'
    UNION ALL
    SELECT '4. table interne : ' || t.nom || ' : RLS active, aucune règle, lecture du serveur seul',
           EXISTS (SELECT 1 FROM pg_class WHERE oid = to_regclass('public.' || t.nom) AND relrowsecurity)
           AND NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = t.nom)
           AND NOT EXISTS (SELECT 1 FROM information_schema.role_table_grants g
                            WHERE g.table_schema = 'public' AND g.table_name = t.nom
                              AND (g.grantee IN ('anon', 'authenticated', 'PUBLIC') OR (g.grantee = 'service_role' AND g.privilege_type <> 'SELECT')))
           AND EXISTS (SELECT 1 FROM information_schema.role_table_grants g
                        WHERE g.table_schema = 'public' AND g.table_name = t.nom AND g.grantee = 'service_role' AND g.privilege_type = 'SELECT'),
           'public.' || t.nom
      FROM (VALUES ('cashout_alerts'), ('task_watch'), ('payment_watch')) AS t(nom)
    UNION ALL
    SELECT '5. avis aux administrateurs : ' || x.t,
           EXISTS (SELECT 1 FROM public.notification_types nt WHERE nt.type = x.t AND nt.audience = 'ADMIN' AND nt.admin_permission = 'refunds.manage'
                                                               AND nt.channels @> ARRAY['IN_APP', 'PUSH', 'EMAIL']),
           'cloche, notification, email ; droit refunds.manage'
      FROM (VALUES ('ADMIN_CASHOUT_OUTCOME_CONFLICT'), ('ADMIN_PAYMENT_TASK_LATE')) AS x(t)
    UNION ALL
    SELECT '6. pour information : ' || i.quoi, true, i.combien FROM (
        SELECT 'versements incertains avec identifiant (relus par le nouveau code)' AS quoi, count(*) || ' versement(s)' AS combien
          FROM public.cashouts WHERE status = 'INCERTAIN' AND samirpay_transaction_id IS NOT NULL AND NOT simulated
        UNION ALL
        SELECT 'paiements à vérifier (à clore dans « Versements à reprendre »)', count(*) || ' paiement(s)' FROM public.payment_watch WHERE review_at IS NOT NULL
    ) i
)
SELECT point, CASE WHEN ok THEN 'OK' ELSE 'ÉCHEC' END AS statut, detail FROM checks ORDER BY point;

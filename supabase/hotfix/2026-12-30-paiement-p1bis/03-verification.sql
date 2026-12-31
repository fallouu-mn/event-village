-- ============================================================================
-- EVENT VILLAGE — LOT P1-BIS (POINTS D'ARGENT LAISSÉS PAR P1) — 03 : VÉRIFICATION (LECTURE SEULE) — À EXÉCUTER APRÈS LES MIGRATIONS
--   20270317000001_lp1bis_versements.sql et 20270317000002_lp1bis_paiements.sql
-- ============================================================================
-- Une ligne par point : point | statut (OK / ÉCHEC) | detail. Toutes les lignes doivent dire OK.
-- Une seule instruction SELECT (l'éditeur SQL n'affiche que le dernier résultat). Rien n'est écrit.
-- Le point 1 compare le texte entier de chaque fonction du lot (empreinte md5, retours chariot mis à part) à celui des deux fichiers, et ses
-- droits : un contrôle retiré, un avis coupé ou une fonction ouverte aux sessions donne ÉCHEC. Le point 6 informe (toujours OK) : il compte
-- ce que le nouveau code va traiter ou montrer. Après un lot suivant qui redéfinit une de ces fonctions, ce script ne sert plus.
-- ============================================================================

WITH
attendues(schema, nom, empreinte) AS (
    VALUES ('private', 'cashout_alerts_close', '106b52775e382c6dfe402e5cf55f878e'),
           ('private', 'cashout_transaction_taken', '4d7e797d917b088acdd985aeba2add30'),
           ('public', 'cashouts_known_transactions', 'c4e056f31a8b81a75e1659b553b22c08'),
           ('private', 'cashout_second_transaction_guard', 'bedb91bd136be6034a44368dbf50095e'),
           ('public', 'cashout_second_transaction', 'df9ea95012848e7b87dd929b4ddb8781'),
           ('private', 'cashout_outcome_conflict', '6692e6f10148d4d16d4c47bb42dc4297'),
           ('public', 'cashout_unanswered', 'a327fd6d7fd873f1b83cbaa8f3de5bd6'),
           ('public', 'cashout_settle', '747b50a74e204660a740bdb0c512e06f'),
           ('public', 'cashouts_effects_resume', '249e9dc2d3c2eeab863f1d9b2f7eda26'),
           ('public', 'notif_cashouts_notify', '1e8b1841cb0a4a59f74b2e702520d8cb'),
           ('public', 'cashouts_to_check', 'db77f7ffd4f1cffe4f13d035f6714117'),
           ('public', 'cashout_alert_clear', 'f7eeb37e84e3e3c7ad3f6a9c7fc4e2fd'),
           ('public', 'cashout_admin_decide', '93b5ad31772c5ea33f5d06866bcc69a7'),
           ('public', 'cashout_admin_not_sent', 'e567a54e37a0cd6fd63b204ac72c56e3'),
           ('public', 'cashout_admin_repay', '3203cc478126b569225735632d3e1776'),
           ('public', 'payment_release', '8b64a53f9b608d9884d1d1fb3a70bf19'),
           ('private', 'payment_review_restore_items', 'b42ec4f85a0ee24a81e039e114c5f48d'),
           ('public', 'payment_review_close', 'b745a0eb5f92cd245d01c0ed7f28e621'),
           ('public', 'finance_admin_waiting', '481811b5d5d6f9db6de814921f0ec107'),
           ('public', 'task_deferred_record', '5e85e12264292d139c45219840822229')
),
fns AS (
    SELECT n.nspname::text AS schema, p.oid, p.proname::text AS nom, md5(replace(p.prosrc, E'\r', '')) AS empreinte, p.prosecdef, p.proconfig
      FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace WHERE n.nspname IN ('public', 'private')
),
checks(point, ok, detail) AS (
    SELECT '1. fonction conforme au fichier, ' || CASE a.schema WHEN 'public' THEN 'réservée au serveur' ELSE 'interne à la base' END || ' : ' || a.schema || '.' || a.nom,
           count(f.oid) = 1
           AND COALESCE(bool_and(f.empreinte = a.empreinte AND f.prosecdef AND f.proconfig = ARRAY['search_path=public']
                        AND has_function_privilege('service_role', f.oid, 'EXECUTE') = (a.schema = 'public')
                        AND NOT has_function_privilege('anon', f.oid, 'EXECUTE')
                        AND NOT has_function_privilege('authenticated', f.oid, 'EXECUTE')), false),
           CASE count(f.oid) WHEN 0 THEN 'fonction absente'
                ELSE count(f.oid) || ' définition(s) ; texte ' || CASE WHEN bool_and(f.empreinte = a.empreinte) THEN 'conforme' ELSE 'différent du fichier' END END
      FROM attendues a LEFT JOIN fns f ON f.schema = a.schema AND f.nom = a.nom GROUP BY a.schema, a.nom
    UNION ALL
    SELECT '2. seconde transaction : le blocage est gardé par la base',
           EXISTS (SELECT 1 FROM pg_trigger t WHERE t.tgrelid = 'public.cashouts'::regclass AND t.tgname = 'trg_cashouts_second_transaction_guard' AND t.tgenabled = 'O'
                      AND pg_get_triggerdef(t.oid) LIKE '%BEFORE UPDATE ON public.cashouts FOR EACH ROW WHEN ((old.blocked_reason = ''SECONDE_TRANSACTION''::text)) EXECUTE FUNCTION private.cashout_second_transaction_guard()'),
           'déclencheur sur public.cashouts'
    UNION ALL
    SELECT '3. avis des versements : le déclencheur existant appelle la fonction du lot',
           EXISTS (SELECT 1 FROM pg_trigger t WHERE t.tgrelid = 'public.cashouts'::regclass AND NOT t.tgisinternal AND t.tgenabled = 'O'
                      AND t.tgfoid = to_regprocedure('public.notif_cashouts_notify()')), 'déclencheur sur public.cashouts'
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

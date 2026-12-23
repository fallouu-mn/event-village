-- ============================================================================
-- EVENT VILLAGE — LOT B3 (C1, FUITES INTERNES) — 03 : VÉRIFICATION (LECTURE SEULE) — À EXÉCUTER APRÈS LES MIGRATIONS
--   20270314000001_lb3_payeur.sql, 20270314000002_lb3_colonnes.sql et 20270314000003_lb3_journal.sql
-- ============================================================================
-- Une ligne par point : point | statut (OK / ÉCHEC) | detail. Toutes les lignes doivent dire OK.
-- Une seule instruction SELECT (l'éditeur SQL n'affiche que le dernier résultat). Rien n'est écrit.
-- ============================================================================

WITH
-- Colonnes fermées par le lot, et une colonne de la même table qui doit rester lisible
fermees(t, col, temoin) AS (
    VALUES
        ('hall_reservations', 'commission_rate', 'total_amount'), ('hall_reservations', 'cancelled_by', 'total_amount'),
        ('table_reservations', 'commission_rate', 'total_amount'), ('table_reservations', 'cancelled_by', 'total_amount'),
        ('table_reservations', 'onsite_recorded_by', 'total_amount'),
        ('orders', 'commission_rate', 'cancel_reason'), ('orders', 'refund_payer', 'cancel_reason'),
        ('orders', 'partner_fault', 'cancel_reason'), ('orders', 'code_hash', 'cancel_reason'),
        ('products', 'regulated_admin', 'is_regulated'), ('products', 'regulated_checked_by', 'is_regulated'),
        ('products', 'regulated_checked_at', 'is_regulated'),
        ('ticket_transfers', 'claim_token_hash', 'status'),
        ('event_status_history', 'actor_id', 'reason'),
        ('withdrawals', 'processed_by', 'net_amount'),
        ('referral_commissions', 'eligible_net_revenue', 'amount'), ('referral_commissions', 'uncapped_amount', 'amount'),
        ('partner_subscriptions', 'granted_by', 'ends_at'),
        ('promotion_orders', 'granted_by', 'status'),
        ('sponsored_promotions', 'admin_notes', 'status'), ('sponsored_promotions', 'reviewed_by', 'status')
),
fns AS (
    SELECT n.nspname || '.' || p.proname AS nom, p.prosrc FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
     WHERE n.nspname IN ('public', 'private')
),
marque(texte) AS (VALUES (' \(remboursement à la charge (de l’établissement|d’Event Village)\)')),
-- Mention coupée par la limite de 300 caractères du motif : la fin du texte est le début exact d'une des deux mentions
mentions(m) AS (VALUES (' (remboursement à la charge de l’établissement)'), (' (remboursement à la charge d’Event Village)')),
checks(point, ok, detail) AS (
    SELECT '1. colonnes fermées : ' || f.t,
           bool_and(NOT has_column_privilege('authenticated', 'public.' || f.t, f.col, 'SELECT')
                    AND NOT has_column_privilege('anon', 'public.' || f.t, f.col, 'SELECT')
                    AND has_column_privilege('service_role', 'public.' || f.t, f.col, 'SELECT'))
           AND bool_and(has_column_privilege('authenticated', 'public.' || f.t, f.temoin, 'SELECT')),
           string_agg(f.col, ', ' ORDER BY f.col) || ' ; toujours lisible : ' || min(f.temoin)
      FROM fermees f GROUP BY f.t
    UNION ALL
    SELECT '2. halls : aucune règle, RLS active, aucune lecture directe',
           NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'halls')
           AND (SELECT relrowsecurity FROM pg_class WHERE oid = 'public.halls'::regclass)
           AND NOT has_any_column_privilege('authenticated', 'public.halls', 'SELECT') AND NOT has_any_column_privilege('anon', 'public.halls', 'SELECT'),
           'étape 6'
    UNION ALL
    SELECT '2. nombre de règles : 45 dans public, 1 dans storage',
           count(*) FILTER (WHERE schemaname = 'public') = 45 AND count(*) FILTER (WHERE schemaname = 'storage') = 1,
           'public ' || count(*) FILTER (WHERE schemaname = 'public') || ', storage ' || count(*) FILTER (WHERE schemaname = 'storage')
      FROM pg_policies
    UNION ALL
    SELECT '3. motif sans le payeur : ' || x.nom,
           (SELECT count(*) FROM fns WHERE fns.nom = x.nom) = 1
           AND NOT EXISTS (SELECT 1 FROM fns WHERE fns.nom = x.nom AND prosrc LIKE '%remboursement à la charge%'), 'une définition, texte absent'
      FROM (VALUES ('public.order_admin_cancel'), ('public.order_absence_decide')) AS x(nom)
    UNION ALL
    SELECT '3. le journal garde le payeur', EXISTS (SELECT 1 FROM fns WHERE nom = 'private.order_close_apply' AND prosrc LIKE '%jsonb_build_object(''payer'', v_payer) ELSE%'), 'private.order_close_apply'
    UNION ALL
    SELECT '3. avis : le payeur seulement pour l''établissement', EXISTS (SELECT 1 FROM fns WHERE nom = 'public.order_notify' AND prosrc LIKE '%ARRAY[''payer'', ''partner_amount'']%'), 'public.order_notify'
    UNION ALL
    SELECT '4. commandes : aucun motif avec le payeur', count(*) = 0, count(*) || ' ligne(s)'
      FROM public.orders o, marque m WHERE o.cancel_origin = 'EVENT_VILLAGE' AND o.cancel_reason ~ (m.texte || '$')
    UNION ALL
    SELECT '4. historique des commandes : aucune note avec le payeur', count(*) = 0, count(*) || ' ligne(s)'
      FROM public.order_state_history h JOIN public.orders o ON o.id = h.order_id, marque m WHERE o.cancel_origin = 'EVENT_VILLAGE' AND h.note ~ m.texte
    UNION ALL
    SELECT '4. avis des clients : ni payeur, ni part reprise', count(*) = 0, count(*) || ' ligne(s)'
      FROM public.notifications n, marque m
     WHERE n.metadata ? 'order_id' AND n.metadata->>'recipient_role' = 'CLIENT'
       AND (n.metadata ?| ARRAY['payer', 'partner_amount'] OR n.content ~ m.texte OR n.metadata->>'reason' ~ m.texte)
    UNION ALL
    SELECT '4. avis des clients en attente : ni payeur, ni part reprise', count(*) = 0, count(*) || ' ligne(s)'
      FROM public.notification_outbox b, marque m
     WHERE b.template_data ? 'order_id' AND b.template_data->>'recipient_role' = 'CLIENT'
       AND (b.template_data ?| ARRAY['payer', 'partner_amount'] OR b.template_data->>'reason' ~ m.texte)
    UNION ALL
    SELECT '4. commandes : aucune mention coupée à 300 caractères', count(*) = 0, count(*) || ' ligne(s)'
      FROM public.orders o
     WHERE o.cancel_origin = 'EVENT_VILLAGE' AND length(o.cancel_reason) = 300
       AND EXISTS (SELECT 1 FROM mentions WHERE starts_with(m, substring(o.cancel_reason from ' \(remboursement[^()]*$')))
    UNION ALL
    SELECT '4. historique des commandes : aucune mention coupée à 300 caractères', count(*) = 0, count(*) || ' ligne(s)'
      FROM public.order_state_history h JOIN public.orders o ON o.id = h.order_id
     WHERE o.cancel_origin = 'EVENT_VILLAGE' AND length(h.note) = 300
       AND EXISTS (SELECT 1 FROM mentions WHERE starts_with(m, substring(h.note from ' \(remboursement[^()]*$')))
    UNION ALL
    SELECT '4. avis des clients : aucune mention coupée, ni dans le texte ni dans sa copie', count(*) = 0, count(*) || ' ligne(s)'
      FROM public.notifications n
     WHERE n.metadata ? 'order_id' AND n.metadata->>'recipient_role' = 'CLIENT'
       AND EXISTS (SELECT 1 FROM mentions
                    WHERE (length(n.metadata->>'reason') = 300 AND starts_with(m, substring(n.metadata->>'reason' from ' \(remboursement[^()]*$')))
                       OR starts_with(m, substring(n.content from ' \(remboursement[^().]*(?=\.|$)')))
    UNION ALL
    SELECT '4. avis des clients en attente : aucune mention coupée', count(*) = 0, count(*) || ' ligne(s)'
      FROM public.notification_outbox b
     WHERE b.template_data ? 'order_id' AND b.template_data->>'recipient_role' = 'CLIENT' AND length(b.template_data->>'reason') = 300
       AND EXISTS (SELECT 1 FROM mentions WHERE starts_with(m, substring(b.template_data->>'reason' from ' \(remboursement[^()]*$')))
    UNION ALL
    SELECT '4. fonctions de nettoyage retirées', NOT EXISTS (SELECT 1 FROM fns WHERE nom IN ('private.order_payer_cleanup', 'private.order_payer_strip')),
           'private.order_payer_cleanup, private.order_payer_strip'
    UNION ALL
    SELECT '5. journal : noms courts effacés, valeurs true, false et null protégées',
           EXISTS (SELECT 1 FROM fns WHERE nom = 'public.audit_logs_pseudonymize' AND prosrc LIKE '%private.journal_scrub(%' AND prosrc NOT LIKE '%''gi'')::jsonb%')
           AND (SELECT count(*) FROM fns WHERE nom IN ('private.journal_scrub', 'private.journal_term_pattern', 'private.journal_term_text')) = 3,
           'public.audit_logs_pseudonymize et trois aides'
)
SELECT point, CASE WHEN ok THEN 'OK' ELSE 'ÉCHEC' END AS statut, detail FROM checks ORDER BY point;

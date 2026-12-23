-- ============================================================================
-- EVENT VILLAGE — LOT B1 (C1, LECTURE DIRECTE) — 03 : VÉRIFICATION (LECTURE SEULE) — À EXÉCUTER APRÈS LES MIGRATIONS
--   20270312000001_lc1_temps_reel.sql et 20270312000002_lc1_fermeture.sql
-- ============================================================================
-- Une ligne par point : point | statut (OK / ÉCHEC) | detail. Toutes les lignes doivent dire OK.
-- Une seule instruction SELECT (l'éditeur SQL n'affiche que le dernier résultat). Rien n'est écrit.
-- Avant le lot : 52 règles (51 dans public, 1 dans storage), dont 37 ouvertes à l'administration.
-- Après le lot : 47 règles (46 dans public, 1 dans storage), dont 6 ouvertes à l'administration, chacune avec un droit.
-- Depuis le lot B3 (20270314000002_lb3_colonnes.sql, règle de halls sans effet retirée) : 46 règles, 45 dans public.
-- ============================================================================

WITH
regles AS (
    SELECT schemaname, tablename, policyname, cmd, schemaname || '.' || tablename || ' / ' || policyname AS nom,
           COALESCE(qual, '') || ' ' || COALESCE(with_check, '') AS texte
      FROM pg_policies
),
fns AS (
    SELECT p.proname, p.prosecdef, p.provolatile, COALESCE(array_to_string(p.proconfig, ' '), '') AS config, p.prosrc,
           has_function_privilege('anon', p.oid, 'EXECUTE') AS anon_exec,
           has_function_privilege('authenticated', p.oid, 'EXECUTE') AS auth_exec
      FROM pg_proc p
     WHERE p.pronamespace = 'public'::regnamespace AND p.prokind = 'f'
),
-- Les six règles du temps réel, et ce que chacune doit demander
temps_reel(nom, marque) AS (
    VALUES
        ('public.admin_signals / admin_signals_admin_read', 'ELSE false'),
        ('public.controller_shifts / controller_shifts_admin_select', 'admin_session_can(''events.read'''),
        ('public.event_status_history / event_status_history_read', 'admin_session_can(''events.read'''),
        ('public.scan_incidents / scan_incidents_owner_admin_select', 'admin_session_can(''events.read'''),
        ('public.ticket_categories / ticket_categories_read_public', 'admin_session_can(''events.read'''),
        ('public.ticket_scans / ticket_scans_owner_admin_select', 'admin_session_can(''events.read''')
),
-- admin_signals : pour chaque droit, les types de signaux qu'il ouvre, et eux seuls (ordre alphabétique)
droits_signaux(droit, types) AS (
    VALUES
        ('events.read', 'EVENT_SUBMITTED'),
        ('notifications.read', 'NOTIFICATION_FAILED, SMS_DAILY_THRESHOLD, SMS_FORECAST, SMS_OPTIONAL_80'),
        ('partners.read', 'PARTNER_REGISTERED'),
        ('refunds.manage', 'REFUND_TO_RETRY')
),
signaux AS (
    SELECT m[1] AS type, m[2] AS droit
      FROM regles r, regexp_matches(r.texte, 'WHEN ''([A-Z0-9_]+)''[^W]*admin_session_can\(''([a-z_.]+)''', 'g') AS m
     WHERE r.nom = 'public.admin_signals / admin_signals_admin_read'
),
-- Toute règle qui s'ouvre à l'administration. is_controller() répond vrai aussi pour un administrateur : elle compte, sauf
-- dans tickets_read avec l'affectation nominative à l'événement (retirée du texte avant la recherche)
ouvertes AS (
    SELECT nom FROM (
        SELECT nom, CASE WHEN nom = 'public.tickets / tickets_read'
                         THEN regexp_replace(texte, '(public\.)?is_controller\(\) AND (public\.)?controller_assignment_active\(event_id\)', '')
                         ELSE texte END AS texte
          FROM regles) r
     WHERE texte ~ '(is_admin|is_superadmin|is_controller|admin_can|admin_session_can|has_admin_permission|auth_user_role)\s*\('
        OR texte ~ '''(ADMIN|SUPERADMIN)''' OR texte ~ '\madmin_permissions\M'
),
-- Les cinq règles retirées sans remplaçante
retirees(nom) AS (
    VALUES ('public.platform_settings / platform_settings_read'), ('public.audit_logs / audit_logs_superadmin_read'),
           ('public.payments / payments_read'), ('public.refunds / refunds_read'),
           ('public.event_cancellations / event_cancellations_select')
),
-- Les tables qu'aucune règle n'ouvre plus en lecture directe
fermees(tablename) AS (
    VALUES ('platform_settings'), ('audit_logs'), ('payments'), ('refunds'), ('event_cancellations')
),
-- Lectures dont dépendent la connexion, les billets et les écrans : la branche gardée
gardees(point, nom, marque) AS (
    VALUES
        ('connexion : chacun lit sa ligne de users', 'public.users / users_select_policy', 'auth.uid()'),
        ('connexion : chacun lit ses rôles', 'public.user_roles / user_roles_select_own', 'auth.uid()'),
        ('billets : le porteur lit les siens', 'public.tickets / tickets_read', 'user_id = auth.uid()'),
        ('billets : le contrôleur lit ceux de son affectation', 'public.tickets / tickets_read', 'controller_assignment_active('),
        ('transferts : expéditeur et destinataire', 'public.ticket_transfers / ticket_transfers_select', 'to_user_id = auth.uid()'),
        ('catégories de billets : le public, vendues en ligne', 'public.ticket_categories / ticket_categories_read_public', 'sale_online'),
        ('catégories de billets : le propriétaire', 'public.ticket_categories / ticket_categories_read_public', 'ticket_category_private_read('),
        ('événements publics', 'public.events / events_read_public', 'PUBLIE'),
        ('événements : le propriétaire', 'public.events / events_read_public', 'is_partner_owner('),
        ('justificatifs : la partenaire lit les siens', 'storage.objects / partner_documents_select_own_or_admin', 'foldername('),
        ('réservations de salle : le client', 'public.hall_reservations / hall_reservations_read', 'client_id = auth.uid()'),
        ('réservations de table : le client', 'public.table_reservations / table_reservations_read', 'client_id = auth.uid()'),
        ('retraits : leur auteur', 'public.withdrawals / withdrawals_read', 'user_id = auth.uid()'),
        ('produits publics', 'public.products / products_read', 'product_public(')
),
checks(point, ok, detail) AS (
    SELECT '1. nombre de règles : 45 dans public, 1 dans storage',
           count(*) FILTER (WHERE schemaname = 'public') = 45 AND count(*) FILTER (WHERE schemaname = 'storage') = 1,
           'public ' || count(*) FILTER (WHERE schemaname = 'public') || ', storage ' || count(*) FILTER (WHERE schemaname = 'storage')
      FROM regles
    UNION ALL
    SELECT '2. règles ouvertes à l''administration : les six du temps réel, et aucune autre',
           (SELECT count(*) FROM ouvertes) = 6 AND NOT EXISTS (SELECT 1 FROM ouvertes o WHERE o.nom NOT IN (SELECT t.nom FROM temps_reel t)),
           (SELECT count(*) || ' : ' || COALESCE(string_agg(nom, ', ' ORDER BY nom), 'aucune') FROM ouvertes)
    UNION ALL
    SELECT '2. plus aucune règle n''appelle is_admin()',
           NOT EXISTS (SELECT 1 FROM regles WHERE texte ~ '\mis_admin\s*\('),
           (SELECT COALESCE(string_agg(nom, ', ' ORDER BY nom), 'aucune') FROM regles WHERE texte ~ '\mis_admin\s*\(')
    UNION ALL
    SELECT '3. temps réel : ' || t.nom, COALESCE(bool_or(position(t.marque IN r.texte) > 0), FALSE), 'demande ' || t.marque
      FROM temps_reel t LEFT JOIN regles r ON r.nom = t.nom GROUP BY t.nom, t.marque
    UNION ALL
    SELECT '3. temps réel : signaux ouverts par ' || d.droit,
           COALESCE((SELECT string_agg(s.type, ', ' ORDER BY s.type COLLATE "C") FROM signaux s WHERE s.droit = d.droit), '') = d.types,
           COALESCE((SELECT string_agg(s.type, ', ' ORDER BY s.type COLLATE "C") FROM signaux s WHERE s.droit = d.droit), 'aucun')
      FROM droits_signaux d
    UNION ALL
    SELECT '3. temps réel : les retraits à vérifier (CASHOUT_UNCERTAIN) au super-admin seul',
           EXISTS (SELECT 1 FROM regles WHERE nom = 'public.admin_signals / admin_signals_admin_read' AND texte ~ 'CASHOUT_UNCERTAIN''[^W]*is_superadmin'),
           'admin_signals'
    UNION ALL
    SELECT '4. règle retirée : ' || x.nom, NOT EXISTS (SELECT 1 FROM regles r WHERE r.nom = x.nom), 'absente'
      FROM retirees x
    UNION ALL
    SELECT '4. RLS active et aucune règle : ' || f.tablename,
           COALESCE((SELECT c.relrowsecurity FROM pg_class c WHERE c.oid = to_regclass('public.' || f.tablename)), FALSE)
           AND NOT EXISTS (SELECT 1 FROM regles r WHERE r.schemaname = 'public' AND r.tablename = f.tablename),
           'aucune lecture directe'
      FROM fermees f
    UNION ALL
    SELECT '5. branche gardée, ' || g.point, COALESCE(bool_or(position(g.marque IN r.texte) > 0), FALSE), g.nom
      FROM gardees g LEFT JOIN regles r ON r.nom = g.nom GROUP BY g.point, g.nom
    UNION ALL
    SELECT '6. admin_session_can : compte actif, code, droit ; lecture seule, search_path fixé',
           count(*) = 1 AND COALESCE(bool_and(prosecdef AND provolatile = 's' AND config LIKE '%search_path=public%' AND anon_exec AND auth_exec
               AND prosrc LIKE '%ACTIF%' AND prosrc LIKE '%admin_session_code_valid()%' AND prosrc LIKE '%admin_can(auth.uid(), p_permission)%'), FALSE),
           count(*) || ' définition'
      FROM fns WHERE proname = 'admin_session_can'
    UNION ALL
    SELECT '6. ticket_category_private_read : le propriétaire seulement',
           count(*) = 1 AND COALESCE(bool_and(prosrc LIKE '%is_partner_owner(e.partner_id)%' AND prosrc !~ '\m(is_admin|admin_session_can)\s*\(' AND config LIKE '%search_path=public%'), FALSE),
           count(*) || ' définition'
      FROM fns WHERE proname = 'ticket_category_private_read'
    UNION ALL
    SELECT '6. product_owner_or_admin : la partenaire propriétaire seulement',
           count(*) = 1 AND COALESCE(bool_and(prosrc !~ '\mis_admin\s*\(' AND prosrc LIKE '%pa.user_id = auth.uid()%' AND config LIKE '%search_path=public%'), FALSE),
           count(*) || ' définition'
      FROM fns WHERE proname = 'product_owner_or_admin'
)
SELECT point, CASE WHEN ok THEN 'OK' ELSE 'ÉCHEC' END AS statut, detail FROM checks ORDER BY point;

-- ============================================================================
-- EVENT VILLAGE — LOT « DROITS ADMIN — A » — 03 : VÉRIFICATION (LECTURE SEULE) — À EXÉCUTER APRÈS LES MIGRATIONS
--   20270310000001_ldroa_droits.sql, 20270310000002_ldroa_evenements.sql,
--   20270310000003_ldroa_argent.sql et 20270310000004_ldroa_comptes.sql
-- ============================================================================
-- Une ligne par point : point | statut (OK / ÉCHEC) | detail. Toutes les lignes doivent dire OK.
-- Une seule instruction SELECT (l'éditeur SQL n'affiche que le dernier résultat). Rien n'est écrit.
-- ============================================================================

WITH
fns AS (
    SELECT n.nspname || '.' || p.proname AS nom, n.nspname, p.proname, p.prosecdef,
           COALESCE(array_to_string(p.proconfig, ' '), '') AS config, p.prosrc,
           has_function_privilege('anon', p.oid, 'EXECUTE') AS anon_exec,
           has_function_privilege('authenticated', p.oid, 'EXECUTE') AS auth_exec,
           has_function_privilege('service_role', p.oid, 'EXECUTE') AS service_exec
      FROM pg_proc p
      JOIN pg_namespace n ON n.oid = p.pronamespace
     WHERE n.nspname IN ('public', 'private') AND p.prokind = 'f'
),
-- Une marque propre à ce lot dans le corps de chaque fonction redéfinie ou créée
attendues(point, nom, marque) AS (
    VALUES
        ('C2 écart de caisse', 'public.shift_discrepancy_validate', 'ADMIN_CANNOT_VALIDATE'),
        ('C2 écart de caisse, partenaire suspendu', 'public.shift_discrepancy_validate', 'PARTNER_NOT_SUSPENDED'),
        ('C3 retrait à reprendre', 'public.cashout_admin_decide', 'withdrawal_decision_notice'),
        ('C3 retrait constaté non versé', 'public.cashout_admin_not_sent', 'withdrawal_decision_notice'),
        ('C3 avis au bénéficiaire', 'private.withdrawal_decision_notice', 'WITHDRAWAL_DECIDED_BY_ADMIN'),
        ('C4 rôles des comptes', 'public.user_roles_set', 'PARTNER_ROLE_FOLLOWS_SHEET'),
        ('C6 document d''un client', 'public.admin_document_open', 'CLIENT_DOCUMENT_OPENED'),
        ('C7 suppression d''un compte', 'public.admin_account_deletion_check', 'ACCOUNT_NOT_FREE'),
        ('C8a annulation d''une commande', 'public.order_admin_cancel', 'PAYER_REQUIRED'),
        ('C8a jugement d''une absence', 'public.order_absence_decide', 'PAYER_REQUIRED'),
        ('C8b espèces rendues', 'public.event_cash_refund_mark_admin', 'INJOIGNABLE'),
        ('M3 avis masqué', 'public.admin_partner_review_hide', 'review_hidden_notice'),
        ('M3 avis d''un lieu masqué', 'public.admin_venue_review_hide', 'review_hidden_notice'),
        ('M3 réponse masquée', 'public.admin_review_reply_hide', 'review_hidden_notice'),
        ('M5 lecture d''un droit', 'public.has_admin_permission', 'admin_can'),
        ('M5 droit des campagnes', 'private.campaign_is_manager', 'admin_can'),
        ('M5 destinataires de l''administration', 'public.notif_admin_recipients', 'admin_can'),
        ('M6 consultations au journal', 'public.admin_consultation_log', 'audit_logs'),
        ('M7 annulation d''un événement', 'public.event_cancel', 'PARTNER_REASON_REQUIRED'),
        ('M8 auteur du journal', 'private.audit_actor', 'x-ev-actor'),
        ('M8 journal automatique', 'public.audit_log_changes', 'private.audit_actor'),
        ('Q3 remboursement d''un billet', 'public.ticket_refund_request', 'REFUND_MOTIVE_REQUIRED'),
        ('Q3 réservation de salle', 'public.hall_reservation_cancel', 'REFUND_MOTIVE_REQUIRED'),
        ('Q3 réservation de table', 'public.table_reservation_cancel', 'REFUND_MOTIVE_REQUIRED'),
        ('Q9 export des participants', 'public.participants_export', 'SUPERADMIN_ONLY'),
        ('Q9 export inscrit au journal', 'public.participants_export', 'PARTICIPANTS_EXPORTED'),
        ('I-1 fermeture de la fiche d''un compte supprimé', 'public.account_partner_close', 'PARTNER_CLOSED_WITH_ACCOUNT'),
        ('I-3 événement annulé : auteur nommé', 'public.notif_event_status_changed', '''by'', ''ADMIN'''),
        ('I-3 livraison annulée : auteur nommé', 'public.order_notify', '{data,by}'),
        ('I-3 offre donnée : auteur nommé', 'public.admin_subscription_grant', '''by'', ''ADMIN'''),
        ('Mineur 1 porteur qui est aussi administrateur', 'public.ticket_refund_request', 'v_is_holder AND COALESCE(p_reason'),
        ('Mineur 2 faute de l''établissement jamais supposée', 'public.order_admin_cancel', 'FAULT_REQUIRED'),
        ('Mineur 3 annulation d''une commande', 'public.order_cancel', 'admin_can'),
        ('Mineur 4 campagne suspendue', 'public.campaign_control', 'CAMPAIGN_SUSPENDED_BY_ADMIN'),
        ('Mineur 6 espèces encore à rendre', 'public.admin_account_deletion_check', 'CASH_REFUND_DUE')
),
serveur(nom) AS (
    SELECT DISTINCT nom FROM attendues WHERE nom LIKE 'public.%' AND nom NOT IN ('public.has_admin_permission', 'public.audit_log_changes', 'public.notif_event_status_changed')
),
avis(type) AS (
    VALUES ('WITHDRAWAL_DECIDED_BY_ADMIN'), ('TICKET_REFUNDED_BY_ADMIN'), ('PARTICIPANTS_EXPORTED_BY_ADMIN'), ('REVIEW_HIDDEN_BY_ADMIN'), ('SHIFT_DISCREPANCY_VALIDATED_BY_ADMIN'),
           ('CAMPAIGN_SUSPENDED_BY_ADMIN')
),
checks(point, ok, detail) AS (
    SELECT '1. ' || a.point, COALESCE(bool_and(f.prosrc LIKE '%' || a.marque || '%'), FALSE) AND count(f.nom) = 1,
           a.nom || CASE count(f.nom) WHEN 0 THEN ' : absente' WHEN 1 THEN '' ELSE ' : définie plusieurs fois' END
      FROM attendues a LEFT JOIN fns f ON f.nom = a.nom
     GROUP BY a.point, a.nom
    UNION ALL
    SELECT '2. fonctions du serveur : exécutables par service_role seulement',
           (SELECT count(*) FROM fns f JOIN serveur s USING (nom)) = (SELECT count(*) FROM serveur)
           AND NOT EXISTS (SELECT 1 FROM fns f JOIN serveur s USING (nom) WHERE f.anon_exec OR f.auth_exec OR NOT f.service_exec),
           (SELECT COALESCE(string_agg(f.nom, ', ' ORDER BY f.nom), 'aucune en défaut') FROM fns f JOIN serveur s USING (nom) WHERE f.anon_exec OR f.auth_exec OR NOT f.service_exec)
    UNION ALL
    SELECT '2. aides internes : exécutables ni par anon ni par authenticated',
           NOT EXISTS (SELECT 1 FROM fns WHERE nspname = 'private' AND (anon_exec OR auth_exec)
                          AND proname IN ('admin_is_super', 'admin_password_fresh', 'audit_actor', 'review_hidden_notice', 'admin_refund_reason_ok', 'withdrawal_decision_notice')),
           (SELECT string_agg(proname, ', ' ORDER BY proname) FROM fns WHERE nspname = 'private'
               AND proname IN ('admin_is_super', 'admin_password_fresh', 'audit_actor', 'review_hidden_notice', 'admin_refund_reason_ok', 'withdrawal_decision_notice'))
    UNION ALL
    SELECT '2. search_path fixé sur chaque fonction du lot',
           NOT EXISTS (SELECT 1 FROM fns f JOIN attendues a USING (nom) WHERE f.config NOT LIKE '%search_path=%'),
           (SELECT COALESCE(string_agg(f.nom, ', '), 'aucune en défaut') FROM fns f JOIN attendues a USING (nom) WHERE f.config NOT LIKE '%search_path=%')
    UNION ALL
    SELECT '3. I1 : l''administration ne publie ni ne termine un événement',
           NOT EXISTS (SELECT 1 FROM public.event_status_transitions
                        WHERE actor_kind = 'ADMIN' AND ((from_status::text = 'VALIDE' AND to_status::text = 'PUBLIE') OR (from_status::text = 'PUBLIE' AND to_status::text = 'TERMINE'))),
           (SELECT string_agg(from_status || ' → ' || to_status, ', ' ORDER BY from_status::text, to_status::text) FROM public.event_status_transitions WHERE actor_kind = 'ADMIN')
    UNION ALL
    SELECT '3. I1 : réactiver un événement demande un motif',
           (SELECT count(*) = 1 AND bool_and(reason_required) FROM public.event_status_transitions
             WHERE actor_kind = 'ADMIN' AND from_status::text = 'SUSPENDU' AND to_status::text = 'PUBLIE'),
           'SUSPENDU → PUBLIE par l''administration'
    UNION ALL
    SELECT '4. M7 : colonne du motif destiné au partenaire',
           EXISTS (SELECT 1 FROM pg_attribute WHERE attrelid = 'public.event_cancellations'::regclass AND attname = 'partner_reason' AND NOT attisdropped),
           'event_cancellations.partner_reason'
    UNION ALL
    SELECT '5. M4 : aucun compte ne garde les deux droits retirés',
           NOT EXISTS (SELECT 1 FROM public.admin_permissions WHERE permission IN ('access.operate', 'partners.suspend')),
           (SELECT count(*) || ' ligne(s) recopiée(s) au journal avant suppression' FROM public.audit_logs WHERE action = 'PERMISSIONS_RETIRED')
    UNION ALL
    SELECT '6. les six avis au partenaire sont au catalogue',
           NOT EXISTS (SELECT 1 FROM avis a WHERE NOT EXISTS (SELECT 1 FROM public.notification_types t WHERE t.type = a.type)),
           (SELECT string_agg(t.type || ' (' || array_to_string(t.channels, ', ') || ')', ' / ' ORDER BY t.type) FROM public.notification_types t JOIN avis a USING (type))
)
SELECT point, CASE WHEN ok THEN 'OK' ELSE 'ÉCHEC' END AS statut, detail FROM checks ORDER BY point;

-- ============================================================================
-- Lot B1 (C1, 1 sur 2) — temps réel de l'administration : un droit précis par table
-- (docs/audit/c1-lecture-directe.md, étape 1 ; décisions 2 et 3 de Fallou)
--
-- Avant : six règles de lecture s'ouvraient à toute session d'administration (is_admin()), quels que soient ses droits.
-- Après : elles demandent un droit de admin_permissions, avec le compte ACTIF et le code administrateur de la session.
--
--   admin_signals          un droit par type de signal (voir la règle)
--   event_status_history   events.read
--   ticket_scans           events.read (caisses de porte comprises, montants compris)
--   scan_incidents         events.read
--   controller_shifts      events.read
--   ticket_categories      events.read (dans la règle ; l'aide ticket_category_private_read ne garde que le propriétaire)
--
-- À appliquer AVANT 20270312000002_lc1_fermeture.sql. Aucune donnée touchée. Rejouable : CREATE OR REPLACE et ALTER
-- POLICY (une seule instruction par règle : jamais d'instant sans règle) ; ni BEGIN ni COMMIT ; aucun SQL dynamique.
-- ============================================================================


-- ----------------------------------------------------------------------------
-- 1. Aide des règles : la session d'administration courante a-t-elle ce droit ?
-- ----------------------------------------------------------------------------
-- Compte ACTIF, puis code administrateur valide pour CETTE session (moins de 12 heures, session non inactive), puis droit
-- (admin_can : le SUPERADMIN les a tous). Toujours sous la forme (SELECT public.admin_session_can('…')) dans une règle :
-- une évaluation par requête, pas une par ligne. Elle ne répond que pour l'appelant (auth.uid()) : l'appeler en direct
-- n'apprend rien sur un autre compte.
CREATE OR REPLACE FUNCTION public.admin_session_can(p_permission text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT COALESCE(EXISTS (SELECT 1 FROM public.users u WHERE u.id = auth.uid() AND u.status::text = 'ACTIF')
                    AND public.admin_session_code_valid()
                    AND public.admin_can(auth.uid(), p_permission), FALSE);
$$;

COMMENT ON FUNCTION public.admin_session_can(text) IS
    'Lot B1 (C1) : aide RLS, à n''employer que dans les règles de lecture, sous la forme (SELECT public.admin_session_can(''droit'')). Vraie si le compte courant est ACTIF, si sa session a passé le code administrateur (admin_session_code_valid) et s''il a le droit (admin_can).';

REVOKE ALL ON FUNCTION public.admin_session_can(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_session_can(text) TO anon, authenticated, service_role;


-- ----------------------------------------------------------------------------
-- 2. admin_signals (dernière définition : 20261103000001_lot6_dette.sql:108) : un droit par type de signal
-- ----------------------------------------------------------------------------
-- Les huit types de admin_signals_kind_check (20261105000002_lot7_sms.sql:53). Un type ajouté plus tard n'est lu par
-- personne tant que cette règle ne le nomme pas. Retraits d'argent à vérifier : super-admin seul, comme leur écran.
ALTER POLICY "admin_signals_admin_read" ON public.admin_signals
    USING (
        (CASE kind
            WHEN 'EVENT_SUBMITTED'     THEN (SELECT public.admin_session_can('events.read'))
            WHEN 'PARTNER_REGISTERED'  THEN (SELECT public.admin_session_can('partners.read'))
            WHEN 'NOTIFICATION_FAILED' THEN (SELECT public.admin_session_can('notifications.read'))
            WHEN 'SMS_DAILY_THRESHOLD' THEN (SELECT public.admin_session_can('notifications.read'))
            WHEN 'SMS_OPTIONAL_80'     THEN (SELECT public.admin_session_can('notifications.read'))
            WHEN 'SMS_FORECAST'        THEN (SELECT public.admin_session_can('notifications.read'))
            WHEN 'REFUND_TO_RETRY'     THEN (SELECT public.admin_session_can('refunds.manage'))
            WHEN 'CASHOUT_UNCERTAIN'   THEN (SELECT public.is_superadmin())
            ELSE FALSE
         END)
        AND EXISTS (SELECT 1 FROM public.users u WHERE u.id = auth.uid() AND u.status::text NOT IN ('SUSPENDU', 'SUPPRIME'))
    );


-- ----------------------------------------------------------------------------
-- 3. Pilotage d'un événement : events.read (branche du propriétaire et condition de compte inchangées)
-- ----------------------------------------------------------------------------
-- Dernière définition : 20261103000001_lot6_dette.sql:96
ALTER POLICY "event_status_history_read" ON public.event_status_history
    USING (
        (
            EXISTS (SELECT 1 FROM public.events e WHERE e.id = event_status_history.event_id AND public.is_partner_owner(e.partner_id))
            OR (SELECT public.admin_session_can('events.read'))
        )
        AND EXISTS (SELECT 1 FROM public.users u WHERE u.id = auth.uid() AND u.status::text NOT IN ('SUSPENDU', 'SUPPRIME'))
    );

-- Dernière définition : 20261103000001_lot6_dette.sql:36
ALTER POLICY ticket_scans_owner_admin_select ON public.ticket_scans
    USING (
        (
            (SELECT public.admin_session_can('events.read'))
            OR EXISTS (SELECT 1 FROM public.events e JOIN public.partners p ON p.id = e.partner_id
                       WHERE e.id = ticket_scans.event_id AND p.user_id = auth.uid())
        )
        AND EXISTS (SELECT 1 FROM public.users u WHERE u.id = auth.uid() AND u.status::text NOT IN ('SUSPENDU', 'SUPPRIME'))
    );

-- Dernière définition : 20261103000001_lot6_dette.sql:50
ALTER POLICY scan_incidents_owner_admin_select ON public.scan_incidents
    USING (
        (
            (SELECT public.admin_session_can('events.read'))
            OR EXISTS (SELECT 1 FROM public.events e JOIN public.partners pa ON pa.id = e.partner_id
                       WHERE e.id = scan_incidents.event_id AND pa.user_id = auth.uid())
        )
        AND EXISTS (SELECT 1 FROM public.users u WHERE u.id = auth.uid() AND u.status::text NOT IN ('SUSPENDU', 'SUPPRIME'))
    );

-- Dernière définition : 20261103000001_lot6_dette.sql:86
ALTER POLICY controller_shifts_admin_select ON public.controller_shifts
    USING (
        (SELECT public.admin_session_can('events.read'))
        AND EXISTS (SELECT 1 FROM public.users u WHERE u.id = auth.uid() AND u.status::text NOT IN ('SUSPENDU', 'SUPPRIME'))
    );


-- ----------------------------------------------------------------------------
-- 4. ticket_categories : la branche administration passe de l'aide à la règle, l'aide ne garde que le propriétaire
-- ----------------------------------------------------------------------------
-- L'aide est appelée pour chaque ligne non publique : le droit y serait recalculé à chaque ligne. Dans la règle, la forme
-- (SELECT …) l'évalue une fois par requête, comme pour les cinq autres tables.

-- Dernière définition : 20261106000001_lot8_canaux.sql:1289 (sale_online, et non is_visible). Branche publique et branche
-- propriétaire inchangées ; aucune clause TO (le catalogue public est lu par anon).
ALTER POLICY "ticket_categories_read_public" ON public.ticket_categories
    USING (
        (ticket_categories.is_active AND ticket_categories.sale_online
            AND EXISTS (SELECT 1 FROM public.events_public_status s WHERE s.id = ticket_categories.event_id))
        OR (SELECT public.admin_session_can('events.read'))
        OR public.ticket_category_private_read(ticket_categories.event_id)
    );

-- Recopie de 20261105000003_lot7_securite.sql:33 ; changement : branche administration retirée (elle est dans la règle)
CREATE OR REPLACE FUNCTION public.ticket_category_private_read(p_event uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT EXISTS (SELECT 1 FROM public.events e
                     WHERE e.id = p_event AND public.is_partner_owner(e.partner_id))
       AND EXISTS (SELECT 1 FROM public.users u
                    WHERE u.id = auth.uid() AND u.status::text NOT IN ('SUSPENDU', 'SUPPRIME'))
$$;

COMMENT ON FUNCTION public.ticket_category_private_read(uuid) IS
    'Lot 7 (D21), lot B1 (C1) : aide RLS de ticket_categories. Vrai pour le propriétaire de l''événement, et lui seul, si son compte n''est ni SUSPENDU ni SUPPRIME ; lit public.users avec les droits du propriétaire de la fonction. La branche administration est dans la règle (admin_session_can).';

REVOKE ALL ON FUNCTION public.ticket_category_private_read(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.ticket_category_private_read(uuid) TO anon, authenticated, service_role;

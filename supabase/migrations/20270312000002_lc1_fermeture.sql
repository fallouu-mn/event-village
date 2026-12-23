-- ============================================================================
-- Lot B1 (C1, 2 sur 2) — plus aucune lecture directe de la base pour l'administration, super-admin compris
-- (docs/audit/c1-lecture-directe.md, étapes 2 et 3, F1 à F3 ; décisions 1, 3, 6 et 7 de Fallou)
--
-- Avant : 31 règles laissaient toute session d'administration lire des tables entières par l'API REST, GraphQL ou le
-- stockage, sans aucun droit et sans trace. Les écrans n'en ont pas besoin : ils passent par les routes du site, qui
-- vérifient le droit de chacun et lisent avec la clé du serveur.
--
-- Après :
--   26 règles gardent leurs autres branches (« ma propre ligne », propriétaire, contrôleur, public) ;
--    5 règles disparaissent, sans remplaçante (aucune lecture directe pour personne) :
--        platform_settings_read, audit_logs_superadmin_read   (l'administration était leur seule branche)
--        event_cancellations_select                           (F1 : le motif interne d'une annulation)
--        payments_read, refunds_read                          (F2, F3 : le client passe par les routes du site)
--   Restent ouvertes à l'administration les seules 6 règles du temps réel, avec un droit (20270312000001).
--
-- Les droits SELECT des tables ne changent pas : une lecture directe rend une liste vide, sans erreur. La connexion lit
-- toujours sa propre ligne de users et de user_roles. La clé du serveur (service_role) n'est pas concernée.
--
-- À appliquer APRÈS 20270312000001_lc1_temps_reel.sql. Aucune donnée touchée. Rejouable : ALTER POLICY (une seule
-- instruction par règle : jamais d'instant sans règle) et DROP POLICY IF EXISTS ; ni BEGIN ni COMMIT ; aucun SQL dynamique.
-- ============================================================================


-- ----------------------------------------------------------------------------
-- 1. Comptes et rôles : chacun lit sa ligne, et elle seule (la connexion en dépend)
-- ----------------------------------------------------------------------------
ALTER POLICY "users_select_policy" ON public.users
    USING (id = (SELECT auth.uid()));

ALTER POLICY "user_roles_select_own" ON public.user_roles
    USING (user_id = auth.uid());


-- ----------------------------------------------------------------------------
-- 2. Dossiers des partenaires, justificatifs compris
-- ----------------------------------------------------------------------------
ALTER POLICY "partners_select_owner_admin" ON public.partners
    USING (user_id = auth.uid());

ALTER POLICY "partner_activities_read" ON public.partner_activities
    USING (is_active = TRUE OR public.is_partner_owner(partner_id));

-- Stockage : ni liste, ni téléchargement, ni lien signé hors de son propre dossier. L'administration ouvre un
-- justificatif par la route du site, qui vérifie son droit.
ALTER POLICY "partner_documents_select_own_or_admin" ON storage.objects
    USING (
        bucket_id = 'partner_documents'
        AND auth.role() = 'authenticated'
        AND (storage.foldername(name))[1] = auth.uid()::text
    );


-- ----------------------------------------------------------------------------
-- 3. Argent
-- ----------------------------------------------------------------------------
-- F2, F3 : aucun écran ne lit ces tables en direct ; le client lit ses paiements et remboursements par les routes du site
DROP POLICY IF EXISTS "refunds_read" ON public.refunds;
DROP POLICY IF EXISTS "payments_read" ON public.payments;

ALTER POLICY "withdrawals_read" ON public.withdrawals
    USING (user_id = auth.uid());

ALTER POLICY "referral_commissions_read" ON public.referral_commissions
    USING (sponsor_id = auth.uid());

ALTER POLICY "referral_relationships_read" ON public.referral_relationships
    USING (sponsor_id = auth.uid() OR referred_id = auth.uid());

ALTER POLICY "referral_config_read" ON public.referral_config
    USING (is_active = TRUE);

ALTER POLICY "subscription_plans_read_active" ON public.subscription_plans
    USING (is_active = TRUE);

-- La vue platform_settings_public (réglages d'affichage) reste lisible par tous
DROP POLICY IF EXISTS "platform_settings_read" ON public.platform_settings;


-- ----------------------------------------------------------------------------
-- 4. Journal : lu par sa route seule, super-admin compris
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS "audit_logs_superadmin_read" ON public.audit_logs;


-- ----------------------------------------------------------------------------
-- 5. Billets, transferts, événements
-- ----------------------------------------------------------------------------
ALTER POLICY "tickets_read" ON public.tickets
    USING (
        (
            user_id = auth.uid()
            OR EXISTS (
                SELECT 1 FROM public.events e
                WHERE e.id = tickets.event_id AND public.is_partner_owner(e.partner_id)
            )
            OR (
                public.is_controller()
                AND public.controller_assignment_active(tickets.event_id)
            )
        )
        AND EXISTS (SELECT 1 FROM public.users u WHERE u.id = auth.uid() AND u.status::text NOT IN ('SUSPENDU', 'SUPPRIME'))
    );

ALTER POLICY "ticket_transfers_select" ON public.ticket_transfers
    USING (from_user_id = auth.uid() OR to_user_id = auth.uid());

ALTER POLICY "events_read_public" ON public.events
    USING (
        (status IN ('PUBLIE', 'SUSPENDU', 'ANNULE', 'TERMINE') AND NOT ended_unpublished)
        OR public.is_partner_owner(partner_id)
    );

-- F1 : l'organisateur lisait ici le motif interne de l'administration
DROP POLICY IF EXISTS "event_cancellations_select" ON public.event_cancellations;

ALTER POLICY participant_exports_owner_admin_select ON public.participant_exports
    USING (
        EXISTS (SELECT 1 FROM public.events e
                WHERE e.id = participant_exports.event_id AND public.is_partner_owner(e.partner_id))
    );


-- ----------------------------------------------------------------------------
-- 6. Salles et tables : réservations, lieux
-- ----------------------------------------------------------------------------
ALTER POLICY "hall_reservations_read" ON public.hall_reservations
    USING (client_id = auth.uid());

ALTER POLICY "table_reservations_read" ON public.table_reservations
    USING (client_id = auth.uid());

ALTER POLICY "halls_read_public" ON public.halls
    USING (
        (is_active = TRUE AND validation_status = 'VALIDEE' AND public.partner_listed(partner_id))
        OR public.is_partner_owner(partner_id)
    );

ALTER POLICY "venues_read" ON public.venues
    USING (public.is_partner_owner(partner_id) AND is_active = TRUE AND validation_status = 'VALIDEE' AND public.partner_listed(partner_id));

ALTER POLICY "restaurant_zones_read" ON public.restaurant_zones
    USING (is_active = TRUE AND venue_id IS NOT NULL AND public.listed_venue(venue_id));

ALTER POLICY "restaurant_tables_read" ON public.restaurant_tables
    USING (is_active = TRUE AND venue_id IS NOT NULL AND public.listed_venue(venue_id));

ALTER POLICY "venue_opening_hours_read" ON public.venue_opening_hours
    USING (public.listed_venue(venue_id));

ALTER POLICY "order_delivery_zones_read" ON public.order_delivery_zones
    USING (public.listed_venue(venue_id));


-- ----------------------------------------------------------------------------
-- 7. Carte des plats
-- ----------------------------------------------------------------------------
-- Aide de product_options_read et de product_daily_portions_read, dont le texte ne change pas. Son nom reste (deux règles
-- l'appellent) ; elle ne répond plus que pour la partenaire propriétaire du produit.
-- Recopie de 20261226000002_l12b_carte_des_plats.sql:214 ; changement : branche is_admin() retirée
CREATE OR REPLACE FUNCTION public.product_owner_or_admin(p_product_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    -- Propriétaire : mêmes conditions que is_partner_owner (20261112000005_lot9quinquies_fiche_partenaire.sql), écrites
    -- en clair (statut de la fiche et du compte lus ici : invariant q6 du lot 9 quater)
    SELECT EXISTS (SELECT 1 FROM public.products pr
                     JOIN public.partners pa ON pa.id = pr.partner_id
                     JOIN public.users u ON u.id = pa.user_id
                    WHERE pr.id = p_product_id AND pa.user_id = auth.uid()
                      AND pa.status::text IN ('VALIDE', 'SUSPENDU') AND u.status::text IN ('ACTIF', 'EN_ATTENTE'));
$$;
COMMENT ON FUNCTION public.product_owner_or_admin(uuid) IS
    'Lot 12b, lot B1 (C1) : aide RLS de product_options et product_daily_portions. Vraie pour la partenaire propriétaire du produit seulement ; l''administration n''y a plus de lecture directe (le nom est gardé, deux règles l''appellent).';
REVOKE ALL ON FUNCTION public.product_owner_or_admin(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.product_owner_or_admin(uuid) TO anon, authenticated, service_role;

ALTER POLICY "products_read" ON public.products
    USING (public.product_public(id) OR public.is_partner_owner(partner_id));

ALTER POLICY "product_categories_read" ON public.product_categories
    USING (is_active = TRUE OR public.is_partner_owner(partner_id));

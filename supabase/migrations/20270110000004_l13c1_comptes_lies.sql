-- ============================================================================
-- EVENT VILLAGE — LOT 13c-1 (parrainage des prestataires), migration 4 sur 4 : comptes liés (correctifs après la
-- contre-vérification, docs/audit-lot13c1.md, et décisions de Fallou du 29/11)
-- ============================================================================
-- Deux aides privées, lues par calculate_referral_commissions (migration 3) et partner_register_finalize (migration 2) :
--
--  1. private.referral_own_purchase(p_payment_id) — « achat chez soi » (décision du 29/11) : vrai pour un paiement d'une
--     cible de vente de la fiche (billet, commande, salle, table : payments.partner_id est alors la fiche VENDEUSE) quand
--     l'acheteur est la propriétaire de la fiche ou un membre de son équipe, ou quand le numéro payeur ou le numéro du
--     compte acheteur est celui de l'un d'eux. Équipe = tout compte rattaché à la fiche :
--       - contrôleurs : partner_controllers (lien durable posé à toute affectation, jamais supprimé) et event_controllers
--         des événements de la fiche ;
--       - livreurs : partner_couriers, sauf une invitation refusée (DECLINED) : actif, en attente ou retiré ;
--     Un abonnement (et, plus tard, une mise en avant) n'est pas une vente de la fiche : Event Village vend ; la règle ne
--     s'y applique pas (décision du 28/11 : taux prestataire de sa relation).
--     Effet dans le calcul : aucune commission, d'aucun côté.
--
--  2. private.referral_links(p_sponsor, p_owner, p_partner) — T1 (auto-parrainage par un second compte) : liens trouvés,
--     en phrases lisibles au journal de l'administration (tableau vide = aucun lien) :
--       « le parrain a payé avec le numéro de la prestataire » (ou c'est son numéro) ;
--       « la prestataire a payé avec le numéro du parrain » (ou c'est son numéro) ;
--       « le numéro de la fiche est celui du parrain » (ou un numéro avec lequel il a payé).
--     Effet : relation refusée à l'inscription pro (« Ce code ne peut pas être utilisé pour ce compte. ») ; aucune
--     commission côté vendeur au calcul ; chaque cas écrit au journal (audit_logs), sans avis au parrain.
--     Limite connue : un troisième numéro jamais utilisé par l'un ni par l'autre passe encore (registre des comptes liés :
--     lot 13d).
--
-- Lecture seule, aucune écriture d'argent. Fonctions private à aucun rôle de l'API (appelées par des fonctions SECURITY
-- DEFINER du propriétaire). Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

CREATE OR REPLACE FUNCTION private.referral_own_purchase(p_payment_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    WITH p AS (
        SELECT pay.partner_id, pay.client_id, right(regexp_replace(COALESCE(pay.payer_phone, ''), '[^0-9]', '', 'g'), 9) AS payer9,
               right(regexp_replace(COALESCE(buyer.phone, ''), '[^0-9]', '', 'g'), 9) AS buyer9
          FROM public.payments pay
          LEFT JOIN public.users buyer ON buyer.id = pay.client_id
         WHERE pay.id = p_payment_id AND pay.partner_id IS NOT NULL
           AND pay.payment_target::text IN ('TICKET', 'ORDER', 'HALL_RESERVATION', 'TABLE_RESERVATION')
    ),
    team AS (
        SELECT pa.user_id FROM public.partners pa JOIN p ON pa.id = p.partner_id
        UNION SELECT pc.user_id FROM public.partner_controllers pc JOIN p ON pc.partner_id = p.partner_id
        UNION SELECT ec.user_id FROM public.event_controllers ec JOIN public.events e ON e.id = ec.event_id JOIN p ON e.partner_id = p.partner_id
        UNION SELECT co.user_id FROM public.partner_couriers co JOIN p ON co.partner_id = p.partner_id WHERE co.status <> 'DECLINED'
    )
    SELECT EXISTS (
        SELECT 1 FROM p JOIN team t ON TRUE LEFT JOIN public.users u ON u.id = t.user_id
         WHERE t.user_id = p.client_id
            OR (p.payer9 <> '' AND right(regexp_replace(COALESCE(u.phone, ''), '[^0-9]', '', 'g'), 9) = p.payer9)
            OR (p.buyer9 <> '' AND right(regexp_replace(COALESCE(u.phone, ''), '[^0-9]', '', 'g'), 9) = p.buyer9)
    );
$$;
REVOKE ALL ON FUNCTION private.referral_own_purchase(uuid) FROM PUBLIC, anon, authenticated, service_role;
COMMENT ON FUNCTION private.referral_own_purchase(uuid) IS
    'Lot 13c-1 (décision du 29/11) : achat d''une vente de la fiche par sa propriétaire ou son équipe (contrôleurs, livreurs), ou au même numéro que l''un d''eux : aucune commission, d''aucun côté. Abonnement hors règle.';

CREATE OR REPLACE FUNCTION private.referral_links(p_sponsor uuid, p_owner uuid, p_partner uuid)
RETURNS text[]
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT ARRAY_REMOVE(ARRAY[
        CASE WHEN public.referral_self_payer(p_sponsor, (SELECT u.phone FROM public.users u WHERE u.id = p_owner))
             THEN 'le parrain a payé avec le numéro de la prestataire' END,
        CASE WHEN public.referral_self_payer(p_owner, (SELECT u.phone FROM public.users u WHERE u.id = p_sponsor))
             THEN 'la prestataire a payé avec le numéro du parrain' END,
        CASE WHEN public.referral_self_payer(p_sponsor, (SELECT pa.phone FROM public.partners pa WHERE pa.id = p_partner))
             THEN 'le numéro de la fiche est celui du parrain' END
    ], NULL);
$$;
REVOKE ALL ON FUNCTION private.referral_links(uuid, uuid, uuid) FROM PUBLIC, anon, authenticated, service_role;
COMMENT ON FUNCTION private.referral_links(uuid, uuid, uuid) IS
    'Lot 13c-1 (T1 de la contre-vérification) : liens par un numéro entre un parrain et une prestataire (numéro payé de l''un par l''autre, numéro de la fiche) ; tableau vide sans lien. Limite : un 3e numéro jamais utilisé passe.';

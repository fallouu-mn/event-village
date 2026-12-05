-- ============================================================================
-- EVENT VILLAGE — LOT « Ajustements du cahier des charges », migration 2/5 : grille des Ambassadeurs (annexe C)
-- ============================================================================
-- Décision de Fallou du 05/12 (point 4) : l'annexe C du cahier l'emporte. Sur un BILLET acheté par un filleul client d'un
-- Ambassadeur, le deuxième niveau (le parrain de l'Ambassadeur) reçoit 3 % du revenu net d'Event Village (au lieu de
-- 2 %, annexe A) ; le premier niveau reste 7 %. Les filleuls d'un parrain client (statut STANDARD) restent sur l'annexe A.
-- L'abonnement (annexe B : 7 % et 2 %), les autres services et la relation Ambassadeur → prestataire (10 % et 3 %) ne
-- changent pas.
-- Règle existante gardée : la ligne de la grille est celle de la relation du filleul avec son parrain direct (statut du
-- parrain et type de relation figés à l'inscription, referral_relationships.sponsor_status_at_creation) ; le taux du
-- deuxième niveau se lit sur cette relation.
--  1. referral_config.rate_n2_ticket (vide = taux N2 habituel) : 3,00 pour AMBASSADEUR / CLIENT_TO_CLIENT ;
--  2. calculate_referral_commissions : recopie de 20270110000003_l13c1_commissions.sql (dernière définition) ; côté
--     acheteur, deuxième niveau d'un billet (payment_target TICKET) dont la relation du filleul est AMBASSADEUR /
--     CLIENT_TO_CLIENT : taux lu dans referral_config.rate_n2_ticket au moment du paiement ; sinon taux figé de la relation,
--     comme avant. Deux lignes déclarées (taux du calcul, taux écrit sur la commission) ; le reste inchangé.
-- Jamais rétroactif : aucune commission existante n'est relue ni recalculée ; la nouvelle grille vaut pour les paiements
-- confirmés après la migration (le calcul n'a lieu qu'à la confirmation, et une seule fois : clé COMM_N2_<paiement>_<parrain>).
-- Arrondi existant (fin_round_2) et plafond commun (revenu net) inchangés.
-- Écritures d'argent : celles de la recopie (referral_commissions), déclarées dans tests/helpers/ecritures-argent.ts ;
-- grand livre par fin_ledger_credit (appel existant, non ajouté). Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

ALTER TABLE public.referral_config ADD COLUMN IF NOT EXISTS rate_n2_ticket numeric(5,2);
ALTER TABLE public.referral_config DROP CONSTRAINT IF EXISTS referral_config_rate_n2_ticket_lcdc;
ALTER TABLE public.referral_config ADD CONSTRAINT referral_config_rate_n2_ticket_lcdc
    CHECK (rate_n2_ticket IS NULL OR rate_n2_ticket BETWEEN 0 AND 100);
COMMENT ON COLUMN public.referral_config.rate_n2_ticket IS
    'Ajustements du cahier (05/12, annexe C) : taux du deuxième niveau sur un billet ; vide = rate_n2.';
UPDATE public.referral_config SET rate_n2_ticket = 3.00, updated_at = now()
 WHERE sponsor_status = 'AMBASSADEUR' AND referral_type = 'CLIENT_TO_CLIENT' AND rate_n2_ticket IS DISTINCT FROM 3.00;

-- calculate_referral_commissions : recopie de 20270110000003_l13c1_commissions.sql (dernière définition)
CREATE OR REPLACE FUNCTION public.calculate_referral_commissions(p_payment_id uuid)
RETURNS void
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_payment record;
    v_rel_n1 record;
    v_rel_n2 record;
    v_available timestamptz;
    v_amount numeric;
    v_id uuid;
    v_calc numeric;
    v_budget numeric;
    -- Lot 13c-1 : côté vendeur (parrainage de la prestataire propriétaire de payments.partner_id)
    v_owner uuid;
    v_rel_v1 record;
    v_rel_v2 record;
    v_paid uuid[] := ARRAY[]::uuid[];
    -- Correctifs après la contre-vérification (T1) : liens par un numéro entre le parrain et la prestataire
    v_links text[];
    -- Ajustements du cahier (05/12, annexe C) : taux du deuxième niveau côté acheteur
    v_rate_n2 numeric;
BEGIN
    SELECT * INTO v_payment FROM public.payments WHERE id = p_payment_id;
    IF NOT FOUND THEN
        RAISE EXCEPTION 'Paiement % introuvable : commissions de parrainage non calculées.', p_payment_id;
    END IF;
    IF v_payment.status <> 'SUCCESS' OR NOT v_payment.is_platform_payment THEN
        RETURN;
    END IF;
    IF v_payment.net_event_village_revenue IS NULL OR v_payment.net_event_village_revenue <= 0 THEN
        RETURN;
    END IF;
    -- Décision du 29/11 (correctifs après la contre-vérification) : achat chez soi — l'acheteur est la propriétaire de la
    -- fiche vendeuse ou un membre de son équipe (contrôleurs, livreurs), ou paie au même numéro que l'un d'eux → aucune
    -- commission, d'aucun côté (private.referral_own_purchase ; abonnement hors règle)
    IF private.referral_own_purchase(v_payment.id) THEN
        RETURN;
    END IF;
    -- Lot 13c-1 : budget commun aux deux côtés et aux deux niveaux, consommé dans l'ordre de priorité
    -- acheteur N1 → acheteur N2 → vendeur N1 → vendeur N2 (le côté acheteur est servi d'abord : ses montants ne changent pas)
    v_budget := v_payment.net_event_village_revenue;
    -- Lot 9 bis (R106, B12) : commission d'un billet disponible après la fin de l'événement + délai réglé, jamais
    -- avant la confirmation + délai ; abonnement et paiement sans événement : règle inchangée.
    IF v_payment.payment_target::text = 'TICKET' AND v_payment.event_id IS NOT NULL THEN
        v_available := GREATEST(now(), public.fin_event_end(v_payment.event_id))
                       + make_interval(days => public.fin_setting_num('finance.referral_availability_days')::int);
    ELSIF v_payment.payment_target::text = 'HALL_RESERVATION' AND v_payment.hall_reservation_id IS NOT NULL THEN
        -- Lot 10a (§100) : commission d'une réservation de salle disponible après la fin de la réservation + délai réglé
        v_available := GREATEST(now(), COALESCE((SELECT upper(r.slot) AT TIME ZONE 'Africa/Dakar' FROM public.hall_reservations r
                                                  WHERE r.id = v_payment.hall_reservation_id), now()))
                       + make_interval(days => public.fin_setting_num('finance.referral_availability_days')::int);
    ELSIF v_payment.payment_target::text = 'TABLE_RESERVATION' AND v_payment.table_reservation_id IS NOT NULL THEN
        -- Lot 11a (§82) : commission d'une réservation de table disponible après la fin du créneau + délai réglé
        v_available := GREATEST(now(), COALESCE((SELECT upper(r.slot) AT TIME ZONE 'Africa/Dakar' FROM public.table_reservations r
                                                  WHERE r.id = v_payment.table_reservation_id), now()))
                       + make_interval(days => public.fin_setting_num('finance.referral_availability_days')::int);
    ELSIF v_payment.payment_target::text = 'ORDER' AND v_payment.order_id IS NOT NULL
          AND EXISTS (SELECT 1 FROM public.orders o WHERE o.id = v_payment.order_id AND o.venue_id IS NOT NULL) THEN
        -- Lot 12a : commission d'une commande disponible après l'heure prévue de la remise + délai réglé
        v_available := GREATEST(now(), COALESCE((SELECT o.scheduled_for FROM public.orders o WHERE o.id = v_payment.order_id), now()))
                       + make_interval(days => public.fin_setting_num('finance.referral_availability_days')::int);
    ELSE
        v_available := now() + make_interval(days => public.fin_setting_num('finance.referral_availability_days')::int);
    END IF;

    -- Lot 13c-1 : côté acheteur, règle d'origine, dans un bloc (une relation absente passe au côté vendeur au lieu de sortir)
    <<acheteur>>
    BEGIN
    SELECT * INTO v_rel_n1 FROM public.referral_relationships
     WHERE referred_id = v_payment.client_id AND is_active = TRUE AND expires_at >= now();
    IF NOT FOUND THEN
        EXIT acheteur;
    END IF;
    v_calc := public.fin_round_2(v_payment.net_event_village_revenue * v_rel_n1.rate_n1_at_creation / 100);
    v_amount := LEAST(v_calc, v_payment.net_event_village_revenue);
    -- Lot 9 quater (C5 : AUD-30) : aucune commission si le numéro payeur est celui du parrain ou un numéro qu'il a déjà
    -- utilisé pour payer (auto-parrainage par un second compte)
    IF public.referral_self_payer(v_rel_n1.sponsor_id, v_payment.payer_phone) THEN
        v_amount := 0;
    END IF;
    v_budget := v_payment.net_event_village_revenue - v_amount;
    IF v_amount > 0 THEN
        INSERT INTO public.referral_commissions (sponsor_id, referred_id, generation, referral_type, payment_id, eligible_net_revenue,
                                                 commission_rate, amount, status, idempotency_key, available_at, kind, uncapped_amount)
        VALUES (v_rel_n1.sponsor_id, v_payment.client_id, 'N1', v_rel_n1.referral_type, v_payment.id, v_payment.net_event_village_revenue,
                v_rel_n1.rate_n1_at_creation, v_amount, 'PENDING', 'COMM_N1_' || v_payment.id || '_' || v_rel_n1.sponsor_id, v_available, 'COMMISSION',
                CASE WHEN v_calc > v_amount THEN v_calc END)
        ON CONFLICT (idempotency_key) DO NOTHING
        RETURNING id INTO v_id;
        IF v_id IS NOT NULL THEN
            PERFORM public.fin_ledger_credit(v_rel_n1.sponsor_id, 'PARRAINAGE', NULL, 'COMMISSION', v_amount, v_available,
                                             jsonb_build_object('payment_id', v_payment.id, 'commission_id', v_id, 'event_id', v_payment.event_id),
                                             'COMM-' || v_id::text, 'Commission de parrainage N1');
        END IF;
    END IF;
    IF v_amount > 0 THEN
        v_paid := v_paid || v_rel_n1.sponsor_id;
    END IF;

    SELECT * INTO v_rel_n2 FROM public.referral_relationships
     WHERE referred_id = v_rel_n1.sponsor_id AND is_active = TRUE AND expires_at >= now();
    IF NOT FOUND THEN
        EXIT acheteur;
    END IF;
    v_id := NULL;
    -- Ajustements du cahier (05/12, annexe C) : billet d'un filleul client d'un Ambassadeur → taux N2 des billets
    v_rate_n2 := v_rel_n1.rate_n2_at_creation;
    IF v_payment.payment_target::text = 'TICKET' AND v_rel_n1.referral_type::text = 'CLIENT_TO_CLIENT'
       AND v_rel_n1.sponsor_status_at_creation::text = 'AMBASSADEUR' THEN
        SELECT COALESCE(rc.rate_n2_ticket, v_rate_n2) INTO v_rate_n2
          FROM public.referral_config rc
         WHERE rc.sponsor_status::text = 'AMBASSADEUR' AND rc.referral_type::text = 'CLIENT_TO_CLIENT' AND rc.is_active;
        v_rate_n2 := COALESCE(v_rate_n2, v_rel_n1.rate_n2_at_creation);
    END IF;
    v_calc := public.fin_round_2(v_payment.net_event_village_revenue * v_rate_n2 / 100);
    v_amount := LEAST(v_calc, v_budget);
    IF public.referral_self_payer(v_rel_n2.sponsor_id, v_payment.payer_phone) THEN
        v_amount := 0;
    END IF;
    IF v_amount > 0 THEN
        INSERT INTO public.referral_commissions (sponsor_id, referred_id, generation, referral_type, payment_id, eligible_net_revenue,
                                                 commission_rate, amount, status, idempotency_key, available_at, kind, uncapped_amount)
        VALUES (v_rel_n2.sponsor_id, v_payment.client_id, 'N2', v_rel_n1.referral_type, v_payment.id, v_payment.net_event_village_revenue,
                v_rate_n2, v_amount, 'PENDING', 'COMM_N2_' || v_payment.id || '_' || v_rel_n2.sponsor_id, v_available, 'COMMISSION',
                CASE WHEN v_calc > v_amount THEN v_calc END)
        ON CONFLICT (idempotency_key) DO NOTHING
        RETURNING id INTO v_id;
        IF v_id IS NOT NULL THEN
            PERFORM public.fin_ledger_credit(v_rel_n2.sponsor_id, 'PARRAINAGE', NULL, 'COMMISSION', v_amount, v_available,
                                             jsonb_build_object('payment_id', v_payment.id, 'commission_id', v_id, 'event_id', v_payment.event_id),
                                             'COMM-' || v_id::text, 'Commission de parrainage N2');
        END IF;
    END IF;
    IF v_amount > 0 THEN
        v_paid := v_paid || v_rel_n2.sponsor_id;
    END IF;
    v_budget := v_budget - v_amount;
    END acheteur;

    -- Lot 13c-1 : côté vendeur. Parrain de la propriétaire de la fiche qui vend (payments.partner_id), seulement par une
    -- relation CLIENT_TO_PRESTATAIRE (une cliente devenue partenaire n'ouvre aucun droit côté vendeur), N1 et N2 aux taux
    -- figés de CETTE relation, sur le reste du budget. Rien pour un achat de la propriétaire elle-même (son compte, son
    -- numéro ou un numéro qu'elle a déjà utilisé pour payer : un abonnement payé par la prestataire est déjà compté côté
    -- acheteur, au taux de sa relation) ; rien pour un parrain qui paie lui-même (compte ou numéro) ; jamais une seconde
    -- commission à un parrain déjà servi pour ce paiement.
    SELECT pa.user_id INTO v_owner FROM public.partners pa WHERE pa.id = v_payment.partner_id;
    IF v_owner IS NULL OR v_owner = v_payment.client_id OR public.referral_self_payer(v_owner, v_payment.payer_phone) THEN
        RETURN;
    END IF;
    SELECT * INTO v_rel_v1 FROM public.referral_relationships
     WHERE referred_id = v_owner AND referral_type = 'CLIENT_TO_PRESTATAIRE' AND is_active = TRUE AND expires_at >= now();
    IF NOT FOUND THEN
        RETURN;
    END IF;
    -- Correctifs après la contre-vérification (T1) : parrain lié à la prestataire par un numéro (il a payé avec le sien, elle
    -- a payé avec celui du parrain, ou la fiche porte celui du parrain) → aucune commission côté vendeur pour ce paiement ;
    -- le cas est écrit au journal (une fois par paiement), sans avis au parrain. Limite : un 3e numéro jamais utilisé passe.
    v_links := private.referral_links(v_rel_v1.sponsor_id, v_owner, v_payment.partner_id);
    IF cardinality(v_links) > 0 THEN
        INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
        SELECT NULL, 'SYSTEM', 'REFERRAL_LINKED_ACCOUNTS', 'payments', v_payment.id,
               jsonb_build_object('paiement', v_payment.id, 'parrain', v_rel_v1.sponsor_id, 'prestataire', v_owner,
                                  'fiche', v_payment.partner_id, 'liens', to_jsonb(v_links),
                                  'effet', 'aucune commission côté vendeur pour ce paiement')
         WHERE NOT EXISTS (SELECT 1 FROM public.audit_logs a
                            WHERE a.action = 'REFERRAL_LINKED_ACCOUNTS' AND a.object_type = 'payments' AND a.object_id = v_payment.id);
        RETURN;
    END IF;
    v_id := NULL;
    v_calc := public.fin_round_2(v_payment.net_event_village_revenue * v_rel_v1.rate_n1_at_creation / 100);
    v_amount := LEAST(v_calc, v_budget);
    IF v_rel_v1.sponsor_id = v_payment.client_id OR v_rel_v1.sponsor_id = ANY (v_paid)
       OR public.referral_self_payer(v_rel_v1.sponsor_id, v_payment.payer_phone) THEN
        v_amount := 0;
    END IF;
    IF v_amount > 0 THEN
        INSERT INTO public.referral_commissions (sponsor_id, referred_id, generation, referral_type, payment_id, eligible_net_revenue,
                                                 commission_rate, amount, status, idempotency_key, available_at, kind, uncapped_amount, side)
        VALUES (v_rel_v1.sponsor_id, v_owner, 'N1', v_rel_v1.referral_type, v_payment.id, v_payment.net_event_village_revenue,
                v_rel_v1.rate_n1_at_creation, v_amount, 'PENDING', 'COMM_V_N1_' || v_payment.id || '_' || v_rel_v1.sponsor_id, v_available, 'COMMISSION',
                CASE WHEN v_calc > v_amount THEN v_calc END, 'SELLER')
        ON CONFLICT (idempotency_key) DO NOTHING
        RETURNING id INTO v_id;
        IF v_id IS NOT NULL THEN
            PERFORM public.fin_ledger_credit(v_rel_v1.sponsor_id, 'PARRAINAGE', NULL, 'COMMISSION', v_amount, v_available,
                                             jsonb_build_object('payment_id', v_payment.id, 'commission_id', v_id, 'event_id', v_payment.event_id),
                                             'COMM-' || v_id::text, 'Commission de parrainage N1 sur les ventes d''un prestataire invité');
        END IF;
        v_paid := v_paid || v_rel_v1.sponsor_id;
    END IF;
    v_budget := v_budget - v_amount;

    SELECT * INTO v_rel_v2 FROM public.referral_relationships
     WHERE referred_id = v_rel_v1.sponsor_id AND is_active = TRUE AND expires_at >= now();
    IF NOT FOUND THEN
        RETURN;
    END IF;
    v_id := NULL;
    v_calc := public.fin_round_2(v_payment.net_event_village_revenue * v_rel_v1.rate_n2_at_creation / 100);
    v_amount := LEAST(v_calc, v_budget);
    IF v_rel_v2.sponsor_id = v_payment.client_id OR v_rel_v2.sponsor_id = v_owner OR v_rel_v2.sponsor_id = ANY (v_paid)
       OR public.referral_self_payer(v_rel_v2.sponsor_id, v_payment.payer_phone) THEN
        v_amount := 0;
    END IF;
    IF v_amount > 0 THEN
        INSERT INTO public.referral_commissions (sponsor_id, referred_id, generation, referral_type, payment_id, eligible_net_revenue,
                                                 commission_rate, amount, status, idempotency_key, available_at, kind, uncapped_amount, side)
        VALUES (v_rel_v2.sponsor_id, v_owner, 'N2', v_rel_v1.referral_type, v_payment.id, v_payment.net_event_village_revenue,
                v_rel_v1.rate_n2_at_creation, v_amount, 'PENDING', 'COMM_V_N2_' || v_payment.id || '_' || v_rel_v2.sponsor_id, v_available, 'COMMISSION',
                CASE WHEN v_calc > v_amount THEN v_calc END, 'SELLER')
        ON CONFLICT (idempotency_key) DO NOTHING
        RETURNING id INTO v_id;
        IF v_id IS NOT NULL THEN
            PERFORM public.fin_ledger_credit(v_rel_v2.sponsor_id, 'PARRAINAGE', NULL, 'COMMISSION', v_amount, v_available,
                                             jsonb_build_object('payment_id', v_payment.id, 'commission_id', v_id, 'event_id', v_payment.event_id),
                                             'COMM-' || v_id::text, 'Commission de parrainage N2 sur les ventes d''un prestataire invité');
        END IF;
    END IF;
END;
$$;
REVOKE ALL ON FUNCTION public.calculate_referral_commissions(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.calculate_referral_commissions(uuid) TO service_role;

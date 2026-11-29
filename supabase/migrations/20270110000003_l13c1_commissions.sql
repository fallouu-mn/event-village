-- ============================================================================
-- EVENT VILLAGE — LOT 13c-1 (parrainage des prestataires), migration 3 sur 3 : commissions des deux côtés
-- ============================================================================
-- Décisions du client du 28/11 : un même achat peut rapporter au parrain de l'acheteur ET au parrain de l'organisatrice qui
-- vend ; le total des commissions d'un paiement ne dépasse jamais le revenu net d'Event Village sur ce paiement ; deuxième
-- niveau : 2 % partout, 3 % seulement d'un Ambassadeur vers une prestataire (taux N2 figé sur la relation N1, comme avant) ;
-- abonnement payé par une prestataire parrainée : taux de SA relation (côté acheteur) ; jamais rétroactif.
--
-- ORDRE DE PRIORITÉ DU PLAFOND (budget = revenu net du paiement, consommé dans cet ordre, chaque ligne bornée par le reste) :
--     1. acheteur N1   2. acheteur N2   3. vendeur N1   4. vendeur N2
--   Le côté acheteur passe d'abord : ses montants sont exactement ceux d'avant le lot. Le même ordre sert au remboursement
--   (fin_referral_on_refund) : le budget restant y est consommé dans cet ordre.
--
--  1. calculate_referral_commissions (recopie de 20261130000005_l12a_paiement.sql:429-534) :
--     - côté acheteur : lignes d'origine, dans un bloc nommé « acheteur » : les deux « RETURN » de relation absente
--       deviennent « EXIT acheteur » (on passe au côté vendeur) ; la date de disponibilité est calculée avant le bloc (lignes
--       déplacées, inchangées) ; le budget part du revenu net avant le bloc et perd la N2 à la fin du bloc (lignes ajoutées) ;
--     - côté vendeur (ajouté) : parrain du propriétaire de la fiche payments.partner_id, seulement par une relation
--       CLIENT_TO_PRESTATAIRE active ; N1 et N2 aux taux figés de cette relation (N2 : taux N2 de la relation N1, comme le côté
--       acheteur) ; side = 'SELLER', referred_id = la prestataire, clés COMM_V_N1_<paiement>_<parrain> et
--       COMM_V_N2_<paiement>_<parrain> ; même date de disponibilité que le côté acheteur (fin de l'événement, de la
--       réservation, de la commande + délai réglé), donc même report par referral_commissions_realign (qui ne regarde pas
--       le côté) ;
--     - aucune commission côté vendeur : achat de la propriétaire de la fiche (son compte, son numéro, ou un numéro qu'elle
--       a déjà utilisé pour payer : referral_self_payer) ; parrain qui est l'acheteur ou dont c'est le numéro ; parrain
--       déjà servi pour ce paiement (jamais deux commissions au même parrain : par exemple le parrain de la prestataire qui
--       paie son abonnement est servi côté acheteur, au taux de la relation) ;
--     - message d'erreur du paiement introuvable écrit en phrase (lu par tests/schema/design1b-mots.test.ts) ;
--     lignes remplacées déclarées dans tests/helpers/recopies-declarees.ts ;
--  2. fin_referral_on_refund (recopie de 20261106000004_lot8_commissions.sql:123-192) : verrou des commissions du paiement
--     par identifiant croissant, puis boucle dans l'ordre de priorité (acheteur avant vendeur, N1 avant N2) ; les lignes de
--     remplacement (prorata) et de régularisation gardent le côté de la commission d'origine (side = c.side) ; le reste est
--     inchangé (annulation, prorata borné par le budget restant, régularisation d'une commission déjà versée) ;
--  3. referral_provider_simulation (nouvelle, lecture seule) : simulateur du portefeuille.
-- Écritures d'argent : celles des deux recopies (referral_commissions), déclarées dans tests/helpers/ecritures-argent.ts ;
-- grand livre par fin_ledger_credit et fin_ledger_debit (appels, non recopiées). Aucune écriture en SQL dynamique.
-- Sans BEGIN ni COMMIT, rejouable. Droits : rôle de service seul.
--
-- CORRECTIFS APRÈS LA CONTRE-VÉRIFICATION (docs/audit-lot13c1.md ; décisions de Fallou du 29/11), lignes ajoutées seulement :
--  - achat chez soi (private.referral_own_purchase, migration 4) : l'acheteur est la propriétaire de la fiche vendeuse ou un
--    membre de son équipe (contrôleurs, livreurs), ou paie au même numéro que l'un d'eux → aucune commission, d'aucun côté
--    (abonnement hors règle : Event Village vend) ;
--  - T1 : parrain lié à la prestataire par un numéro (private.referral_links, migration 4) → aucune commission côté
--    vendeur pour ce paiement, cas écrit au journal (audit_logs, REFERRAL_LINKED_ACCOUNTS, une fois par paiement), aucun
--    avis au parrain. Limite connue : un troisième numéro jamais utilisé passe encore (registre des comptes liés : 13d).
-- ============================================================================


-- ============================================================================
-- 1. calculate_referral_commissions (recopie de 20261130000005_l12a_paiement.sql:429-534, dernière définition)
-- ============================================================================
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
    v_calc := public.fin_round_2(v_payment.net_event_village_revenue * v_rel_n1.rate_n2_at_creation / 100);
    v_amount := LEAST(v_calc, v_budget);
    IF public.referral_self_payer(v_rel_n2.sponsor_id, v_payment.payer_phone) THEN
        v_amount := 0;
    END IF;
    IF v_amount > 0 THEN
        INSERT INTO public.referral_commissions (sponsor_id, referred_id, generation, referral_type, payment_id, eligible_net_revenue,
                                                 commission_rate, amount, status, idempotency_key, available_at, kind, uncapped_amount)
        VALUES (v_rel_n2.sponsor_id, v_payment.client_id, 'N2', v_rel_n1.referral_type, v_payment.id, v_payment.net_event_village_revenue,
                v_rel_n1.rate_n2_at_creation, v_amount, 'PENDING', 'COMM_N2_' || v_payment.id || '_' || v_rel_n2.sponsor_id, v_available, 'COMMISSION',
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


-- ============================================================================
-- 2. fin_referral_on_refund (recopie de 20261106000004_lot8_commissions.sql:123-192, dernière définition)
-- ============================================================================
CREATE OR REPLACE FUNCTION public.fin_referral_on_refund(p_payment_id uuid, p_refund_id uuid, p_prev_refunded numeric, p_new_refunded numeric)
RETURNS void
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_total numeric;
    c record;
    v_eff numeric;
    v_new numeric;
    v_id uuid;
    v_budget numeric;
    v_prorata numeric;
BEGIN
    SELECT amount, GREATEST(net_event_village_revenue - refunded_net_revenue, 0) INTO v_total, v_budget
      FROM public.payments WHERE id = p_payment_id;
    IF v_total IS NULL OR v_total <= 0 OR p_new_refunded <= p_prev_refunded THEN
        RETURN;
    END IF;
    -- Lot 13c-1 : verrou des commissions du paiement par identifiant croissant (même ordre que referral_commissions_realign),
    -- puis traitement dans l'ordre de priorité du calcul : acheteur N1, acheteur N2, vendeur N1, vendeur N2
    PERFORM 1 FROM public.referral_commissions
     WHERE payment_id = p_payment_id AND kind = 'COMMISSION' AND status <> 'CANCELLED'
     ORDER BY id FOR UPDATE;
    FOR c IN
        SELECT * FROM public.referral_commissions
         WHERE payment_id = p_payment_id AND kind = 'COMMISSION' AND status <> 'CANCELLED'
         ORDER BY (side = 'SELLER'), generation, id FOR UPDATE
    LOOP
        v_eff := c.amount + COALESCE((SELECT sum(amount) FROM public.referral_commissions WHERE regularizes_id = c.id), 0);
        CONTINUE WHEN v_eff <= 0;
        v_prorata := CASE WHEN p_new_refunded >= v_total THEN 0
                          ELSE public.fin_round_2(v_eff * (v_total - p_new_refunded) / (v_total - p_prev_refunded)) END;
        v_new := LEAST(v_prorata, v_budget);
        v_budget := v_budget - LEAST(v_new, v_eff);
        CONTINUE WHEN v_new >= v_eff;

        IF c.paid_amount = 0 AND c.status IN ('PENDING', 'AVAILABLE')
           AND NOT EXISTS (SELECT 1 FROM public.referral_commissions WHERE regularizes_id = c.id) THEN
            -- Jamais versée : annulée, et remplacée au prorata pour un remboursement partiel
            UPDATE public.referral_commissions
               SET status = 'CANCELLED', cancelled_at = now(), refund_id = p_refund_id, updated_at = now(),
                   cancellation_reason = CASE WHEN v_new = 0 THEN 'REMBOURSEMENT' ELSE 'RECALCUL_PRORATA' END
             WHERE id = c.id;
            PERFORM public.fin_ledger_debit(c.sponsor_id, 'PARRAINAGE', NULL, 'COMMISSION_ANNULEE', c.amount, GREATEST(now(), c.available_at),
                                            jsonb_build_object('payment_id', p_payment_id, 'commission_id', c.id, 'refund_id', p_refund_id),
                                            'COMM-ANN-' || c.id::text, 'Commission annulée : remboursement du filleul');
            IF v_new > 0 THEN
                INSERT INTO public.referral_commissions (sponsor_id, referred_id, generation, referral_type, payment_id, eligible_net_revenue,
                                                         commission_rate, amount, status, idempotency_key, available_at, kind, replaces_id, refund_id, uncapped_amount, side)
                VALUES (c.sponsor_id, c.referred_id, c.generation, c.referral_type, c.payment_id, c.eligible_net_revenue,
                        c.commission_rate, v_new, c.status, c.idempotency_key || '-R-' || p_refund_id::text, c.available_at,
                        'COMMISSION', c.id, p_refund_id, CASE WHEN v_prorata > v_new THEN v_prorata END, c.side)
                RETURNING id INTO v_id;
                PERFORM public.fin_ledger_credit(c.sponsor_id, 'PARRAINAGE', NULL, 'COMMISSION', v_new, c.available_at,
                                                 jsonb_build_object('payment_id', p_payment_id, 'commission_id', v_id),
                                                 'COMM-' || v_id::text, 'Commission recalculée au prorata du remboursement');
            END IF;
        ELSE
            -- Déjà versée (même en partie) : régularisation négative, déduite des gains futurs
            INSERT INTO public.referral_commissions (sponsor_id, referred_id, generation, referral_type, payment_id, eligible_net_revenue,
                                                     commission_rate, amount, status, idempotency_key, available_at, kind, regularizes_id, refund_id, side)
            VALUES (c.sponsor_id, c.referred_id, c.generation, c.referral_type, c.payment_id, c.eligible_net_revenue,
                    c.commission_rate, v_new - v_eff, 'AVAILABLE', 'REGUL-' || c.id::text || '-' || p_refund_id::text, now(),
                    'REGULARISATION', c.id, p_refund_id, c.side)
            RETURNING id INTO v_id;
            PERFORM public.fin_ledger_debit(c.sponsor_id, 'PARRAINAGE', NULL, 'REGULARISATION', v_eff - v_new, now(),
                                            jsonb_build_object('payment_id', p_payment_id, 'commission_id', v_id, 'refund_id', p_refund_id),
                                            'REGUL-' || v_id::text, 'Régularisation : commission déjà versée, remboursement du filleul');
        END IF;
    END LOOP;
END;
$$;


-- ============================================================================
-- 3. referral_provider_simulation(p_user, p_prices) : simulateur du portefeuille (lecture seule)
-- ============================================================================
-- « Si votre prestataire vend 100 billets à 5 000 F, vous gagnez environ … F » : pour chaque prix, commission N1 par
-- billet qu'un NOUVEAU filleul prestataire rapporterait au compte p_user, avec les vrais réglages : frais de service et
-- frais de l'opérateur (finance_compute, le plus défavorable de Wave et Orange Money : jamais une promesse trop haute),
-- taux N1 de la grille CLIENT_TO_PRESTATAIRE du statut actuel du compte (celui que figerait une inscription aujourd'hui).
-- Le plafond commun ne coupe rien avec la grille (au plus 10 + 3 + 10 + 3 = 26 % du revenu net : un acheteur invité comme
-- prestataire par un Ambassadeur paie au taux de sa relation, 10 et 3, et la prestataire qui vend aussi). Prix hors de ]0, 1 000 000]
-- ignorés ; 10 prix au plus.
CREATE OR REPLACE FUNCTION public.referral_provider_simulation(p_user uuid, p_prices numeric[])
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_status text;
    v_cfg record;
    v_price numeric;
    v_op text;
    v_net numeric;
    v_worst numeric;
    v_out jsonb := '[]'::jsonb;
BEGIN
    SELECT COALESCE(u.referral_status::text, 'STANDARD') INTO v_status FROM public.users u WHERE u.id = p_user;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'USER_NOT_FOUND');
    END IF;
    SELECT rc.rate_n1, rc.rate_n2, rc.duration_months INTO v_cfg
      FROM public.referral_config rc
     WHERE rc.sponsor_status = v_status::public.referral_status AND rc.referral_type = 'CLIENT_TO_PRESTATAIRE' AND rc.is_active;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NO_PROVIDER_RATE');
    END IF;
    FOREACH v_price IN ARRAY COALESCE(p_prices[1:10], ARRAY[]::numeric[]) LOOP
        CONTINUE WHEN v_price IS NULL OR v_price <= 0 OR v_price > 1000000;
        v_worst := NULL;
        FOREACH v_op IN ARRAY ARRAY['WAVE', 'ORANGE_MONEY'] LOOP
            v_net := (public.finance_compute('TICKET', jsonb_build_array(jsonb_build_object('unit_price', v_price, 'quantity', 1)), v_op)
                      ->> 'net_event_village_revenue')::numeric;
            v_worst := LEAST(COALESCE(v_worst, v_net), v_net);
        END LOOP;
        v_out := v_out || jsonb_build_array(jsonb_build_object(
            'unit_price', v_price,
            'net_per_ticket', GREATEST(COALESCE(v_worst, 0), 0),
            'commission_per_ticket', public.fin_round_2(GREATEST(COALESCE(v_worst, 0), 0) * v_cfg.rate_n1 / 100)));
    END LOOP;
    RETURN jsonb_build_object('ok', true, 'sponsor_status', v_status, 'rate_n1', v_cfg.rate_n1, 'rate_n2', v_cfg.rate_n2,
                              'duration_months', v_cfg.duration_months, 'prices', v_out);
END;
$$;
REVOKE ALL ON FUNCTION public.referral_provider_simulation(uuid, numeric[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.referral_provider_simulation(uuid, numeric[]) TO service_role;
COMMENT ON FUNCTION public.referral_provider_simulation(uuid, numeric[]) IS
    'Lot 13c-1 : commission N1 par billet qu''un nouveau filleul prestataire rapporterait (frais réels, opérateur le plus défavorable, taux de la grille du statut actuel). Lecture seule, rôle de service seul.';

-- Recopies : droits réaffirmés (CREATE OR REPLACE les garde ; rôle de service seul, jamais anon ni authenticated)
REVOKE ALL ON FUNCTION public.calculate_referral_commissions(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.calculate_referral_commissions(uuid) TO service_role;
REVOKE ALL ON FUNCTION public.fin_referral_on_refund(uuid, uuid, numeric, numeric) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.fin_referral_on_refund(uuid, uuid, numeric, numeric) TO service_role;

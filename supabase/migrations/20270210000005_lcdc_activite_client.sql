-- ============================================================================
-- EVENT VILLAGE — LOT « Ajustements du cahier des charges », migration 5/5 : synthèse du client (§ 157)
-- ============================================================================
-- Décision de Fallou du 05/12 (point 5) : sur le profil du client, une petite synthèse en lecture seule, en une seule
-- lecture agrégée : dépenses du mois et de l'année (heure de Dakar), sorties de l'année, commissions gagnées et
-- disponibles. Rien plutôt que faux :
--  - dépenses : paiements EN LIGNE réussis du compte (billets, tables, salles, commandes), montant payé moins ce qui a
--    été remboursé ; abonnements et mises en avant (dépenses de professionnel) exclus ; paiements en cours de
--    remboursement exclus ; ventes au guichet jamais comptées (aucun compte rattaché) ;
--  - sorties : événements distincts de l'année pour lesquels un billet du compte a été scanné à l'entrée ;
--  - commissions gagnées : somme des commissions du compte non annulées (régularisations comprises, jamais négative à
--    l'écran) ; disponibles : montant retirable de finance_account_balance (compte PARRAINAGE), règle du portefeuille.
-- Lecture seule, au rôle de service seul (la route lit le compte connecté). Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

CREATE OR REPLACE FUNCTION public.client_activity_summary(p_user uuid)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_now     timestamp := now() AT TIME ZONE 'Africa/Dakar';
    v_month   timestamptz := date_trunc('month', v_now) AT TIME ZONE 'Africa/Dakar';
    v_year    timestamptz := date_trunc('year', v_now) AT TIME ZONE 'Africa/Dakar';
    v_spent_m numeric;
    v_spent_y numeric;
    v_outings integer;
    v_earned  numeric;
    v_balance jsonb;
BEGIN
    IF p_user IS NULL OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = p_user) THEN
        RETURN NULL;
    END IF;
    SELECT COALESCE(sum(GREATEST(p.amount - p.refunded_amount, 0)) FILTER (WHERE p.paid_at >= v_month), 0),
           COALESCE(sum(GREATEST(p.amount - p.refunded_amount, 0)), 0)
      INTO v_spent_m, v_spent_y
      FROM public.payments p
     WHERE p.client_id = p_user AND p.is_platform_payment AND p.status::text IN ('SUCCESS', 'REFUNDED')
       AND p.payment_target::text IN ('TICKET', 'EVENT_TABLE', 'HALL_RESERVATION', 'TABLE_RESERVATION', 'ORDER')
       AND p.paid_at >= v_year;
    SELECT count(DISTINCT t.event_id)::integer INTO v_outings
      FROM public.tickets t
     WHERE t.user_id = p_user AND t.checked_in_at IS NOT NULL AND t.checked_in_at >= v_year;
    SELECT COALESCE(sum(c.amount), 0) INTO v_earned
      FROM public.referral_commissions c
     WHERE c.sponsor_id = p_user AND c.status::text <> 'CANCELLED';
    v_balance := public.finance_account_balance(p_user, 'PARRAINAGE');
    RETURN jsonb_build_object(
        'spent_month', v_spent_m,
        'spent_year', v_spent_y,
        'outings_year', v_outings,
        'commissions_earned', GREATEST(v_earned, 0),
        'commissions_available', COALESCE((v_balance->>'withdrawable')::numeric, 0),
        'year', extract(year FROM v_now)::integer);
END;
$$;
REVOKE ALL ON FUNCTION public.client_activity_summary(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.client_activity_summary(uuid) TO service_role;

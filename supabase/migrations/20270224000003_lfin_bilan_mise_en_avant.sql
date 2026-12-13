-- Lot « Finitions » (décision 3) — bilan de mise en avant pour l'organisateur.
-- Pour chaque mise en avant en cours ou terminée (commande ACTIVE, même arrêtée) : billets vendus et montant des
-- ventes pendant la période, comparés à la même durée juste avant. Formulation honnête : aucune promesse de lien
-- de cause. Vendu = billet VALIDE ou UTILISE (hors invitations), comme le tableau de bord partenaire ; montant =
-- somme des prix de ces billets. Lecture seule : aucune écriture d'argent.

CREATE OR REPLACE FUNCTION public.promotion_sales_report(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user uuid := public.try_uuid(p->>'user_id');
    v_partner uuid;
BEGIN
    SELECT pa.id INTO v_partner FROM public.partners pa WHERE pa.user_id = v_user ORDER BY pa.created_at LIMIT 1;
    IF v_partner IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_PARTNER');
    END IF;
    RETURN jsonb_build_object('ok', true, 'items', COALESCE((SELECT jsonb_agg(x ORDER BY x.start_day DESC, x.created_at DESC) FROM (
        SELECT po.id AS order_id, po.event_id, e.title AS event_title,
               po.start_day, po.end_day, po.status,
               CASE WHEN po.stopped_at IS NOT NULL THEN 'ARRETEE'
                    WHEN po.end_day < (now() AT TIME ZONE 'Africa/Dakar')::date THEN 'TERMINEE'
                    ELSE 'EN_COURS' END AS period_state,
               (SELECT count(*) FROM public.tickets t
                 WHERE t.event_id = po.event_id AND t.status IN ('VALIDE', 'UTILISE')
                   AND t.sale_channel IS DISTINCT FROM 'INVITATION'
                   AND t.created_at >= (po.start_day::timestamp AT TIME ZONE 'Africa/Dakar')
                   AND t.created_at < ((po.end_day + 1)::timestamp AT TIME ZONE 'Africa/Dakar')) AS tickets_during,
               (SELECT COALESCE(sum(t.price), 0) FROM public.tickets t
                 WHERE t.event_id = po.event_id AND t.status IN ('VALIDE', 'UTILISE')
                   AND t.sale_channel IS DISTINCT FROM 'INVITATION'
                   AND t.created_at >= (po.start_day::timestamp AT TIME ZONE 'Africa/Dakar')
                   AND t.created_at < ((po.end_day + 1)::timestamp AT TIME ZONE 'Africa/Dakar')) AS amount_during,
               (SELECT count(*) FROM public.tickets t
                 WHERE t.event_id = po.event_id AND t.status IN ('VALIDE', 'UTILISE')
                   AND t.sale_channel IS DISTINCT FROM 'INVITATION'
                   AND t.created_at >= ((po.start_day - (po.end_day - po.start_day + 1))::timestamp AT TIME ZONE 'Africa/Dakar')
                   AND t.created_at < (po.start_day::timestamp AT TIME ZONE 'Africa/Dakar')) AS tickets_before,
               (SELECT COALESCE(sum(t.price), 0) FROM public.tickets t
                 WHERE t.event_id = po.event_id AND t.status IN ('VALIDE', 'UTILISE')
                   AND t.sale_channel IS DISTINCT FROM 'INVITATION'
                   AND t.created_at >= ((po.start_day - (po.end_day - po.start_day + 1))::timestamp AT TIME ZONE 'Africa/Dakar')
                   AND t.created_at < (po.start_day::timestamp AT TIME ZONE 'Africa/Dakar')) AS amount_before,
               po.created_at
          FROM public.promotion_orders po
          JOIN public.events e ON e.id = po.event_id
         WHERE po.partner_id = v_partner AND po.status = 'ACTIVE'
           AND po.start_day <= (now() AT TIME ZONE 'Africa/Dakar')::date
         ORDER BY po.start_day DESC, po.created_at DESC LIMIT 50) x), '[]'::jsonb));
END;
$$;
REVOKE ALL ON FUNCTION public.promotion_sales_report(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.promotion_sales_report(jsonb) TO service_role;

-- ============================================================================
-- EVENT VILLAGE — LOT « LÉGAL A » (6/6) : REÇU DE CHAQUE PAIEMENT (écart G5 ; décisions Q6 et Q16 du 29/11/2026)
-- ============================================================================
-- Consigne, point 6 : page et PDF « Reçu » pour chaque paiement : vendeur (partenaire, pour son compte) et Event Village
-- (frais de service), détail, total, moyen de paiement, numéro de commande, date ; TVA selon le réglage ; mentions
-- légales d'Event Village. AUCUN montant calculé dans le navigateur : tout vient d'ici, lu sur le paiement.
--  - Montants : total = payments.amount ; frais de service (Event Village, en son nom) = payments.service_fee ; part
--    vendue au nom et pour le compte du partenaire = payments.facial_amount (à défaut amount − service_fee) ; déjà rendu =
--    payments.refunded_amount. Un abonnement est vendu par Event Village en son nom (aucun partenaire).
--  - TVA (Q16) : seulement si « Assujettie à la TVA » vaut oui ; montant TTC, TVA comprise sur ce que vend Event Village
--    en son nom (frais de service ; prix entier pour un abonnement), arrondie au franc : base × taux / (100 + taux).
--  - Vendeur (Q6) : nom commercial, et la raison sociale et le NINEA du partenaire s'ils sont renseignés. Montrés au seul
--    acheteur (propriétaire du paiement), jamais dans une page publique (règle de la carte B3 inchangée).
-- Lecture seule ; rôle de service seulement (route serveur, après la session). Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

CREATE OR REPLACE FUNCTION public.payment_receipt(p_payment uuid, p_user uuid)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    p          record;
    v_partner  uuid;
    pa         record;
    v_legal    jsonb;
    v_lines    jsonb := '[]'::jsonb;
    v_facial   numeric;
    v_vat_on   boolean;
    v_rate     numeric;
    v_base     numeric;
    v_vat      numeric := 0;
    v_label    text;
    v_seller   jsonb;
BEGIN
    SELECT * INTO p FROM public.payments WHERE id = p_payment;
    IF NOT FOUND OR p_user IS NULL OR p.client_id <> p_user THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_FOUND', 'message', 'Reçu introuvable.');
    END IF;
    IF NOT COALESCE(p.is_platform_payment, FALSE) OR p.status::text NOT IN ('SUCCESS', 'PARTIAL', 'REFUND_PENDING', 'REFUNDED') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOT_PAID', 'message', 'Ce paiement n’a pas abouti : il n’a pas de reçu.');
    END IF;

    SELECT jsonb_object_agg(replace(s.key, 'legal.', ''), btrim(s.value)) INTO v_legal FROM public.legal_settings s;
    v_legal := COALESCE(v_legal, '{}'::jsonb);

    -- Détail selon l'achat (libellés seulement ; les montants des lignes sont ceux enregistrés à la vente)
    IF p.payment_target::text = 'TICKET' THEN
        SELECT e.title || ' — ' || to_char(public.event_start_at(e.id) AT TIME ZONE 'Africa/Dakar', 'DD/MM/YYYY HH24:MI')
          INTO v_label FROM public.events e WHERE e.id = p.event_id;
        v_lines := v_lines || jsonb_build_array(jsonb_build_object('label', COALESCE(v_label, 'Billets'), 'kind', 'HEADING'));
        IF EXISTS (SELECT 1 FROM public.event_table_bookings b WHERE b.payment_id = p.id) THEN
            SELECT v_lines || COALESCE(jsonb_agg(jsonb_build_object('label', format('Table de %s places', b.seats), 'quantity', 1,
                                                                    'amount', COALESCE(p.facial_amount, p.amount - p.service_fee))), '[]'::jsonb)
              INTO v_lines FROM public.event_table_bookings b WHERE b.payment_id = p.id;
        ELSE
            SELECT v_lines || COALESCE(jsonb_agg(jsonb_build_object('label', x.name, 'quantity', x.n, 'unit_price', x.price,
                                                                    'amount', x.n * x.price) ORDER BY x.name, x.price), '[]'::jsonb)
              INTO v_lines
              FROM (SELECT c.name, t.price, count(*)::int AS n
                      FROM public.tickets t JOIN public.ticket_categories c ON c.id = t.category_id
                     WHERE t.payment_id = p.id
                     GROUP BY c.name, t.price) x;
        END IF;
        v_partner := COALESCE(p.partner_id, (SELECT e.partner_id FROM public.events e WHERE e.id = p.event_id));
    ELSIF p.payment_target::text = 'HALL_RESERVATION' THEN
        SELECT format('Salle « %s », %s', h.name,
                      CASE WHEN hr.start_date = hr.end_date THEN 'le ' || to_char(hr.start_date, 'DD/MM/YYYY')
                           ELSE 'du ' || to_char(hr.start_date, 'DD/MM/YYYY') || ' au ' || to_char(hr.end_date, 'DD/MM/YYYY') END)
                 || CASE upper(COALESCE(p.metadata->>'part', '')) WHEN 'ACOMPTE' THEN ' — acompte' WHEN 'SOLDE' THEN ' — solde'
                                                                   WHEN 'INTEGRAL' THEN ' — totalité' ELSE '' END,
               hr.partner_id
          INTO v_label, v_partner
          FROM public.hall_reservations hr JOIN public.halls h ON h.id = hr.hall_id
         WHERE hr.id = p.hall_reservation_id;
        v_lines := jsonb_build_array(jsonb_build_object('label', COALESCE(v_label, 'Réservation de salle'), 'quantity', 1,
                                                        'amount', COALESCE(p.facial_amount, p.amount - p.service_fee)));
    ELSIF p.payment_target::text = 'TABLE_RESERVATION' THEN
        SELECT format('Table chez « %s », le %s, %s personne(s) — acompte', v.name,
                      to_char(lower(tr.slot), 'DD/MM/YYYY HH24:MI'), tr.guest_count),
               COALESCE(v.partner_id, tr.partner_id)
          INTO v_label, v_partner
          FROM public.table_reservations tr LEFT JOIN public.venues v ON v.id = tr.venue_id
         WHERE tr.id = p.table_reservation_id;
        v_lines := jsonb_build_array(jsonb_build_object('label', COALESCE(v_label, 'Réservation de table'), 'quantity', 1,
                                                        'amount', COALESCE(p.facial_amount, p.amount - p.service_fee)));
    ELSIF p.payment_target::text = 'ORDER' THEN
        SELECT format('Commande chez « %s »', v.name), o.partner_id INTO v_label, v_partner
          FROM public.orders o LEFT JOIN public.venues v ON v.id = o.venue_id
         WHERE o.id = p.order_id;
        v_lines := jsonb_build_array(jsonb_build_object('label', COALESCE(v_label, 'Commande'), 'kind', 'HEADING'));
        SELECT v_lines || COALESCE(jsonb_agg(jsonb_build_object('label', i.product_name, 'quantity', i.quantity,
                                                                'unit_price', i.unit_price, 'amount', i.total_price)
                                             ORDER BY i.created_at, i.id), '[]'::jsonb)
          INTO v_lines FROM public.order_items i WHERE i.order_id = p.order_id;
        IF upper(COALESCE(p.metadata->>'part', '')) = 'SOLDE' THEN
            v_lines := v_lines || jsonb_build_array(jsonb_build_object('label', 'Solde payé en ligne', 'kind', 'NOTE'));
        ELSIF COALESCE(p.facial_amount, p.amount - p.service_fee) < COALESCE((SELECT o.total_amount FROM public.orders o WHERE o.id = p.order_id), 0) THEN
            v_lines := v_lines || jsonb_build_array(jsonb_build_object('label', 'Part payée en ligne (le reste se règle à la remise)', 'kind', 'NOTE'));
        END IF;
    ELSIF p.payment_target::text = 'SUBSCRIPTION' THEN
        SELECT 'Abonnement ' || sp.name INTO v_label FROM public.subscription_plans sp WHERE sp.id = p.subscription_plan_id;
        v_lines := jsonb_build_array(jsonb_build_object('label', COALESCE(v_label, 'Abonnement'), 'quantity', 1, 'amount', p.amount));
        v_partner := NULL;
    END IF;

    IF p.payment_target::text = 'SUBSCRIPTION' THEN
        v_facial := 0;
        v_seller := NULL;
    ELSE
        v_facial := COALESCE(p.facial_amount, p.amount - p.service_fee);
        SELECT pt.commercial_name, pt.company_name, pt.ninea INTO pa FROM public.partners pt WHERE pt.id = v_partner;
        v_seller := jsonb_build_object(
            'name', COALESCE(NULLIF(btrim(COALESCE(pa.commercial_name, '')), ''), 'Partenaire Event Village'),
            'legal_name', NULLIF(btrim(COALESCE(pa.company_name, '')), ''),
            'ninea', NULLIF(btrim(COALESCE(pa.ninea, '')), ''));
    END IF;

    v_vat_on := COALESCE(v_legal->>'tva_assujettie', 'false') = 'true';
    v_rate := COALESCE(NULLIF(v_legal->>'tva_taux', '')::numeric, 18);
    v_base := CASE WHEN p.payment_target::text = 'SUBSCRIPTION' THEN p.amount ELSE COALESCE(p.service_fee, 0) END;
    IF v_vat_on AND v_rate > 0 THEN
        v_vat := round(v_base * v_rate / (100 + v_rate));
    END IF;

    RETURN jsonb_build_object(
        'ok', true,
        'payment_id', p.id,
        'receipt_number', 'REC-' || to_char(COALESCE(p.paid_at, p.created_at) AT TIME ZONE 'Africa/Dakar', 'YYYYMMDD') || '-'
                          || upper(left(replace(p.id::text, '-', ''), 8)),
        'order_number', COALESCE(p.external_order_id, p.transaction_id),
        'paid_at', COALESCE(p.paid_at, p.created_at),
        'target', p.payment_target::text,
        'status', p.status::text,
        'operator', p.operator,
        'payer_phone_end', CASE WHEN p.payer_phone IS NOT NULL AND length(p.payer_phone) >= 2 THEN right(p.payer_phone, 2) END,
        'lines', v_lines,
        'seller', v_seller,
        'amounts', jsonb_build_object(
            'seller_part', v_facial,
            'service_fee', COALESCE(p.service_fee, 0),
            'service_fee_rate', p.service_fee_rate,
            'total', p.amount,
            'refunded', COALESCE(p.refunded_amount, 0),
            'currency', COALESCE(p.currency, 'XOF')),
        'vat', jsonb_build_object('applicable', v_vat_on, 'rate', v_rate, 'base', v_base, 'amount', v_vat),
        'event_village', jsonb_build_object(
            'raison_sociale', NULLIF(v_legal->>'raison_sociale', ''), 'forme', NULLIF(v_legal->>'forme', ''),
            'siege', NULLIF(v_legal->>'siege', ''), 'rccm', NULLIF(v_legal->>'rccm', ''), 'ninea', NULLIF(v_legal->>'ninea', ''),
            'email', NULLIF(v_legal->>'email', ''), 'telephone', NULLIF(v_legal->>'telephone', '')));
END;
$$;
REVOKE ALL ON FUNCTION public.payment_receipt(uuid, uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.payment_receipt(uuid, uuid) TO service_role;

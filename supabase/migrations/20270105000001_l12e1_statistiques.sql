-- ============================================================================
-- EVENT VILLAGE — LOT 12e-1, migration 01 : statistiques des commandes (partenaire et administration)
-- ============================================================================
-- Cahier des charges V3.0 : § 73 « STATISTIQUES — commandes ; ventes ; panier moyen ; produits populaires ; livraisons ;
-- annulations ; paiements » ; § 159 « COMMANDES — nombre ; ventes ; panier moyen ; produits populaires ; livraisons ;
-- annulations » ; § 158 (partenaire : commandes, produits, chiffre d'affaires, paiements) ; § 163 (tableau de bord global).
--
-- Lecture seule : aucune donnée écrite, aucune fonction existante recopiée (fonctions NOUVELLES seulement), aucun droit
-- de table changé. Tous les montants sont calculés ici, jamais dans le navigateur.
--
-- Définitions (rapport docs/lot12e1-rapport.md, § « Égalité avec la finance ») :
--  - commandes de la période : commandes d'un établissement TRANSMISES (received_at : payées, ou payables à la remise ;
--    jamais une commande non payée) dont la réception tombe dans la période, en heure de Dakar ;
--  - ventes en ligne : écritures VENTE du grand livre de la partenaire (compte ORGANISATEUR) des paiements de commande,
--    datées de la période ; part reprise : écritures REMBOURSEMENT des mêmes paiements (montant positif) ; net = ventes −
--    part reprise : exactement ce que lisent GET /api/partner/finance (breakdown.orders) et GET /api/partner/stats
--    (revenue.orders). Un remboursement pris en charge par Event Village (lot 12d, P1 : refunds.facial_part = 0) n'écrit
--    rien au grand livre de la partenaire : ses ventes ne baissent pas ;
--  - remboursements aux clients : refunds des paiements de commande créés dans la période (montant rendu, part reprise
--    sur l'établissement = facial_part, part d'Event Village = le reste) ;
--  - espèces reçues à la remise : orders.onsite_amount des commandes remises dans la période (hors Event Village : jamais
--    une écriture du grand livre ; montrées à part) ;
--  - panier moyen : moyenne de goods_total (plats, suppléments et livraison) des commandes remises de la période.
--
--  1. index pour les agrégats sur un an (plans montrés au rapport, tests/parcours/l12e1-perf.test.ts) ;
--  2. aides private (à aucun rôle de l'API) : order_stats_pct, order_stats_change, order_stats_period,
--     order_stats_figures, order_stats_detail, order_stats_watch ;
--  3. order_stats_partner(p) : établissements de la partenaire du compte seulement (un ou tous) ;
--  4. order_stats_admin(p) : droit payments.read (ou super-administrateur), toute la plateforme, filtres partenaire et
--     établissement, établissements à surveiller en tête.
-- Jamais un nom, un numéro ou une adresse de client, ni un classement de clients : seuls des comptes et des sommes ; les
-- livreurs (membres de l'équipe de la partenaire) apparaissent par prénom et initiale.
-- Fonctions publiques au seul rôle de service. Rejouable : CREATE INDEX IF NOT EXISTS, CREATE OR REPLACE, REVOKE et GRANT
-- idempotents. Aucun BEGIN ni COMMIT.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. Index (agrégats d'une période, par partenaire, par établissement ou pour toute la plateforme)
-- ----------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_orders_stats_partner ON public.orders (partner_id, received_at)
    WHERE venue_id IS NOT NULL AND received_at IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_orders_stats_venue ON public.orders (venue_id, received_at)
    WHERE received_at IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_orders_stats_received ON public.orders (received_at)
    WHERE venue_id IS NOT NULL AND received_at IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_orders_stats_handover_partner ON public.orders (partner_id, handed_over_at)
    WHERE venue_id IS NOT NULL AND order_state = 'REMISE' AND onsite_amount IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_orders_stats_handover ON public.orders (handed_over_at)
    WHERE venue_id IS NOT NULL AND order_state = 'REMISE' AND onsite_amount IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_finance_ledger_stats_partner ON public.finance_ledger (partner_id, created_at)
    WHERE account_kind = 'ORGANISATEUR' AND entry_type IN ('VENTE', 'REMBOURSEMENT');
CREATE INDEX IF NOT EXISTS idx_finance_ledger_stats ON public.finance_ledger (created_at)
    WHERE account_kind = 'ORGANISATEUR' AND entry_type IN ('VENTE', 'REMBOURSEMENT');
CREATE INDEX IF NOT EXISTS idx_refunds_created ON public.refunds (created_at);

-- ----------------------------------------------------------------------------
-- 2. Aides
-- ----------------------------------------------------------------------------
-- Part entière en pour cent (0 si le total est nul)
CREATE OR REPLACE FUNCTION private.order_stats_pct(p_n numeric, p_total numeric)
RETURNS integer
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
    SELECT CASE WHEN COALESCE(p_total, 0) > 0 THEN round(COALESCE(p_n, 0) * 100 / p_total)::integer ELSE 0 END;
$$;

-- Évolution entière en pour cent par rapport à la période précédente ; NULL si rien à comparer (période précédente nulle)
CREATE OR REPLACE FUNCTION private.order_stats_change(p_now numeric, p_before numeric)
RETURNS integer
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
    SELECT CASE WHEN COALESCE(p_before, 0) > 0 THEN round((COALESCE(p_now, 0) - p_before) * 100 / p_before)::integer END;
$$;

-- Période demandée (jours de Dakar, UTC toute l'année) : AUJOURDHUI, 7J, 30J (aujourd'hui compris), MOIS (mois en cours),
-- DATES (from et to au format AAAA-MM-JJ, inclus, 366 jours au plus, début pas après aujourd'hui) ; période précédente de
-- même longueur juste avant (MOIS : mêmes jours du mois précédent) ; découpage des courbes : heure (un jour), jour
-- (jusqu'à 62 jours), semaine (jusqu'à 186 jours), mois au-delà.
CREATE OR REPLACE FUNCTION private.order_stats_period(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_kind   text := upper(COALESCE(NULLIF(btrim(p->>'period'), ''), '7J'));
    v_today  date := (now() AT TIME ZONE 'Africa/Dakar')::date;
    v_from   date;
    v_to     date;
    v_days   integer;
    v_pfrom  date;
    v_pto    date;
BEGIN
    IF v_kind = 'AUJOURDHUI' THEN
        v_from := v_today; v_to := v_today;
    ELSIF v_kind = '7J' THEN
        v_from := v_today - 6; v_to := v_today;
    ELSIF v_kind = '30J' THEN
        v_from := v_today - 29; v_to := v_today;
    ELSIF v_kind = 'MOIS' THEN
        v_from := date_trunc('month', v_today::timestamp)::date; v_to := v_today;
    ELSIF v_kind = 'DATES' THEN
        IF COALESCE(p->>'from', '') !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' OR COALESCE(p->>'to', '') !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' THEN
            RETURN jsonb_build_object('ok', false, 'code', 'INVALID_PERIOD', 'message', 'Choisissez une date de début et une date de fin.');
        END IF;
        BEGIN
            v_from := (p->>'from')::date;
            v_to := (p->>'to')::date;
        EXCEPTION WHEN others THEN
            RETURN jsonb_build_object('ok', false, 'code', 'INVALID_PERIOD', 'message', 'Ces dates n’existent pas.');
        END;
        IF v_from > v_to THEN
            RETURN jsonb_build_object('ok', false, 'code', 'INVALID_PERIOD', 'message', 'La date de début doit précéder la date de fin.');
        END IF;
        IF v_from > v_today THEN
            RETURN jsonb_build_object('ok', false, 'code', 'INVALID_PERIOD', 'message', 'Choisissez une période qui a déjà commencé.');
        END IF;
        IF v_to - v_from + 1 > 366 THEN
            RETURN jsonb_build_object('ok', false, 'code', 'PERIOD_TOO_LONG', 'message', 'Choisissez une période d’un an au plus (366 jours).');
        END IF;
    ELSE
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_PERIOD', 'message', 'Période inconnue.');
    END IF;
    v_days := v_to - v_from + 1;
    IF v_kind = 'MOIS' THEN
        v_pfrom := (v_from::timestamp - interval '1 month')::date;
        v_pto := LEAST(v_pfrom + (v_days - 1), v_from - 1);
    ELSE
        v_pto := v_from - 1;
        v_pfrom := v_from - v_days;
    END IF;
    RETURN jsonb_build_object(
        'ok', true, 'kind', v_kind, 'from', v_from, 'to', v_to, 'days', v_days, 'today', v_today,
        'previous_from', v_pfrom, 'previous_to', v_pto,
        'bucket', CASE WHEN v_days = 1 THEN 'HEURE' WHEN v_days <= 62 THEN 'JOUR' WHEN v_days <= 186 THEN 'SEMAINE' ELSE 'MOIS' END,
        'from_ts', v_from::timestamp AT TIME ZONE 'Africa/Dakar',
        'to_ts', (v_to + 1)::timestamp AT TIME ZONE 'Africa/Dakar',
        'previous_from_ts', v_pfrom::timestamp AT TIME ZONE 'Africa/Dakar',
        'previous_to_ts', (v_pto + 1)::timestamp AT TIME ZONE 'Africa/Dakar');
END;
$$;

-- Chiffres clés d'une période (période en cours et période précédente) ; périmètre : une partenaire (p_partner), un
-- établissement (p_venue) ou toute la plateforme (les deux vides).
CREATE OR REPLACE FUNCTION private.order_stats_figures(p_partner uuid, p_venue uuid, p_from timestamptz, p_to timestamptz)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
SET plan_cache_mode = force_custom_plan
AS $$
DECLARE
    v_o record;
    v_l record;
    v_r record;
    v_cash numeric;
BEGIN
    SELECT count(*) AS received,
           count(*) FILTER (WHERE o.order_state = 'REMISE') AS handed,
           COALESCE(round(avg(o.goods_total) FILTER (WHERE o.order_state = 'REMISE')), 0) AS basket
      INTO v_o
      FROM public.orders o
     WHERE o.venue_id IS NOT NULL AND o.received_at >= p_from AND o.received_at < p_to
       AND (p_partner IS NULL OR o.partner_id = p_partner) AND (p_venue IS NULL OR o.venue_id = p_venue);

    SELECT COALESCE(sum(l.amount) FILTER (WHERE l.entry_type = 'VENTE'), 0) AS sales,
           COALESCE(-sum(l.amount) FILTER (WHERE l.entry_type = 'REMBOURSEMENT'), 0) AS taken_back
      INTO v_l
      FROM public.finance_ledger l
      JOIN public.payments py ON py.id = l.payment_id AND py.payment_target::text = 'ORDER'
      LEFT JOIN public.orders o ON o.id = py.order_id
     WHERE l.account_kind = 'ORGANISATEUR' AND l.entry_type IN ('VENTE', 'REMBOURSEMENT')
       AND l.created_at >= p_from AND l.created_at < p_to
       AND (p_partner IS NULL OR l.partner_id = p_partner) AND (p_venue IS NULL OR o.venue_id = p_venue);

    -- Correctifs après contre-vérification (T1a, T1b) : un remboursement de commande ne compte que pour un paiement qui a été
    -- une vente (écriture VENTE-<paiement> au grand livre ; un paiement arrivé trop tard ou en double, jamais une vente, est
    -- remboursé sans rien reprendre à l'établissement) ; la part reprise sur l'établissement se lit dans le grand livre
    -- (écriture REMB-<remboursement>) et dans la créance REMB-<remboursement>-CREANCE quand le solde ne suffisait pas
    -- (fin_ledger_debit, montrée à part) ; jamais dans refunds.facial_part
    SELECT count(*) AS n, COALESCE(sum(r.amount), 0) AS amount,
           COALESCE(sum((SELECT -sum(l.amount) FROM public.finance_ledger l WHERE l.source_key = 'REMB-' || r.id::text)), 0) AS ledger_part,
           COALESCE(sum((SELECT sum(d.amount) FROM public.finance_debts d WHERE d.source_key = 'REMB-' || r.id::text || '-CREANCE')), 0) AS debt_part
      INTO v_r
      FROM public.refunds r
      JOIN public.payments py ON py.id = r.payment_id AND py.payment_target::text = 'ORDER'
      LEFT JOIN public.orders o ON o.id = py.order_id
     WHERE r.created_at >= p_from AND r.created_at < p_to
       AND EXISTS (SELECT 1 FROM public.finance_ledger v WHERE v.source_key = 'VENTE-' || py.id::text)
       AND (p_partner IS NULL OR py.partner_id = p_partner) AND (p_venue IS NULL OR o.venue_id = p_venue);

    SELECT COALESCE(sum(o.onsite_amount), 0) INTO v_cash
      FROM public.orders o
     WHERE o.venue_id IS NOT NULL AND o.order_state = 'REMISE' AND o.onsite_amount IS NOT NULL
       AND o.handed_over_at >= p_from AND o.handed_over_at < p_to
       AND (p_partner IS NULL OR o.partner_id = p_partner) AND (p_venue IS NULL OR o.venue_id = p_venue);

    RETURN jsonb_build_object(
        'orders', v_o.received, 'handed', v_o.handed, 'basket', v_o.basket,
        -- Décision du 29/11 (T1b) : « repris » = écritures de remboursement réellement passées au grand livre ; une reprise
        -- devenue créance est à part (« À reprendre sur vos prochaines ventes ») ; les ventes nettes déduisent les deux
        'online_sales', v_l.sales, 'taken_back', v_l.taken_back, 'taken_back_debt', v_r.debt_part,
        'online_net', v_l.sales - v_l.taken_back - v_r.debt_part,
        'refunds', v_r.n, 'refunded', v_r.amount, 'refunded_taken_back', v_r.ledger_part, 'refunded_debt', v_r.debt_part,
        'refunded_by_event_village', v_r.amount - v_r.ledger_part - v_r.debt_part,
        'cash', v_cash);
END;
$$;

-- Détail d'une période : courbe, répartitions, issues, heures de pointe, plats, temps, livreurs, signalements.
-- p_bucket : HEURE, JOUR, SEMAINE ou MOIS ; p_full : relevé (toutes les lignes, 10 000 au plus) au lieu de l'écran (les
-- premières) ; p_more : écran avec « Voir plus » (500 lignes au plus par liste). Correctifs après contre-vérification (T2) :
-- chaque liste coupée est accompagnée de son total (products.sold, products.unsold, couriers_total, watch.venues).
CREATE OR REPLACE FUNCTION private.order_stats_detail(p_partner uuid, p_venue uuid, p_from timestamptz, p_to timestamptz,
                                                       p_bucket text, p_full boolean, p_more boolean DEFAULT false)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
SET plan_cache_mode = force_custom_plan
AS $$
DECLARE
    v_unit  text := CASE p_bucket WHEN 'HEURE' THEN 'hour' WHEN 'JOUR' THEN 'day' WHEN 'SEMAINE' THEN 'week' ELSE 'month' END;
    v_step  interval := CASE p_bucket WHEN 'HEURE' THEN interval '1 hour' WHEN 'JOUR' THEN interval '1 day'
                                       WHEN 'SEMAINE' THEN interval '1 week' ELSE interval '1 month' END;
    v_lfrom timestamp := p_from AT TIME ZONE 'Africa/Dakar';
    v_lto   timestamp := p_to AT TIME ZONE 'Africa/Dakar';
    v_top   integer := CASE WHEN p_full THEN 10000 WHEN p_more THEN 500 ELSE 5 END;
    v_rows  integer := CASE WHEN p_full THEN 10000 WHEN p_more THEN 500 ELSE 20 END;
    v_out   jsonb;
BEGIN
    WITH c AS MATERIALIZED (
        SELECT o.id, o.order_state AS st, o.delivery_mode::text AS mode, o.payment_type::text AS pay,
               o.received_at, o.accepted_at, o.preparing_at, o.ready_at, o.en_route_at, o.handed_over_at, o.closed_at,
               o.scheduled_for, o.courier_user_id, o.absent_reported_at,
               o.received_at AT TIME ZONE 'Africa/Dakar' AS lat
          FROM public.orders o
         WHERE o.venue_id IS NOT NULL AND o.received_at >= p_from AND o.received_at < p_to
           AND (p_partner IS NULL OR o.partner_id = p_partner) AND (p_venue IS NULL OR o.venue_id = p_venue)
    ), led AS MATERIALIZED (
        SELECT l.amount, l.created_at AT TIME ZONE 'Africa/Dakar' AS lat
          FROM public.finance_ledger l
          JOIN public.payments py ON py.id = l.payment_id AND py.payment_target::text = 'ORDER'
          LEFT JOIN public.orders o ON o.id = py.order_id
         WHERE l.account_kind = 'ORGANISATEUR' AND l.entry_type IN ('VENTE', 'REMBOURSEMENT')
           AND l.created_at >= p_from AND l.created_at < p_to
           AND (p_partner IS NULL OR l.partner_id = p_partner) AND (p_venue IS NULL OR o.venue_id = p_venue)
    ), deb AS MATERIALIZED (
        -- Correctifs après contre-vérification (T1b) : reprises parties en créance, datées du remboursement (comme le
        -- grand livre) ; la courbe des ventes nettes redonne le total des chiffres clés
        SELECT d.amount, r.created_at AT TIME ZONE 'Africa/Dakar' AS lat
          FROM public.refunds r
          JOIN public.payments py ON py.id = r.payment_id AND py.payment_target::text = 'ORDER'
          JOIN public.finance_debts d ON d.source_key = 'REMB-' || r.id::text || '-CREANCE'
          LEFT JOIN public.orders o ON o.id = py.order_id
         WHERE r.created_at >= p_from AND r.created_at < p_to
           AND EXISTS (SELECT 1 FROM public.finance_ledger v WHERE v.source_key = 'VENTE-' || py.id::text)
           AND (p_partner IS NULL OR py.partner_id = p_partner) AND (p_venue IS NULL OR o.venue_id = p_venue)
    ), cash AS MATERIALIZED (
        SELECT o.onsite_amount AS amount, o.onsite_recorded_by AS by_user, o.courier_user_id, o.cash_remitted_at,
               o.handed_over_at AT TIME ZONE 'Africa/Dakar' AS lat
          FROM public.orders o
         WHERE o.venue_id IS NOT NULL AND o.order_state = 'REMISE' AND o.onsite_amount IS NOT NULL
           AND o.handed_over_at >= p_from AND o.handed_over_at < p_to
           AND (p_partner IS NULL OR o.partner_id = p_partner) AND (p_venue IS NULL OR o.venue_id = p_venue)
    ), agg AS (
        SELECT count(*) AS received,
               count(*) FILTER (WHERE st = 'REMISE') AS handed,
               count(*) FILTER (WHERE st IN ('RECUE', 'ACCEPTEE', 'EN_PREPARATION', 'PRETE', 'EN_ROUTE')) AS ongoing,
               count(*) FILTER (WHERE st = 'ANNULEE_CLIENT') AS cancelled_client,
               count(*) FILTER (WHERE st = 'ANNULEE_PARTENAIRE') AS cancelled_partner,
               count(*) FILTER (WHERE st = 'ANNULEE_EV') AS cancelled_ev,
               count(*) FILTER (WHERE st = 'REFUSEE') AS refused,
               count(*) FILTER (WHERE st = 'SANS_REPONSE') AS no_response,
               count(*) FILTER (WHERE st = 'NON_RETIREE') AS not_collected,
               count(*) FILTER (WHERE absent_reported_at IS NOT NULL OR st = 'NON_RETIREE') AS absent,
               count(*) FILTER (WHERE mode = 'LIVRAISON') AS m_delivery,
               count(*) FILTER (WHERE mode = 'RETRAIT') AS m_pickup,
               count(*) FILTER (WHERE mode = 'SUR_PLACE') AS m_onsite,
               count(*) FILTER (WHERE pay = 'INTEGRAL') AS p_online,
               count(*) FILTER (WHERE pay = 'ACOMPTE') AS p_deposit,
               count(*) FILTER (WHERE pay = 'DIFFERE') AS p_handover,
               count(*) FILTER (WHERE st = 'REMISE' AND handed_over_at > scheduled_for + interval '10 minutes') AS late,
               round(avg(extract(epoch FROM COALESCE(accepted_at, CASE WHEN st = 'REFUSEE' THEN closed_at END) - received_at) / 60)
                     FILTER (WHERE COALESCE(accepted_at, CASE WHEN st = 'REFUSEE' THEN closed_at END) IS NOT NULL)) AS t_response,
               count(*) FILTER (WHERE COALESCE(accepted_at, CASE WHEN st = 'REFUSEE' THEN closed_at END) IS NOT NULL) AS n_response,
               round(avg(extract(epoch FROM ready_at - COALESCE(preparing_at, accepted_at)) / 60)
                     FILTER (WHERE ready_at IS NOT NULL AND COALESCE(preparing_at, accepted_at) IS NOT NULL)) AS t_prep,
               count(*) FILTER (WHERE ready_at IS NOT NULL AND COALESCE(preparing_at, accepted_at) IS NOT NULL) AS n_prep,
               round(avg(extract(epoch FROM handed_over_at - en_route_at) / 60)
                     FILTER (WHERE st = 'REMISE' AND mode = 'LIVRAISON' AND en_route_at IS NOT NULL)) AS t_delivery,
               count(*) FILTER (WHERE st = 'REMISE' AND mode = 'LIVRAISON' AND en_route_at IS NOT NULL) AS n_delivery
          FROM c
    ), buckets AS (
        SELECT b FROM generate_series(date_trunc(v_unit, v_lfrom), v_lto - interval '1 microsecond', v_step) AS b
    ), series AS (
        SELECT COALESCE(jsonb_agg(jsonb_build_object(
                   'start', to_char(bk.b, 'YYYY-MM-DD"T"HH24:MI'),
                   'orders', COALESCE(so.n, 0), 'handed', COALESCE(so.h, 0),
                   'online_net', COALESCE(sl.net, 0) - COALESCE(sd.debt, 0), 'cash', COALESCE(sc.amount, 0)) ORDER BY bk.b), '[]'::jsonb) AS j
          FROM buckets bk
          LEFT JOIN (SELECT date_trunc(v_unit, lat) AS b, count(*) AS n, count(*) FILTER (WHERE st = 'REMISE') AS h
                       FROM c GROUP BY 1) so ON so.b = bk.b
          LEFT JOIN (SELECT date_trunc(v_unit, lat) AS b, sum(amount) AS net FROM led GROUP BY 1) sl ON sl.b = bk.b
          LEFT JOIN (SELECT date_trunc(v_unit, lat) AS b, sum(amount) AS debt FROM deb GROUP BY 1) sd ON sd.b = bk.b
          LEFT JOIN (SELECT date_trunc(v_unit, lat) AS b, sum(amount) AS amount FROM cash GROUP BY 1) sc ON sc.b = bk.b
    ), heat AS (
        SELECT extract(isodow FROM lat)::integer AS d, extract(hour FROM lat)::integer AS h, count(*) AS n FROM c GROUP BY 1, 2
    ), heatj AS (
        SELECT jsonb_agg(x.r ORDER BY x.d) AS j
          FROM (SELECT dd.d, jsonb_agg(COALESCE(heat.n, 0) ORDER BY hh.h) AS r
                  FROM generate_series(1, 7) AS dd(d) CROSS JOIN generate_series(0, 23) AS hh(h)
                  LEFT JOIN heat ON heat.d = dd.d AND heat.h = hh.h
                 GROUP BY dd.d) x
    ), byhour AS (
        SELECT jsonb_agg(COALESCE(z.n, 0) ORDER BY hh.h) AS j
          FROM generate_series(0, 23) AS hh(h) LEFT JOIN (SELECT h, sum(n) AS n FROM heat GROUP BY h) z ON z.h = hh.h
    ), byday AS (
        SELECT jsonb_agg(COALESCE(z.n, 0) ORDER BY dd.d) AS j
          FROM generate_series(1, 7) AS dd(d) LEFT JOIN (SELECT d, sum(n) AS n FROM heat GROUP BY d) z ON z.d = dd.d
    ), peaks AS (
        SELECT (SELECT jsonb_build_object('weekday', d, 'hour', h, 'orders', n) FROM heat ORDER BY n DESC, d, h LIMIT 1) AS slot,
               (SELECT jsonb_build_object('weekday', d, 'orders', s) FROM (SELECT d, sum(n) AS s FROM heat GROUP BY d) z
                 ORDER BY s DESC, d LIMIT 1) AS day,
               (SELECT jsonb_build_object('hour', h, 'orders', s) FROM (SELECT h, sum(n) AS s FROM heat GROUP BY h) z
                 ORDER BY s DESC, h LIMIT 1) AS hour
    ), sold AS (
        SELECT i.product_id, sum(i.quantity)::bigint AS q, sum(i.total_price) AS amount, max(i.product_name) AS item_name
          FROM public.order_items i JOIN c ON c.id = i.order_id AND c.st = 'REMISE'
         GROUP BY i.product_id
    ), soldn AS (
        SELECT s.product_id, s.q, s.amount, COALESCE(pr.name, s.item_name) AS name, ve.name AS venue_name,
               count(*) OVER () AS total_n, sum(s.q) OVER () AS total_q,
               row_number() OVER (ORDER BY s.q DESC, s.amount DESC, s.product_id) AS rk_top,
               row_number() OVER (ORDER BY s.q ASC, s.amount ASC, s.product_id) AS rk_low
          FROM sold s
          LEFT JOIN public.products pr ON pr.id = s.product_id
          LEFT JOIN public.venues ve ON ve.id = pr.venue_id
    ), unsold AS (
        SELECT pr.id, pr.name
          FROM public.products pr
         WHERE (p_partner IS NOT NULL OR p_venue IS NOT NULL)
           AND pr.venue_id IS NOT NULL AND pr.archived_at IS NULL AND pr.status::text = 'DISPONIBLE' AND pr.created_at < p_to
           AND (p_venue IS NULL OR pr.venue_id = p_venue) AND (p_partner IS NULL OR pr.partner_id = p_partner)
           AND NOT EXISTS (SELECT 1 FROM sold s WHERE s.product_id = pr.id)
    ), cour AS (
        SELECT courier_user_id AS uid,
               count(*) FILTER (WHERE st = 'REMISE' AND mode = 'LIVRAISON') AS deliveries,
               count(*) FILTER (WHERE st = 'REMISE' AND mode = 'LIVRAISON' AND handed_over_at > scheduled_for + interval '10 minutes') AS late,
               count(*) FILTER (WHERE absent_reported_at IS NOT NULL) AS absents,
               round(avg(extract(epoch FROM handed_over_at - en_route_at) / 60)
                     FILTER (WHERE st = 'REMISE' AND mode = 'LIVRAISON' AND en_route_at IS NOT NULL)) AS minutes
          FROM c WHERE courier_user_id IS NOT NULL GROUP BY 1
    ), ccash AS (
        SELECT by_user AS uid, sum(amount) AS cash, COALESCE(sum(amount) FILTER (WHERE cash_remitted_at IS NOT NULL), 0) AS remitted
          FROM cash WHERE by_user IS NOT NULL AND by_user = courier_user_id GROUP BY 1
    ), courj AS (
        SELECT COALESCE(jsonb_agg(jsonb_build_object(
                   'name', COALESCE(private.order_person_short(u.first_name, u.last_name), 'Livreur'),
                   'deliveries', x.deliveries, 'late', x.late, 'late_pct', private.order_stats_pct(x.late, x.deliveries),
                   'absents', x.absents, 'minutes', x.minutes,
                   'cash', x.cash, 'remitted', x.remitted, 'to_remit', x.cash - x.remitted)
                 ORDER BY x.deliveries DESC, x.cash DESC, u.first_name, x.uid), '[]'::jsonb) AS j
          FROM (SELECT COALESCE(a.uid, b.uid) AS uid, COALESCE(a.deliveries, 0) AS deliveries, COALESCE(a.late, 0) AS late,
                       COALESCE(a.absents, 0) AS absents, a.minutes, COALESCE(b.cash, 0) AS cash, COALESCE(b.remitted, 0) AS remitted
                  FROM cour a FULL JOIN ccash b ON b.uid = a.uid
                 ORDER BY COALESCE(a.deliveries, 0) DESC, COALESCE(b.cash, 0) DESC, COALESCE(a.uid, b.uid)
                 LIMIT v_rows) x
          JOIN public.users u ON u.id = x.uid
    ), iss AS (
        SELECT count(*) AS n, count(DISTINCT i.order_id) AS orders,
               count(*) FILTER (WHERE i.reason = 'RETARD') AS late, count(*) FILTER (WHERE i.reason = 'INCOMPLETE') AS incomplete,
               count(*) FILTER (WHERE i.reason = 'ERREUR') AS mistake, count(*) FILTER (WHERE i.reason = 'AUTRE') AS other
          FROM public.order_issues i JOIN c ON c.id = i.order_id
    )
    SELECT jsonb_build_object(
        'bucket', p_bucket,
        'series', (SELECT j FROM series),
        'outcomes', (SELECT jsonb_build_object(
            'received', a.received, 'handed', a.handed, 'handed_pct', private.order_stats_pct(a.handed, a.received),
            'ongoing', a.ongoing,
            'cancelled_client', a.cancelled_client, 'cancelled_partner', a.cancelled_partner, 'cancelled_ev', a.cancelled_ev,
            'cancelled', a.cancelled_client + a.cancelled_partner + a.cancelled_ev,
            'cancelled_pct', private.order_stats_pct(a.cancelled_client + a.cancelled_partner + a.cancelled_ev, a.received),
            'refused', a.refused, 'refused_pct', private.order_stats_pct(a.refused, a.received),
            'no_response', a.no_response, 'no_response_pct', private.order_stats_pct(a.no_response, a.received),
            'absent', a.absent, 'absent_pct', private.order_stats_pct(a.absent, a.received),
            'not_collected', a.not_collected) FROM agg a),
        'modes', (SELECT jsonb_build_object(
            'delivery', a.m_delivery, 'delivery_pct', private.order_stats_pct(a.m_delivery, a.received),
            'pickup', a.m_pickup, 'pickup_pct', private.order_stats_pct(a.m_pickup, a.received),
            'onsite', a.m_onsite, 'onsite_pct', private.order_stats_pct(a.m_onsite, a.received)) FROM agg a),
        'payments', (SELECT jsonb_build_object(
            'online', a.p_online, 'online_pct', private.order_stats_pct(a.p_online, a.received),
            'deposit', a.p_deposit, 'deposit_pct', private.order_stats_pct(a.p_deposit, a.received),
            'handover', a.p_handover, 'handover_pct', private.order_stats_pct(a.p_handover, a.received)) FROM agg a),
        'times', (SELECT jsonb_build_object(
            'response_minutes', a.t_response, 'response_orders', a.n_response,
            'prep_minutes', a.t_prep, 'prep_orders', a.n_prep,
            'delivery_minutes', a.t_delivery, 'delivery_orders', a.n_delivery,
            'late', a.late, 'late_pct', private.order_stats_pct(a.late, a.handed)) FROM agg a),
        'heatmap', (SELECT j FROM heatj),
        'by_hour', (SELECT j FROM byhour),
        'by_weekday', (SELECT j FROM byday),
        'peak', (SELECT jsonb_build_object('slot', slot, 'day', day, 'hour', hour) FROM peaks),
        'products', jsonb_build_object(
            'sold', (SELECT count(*) FROM sold),
            'quantity', (SELECT COALESCE(sum(q), 0) FROM sold),
            'top', COALESCE((SELECT jsonb_agg(jsonb_build_object('name', s.name, 'venue_name', s.venue_name, 'quantity', s.q,
                                                                 'amount', s.amount, 'share_pct', private.order_stats_pct(s.q, s.total_q))
                                              ORDER BY s.rk_top) FROM soldn s WHERE s.rk_top <= v_top), '[]'::jsonb),
            'low', COALESCE((SELECT jsonb_agg(jsonb_build_object('name', s.name, 'venue_name', s.venue_name, 'quantity', s.q,
                                                                 'amount', s.amount, 'share_pct', private.order_stats_pct(s.q, s.total_q))
                                              ORDER BY s.rk_low) FROM soldn s WHERE s.rk_low <= 5 AND s.total_n > 5 AND NOT p_full), '[]'::jsonb),
            'unsold', (SELECT count(*) FROM unsold),
            'unsold_names', COALESCE((SELECT jsonb_agg(z.name ORDER BY z.name) FROM (SELECT u.name FROM unsold u ORDER BY u.name, u.id
                                                                                      LIMIT v_top) z), '[]'::jsonb)),
        'couriers', (SELECT j FROM courj),
        -- Correctifs après contre-vérification (T2) : nombre total de livreurs (le relevé dit quand la liste est coupée)
        'couriers_total', (SELECT count(*) FROM (SELECT uid FROM cour UNION SELECT uid FROM ccash) t),
        'issues', (SELECT jsonb_build_object('reports', i.n, 'orders', i.orders, 'orders_pct', private.order_stats_pct(i.orders, (SELECT received FROM agg)),
                                             'late', i.late, 'incomplete', i.incomplete, 'mistake', i.mistake, 'other', i.other) FROM iss i))
      INTO v_out;
    RETURN v_out;
END;
$$;

-- Établissements à surveiller (administration) : sur la période, part des commandes refusées ou annulées par
-- l'établissement, sans réponse, client absent ou non retirée, signalées ; signal à partir de 5 commandes et des seuils
-- servis avec la réponse ; ceux qui posent problème en tête.
CREATE OR REPLACE FUNCTION private.order_stats_watch(p_partner uuid, p_venue uuid, p_from timestamptz, p_to timestamptz, p_limit integer)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
SET plan_cache_mode = force_custom_plan
AS $$
DECLARE
    v_out jsonb;
BEGIN
    WITH c AS MATERIALIZED (
        SELECT o.id, o.venue_id, o.order_state AS st, o.absent_reported_at
          FROM public.orders o
         WHERE o.venue_id IS NOT NULL AND o.received_at >= p_from AND o.received_at < p_to
           AND (p_partner IS NULL OR o.partner_id = p_partner) AND (p_venue IS NULL OR o.venue_id = p_venue)
    ), iss AS (
        SELECT DISTINCT i.order_id FROM public.order_issues i JOIN c ON c.id = i.order_id
    ), v AS (
        SELECT c.venue_id, count(*) AS received,
               count(*) FILTER (WHERE c.st IN ('REFUSEE', 'ANNULEE_PARTENAIRE')) AS cancelled,
               count(*) FILTER (WHERE c.st = 'ANNULEE_CLIENT') AS cancelled_client,
               count(*) FILTER (WHERE c.st = 'SANS_REPONSE') AS no_response,
               count(*) FILTER (WHERE c.absent_reported_at IS NOT NULL OR c.st = 'NON_RETIREE') AS absent,
               count(iss.order_id) AS issues,
               count(*) FILTER (WHERE c.st IN ('REFUSEE', 'ANNULEE_PARTENAIRE', 'SANS_REPONSE', 'NON_RETIREE')
                                   OR c.absent_reported_at IS NOT NULL OR iss.order_id IS NOT NULL) AS problems
          FROM c LEFT JOIN iss ON iss.order_id = c.id
         GROUP BY c.venue_id
    ), s AS (
        SELECT v.*, ve.name AS venue_name, COALESCE(pa.commercial_name, pa.company_name) AS partner_name,
               private.order_stats_pct(v.cancelled, v.received) AS cancelled_pct,
               private.order_stats_pct(v.no_response, v.received) AS no_response_pct,
               private.order_stats_pct(v.absent, v.received) AS absent_pct,
               private.order_stats_pct(v.issues, v.received) AS issues_pct,
               private.order_stats_pct(v.problems, v.received) AS problems_pct
          FROM v JOIN public.venues ve ON ve.id = v.venue_id JOIN public.partners pa ON pa.id = ve.partner_id
    ), f AS (
        SELECT s.*, array_remove(ARRAY[
                   CASE WHEN s.received >= 5 AND s.cancelled_pct >= 15 THEN 'ANNULATIONS' END,
                   CASE WHEN s.received >= 5 AND s.no_response_pct >= 10 THEN 'SANS_REPONSE' END,
                   CASE WHEN s.received >= 5 AND s.absent_pct >= 10 THEN 'ABSENCES' END,
                   CASE WHEN s.received >= 5 AND s.issues_pct >= 10 THEN 'SIGNALEMENTS' END], NULL) AS flags
          FROM s
    )
    SELECT jsonb_build_object(
        'min_orders', 5,
        'thresholds', jsonb_build_object('cancelled_pct', 15, 'no_response_pct', 10, 'absent_pct', 10, 'issues_pct', 10),
        'venues', (SELECT count(*) FROM f),
        'flagged', (SELECT count(*) FROM f WHERE cardinality(f.flags) > 0),
        'items', COALESCE((SELECT jsonb_agg(jsonb_build_object(
                     'venue_id', z.venue_id, 'venue_name', z.venue_name, 'partner_name', z.partner_name, 'orders', z.received,
                     'cancelled', z.cancelled, 'cancelled_pct', z.cancelled_pct, 'cancelled_client', z.cancelled_client,
                     'no_response', z.no_response, 'no_response_pct', z.no_response_pct,
                     'absent', z.absent, 'absent_pct', z.absent_pct, 'issues', z.issues, 'issues_pct', z.issues_pct,
                     'problems', z.problems, 'problems_pct', z.problems_pct, 'flags', to_jsonb(z.flags))
                   ORDER BY z.rk)
                   FROM (SELECT f.*, row_number() OVER (ORDER BY (cardinality(f.flags) > 0) DESC, f.problems_pct DESC, f.received DESC,
                                                                 f.venue_name, f.venue_id) AS rk
                           FROM f) z
                  WHERE z.rk <= p_limit), '[]'::jsonb))
      INTO v_out;
    RETURN v_out;
END;
$$;

-- ----------------------------------------------------------------------------
-- 3. Partenaire : ses établissements seulement
-- ----------------------------------------------------------------------------
-- p : actor_id (session), venue_id (facultatif : un de ses établissements), period (AUJOURDHUI, 7J, 30J, MOIS, DATES),
-- from et to (DATES), detail (ECRAN par défaut, RELEVE pour le fichier tableur : toutes les lignes, un point par jour).
CREATE OR REPLACE FUNCTION public.order_stats_partner(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_venue   uuid := public.try_uuid(NULLIF(p->>'venue_id', ''));
    v_full    boolean := upper(COALESCE(p->>'detail', '')) = 'RELEVE';
    v_partner uuid;
    v_pname   text;
    v_per     jsonb;
    v_cur     jsonb;
    v_prev    jsonb;
    v_venues  jsonb;
    v_from    timestamptz;
    v_to      timestamptz;
BEGIN
    SELECT pa.id, COALESCE(pa.commercial_name, pa.company_name) INTO v_partner, v_pname
      FROM public.partners pa WHERE pa.user_id = v_actor ORDER BY pa.created_at LIMIT 1;
    IF v_actor IS NULL OR v_partner IS NULL OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_actor AND u.status::text = 'ACTIF') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'FORBIDDEN', 'message', 'Réservé aux partenaires.');
    END IF;
    IF NULLIF(p->>'venue_id', '') IS NOT NULL
       AND (v_venue IS NULL OR NOT EXISTS (SELECT 1 FROM public.venues ve WHERE ve.id = v_venue AND ve.partner_id = v_partner)) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'VENUE_NOT_FOUND', 'message', 'Cet établissement n’existe pas ou n’est pas le vôtre.');
    END IF;
    v_per := private.order_stats_period(p);
    IF NOT COALESCE((v_per->>'ok')::boolean, false) THEN
        RETURN v_per;
    END IF;
    v_from := (v_per->>'from_ts')::timestamptz;
    v_to := (v_per->>'to_ts')::timestamptz;
    v_cur := private.order_stats_figures(v_partner, v_venue, v_from, v_to);
    v_prev := private.order_stats_figures(v_partner, v_venue, (v_per->>'previous_from_ts')::timestamptz, (v_per->>'previous_to_ts')::timestamptz);
    -- Établissements qui ont déjà reçu une commande : parcours « en sauts » de idx_orders_venue_id (une recherche par
    -- établissement distinct ; un EXISTS par établissement parcourait toutes les commandes pour un établissement qui n'en a
    -- aucune : 1,5 s sur 120 000 commandes, run 872)
    WITH RECURSIVE used AS (
        (SELECT o.venue_id FROM public.orders o WHERE o.venue_id IS NOT NULL ORDER BY o.venue_id LIMIT 1)
        UNION ALL
        SELECT (SELECT o.venue_id FROM public.orders o WHERE o.venue_id > u.venue_id ORDER BY o.venue_id LIMIT 1)
          FROM used u WHERE u.venue_id IS NOT NULL
    )
    SELECT COALESCE(jsonb_agg(jsonb_build_object('id', ve.id, 'name', ve.name) ORDER BY ve.name, ve.id), '[]'::jsonb) INTO v_venues
      FROM public.venues ve
     WHERE ve.partner_id = v_partner
       AND (ve.orders_open OR ve.id IN (SELECT u.venue_id FROM used u WHERE u.venue_id IS NOT NULL));
    RETURN jsonb_build_object(
        'ok', true,
        'scope', jsonb_build_object('partner_name', v_pname, 'venue_id', v_venue,
                                    'venue_name', (SELECT ve.name FROM public.venues ve WHERE ve.id = v_venue)),
        'period', v_per - 'ok' - 'from_ts' - 'to_ts' - 'previous_from_ts' - 'previous_to_ts',
        'venues', v_venues,
        'figures', v_cur,
        'previous', v_prev,
        'changes', jsonb_build_object(
            'orders', private.order_stats_change((v_cur->>'orders')::numeric, (v_prev->>'orders')::numeric),
            'online_net', private.order_stats_change((v_cur->>'online_net')::numeric, (v_prev->>'online_net')::numeric),
            'basket', private.order_stats_change((v_cur->>'basket')::numeric, (v_prev->>'basket')::numeric),
            'cash', private.order_stats_change((v_cur->>'cash')::numeric, (v_prev->>'cash')::numeric)),
        'detail', private.order_stats_detail(v_partner, v_venue, v_from, v_to,
                                             CASE WHEN v_full AND (v_per->>'days')::int > 1 THEN 'JOUR' ELSE v_per->>'bucket' END, v_full,
                                             COALESCE(p->>'more', '') = 'true'));
END;
$$;

-- ----------------------------------------------------------------------------
-- 4. Administration : toute la plateforme (droit payments.read ou super-administrateur)
-- ----------------------------------------------------------------------------
-- p : actor_id, partner_id et venue_id (facultatifs ; l'établissement doit être celui de la partenaire choisie), period,
-- from, to, detail (ECRAN ou RELEVE).
CREATE OR REPLACE FUNCTION public.order_stats_admin(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_partner uuid := public.try_uuid(NULLIF(p->>'partner_id', ''));
    v_venue   uuid := public.try_uuid(NULLIF(p->>'venue_id', ''));
    v_full    boolean := upper(COALESCE(p->>'detail', '')) = 'RELEVE';
    v_vpart   uuid;
    v_per     jsonb;
    v_cur     jsonb;
    v_prev    jsonb;
    v_filters jsonb;
    v_from    timestamptz;
    v_to      timestamptz;
BEGIN
    IF NOT private.order_admin_allowed(v_actor, ARRAY['payments.read']) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'FORBIDDEN', 'message', 'Vous n’avez pas le droit de voir les statistiques des commandes.');
    END IF;
    IF NULLIF(p->>'partner_id', '') IS NOT NULL AND (v_partner IS NULL OR NOT EXISTS (SELECT 1 FROM public.partners pa WHERE pa.id = v_partner)) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PARTNER_NOT_FOUND', 'message', 'Cette partenaire n’existe pas.');
    END IF;
    IF NULLIF(p->>'venue_id', '') IS NOT NULL THEN
        SELECT ve.partner_id INTO v_vpart FROM public.venues ve WHERE ve.id = v_venue;
        IF v_venue IS NULL OR v_vpart IS NULL OR (v_partner IS NOT NULL AND v_vpart <> v_partner) THEN
            RETURN jsonb_build_object('ok', false, 'code', 'VENUE_NOT_FOUND', 'message', 'Cet établissement n’existe pas ou n’est pas à cette partenaire.');
        END IF;
        v_partner := v_vpart;
    END IF;
    v_per := private.order_stats_period(p);
    IF NOT COALESCE((v_per->>'ok')::boolean, false) THEN
        RETURN v_per;
    END IF;
    v_from := (v_per->>'from_ts')::timestamptz;
    v_to := (v_per->>'to_ts')::timestamptz;
    v_cur := private.order_stats_figures(v_partner, v_venue, v_from, v_to);
    v_prev := private.order_stats_figures(v_partner, v_venue, (v_per->>'previous_from_ts')::timestamptz, (v_per->>'previous_to_ts')::timestamptz);
    -- Filtres (correctifs après contre-vérification, T2) : plus de liste coupée à 500 partenaires ; la partenaire choisie
    -- seulement (nom et établissements qui prennent ou ont pris des commandes) ; la recherche d'une partenaire passe par
    -- public.order_partners_search (migration 20270105000002)
    WITH RECURSIVE used AS (
        (SELECT o.venue_id FROM public.orders o WHERE o.venue_id IS NOT NULL ORDER BY o.venue_id LIMIT 1)
        UNION ALL
        SELECT (SELECT o.venue_id FROM public.orders o WHERE o.venue_id > u.venue_id ORDER BY o.venue_id LIMIT 1)
          FROM used u WHERE u.venue_id IS NOT NULL
    )
    SELECT COALESCE(jsonb_agg(jsonb_build_object('id', x.id, 'name', x.name, 'venues', x.venues)), '[]'::jsonb)
      INTO v_filters
      FROM (SELECT pa.id, COALESCE(pa.commercial_name, pa.company_name) AS name,
                   COALESCE(jsonb_agg(jsonb_build_object('id', ve.id, 'name', ve.name) ORDER BY ve.name, ve.id)
                            FILTER (WHERE ve.id IS NOT NULL), '[]'::jsonb) AS venues
              FROM public.partners pa
              LEFT JOIN public.venues ve ON ve.partner_id = pa.id
                    AND (ve.orders_open OR ve.id IN (SELECT u.venue_id FROM used u WHERE u.venue_id IS NOT NULL))
             WHERE pa.id = v_partner
             GROUP BY pa.id) x;
    RETURN jsonb_build_object(
        'ok', true,
        'scope', jsonb_build_object(
            'partner_id', v_partner, 'venue_id', v_venue,
            'partner_name', (SELECT COALESCE(pa.commercial_name, pa.company_name) FROM public.partners pa WHERE pa.id = v_partner),
            'venue_name', (SELECT ve.name FROM public.venues ve WHERE ve.id = v_venue)),
        'period', v_per - 'ok' - 'from_ts' - 'to_ts' - 'previous_from_ts' - 'previous_to_ts',
        'filters', v_filters,
        'figures', v_cur,
        'previous', v_prev,
        'changes', jsonb_build_object(
            'orders', private.order_stats_change((v_cur->>'orders')::numeric, (v_prev->>'orders')::numeric),
            'online_net', private.order_stats_change((v_cur->>'online_net')::numeric, (v_prev->>'online_net')::numeric),
            'basket', private.order_stats_change((v_cur->>'basket')::numeric, (v_prev->>'basket')::numeric),
            'cash', private.order_stats_change((v_cur->>'cash')::numeric, (v_prev->>'cash')::numeric)),
        'detail', private.order_stats_detail(v_partner, v_venue, v_from, v_to,
                                             CASE WHEN v_full AND (v_per->>'days')::int > 1 THEN 'JOUR' ELSE v_per->>'bucket' END, v_full,
                                             COALESCE(p->>'more', '') = 'true'),
        'watch', private.order_stats_watch(v_partner, v_venue, v_from, v_to,
                                           CASE WHEN v_full THEN 10000 WHEN COALESCE(p->>'more', '') = 'true' THEN 500 ELSE 20 END),
        -- Décision du 29/11 (T1a) : paiements de commande remboursés sans avoir été une vente (payés après le délai, deux
        -- fois, remboursés d'office), à part, pour l'administration seulement
        'orphans', (SELECT jsonb_build_object('payments', count(*), 'refunded', COALESCE(sum(r.amount), 0))
                      FROM public.refunds r
                      JOIN public.payments py ON py.id = r.payment_id AND py.payment_target::text = 'ORDER'
                      LEFT JOIN public.orders o ON o.id = py.order_id
                     WHERE r.created_at >= v_from AND r.created_at < v_to
                       AND NOT EXISTS (SELECT 1 FROM public.finance_ledger v WHERE v.source_key = 'VENTE-' || py.id::text)
                       AND (v_partner IS NULL OR py.partner_id = v_partner) AND (v_venue IS NULL OR o.venue_id = v_venue)));
END;
$$;

-- ----------------------------------------------------------------------------
-- Droits : publiques au seul rôle de service ; aides private à aucun rôle de l'API
-- ----------------------------------------------------------------------------
REVOKE ALL ON FUNCTION private.order_stats_pct(numeric, numeric) FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON FUNCTION private.order_stats_change(numeric, numeric) FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON FUNCTION private.order_stats_period(jsonb) FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON FUNCTION private.order_stats_figures(uuid, uuid, timestamptz, timestamptz) FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON FUNCTION private.order_stats_detail(uuid, uuid, timestamptz, timestamptz, text, boolean, boolean) FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON FUNCTION private.order_stats_watch(uuid, uuid, timestamptz, timestamptz, integer) FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON FUNCTION public.order_stats_partner(jsonb) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.order_stats_admin(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.order_stats_partner(jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.order_stats_admin(jsonb) TO service_role;

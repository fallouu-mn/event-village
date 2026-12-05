-- ============================================================================
-- EVENT VILLAGE — LOT « Ajustements du cahier des charges », migration 3/5 : acompte d'une commande en montant fixe (§ 65)
-- ============================================================================
-- Décision de Fallou du 05/12 (point 6) : en plus du pourcentage, la partenaire peut demander un acompte en montant fixe,
-- en francs entiers, plus grand que 0. Un montant égal ou supérieur au total de la commande vaut paiement entier.
--  1. venues.order_deposit_amount (francs entiers, 1 au moins), jamais en même temps que order_deposit_percent ;
--  2. order_venue_settings_set : recopie de 20261130000002_l12a_catalogue.sql (seule définition), ajouts seuls : réglage
--     deposit_amount lu et contrôlé ; choisir un montant efface le pourcentage, et l'inverse ; journal inchangé (montant ajouté) ;
--  3. order_quote_compute : recopie de 20261224000003_l12c_devis.sql (dernière définition), ajouts seuls : part payée en
--     ligne au départ = le montant fixe ; montant >= total → paiement entier (payment INTEGRAL, deposit_covers_total vrai) ;
--     deposit_percent vide pour un acompte fixe. Le reste du chemin ne change pas : la commande fige first_goods (part du
--     départ), le solde reste total − payé (orders_money_chk), les annulations et remboursements lisent ce qui a été payé ;
--  4. order_venue_menu : recopie de 20261228000005_l12d_fermetures_pause.sql (dernière définition) : deposit_amount servi
--     au menu ; deposit_percent vide quand un montant fixe est choisi (une ligne déclarée).
-- Aucune écriture d'argent nouvelle : order_quote_compute et order_venue_menu lisent seulement ; venues n'est pas une table
-- d'argent. Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

ALTER TABLE public.venues ADD COLUMN IF NOT EXISTS order_deposit_amount integer;
ALTER TABLE public.venues DROP CONSTRAINT IF EXISTS venues_order_deposit_amount_lcdc;
ALTER TABLE public.venues ADD CONSTRAINT venues_order_deposit_amount_lcdc CHECK (
    (order_deposit_amount IS NULL OR order_deposit_amount >= 1)
    AND (order_deposit_amount IS NULL OR order_deposit_percent IS NULL));
COMMENT ON COLUMN public.venues.order_deposit_amount IS
    'Ajustements du cahier (05/12, § 65) : acompte demandé en montant fixe (francs entiers) quand order_deposit_allowed ; exclusif du pourcentage.';

-- order_venue_settings_set : recopie de 20261130000002_l12a_catalogue.sql (seule définition), ajouts seuls
CREATE OR REPLACE FUNCTION public.order_venue_settings_set(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor    uuid := public.try_uuid(p->>'actor_id');
    v_venue_id uuid := public.try_uuid(p->>'venue_id');
    v          record;
    v_modes    text[];
    v_pct      integer;
    -- Ajustements du cahier (05/12, § 65) : acompte en montant fixe
    v_amt      numeric;
    v_prep     integer;
    v_old      jsonb;
    v_new      jsonb;
BEGIN
    SELECT ve.*, pa.user_id AS owner_id, pa.status::text AS partner_status INTO v
      FROM public.venues ve JOIN public.partners pa ON pa.id = ve.partner_id
     WHERE ve.id = v_venue_id FOR UPDATE OF ve;
    IF v_venue_id IS NULL OR NOT FOUND OR v_actor IS NULL OR v.owner_id <> v_actor
       OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_actor AND u.status::text = 'ACTIF') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'VENUE_NOT_FOUND', 'message', 'Cet établissement n’existe pas ou n’est pas le vôtre.');
    END IF;
    IF v.partner_status <> 'VALIDE' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PARTNER_NOT_VALIDATED', 'message', 'Votre fiche doit être validée pour modifier la vente.');
    END IF;
    BEGIN
        v_modes := CASE WHEN jsonb_typeof(p->'modes') = 'array' THEN ARRAY(SELECT DISTINCT jsonb_array_elements_text(p->'modes') ORDER BY 1) ELSE v.order_modes END;
        v_pct := CASE WHEN p ? 'deposit_percent' AND jsonb_typeof(p->'deposit_percent') <> 'null' THEN (p->>'deposit_percent')::int
                      WHEN p ? 'deposit_percent' THEN NULL ELSE v.order_deposit_percent END;
        v_amt := CASE WHEN p ? 'deposit_amount' AND jsonb_typeof(p->'deposit_amount') <> 'null' THEN (p->>'deposit_amount')::numeric
                      WHEN p ? 'deposit_amount' THEN NULL ELSE v.order_deposit_amount END;
        v_prep := CASE WHEN p ? 'prep_minutes' AND jsonb_typeof(p->'prep_minutes') <> 'null' THEN (p->>'prep_minutes')::int
                       WHEN p ? 'prep_minutes' THEN NULL ELSE v.order_prep_minutes END;
    EXCEPTION WHEN others THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_SETTINGS', 'message', 'Un réglage de vente n’est pas valable.');
    END;
    IF cardinality(v_modes) NOT BETWEEN 1 AND 3 OR NOT (v_modes <@ ARRAY['LIVRAISON', 'RETRAIT', 'SUR_PLACE']::text[]) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_MODES', 'message', 'Choisissez au moins un mode : livraison, retrait ou sur place.');
    END IF;
    IF v_pct IS NOT NULL AND v_pct NOT BETWEEN 10 AND 90 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_DEPOSIT', 'message', 'L’acompte est compris entre 10 et 90 %.');
    END IF;
    -- Ajustements du cahier (05/12, § 65) : un pourcentage OU un montant fixe en francs entiers ; choisir l'un efface l'autre
    IF jsonb_typeof(p->'deposit_amount') = 'number' AND jsonb_typeof(p->'deposit_percent') = 'number' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_DEPOSIT', 'message', 'Choisissez un acompte en pourcentage ou en montant fixe, pas les deux.');
    END IF;
    IF v_amt IS NOT NULL AND (v_amt < 1 OR v_amt <> trunc(v_amt) OR v_amt > 10000000) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_DEPOSIT_AMOUNT', 'message', 'Le montant de l’acompte est un nombre entier de francs, plus grand que 0.');
    END IF;
    IF jsonb_typeof(p->'deposit_amount') = 'number' THEN
        v_pct := NULL;
    END IF;
    IF jsonb_typeof(p->'deposit_percent') = 'number' THEN
        v_amt := NULL;
    END IF;
    IF v_prep IS NOT NULL AND v_prep NOT BETWEEN 10 AND 240 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_PREP', 'message', 'La préparation dure de 10 à 240 minutes.');
    END IF;
    v_old := jsonb_build_object('orders_open', v.orders_open, 'modes', v.order_modes, 'deposit_allowed', v.order_deposit_allowed,
                                'deposit_percent', v.order_deposit_percent, 'pay_on_handover', v.order_pay_on_handover, 'prep_minutes', v.order_prep_minutes);
    v_old := v_old || jsonb_build_object('deposit_amount', v.order_deposit_amount);
    UPDATE public.venues
       SET orders_open = CASE WHEN jsonb_typeof(p->'orders_open') = 'boolean' THEN (p->>'orders_open')::boolean ELSE orders_open END,
           order_modes = v_modes,
           order_deposit_allowed = CASE WHEN jsonb_typeof(p->'deposit_allowed') = 'boolean' THEN (p->>'deposit_allowed')::boolean ELSE order_deposit_allowed END,
           order_deposit_percent = v_pct,
           order_deposit_amount = v_amt::integer,
           order_pay_on_handover = CASE WHEN jsonb_typeof(p->'pay_on_handover') = 'boolean' THEN (p->>'pay_on_handover')::boolean ELSE order_pay_on_handover END,
           order_prep_minutes = v_prep,
           updated_at = now()
     WHERE id = v.id
    RETURNING jsonb_build_object('orders_open', orders_open, 'modes', order_modes, 'deposit_allowed', order_deposit_allowed,
                                 'deposit_percent', order_deposit_percent, 'pay_on_handover', order_pay_on_handover, 'prep_minutes', order_prep_minutes)
           || jsonb_build_object('deposit_amount', order_deposit_amount)
      INTO v_new;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, new_value)
    VALUES (v_actor, 'PARTENAIRE', 'VENUE_ORDER_SETTINGS_SET', 'venues', v.id, v_old, v_new);
    RETURN jsonb_build_object('ok', true, 'venue_id', v.id) || v_new;
END;
$$;
REVOKE ALL ON FUNCTION public.order_venue_settings_set(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.order_venue_settings_set(jsonb) TO service_role;

-- order_quote_compute : recopie de 20261224000003_l12c_devis.sql (dernière définition), ajouts seuls
CREATE OR REPLACE FUNCTION public.order_quote_compute(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_venue_id uuid := public.try_uuid(p->>'venue_id');
    v_mode     text := upper(COALESCE(p->>'mode', ''));
    v_pay      text := upper(COALESCE(NULLIF(p->>'payment', ''), 'INTEGRAL'));
    v          record;
    z          record;
    t          record;
    it         jsonb;
    pr         record;
    op         record;
    v_qty      integer;
    v_opt_ids  uuid[];
    v_opts     jsonb;
    v_opt_sum  numeric;
    v_unit     numeric;
    v_lines    jsonb := '[]'::jsonb;
    v_items    numeric := 0;
    v_fee_zone numeric := 0;
    v_goods    numeric;
    v_pct      integer;
    -- Ajustements du cahier (05/12, § 65) : acompte en montant fixe
    v_fixed    integer;
    v_full     boolean := FALSE;
    v_first    numeric;
    v_rate     numeric := public.fin_setting_num('orders.service_fee_rate');
    v_fee      numeric;
    v_now      timestamp := public.hall_dakar_now();
    v_prep     integer;
    v_asap     boolean;
    v_at       timestamp;
    v_today    date := public.hall_dakar_now()::date;
    v_daily    boolean := FALSE;
    v_need     record;
    v_left     integer;
    v_address  text;
    v_phone    text;
    v_label    text;
    v_table    uuid := public.try_uuid(NULLIF(p->>'onsite_table_id', ''));
    v_zone     uuid := public.try_uuid(NULLIF(p->>'zone_id', ''));
    v_zone_id  uuid;
    v_zone_nm  text;
BEGIN
    IF NOT public.fin_setting_bool('features.orders_enabled') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'SERVICE_CLOSED', 'message', 'Les commandes ne sont pas encore ouvertes.');
    END IF;
    SELECT ve.*, pa.status::text AS partner_status, pa.user_id AS owner_id INTO v
      FROM public.venues ve JOIN public.partners pa ON pa.id = ve.partner_id WHERE ve.id = v_venue_id;
    IF v_venue_id IS NULL OR NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'VENUE_NOT_FOUND', 'message', 'Cet établissement n’existe pas ou n’est plus proposé.');
    END IF;
    IF NOT v.is_active OR v.validation_status <> 'VALIDEE' OR v.partner_status <> 'VALIDE' OR NOT v.orders_open THEN
        RETURN jsonb_build_object('ok', false, 'code', 'VENUE_NOT_AVAILABLE', 'message', 'Cet établissement ne prend pas de commande pour le moment.');
    END IF;
    IF v_mode NOT IN ('LIVRAISON', 'RETRAIT', 'SUR_PLACE') OR NOT (v_mode = ANY (v.order_modes)) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'MODE_NOT_AVAILABLE', 'message', 'Ce mode de remise n’est pas proposé par cet établissement.');
    END IF;
    IF v_pay NOT IN ('INTEGRAL', 'ACOMPTE', 'DIFFERE') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_PAYMENT', 'message', 'Choisissez de payer tout, un acompte ou à la remise.');
    END IF;
    IF v_pay = 'ACOMPTE' AND NOT v.order_deposit_allowed THEN
        RETURN jsonb_build_object('ok', false, 'code', 'DEPOSIT_NOT_ALLOWED', 'message', 'Cet établissement ne propose pas l’acompte : payez la commande en entier.');
    END IF;
    IF v_pay = 'DIFFERE' AND NOT v.order_pay_on_handover THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PAY_ON_HANDOVER_NOT_ALLOWED', 'message', 'Cet établissement n’accepte pas le paiement à la remise : payez en ligne.');
    END IF;

    -- Lignes : produits de cet établissement, disponibles, jamais réglementés ; prix et suppléments relus en base
    IF jsonb_typeof(p->'items') <> 'array' OR jsonb_array_length(p->'items') < 1 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'EMPTY_CART', 'message', 'Votre panier est vide.');
    END IF;
    IF jsonb_array_length(p->'items') > 30 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'CART_TOO_BIG', 'message', '30 lignes au plus par commande.');
    END IF;
    FOR it IN SELECT * FROM jsonb_array_elements(p->'items') LOOP
        BEGIN
            v_qty := (it->>'quantity')::int;
            v_opt_ids := CASE WHEN jsonb_typeof(it->'option_ids') = 'array'
                              THEN ARRAY(SELECT (x)::uuid FROM jsonb_array_elements_text(it->'option_ids') x) ELSE ARRAY[]::uuid[] END;
        EXCEPTION WHEN others THEN
            RETURN jsonb_build_object('ok', false, 'code', 'INVALID_ITEM', 'message', 'Une ligne du panier n’est pas valable.');
        END;
        IF v_qty IS NULL OR v_qty < 1 OR v_qty > 99 OR (it->>'quantity') !~ '^[0-9]+$' THEN
            RETURN jsonb_build_object('ok', false, 'code', 'INVALID_QUANTITY', 'message', 'Choisissez une quantité entre 1 et 99.');
        END IF;
        SELECT * INTO pr FROM public.products WHERE id = public.try_uuid(it->>'product_id');
        IF NOT FOUND OR pr.venue_id IS DISTINCT FROM v.id OR pr.partner_id <> v.partner_id THEN
            RETURN jsonb_build_object('ok', false, 'code', 'PRODUCT_NOT_FOUND', 'message', 'Un produit du panier n’est pas proposé par cet établissement.');
        END IF;
        -- Lot 12c : produit archivé (retiré de la carte par la partenaire, gardé pour l'historique)
        IF pr.archived_at IS NOT NULL THEN
            RETURN jsonb_build_object('ok', false, 'code', 'PRODUCT_UNAVAILABLE', 'product_id', pr.id,
                'message', format('« %s » n’est plus disponible.', pr.name));
        END IF;
        -- Décision du client : un produit réglementé (alcool, tabac) n'est jamais commandé, payé ni livré en ligne
        IF pr.is_regulated OR COALESCE(pr.regulated_admin, FALSE) THEN
            RETURN jsonb_build_object('ok', false, 'code', 'REGULATED_PRODUCT', 'product_id', pr.id,
                'message', format('« %s » est un produit réglementé : il ne se commande pas en ligne. Achetez-le sur place.', pr.name));
        END IF;
        -- Lot 12c : produit « à vérifier » (un mot de orders.review_keywords) : non vendable jusqu'à la décision de
        -- l'administration (product_regulated le dit aussi pour le paiement, l'acceptation et la remise)
        IF pr.review_state IS NOT NULL THEN
            RETURN jsonb_build_object('ok', false, 'code', 'PRODUCT_UNDER_REVIEW', 'product_id', pr.id,
                'message', format('« %s » est en cours de vérification par Event Village : il ne se commande pas encore en ligne.', pr.name));
        END IF;
        IF pr.status::text <> 'DISPONIBLE' THEN
            RETURN jsonb_build_object('ok', false, 'code', 'PRODUCT_UNAVAILABLE', 'product_id', pr.id,
                'message', format('« %s » n’est plus disponible.', pr.name));
        END IF;
        IF pr.price <> trunc(pr.price) THEN
            RETURN jsonb_build_object('ok', false, 'code', 'PRODUCT_UNAVAILABLE', 'product_id', pr.id,
                'message', format('« %s » n’est plus disponible.', pr.name));
        END IF;
        IF (SELECT count(*) FROM unnest(v_opt_ids) x) <> (SELECT count(DISTINCT x) FROM unnest(v_opt_ids) x)
           OR (SELECT count(*) FROM unnest(v_opt_ids) x) > 10 THEN
            RETURN jsonb_build_object('ok', false, 'code', 'INVALID_OPTION', 'message', 'Un supplément choisi n’est pas valable.');
        END IF;
        v_opts := '[]'::jsonb;
        v_opt_sum := 0;
        FOR op IN SELECT o.* FROM public.product_options o WHERE o.id = ANY (v_opt_ids) ORDER BY o.sort_order, o.id LOOP
            IF op.product_id <> pr.id OR NOT op.is_active THEN
                RETURN jsonb_build_object('ok', false, 'code', 'INVALID_OPTION', 'message', 'Un supplément choisi n’est pas valable.');
            END IF;
            v_opts := v_opts || jsonb_build_object('id', op.id, 'name', op.name, 'price', op.price_delta);
            v_opt_sum := v_opt_sum + op.price_delta;
        END LOOP;
        IF jsonb_array_length(v_opts) <> COALESCE(array_length(v_opt_ids, 1), 0) THEN
            RETURN jsonb_build_object('ok', false, 'code', 'INVALID_OPTION', 'message', 'Un supplément choisi n’est pas valable.');
        END IF;
        v_unit := pr.price + v_opt_sum;
        v_daily := v_daily OR pr.is_daily_special;
        v_lines := v_lines || jsonb_build_object(
            'product_id', pr.id, 'name', pr.name, 'quantity', v_qty, 'base_price', pr.price, 'options', v_opts,
            'unit_price', v_unit, 'total_price', v_unit * v_qty, 'daily', pr.is_daily_special,
            'stock_managed', pr.is_stock_managed AND pr.stock_quantity IS NOT NULL,
            'notes', NULLIF(left(btrim(regexp_replace(COALESCE(it->>'notes', ''), '[[:cntrl:]]', ' ', 'g')), 200), ''));
        v_items := v_items + v_unit * v_qty;
    END LOOP;
    IF v_items <= 0 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'NOTHING_TO_ORDER', 'message', 'Le montant de la commande doit être supérieur à 0.');
    END IF;

    -- Stock et portions du jour (relus ici ; pris sous verrou par order_create)
    FOR v_need IN SELECT (l->>'product_id')::uuid AS product_id, sum((l->>'quantity')::int)::int AS qty,
                         bool_or((l->>'daily')::boolean) AS daily, bool_or((l->>'stock_managed')::boolean) AS managed
                    FROM jsonb_array_elements(v_lines) l GROUP BY 1 ORDER BY 1 LOOP
        SELECT * INTO pr FROM public.products WHERE id = v_need.product_id;
        -- Contre-vérification (T3) : 99 au plus par produit sur toute la commande (le même produit peut revenir sur
        -- plusieurs lignes, avec d'autres suppléments)
        IF v_need.qty > 99 THEN
            RETURN jsonb_build_object('ok', false, 'code', 'INVALID_QUANTITY', 'product_id', pr.id,
                'message', format('Au plus 99 « %s » par commande.', pr.name));
        END IF;
        IF v_need.managed AND pr.stock_quantity < v_need.qty THEN
            RETURN jsonb_build_object('ok', false, 'code', 'OUT_OF_STOCK', 'product_id', pr.id,
                'message', CASE WHEN pr.stock_quantity <= 0 THEN format('« %s » est épuisé.', pr.name)
                                ELSE format('Il reste %s « %s ».', pr.stock_quantity, pr.name) END);
        END IF;
        IF v_need.daily THEN
            SELECT portions - sold INTO v_left FROM public.product_daily_portions WHERE product_id = pr.id AND day = v_today;
            IF COALESCE(v_left, 0) < v_need.qty THEN
                RETURN jsonb_build_object('ok', false, 'code', 'NO_PORTIONS_LEFT', 'product_id', pr.id,
                    'message', CASE WHEN COALESCE(v_left, 0) <= 0 THEN format('Plus de « %s » aujourd’hui.', pr.name)
                                    ELSE format('Il reste %s portions de « %s » aujourd’hui.', v_left, pr.name) END);
            END IF;
        END IF;
    END LOOP;

    -- Plat du jour : toujours payé en entier (décision du client)
    IF v_daily AND v_pay <> 'INTEGRAL' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'DAILY_SPECIAL_FULL_PAYMENT', 'message', 'Le plat du jour se paie en entier, en ligne.');
    END IF;

    -- Mode de remise
    IF v_mode = 'LIVRAISON' THEN
        SELECT * INTO z FROM public.order_delivery_zones WHERE id = v_zone AND venue_id = v.id AND is_active;
        IF v_zone IS NULL OR NOT FOUND THEN
            RETURN jsonb_build_object('ok', false, 'code', 'ZONE_NOT_FOUND', 'message', 'Choisissez une zone de livraison de cet établissement.');
        END IF;
        IF v_items < z.min_order THEN
            RETURN jsonb_build_object('ok', false, 'code', 'BELOW_MINIMUM', 'minimum', z.min_order,
                'message', format('Le minimum de commande pour la zone « %s » est de %s F CFA.', z.name,
                                  replace(to_char(z.min_order, 'FM999G999G999'), ',', ' ')));
        END IF;
        v_fee_zone := z.fee;
        v_zone_id := z.id;
        v_zone_nm := z.name;
        v_address := NULLIF(left(btrim(regexp_replace(COALESCE(p->>'address', ''), '[[:cntrl:]]', ' ', 'g')), 300), '');
        IF v_address IS NULL OR length(v_address) < 5 THEN
            RETURN jsonb_build_object('ok', false, 'code', 'ADDRESS_REQUIRED', 'message', 'Indiquez l’adresse de livraison (quartier, rue, repère).');
        END IF;
    END IF;
    v_phone := regexp_replace(COALESCE(p->>'phone', ''), '[^0-9+]', '', 'g');
    IF v_phone ~ '^(\+221|00221|221)?7[0-9]{8}$' THEN
        v_phone := '+221' || right(v_phone, 9);
    ELSIF v_phone = '' THEN
        v_phone := NULL;
    ELSE
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_PHONE', 'message', 'Indiquez un numéro de mobile sénégalais (9 chiffres).');
    END IF;
    IF v_mode = 'LIVRAISON' AND v_phone IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PHONE_REQUIRED', 'message', 'Indiquez le numéro à appeler pour la livraison.');
    END IF;
    IF v_mode = 'SUR_PLACE' THEN
        v_label := NULLIF(left(btrim(regexp_replace(COALESCE(p->>'onsite_label', ''), '[[:cntrl:]]', ' ', 'g')), 40), '');
        IF v_table IS NOT NULL THEN
            SELECT * INTO t FROM public.restaurant_tables WHERE id = v_table AND venue_id = v.id AND is_active;
            IF NOT FOUND THEN
                RETURN jsonb_build_object('ok', false, 'code', 'TABLE_NOT_FOUND', 'message', 'Cette table n’existe pas dans cet établissement.');
            END IF;
        ELSIF v_label IS NULL THEN
            RETURN jsonb_build_object('ok', false, 'code', 'SPOT_REQUIRED', 'message', 'Indiquez votre table ou l’endroit où vous êtes.');
        END IF;
    ELSE
        v_table := NULL;
        v_label := NULL;
    END IF;

    -- Heure : au plus tôt (ouvert pendant toute la préparation) ou créneau au quart d'heure, dans les horaires, 7 jours au plus
    v_prep := COALESCE(v.order_prep_minutes, public.fin_setting_num('orders.prep_minutes_default')::int);
    v_asap := NULLIF(p->>'scheduled_for', '') IS NULL;
    IF v_asap THEN
        v_at := date_trunc('minute', v_now) + make_interval(mins => v_prep + 1);
        IF NOT public.venue_open_covers(v.id, tsrange(date_trunc('minute', v_now), v_at, '[)')) THEN
            RETURN jsonb_build_object('ok', false, 'code', 'CLOSED_NOW', 'message', 'L’établissement est fermé en ce moment : choisissez une heure dans ses horaires.');
        END IF;
    ELSE
        BEGIN
            v_at := (p->>'scheduled_for')::timestamp;
        EXCEPTION WHEN others THEN
            RETURN jsonb_build_object('ok', false, 'code', 'INVALID_TIME', 'message', 'L’heure choisie n’est pas valable.');
        END;
        IF EXTRACT(SECOND FROM v_at) <> 0 OR EXTRACT(MINUTE FROM v_at)::int % 15 <> 0 THEN
            RETURN jsonb_build_object('ok', false, 'code', 'INVALID_TIME', 'message', 'Choisissez une heure au quart d’heure près (par exemple 12:00, 12:15 ou 12:30).');
        END IF;
        IF v_at < v_now + make_interval(mins => v_prep) THEN
            RETURN jsonb_build_object('ok', false, 'code', 'TOO_SOON', 'message',
                format('La préparation prend %s minutes : choisissez une heure plus tardive, ou « au plus tôt ».', v_prep));
        END IF;
        IF v_at > v_now + interval '7 days' THEN
            RETURN jsonb_build_object('ok', false, 'code', 'TOO_FAR', 'message', 'Choisissez une heure dans les 7 jours à venir.');
        END IF;
        IF NOT public.venue_open_covers(v.id, tsrange(v_at, v_at + interval '1 minute', '[)')) THEN
            RETURN jsonb_build_object('ok', false, 'code', 'OUTSIDE_HOURS', 'message', 'L’établissement n’est pas ouvert à cette heure-là. Choisissez une autre heure.');
        END IF;
    END IF;
    -- Fermeture exceptionnelle (venue_closures, lot 11b) pendant la préparation, pour « au plus tôt » comme pour une
    -- heure choisie : la cuisine est fermée, la commande ne peut pas être prête
    IF public.venue_closed_during(v.id, tsrange(
            CASE WHEN v_asap THEN date_trunc('minute', v_now) ELSE v_at - make_interval(mins => v_prep) END,
            v_at + interval '1 minute', '[)')) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'VENUE_CLOSED', 'message', 'Ce restaurant est fermé à ce moment-là. Choisissez une autre heure.');
    END IF;
    -- Plat du jour : pour aujourd'hui seulement ; il s'arrête seul à la fin du jour
    IF v_daily AND v_at::date <> v_today THEN
        RETURN jsonb_build_object('ok', false, 'code', 'DAILY_SPECIAL_TODAY_ONLY', 'message', 'Le plat du jour se commande pour aujourd’hui seulement.');
    END IF;

    -- Argent (F CFA entiers) : articles + frais de zone ; part payée en ligne au départ ; frais de service arrondis
    -- au franc supérieur, sur ce qui est payé en ligne seulement
    v_goods := v_items + v_fee_zone;
    v_pct := CASE WHEN v_pay = 'ACOMPTE' THEN COALESCE(v.order_deposit_percent, public.fin_setting_num('orders.deposit_default_percent')::int) END;
    -- Ajustements du cahier (05/12, § 65) : acompte en montant fixe ; égal ou supérieur au total → paiement entier
    v_fixed := CASE WHEN v_pay = 'ACOMPTE' THEN v.order_deposit_amount END;
    IF v_fixed IS NOT NULL THEN
        v_pct := NULL;
        IF v_fixed >= v_goods THEN
            v_pay := 'INTEGRAL';
            v_fixed := NULL;
            v_full := TRUE;
        END IF;
    END IF;
    v_first := CASE v_pay WHEN 'INTEGRAL' THEN v_goods WHEN 'ACOMPTE' THEN public.fin_round_up(v_goods * v_pct / 100.0) ELSE 0 END;
    IF v_fixed IS NOT NULL THEN
        v_first := v_fixed;
    END IF;
    v_fee := public.fin_round_up(v_first * v_rate / 100);

    RETURN jsonb_build_object(
        'ok', true, 'venue_id', v.id, 'venue_name', v.name, 'partner_id', v.partner_id, 'owner_id', v.owner_id,
        'mode', v_mode, 'payment', v_pay, 'lines', v_lines, 'zone_id', v_zone_id, 'zone_name', v_zone_nm,
        'address', v_address, 'phone', v_phone, 'onsite_table_id', v_table, 'onsite_label', v_label,
        'asap', v_asap, 'scheduled_for', v_at AT TIME ZONE 'Africa/Dakar', 'prep_minutes', v_prep, 'daily', v_daily,
        'items_amount', v_items, 'delivery_fee', v_fee_zone, 'goods_total', v_goods, 'deposit_percent', v_pct,
        'first_goods', v_first, 'service_fee_rate', v_rate, 'first_fee', v_fee, 'to_pay_now', v_first + v_fee,
        'deposit_amount', v_fixed, 'deposit_covers_total', v_full,
        'balance_due', v_goods - v_first,
        'notes', NULLIF(left(btrim(regexp_replace(COALESCE(p->>'notes', ''), '[[:cntrl:]]', ' ', 'g')), 300), ''));
END;
$$;
REVOKE ALL ON FUNCTION public.order_quote_compute(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.order_quote_compute(jsonb) TO service_role;

-- order_venue_menu : recopie de 20261228000005_l12d_fermetures_pause.sql (dernière définition)
CREATE OR REPLACE FUNCTION public.order_venue_menu(p_venue_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v          record;
    v_now      timestamp := date_trunc('minute', public.hall_dakar_now());
    v_today    date := public.hall_dakar_now()::date;
    v_prep     integer;
    v_windows  jsonb;
    v_asap     boolean;
    v_closed_until timestamp;
    v_paused   timestamptz;
    v_hours    jsonb;
    v_products jsonb;
    v_cats     jsonb;
    v_zones    jsonb;
    v_spots    jsonb;
BEGIN
    IF p_venue_id IS NULL OR NOT public.fin_setting_bool('features.orders_enabled') THEN
        RETURN NULL;
    END IF;
    SELECT ve.* INTO v
      FROM public.venues ve JOIN public.partners pa ON pa.id = ve.partner_id
     WHERE ve.id = p_venue_id AND ve.is_active AND ve.validation_status = 'VALIDEE' AND pa.status::text = 'VALIDE' AND ve.orders_open;
    IF NOT FOUND THEN
        RETURN NULL;
    END IF;
    v_prep := COALESCE(v.order_prep_minutes, public.fin_setting_num('orders.prep_minutes_default')::int);

    -- Horaires de la semaine (jour ISO, ouverture, fermeture « HH:MI », 24:00 possible)
    SELECT COALESCE(jsonb_agg(jsonb_build_array(h.weekday, to_char(h.opens_at, 'HH24:MI'),
                                                CASE WHEN h.closes_at = time '00:00' THEN '24:00' ELSE to_char(h.closes_at, 'HH24:MI') END)
                              ORDER BY h.weekday, h.opens_at), '[]'::jsonb)
      INTO v_hours
      FROM public.venue_opening_hours h WHERE h.venue_id = v.id;

    -- Fenêtres où une heure peut être choisie : horaires des 7 jours, moins les fermetures, de maintenant + préparation
    -- à 7 jours (même borne que order_quote_compute ; la base refait tous les contrôles au devis). Fermetures : le devis
    -- du 12c (20261224000003, VENUE_CLOSED) refuse une heure t quand une fermeture touche [t - préparation, t + 1 min) ;
    -- à la minute près, c'est t dans [début, fin + préparation) : chaque fermeture est retirée jusqu'à sa fin plus la
    -- préparation (fermeture jusqu'à 18 h, préparation 30 min : premier créneau 18 h 30)
    SELECT COALESCE(jsonb_agg(jsonb_build_array(to_char(lower(r), 'YYYY-MM-DD"T"HH24:MI'), to_char(upper(r), 'YYYY-MM-DD"T"HH24:MI'))
                              ORDER BY lower(r)), '[]'::jsonb)
      INTO v_windows
      FROM unnest((
            (SELECT range_agg(public.venue_range(g.day::date, h.opens_at, h.closes_at))
               FROM generate_series((v_today - 1)::timestamp, (v_today + 7)::timestamp, interval '1 day') AS g(day)
               JOIN public.venue_opening_hours h ON h.venue_id = v.id AND h.weekday = EXTRACT(ISODOW FROM g.day))
            - COALESCE((SELECT range_agg(tsrange(c.starts_at, c.ends_at + make_interval(mins => v_prep), '[)')) FROM public.venue_closures c
                         WHERE c.venue_id = v.id AND c.cancelled_at IS NULL AND c.ends_at + make_interval(mins => v_prep) > v_now), '{}'::tsmultirange))
           * tsmultirange(tsrange(v_now + make_interval(mins => v_prep), v_now + interval '7 days', '[)'))) AS r;

    -- « Tout de suite » : mêmes bornes que order_quote_compute (20261224000003) : ouvert de maintenant à l'heure de remise
    -- (maintenant + préparation + 1 min), aucune fermeture de maintenant à l'heure de remise + 1 min
    v_asap := public.venue_open_covers(v.id, tsrange(v_now, v_now + make_interval(mins => v_prep + 1), '[)'))
              AND NOT public.venue_closed_during(v.id, tsrange(v_now, v_now + make_interval(mins => v_prep + 2), '[)'));

    -- Fermeture exceptionnelle en cours (correctifs après contre-vérification, idée 9) : jusqu'à quand, fermetures qui se
    -- suivent réunies ; la carte l'annonce et propose le premier créneau (première fenêtre ci-dessus)
    SELECT upper(r) INTO v_closed_until
      FROM unnest(COALESCE((SELECT range_agg(c.period) FROM public.venue_closures c
                             WHERE c.venue_id = v.id AND c.cancelled_at IS NULL AND c.ends_at > v_now), '{}'::tsmultirange)) AS r
     WHERE r @> v_now
     LIMIT 1;

    -- Lot 12d : pause des commandes en cours (fin automatique) : la carte l'annonce (« reprend les commandes à 13 h 30 »)
    v_paused := CASE WHEN v.orders_paused_until > now() THEN v.orders_paused_until END;

    -- Produits de l'établissement (retirés exclus) : disponibilité calculée, jamais le stock exact
    SELECT COALESCE(jsonb_agg(x.item ORDER BY x.daily DESC, x.cat_order, x.cat_name, x.name, x.id), '[]'::jsonb)
      INTO v_products
      FROM (
        SELECT pr.id, pr.name, pr.is_daily_special AS daily,
               COALESCE(cat.sort_order, 2147483647) AS cat_order, COALESCE(cat.name, '') AS cat_name,
               jsonb_build_object(
                   'id', pr.id,
                   'name', pr.name,
                   'description', NULLIF(btrim(COALESCE(pr.description, '')), ''),
                   'price', pr.price,
                   'image', CASE WHEN cardinality(pr.images) > 0 AND NULLIF(btrim(pr.images[1]), '') IS NOT NULL THEN pr.images[1] END,
                   'category_id', cat.id,
                   'availability', CASE
                       WHEN pr.status::text <> 'DISPONIBLE' THEN pr.status::text
                       WHEN pr.is_stock_managed AND pr.stock_quantity IS NOT NULL AND pr.stock_quantity <= 0 THEN 'EPUISE'
                       WHEN pr.is_daily_special AND COALESCE(dp.portions - dp.sold, 0) <= 0 THEN 'EPUISE'
                       ELSE 'DISPONIBLE' END,
                   'regulated', pr.is_regulated OR COALESCE(pr.regulated_admin, FALSE),
                   'in_review', pr.review_state IS NOT NULL,
                   'orderable', pr.status::text = 'DISPONIBLE' AND pr.price = trunc(pr.price)
                       AND NOT public.product_regulated(pr.id)
                       AND NOT (pr.is_stock_managed AND pr.stock_quantity IS NOT NULL AND pr.stock_quantity <= 0)
                       AND NOT (pr.is_daily_special AND COALESCE(dp.portions - dp.sold, 0) <= 0),
                   'daily', pr.is_daily_special,
                   -- Lot 12d : allergènes (liste fermée) et niveau de piment (0 à 3, vide = non renseigné)
                   'allergens', to_jsonb(COALESCE(pr.allergens, ARRAY[]::text[])),
                   'spice_level', pr.spice_level,
                   'portions_left', CASE WHEN pr.is_daily_special THEN GREATEST(COALESCE(dp.portions - dp.sold, 0), 0) END,
                   'portions_total', CASE WHEN pr.is_daily_special THEN COALESCE(dp.portions, 0) END,
                   'options', (SELECT COALESCE(jsonb_agg(jsonb_build_object('id', o.id, 'name', o.name, 'price', o.price_delta)
                                                         ORDER BY o.sort_order, o.name, o.id), '[]'::jsonb)
                                 FROM public.product_options o WHERE o.product_id = pr.id AND o.is_active)
               ) AS item
          FROM public.products pr
          LEFT JOIN public.product_categories cat ON cat.id = pr.category_id AND cat.is_active AND cat.partner_id = pr.partner_id
          LEFT JOIN public.product_daily_portions dp ON dp.product_id = pr.id AND dp.day = v_today
         WHERE pr.venue_id = v.id AND pr.partner_id = v.partner_id
           AND pr.archived_at IS NULL
      ) x;

    -- Catégories qui ont au moins un produit dans la carte
    SELECT COALESCE(jsonb_agg(jsonb_build_object('id', c.id, 'name', c.name) ORDER BY c.sort_order, c.name, c.id), '[]'::jsonb)
      INTO v_cats
      FROM public.product_categories c
     WHERE c.is_active AND c.partner_id = v.partner_id
       AND EXISTS (SELECT 1 FROM public.products pr WHERE pr.category_id = c.id AND pr.venue_id = v.id AND pr.archived_at IS NULL);

    -- Zones de livraison actives (non retirées), si la livraison est proposée
    SELECT COALESCE(jsonb_agg(jsonb_build_object('id', z.id, 'name', z.name, 'fee', z.fee, 'min_order', z.min_order)
                              ORDER BY z.sort_order, z.name, z.id), '[]'::jsonb)
      INTO v_zones
      FROM public.order_delivery_zones z
     WHERE z.venue_id = v.id AND z.is_active AND z.archived_at IS NULL AND 'LIVRAISON' = ANY (v.order_modes);

    -- Tables actives, si la commande sur place est proposée (liste ; QR de table plus tard)
    SELECT COALESCE(jsonb_agg(jsonb_build_object('id', t.id, 'label', t.table_number, 'zone', rz.name)
                              ORDER BY rz.name NULLS FIRST, length(t.table_number), t.table_number, t.id), '[]'::jsonb)
      INTO v_spots
      FROM public.restaurant_tables t
      LEFT JOIN public.restaurant_zones rz ON rz.id = t.zone_id
     WHERE t.venue_id = v.id AND t.is_active AND 'SUR_PLACE' = ANY (v.order_modes);

    RETURN jsonb_build_object(
        'venue', jsonb_build_object('id', v.id, 'name', v.name, 'kind', v.kind, 'city', v.city, 'address', v.address,
                                    'description', NULLIF(btrim(COALESCE(v.description, '')), ''), 'photos', to_jsonb(COALESCE(v.photos, ARRAY[]::text[]))),
        'ordering', jsonb_build_object(
            'modes', to_jsonb(v.order_modes),
            'deposit_percent', CASE WHEN v.order_deposit_allowed AND v.order_deposit_amount IS NULL
                                    THEN COALESCE(v.order_deposit_percent, public.fin_setting_num('orders.deposit_default_percent')::int) END,
            'deposit_amount', CASE WHEN v.order_deposit_allowed THEN v.order_deposit_amount END,
            'pay_on_handover', v.order_pay_on_handover,
            'prep_minutes', v_prep,
            'service_fee_rate', public.fin_setting_num('orders.service_fee_rate'),
            'asap_available', v_asap,
            'closed_until', to_char(v_closed_until, 'YYYY-MM-DD"T"HH24:MI'),
            'paused_until', to_char(v_paused AT TIME ZONE 'Africa/Dakar', 'YYYY-MM-DD"T"HH24:MI'),
            'now', to_char(v_now, 'YYYY-MM-DD"T"HH24:MI'),
            'windows', v_windows),
        'hours', v_hours,
        'zones', v_zones,
        'spots', v_spots,
        'categories', v_cats,
        'products', v_products);
END;
$$;
REVOKE ALL ON FUNCTION public.order_venue_menu(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.order_venue_menu(uuid) TO service_role;

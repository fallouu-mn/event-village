-- ============================================================================
-- EVENT VILLAGE — LOT 13b, migration 2/3 : mise en avant payante (forfaits, commandes, jours, paiement)
-- ============================================================================
-- Décisions de Fallou (consigne du lot 13b, 02/12/2026) :
--  - un organisateur paie pour que son événement passe en tête du bandeau de l'accueil, 3, 7 ou 14 jours ;
--  - prix par défaut 5 000, 10 000 et 18 000 F, modifiables par le super-administrateur (historique et motif) ; le prix
--    payé est figé dans la commande ; emplacements payants simultanés : 5 par défaut (complément de Fallou), réglables ;
--  - événement validé, publié, à venir, billets achetables ; organisateur couvert (essai ou offre, lot 13a-1) ;
--  - réservation par jours précis : un jour complet est refusé, la prochaine date libre est proposée ; aucune
--    sur-réservation, même avec deux paiements simultanés ;
--  - aucun remboursement une fois payé, sauf paiement en double ou emplacement qui n'était déjà plus libre à la réception
--    du paiement (remboursement intégral par le chemin existant, refund_request) ;
--  - francs CFA entiers ; compte « mise en avant » du grand livre, jamais crédité à l'organisateur, jamais retirable.
-- Ce fichier :
--  1. promotion_plans (forfaits : nom, durée de 1 à 30 jours, prix, visible ; ajoutés, modifiés ou retirés par le
--     super-administrateur, une commande garde sa durée et son prix), promotion_settings (emplacements payants simultanés),
--     promotion_admin_actions (journal des décisions du super-administrateur : forfaits, emplacements, offerte, prolongation) ;
--  2. promotion_orders (une commande par paiement ou par mise en avant offerte : événement, jours, prix figé, état) ;
--     lecture par l'organisateur de SES commandes seulement (RLS) ; écriture par les fonctions de la base seulement ;
--  3. promotion_days (occupation : une ligne par jour et par emplacement ; clé (jour, emplacement) et (jour, événement)
--     uniques) : les jours sont retenus dès la création du paiement (15 minutes au plus tant que le paiement attend), puis
--     gardés au succès ; le contrôle « jour complet » se fait sous un verrou unique de la mise en avant ;
--  4. grand livre : compte MISE_EN_AVANT et écriture MISE_EN_AVANT (positive), recopie des contraintes de
--     20270125000001_l13a1_offres.sql avec la valeur ajoutée ; les retraits n'acceptent que ORGANISATEUR et PARRAINAGE ;
--  5. payments : un paiement PROMOTION n'a ni fiche vendeuse (partner_id), ni événement (event_id), ni reversement : il
--     n'entre ni dans les ventes ni dans le remboursement d'un événement annulé ;
--  6. fonctions : devis, contrôle des jours, prochaine date libre, création du paiement (promotion_payment_start),
--     confirmation (promotion_payment_confirm, appelée par reconcilePayment comme les autres cibles).
-- Calcul du paiement : finance_compute avec la règle de l'abonnement (aucun frais de service, aucun reversement) : le
-- moteur du lot 3 n'est pas redéfini.
-- Parrainage : même règle que l'abonnement (13a-1) : la commission éventuelle du parrain de l'organisateur se calcule sur
-- le revenu net d'Event Village par le déclencheur existant (calculate_referral_commissions, côté acheteur) ; la règle
-- « achat chez soi » (private.referral_own_purchase) ne vise pas cette cible, comme l'abonnement.
-- Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

-- ── 1. Forfaits, réglage, journal ───────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.promotion_plans (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    code text NOT NULL UNIQUE,
    name text NOT NULL CHECK (char_length(btrim(name)) BETWEEN 2 AND 40),
    days integer NOT NULL CHECK (days BETWEEN 1 AND 30),
    price numeric(12,2) NOT NULL CHECK (price >= 100 AND price = trunc(price)),
    is_active boolean NOT NULL DEFAULT true,
    display_order integer NOT NULL DEFAULT 100,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(),
    updated_by uuid REFERENCES public.users(id) ON DELETE SET NULL
);
-- Deux forfaits ne portent pas le même nom (casse et espaces mis à part) ; deux forfaits peuvent avoir la même durée
CREATE UNIQUE INDEX IF NOT EXISTS idx_promotion_plans_name ON public.promotion_plans (lower(btrim(name)));
ALTER TABLE public.promotion_plans ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.promotion_plans FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.promotion_plans TO service_role;

CREATE TABLE IF NOT EXISTS public.promotion_settings (
    id boolean PRIMARY KEY DEFAULT true CHECK (id),
    max_slots integer NOT NULL DEFAULT 5 CHECK (max_slots BETWEEN 1 AND 10),
    updated_at timestamptz NOT NULL DEFAULT now(),
    updated_by uuid REFERENCES public.users(id) ON DELETE SET NULL
);
INSERT INTO public.promotion_settings (id) VALUES (true) ON CONFLICT (id) DO NOTHING;
ALTER TABLE public.promotion_settings ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.promotion_settings FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.promotion_settings TO service_role;

CREATE TABLE IF NOT EXISTS public.promotion_admin_actions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    kind text NOT NULL CHECK (kind IN ('FORFAIT', 'FORFAIT_AJOUTE', 'FORFAIT_RETIRE', 'EMPLACEMENTS', 'OFFERTE', 'PROLONGATION')),
    actor_id uuid REFERENCES public.users(id) ON DELETE SET NULL,
    order_id uuid,
    before_value jsonb,
    after_value jsonb NOT NULL,
    reason text NOT NULL CHECK (char_length(reason) BETWEEN 3 AND 500),
    created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_promotion_admin_actions_created ON public.promotion_admin_actions (created_at DESC);
ALTER TABLE public.promotion_admin_actions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.promotion_admin_actions FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.promotion_admin_actions TO service_role;

-- ── 2. Commandes de mise en avant ───────────────────────────────────────────
-- status : EN_ATTENTE (paiement en cours, jours retenus), ACTIVE (payée ou offerte), LIBEREE (paiement non abouti ou
-- trop long : jours rendus), REMBOURSEE (paiement reçu, jours plus libres ou paiement en double : remboursé en entier).
-- Jours : du start_day au end_day compris (heure de Dakar) ; extra_days = jours ajoutés par le super-administrateur
-- (prolongation après une panne d'affichage), compris dans end_day. stopped_at : arrêt définitif quand l'événement n'est
-- plus disponible (annulé, retiré, commencé) ; aucun remboursement (décision de Fallou).
CREATE TABLE IF NOT EXISTS public.promotion_orders (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    partner_id uuid NOT NULL REFERENCES public.partners(id) ON DELETE RESTRICT,
    event_id uuid NOT NULL REFERENCES public.events(id) ON DELETE RESTRICT,
    plan_id uuid REFERENCES public.promotion_plans(id) ON DELETE SET NULL,
    plan_code text NOT NULL,
    days integer NOT NULL CHECK (days BETWEEN 1 AND 60),
    extra_days integer NOT NULL DEFAULT 0 CHECK (extra_days BETWEEN 0 AND 60),
    start_day date NOT NULL,
    end_day date NOT NULL,
    kind text NOT NULL CHECK (kind IN ('PAYE', 'OFFERT')),
    status text NOT NULL CHECK (status IN ('EN_ATTENTE', 'ACTIVE', 'LIBEREE', 'REMBOURSEE')),
    list_price numeric(12,2) NOT NULL CHECK (list_price >= 0 AND list_price = trunc(list_price)),
    amount_paid numeric(12,2) NOT NULL DEFAULT 0 CHECK (amount_paid >= 0 AND amount_paid = trunc(amount_paid)),
    payment_id uuid UNIQUE REFERENCES public.payments(id) ON DELETE RESTRICT,
    granted_by uuid REFERENCES public.users(id) ON DELETE SET NULL,
    reason text,
    activated_at timestamptz,
    stopped_at timestamptz,
    stopped_code text CHECK (stopped_code IS NULL OR stopped_code IN ('EVENT_CANCELLED', 'EVENT_UNPUBLISHED', 'EVENT_FINISHED', 'EVENT_STARTED')),
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT promotion_orders_days CHECK (end_day = start_day + days + extra_days - 1),
    CONSTRAINT promotion_orders_origin CHECK (
        (kind = 'PAYE' AND payment_id IS NOT NULL)
        OR (kind = 'OFFERT' AND payment_id IS NULL AND amount_paid = 0 AND list_price = 0 AND reason IS NOT NULL AND status = 'ACTIVE')),
    CONSTRAINT promotion_orders_stop CHECK ((stopped_at IS NULL) = (stopped_code IS NULL))
);
CREATE INDEX IF NOT EXISTS idx_promotion_orders_partner ON public.promotion_orders (partner_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_promotion_orders_event ON public.promotion_orders (event_id, end_day);
CREATE INDEX IF NOT EXISTS idx_promotion_orders_running ON public.promotion_orders (start_day, end_day) WHERE status = 'ACTIVE' AND stopped_at IS NULL;
ALTER TABLE public.promotion_orders ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.promotion_orders FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.promotion_orders TO authenticated;
GRANT ALL ON TABLE public.promotion_orders TO service_role;
DROP POLICY IF EXISTS promotion_orders_own_read ON public.promotion_orders;
CREATE POLICY promotion_orders_own_read ON public.promotion_orders
    FOR SELECT TO authenticated
    USING (EXISTS (SELECT 1 FROM public.partners pa WHERE pa.id = partner_id AND pa.user_id = auth.uid()));

-- ── 3. Occupation par jour ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.promotion_days (
    day date NOT NULL,
    slot smallint NOT NULL CHECK (slot BETWEEN 1 AND 10),
    order_id uuid NOT NULL REFERENCES public.promotion_orders(id) ON DELETE CASCADE,
    event_id uuid NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
    created_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (day, slot),
    CONSTRAINT promotion_days_one_per_event UNIQUE (day, event_id)
);
CREATE INDEX IF NOT EXISTS idx_promotion_days_order ON public.promotion_days (order_id);
ALTER TABLE public.promotion_days ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.promotion_days FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.promotion_days TO service_role;

-- Rappels déjà envoyés (veille de la fin, fin) : jamais deux fois ; la fin d'une commande prolongée est une autre fin
CREATE TABLE IF NOT EXISTS public.promotion_reminders (
    order_id uuid NOT NULL REFERENCES public.promotion_orders(id) ON DELETE CASCADE,
    end_day date NOT NULL,
    step text NOT NULL CHECK (step IN ('VEILLE', 'FIN')),
    created_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (order_id, end_day, step)
);
ALTER TABLE public.promotion_reminders ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.promotion_reminders FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT ON TABLE public.promotion_reminders TO service_role;

-- ── 4. Grand livre : compte MISE_EN_AVANT ───────────────────────────────────
ALTER TABLE public.finance_ledger
    DROP CONSTRAINT IF EXISTS finance_ledger_account_kind_check,
    ADD CONSTRAINT finance_ledger_account_kind_check CHECK (account_kind IN ('ORGANISATEUR', 'PARRAINAGE', 'ABONNEMENT', 'MISE_EN_AVANT')),
    DROP CONSTRAINT IF EXISTS finance_ledger_entry_type_check,
    ADD CONSTRAINT finance_ledger_entry_type_check CHECK (entry_type IN ('VENTE', 'REMBOURSEMENT', 'RETRAIT', 'RETRAIT_ANNULE',
        'COMMISSION', 'COMMISSION_ANNULEE', 'REGULARISATION', 'COMPENSATION_CREANCE', 'ABONNEMENT', 'MISE_EN_AVANT')),
    DROP CONSTRAINT IF EXISTS finance_ledger_sign,
    ADD CONSTRAINT finance_ledger_sign CHECK (
        (entry_type IN ('VENTE', 'RETRAIT_ANNULE', 'COMMISSION', 'ABONNEMENT', 'MISE_EN_AVANT') AND amount > 0)
        OR (entry_type NOT IN ('VENTE', 'RETRAIT_ANNULE', 'COMMISSION', 'ABONNEMENT', 'MISE_EN_AVANT') AND amount < 0)),
    DROP CONSTRAINT IF EXISTS finance_ledger_mise_en_avant_l13b,
    ADD CONSTRAINT finance_ledger_mise_en_avant_l13b CHECK ((account_kind = 'MISE_EN_AVANT') = (entry_type = 'MISE_EN_AVANT'));

-- ── 5. Paiement PROMOTION : ni fiche vendeuse, ni événement, ni reversement ─
ALTER TABLE public.payments
    DROP CONSTRAINT IF EXISTS payments_promotion_l13b,
    ADD CONSTRAINT payments_promotion_l13b CHECK (
        payment_target::text <> 'PROMOTION'
        OR (partner_id IS NULL AND event_id IS NULL AND COALESCE(partner_payout_amount, 0) = 0));

-- Acceptation des conditions au paiement (lot « Légal A ») : la mise en avant est un service d'Event Village
ALTER TABLE public.legal_acceptances DROP CONSTRAINT IF EXISTS legal_acceptances_target_type_check;
ALTER TABLE public.legal_acceptances ADD CONSTRAINT legal_acceptances_target_type_check CHECK (target_type IS NULL OR target_type IN
    ('TICKET', 'EVENT_TABLE', 'HALL_RESERVATION', 'TABLE_RESERVATION', 'ORDER', 'SUBSCRIPTION', 'PROMOTION'));

-- ── 6. Les trois forfaits (créés si absents, jamais écrasés) ────────────────
CREATE OR REPLACE FUNCTION private.promotion_plans_initial()
RETURNS integer
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_count integer;
BEGIN
    INSERT INTO public.promotion_plans (code, name, days, price, is_active, display_order)
    VALUES ('J3', '3 jours', 3, 5000, true, 1), ('J7', '7 jours', 7, 10000, true, 2), ('J14', '14 jours', 14, 18000, true, 3)
    ON CONFLICT (code) DO NOTHING;
    GET DIAGNOSTICS v_count = ROW_COUNT;
    RETURN v_count;
END;
$$;
REVOKE ALL ON FUNCTION private.promotion_plans_initial() FROM PUBLIC, anon, authenticated, service_role;
SELECT private.promotion_plans_initial();

-- ── 7. Outils ───────────────────────────────────────────────────────────────
-- Jour courant à Dakar
CREATE OR REPLACE FUNCTION private.promotion_today()
RETURNS date
LANGUAGE sql
STABLE
SET search_path = public
AS $$
    SELECT (now() AT TIME ZONE 'Africa/Dakar')::date;
$$;
REVOKE ALL ON FUNCTION private.promotion_today() FROM PUBLIC, anon, authenticated, service_role;

-- Emplacements payants simultanés (réglage du super-administrateur)
CREATE OR REPLACE FUNCTION private.promotion_max_slots()
RETURNS integer
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT COALESCE((SELECT s.max_slots FROM public.promotion_settings s WHERE s.id), 5);
$$;
REVOKE ALL ON FUNCTION private.promotion_max_slots() FROM PUBLIC, anon, authenticated, service_role;

-- Date courte lisible (« 12/12 »)
CREATE OR REPLACE FUNCTION private.promotion_day_text(p_day date)
RETURNS text
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
    SELECT to_char(p_day, 'DD/MM/YYYY');
$$;
REVOKE ALL ON FUNCTION private.promotion_day_text(date) FROM PUBLIC, anon, authenticated, service_role;

-- Événement éligible ? NULL si oui, sinon le refus (code et message). Fiche VALIDE et couverte (essai ou offre, 13a-1 :
-- une fiche dont l'essai n'a jamais commencé n'est pas bloquée), événement de la fiche, PUBLIE, pas commencé, avec une
-- affiche (le bandeau de l'accueil la montre), au moins une catégorie achetable en ligne (active, vendue en ligne, places
-- restantes, vente ouverte et non close).
CREATE OR REPLACE FUNCTION private.promotion_event_refusal(p_partner uuid, p_event uuid)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    pa record;
    ev record;
BEGIN
    SELECT id, status::text AS status INTO pa FROM public.partners WHERE id = p_partner;
    IF NOT FOUND OR pa.status <> 'VALIDE' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PARTNER_NOT_VALIDATED', 'message', 'La mise en avant est réservée aux comptes organisateurs validés.');
    END IF;
    IF private.subscription_blocked(p_partner) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'SUBSCRIPTION_REQUIRED',
            'message', 'Votre offre est arrivée à son terme : renouvelez-la depuis « Mon abonnement » pour mettre vos événements en avant.');
    END IF;
    SELECT id, partner_id, status::text AS status, start_date, image_url INTO ev FROM public.events WHERE id = p_event;
    IF NOT FOUND OR ev.partner_id IS DISTINCT FROM p_partner THEN
        RETURN jsonb_build_object('ok', false, 'code', 'EVENT_NOT_FOUND', 'message', 'Événement introuvable : rechargez la page.');
    END IF;
    IF ev.status <> 'PUBLIE' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'EVENT_NOT_PUBLISHED', 'message', 'Votre événement doit être validé et publié pour être mis en avant.');
    END IF;
    IF public.event_start_at(p_event) <= now() THEN
        RETURN jsonb_build_object('ok', false, 'code', 'EVENT_STARTED', 'message', 'Votre événement a déjà commencé : il ne peut plus être mis en avant.');
    END IF;
    IF NULLIF(btrim(COALESCE(ev.image_url, '')), '') IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'POSTER_REQUIRED', 'message', 'Ajoutez une affiche à votre événement : c’est elle qui apparaît en tête de l’accueil.');
    END IF;
    IF NOT EXISTS (
        SELECT 1 FROM public.ticket_categories c
         WHERE c.event_id = p_event AND COALESCE(c.is_active, false) AND COALESCE(c.sale_online, true)
           AND COALESCE(c.total_quantity, 0) - COALESCE(c.sold_quantity, 0) - COALESCE(c.held_quantity, 0) > 0
           AND (c.sale_start IS NULL OR c.sale_start <= now()) AND (c.sale_end IS NULL OR c.sale_end > now())) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'TICKETS_NOT_ON_SALE',
            'message', 'Mettez des billets en vente en ligne avant de mettre votre événement en avant.');
    END IF;
    RETURN NULL;
END;
$$;
REVOKE ALL ON FUNCTION private.promotion_event_refusal(uuid, uuid) FROM PUBLIC, anon, authenticated, service_role;

-- Commandes en attente dont le paiement n'attend plus (échoué, expiré, annulé) ou attend depuis plus de 15 minutes :
-- jours rendus (LIBEREE). Le verrou de la mise en avant doit être tenu par l'appelant. Rend le nombre de commandes.
CREATE OR REPLACE FUNCTION private.promotion_release_stale()
RETURNS integer
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_ids uuid[];
BEGIN
    SELECT COALESCE(array_agg(o.id), ARRAY[]::uuid[]) INTO v_ids
      FROM public.promotion_orders o JOIN public.payments y ON y.id = o.payment_id
     WHERE o.status = 'EN_ATTENTE'
       AND (y.status::text <> 'PENDING' OR y.created_at <= now() - interval '15 minutes');
    IF cardinality(v_ids) = 0 THEN
        RETURN 0;
    END IF;
    UPDATE public.promotion_orders SET status = 'LIBEREE', updated_at = now() WHERE id = ANY (v_ids);
    DELETE FROM public.promotion_days WHERE order_id = ANY (v_ids);
    RETURN cardinality(v_ids);
END;
$$;
REVOKE ALL ON FUNCTION private.promotion_release_stale() FROM PUBLIC, anon, authenticated, service_role;

-- Jours du p_from au p_to libres pour cet événement ? NULL si oui, sinon le premier refus (événement déjà en avant ce
-- jour-là, ou jour complet). Lit promotion_days (l'appelant tient le verrou et a rendu les jours périmés) ; p_exclude :
-- commande dont les jours ne comptent pas (prolongation de la même commande : aucune, ses jours suivants sont nouveaux).
CREATE OR REPLACE FUNCTION private.promotion_days_refusal(p_event uuid, p_from date, p_to date)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_max integer := private.promotion_max_slots();
    v_day date;
BEGIN
    SELECT d.day INTO v_day FROM public.promotion_days d
     WHERE d.event_id = p_event AND d.day BETWEEN p_from AND p_to ORDER BY d.day LIMIT 1;
    IF FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'EVENT_ALREADY_PROMOTED', 'day', v_day,
            'message', format('Cet événement est déjà mis en avant le %s. Choisissez des jours qui suivent sa mise en avant.', private.promotion_day_text(v_day)));
    END IF;
    SELECT g.day::date INTO v_day
      FROM generate_series(p_from::timestamp, p_to::timestamp, interval '1 day') AS g(day)
     WHERE (SELECT count(*) FROM public.promotion_days d WHERE d.day = g.day::date) >= v_max
     ORDER BY g.day LIMIT 1;
    IF FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'DAY_FULL', 'day', v_day,
            'message', format('Le %s est complet : tous les emplacements de mise en avant sont déjà pris ce jour-là.', private.promotion_day_text(v_day)));
    END IF;
    RETURN NULL;
END;
$$;
REVOKE ALL ON FUNCTION private.promotion_days_refusal(uuid, date, date) FROM PUBLIC, anon, authenticated, service_role;

-- Prochaine date de début libre (à partir de p_from) pour p_days jours de cet événement, la fin au plus tard le jour de
-- l'événement et dans les 60 jours ; NULL s'il n'y en a pas.
CREATE OR REPLACE FUNCTION private.promotion_next_free(p_event uuid, p_days integer, p_from date)
RETURNS date
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT s.day::date
      FROM public.events e,
           generate_series(GREATEST(p_from, private.promotion_today())::timestamp,
                           LEAST(private.promotion_today() + 60, e.start_date - p_days + 1)::timestamp, interval '1 day') AS s(day)
     WHERE e.id = p_event
       AND private.promotion_days_refusal(p_event, s.day::date, s.day::date + p_days - 1) IS NULL
     ORDER BY s.day LIMIT 1;
$$;
REVOKE ALL ON FUNCTION private.promotion_next_free(uuid, integer, date) FROM PUBLIC, anon, authenticated, service_role;

-- Retient les jours (contrôlés juste avant, sous le verrou) : un emplacement libre par jour, le plus petit numéro
CREATE OR REPLACE FUNCTION private.promotion_days_take(p_order uuid, p_event uuid, p_from date, p_to date)
RETURNS integer
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_day  date := p_from;
    v_slot integer;
    n      integer := 0;
BEGIN
    WHILE v_day <= p_to LOOP
        SELECT min(s) INTO v_slot FROM generate_series(1, 10) s
         WHERE NOT EXISTS (SELECT 1 FROM public.promotion_days d WHERE d.day = v_day AND d.slot = s);
        IF v_slot IS NULL THEN
            RAISE EXCEPTION 'Mise en avant : aucun emplacement libre le %, contrôle préalable manquant.', v_day;
        END IF;
        INSERT INTO public.promotion_days (day, slot, order_id, event_id) VALUES (v_day, v_slot, p_order, p_event);
        n := n + 1;
        v_day := v_day + 1;
    END LOOP;
    RETURN n;
END;
$$;
REVOKE ALL ON FUNCTION private.promotion_days_take(uuid, uuid, date, date) FROM PUBLIC, anon, authenticated, service_role;

-- Verrou unique de la mise en avant (création, confirmation, gestes du super-administrateur, tâche quotidienne)
CREATE OR REPLACE FUNCTION private.promotion_lock()
RETURNS void
LANGUAGE sql
VOLATILE
SET search_path = public
AS $$
    SELECT pg_advisory_xact_lock(hashtextextended('promotion_days', 0));
$$;
REVOKE ALL ON FUNCTION private.promotion_lock() FROM PUBLIC, anon, authenticated, service_role;

-- ── 8. Devis ────────────────────────────────────────────────────────────────
-- Forfait visible, prix figé lu en base, début entre aujourd'hui et dans 60 jours, fin au plus tard le jour de
-- l'événement. Ne regarde pas l'occupation (contrôlée sous le verrou à la création).
CREATE OR REPLACE FUNCTION private.promotion_quote_for(p_partner uuid, p_event uuid, p_plan uuid, p_start date)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_refusal jsonb := private.promotion_event_refusal(p_partner, p_event);
    pl        record;
    ev        record;
    v_today   date := private.promotion_today();
    v_end     date;
BEGIN
    IF v_refusal IS NOT NULL THEN
        RETURN v_refusal;
    END IF;
    SELECT * INTO pl FROM public.promotion_plans WHERE id = p_plan;
    IF NOT FOUND OR NOT pl.is_active THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PLAN_UNAVAILABLE', 'message', 'Cette durée n’est plus proposée. Choisissez-en une autre.');
    END IF;
    IF p_start IS NULL OR p_start < v_today OR p_start > v_today + 60 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_START',
            'message', 'Choisissez un jour de début entre aujourd’hui et les 60 prochains jours.');
    END IF;
    SELECT id, title, start_date INTO ev FROM public.events WHERE id = p_event;
    v_end := p_start + pl.days - 1;
    IF v_end > ev.start_date THEN
        RETURN jsonb_build_object('ok', false, 'code', 'AFTER_EVENT', 'event_day', ev.start_date,
            'message', format('Votre événement a lieu le %s : choisissez une durée ou un début qui se termine au plus tard ce jour-là.',
                              private.promotion_day_text(ev.start_date)));
    END IF;
    RETURN jsonb_build_object('ok', true, 'plan_id', pl.id, 'plan_code', pl.code, 'plan_name', pl.name, 'days', pl.days, 'list_price', pl.price,
        'amount', pl.price, 'start_day', p_start, 'end_day', v_end, 'event_id', ev.id, 'event_title', ev.title,
        'event_day', ev.start_date);
END;
$$;
REVOKE ALL ON FUNCTION private.promotion_quote_for(uuid, uuid, uuid, date) FROM PUBLIC, anon, authenticated, service_role;

-- ── 9. Création du paiement ─────────────────────────────────────────────────
-- p : { client_id, event_id, plan_id, start_day (AAAA-MM-JJ), operator, payer_phone, client_idempotency_key,
--       expected_amount, callback_token_hash, transaction_id, external_order_id }
CREATE OR REPLACE FUNCTION public.promotion_payment_start(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_client   uuid := public.try_uuid(p->>'client_id');
    v_event    uuid := public.try_uuid(p->>'event_id');
    v_plan     uuid := public.try_uuid(p->>'plan_id');
    v_start    date;
    v_operator text := NULLIF(p->>'operator', '');
    v_key      text := NULLIF(btrim(COALESCE(p->>'client_idempotency_key', '')), '');
    v_expected numeric;
    v_exp_days integer;
    v_partner  uuid;
    v_existing record;
    v_pending  uuid;
    v_payer_pending integer;
    q          jsonb;
    v_days     jsonb;
    v_next     date;
    f          jsonb;
    v_amount   numeric;
    v_order    uuid := gen_random_uuid();
    v_payment  uuid;
BEGIN
    IF COALESCE(p->>'start_day', '') ~ '^\d{4}-\d{2}-\d{2}$' THEN
        BEGIN
            v_start := (p->>'start_day')::date;
        EXCEPTION WHEN others THEN
            v_start := NULL;
        END;
    END IF;
    IF jsonb_typeof(p->'expected_amount') = 'number' THEN
        v_expected := (p->>'expected_amount')::numeric;
    END IF;
    IF jsonb_typeof(p->'expected_days') = 'number' AND (p->>'expected_days') ~ '^\d{1,3}$' THEN
        v_exp_days := (p->>'expected_days')::integer;
    END IF;
    IF v_key IS NOT NULL AND char_length(v_key) NOT BETWEEN 8 AND 128 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_REQUEST_KEY', 'message', 'Demande illisible : rechargez la page et réessayez.');
    END IF;
    IF v_operator IS NULL OR v_operator NOT IN ('WAVE', 'ORANGE_MONEY') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'OPERATOR_REQUIRED', 'message', 'Choisissez Wave ou Orange Money.');
    END IF;
    IF v_client IS NULL OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_client AND u.status::text = 'ACTIF') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ACCOUNT_NOT_ACTIVE', 'message', 'Votre compte ne permet pas de payer pour le moment.');
    END IF;
    SELECT id INTO v_partner FROM public.partners WHERE user_id = v_client;
    IF v_partner IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PARTNER_NOT_VALIDATED', 'message', 'La mise en avant est réservée aux comptes organisateurs validés.');
    END IF;
    IF v_event IS NULL OR v_plan IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Demande illisible : rechargez la page et réessayez.');
    END IF;

    -- Même clé d'écran : le même paiement, jamais un second (double toucher, deux onglets, rejeu)
    IF v_key IS NOT NULL THEN
        PERFORM pg_advisory_xact_lock(hashtextextended('promotion_payment_key:' || v_client::text || ':' || v_key, 0));
        SELECT id, payment_target::text AS target, metadata INTO v_existing
          FROM public.payments WHERE client_id = v_client AND client_idempotency_key = v_key;
        IF FOUND THEN
            IF v_existing.target <> 'PROMOTION' OR v_existing.metadata->>'event_id' IS DISTINCT FROM v_event::text
               OR v_existing.metadata->>'plan_id' IS DISTINCT FROM v_plan::text
               OR v_existing.metadata->>'start_day' IS DISTINCT FROM v_start::text THEN
                RETURN jsonb_build_object('ok', false, 'code', 'IDEMPOTENCY_KEY_REUSED',
                    'message', 'Cette demande de paiement ne correspond pas à cette mise en avant : rechargez la page et réessayez.');
            END IF;
            RETURN jsonb_build_object('ok', true, 'duplicate', true, 'payment_id', v_existing.id);
        END IF;
    END IF;

    -- Une demande à la fois par fiche : verrou de la fiche (création et confirmation)
    PERFORM 1 FROM public.partners WHERE id = v_partner FOR UPDATE;
    SELECT o.payment_id INTO v_pending FROM public.promotion_orders o JOIN public.payments y ON y.id = o.payment_id
     WHERE o.partner_id = v_partner AND o.status = 'EN_ATTENTE' AND y.status::text = 'PENDING'
       AND y.created_at > now() - interval '15 minutes'
     ORDER BY y.created_at DESC LIMIT 1;
    IF FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PAYMENT_PENDING', 'payment_id', v_pending,
            'message', 'Un paiement de mise en avant est déjà en cours. Terminez-le ou attendez quelques minutes.');
    END IF;

    q := private.promotion_quote_for(v_partner, v_event, v_plan, v_start);
    IF NOT (q->>'ok')::boolean THEN
        RETURN q;
    END IF;
    v_amount := (q->>'amount')::numeric;
    -- Durée changée par le super-administrateur entre l'affichage et le paiement : rien n'est créé, la nouvelle durée
    -- et le nouveau prix sont rendus (la commande garde la durée et le prix vus au paiement)
    IF v_exp_days IS NOT NULL AND v_exp_days <> (q->>'days')::integer THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PROMOTION_PLAN_CHANGED', 'days', (q->>'days')::integer, 'amount', v_amount,
            'message', 'La durée de ce forfait a changé. Vérifiez les dates avant de payer.');
    END IF;
    IF v_expected IS NOT NULL AND v_expected <> v_amount THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PROMOTION_PRICE_CHANGED', 'amount', v_amount,
            'message', 'Le prix de cette durée a changé. Vérifiez avant de payer.');
    END IF;

    -- Règle des billets : 3 paiements en attente au plus par numéro payeur et par heure
    IF NULLIF(p->>'payer_phone', '') IS NOT NULL THEN
        PERFORM pg_advisory_xact_lock(hashtext('checkout-payer:' || (p->>'payer_phone')));
        SELECT count(*) INTO v_payer_pending FROM public.payments
         WHERE payer_phone = p->>'payer_phone' AND status::text = 'PENDING' AND created_at > now() - interval '1 hour';
        IF v_payer_pending >= 3 THEN
            RETURN jsonb_build_object('ok', false, 'code', 'PAYER_PENDING_LIMIT',
                'message', 'Un paiement est déjà en attente pour ce numéro. Terminez-le ou attendez quelques minutes.');
        END IF;
    END IF;

    -- Jours : contrôlés et retenus sous le verrou unique (aucune sur-réservation, même en simultané)
    PERFORM private.promotion_lock();
    PERFORM private.promotion_release_stale();
    v_days := private.promotion_days_refusal(v_event, (q->>'start_day')::date, (q->>'end_day')::date);
    IF v_days IS NOT NULL THEN
        v_next := private.promotion_next_free(v_event, (q->>'days')::integer, (q->>'start_day')::date);
        RETURN v_days || jsonb_build_object('next_free', v_next,
            'message', (v_days->>'message') || CASE WHEN v_next IS NULL THEN ' Aucune autre date libre avant votre événement.'
                                                    ELSE format(' Prochaine date libre : le %s.', private.promotion_day_text(v_next)) END);
    END IF;

    -- Moteur financier unique (lot 3), règle de l'abonnement : aucun frais de service, aucun reversement
    f := public.finance_compute('SUBSCRIPTION', jsonb_build_array(jsonb_build_object('unit_price', v_amount, 'quantity', 1)), v_operator);

    INSERT INTO public.payments (
        transaction_id, external_order_id, client_id, partner_id, payment_target, amount, currency,
        is_platform_payment, aggregator, facial_amount, aggregator_fee, service_fee, gross_event_village_revenue,
        net_event_village_revenue, partner_payout_amount, service_fee_rate, aggregator_fee_rate,
        payout_delay_hours, payout_hold_enabled, status, idempotency_key, client_idempotency_key,
        operator, payer_phone, callback_token_hash, metadata
    ) VALUES (
        p->>'transaction_id', p->>'external_order_id', v_client, NULL, 'PROMOTION', (f->>'total_amount')::numeric, 'XOF',
        TRUE, 'SAMIRPAY', (f->>'facial_amount')::numeric, (f->>'aggregator_fee')::numeric, (f->>'service_fee')::numeric,
        (f->>'gross_event_village_revenue')::numeric, (f->>'net_event_village_revenue')::numeric, 0,
        COALESCE((f->>'service_fee_rate')::numeric, 0), (f->>'aggregator_fee_rate')::numeric,
        public.fin_setting_num('finance.payout_delay_hours')::int, public.fin_setting_bool('finance.payout_hold_enabled'),
        'PENDING', 'IDEMP-' || (p->>'external_order_id'), v_key,
        v_operator, NULLIF(p->>'payer_phone', ''), p->>'callback_token_hash',
        jsonb_build_object('target_type', 'PROMOTION', 'target_id', v_order, 'order_id', v_order, 'partner_id', v_partner)
            || (q - 'ok')
    )
    RETURNING id INTO v_payment;

    INSERT INTO public.promotion_orders (id, partner_id, event_id, plan_id, plan_code, days, start_day, end_day, kind, status,
                                         list_price, payment_id)
    VALUES (v_order, v_partner, v_event, v_plan, q->>'plan_code', (q->>'days')::integer, (q->>'start_day')::date,
            (q->>'end_day')::date, 'PAYE', 'EN_ATTENTE', (q->>'list_price')::numeric, v_payment);
    PERFORM private.promotion_days_take(v_order, v_event, (q->>'start_day')::date, (q->>'end_day')::date);

    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
    VALUES (v_client, 'PARTENAIRE', 'PROMOTION_PAYMENT_STARTED', 'events', v_event,
            jsonb_build_object('payment_id', v_payment, 'order_id', v_order, 'amount', v_amount, 'plan', q->>'plan_code',
                               'start_day', q->>'start_day', 'end_day', q->>'end_day'));

    RETURN jsonb_build_object('ok', true, 'payment_id', v_payment, 'order_id', v_order, 'amount', (f->>'total_amount')::numeric)
        || (q - 'ok' - 'amount');
END;
$$;
REVOKE ALL ON FUNCTION public.promotion_payment_start(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.promotion_payment_start(jsonb) TO service_role;

-- ── 10. Confirmation ────────────────────────────────────────────────────────
-- Sous le verrou de la fiche, du paiement, puis de la mise en avant ; une seule fois (ALREADY_CONFIRMED ensuite).
-- Commande activée seulement ici, donc seulement sur un succès confirmé chez SamirPay. Jours rendus entre-temps (paiement
-- trop long, puis succès tardif) : repris s'ils sont encore libres et pas encore passés ; sinon remboursement intégral
-- (emplacement plus libre, ou paiement en double si l'événement est déjà en avant ces jours-là).
CREATE OR REPLACE FUNCTION public.promotion_payment_confirm(p_payment_id uuid, p_source text)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_pay      record;
    o          record;
    pa         record;
    m          jsonb;
    v_order    uuid;
    v_partner  uuid;
    v_days     jsonb;
    v_blocking text;
    v_cashout  uuid;
BEGIN
    SELECT payment_target::text AS target, metadata INTO v_pay FROM public.payments WHERE id = p_payment_id;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('result', 'NOT_FOUND');
    END IF;
    v_order := public.try_uuid(v_pay.metadata->>'order_id');
    SELECT partner_id INTO v_partner FROM public.promotion_orders WHERE id = v_order;
    IF v_partner IS NOT NULL THEN
        PERFORM 1 FROM public.partners WHERE id = v_partner FOR UPDATE;
    END IF;
    SELECT * INTO v_pay FROM public.payments WHERE id = p_payment_id FOR UPDATE;
    IF v_pay.status::text = 'SUCCESS' THEN
        RETURN jsonb_build_object('result', 'ALREADY_CONFIRMED');
    END IF;
    IF v_pay.status::text IN ('REFUND_PENDING', 'REFUNDED', 'PARTIAL') THEN
        RETURN jsonb_build_object('result', 'REFUND_IN_PROGRESS', 'status', v_pay.status::text);
    END IF;
    IF v_pay.payment_target::text <> 'PROMOTION' THEN
        RETURN jsonb_build_object('result', 'NOT_PROMOTION');
    END IF;
    IF v_pay.status::text NOT IN ('PENDING', 'EXPIRED', 'CANCELLED', 'FAILED') THEN
        RETURN jsonb_build_object('result', 'NOT_CONFIRMABLE', 'status', v_pay.status::text);
    END IF;
    m := COALESCE(v_pay.metadata, '{}'::jsonb);

    PERFORM private.promotion_lock();
    PERFORM private.promotion_release_stale();
    SELECT * INTO o FROM public.promotion_orders WHERE id = v_order AND payment_id = p_payment_id FOR UPDATE;

    IF NOT FOUND THEN
        v_blocking := 'commande de mise en avant introuvable';
    ELSIF v_pay.amount <> (m->>'amount')::numeric OR v_pay.amount <> o.list_price THEN
        v_blocking := 'montant différent de celui de la demande';
    ELSIF o.status = 'EN_ATTENTE' THEN
        v_blocking := NULL;
    ELSIF o.status = 'LIBEREE' THEN
        IF o.start_day < private.promotion_today() THEN
            v_blocking := 'emplacement plus libre : la période a commencé avant la confirmation du paiement';
        ELSE
            v_days := private.promotion_days_refusal(o.event_id, o.start_day, o.end_day);
            IF v_days IS NOT NULL THEN
                v_blocking := CASE WHEN v_days->>'code' = 'EVENT_ALREADY_PROMOTED'
                                   THEN 'paiement en double : l’événement est déjà mis en avant ces jours-là'
                                   ELSE 'emplacement plus libre : jour complet à la réception du paiement' END;
            ELSE
                PERFORM private.promotion_days_take(o.id, o.event_id, o.start_day, o.end_day);
            END IF;
        END IF;
    ELSE
        v_blocking := 'paiement en double : commande déjà traitée';
    END IF;

    IF v_blocking IS NOT NULL THEN
        IF o.id IS NOT NULL THEN
            UPDATE public.promotion_orders SET status = 'REMBOURSEE', updated_at = now() WHERE id = o.id AND status IN ('EN_ATTENTE', 'LIBEREE');
            DELETE FROM public.promotion_days WHERE order_id = o.id;
        END IF;
        UPDATE public.payments
           SET status = 'REFUND_PENDING', provider_status = 'SUCCESS', provider_final = TRUE, paid_at = now(),
               confirmed_source = p_source, metadata = metadata || jsonb_build_object('refund_reason', v_blocking)
         WHERE id = p_payment_id;
        v_cashout := public.refund_request(p_payment_id, 'Mise en avant : ' || v_blocking, 'REFUND');
        INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
        VALUES (NULL, 'SYSTEM', 'PROMOTION_PAYMENT_REFUNDED', 'events', public.try_uuid(m->>'event_id'),
                jsonb_build_object('payment_id', p_payment_id, 'order_id', o.id, 'amount', v_pay.amount, 'reason', v_blocking, 'source', p_source));
        RETURN jsonb_build_object('result', 'REFUND_REQUIRED', 'reason', v_blocking, 'cashout_id', v_cashout);
    END IF;

    UPDATE public.payments
       SET status = 'SUCCESS', provider_status = 'SUCCESS', provider_final = TRUE, paid_at = now(), confirmed_source = p_source
     WHERE id = p_payment_id;
    UPDATE public.promotion_orders
       SET status = 'ACTIVE', amount_paid = v_pay.amount, activated_at = now(), updated_at = now()
     WHERE id = o.id;

    -- Compte « mise en avant » du grand livre : montant payé, une écriture par paiement (clé unique)
    SELECT id, user_id INTO pa FROM public.partners WHERE id = o.partner_id;
    PERFORM public.fin_ledger_credit(pa.user_id, 'MISE_EN_AVANT', pa.id, 'MISE_EN_AVANT', v_pay.amount, now(),
        jsonb_build_object('payment_id', p_payment_id, 'event_id', o.event_id), 'MISE_EN_AVANT-' || p_payment_id::text,
        format('Mise en avant du %s au %s', private.promotion_day_text(o.start_day), private.promotion_day_text(o.end_day)));

    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, new_value, metadata)
    VALUES (NULL, 'SYSTEM', 'PROMOTION_PAID', 'events', o.event_id,
            jsonb_build_object('order_id', o.id, 'start_day', o.start_day, 'end_day', o.end_day, 'plan', o.plan_code),
            jsonb_build_object('payment_id', p_payment_id, 'amount', v_pay.amount, 'source', p_source));
    RETURN jsonb_build_object('result', 'CONFIRMED', 'order_id', o.id, 'start_day', o.start_day, 'end_day', o.end_day);
END;
$$;
REVOKE ALL ON FUNCTION public.promotion_payment_confirm(uuid, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.promotion_payment_confirm(uuid, text) TO service_role;

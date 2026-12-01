-- ============================================================================
-- EVENT VILLAGE — LOT 13a-1, migration 3/4 : blocage à l'expiration et limites des offres, CÔTÉ BASE
-- ============================================================================
-- Décision de Fallou : à l'expiration, la partenaire ne peut plus mettre en ligne de NOUVELLE offre ni de nouveau billet
-- en vente ; les billets déjà vendus, les réservations, les commandes et les retraits restent honorés ; rien n'est
-- supprimé ; un renouvellement réactive tout aussitôt (l'état est lu à chaque écriture, rien n'est figé).
-- Toutes les écritures d'offres passent par la clé de service (routes de l'application) ou des fonctions de la base :
-- aucune n'est ouverte en REST à anon ou authenticated (garde finale de 20261110000001_lot9ter_rls.sql:161). Des
-- déclencheurs BEFORE couvrent donc chaque chemin, appels directs et fonctions :
--  1. event_status_history (seul passage des statuts d'événement, events_status_guard) : une partenaire qui envoie un
--     événement en vérification (EN_ATTENTE) ou le publie (PUBLIE) ; à la publication, nombre d'événements en ligne
--     borné par l'offre ;
--  2. ticket_categories : nouvelle catégorie d'un événement en ligne, ou catégorie remise en vente (réactivée, quantité
--     augmentée, vente en ligne rouverte) ; jamais sold_quantity ni held_quantity (paiements, remboursements) ;
--  3. halls : nouvelle salle, salle remise en ligne ;
--  4. venues : nouvel établissement, établissement remis en ligne ou commandes rouvertes ;
--  5. products : nouveau produit, produit remis en vente (INDISPONIBLE → DISPONIBLE, sorti des archives) ; nombre de
--     produits en vente borné par l'offre ; jamais pendant le flux des commandes (stock rendu : event_village.order_flow).
-- Rien ne bloque une partenaire dont l'essai n'a pas commencé (subscription_blocked), ni une action de
-- l'administration sur un événement (actor_role ADMIN, SYSTEM).
-- Message unique, sans mot technique ; l'application le reconnaît et répond 403 (lib/api/public-error.ts).
-- Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

CREATE OR REPLACE FUNCTION private.subscription_offer_guard(p_partner uuid)
RETURNS void
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    IF p_partner IS NOT NULL AND private.subscription_blocked(p_partner) THEN
        RAISE EXCEPTION USING ERRCODE = 'SB001',
            MESSAGE = 'Votre offre Event Village est arrivée à son terme : renouvelez-la depuis « Mon abonnement » pour mettre en ligne de nouvelles offres. Vos ventes en cours continuent.';
    END IF;
END;
$$;
REVOKE ALL ON FUNCTION private.subscription_offer_guard(uuid) FROM PUBLIC, anon, authenticated, service_role;

-- Limite de l'offre en cours : p_kind EVENT (événements publiés) ou PRODUCT (produits en vente) ; p_except = la ligne écrite
CREATE OR REPLACE FUNCTION private.subscription_limit_guard(p_partner uuid, p_kind text, p_except uuid)
RETURNS void
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    s       jsonb;
    v_max   integer;
    v_count integer;
BEGIN
    IF p_partner IS NULL THEN
        RETURN;
    END IF;
    s := public.subscription_state(p_partner);
    IF s IS NULL OR NOT COALESCE((s->>'limited')::boolean, false) THEN
        RETURN;
    END IF;
    IF p_kind = 'EVENT' THEN
        v_max := (s->>'max_active_events')::integer;
        IF v_max IS NULL THEN RETURN; END IF;
        SELECT count(*) INTO v_count FROM public.events e
         WHERE e.partner_id = p_partner AND e.status::text = 'PUBLIE' AND e.id IS DISTINCT FROM p_except;
        IF v_count >= v_max THEN
            RAISE EXCEPTION USING ERRCODE = 'SB002',
                MESSAGE = format('Votre offre %s permet %s événement%s en ligne à la fois. Passez à une offre supérieure depuis « Mon abonnement », ou retirez-en un.',
                                 s->'current'->>'plan_name', v_max, CASE WHEN v_max > 1 THEN 's' ELSE '' END);
        END IF;
    ELSE
        v_max := (s->>'max_active_products')::integer;
        IF v_max IS NULL THEN RETURN; END IF;
        SELECT count(*) INTO v_count FROM public.products pr
         WHERE pr.partner_id = p_partner AND pr.status::text = 'DISPONIBLE' AND pr.archived_at IS NULL AND pr.id IS DISTINCT FROM p_except;
        IF v_count >= v_max THEN
            RAISE EXCEPTION USING ERRCODE = 'SB002',
                MESSAGE = format('Votre offre %s permet %s produit%s en vente à la fois. Passez à une offre supérieure depuis « Mon abonnement », ou retirez-en un.',
                                 s->'current'->>'plan_name', v_max, CASE WHEN v_max > 1 THEN 's' ELSE '' END);
        END IF;
    END IF;
END;
$$;
REVOKE ALL ON FUNCTION private.subscription_limit_guard(uuid, text, uuid) FROM PUBLIC, anon, authenticated, service_role;

-- ── 1. Événements : envoi en vérification et publication par la partenaire ──
CREATE OR REPLACE FUNCTION private.subscription_guard_event_status()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_partner uuid;
BEGIN
    SELECT partner_id INTO v_partner FROM public.events WHERE id = NEW.event_id;
    PERFORM private.subscription_offer_guard(v_partner);
    IF NEW.new_status::text = 'PUBLIE' THEN
        PERFORM private.subscription_limit_guard(v_partner, 'EVENT', NEW.event_id);
    END IF;
    RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION private.subscription_guard_event_status() FROM PUBLIC, anon, authenticated, service_role;

DROP TRIGGER IF EXISTS trg_event_status_history_subscription ON public.event_status_history;
CREATE TRIGGER trg_event_status_history_subscription
    BEFORE INSERT ON public.event_status_history
    FOR EACH ROW
    WHEN (NEW.actor_role = 'PARTENAIRE' AND NEW.new_status::text IN ('EN_ATTENTE', 'PUBLIE'))
    EXECUTE FUNCTION private.subscription_guard_event_status();

-- ── 2. Catégories de billets : nouvelle vente sur un événement en ligne ─────
CREATE OR REPLACE FUNCTION private.subscription_guard_ticket_category()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    ev record;
BEGIN
    SELECT status::text AS status, partner_id INTO ev FROM public.events WHERE id = NEW.event_id;
    IF ev.status IS DISTINCT FROM 'PUBLIE' THEN
        RETURN NEW;
    END IF;
    IF TG_OP = 'INSERT'
       OR (NEW.is_active IS TRUE AND OLD.is_active IS NOT TRUE)
       OR (NEW.total_quantity > OLD.total_quantity)
       OR (NEW.sale_online IS TRUE AND OLD.sale_online IS NOT TRUE) THEN
        PERFORM private.subscription_offer_guard(ev.partner_id);
    END IF;
    RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION private.subscription_guard_ticket_category() FROM PUBLIC, anon, authenticated, service_role;

DROP TRIGGER IF EXISTS trg_ticket_categories_subscription ON public.ticket_categories;
CREATE TRIGGER trg_ticket_categories_subscription
    BEFORE INSERT OR UPDATE OF is_active, total_quantity, sale_online ON public.ticket_categories
    FOR EACH ROW EXECUTE FUNCTION private.subscription_guard_ticket_category();

-- ── 3. Salles ───────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION private.subscription_guard_hall()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    IF TG_OP = 'INSERT' OR (NEW.is_active IS TRUE AND OLD.is_active IS NOT TRUE) THEN
        PERFORM private.subscription_offer_guard(NEW.partner_id);
    END IF;
    RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION private.subscription_guard_hall() FROM PUBLIC, anon, authenticated, service_role;

DROP TRIGGER IF EXISTS trg_halls_subscription ON public.halls;
CREATE TRIGGER trg_halls_subscription
    BEFORE INSERT OR UPDATE OF is_active ON public.halls
    FOR EACH ROW EXECUTE FUNCTION private.subscription_guard_hall();

-- ── 4. Établissements ───────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION private.subscription_guard_venue()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    IF TG_OP = 'INSERT' OR (NEW.is_active IS TRUE AND OLD.is_active IS NOT TRUE)
       OR (NEW.orders_open IS TRUE AND OLD.orders_open IS NOT TRUE) THEN
        PERFORM private.subscription_offer_guard(NEW.partner_id);
    END IF;
    RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION private.subscription_guard_venue() FROM PUBLIC, anon, authenticated, service_role;

DROP TRIGGER IF EXISTS trg_venues_subscription ON public.venues;
CREATE TRIGGER trg_venues_subscription
    BEFORE INSERT OR UPDATE OF is_active, orders_open ON public.venues
    FOR EACH ROW EXECUTE FUNCTION private.subscription_guard_venue();

-- ── 5. Produits ─────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION private.subscription_guard_product()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    IF COALESCE(current_setting('event_village.order_flow', true), '') = 'on' THEN
        RETURN NEW;
    END IF;
    IF TG_OP = 'INSERT'
       OR (NEW.status::text = 'DISPONIBLE' AND OLD.status::text = 'INDISPONIBLE')
       OR (NEW.archived_at IS NULL AND OLD.archived_at IS NOT NULL) THEN
        PERFORM private.subscription_offer_guard(NEW.partner_id);
        IF NEW.status::text = 'DISPONIBLE' AND NEW.archived_at IS NULL THEN
            PERFORM private.subscription_limit_guard(NEW.partner_id, 'PRODUCT', NEW.id);
        END IF;
    END IF;
    RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION private.subscription_guard_product() FROM PUBLIC, anon, authenticated, service_role;

DROP TRIGGER IF EXISTS trg_products_subscription ON public.products;
CREATE TRIGGER trg_products_subscription
    BEFORE INSERT OR UPDATE OF status, archived_at ON public.products
    FOR EACH ROW EXECUTE FUNCTION private.subscription_guard_product();

-- ============================================================================
-- EVENT VILLAGE — LOT « Ajustements du cahier des charges », migration 1/5 : abonnement facultatif, limites, Founders
-- ============================================================================
-- Décisions de Fallou du 05/12 (docs/cdc-ajustements-rapport.md, points 1 à 3) :
--  1. « Abonnement obligatoire » : réglage du super-administrateur (subscription_settings.subscription_required), COUPÉ
--     par défaut. Coupé : la fin de l'essai ou d'une offre ne bloque rien (événements, billets, salles, établissements,
--     produits) et les limites des offres ne s'appliquent pas ; les rappels deviennent une invitation douce (champ
--     required des avis). Activé : le comportement du lot 13a-1 revient tel quel. Le blocage côté base lit ce réglage :
--       - private.subscription_blocked (recopie de 20270125000002_l13a1_abonnements.sql, ajout seul : réglage lu d'abord) ;
--       - public.subscription_state (recopie, même fichier) : clé required ajoutée, blocked et limited vrais seulement si
--         l'abonnement est obligatoire (deux lignes déclarées dans tests/helpers/recopies-declarees.ts) ;
--       - public.subscription_daily (recopie de 20270125000004_l13a1_rappels_admin.sql, ajout seul) : required dans les
--         données de chaque rappel (texte doux quand il est faux, lib/notifications/catalog.ts) ;
--       - public.admin_subscription_required_set (nouvelle) : mot de passe et code administrateur, motif, journal.
--  2. Limites des offres sans limite par défaut : nombre d'événements en ligne et de produits en vente vidés pour les
--     trois offres (Starter, Business, Premium), une seule fois (private.subscription_plans_unlimited, inscrite au
--     registre des écritures d'argent : subscription_plans) ; les lignes d'avantages qui annonçaient ces limites sont
--     retirées ; historique écrit (subscription_plan_changes). Les champs restent réglables par le super-administrateur.
--     Les abonnements payés gardent leurs limites figées, mais l'offre actuelle sans limite l'emporte (règle du 13a-1).
--  3. Founders : au plus 90 jours.
--       - private.subscription_trial_days (recopie, une ligne déclarée) : une fondatrice a 90 jours (au lieu de « 90 au
--         moins ») quand sa fiche n'a pas de durée propre ;
--       - public.admin_subscription_trial_set (recopie, ajout seul) : durée d'une fiche au plus 90 jours ;
--       - public.admin_subscription_grant (recopie, ajout seul ; fonction d'argent : écrit partner_subscriptions) :
--         période offerte au plus 90 jours.
--     Les essais déjà accordés au-delà restent intacts : aucune ligne n'est modifiée, aucune contrainte n'est posée sur
--     les données existantes.
-- Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

-- ── 1. Réglage « Abonnement obligatoire » (coupé par défaut) ────────────────
ALTER TABLE public.subscription_settings ADD COLUMN IF NOT EXISTS subscription_required boolean NOT NULL DEFAULT false;

-- private.subscription_blocked : recopie de 20270125000002_l13a1_abonnements.sql (dernière définition), ajout seul
CREATE OR REPLACE FUNCTION private.subscription_blocked(p_partner uuid)
RETURNS boolean
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    pa record;
BEGIN
    -- Ajustements du cahier (05/12) : abonnement facultatif tant que le super-administrateur ne l'a pas rendu obligatoire
    IF NOT COALESCE((SELECT s.subscription_required FROM public.subscription_settings s WHERE s.id), false) THEN
        RETURN false;
    END IF;
    SELECT status::text AS status, trial_started_at INTO pa FROM public.partners WHERE id = p_partner;
    IF NOT FOUND OR pa.status <> 'VALIDE' OR pa.trial_started_at IS NULL THEN
        RETURN false;
    END IF;
    RETURN private.subscription_chain_end(p_partner, now()) IS NULL;
END;
$$;
REVOKE ALL ON FUNCTION private.subscription_blocked(uuid) FROM PUBLIC, anon, authenticated, service_role;

-- public.subscription_state : recopie de 20270125000002_l13a1_abonnements.sql (dernière définition) ; lignes de blocked et de
-- limited déclarées ; le reste inchangé
CREATE OR REPLACE FUNCTION public.subscription_state(p_partner uuid)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    pa      record;
    cur     record;
    nxt     record;
    pl      record;
    v_end   timestamptz;
    v_trial boolean;
    v_state text;
    v_ev    integer;
    v_pr    integer;
    v_required boolean;
BEGIN
    SELECT id, status::text AS status, trial_started_at, trial_ends_at, is_founder INTO pa FROM public.partners WHERE id = p_partner;
    IF NOT FOUND THEN
        RETURN NULL;
    END IF;
    v_end := private.subscription_chain_end(p_partner, now());
    -- Ajustements du cahier (05/12) : blocage et limites seulement si l'abonnement est obligatoire
    v_required := COALESCE((SELECT s.subscription_required FROM public.subscription_settings s WHERE s.id), false);
    v_trial := pa.trial_started_at IS NOT NULL AND pa.trial_started_at <= now() AND pa.trial_ends_at > now();
    SELECT * INTO cur FROM public.partner_subscriptions s
     WHERE s.partner_id = p_partner AND s.starts_at <= now() AND COALESCE(s.replaced_at, s.ends_at) > now()
     ORDER BY s.starts_at DESC LIMIT 1;
    SELECT * INTO nxt FROM public.partner_subscriptions s
     WHERE s.partner_id = p_partner AND s.starts_at > now() AND s.replaced_at IS NULL
     ORDER BY s.starts_at LIMIT 1;
    v_state := CASE
        WHEN cur.id IS NOT NULL THEN 'ABONNE'
        WHEN v_trial THEN 'ESSAI'
        WHEN pa.trial_started_at IS NULL AND v_end IS NULL THEN 'SANS_ESSAI'
        ELSE 'EXPIRE' END;
    -- Limites : aucune pendant l'essai ; sinon la plus généreuse de l'offre figée et de l'offre actuelle (vide = illimité)
    IF cur.id IS NOT NULL THEN
        SELECT true AS found, max_active_events, max_active_products INTO pl FROM public.subscription_plans WHERE id = cur.plan_id;
        v_ev := CASE WHEN cur.max_active_events IS NULL THEN NULL
                     WHEN pl.found AND pl.max_active_events IS NULL THEN NULL
                     ELSE GREATEST(cur.max_active_events, COALESCE(pl.max_active_events, 0)) END;
        v_pr := CASE WHEN cur.max_active_products IS NULL THEN NULL
                     WHEN pl.found AND pl.max_active_products IS NULL THEN NULL
                     ELSE GREATEST(cur.max_active_products, COALESCE(pl.max_active_products, 0)) END;
    END IF;
    RETURN jsonb_build_object(
        'partner_id', pa.id,
        'state', v_state,
        'partner_status', pa.status,
        'is_founder', pa.is_founder,
        'trial_started_at', pa.trial_started_at,
        'trial_ends_at', pa.trial_ends_at,
        'trial_active', v_trial,
        'covered_until', v_end,
        'required', v_required,
        'blocked', v_required AND pa.status = 'VALIDE' AND pa.trial_started_at IS NOT NULL AND v_end IS NULL,
        'current', CASE WHEN cur.id IS NULL THEN NULL ELSE jsonb_build_object(
            'id', cur.id, 'plan_id', cur.plan_id, 'plan_code', cur.plan_code, 'plan_name', cur.plan_name, 'period', cur.period,
            'period_days', cur.period_days, 'kind', cur.kind, 'list_price', cur.list_price, 'amount_paid', cur.amount_paid,
            'starts_at', cur.starts_at, 'ends_at', cur.ends_at) END,
        'next', CASE WHEN nxt.id IS NULL THEN NULL ELSE jsonb_build_object(
            'id', nxt.id, 'plan_id', nxt.plan_id, 'plan_code', nxt.plan_code, 'plan_name', nxt.plan_name, 'period', nxt.period,
            'kind', nxt.kind, 'starts_at', nxt.starts_at, 'ends_at', nxt.ends_at) END,
        'max_active_events', v_ev,
        'max_active_products', v_pr,
        'limited', v_required AND cur.id IS NOT NULL AND NOT v_trial);
END;
$$;
REVOKE ALL ON FUNCTION public.subscription_state(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.subscription_state(uuid) TO service_role;

-- public.subscription_daily : recopie de 20270125000004_l13a1_rappels_admin.sql (dernière définition), ajout seul
CREATE OR REPLACE FUNCTION public.subscription_daily(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_now     timestamptz := COALESCE(NULLIF(p->>'now', '')::timestamptz, now());
    v_only    uuid[] := ARRAY(SELECT public.try_uuid(x) FROM jsonb_array_elements_text(COALESCE(p->'only_partner_ids', '[]'::jsonb)) AS x);
    r         record;
    v_end     timestamptz;
    v_last    timestamptz;
    v_kind    text;
    v_step    text;
    v_type    text;
    v_plan    text;
    v_rows    integer;
    v_created integer := 0;
    v_synced  integer := 0;
    -- Ajustements du cahier (05/12) : rappel doux (aucune menace de blocage) quand l'abonnement n'est pas obligatoire
    v_required boolean := COALESCE((SELECT s.subscription_required FROM public.subscription_settings s WHERE s.id), false);
BEGIN
    IF v_now < now() - interval '1 minute' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_NOW', 'message', 'Heure simulée dans le passé.');
    END IF;

    -- Plan affiché sur la fiche : celui de la période en cours (période payée d'avance qui commence)
    PERFORM set_config('event_village.subscription_flow', 'on', true);
    UPDATE public.partners pa SET subscription_plan_id = s.plan_id, updated_at = now()
      FROM public.partner_subscriptions s
     WHERE s.partner_id = pa.id AND s.starts_at <= v_now AND COALESCE(s.replaced_at, s.ends_at) > v_now AND s.plan_id IS NOT NULL
       AND pa.subscription_plan_id IS DISTINCT FROM s.plan_id
       AND (cardinality(v_only) = 0 OR pa.id = ANY (v_only));
    GET DIAGNOSTICS v_synced = ROW_COUNT;

    IF extract(hour FROM v_now AT TIME ZONE 'Africa/Dakar') < 9 THEN
        RETURN jsonb_build_object('ok', true, 'created', 0, 'synced', v_synced);
    END IF;

    FOR r IN
        SELECT pa.id, pa.user_id, pa.trial_started_at, pa.trial_ends_at
          FROM public.partners pa
         WHERE pa.status::text = 'VALIDE'
           AND (cardinality(v_only) = 0 OR pa.id = ANY (v_only))
           AND (pa.trial_ends_at BETWEEN v_now - interval '3 days' AND v_now + interval '8 days'
                OR EXISTS (SELECT 1 FROM public.partner_subscriptions s
                            WHERE s.partner_id = pa.id
                              AND COALESCE(s.replaced_at, s.ends_at) BETWEEN v_now - interval '3 days' AND v_now + interval '8 days'))
         ORDER BY pa.id
    LOOP
        v_end := private.subscription_chain_end(r.id, v_now);
        IF v_end IS NOT NULL THEN
            v_last := v_end;
            IF v_end - v_now > interval '7 days' THEN
                CONTINUE;
            END IF;
            v_step := CASE WHEN v_end - v_now <= interval '3 days' THEN 'J3' ELSE 'J7' END;
        ELSE
            SELECT GREATEST(r.trial_ends_at, max(COALESCE(s.replaced_at, s.ends_at))) INTO v_last
              FROM public.partner_subscriptions s WHERE s.partner_id = r.id AND COALESCE(s.replaced_at, s.ends_at) <= v_now;
            v_last := COALESCE(v_last, r.trial_ends_at);
            IF v_last IS NULL OR v_last < v_now - interval '3 days' OR v_last > v_now THEN
                CONTINUE;
            END IF;
            v_step := 'FIN';
        END IF;
        -- Essai ou offre : la dernière période de la couverture
        SELECT s.plan_name INTO v_plan FROM public.partner_subscriptions s
         WHERE s.partner_id = r.id AND COALESCE(s.replaced_at, s.ends_at) = v_last
         ORDER BY s.starts_at DESC LIMIT 1;
        v_kind := CASE WHEN v_plan IS NULL THEN 'ESSAI' ELSE 'OFFRE' END;
        -- Essai refusé (compte ou numéro qui en a déjà eu un : zéro jour) : aucun avis d'essai
        IF v_kind = 'ESSAI' AND r.trial_ends_at <= r.trial_started_at THEN
            CONTINUE;
        END IF;
        v_type := CASE v_kind || ':' || CASE WHEN v_step = 'FIN' THEN 'FIN' ELSE 'AVANT' END
            WHEN 'ESSAI:AVANT' THEN 'SUBSCRIPTION_TRIAL_ENDING' WHEN 'ESSAI:FIN' THEN 'SUBSCRIPTION_TRIAL_ENDED'
            WHEN 'OFFRE:AVANT' THEN 'SUBSCRIPTION_EXPIRING' ELSE 'SUBSCRIPTION_EXPIRED' END;

        INSERT INTO public.subscription_reminders (partner_id, ends_at, step, kind) VALUES (r.id, v_last, v_step, v_kind)
        ON CONFLICT DO NOTHING;
        GET DIAGNOSTICS v_rows = ROW_COUNT;
        -- Un J-3 passé rend le J-7 sans objet (couverture de moins de 3 jours) : jamais envoyé après
        IF v_step = 'J3' THEN
            INSERT INTO public.subscription_reminders (partner_id, ends_at, step, kind) VALUES (r.id, v_last, 'J7', v_kind)
            ON CONFLICT DO NOTHING;
        END IF;
        IF v_rows = 1 THEN
            v_created := v_created + public.notif_enqueue(jsonb_build_object(
                'type', v_type,
                'key', v_type || ':' || r.id::text || ':' || floor(extract(epoch FROM v_last))::bigint::text || ':' || v_step,
                'user_id', r.user_id, 'now', v_now,
                'data', jsonb_build_object('ends_at', v_last, 'days', GREATEST(0, ceil(extract(epoch FROM (v_last - v_now)) / 86400)::integer))
                        || jsonb_build_object('required', v_required)
                        || CASE WHEN v_plan IS NULL THEN '{}'::jsonb ELSE jsonb_build_object('plan', v_plan) END));
        END IF;
    END LOOP;
    RETURN jsonb_build_object('ok', true, 'created', v_created, 'synced', v_synced);
END;
$$;
REVOKE ALL ON FUNCTION public.subscription_daily(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.subscription_daily(jsonb) TO service_role;

-- public.admin_subscription_required_set (nouvelle) : interrupteur « Abonnement obligatoire » du super-administrateur
CREATE OR REPLACE FUNCTION public.admin_subscription_required_set(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_refusal jsonb := private.subscription_admin_refusal(p, true);
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_reason  text := private.subscription_reason(p->'reason');
    v_old     boolean;
    v_new     boolean;
BEGIN
    IF v_refusal IS NOT NULL THEN RETURN v_refusal; END IF;
    IF v_reason IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez le motif du changement (3 à 500 caractères).');
    END IF;
    IF jsonb_typeof(p->'required') IS DISTINCT FROM 'boolean' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT', 'message', 'Choisissez « obligatoire » ou « facultatif ».');
    END IF;
    v_new := (p->>'required')::boolean;
    SELECT subscription_required INTO v_old FROM public.subscription_settings WHERE id FOR UPDATE;
    UPDATE public.subscription_settings SET subscription_required = v_new, updated_at = now(), updated_by = v_actor WHERE id;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, new_value, metadata)
    VALUES (v_actor, 'SUPERADMIN', 'SUBSCRIPTION_REQUIRED_SET', 'subscription_settings', NULL,
            jsonb_build_object('subscription_required', v_old), jsonb_build_object('subscription_required', v_new),
            jsonb_build_object('reason', v_reason, 'session_id', p->>'session_id'));
    RETURN jsonb_build_object('ok', true, 'subscription_required', v_new);
END;
$$;
REVOKE ALL ON FUNCTION public.admin_subscription_required_set(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_subscription_required_set(jsonb) TO service_role;

-- ── 2. Offres sans limite par défaut (une seule fois, historique écrit) ─────
CREATE OR REPLACE FUNCTION private.subscription_plans_unlimited()
RETURNS integer
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    r          record;
    v_benefits jsonb;
    v_count    integer := 0;
BEGIN
    FOR r IN
        SELECT id, code, max_active_events, max_active_products, benefits
          FROM public.subscription_plans
         WHERE code IN ('STARTER', 'BUSINESS', 'PREMIUM') AND (max_active_events IS NOT NULL OR max_active_products IS NOT NULL)
         ORDER BY code
           FOR UPDATE
    LOOP
        -- Lignes d'avantages qui annonçaient une limite (texte d'origine du 13a-1) retirées ; les autres gardées dans l'ordre
        v_benefits := COALESCE((SELECT jsonb_agg(x.b ORDER BY x.i)
                                  FROM jsonb_array_elements(COALESCE(r.benefits, '[]'::jsonb)) WITH ORDINALITY AS x(b, i)
                                 WHERE NOT (x.b #>> '{}' = ANY (ARRAY['Jusqu’à 3 événements ou offres en ligne', 'Jusqu’à 30 produits au catalogue',
                                                                      'Jusqu’à 10 événements ou offres en ligne', 'Jusqu’à 150 produits au catalogue']))),
                               '[]'::jsonb);
        UPDATE public.subscription_plans
           SET max_active_events = NULL, max_active_products = NULL, benefits = v_benefits, updated_at = now()
         WHERE id = r.id;
        INSERT INTO public.subscription_plan_changes (plan_id, plan_code, actor_id, before_value, after_value, reason)
        VALUES (r.id, r.code, NULL,
                jsonb_build_object('max_active_events', r.max_active_events, 'max_active_products', r.max_active_products, 'benefits', r.benefits),
                jsonb_build_object('max_active_events', NULL, 'max_active_products', NULL, 'benefits', v_benefits),
                'Décision du 05/12 : événements en ligne et produits en vente sans limite par défaut.');
        v_count := v_count + 1;
    END LOOP;
    RETURN v_count;
END;
$$;
REVOKE ALL ON FUNCTION private.subscription_plans_unlimited() FROM PUBLIC, anon, authenticated, service_role;
SELECT private.subscription_plans_unlimited();

-- ── 3. Founders : au plus 90 jours ──────────────────────────────────────────

-- private.subscription_trial_days : recopie de 20270125000002_l13a1_abonnements.sql ; fondatrice : 90 jours (ligne déclarée)
CREATE OR REPLACE FUNCTION private.subscription_trial_days(p_partner uuid)
RETURNS integer
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT COALESCE(pa.trial_days,
                    CASE WHEN pa.is_founder THEN 90
                         ELSE COALESCE((SELECT s.trial_days FROM public.subscription_settings s WHERE s.id), 60) END)
      FROM public.partners pa WHERE pa.id = p_partner;
$$;
REVOKE ALL ON FUNCTION private.subscription_trial_days(uuid) FROM PUBLIC, anon, authenticated, service_role;

-- public.admin_subscription_trial_set : recopie de 20270125000004_l13a1_rappels_admin.sql (dernière définition), ajout seul
CREATE OR REPLACE FUNCTION public.admin_subscription_trial_set(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_refusal jsonb := private.subscription_admin_refusal(p, true);
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_partner uuid := public.try_uuid(p->>'partner_id');
    v_reason  text := private.subscription_reason(p->'reason');
    v_days    integer;
    pa        record;
    v_old     integer;
BEGIN
    IF v_refusal IS NOT NULL THEN RETURN v_refusal; END IF;
    IF v_reason IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez le motif du changement (3 à 500 caractères).');
    END IF;
    IF jsonb_typeof(p->'days') = 'number' THEN
        v_days := (p->>'days')::numeric::integer;
        IF (p->>'days')::numeric <> v_days OR v_days NOT BETWEEN 0 AND 365 THEN
            RETURN jsonb_build_object('ok', false, 'code', 'INVALID_DAYS', 'message', 'La durée de l’essai est un nombre de jours, de 0 à 365.');
        END IF;
    ELSIF v_partner IS NULL OR jsonb_typeof(p->'days') IS DISTINCT FROM 'null' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_DAYS', 'message', 'La durée de l’essai est un nombre de jours, de 0 à 365.');
    END IF;

    -- Ajustements du cahier (05/12) : l'essai d'une fiche compte au plus 90 jours (offre Founders) ; un essai déjà accordé
    -- au-delà reste tel quel tant qu'on ne lui donne pas une nouvelle durée
    IF v_partner IS NOT NULL AND v_days IS NOT NULL AND v_days > 90 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'TRIAL_TOO_LONG', 'message', 'L’essai d’une fiche compte au plus 90 jours (offre Founders). Choisissez 90 jours ou moins.');
    END IF;

    IF v_partner IS NULL THEN
        SELECT trial_days INTO v_old FROM public.subscription_settings WHERE id;
        UPDATE public.subscription_settings SET trial_days = v_days, updated_at = now(), updated_by = v_actor WHERE id;
        INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, new_value, metadata)
        VALUES (v_actor, 'SUPERADMIN', 'SUBSCRIPTION_TRIAL_DEFAULT_SET', 'subscription_settings', NULL,
                jsonb_build_object('trial_days', v_old), jsonb_build_object('trial_days', v_days), jsonb_build_object('reason', v_reason));
        RETURN jsonb_build_object('ok', true, 'trial_days', v_days);
    END IF;

    SELECT * INTO pa FROM public.partners WHERE id = v_partner FOR UPDATE;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PARTNER_NOT_FOUND', 'message', 'Fiche partenaire introuvable.');
    END IF;
    UPDATE public.partners SET trial_days = v_days, updated_at = now() WHERE id = v_partner;
    -- Essai commencé : sa fin suit la nouvelle durée (durée propre, ou règle générale si elle est vidée)
    IF pa.trial_started_at IS NOT NULL THEN
        UPDATE public.partners SET trial_ends_at = trial_started_at + make_interval(days => private.subscription_trial_days(v_partner))
         WHERE id = v_partner;
    END IF;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, new_value, metadata)
    VALUES (v_actor, 'SUPERADMIN', 'SUBSCRIPTION_TRIAL_PARTNER_SET', 'partners', v_partner,
            jsonb_build_object('trial_days', pa.trial_days, 'trial_ends_at', pa.trial_ends_at),
            jsonb_build_object('trial_days', v_days, 'trial_ends_at', (SELECT trial_ends_at FROM public.partners WHERE id = v_partner)),
            jsonb_build_object('reason', v_reason));
    RETURN jsonb_build_object('ok', true, 'partner_id', v_partner, 'trial_days', v_days,
                              'trial_ends_at', (SELECT trial_ends_at FROM public.partners WHERE id = v_partner));
END;
$$;
REVOKE ALL ON FUNCTION public.admin_subscription_trial_set(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_subscription_trial_set(jsonb) TO service_role;

-- public.admin_subscription_grant : recopie de 20270125000004_l13a1_rappels_admin.sql (dernière définition), ajout seul
CREATE OR REPLACE FUNCTION public.admin_subscription_grant(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_refusal jsonb := private.subscription_admin_refusal(p, true);
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_partner uuid := public.try_uuid(p->>'partner_id');
    v_plan    uuid := public.try_uuid(p->>'plan_id');
    v_reason  text := private.subscription_reason(p->'reason');
    v_founder boolean := COALESCE((p->>'founder')::boolean, false);
    v_days    integer;
    pa        record;
    pl        record;
    v_start   timestamptz;
    v_sub     uuid;
BEGIN
    IF v_refusal IS NOT NULL THEN RETURN v_refusal; END IF;
    IF v_reason IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'REASON_REQUIRED', 'message', 'Indiquez le motif de la période offerte (3 à 500 caractères).');
    END IF;
    IF jsonb_typeof(p->'days') <> 'number' OR (p->>'days')::numeric <> trunc((p->>'days')::numeric)
       OR (p->>'days')::numeric NOT BETWEEN 1 AND 730 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_DAYS', 'message', 'La période offerte compte de 1 à 730 jours.');
    END IF;
    v_days := (p->>'days')::integer;
    -- Ajustements du cahier (05/12) : une période offerte compte au plus 90 jours (offre Founders)
    IF v_days > 90 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'GRANT_TOO_LONG', 'message', 'Une période offerte compte au plus 90 jours (offre Founders). Choisissez 90 jours ou moins.');
    END IF;
    SELECT * INTO pa FROM public.partners WHERE id = v_partner FOR UPDATE;
    IF NOT FOUND OR pa.status::text <> 'VALIDE' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PARTNER_NOT_VALIDATED', 'message', 'Une période offerte s’accorde à une fiche validée.');
    END IF;
    SELECT * INTO pl FROM public.subscription_plans WHERE id = v_plan;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', false, 'code', 'PLAN_NOT_FOUND', 'message', 'Offre introuvable : rechargez la page.');
    END IF;
    IF EXISTS (SELECT 1 FROM public.partner_subscriptions s WHERE s.partner_id = v_partner AND s.starts_at > now() AND s.replaced_at IS NULL) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'ALREADY_RENEWED', 'message', 'Cette fiche a déjà une période à venir : accordez la période offerte après celle-ci.');
    END IF;
    v_start := COALESCE(private.subscription_chain_end(v_partner, now()), now());
    PERFORM set_config('event_village.subscription_flow', 'on', true);
    INSERT INTO public.partner_subscriptions (partner_id, plan_id, plan_code, plan_name, period, period_days, kind, list_price, amount_paid,
                                              max_active_events, max_active_products, starts_at, ends_at, granted_by, reason)
    VALUES (v_partner, pl.id, pl.code, pl.name, 'OFFERT', v_days, 'OFFERT', pl.price, 0, pl.max_active_events, pl.max_active_products,
            v_start, v_start + make_interval(days => v_days), v_actor, v_reason)
    RETURNING id INTO v_sub;
    UPDATE public.partners
       SET is_founder = is_founder OR v_founder,
           subscription_plan_id = CASE WHEN v_start <= now() THEN pl.id ELSE subscription_plan_id END,
           updated_at = now()
     WHERE id = v_partner;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, new_value, metadata)
    VALUES (v_actor, 'SUPERADMIN', 'SUBSCRIPTION_GRANTED', 'partners', v_partner,
            jsonb_build_object('subscription_id', v_sub, 'plan', pl.code, 'days', v_days, 'starts_at', v_start, 'founder', v_founder),
            jsonb_build_object('reason', v_reason));
    PERFORM public.notif_enqueue(jsonb_build_object(
        'type', 'SUBSCRIPTION_ACTIVATED', 'key', 'SUBSCRIPTION_ACTIVATED:' || v_sub::text, 'user_id', pa.user_id,
        'data', jsonb_build_object('partner_id', v_partner, 'plan_id', pl.id, 'plan', pl.name, 'days', v_days)));
    RETURN jsonb_build_object('ok', true, 'subscription_id', v_sub, 'starts_at', v_start, 'ends_at', v_start + make_interval(days => v_days));
END;
$$;
REVOKE ALL ON FUNCTION public.admin_subscription_grant(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_subscription_grant(jsonb) TO service_role;

-- ============================================================================
-- EVENT VILLAGE — LOT 13f-1 (2/3) : CAMPAGNES DE MESSAGES — FONCTIONS
-- ============================================================================
-- Toutes au rôle de service seul (les routes vérifient la session ; la base revérifie le compte, ses droits et, pour
-- les actions sensibles d'administration, le mot de passe et le code administrateur : admin_identity_check). Fonctions
-- nouvelles ; aucune recopie ici (recopies : migration 3/3).
--  - aides privées : droits, plage d'envoi, mois de Dakar, ciblage (private.campaign_targets, campaign_channel_ok,
--    campaign_audience), contrôle des entrées, codes de désabonnement signés ;
--  - public.campaign_preview : nombre exact de destinataires par canal, SMS et coût estimé, budget ou quota, plage, limite
--    hebdomadaire d'un organisateur ;
--  - public.campaign_save : brouillon (créer, modifier) ; la modération du texte est faite par la route avant l'appel ;
--  - public.campaign_confirm : envoi maintenant ou programmé ; plage d'envoi, budget mensuel des SMS (Event Village) ou
--    quota (organisateur), une campagne par semaine (organisateur) ; destinataires figés (campaign_recipients) ;
--  - public.campaign_control : pause, reprise, annulation ; suspension d'une campagne d'organisateur (super-administrateur) ;
--  - public.campaign_tick : appelée par l'envoyeur (chaque minute) : programmées qui démarrent, rapprochement avec la boîte
--    d'envoi, mise en file d'un paquet (rythme réglé), campagnes terminées ;
--  - private.campaign_claim_check : revérification au moment d'envoyer (appelée par notification_outbox_claim) ;
--  - public.campaign_stop : désabonnement en un clic et retour en arrière, sans connexion ;
--  - public.campaign_list, public.campaign_settings_get, public.campaign_settings_set, public.campaign_sender_set,
--    public.campaign_partner_quota_set : écrans et réglages, journal de chaque action.
-- Aucune écriture d'argent. Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

-- ── Aides : droits ──────────────────────────────────────────────────────────
-- Compte qui gère les campagnes d'Event Village : actif, super-administrateur, ou administrateur avec communications.manage
CREATE OR REPLACE FUNCTION private.campaign_is_manager(p_user uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SET search_path = public
AS $$
    SELECT p_user IS NOT NULL
       AND EXISTS (SELECT 1 FROM public.users u WHERE u.id = p_user AND u.status::text = 'ACTIF')
       AND (EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = p_user AND r.role::text = 'SUPERADMIN')
            OR (EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = p_user AND r.role::text = 'ADMIN')
                AND EXISTS (SELECT 1 FROM public.admin_permissions ap WHERE ap.user_id = p_user AND ap.permission = 'communications.manage')));
$$;
REVOKE ALL ON FUNCTION private.campaign_is_manager(uuid) FROM PUBLIC, anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION private.campaign_is_superadmin(p_user uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SET search_path = public
AS $$
    SELECT p_user IS NOT NULL
       AND EXISTS (SELECT 1 FROM public.users u WHERE u.id = p_user AND u.status::text = 'ACTIF')
       AND EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = p_user AND r.role::text = 'SUPERADMIN');
$$;
REVOKE ALL ON FUNCTION private.campaign_is_superadmin(uuid) FROM PUBLIC, anon, authenticated, service_role;

-- Fiche de l'organisateur dont le compte est le gérant : compte actif, fiche validée ; NULL sinon
CREATE OR REPLACE FUNCTION private.campaign_partner_of(p_user uuid)
RETURNS uuid
LANGUAGE sql
STABLE
SET search_path = public
AS $$
    SELECT pa.id
      FROM public.partners pa
      JOIN public.users u ON u.id = pa.user_id
     WHERE pa.user_id = p_user AND pa.status::text = 'VALIDE' AND u.status::text = 'ACTIF'
     ORDER BY pa.created_at
     LIMIT 1;
$$;
REVOKE ALL ON FUNCTION private.campaign_partner_of(uuid) FROM PUBLIC, anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION private.campaign_partner_name(p_partner uuid)
RETURNS text
LANGUAGE sql
STABLE
SET search_path = public
AS $$
    SELECT COALESCE(NULLIF(btrim(pa.commercial_name), ''), pa.company_name) FROM public.partners pa WHERE pa.id = p_partner;
$$;
REVOKE ALL ON FUNCTION private.campaign_partner_name(uuid) FROM PUBLIC, anon, authenticated, service_role;

-- Nom réservé (décision de Fallou du 08/12) : un organisateur ne signe jamais ses messages d'un nom qui contient « Event
-- Village », sous aucune variante (casse, accents, espaces, tirets, points ou tout autre séparateur retirés avant comparaison)
CREATE OR REPLACE FUNCTION private.campaign_sender_reserved(p_name text)
RETURNS boolean
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
    SELECT regexp_replace(
               lower(translate(COALESCE(p_name, ''), 'ÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÑÒÓÔÕÖØÙÚÛÜÝŸŒàáâãäåæçèéêëìíîïñòóôõöøùúûüýÿœ', 'AAAAAAACEEEEIIIINOOOOOOUUUUYYOaaaaaaaceeeeiiiinoooooouuuuyyo')),
               '[^a-z0-9]', '', 'g') LIKE '%eventvillage%';
$$;
REVOKE ALL ON FUNCTION private.campaign_sender_reserved(text) FROM PUBLIC, anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION private.campaign_refusal(p_code text, p_message text)
RETURNS jsonb
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
    SELECT jsonb_build_object('ok', false, 'code', p_code, 'message', p_message);
$$;
REVOKE ALL ON FUNCTION private.campaign_refusal(text, text) FROM PUBLIC, anon, authenticated, service_role;

-- Mot de passe et code administrateur récents (finition 3d), revérifiés avec la session et l'appareil de la route
CREATE OR REPLACE FUNCTION private.campaign_identity_refusal(p jsonb, p_actor uuid)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SET search_path = public
AS $$
DECLARE
    v_identity text;
BEGIN
    v_identity := public.admin_identity_check(jsonb_build_object('user_id', p_actor, 'session_id', p->>'session_id', 'device_key', p->>'device_key'));
    IF v_identity IS NULL THEN
        RETURN NULL;
    END IF;
    RETURN private.campaign_refusal(v_identity,
        CASE v_identity WHEN 'PASSWORD_CONFIRMATION_REQUIRED' THEN 'Par sécurité, saisissez votre mot de passe pour continuer.'
                        ELSE 'Par sécurité, saisissez le code administrateur reçu par SMS pour continuer.' END);
END;
$$;
REVOKE ALL ON FUNCTION private.campaign_identity_refusal(jsonb, uuid) FROM PUBLIC, anon, authenticated, service_role;

-- Motif : 3 à 500 caractères, sans caractère de contrôle ; NULL si invalide
CREATE OR REPLACE FUNCTION private.campaign_reason(p_value jsonb)
RETURNS text
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
    SELECT CASE WHEN jsonb_typeof(p_value) = 'string'
                 AND char_length(btrim(p_value #>> '{}')) BETWEEN 3 AND 500
                 AND (p_value #>> '{}') !~ '[[:cntrl:]]'
                THEN btrim(p_value #>> '{}') END;
$$;
REVOKE ALL ON FUNCTION private.campaign_reason(jsonb) FROM PUBLIC, anon, authenticated, service_role;

-- Horloge : `now` simulé (tests) jamais dans le passé ; NULL si refusé
CREATE OR REPLACE FUNCTION private.campaign_now(p jsonb)
RETURNS timestamptz
LANGUAGE sql
STABLE
SET search_path = public
AS $$
    SELECT CASE WHEN v < now() - interval '1 minute' THEN NULL ELSE v END
      FROM (SELECT COALESCE(NULLIF(p->>'now', '')::timestamptz, now()) AS v) z;
$$;
REVOKE ALL ON FUNCTION private.campaign_now(jsonb) FROM PUBLIC, anon, authenticated, service_role;

-- ── Aides : plage d'envoi et mois ───────────────────────────────────────────
-- Heure de Dakar dans [window_start, window_end)
CREATE OR REPLACE FUNCTION private.campaign_in_window(p_at timestamptz)
RETURNS boolean
LANGUAGE sql
STABLE
SET search_path = public
AS $$
    SELECT extract(hour FROM p_at AT TIME ZONE 'Africa/Dakar')::integer >= s.window_start
       AND extract(hour FROM p_at AT TIME ZONE 'Africa/Dakar')::integer < s.window_end
      FROM public.campaign_settings s WHERE s.id;
$$;
REVOKE ALL ON FUNCTION private.campaign_in_window(timestamptz) FROM PUBLIC, anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION private.campaign_window_message()
RETURNS text
LANGUAGE sql
STABLE
SET search_path = public
AS $$
    SELECT format('Les campagnes partent entre %s h et %s h, heure de Dakar. Choisissez une heure dans cette plage.', s.window_start, s.window_end)
      FROM public.campaign_settings s WHERE s.id;
$$;
REVOKE ALL ON FUNCTION private.campaign_window_message() FROM PUBLIC, anon, authenticated, service_role;

-- SMS de campagne du mois de Dakar de p_now (confirmées ce mois-ci), hors SMS qui ne partiront pas (retenus, annulés, refusés)
CREATE OR REPLACE FUNCTION private.campaign_sms_month(p_kind text, p_partner uuid, p_now timestamptz)
RETURNS TABLE (sms integer, cost numeric)
LANGUAGE sql
STABLE
SET search_path = public
AS $$
    SELECT count(*)::integer, COALESCE(sum(r.sms_cost), 0)::numeric
      FROM public.campaign_recipients r
      JOIN public.campaigns c ON c.id = r.campaign_id
     WHERE r.channel = 'SMS' AND r.status NOT IN ('SKIPPED', 'CANCELLED', 'FAILED')
       AND c.kind = p_kind AND c.partner_id IS NOT DISTINCT FROM p_partner
       AND c.confirmed_at >= (date_trunc('month', p_now AT TIME ZONE 'Africa/Dakar') AT TIME ZONE 'Africa/Dakar')
       AND c.confirmed_at < ((date_trunc('month', p_now AT TIME ZONE 'Africa/Dakar') + interval '1 month') AT TIME ZONE 'Africa/Dakar');
$$;
REVOKE ALL ON FUNCTION private.campaign_sms_month(text, uuid, timestamptz) FROM PUBLIC, anon, authenticated, service_role;

-- Campagnes d'un organisateur comptées dans la limite hebdomadaire : confirmées dans les 7 derniers jours, sauf une campagne
-- annulée avant qu'aucun message ne parte
CREATE OR REPLACE FUNCTION private.campaign_partner_week(p_partner uuid, p_now timestamptz)
RETURNS TABLE (used integer, oldest timestamptz)
LANGUAGE sql
STABLE
SET search_path = public
AS $$
    SELECT count(*)::integer, min(c.confirmed_at)
      FROM public.campaigns c
     WHERE c.kind = 'PARTNER' AND c.partner_id = p_partner
       AND c.confirmed_at > p_now - interval '7 days' AND c.confirmed_at <= p_now
       AND NOT (c.status = 'CANCELLED'
                AND NOT EXISTS (SELECT 1 FROM public.campaign_recipients r WHERE r.campaign_id = c.id AND r.status = 'SENT'));
$$;
REVOKE ALL ON FUNCTION private.campaign_partner_week(uuid, timestamptz) FROM PUBLIC, anon, authenticated, service_role;

-- ── Aides : entrées ─────────────────────────────────────────────────────────
-- Canaux : liste non vide de canaux connus, sans doublon ; NULL si invalide
CREATE OR REPLACE FUNCTION private.campaign_channels(p_value jsonb)
RETURNS text[]
LANGUAGE plpgsql
IMMUTABLE
SET search_path = public
AS $$
DECLARE
    v text[];
BEGIN
    IF jsonb_typeof(p_value) IS DISTINCT FROM 'array' THEN
        RETURN NULL;
    END IF;
    IF EXISTS (SELECT 1 FROM jsonb_array_elements(p_value) x WHERE jsonb_typeof(x) <> 'string') THEN
        RETURN NULL;
    END IF;
    v := ARRAY(SELECT DISTINCT x FROM jsonb_array_elements_text(p_value) AS x ORDER BY x);
    IF cardinality(v) = 0 OR NOT (v <@ ARRAY['IN_APP', 'PUSH', 'EMAIL', 'SMS']) THEN
        RETURN NULL;
    END IF;
    RETURN v;
END;
$$;
REVOKE ALL ON FUNCTION private.campaign_channels(jsonb) FROM PUBLIC, anon, authenticated, service_role;

-- Destinataires d'une campagne d'Event Village : public (CLIENTS, PARTNERS, BOTH, AMBASSADORS) et filtres combinables
-- (villes, activités et état de l'abonnement des partenaires, statut Ambassadeur) ; NULL si invalide
CREATE OR REPLACE FUNCTION private.campaign_audience_clean(p_value jsonb)
RETURNS jsonb
LANGUAGE plpgsql
IMMUTABLE
SET search_path = public
AS $$
DECLARE
    v_type   text := COALESCE(p_value->>'type', '');
    v_cities jsonb := COALESCE(p_value->'cities', '[]'::jsonb);
    v_acts   jsonb := COALESCE(p_value->'activities', '[]'::jsonb);
    v_subs   jsonb := COALESCE(p_value->'subscriptions', '[]'::jsonb);
    v_amb    text := NULLIF(p_value->>'ambassador', '');
BEGIN
    IF jsonb_typeof(p_value) IS DISTINCT FROM 'object' OR v_type NOT IN ('CLIENTS', 'PARTNERS', 'BOTH', 'AMBASSADORS') THEN
        RETURN NULL;
    END IF;
    IF jsonb_typeof(v_cities) <> 'array' OR jsonb_array_length(v_cities) > 30
       OR EXISTS (SELECT 1 FROM jsonb_array_elements(v_cities) x
                   WHERE jsonb_typeof(x) <> 'string' OR char_length(btrim(x #>> '{}')) NOT BETWEEN 1 AND 60 OR (x #>> '{}') ~ '[[:cntrl:]]') THEN
        RETURN NULL;
    END IF;
    IF jsonb_typeof(v_acts) <> 'array'
       OR EXISTS (SELECT 1 FROM jsonb_array_elements(v_acts) x
                   WHERE jsonb_typeof(x) <> 'string'
                      OR (x #>> '{}') NOT IN ('RESTAURANT', 'TRAITEUR', 'SALLE', 'ORGANISATEUR', 'PRESTATAIRE', 'PATISSERIE',
                                              'ETABLISSEMENT_ALIMENTAIRE', 'AUTRE')) THEN
        RETURN NULL;
    END IF;
    IF jsonb_typeof(v_subs) <> 'array'
       OR EXISTS (SELECT 1 FROM jsonb_array_elements(v_subs) x
                   WHERE jsonb_typeof(x) <> 'string' OR (x #>> '{}') NOT IN ('ESSAI', 'ABONNE', 'EXPIRE', 'SANS_ESSAI')) THEN
        RETURN NULL;
    END IF;
    IF v_amb IS NOT NULL AND v_amb NOT IN ('ONLY', 'EXCLUDE') THEN
        RETURN NULL;
    END IF;
    RETURN jsonb_strip_nulls(jsonb_build_object(
        'type', v_type,
        'cities', (SELECT COALESCE(jsonb_agg(DISTINCT btrim(x)), '[]'::jsonb) FROM jsonb_array_elements_text(v_cities) x),
        'activities', (SELECT COALESCE(jsonb_agg(DISTINCT x), '[]'::jsonb) FROM jsonb_array_elements_text(v_acts) x),
        'subscriptions', (SELECT COALESCE(jsonb_agg(DISTINCT x), '[]'::jsonb) FROM jsonb_array_elements_text(v_subs) x),
        'ambassador', v_amb));
END;
$$;
REVOKE ALL ON FUNCTION private.campaign_audience_clean(jsonb) FROM PUBLIC, anon, authenticated, service_role;

-- Texte : longueur bornée, aucun caractère de contrôle (retours à la ligne admis si p_lines) ; NULL si invalide
CREATE OR REPLACE FUNCTION private.campaign_text(p_value jsonb, p_min integer, p_max integer, p_lines boolean)
RETURNS text
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
    SELECT CASE WHEN jsonb_typeof(p_value) = 'string'
                 AND char_length(btrim(p_value #>> '{}')) BETWEEN p_min AND p_max
                 AND (p_value #>> '{}') !~ (CASE WHEN p_lines THEN '[\x01-\x08\x0b\x0c\x0e-\x1f\x7f]' ELSE '[[:cntrl:]]' END)
                THEN btrim(p_value #>> '{}') END;
$$;
REVOKE ALL ON FUNCTION private.campaign_text(jsonb, integer, integer, boolean) FROM PUBLIC, anon, authenticated, service_role;

-- ── Ciblage ─────────────────────────────────────────────────────────────────
-- Personnes qui ont acheté chez un organisateur depuis p_since : billet de l'un de ses événements, commande payée,
-- réservation de salle ou de table confirmée ou payée (accord et désabonnement non regardés ici)
CREATE OR REPLACE FUNCTION private.campaign_buyers(p_partner uuid, p_since timestamptz)
RETURNS TABLE (user_id uuid)
LANGUAGE sql
STABLE
SET search_path = public
AS $$
    SELECT t.user_id
      FROM public.tickets t JOIN public.events e ON e.id = t.event_id
     WHERE e.partner_id = p_partner AND t.created_at >= p_since
    UNION
    SELECT o.client_id FROM public.orders o
     WHERE o.partner_id = p_partner AND o.created_at >= p_since
       AND o.payment_status::text IN ('SUCCESS', 'PARTIAL', 'REFUNDED', 'REFUND_PENDING')
    UNION
    SELECT h.client_id FROM public.hall_reservations h
     WHERE h.partner_id = p_partner AND h.created_at >= p_since
       AND (h.status::text IN ('CONFIRMEE', 'TERMINEE') OR h.payment_status::text IN ('SUCCESS', 'PARTIAL', 'REFUNDED'))
    UNION
    SELECT r.client_id FROM public.table_reservations r
     WHERE r.partner_id = p_partner AND r.created_at >= p_since
       AND (r.status::text IN ('CONFIRMEE', 'TERMINEE') OR r.payment_status::text IN ('SUCCESS', 'PARTIAL', 'REFUNDED'));
$$;

-- Texte comparable : minuscules, sans accents, signes remplacés par une espace, entouré d'espaces
CREATE OR REPLACE FUNCTION private.campaign_fold(p_value text)
RETURNS text
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
    SELECT ' ' || btrim(regexp_replace(lower(translate(COALESCE(p_value, ''),
               'àâäáãåçéèêëíìîïñóòôöõúùûüýÿÀÂÄÁÃÅÇÉÈÊËÍÌÎÏÑÓÒÔÖÕÚÙÛÜÝŸ',
               'aaaaaaceeeeiiiinooooouuuuyyAAAAAACEEEEIIIINOOOOOUUUUYY')), '[^a-z0-9]+', ' ', 'g')) || ' ';
$$;
REVOKE ALL ON FUNCTION private.campaign_fold(text) FROM PUBLIC, anon, authenticated, service_role;

-- Organisateur : le texte cite-t-il le nom complet (prénom et nom, dans un sens ou dans l'autre) d'un de ses clients des
-- 12 derniers mois ? (règle « aucun nom complet d'une autre personne dans un message »)
CREATE OR REPLACE FUNCTION private.campaign_names_client(p_partner uuid, p_text text, p_now timestamptz)
RETURNS boolean
LANGUAGE sql
STABLE
SET search_path = public
AS $$
    SELECT EXISTS (
        SELECT 1
          FROM private.campaign_buyers(p_partner, p_now - interval '12 months') b
          JOIN public.users u ON u.id = b.user_id
         WHERE NOT EXISTS (SELECT 1 FROM public.partners pa WHERE pa.id = p_partner AND pa.user_id = u.id)
           AND char_length(btrim(private.campaign_fold(u.first_name))) >= 2
           AND char_length(btrim(private.campaign_fold(u.last_name))) >= 2
           AND (position(rtrim(private.campaign_fold(u.first_name)) || private.campaign_fold(u.last_name) IN private.campaign_fold(p_text)) > 0
                OR position(rtrim(private.campaign_fold(u.last_name)) || private.campaign_fold(u.first_name) IN private.campaign_fold(p_text)) > 0));
$$;
REVOKE ALL ON FUNCTION private.campaign_names_client(uuid, text, timestamptz) FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON FUNCTION private.campaign_buyers(uuid, timestamptz) FROM PUBLIC, anon, authenticated, service_role;

-- Personnes visées (avant les canaux) : compte actif, accord pour les avis facultatifs (Légal B), jamais anonymisé.
--  - EV : clients (comptes sans fiche partenaire), partenaires (gérant d'une fiche validée), les deux, ou Ambassadeurs ;
--    villes (ville du compte ; pour un partenaire, celle de sa fiche d'abord), activités et état de l'abonnement (partenaires
--    seulement), statut Ambassadeur (ONLY, EXCLUDE) ;
--  - PARTNER : personnes qui ont acheté chez l'organisateur dans les 12 derniers mois (billet de l'un de ses événements,
--    commande payée, réservation de salle ou de table confirmée ou payée), sauf le gérant lui-même et sauf les personnes
--    qui ont coupé ses messages.
CREATE OR REPLACE FUNCTION private.campaign_targets(p_kind text, p_partner uuid, p_aud jsonb, p_now timestamptz)
RETURNS TABLE (user_id uuid)
LANGUAGE plpgsql
STABLE
SET search_path = public
AS $$
DECLARE
    v_type   text := COALESCE(p_aud->>'type', 'CLIENTS');
    v_cities text[] := ARRAY(SELECT lower(btrim(x)) FROM jsonb_array_elements_text(COALESCE(p_aud->'cities', '[]'::jsonb)) AS x);
    v_acts   text[] := ARRAY(SELECT x FROM jsonb_array_elements_text(COALESCE(p_aud->'activities', '[]'::jsonb)) AS x);
    v_subs   text[] := ARRAY(SELECT x FROM jsonb_array_elements_text(COALESCE(p_aud->'subscriptions', '[]'::jsonb)) AS x);
    v_amb    text := NULLIF(p_aud->>'ambassador', '');
    v_since  timestamptz := p_now - interval '12 months';
BEGIN
    IF p_kind = 'PARTNER' THEN
        RETURN QUERY
        SELECT DISTINCT b.user_id
          FROM private.campaign_buyers(p_partner, v_since) b
          JOIN public.users u ON u.id = b.user_id
         WHERE u.status::text = 'ACTIF' AND u.optional_consent_at IS NOT NULL AND u.anonymized_at IS NULL
           AND NOT EXISTS (SELECT 1 FROM public.partners pa WHERE pa.id = p_partner AND pa.user_id = u.id)
           AND NOT EXISTS (SELECT 1 FROM public.campaign_partner_blocks k WHERE k.user_id = u.id AND k.partner_id = p_partner);
        RETURN;
    END IF;

    RETURN QUERY
    WITH base AS (
        SELECT u.id, lower(btrim(COALESCE(u.city, ''))) AS city, u.referral_status::text AS rs
          FROM public.users u
         WHERE u.status::text = 'ACTIF' AND u.optional_consent_at IS NOT NULL AND u.anonymized_at IS NULL
    ), clients AS (
        SELECT b.id FROM base b
         WHERE v_type IN ('CLIENTS', 'BOTH')
           AND NOT EXISTS (SELECT 1 FROM public.partners pa WHERE pa.user_id = b.id)
           AND (cardinality(v_cities) = 0 OR b.city = ANY (v_cities))
    ), pros AS (
        SELECT b.id FROM base b
          JOIN public.partners pa ON pa.user_id = b.id AND pa.status::text = 'VALIDE'
         WHERE v_type IN ('PARTNERS', 'BOTH')
           AND (cardinality(v_cities) = 0 OR lower(btrim(COALESCE(NULLIF(btrim(pa.city), ''), b.city))) = ANY (v_cities))
           AND (cardinality(v_acts) = 0 OR EXISTS (SELECT 1 FROM public.partner_activities a
                                                    WHERE a.partner_id = pa.id AND a.is_active AND a.activity_type::text = ANY (v_acts)))
           AND (cardinality(v_subs) = 0 OR (public.subscription_state(pa.id)->>'state') = ANY (v_subs))
    ), ambassadors AS (
        SELECT b.id FROM base b
         WHERE v_type = 'AMBASSADORS' AND b.rs = 'AMBASSADEUR'
           AND (cardinality(v_cities) = 0 OR b.city = ANY (v_cities))
    )
    SELECT x.id
      FROM (SELECT id FROM clients UNION SELECT id FROM pros UNION SELECT id FROM ambassadors) x
      JOIN base b ON b.id = x.id
     WHERE v_amb IS NULL OR (v_amb = 'ONLY' AND b.rs = 'AMBASSADEUR') OR (v_amb = 'EXCLUDE' AND b.rs <> 'AMBASSADEUR');
END;
$$;
REVOKE ALL ON FUNCTION private.campaign_targets(text, uuid, jsonb, timestamptz) FROM PUBLIC, anon, authenticated, service_role;

-- Canal possible pour une personne : sujet activé sur ce canal ; SMS : numéro vérifié ; e-mail : adresse vérifiée et réelle ;
-- notification du téléphone : au moins un appareil abonné ; cloche : toujours
CREATE OR REPLACE FUNCTION private.campaign_channel_ok(p_user uuid, p_topic text, p_channel text)
RETURNS boolean
LANGUAGE plpgsql
STABLE
SET search_path = public
AS $$
DECLARE
    v_mail text;
BEGIN
    IF NOT public.notif_preference_enabled(p_user, p_topic, p_channel) THEN
        RETURN false;
    END IF;
    IF p_channel = 'IN_APP' THEN
        RETURN true;
    ELSIF p_channel = 'PUSH' THEN
        RETURN EXISTS (SELECT 1 FROM public.push_subscriptions s WHERE s.user_id = p_user);
    ELSIF p_channel = 'SMS' THEN
        RETURN EXISTS (SELECT 1 FROM public.users u
                        WHERE u.id = p_user AND u.phone_verified_at IS NOT NULL AND btrim(COALESCE(u.phone, '')) <> '');
    ELSIF p_channel = 'EMAIL' THEN
        v_mail := public.notif_verified_email(p_user);
        RETURN v_mail IS NOT NULL AND position('@' IN v_mail) > 1
           AND v_mail !~* '@(([a-z0-9-]+\.)*eventvillage\.sn|([a-z0-9-]+\.)*invalid)$';
    END IF;
    RETURN false;
END;
$$;
REVOKE ALL ON FUNCTION private.campaign_channel_ok(uuid, text, text) FROM PUBLIC, anon, authenticated, service_role;

-- Destinataires par canal
CREATE OR REPLACE FUNCTION private.campaign_audience(p_kind text, p_partner uuid, p_aud jsonb, p_channels text[], p_now timestamptz)
RETURNS TABLE (user_id uuid, channel text)
LANGUAGE sql
STABLE
SET search_path = public
AS $$
    SELECT t.user_id, c.ch
      FROM private.campaign_targets(p_kind, p_partner, p_aud, p_now) t
     CROSS JOIN unnest(p_channels) AS c(ch)
     WHERE private.campaign_channel_ok(t.user_id, CASE p_kind WHEN 'PARTNER' THEN 'PARTNER_NEWS' ELSE 'EV_NEWS' END, c.ch);
$$;
REVOKE ALL ON FUNCTION private.campaign_audience(text, uuid, jsonb, text[], timestamptz) FROM PUBLIC, anon, authenticated, service_role;

-- ── Désabonnement : codes signés ────────────────────────────────────────────
-- Signature : deux caractères tirés de HMAC-SHA256(clé privée, corps du code)
CREATE OR REPLACE FUNCTION private.campaign_stop_sign(p_body text)
RETURNS text
LANGUAGE sql
STABLE
SET search_path = public
AS $$
    SELECT substr(a, get_byte(h, 0) % 62 + 1, 1) || substr(a, get_byte(h, 1) % 62 + 1, 1)
      FROM (SELECT extensions.hmac(convert_to(p_body, 'UTF8'), k.secret, 'sha256') AS h,
                   'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'::text AS a
              FROM private.campaign_stop_key k WHERE k.singleton) z;
$$;
REVOKE ALL ON FUNCTION private.campaign_stop_sign(text) FROM PUBLIC, anon, authenticated, service_role;

-- Code d'une personne pour une portée (Event Village si p_partner est NULL), créé au premier besoin
CREATE OR REPLACE FUNCTION private.campaign_stop_code(p_user uuid, p_partner uuid)
RETURNS text
LANGUAGE plpgsql
VOLATILE
SET search_path = public
AS $$
DECLARE
    v_alpha constant text := 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    v_code  text;
    v_body  text;
    v_bytes bytea;
    i       integer;
BEGIN
    FOR n IN 1..20 LOOP
        SELECT s.code INTO v_code FROM public.campaign_stop_codes s
         WHERE s.user_id = p_user
           AND ((p_partner IS NULL AND s.scope = 'EV') OR (s.scope = 'PARTNER' AND s.partner_id = p_partner));
        IF FOUND THEN
            RETURN v_code;
        END IF;
        -- 8 caractères tirés au hasard (octets ≥ 248 écartés : aucun biais), puis 2 de signature
        v_bytes := extensions.gen_random_bytes(24);
        v_body := '';
        FOR i IN 0..23 LOOP
            CONTINUE WHEN get_byte(v_bytes, i) >= 248;
            v_body := v_body || substr(v_alpha, get_byte(v_bytes, i) % 62 + 1, 1);
            EXIT WHEN char_length(v_body) = 8;
        END LOOP;
        CONTINUE WHEN char_length(v_body) < 8;
        INSERT INTO public.campaign_stop_codes (code, user_id, scope, partner_id)
        VALUES (v_body || private.campaign_stop_sign(v_body), p_user, CASE WHEN p_partner IS NULL THEN 'EV' ELSE 'PARTNER' END, p_partner)
        ON CONFLICT DO NOTHING;
    END LOOP;
    RAISE EXCEPTION USING ERRCODE = 'CP090', MESSAGE = 'Code de désabonnement impossible à créer.';
END;
$$;
REVOKE ALL ON FUNCTION private.campaign_stop_code(uuid, uuid) FROM PUBLIC, anon, authenticated, service_role;

-- ── Aperçu ──────────────────────────────────────────────────────────────────
-- p : actor_id, kind (EV | PARTNER), audience (EV), channels (facultatif : les quatre), now (facultatif)
CREATE OR REPLACE FUNCTION public.campaign_preview(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor    uuid := public.try_uuid(p->>'actor_id');
    v_kind     text := COALESCE(p->>'kind', 'EV');
    v_now      timestamptz := private.campaign_now(p);
    v_partner  uuid;
    v_aud      jsonb := '{}'::jsonb;
    v_channels text[];
    s          public.campaign_settings%ROWTYPE;
    v_counts   jsonb;
    v_people   integer;
    v_sms      integer;
    v_used     record;
    v_week     record;
    v_quota    integer;
    v_money    jsonb;
BEGIN
    IF v_now IS NULL THEN
        RETURN private.campaign_refusal('INVALID_NOW', 'Heure simulée dans le passé.');
    END IF;
    IF v_kind = 'EV' THEN
        IF NOT private.campaign_is_manager(v_actor) THEN
            RETURN private.campaign_refusal('FORBIDDEN', 'Accès réservé aux administrateurs qui gèrent les communications.');
        END IF;
        v_aud := private.campaign_audience_clean(p->'audience');
        IF v_aud IS NULL THEN
            RETURN private.campaign_refusal('INVALID_AUDIENCE', 'Destinataires illisibles : choisissez le public et les filtres de nouveau.');
        END IF;
    ELSIF v_kind = 'PARTNER' THEN
        v_partner := private.campaign_partner_of(v_actor);
        IF v_partner IS NULL THEN
            RETURN private.campaign_refusal('NOT_PARTNER', 'Accès réservé aux organisateurs dont la fiche est validée.');
        END IF;
    ELSE
        RETURN private.campaign_refusal('INVALID_INPUT', 'Sorte de campagne inconnue.');
    END IF;
    v_channels := CASE WHEN p ? 'channels' THEN private.campaign_channels(p->'channels') ELSE ARRAY['EMAIL', 'IN_APP', 'PUSH', 'SMS'] END;
    IF v_channels IS NULL THEN
        RETURN private.campaign_refusal('INVALID_CHANNELS', 'Choisissez au moins un canal : SMS, e-mail, notification du téléphone ou cloche.');
    END IF;
    SELECT * INTO s FROM public.campaign_settings WHERE id;

    -- Une seule lecture du ciblage : nombre par canal et nombre de personnes
    WITH aud AS (SELECT * FROM private.campaign_audience(v_kind, v_partner, v_aud, v_channels, v_now))
    SELECT (SELECT COALESCE(jsonb_object_agg(g.channel, g.n), '{}'::jsonb)
              FROM (SELECT channel, count(*) AS n FROM aud GROUP BY channel) g),
           (SELECT count(DISTINCT user_id) FROM aud)
      INTO v_counts, v_people;
    v_sms := COALESCE((v_counts->>'SMS')::integer, 0);

    SELECT * INTO v_used FROM private.campaign_sms_month(v_kind, v_partner, v_now);
    SELECT * INTO v_week FROM private.campaign_partner_week(v_partner, v_now);
    IF v_kind = 'EV' THEN
        v_money := jsonb_build_object('unit_cost', s.sms_unit_cost, 'cost', v_sms * s.sms_unit_cost,
            'budget', s.sms_monthly_budget, 'used', v_used.cost, 'left', GREATEST(s.sms_monthly_budget - v_used.cost, 0),
            'over', v_used.cost + v_sms * s.sms_unit_cost > s.sms_monthly_budget);
    ELSE
        v_quota := COALESCE((SELECT q.sms_monthly FROM public.campaign_partner_quotas q WHERE q.partner_id = v_partner), 0);
        v_money := jsonb_build_object('quota', v_quota, 'used', v_used.sms, 'left', GREATEST(v_quota - v_used.sms, 0),
            'over', v_used.sms + v_sms > v_quota);
    END IF;

    RETURN jsonb_build_object(
        'ok', true,
        'kind', v_kind,
        'counts', v_counts,
        'people', v_people,
        'sms', v_money || jsonb_build_object('count', v_sms),
        'window', jsonb_build_object('start', s.window_start, 'end', s.window_end, 'open_now', private.campaign_in_window(v_now)),
        'weekly', CASE WHEN v_kind = 'PARTNER' THEN jsonb_build_object('limit', s.partner_weekly_limit, 'used', v_week.used,
                      'next_at', CASE WHEN v_week.used >= s.partner_weekly_limit AND v_week.oldest IS NOT NULL
                                      THEN v_week.oldest + interval '7 days' END) END,
        'partner_name', CASE WHEN v_kind = 'PARTNER' THEN private.campaign_partner_name(v_partner) END);
END;
$$;
REVOKE ALL ON FUNCTION public.campaign_preview(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.campaign_preview(jsonb) TO service_role;

-- Montant en F CFA lisible (« 50 000 F CFA »)
CREATE OR REPLACE FUNCTION private.campaign_fcfa(p_value numeric)
RETURNS text
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
    SELECT replace(to_char(round(COALESCE(p_value, 0)), 'FM999G999G999G990'), ',', ' ') || ' F CFA';
$$;
REVOKE ALL ON FUNCTION private.campaign_fcfa(numeric) FROM PUBLIC, anon, authenticated, service_role;

-- ── Brouillon ───────────────────────────────────────────────────────────────
-- p : actor_id, kind (EV | PARTNER), campaign_id (absent : création), title, message, sms_text (si SMS), channels,
--     sender_id et audience (EV). La route a déjà passé le texte à la modération.
CREATE OR REPLACE FUNCTION public.campaign_save(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor    uuid := public.try_uuid(p->>'actor_id');
    v_kind     text := COALESCE(p->>'kind', 'EV');
    v_id       uuid := public.try_uuid(p->>'campaign_id');
    v_partner  uuid;
    v_title    text := private.campaign_text(p->'title', 3, 80, false);
    v_message  text := private.campaign_text(p->'message', 3, 1000, true);
    v_sms      text;
    v_channels text[] := private.campaign_channels(p->'channels');
    v_aud      jsonb := '{}'::jsonb;
    v_sender   uuid;
    v_sname    text;
    v_role     text;
    c          public.campaigns%ROWTYPE;
BEGIN
    IF v_kind = 'EV' THEN
        IF NOT private.campaign_is_manager(v_actor) THEN
            RETURN private.campaign_refusal('FORBIDDEN', 'Accès réservé aux administrateurs qui gèrent les communications.');
        END IF;
        v_role := CASE WHEN private.campaign_is_superadmin(v_actor) THEN 'SUPERADMIN' ELSE 'ADMIN' END;
    ELSIF v_kind = 'PARTNER' THEN
        v_partner := private.campaign_partner_of(v_actor);
        IF v_partner IS NULL THEN
            RETURN private.campaign_refusal('NOT_PARTNER', 'Accès réservé aux organisateurs dont la fiche est validée.');
        END IF;
        v_role := 'PARTENAIRE';
    ELSE
        RETURN private.campaign_refusal('INVALID_INPUT', 'Sorte de campagne inconnue.');
    END IF;
    IF v_title IS NULL THEN
        RETURN private.campaign_refusal('INVALID_TITLE', 'Le titre compte de 3 à 80 caractères, sur une seule ligne.');
    END IF;
    IF v_message IS NULL THEN
        RETURN private.campaign_refusal('INVALID_MESSAGE', 'Le message compte de 3 à 1 000 caractères.');
    END IF;
    IF v_channels IS NULL THEN
        RETURN private.campaign_refusal('INVALID_CHANNELS', 'Choisissez au moins un canal : SMS, e-mail, notification du téléphone ou cloche.');
    END IF;
    IF 'SMS' = ANY (v_channels) THEN
        v_sms := private.campaign_text(p->'sms_text', 3, 160, false);
        IF v_sms IS NULL THEN
            RETURN private.campaign_refusal('INVALID_SMS', 'Le texte du SMS compte de 3 à 160 caractères, sur une seule ligne.');
        END IF;
    END IF;
    IF v_kind = 'EV' THEN
        v_aud := private.campaign_audience_clean(p->'audience');
        IF v_aud IS NULL THEN
            RETURN private.campaign_refusal('INVALID_AUDIENCE', 'Destinataires illisibles : choisissez le public et les filtres de nouveau.');
        END IF;
        SELECT s.id, s.name INTO v_sender, v_sname FROM public.campaign_senders s
         WHERE s.id = public.try_uuid(p->>'sender_id') AND NOT s.hidden;
        IF v_sender IS NULL THEN
            RETURN private.campaign_refusal('INVALID_SENDER', 'Choisissez un émetteur de la liste.');
        END IF;
    ELSE
        v_sname := private.campaign_partner_name(v_partner);
        IF private.campaign_sender_reserved(v_sname) THEN
            RETURN private.campaign_refusal('SENDER_RESERVED',
                'Le nom de votre fiche contient « Event Village » : il ne peut pas signer vos messages, pour que vos clients ne les confondent pas avec ceux d''Event Village. Changez le nom commercial de votre fiche dans votre profil, puis réessayez.');
        END IF;
        IF 'SMS' = ANY (v_channels)
           AND COALESCE((SELECT q.sms_monthly FROM public.campaign_partner_quotas q WHERE q.partner_id = v_partner), 0) = 0 THEN
            RETURN private.campaign_refusal('SMS_NOT_ALLOWED',
                'Le SMS n''est pas ouvert pour vos campagnes. Choisissez la notification du téléphone, la cloche ou l''e-mail.');
        END IF;
        IF private.campaign_names_client(v_partner, concat_ws(' ', v_title, v_message, v_sms), now()) THEN
            RETURN private.campaign_refusal('PERSONAL_DATA',
                'Le message cite le nom d''un de vos clients : retirez-le. Un message ne nomme jamais une autre personne.');
        END IF;
    END IF;

    IF v_id IS NULL THEN
        INSERT INTO public.campaigns (title, message, sender_profile, target_audience, channels, status, recipient_count, delivered_count,
                                      created_by, kind, partner_id, sender_id, sms_text, audience)
        VALUES (v_title, v_message, v_sname, COALESCE(v_aud->>'type', 'PARTNER_CLIENTS'), v_channels, 'DRAFT', 0, 0,
                v_actor, v_kind, v_partner, v_sender, v_sms, v_aud)
        RETURNING * INTO c;
    ELSE
        SELECT * INTO c FROM public.campaigns WHERE id = v_id FOR UPDATE;
        IF NOT FOUND OR c.kind <> v_kind OR c.partner_id IS DISTINCT FROM v_partner THEN
            RETURN private.campaign_refusal('NOT_FOUND', 'Campagne introuvable.');
        END IF;
        IF c.status <> 'DRAFT' THEN
            RETURN private.campaign_refusal('NOT_DRAFT', 'Seul un brouillon se modifie.');
        END IF;
        UPDATE public.campaigns
           SET title = v_title, message = v_message, sender_profile = v_sname, target_audience = COALESCE(v_aud->>'type', 'PARTNER_CLIENTS'),
               channels = v_channels, sms_text = v_sms, audience = v_aud, sender_id = v_sender, updated_at = now()
         WHERE id = v_id
        RETURNING * INTO c;
    END IF;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, new_value, metadata)
    VALUES (v_actor, v_role, 'CAMPAIGN_SAVED', 'campaigns', c.id, NULL,
            jsonb_build_object('title', v_title, 'channels', to_jsonb(v_channels), 'audience', v_aud, 'sender', v_sname),
            jsonb_build_object('kind', v_kind, 'partner_id', v_partner));
    RETURN jsonb_build_object('ok', true, 'campaign_id', c.id, 'status', c.status);
END;
$$;
REVOKE ALL ON FUNCTION public.campaign_save(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.campaign_save(jsonb) TO service_role;

-- ── Confirmation ────────────────────────────────────────────────────────────
-- p : actor_id, campaign_id, mode (NOW | SCHEDULE), scheduled_at (SCHEDULE), session_id et device_key (Event Village :
--     mot de passe et code administrateur revérifiés), now (facultatif, tests). Destinataires figés ici.
CREATE OR REPLACE FUNCTION public.campaign_confirm(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_id      uuid := public.try_uuid(p->>'campaign_id');
    v_mode    text := COALESCE(p->>'mode', 'NOW');
    v_now     timestamptz := private.campaign_now(p);
    v_at      timestamptz;
    v_role    text;
    v_refusal jsonb;
    c         public.campaigns%ROWTYPE;
    s         public.campaign_settings%ROWTYPE;
    v_used    record;
    v_week    record;
    v_quota   integer := 0;
    v_sms     integer := 0;
    v_total   integer := 0;
    v_people  integer := 0;
    v_counts  jsonb;
BEGIN
    IF v_now IS NULL THEN
        RETURN private.campaign_refusal('INVALID_NOW', 'Heure simulée dans le passé.');
    END IF;
    SELECT * INTO c FROM public.campaigns WHERE id = v_id FOR UPDATE;
    IF NOT FOUND THEN
        RETURN private.campaign_refusal('NOT_FOUND', 'Campagne introuvable.');
    END IF;
    IF c.kind = 'EV' THEN
        IF NOT private.campaign_is_manager(v_actor) THEN
            RETURN private.campaign_refusal('FORBIDDEN', 'Accès réservé aux administrateurs qui gèrent les communications.');
        END IF;
        v_refusal := private.campaign_identity_refusal(p, v_actor);
        IF v_refusal IS NOT NULL THEN
            RETURN v_refusal;
        END IF;
        v_role := CASE WHEN private.campaign_is_superadmin(v_actor) THEN 'SUPERADMIN' ELSE 'ADMIN' END;
        IF NOT EXISTS (SELECT 1 FROM public.campaign_senders se WHERE se.id = c.sender_id AND NOT se.hidden) THEN
            RETURN private.campaign_refusal('INVALID_SENDER', 'Cet émetteur n''est plus proposé : choisissez-en un autre dans le brouillon.');
        END IF;
    ELSE
        IF private.campaign_partner_of(v_actor) IS DISTINCT FROM c.partner_id THEN
            RETURN private.campaign_refusal('NOT_FOUND', 'Campagne introuvable.');
        END IF;
        v_role := 'PARTENAIRE';
    END IF;
    IF c.status <> 'DRAFT' THEN
        RETURN private.campaign_refusal('NOT_DRAFT', 'Cette campagne est déjà confirmée.');
    END IF;
    SELECT * INTO s FROM public.campaign_settings WHERE id;

    IF v_mode = 'NOW' THEN
        v_at := v_now;
    ELSIF v_mode = 'SCHEDULE' THEN
        v_at := public.notif_try_timestamptz(p->>'scheduled_at');
        IF v_at IS NULL OR v_at < v_now + interval '5 minutes' OR v_at > v_now + interval '90 days' THEN
            RETURN private.campaign_refusal('INVALID_DATE', 'Choisissez une date dans les 90 prochains jours, au moins 5 minutes après maintenant.');
        END IF;
    ELSE
        RETURN private.campaign_refusal('INVALID_INPUT', 'Choisissez « envoyer maintenant » ou « programmer ».');
    END IF;
    IF NOT private.campaign_in_window(v_at) THEN
        RETURN private.campaign_refusal('OUTSIDE_WINDOW', private.campaign_window_message());
    END IF;
    IF c.kind = 'PARTNER' THEN
        -- Nom réservé : celui du brouillon comme celui de la fiche au moment de confirmer
        IF private.campaign_sender_reserved(c.sender_profile) OR private.campaign_sender_reserved(private.campaign_partner_name(c.partner_id)) THEN
            RETURN private.campaign_refusal('SENDER_RESERVED',
                'Le nom de votre fiche contient « Event Village » : il ne peut pas signer vos messages, pour que vos clients ne les confondent pas avec ceux d''Event Village. Changez le nom commercial de votre fiche dans votre profil, puis réessayez.');
        END IF;
        SELECT * INTO v_week FROM private.campaign_partner_week(c.partner_id, v_now);
        IF v_week.used >= s.partner_weekly_limit THEN
            RETURN private.campaign_refusal('WEEKLY_LIMIT', CASE
                WHEN s.partner_weekly_limit = 0 THEN 'Les campagnes des organisateurs sont fermées pour le moment.'
                ELSE format('Vous avez déjà envoyé %s campagne%s ces 7 derniers jours (%s au plus). Prochain envoi possible le %s.',
                            v_week.used, CASE WHEN v_week.used > 1 THEN 's' ELSE '' END, s.partner_weekly_limit,
                            to_char((v_week.oldest + interval '7 days') AT TIME ZONE 'Africa/Dakar', 'DD/MM/YYYY à HH24:MI')) END);
        END IF;
        v_quota := COALESCE((SELECT q.sms_monthly FROM public.campaign_partner_quotas q WHERE q.partner_id = c.partner_id), 0);
        IF private.campaign_names_client(c.partner_id, concat_ws(' ', c.title, c.message, c.sms_text), v_now) THEN
            RETURN private.campaign_refusal('PERSONAL_DATA',
                'Le message cite le nom d''un de vos clients : retirez-le. Un message ne nomme jamais une autre personne.');
        END IF;
    END IF;

    -- Une confirmation à la fois par budget (Event Village, ou un organisateur) : deux confirmations simultanées ne dépassent
    -- jamais le budget ni le quota
    PERFORM pg_advisory_xact_lock(hashtext('public.campaign_confirm:' || c.kind || ':' || COALESCE(c.partner_id::text, 'EV')));
    SELECT * INTO v_used FROM private.campaign_sms_month(c.kind, c.partner_id, v_now);
    BEGIN
        INSERT INTO public.campaign_recipients (campaign_id, user_id, channel, sms_cost)
        SELECT c.id, a.user_id, a.channel, CASE WHEN a.channel = 'SMS' THEN s.sms_unit_cost ELSE 0 END
          FROM private.campaign_audience(c.kind, c.partner_id, c.audience, c.channels, v_now) a
        ON CONFLICT DO NOTHING;
        SELECT count(*) FILTER (WHERE r.channel = 'SMS'), count(*), count(DISTINCT r.user_id),
               jsonb_build_object('IN_APP', count(*) FILTER (WHERE r.channel = 'IN_APP'), 'PUSH', count(*) FILTER (WHERE r.channel = 'PUSH'),
                                  'EMAIL', count(*) FILTER (WHERE r.channel = 'EMAIL'), 'SMS', count(*) FILTER (WHERE r.channel = 'SMS'))
          INTO v_sms, v_total, v_people, v_counts
          FROM public.campaign_recipients r WHERE r.campaign_id = c.id;
        IF v_total = 0 THEN
            RAISE EXCEPTION USING ERRCODE = 'CP001', MESSAGE = 'aucun destinataire';
        END IF;
        IF c.kind = 'EV' AND v_used.cost + v_sms * s.sms_unit_cost > s.sms_monthly_budget THEN
            RAISE EXCEPTION USING ERRCODE = 'CP002', MESSAGE = 'budget dépassé';
        END IF;
        IF c.kind = 'PARTNER' AND v_sms > 0 AND v_used.sms + v_sms > v_quota THEN
            RAISE EXCEPTION USING ERRCODE = 'CP003', MESSAGE = 'quota dépassé';
        END IF;
    EXCEPTION
        WHEN SQLSTATE 'CP001' THEN
            RETURN private.campaign_refusal('NO_RECIPIENTS',
                'Personne ne peut recevoir cette campagne sur les canaux choisis. Élargissez les destinataires ou ajoutez un canal.');
        WHEN SQLSTATE 'CP002' THEN
            RETURN private.campaign_refusal('SMS_BUDGET_EXCEEDED', format(
                'Budget des SMS du mois dépassé : cette campagne demande %s SMS (%s) et il reste %s sur %s. Retirez le SMS, réduisez les destinataires ou demandez au super-administrateur d''augmenter le budget.',
                v_sms, private.campaign_fcfa(v_sms * s.sms_unit_cost), private.campaign_fcfa(GREATEST(s.sms_monthly_budget - v_used.cost, 0)),
                private.campaign_fcfa(s.sms_monthly_budget)));
        WHEN SQLSTATE 'CP003' THEN
            RETURN private.campaign_refusal('SMS_QUOTA_EXCEEDED', format(
                'Cette campagne demande %s SMS et il vous en reste %s ce mois-ci. Retirez le SMS ou attendez le mois prochain.',
                v_sms, GREATEST(v_quota - v_used.sms, 0)));
    END;

    UPDATE public.campaigns
       SET status = CASE v_mode WHEN 'NOW' THEN 'RUNNING' ELSE 'SCHEDULED' END,
           scheduled_at = v_at, confirmed_at = v_now, confirmed_by = v_actor,
           started_at = CASE v_mode WHEN 'NOW' THEN v_now END, sent_at = CASE v_mode WHEN 'NOW' THEN v_now END,
           planned = v_counts, sms_planned = v_sms, sms_unit_cost = s.sms_unit_cost, recipient_count = v_people, updated_at = now()
     WHERE id = c.id;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, new_value, metadata)
    VALUES (v_actor, v_role, 'CAMPAIGN_CONFIRMED', 'campaigns', c.id, jsonb_build_object('status', 'DRAFT'),
            jsonb_build_object('status', CASE v_mode WHEN 'NOW' THEN 'RUNNING' ELSE 'SCHEDULED' END, 'scheduled_at', v_at,
                               'planned', v_counts, 'people', v_people, 'sms', v_sms, 'sms_cost', v_sms * s.sms_unit_cost),
            jsonb_build_object('kind', c.kind, 'partner_id', c.partner_id, 'session_id', p->>'session_id'));
    RETURN jsonb_build_object('ok', true, 'campaign_id', c.id, 'status', CASE v_mode WHEN 'NOW' THEN 'RUNNING' ELSE 'SCHEDULED' END,
        'scheduled_at', v_at, 'planned', v_counts, 'people', v_people, 'sms', v_sms, 'sms_cost', v_sms * s.sms_unit_cost);
END;
$$;
REVOKE ALL ON FUNCTION public.campaign_confirm(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.campaign_confirm(jsonb) TO service_role;

-- ── Pause, reprise, annulation, suspension ──────────────────────────────────
-- p : actor_id, campaign_id, action (PAUSE | RESUME | CANCEL | SUSPEND), reason (SUSPEND : obligatoire), session_id et
--     device_key (SUSPEND), now (facultatif). Event Village : administrateur qui gère les communications ; organisateur :
--     sa propre campagne ; SUSPEND : campagne d'un organisateur, super-administrateur seulement.
CREATE OR REPLACE FUNCTION public.campaign_control(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_id      uuid := public.try_uuid(p->>'campaign_id');
    v_action  text := COALESCE(p->>'action', '');
    v_now     timestamptz := private.campaign_now(p);
    v_reason  text;
    v_role    text;
    v_refusal jsonb;
    v_next    text;
    c         public.campaigns%ROWTYPE;
BEGIN
    IF v_now IS NULL THEN
        RETURN private.campaign_refusal('INVALID_NOW', 'Heure simulée dans le passé.');
    END IF;
    IF v_action NOT IN ('PAUSE', 'RESUME', 'CANCEL', 'SUSPEND') THEN
        RETURN private.campaign_refusal('INVALID_INPUT', 'Action inconnue.');
    END IF;
    SELECT * INTO c FROM public.campaigns WHERE id = v_id FOR UPDATE;
    IF NOT FOUND THEN
        RETURN private.campaign_refusal('NOT_FOUND', 'Campagne introuvable.');
    END IF;
    IF v_action = 'SUSPEND' THEN
        IF c.kind <> 'PARTNER' OR NOT private.campaign_is_superadmin(v_actor) THEN
            RETURN private.campaign_refusal('FORBIDDEN', 'Seul un super-administrateur suspend la campagne d''un organisateur.');
        END IF;
        v_refusal := private.campaign_identity_refusal(p, v_actor);
        IF v_refusal IS NOT NULL THEN
            RETURN v_refusal;
        END IF;
        v_reason := private.campaign_reason(p->'reason');
        IF v_reason IS NULL THEN
            RETURN private.campaign_refusal('REASON_REQUIRED', 'Indiquez le motif de la suspension (3 à 500 caractères).');
        END IF;
        v_role := 'SUPERADMIN';
    ELSIF c.kind = 'EV' THEN
        IF NOT private.campaign_is_manager(v_actor) THEN
            RETURN private.campaign_refusal('FORBIDDEN', 'Accès réservé aux administrateurs qui gèrent les communications.');
        END IF;
        v_role := CASE WHEN private.campaign_is_superadmin(v_actor) THEN 'SUPERADMIN' ELSE 'ADMIN' END;
        v_reason := private.campaign_reason(p->'reason');
    ELSE
        IF private.campaign_partner_of(v_actor) IS DISTINCT FROM c.partner_id THEN
            RETURN private.campaign_refusal('NOT_FOUND', 'Campagne introuvable.');
        END IF;
        v_role := 'PARTENAIRE';
        v_reason := private.campaign_reason(p->'reason');
    END IF;

    v_next := CASE
        WHEN v_action = 'PAUSE' AND c.status = 'RUNNING' THEN 'PAUSED'
        WHEN v_action = 'RESUME' AND c.status = 'PAUSED' THEN 'RUNNING'
        WHEN v_action = 'CANCEL' AND c.status IN ('DRAFT', 'SCHEDULED', 'RUNNING', 'PAUSED') THEN 'CANCELLED'
        WHEN v_action = 'SUSPEND' AND c.status IN ('SCHEDULED', 'RUNNING', 'PAUSED') THEN 'SUSPENDED' END;
    IF v_next IS NULL THEN
        RETURN private.campaign_refusal('INVALID_STATE', 'Cette action n''est pas possible dans l''état actuel de la campagne.');
    END IF;

    UPDATE public.campaigns
       SET status = v_next,
           paused_at = CASE WHEN v_next = 'PAUSED' THEN v_now END,
           stopped_at = CASE WHEN v_next IN ('CANCELLED', 'SUSPENDED') THEN v_now ELSE stopped_at END,
           stopped_by = CASE WHEN v_next IN ('CANCELLED', 'SUSPENDED') THEN v_actor ELSE stopped_by END,
           stop_reason = CASE WHEN v_next IN ('CANCELLED', 'SUSPENDED') THEN v_reason ELSE stop_reason END,
           updated_at = now()
     WHERE id = c.id;
    IF v_next IN ('CANCELLED', 'SUSPENDED') THEN
        -- Personne en attente ne recevra plus rien ; les messages déjà en file sont annulés au moment d'envoyer
        UPDATE public.campaign_recipients
           SET status = 'CANCELLED', reason = CASE v_next WHEN 'SUSPENDED' THEN 'CAMPAIGN_SUSPENDED' ELSE 'CAMPAIGN_CANCELLED' END, done_at = v_now
         WHERE campaign_id = c.id AND status = 'PENDING';
    END IF;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, new_value, metadata)
    VALUES (v_actor, v_role, 'CAMPAIGN_' || v_action, 'campaigns', c.id, jsonb_build_object('status', c.status),
            jsonb_build_object('status', v_next), jsonb_build_object('kind', c.kind, 'partner_id', c.partner_id, 'reason', v_reason));
    RETURN jsonb_build_object('ok', true, 'campaign_id', c.id, 'status', v_next);
END;
$$;
REVOKE ALL ON FUNCTION public.campaign_control(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.campaign_control(jsonb) TO service_role;

-- ── Envoi par paquets (appelée par l'envoyeur, chaque minute) ───────────────
-- p : now (facultatif, tests ; jamais dans le passé). Un seul passage à la fois (verrou consultatif) : deux passages
-- parallèles ne mettent jamais en file deux fois la même ligne (statut QUEUED sous verrou, clé unique de la boîte d'envoi
-- en dernier rempart).
CREATE OR REPLACE FUNCTION public.campaign_tick(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_now        timestamptz := private.campaign_now(p);
    s            public.campaign_settings%ROWTYPE;
    r            record;
    v_next       text;
    v_retry      boolean;
    v_allow      integer;
    v_key        text;
    v_code       text;
    v_data       jsonb;
    v_open       boolean;
    v_started    integer := 0;
    v_reconciled integer := 0;
    v_queued     integer := 0;
    v_done       integer := 0;
BEGIN
    IF v_now IS NULL THEN
        RETURN private.campaign_refusal('INVALID_NOW', 'Heure simulée dans le passé.');
    END IF;
    PERFORM pg_advisory_xact_lock(hashtext('public.campaign_tick'));
    SELECT * INTO s FROM public.campaign_settings WHERE id;
    v_open := private.campaign_in_window(v_now);

    -- 1. Campagnes programmées dont l'heure est venue
    UPDATE public.campaigns SET status = 'RUNNING', started_at = v_now, sent_at = v_now, updated_at = now()
     WHERE status = 'SCHEDULED' AND scheduled_at <= v_now;
    GET DIAGNOSTICS v_started = ROW_COUNT;

    -- 2. Rapprochement avec la boîte d'envoi : issue de chaque message en file. Annulé au moment d'envoyer pour une pause ou
    --    hors de la plage (rien n'est parti) : la personne repasse en attente, sous une clé nouvelle.
    FOR r IN
        SELECT cr.campaign_id, cr.user_id, cr.channel, o.status AS ostatus, o.reason AS oreason, c.status AS cstatus
          FROM public.campaign_recipients cr
          JOIN public.campaigns c ON c.id = cr.campaign_id
          LEFT JOIN public.notification_outbox o ON o.idempotency_key = cr.outbox_key
         WHERE cr.status = 'QUEUED'
           AND (o.id IS NULL OR o.status IN ('SENT', 'UNCERTAIN', 'FAILED', 'SKIPPED', 'CANCELLED'))
         ORDER BY cr.campaign_id, cr.user_id, cr.channel
           FOR UPDATE OF cr SKIP LOCKED
    LOOP
        v_retry := r.ostatus = 'CANCELLED' AND r.oreason IN ('CAMPAIGN_PAUSED', 'CAMPAIGN_WINDOW') AND r.cstatus IN ('RUNNING', 'PAUSED');
        v_next := CASE
            WHEN v_retry THEN 'PENDING'
            WHEN r.ostatus IN ('SENT', 'UNCERTAIN') THEN 'SENT'
            WHEN r.ostatus = 'FAILED' THEN 'FAILED'
            WHEN r.ostatus = 'CANCELLED' AND r.cstatus IN ('CANCELLED', 'SUSPENDED') THEN 'CANCELLED'
            ELSE 'SKIPPED' END;
        UPDATE public.campaign_recipients
           SET status = v_next,
               reason = CASE WHEN r.ostatus IS NULL THEN 'NOT_QUEUED' WHEN v_next = 'SENT' THEN NULL ELSE r.oreason END,
               attempt = attempt + CASE WHEN v_retry THEN 1 ELSE 0 END,
               outbox_key = CASE WHEN v_retry THEN NULL ELSE outbox_key END,
               done_at = CASE WHEN v_retry THEN NULL ELSE v_now END
         WHERE campaign_id = r.campaign_id AND user_id = r.user_id AND channel = r.channel;
        v_reconciled := v_reconciled + 1;
    END LOOP;

    -- 3. Mise en file d'un paquet, dans la plage d'envoi seulement : au plus batch_per_minute messages en file à la fois,
    --    toutes campagnes confondues (les avis de service passent devant : notification_outbox_claim)
    IF v_open THEN
        v_allow := s.batch_per_minute - (SELECT count(*)::integer FROM public.campaign_recipients WHERE status = 'QUEUED');
        IF v_allow > 0 THEN
            FOR r IN
                SELECT cr.campaign_id, cr.user_id, cr.channel, cr.attempt, c.kind, c.partner_id, c.sender_profile, c.title, c.message, c.sms_text
                  FROM public.campaign_recipients cr
                  JOIN public.campaigns c ON c.id = cr.campaign_id
                 WHERE cr.status = 'PENDING' AND c.status = 'RUNNING'
                 ORDER BY c.started_at, c.id, cr.user_id, cr.channel
                 LIMIT v_allow
                   FOR UPDATE OF cr SKIP LOCKED
            LOOP
                v_code := private.campaign_stop_code(r.user_id, r.partner_id);
                v_key := 'cmp:' || r.campaign_id || ':' || r.user_id || ':' || r.attempt;
                v_data := jsonb_build_object('campaign_id', r.campaign_id, 'kind', r.kind, 'sender', r.sender_profile,
                                             'title', r.title, 'message', r.message, 'stop_code', v_code)
                          || CASE WHEN r.partner_id IS NOT NULL THEN jsonb_build_object('partner_id', r.partner_id) ELSE '{}'::jsonb END
                          || CASE WHEN r.channel = 'SMS' THEN jsonb_build_object('sms_text', r.sms_text) ELSE '{}'::jsonb END;
                PERFORM public.notif_enqueue(jsonb_build_object(
                    'type', CASE r.kind WHEN 'PARTNER' THEN 'CAMPAIGN_PARTNER' ELSE 'CAMPAIGN_EV' END,
                    'key', v_key, 'user_id', r.user_id, 'channels', jsonb_build_array(r.channel), 'data', v_data, 'now', v_now));
                UPDATE public.campaign_recipients
                   SET status = 'QUEUED', outbox_key = v_key || ':' || r.channel, queued_at = v_now
                 WHERE campaign_id = r.campaign_id AND user_id = r.user_id AND channel = r.channel;
                v_queued := v_queued + 1;
            END LOOP;
        END IF;
    END IF;

    -- 4. Campagnes terminées : plus personne en attente ni en file
    UPDATE public.campaigns c SET status = 'DONE', finished_at = v_now, updated_at = now()
     WHERE c.status = 'RUNNING'
       AND NOT EXISTS (SELECT 1 FROM public.campaign_recipients x WHERE x.campaign_id = c.id AND x.status IN ('PENDING', 'QUEUED'));
    GET DIAGNOSTICS v_done = ROW_COUNT;
    -- Compteur d'origine des envoyés (delivered_count), campagnes en cours ou arrêtées depuis moins d'un jour
    UPDATE public.campaigns c SET delivered_count = z.n
      FROM (SELECT x.campaign_id, (count(*) FILTER (WHERE x.status = 'SENT'))::integer AS n
              FROM public.campaign_recipients x
              JOIN public.campaigns c2 ON c2.id = x.campaign_id
             WHERE c2.status IN ('RUNNING', 'PAUSED')
                OR COALESCE(c2.finished_at, c2.stopped_at) >= v_now - interval '1 day'
             GROUP BY x.campaign_id) z
     WHERE c.id = z.campaign_id AND c.delivered_count IS DISTINCT FROM z.n;

    RETURN jsonb_build_object('ok', true, 'in_window', v_open, 'started', v_started, 'reconciled', v_reconciled,
                              'queued', v_queued, 'done', v_done);
END;
$$;
REVOKE ALL ON FUNCTION public.campaign_tick(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.campaign_tick(jsonb) TO service_role;

-- ── Revérification au moment d'envoyer (notification_outbox_claim) ──────────
-- Motif d'annulation, ou NULL si le message peut partir : campagne annulée ou suspendue, en pause, hors de la plage
-- d'envoi, accord retiré, organisateur coupé par la personne. La préférence du sujet, le compte suspendu, le numéro et
-- l'adresse vérifiée sont revérifiés par notification_outbox_claim comme pour tout avis facultatif.
CREATE OR REPLACE FUNCTION private.campaign_claim_check(p_user uuid, p_data jsonb, p_now timestamptz)
RETURNS text
LANGUAGE plpgsql
STABLE
SET search_path = public
AS $$
DECLARE
    c record;
BEGIN
    SELECT cp.status, cp.kind, cp.partner_id INTO c FROM public.campaigns cp WHERE cp.id = public.try_uuid(p_data->>'campaign_id');
    IF NOT FOUND OR c.status IN ('CANCELLED', 'SUSPENDED') THEN
        RETURN 'CAMPAIGN_CANCELLED';
    END IF;
    IF c.status = 'PAUSED' THEN
        RETURN 'CAMPAIGN_PAUSED';
    END IF;
    IF c.status <> 'RUNNING' THEN
        RETURN 'CAMPAIGN_CANCELLED';
    END IF;
    IF NOT private.campaign_in_window(p_now) THEN
        RETURN 'CAMPAIGN_WINDOW';
    END IF;
    IF NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = p_user AND u.optional_consent_at IS NOT NULL AND u.anonymized_at IS NULL) THEN
        RETURN 'CONSENT_WITHDRAWN';
    END IF;
    IF c.kind = 'PARTNER' AND EXISTS (SELECT 1 FROM public.campaign_partner_blocks k WHERE k.user_id = p_user AND k.partner_id = c.partner_id) THEN
        RETURN 'PARTNER_STOPPED';
    END IF;
    RETURN NULL;
END;
$$;
REVOKE ALL ON FUNCTION private.campaign_claim_check(uuid, jsonb, timestamptz) FROM PUBLIC, anon, authenticated, service_role;

-- ── Désabonnement en un clic, sans connexion ────────────────────────────────
-- p : code, action (STOP | UNDO). Code falsifié (signature fausse) ou inconnu : refusé. STOP : Event Village → le sujet
-- « Nouveautés d'Event Village » est coupé sur les quatre canaux ; organisateur → ses messages seulement. Rejoué : sans
-- effet. UNDO : retour à l'état d'avant le dernier désabonnement par ce lien.
CREATE OR REPLACE FUNCTION public.campaign_stop(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_code     text := COALESCE(p->>'code', '');
    v_action   text := COALESCE(p->>'action', '');
    sc         public.campaign_stop_codes%ROWTYPE;
    v_name     text;
    v_prev     jsonb;
    v_last     record;
    v_campaign uuid;
    v_changed  boolean := false;
    v_stopped  boolean;
BEGIN
    IF v_code !~ '^[A-Za-z0-9]{10}$' OR substr(v_code, 9, 2) IS DISTINCT FROM private.campaign_stop_sign(substr(v_code, 1, 8)) THEN
        RETURN private.campaign_refusal('INVALID_LINK', 'Ce lien n''est pas valable.');
    END IF;
    IF v_action NOT IN ('STOP', 'UNDO') THEN
        RETURN private.campaign_refusal('INVALID_INPUT', 'Action inconnue.');
    END IF;
    SELECT * INTO sc FROM public.campaign_stop_codes WHERE code = v_code FOR UPDATE;
    IF NOT FOUND THEN
        RETURN private.campaign_refusal('INVALID_LINK', 'Ce lien n''est pas valable.');
    END IF;
    v_name := CASE sc.scope WHEN 'EV' THEN 'Event Village' ELSE private.campaign_partner_name(sc.partner_id) END;

    IF sc.scope = 'EV' THEN
        v_prev := jsonb_build_object(
            'IN_APP', public.notif_preference_enabled(sc.user_id, 'EV_NEWS', 'IN_APP'),
            'PUSH',   public.notif_preference_enabled(sc.user_id, 'EV_NEWS', 'PUSH'),
            'EMAIL',  public.notif_preference_enabled(sc.user_id, 'EV_NEWS', 'EMAIL'),
            'SMS',    public.notif_preference_enabled(sc.user_id, 'EV_NEWS', 'SMS'));
        v_stopped := NOT EXISTS (SELECT 1 FROM jsonb_each_text(v_prev) e WHERE e.value = 'true');
        IF v_action = 'STOP' AND NOT v_stopped THEN
            INSERT INTO public.notification_preferences (user_id, topic, channel, enabled, updated_at)
            SELECT sc.user_id, 'EV_NEWS', ch.channel, false, now()
              FROM (VALUES ('IN_APP'), ('PUSH'), ('EMAIL'), ('SMS')) AS ch(channel)
            ON CONFLICT (user_id, topic, channel) DO UPDATE SET enabled = false, updated_at = now();
            v_changed := true;
        ELSIF v_action = 'UNDO' AND v_stopped THEN
            SELECT e.action, e.previous INTO v_last FROM public.campaign_stop_events e
             WHERE e.code = v_code ORDER BY e.created_at DESC, e.id DESC LIMIT 1;
            IF FOUND AND v_last.action = 'STOP' AND v_last.previous IS NOT NULL THEN
                INSERT INTO public.notification_preferences (user_id, topic, channel, enabled, updated_at)
                SELECT sc.user_id, 'EV_NEWS', e.key, e.value::boolean, now()
                  FROM jsonb_each_text(v_last.previous) e
                 WHERE e.key IN ('IN_APP', 'PUSH', 'EMAIL', 'SMS')
                ON CONFLICT (user_id, topic, channel) DO UPDATE SET enabled = EXCLUDED.enabled, updated_at = now();
                v_changed := true;
            END IF;
        END IF;
        v_stopped := NOT (public.notif_preference_enabled(sc.user_id, 'EV_NEWS', 'IN_APP')
                          OR public.notif_preference_enabled(sc.user_id, 'EV_NEWS', 'PUSH')
                          OR public.notif_preference_enabled(sc.user_id, 'EV_NEWS', 'EMAIL')
                          OR public.notif_preference_enabled(sc.user_id, 'EV_NEWS', 'SMS'));
    ELSE
        v_stopped := EXISTS (SELECT 1 FROM public.campaign_partner_blocks k WHERE k.user_id = sc.user_id AND k.partner_id = sc.partner_id);
        IF v_action = 'STOP' AND NOT v_stopped THEN
            INSERT INTO public.campaign_partner_blocks (user_id, partner_id) VALUES (sc.user_id, sc.partner_id) ON CONFLICT DO NOTHING;
            v_changed := true;
            v_stopped := true;
        ELSIF v_action = 'UNDO' AND v_stopped THEN
            DELETE FROM public.campaign_partner_blocks WHERE user_id = sc.user_id AND partner_id = sc.partner_id;
            v_changed := true;
            v_stopped := false;
        END IF;
    END IF;

    IF v_changed THEN
        SELECT r.campaign_id INTO v_campaign
          FROM public.campaign_recipients r JOIN public.campaigns c ON c.id = r.campaign_id
         WHERE r.user_id = sc.user_id AND r.status = 'SENT' AND c.kind = sc.scope AND c.partner_id IS NOT DISTINCT FROM sc.partner_id
         ORDER BY r.done_at DESC NULLS LAST LIMIT 1;
        INSERT INTO public.campaign_stop_events (code, user_id, scope, partner_id, campaign_id, action, previous)
        VALUES (v_code, sc.user_id, sc.scope, sc.partner_id, v_campaign, v_action,
                CASE WHEN v_action = 'STOP' AND sc.scope = 'EV' THEN v_prev END);
    END IF;
    RETURN jsonb_build_object('ok', true, 'scope', sc.scope, 'name', v_name, 'stopped', v_stopped, 'changed', v_changed);
END;
$$;
REVOKE ALL ON FUNCTION public.campaign_stop(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.campaign_stop(jsonb) TO service_role;

-- ── Listes (écrans) ─────────────────────────────────────────────────────────
-- p : actor_id, scope (EV : administrateur qui gère les communications ; PARTNERS : campagnes de tous les organisateurs,
--     super-administrateur ; MINE : celles de l'organisateur connecté), limit (1 à 200, défaut 100). Nombres seulement :
--     jamais la liste des destinataires.
CREATE OR REPLACE FUNCTION public.campaign_list(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_scope   text := COALESCE(p->>'scope', 'EV');
    v_limit   integer := CASE WHEN COALESCE(p->>'limit', '') ~ '^[0-9]{1,4}$' THEN LEAST(GREATEST((p->>'limit')::integer, 1), 200) ELSE 100 END;
    v_partner uuid;
    v_rows    jsonb;
BEGIN
    IF v_scope = 'EV' THEN
        IF NOT private.campaign_is_manager(v_actor) THEN
            RETURN private.campaign_refusal('FORBIDDEN', 'Accès réservé aux administrateurs qui gèrent les communications.');
        END IF;
    ELSIF v_scope = 'PARTNERS' THEN
        IF NOT private.campaign_is_superadmin(v_actor) THEN
            RETURN private.campaign_refusal('FORBIDDEN', 'Seul un super-administrateur voit les campagnes des organisateurs.');
        END IF;
    ELSIF v_scope = 'MINE' THEN
        v_partner := private.campaign_partner_of(v_actor);
        IF v_partner IS NULL THEN
            RETURN private.campaign_refusal('NOT_PARTNER', 'Accès réservé aux organisateurs dont la fiche est validée.');
        END IF;
    ELSE
        RETURN private.campaign_refusal('INVALID_INPUT', 'Liste inconnue.');
    END IF;
    SELECT COALESCE(jsonb_agg(x.j ORDER BY x.created_at DESC, x.id), '[]'::jsonb) INTO v_rows
      FROM (SELECT c.created_at, c.id, jsonb_build_object(
                'id', c.id, 'kind', c.kind, 'title', c.title, 'message', c.message, 'sms_text', c.sms_text,
                'sender', c.sender_profile, 'sender_id', c.sender_id, 'channels', to_jsonb(c.channels), 'audience', c.audience,
                'status', c.status, 'created_at', c.created_at, 'scheduled_at', c.scheduled_at, 'confirmed_at', c.confirmed_at,
                'started_at', c.started_at, 'finished_at', c.finished_at, 'paused_at', c.paused_at, 'stopped_at', c.stopped_at,
                'stop_reason', c.stop_reason, 'partner_id', c.partner_id,
                'partner_name', CASE WHEN c.partner_id IS NOT NULL THEN private.campaign_partner_name(c.partner_id) END,
                'planned', c.planned, 'people', c.recipient_count, 'sms_planned', c.sms_planned, 'sms_unit_cost', c.sms_unit_cost,
                'stats', (SELECT jsonb_build_object(
                              'total', count(*),
                              'pending', count(*) FILTER (WHERE r.status IN ('PENDING', 'QUEUED')),
                              'sent', count(*) FILTER (WHERE r.status = 'SENT'),
                              'failed', count(*) FILTER (WHERE r.status = 'FAILED'),
                              'skipped', count(*) FILTER (WHERE r.status = 'SKIPPED'),
                              'cancelled', count(*) FILTER (WHERE r.status = 'CANCELLED'))
                            FROM public.campaign_recipients r WHERE r.campaign_id = c.id),
                'unsubscribed', (SELECT count(DISTINCT e.user_id) FROM public.campaign_stop_events e
                                  WHERE e.campaign_id = c.id AND e.action = 'STOP')) AS j
              FROM public.campaigns c
             WHERE (v_scope = 'EV' AND c.kind = 'EV')
                OR (v_scope = 'PARTNERS' AND c.kind = 'PARTNER')
                OR (v_scope = 'MINE' AND c.kind = 'PARTNER' AND c.partner_id = v_partner)
             ORDER BY c.created_at DESC, c.id
             LIMIT v_limit) x;
    RETURN jsonb_build_object('ok', true, 'scope', v_scope, 'campaigns', v_rows);
END;
$$;
REVOKE ALL ON FUNCTION public.campaign_list(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.campaign_list(jsonb) TO service_role;

-- ── Réglages ────────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION private.campaign_int(p_value jsonb, p_min integer, p_max integer)
RETURNS integer
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
    SELECT CASE WHEN jsonb_typeof(p_value) = 'number' AND (p_value #>> '{}') ~ '^[0-9]{1,9}$'
                 AND (p_value #>> '{}')::integer BETWEEN p_min AND p_max
                THEN (p_value #>> '{}')::integer END;
$$;
REVOKE ALL ON FUNCTION private.campaign_int(jsonb, integer, integer) FROM PUBLIC, anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION private.campaign_num(p_value jsonb, p_min numeric, p_max numeric)
RETURNS numeric
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
    SELECT CASE WHEN jsonb_typeof(p_value) = 'number' AND (p_value #>> '{}') ~ '^[0-9]{1,9}(\.[0-9]{1,2})?$'
                 AND (p_value #>> '{}')::numeric BETWEEN p_min AND p_max
                THEN (p_value #>> '{}')::numeric END;
$$;
REVOKE ALL ON FUNCTION private.campaign_num(jsonb, numeric, numeric) FROM PUBLIC, anon, authenticated, service_role;

-- p : actor_id. Administrateur qui gère les communications : réglages, émetteurs, consommation du mois ; super-administrateur :
-- en plus, quotas de SMS des organisateurs et liste des fiches validées (pour accorder un quota)
CREATE OR REPLACE FUNCTION public.campaign_settings_get(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor uuid := public.try_uuid(p->>'actor_id');
    v_super boolean;
    s       public.campaign_settings%ROWTYPE;
    v_used  record;
BEGIN
    IF NOT private.campaign_is_manager(v_actor) THEN
        RETURN private.campaign_refusal('FORBIDDEN', 'Accès réservé aux administrateurs qui gèrent les communications.');
    END IF;
    v_super := private.campaign_is_superadmin(v_actor);
    SELECT * INTO s FROM public.campaign_settings WHERE id;
    SELECT * INTO v_used FROM private.campaign_sms_month('EV', NULL, now());
    RETURN jsonb_build_object(
        'ok', true,
        'can_edit', v_super,
        'settings', jsonb_build_object(
            'window_start', s.window_start, 'window_end', s.window_end, 'sms_unit_cost', s.sms_unit_cost,
            'sms_monthly_budget', s.sms_monthly_budget, 'batch_per_minute', s.batch_per_minute,
            'partner_weekly_limit', s.partner_weekly_limit, 'banned_words', to_jsonb(s.banned_words),
            'allowed_domains', to_jsonb(s.allowed_domains), 'updated_at', s.updated_at),
        'senders', (SELECT COALESCE(jsonb_agg(jsonb_build_object('id', se.id, 'name', se.name, 'hidden', se.hidden, 'position', se.position)
                                              ORDER BY se.position, lower(se.name)), '[]'::jsonb)
                      FROM public.campaign_senders se),
        'usage', jsonb_build_object('sms', v_used.sms, 'cost', v_used.cost, 'budget', s.sms_monthly_budget,
                                    'left', GREATEST(s.sms_monthly_budget - v_used.cost, 0)),
        'quotas', CASE WHEN v_super THEN (
            SELECT COALESCE(jsonb_agg(jsonb_build_object('partner_id', q.partner_id, 'name', private.campaign_partner_name(q.partner_id),
                                                         'sms_monthly', q.sms_monthly,
                                                         'used', (SELECT m.sms FROM private.campaign_sms_month('PARTNER', q.partner_id, now()) m))
                                      ORDER BY lower(private.campaign_partner_name(q.partner_id))), '[]'::jsonb)
              FROM public.campaign_partner_quotas q WHERE q.sms_monthly > 0) END,
        'partners', CASE WHEN v_super THEN (
            SELECT COALESCE(jsonb_agg(jsonb_build_object('id', z.id, 'name', z.name) ORDER BY lower(z.name)), '[]'::jsonb)
              FROM (SELECT pa.id, private.campaign_partner_name(pa.id) AS name FROM public.partners pa
                     WHERE pa.status::text = 'VALIDE' ORDER BY lower(private.campaign_partner_name(pa.id)) LIMIT 1000) z) END);
END;
$$;
REVOKE ALL ON FUNCTION public.campaign_settings_get(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.campaign_settings_get(jsonb) TO service_role;

-- p : actor_id, session_id, device_key, reason, settings (objet : clés à changer seulement). Super-administrateur, mot de
-- passe et code administrateur récents, motif ; journal (anciennes et nouvelles valeurs des clés changées).
CREATE OR REPLACE FUNCTION public.campaign_settings_set(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_in      jsonb := p->'settings';
    v_reason  text;
    v_refusal jsonb;
    o         public.campaign_settings%ROWTYPE;
    n         public.campaign_settings%ROWTYPE;
    v_i       integer;
    v_n       numeric;
    v_list    text[];
    v_old     jsonb;
    v_new     jsonb;
BEGIN
    IF NOT private.campaign_is_superadmin(v_actor) THEN
        RETURN private.campaign_refusal('FORBIDDEN', 'Seul un super-administrateur règle les campagnes.');
    END IF;
    v_refusal := private.campaign_identity_refusal(p, v_actor);
    IF v_refusal IS NOT NULL THEN
        RETURN v_refusal;
    END IF;
    v_reason := private.campaign_reason(p->'reason');
    IF v_reason IS NULL THEN
        RETURN private.campaign_refusal('REASON_REQUIRED', 'Indiquez le motif du changement (3 à 500 caractères).');
    END IF;
    IF jsonb_typeof(v_in) IS DISTINCT FROM 'object' THEN
        RETURN private.campaign_refusal('INVALID_INPUT', 'Réglages illisibles.');
    END IF;
    SELECT * INTO o FROM public.campaign_settings WHERE id FOR UPDATE;
    n := o;
    IF v_in ? 'window_start' THEN
        v_i := private.campaign_int(v_in->'window_start', 7, 22);
        IF v_i IS NULL THEN
            RETURN private.campaign_refusal('INVALID_WINDOW', 'La plage d''envoi va de 7 h à 22 h au plus (heure de Dakar).');
        END IF;
        n.window_start := v_i;
    END IF;
    IF v_in ? 'window_end' THEN
        v_i := private.campaign_int(v_in->'window_end', 7, 22);
        IF v_i IS NULL THEN
            RETURN private.campaign_refusal('INVALID_WINDOW', 'La plage d''envoi va de 7 h à 22 h au plus (heure de Dakar).');
        END IF;
        n.window_end := v_i;
    END IF;
    IF n.window_start >= n.window_end THEN
        RETURN private.campaign_refusal('INVALID_WINDOW', 'L''heure de début de la plage d''envoi doit précéder l''heure de fin.');
    END IF;
    IF v_in ? 'sms_unit_cost' THEN
        v_n := private.campaign_num(v_in->'sms_unit_cost', 0, 1000);
        IF v_n IS NULL THEN
            RETURN private.campaign_refusal('INVALID_COST', 'Le coût d''un SMS va de 0 à 1 000 F CFA.');
        END IF;
        n.sms_unit_cost := v_n;
    END IF;
    IF v_in ? 'sms_monthly_budget' THEN
        v_n := private.campaign_num(v_in->'sms_monthly_budget', 0, 100000000);
        IF v_n IS NULL THEN
            RETURN private.campaign_refusal('INVALID_BUDGET', 'Le budget mensuel des SMS va de 0 à 100 000 000 F CFA.');
        END IF;
        n.sms_monthly_budget := v_n;
    END IF;
    IF v_in ? 'batch_per_minute' THEN
        v_i := private.campaign_int(v_in->'batch_per_minute', 10, 2000);
        IF v_i IS NULL THEN
            RETURN private.campaign_refusal('INVALID_RATE', 'Le rythme va de 10 à 2 000 messages par minute.');
        END IF;
        n.batch_per_minute := v_i;
    END IF;
    IF v_in ? 'partner_weekly_limit' THEN
        v_i := private.campaign_int(v_in->'partner_weekly_limit', 0, 20);
        IF v_i IS NULL THEN
            RETURN private.campaign_refusal('INVALID_LIMIT', 'Un organisateur envoie de 0 à 20 campagnes par semaine.');
        END IF;
        n.partner_weekly_limit := v_i;
    END IF;
    IF v_in ? 'banned_words' THEN
        IF jsonb_typeof(v_in->'banned_words') <> 'array' OR jsonb_array_length(v_in->'banned_words') > 500
           OR EXISTS (SELECT 1 FROM jsonb_array_elements(v_in->'banned_words') x
                       WHERE jsonb_typeof(x) <> 'string' OR char_length(btrim(x #>> '{}')) NOT BETWEEN 2 AND 40 OR (x #>> '{}') ~ '[[:cntrl:]]') THEN
            RETURN private.campaign_refusal('INVALID_WORDS', 'Chaque mot interdit compte de 2 à 40 caractères (500 mots au plus).');
        END IF;
        v_list := ARRAY(SELECT DISTINCT lower(btrim(x)) FROM jsonb_array_elements_text(v_in->'banned_words') x ORDER BY 1);
        n.banned_words := v_list;
    END IF;
    IF v_in ? 'allowed_domains' THEN
        IF jsonb_typeof(v_in->'allowed_domains') <> 'array' OR jsonb_array_length(v_in->'allowed_domains') > 50
           OR EXISTS (SELECT 1 FROM jsonb_array_elements(v_in->'allowed_domains') x
                       WHERE jsonb_typeof(x) <> 'string'
                          OR lower(btrim(x #>> '{}')) !~ '^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)+$') THEN
            RETURN private.campaign_refusal('INVALID_DOMAINS', 'Chaque domaine s''écrit comme « eventvillage.sn » (50 domaines au plus).');
        END IF;
        v_list := ARRAY(SELECT DISTINCT lower(btrim(x)) FROM jsonb_array_elements_text(v_in->'allowed_domains') x ORDER BY 1);
        n.allowed_domains := v_list;
    END IF;

    UPDATE public.campaign_settings
       SET window_start = n.window_start, window_end = n.window_end, sms_unit_cost = n.sms_unit_cost,
           sms_monthly_budget = n.sms_monthly_budget, batch_per_minute = n.batch_per_minute,
           partner_weekly_limit = n.partner_weekly_limit, banned_words = n.banned_words, allowed_domains = n.allowed_domains,
           updated_at = now(), updated_by = v_actor
     WHERE id;
    SELECT jsonb_object_agg(k.key, k.value) INTO v_old
      FROM jsonb_each(to_jsonb(o) - 'updated_at' - 'updated_by' - 'id') k
     WHERE k.value IS DISTINCT FROM (to_jsonb(n) -> k.key);
    SELECT jsonb_object_agg(k.key, k.value) INTO v_new
      FROM jsonb_each(to_jsonb(n) - 'updated_at' - 'updated_by' - 'id') k
     WHERE k.value IS DISTINCT FROM (to_jsonb(o) -> k.key);
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, new_value, metadata)
    VALUES (v_actor, 'SUPERADMIN', 'CAMPAIGN_SETTINGS_SET', 'campaign_settings', NULL, COALESCE(v_old, '{}'::jsonb),
            COALESCE(v_new, '{}'::jsonb), jsonb_build_object('reason', v_reason, 'session_id', p->>'session_id'));
    RETURN jsonb_build_object('ok', true, 'changed', COALESCE(v_new, '{}'::jsonb));
END;
$$;
REVOKE ALL ON FUNCTION public.campaign_settings_set(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.campaign_settings_set(jsonb) TO service_role;

-- p : actor_id, session_id, device_key, reason, sender_id (absent : nouvel émetteur), name, hidden, position.
-- Ajouter, renommer, masquer (au moins un émetteur reste proposé).
CREATE OR REPLACE FUNCTION public.campaign_sender_set(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_id      uuid := public.try_uuid(p->>'sender_id');
    v_name    text := private.campaign_text(p->'name', 3, 40, false);
    v_hidden  boolean;
    v_pos     integer;
    v_reason  text;
    v_refusal jsonb;
    o         public.campaign_senders%ROWTYPE;
    n         public.campaign_senders%ROWTYPE;
BEGIN
    IF NOT private.campaign_is_superadmin(v_actor) THEN
        RETURN private.campaign_refusal('FORBIDDEN', 'Seul un super-administrateur règle les émetteurs.');
    END IF;
    v_refusal := private.campaign_identity_refusal(p, v_actor);
    IF v_refusal IS NOT NULL THEN
        RETURN v_refusal;
    END IF;
    v_reason := private.campaign_reason(p->'reason');
    IF v_reason IS NULL THEN
        RETURN private.campaign_refusal('REASON_REQUIRED', 'Indiquez le motif du changement (3 à 500 caractères).');
    END IF;
    IF v_name IS NULL THEN
        RETURN private.campaign_refusal('INVALID_NAME', 'Le nom de l''émetteur compte de 3 à 40 caractères.');
    END IF;
    IF p ? 'hidden' AND jsonb_typeof(p->'hidden') IS DISTINCT FROM 'boolean' THEN
        RETURN private.campaign_refusal('INVALID_INPUT', 'Choisissez « proposé » ou « masqué ».');
    END IF;
    v_hidden := CASE WHEN p ? 'hidden' THEN (p->>'hidden')::boolean END;
    v_pos := CASE WHEN p ? 'position' THEN private.campaign_int(p->'position', 0, 1000) END;
    BEGIN
        IF v_id IS NULL THEN
            INSERT INTO public.campaign_senders (name, hidden, position)
            VALUES (v_name, COALESCE(v_hidden, false),
                    COALESCE(v_pos, (SELECT COALESCE(max(se.position), 0) + 1 FROM public.campaign_senders se)))
            RETURNING * INTO n;
        ELSE
            SELECT * INTO o FROM public.campaign_senders WHERE id = v_id FOR UPDATE;
            IF NOT FOUND THEN
                RETURN private.campaign_refusal('NOT_FOUND', 'Émetteur introuvable.');
            END IF;
            IF COALESCE(v_hidden, o.hidden) AND NOT o.hidden
               AND NOT EXISTS (SELECT 1 FROM public.campaign_senders se WHERE NOT se.hidden AND se.id <> o.id) THEN
                RETURN private.campaign_refusal('LAST_SENDER', 'Gardez au moins un émetteur proposé.');
            END IF;
            UPDATE public.campaign_senders
               SET name = v_name, hidden = COALESCE(v_hidden, o.hidden), position = COALESCE(v_pos, o.position), updated_at = now()
             WHERE id = v_id
            RETURNING * INTO n;
        END IF;
    EXCEPTION WHEN unique_violation THEN
        RETURN private.campaign_refusal('SENDER_EXISTS', 'Un émetteur porte déjà ce nom.');
    END;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, new_value, metadata)
    VALUES (v_actor, 'SUPERADMIN', 'CAMPAIGN_SENDER_SET', 'campaign_senders', n.id,
            CASE WHEN v_id IS NULL THEN NULL ELSE jsonb_build_object('name', o.name, 'hidden', o.hidden, 'position', o.position) END,
            jsonb_build_object('name', n.name, 'hidden', n.hidden, 'position', n.position),
            jsonb_build_object('reason', v_reason, 'session_id', p->>'session_id'));
    RETURN jsonb_build_object('ok', true, 'sender', jsonb_build_object('id', n.id, 'name', n.name, 'hidden', n.hidden, 'position', n.position));
END;
$$;
REVOKE ALL ON FUNCTION public.campaign_sender_set(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.campaign_sender_set(jsonb) TO service_role;

-- p : actor_id, session_id, device_key, reason, partner_id, sms_monthly (0 à 100 000). Super-administrateur.
CREATE OR REPLACE FUNCTION public.campaign_partner_quota_set(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_actor   uuid := public.try_uuid(p->>'actor_id');
    v_partner uuid := public.try_uuid(p->>'partner_id');
    v_quota   integer := private.campaign_int(p->'sms_monthly', 0, 100000);
    v_old     integer;
    v_reason  text;
    v_refusal jsonb;
BEGIN
    IF NOT private.campaign_is_superadmin(v_actor) THEN
        RETURN private.campaign_refusal('FORBIDDEN', 'Seul un super-administrateur accorde des SMS aux organisateurs.');
    END IF;
    v_refusal := private.campaign_identity_refusal(p, v_actor);
    IF v_refusal IS NOT NULL THEN
        RETURN v_refusal;
    END IF;
    v_reason := private.campaign_reason(p->'reason');
    IF v_reason IS NULL THEN
        RETURN private.campaign_refusal('REASON_REQUIRED', 'Indiquez le motif du changement (3 à 500 caractères).');
    END IF;
    IF v_partner IS NULL OR NOT EXISTS (SELECT 1 FROM public.partners pa WHERE pa.id = v_partner) THEN
        RETURN private.campaign_refusal('NOT_FOUND', 'Organisateur introuvable.');
    END IF;
    IF v_quota IS NULL THEN
        RETURN private.campaign_refusal('INVALID_QUOTA', 'Le quota va de 0 à 100 000 SMS par mois.');
    END IF;
    SELECT q.sms_monthly INTO v_old FROM public.campaign_partner_quotas q WHERE q.partner_id = v_partner FOR UPDATE;
    INSERT INTO public.campaign_partner_quotas (partner_id, sms_monthly, updated_at, updated_by)
    VALUES (v_partner, v_quota, now(), v_actor)
    ON CONFLICT (partner_id) DO UPDATE SET sms_monthly = EXCLUDED.sms_monthly, updated_at = now(), updated_by = v_actor;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, new_value, metadata)
    VALUES (v_actor, 'SUPERADMIN', 'CAMPAIGN_PARTNER_QUOTA_SET', 'campaign_partner_quotas', v_partner,
            jsonb_build_object('sms_monthly', COALESCE(v_old, 0)), jsonb_build_object('sms_monthly', v_quota),
            jsonb_build_object('reason', v_reason, 'session_id', p->>'session_id'));
    RETURN jsonb_build_object('ok', true, 'partner_id', v_partner, 'sms_monthly', v_quota);
END;
$$;
REVOKE ALL ON FUNCTION public.campaign_partner_quota_set(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.campaign_partner_quota_set(jsonb) TO service_role;

-- ============================================================================
-- EVENT VILLAGE — LOT « LÉGAL A » (1/6) : INFORMATIONS LÉGALES ET CONTRÔLE DE MISE EN LIGNE
-- ============================================================================
-- Décisions du chef de projet du 29/11/2026 (Q1, Q2, Q3, Q5, Q16, Q20 ; consigne du lot « Légal A ») :
--  - les informations de la société (raison sociale, forme, capital, siège, RCCM et greffe, NINEA, représentant légal,
--    directeur de la publication, email, téléphone, hébergeur et son pays, région de la base, récépissé CDP, adresse
--    « données personnelles ») deviennent des réglages « Informations légales », modifiables par le super-administrateur
--    seul, historisés ; les pages légales et les reçus les lisent ; un champ vide s'affiche « [à compléter] » ;
--  - réglages « Assujettie à la TVA » (non par défaut) et « Taux de TVA » (18) pour les reçus ;
--  - réglage « Textes validés par le juriste » (non par défaut) ;
--  - réglages qui masquent les paragraphes des fonctions pas encore livrées (abonnements payants : lot 13a ; mise en
--    avant payante : lot 13b) ;
--  - contrôle de mise en ligne (legal_launch_check) : refus tant que l'identité de l'exploitant exigée par la loi
--    n° 2008-08 (art. 5 et 10 : raison sociale, adresse, email, téléphone, RCCM ou NINEA) est incomplète, ou que les
--    textes ne sont pas validés. Le récépissé CDP est facultatif : jamais bloquant.
-- Table À PART de platform_settings : aucune fonction d'argent (finance_setting_set, fin_setting_valid) n'est recopiée.
-- Lecture et écriture par le rôle de service seulement (routes serveur) ; aucune lecture directe par anon ou authenticated.
-- Sans BEGIN ni COMMIT, rejouable (IF NOT EXISTS, ON CONFLICT DO NOTHING, CREATE OR REPLACE).
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.legal_settings (
    key TEXT PRIMARY KEY CHECK (key ~ '^legal\.[a-z_]+$'),
    value TEXT NOT NULL DEFAULT '' CHECK (char_length(value) <= 500),
    updated_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.legal_settings_history (
    id BIGSERIAL PRIMARY KEY,
    key TEXT NOT NULL,
    old_value TEXT,
    new_value TEXT NOT NULL,
    changed_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
    changed_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS legal_settings_history_key_idx ON public.legal_settings_history (key, changed_at DESC);

ALTER TABLE public.legal_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.legal_settings_history ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.legal_settings FROM PUBLIC, anon, authenticated;
REVOKE ALL ON TABLE public.legal_settings_history FROM PUBLIC, anon, authenticated;
REVOKE ALL ON SEQUENCE public.legal_settings_history_id_seq FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON TABLE public.legal_settings TO service_role;
GRANT SELECT ON TABLE public.legal_settings_history TO service_role;

-- Historique : une ligne par changement de valeur (jamais pour une valeur identique)
CREATE OR REPLACE FUNCTION private.legal_settings_log()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    IF TG_OP = 'UPDATE' AND NEW.value IS NOT DISTINCT FROM OLD.value THEN
        RETURN NEW;
    END IF;
    INSERT INTO public.legal_settings_history (key, old_value, new_value, changed_by, changed_at)
    VALUES (NEW.key, CASE WHEN TG_OP = 'UPDATE' THEN OLD.value END, NEW.value, NEW.updated_by, now());
    RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION private.legal_settings_log() FROM PUBLIC, anon, authenticated, service_role;

DROP TRIGGER IF EXISTS trg_legal_settings_log ON public.legal_settings;
CREATE TRIGGER trg_legal_settings_log
    AFTER UPDATE ON public.legal_settings
    FOR EACH ROW EXECUTE FUNCTION private.legal_settings_log();

-- Valeurs à l'installation : tout est vide (« [à compléter] » à l'écran), sauf l'adresse « données personnelles »
-- (décision Q20), la TVA (non, 18 %) et les interrupteurs (non)
INSERT INTO public.legal_settings (key, value) VALUES
    ('legal.raison_sociale', ''),
    ('legal.forme', ''),
    ('legal.capital', ''),
    ('legal.siege', ''),
    ('legal.rccm', ''),
    ('legal.greffe', ''),
    ('legal.ninea', ''),
    ('legal.representant', ''),
    ('legal.directeur_publication', ''),
    ('legal.email', ''),
    ('legal.telephone', ''),
    ('legal.hebergeur', ''),
    ('legal.hebergeur_adresse', ''),
    ('legal.hebergeur_telephone', ''),
    ('legal.hebergeur_pays', ''),
    ('legal.region_base', ''),
    ('legal.cdp_recepisse', ''),
    ('legal.email_donnees', 'donnees@eventvillage.sn'),
    ('legal.tva_assujettie', 'false'),
    ('legal.tva_taux', '18'),
    ('legal.textes_valides', 'false'),
    ('legal.afficher_abonnements', 'false'),
    ('legal.afficher_mise_en_avant', 'false')
ON CONFLICT (key) DO NOTHING;

-- Modification par le super-administrateur actif seul (même contrôle que finance_setting_set). Valeur nettoyée des
-- espaces de tête et de fin ; booléens 'true' ou 'false' ; taux de 0 à 100 ; emails au format courant.
CREATE OR REPLACE FUNCTION public.legal_setting_set(p_actor uuid, p_key text, p_value text)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v text := btrim(COALESCE(p_value, ''));
BEGIN
    IF p_key IS NULL OR NOT EXISTS (SELECT 1 FROM public.legal_settings s WHERE s.key = p_key) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'UNKNOWN_KEY', 'message', 'Réglage inconnu.');
    END IF;
    IF p_actor IS NULL OR NOT EXISTS (
        SELECT 1 FROM public.user_roles r JOIN public.users u ON u.id = r.user_id
         WHERE r.user_id = p_actor AND r.role = 'SUPERADMIN' AND u.status = 'ACTIF'
    ) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'FORBIDDEN', 'message', 'Seul un super-administrateur actif peut modifier les informations légales.');
    END IF;
    IF char_length(v) > 500 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_VALUE', 'message', 'Texte trop long : 500 caractères au plus.');
    END IF;
    IF p_key IN ('legal.tva_assujettie', 'legal.textes_valides', 'legal.afficher_abonnements', 'legal.afficher_mise_en_avant')
       AND v NOT IN ('true', 'false') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_VALUE', 'message', 'Choisissez Oui ou Non.');
    END IF;
    IF p_key = 'legal.tva_taux' AND (v !~ '^[0-9]{1,2}([.,][0-9]{1,2})?$' OR replace(v, ',', '.')::numeric > 100) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_VALUE', 'message', 'Taux de TVA : un nombre de 0 à 100.');
    END IF;
    IF p_key IN ('legal.email', 'legal.email_donnees') AND v <> '' AND v !~* '^[^@\s]+@[^@\s]+\.[a-z]{2,}$' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_VALUE', 'message', 'Adresse email invalide.');
    END IF;
    IF p_key = 'legal.tva_taux' THEN
        v := replace(v, ',', '.');
    END IF;
    UPDATE public.legal_settings SET value = v, updated_by = p_actor, updated_at = now() WHERE key = p_key;
    RETURN jsonb_build_object('ok', true, 'key', p_key, 'value', v);
END;
$$;
REVOKE ALL ON FUNCTION public.legal_setting_set(uuid, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.legal_setting_set(uuid, text, text) TO service_role;

-- Contrôle de mise en ligne : { ok, missing: [libellés] }. Identité de l'exploitant (loi n° 2008-08, art. 5 et 10) et
-- validation des textes par le juriste. Le récépissé CDP n'y est pas (facultatif, décision du 29/11).
CREATE OR REPLACE FUNCTION public.legal_launch_check()
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_missing text[] := ARRAY[]::text[];
    v jsonb;
BEGIN
    SELECT jsonb_object_agg(s.key, btrim(s.value)) INTO v FROM public.legal_settings s;
    v := COALESCE(v, '{}'::jsonb);
    IF COALESCE(v->>'legal.raison_sociale', '') = '' THEN v_missing := array_append(v_missing, 'Nom ou raison sociale'::text); END IF;
    IF COALESCE(v->>'legal.siege', '') = '' THEN v_missing := array_append(v_missing, 'Adresse du siège'::text); END IF;
    IF COALESCE(v->>'legal.email', '') = '' THEN v_missing := array_append(v_missing, 'Email de contact'::text); END IF;
    IF COALESCE(v->>'legal.telephone', '') = '' THEN v_missing := array_append(v_missing, 'Téléphone'::text); END IF;
    IF COALESCE(v->>'legal.rccm', '') = '' AND COALESCE(v->>'legal.ninea', '') = '' THEN
        v_missing := array_append(v_missing, 'RCCM ou NINEA'::text);
    END IF;
    IF COALESCE(v->>'legal.textes_valides', 'false') <> 'true' THEN
        v_missing := array_append(v_missing, 'Textes validés par le juriste'::text);
    END IF;
    RETURN jsonb_build_object('ok', cardinality(v_missing) = 0, 'missing', to_jsonb(v_missing));
END;
$$;
REVOKE ALL ON FUNCTION public.legal_launch_check() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.legal_launch_check() TO service_role;

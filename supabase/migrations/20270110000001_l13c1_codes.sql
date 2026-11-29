-- ============================================================================
-- EVENT VILLAGE — LOT 13c-1 (parrainage des prestataires), migration 1 sur 3 : côté des commissions et codes
-- ============================================================================
-- Décisions du client du 28/11 :
--  - un même achat peut rapporter au parrain de l'acheteur ET au parrain de l'organisatrice qui vend : chaque commission
--    porte son côté (BUYER : parrainage de l'acheteur, règle d'origine ; SELLER : parrainage de la prestataire qui vend) ;
--  - les nouveaux codes de parrainage n'ont plus aucun lien avec le numéro de téléphone ; les anciens codes et liens
--    continuent de marcher.
--
--  1. referral_commissions.side (BUYER par défaut : toutes les commissions existantes sont du côté de l'acheteur) et deux
--     clés d'unicité sur les commissions d'origine (kind COMMISSION, replaces_id NULL, annulées comprises) :
--       uq_referral_commissions_side    (payment_id, side, generation) : une N1 et une N2 au plus par côté ;
--       uq_referral_commissions_sponsor (payment_id, sponsor_id)       : jamais deux commissions au même parrain pour un
--                                                                        même paiement, quel que soit le côté ;
--     les lignes de remplacement (prorata d'un remboursement, replaces_id posé) et les régularisations restent libres ;
--  2. public.referral_code_aliases : ancien code tiré du numéro (EV-<chiffres>) → compte ; RLS active, aucune règle, fermée
--     à la REST ; un ancien lien reste reconnu, mais le code montré au compte est le nouveau ;
--  3. public.referral_code_new() : « EV- » suivi de six caractères tirés au hasard (gen_random_uuid, tirage sans biais par
--     rejet) dans 23456789ABCDEFGHJKMNPQRSTUVWXYZ (ni 0, 1, I, L, O), au moins une lettre (jamais la forme des anciens
--     codes), libre parmi les codes et les alias ; 31^6 ≈ 887 millions de codes ;
--  4. set_referral_code_on_insert (recopie de 0011_referral_codes.sql:50-58, seule définition ; search_path posé par
--     20261031000001_functions_search_path.sql:20, gardé ici) : un nouveau compte reçoit referral_code_new() ; ligne
--     remplacée déclarée (tests/helpers/recopies-declarees.ts) ; generate_referral_code n'est plus appelée par personne ;
--  5. comptes existants : chaque code tiré du numéro (EV- suivi de chiffres seulement) passe dans les alias, puis le compte
--     reçoit un nouveau code ; rejouable (un code déjà remplacé n'a plus cette forme) ; les codes tirés de l'identifiant
--     du compte (numéro absent, lettres A-F) ne révèlent aucun numéro et restent tels quels ;
--  6. public.referral_code_resolve(p_code) : code (ou ancien code) → parrain : { found, sponsor_id, referral_status,
--     legacy, label } ; refusé (found false) pour un compte SUSPENDU ou SUPPRIME ; label = prénom et initiale du nom
--     (« Awa D. »), jamais pour un ancien code (tiré du numéro : sinon un numéro suffirait à lire un prénom) ; jamais le
--     numéro, jamais le nom complet ;
--     private.referral_person_label(prénom, nom) : « Awa D. » (prénom tel que saisi, espaces réduits, 40 caractères au
--     plus ; initiale du nom en capitale) ; NULL sans prénom.
-- Aucune écriture d'argent. Sans BEGIN ni COMMIT, rejouable. Fonctions publiques nouvelles au rôle de service seul ;
-- fonction private à aucun rôle de l'API.
-- ============================================================================


-- ----------------------------------------------------------------------------
-- 1. Côté de la commission et clés d'unicité
-- ----------------------------------------------------------------------------
ALTER TABLE public.referral_commissions ADD COLUMN IF NOT EXISTS side text NOT NULL DEFAULT 'BUYER';
ALTER TABLE public.referral_commissions DROP CONSTRAINT IF EXISTS referral_commissions_side_check;
ALTER TABLE public.referral_commissions ADD CONSTRAINT referral_commissions_side_check CHECK (side IN ('BUYER', 'SELLER'));
COMMENT ON COLUMN public.referral_commissions.side IS
    'Lot 13c-1 : BUYER = parrainage de l''acheteur (règle d''origine) ; SELLER = parrainage de la prestataire qui vend (relation CLIENT_TO_PRESTATAIRE du propriétaire de payments.partner_id).';

CREATE UNIQUE INDEX IF NOT EXISTS uq_referral_commissions_side
    ON public.referral_commissions (payment_id, side, generation)
    WHERE kind = 'COMMISSION' AND replaces_id IS NULL;
CREATE UNIQUE INDEX IF NOT EXISTS uq_referral_commissions_sponsor
    ON public.referral_commissions (payment_id, sponsor_id)
    WHERE kind = 'COMMISSION' AND replaces_id IS NULL;


-- ----------------------------------------------------------------------------
-- 2. Anciens codes (tirés du numéro), toujours reconnus
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.referral_code_aliases (
    code text PRIMARY KEY,
    user_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_referral_code_aliases_user ON public.referral_code_aliases (user_id);
ALTER TABLE public.referral_code_aliases ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.referral_code_aliases FROM PUBLIC, anon, authenticated;
GRANT ALL ON TABLE public.referral_code_aliases TO service_role;
COMMENT ON TABLE public.referral_code_aliases IS
    'Lot 13c-1 : ancien code de parrainage tiré du numéro (EV-<chiffres>), remplacé par un code tiré au hasard ; un ancien lien reste reconnu (referral_code_resolve), sans jamais montrer le prénom du titulaire.';


-- ----------------------------------------------------------------------------
-- 3. Nouveau code, sans lien avec le numéro
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.referral_code_new()
RETURNS text
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_alphabet constant text := '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
    v_bytes bytea;
    v_byte integer;
    v_body text;
    v_code text;
    i integer;
BEGIN
    FOR v_try IN 1..20 LOOP
        v_body := '';
        -- Octets aléatoires d'un uuid v4 (les octets 6 et 8 portent la version et la variante : écartés) ; un octet
        -- de 248 ou plus est rejeté (248 = 8 × 31) : chaque caractère a la même chance
        v_bytes := decode(replace(gen_random_uuid()::text, '-', ''), 'hex');
        FOR i IN 0..15 LOOP
            CONTINUE WHEN i IN (6, 8);
            v_byte := get_byte(v_bytes, i);
            CONTINUE WHEN v_byte >= 248;
            v_body := v_body || substr(v_alphabet, 1 + (v_byte % 31), 1);
            EXIT WHEN length(v_body) = 6;
        END LOOP;
        CONTINUE WHEN length(v_body) < 6 OR v_body !~ '[A-Z]';
        v_code := 'EV-' || v_body;
        IF NOT EXISTS (SELECT 1 FROM public.users WHERE referral_code = v_code)
           AND NOT EXISTS (SELECT 1 FROM public.referral_code_aliases WHERE code = v_code) THEN
            RETURN v_code;
        END IF;
    END LOOP;
    RAISE EXCEPTION 'Aucun code de parrainage libre après 20 essais.';
END;
$$;
REVOKE ALL ON FUNCTION public.referral_code_new() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.referral_code_new() TO service_role;
COMMENT ON FUNCTION public.referral_code_new() IS
    'Lot 13c-1 : code de parrainage EV-XXXXXX tiré au hasard (alphabet sans 0, 1, I, L, O ; au moins une lettre), libre parmi les codes et les anciens codes. Rôle de service seul.';


-- ----------------------------------------------------------------------------
-- 4. set_referral_code_on_insert (recopie de 0011_referral_codes.sql:50-58)
-- Changement : le code d'un nouveau compte vient de referral_code_new(), plus du numéro (ligne déclarée). Le search_path
-- posé par 20261031000001_functions_search_path.sql:20 est gardé dans la définition. Droits inchangés (CREATE OR REPLACE).
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.set_referral_code_on_insert()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public, extensions
AS $$
BEGIN
    IF NEW.referral_code IS NULL THEN
        NEW.referral_code := public.referral_code_new();
    END IF;
    RETURN NEW;
END;
$$;


-- ----------------------------------------------------------------------------
-- 5. Comptes existants : code tiré du numéro → alias, puis nouveau code (une instruction par compte)
-- ----------------------------------------------------------------------------
DO $$
DECLARE
    rec record;
BEGIN
    FOR rec IN SELECT id, referral_code FROM public.users WHERE referral_code ~ '^EV-[0-9]+$' ORDER BY id LOOP
        INSERT INTO public.referral_code_aliases (code, user_id) VALUES (rec.referral_code, rec.id)
        ON CONFLICT (code) DO NOTHING;
        UPDATE public.users SET referral_code = public.referral_code_new() WHERE id = rec.id;
    END LOOP;
END;
$$;


-- ----------------------------------------------------------------------------
-- 6. Code → parrain
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION private.referral_person_label(p_first text, p_last text)
RETURNS text
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
    SELECT CASE
        WHEN btrim(regexp_replace(COALESCE(p_first, ''), '\s+', ' ', 'g')) = '' THEN NULL
        ELSE left(btrim(regexp_replace(p_first, '\s+', ' ', 'g')), 40)
             || CASE WHEN btrim(COALESCE(p_last, '')) = '' THEN ''
                     ELSE ' ' || upper(left(btrim(p_last), 1)) || '.' END
    END;
$$;
REVOKE ALL ON FUNCTION private.referral_person_label(text, text) FROM PUBLIC, anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION public.referral_code_resolve(p_code text)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_code text := upper(btrim(COALESCE(p_code, '')));
    v_user uuid;
    v_legacy boolean := false;
    u record;
BEGIN
    IF v_code = '' OR length(v_code) > 64 THEN
        RETURN jsonb_build_object('found', false);
    END IF;
    SELECT id INTO v_user FROM public.users WHERE referral_code = v_code;
    IF v_user IS NULL THEN
        SELECT user_id INTO v_user FROM public.referral_code_aliases WHERE code = v_code;
        v_legacy := v_user IS NOT NULL;
    END IF;
    IF v_user IS NULL THEN
        RETURN jsonb_build_object('found', false);
    END IF;
    SELECT id, first_name, last_name, status::text AS status, referral_status::text AS referral_status
      INTO u FROM public.users WHERE id = v_user;
    IF NOT FOUND OR u.status IN ('SUSPENDU', 'SUPPRIME') THEN
        RETURN jsonb_build_object('found', false);
    END IF;
    RETURN jsonb_build_object(
        'found', true,
        'sponsor_id', u.id,
        'referral_status', COALESCE(u.referral_status, 'STANDARD'),
        'legacy', v_legacy,
        'label', CASE WHEN v_legacy THEN NULL ELSE private.referral_person_label(u.first_name, u.last_name) END);
END;
$$;
REVOKE ALL ON FUNCTION public.referral_code_resolve(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.referral_code_resolve(text) TO service_role;
COMMENT ON FUNCTION public.referral_code_resolve(text) IS
    'Lot 13c-1 : code ou ancien code de parrainage → { found, sponsor_id, referral_status, legacy, label } ; compte suspendu ou supprimé : found false ; label (prénom et initiale) jamais pour un ancien code tiré du numéro ; jamais de numéro. Rôle de service seul.';

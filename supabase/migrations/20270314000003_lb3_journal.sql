-- ============================================================================
-- Lot B3 (C1, 3 sur 3) — journal d'un compte supprimé : les noms très courts sont effacés aussi
-- (docs/c1-traces-rapport.md § 9)
--
-- Avant : le remplacement portait sur le TEXTE du JSON, valeurs true, false et null comprises. Un nom contenu dans l'un de
-- ces mots (« Fal » dans « false ») cassait la ligne et bloquait la suppression : le serveur l'écartait, il restait donc au
-- journal. Les noms de deux lettres (« Ba », « Sy ») n'étaient jamais cherchés.
-- Après : le remplacement se fait valeur par valeur, dans les chaînes seulement. true, false, null, les nombres et les noms
-- de champs ne peuvent plus être touchés. Un nom de deux ou trois lettres n'est remplacé qu'en mot entier (« Fal » n'abîme
-- ni « Falilou » ni « VALIDE ») ; à partir de quatre lettres, rien ne change.
--
-- Les termes arrivent écrits comme dans une valeur JSON (guillemets échappés), avant comme après ce lot : l'ancien code du
-- site marche avec cette fonction. L'inverse n'est pas vrai : appliquer cette migration AVANT de publier le nouveau code.
--
-- Aucune donnée touchée par la migration. Rejouable. Ni BEGIN ni COMMIT ; aucun SQL dynamique.
-- ============================================================================

-- Terme décodé : « Chez \"Awa\" » → « Chez "Awa" » ; un terme qui n'est pas du JSON valide est pris tel quel
CREATE OR REPLACE FUNCTION private.journal_term_text(p_term text)
RETURNS text
LANGUAGE plpgsql
IMMUTABLE
SET search_path = public
AS $$
BEGIN
    RETURN ('"' || p_term || '"')::jsonb #>> '{}';
EXCEPTION WHEN invalid_text_representation OR untranslatable_character THEN
    RETURN p_term;
END;
$$;
REVOKE ALL ON FUNCTION private.journal_term_text(text) FROM PUBLIC, anon, authenticated;

-- Terme en expression régulière : caractères spéciaux échappés ; trois caractères ou moins : mot entier seulement
CREATE OR REPLACE FUNCTION private.journal_term_pattern(p_term text)
RETURNS text
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
    SELECT CASE WHEN length(p_term) <= 3 THEN '(?<![[:alnum:]_])' || e.t || '(?![[:alnum:]_])' ELSE e.t END
      FROM (SELECT regexp_replace(p_term, '([.+*?^$()\[\]{}|\\])', '\\\1', 'g') AS t) e;
$$;
REVOKE ALL ON FUNCTION private.journal_term_pattern(text) FROM PUBLIC, anon, authenticated;

-- Valeur JSON dont les chaînes sont nettoyées, à toute profondeur. Un nombre de neuf chiffres ou plus qui contient un terme
-- (numéro de téléphone écrit sans guillemets) devient la chaîne « [anonymisé] » ; tout autre nombre reste.
CREATE OR REPLACE FUNCTION private.journal_scrub(p_value jsonb, p_pattern text)
RETURNS jsonb
LANGUAGE plpgsql
IMMUTABLE
SET search_path = public
AS $$
BEGIN
    IF p_value IS NULL OR p_pattern IS NULL THEN
        RETURN p_value;
    END IF;
    CASE jsonb_typeof(p_value)
        WHEN 'string' THEN
            RETURN to_jsonb(regexp_replace(p_value #>> '{}', p_pattern, '[anonymisé]', 'gi'));
        WHEN 'number' THEN
            RETURN CASE WHEN length(p_value #>> '{}') >= 9 AND (p_value #>> '{}') ~* p_pattern THEN to_jsonb('[anonymisé]'::text) ELSE p_value END;
        WHEN 'object' THEN
            RETURN COALESCE((SELECT jsonb_object_agg(e.key, private.journal_scrub(e.value, p_pattern)) FROM jsonb_each(p_value) e), '{}'::jsonb);
        WHEN 'array' THEN
            RETURN COALESCE((SELECT jsonb_agg(private.journal_scrub(e.value, p_pattern) ORDER BY e.ordinality)
                               FROM jsonb_array_elements(p_value) WITH ORDINALITY e), '[]'::jsonb);
        ELSE
            RETURN p_value;
    END CASE;
END;
$$;
REVOKE ALL ON FUNCTION private.journal_scrub(jsonb, text) FROM PUBLIC, anon, authenticated;

-- p = { user_id, phones[], names[] } → { ok, rows } : même contrat qu'avant (recopie de 20261111000003_lot9quater_droits.sql,
-- dernière définition) ; numéros et adresses : trois caractères au moins ; noms : deux au moins.
CREATE OR REPLACE FUNCTION public.audit_logs_pseudonymize(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user   uuid := public.try_uuid(p->>'user_id');
    v_unique text;
    v_all    text;
    v_linked integer := 0;
    v_other  integer := 0;
BEGIN
    IF v_user IS NULL THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_INPUT');
    END IF;
    SELECT string_agg(regexp_replace(t, '([.+*?^$()\[\]{}|\\])', '\\\1', 'g'), '|')
      INTO v_unique
      FROM (SELECT btrim(x) AS t FROM jsonb_array_elements_text(COALESCE(p->'phones', '[]'::jsonb)) AS x) s
     WHERE length(t) >= 3;
    SELECT string_agg(private.journal_term_pattern(t), '|')
      INTO v_all
      FROM (SELECT btrim(x) AS t FROM jsonb_array_elements_text(COALESCE(p->'phones', '[]'::jsonb)) AS x
            UNION ALL
            SELECT btrim(private.journal_term_text(x)) FROM jsonb_array_elements_text(COALESCE(p->'names', '[]'::jsonb)) AS x) s
     WHERE length(t) >= 2;

    UPDATE public.audit_logs l
       SET old_value  = CASE WHEN v_all IS NULL OR l.old_value IS NULL THEN l.old_value
                             ELSE private.journal_scrub(l.old_value, '(' || v_all || ')') END,
           new_value  = CASE WHEN v_all IS NULL OR l.new_value IS NULL THEN l.new_value
                             ELSE private.journal_scrub(l.new_value, '(' || v_all || ')') END,
           metadata   = CASE WHEN v_all IS NULL THEN l.metadata
                             ELSE private.journal_scrub(l.metadata, '(' || v_all || ')') END,
           ip_address = NULL,
           user_agent = NULL
     WHERE l.user_id = v_user OR l.object_id = v_user;
    GET DIAGNOSTICS v_linked = ROW_COUNT;

    IF v_unique IS NOT NULL THEN
        UPDATE public.audit_logs l
           SET old_value = CASE WHEN l.old_value IS NULL THEN NULL
                                ELSE private.journal_scrub(l.old_value, '(' || v_unique || ')') END,
               new_value = CASE WHEN l.new_value IS NULL THEN NULL
                                ELSE private.journal_scrub(l.new_value, '(' || v_unique || ')') END,
               metadata  = private.journal_scrub(l.metadata, '(' || v_unique || ')')
         WHERE (l.user_id IS DISTINCT FROM v_user AND l.object_id IS DISTINCT FROM v_user)
           AND (COALESCE(l.old_value::text, '') ~* v_unique OR COALESCE(l.new_value::text, '') ~* v_unique
                OR l.metadata::text ~* v_unique);
        GET DIAGNOSTICS v_other = ROW_COUNT;
    END IF;
    RETURN jsonb_build_object('ok', true, 'rows', v_linked + v_other);
END;
$$;
REVOKE ALL ON FUNCTION public.audit_logs_pseudonymize(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.audit_logs_pseudonymize(jsonb) TO service_role;

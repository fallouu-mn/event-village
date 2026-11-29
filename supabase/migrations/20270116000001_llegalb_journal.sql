-- ============================================================================
-- EVENT VILLAGE — LOT « LÉGAL B » (1/5) : JOURNAL SANS PROFIL EN CLAIR APRÈS UNE ANONYMISATION (écart G8)
-- ============================================================================
-- Deux chemins écrivaient l'ancien profil d'un compte anonymisé dans audit_logs, APRÈS le nettoyage du journal
-- (audit_logs_pseudonymize, appelé en tête de l'anonymisation) :
--  1. la ligne ANONYMIZE_USER : old_value = profil d'origine (téléphone, email, prénom, nom) — lib/admin/admin.service.ts ;
--  2. le déclencheur trg_audit_users (0002_functions.sql:393, AFTER UPDATE OF role, status, referral_status) : le passage
--     du compte en SUPPRIME recopie la ligne entière du compte (old_value et new_value : téléphone, email, nom, ville,
--     photo…) avec action UPDATE, object_type users.
-- Ce fichier :
--  - public.audit_user_row_minimal(jsonb) : ne garde d'une ligne de compte que l'identifiant, le rôle, le statut et le
--    statut de parrainage ;
--  - corrige les lignes DÉJÀ écrites par les anonymisations passées (comptes au statut SUPPRIME) : ANONYMIZE_USER
--    (old_value réduit à l'identifiant et au statut) et UPDATE de users de ces comptes (old_value et new_value réduits).
--    Le reste du journal n'est pas touché.
-- L'anonymisation elle-même n'écrit plus le profil (lib/admin/admin.service.ts) et réduit, à sa fin, les lignes du
-- déclencheur (public.account_anonymize_personal, migration 3/5). Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

CREATE OR REPLACE FUNCTION public.audit_user_row_minimal(p_row jsonb)
RETURNS jsonb
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
    SELECT CASE WHEN p_row IS NULL OR jsonb_typeof(p_row) <> 'object' THEN p_row
                ELSE jsonb_strip_nulls(jsonb_build_object('id', p_row->'id', 'role', p_row->'role', 'status', p_row->'status',
                                                          'referral_status', p_row->'referral_status')) END;
$$;
REVOKE ALL ON FUNCTION public.audit_user_row_minimal(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.audit_user_row_minimal(jsonb) TO service_role;

-- Anonymisations passées : ligne ANONYMIZE_USER, ancien profil réduit à l'identifiant et au statut
UPDATE public.audit_logs
   SET old_value = jsonb_strip_nulls(jsonb_build_object('id', old_value->'id', 'status', old_value->'status'))
 WHERE action = 'ANONYMIZE_USER'
   AND jsonb_typeof(old_value) = 'object'
   AND EXISTS (SELECT 1 FROM jsonb_object_keys(old_value) AS k(key) WHERE k.key NOT IN ('id', 'status'));

-- Anonymisations passées : lignes du déclencheur sur le compte anonymisé (statut SUPPRIME), réduites
UPDATE public.audit_logs a
   SET old_value = public.audit_user_row_minimal(a.old_value),
       new_value = public.audit_user_row_minimal(a.new_value)
 WHERE a.object_type = 'users'
   AND a.action IN ('INSERT', 'UPDATE', 'DELETE')
   AND a.object_id IN (SELECT u.id FROM public.users u WHERE u.status::text = 'SUPPRIME')
   AND (a.old_value IS DISTINCT FROM public.audit_user_row_minimal(a.old_value)
        OR a.new_value IS DISTINCT FROM public.audit_user_row_minimal(a.new_value));

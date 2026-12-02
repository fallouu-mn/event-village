-- ============================================================================
-- EVENT VILLAGE — CONTRE-VÉRIFICATION DU LOT 13a-1, migration 1/2 : les essais accordés avant le lot comptent
-- ============================================================================
-- Défaut D1 (docs/audit-13a1.md) : l'historique des essais (subscription_trial_grants, migration 20270125000001) part vide.
-- Les essais accordés avant le lot (activate_partner_trial du lot 6, à la première visite du tableau de bord) n'y sont
-- pas ; la règle « un essai par compte et par numéro » ne les voyait donc pas :
--  - le rattrapage de 20270125000002 (fiches VALIDE sans essai) ouvrait un essai à une seconde fiche d'un compte qui en
--    avait déjà eu un (partners.user_id n'est pas unique), ou à un compte dont le numéro avait déjà servi ;
--  - après le déploiement, la suppression d'un compte ancien (numéro effacé par l'anonymisation) laissait son numéro
--    libre pour un nouvel essai.
-- Ce fichier :
--  1. inscrit chaque essai déjà commencé et absent de l'historique (compte, empreinte du numéro tant que le compte le porte
--     encore, durée accordée, date de début) ;
--  2. retire l'essai en cours d'une fiche quand le même compte ou le même numéro a eu un essai plus ancien sur une autre
--     fiche (« le premier essai compte ») : essai ramené à zéro jour, refus noté dans l'historique, avis « essai
--     commencé » encore en attente annulé, journal. Une durée fixée par le super-administrateur pour cette fiche
--     (partners.trial_days) est respectée : rien n'est retiré.
-- Aucune table d'argent, aucune fonction redéfinie. Sans BEGIN ni COMMIT, rejouable (le second passage ne trouve plus rien).
-- ============================================================================

-- ── 1. Essais d'avant le lot, inscrits à l'historique ───────────────────────
INSERT INTO public.subscription_trial_grants (partner_id, user_id, phone_hash, days, refused, created_at)
SELECT pa.id, pa.user_id, private.subscription_phone_hash(pa.user_id),
       GREATEST(0, COALESCE(floor(extract(epoch FROM (pa.trial_ends_at - pa.trial_started_at)) / 86400), 0))::integer,
       false, pa.trial_started_at
  FROM public.partners pa
 WHERE pa.trial_started_at IS NOT NULL
   AND NOT EXISTS (SELECT 1 FROM public.subscription_trial_grants g WHERE g.partner_id = pa.id);

-- ── 2. Second essai d'un même compte ou d'un même numéro : retiré ───────────
-- Une seule instruction : toutes les parties lisent le même instantané (la liste des seconds essais ne bouge pas en route).
WITH second_trials AS (
    SELECT g.id AS grant_id, g.partner_id
      FROM public.subscription_trial_grants g
      JOIN public.partners pa ON pa.id = g.partner_id
     WHERE NOT g.refused
       AND pa.trial_days IS NULL
       AND pa.trial_started_at IS NOT NULL AND pa.trial_ends_at > now()
       AND EXISTS (SELECT 1 FROM public.subscription_trial_grants h
                    WHERE NOT h.refused AND h.partner_id IS DISTINCT FROM g.partner_id
                      AND (h.created_at, h.id) < (g.created_at, g.id)
                      AND (h.user_id = g.user_id OR (g.phone_hash IS NOT NULL AND h.phone_hash = g.phone_hash)))
), refused AS (
    UPDATE public.subscription_trial_grants g SET refused = true, days = 0
      FROM second_trials s WHERE g.id = s.grant_id
    RETURNING g.id
), ended AS (
    UPDATE public.partners pa SET trial_ends_at = pa.trial_started_at, updated_at = now()
      FROM second_trials s WHERE pa.id = s.partner_id
    RETURNING pa.id
), notices AS (
    UPDATE public.notification_outbox o SET status = 'CANCELLED', reason = 'TRIAL_NOT_GRANTED',
           reason_detail = 'Essai déjà accordé à ce compte ou à ce numéro sur une autre fiche (contre-vérification du lot 13a-1).'
      FROM second_trials s
     WHERE o.status = 'PENDING' AND o.idempotency_key LIKE 'TRIAL_STARTED:' || s.partner_id::text || '%'
    RETURNING o.id
)
INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, metadata)
SELECT NULL, 'SYSTEM', 'SUBSCRIPTION_TRIAL_WITHDRAWN', 'partners', s.partner_id,
       jsonb_build_object('reason', 'essai déjà accordé à ce compte ou à ce numéro sur une autre fiche',
                          'source', '20270126000001_l13a1cv_essais',
                          'notices_cancelled', (SELECT count(*) FROM notices), 'grants_refused', (SELECT count(*) FROM refused),
                          'trials_ended', (SELECT count(*) FROM ended))
  FROM second_trials s;

-- ============================================================================
-- EVENT VILLAGE — LOT 13e, migration 04 : photos des pages publiques citées pour la purge du stockage
-- ============================================================================
-- Run rapide 1069 (f2acv-stockage-cite) : partner_media.image_url (migration 01 du lot) n'était pas lue par
-- storage_public_citations ; une purge des images non citées aurait pu effacer les photos d'une page publique.
--  1. storage_public_citations : recopie de 20261129000005_l11b_photos_citees.sql (dernière définition), chaque ligne
--     gardée dans le même ordre ; ajout : photos des pages publiques (partner_media.image_url) comptées comme citées.
--     partner_media.video_url n'est jamais une adresse du stockage (liens YouTube, TikTok, Instagram, Facebook).
-- Droits gardés (REVOKE et GRANT idempotents). Aucun BEGIN ni COMMIT ; rejouable.
-- ============================================================================

-- Recopie de 20261129000005_l11b_photos_citees.sql ; ajout : partner_media.image_url.
CREATE OR REPLACE FUNCTION public.storage_public_citations()
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT COALESCE(jsonb_agg(DISTINCT x.v ORDER BY x.v), '[]'::jsonb)
      FROM (
            SELECT e.image_url AS v FROM public.events e
            UNION ALL SELECT g FROM public.events e, unnest(e.gallery_urls) AS g
            UNION ALL SELECT s.image_url FROM public.public_event_state s
            UNION ALL SELECT i FROM public.halls h, unnest(h.images) AS i
            -- Lot 11b : photos des établissements (dossier venues/<partenaire>/)
            UNION ALL SELECT i FROM public.venues ve, unnest(ve.photos) AS i
            -- Lot 13e : photos des pages publiques des prestataires (partner_media, photos déposées)
            UNION ALL SELECT m.image_url FROM public.partner_media m
            UNION ALL SELECT i FROM public.products pr, unnest(pr.images) AS i
            UNION ALL SELECT pa.logo_url FROM public.partners pa
            UNION ALL SELECT pa.cover_url FROM public.partners pa
            UNION ALL SELECT pa.id_card_url FROM public.partners pa
            UNION ALL SELECT pa.business_doc_url FROM public.partners pa
            UNION ALL SELECT u.avatar_url FROM public.users u
           ) x
     WHERE x.v IS NOT NULL AND x.v LIKE '%public-images%'
$$;
REVOKE ALL ON FUNCTION public.storage_public_citations() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.storage_public_citations() TO service_role;

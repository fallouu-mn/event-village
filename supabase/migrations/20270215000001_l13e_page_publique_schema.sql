-- ============================================================================
-- EVENT VILLAGE — LOT 13e, migration 1/3 : page publique du prestataire (schéma)
-- ============================================================================
-- Décisions de Fallou du 08/12 (volet B) et réponses aux deux questions du lot :
--  - un compte garde UNE fiche partenaire, avec plusieurs activités (partner_activities, inchangée) : rien ne change
--    à l'argent (grand livre, soldes, retraits, abonnements), aucune table d'argent n'est écrite ni modifiée ici ;
--  - page publique /p/<nom-court> : nom court unique, choisi et modifiable, ancien nom gardé pour la redirection ;
--  - contact public facultatif, distinct du numéro et de l'adresse de l'inscription (jamais affichés) ;
--  - photos (dépôt existant, bucket public-images) et vidéos PAR LIEN seulement, limitées par offre (réglables) ;
--  - avis vérifiés : seule une personne dont le billet a été scanné à un événement du prestataire, après sa fin.
-- Toutes les tables nouvelles : RLS active, aucun droit pour anon et authenticated ; lectures et écritures par les
-- fonctions de la migration 2 (rôle de service). Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

-- ── 1. Fiche : nom court et informations publiques ──────────────────────────
ALTER TABLE public.partners ADD COLUMN IF NOT EXISTS slug text;
ALTER TABLE public.partners ADD COLUMN IF NOT EXISTS neighborhood text;
ALTER TABLE public.partners ADD COLUMN IF NOT EXISTS public_phone text;
ALTER TABLE public.partners ADD COLUMN IF NOT EXISTS public_email text;
ALTER TABLE public.partners ADD COLUMN IF NOT EXISTS public_hours text;
ALTER TABLE public.partners DROP CONSTRAINT IF EXISTS partners_l13e_public_values;
ALTER TABLE public.partners ADD CONSTRAINT partners_l13e_public_values CHECK (
    (slug IS NULL OR slug ~ '^[a-z0-9]([a-z0-9-]{1,38})[a-z0-9]$')
    AND (slug IS NULL OR slug !~ '--')
    AND (neighborhood IS NULL OR char_length(neighborhood) <= 80)
    AND (public_phone IS NULL OR public_phone ~ '^\+221[0-9]{9}$')
    AND (public_email IS NULL OR (char_length(public_email) <= 160 AND public_email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'))
    AND (public_hours IS NULL OR char_length(public_hours) <= 200));
CREATE UNIQUE INDEX IF NOT EXISTS uq_partners_slug_l13e ON public.partners (slug) WHERE slug IS NOT NULL;
COMMENT ON COLUMN public.partners.slug IS 'Lot 13e : nom court de la page publique /p/<slug> (unique, modifiable ; ancien nom dans partner_slug_history).';
COMMENT ON COLUMN public.partners.public_phone IS 'Lot 13e : téléphone professionnel PUBLIC, facultatif (jamais le numéro de l’inscription).';
COMMENT ON COLUMN public.partners.public_email IS 'Lot 13e : e-mail professionnel PUBLIC, facultatif (jamais l’adresse de l’inscription).';

-- ── 2. Anciens noms courts (redirection) ─────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.partner_slug_history (
    slug text PRIMARY KEY CHECK (slug ~ '^[a-z0-9]([a-z0-9-]{1,38})[a-z0-9]$'),
    partner_id uuid NOT NULL REFERENCES public.partners(id) ON DELETE CASCADE,
    replaced_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_partner_slug_history_partner ON public.partner_slug_history (partner_id);
ALTER TABLE public.partner_slug_history ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.partner_slug_history FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, DELETE ON TABLE public.partner_slug_history TO service_role;

-- ── 3. Photos et vidéos de la page ───────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.partner_media (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    partner_id uuid NOT NULL REFERENCES public.partners(id) ON DELETE CASCADE,
    kind text NOT NULL CHECK (kind IN ('PHOTO', 'VIDEO')),
    image_url text,
    video_provider text CHECK (video_provider IS NULL OR video_provider IN ('YOUTUBE', 'TIKTOK', 'INSTAGRAM', 'FACEBOOK')),
    video_url text,
    video_ref text,
    caption text CHECK (caption IS NULL OR char_length(caption) <= 120),
    position integer NOT NULL DEFAULT 0,
    created_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT partner_media_l13e_shape CHECK (
        (kind = 'PHOTO' AND image_url IS NOT NULL AND char_length(image_url) <= 600
             AND video_provider IS NULL AND video_url IS NULL AND video_ref IS NULL)
        OR (kind = 'VIDEO' AND image_url IS NULL AND video_provider IS NOT NULL AND video_url IS NOT NULL
             AND char_length(video_url) <= 400 AND video_ref IS NOT NULL AND video_ref ~ '^[A-Za-z0-9_.-]{1,80}$'))
);
CREATE INDEX IF NOT EXISTS idx_partner_media_partner ON public.partner_media (partner_id, kind, position, created_at);
ALTER TABLE public.partner_media ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.partner_media FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.partner_media TO service_role;

-- ── 4. Limites de photos et de vidéos par offre (réglées par le super-administrateur) ──
-- Une ligne par code d'offre ; sans abonnement en cours (abonnement facultatif, essai, expiré) : la ligne STARTER.
CREATE TABLE IF NOT EXISTS public.partner_media_limits (
    plan_code text PRIMARY KEY CHECK (plan_code IN ('STARTER', 'BUSINESS', 'PREMIUM')),
    max_photos integer NOT NULL CHECK (max_photos BETWEEN 0 AND 200),
    max_videos integer NOT NULL CHECK (max_videos BETWEEN 0 AND 50),
    updated_at timestamptz NOT NULL DEFAULT now(),
    updated_by uuid REFERENCES public.users(id) ON DELETE SET NULL
);
-- Valeurs par défaut de la consigne ; une valeur déjà réglée par le super-administrateur reste telle quelle au rejeu
INSERT INTO public.partner_media_limits (plan_code, max_photos, max_videos)
VALUES ('STARTER', 5, 1), ('BUSINESS', 15, 3), ('PREMIUM', 30, 10)
ON CONFLICT (plan_code) DO NOTHING;
ALTER TABLE public.partner_media_limits ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.partner_media_limits FROM PUBLIC, anon, authenticated;
GRANT SELECT, UPDATE ON TABLE public.partner_media_limits TO service_role;

-- ── 5. Avis vérifiés ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.partner_reviews (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    partner_id uuid NOT NULL REFERENCES public.partners(id) ON DELETE CASCADE,
    event_id uuid NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
    user_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    ticket_id uuid REFERENCES public.tickets(id) ON DELETE SET NULL,
    rating smallint NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment text CHECK (comment IS NULL OR char_length(comment) <= 500),
    status text NOT NULL DEFAULT 'VISIBLE' CHECK (status IN ('VISIBLE', 'MASQUE')),
    hidden_reason text CHECK (hidden_reason IS NULL OR char_length(hidden_reason) <= 300),
    hidden_by uuid REFERENCES public.users(id) ON DELETE SET NULL,
    hidden_at timestamptz,
    created_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT uq_partner_reviews_user_event UNIQUE (user_id, event_id)
);
CREATE INDEX IF NOT EXISTS idx_partner_reviews_partner ON public.partner_reviews (partner_id, status, created_at DESC);
ALTER TABLE public.partner_reviews ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.partner_reviews FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON TABLE public.partner_reviews TO service_role;

COMMENT ON TABLE public.partner_slug_history IS 'Lot 13e : anciens noms courts des pages publiques (redirection vers le nom actuel ; jamais repris par une autre fiche).';
COMMENT ON TABLE public.partner_media IS 'Lot 13e : photos (dépôt existant) et vidéos par lien (YouTube, TikTok, Instagram, Facebook) de la page publique.';
COMMENT ON TABLE public.partner_media_limits IS 'Lot 13e : nombre de photos et de vidéos par offre (STARTER aussi sans abonnement en cours).';
COMMENT ON TABLE public.partner_reviews IS 'Lot 13e : avis vérifiés (billet scanné, après l’événement), un par personne et par événement.';

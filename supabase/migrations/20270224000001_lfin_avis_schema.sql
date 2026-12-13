-- Lot « Finitions » (décision 1 et 2) — avis vérifiés des salles et des établissements, réponses des prestataires.
-- Modèle des avis vérifiés d'événements (partner_reviews, lot 13e) : un avis par réservation honorée ou commande
-- remise, 90 jours, 1 à 5 étoiles, 500 caractères, modération existante. Une réponse publique par avis, modifiable
-- 48 heures. Aucun montant : tables classées « non-argent » au registre des gardes.

CREATE TABLE IF NOT EXISTS public.venue_reviews (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    partner_id uuid NOT NULL REFERENCES public.partners(id) ON DELETE CASCADE,
    target_kind text NOT NULL CHECK (target_kind IN ('SALLE', 'ETABLISSEMENT')),
    hall_id uuid REFERENCES public.halls(id) ON DELETE CASCADE,
    venue_id uuid REFERENCES public.venues(id) ON DELETE CASCADE,
    user_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    hall_reservation_id uuid REFERENCES public.hall_reservations(id) ON DELETE SET NULL,
    table_reservation_id uuid REFERENCES public.table_reservations(id) ON DELETE SET NULL,
    order_id uuid REFERENCES public.orders(id) ON DELETE SET NULL,
    rating smallint NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment text CHECK (comment IS NULL OR char_length(comment) <= 500),
    status text NOT NULL DEFAULT 'VISIBLE' CHECK (status IN ('VISIBLE', 'MASQUE')),
    hidden_reason text CHECK (hidden_reason IS NULL OR char_length(hidden_reason) <= 300),
    hidden_by uuid REFERENCES public.users(id) ON DELETE SET NULL,
    hidden_at timestamptz,
    created_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT venue_reviews_target_chk CHECK (
        (target_kind = 'SALLE' AND hall_id IS NOT NULL AND venue_id IS NULL)
        OR (target_kind = 'ETABLISSEMENT' AND venue_id IS NOT NULL AND hall_id IS NULL)),
    CONSTRAINT venue_reviews_source_chk CHECK (
        (hall_reservation_id IS NOT NULL)::int + (table_reservation_id IS NOT NULL)::int
            + (order_id IS NOT NULL)::int = 1)
);
CREATE UNIQUE INDEX IF NOT EXISTS uq_venue_reviews_hall_reservation
    ON public.venue_reviews (hall_reservation_id) WHERE hall_reservation_id IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS uq_venue_reviews_table_reservation
    ON public.venue_reviews (table_reservation_id) WHERE table_reservation_id IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS uq_venue_reviews_order
    ON public.venue_reviews (order_id) WHERE order_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_venue_reviews_hall ON public.venue_reviews (hall_id, status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_venue_reviews_venue ON public.venue_reviews (venue_id, status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_venue_reviews_partner ON public.venue_reviews (partner_id, status, created_at DESC);
ALTER TABLE public.venue_reviews ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.venue_reviews FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON TABLE public.venue_reviews TO service_role;
COMMENT ON TABLE public.venue_reviews IS
    'Lot Finitions : avis vérifiés des salles (réservation payée et terminée) et des établissements (client venu ou commande remise), un par réservation ou commande, 90 jours.';

CREATE TABLE IF NOT EXISTS public.review_replies (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    partner_review_id uuid REFERENCES public.partner_reviews(id) ON DELETE CASCADE,
    venue_review_id uuid REFERENCES public.venue_reviews(id) ON DELETE CASCADE,
    partner_id uuid NOT NULL REFERENCES public.partners(id) ON DELETE CASCADE,
    author_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    body text NOT NULL CHECK (char_length(body) BETWEEN 1 AND 500),
    status text NOT NULL DEFAULT 'VISIBLE' CHECK (status IN ('VISIBLE', 'MASQUE')),
    hidden_reason text CHECK (hidden_reason IS NULL OR char_length(hidden_reason) <= 300),
    hidden_by uuid REFERENCES public.users(id) ON DELETE SET NULL,
    hidden_at timestamptz,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT review_replies_parent_chk CHECK (
        (partner_review_id IS NOT NULL)::int + (venue_review_id IS NOT NULL)::int = 1)
);
CREATE UNIQUE INDEX IF NOT EXISTS uq_review_replies_partner_review
    ON public.review_replies (partner_review_id) WHERE partner_review_id IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS uq_review_replies_venue_review
    ON public.review_replies (venue_review_id) WHERE venue_review_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_review_replies_partner ON public.review_replies (partner_id, status, created_at DESC);
ALTER TABLE public.review_replies ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.review_replies FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON TABLE public.review_replies TO service_role;
COMMENT ON TABLE public.review_replies IS
    'Lot Finitions : réponse publique du prestataire à un avis (événement ou lieu), une seule par avis, modifiable 48 heures, masquable par l''administration.';

-- ── Avis de notification : invitation à donner un avis et réponse à un avis (cloche et push seulement) ──
INSERT INTO public.notification_types (type, family, topic, channels, audience, suspended_policy, sync_only, admin_permission, night_policy)
VALUES
    ('VENUE_REVIEW_INVITE', 'OPTIONAL', 'AFTER_EVENT', ARRAY['IN_APP', 'PUSH'], 'CLIENT', 'BLOCK', FALSE, NULL, 'DEFER'),
    ('REVIEW_REPLY_RECEIVED', 'OPTIONAL', 'AFTER_EVENT', ARRAY['IN_APP', 'PUSH'], 'CLIENT', 'BLOCK', FALSE, NULL, 'DEFER')
ON CONFLICT (type) DO NOTHING;

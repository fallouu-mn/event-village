-- ============================================================================
-- EVENT VILLAGE — LOT 13a-1, migration 1/4 : offres modifiables, abonnements, essai, compte « abonnements »
-- ============================================================================
-- Décisions de Fallou (consigne du lot 13a-1, 01/12/2026) :
--  - trois offres : Starter 2 500 F par mois ou 7 500 F par trimestre ; Business 5 000 / 15 000 ; Premium 10 000 / 30 000 ;
--  - offres modifiables par le super-administrateur (nom, prix, texte, avantages, limites, ordre, visible ou masquée) ;
--    un changement de prix ne touche jamais un abonnement payé : le prix payé est figé dans l'abonnement ;
--  - essai gratuit de 60 jours par défaut, réglable (en général et pour un partenaire précis), une fois par compte et
--    par numéro ;
--  - tous les montants en francs CFA entiers.
-- Ce fichier :
--  1. subscription_plans : prix trimestriel, avantages, limites (événements et produits en ligne ; vide = illimité),
--     ordre d'affichage, offre conseillée ; montants entiers. `price` reste le prix MENSUEL (colonne existante, lue par
--     les paiements d'abonnement depuis le lot 2) et `is_active` dit si l'offre est visible ;
--  2. partner_subscriptions : une ligne par période (payée, offerte, ou changement d'offre au prorata), offre, prix
--     catalogue et montant payé figés, dates ; lecture par la partenaire elle-même seulement (RLS), écriture par les
--     fonctions de la base seulement ;
--  3. subscription_plan_changes (historique des modifications des offres), subscription_settings (durée de l'essai par
--     défaut), subscription_trial_grants (essais déjà accordés : compte et empreinte du numéro), subscription_reminders
--     (rappels déjà envoyés), partners.trial_days (durée de l'essai d'un partenaire précis) ;
--  4. grand livre : compte ABONNEMENT et écriture ABONNEMENT (positive). Toutes les lectures de solde et de ventes
--     filtrent le compte (ORGANISATEUR ou PARRAINAGE) : une écriture d'abonnement n'entre jamais dans un solde
--     retirable (les retraits n'acceptent que ces deux comptes, contrainte de withdrawals.account_kind) ;
--  5. les trois offres du cahier, créées si elles n'existent pas (jamais écrasées : une offre modifiée par le
--     super-administrateur reste telle quelle quand la migration est rejouée).
-- Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

-- ── 1. Offres ───────────────────────────────────────────────────────────────
ALTER TABLE public.subscription_plans
    ADD COLUMN IF NOT EXISTS price_quarterly numeric(12,2),
    ADD COLUMN IF NOT EXISTS benefits jsonb NOT NULL DEFAULT '[]'::jsonb,
    ADD COLUMN IF NOT EXISTS max_active_events integer,
    ADD COLUMN IF NOT EXISTS max_active_products integer,
    ADD COLUMN IF NOT EXISTS display_order integer NOT NULL DEFAULT 100,
    ADD COLUMN IF NOT EXISTS is_recommended boolean NOT NULL DEFAULT false,
    DROP CONSTRAINT IF EXISTS subscription_plans_l13a1_values,
    ADD CONSTRAINT subscription_plans_l13a1_values CHECK (
        price = trunc(price)
        AND (price_quarterly IS NULL OR (price_quarterly >= 0 AND price_quarterly = trunc(price_quarterly)))
        AND (max_active_events IS NULL OR max_active_events >= 0)
        AND (max_active_products IS NULL OR max_active_products >= 0)
        AND jsonb_typeof(benefits) = 'array');

-- ── 2. Réglage général : durée de l'essai par défaut ────────────────────────
CREATE TABLE IF NOT EXISTS public.subscription_settings (
    id boolean PRIMARY KEY DEFAULT true CHECK (id),
    trial_days integer NOT NULL DEFAULT 60 CHECK (trial_days BETWEEN 0 AND 365),
    updated_at timestamptz NOT NULL DEFAULT now(),
    updated_by uuid REFERENCES public.users(id) ON DELETE SET NULL
);
INSERT INTO public.subscription_settings (id) VALUES (true) ON CONFLICT (id) DO NOTHING;
ALTER TABLE public.subscription_settings ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.subscription_settings FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON TABLE public.subscription_settings TO service_role;

-- Durée de l'essai d'un partenaire précis (vide : durée par défaut, ou 90 jours pour un fondateur)
ALTER TABLE public.partners ADD COLUMN IF NOT EXISTS trial_days integer;
ALTER TABLE public.partners DROP CONSTRAINT IF EXISTS partners_trial_days_l13a1;
ALTER TABLE public.partners ADD CONSTRAINT partners_trial_days_l13a1 CHECK (trial_days IS NULL OR trial_days BETWEEN 0 AND 365);

-- ── 3. Abonnements : une ligne par période ──────────────────────────────────
-- kind : PAYE (période payée), CHANGEMENT (passage à une offre supérieure, payé au prorata des jours restants),
-- OFFERT (période offerte par le super-administrateur : fondatrice, geste ; motif obligatoire).
-- La période en cours est celle où starts_at <= maintenant < COALESCE(replaced_at, ends_at) ; replaced_at marque la
-- fin anticipée d'une période remplacée par un changement d'offre. Limites figées au paiement (la plus généreuse de
-- l'offre figée et de l'offre actuelle s'applique : jamais moins que ce qui a été payé).
CREATE TABLE IF NOT EXISTS public.partner_subscriptions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    partner_id uuid NOT NULL REFERENCES public.partners(id) ON DELETE RESTRICT,
    plan_id uuid REFERENCES public.subscription_plans(id) ON DELETE SET NULL,
    plan_code text NOT NULL,
    plan_name text NOT NULL,
    period text NOT NULL CHECK (period IN ('MONTHLY', 'QUARTERLY', 'OFFERT')),
    period_days integer NOT NULL CHECK (period_days BETWEEN 1 AND 3660),
    kind text NOT NULL CHECK (kind IN ('PAYE', 'CHANGEMENT', 'OFFERT')),
    list_price numeric(12,2) NOT NULL CHECK (list_price >= 0 AND list_price = trunc(list_price)),
    amount_paid numeric(12,2) NOT NULL CHECK (amount_paid >= 0 AND amount_paid = trunc(amount_paid)),
    max_active_events integer CHECK (max_active_events IS NULL OR max_active_events >= 0),
    max_active_products integer CHECK (max_active_products IS NULL OR max_active_products >= 0),
    starts_at timestamptz NOT NULL,
    ends_at timestamptz NOT NULL,
    replaced_at timestamptz,
    replaced_by uuid REFERENCES public.partner_subscriptions(id) ON DELETE RESTRICT,
    payment_id uuid UNIQUE REFERENCES public.payments(id) ON DELETE RESTRICT,
    granted_by uuid REFERENCES public.users(id) ON DELETE SET NULL,
    reason text,
    created_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT partner_subscriptions_dates CHECK (ends_at > starts_at AND (replaced_at IS NULL OR replaced_at >= starts_at)),
    CONSTRAINT partner_subscriptions_origin CHECK (
        (kind IN ('PAYE', 'CHANGEMENT') AND payment_id IS NOT NULL AND amount_paid > 0)
        OR (kind = 'OFFERT' AND payment_id IS NULL AND amount_paid = 0 AND reason IS NOT NULL))
);
CREATE INDEX IF NOT EXISTS idx_partner_subscriptions_partner ON public.partner_subscriptions (partner_id, ends_at);
ALTER TABLE public.partner_subscriptions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.partner_subscriptions FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.partner_subscriptions TO authenticated;
GRANT ALL ON TABLE public.partner_subscriptions TO service_role;
DROP POLICY IF EXISTS partner_subscriptions_own_read ON public.partner_subscriptions;
CREATE POLICY partner_subscriptions_own_read ON public.partner_subscriptions
    FOR SELECT TO authenticated
    USING (EXISTS (SELECT 1 FROM public.partners pa WHERE pa.id = partner_id AND pa.user_id = auth.uid()));

-- ── 4. Historique des modifications des offres ──────────────────────────────
CREATE TABLE IF NOT EXISTS public.subscription_plan_changes (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    plan_id uuid REFERENCES public.subscription_plans(id) ON DELETE SET NULL,
    plan_code text NOT NULL,
    actor_id uuid REFERENCES public.users(id) ON DELETE SET NULL,
    before_value jsonb,
    after_value jsonb NOT NULL,
    reason text,
    created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_subscription_plan_changes_plan ON public.subscription_plan_changes (plan_id, created_at DESC);
ALTER TABLE public.subscription_plan_changes ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.subscription_plan_changes FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT ON TABLE public.subscription_plan_changes TO service_role;

-- ── 5. Essais déjà accordés : un essai par compte et par numéro ─────────────
-- Empreinte sha256 du numéro (9 chiffres) : l'essai reste refusé à un numéro même après la suppression et
-- l'anonymisation d'un compte, sans garder le numéro lui-même.
CREATE TABLE IF NOT EXISTS public.subscription_trial_grants (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    partner_id uuid REFERENCES public.partners(id) ON DELETE SET NULL,
    user_id uuid REFERENCES public.users(id) ON DELETE SET NULL,
    phone_hash text,
    days integer NOT NULL CHECK (days >= 0),
    refused boolean NOT NULL DEFAULT false,
    created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_subscription_trial_grants_user ON public.subscription_trial_grants (user_id);
CREATE INDEX IF NOT EXISTS idx_subscription_trial_grants_phone ON public.subscription_trial_grants (phone_hash);
ALTER TABLE public.subscription_trial_grants ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.subscription_trial_grants FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT ON TABLE public.subscription_trial_grants TO service_role;

-- ── 6. Rappels déjà envoyés (J-7, J-3, fin) : jamais deux fois ──────────────
CREATE TABLE IF NOT EXISTS public.subscription_reminders (
    partner_id uuid NOT NULL REFERENCES public.partners(id) ON DELETE CASCADE,
    ends_at timestamptz NOT NULL,
    step text NOT NULL CHECK (step IN ('J7', 'J3', 'FIN')),
    kind text NOT NULL CHECK (kind IN ('ESSAI', 'OFFRE')),
    created_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (partner_id, ends_at, step)
);
ALTER TABLE public.subscription_reminders ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.subscription_reminders FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT ON TABLE public.subscription_reminders TO service_role;

-- ── 7. Grand livre : compte ABONNEMENT ──────────────────────────────────────
ALTER TABLE public.finance_ledger
    DROP CONSTRAINT IF EXISTS finance_ledger_account_kind_check,
    ADD CONSTRAINT finance_ledger_account_kind_check CHECK (account_kind IN ('ORGANISATEUR', 'PARRAINAGE', 'ABONNEMENT')),
    DROP CONSTRAINT IF EXISTS finance_ledger_entry_type_check,
    ADD CONSTRAINT finance_ledger_entry_type_check CHECK (entry_type IN ('VENTE', 'REMBOURSEMENT', 'RETRAIT', 'RETRAIT_ANNULE',
        'COMMISSION', 'COMMISSION_ANNULEE', 'REGULARISATION', 'COMPENSATION_CREANCE', 'ABONNEMENT')),
    DROP CONSTRAINT IF EXISTS finance_ledger_sign,
    ADD CONSTRAINT finance_ledger_sign CHECK (
        (entry_type IN ('VENTE', 'RETRAIT_ANNULE', 'COMMISSION', 'ABONNEMENT') AND amount > 0)
        OR (entry_type NOT IN ('VENTE', 'RETRAIT_ANNULE', 'COMMISSION', 'ABONNEMENT') AND amount < 0)),
    DROP CONSTRAINT IF EXISTS finance_ledger_abonnement_l13a1,
    ADD CONSTRAINT finance_ledger_abonnement_l13a1 CHECK ((account_kind = 'ABONNEMENT') = (entry_type = 'ABONNEMENT'));

-- ── 8. Les trois offres du cahier (créées si absentes, jamais écrasées) ─────
CREATE OR REPLACE FUNCTION private.subscription_plans_initial()
RETURNS integer
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_count integer;
BEGIN
    INSERT INTO public.subscription_plans (code, name, description, price, price_quarterly, billing_period, features, benefits,
                                           max_active_events, max_active_products, display_order, is_recommended, is_active)
    VALUES
        ('STARTER', 'Starter', 'Pour lancer votre activité et vendre vos premiers billets.', 2500, 7500, 'MONTHLY', '{}'::jsonb,
         '["Votre page professionnelle", "Jusqu’à 3 événements ou offres en ligne", "Jusqu’à 30 produits au catalogue", "Statistiques de vos ventes"]'::jsonb,
         3, 30, 1, false, true),
        ('BUSINESS', 'Business', 'Pour les organisateurs et établissements réguliers.', 5000, 15000, 'MONTHLY', '{}'::jsonb,
         '["Tout ce que propose Starter", "Jusqu’à 10 événements ou offres en ligne", "Jusqu’à 150 produits au catalogue", "Statistiques détaillées par jour"]'::jsonb,
         10, 150, 2, true, true),
        ('PREMIUM', 'Premium', 'Pour les grandes structures et les salles très actives.', 10000, 30000, 'MONTHLY', '{}'::jsonb,
         '["Tout ce que propose Business", "Événements et offres en ligne sans limite", "Produits au catalogue sans limite", "Accompagnement prioritaire"]'::jsonb,
         NULL, NULL, 3, false, true)
    ON CONFLICT (code) DO NOTHING;
    GET DIAGNOSTICS v_count = ROW_COUNT;
    RETURN v_count;
END;
$$;
REVOKE ALL ON FUNCTION private.subscription_plans_initial() FROM PUBLIC, anon, authenticated, service_role;
SELECT private.subscription_plans_initial();

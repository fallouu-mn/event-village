-- ============================================================================
-- EVENT VILLAGE — SEED DATA (DONNÉES INITIALES)
-- ============================================================================
-- Description : Données de référence, packs d'abonnement, configuration
--               des taux de parrainage selon le CDC V3.0.
-- ============================================================================

-- 1. OFFRES DES PARTENAIRES (STARTER, BUSINESS, PREMIUM)
-- Lot 13a-1 : prix du cahier (§26 : 2 500 / 7 500, 5 000 / 15 000, 10 000 / 30 000 F), avantages et limites ; mêmes
-- valeurs que la migration 20270125000001_l13a1_offres.sql (qui crée les offres sur un projet neuf). Lot « Ajustements du
-- cahier des charges » (décision du 05/12, 20270210000001_lcdc_abonnement_facultatif.sql) : plus aucune limite d'événements
-- ni de produits, lignes « Jusqu’à … » retirées, comme le fait private.subscription_plans_unlimited.
INSERT INTO subscription_plans (code, name, description, price, price_quarterly, billing_period, features, benefits,
                                max_active_events, max_active_products, display_order, is_recommended, is_active)
VALUES
    ('STARTER', 'Starter', 'Pour lancer votre activité et vendre vos premiers billets.', 2500, 7500, 'MONTHLY', '{}'::jsonb,
     '["Votre page professionnelle", "Statistiques de vos ventes"]'::jsonb,
     NULL, NULL, 1, false, true),
    ('BUSINESS', 'Business', 'Pour les organisateurs et établissements réguliers.', 5000, 15000, 'MONTHLY', '{}'::jsonb,
     '["Tout ce que propose Starter", "Statistiques détaillées par jour"]'::jsonb,
     NULL, NULL, 2, true, true),
    ('PREMIUM', 'Premium', 'Pour les grandes structures et les salles très actives.', 10000, 30000, 'MONTHLY', '{}'::jsonb,
     '["Tout ce que propose Business", "Événements et offres en ligne sans limite", "Produits au catalogue sans limite", "Accompagnement prioritaire"]'::jsonb,
     NULL, NULL, 3, false, true)
ON CONFLICT (code) DO UPDATE SET
    name = EXCLUDED.name,
    description = EXCLUDED.description,
    price = EXCLUDED.price,
    price_quarterly = EXCLUDED.price_quarterly,
    features = EXCLUDED.features,
    benefits = EXCLUDED.benefits,
    max_active_events = EXCLUDED.max_active_events,
    max_active_products = EXCLUDED.max_active_products,
    display_order = EXCLUDED.display_order,
    is_recommended = EXCLUDED.is_recommended,
    is_active = EXCLUDED.is_active;

-- 2. CONFIGURATION DES TAUX DE PARRAINAGE SELON LE CAHIER DES CHARGES V3.0
-- Client standard -> Client : N1 = 5%, N2 = 2%, Durée = 12 mois
-- Client standard -> Prestataire : N1 = 7%, N2 = 2%, Durée = 24 mois
-- Ambassadeur -> Client : N1 = 7%, N2 = 2%, Durée = 24 mois
-- Ambassadeur -> Prestataire : N1 = 10%, N2 = 3%, Durée = 36 mois

INSERT INTO referral_config (sponsor_status, referral_type, rate_n1, rate_n2, duration_months, is_active)
VALUES
    ('STANDARD', 'CLIENT_TO_CLIENT', 5.00, 2.00, 12, TRUE),
    ('STANDARD', 'CLIENT_TO_PRESTATAIRE', 7.00, 2.00, 24, TRUE),
    ('AMBASSADEUR', 'CLIENT_TO_CLIENT', 7.00, 2.00, 24, TRUE),
    ('AMBASSADEUR', 'CLIENT_TO_PRESTATAIRE', 10.00, 3.00, 36, TRUE)
ON CONFLICT (sponsor_status, referral_type) DO UPDATE SET
    rate_n1 = EXCLUDED.rate_n1,
    rate_n2 = EXCLUDED.rate_n2,
    duration_months = EXCLUDED.duration_months,
    is_active = EXCLUDED.is_active;

-- Note : Le compte Superadministrateur (numéro initial : 773780756)
-- est initialisé automatiquement avec role = 'SUPERADMIN' lors de sa
-- première connexion / inscription via le trigger handle_new_user().

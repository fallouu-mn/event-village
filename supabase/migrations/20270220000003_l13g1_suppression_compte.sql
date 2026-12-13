-- Lot 13g-1 (décision 7) — suppression du compte par son titulaire : objet OTP dédié.
-- Même geste que 20261108000004_lot9_compte.sql:25-27, 'ACCOUNT_DELETION' ajouté à la liste.
-- Hors ACCOUNT_OTP_PURPOSES côté code : ce code n'ouvre aucune session et ne vaut que pour la suppression.

ALTER TABLE public.otp_codes DROP CONSTRAINT IF EXISTS otp_codes_purpose_check;
ALTER TABLE public.otp_codes ADD CONSTRAINT otp_codes_purpose_check
    CHECK (purpose IN ('LOGIN', 'REGISTER', 'PASSWORD_RESET', 'CONTROLLER_SETUP', 'WITHDRAWAL', 'PHONE_CHANGE', 'ACCOUNT_DELETION'));

-- Registre des types de notification : même ligne que les autres codes OTP synchrones (lot 9, ligne 32).
INSERT INTO public.notification_types (type, family, topic, channels, audience, suspended_policy, sync_only, admin_permission) VALUES
    ('OTP_ACCOUNT_DELETION', 'ESSENTIAL', NULL, ARRAY['SMS'], 'ANY', 'ALLOW', TRUE, NULL)
ON CONFLICT (type) DO NOTHING;

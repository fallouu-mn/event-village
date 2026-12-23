-- ============================================================================
-- Lot B3 (C1, 2 sur 3) — F5 à F11 : les colonnes internes sortent de la lecture directe ; règle sans effet de halls retirée
-- (docs/audit/c1-lecture-directe.md § 3 et § 4, étape 6)
--
-- Les règles RLS de ces tables ne changent pas : chacun lit toujours SES lignes, moins les colonnes internes. Aucun écran
-- ni aucune route du site ne lit ces tables avec la session d'une personne ; la clé du serveur (service_role) garde tout.
--
-- Un droit SELECT sur la table l'emporte sur un retrait par colonne : le droit de table est retiré, puis rendu colonne par
-- colonne (listes écrites en clair). CONSÉQUENCE : une colonne ajoutée plus tard à l'une de ces tables reste fermée tant
-- qu'un lot ne la donne pas, et un « select=* » avec une session y répond 42501.
--
-- Aucune donnée touchée. Rejouable. Ni BEGIN ni COMMIT ; aucun SQL dynamique.
-- ============================================================================


-- ----------------------------------------------------------------------------
-- 1. F5 : réservations de salle et de table (taux de commission, auteur de l'annulation, agent qui a encaissé)
-- ----------------------------------------------------------------------------
REVOKE SELECT ON TABLE public.hall_reservations FROM PUBLIC, anon, authenticated;
GRANT SELECT (
    id, hall_id, client_id, partner_id, start_date, end_date, start_time, end_time, total_amount, deposit_amount,
    balance_amount, moratorium_date, payment_status, status, notes, created_at, updated_at, booking_state,
    booking_mode, units, unit_price, price_amount, service_fee_rate, service_fee_amount, deposit_price,
    deposit_service_fee, paid_amount, refunded_amount, full_payment_required, balance_due_at, hold_expires_at,
    cancellation_policy, cancellation_terms, confirmed_at, cancel_origin, cancel_reason, cancelled_at,
    refund_percent, slot, retract_until
) ON TABLE public.hall_reservations TO anon, authenticated;

REVOKE SELECT ON TABLE public.table_reservations FROM PUBLIC, anon, authenticated;
GRANT SELECT (
    id, partner_id, table_id, zone_id, client_id, reservation_date, reservation_time, guest_count, deposit_amount,
    is_platform_payment, offline_payment_method, payment_status, status, special_requests, created_at, updated_at,
    venue_id, booking_state, slot_minutes, deposit_per_person, service_fee_rate, service_fee_amount, total_amount,
    paid_amount, refunded_amount, confirmation_mode, hold_expires_at, response_due_at, confirmed_at, arrived_at,
    absent_at, cancel_origin, cancel_reason, cancelled_at, refund_percent, onsite_amount, onsite_recorded_at, slot,
    short_code, client_coming_at
) ON TABLE public.table_reservations TO anon, authenticated;

-- Même nature sur les commandes (les autres colonnes internes y sont fermées depuis le lot 12d, colonne par colonne) :
--   commission_rate : le taux ;
--   partner_fault (contre-vérification, I-2) : jugement de l'équipe sur l'établissement, qui laissait aussi deviner le payeur ;
--   code_hash : empreinte du code de remise, comme F7 (le client lit son code par le site)
REVOKE SELECT (commission_rate, partner_fault, code_hash) ON TABLE public.orders FROM PUBLIC, anon, authenticated;


-- ----------------------------------------------------------------------------
-- 2. F6 : produits, lus par tout le monde (contrôle « réglementé » : qui, quand, choix de l'administration)
-- ----------------------------------------------------------------------------
-- Droits déjà donnés par colonne (20261224000005_l12c_cv_correctifs.sql) ; is_regulated et regulated_kind restent lisibles
REVOKE SELECT (regulated_admin, regulated_checked_by, regulated_checked_at) ON TABLE public.products FROM PUBLIC, anon, authenticated;


-- ----------------------------------------------------------------------------
-- 3. F7 : transferts de billets (empreinte du code de réception)
-- ----------------------------------------------------------------------------
REVOKE SELECT ON TABLE public.ticket_transfers FROM PUBLIC, anon, authenticated;
GRANT SELECT (
    id, ticket_id, from_user_id, to_user_id, to_phone_or_email, status, created_at, expires_at, claimed_at,
    cancelled_at, expired_at, declined_at
) ON TABLE public.ticket_transfers TO anon, authenticated;


-- ----------------------------------------------------------------------------
-- 4. F8 : historique d'un événement (auteur du changement)
-- ----------------------------------------------------------------------------
-- Table publiée en temps réel : le temps réel n'envoie que les colonnes lisibles, comme pour tickets
REVOKE SELECT ON TABLE public.event_status_history FROM PUBLIC, anon, authenticated;
GRANT SELECT (
    id, event_id, old_status, new_status, actor_role, reason, channel, txid, created_at
) ON TABLE public.event_status_history TO authenticated;


-- ----------------------------------------------------------------------------
-- 5. F9 : retraits (auteur du traitement) et commissions de parrainage (revenu net, montant avant plafond)
-- ----------------------------------------------------------------------------
REVOKE SELECT ON TABLE public.withdrawals FROM PUBLIC, anon, authenticated;
GRANT SELECT (
    id, user_id, gross_amount, fee_rate, fee_amount, net_amount, withdrawal_method, payment_details,
    external_reference, status, processed_at, rejection_reason, created_at, updated_at, account_kind, operator,
    phone_number, cashout_id, client_idempotency_key, otp_verified_at
) ON TABLE public.withdrawals TO anon, authenticated;

REVOKE SELECT ON TABLE public.referral_commissions FROM PUBLIC, anon, authenticated;
GRANT SELECT (
    id, sponsor_id, referred_id, generation, referral_type, payment_id, commission_rate, amount, status,
    available_at, paid_at, cancellation_reason, idempotency_key, created_at, updated_at, kind, regularizes_id,
    replaces_id, refund_id, paid_amount, cancelled_at, side
) ON TABLE public.referral_commissions TO anon, authenticated;


-- ----------------------------------------------------------------------------
-- 6. F10 : abonnements et mises en avant (super-administrateur qui a offert la période)
-- ----------------------------------------------------------------------------
REVOKE SELECT ON TABLE public.partner_subscriptions FROM PUBLIC, anon, authenticated;
GRANT SELECT (
    id, partner_id, plan_id, plan_code, plan_name, period, period_days, kind, list_price, amount_paid,
    max_active_events, max_active_products, starts_at, ends_at, replaced_at, replaced_by, payment_id, reason,
    created_at
) ON TABLE public.partner_subscriptions TO authenticated;

REVOKE SELECT ON TABLE public.promotion_orders FROM PUBLIC, anon, authenticated;
GRANT SELECT (
    id, partner_id, event_id, plan_id, plan_code, days, extra_days, start_day, end_day, kind, status, list_price,
    amount_paid, payment_id, reason, activated_at, stopped_at, stopped_code, created_at, updated_at
) ON TABLE public.promotion_orders TO authenticated;


-- ----------------------------------------------------------------------------
-- 7. F11 : anciennes demandes de promotion (notes et auteur de l'administration)
-- ----------------------------------------------------------------------------
REVOKE SELECT ON TABLE public.sponsored_promotions FROM PUBLIC, anon, authenticated;
GRANT SELECT (
    id, event_id, partner_id, status, requested_at, reviewed_at, start_date, end_date, created_at, updated_at
) ON TABLE public.sponsored_promotions TO anon, authenticated;


-- ----------------------------------------------------------------------------
-- 8. Étape 6 : règle de halls sans effet
-- ----------------------------------------------------------------------------
-- anon et authenticated n'ont plus SELECT sur halls depuis 20261210000001_cb3_lieux_publics.sql : la règle n'ouvrait rien.
-- La RLS reste active : sans règle, aucune ligne en lecture directe, même si un droit revenait par erreur.
DROP POLICY IF EXISTS "halls_read_public" ON public.halls;

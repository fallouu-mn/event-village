# Lot 13f-1 — Campagnes de messages (Event Village et organisateurs)

(rapport en cours de rédaction)

**Registres.** Tables classées non argent (`20270212000001_l13f1_campagnes_schema.sql`) : public.campaign_settings, public.campaign_senders, public.campaign_recipients, private.campaign_stop_key, public.campaign_stop_codes, public.campaign_partner_blocks, public.campaign_stop_events, public.campaign_partner_quotas. Recopies (`20270212000003_l13f1_recopies.sql`) : public.notification_outbox_claim (redéfinition d'argent inscrite, 2 lignes déclarées : tri, budget quotidien), public.notif_sms_optional_used (ajout seul), public.notification_preferences_get, public.notification_preference_set, public.notif_optional_consent_set (1 ligne déclarée chacune).

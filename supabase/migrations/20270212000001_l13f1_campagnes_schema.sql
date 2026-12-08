-- ============================================================================
-- EVENT VILLAGE — LOT 13f-1 (1/3) : CAMPAGNES DE MESSAGES — SCHÉMA
-- ============================================================================
-- Décisions de Fallou (07/12/2026) : campagnes d'Event Village (super-administrateur et administrateurs qui ont le droit
-- communications.manage) et campagnes des organisateurs vers leurs propres clients. Aucun second système d'envoi : chaque
-- message part par la boîte d'envoi existante (notif_enqueue, envoyeur unique, cloche, notification du téléphone, e-mail,
-- SMS), comme un avis FACULTATIF : il n'atteint que les personnes qui ont donné leur accord pour les avis facultatifs
-- (Légal B) et qui gardent le sujet activé, canal par canal. Les avis indispensables ne sont jamais touchés.
--  1. deux sujets facultatifs : EV_NEWS « Nouveautés d'Event Village », PARTNER_NEWS « Messages des organisateurs » ;
--  2. deux types d'avis : CAMPAIGN_EV, CAMPAIGN_PARTNER (cloche, notification du téléphone, e-mail, SMS ; reportés la nuit) ;
--  3. réglages des campagnes (une ligne) : plage d'envoi (9 h-20 h par défaut, bornée à 7 h-22 h, heure de Dakar), coût d'un
--     SMS, budget mensuel des SMS des campagnes, rythme d'envoi, campagnes d'un organisateur par semaine, mots interdits,
--     domaines des liens autorisés ;
--  4. émetteurs d'Event Village (liste réglable : ajouter, renommer, masquer) ;
--  5. campagnes : table existante complétée (sorte, organisateur, émetteur, texte du SMS, destinataires, états, horaires) ;
--  6. destinataires d'une campagne : une ligne par personne et par canal (clé primaire : jamais deux fois le même message à
--     la même personne pour une campagne) ;
--  7. désabonnement : codes courts signés (un par personne et par portée : Event Village, ou un organisateur), clé de
--     signature, journal des désabonnements, organisateurs coupés par une personne ;
--  8. quotas de SMS accordés aux organisateurs (0 par défaut).
-- Aucune table d'argent. Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

-- ── 1. Sujets facultatifs ────────────────────────────────────────────────────
ALTER TABLE public.notification_types DROP CONSTRAINT IF EXISTS notification_types_topic_chk;
ALTER TABLE public.notification_types ADD CONSTRAINT notification_types_topic_chk
    CHECK (topic IN ('REMINDERS', 'EVENT_UPDATES', 'PRO_ACTIVITY', 'SALES_SUMMARY', 'AFTER_EVENT', 'FAVORITES', 'EV_NEWS', 'PARTNER_NEWS'));

ALTER TABLE public.notification_preferences DROP CONSTRAINT IF EXISTS notification_preferences_topic_chk;
ALTER TABLE public.notification_preferences ADD CONSTRAINT notification_preferences_topic_chk
    CHECK (topic IN ('REMINDERS', 'EVENT_UPDATES', 'PRO_ACTIVITY', 'SALES_SUMMARY', 'AFTER_EVENT', 'FAVORITES', 'EV_NEWS', 'PARTNER_NEWS'));

-- ── 2. Registre des avis ─────────────────────────────────────────────────────
INSERT INTO public.notification_types (type, family, topic, channels, audience, suspended_policy, sync_only, admin_permission, night_policy) VALUES
    ('CAMPAIGN_EV',      'OPTIONAL', 'EV_NEWS',      ARRAY['IN_APP', 'PUSH', 'EMAIL', 'SMS'], 'ANY',    'BLOCK', FALSE, NULL, 'DEFER'),
    ('CAMPAIGN_PARTNER', 'OPTIONAL', 'PARTNER_NEWS', ARRAY['IN_APP', 'PUSH', 'EMAIL', 'SMS'], 'CLIENT', 'BLOCK', FALSE, NULL, 'DEFER')
ON CONFLICT (type) DO UPDATE SET family = EXCLUDED.family, topic = EXCLUDED.topic, channels = EXCLUDED.channels,
    audience = EXCLUDED.audience, suspended_policy = EXCLUDED.suspended_policy, sync_only = EXCLUDED.sync_only,
    admin_permission = EXCLUDED.admin_permission, night_policy = EXCLUDED.night_policy;

-- ── 3. Réglages des campagnes ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.campaign_settings (
    id                   boolean PRIMARY KEY DEFAULT true CHECK (id),
    window_start         integer NOT NULL DEFAULT 9,
    window_end           integer NOT NULL DEFAULT 20,
    sms_unit_cost        numeric(10,2) NOT NULL DEFAULT 20,
    sms_monthly_budget   numeric(12,2) NOT NULL DEFAULT 50000,
    batch_per_minute     integer NOT NULL DEFAULT 100,
    partner_weekly_limit integer NOT NULL DEFAULT 1,
    banned_words         text[] NOT NULL DEFAULT ARRAY['arnaque', 'escroc', 'connard', 'salope', 'encule', 'terroriste', 'hack',
                             'piratage', 'fake', 'voler', 'putain', 'merde', 'pute', 'batard', 'enfoire'],
    allowed_domains      text[] NOT NULL DEFAULT ARRAY['eventvillage.sn'],
    updated_at           timestamptz NOT NULL DEFAULT now(),
    updated_by           uuid REFERENCES public.users(id) ON DELETE SET NULL,
    CONSTRAINT campaign_settings_window_l13f1 CHECK (window_start >= 7 AND window_end <= 22 AND window_start < window_end),
    CONSTRAINT campaign_settings_cost_l13f1 CHECK (sms_unit_cost >= 0 AND sms_unit_cost <= 1000),
    CONSTRAINT campaign_settings_budget_l13f1 CHECK (sms_monthly_budget >= 0 AND sms_monthly_budget <= 100000000),
    CONSTRAINT campaign_settings_batch_l13f1 CHECK (batch_per_minute BETWEEN 10 AND 2000),
    CONSTRAINT campaign_settings_weekly_l13f1 CHECK (partner_weekly_limit BETWEEN 0 AND 20),
    CONSTRAINT campaign_settings_words_l13f1 CHECK (cardinality(banned_words) <= 500),
    CONSTRAINT campaign_settings_domains_l13f1 CHECK (cardinality(allowed_domains) <= 50)
);
INSERT INTO public.campaign_settings (id) VALUES (true) ON CONFLICT (id) DO NOTHING;
ALTER TABLE public.campaign_settings ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.campaign_settings FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT ON TABLE public.campaign_settings TO service_role;
COMMENT ON TABLE public.campaign_settings IS
    'Lot 13f-1 : réglages des campagnes (une ligne). Plage d''envoi en heures de Dakar [window_start, window_end), bornée à 7 h-22 h ; coût d''un SMS et budget mensuel des SMS des campagnes d''Event Village (F CFA) ; rythme (lignes mises en file par minute) ; campagnes d''un organisateur par 7 jours ; modération. Écrite par campaign_settings_set seulement (super-administrateur, motif, journal).';

-- ── 4. Émetteurs d'Event Village ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.campaign_senders (
    id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name       text NOT NULL CHECK (char_length(btrim(name)) BETWEEN 3 AND 40 AND name !~ '[[:cntrl:]]'),
    hidden     boolean NOT NULL DEFAULT false,
    position   integer NOT NULL DEFAULT 0,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS campaign_senders_name_l13f1 ON public.campaign_senders (lower(btrim(name)));
INSERT INTO public.campaign_senders (name, position)
SELECT s.name, s.position
  FROM (VALUES ('Event Village Info', 1), ('Event Village Actualités', 2), ('Event Village Promotion', 3),
               ('Event Village Sénégal', 4), ('Support officiel', 5)) AS s(name, position)
 WHERE NOT EXISTS (SELECT 1 FROM public.campaign_senders c WHERE lower(btrim(c.name)) = lower(s.name));
ALTER TABLE public.campaign_senders ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.campaign_senders FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT ON TABLE public.campaign_senders TO service_role;
COMMENT ON TABLE public.campaign_senders IS
    'Lot 13f-1 : émetteurs des campagnes d''Event Village (profils internes, cahier § 121). Masqué : plus proposé, gardé pour l''historique. Écrite par campaign_sender_set seulement.';

-- ── 5. Campagnes (table existante, complétée) ────────────────────────────────
ALTER TABLE public.campaigns ADD COLUMN IF NOT EXISTS kind text NOT NULL DEFAULT 'EV';
ALTER TABLE public.campaigns ADD COLUMN IF NOT EXISTS partner_id uuid REFERENCES public.partners(id) ON DELETE CASCADE;
ALTER TABLE public.campaigns ADD COLUMN IF NOT EXISTS sender_id uuid REFERENCES public.campaign_senders(id) ON DELETE SET NULL;
ALTER TABLE public.campaigns ADD COLUMN IF NOT EXISTS sms_text text;
ALTER TABLE public.campaigns ADD COLUMN IF NOT EXISTS audience jsonb NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE public.campaigns ADD COLUMN IF NOT EXISTS planned jsonb NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE public.campaigns ADD COLUMN IF NOT EXISTS sms_planned integer NOT NULL DEFAULT 0;
ALTER TABLE public.campaigns ADD COLUMN IF NOT EXISTS sms_unit_cost numeric(10,2);
ALTER TABLE public.campaigns ADD COLUMN IF NOT EXISTS confirmed_at timestamptz;
ALTER TABLE public.campaigns ADD COLUMN IF NOT EXISTS confirmed_by uuid REFERENCES public.users(id) ON DELETE SET NULL;
ALTER TABLE public.campaigns ADD COLUMN IF NOT EXISTS started_at timestamptz;
ALTER TABLE public.campaigns ADD COLUMN IF NOT EXISTS finished_at timestamptz;
ALTER TABLE public.campaigns ADD COLUMN IF NOT EXISTS paused_at timestamptz;
ALTER TABLE public.campaigns ADD COLUMN IF NOT EXISTS stopped_at timestamptz;
ALTER TABLE public.campaigns ADD COLUMN IF NOT EXISTS stopped_by uuid REFERENCES public.users(id) ON DELETE SET NULL;
ALTER TABLE public.campaigns ADD COLUMN IF NOT EXISTS stop_reason text;

-- Brouillons d'avant le lot (seul état jamais écrit par l'ancienne route) : public visé repris dans « audience »
UPDATE public.campaigns
   SET status = 'DRAFT'
 WHERE status NOT IN ('DRAFT', 'SCHEDULED', 'RUNNING', 'PAUSED', 'DONE', 'CANCELLED', 'SUSPENDED');
UPDATE public.campaigns
   SET audience = jsonb_build_object('type', CASE target_audience WHEN 'ALL_PARTNERS' THEN 'PARTNERS' WHEN 'AMBASSADORS' THEN 'AMBASSADORS'
                                                                  ELSE 'CLIENTS' END)
 WHERE audience = '{}'::jsonb;
UPDATE public.campaigns c
   SET sender_id = s.id
  FROM public.campaign_senders s
 WHERE c.sender_id IS NULL AND c.kind = 'EV' AND lower(btrim(s.name)) = lower(btrim(c.sender_profile));
UPDATE public.campaigns
   SET channels = ARRAY(SELECT DISTINCT x FROM unnest(channels) AS x WHERE x IN ('IN_APP', 'PUSH', 'EMAIL', 'SMS'))
 WHERE NOT (channels <@ ARRAY['IN_APP', 'PUSH', 'EMAIL', 'SMS']);
UPDATE public.campaigns SET channels = ARRAY['IN_APP'] WHERE cardinality(channels) = 0;

ALTER TABLE public.campaigns DROP CONSTRAINT IF EXISTS campaigns_kind_l13f1;
ALTER TABLE public.campaigns ADD CONSTRAINT campaigns_kind_l13f1
    CHECK (kind IN ('EV', 'PARTNER') AND ((kind = 'PARTNER') = (partner_id IS NOT NULL)));
ALTER TABLE public.campaigns DROP CONSTRAINT IF EXISTS campaigns_status_l13f1;
ALTER TABLE public.campaigns ADD CONSTRAINT campaigns_status_l13f1
    CHECK (status IN ('DRAFT', 'SCHEDULED', 'RUNNING', 'PAUSED', 'DONE', 'CANCELLED', 'SUSPENDED'));
ALTER TABLE public.campaigns DROP CONSTRAINT IF EXISTS campaigns_channels_l13f1;
ALTER TABLE public.campaigns ADD CONSTRAINT campaigns_channels_l13f1
    CHECK (cardinality(channels) BETWEEN 1 AND 4 AND channels <@ ARRAY['IN_APP', 'PUSH', 'EMAIL', 'SMS']);
ALTER TABLE public.campaigns DROP CONSTRAINT IF EXISTS campaigns_texts_l13f1;
ALTER TABLE public.campaigns ADD CONSTRAINT campaigns_texts_l13f1
    CHECK (char_length(title) <= 120 AND char_length(message) <= 2000 AND (sms_text IS NULL OR char_length(sms_text) <= 160)
           AND (stop_reason IS NULL OR char_length(stop_reason) <= 500));
ALTER TABLE public.campaigns DROP CONSTRAINT IF EXISTS campaigns_sms_text_l13f1;
ALTER TABLE public.campaigns ADD CONSTRAINT campaigns_sms_text_l13f1
    CHECK (status = 'DRAFT' OR NOT ('SMS' = ANY (channels)) OR sms_text IS NOT NULL);

CREATE INDEX IF NOT EXISTS idx_campaigns_kind_l13f1 ON public.campaigns (kind, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_campaigns_partner_l13f1 ON public.campaigns (partner_id, confirmed_at DESC) WHERE partner_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_campaigns_status_l13f1 ON public.campaigns (status) WHERE status IN ('SCHEDULED', 'RUNNING', 'PAUSED');

-- Plus aucune écriture directe : ni par un compte connecté (ancienne politique « admin »), ni par le rôle de service. Les
-- fonctions du lot écrivent (SECURITY DEFINER) ; le rôle de service lit.
DROP POLICY IF EXISTS "campaigns_admin_manage" ON public.campaigns;
ALTER TABLE public.campaigns ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.campaigns FROM PUBLIC, anon, authenticated;
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON TABLE public.campaigns FROM service_role;
GRANT SELECT ON TABLE public.campaigns TO service_role;
COMMENT ON TABLE public.campaigns IS
    'Lot 13f-1 : campagnes de messages. kind EV (Event Village, émetteur interne) ou PARTNER (un organisateur vers ses clients). États : DRAFT, SCHEDULED, RUNNING, PAUSED, DONE, CANCELLED, SUSPENDED (organisateur suspendu par le super-administrateur). Écrite par les fonctions campaign_* seulement.';

-- ── 6. Destinataires ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.campaign_recipients (
    campaign_id uuid NOT NULL REFERENCES public.campaigns(id) ON DELETE CASCADE,
    user_id     uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    channel     text NOT NULL CHECK (channel IN ('IN_APP', 'PUSH', 'EMAIL', 'SMS')),
    status      text NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'QUEUED', 'SENT', 'FAILED', 'SKIPPED', 'CANCELLED')),
    attempt     integer NOT NULL DEFAULT 0 CHECK (attempt BETWEEN 0 AND 1000),
    outbox_key  text,
    reason      text,
    sms_cost    numeric(10,2) NOT NULL DEFAULT 0,
    queued_at   timestamptz,
    done_at     timestamptz,
    created_at  timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (campaign_id, user_id, channel),
    CONSTRAINT campaign_recipients_queued_l13f1 CHECK (status <> 'QUEUED' OR outbox_key IS NOT NULL)
);
CREATE UNIQUE INDEX IF NOT EXISTS campaign_recipients_key_l13f1 ON public.campaign_recipients (outbox_key) WHERE outbox_key IS NOT NULL;
CREATE INDEX IF NOT EXISTS campaign_recipients_open_l13f1 ON public.campaign_recipients (status, campaign_id) WHERE status IN ('PENDING', 'QUEUED');
CREATE INDEX IF NOT EXISTS campaign_recipients_user_l13f1 ON public.campaign_recipients (user_id, campaign_id);
ALTER TABLE public.campaign_recipients ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.campaign_recipients FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT ON TABLE public.campaign_recipients TO service_role;
COMMENT ON TABLE public.campaign_recipients IS
    'Lot 13f-1 : destinataires d''une campagne, figés à la confirmation (accord, sujet activé, canal possible). Clé primaire (campagne, personne, canal) : jamais deux fois le même message à la même personne. attempt : rang de la mise en file (une mise en file annulée avant tout envoi, pause ou plage d''envoi, repart sous une clé nouvelle). Jamais lue par un organisateur (il ne voit que des nombres).';

-- ── 7. Désabonnement ─────────────────────────────────────────────────────────
-- Clé de signature des codes (jamais lue hors des fonctions du lot)
CREATE TABLE IF NOT EXISTS private.campaign_stop_key (
    singleton boolean PRIMARY KEY DEFAULT true CHECK (singleton),
    secret    bytea NOT NULL
);
INSERT INTO private.campaign_stop_key (singleton, secret) VALUES (true, extensions.gen_random_bytes(32))
ON CONFLICT (singleton) DO NOTHING;
REVOKE ALL ON TABLE private.campaign_stop_key FROM PUBLIC, anon, authenticated, service_role;

-- Code court : 8 caractères tirés au hasard et 2 caractères de signature (HMAC-SHA256 de la clé privée)
CREATE TABLE IF NOT EXISTS public.campaign_stop_codes (
    code       text PRIMARY KEY CHECK (code ~ '^[A-Za-z0-9]{10}$'),
    user_id    uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    scope      text NOT NULL CHECK (scope IN ('EV', 'PARTNER')),
    partner_id uuid REFERENCES public.partners(id) ON DELETE CASCADE,
    created_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT campaign_stop_codes_scope_l13f1 CHECK ((scope = 'PARTNER') = (partner_id IS NOT NULL))
);
CREATE UNIQUE INDEX IF NOT EXISTS campaign_stop_codes_ev_l13f1 ON public.campaign_stop_codes (user_id) WHERE scope = 'EV';
CREATE UNIQUE INDEX IF NOT EXISTS campaign_stop_codes_partner_l13f1 ON public.campaign_stop_codes (user_id, partner_id) WHERE scope = 'PARTNER';
ALTER TABLE public.campaign_stop_codes ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.campaign_stop_codes FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT ON TABLE public.campaign_stop_codes TO service_role;
COMMENT ON TABLE public.campaign_stop_codes IS
    'Lot 13f-1 : code du lien de désabonnement en un clic (/d/<code>), un par personne et par portée (Event Village, ou un organisateur). 8 caractères au hasard et 2 de signature : un code falsifié est refusé avant toute lecture.';

-- Organisateurs coupés par une personne (lien d'un message d'organisateur). Clé propre et unicité par un index, jamais par
-- une clé composée (compte, organisateur) : PostgREST prendrait la table pour une jonction entre users et partners, et tout
-- « partners?select=users(...) » deviendrait ambigu (PGRST201, liste des partenaires de l'administration en panne).
CREATE TABLE IF NOT EXISTS public.campaign_partner_blocks (
    id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id    uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    partner_id uuid NOT NULL REFERENCES public.partners(id) ON DELETE CASCADE,
    created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS campaign_partner_blocks_pair_l13f1 ON public.campaign_partner_blocks (user_id, partner_id);
ALTER TABLE public.campaign_partner_blocks ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.campaign_partner_blocks FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT ON TABLE public.campaign_partner_blocks TO service_role;
COMMENT ON TABLE public.campaign_partner_blocks IS
    'Lot 13f-1 : une personne ne reçoit plus les messages de CET organisateur (lien de désabonnement d''un message d''organisateur).';

-- Journal des désabonnements (et des retours en arrière)
CREATE TABLE IF NOT EXISTS public.campaign_stop_events (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    code        text NOT NULL REFERENCES public.campaign_stop_codes(code) ON DELETE CASCADE,
    user_id     uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    scope       text NOT NULL CHECK (scope IN ('EV', 'PARTNER')),
    partner_id  uuid REFERENCES public.partners(id) ON DELETE CASCADE,
    campaign_id uuid REFERENCES public.campaigns(id) ON DELETE SET NULL,
    action      text NOT NULL CHECK (action IN ('STOP', 'UNDO')),
    previous    jsonb,
    created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS campaign_stop_events_campaign_l13f1 ON public.campaign_stop_events (campaign_id, action);
CREATE INDEX IF NOT EXISTS campaign_stop_events_code_l13f1 ON public.campaign_stop_events (code, created_at DESC);
ALTER TABLE public.campaign_stop_events ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.campaign_stop_events FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT ON TABLE public.campaign_stop_events TO service_role;
COMMENT ON TABLE public.campaign_stop_events IS
    'Lot 13f-1 : désabonnements par lien (STOP) et retours en arrière (UNDO) ; previous garde les réglages d''avant pour le retour. campaign_id : dernière campagne reçue de cette portée (suivi « désabonnements » par campagne).';

-- ── 8. Quotas de SMS des organisateurs ───────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.campaign_partner_quotas (
    partner_id  uuid PRIMARY KEY REFERENCES public.partners(id) ON DELETE CASCADE,
    sms_monthly integer NOT NULL DEFAULT 0 CHECK (sms_monthly BETWEEN 0 AND 100000),
    updated_at  timestamptz NOT NULL DEFAULT now(),
    updated_by  uuid REFERENCES public.users(id) ON DELETE SET NULL
);
ALTER TABLE public.campaign_partner_quotas ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.campaign_partner_quotas FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT ON TABLE public.campaign_partner_quotas TO service_role;
COMMENT ON TABLE public.campaign_partner_quotas IS
    'Lot 13f-1 : SMS de campagne qu''un organisateur peut envoyer par mois (Dakar), accordés par le super-administrateur ; sans ligne : 0 (aucun SMS). Facturation : lot 13f-2.';

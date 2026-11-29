-- ============================================================================
-- EVENT VILLAGE — LOT « LÉGAL A » (3/6) : ACCEPTATIONS ENREGISTRÉES (écarts G2 et G3 de docs/legal/a-verifier.md)
-- ============================================================================
-- Consigne, point 4 :
--  - inscription client et partenaire : « J'accepte les conditions générales » et « J'ai 18 ans ou plus » (Q7) ;
--  - chaque paiement : acceptation de la version en vigueur (case une fois par version, jamais pré-cochée) ; billets et
--    tables d'un événement : accord exprès « Je comprends qu'il n'y a pas de droit de rétractation » (Q8) ;
--  - salles : « J'ai lu les conditions d'annulation » envoyée et enregistrée (G3) ;
--  - version acceptée, date et canal enregistrés (compte et paiement).
-- Une ligne par acceptation, jamais modifiée sauf pour y rattacher le paiement créé juste après (payment_id, une fois).
-- Écrite par le rôle de service seulement (routes serveur, après la session) ; aucune lecture directe par anon ou
-- authenticated. Aucune écriture d'argent : payments n'est que lue (clé étrangère, propriétaire du paiement).
-- Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.legal_acceptances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE RESTRICT,
    document_kind TEXT NOT NULL DEFAULT 'CONDITIONS' CHECK (document_kind = 'CONDITIONS'),
    version TEXT NOT NULL CHECK (version ~ '^[0-9]{1,3}\.[0-9]{1,3}$'),
    channel TEXT NOT NULL CHECK (channel IN ('INSCRIPTION', 'INSCRIPTION_PARTENAIRE', 'PAIEMENT', 'RESERVATION_SALLE')),
    target_type TEXT CHECK (target_type IS NULL OR target_type IN
        ('TICKET', 'EVENT_TABLE', 'HALL_RESERVATION', 'TABLE_RESERVATION', 'ORDER', 'SUBSCRIPTION')),
    target_id UUID,
    payment_id UUID REFERENCES public.payments(id) ON DELETE RESTRICT,
    age_confirmed BOOLEAN NOT NULL DEFAULT FALSE,
    no_withdrawal BOOLEAN NOT NULL DEFAULT FALSE,
    cancellation_terms_read BOOLEAN NOT NULL DEFAULT FALSE,
    accepted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT legal_acceptances_inscription_age CHECK (channel NOT IN ('INSCRIPTION', 'INSCRIPTION_PARTENAIRE') OR age_confirmed),
    CONSTRAINT legal_acceptances_salle CHECK (channel <> 'RESERVATION_SALLE' OR (cancellation_terms_read AND target_type = 'HALL_RESERVATION' AND target_id IS NOT NULL))
);
CREATE INDEX IF NOT EXISTS legal_acceptances_user_idx ON public.legal_acceptances (user_id, version);
CREATE INDEX IF NOT EXISTS legal_acceptances_payment_idx ON public.legal_acceptances (payment_id) WHERE payment_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS legal_acceptances_target_idx ON public.legal_acceptances (target_type, target_id) WHERE target_id IS NOT NULL;

ALTER TABLE public.legal_acceptances ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.legal_acceptances FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.legal_acceptances TO service_role;

-- Le compte a-t-il déjà accepté la version EN VIGUEUR des conditions (par n'importe quel canal) ?
CREATE OR REPLACE FUNCTION public.legal_has_accepted_current(p_user uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT EXISTS (
        SELECT 1 FROM public.legal_acceptances a
         WHERE a.user_id = p_user AND a.document_kind = 'CONDITIONS'
           AND a.version = public.legal_current_version('CONDITIONS')
           AND a.channel IN ('INSCRIPTION', 'INSCRIPTION_PARTENAIRE', 'PAIEMENT'));
$$;
REVOKE ALL ON FUNCTION public.legal_has_accepted_current(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.legal_has_accepted_current(uuid) TO service_role;

-- Enregistre une acceptation. p : user_id, channel, version (celle que l'écran a montrée), target_type, target_id,
-- age_confirmed, no_withdrawal, cancellation_terms_read. Refus nommé (jamais d'exception pour un refus attendu) :
--  - VERSION_OUTDATED : la version montrée n'est plus celle en vigueur (une nouvelle version vient de paraître) ;
--  - AGE_REQUIRED : inscription sans la confirmation des 18 ans ;
--  - NO_WITHDRAWAL_REQUIRED : paiement d'un billet ou d'une table d'un événement sans l'accord exprès ;
--  - TERMS_REQUIRED : paiement sans la version, alors que le compte n'a pas accepté la version en vigueur ;
--  - CANCELLATION_TERMS_REQUIRED : réservation de salle sans la lecture des conditions d'annulation.
-- Au paiement, la version est facultative si le compte a déjà accepté la version en vigueur (case une fois par
-- version) : la ligne enregistre alors cette version, avec l'accord exprès éventuel.
CREATE OR REPLACE FUNCTION public.legal_acceptance_record(p jsonb)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user uuid := NULLIF(p->>'user_id', '')::uuid;
    v_channel text := p->>'channel';
    v_shown text := NULLIF(btrim(COALESCE(p->>'version', '')), '');
    v_target text := NULLIF(p->>'target_type', '');
    v_target_id uuid := NULLIF(p->>'target_id', '')::uuid;
    v_age boolean := COALESCE((p->>'age_confirmed')::boolean, FALSE);
    v_nw boolean := COALESCE((p->>'no_withdrawal')::boolean, FALSE);
    v_cancel boolean := COALESCE((p->>'cancellation_terms_read')::boolean, FALSE);
    v_current text := public.legal_current_version('CONDITIONS');
    v_id uuid;
BEGIN
    IF v_user IS NULL OR NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = v_user) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'USER_NOT_FOUND', 'message', 'Compte introuvable.');
    END IF;
    IF v_current IS NULL THEN
        RAISE EXCEPTION USING ERRCODE = 'LG002', MESSAGE = 'Aucune version des conditions générales n''est publiée.';
    END IF;
    IF v_channel IN ('INSCRIPTION', 'INSCRIPTION_PARTENAIRE') THEN
        IF NOT v_age THEN
            RETURN jsonb_build_object('ok', false, 'code', 'AGE_REQUIRED', 'message', 'Confirmez que vous avez 18 ans ou plus.');
        END IF;
        -- Version montrée par l'écran (facultative : sans elle, la version en vigueur, celle du lien de la case)
        IF v_shown IS NOT NULL AND v_shown <> v_current THEN
            RETURN jsonb_build_object('ok', false, 'code', 'VERSION_OUTDATED', 'current_version', v_current,
                'message', 'Les conditions générales viennent de changer : relisez-les puis acceptez la nouvelle version.');
        END IF;
    ELSIF v_channel = 'PAIEMENT' THEN
        IF v_target IS NULL THEN
            RETURN jsonb_build_object('ok', false, 'code', 'TARGET_REQUIRED', 'message', 'Achat inconnu.');
        END IF;
        IF v_target IN ('TICKET', 'EVENT_TABLE') AND NOT v_nw THEN
            RETURN jsonb_build_object('ok', false, 'code', 'NO_WITHDRAWAL_REQUIRED',
                'message', 'Cochez « Je comprends qu''il n''y a pas de droit de rétractation » pour continuer.');
        END IF;
        IF v_shown IS NULL THEN
            IF NOT public.legal_has_accepted_current(v_user) THEN
                RETURN jsonb_build_object('ok', false, 'code', 'TERMS_REQUIRED', 'current_version', v_current,
                    'message', 'Acceptez les conditions générales pour continuer.');
            END IF;
        ELSIF v_shown <> v_current THEN
            RETURN jsonb_build_object('ok', false, 'code', 'VERSION_OUTDATED', 'current_version', v_current,
                'message', 'Les conditions générales viennent de changer : relisez-les puis acceptez la nouvelle version.');
        END IF;
    ELSIF v_channel = 'RESERVATION_SALLE' THEN
        IF NOT v_cancel THEN
            RETURN jsonb_build_object('ok', false, 'code', 'CANCELLATION_TERMS_REQUIRED',
                'message', 'Cochez « J''ai lu les conditions d''annulation » pour continuer.');
        END IF;
        IF v_target IS DISTINCT FROM 'HALL_RESERVATION' OR v_target_id IS NULL
           OR NOT EXISTS (SELECT 1 FROM public.hall_reservations h WHERE h.id = v_target_id AND h.client_id = v_user) THEN
            RETURN jsonb_build_object('ok', false, 'code', 'TARGET_REQUIRED', 'message', 'Réservation introuvable.');
        END IF;
    ELSE
        RETURN jsonb_build_object('ok', false, 'code', 'UNKNOWN_CHANNEL', 'message', 'Canal inconnu.');
    END IF;
    INSERT INTO public.legal_acceptances (user_id, version, channel, target_type, target_id, age_confirmed, no_withdrawal,
                                          cancellation_terms_read)
    VALUES (v_user, v_current, v_channel, v_target, v_target_id, v_age, v_nw, v_cancel)
    RETURNING id INTO v_id;
    RETURN jsonb_build_object('ok', true, 'id', v_id, 'version', v_current);
END;
$$;
REVOKE ALL ON FUNCTION public.legal_acceptance_record(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.legal_acceptance_record(jsonb) TO service_role;

-- Rattache le paiement créé juste après l'acceptation (une seule fois, paiement du même compte)
CREATE OR REPLACE FUNCTION public.legal_acceptance_link_payment(p_acceptance uuid, p_user uuid, p_payment uuid)
RETURNS boolean
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_rows integer;
BEGIN
    UPDATE public.legal_acceptances a
       SET payment_id = p_payment
     WHERE a.id = p_acceptance AND a.user_id = p_user AND a.channel = 'PAIEMENT' AND a.payment_id IS NULL
       AND EXISTS (SELECT 1 FROM public.payments py WHERE py.id = p_payment AND py.client_id = p_user);
    GET DIAGNOSTICS v_rows = ROW_COUNT;
    RETURN v_rows = 1;
END;
$$;
REVOKE ALL ON FUNCTION public.legal_acceptance_link_payment(uuid, uuid, uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.legal_acceptance_link_payment(uuid, uuid, uuid) TO service_role;

-- Une ligne d'acceptation ne se modifie que pour y rattacher son paiement, une fois ; jamais supprimée
CREATE OR REPLACE FUNCTION private.legal_acceptances_guard()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
    IF TG_OP = 'DELETE' THEN
        RAISE EXCEPTION USING ERRCODE = 'LG003', MESSAGE = 'Une acceptation des conditions ne se supprime pas.';
    END IF;
    IF OLD.payment_id IS NOT NULL OR NEW.payment_id IS NULL
       OR (NEW.id, NEW.user_id, NEW.document_kind, NEW.version, NEW.channel, NEW.target_type, NEW.target_id, NEW.age_confirmed,
           NEW.no_withdrawal, NEW.cancellation_terms_read, NEW.accepted_at)
          IS DISTINCT FROM
          (OLD.id, OLD.user_id, OLD.document_kind, OLD.version, OLD.channel, OLD.target_type, OLD.target_id, OLD.age_confirmed,
           OLD.no_withdrawal, OLD.cancellation_terms_read, OLD.accepted_at) THEN
        RAISE EXCEPTION USING ERRCODE = 'LG003', MESSAGE = 'Une acceptation des conditions ne se modifie pas.';
    END IF;
    RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION private.legal_acceptances_guard() FROM PUBLIC, anon, authenticated, service_role;
DROP TRIGGER IF EXISTS trg_legal_acceptances_guard ON public.legal_acceptances;
CREATE TRIGGER trg_legal_acceptances_guard
    BEFORE UPDATE OR DELETE ON public.legal_acceptances
    FOR EACH ROW EXECUTE FUNCTION private.legal_acceptances_guard();

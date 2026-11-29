-- ============================================================================
-- EVENT VILLAGE — LOT « LÉGAL B » (5/5) : GRAND LIVRE EN LECTURE SEULE HORS DU MOTEUR (écart G26)
-- ============================================================================
-- Décision du 29/11/2026 : le grand livre refuse la modification et la suppression, sauf par les fonctions prévues du
-- moteur financier ; durée de 10 ans.
-- Ce que fait le moteur aujourd'hui (relevé dans toutes les migrations) : il AJOUTE des écritures (fin_ledger_credit,
-- fin_ledger_debit, fin_ledger_compensate, withdrawal_request, cashout_fee_apply) et ne modifie qu'UNE colonne,
-- available_at (date de disponibilité), dans event_update (report d'un événement) et referral_commissions_realign. Il
-- ne supprime jamais.
-- Le déclencheur ci-dessous refuse donc, pour TOUT appelant (clé de service comprise) :
--  - toute suppression ;
--  - toute modification d'une autre colonne qu'available_at (montant, compte, type, clé, paiement…) ; seule exception,
--    l'antidatage de created_at des données de démonstration (réglage de session event_village.ledger_backdate, posé
--    par l'e2e du lot 12e-1 dans sa transaction ; inaccessible par l'API REST).
-- Aucune fonction du moteur n'est recopiée : leur comportement est inchangé (invariants financiers à 0).
-- Durée : 10 ans, sans purge. Le grand livre ne porte aucune donnée personnelle au-delà de l'identifiant d'un compte, et
-- les soldes en sont la somme : en effacer une ligne fausserait un solde. Les données personnelles des paiements de plus
-- de 10 ans sont effacées ailleurs (retention_money_anonymize, migration 4/5).
-- Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

CREATE OR REPLACE FUNCTION private.finance_ledger_frozen()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
    IF TG_OP = 'DELETE' THEN
        RAISE EXCEPTION USING ERRCODE = 'FL001', MESSAGE = 'Une écriture du grand livre ne se supprime pas.';
    END IF;
    -- Données de démonstration seulement (e2e du lot 12e-1, base locale, connexion directe) : event_village.ledger_backdate
    -- permet d'antidater created_at, jamais un montant ni une suppression. Réglage de session : l'API REST ne peut pas le
    -- poser (même précédent que event_village.order_flow).
    IF COALESCE(current_setting('event_village.ledger_backdate', true), '') = 'on'
       AND (to_jsonb(NEW) - 'available_at' - 'created_at') IS NOT DISTINCT FROM (to_jsonb(OLD) - 'available_at' - 'created_at') THEN
        RETURN NEW;
    END IF;
    IF (to_jsonb(NEW) - 'available_at') IS DISTINCT FROM (to_jsonb(OLD) - 'available_at') THEN
        RAISE EXCEPTION USING ERRCODE = 'FL001',
            MESSAGE = 'Une écriture du grand livre ne se modifie pas (seule sa date de disponibilité peut être décalée par le moteur).';
    END IF;
    RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION private.finance_ledger_frozen() FROM PUBLIC, anon, authenticated, service_role;

DROP TRIGGER IF EXISTS trg_finance_ledger_frozen ON public.finance_ledger;
CREATE TRIGGER trg_finance_ledger_frozen
    BEFORE UPDATE OR DELETE ON public.finance_ledger
    FOR EACH ROW EXECUTE FUNCTION private.finance_ledger_frozen();

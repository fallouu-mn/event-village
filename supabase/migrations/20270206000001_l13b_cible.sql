-- ============================================================================
-- EVENT VILLAGE — LOT 13b, migration 1/3 : cible de paiement « mise en avant »
-- ============================================================================
-- Nouvelle cible PROMOTION des paiements (mise en avant payante d'un événement dans le bandeau de l'accueil, lot 13b).
-- Valeur ajoutée SEULE dans ce fichier : une valeur ajoutée par ALTER TYPE … ADD VALUE ne peut pas être utilisée dans la
-- transaction qui l'ajoute (même règle que 20261109000002_lot9bis_transfert_statut.sql). Elle sert à partir de la
-- migration 2 (20270206000002_l13b_mise_en_avant.sql).
-- Horodatage : la consigne demandait 20270130…, mais le manifeste contient déjà 20270205000001 (lot « theme/animation ») ;
-- toute migration nouvelle doit être strictement au-dessus (CLAUDE.md, § 4).
-- Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

ALTER TYPE public.payment_target_enum ADD VALUE IF NOT EXISTS 'PROMOTION';

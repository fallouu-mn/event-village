/**
 * Lot 13-0 — registre des recopies déclarées (lu par tests/audit/lot13-0-recopies-generales.test.ts).
 *
 * Règle : à partir de 20261231 (lots 13 et suivants), une migration qui redéfinit une fonction déjà définie part de sa
 * DERNIÈRE définition et garde chacune de ses lignes (commentaires retirés, espaces réduits). Une ligne qui disparaît ou
 * change est inscrite ici, une entrée par ligne, et le lot la signale à son rapport (relu par sa contre-vérification).
 *
 *  - fichier : nom du fichier de migration qui contient la recopie (ex. 20270110000002_l13c1_commissions.sql) ;
 *  - fonction : schéma.nom (ex. public.calculate_referral_commissions) ;
 *  - ligneOrigine : la ligne de la définition précédente, recopiée telle quelle ;
 *  - nouvelleLigne : la ligne qui la remplace (elle doit être dans la recopie), ou null si la ligne est retirée exprès ;
 *    une ligne remplacée par plusieurs lignes : une entrée par nouvelle ligne, avec la même ligneOrigine ;
 *  - raison : obligatoire (non vide) pour les fonctions d'argent ; conseillée pour toutes.
 *
 * Une entrée qui ne correspond à aucune ligne perdue (fichier, fonction ou ligne introuvables) rend le test rouge.
 */
export type RecopieDeclaree = {
    fichier: string;
    fonction: string;
    ligneOrigine: string;
    nouvelleLigne: string | null;
    raison: string;
};

const L13C1_CODES = '20270110000001_l13c1_codes.sql';
const L13C1_INSCRIPTION = '20270110000002_l13c1_inscription.sql';
const L13C1_COMMISSIONS = '20270110000003_l13c1_commissions.sql';

export const RECOPIES_DECLAREES: readonly RecopieDeclaree[] = [
    // ── Lot 13c-1 (parrainage des prestataires) ──
    {
        fichier: L13C1_CODES,
        fonction: 'public.set_referral_code_on_insert',
        ligneOrigine: "NEW.referral_code := generate_referral_code(NEW.id, COALESCE(NEW.phone, ''));",
        nouvelleLigne: 'NEW.referral_code := public.referral_code_new();',
        raison: 'décision du client du 28/11 : le code d’un nouveau compte n’a plus aucun lien avec son numéro (tiré au hasard par referral_code_new) ; generate_referral_code (6 derniers chiffres du numéro) n’est plus appelée',
    },
    {
        fichier: L13C1_INSCRIPTION,
        fonction: 'private.notif_referral_signup',
        ligneOrigine: "'user_id', NEW.sponsor_id, 'data', '{}'::jsonb));",
        nouvelleLigne: "'user_id', NEW.sponsor_id,",
        raison: 'variante prestataire de REFERRAL_SIGNUP : la ligne est coupée en deux (destinataire inchangé)',
    },
    {
        fichier: L13C1_INSCRIPTION,
        fonction: 'private.notif_referral_signup',
        ligneOrigine: "'user_id', NEW.sponsor_id, 'data', '{}'::jsonb));",
        nouvelleLigne: "'data', CASE WHEN NEW.referral_type = 'CLIENT_TO_PRESTATAIRE' THEN jsonb_build_object('kind', 'PROVIDER') ELSE '{}'::jsonb END));",
        raison: 'variante prestataire de REFERRAL_SIGNUP (« Un prestataire s’est inscrit avec votre lien… ») : { kind: PROVIDER } pour une relation CLIENT_TO_PRESTATAIRE ; relation cliente : données vides comme avant ; jamais le nom ni le numéro du filleul',
    },
    {
        fichier: L13C1_COMMISSIONS,
        fonction: 'public.calculate_referral_commissions',
        ligneOrigine: "RAISE EXCEPTION 'calculate_referral_commissions : paiement % introuvable', p_payment_id;",
        nouvelleLigne: "RAISE EXCEPTION 'Paiement % introuvable : commissions de parrainage non calculées.', p_payment_id;",
        raison: 'même refus, écrit en phrase : tests/schema/design1b-mots.test.ts relit les messages de la dernière définition et refuse un identifiant dans une phrase (son exception est liée au fichier du lot 12a)',
    },
    {
        fichier: L13C1_COMMISSIONS,
        fonction: 'public.fin_referral_on_refund',
        ligneOrigine: 'ORDER BY generation, id FOR UPDATE',
        nouvelleLigne: "ORDER BY (side = 'SELLER'), generation, id FOR UPDATE",
        raison: 'argent : le budget restant d’un remboursement est consommé dans l’ordre de priorité du calcul (acheteur N1, acheteur N2, vendeur N1, vendeur N2) ; avant, deux N1 de côtés différents passaient dans l’ordre de leur identifiant (aléatoire) ; le verrou par identifiant croissant est pris juste avant (ligne ajoutée)',
    },
    {
        fichier: L13C1_COMMISSIONS,
        fonction: 'public.fin_referral_on_refund',
        ligneOrigine: 'commission_rate, amount, status, idempotency_key, available_at, kind, replaces_id, refund_id, uncapped_amount)',
        nouvelleLigne: 'commission_rate, amount, status, idempotency_key, available_at, kind, replaces_id, refund_id, uncapped_amount, side)',
        raison: 'argent : la ligne de remplacement au prorata garde le côté de la commission d’origine (sinon une commission côté vendeur deviendrait côté acheteur par la valeur par défaut)',
    },
    {
        fichier: L13C1_COMMISSIONS,
        fonction: 'public.fin_referral_on_refund',
        ligneOrigine: "'COMMISSION', c.id, p_refund_id, CASE WHEN v_prorata > v_new THEN v_prorata END)",
        nouvelleLigne: "'COMMISSION', c.id, p_refund_id, CASE WHEN v_prorata > v_new THEN v_prorata END, c.side)",
        raison: 'argent : valeur du côté de la ligne de remplacement (c.side), avec la colonne ajoutée juste au-dessus',
    },
    {
        fichier: L13C1_COMMISSIONS,
        fonction: 'public.fin_referral_on_refund',
        ligneOrigine: 'commission_rate, amount, status, idempotency_key, available_at, kind, regularizes_id, refund_id)',
        nouvelleLigne: 'commission_rate, amount, status, idempotency_key, available_at, kind, regularizes_id, refund_id, side)',
        raison: 'argent : la régularisation d’une commission déjà versée garde le côté de la commission régularisée',
    },
    {
        fichier: L13C1_COMMISSIONS,
        fonction: 'public.fin_referral_on_refund',
        ligneOrigine: "'REGULARISATION', c.id, p_refund_id)",
        nouvelleLigne: "'REGULARISATION', c.id, p_refund_id, c.side)",
        raison: 'argent : valeur du côté de la régularisation (c.side), avec la colonne ajoutée juste au-dessus',
    },
    // Lot 13c-1, correctifs de la contre-vérification (S1) : six lignes de calculate_referral_commissions déplacées ou
    // changées sans changer de compte, vues par la règle R5 « ordre » de la garde (plus longue sous-suite commune)
    {
        fichier: L13C1_COMMISSIONS,
        fonction: 'public.calculate_referral_commissions',
        ligneOrigine: 'SELECT * INTO v_rel_n1 FROM public.referral_relationships',
        nouvelleLigne: 'SELECT * INTO v_rel_n1 FROM public.referral_relationships',
        raison: 'argent, ordre seulement (règle R5, S1 de docs/audit-lot13c1.md) : la lecture de la relation N1 de l’acheteur est descendue dans le bloc « acheteur », après le calcul de la date de disponibilité (commun aux deux côtés), pour qu’une relation absente passe au côté vendeur au lieu de sortir ; ligne inchangée, montants du côté acheteur inchangés (cas 1 à 11 de l13c1-commissions, G1 à G3 de cv13c1-2-gardes)',
    },
    {
        fichier: L13C1_COMMISSIONS,
        fonction: 'public.calculate_referral_commissions',
        ligneOrigine: 'WHERE referred_id = v_payment.client_id AND is_active = TRUE AND expires_at >= now();',
        nouvelleLigne: 'WHERE referred_id = v_payment.client_id AND is_active = TRUE AND expires_at >= now();',
        raison: 'argent, ordre seulement (règle R5, S1 de docs/audit-lot13c1.md) : la lecture de la relation N1 de l’acheteur est descendue dans le bloc « acheteur », après le calcul de la date de disponibilité (commun aux deux côtés), pour qu’une relation absente passe au côté vendeur au lieu de sortir ; ligne inchangée, montants du côté acheteur inchangés (cas 1 à 11 de l13c1-commissions, G1 à G3 de cv13c1-2-gardes)',
    },
    {
        fichier: L13C1_COMMISSIONS,
        fonction: 'public.calculate_referral_commissions',
        ligneOrigine: 'IF NOT FOUND THEN',
        nouvelleLigne: 'IF NOT FOUND THEN',
        raison: 'argent, ordre seulement (règle R5, S1 de docs/audit-lot13c1.md) : la lecture de la relation N1 de l’acheteur est descendue dans le bloc « acheteur », après le calcul de la date de disponibilité (commun aux deux côtés), pour qu’une relation absente passe au côté vendeur au lieu de sortir ; ligne inchangée, montants du côté acheteur inchangés (cas 1 à 11 de l13c1-commissions, G1 à G3 de cv13c1-2-gardes)',
    },
    {
        fichier: L13C1_COMMISSIONS,
        fonction: 'public.calculate_referral_commissions',
        ligneOrigine: 'RETURN;',
        nouvelleLigne: 'EXIT acheteur;',
        raison: 'argent : acheteur sans relation N1 active → on sort du bloc « acheteur » (côté vendeur ensuite) au lieu de sortir de la fonction ; avant le lot, rien n’était calculé dans ce cas, et le côté acheteur ne calcule toujours rien',
    },
    {
        fichier: L13C1_COMMISSIONS,
        fonction: 'public.calculate_referral_commissions',
        ligneOrigine: 'END IF;',
        nouvelleLigne: 'END IF;',
        raison: 'argent, ordre seulement (règle R5, S1 de docs/audit-lot13c1.md) : la lecture de la relation N1 de l’acheteur est descendue dans le bloc « acheteur », après le calcul de la date de disponibilité (commun aux deux côtés), pour qu’une relation absente passe au côté vendeur au lieu de sortir ; ligne inchangée, montants du côté acheteur inchangés (cas 1 à 11 de l13c1-commissions, G1 à G3 de cv13c1-2-gardes)',
    },
    {
        fichier: L13C1_COMMISSIONS,
        fonction: 'public.calculate_referral_commissions',
        ligneOrigine: 'RETURN;',
        nouvelleLigne: 'EXIT acheteur;',
        raison: 'argent : parrain N1 de l’acheteur sans relation N2 active → on sort du bloc « acheteur » (côté vendeur ensuite) au lieu de sortir de la fonction ; la N2 du côté acheteur n’est toujours pas calculée dans ce cas',
    },
];

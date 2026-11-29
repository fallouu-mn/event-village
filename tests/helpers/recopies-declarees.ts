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
    // Lot 12e-1, correctifs après contre-vérification (T1b, docs/audit-lot12e1.md) : la synthèse financière déduit du net
    // les reprises de remboursements parties en créance ; deux clés ajoutées à la fin de la réponse
    {
        fichier: '20270105000002_l12e1cv_correctifs.sql',
        fonction: 'public.finance_partner_summary',
        ligneOrigine: "'cash_tickets', v_cash_count);",
        nouvelleLigne: "'cash_tickets', v_cash_count,",
        raison: 'la réponse continue avec refunded_debt et debt_by_target (reprises parties en créance, à reprendre sur les prochaines ventes, déduites du net) pour que l’écran Finances reste égal aux statistiques des commandes (T1b, décision du 29/11)',
    },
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
];

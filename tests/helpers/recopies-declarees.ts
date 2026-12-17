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
 *
 * Lot 13-0 bis (F2, F8, M1, M2/S1, décisions du 29/11) :
 *  - une entrée par OCCURRENCE perdue ou déplacée (deux « END IF; » perdus : deux entrées) ; une entrée de trop est périmée ;
 *  - une ligne d'origine coupée en plusieurs nouvelles lignes : une entrée par nouvelle ligne, les suivantes portent
 *    `suite: true` (elles ne comptent pas comme une occurrence de plus) ;
 *  - la remplaçante doit être dans la recopie et ABSENTE de la définition précédente ; seule exception : une ligne
 *    « déplacée » (règle d'ordre R5) se déclare avec nouvelleLigne égale à ligneOrigine ;
 *  - fonction d'argent : raison d'au moins quatre mots ;
 *  - lignes d'en-tête : une ligne d'en-tête perdue (« SET search_path = public », « SECURITY DEFINER », « RETURNS jsonb »,
 *    « PARAMÈTRES (…) », « LANGUAGE plpgsql », « VOLATILE », « CALLED ON NULL INPUT ») se déclare comme une ligne du corps ;
 *  - rapport : chemin du rapport du lot qui inscrit l'entrée (tests/audit/lot13-0bis-registres.test.ts vérifie qu'il
 *    existe et cite la fonction et le fichier).
 * Une redéfinition de fonction d'argent, même par ajouts seuls, s'inscrit aussi à REDEFINITIONS_ARGENT
 * (tests/helpers/registres-gardes.ts).
 */
export type RecopieDeclaree = {
    fichier: string;
    fonction: string;
    ligneOrigine: string;
    nouvelleLigne: string | null;
    raison: string;
    rapport: string;
    suite?: true;
};

const L13C1_CODES = '20270110000001_l13c1_codes.sql';
const L13C1_INSCRIPTION = '20270110000002_l13c1_inscription.sql';
const L13C1_COMMISSIONS = '20270110000003_l13c1_commissions.sql';
const R_12E1 = 'docs/lot12e1-rapport.md';
const R_13C1 = 'docs/lot13c1-rapport.md';

export const RECOPIES_DECLAREES: readonly RecopieDeclaree[] = [
    // Lot 12e-1, correctifs après contre-vérification (T1b, docs/audit-lot12e1.md) : la synthèse financière déduit du net
    // les reprises de remboursements parties en créance ; deux clés ajoutées à la fin de la réponse
    {
        fichier: '20270105000002_l12e1cv_correctifs.sql',
        fonction: 'public.finance_partner_summary',
        ligneOrigine: "'cash_tickets', v_cash_count);",
        nouvelleLigne: "'cash_tickets', v_cash_count,",
        raison: 'la réponse continue avec refunded_debt et debt_by_target (reprises parties en créance, à reprendre sur les prochaines ventes, déduites du net) pour que l’écran Finances reste égal aux statistiques des commandes (T1b, décision du 29/11)',
        rapport: R_12E1,
    },
    // ── Lot 13c-1 (parrainage des prestataires) ──
    {
        fichier: L13C1_CODES,
        fonction: 'public.set_referral_code_on_insert',
        ligneOrigine: "NEW.referral_code := generate_referral_code(NEW.id, COALESCE(NEW.phone, ''));",
        nouvelleLigne: 'NEW.referral_code := public.referral_code_new();',
        raison: 'décision du client du 28/11 : le code d’un nouveau compte n’a plus aucun lien avec son numéro (tiré au hasard par referral_code_new) ; generate_referral_code (6 derniers chiffres du numéro) n’est plus appelée',
        rapport: R_13C1,
    },
    {
        fichier: L13C1_INSCRIPTION,
        fonction: 'private.notif_referral_signup',
        ligneOrigine: "'user_id', NEW.sponsor_id, 'data', '{}'::jsonb));",
        nouvelleLigne: "'user_id', NEW.sponsor_id,",
        raison: 'variante prestataire de REFERRAL_SIGNUP : la ligne est coupée en deux (destinataire inchangé)',
        rapport: R_13C1,
    },
    {
        fichier: L13C1_INSCRIPTION,
        fonction: 'private.notif_referral_signup',
        ligneOrigine: "'user_id', NEW.sponsor_id, 'data', '{}'::jsonb));",
        nouvelleLigne: "'data', CASE WHEN NEW.referral_type = 'CLIENT_TO_PRESTATAIRE' THEN jsonb_build_object('kind', 'PROVIDER') ELSE '{}'::jsonb END));",
        raison: 'variante prestataire de REFERRAL_SIGNUP (« Un prestataire s’est inscrit avec votre lien… ») : { kind: PROVIDER } pour une relation CLIENT_TO_PRESTATAIRE ; relation cliente : données vides comme avant ; jamais le nom ni le numéro du filleul',
        rapport: R_13C1,
        suite: true,
    },
    {
        fichier: L13C1_COMMISSIONS,
        fonction: 'public.calculate_referral_commissions',
        ligneOrigine: "RAISE EXCEPTION 'calculate_referral_commissions : paiement % introuvable', p_payment_id;",
        nouvelleLigne: "RAISE EXCEPTION 'Paiement % introuvable : commissions de parrainage non calculées.', p_payment_id;",
        raison: 'même refus, écrit en phrase : tests/schema/design1b-mots.test.ts relit les messages de la dernière définition et refuse un identifiant dans une phrase (son exception est liée au fichier du lot 12a)',
        rapport: R_13C1,
    },
    {
        fichier: L13C1_COMMISSIONS,
        fonction: 'public.fin_referral_on_refund',
        ligneOrigine: 'ORDER BY generation, id FOR UPDATE',
        nouvelleLigne: "ORDER BY (side = 'SELLER'), generation, id FOR UPDATE",
        raison: 'argent : le budget restant d’un remboursement est consommé dans l’ordre de priorité du calcul (acheteur N1, acheteur N2, vendeur N1, vendeur N2) ; avant, deux N1 de côtés différents passaient dans l’ordre de leur identifiant (aléatoire) ; le verrou par identifiant croissant est pris juste avant (ligne ajoutée)',
        rapport: R_13C1,
    },
    {
        fichier: L13C1_COMMISSIONS,
        fonction: 'public.fin_referral_on_refund',
        ligneOrigine: 'commission_rate, amount, status, idempotency_key, available_at, kind, replaces_id, refund_id, uncapped_amount)',
        nouvelleLigne: 'commission_rate, amount, status, idempotency_key, available_at, kind, replaces_id, refund_id, uncapped_amount, side)',
        raison: 'argent : la ligne de remplacement au prorata garde le côté de la commission d’origine (sinon une commission côté vendeur deviendrait côté acheteur par la valeur par défaut)',
        rapport: R_13C1,
    },
    {
        fichier: L13C1_COMMISSIONS,
        fonction: 'public.fin_referral_on_refund',
        ligneOrigine: "'COMMISSION', c.id, p_refund_id, CASE WHEN v_prorata > v_new THEN v_prorata END)",
        nouvelleLigne: "'COMMISSION', c.id, p_refund_id, CASE WHEN v_prorata > v_new THEN v_prorata END, c.side)",
        raison: 'argent : valeur du côté de la ligne de remplacement (c.side), avec la colonne ajoutée juste au-dessus',
        rapport: R_13C1,
    },
    {
        fichier: L13C1_COMMISSIONS,
        fonction: 'public.fin_referral_on_refund',
        ligneOrigine: 'commission_rate, amount, status, idempotency_key, available_at, kind, regularizes_id, refund_id)',
        nouvelleLigne: 'commission_rate, amount, status, idempotency_key, available_at, kind, regularizes_id, refund_id, side)',
        raison: 'argent : la régularisation d’une commission déjà versée garde le côté de la commission régularisée',
        rapport: R_13C1,
    },
    {
        fichier: L13C1_COMMISSIONS,
        fonction: 'public.fin_referral_on_refund',
        ligneOrigine: "'REGULARISATION', c.id, p_refund_id)",
        nouvelleLigne: "'REGULARISATION', c.id, p_refund_id, c.side)",
        raison: 'argent : valeur du côté de la régularisation (c.side), avec la colonne ajoutée juste au-dessus',
        rapport: R_13C1,
    },
    // Lot 13c-1, inscrites par le lot 13-0 bis (règle d'ordre R5, S1 de docs/audit-lot13c1.md ; tableau « S1 : le bloc
    // déplacé et les deux RETURN devenus EXIT » de docs/lot13c1-rapport.md). Le tableau du rapport décrit six lignes ; la
    // garde, qui compte par occurrence (F2), en voit quatre hors de l'ordre sur la fonction de main : le « END IF; » du bloc
    // et l'un des deux « RETURN; » sont appariés par la plus longue sous-suite commune à des lignes identiques restées en
    // place (le troisième contrôle ajouté en tête finit par « RETURN; » / « END IF; »). Six entrées seraient périmées (deux
    // de trop). Version de lot13/c1-correctifs (b2efb52b1) : six entrées, établies sur une autre version de la fonction.
    {
        fichier: L13C1_COMMISSIONS,
        fonction: 'public.calculate_referral_commissions',
        ligneOrigine: 'SELECT * INTO v_rel_n1 FROM public.referral_relationships',
        nouvelleLigne: 'SELECT * INTO v_rel_n1 FROM public.referral_relationships',
        raison: 'argent, ordre seulement (règle R5 du lot 13-0 bis, S1 de docs/audit-lot13c1.md) : la lecture de la relation N1 de l’acheteur est descendue dans le bloc « acheteur », après le calcul de la date de disponibilité (commun aux deux côtés), pour qu’une relation absente passe au côté vendeur au lieu de sortir ; ligne inchangée, montants du côté acheteur inchangés (cas 1 à 11 de l13c1-commissions, G1 à G3 de cv13c1-2-gardes)',
        rapport: R_13C1,
    },
    {
        fichier: L13C1_COMMISSIONS,
        fonction: 'public.calculate_referral_commissions',
        ligneOrigine: 'WHERE referred_id = v_payment.client_id AND is_active = TRUE AND expires_at >= now();',
        nouvelleLigne: 'WHERE referred_id = v_payment.client_id AND is_active = TRUE AND expires_at >= now();',
        raison: 'argent, ordre seulement (règle R5 du lot 13-0 bis, S1 de docs/audit-lot13c1.md) : la lecture de la relation N1 de l’acheteur est descendue dans le bloc « acheteur », après le calcul de la date de disponibilité (commun aux deux côtés), pour qu’une relation absente passe au côté vendeur au lieu de sortir ; ligne inchangée, montants du côté acheteur inchangés (cas 1 à 11 de l13c1-commissions, G1 à G3 de cv13c1-2-gardes)',
        rapport: R_13C1,
    },
    {
        fichier: L13C1_COMMISSIONS,
        fonction: 'public.calculate_referral_commissions',
        ligneOrigine: 'IF NOT FOUND THEN',
        nouvelleLigne: 'IF NOT FOUND THEN',
        raison: 'argent, ordre seulement (règle R5 du lot 13-0 bis, S1 de docs/audit-lot13c1.md) : la lecture de la relation N1 de l’acheteur est descendue dans le bloc « acheteur », après le calcul de la date de disponibilité (commun aux deux côtés), pour qu’une relation absente passe au côté vendeur au lieu de sortir ; ligne inchangée, montants du côté acheteur inchangés (cas 1 à 11 de l13c1-commissions, G1 à G3 de cv13c1-2-gardes)',
        rapport: R_13C1,
    },
    {
        fichier: L13C1_COMMISSIONS,
        fonction: 'public.calculate_referral_commissions',
        ligneOrigine: 'RETURN;',
        nouvelleLigne: 'EXIT acheteur;',
        raison: 'argent : relation N1 ou N2 de l’acheteur absente → on sort du bloc « acheteur » (côté vendeur ensuite) au lieu de sortir de la fonction ; le côté acheteur ne calcule toujours rien dans ces cas (les deux RETURN; devenus EXIT acheteur; du rapport : la garde n’en voit qu’un hors de l’ordre, l’autre est apparié au RETURN; d’un contrôle ajouté)',
        rapport: R_13C1,
    },
    // ── Lot « Légal B » (avis facultatifs coupés sans accord, décision Q19 du 29/11) ──
    {
        fichier: '20270116000002_llegalb_avis.sql',
        fonction: 'public.notif_preference_enabled',
        ligneOrigine: 'WHERE np.user_id = p_user AND np.topic = p_topic AND np.channel = p_channel), TRUE)',
        nouvelleLigne: 'WHERE np.user_id = p_user AND np.topic = p_topic AND np.channel = p_channel), FALSE)',
        raison: 'sans réglage enregistré, un sujet facultatif est coupé (accord exigé : case de l’inscription ou réglage du profil) ; les réglages enregistrés des comptes existants sont gardés',
        rapport: 'docs/legal-b-rapport.md',
    },
    // ── Lot « theme/animation » (rappels des favoris : sujet FAVORITES) ──
    {
        fichier: '20270205000001_ltheme_rappels_favoris.sql',
        fonction: 'public.notification_preferences_get',
        ligneOrigine: "FROM (VALUES ('REMINDERS', 1), ('EVENT_UPDATES', 2), ('AFTER_EVENT', 3), ('PRO_ACTIVITY', 4), ('SALES_SUMMARY', 5)) AS t(topic, ord);",
        nouvelleLigne: "FROM (VALUES ('REMINDERS', 1), ('FAVORITES', 2), ('EVENT_UPDATES', 3), ('AFTER_EVENT', 4), ('PRO_ACTIVITY', 5), ('SALES_SUMMARY', 6)) AS t(topic, ord);",
        raison: 'le sujet « Rappels de mes favoris » est lu en deuxième place, après les rappels avant l’événement ; les autres sujets gardent leur ordre',
        rapport: 'docs/theme-animation-rapport.md',
    },
    {
        fichier: '20270205000001_ltheme_rappels_favoris.sql',
        fonction: 'public.notification_preference_set',
        ligneOrigine: "IF v_topic IS NULL OR v_topic NOT IN ('REMINDERS', 'EVENT_UPDATES', 'PRO_ACTIVITY', 'SALES_SUMMARY', 'AFTER_EVENT')",
        nouvelleLigne: "IF v_topic IS NULL OR v_topic NOT IN ('REMINDERS', 'EVENT_UPDATES', 'PRO_ACTIVITY', 'SALES_SUMMARY', 'AFTER_EVENT', 'FAVORITES')",
        raison: 'le sujet « Rappels de mes favoris » se règle comme les autres sujets facultatifs (un seul interrupteur : les quatre canaux suivent)',
        rapport: 'docs/theme-animation-rapport.md',
    },
    {
        fichier: '20270205000001_ltheme_rappels_favoris.sql',
        fonction: 'public.notif_optional_consent_set',
        ligneOrigine: "FROM (VALUES ('REMINDERS'), ('EVENT_UPDATES'), ('AFTER_EVENT'), ('PRO_ACTIVITY'), ('SALES_SUMMARY')) AS t(topic)",
        nouvelleLigne: "FROM (VALUES ('REMINDERS'), ('EVENT_UPDATES'), ('AFTER_EVENT'), ('PRO_ACTIVITY'), ('SALES_SUMMARY'), ('FAVORITES')) AS t(topic)",
        raison: 'l’accord pour les avis facultatifs active (ou coupe) aussi les rappels des favoris, comme tout sujet facultatif (lot « Légal B »)',
        rapport: 'docs/theme-animation-rapport.md',
    },
    // ── Lot 13b (mise en avant payante) : promotion_payment_start reprend subscription_payment_start (règle de la moitié) ──
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: 'v_period text := upper(COALESCE(NULLIF(btrim(p->>\'period\'), \'\'), \'MONTHLY\'));',
        nouvelleLigne: 'v_event uuid := public.try_uuid(p->>\'event_id\');',
        raison: 'la mise en avant porte sur un événement, sans durée au mois ni au trimestre',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: 'v_mode text := upper(COALESCE(NULLIF(btrim(p->>\'mode\'), \'\'), \'SUITE\'));',
        nouvelleLigne: 'v_start date;',
        raison: 'le jour de début choisi remplace le mode de paiement de l’abonnement',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: 'RETURN jsonb_build_object(\'ok\', false, \'code\', \'PARTNER_NOT_VALIDATED\', \'message\', \'Abonnement réservé aux comptes partenaires validés.\');',
        nouvelleLigne: 'RETURN jsonb_build_object(\'ok\', false, \'code\', \'PARTNER_NOT_VALIDATED\', \'message\', \'La mise en avant est réservée aux comptes organisateurs validés.\');',
        raison: 'même chemin de paiement que l’abonnement, appliqué à la mise en avant d’un événement (forfait, jours, commande)',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: 'IF v_plan IS NULL THEN',
        nouvelleLigne: 'IF v_event IS NULL OR v_plan IS NULL THEN',
        raison: 'même chemin de paiement que l’abonnement, appliqué à la mise en avant d’un événement (forfait, jours, commande)',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: 'RETURN jsonb_build_object(\'ok\', false, \'code\', \'PLAN_UNAVAILABLE\', \'message\', \'Cette offre n’est plus proposée. Choisissez-en une autre.\');',
        nouvelleLigne: 'RETURN jsonb_build_object(\'ok\', false, \'code\', \'INVALID_INPUT\', \'message\', \'Demande illisible : rechargez la page et réessayez.\');',
        raison: 'même chemin de paiement que l’abonnement, appliqué à la mise en avant d’un événement (forfait, jours, commande)',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: 'PERFORM pg_advisory_xact_lock(hashtextextended(\'subscription_payment_key:\' || v_client::text || \':\' || v_key, 0));',
        nouvelleLigne: 'PERFORM pg_advisory_xact_lock(hashtextextended(\'promotion_payment_key:\' || v_client::text || \':\' || v_key, 0));',
        raison: 'même chemin de paiement que l’abonnement, appliqué à la mise en avant d’un événement (forfait, jours, commande)',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: 'IF v_existing.target <> \'SUBSCRIPTION\' OR v_existing.metadata->>\'plan_id\' IS DISTINCT FROM v_plan::text',
        nouvelleLigne: 'IF v_existing.target <> \'PROMOTION\' OR v_existing.metadata->>\'event_id\' IS DISTINCT FROM v_event::text',
        raison: 'même chemin de paiement que l’abonnement, appliqué à la mise en avant d’un événement (forfait, jours, commande)',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: 'OR v_existing.metadata->>\'mode\' IS DISTINCT FROM v_mode',
        nouvelleLigne: 'OR v_existing.metadata->>\'plan_id\' IS DISTINCT FROM v_plan::text',
        raison: 'même chemin de paiement que l’abonnement, appliqué à la mise en avant d’un événement (forfait, jours, commande)',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: 'OR (v_mode = \'SUITE\' AND v_existing.metadata->>\'period\' IS DISTINCT FROM v_period) THEN',
        nouvelleLigne: 'OR v_existing.metadata->>\'start_day\' IS DISTINCT FROM v_start::text THEN',
        raison: 'même chemin de paiement que l’abonnement, appliqué à la mise en avant d’un événement (forfait, jours, commande)',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: '\'message\', \'Cette demande de paiement ne correspond pas à cette offre : rechargez la page et réessayez.\');',
        nouvelleLigne: '\'message\', \'Cette demande de paiement ne correspond pas à cette mise en avant : rechargez la page et réessayez.\');',
        raison: 'même chemin de paiement que l’abonnement, appliqué à la mise en avant d’un événement (forfait, jours, commande)',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: 'SELECT id INTO v_pending FROM public.payments',
        nouvelleLigne: 'SELECT o.payment_id INTO v_pending FROM public.promotion_orders o JOIN public.payments y ON y.id = o.payment_id',
        raison: 'même chemin de paiement que l’abonnement, appliqué à la mise en avant d’un événement (forfait, jours, commande)',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: 'WHERE partner_id = v_partner AND payment_target::text = \'SUBSCRIPTION\' AND status::text = \'PENDING\'',
        nouvelleLigne: 'WHERE o.partner_id = v_partner AND o.status = \'EN_ATTENTE\' AND y.status::text = \'PENDING\'',
        raison: 'même chemin de paiement que l’abonnement, appliqué à la mise en avant d’un événement (forfait, jours, commande)',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: 'AND created_at > now() - interval \'60 minutes\'',
        nouvelleLigne: 'AND y.created_at > now() - interval \'15 minutes\'',
        raison: 'même chemin de paiement que l’abonnement, appliqué à la mise en avant d’un événement (forfait, jours, commande) ; jours retenus 15 minutes au plus pendant un paiement (complément de Fallou)',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: 'ORDER BY created_at DESC LIMIT 1;',
        nouvelleLigne: 'ORDER BY y.created_at DESC LIMIT 1;',
        raison: 'même chemin de paiement que l’abonnement, appliqué à la mise en avant d’un événement (forfait, jours, commande)',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: '\'message\', \'Un paiement de votre abonnement est déjà en cours. Terminez-le ou attendez quelques minutes.\');',
        nouvelleLigne: '\'message\', \'Un paiement de mise en avant est déjà en cours. Terminez-le ou attendez quelques minutes.\');',
        raison: 'même chemin de paiement que l’abonnement, appliqué à la mise en avant d’un événement (forfait, jours, commande)',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: 'q := private.subscription_quote_for(v_partner, v_plan, v_period, v_mode, now());',
        nouvelleLigne: 'q := private.promotion_quote_for(v_partner, v_event, v_plan, v_start);',
        raison: 'même chemin de paiement que l’abonnement, appliqué à la mise en avant d’un événement (forfait, jours, commande)',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: 'RETURN jsonb_build_object(\'ok\', false, \'code\', \'SUBSCRIPTION_PRICE_CHANGED\', \'amount\', v_amount,',
        nouvelleLigne: 'RETURN jsonb_build_object(\'ok\', false, \'code\', \'PROMOTION_PRICE_CHANGED\', \'amount\', v_amount,',
        raison: 'même chemin de paiement que l’abonnement, appliqué à la mise en avant d’un événement (forfait, jours, commande)',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: '\'message\', \'Le montant à payer a changé. Vérifiez avant de payer.\');',
        nouvelleLigne: '\'message\', \'Le prix de cette durée a changé. Vérifiez avant de payer.\');',
        raison: 'même chemin de paiement que l’abonnement, appliqué à la mise en avant d’un événement (forfait, jours, commande)',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: 'transaction_id, external_order_id, client_id, partner_id, subscription_plan_id, payment_target, amount, currency,',
        nouvelleLigne: 'transaction_id, external_order_id, client_id, partner_id, payment_target, amount, currency,',
        raison: 'même chemin de paiement que l’abonnement, appliqué à la mise en avant d’un événement (forfait, jours, commande)',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: 'p->>\'transaction_id\', p->>\'external_order_id\', v_client, v_partner, v_plan, \'SUBSCRIPTION\', (f->>\'total_amount\')::numeric, \'XOF\',',
        nouvelleLigne: 'p->>\'transaction_id\', p->>\'external_order_id\', v_client, NULL, \'PROMOTION\', (f->>\'total_amount\')::numeric, \'XOF\',',
        raison: 'même chemin de paiement que l’abonnement, appliqué à la mise en avant d’un événement (forfait, jours, commande)',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: '(f->>\'gross_event_village_revenue\')::numeric, (f->>\'net_event_village_revenue\')::numeric, (f->>\'partner_payout_amount\')::numeric,',
        nouvelleLigne: '(f->>\'gross_event_village_revenue\')::numeric, (f->>\'net_event_village_revenue\')::numeric, 0,',
        raison: 'même chemin de paiement que l’abonnement, appliqué à la mise en avant d’un événement (forfait, jours, commande)',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: 'jsonb_build_object(\'target_type\', \'SUBSCRIPTION\', \'target_id\', v_plan) || (q - \'ok\')',
        nouvelleLigne: 'jsonb_build_object(\'target_type\', \'PROMOTION\', \'target_id\', v_order, \'order_id\', v_order, \'partner_id\', v_partner)',
        raison: 'même chemin de paiement que l’abonnement, appliqué à la mise en avant d’un événement (forfait, jours, commande)',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: 'jsonb_build_object(\'target_type\', \'SUBSCRIPTION\', \'target_id\', v_plan) || (q - \'ok\')',
        nouvelleLigne: '|| (q - \'ok\')',
        suite: true,
        raison: 'même chemin de paiement que l’abonnement, appliqué à la mise en avant d’un événement (forfait, jours, commande)',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: 'VALUES (v_client, \'PARTENAIRE\', \'SUBSCRIPTION_PAYMENT_STARTED\', \'partners\', v_partner,',
        nouvelleLigne: 'VALUES (v_client, \'PARTENAIRE\', \'PROMOTION_PAYMENT_STARTED\', \'events\', v_event,',
        raison: 'même chemin de paiement que l’abonnement, appliqué à la mise en avant d’un événement (forfait, jours, commande)',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: 'jsonb_build_object(\'payment_id\', v_payment, \'amount\', v_amount, \'plan\', q->>\'plan_code\', \'period\', q->>\'period\', \'mode\', q->>\'mode\'));',
        nouvelleLigne: 'jsonb_build_object(\'payment_id\', v_payment, \'order_id\', v_order, \'amount\', v_amount, \'plan\', q->>\'plan_code\',',
        raison: 'même chemin de paiement que l’abonnement, appliqué à la mise en avant d’un événement (forfait, jours, commande)',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: 'jsonb_build_object(\'payment_id\', v_payment, \'amount\', v_amount, \'plan\', q->>\'plan_code\', \'period\', q->>\'period\', \'mode\', q->>\'mode\'));',
        nouvelleLigne: '\'start_day\', q->>\'start_day\', \'end_day\', q->>\'end_day\'));',
        suite: true,
        raison: 'même chemin de paiement que l’abonnement, appliqué à la mise en avant d’un événement (forfait, jours, commande)',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: 'RETURN jsonb_build_object(\'ok\', true, \'payment_id\', v_payment, \'amount\', (f->>\'total_amount\')::numeric) || (q - \'ok\' - \'amount\');',
        nouvelleLigne: 'RETURN jsonb_build_object(\'ok\', true, \'payment_id\', v_payment, \'order_id\', v_order, \'amount\', (f->>\'total_amount\')::numeric)',
        raison: 'même chemin de paiement que l’abonnement, appliqué à la mise en avant d’un événement (forfait, jours, commande)',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        ligneOrigine: 'RETURN jsonb_build_object(\'ok\', true, \'payment_id\', v_payment, \'amount\', (f->>\'total_amount\')::numeric) || (q - \'ok\' - \'amount\');',
        nouvelleLigne: '|| (q - \'ok\' - \'amount\');',
        suite: true,
        raison: 'même chemin de paiement que l’abonnement, appliqué à la mise en avant d’un événement (forfait, jours, commande)',
        rapport: 'docs/lot13b-rapport.md',
    },
    // Lot « Ajustements du cahier des charges » (décisions de Fallou du 05/12)
    {
        fichier: '20270210000001_lcdc_abonnement_facultatif.sql',
        fonction: 'public.subscription_state',
        ligneOrigine: '\'blocked\', pa.status = \'VALIDE\' AND pa.trial_started_at IS NOT NULL AND v_end IS NULL,',
        nouvelleLigne: '\'blocked\', v_required AND pa.status = \'VALIDE\' AND pa.trial_started_at IS NOT NULL AND v_end IS NULL,',
        raison: 'abonnement facultatif tant que le super-administrateur ne l’a pas rendu obligatoire : aucun blocage à la fin de l’essai ou de l’offre',
        rapport: 'docs/cdc-ajustements-rapport.md',
    },
    {
        fichier: '20270210000001_lcdc_abonnement_facultatif.sql',
        fonction: 'public.subscription_state',
        ligneOrigine: '\'limited\', cur.id IS NOT NULL AND NOT v_trial);',
        nouvelleLigne: '\'limited\', v_required AND cur.id IS NOT NULL AND NOT v_trial);',
        raison: 'limites des offres appliquées seulement quand l’abonnement est obligatoire (sinon une offre payée limiterait plus qu’aucune offre)',
        rapport: 'docs/cdc-ajustements-rapport.md',
    },
    {
        fichier: '20270210000001_lcdc_abonnement_facultatif.sql',
        fonction: 'private.subscription_trial_days',
        ligneOrigine: 'CASE WHEN pa.is_founder THEN GREATEST(90, COALESCE((SELECT s.trial_days FROM public.subscription_settings s WHERE s.id), 60))',
        nouvelleLigne: 'CASE WHEN pa.is_founder THEN 90',
        raison: 'Founders : au plus 90 jours (cahier § 25, annexe D), au lieu de 90 jours au moins',
        rapport: 'docs/cdc-ajustements-rapport.md',
    },
    {
        fichier: '20270210000002_lcdc_ambassadeur.sql',
        fonction: 'public.calculate_referral_commissions',
        ligneOrigine: 'v_calc := public.fin_round_2(v_payment.net_event_village_revenue * v_rel_n1.rate_n2_at_creation / 100);',
        nouvelleLigne: 'v_calc := public.fin_round_2(v_payment.net_event_village_revenue * v_rate_n2 / 100);',
        raison: 'annexe C : deuxième niveau d’un billet acheté par le filleul client d’un Ambassadeur à 3 %, taux figé de la relation sinon',
        rapport: 'docs/cdc-ajustements-rapport.md',
    },
    {
        fichier: '20270210000002_lcdc_ambassadeur.sql',
        fonction: 'public.calculate_referral_commissions',
        ligneOrigine: 'v_rel_n1.rate_n2_at_creation, v_amount, \'PENDING\', \'COMM_N2_\' || v_payment.id || \'_\' || v_rel_n2.sponsor_id, v_available, \'COMMISSION\',',
        nouvelleLigne: 'v_rate_n2, v_amount, \'PENDING\', \'COMM_N2_\' || v_payment.id || \'_\' || v_rel_n2.sponsor_id, v_available, \'COMMISSION\',',
        raison: 'le taux écrit sur la commission du deuxième niveau est celui réellement appliqué (annexe C pour un billet d’Ambassadeur)',
        rapport: 'docs/cdc-ajustements-rapport.md',
    },
    {
        fichier: '20270210000003_lcdc_acompte_fixe.sql',
        fonction: 'public.order_venue_menu',
        ligneOrigine: '\'deposit_percent\', CASE WHEN v.order_deposit_allowed',
        nouvelleLigne: '\'deposit_percent\', CASE WHEN v.order_deposit_allowed AND v.order_deposit_amount IS NULL',
        raison: 'acompte en montant fixe (§ 65) : le pourcentage n’est plus servi au menu quand la partenaire demande un montant fixe',
        rapport: 'docs/cdc-ajustements-rapport.md',
    },
    {
        fichier: '20270210000004_lcdc_guichet_wave_om.sql',
        fonction: 'public.counter_sale',
        ligneOrigine: '\'ESPECES\', FALSE, \'ESPECES\', NULL, v_amount, 0, 0, 0, 0, 0, \'SUCCESS\', now(), sh.id,',
        nouvelleLigne: 'v_method, FALSE, v_method::public.offline_payment_method_enum, NULL, v_amount, 0, 0, 0, 0, 0, \'SUCCESS\', now(), sh.id,',
        raison: 'vente au guichet payée en espèces, ou par Wave ou Orange Money directement à l’organisateur (§ 76), toujours hors plateforme',
        rapport: 'docs/cdc-ajustements-rapport.md',
    },
    {
        fichier: '20270210000004_lcdc_guichet_wave_om.sql',
        fonction: 'public.pilotage_compute_cash',
        ligneOrigine: 'SELECT sum(pay.amount) AS collected,',
        nouvelleLigne: "SELECT sum(pay.amount) FILTER (WHERE pay.payment_method = 'ESPECES') AS collected,",
        raison: 'la caisse ne compte que les espèces ; Wave et Orange Money reçus au guichet sont comptés à part (other_collected)',
        rapport: 'docs/cdc-ajustements-rapport.md',
    },
    // ── Lot 13f-1 (campagnes de messages) ──
    {
        fichier: '20270212000003_l13f1_recopies.sql',
        fonction: 'public.notification_outbox_claim',
        ligneOrigine: "ORDER BY CASE o.channel WHEN 'IN_APP' THEN 1 WHEN 'PUSH' THEN 2 WHEN 'EMAIL' THEN 3 ELSE 4 END,",
        nouvelleLigne: "ORDER BY (o.type IN ('CAMPAIGN_EV', 'CAMPAIGN_PARTNER')), CASE o.channel WHEN 'IN_APP' THEN 1 WHEN 'PUSH' THEN 2 WHEN 'EMAIL' THEN 3 ELSE 4 END,",
        raison: 'les avis de service passent devant les messages de campagne (campagnes en dernier), l’ordre par canal puis par échéance reste le même',
        rapport: 'docs/lot13f1-rapport.md',
    },
    {
        fichier: '20270212000003_l13f1_recopies.sql',
        fonction: 'public.notification_outbox_claim',
        ligneOrigine: "IF v_outcome = 'SEND' AND r.channel = 'SMS' AND r.family = 'OPTIONAL' THEN",
        nouvelleLigne: "IF v_outcome = 'SEND' AND r.channel = 'SMS' AND r.family = 'OPTIONAL' AND r.type NOT IN ('CAMPAIGN_EV', 'CAMPAIGN_PARTNER') THEN",
        raison: 'les SMS de campagne ont leur propre budget mensuel, contrôlé à la confirmation : ils ne consomment pas le budget quotidien des SMS facultatifs',
        rapport: 'docs/lot13f1-rapport.md',
    },
    {
        fichier: '20270212000003_l13f1_recopies.sql',
        fonction: 'public.notification_preferences_get',
        ligneOrigine: "FROM (VALUES ('REMINDERS', 1), ('FAVORITES', 2), ('EVENT_UPDATES', 3), ('AFTER_EVENT', 4), ('PRO_ACTIVITY', 5), ('SALES_SUMMARY', 6)) AS t(topic, ord);",
        nouvelleLigne: "FROM (VALUES ('REMINDERS', 1), ('FAVORITES', 2), ('EVENT_UPDATES', 3), ('AFTER_EVENT', 4), ('PRO_ACTIVITY', 5), ('SALES_SUMMARY', 6), ('EV_NEWS', 7), ('PARTNER_NEWS', 8)) AS t(topic, ord);",
        raison: 'sujets facultatifs nouveaux « Nouveautés d’Event Village » et « Messages des organisateurs » lus après les autres, qui gardent leur ordre',
        rapport: 'docs/lot13f1-rapport.md',
    },
    {
        fichier: '20270212000003_l13f1_recopies.sql',
        fonction: 'public.notification_preference_set',
        ligneOrigine: "IF v_topic IS NULL OR v_topic NOT IN ('REMINDERS', 'EVENT_UPDATES', 'PRO_ACTIVITY', 'SALES_SUMMARY', 'AFTER_EVENT', 'FAVORITES')",
        nouvelleLigne: "IF v_topic IS NULL OR v_topic NOT IN ('REMINDERS', 'EVENT_UPDATES', 'PRO_ACTIVITY', 'SALES_SUMMARY', 'AFTER_EVENT', 'FAVORITES', 'EV_NEWS', 'PARTNER_NEWS')",
        raison: 'les deux sujets des campagnes se règlent canal par canal, comme les autres sujets facultatifs',
        rapport: 'docs/lot13f1-rapport.md',
    },
    {
        fichier: '20270212000003_l13f1_recopies.sql',
        fonction: 'public.notif_optional_consent_set',
        ligneOrigine: "FROM (VALUES ('REMINDERS'), ('EVENT_UPDATES'), ('AFTER_EVENT'), ('PRO_ACTIVITY'), ('SALES_SUMMARY'), ('FAVORITES')) AS t(topic)",
        nouvelleLigne: "FROM (VALUES ('REMINDERS'), ('EVENT_UPDATES'), ('AFTER_EVENT'), ('PRO_ACTIVITY'), ('SALES_SUMMARY'), ('FAVORITES'), ('EV_NEWS'), ('PARTNER_NEWS')) AS t(topic)",
        raison: 'l’accord pour les avis facultatifs active (ou coupe) aussi les messages des campagnes, comme tout sujet facultatif (lot « Légal B »)',
        rapport: 'docs/lot13f1-rapport.md',
    },
    // ── Lot « Nettoyage et dossier de passation » (petits restes C4, C5) ──
    {
        fichier: '20270218000001_lnet_petits_restes.sql',
        fonction: 'public.favorite_reminders_run',
        ligneOrigine: "'data', COALESCE(public.notif_event_data(r.event_id), '{}'::jsonb)));",
        nouvelleLigne: "'data', COALESCE(public.notif_event_data(r.event_id), '{}'::jsonb) || COALESCE(jsonb_build_object('category_name', v_cat), '{}'::jsonb)));",
        raison: '« Il reste peu de places » nomme la catégorie la plus basse en places (category_name, absente pour « C’est demain »)',
        rapport: 'docs/nettoyage-passation-rapport.md',
    },
    {
        fichier: '20270218000001_lnet_petits_restes.sql',
        fonction: 'public.content_report_permission',
        ligneOrigine: "WHEN 'VENUE' THEN 'halls.validate' WHEN 'PRODUCT' THEN 'partners.validate' END;",
        nouvelleLigne: "WHEN 'VENUE' THEN 'halls.validate' WHEN 'PRODUCT' THEN 'partners.validate'",
        raison: 'la page publique d’un prestataire (PARTNER) se signale aussi, modérée par les administrateurs qui valident les partenaires',
        rapport: 'docs/nettoyage-passation-rapport.md',
    },
    {
        fichier: '20270218000001_lnet_petits_restes.sql',
        fonction: 'public.content_report_permission',
        ligneOrigine: "WHEN 'VENUE' THEN 'halls.validate' WHEN 'PRODUCT' THEN 'partners.validate' END;",
        nouvelleLigne: "WHEN 'PARTNER' THEN 'partners.validate' END;",
        suite: true,
        raison: 'la page publique d’un prestataire (PARTNER) se signale aussi, modérée par les administrateurs qui valident les partenaires',
        rapport: 'docs/nettoyage-passation-rapport.md',
    },
    {
        fichier: '20270218000001_lnet_petits_restes.sql',
        fonction: 'public.content_report_create',
        ligneOrigine: "IF v_type NOT IN ('EVENT', 'HALL', 'VENUE', 'PRODUCT') OR v_target IS NULL THEN",
        nouvelleLigne: "IF v_type NOT IN ('EVENT', 'HALL', 'VENUE', 'PRODUCT', 'PARTNER') OR v_target IS NULL THEN",
        raison: 'bouton « Signaler cette page » de /p/<nom> : la sorte PARTNER est admise, son nom lu par content_report_target_title',
        rapport: 'docs/nettoyage-passation-rapport.md',
    },
    // ── Lot 13g-1 (administration professionnelle, séparation des rôles) ──
    {
        fichier: '20270220000001_l13g1_roles.sql',
        fonction: 'public.user_roles_set',
        ligneOrigine: "v_target := array_remove(v_target, 'CONTROLEUR');",
        nouvelleLigne: "v_target := array_remove(array_remove(v_target, 'CONTROLEUR'), 'PARTENAIRE');",
        raison: 'lot 13g-1 décision 1 : un compte d’administration ne devient jamais partenaire ni contrôleur, PARTENAIRE est retiré de la cible quand ADMIN ou SUPERADMIN y figure, comme CONTROLEUR déjà',
        rapport: 'docs/lot13g1-rapport.md',
    },
    {
        fichier: '20270220000002_l13g1_todo.sql',
        fonction: 'public.admin_todo',
        ligneOrigine: "v_known   CONSTANT text[] := ARRAY['to_resume', 'events_to_validate', 'partners_to_validate', 'events_suspended',",
        nouvelleLigne: "v_known   CONSTANT text[] := ARRAY['to_resume', 'events_to_validate', 'partners_to_validate', 'halls_to_validate', 'venues_to_validate', 'reports_to_handle', 'products_to_verify', 'campaigns_running', 'events_suspended',",
        raison: 'lot 13g-1 : cinq lignes ajoutées à « À faire maintenant » (salles et établissements à valider, signalements, produits à vérifier, campagnes en cours) ; les autres lignes sont recopiées telles quelles',
        rapport: 'docs/lot13g1-rapport.md',
    },
    {
        fichier: '20270220000002_l13g1_todo.sql',
        fonction: 'public.admin_todo',
        ligneOrigine: "RAISE EXCEPTION 'admin_todo : liste des lignes absente' USING ERRCODE = '22023';",
        nouvelleLigne: "RAISE EXCEPTION 'Liste des lignes à faire absente.' USING ERRCODE = '22023';",
        raison: 'lot 13g-1 : message réécrit en phrase sans identifiant technique (design1b-mots), même refus et même code SQLSTATE',
        rapport: 'docs/lot13g1-rapport.md',
    },
    {
        fichier: '20270220000002_l13g1_todo.sql',
        fonction: 'public.admin_todo',
        ligneOrigine: "RAISE EXCEPTION 'admin_todo : ligne inconnue (%)', array_to_string(v_lines, ', ') USING ERRCODE = '22023';",
        nouvelleLigne: "RAISE EXCEPTION 'Ligne à faire inconnue (%).', array_to_string(v_lines, ', ') USING ERRCODE = '22023';",
        raison: 'lot 13g-1 : message réécrit en phrase sans identifiant technique (design1b-mots), même refus et même code SQLSTATE',
        rapport: 'docs/lot13g1-rapport.md',
    },
    // ── Lot UX-A (mots et messages, audit §3 A et §4) ──
    {
        fichier: '20270301000001_uxa_mots_messages.sql',
        fonction: 'private.notif_payment_not_completed',
        ligneOrigine: "IF v_cart IS NULL OR v_target NOT IN ('TICKET', 'ORDER', 'HALL_RESERVATION', 'TABLE_RESERVATION', 'SUBSCRIPTION') THEN",
        nouvelleLigne: "IF v_cart IS NULL OR v_target NOT IN ('TICKET', 'EVENT_TABLE', 'ORDER', 'HALL_RESERVATION', 'TABLE_RESERVATION', 'SUBSCRIPTION', 'PROMOTION') THEN",
        raison: 'lot UX-A (§4.4) : la mise en avant et la table d’événement rejoignent les cibles qui préviennent le payeur quand le paiement n’aboutit pas (avant, aucun avis pour la mise en avant)',
        rapport: 'docs/ux-a-rapport.md',
    },
    {
        fichier: '20270301000001_uxa_mots_messages.sql',
        fonction: 'private.notif_payment_not_completed',
        ligneOrigine: "IF v_target = 'TICKET' AND NEW.event_id IS NOT NULL THEN",
        nouvelleLigne: "IF v_target IN ('TICKET', 'EVENT_TABLE') AND NEW.event_id IS NOT NULL THEN",
        raison: 'lot UX-A (§4.4) : les données de l’avis d’échec d’une table d’événement portent l’événement comme celles des billets',
        rapport: 'docs/ux-a-rapport.md',
    },
    {
        fichier: '20270301000001_uxa_mots_messages.sql',
        fonction: 'private.notif_payment_not_completed',
        ligneOrigine: "'user_id', NEW.client_id, 'event_id', CASE WHEN v_target = 'TICKET' THEN NEW.event_id END,",
        nouvelleLigne: "'user_id', NEW.client_id, 'event_id', CASE WHEN v_target IN ('TICKET', 'EVENT_TABLE') THEN NEW.event_id END,",
        raison: 'lot UX-A (§4.4) : la colonne événement de l’avis suit la cible renommée pour les tables d’événement, comme pour les billets',
        rapport: 'docs/ux-a-rapport.md',
    },
    {
        fichier: '20270301000001_uxa_mots_messages.sql',
        fonction: 'public.notif_cashouts_notify',
        ligneOrigine: "'data', v_money || jsonb_build_object('not_paid', v_not_paid)",
        nouvelleLigne: "'data', v_money || jsonb_build_object('not_paid', v_not_paid, 'blocked_reason', NEW.blocked_reason)",
        raison: 'lot UX-A (§4.2) : le motif codé du versement refusé voyage dans les données de l’avis de refus de retrait, pour que le SMS le nomme en libellé court plutôt que de le taire',
        rapport: 'docs/ux-a-rapport.md',
    },
    {
        fichier: '20270301000001_uxa_mots_messages.sql',
        fonction: 'public.content_report_handle',
        ligneOrigine: "RETURN jsonb_build_object('ok', false, 'code', 'INVALID_STATUS', 'message', 'Choisissez « Traité » ou « Rejeté ».');",
        nouvelleLigne: "RETURN jsonb_build_object('ok', false, 'code', 'INVALID_STATUS', 'message', 'Choisissez « Traité » ou « Refusé ».');",
        raison: 'lot UX-A (§3, glossaire) : le refus d’un signalement se dit « Refusé » partout, jamais « Rejeté »',
        rapport: 'docs/ux-a-rapport.md',
    },
    {
        fichier: '20270301000001_uxa_mots_messages.sql',
        fonction: 'private.subscription_offer_guard',
        ligneOrigine: "MESSAGE = 'Votre offre Event Village est arrivée à son terme : renouvelez-la depuis « Mon abonnement » pour mettre en ligne de nouvelles offres. Vos ventes en cours continuent.';",
        nouvelleLigne: "MESSAGE = 'Votre offre Event Village est arrivée à son terme : renouvelez-la depuis « Mon abonnement » pour publier de nouveaux événements et produits. Vos ventes en cours continuent.';",
        raison: 'lot UX-A (§2 point 15) : la coquille « mettre en ligne de nouvelles offres » devient « publier de nouveaux événements et produits », comme dans l’avis d’offre terminée ; lib/api/public-error.ts suit le même texte',
        rapport: 'docs/ux-a-rapport.md',
    },
    // ── Lot « Catégories gérées par le super-administrateur » ──
    {
        fichier: '20270303000002_lcat_evenements.sql',
        fonction: 'public.event_create',
        ligneOrigine: 'v_category event_category;',
        nouvelleLigne: 'v_category text;',
        raison: 'events.category est désormais un texte tenu par la table event_categories : la variable suit le type de la colonne',
        rapport: 'docs/admin-categories-rapport.md',
    },
    {
        fichier: '20270303000002_lcat_evenements.sql',
        fonction: 'public.event_create',
        ligneOrigine: "v_category := (v_ev->>'category')::event_category;",
        nouvelleLigne: "v_category := NULLIF(btrim(COALESCE(v_ev->>'category', '')), '');",
        raison: 'la catégorie est contrôlée dans la table event_categories (existe et visible) juste après, plus par le type énuméré',
        rapport: 'docs/admin-categories-rapport.md',
    },
    {
        fichier: '20270303000002_lcat_evenements.sql',
        fonction: 'public.event_update',
        ligneOrigine: 'n_category event_category;',
        nouvelleLigne: 'n_category text;',
        raison: 'events.category est désormais un texte tenu par la table event_categories : la variable suit le type de la colonne',
        rapport: 'docs/admin-categories-rapport.md',
    },
    {
        fichier: '20270303000002_lcat_evenements.sql',
        fonction: 'public.event_update',
        ligneOrigine: "IF v_patch ? 'category' THEN n_category := (v_patch->>'category')::event_category; END IF;",
        nouvelleLigne: "IF v_patch ? 'category' THEN n_category := NULLIF(btrim(COALESCE(v_patch->>'category', '')), ''); END IF;",
        raison: 'une catégorie changée est contrôlée dans la table event_categories (existe et visible) juste après, plus par le type énuméré',
        rapport: 'docs/admin-categories-rapport.md',
    },
];

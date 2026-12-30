/**
 * Lot 13-0 — registre des écritures d'argent (lu par tests/audit/lot13-0-argent-general.test.ts).
 *
 * Règle : à partir de 20261231 (lots 13 et suivants), un INSERT, UPDATE ou DELETE (ou MERGE, TRUNCATE) sur finance_ledger,
 * payments, cashouts, refunds, withdrawals, referral_commissions, referral_commission_payouts ou finance_debts n'est
 * accepté que dans une fonction inscrite ici. Une recopie d'une fonction qui écrit déjà de l'argent s'inscrit aussi.
 * Aucune écriture hors fonction (instruction directe d'une migration, bloc DO) n'est acceptée.
 * Chaque lot inscrit ses écritures et les signale à son rapport (relu par sa contre-vérification).
 *
 *  - fichier : nom du fichier de migration ;
 *  - fonction : schéma.nom de la fonction qui écrit (ex. public.payment_confirm) ;
 *  - table : la table d'argent écrite (une entrée par table) ;
 *  - raison : pourquoi cette fonction écrit cette table (non vide).
 *
 * Une entrée qui ne correspond à aucune écriture trouvée rend le test rouge.
 *
 * Lot 13-0 bis : quinze tables d'argent (C1 : les huit, plus sponsored_promotions, subscription_plans, platform_settings,
 * event_cash_refund_marks, payment_webhook_events, orders pour ses colonnes de montant, order_items), et toute table créée
 * et classée « argent » à TABLES_CLASSEES (tests/helpers/registres-gardes.ts) ; raison d'au moins quatre mots (F2) ;
 * rapport du lot qui inscrit l'entrée (F8). Les règles ajoutées (tables créées, DDL, appels des écrivains, EXECUTE,
 * écritures TypeScript) ont leurs registres dans tests/helpers/registres-gardes.ts.
 */
export type EcritureArgent = {
    fichier: string;
    fonction: string;
    /** Une des tables d'argent (MONEY_TABLES de tests/helpers/sql-fonctions.ts) ou une table classée « argent ». */
    table: string;
    raison: string;
    rapport: string;
};

export const ECRITURES_ARGENT: readonly EcritureArgent[] = [
    // ── Lot 13c-1 (parrainage des prestataires) ──
    {
        fichier: '20270110000003_l13c1_commissions.sql',
        fonction: 'public.calculate_referral_commissions',
        table: 'referral_commissions',
        raison: 'recopie du calcul (20261130000005_l12a_paiement.sql:429-534) : commissions N1 et N2 du côté de l’acheteur (lignes d’origine) et, nouveau, du côté de la prestataire qui vend (side SELLER), dans un budget commun égal au revenu net du paiement ; grand livre par fin_ledger_credit',
        rapport: 'docs/lot13c1-rapport.md',
    },
    {
        fichier: '20270110000003_l13c1_commissions.sql',
        fonction: 'public.fin_referral_on_refund',
        table: 'referral_commissions',
        raison: 'recopie du remboursement (20261106000004_lot8_commissions.sql:123-192) : annulation (UPDATE), remplacement au prorata et régularisation (INSERT) des commissions des deux côtés, dans l’ordre de priorité, le côté recopié sur chaque nouvelle ligne ; grand livre par fin_ledger_credit et fin_ledger_debit',
        rapport: 'docs/lot13c1-rapport.md',
    },
    // ── Lot « Légal B » (durées de conservation : données personnelles des paiements de plus de 10 ans) ──
    {
        fichier: '20270116000004_llegalb_conservation.sql',
        fonction: 'public.retention_money_anonymize',
        table: 'payments',
        raison: 'numéro du payeur effacé (payer_phone mis à NULL) 10 ans après l’événement, la réservation ou la commande ; aucun montant ni statut touché',
        rapport: 'docs/legal-b-rapport.md',
    },
    {
        fichier: '20270116000004_llegalb_conservation.sql',
        fonction: 'public.retention_money_anonymize',
        table: 'cashouts',
        raison: 'numéro, prénom et nom du bénéficiaire d’un versement effacés après 10 ans ; aucun montant ni statut touché',
        rapport: 'docs/legal-b-rapport.md',
    },
    {
        fichier: '20270116000004_llegalb_conservation.sql',
        fonction: 'public.retention_money_anonymize',
        table: 'withdrawals',
        raison: 'numéro du retrait effacé après 10 ans ; aucun montant ni statut touché',
        rapport: 'docs/legal-b-rapport.md',
    },
    // ── Lot 13a-1 (abonnements des professionnels, offres modifiables) ──
    {
        fichier: '20270125000001_l13a1_offres.sql',
        fonction: 'private.subscription_plans_initial',
        table: 'subscription_plans',
        raison: 'les trois offres du cahier (Starter, Business, Premium : prix mensuel et trimestriel, avantages, limites) créées si absentes, ON CONFLICT DO NOTHING : une offre modifiée par le super-administrateur n’est jamais écrasée',
        rapport: 'docs/lot13a1-rapport.md',
    },
    {
        fichier: '20270125000002_l13a1_abonnements.sql',
        fonction: 'public.subscription_payment_start',
        table: 'payments',
        raison: 'paiement d’abonnement PENDING créé en base au montant relu sur l’offre (période ou prorata d’un changement d’offre), frais par finance_compute, clé d’idempotence de l’écran, un seul paiement en attente par fiche (même chemin que les commandes du lot 12a)',
        rapport: 'docs/lot13a1-rapport.md',
    },
    {
        fichier: '20270125000002_l13a1_abonnements.sql',
        fonction: 'public.subscription_payment_confirm',
        table: 'payments',
        raison: 'passage en SUCCESS une seule fois sous le verrou de la fiche et du paiement, ou en REFUND_PENDING pour un paiement en double (remboursé par refund_request), comme order_payment_confirm',
        rapport: 'docs/lot13a1-rapport.md',
    },
    {
        fichier: '20270125000002_l13a1_abonnements.sql',
        fonction: 'public.subscription_payment_confirm',
        table: 'partner_subscriptions',
        raison: 'période d’abonnement créée seulement sur un paiement confirmé (prix et limites figés), et fin anticipée de la période remplacée par un changement d’offre (replaced_at, replaced_by)',
        rapport: 'docs/lot13a1-rapport.md',
    },
    {
        fichier: '20270125000004_l13a1_rappels_admin.sql',
        fonction: 'public.admin_subscription_plan_save',
        table: 'subscription_plans',
        raison: 'modification d’une offre par le super-administrateur (nom, prix entiers, avantages, limites, ordre, visible, conseillée) avec historique avant/après et motif ; les périodes payées gardent leur prix figé',
        rapport: 'docs/lot13a1-rapport.md',
    },
    {
        fichier: '20270125000004_l13a1_rappels_admin.sql',
        fonction: 'public.admin_subscription_grant',
        table: 'partner_subscriptions',
        raison: 'période offerte par le super-administrateur (fondatrice ou geste), sans paiement, montant payé nul, durée et motif notés, à la suite de la couverture en cours',
        rapport: 'docs/lot13a1-rapport.md',
    },
    // ── Lot 13b (mise en avant payante) ──
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'private.promotion_plans_initial',
        table: 'promotion_plans',
        raison: 'les trois forfaits de la consigne (3 jours 5 000 F, 7 jours 10 000 F, 14 jours 18 000 F) créés si absents, ON CONFLICT DO NOTHING : un forfait modifié n’est jamais écrasé',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'private.promotion_release_stale',
        table: 'promotion_orders',
        raison: 'commande en attente dont le paiement a échoué, expiré ou attend depuis plus de 60 minutes passée à LIBEREE, ses jours rendus ; aucun montant touché',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        table: 'payments',
        raison: 'paiement de mise en avant PENDING créé en base au prix du forfait relu, frais par finance_compute (règle de l’abonnement), clé d’idempotence de l’écran, sans fiche vendeuse ni reversement',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_start',
        table: 'promotion_orders',
        raison: 'commande EN_ATTENTE créée avec le paiement : prix figé, jours choisis retenus sous le verrou de la mise en avant',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_confirm',
        table: 'payments',
        raison: 'passage en SUCCESS une seule fois sous les verrous de la fiche et du paiement, ou en REFUND_PENDING (paiement en double, jours plus libres) remboursé par refund_request',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000002_l13b_mise_en_avant.sql',
        fonction: 'public.promotion_payment_confirm',
        table: 'promotion_orders',
        raison: 'commande activée seulement sur un paiement confirmé (montant payé, date), ou passée à REMBOURSEE avec ses jours rendus',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000003_l13b_diffusion_admin.sql',
        fonction: 'public.promotion_daily',
        table: 'promotion_orders',
        raison: 'arrêt d’une mise en avant quand l’événement n’est plus disponible (annulé, retiré, terminé, commencé), sans remboursement, jours suivants rendus',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000003_l13b_diffusion_admin.sql',
        fonction: 'public.admin_promotion_plan_save',
        table: 'promotion_plans',
        raison: 'forfait ajouté ou changé par le super-administrateur (nom, durée de 1 à 30 jours, prix entier, visibilité) avec historique et motif ; les commandes gardent leur durée et leur prix',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000003_l13b_diffusion_admin.sql',
        fonction: 'public.admin_promotion_plan_remove',
        table: 'promotion_plans',
        raison: 'forfait retiré par le super-administrateur avec motif et valeurs au journal ; au moins un forfait visible reste ; les commandes gardent code, durée et prix',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000003_l13b_diffusion_admin.sql',
        fonction: 'public.admin_promotion_grant',
        table: 'promotion_orders',
        raison: 'mise en avant offerte par le super-administrateur, sans paiement (montant nul), durée et motif notés, sur des jours libres',
        rapport: 'docs/lot13b-rapport.md',
    },
    {
        fichier: '20270206000003_l13b_diffusion_admin.sql',
        fonction: 'public.admin_promotion_extend',
        table: 'promotion_orders',
        raison: 'prolongation notée par le super-administrateur après une panne d’affichage : jours ajoutés à la suite, libres, sans paiement',
        rapport: 'docs/lot13b-rapport.md',
    },
    // Contre-vérification du lot 13b (décision de Fallou du 04/12) : recopie de promotion_payment_confirm, ajout seul
    {
        fichier: '20270207000002_l13bcv_indisponible.sql',
        fonction: 'public.promotion_payment_confirm',
        table: 'payments',
        raison: 'recopie : passage en SUCCESS une seule fois, ou en REFUND_PENDING (doublon, jours plus libres, événement plus disponible) remboursé par refund_request',
        rapport: 'docs/audit-13b.md',
    },
    {
        fichier: '20270207000002_l13bcv_indisponible.sql',
        fonction: 'public.promotion_payment_confirm',
        table: 'promotion_orders',
        raison: 'recopie : commande activée seulement si l’événement est encore disponible, sinon passée à REMBOURSEE avec ses jours rendus',
        rapport: 'docs/audit-13b.md',
    },
    // Lot « Ajustements du cahier des charges » (décisions de Fallou du 05/12)
    {
        fichier: '20270210000001_lcdc_abonnement_facultatif.sql',
        fonction: 'private.subscription_plans_unlimited',
        table: 'subscription_plans',
        raison: 'une seule fois : nombre d’événements en ligne et de produits en vente vidés (sans limite) pour Starter, Business et Premium, lignes d’avantages des limites retirées, historique écrit',
        rapport: 'docs/cdc-ajustements-rapport.md',
    },
    {
        fichier: '20270210000001_lcdc_abonnement_facultatif.sql',
        fonction: 'public.admin_subscription_grant',
        table: 'partner_subscriptions',
        raison: 'recopie : période offerte sans paiement (montant nul), désormais 90 jours au plus, motif noté',
        rapport: 'docs/cdc-ajustements-rapport.md',
    },
    {
        fichier: '20270210000002_lcdc_ambassadeur.sql',
        fonction: 'public.calculate_referral_commissions',
        table: 'referral_commissions',
        raison: 'recopie : commissions des deux côtés à la confirmation du paiement, deuxième niveau d’un billet d’Ambassadeur à 3 % (annexe C)',
        rapport: 'docs/cdc-ajustements-rapport.md',
    },
    {
        fichier: '20270210000004_lcdc_guichet_wave_om.sql',
        fonction: 'public.counter_sale',
        table: 'payments',
        raison: 'recopie : paiement hors plateforme de la vente au guichet (espèces, Wave ou Orange Money direct), aucun frais, billet rattaché',
        rapport: 'docs/cdc-ajustements-rapport.md',
    },
    // ── Lot « Catégories gérées par le super-administrateur » ──
    {
        fichier: '20270303000002_lcat_evenements.sql',
        fonction: 'public.event_update',
        table: 'finance_ledger',
        raison: 'recopie : l’écriture existante (disponibilité repoussée quand la fin recule) est inchangée ; seul le contrôle de la catégorie de l’événement change',
        rapport: 'docs/admin-categories-rapport.md',
    },
    // ── Lot « Droits admin — A » ──
    {
        fichier: '20270310000003_ldroa_argent.sql',
        fonction: 'public.cashout_admin_decide',
        table: 'cashouts',
        raison: 'recopie : renvoi, confirmation par SamirPay et marquage versé, écritures existantes inchangées ; seuls les droits et l’avis changent',
        rapport: 'docs/droits-admin-a-rapport.md',
    },
    {
        fichier: '20270310000003_ldroa_argent.sql',
        fonction: 'public.cashout_admin_decide',
        table: 'refunds',
        raison: 'recopie : remboursement en échec remis en attente au renvoi, écriture existante inchangée',
        rapport: 'docs/droits-admin-a-rapport.md',
    },
    {
        fichier: '20270310000003_ldroa_argent.sql',
        fonction: 'public.cashout_admin_not_sent',
        table: 'cashouts',
        raison: 'recopie : versement constaté non parti, écriture existante inchangée ; un avis au bénéficiaire s’ajoute après elle',
        rapport: 'docs/droits-admin-a-rapport.md',
    },
    {
        fichier: '20270310000003_ldroa_argent.sql',
        fonction: 'public.ticket_refund_request',
        table: 'refunds',
        raison: 'recopie : remboursement du billet et lien vers son versement, écritures existantes inchangées ; seuls un refus et un avis s’ajoutent avant elles',
        rapport: 'docs/droits-admin-a-rapport.md',
    },
    {
        fichier: '20270310000003_ldroa_argent.sql',
        fonction: 'public.ticket_refund_request',
        table: 'cashouts',
        raison: 'recopie : versement du remboursement au client, écriture existante inchangée',
        rapport: 'docs/droits-admin-a-rapport.md',
    },
    {
        fichier: '20270310000003_ldroa_argent.sql',
        fonction: 'public.event_cash_refund_mark_admin',
        table: 'event_cash_refund_marks',
        raison: 'recopie : marque « rendu » de la vente en espèces, écriture existante inchangée ; la note porte la situation de l’organisatrice',
        rapport: 'docs/droits-admin-a-rapport.md',
    },
    {
        fichier: '20270310000002_ldroa_evenements.sql',
        fonction: 'public.admin_subscription_grant',
        table: 'partner_subscriptions',
        raison: 'recopie : offre donnée par le super-administrateur, écriture existante inchangée ; seul l’avis dit qui l’a donnée',
        rapport: 'docs/droits-admin-a-rapport.md',
    },
    // ── Lot B3 (C1, F4) ──
    {
        fichier: '20270314000001_lb3_payeur.sql',
        fonction: 'private.order_close_apply',
        table: 'orders',
        raison: 'recopie : état final, montant remboursé et payeur de la commande, écriture existante inchangée ; seul le journal gagne le payeur',
        rapport: 'docs/lot-b3-fuites-rapport.md',
    },
    {
        fichier: '20270314000001_lb3_payeur.sql',
        fonction: 'private.order_payer_cleanup',
        table: 'orders',
        raison: 'nettoyage unique : payeur reporté du motif vers refund_payer s’il y manque et qu’un remboursement a eu lieu, suffixe du motif retiré, entier ou coupé à 300 caractères ; aucun montant touché ; fonction retirée aussitôt',
        rapport: 'docs/lot-b3-fuites-rapport.md',
    },
    // ── Lot P1 (défaut D2 : versement à moitié fait) ──
    {
        fichier: '20270316000001_lp1_versements.sql',
        fonction: 'public.cashout_settle',
        table: 'cashouts',
        raison: 'issue d’un versement et champs du prestataire, écrits par le serveur jusqu’ici, maintenant dans la même transaction que leurs effets',
        rapport: 'docs/audit/lot-p1.md',
    },
    {
        fichier: '20270316000001_lp1_versements.sql',
        fonction: 'public.cashouts_effects_resume',
        table: 'cashouts',
        raison: 'reprise en échec : motif, signalement unique aux administrateurs et rang dans la file ; ni statut, ni montant changés',
        rapport: 'docs/audit/lot-p1.md',
    },
    // ── Lot P1-bis (points d’argent laissés par P1) ──
    {
        fichier: '20270317000001_lp1bis_versements.sql',
        fonction: 'public.cashout_second_transaction',
        table: 'cashouts',
        raison: 'motif de blocage d’un versement encore à envoyer quand une seconde transaction arrive (R-4) ; ni statut, ni montant changés',
        rapport: 'docs/audit/lot-p1bis.md',
    },
    {
        fichier: '20270317000001_lp1bis_versements.sql',
        fonction: 'public.cashout_settle',
        table: 'cashouts',
        raison: 'recopie : issue d’un versement et champs du prestataire, écriture existante inchangée ; deux ajouts qui ne soldent rien : réponse « échoué » gardée sur un incertain (B-1), et ligne bloquée sur la transaction déjà réussie quand le nouvel envoi échoue (I-2)',
        rapport: 'docs/audit/lot-p1bis.md',
    },
    {
        fichier: '20270317000001_lp1bis_versements.sql',
        fonction: 'public.cashouts_effects_resume',
        table: 'cashouts',
        raison: 'recopie : motif et rang dans la file d’une reprise en échec ; le drapeau de retard n’est plus posé',
        rapport: 'docs/audit/lot-p1bis.md',
    },
    {
        fichier: '20270317000001_lp1bis_versements.sql',
        fonction: 'public.cashout_admin_decide',
        table: 'cashouts',
        raison: 'recopie : décision d’un administrateur sur un versement, écritures existantes inchangées, avec des refus de plus avant elles ; un ajout : versement confirmé sans renvoi quand une de ses transactions connues est réussie (B-1)',
        rapport: 'docs/audit/lot-p1bis.md',
    },
    {
        fichier: '20270317000001_lp1bis_versements.sql',
        fonction: 'public.cashout_admin_decide',
        table: 'refunds',
        raison: 'recopie : remboursement remis en attente quand son versement est renvoyé, écriture existante inchangée',
        rapport: 'docs/audit/lot-p1bis.md',
    },
    {
        fichier: '20270317000001_lp1bis_versements.sql',
        fonction: 'public.cashout_admin_not_sent',
        table: 'cashouts',
        raison: 'recopie : versement constaté non versé, écriture existante inchangée, avec un refus de plus avant elle',
        rapport: 'docs/audit/lot-p1bis.md',
    },
    {
        fichier: '20270317000001_lp1bis_versements.sql',
        fonction: 'public.cashout_admin_repay',
        table: 'cashouts',
        raison: '« Remettre à payer » (I-1) : versement marqué versé à tort remis à envoyer, identifiants de l’ancien envoi effacés (gardés au journal), montant inchangé',
        rapport: 'docs/audit/lot-p1bis.md',
    },
    {
        fichier: '20270317000001_lp1bis_versements.sql',
        fonction: 'public.cashout_admin_repay',
        table: 'refunds',
        raison: '« Remettre à payer » (I-1) : remboursement versé à tort remis en attente, montant inchangé',
        rapport: 'docs/audit/lot-p1bis.md',
    },
    {
        fichier: '20270317000001_lp1bis_versements.sql',
        fonction: 'public.cashout_admin_repay',
        table: 'payments',
        raison: '« Remettre à payer » (I-1) : montant remboursé diminué de ce seul remboursement, exact inverse de cashout_finalize',
        rapport: 'docs/audit/lot-p1bis.md',
    },
    {
        fichier: '20270317000001_lp1bis_versements.sql',
        fonction: 'public.cashout_admin_repay',
        table: 'withdrawals',
        raison: '« Remettre à payer » (I-1) : retrait marqué versé à tort remis en cours ; ni montant ni grand livre touchés',
        rapport: 'docs/audit/lot-p1bis.md',
    },
    {
        fichier: '20270317000002_lp1bis_paiements.sql',
        fonction: 'public.payment_release',
        table: 'payments',
        raison: 'recopie : paiement en échec, annulé ou expiré, écriture existante inchangée, avec un refus de plus avant elle',
        rapport: 'docs/audit/lot-p1bis.md',
    },
    {
        fichier: '20270317000002_lp1bis_paiements.sql',
        fonction: 'public.payment_review_close',
        table: 'payments',
        raison: 'paiement à vérifier remboursé : statut « remboursement en cours », comme les fonctions de confirmation pour un achat impossible ; aucun montant changé',
        rapport: 'docs/audit/lot-p1bis.md',
    },
];

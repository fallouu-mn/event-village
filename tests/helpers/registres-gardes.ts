/**
 * Lot 13-0 bis — registres des règles ajoutées aux deux gardes générales (docs/audit-lot13-0.md, décisions du 29/11).
 *
 * Lus par tests/audit/lot13-0-recopies-generales.test.ts (REDEFINITIONS_ARGENT, ALTER_FUNCTIONS) et
 * tests/audit/lot13-0-argent-general.test.ts (TABLES_CLASSEES, DDL_ARGENT, APPELS_ECRIVAINS, EXECUTE_DECLARES,
 * ECRITURES_TS). Fichier séparé des deux registres d'origine (recopies-declarees.ts, ecritures-argent.ts) : leurs
 * formes restent celles du lot 13-0.
 *
 * Toute entrée : fichier (migration, ou fichier TypeScript pour ECRITURES_TS), ce qu'elle excuse, une raison d'au moins
 * quatre mots, et le chemin du RAPPORT du lot qui l'inscrit (F8) : tests/audit/lot13-0bis-registres.test.ts vérifie que ce
 * rapport existe et cite la fonction (ou la table) et le fichier. Une entrée qui ne correspond plus à rien rend la garde
 * rouge (registre périmé).
 */

/**
 * Décision 4 (M2) et 6 (M5) : redéfinition d'une fonction d'argent (liste de la garde, écrivain calculé, ou fonction qui
 * écrit une table d'argent), même par ajouts seuls — sauf recopie identique (en-tête et corps normalisés) ; ou fonction
 * nouvelle qui reprend au moins la moitié des lignes d'une fonction d'argent (`source` = la fonction reprise ; ses lignes
 * perdues s'inscrivent à recopies-declarees.ts sous le nom de la fonction nouvelle).
 */
export type RedefinitionArgent = { fichier: string; fonction: string; source?: string; raison: string; rapport: string };

/** Décision 3 (M1) : ALTER FUNCTION / ROUTINE / PROCEDURE sur une fonction déjà définie ; `extrait` est contenu dans l'instruction. */
export type AlterDeclare = { fichier: string; fonction: string; extrait: string; raison: string; rapport: string };

/** Décision 1 (C1) : table créée à partir de GARDES_DEPUIS, classée argent ou non. Une table « argent » entre dans la garde. */
export type TableClassee = { fichier: string; table: string; argent: boolean; raison: string; rapport: string };

/** Décision 7 (M6, M7, F4, F6, F7) : DDL qui nomme une table d'argent ; `extrait` est contenu dans l'instruction (espaces réduits). */
export type DdlDeclare = { fichier: string; table: string; extrait: string; raison: string; rapport: string };

/** Décision 8 (M8) : appel d'un écrivain depuis une fonction nouvelle, ou appel ajouté par une recopie. */
export type AppelDeclare = { fichier: string; fonction: string; ecrivain: string; raison: string; rapport: string };

/** Décision 9 (M9) : EXECUTE (SQL dynamique) ; `fonction` = « (hors fonction) » pour un bloc DO ; `extrait` contenu dans l'instruction. */
export type ExecuteDeclare = { fichier: string; fonction: string; extrait: string; raison: string; rapport: string };

/** Décision 2 (C2) : écriture d'argent nouvelle dans app/, lib/, supabase/functions/ (une entrée par écriture au-delà de l'inventaire). */
export type EcritureTs = { fichier: string; table: string; raison: string; rapport: string };

const L13C1_COMMISSIONS = '20270110000003_l13c1_commissions.sql';
const R_13C1 = 'docs/lot13c1-rapport.md';
const L12E1_STATS = '20270105000001_l12e1_statistiques.sql';
const R_12E1 = 'docs/lot12e1-rapport.md';
const L13C1_CODES = '20270110000001_l13c1_codes.sql';
const LLA_INFOS = '20270115000001_llegala_informations.sql';
const LLA_TEXTES = '20270115000002_llegala_textes.sql';
const LLA_ACCEPT = '20270115000003_llegala_acceptations.sql';
const LLA_REMB = '20270115000004_llegala_remboursements.sql';
const LLA_SIGN = '20270115000005_llegala_signalements.sql';
const R_LLA = 'docs/legal-a-rapport.md';
const LLB_CONSERVATION = '20270116000004_llegalb_conservation.sql';
const LLB_GRAND_LIVRE = '20270116000005_llegalb_grand_livre.sql';
const R_LLB = 'docs/legal-b-rapport.md';
const L13A1_OFFRES = '20270125000001_l13a1_offres.sql';
const L13A1_ABONNEMENTS = '20270125000002_l13a1_abonnements.sql';
const R_13A1 = 'docs/lot13a1-rapport.md';
const L13B_MISE = '20270206000002_l13b_mise_en_avant.sql';
const L13B_DIFFUSION = '20270206000003_l13b_diffusion_admin.sql';
const R_13B = 'docs/lot13b-rapport.md';
const LPROD_ERREURS = '20270226000001_lprod_erreurs.sql';
const R_LPROD = 'docs/prepa-prod-rapport.md';
const LP1_VERSEMENTS = '20270316000001_lp1_versements.sql';
const LP1_SUIVI = '20270316000002_lp1_suivi_paiements.sql';
const R_LP1 = 'docs/audit/lot-p1.md';
const LP1BIS_VERSEMENTS = '20270317000001_lp1bis_versements.sql';
const LP1BIS_PAIEMENTS = '20270317000002_lp1bis_paiements.sql';
const R_LP1BIS = 'docs/audit/lot-p1bis.md';

export const REDEFINITIONS_ARGENT: readonly RedefinitionArgent[] = [
    // ── Lot 13c-1 (parrainage des prestataires), inscrites par le lot 13-0 bis (décision 4 : même par ajouts seuls) ──
    {
        fichier: L13C1_COMMISSIONS,
        fonction: 'public.calculate_referral_commissions',
        raison: 'commissions du côté de la prestataire qui vend (side SELLER), budget commun égal au revenu net, achats chez soi et comptes liés écartés ; côté acheteur inchangé (registre des recopies : RAISE réécrit, bloc N1 déplacé, RETURN devenus EXIT)',
        rapport: R_13C1,
    },
    {
        fichier: L13C1_COMMISSIONS,
        fonction: 'public.fin_referral_on_refund',
        raison: 'remboursement des commissions des deux côtés dans l’ordre de priorité du calcul, côté recopié sur chaque ligne de remplacement et de régularisation (registre des recopies : cinq lignes)',
        rapport: R_13C1,
    },
    // ── Lot 13b (mise en avant payante) ──
    {
        fichier: L13B_MISE,
        fonction: 'public.promotion_payment_start',
        source: 'public.subscription_payment_start',
        raison: 'création du paiement de la mise en avant sur le modèle de l’abonnement : clé d’écran, un paiement en attente par fiche, montant affiché comparé, jours retenus sous verrou, ni fiche vendeuse ni reversement',
        rapport: R_13B,
    },
    // ── Contre-vérification du lot 13b (décision de Fallou du 04/12) ──
    {
        fichier: '20270207000002_l13bcv_indisponible.sql',
        fonction: 'public.promotion_payment_confirm',
        raison: 'ajout seul : paiement reçu quand l’événement n’est plus disponible (annulé, retiré, commencé) remboursé en entier comme une place plus libre, commande jamais activée',
        rapport: 'docs/audit-13b.md',
    },
    // Lot « Ajustements du cahier des charges » (décisions de Fallou du 05/12)
    {
        fichier: '20270210000001_lcdc_abonnement_facultatif.sql',
        fonction: 'public.admin_subscription_grant',
        raison: 'ajout seul : période offerte par le super-administrateur limitée à 90 jours (offre Founders), le reste inchangé',
        rapport: 'docs/cdc-ajustements-rapport.md',
    },
    {
        fichier: '20270210000002_lcdc_ambassadeur.sql',
        fonction: 'public.calculate_referral_commissions',
        raison: 'annexe C : deuxième niveau d’un billet acheté par le filleul client d’un Ambassadeur lu dans referral_config.rate_n2_ticket (3 %), jamais rétroactif ; deux lignes déclarées au registre des recopies',
        rapport: 'docs/cdc-ajustements-rapport.md',
    },
    {
        fichier: '20270210000003_lcdc_acompte_fixe.sql',
        fonction: 'public.order_venue_menu',
        raison: 'acompte en montant fixe servi au menu (deposit_amount) ; pourcentage vide quand un montant fixe est choisi (une ligne déclarée)',
        rapport: 'docs/cdc-ajustements-rapport.md',
    },
    {
        fichier: '20270210000004_lcdc_guichet_wave_om.sql',
        fonction: 'public.counter_sale',
        raison: 'vente au guichet en espèces, Wave ou Orange Money directs : moyen contrôlé et écrit sur le paiement hors plateforme, seules les espèces entrent dans la caisse',
        rapport: 'docs/cdc-ajustements-rapport.md',
    },
    // ── Lot 13f-1 (campagnes de messages) ──
    {
        fichier: '20270212000003_l13f1_recopies.sql',
        fonction: 'public.notification_outbox_claim',
        raison: 'les avis de service passent devant les messages de campagne ; une campagne est revérifiée au moment d’envoyer (annulée, en pause, hors plage, accord retiré, organisateur coupé) ; les SMS de campagne sortent du budget quotidien des SMS facultatifs ; aucune écriture d’argent ajoutée',
        rapport: 'docs/lot13f1-rapport.md',
    },
    // ── Lot « Nettoyage et dossier de passation » (petit reste C3) ──
    {
        fichier: '20270218000001_lnet_petits_restes.sql',
        fonction: 'public.notification_outbox_claim',
        raison: 'les rappels des favoris sont revérifiés au moment d’envoyer (événement retiré, annulé ou commencé, billet acheté entre-temps, plus aucune place en vente) et annulés sinon ; ajouts seuls, aucune écriture d’argent ajoutée',
        rapport: 'docs/nettoyage-passation-rapport.md',
    },
    // ── Lot « Préparation de la production » : purge des erreurs de plus de 30 jours ajoutée à la purge générale ──
    {
        fichier: LPROD_ERREURS,
        fonction: 'public.retention_purge',
        raison: 'recopie par ajouts seuls : les erreurs applicatives de plus de trente jours sont retirées avant l’étape des paiements anciens, inchangée ; aucune écriture d’argent nouvelle, la purge des paiements de plus de dix ans reste celle du lot Légal B',
        rapport: R_LPROD,
    },
    // ── Lot « Catégories gérées par le super-administrateur » ──
    {
        fichier: '20270303000002_lcat_evenements.sql',
        fonction: 'public.event_update',
        raison: 'contrôle de la catégorie lu dans event_categories (existe et visible quand elle change) ; l’écriture du grand livre de cette fonction est recopiée telle quelle',
        rapport: 'docs/admin-categories-rapport.md',
    },
    // ── Lot « Droits admin — A » ──
    {
        fichier: '20270310000002_ldroa_evenements.sql',
        fonction: 'public.event_cancel',
        raison: 'recopie par ajouts seuls : motif destiné au partenaire exigé quand l’administration annule, écrit sur la ligne d’annulation ; remboursements et ordre des verrous inchangés',
        rapport: 'docs/droits-admin-a-rapport.md',
    },
    {
        fichier: '20270310000003_ldroa_argent.sql',
        fonction: 'public.cashout_admin_decide',
        raison: 'retrait réservé au super-administrateur avec mot de passe récent, droit lu par admin_can, avis au bénéficiaire ; chaque écriture et chaque règle de renvoi inchangées',
        rapport: 'docs/droits-admin-a-rapport.md',
    },
    {
        fichier: '20270310000003_ldroa_argent.sql',
        fonction: 'public.cashout_admin_not_sent',
        raison: 'recopie par ajouts seuls : avis au bénéficiaire d’un retrait constaté non versé, avec le motif ; écriture et contrôles inchangés',
        rapport: 'docs/droits-admin-a-rapport.md',
    },
    {
        fichier: '20270310000003_ldroa_argent.sql',
        fonction: 'public.ticket_refund_request',
        raison: 'raison d’une liste fermée exigée d’un administrateur (sauf le porteur pour son billet reporté), avis à l’organisatrice, auteur ajouté aux avis ; montants, parts et versement inchangés',
        rapport: 'docs/droits-admin-a-rapport.md',
    },
    {
        fichier: '20270310000003_ldroa_argent.sql',
        fonction: 'public.hall_reservation_cancel',
        raison: 'droit des remboursements seul pour l’administration, raison d’une liste fermée ; part remboursée et écritures inchangées',
        rapport: 'docs/droits-admin-a-rapport.md',
    },
    {
        fichier: '20270310000003_ldroa_argent.sql',
        fonction: 'public.table_reservation_cancel',
        raison: 'droit des remboursements seul pour l’administration, raison d’une liste fermée ; part remboursée, aperçu et écritures inchangés',
        rapport: 'docs/droits-admin-a-rapport.md',
    },
    {
        fichier: '20270310000003_ldroa_argent.sql',
        fonction: 'public.order_admin_cancel',
        raison: 'payeur du remboursement choisi explicitement, plus déduit de la faute ; calcul et écritures de la commande inchangés',
        rapport: 'docs/droits-admin-a-rapport.md',
    },
    {
        fichier: '20270310000003_ldroa_argent.sql',
        fonction: 'public.order_absence_decide',
        raison: 'payeur du remboursement choisi explicitement, plus Event Village par défaut ; montant rendu et écritures inchangés',
        rapport: 'docs/droits-admin-a-rapport.md',
    },
    {
        fichier: '20270310000003_ldroa_argent.sql',
        fonction: 'public.event_cash_refund_mark_admin',
        raison: 'réservée au super-administrateur, organisatrice suspendue ou injoignable ; même marque écrite, motif complété de la situation',
        rapport: 'docs/droits-admin-a-rapport.md',
    },
    {
        fichier: '20270310000003_ldroa_argent.sql',
        fonction: 'public.order_cancel',
        raison: 'droit de l’administration lu par admin_can (refunds.manage seul) ; règles du client et de l’établissement, montants et écritures inchangés',
        rapport: 'docs/droits-admin-a-rapport.md',
    },
    {
        fichier: '20270310000002_ldroa_evenements.sql',
        fonction: 'public.admin_subscription_grant',
        raison: 'une donnée ajoutée à l’avis (auteur : administration) ; offre donnée et écritures inchangées',
        rapport: 'docs/droits-admin-a-rapport.md',
    },
    // ── Lot B3 (C1, F4) : le client ne lit plus qui paie son remboursement ──
    {
        fichier: '20270314000001_lb3_payeur.sql',
        fonction: 'public.order_admin_cancel',
        raison: 'le payeur n’est plus ajouté au motif, il va seulement dans orders.refund_payer ; contrôles, calcul et écritures inchangés',
        rapport: 'docs/lot-b3-fuites-rapport.md',
    },
    {
        fichier: '20270314000001_lb3_payeur.sql',
        fonction: 'public.order_absence_decide',
        raison: 'le payeur n’est plus ajouté au motif, il va seulement dans orders.refund_payer ; montant rendu et écritures inchangés',
        rapport: 'docs/lot-b3-fuites-rapport.md',
    },
    {
        fichier: '20270314000001_lb3_payeur.sql',
        fonction: 'private.order_close_apply',
        raison: 'le journal de l’administration garde le payeur à part du motif ; remboursement, montants et écritures inchangés',
        rapport: 'docs/lot-b3-fuites-rapport.md',
    },
    // ── Lot P1-bis (points d’argent laissés par P1) ──
    {
        fichier: LP1BIS_VERSEMENTS,
        fonction: 'public.cashout_second_transaction',
        raison: 'ajouts : alerte gardée, versement encore à envoyer bloqué (R-4), et l’avis dit s’il est bloqué ; condition et journal inchangés',
        rapport: R_LP1BIS,
    },
    {
        fichier: LP1BIS_VERSEMENTS,
        fonction: 'public.cashout_settle',
        raison: 'ajouts seuls : une issue contraire à celle déjà écrite prévient les administrateurs, une fois par transaction (M-4, M-1) ; « échoué » ne solde plus un versement incertain (B-1) ni un envoi dont une autre transaction est dite réussie (I-2) : rien n’est rendu, un administrateur décide',
        rapport: R_LP1BIS,
    },
    {
        fichier: LP1BIS_VERSEMENTS,
        fonction: 'public.cashouts_effects_resume',
        raison: 'reprise en échec : avis propre à la reprise au lieu du drapeau de retard, qui disait « retardé » à un client déjà payé (M-2)',
        rapport: R_LP1BIS,
    },
    {
        fichier: LP1BIS_VERSEMENTS,
        fonction: 'public.cashout_admin_decide',
        raison: 'ajouts seuls : refus si la ligne n’est plus sur l’envoi relu (double « Renvoyer »), déblocage d’une seconde transaction annoncé au déclencheur, alertes closes (R-4) ; « Renvoyer » confirme sans renvoi si une transaction connue est réussie, refuse si l’une est en cours ou n’a pas été relue, et refuse un retrait déjà rendu (B-1) ; « Marquer versé » refuse l’identifiant d’un autre versement ou d’un paiement (relecture, R-1)',
        rapport: R_LP1BIS,
    },
    {
        fichier: LP1BIS_VERSEMENTS,
        fonction: 'public.cashout_admin_not_sent',
        raison: 'ajout seul : refus si une transaction est connue par une alerte du versement (R-1)',
        rapport: R_LP1BIS,
    },
    {
        fichier: LP1BIS_PAIEMENTS,
        fonction: 'public.payment_release',
        raison: 'ajout seul : un paiement « à vérifier » n’est jamais libéré, contrôle sous le verrou du paiement (M-5)',
        rapport: R_LP1BIS,
    },
];

export const ALTER_FUNCTIONS: readonly AlterDeclare[] = [];

export const TABLES_CLASSEES: readonly TableClassee[] = [
    // ── Lot « Catégories gérées par le super-administrateur » ──
    {
        fichier: '20270303000001_lcat_categories.sql',
        table: 'public.event_categories',
        argent: false,
        raison: 'catégories d’événement (nom, ordre, visible, photo, icône, couleur) ; aucun montant, RLS active, fermée à anon et authenticated',
        rapport: 'docs/admin-categories-rapport.md',
    },
    // ── Lot « Finitions » ──
    {
        fichier: '20270224000001_lfin_avis_schema.sql',
        table: 'public.venue_reviews',
        argent: false,
        raison: 'avis vérifiés des salles et des établissements (note, texte, source honorée) ; aucun montant, RLS active, fermée à anon et authenticated',
        rapport: 'docs/finitions-rapport.md',
    },
    {
        fichier: '20270224000001_lfin_avis_schema.sql',
        table: 'public.review_replies',
        argent: false,
        raison: 'réponse publique du prestataire à un avis (texte, délai de 48 heures, masquage admin) ; aucun montant, RLS active, fermée à anon et authenticated',
        rapport: 'docs/finitions-rapport.md',
    },
    // ── Lot 13c-1, classée par le lot 13-0 bis ──
    {
        fichier: L13C1_CODES,
        table: 'public.referral_code_aliases',
        argent: false,
        raison: 'anciens codes de parrainage gardés comme alias (code, compte, date) : aucun montant, RLS active, fermée à anon et authenticated',
        rapport: R_13C1,
    },
    // ── Lot « Légal A » ──
    {
        fichier: LLA_INFOS,
        table: 'public.legal_settings',
        argent: false,
        raison: 'informations légales de l’exploitant (texte, oui ou non, taux de TVA affiché sur le reçu) : aucun montant encaissé ni calculé, RLS active, fermée à anon et authenticated',
        rapport: R_LLA,
    },
    {
        fichier: LLA_INFOS,
        table: 'public.legal_settings_history',
        argent: false,
        raison: 'historique des informations légales (clé, ancienne et nouvelle valeur, auteur, date) : aucun montant, RLS active, fermée à anon et authenticated',
        rapport: R_LLA,
    },
    {
        fichier: LLA_TEXTES,
        table: 'public.legal_documents',
        argent: false,
        raison: 'versions publiées des textes légaux (texte figé, numéro, date) : aucun montant, RLS active, fermée à anon et authenticated',
        rapport: R_LLA,
    },
    {
        fichier: LLA_ACCEPT,
        table: 'public.legal_acceptances',
        argent: false,
        raison: 'acceptations des conditions (compte, version, canal, cases, paiement rattaché en lecture) : aucun montant, RLS active, fermée à anon et authenticated',
        rapport: R_LLA,
    },
    {
        fichier: LLA_REMB,
        table: 'public.event_city_changes',
        argent: false,
        raison: 'journal des changements de ville d’un événement (ancienne et nouvelle ville, date) : aucun montant, RLS active, fermée à anon et authenticated',
        rapport: R_LLA,
    },
    {
        fichier: LLA_REMB,
        table: 'public.refund_overdue_alerts',
        argent: false,
        raison: 'alertes déjà envoyées pour un remboursement en retard (remboursement, date, nombre de destinataires) : aucun montant, RLS active, fermée à anon et authenticated',
        rapport: R_LLA,
    },
    {
        fichier: LLA_SIGN,
        table: 'public.content_reports',
        argent: false,
        raison: 'signalements de contenus (fiche, motif, détail, suite donnée) : aucun montant, RLS active, fermée à anon et authenticated',
        rapport: R_LLA,
    },
    // ── Lot « Légal B » ──
    {
        fichier: LLB_CONSERVATION,
        table: 'public.retention_purge_runs',
        argent: false,
        raison: 'compte rendu des purges de conservation (nom de la purge, nombre de lignes, date) : jamais un contenu ni un montant, RLS active, fermée à anon et authenticated',
        rapport: R_LLB,
    },
    // ── Lot 13a-1 (abonnements des professionnels) ──
    {
        fichier: L13A1_OFFRES,
        table: 'public.partner_subscriptions',
        argent: true,
        raison: 'périodes d’abonnement payées, offertes ou changées au prorata : prix catalogue et montant payé figés, paiement lié ; écrite seulement par les fonctions de la base',
        rapport: R_13A1,
    },
    {
        fichier: L13A1_OFFRES,
        table: 'public.subscription_settings',
        argent: false,
        raison: 'une ligne : durée de l’essai gratuit par défaut en jours ; aucun montant, RLS active, fermée à anon et authenticated',
        rapport: R_13A1,
    },
    {
        fichier: L13A1_OFFRES,
        table: 'public.subscription_plan_changes',
        argent: false,
        raison: 'journal des modifications des offres (avant, après, auteur, motif) : aucune somme encaissée ni due, fermée à anon et authenticated',
        rapport: R_13A1,
    },
    {
        fichier: L13A1_OFFRES,
        table: 'public.subscription_trial_grants',
        argent: false,
        raison: 'essais déjà accordés (fiche, compte, empreinte du numéro, jours) pour un essai par compte et par numéro ; aucun montant',
        rapport: R_13A1,
    },
    {
        fichier: L13A1_OFFRES,
        table: 'public.subscription_reminders',
        argent: false,
        raison: 'rappels de fin d’essai ou d’offre déjà envoyés (J-7, J-3, fin) pour ne jamais les envoyer deux fois ; aucun montant',
        rapport: R_13A1,
    },
    // ── Lot « theme/animation » (rappels des favoris) ──
    {
        fichier: '20270205000001_ltheme_rappels_favoris.sql',
        table: 'public.favorite_reminders',
        argent: false,
        raison: 'rappels des favoris déjà préparés (« C’est demain », « Il reste peu de places ») pour ne jamais les envoyer deux fois et plafonner à deux par jour ; aucun montant',
        rapport: 'docs/theme-animation-rapport.md',
    },
    // ── Lot 13b (mise en avant payante) ──
    {
        fichier: L13B_MISE,
        table: 'public.promotion_plans',
        argent: true,
        raison: 'forfaits de mise en avant (durée et prix en francs entiers) : le prix y est lu pour créer chaque paiement, comme subscription_plans',
        rapport: R_13B,
    },
    {
        fichier: L13B_MISE,
        table: 'public.promotion_orders',
        argent: true,
        raison: 'commandes de mise en avant : prix figé, montant payé, paiement lié, état (en attente, active, remboursée) ; activées seulement sur un paiement confirmé',
        rapport: R_13B,
    },
    {
        fichier: L13B_MISE,
        table: 'public.promotion_settings',
        argent: false,
        raison: 'nombre d’emplacements payants simultanés réglé par le super-administrateur ; aucun montant',
        rapport: R_13B,
    },
    {
        fichier: L13B_MISE,
        table: 'public.promotion_admin_actions',
        argent: false,
        raison: 'journal des décisions du super-administrateur (prix d’un forfait avant et après, emplacements, mise en avant offerte, prolongation) avec motif ; n’écrit aucun solde',
        rapport: R_13B,
    },
    {
        fichier: L13B_MISE,
        table: 'public.promotion_days',
        argent: false,
        raison: 'occupation des emplacements jour par jour (jour, numéro d’emplacement, commande, événement) pour interdire la sur-réservation ; aucun montant',
        rapport: R_13B,
    },
    {
        fichier: L13B_MISE,
        table: 'public.promotion_reminders',
        argent: false,
        raison: 'rappels de la veille et de la fin déjà envoyés, pour ne jamais les envoyer deux fois ; aucun montant',
        rapport: R_13B,
    },
    // ── Lot 13f-1 (campagnes de messages) : aucune table d’argent ──
    {
        fichier: '20270212000001_l13f1_campagnes_schema.sql',
        table: 'public.campaign_settings',
        argent: false,
        raison: 'réglages des campagnes (plage d’envoi, coût estimé d’un SMS et budget mensuel des SMS, rythme, limite hebdomadaire, modération) : estimations seulement, aucun paiement ni solde, rien n’est facturé au lot 13f-1',
        rapport: 'docs/lot13f1-rapport.md',
    },
    {
        fichier: '20270212000001_l13f1_campagnes_schema.sql',
        table: 'public.campaign_senders',
        argent: false,
        raison: 'noms d’émetteur des campagnes d’Event Village (ajouter, renommer, masquer) ; aucun montant',
        rapport: 'docs/lot13f1-rapport.md',
    },
    {
        fichier: '20270212000001_l13f1_campagnes_schema.sql',
        table: 'public.campaign_recipients',
        argent: false,
        raison: 'destinataires figés d’une campagne, un par canal, avec l’état d’envoi et le coût estimé du SMS (compteur du budget mensuel) ; aucun paiement ni solde',
        rapport: 'docs/lot13f1-rapport.md',
    },
    {
        fichier: '20270212000001_l13f1_campagnes_schema.sql',
        table: 'private.campaign_stop_key',
        argent: false,
        raison: 'clé secrète qui signe les liens de désabonnement ; aucun montant',
        rapport: 'docs/lot13f1-rapport.md',
    },
    {
        fichier: '20270212000001_l13f1_campagnes_schema.sql',
        table: 'public.campaign_stop_codes',
        argent: false,
        raison: 'codes courts des liens de désabonnement (un par personne et par portée : Event Village ou un organisateur) ; aucun montant',
        rapport: 'docs/lot13f1-rapport.md',
    },
    {
        fichier: '20270212000001_l13f1_campagnes_schema.sql',
        table: 'public.campaign_partner_blocks',
        argent: false,
        raison: 'organisateurs dont une personne a coupé les messages ; aucun montant',
        rapport: 'docs/lot13f1-rapport.md',
    },
    {
        fichier: '20270212000001_l13f1_campagnes_schema.sql',
        table: 'public.campaign_stop_events',
        argent: false,
        raison: 'journal des désabonnements et des retours en arrière (lien, portée, campagne, réglage d’avant) ; aucun montant',
        rapport: 'docs/lot13f1-rapport.md',
    },
    {
        fichier: '20270212000001_l13f1_campagnes_schema.sql',
        table: 'public.campaign_partner_quotas',
        argent: false,
        raison: 'nombre de SMS par mois accordé à un organisateur par le super-administrateur (0 par défaut) ; un nombre de messages, aucun montant ni paiement',
        rapport: 'docs/lot13f1-rapport.md',
    },
    // ── Lot 13e (un compte plusieurs activités, page publique du prestataire) : aucune table d’argent ──
    {
        fichier: '20270215000001_l13e_page_publique_schema.sql',
        table: 'public.partner_slug_history',
        argent: false,
        raison: 'anciens noms courts des pages publiques, gardés pour rediriger l’ancien lien ; aucun montant',
        rapport: 'docs/lot13e-rapport.md',
    },
    {
        fichier: '20270215000001_l13e_page_publique_schema.sql',
        table: 'public.partner_media',
        argent: false,
        raison: 'photos et liens de vidéos de la page publique d’un prestataire ; aucun montant',
        rapport: 'docs/lot13e-rapport.md',
    },
    {
        fichier: '20270215000001_l13e_page_publique_schema.sql',
        table: 'public.partner_media_limits',
        argent: false,
        raison: 'nombre de photos et de vidéos permis par offre, réglé par le super-administrateur ; aucun prix ni paiement',
        rapport: 'docs/lot13e-rapport.md',
    },
    {
        fichier: '20270215000001_l13e_page_publique_schema.sql',
        table: 'public.partner_reviews',
        argent: false,
        raison: 'avis vérifiés des clients venus à un événement du prestataire (note et texte) ; aucun montant',
        rapport: 'docs/lot13e-rapport.md',
    },
    // ── Lot « Préparation de la production » : groupes et occurrences d’erreurs (aucun montant, aucune donnée personnelle) ──
    {
        fichier: LPROD_ERREURS,
        table: 'public.app_error_groups',
        argent: false,
        raison: 'types d’erreurs regroupés par empreinte (source, nom, message assaini, compteur, dates) lus par le super-administrateur sur /admin/erreurs ; fermée à anon et authenticated, service_role seul',
        rapport: R_LPROD,
    },
    {
        fichier: LPROD_ERREURS,
        table: 'public.app_error_events',
        argent: false,
        raison: 'occurrences d’erreurs (groupe, chemin seul, date) pour le pic des dix dernières minutes ; aucune donnée personnelle, purgées après trente jours par la purge générale',
        rapport: R_LPROD,
    },
    // ── Lot P1 (défauts D1 et D3 : suivi des paiements) ──
    {
        fichier: LP1_SUIVI,
        table: 'public.payment_watch',
        argent: false,
        raison: 'suivi interne des paiements (échecs de vérification de suite, prochain essai, mise « à vérifier ») : aucun montant, RLS active, fermée à anon et authenticated',
        rapport: R_LP1,
    },
    // ── Lot P1-bis (points d’argent laissés par P1) ──
    {
        fichier: LP1BIS_VERSEMENTS,
        table: 'public.cashout_alerts',
        argent: false,
        raison: 'alertes d’un versement (seconde transaction, issue contraire) et qui les a vérifiées : aucun montant, RLS active, écrite par les fonctions de la base seules',
        rapport: R_LP1BIS,
    },
    {
        fichier: LP1BIS_PAIEMENTS,
        table: 'public.task_watch',
        argent: false,
        raison: 'passages de suite où la tâche des paiements a remis des étapes : aucun montant, RLS active, écrite par task_deferred_record seule',
        rapport: R_LP1BIS,
    },
];

export const DDL_ARGENT: readonly DdlDeclare[] = [
    // ── Lot 12e-1 (statistiques des commandes), inscrits par le lot 13-0 bis : index partiels de lecture seule ──
    {
        fichier: L12E1_STATS,
        table: 'orders',
        extrait: 'idx_orders_stats_partner ON public.orders',
        raison: 'index de lecture des statistiques des commandes (lot 12e-1) : aucune écriture, aucune contrainte d’unicité, même table',
        rapport: R_12E1,
    },
    {
        fichier: L12E1_STATS,
        table: 'orders',
        extrait: 'idx_orders_stats_venue ON public.orders',
        raison: 'index de lecture des statistiques des commandes (lot 12e-1) : aucune écriture, aucune contrainte d’unicité, même table',
        rapport: R_12E1,
    },
    {
        fichier: L12E1_STATS,
        table: 'orders',
        extrait: 'idx_orders_stats_received ON public.orders',
        raison: 'index de lecture des statistiques des commandes (lot 12e-1) : aucune écriture, aucune contrainte d’unicité, même table',
        rapport: R_12E1,
    },
    {
        fichier: L12E1_STATS,
        table: 'orders',
        extrait: 'idx_orders_stats_handover_partner ON public.orders',
        raison: 'index de lecture des statistiques des commandes (lot 12e-1) : aucune écriture, aucune contrainte d’unicité, même table',
        rapport: R_12E1,
    },
    {
        fichier: L12E1_STATS,
        table: 'orders',
        extrait: 'idx_orders_stats_handover ON public.orders',
        raison: 'index de lecture des statistiques des commandes (lot 12e-1) : aucune écriture, aucune contrainte d’unicité, même table',
        rapport: R_12E1,
    },
    {
        fichier: L12E1_STATS,
        table: 'finance_ledger',
        extrait: 'idx_finance_ledger_stats_partner ON public.finance_ledger',
        raison: 'index de lecture des statistiques des commandes (lot 12e-1) : aucune écriture, aucune contrainte d’unicité, même table',
        rapport: R_12E1,
    },
    {
        fichier: L12E1_STATS,
        table: 'finance_ledger',
        extrait: 'idx_finance_ledger_stats ON public.finance_ledger',
        raison: 'index de lecture des statistiques des commandes (lot 12e-1) : aucune écriture, aucune contrainte d’unicité, même table',
        rapport: R_12E1,
    },
    {
        fichier: L12E1_STATS,
        table: 'refunds',
        extrait: 'idx_refunds_created ON public.refunds',
        raison: 'index de lecture des statistiques des commandes (lot 12e-1) : aucune écriture, aucune contrainte d’unicité, même table',
        rapport: R_12E1,
    },
    // ── Lot 13c-1 (parrainage des prestataires), inscrits par le lot 13-0 bis : côté de la commission (cv13c1-3 S3) ──
    {
        fichier: L13C1_CODES,
        table: 'referral_commissions',
        extrait: "ADD COLUMN IF NOT EXISTS side text NOT NULL DEFAULT 'BUYER'",
        raison: 'colonne side (acheteur ou vendeur) ; valeur par défaut BUYER : les commissions existantes restent du côté de l’acheteur',
        rapport: R_13C1,
    },
    {
        fichier: L13C1_CODES,
        table: 'referral_commissions',
        extrait: 'DROP CONSTRAINT IF EXISTS referral_commissions_side_check',
        raison: 'contrainte du côté retirée avant d’être posée (migration rejouable)',
        rapport: R_13C1,
    },
    {
        fichier: L13C1_CODES,
        table: 'referral_commissions',
        extrait: 'ADD CONSTRAINT referral_commissions_side_check',
        raison: 'côté limité à BUYER ou SELLER',
        rapport: R_13C1,
    },
    {
        fichier: L13C1_CODES,
        table: 'referral_commissions',
        extrait: 'uq_referral_commissions_side ON public.referral_commissions',
        raison: 'une commission par paiement, côté et génération : un double calcul ne paie jamais deux fois',
        rapport: R_13C1,
    },
    {
        fichier: L13C1_CODES,
        table: 'referral_commissions',
        extrait: 'uq_referral_commissions_sponsor ON public.referral_commissions',
        raison: 'un même parrain jamais payé deux fois pour un paiement, quel que soit le côté',
        rapport: R_13C1,
    },
    // ── Lot « Légal B » (G26) : grand livre en lecture seule hors du moteur ──
    {
        fichier: LLB_GRAND_LIVRE,
        table: 'finance_ledger',
        extrait: 'DROP TRIGGER IF EXISTS trg_finance_ledger_frozen ON public.finance_ledger',
        raison: 'verrou retiré avant d’être posé (migration rejouable)',
        rapport: R_LLB,
    },
    {
        fichier: LLB_GRAND_LIVRE,
        table: 'finance_ledger',
        extrait: 'CREATE TRIGGER trg_finance_ledger_frozen BEFORE UPDATE OR DELETE ON public.finance_ledger',
        raison: 'verrou du grand livre : suppression refusée, modification refusée sauf la date de disponibilité décalée par le moteur ; aucune écriture',
        rapport: R_LLB,
    },
    // ── Lot 13a-1 (abonnements des professionnels) ──
    {
        fichier: L13A1_OFFRES,
        table: 'subscription_plans',
        extrait: 'ALTER TABLE public.subscription_plans ADD COLUMN IF NOT EXISTS price_quarterly',
        raison: 'colonnes des offres modifiables (prix trimestriel, avantages, limites, ordre, offre conseillée) et contrôle des montants entiers ; aucune ligne écrite',
        rapport: R_13A1,
    },
    {
        fichier: L13A1_OFFRES,
        table: 'finance_ledger',
        extrait: 'ALTER TABLE public.finance_ledger DROP CONSTRAINT IF EXISTS finance_ledger_account_kind_check',
        raison: 'compte ABONNEMENT et écriture ABONNEMENT (positive) ajoutés aux contraintes du grand livre, liés l’un à l’autre ; les autres comptes et types inchangés',
        rapport: R_13A1,
    },
    {
        fichier: L13A1_OFFRES,
        table: 'partner_subscriptions',
        extrait: 'idx_partner_subscriptions_partner ON public.partner_subscriptions',
        raison: 'index de lecture des périodes d’une fiche par date de fin (état, rappels) : aucune écriture, aucune unicité',
        rapport: R_13A1,
    },
    {
        fichier: L13A1_OFFRES,
        table: 'partner_subscriptions',
        extrait: 'ALTER TABLE public.partner_subscriptions ENABLE ROW LEVEL SECURITY',
        raison: 'RLS active sur la table des périodes d’abonnement dès sa création : aucune ligne visible sans politique',
        rapport: R_13A1,
    },
    {
        fichier: L13A1_OFFRES,
        table: 'partner_subscriptions',
        extrait: 'REVOKE ALL ON TABLE public.partner_subscriptions FROM PUBLIC, anon, authenticated',
        raison: 'aucun droit d’écriture ni de lecture par défaut pour anon et authenticated sur les périodes d’abonnement',
        rapport: R_13A1,
    },
    {
        fichier: L13A1_OFFRES,
        table: 'partner_subscriptions',
        extrait: 'GRANT SELECT ON TABLE public.partner_subscriptions TO authenticated',
        raison: 'lecture seule pour un compte connecté, bornée par la politique à ses propres périodes ; aucune écriture REST',
        rapport: R_13A1,
    },
    {
        fichier: L13A1_OFFRES,
        table: 'partner_subscriptions',
        extrait: 'GRANT ALL ON TABLE public.partner_subscriptions TO service_role',
        raison: 'droits du serveur et des fonctions de la base sur la table des périodes, comme les autres tables d’argent',
        rapport: R_13A1,
    },
    {
        fichier: L13A1_OFFRES,
        table: 'partner_subscriptions',
        extrait: 'DROP POLICY IF EXISTS partner_subscriptions_own_read ON public.partner_subscriptions',
        raison: 'politique de lecture recréée pour que la migration soit rejouable, même contenu',
        rapport: R_13A1,
    },
    {
        fichier: L13A1_OFFRES,
        table: 'partner_subscriptions',
        extrait: 'CREATE POLICY partner_subscriptions_own_read ON public.partner_subscriptions',
        raison: 'une partenaire ne lit que les périodes de sa propre fiche (partners.user_id = auth.uid()) ; aucune politique d’écriture',
        rapport: R_13A1,
    },
    // ── Lot 13b (mise en avant payante) ──
    {
        fichier: L13B_MISE,
        table: 'promotion_plans',
        extrait: 'ALTER TABLE public.promotion_plans ENABLE ROW LEVEL SECURITY',
        raison: 'RLS active sur les forfaits dès leur création, sans aucune politique : aucune lecture ni écriture REST',
        rapport: R_13B,
    },
    {
        fichier: L13B_MISE,
        table: 'promotion_plans',
        extrait: 'REVOKE ALL ON TABLE public.promotion_plans FROM PUBLIC, anon, authenticated',
        raison: 'aucun droit par défaut pour anon et authenticated sur les forfaits de mise en avant',
        rapport: R_13B,
    },
    {
        fichier: L13B_MISE,
        table: 'promotion_plans',
        extrait: 'GRANT SELECT ON TABLE public.promotion_plans TO service_role',
        raison: 'lecture seule du serveur ; toute écriture passe par les fonctions de la base inscrites au registre',
        rapport: R_13B,
    },
    {
        fichier: L13B_MISE,
        table: 'promotion_orders',
        extrait: 'idx_promotion_orders_partner ON public.promotion_orders',
        raison: 'index de lecture des commandes d’une fiche par date (écran de l’organisateur) : aucune écriture, aucune unicité',
        rapport: R_13B,
    },
    {
        fichier: L13B_MISE,
        table: 'promotion_plans',
        extrait: 'idx_promotion_plans_name ON public.promotion_plans',
        raison: 'deux forfaits ne portent pas le même nom (unicité sur le nom seul) : aucune écriture, aucun montant',
        rapport: R_13B,
    },
    {
        fichier: L13B_MISE,
        table: 'promotion_orders',
        extrait: 'idx_promotion_orders_event ON public.promotion_orders',
        raison: 'index de lecture des commandes d’un événement par jour de fin (pastille, tâche quotidienne) : aucune unicité',
        rapport: R_13B,
    },
    {
        fichier: L13B_MISE,
        table: 'promotion_orders',
        extrait: 'idx_promotion_orders_running ON public.promotion_orders',
        raison: 'index partiel de lecture des mises en avant actives (rang du catalogue) : aucune écriture, aucune unicité',
        rapport: R_13B,
    },
    {
        fichier: L13B_MISE,
        table: 'promotion_orders',
        extrait: 'ALTER TABLE public.promotion_orders ENABLE ROW LEVEL SECURITY',
        raison: 'RLS active sur les commandes de mise en avant dès leur création : aucune ligne visible sans politique',
        rapport: R_13B,
    },
    {
        fichier: L13B_MISE,
        table: 'promotion_orders',
        extrait: 'REVOKE ALL ON TABLE public.promotion_orders FROM PUBLIC, anon, authenticated',
        raison: 'aucun droit par défaut pour anon et authenticated sur les commandes de mise en avant',
        rapport: R_13B,
    },
    {
        fichier: L13B_MISE,
        table: 'promotion_orders',
        extrait: 'GRANT SELECT ON TABLE public.promotion_orders TO authenticated',
        raison: 'lecture seule pour un compte connecté, bornée par la politique à ses propres commandes ; aucune écriture REST',
        rapport: R_13B,
    },
    {
        fichier: L13B_MISE,
        table: 'promotion_orders',
        extrait: 'GRANT ALL ON TABLE public.promotion_orders TO service_role',
        raison: 'droits du serveur et des fonctions de la base sur les commandes, comme les autres tables d’argent',
        rapport: R_13B,
    },
    {
        fichier: L13B_MISE,
        table: 'promotion_orders',
        extrait: 'DROP POLICY IF EXISTS promotion_orders_own_read ON public.promotion_orders',
        raison: 'politique de lecture recréée pour que la migration soit rejouable, même contenu',
        rapport: R_13B,
    },
    {
        fichier: L13B_MISE,
        table: 'promotion_orders',
        extrait: 'CREATE POLICY promotion_orders_own_read ON public.promotion_orders',
        raison: 'un organisateur ne lit que les commandes de sa propre fiche (partners.user_id = auth.uid()) ; aucune politique d’écriture',
        rapport: R_13B,
    },
    {
        fichier: L13B_MISE,
        table: 'finance_ledger',
        extrait: 'ALTER TABLE public.finance_ledger DROP CONSTRAINT IF EXISTS finance_ledger_account_kind_check',
        raison: 'compte MISE_EN_AVANT et écriture MISE_EN_AVANT (positive) ajoutés aux contraintes du grand livre, liés l’un à l’autre ; les autres comptes et types inchangés',
        rapport: R_13B,
    },
    {
        fichier: L13B_MISE,
        table: 'payments',
        extrait: 'ALTER TABLE public.payments DROP CONSTRAINT IF EXISTS payments_promotion_l13b',
        raison: 'un paiement de mise en avant n’a ni fiche vendeuse, ni événement, ni reversement : il n’entre jamais dans les ventes ni dans le crédit de l’organisateur',
        rapport: R_13B,
    },
    // ── Lot B1 (C1) : règles de lecture seulement, aucune écriture ni aucun privilège changé ──
    {
        fichier: '20270312000001_lc1_temps_reel.sql',
        table: 'refunds',
        extrait: 'ALTER POLICY "admin_signals_admin_read" ON public.admin_signals',
        raison: 'la règle porte sur admin_signals ; elle cite le droit refunds.manage, jamais la table des remboursements',
        rapport: 'docs/lot-b1-lecture-directe-rapport.md',
    },
    {
        fichier: '20270312000002_lc1_fermeture.sql',
        table: 'refunds',
        extrait: 'DROP POLICY IF EXISTS "refunds_read" ON public.refunds',
        raison: 'F3 : plus de lecture directe des remboursements, ni par le client ni par l’administration ; lecture par les routes du site',
        rapport: 'docs/lot-b1-lecture-directe-rapport.md',
    },
    {
        fichier: '20270312000002_lc1_fermeture.sql',
        table: 'payments',
        extrait: 'DROP POLICY IF EXISTS "payments_read" ON public.payments',
        raison: 'F2 : plus de lecture directe des paiements, ni par le client ni par l’administration ; lecture par les routes du site',
        rapport: 'docs/lot-b1-lecture-directe-rapport.md',
    },
    {
        fichier: '20270312000002_lc1_fermeture.sql',
        table: 'withdrawals',
        extrait: 'ALTER POLICY "withdrawals_read" ON public.withdrawals',
        raison: 'C1 : branche administration retirée, chacun lit encore ses propres retraits',
        rapport: 'docs/lot-b1-lecture-directe-rapport.md',
    },
    {
        fichier: '20270312000002_lc1_fermeture.sql',
        table: 'referral_commissions',
        extrait: 'ALTER POLICY "referral_commissions_read" ON public.referral_commissions',
        raison: 'C1 : branche administration retirée, le parrain lit encore ses propres commissions',
        rapport: 'docs/lot-b1-lecture-directe-rapport.md',
    },
    {
        fichier: '20270312000002_lc1_fermeture.sql',
        table: 'subscription_plans',
        extrait: 'ALTER POLICY "subscription_plans_read_active" ON public.subscription_plans',
        raison: 'C1 : branche administration retirée, les offres actives restent lisibles par tous',
        rapport: 'docs/lot-b1-lecture-directe-rapport.md',
    },
    {
        fichier: '20270312000002_lc1_fermeture.sql',
        table: 'platform_settings',
        extrait: 'DROP POLICY IF EXISTS "platform_settings_read" ON public.platform_settings',
        raison: 'C1 : l’administration était la seule lectrice ; la vue publique des réglages d’affichage ne change pas',
        rapport: 'docs/lot-b1-lecture-directe-rapport.md',
    },
    // ── Lot B3 (C1, F5 à F11) : colonnes internes retirées de la lecture directe ──
    {
        fichier: '20270314000002_lb3_colonnes.sql',
        table: 'orders',
        extrait: 'REVOKE SELECT (commission_rate, partner_fault, code_hash) ON TABLE public.orders',
        raison: 'F5 et contre-vérification I-2 : taux de commission, faute de l’établissement et empreinte du code fermés au client, les autres colonnes lisibles ne changent pas',
        rapport: 'docs/lot-b3-fuites-rapport.md',
    },
    {
        fichier: '20270314000002_lb3_colonnes.sql',
        table: 'withdrawals',
        extrait: 'REVOKE SELECT ON TABLE public.withdrawals FROM PUBLIC, anon, authenticated',
        raison: 'droit de lecture sur la table retiré, puis rendu colonne par colonne juste après',
        rapport: 'docs/lot-b3-fuites-rapport.md',
    },
    {
        fichier: '20270314000002_lb3_colonnes.sql',
        table: 'withdrawals',
        extrait: 'GRANT SELECT ( id, user_id, gross_amount, fee_rate, fee_amount, net_amount, withdrawal_method, payment_details, external_reference, status, processed_at, rejection_reason, created_at, updated_at, account_kind, operator, phone_number, cashout_id, client_idempotency_key, otp_verified_at ) ON TABLE public.withdrawals TO anon, authenticated',
        raison: 'F9 : auteur du traitement (processed_by) fermé ; lecture des autres colonnes rendue, aucune écriture',
        rapport: 'docs/lot-b3-fuites-rapport.md',
    },
    {
        fichier: '20270314000002_lb3_colonnes.sql',
        table: 'referral_commissions',
        extrait: 'REVOKE SELECT ON TABLE public.referral_commissions FROM PUBLIC, anon, authenticated',
        raison: 'droit de lecture sur la table retiré, puis rendu colonne par colonne juste après',
        rapport: 'docs/lot-b3-fuites-rapport.md',
    },
    {
        fichier: '20270314000002_lb3_colonnes.sql',
        table: 'referral_commissions',
        extrait: 'GRANT SELECT ( id, sponsor_id, referred_id, generation, referral_type, payment_id, commission_rate, amount, status, available_at, paid_at, cancellation_reason, idempotency_key, created_at, updated_at, kind, regularizes_id, replaces_id, refund_id, paid_amount, cancelled_at, side ) ON TABLE public.referral_commissions TO anon, authenticated',
        raison: 'F9 : revenu net et montant avant plafond (eligible_net_revenue, uncapped_amount) fermés ; lecture des autres colonnes rendue, aucune écriture',
        rapport: 'docs/lot-b3-fuites-rapport.md',
    },
    {
        fichier: '20270314000002_lb3_colonnes.sql',
        table: 'partner_subscriptions',
        extrait: 'REVOKE SELECT ON TABLE public.partner_subscriptions FROM PUBLIC, anon, authenticated',
        raison: 'droit de lecture sur la table retiré, puis rendu colonne par colonne juste après',
        rapport: 'docs/lot-b3-fuites-rapport.md',
    },
    {
        fichier: '20270314000002_lb3_colonnes.sql',
        table: 'partner_subscriptions',
        extrait: 'GRANT SELECT ( id, partner_id, plan_id, plan_code, plan_name, period, period_days, kind, list_price, amount_paid, max_active_events, max_active_products, starts_at, ends_at, replaced_at, replaced_by, payment_id, reason, created_at ) ON TABLE public.partner_subscriptions TO authenticated',
        raison: 'F10 : super-administrateur qui a offert (granted_by) fermé ; lecture des autres colonnes rendue, aucune écriture',
        rapport: 'docs/lot-b3-fuites-rapport.md',
    },
    {
        fichier: '20270314000002_lb3_colonnes.sql',
        table: 'promotion_orders',
        extrait: 'REVOKE SELECT ON TABLE public.promotion_orders FROM PUBLIC, anon, authenticated',
        raison: 'droit de lecture sur la table retiré, puis rendu colonne par colonne juste après',
        rapport: 'docs/lot-b3-fuites-rapport.md',
    },
    {
        fichier: '20270314000002_lb3_colonnes.sql',
        table: 'promotion_orders',
        extrait: 'GRANT SELECT ( id, partner_id, event_id, plan_id, plan_code, days, extra_days, start_day, end_day, kind, status, list_price, amount_paid, payment_id, reason, activated_at, stopped_at, stopped_code, created_at, updated_at ) ON TABLE public.promotion_orders TO authenticated',
        raison: 'F10 : super-administrateur qui a offert (granted_by) fermé ; lecture des autres colonnes rendue, aucune écriture',
        rapport: 'docs/lot-b3-fuites-rapport.md',
    },
    {
        fichier: '20270314000002_lb3_colonnes.sql',
        table: 'sponsored_promotions',
        extrait: 'REVOKE SELECT ON TABLE public.sponsored_promotions FROM PUBLIC, anon, authenticated',
        raison: 'droit de lecture sur la table retiré, puis rendu colonne par colonne juste après',
        rapport: 'docs/lot-b3-fuites-rapport.md',
    },
    {
        fichier: '20270314000002_lb3_colonnes.sql',
        table: 'sponsored_promotions',
        extrait: 'GRANT SELECT ( id, event_id, partner_id, status, requested_at, reviewed_at, start_date, end_date, created_at, updated_at ) ON TABLE public.sponsored_promotions TO anon, authenticated',
        raison: 'F11 : notes et auteur de l’administration (admin_notes, reviewed_by) fermés ; lecture des autres colonnes rendue, aucune écriture',
        rapport: 'docs/lot-b3-fuites-rapport.md',
    },
    // ── Lot P1-bis (points d’argent laissés par P1) ──
    {
        fichier: LP1BIS_VERSEMENTS,
        table: 'cashouts',
        extrait: 'DROP TRIGGER IF EXISTS trg_cashouts_second_transaction_guard ON public.cashouts',
        raison: 'retrait avant recréation du même déclencheur, pour une migration rejouable',
        rapport: R_LP1BIS,
    },
    {
        fichier: LP1BIS_VERSEMENTS,
        table: 'cashouts',
        extrait: 'CREATE TRIGGER trg_cashouts_second_transaction_guard BEFORE UPDATE ON public.cashouts',
        raison: 'garde du blocage « seconde transaction » : ne touche que le motif de blocage, jamais le statut ni un montant',
        rapport: R_LP1BIS,
    },
];

export const APPELS_ECRIVAINS: readonly AppelDeclare[] = [
    // ── Lot « Légal A » : rétractation des salles (décision Q8), remboursement par la fonction existante, sans la recopier ──
    {
        fichier: LLA_REMB,
        fonction: 'public.hall_reservation_retract',
        ecrivain: 'public.hall_cancel_apply',
        raison: 'rétractation de 7 jours ouvrables : annulation par le client remboursée à 100 % par la fonction existante, mêmes verrou et contrôles que l’annulation',
        rapport: R_LLA,
    },
    // ── Lot « Légal B » : la purge du jour appelle l'effacement des données personnelles des paiements de plus de 10 ans ──
    {
        fichier: LLB_CONSERVATION,
        fonction: 'public.retention_purge',
        ecrivain: 'public.retention_money_anonymize',
        raison: 'purge quotidienne des durées de conservation : numéros des paiements, versements et retraits de plus de 10 ans effacés, aucun montant touché',
        rapport: R_LLB,
    },
    // ── Lot 13a-1 (abonnements des professionnels) ──
    {
        fichier: L13A1_ABONNEMENTS,
        fonction: 'public.subscription_payment_confirm',
        ecrivain: 'public.refund_request',
        raison: 'paiement d’abonnement en double remboursé en entier par le chemin existant des remboursements (seul cas de remboursement décidé)',
        rapport: R_13A1,
    },
    {
        fichier: L13A1_ABONNEMENTS,
        fonction: 'public.subscription_payment_confirm',
        ecrivain: 'public.fin_ledger_credit',
        raison: 'écriture ABONNEMENT du montant payé au compte « abonnements » du grand livre, une par paiement (clé ABONNEMENT-paiement)',
        rapport: R_13A1,
    },
    // ── Lot 13b (mise en avant payante) ──
    {
        fichier: L13B_MISE,
        fonction: 'public.promotion_payment_start',
        ecrivain: 'private.promotion_release_stale',
        raison: 'jours retenus par un paiement qui n’attend plus rendus avant de compter les emplacements libres, sous le verrou de la mise en avant',
        rapport: R_13B,
    },
    {
        fichier: L13B_MISE,
        fonction: 'public.promotion_payment_confirm',
        ecrivain: 'private.promotion_release_stale',
        raison: 'jours retenus par un paiement trop long rendus avant de reprendre ceux du paiement confirmé, sous le même verrou',
        rapport: R_13B,
    },
    {
        fichier: L13B_MISE,
        fonction: 'public.promotion_payment_confirm',
        ecrivain: 'public.refund_request',
        raison: 'paiement en double ou reçu quand les jours ne sont plus libres : remboursé en entier par le chemin existant des remboursements',
        rapport: R_13B,
    },
    {
        fichier: L13B_MISE,
        fonction: 'public.promotion_payment_confirm',
        ecrivain: 'public.fin_ledger_credit',
        raison: 'écriture MISE_EN_AVANT du montant payé au compte « mise en avant » du grand livre, une par paiement (clé MISE_EN_AVANT-paiement)',
        rapport: R_13B,
    },
    {
        fichier: L13B_DIFFUSION,
        fonction: 'public.promotion_daily',
        ecrivain: 'private.promotion_release_stale',
        raison: 'tâche planifiée : jours retenus par des paiements qui n’aboutissent pas rendus aux autres organisateurs',
        rapport: R_13B,
    },
    {
        fichier: L13B_DIFFUSION,
        fonction: 'public.admin_promotion_grant',
        ecrivain: 'private.promotion_release_stale',
        raison: 'jours retenus par un paiement qui n’attend plus rendus avant de compter les emplacements libres pour une mise en avant offerte',
        rapport: R_13B,
    },
    {
        fichier: L13B_DIFFUSION,
        fonction: 'public.admin_promotion_extend',
        ecrivain: 'private.promotion_release_stale',
        raison: 'jours retenus par un paiement qui n’attend plus rendus avant de compter les emplacements libres pour une prolongation',
        rapport: R_13B,
    },
    // ── Lot P1 (défaut D2 : issue et effets d’un versement écrits ensemble) ──
    {
        fichier: LP1_VERSEMENTS,
        fonction: 'public.cashout_settle',
        ecrivain: 'public.cashout_finalize',
        raison: 'effets du versement appliqués par la fonction existante, inchangée, dans la transaction qui écrit l’issue',
        rapport: R_LP1,
    },
    {
        fichier: LP1_VERSEMENTS,
        fonction: 'public.cashouts_effects_resume',
        ecrivain: 'public.cashout_settle',
        raison: 'reprise d’un versement dont l’issue est connue mais pas les effets, par le même chemin que l’envoi',
        rapport: R_LP1,
    },
    // ── Lot P1-bis (points d’argent laissés par P1) ──
    {
        fichier: LP1_VERSEMENTS,
        fonction: 'public.cashout_settle',
        ecrivain: 'public.cashout_second_transaction',
        raison: 'appel existant depuis le lot P1 : cashout_second_transaction est devenue un écrivain au lot P1-bis (elle bloque un versement encore à envoyer) ; ici la ligne est déjà versée, rien ne se bloque',
        rapport: R_LP1BIS,
    },
    {
        fichier: LP1BIS_PAIEMENTS,
        fonction: 'public.payment_review_close',
        ecrivain: 'public.payment_confirm',
        raison: '« Livrer » un paiement à vérifier : confirmation existante des billets, inchangée, annulée en entier si elle ne livre pas',
        rapport: R_LP1BIS,
    },
    {
        fichier: LP1BIS_PAIEMENTS,
        fonction: 'public.payment_review_close',
        ecrivain: 'public.hall_payment_confirm',
        raison: '« Livrer » un paiement à vérifier : confirmation existante d’une salle, inchangée, annulée en entier si elle ne livre pas',
        rapport: R_LP1BIS,
    },
    {
        fichier: LP1BIS_PAIEMENTS,
        fonction: 'public.payment_review_close',
        ecrivain: 'public.table_payment_confirm',
        raison: '« Livrer » un paiement à vérifier : confirmation existante d’une table, inchangée, annulée en entier si elle ne livre pas',
        rapport: R_LP1BIS,
    },
    {
        fichier: LP1BIS_PAIEMENTS,
        fonction: 'public.payment_review_close',
        ecrivain: 'public.order_payment_confirm',
        raison: '« Livrer » un paiement à vérifier : confirmation existante d’une commande, inchangée, annulée en entier si elle ne livre pas',
        rapport: R_LP1BIS,
    },
    {
        fichier: LP1BIS_PAIEMENTS,
        fonction: 'public.payment_review_close',
        ecrivain: 'public.subscription_payment_confirm',
        raison: '« Livrer » un paiement à vérifier : confirmation existante d’un abonnement, inchangée, annulée en entier si elle ne livre pas',
        rapport: R_LP1BIS,
    },
    {
        fichier: LP1BIS_PAIEMENTS,
        fonction: 'public.payment_review_close',
        ecrivain: 'public.promotion_payment_confirm',
        raison: '« Livrer » un paiement à vérifier : confirmation existante d’une mise en avant, inchangée, annulée en entier si elle ne livre pas',
        rapport: R_LP1BIS,
    },
    {
        fichier: LP1BIS_PAIEMENTS,
        fonction: 'public.payment_review_close',
        ecrivain: 'public.refund_request',
        raison: '« Rembourser » un paiement à vérifier : fonction de remboursement existante, inchangée, une seule demande par paiement',
        rapport: R_LP1BIS,
    },
];

export const EXECUTE_DECLARES: readonly ExecuteDeclare[] = [];

export const ECRITURES_TS: readonly EcritureTs[] = [];

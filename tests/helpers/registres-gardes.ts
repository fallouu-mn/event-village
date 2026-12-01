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
];

export const ALTER_FUNCTIONS: readonly AlterDeclare[] = [];

export const TABLES_CLASSEES: readonly TableClassee[] = [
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
];

export const EXECUTE_DECLARES: readonly ExecuteDeclare[] = [];

export const ECRITURES_TS: readonly EcritureTs[] = [];

/**
 * Finition 3b (E-37) — libellés français du journal d'audit (/admin/audit) : action, objet et rôle de l'auteur ne sont
 * jamais montrés par leur code. Table de la revue d'ergonomie (section 5.2) ; une action inconnue dit « Autre action »,
 * un objet inconnu « Autre », un auteur sans rôle « Automatique ». Module pur, lisible par un composant client.
 */
import { ROLE_LABELS } from './account';

export const AUDIT_ACTION_LABELS: Readonly<Record<string, string>> = {
    CREATE_USER: 'Compte créé',
    UPDATE_USER: 'Compte modifié (statut ambassadeur)',
    ROLES_SET: 'Rôles du compte changés',
    USER_STATUS_SET: 'Compte suspendu ou réactivé',
    ANONYMIZE_USER: 'Compte supprimé (données effacées)',
    ANONYMIZE_USER_CLEANUP_FAILED: 'Suppression incomplète',
    USER_SESSIONS_REVOKED: 'Déconnexion de tous les appareils',
    UPDATE_PERMISSIONS: 'Droits d’un administrateur changés',
    SUPERADMIN_BOOTSTRAP: 'Premier super-administrateur créé',
    UNAUTHORIZED_ACCESS_ATTEMPT: 'Tentative d’accès refusée',
    PARTNER_REGISTRATION: 'Candidature de partenaire déposée',
    PARTNER_DOSSIER_RESUBMITTED: 'Dossier complété après refus',
    PARTNER_STATUS_SET: 'Partenaire validé, refusé, suspendu ou réactivé',
    PARTNER_DOCUMENT_VIEWED: 'Pièce d’un dossier consultée',
    EVENT_CREATED: 'Événement créé',
    EVENT_UPDATED: 'Événement modifié',
    EVENT_LIVE_UPDATED: 'Événement modifié en ligne',
    EVENT_ZONES_UPDATED: 'Zones et portes modifiées',
    CATEGORY_CREATED: 'Catégorie de billets ajoutée',
    CATEGORY_UPDATED: 'Catégorie de billets modifiée',
    CATEGORY_DELETED: 'Catégorie de billets supprimée',
    TICKET_INVITATIONS_SENT: 'Invitations envoyées',
    TICKET_INVITATION_CANCELLED: 'Invitation annulée',
    TICKET_INVITATION_GUEST_NAMED: 'Nom d’invité saisi',
    TICKET_CANCELLED: 'Billet annulé',
    TICKET_REFUND_REQUESTED: 'Remboursement d’un billet demandé',
    ACCOUNT_PHONE_CHANGED: 'Numéro changé',
    ACCOUNT_EMAIL_VERIFIED: 'Email vérifié',
    ACCOUNT_PASSWORD_CHANGED: 'Mot de passe changé',
    ACCOUNT_PROFILE_UPDATED: 'Profil modifié',
    FIRST_ACTIVATION: 'Première activation du compte',
    CASHOUT_RESENT: 'Versement renvoyé',
    CASHOUT_MARKED_PAID: 'Versement marqué versé',
    CASHOUT_NOT_SENT: 'Versement constaté non versé',
    CASHOUT_UNCERTAIN: 'Versement à l’issue incertaine',
    CASHOUT_BATCH_PARTIAL: 'Lot de versements incomplet',
    CASHOUT_EFFECTS_RESUMED: 'Versement à moitié fait, terminé',
    CASHOUT_OUTCOME_CONFLICT: 'Versement : issue contraire ou seconde transaction',
    CASHOUT_ALERT_CLEARED: 'Alerte d’un versement vérifiée',
    CASHOUT_REPAID: 'Versement remis à payer',
    CASHOUT_TO_DECIDE: 'Versement incertain dit « échoué » : décision attendue',
    CASHOUT_HELD: 'Versement bloqué : autre transaction réussie',
    PAYMENT_TO_REVIEW: 'Paiement reçu, achat à vérifier',
    PAYMENT_REVIEW_DELIVERED: 'Paiement vérifié : achat livré',
    PAYMENT_REVIEW_REFUNDED: 'Paiement vérifié : remboursé',
    PAYMENT_TASK_LATE: 'Tâche des paiements en retard',
    PAYMENT_RECONCILE_STUCK: 'Paiement non vérifié après 3 essais',
    CASH_COLLECTED: 'Espèces encaissées',
    CASH_REFUND_MARKED: 'Remboursement en espèces noté',
    COUNTER_SALE: 'Vente au guichet',
    SHIFT_OPENED: 'Caisse ouverte',
    SHIFT_CLOSED: 'Caisse clôturée',
    FINANCE_ALERT: 'Alerte financière',
    ADMIN_FINANCE_DEBT: 'Créance sur un compte',
    REFERRAL_COMMISSION_DEFERRED: 'Commission de parrainage reportée',
    // Lot 13c-1, correctifs après la contre-vérification (T1) : comptes liés par un numéro
    REFERRAL_LINKED_ACCOUNTS: 'Parrainage écarté sur une vente : comptes liés',
    REFERRAL_RELATION_REFUSED: 'Parrainage refusé à l’inscription : comptes liés',
    CONTROLLER_INVITATION_CREATED: 'Invitation de contrôleur envoyée',
    CONTROLLER_INVITATION_ACCEPTED: 'Invitation de contrôleur acceptée',
    CONTROLLER_INVITATION_DECLINED: 'Invitation de contrôleur refusée',
    CONTROLLER_ASSIGNMENTS_UPDATED: 'Affectations de contrôleurs changées',
    CONTROLLER_GATE_CHANGED: 'Porte d’un contrôleur changée',
    CONTROLLER_GATE_SET: 'Porte d’un contrôleur changée',
    CONTROLLER_CASH_PERMISSION_SET: 'Droit d’encaisser changé',
    CONTROLLER_ACCOUNT_ACTIVATED: 'Compte contrôleur activé',
    CONTROLLER_REMOVED: 'Contrôleur retiré',
    CONTROLLER_REMOVED_ALL: 'Contrôleur retiré de toute l’équipe',
    CONTROLLER_DELETED: 'Contrôleur supprimé',
    REGISSEUR_PIN_REGENERATED: 'Code PIN du régisseur changé',
    MANUAL_LOOKUP: 'Billet recherché par son numéro',
    GUEST_LIST_SEARCH: 'Liste des invités consultée',
    SCAN_FORBIDDEN: 'Scan refusé (droits)',
    NOTIFICATION_RETRY: 'Envoi relancé',
    SAVE_COMMUNICATION_DRAFT: 'Brouillon de campagne enregistré',
    UPDATE_SERVICE_STATUS: 'Service activé ou désactivé',
    UPDATE_PRICING: 'Tarif modifié (ancienne page Tarification)',
    ACCOUNT_AUTH_DESYNC: 'Incohérence du compte de connexion',
    // Finition 3d (recours et suppléance)
    ADMIN_ROLE_CHANGED: 'Rôle d’un compte changé',
    ADMIN_PHONE_CHANGE_REQUESTED: 'Changement de numéro d’un administrateur demandé',
    ADMIN_PHONE_CHANGED: 'Numéro d’un administrateur changé',
    ADMIN_BACKUP_CODES_GENERATED: 'Codes de secours créés',
    ADMIN_BACKUP_CODE_USED: 'Code de secours utilisé',
    // Design 1b (point 3) : « À la une » choisi par le super-administrateur
    HOME_FEATURED_ADDED: 'Mis à la une',
    HOME_FEATURED_REORDERED: 'Ordre de la une changé',
    HOME_FEATURED_WINDOW_SET: 'Dates d’affichage changées',
    HOME_FEATURED_REMOVED: 'Retiré de la une',
    HOME_FEATURED_AUTO_REMOVED: 'Retiré de la une automatiquement',
    EVENT_CATEGORY_CREATED: 'Catégorie d’événement créée',
    EVENT_CATEGORY_UPDATED: 'Catégorie d’événement modifiée',
    EVENT_CATEGORY_SHOWN: 'Catégorie d’événement affichée de nouveau',
    EVENT_CATEGORY_HIDDEN: 'Catégorie d’événement masquée',
    EVENT_CATEGORY_REORDERED: 'Ordre des catégories d’événement changé',
    EVENT_CATEGORY_DELETED: 'Catégorie d’événement supprimée',
    // Lot 13g-1 (outils de support)
    SUPPORT_TICKET_SEARCH_BY_PHONE: 'Billets recherchés par téléphone (support)',
    ADMIN_WITHDRAWALS_EXPORTED: 'Retraits exportés (support)',
    ADMIN_COMMISSIONS_EXPORTED: 'Commissions exportées (support)',
    ACCOUNT_DELETION: 'Compte supprimé par son titulaire',
    // Lot « Droits admin — A » : ce que l'administration consulte ou décide chez un partenaire
    PARTNER_DATA_VIEWED: 'Liste d’un partenaire consultée (invités, équipe ou absents)',
    // Lot B2 : consultations de l'administration (lib/admin/consultation-log.ts)
    ADMIN_LIST_VIEWED: 'Liste ouverte par l’administration',
    CLIENT_RECORD_VIEWED: 'Fiche d’un client ouverte',
    PARTNER_RECORD_VIEWED: 'Fiche d’un partenaire ouverte',
    PARTICIPANTS_EXPORTED: 'Participants d’un partenaire exportés',
    CLIENT_DOCUMENT_OPENED: 'Billet ou justificatif d’un client ouvert (aide)',
    PRO_ACCOUNT_DELETION_AUTHORIZED: 'Suppression d’un compte professionnel décidée',
    PARTNER_CLOSED_WITH_ACCOUNT: 'Fiche partenaire fermée avec le compte',
    PERMISSIONS_RETIRED: 'Droits retirés de la grille',
    SHIFT_DISCREPANCY_VALIDATED: 'Écart de caisse validé',
    ORDER_ABSENCE_DECIDED: 'Absence sur une commande jugée',
    PARTNER_REVIEW_HIDDEN: 'Avis sur un partenaire masqué',
    PARTNER_REVIEW_SHOWN: 'Avis sur un partenaire affiché de nouveau',
    VENUE_REVIEW_HIDDEN: 'Avis sur un établissement masqué',
    VENUE_REVIEW_SHOWN: 'Avis sur un établissement affiché de nouveau',
    REVIEW_REPLY_HIDDEN: 'Réponse à un avis masquée',
    REVIEW_REPLY_SHOWN: 'Réponse à un avis affichée de nouveau',
};

export const AUDIT_OBJECT_LABELS: Readonly<Record<string, string>> = {
    users: 'Compte',
    partners: 'Partenaire',
    events: 'Événement',
    cashouts: 'Versement',
    payments: 'Paiement',
    platform_settings: 'Réglage',
    admin_permissions: 'Droits',
    campaigns: 'Campagne',
    home_featured: 'À la une',
    event_categories: 'Catégorie d’événement',
    withdrawals: 'Retrait',
    referral_commissions: 'Commission de parrainage',
    // Lot B2 : objets des listes et des fiches consultées
    orders: 'Commande',
    halls: 'Salle',
    venues: 'Établissement',
    restaurant_tables: 'Table',
    refunds: 'Remboursement',
    notification_outbox: 'Envoi',
    finance_ledger: 'Solde dû',
    task_watch: 'Tâche automatique',
    finance_debts: 'Créance',
};

/** Actions proposées au filtre du journal (les plus utiles au super-administrateur), dans l'ordre de la liste. */
export const AUDIT_ACTION_FILTER: readonly string[] = [
    'USER_STATUS_SET', 'ROLES_SET', 'UPDATE_PERMISSIONS', 'PARTNER_STATUS_SET', 'EVENT_UPDATED', 'CASHOUT_MARKED_PAID',
    'CASHOUT_NOT_SENT', 'CASHOUT_ALERT_CLEARED', 'CASHOUT_REPAID', 'PAYMENT_REVIEW_DELIVERED', 'PAYMENT_REVIEW_REFUNDED', 'ANONYMIZE_USER', 'UNAUTHORIZED_ACCESS_ATTEMPT',
    'SUPPORT_TICKET_SEARCH_BY_PHONE', 'ADMIN_WITHDRAWALS_EXPORTED', 'ADMIN_COMMISSIONS_EXPORTED', 'ACCOUNT_DELETION',
    'ADMIN_LIST_VIEWED', 'CLIENT_RECORD_VIEWED', 'PARTNER_RECORD_VIEWED', 'PARTNER_DOCUMENT_VIEWED',
    'PARTNER_DATA_VIEWED', 'PARTICIPANTS_EXPORTED', 'CLIENT_DOCUMENT_OPENED',
];

export function auditActionLabel(action: string | null | undefined): string {
    return (action && AUDIT_ACTION_LABELS[action]) || 'Autre action';
}

export function auditObjectLabel(object: string | null | undefined): string {
    return (object && AUDIT_OBJECT_LABELS[object]) || 'Autre';
}

/** Rôle de l'auteur au moment de l'action ; sans rôle (automate, migration) : « Automatique ». */
export function auditActorRoleLabel(role: string | null | undefined): string {
    if (!role || role === 'SYSTEM') return 'Automatique';
    return ROLE_LABELS[role] ?? 'Rôle inconnu';
}

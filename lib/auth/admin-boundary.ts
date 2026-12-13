/**
 * Lot 13g-1 (décision 1) — séparation des rôles côté serveur, règle pure (testable sans base).
 *
 * Un compte ADMIN ou SUPERADMIN sans fiche partenaire ne peut pas être partenaire : dans les
 * espaces partenaire et contrôleur (/api/partner/*, /api/controller/*), il lit tout mais n'écrit
 * rien. Ses actions passent par les écrans d'administration (/api/admin/*), jamais à la place
 * d'un organisateur : pas de création d'événement, pas d'invitation, pas d'invitation de
 * contrôleur, pas de caisse (guichet, shifts), pas de modification de contenu.
 *
 * Exemptions explicites (lectures déguisées en POST, ou écriture admin déjà gardée par permission
 * et motif dans sa route, ou refus spécifique déjà rendu par le service) :
 *  - POST …/participants-export : lecture des ventes avec journalisation des contacts ;
 *  - POST …/tickets/<id>/refund : l'admin y est déjà filtré par refunds.manage et un motif
 *    obligatoire (requireEventAccess + zod de la route) — aucun équivalent /api/admin ne lance
 *    un remboursement de billet ;
 *  - POST …/transition et …/cancel : les verbes d'administration autorisés (valider, suspendre,
 *    terminer, annuler) ; la route y filtre déjà l'admin par events.write (requireEventAccess)
 *    et la base refuse les transitions interdites — l'écran d'administration équivalent existe
 *    aussi sous /api/admin/events/* ;
 *  - POST …/shifts/<id>/validate-discrepancy : valider un écart de caisse déjà gardé par
 *    events.write dans la route (ce n'est pas vendre ni ouvrir/fermer une caisse) ;
 *  - PUT/DELETE …/events/<id> et PUT …/zones : le service refuse déjà l'admin par
 *    ADMIN_CANNOT_EDIT — l'exemption garde ce code précis (refus inchangé, message juste) ;
 *  - PATCH /api/controller/profile : le compte propre de l'administrateur (mot de passe), pas
 *    des données de partenaire.
 */

const READ_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

const WRITE_EXEMPTIONS: ReadonlyArray<{ method: string; pattern: RegExp }> = [
    { method: 'POST', pattern: /^\/api\/partner\/events\/[^/]+\/participants-export$/ },
    { method: 'POST', pattern: /^\/api\/partner\/events\/[^/]+\/tickets\/[^/]+\/refund$/ },
    { method: 'POST', pattern: /^\/api\/partner\/events\/[^/]+\/transition$/ },
    { method: 'POST', pattern: /^\/api\/partner\/events\/[^/]+\/cancel$/ },
    { method: 'POST', pattern: /^\/api\/partner\/shifts\/[^/]+\/validate-discrepancy$/ },
    { method: 'PUT', pattern: /^\/api\/partner\/events\/[^/]+$/ },
    { method: 'DELETE', pattern: /^\/api\/partner\/events\/[^/]+$/ },
    { method: 'PUT', pattern: /^\/api\/partner\/events\/[^/]+\/zones$/ },
    { method: 'PATCH', pattern: /^\/api\/controller\/profile$/ },
];

/** Compte administrateur sans rôle PARTENAIRE : périmètre « lecture seule » de la décision 1. */
export function isAdminOnlyAccount(roles: readonly string[]): boolean {
    return (roles.includes('ADMIN') || roles.includes('SUPERADMIN')) && !roles.includes('PARTENAIRE');
}

/** Vrai si cette écriture doit être refusée à un compte admin sans fiche partenaire. */
export function adminPartnerWriteForbidden(args: {
    roles: readonly string[];
    method: string;
    pathname: string;
}): boolean {
    if (!isAdminOnlyAccount(args.roles)) return false;
    const method = args.method.toUpperCase();
    if (READ_METHODS.has(method)) return false;
    const { pathname } = args;
    if (!pathname.startsWith('/api/partner/') && !pathname.startsWith('/api/controller/')) return false;
    return !WRITE_EXEMPTIONS.some((e) => e.method === method && e.pattern.test(pathname));
}

/**
 * Lot 13g-1 (décision 1) — séparation des rôles côté serveur, règle pure (testable sans base).
 *
 * Un compte ADMIN ou SUPERADMIN sans fiche partenaire ne peut pas être partenaire : dans les
 * espaces partenaire et contrôleur (/api/partner/*, /api/controller/*), il lit tout mais n'écrit
 * rien. Ses actions passent par les écrans d'administration (/api/admin/*), jamais à la place
 * d'un organisateur : pas de création d'événement, pas d'invitation, pas d'invitation de
 * contrôleur, pas de caisse (guichet, shifts), pas de modification de contenu.
 *
 * Lot « Droits admin — A » (décisions de Fallou du 22/12, Q3, Q6, C2) : l'administration surveille, modère et aide, elle
 * ne pilote pas. Le remboursement d'un billet, le changement de statut et l'annulation d'un événement passent par
 * /api/admin/* (motif, trace, message au partenaire) ; l'écart de caisse est validé par l'organisatrice seule. Leurs
 * quatre exemptions sont retirées. Restent, et seulement :
 *  - POST …/participants-export : lecture des ventes ; les contacts sont réservés au SUPERADMIN, journalisés et annoncés
 *    au partenaire (Q9, contrôlé par la base) ;
 *  - PUT/DELETE …/events/<id> et PUT …/zones : le service refuse déjà l'admin par
 *    ADMIN_CANNOT_EDIT — l'exemption garde ce code précis (refus inchangé, message juste) ;
 *  - PATCH /api/controller/profile : le compte propre de l'administrateur (mot de passe), pas
 *    des données de partenaire.
 */

const READ_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

const WRITE_EXEMPTIONS: ReadonlyArray<{ method: string; pattern: RegExp }> = [
    { method: 'POST', pattern: /^\/api\/partner\/events\/[^/]+\/participants-export$/ },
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

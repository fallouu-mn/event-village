/**
 * Lot « administrateurs par e-mail » (décision de Fallou du 08/12/2026) — textes communs aux écrans et aux routes.
 * Un compte ADMIN ou SUPERADMIN ne se réinitialise que par le lien envoyé à son adresse e-mail vérifiée (jamais par le seul
 * code SMS : duplicata de carte SIM) ; ces rôles ne se donnent qu'à un compte dont l'adresse est vérifiée.
 * Fichier sans dépendance serveur : importé par des composants client.
 */

/** Phrase montrée à tous après une demande par SMS (rien n'y révèle le rôle du numéro saisi). */
export const ADMIN_RESET_BY_EMAIL = 'Pour un compte d’administration, la réinitialisation passe par le lien envoyé à votre adresse e-mail.';

/** Refus d'un code SMS « Mot de passe oublié » pour un compte d'administration (titulaire du numéro déjà prouvé). */
export const ADMIN_RESET_SMS_REFUSED = `${ADMIN_RESET_BY_EMAIL} Demandez-le depuis « Mot de passe oublié » en saisissant votre adresse e-mail.`;

/** Refus d'un rôle d'administration à un compte sans adresse vérifiée (même texte qu'en base, EMAIL_NOT_VERIFIED). */
export const ADMIN_ROLE_EMAIL_REQUIRED = 'Un compte d’administration exige une adresse e-mail vérifiée (la réinitialisation du mot de passe passe par elle) : le titulaire ajoute son adresse et la vérifie depuis son profil, puis vous recommencez.';

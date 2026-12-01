/**
 * Lot 13c-1 — parrainage : liens d'invitation, messages prêts à partager et nom court d'une personne.
 *
 * Deux liens, la nature du lien décide de la relation créée à l'inscription (décision du client du 28/11) :
 *  - « Inviter un client »      → <app>/register?ref=<code>          (relation CLIENT_TO_CLIENT, inscription client) ;
 *  - « Inviter un prestataire » → <app>/partner/register?ref=<code>  (relation CLIENT_TO_PRESTATAIRE, inscription pro).
 * Les messages ne promettent rien de faux : aucun pourcentage, aucun cadeau ; seulement ce qu'Event Village fait déjà.
 * personLabel : prénom et initiale du nom (« Awa D. »), même règle que private.referral_person_label en base ; jamais le
 * numéro, jamais le nom complet.
 */

/** Longueur maximale d'un code de parrainage saisi ou lu dans un lien (même borne que l'inscription client). */
export const REFERRAL_CODE_MAX = 64;

/** Code lu dans un lien ou saisi : espaces retirés, capitales, borné ; vide si rien d'utile. */
export function normalizeReferralCode(raw: string | null | undefined): string {
    return (raw ?? '').replace(/\s+/g, '').toUpperCase().slice(0, REFERRAL_CODE_MAX);
}

/** Adresse de l'application sans « / » final. */
function base(appUrl: string): string {
    return appUrl.replace(/\/+$/, '');
}

export function clientInviteLink(appUrl: string, code: string): string {
    return code ? `${base(appUrl)}/register?ref=${encodeURIComponent(code)}` : '';
}

export function providerInviteLink(appUrl: string, code: string): string {
    return code ? `${base(appUrl)}/partner/register?ref=${encodeURIComponent(code)}` : '';
}

export type InviteKind = 'client' | 'provider';

/** Message prêt à partager (WhatsApp, SMS…), sans le lien : le partage du téléphone l'ajoute à la suite. */
export function inviteMessage(kind: InviteKind): string {
    return kind === 'provider'
        ? 'Tu organises des événements, tu as une salle ou un établissement ? Vends tes billets et tes réservations sur Event Village, payés par Wave ou Orange Money. Inscris-toi avec mon lien :'
        : 'Je t’invite sur Event Village : soirées, concerts et sorties, avec des billets payés par Wave ou Orange Money. Inscris-toi avec mon lien :';
}

/** Prénom et initiale du nom (« Awa D. ») ; null sans prénom. Prénom tel que saisi, espaces réduits, 40 caractères au plus. */
export function personLabel(firstName: string | null | undefined, lastName: string | null | undefined): string | null {
    const first = (firstName ?? '').replace(/\s+/g, ' ').trim().slice(0, 40);
    if (!first) return null;
    const last = (lastName ?? '').trim();
    return last ? `${first} ${last.charAt(0).toUpperCase()}.` : first;
}

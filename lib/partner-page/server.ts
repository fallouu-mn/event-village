import { getServiceRoleClient } from '@/lib/supabase/server';
import { PublicError } from '@/lib/api/public-error';
import { moderateAll } from '@/lib/campaigns/moderation';
import { moderationRules } from '@/lib/campaigns/server';

/**
 * Lot 13e — aides serveur des écrans « Ma page publique » et « Donner mon avis ».
 * Les fonctions de la base répondent { ok, code, message } : un refus devient une PublicError (texte de la base, rédigé
 * pour l'écran), une panne une Error (journal, message de repli de la route).
 */
const STATUS_BY_CODE: Readonly<Record<string, number>> = {
    NOT_PARTNER: 403,
    FORBIDDEN: 403,
    PARTNER_NOT_ALLOWED: 403,
    NOT_FOUND: 404,
    SLUG_TAKEN: 409,
    SLUG_RESERVED: 409,
    LIMIT_REACHED: 409,
    ALREADY_PARTNER: 409,
    ALREADY_REVIEWED: 409,
    INVALID_DOCUMENT_UPLOAD: 409,
    ACCOUNT_NOT_ACTIVE: 403,
};

export class PageRefusal extends PublicError {
    constructor(message: string, code: string, readonly details: Record<string, unknown> = {}) {
        super(message, code, STATUS_BY_CODE[code] ?? 400);
        this.name = 'PageRefusal';
    }
}

type Reply = { ok?: boolean; code?: string; message?: string } & Record<string, unknown>;

/** Appel d'une fonction `public.<fn>(p jsonb)` du lot ; refus → PageRefusal. */
export async function pageRpc<T extends Record<string, unknown>>(fn: string, p: Record<string, unknown>): Promise<T> {
    const { data, error } = await getServiceRoleClient().rpc(fn, { p });
    if (error) throw new Error(`${fn} : ${error.code ?? ''} ${error.message}`.trim());
    const reply = data as Reply | null;
    if (!reply || typeof reply !== 'object') throw new Error(`${fn} : réponse vide`);
    if (reply.ok !== true) {
        const code = typeof reply.code === 'string' ? reply.code : 'REFUSED';
        throw new PageRefusal(typeof reply.message === 'string' ? reply.message : 'Action refusée.', code, reply);
    }
    return reply as T;
}

/**
 * Textes publics (quartier, horaires, légende, avis) : modération existante des campagnes (mots refusés, liens hors des
 * domaines admis). `ownContacts` : numéros et adresses admis dans le texte (ceux de la fiche) ; sans eux (avis d'un
 * client), tout numéro et toute adresse sont refusés : aucune donnée personnelle sur une page publique.
 */
export async function checkPublicTexts(parts: ReadonlyArray<string | null | undefined>, ownContacts: { phones: string[]; emails: string[] }): Promise<void> {
    const rules = await moderationRules(ownContacts);
    const verdict = moderateAll(parts, rules);
    if (!verdict.ok) {
        throw new PublicError(verdict.message.replace(/^Ce message/, 'Ce texte').replace(/^Le message/, 'Le texte'), verdict.code, 400);
    }
}

/** Mots refusés par la modération dans un nom court (les tirets valent des espaces). */
export async function checkSlugWords(slug: string): Promise<void> {
    const rules = await moderationRules(null);
    const verdict = moderateAll([slug.replace(/-/g, ' ')], rules);
    if (!verdict.ok) throw new PublicError('Ce nom contient un mot refusé : choisissez-en un autre.', 'SLUG_REFUSED', 400);
}

/** Fiche du compte (la plus ancienne, règle commune), avec son nom court ; null sans fiche. */
export async function ownPartner(userId: string): Promise<{ id: string; slug: string | null; status: string; phone: string | null; email: string | null } | null> {
    const { data, error } = await getServiceRoleClient().from('partners').select('id, slug, status, phone, email, public_phone, public_email')
        .eq('user_id', userId).order('created_at', { ascending: true }).order('id', { ascending: true }).limit(1).maybeSingle();
    if (error) throw new Error(`fiche du compte ${userId} : ${error.message}`);
    if (!data) return null;
    const d = data as Record<string, unknown>;
    return {
        id: String(d.id), slug: typeof d.slug === 'string' ? d.slug : null, status: String(d.status),
        phone: typeof d.phone === 'string' ? d.phone : null, email: typeof d.email === 'string' ? d.email : null,
    };
}

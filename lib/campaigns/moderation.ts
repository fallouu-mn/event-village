/**
 * Lot 13f-1 — modération des campagnes (Event Village et organisateurs), à l'enregistrement et à l'envoi.
 *
 *  - Mots interdits (réglés par le super-administrateur) : comparaison sans accents ni majuscules, chiffres et signes lus
 *    comme les lettres qu'ils imitent (0 → o, 1 → i, 3 → e, 4 → a, 5 → s, 7 → t, 8 → b, @ → a, $ → s, ! → i), lettres
 *    répétées ramenées à une (« connnnard »), lettres isolées jointes (« p u t e », « p.u.t.e ») ; un mot interdit est
 *    reconnu seul ou suivi d'une marque de pluriel ou de féminin (s, e, es, x), jamais à l'intérieur d'un autre mot
 *    (« dispute » n'est pas « pute »).
 *  - Liens : seulement vers les domaines autorisés (et leurs sous-domaines) et l'adresse de l'application ; tout autre
 *    lien, raccourci compris, est refusé avec son nom.
 *  - Organisateurs : aucun numéro de téléphone ni adresse e-mail d'une autre personne (seuls ceux de l'organisateur sont
 *    admis) ; les noms complets des clients sont refusés par la base (campaign_save).
 * Chaque refus donne sa raison, en français, sans mot technique.
 */

export interface ModerationRules {
    bannedWords: readonly string[];
    allowedDomains: readonly string[];
    /** Adresse de l'application (NEXT_PUBLIC_APP_URL) : toujours admise. */
    appUrl: string;
    /** Campagne d'un organisateur : numéros et adresses e-mail refusés, sauf les siens. */
    partner?: { phones: readonly string[]; emails: readonly string[] } | null;
}

export type ModerationResult = { ok: true } | { ok: false; code: 'BANNED_WORD' | 'FORBIDDEN_LINK' | 'PERSONAL_DATA'; message: string };

const LEET: Readonly<Record<string, string>> = {
    '0': 'o', '1': 'i', '3': 'e', '4': 'a', '5': 's', '7': 't', '8': 'b', '@': 'a', '$': 's', '!': 'i', '|': 'i', '€': 'e',
};

/** Sans accents, en minuscules (œ → oe, æ → ae, ß → ss). */
export function fold(value: string): string {
    return value
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/œ/gi, 'oe')
        .replace(/æ/gi, 'ae')
        .replace(/ß/g, 'ss')
        .toLowerCase();
}

/** Lettres répétées ramenées à une. */
function squeeze(value: string): string {
    return value.replace(/([a-z])\1+/g, '$1');
}

/** Forme comparée d'un mot interdit : plié, chiffres lus comme lettres, lettres seules, répétitions ramenées. */
export function wordKey(value: string): string {
    const letters = Array.from(fold(value)).map((c) => LEET[c] ?? c).join('').replace(/[^a-z]/g, '');
    return squeeze(letters);
}

/**
 * Mots du texte sous forme comparée. Un « mot » est une suite de lettres, de chiffres et de signes imitant une lettre ;
 * les suites de lettres isolées (« p u t e », « p.u.t.e ») sont aussi jointes.
 */
export function textKeys(value: string): string[] {
    const out = new Set<string>();
    // Deux lectures d'un mot : signes lus comme lettres (« s@lope »), ou signes retirés (« merde! » : le « ! » final
    // n'est pas un « i »)
    const add = (part: string): string => {
        const k = wordKey(part);
        if (k) out.add(k);
        const plain = squeeze(Array.from(fold(part)).map((c) => (/[0-9]/.test(c) ? LEET[c] ?? '' : c)).join('').replace(/[^a-z]/g, ''));
        if (plain) out.add(plain);
        return k;
    };
    let run = '';
    for (const chunk of fold(value).split(/\s+/).filter(Boolean)) {
        const parts = chunk.split(/[^a-z0-9@$!|€]+/).filter(Boolean);
        const keys = parts.map(add);
        // Mot coupé par des signes (« ar-na-que », « p.u.t.e », « es_croc ») : parties jointes
        if (parts.length > 1) add(parts.join(''));
        // Lettres isolées séparées par des espaces (« p u t e ») : jointes
        const one = keys.length === 1 && keys[0].length === 1 ? keys[0] : null;
        if (one) {
            run += one;
            continue;
        }
        if (run.length >= 3) out.add(squeeze(run));
        run = '';
    }
    if (run.length >= 3) out.add(squeeze(run));
    return Array.from(out);
}

const SUFFIXES = ['', 's', 'e', 'es', 'x'];

/** Premier mot interdit trouvé (tel que réglé), ou null. */
export function findBannedWord(value: string, bannedWords: readonly string[]): string | null {
    const keys = new Set(textKeys(value));
    for (const word of bannedWords) {
        const k = wordKey(word);
        if (k.length < 2) continue;
        for (const s of SUFFIXES) {
            if (keys.has(squeeze(k + s))) return word;
        }
    }
    return null;
}

const COMMON_TLDS = [
    'com', 'sn', 'net', 'org', 'io', 'me', 'ly', 'gl', 'co', 'fr', 'info', 'biz', 'xyz', 'app', 'link', 'site', 'online',
    'shop', 'store', 'tk', 'ml', 'ga', 'cf', 'gq', 'ru', 'cn', 'us', 'uk', 'de', 'be', 'ch', 'ca', 'ci', 'ma', 'tn', 'dz',
    'africa', 'tv', 'cc', 'ws', 'to', 'top', 'club', 'live', 'click', 'page', 'dev', 'ai', 'gg', 'im', 'in', 'eu', 'pro',
];

const EMAIL_RE = /[a-z0-9._%+-]+\s*(?:@|\(at\)|\[at\])\s*[a-z0-9-]+(?:\.[a-z0-9-]+)+/gi;
const URL_RE = /\b(?:https?:\/\/|www\.)[^\s<>"']+/gi;
const BARE_DOMAIN_RE = new RegExp(`\\b((?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.)+(?:${COMMON_TLDS.join('|')}))(?=$|[\\s/:?#.,;!)\\]'"»])`, 'gi');

/** Nom d'hôte d'un lien trouvé dans le texte (minuscules), ou null s'il est illisible. */
function hostOf(link: string): string | null {
    const withScheme = /^https?:\/\//i.test(link) ? link : `http://${link}`;
    try {
        return new URL(withScheme.replace(/[.,;!?)\]»"']+$/, '')).hostname.toLowerCase();
    } catch {
        return null;
    }
}

function hostAllowed(host: string, rules: ModerationRules): boolean {
    let appHost: string | null = null;
    try {
        appHost = new URL(rules.appUrl).hostname.toLowerCase();
    } catch {
        appHost = null;
    }
    const domains = rules.allowedDomains.map((d) => d.trim().toLowerCase()).filter(Boolean);
    if (appHost) domains.push(appHost);
    return domains.some((d) => host === d || host.endsWith(`.${d}`));
}

/** Liens du texte (adresses complètes, « www. », noms de domaine nus) ; une adresse e-mail n'est pas un lien. */
export function findLinks(value: string): string[] {
    const found: string[] = [];
    const rest = value.replace(EMAIL_RE, ' ').replace(URL_RE, (m) => {
        found.push(m);
        return ' ';
    });
    for (const m of rest.matchAll(BARE_DOMAIN_RE)) found.push(m[1]);
    return found;
}

// Numéros : 8 chiffres ou plus, séparés au plus par des espaces, points, tirets ou parenthèses ; indicatif facultatif
const PHONE_RE = /(?:\+|00)?\d(?:[\s.\-()]{0,2}\d){7,}/g;

function digitsOf(value: string): string {
    const d = value.replace(/\D/g, '');
    // Sénégal : indicatif 221 retiré pour comparer avec un numéro enregistré sans lui
    return d.startsWith('00221') ? d.slice(5) : d.startsWith('221') && d.length > 9 ? d.slice(3) : d;
}

/** Contrôle d'un texte de campagne (titre, message ou texte du SMS). */
export function moderate(value: string, rules: ModerationRules): ModerationResult {
    const word = findBannedWord(value, rules.bannedWords);
    if (word) {
        return { ok: false, code: 'BANNED_WORD', message: `Ce message contient un mot interdit (« ${word} ») : reformulez-le.` };
    }
    for (const link of findLinks(value)) {
        const host = hostOf(link);
        if (!host || !hostAllowed(host, rules)) {
            return {
                ok: false, code: 'FORBIDDEN_LINK',
                message: `Lien refusé (« ${link.slice(0, 60)} ») : seuls les liens vers ${rules.allowedDomains.join(', ') || 'Event Village'} sont admis.`,
            };
        }
    }
    if (rules.partner) {
        const ownEmails = new Set(rules.partner.emails.map((e) => e.trim().toLowerCase()).filter(Boolean));
        for (const m of value.matchAll(EMAIL_RE)) {
            const email = m[0].replace(/\s+/g, '').replace(/\(at\)|\[at\]/i, '@').toLowerCase();
            if (!ownEmails.has(email)) {
                return { ok: false, code: 'PERSONAL_DATA', message: 'Le message contient une adresse e-mail : seule la vôtre est admise.' };
            }
        }
        const ownPhones = new Set(rules.partner.phones.map(digitsOf).filter((d) => d.length >= 7));
        // Les chiffres d'une adresse e-mail ou d'un lien (déjà jugés plus haut) ne sont pas un numéro de téléphone
        const phoneText = value.replace(EMAIL_RE, ' ').replace(URL_RE, ' ');
        for (const m of phoneText.matchAll(PHONE_RE)) {
            if (!ownPhones.has(digitsOf(m[0]))) {
                return { ok: false, code: 'PERSONAL_DATA', message: 'Le message contient un numéro de téléphone : seul le vôtre est admis.' };
            }
        }
    }
    return { ok: true };
}

/** Contrôle de toutes les parties d'une campagne : premier refus trouvé. */
export function moderateAll(parts: ReadonlyArray<string | null | undefined>, rules: ModerationRules): ModerationResult {
    for (const p of parts) {
        if (!p) continue;
        const r = moderate(p, rules);
        if (!r.ok) return r;
    }
    return { ok: true };
}

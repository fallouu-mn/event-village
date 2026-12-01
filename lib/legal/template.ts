/**
 * Lot « Légal A » — textes légaux : champs et blocs conditionnels (module pur, sans accès à la base).
 *
 * Les textes (docs/legal/*.md, version 1.0 en base : supabase/migrations/20270115000002_llegala_textes.sql) contiennent :
 *  - des champs `{{cle}}` remplis par les réglages « Informations légales » (clé `legal.<cle>`) ; un champ vide ou inconnu
 *    s'affiche « [à compléter] » (décision Q1 du 29/11 : visible en démonstration ; la mise en ligne est refusée tant que
 *    l'identité de l'exploitant n'est pas complète, legal_launch_check) ;
 *  - des blocs `<!-- si:x -->` … `<!-- sinon:x -->` … `<!-- fin:x -->` : la première partie s'affiche quand la condition
 *    est vraie, la seconde (facultative) sinon. Conditions : `abonnements` (réglage legal.afficher_abonnements),
 *    `mise_en_avant` (legal.afficher_mise_en_avant) — décisions Q13 et Q14 : rien n'est promis avant la livraison de la
 *    fonction —, et `cdp_recepisse` (récépissé renseigné, facultatif).
 */

export const MISSING_FIELD = '[à compléter]';

/** Réglages « Informations légales » sans le préfixe `legal.` (raison_sociale, email…). */
export type LegalValues = Readonly<Record<string, string>>;

const CONDITIONS: Readonly<Record<string, (v: LegalValues) => boolean>> = {
    abonnements: (v) => v.afficher_abonnements === 'true',
    mise_en_avant: (v) => v.afficher_mise_en_avant === 'true',
    cdp_recepisse: (v) => (v.cdp_recepisse ?? '').trim() !== '',
};

const BLOCK_RE = /<!-- si:([a-z_]+) -->\n?([\s\S]*?)(?:<!-- sinon:\1 -->\n?([\s\S]*?))?<!-- fin:\1 -->\n?/g;
const FIELD_RE = /\{\{([a-z_]+)\}\}/g;

/** Condition inconnue : erreur (jamais de bloc affiché ou caché par défaut sans le dire). */
export class UnknownConditionError extends Error {
    constructor(name: string) {
        super(`Condition inconnue dans un texte légal : ${name}`);
        this.name = 'UnknownConditionError';
    }
}

/** Applique les blocs conditionnels puis remplit les champs. */
export function renderLegalTemplate(source: string, values: LegalValues): string {
    const text = source.replace(/\r\n/g, '\n');
    const withBlocks = text.replace(BLOCK_RE, (_all, name: string, yes: string, no: string | undefined) => {
        const test = CONDITIONS[name];
        if (!test) throw new UnknownConditionError(name);
        return test(values) ? yes : (no ?? '');
    });
    return withBlocks.replace(FIELD_RE, (_all, key: string) => {
        const value = (values[key] ?? '').trim();
        return value === '' ? MISSING_FIELD : value;
    });
}

/** Champs utilisés par un texte (pour l'écran du super-administrateur et les tests). */
export function templateFields(source: string): string[] {
    return [...new Set([...source.matchAll(FIELD_RE)].map((m) => m[1]))].sort();
}

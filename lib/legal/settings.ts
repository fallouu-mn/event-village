/**
 * Lot « Légal A » — catalogue des réglages « Informations légales » (module pur, lisible par un composant client).
 * Clés identiques à la table public.legal_settings (supabase/migrations/20270115000001_llegala_informations.sql),
 * vérifiées par tests/schema/llegala-statique.test.ts. La base reste la seule garde (legal_setting_set).
 */

export type LegalFieldKind = 'text' | 'email' | 'boolean' | 'rate';

export interface LegalField {
    key: string;
    label: string;
    kind: LegalFieldKind;
    /** Exigé pour la mise en ligne (identité de l'exploitant, loi n° 2008-08, art. 5 et 10). */
    required?: boolean;
    help?: string;
}

export interface LegalSection {
    title: string;
    fields: readonly LegalField[];
}

export const LEGAL_SECTIONS: readonly LegalSection[] = [
    {
        title: 'Identité de l’exploitant',
        fields: [
            { key: 'legal.raison_sociale', label: 'Nom ou raison sociale', kind: 'text', required: true },
            { key: 'legal.forme', label: 'Forme (SARL, SAS, SA…)', kind: 'text' },
            { key: 'legal.capital', label: 'Capital (F CFA)', kind: 'text' },
            { key: 'legal.siege', label: 'Adresse du siège', kind: 'text', required: true },
            { key: 'legal.rccm', label: 'Numéro RCCM', kind: 'text', help: 'RCCM ou NINEA : au moins l’un des deux.' },
            { key: 'legal.greffe', label: 'Greffe du RCCM', kind: 'text' },
            { key: 'legal.ninea', label: 'NINEA', kind: 'text', help: 'RCCM ou NINEA : au moins l’un des deux.' },
            { key: 'legal.representant', label: 'Représentant légal', kind: 'text' },
            { key: 'legal.directeur_publication', label: 'Directeur de la publication', kind: 'text' },
            { key: 'legal.email', label: 'Email de contact', kind: 'email', required: true },
            { key: 'legal.telephone', label: 'Téléphone', kind: 'text', required: true },
        ],
    },
    {
        title: 'Hébergement et données',
        fields: [
            { key: 'legal.hebergeur', label: 'Hébergeur de l’application', kind: 'text' },
            { key: 'legal.hebergeur_adresse', label: 'Adresse de l’hébergeur', kind: 'text' },
            { key: 'legal.hebergeur_telephone', label: 'Téléphone de l’hébergeur', kind: 'text' },
            { key: 'legal.hebergeur_pays', label: 'Pays de l’hébergeur', kind: 'text' },
            { key: 'legal.region_base', label: 'Région de la base de données', kind: 'text', help: 'Une région de l’Union européenne (par exemple « Irlande »).' },
            { key: 'legal.cdp_recepisse', label: 'Numéro de récépissé de la CDP', kind: 'text', help: 'Facultatif : affiché seulement s’il est renseigné.' },
            { key: 'legal.email_donnees', label: 'Email pour les données personnelles', kind: 'email' },
        ],
    },
    {
        title: 'TVA',
        fields: [
            { key: 'legal.tva_assujettie', label: 'Assujettie à la TVA', kind: 'boolean', help: 'Si oui, chaque reçu montre la TVA comprise sur les frais de service.' },
            { key: 'legal.tva_taux', label: 'Taux de TVA', kind: 'rate' },
        ],
    },
    {
        title: 'Textes et fonctions ouvertes',
        fields: [
            { key: 'legal.textes_valides', label: 'Textes validés par le juriste', kind: 'boolean', help: 'Exigé pour la mise en ligne.' },
            { key: 'legal.afficher_abonnements', label: 'Offres payantes ouvertes (texte des abonnements)', kind: 'boolean' },
            { key: 'legal.afficher_mise_en_avant', label: 'Mise en avant payante ouverte (texte de la mise en avant)', kind: 'boolean' },
        ],
    },
];

export const LEGAL_KEYS: readonly string[] = LEGAL_SECTIONS.flatMap((s) => s.fields.map((f) => f.key));

/** Valeurs sans le préfixe `legal.` (forme lue par les textes et le reçu). */
export function stripLegalPrefix(rows: ReadonlyArray<{ key: string; value: string }>): Record<string, string> {
    const out: Record<string, string> = {};
    for (const r of rows) out[r.key.replace(/^legal\./, '')] = r.value ?? '';
    return out;
}

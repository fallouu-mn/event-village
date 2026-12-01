/**
 * Lot « Légal A » — lectures serveur des textes légaux et des « Informations légales » (rôle de service ; tables fermées
 * à anon et authenticated). Aucune donnée personnelle : ce sont des textes publics et l'identité de l'exploitant.
 */
import { getServiceRoleClient } from '@/lib/supabase/server';
import { stripLegalPrefix } from '@/lib/legal/settings';
import { renderLegalTemplate, type LegalValues } from '@/lib/legal/template';

export type LegalKind = 'CONDITIONS' | 'CONFIDENTIALITE' | 'MENTIONS';

export const LEGAL_PAGES: Readonly<Record<LegalKind, { path: string; title: string; short: string; file: string }>> = {
    CONDITIONS: { path: '/conditions', title: 'Conditions générales d’utilisation et de vente', short: 'Conditions générales', file: 'conditions-generales' },
    CONFIDENTIALITE: { path: '/confidentialite', title: 'Politique de confidentialité', short: 'Confidentialité', file: 'confidentialite' },
    MENTIONS: { path: '/mentions-legales', title: 'Mentions légales', short: 'Mentions légales', file: 'mentions-legales' },
};

export function legalKindOfSlug(slug: string): LegalKind | null {
    const found = (Object.keys(LEGAL_PAGES) as LegalKind[]).find((k) => LEGAL_PAGES[k].path === `/${slug}`);
    return found ?? null;
}

export interface LegalDocument {
    kind: LegalKind;
    version: string;
    publishedAt: string;
    content: string;
}

export interface LegalVersionSummary {
    version: string;
    publishedAt: string;
    notes: string | null;
}

/** Réglages « Informations légales » (sans le préfixe). Erreur levée si la base ne répond pas : jamais de texte inventé. */
export async function readLegalValues(): Promise<LegalValues> {
    const { data, error } = await getServiceRoleClient().from('legal_settings').select('key, value');
    if (error) throw new Error(`lecture des informations légales impossible : ${error.message}`);
    return stripLegalPrefix((data ?? []) as Array<{ key: string; value: string }>);
}

async function readDocument(kind: LegalKind, version: string | null): Promise<LegalDocument | null> {
    let query = getServiceRoleClient().from('legal_documents').select('kind, version, published_at, content').eq('kind', kind);
    query = version ? query.eq('version', version) : query.order('published_at', { ascending: false }).order('id', { ascending: false });
    const { data, error } = await query.limit(1).maybeSingle();
    if (error) throw new Error(`lecture du texte ${kind} impossible : ${error.message}`);
    if (!data) return null;
    const row = data as { kind: LegalKind; version: string; published_at: string; content: string };
    return { kind: row.kind, version: row.version, publishedAt: row.published_at, content: row.content };
}

/** Texte en vigueur (dernière version publiée), champs remplis et blocs appliqués. */
export async function currentLegalDocument(kind: LegalKind): Promise<LegalDocument | null> {
    const [doc, values] = await Promise.all([readDocument(kind, null), readLegalValues()]);
    return doc ? { ...doc, content: renderLegalTemplate(doc.content, values) } : null;
}

/** Une version précise (format 1.0), champs remplis par les informations légales d'aujourd'hui. */
export async function legalDocumentVersion(kind: LegalKind, version: string): Promise<LegalDocument | null> {
    if (!/^[0-9]{1,3}\.[0-9]{1,3}$/.test(version)) return null;
    const [doc, values] = await Promise.all([readDocument(kind, version), readLegalValues()]);
    return doc ? { ...doc, content: renderLegalTemplate(doc.content, values) } : null;
}

export async function listLegalVersions(kind: LegalKind): Promise<LegalVersionSummary[]> {
    const { data, error } = await getServiceRoleClient().from('legal_documents')
        .select('version, published_at, notes').eq('kind', kind).order('published_at', { ascending: false });
    if (error) throw new Error(`lecture des versions ${kind} impossible : ${error.message}`);
    return ((data ?? []) as Array<{ version: string; published_at: string; notes: string | null }>)
        .map((r) => ({ version: r.version, publishedAt: r.published_at, notes: r.notes }));
}

/** Version en vigueur des conditions générales (celle qu'on fait accepter). */
export async function currentConditionsVersion(): Promise<string> {
    const { data, error } = await getServiceRoleClient().rpc('legal_current_version', { p_kind: 'CONDITIONS' });
    if (error) throw new Error(`version des conditions illisible : ${error.message}`);
    if (typeof data !== 'string' || data === '') throw new Error('aucune version des conditions générales publiée');
    return data;
}

/** Date courte d'une version, heure de Dakar (UTC toute l'année). */
export function formatLegalDate(iso: string): string {
    const d = new Date(iso);
    return `${String(d.getUTCDate()).padStart(2, '0')}/${String(d.getUTCMonth() + 1).padStart(2, '0')}/${d.getUTCFullYear()}`;
}

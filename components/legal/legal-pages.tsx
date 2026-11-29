import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Download } from 'lucide-react';
import { LegalDocumentView } from '@/components/legal/LegalDocumentView';
import { PageHeader } from '@/components/ui/PageHeader';
import {
    LEGAL_PAGES, currentLegalDocument, formatLegalDate, legalDocumentVersion, listLegalVersions, type LegalKind,
} from '@/lib/legal/legal.server';

/**
 * Lot « Légal A » — pages publiques des textes légaux (rendues par le serveur, sans session) : texte en vigueur, liste des
 * versions publiées, version précise. Partagées par /conditions, /confidentialite et /mentions-legales.
 */

export function legalMetadata(kind: LegalKind): Metadata {
    const page = LEGAL_PAGES[kind];
    return { title: `${page.title} — Event Village`, description: `${page.title} d’Event Village : ce qu’il faut savoir, en clair.` };
}

export async function LegalCurrentPage({ kind }: { kind: LegalKind }) {
    const doc = await currentLegalDocument(kind);
    if (!doc) notFound();
    return <LegalDocumentView doc={doc} />;
}

export async function LegalVersionPage({ kind, version }: { kind: LegalKind; version: string }) {
    const doc = await legalDocumentVersion(kind, version);
    if (!doc) notFound();
    const versions = await listLegalVersions(kind);
    const archived = versions.length > 0 && versions[0].version !== doc.version;
    return <LegalDocumentView doc={doc} archived={archived} />;
}

export async function LegalVersionsPage({ kind }: { kind: LegalKind }) {
    const page = LEGAL_PAGES[kind];
    const versions = await listLegalVersions(kind);
    if (versions.length === 0) notFound();
    return (
        <div className="mx-auto w-full max-w-2xl space-y-6 py-4 sm:py-8">
            <PageHeader title={`${page.short} : toutes les versions`} description="Chaque version publiée reste consultable et téléchargeable." />
            <ol className="space-y-3">
                {versions.map((v, i) => (
                    <li key={v.version} className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0 space-y-1">
                            <p className="text-base font-bold text-foreground-strong">
                                Version {v.version} du {formatLegalDate(v.publishedAt)}
                                {i === 0 && <span className="ml-2 rounded-full bg-primary-soft px-2 py-0.5 text-xs font-semibold text-primary-text">En vigueur</span>}
                            </p>
                            {v.notes && <p className="text-sm leading-relaxed text-muted-foreground">{v.notes}</p>}
                        </div>
                        <div className="flex flex-shrink-0 gap-2">
                            <Link href={i === 0 ? page.path : `${page.path}/versions/${v.version}`} className="inline-flex min-h-11 items-center rounded-2xl border border-border px-3 text-sm font-semibold text-foreground-strong hover:border-primary-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                                Lire
                            </Link>
                            <a href={`/api/legal/${page.file}/${v.version}`} download className="inline-flex min-h-11 items-center gap-2 rounded-2xl border border-border px-3 text-sm font-semibold text-foreground-strong hover:border-primary-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                                <Download size={16} aria-hidden="true" />
                                Télécharger
                            </a>
                        </div>
                    </li>
                ))}
            </ol>
        </div>
    );
}

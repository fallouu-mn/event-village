import React from 'react';
import Link from 'next/link';
import { Download, History, ListTree } from 'lucide-react';
import { LegalBody } from '@/components/legal/LegalBody';
import { LegalTools } from '@/components/legal/LegalTools';
import { parseLegalMarkdown, type TocEntry } from '@/lib/legal/markdown';
import { LEGAL_PAGES, formatLegalDate, type LegalDocument } from '@/lib/legal/legal.server';

/**
 * Lot « Légal A » — page d'un texte légal (composant serveur) : titre, version et date, « L'essentiel en 6 points » en
 * tête (premier passage du texte), sommaire collant sur ordinateur et repliable sur téléphone, ancres, recherche dans la
 * page, impression propre (menus, sommaire et pied de page masqués à l'impression).
 */

const PRINT_CSS = '@media print{header,nav,footer,aside,[data-legal-chrome]{display:none!important}main{padding:0!important;max-width:none!important}#legal-body section{break-inside:auto}#legal-body h2,#legal-body h3{break-after:avoid}a{color:inherit;text-decoration:none}}';

function Toc({ toc }: { toc: TocEntry[] }) {
    return (
        <ol className="space-y-1 text-sm">
            {toc.map((t) => (
                <li key={t.id} className={t.level === 2 ? 'pl-3' : 'pt-2 first:pt-0'}>
                    <a
                        href={`#${t.id}`}
                        className={`flex min-h-11 items-center rounded-lg px-2 py-1.5 leading-snug transition-colors duration-150 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${t.level === 1 ? 'font-semibold text-foreground-strong' : 'text-muted-foreground hover:text-foreground-strong'}`}
                    >
                        {t.label}
                    </a>
                </li>
            ))}
        </ol>
    );
}

export function LegalDocumentView({ doc, archived }: { doc: LegalDocument; archived?: boolean }) {
    const page = LEGAL_PAGES[doc.kind];
    const parsed = parseLegalMarkdown(doc.content);
    const versionLine = `Version ${doc.version} du ${formatLegalDate(doc.publishedAt)}`;
    return (
        <div className="mx-auto w-full max-w-6xl py-4 sm:py-8">
            <style>{PRINT_CSS}</style>
            <header className="mb-6 space-y-3" data-legal-head="">
                <p className="text-sm font-semibold uppercase tracking-wide text-primary-text">Event Village</p>
                <h1 className="text-2xl font-bold tracking-tight text-foreground-strong sm:text-3xl">{page.title}</h1>
                <p className="text-sm text-muted-foreground">
                    {versionLine}
                    {archived ? ' — version précédente, gardée pour mémoire.' : ' — version en vigueur.'}
                </p>
                <div className="flex flex-wrap gap-2 print:hidden" data-legal-chrome="">
                    {archived && (
                        <Link href={page.path} className="inline-flex min-h-11 items-center rounded-2xl bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                            Voir la version en vigueur
                        </Link>
                    )}
                    <Link href={`${page.path}/versions`} className="inline-flex min-h-11 items-center gap-2 rounded-2xl border border-border bg-card px-3 text-sm font-semibold text-foreground-strong hover:border-primary-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                        <History size={16} aria-hidden="true" />
                        Toutes les versions
                    </Link>
                    <a href={`/api/legal/${page.file}/${doc.version}`} download className="inline-flex min-h-11 items-center gap-2 rounded-2xl border border-border bg-card px-3 text-sm font-semibold text-foreground-strong hover:border-primary-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                        <Download size={16} aria-hidden="true" />
                        Télécharger
                    </a>
                </div>
            </header>

            <div className="grid gap-8 lg:grid-cols-[17rem_minmax(0,1fr)]">
                <aside className="hidden lg:block" aria-label="Sommaire">
                    <div className="sticky top-24 max-h-[calc(100vh-7rem)] space-y-3 overflow-y-auto rounded-3xl border border-border bg-card p-4">
                        <p className="flex items-center gap-2 text-sm font-bold text-foreground-strong">
                            <ListTree size={16} aria-hidden="true" />
                            Sommaire
                        </p>
                        <Toc toc={parsed.toc} />
                    </div>
                </aside>
                <div className="min-w-0 space-y-6">
                    <div data-legal-chrome="">
                        <LegalTools />
                    </div>
                    <details className="rounded-3xl border border-border bg-card p-4 lg:hidden print:hidden" data-legal-chrome="">
                        <summary className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-bold text-foreground-strong">
                            <ListTree size={16} aria-hidden="true" />
                            Sommaire
                        </summary>
                        <div className="pt-2"><Toc toc={parsed.toc} /></div>
                    </details>
                    <article className="min-w-0">
                        <LegalBody blocks={parsed.blocks} />
                    </article>
                    <p className="border-t border-border pt-4 text-sm text-muted-foreground">{versionLine}.</p>
                </div>
            </div>
        </div>
    );
}

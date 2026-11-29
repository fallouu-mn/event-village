import React from 'react';
import type { Block, Inline } from '@/lib/legal/markdown';
import { DataList } from '@/components/ui/DataList';

/**
 * Lot « Légal A » — rendu serveur d'un texte légal analysé (lib/legal/markdown.ts). Composant serveur : aucun JavaScript
 * envoyé au navigateur. Le texte est découpé en sections (un titre de partie ou de section et ce qui le suit), marquées
 * `data-legal-section` pour la recherche dans la page (LegalTools) ; « L'essentiel en 6 points » est mis en avant.
 */

function plainText(parts: Inline[]): string {
    return parts.map((p) => (p.t === 'strong' ? plainText(p.v) : p.v)).join('');
}

function InlineText({ parts }: { parts: Inline[] }) {
    return (
        <>
            {parts.map((p, i) => {
                if (p.t === 'strong') return <strong key={i} className="font-semibold text-foreground-strong"><InlineText parts={p.v} /></strong>;
                if (p.t === 'code') return <code key={i} className="rounded bg-muted px-1 py-0.5 font-semibold text-foreground-strong">{p.v}</code>;
                return <React.Fragment key={i}>{p.v}</React.Fragment>;
            })}
        </>
    );
}

function BlockView({ block }: { block: Block }) {
    switch (block.kind) {
        case 'heading': {
            if (block.level === 1) {
                return (
                    <h2 id={block.id} className="scroll-mt-28 border-b border-border pb-2 pt-4 text-xl font-bold tracking-tight text-foreground-strong sm:text-2xl">
                        <InlineText parts={block.text} />
                    </h2>
                );
            }
            if (block.level === 2) {
                return (
                    <h3 id={block.id} className="scroll-mt-28 pt-2 text-lg font-bold text-foreground-strong">
                        <InlineText parts={block.text} />
                    </h3>
                );
            }
            return (
                <h4 id={block.id} className="scroll-mt-28 pt-1 text-base font-semibold text-foreground-strong">
                    <InlineText parts={block.text} />
                </h4>
            );
        }
        case 'paragraph':
            return <p className="text-base leading-relaxed text-foreground"><InlineText parts={block.text} /></p>;
        case 'list': {
            const Tag = block.ordered ? 'ol' : 'ul';
            return (
                <Tag className={`space-y-1.5 pl-5 text-base leading-relaxed text-foreground ${block.ordered ? 'list-decimal' : 'list-disc'} marker:text-muted-foreground`}>
                    {block.items.map((item, i) => <li key={i} className="pl-1"><InlineText parts={item} /></li>)}
                </Tag>
            );
        }
        case 'table': {
            // Système de design (contrat Q) : DataList, cartes sur téléphone, tableau à partir de md ; aucun défilement en largeur
            const columns = block.head.map((h, i) => ({
                key: String(i),
                header: plainText(h),
                render: (row: Inline[][]) => <span className="leading-relaxed text-foreground"><InlineText parts={row[i] ?? []} /></span>,
            }));
            const rows = block.rows.map((cells, r) => ({ r, cells }));
            return (
                <DataList
                    items={rows}
                    columns={columns.map((c) => ({ ...c, render: (item: { r: number; cells: Inline[][] }) => c.render(item.cells) }))}
                    getKey={(item) => String(item.r)}
                    caption={plainText(block.head[0] ?? [])}
                    breakpoint="md"
                />
            );
        }
        case 'rule':
            return <hr className="border-border" />;
        default:
            return null;
    }
}

const ESSENTIAL = 'L’essentiel en 6 points';
const isEssential = (b: Block) => b.kind === 'heading' && b.plain.replace(/'/g, '’') === ESSENTIAL;

export function LegalBody({ blocks }: { blocks: Block[] }) {
    // Sections : un titre de niveau 1 ou 2 ouvre une section ; ce qui précède le premier titre forme une section sans titre
    const sections: Block[][] = [];
    for (const b of blocks) {
        if (b.kind === 'heading' && b.level <= 2) sections.push([b]);
        else if (sections.length === 0) sections.push([b]);
        else sections[sections.length - 1].push(b);
    }
    return (
        <div id="legal-body" className="space-y-6">
            {sections.map((section, i) => {
                const essential = isEssential(section[0]);
                const content = section.filter((b) => b.kind !== 'rule');
                if (content.length === 0) return null;
                return (
                    <section
                        key={i}
                        data-legal-section=""
                        className={essential
                            ? 'space-y-3 rounded-3xl border border-border bg-primary-soft p-5 sm:p-6'
                            : 'space-y-3'}
                    >
                        {content.map((b, j) => <BlockView key={j} block={b} />)}
                    </section>
                );
            })}
        </div>
    );
}

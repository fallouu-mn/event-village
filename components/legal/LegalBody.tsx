import React from 'react';
import type { Block, Inline } from '@/lib/legal/markdown';

/**
 * Lot « Légal A » — rendu serveur d'un texte légal analysé (lib/legal/markdown.ts). Composant serveur : aucun JavaScript
 * envoyé au navigateur. Le texte est découpé en sections (un titre de partie ou de section et ce qui le suit), marquées
 * `data-legal-section` pour la recherche dans la page (LegalTools) ; « L'essentiel en 6 points » est mis en avant.
 */

function InlineText({ parts }: { parts: Inline[] }) {
    return (
        <>
            {parts.map((p, i) => {
                if (p.t === 'strong') return <strong key={i} className="font-semibold text-foreground-strong"><InlineText parts={p.v} /></strong>;
                if (p.t === 'code') return <code key={i} className="rounded bg-muted px-1 py-0.5 font-mono text-[0.85em] text-foreground-strong">{p.v}</code>;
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
            return <p className="text-[15px] leading-relaxed text-foreground"><InlineText parts={block.text} /></p>;
        case 'list': {
            const Tag = block.ordered ? 'ol' : 'ul';
            return (
                <Tag className={`space-y-1.5 pl-5 text-[15px] leading-relaxed text-foreground ${block.ordered ? 'list-decimal' : 'list-disc'} marker:text-muted-foreground`}>
                    {block.items.map((item, i) => <li key={i} className="pl-1"><InlineText parts={item} /></li>)}
                </Tag>
            );
        }
        case 'table':
            return (
                <div className="-mx-1 overflow-x-auto rounded-2xl border border-border">
                    <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
                        <thead className="bg-muted">
                            <tr>
                                {block.head.map((h, i) => (
                                    <th key={i} scope="col" className="px-3 py-2 font-semibold text-foreground-strong"><InlineText parts={h} /></th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {block.rows.map((row, r) => (
                                <tr key={r} className="border-t border-border align-top">
                                    {row.map((c, i) => <td key={i} className="px-3 py-2 leading-relaxed text-foreground"><InlineText parts={c} /></td>)}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            );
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

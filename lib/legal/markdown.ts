/**
 * Lot « Légal A » — analyse du Markdown des textes légaux (module pur ; rendu en HTML serveur par
 * components/legal/LegalBody.tsx, sans bibliothèque ajoutée ni JavaScript envoyé au navigateur).
 *
 * Sous-ensemble utilisé par docs/legal/*.md : titres (#, ##, ###), séparateur (---), listes à puces (- ) et numérotées
 * (1. ) avec lignes de suite indentées, tableaux (| … |), paragraphes, et dans le texte : **gras**, `code`.
 * Le premier titre de niveau 1 est le titre du document (affiché par la page) ; la section « Sommaire » est remplacée
 * par le sommaire calculé. Chaque titre reçoit une ancre stable (slug).
 */

export type Inline = { t: 'text'; v: string } | { t: 'strong'; v: Inline[] } | { t: 'code'; v: string };

export type Block =
    | { kind: 'heading'; level: 1 | 2 | 3; id: string; text: Inline[]; plain: string }
    | { kind: 'paragraph'; text: Inline[] }
    | { kind: 'list'; ordered: boolean; items: Inline[][] }
    | { kind: 'table'; head: Inline[][]; rows: Inline[][][] }
    | { kind: 'rule' };

export interface TocEntry {
    id: string;
    label: string;
    level: 1 | 2;
}

export interface ParsedLegal {
    title: string;
    blocks: Block[];
    toc: TocEntry[];
}

/** Ancre d'un titre : minuscules sans accents, mots reliés par des tirets. */
export function slugify(text: string): string {
    return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
        .replace(/[«»’'"]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'section';
}

export function parseInline(src: string): Inline[] {
    const out: Inline[] = [];
    let rest = src;
    const push = (v: string) => { if (v) out.push({ t: 'text', v }); };
    while (rest.length > 0) {
        const bold = rest.indexOf('**');
        const code = rest.indexOf('`');
        const next = [bold, code].filter((i) => i >= 0).sort((a, b) => a - b)[0];
        if (next === undefined) { push(rest); break; }
        push(rest.slice(0, next));
        if (next === code) {
            const end = rest.indexOf('`', code + 1);
            if (end < 0) { push(rest.slice(next)); break; }
            out.push({ t: 'code', v: rest.slice(code + 1, end) });
            rest = rest.slice(end + 1);
        } else {
            const end = rest.indexOf('**', bold + 2);
            if (end < 0) { push(rest.slice(next)); break; }
            out.push({ t: 'strong', v: parseInline(rest.slice(bold + 2, end)) });
            rest = rest.slice(end + 2);
        }
    }
    return out;
}

export function plainText(inl: Inline[]): string {
    return inl.map((i) => (i.t === 'strong' ? plainText(i.v) : i.v)).join('');
}

const cells = (line: string): string[] => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());

export function parseLegalMarkdown(source: string): ParsedLegal {
    const lines = source.replace(/\r\n/g, '\n').split('\n');
    const blocks: Block[] = [];
    const toc: TocEntry[] = [];
    const used = new Map<string, number>();
    let title = '';
    let i = 0;
    let skipping = false; // section « Sommaire » (remplacée par le sommaire calculé)

    const uniqueId = (text: string) => {
        const base = slugify(text);
        const n = (used.get(base) ?? 0) + 1;
        used.set(base, n);
        return n === 1 ? base : `${base}-${n}`;
    };

    while (i < lines.length) {
        const line = lines[i];
        const h = /^(#{1,3}) (.+)$/.exec(line);
        if (h) {
            const level = h[1].length as 1 | 2 | 3;
            const text = h[2].trim();
            i += 1;
            if (level === 1 && title === '') { title = text; continue; }
            if (level <= 2) skipping = text === 'Sommaire';
            if (skipping) continue;
            const id = uniqueId(text);
            blocks.push({ kind: 'heading', level, id, text: parseInline(text), plain: text });
            if (level <= 2) toc.push({ id, label: text, level: level === 1 ? 1 : 2 });
            continue;
        }
        if (skipping) { i += 1; continue; }
        if (line.trim() === '') { i += 1; continue; }
        if (/^-{3,}$/.test(line.trim())) {
            // Un séparateur juste avant un titre de partie ou en tête n'apporte rien : gardé une seule fois
            if (blocks.length > 0 && blocks[blocks.length - 1].kind !== 'rule') blocks.push({ kind: 'rule' });
            i += 1;
            continue;
        }
        if (line.trim().startsWith('|')) {
            const rowsSrc: string[] = [];
            while (i < lines.length && lines[i].trim().startsWith('|')) { rowsSrc.push(lines[i]); i += 1; }
            const head = cells(rowsSrc[0]).map(parseInline);
            const body = rowsSrc.slice(1).filter((r) => !/^\|?\s*:?-{2,}/.test(r.trim().replace(/^\|/, ''))).map((r) => cells(r).map(parseInline));
            blocks.push({ kind: 'table', head, rows: body });
            continue;
        }
        const bullet = /^(\s*)(- |\d+\. )(.*)$/.exec(line);
        if (bullet && bullet[1].length === 0) {
            const ordered = bullet[2] !== '- ';
            const items: Inline[][] = [];
            let current = bullet[3];
            i += 1;
            while (i < lines.length) {
                const l = lines[i];
                const nb = /^(- |\d+\. )(.*)$/.exec(l);
                if (nb && (nb[1] === '- ') === !ordered) { items.push(parseInline(current)); current = nb[2]; i += 1; continue; }
                if (/^\s{2,}\S/.test(l)) { current += ` ${l.trim()}`; i += 1; continue; }
                break;
            }
            items.push(parseInline(current));
            blocks.push({ kind: 'list', ordered, items });
            continue;
        }
        const para: string[] = [];
        while (i < lines.length && lines[i].trim() !== '' && !/^(#{1,3} |\||-{3,}$|- |\d+\. )/.test(lines[i].trim())) {
            para.push(lines[i].trim());
            i += 1;
        }
        if (para.length === 0) { para.push(line.trim()); i += 1; }
        blocks.push({ kind: 'paragraph', text: parseInline(para.join(' ')) });
    }
    if (blocks.length > 0 && blocks[blocks.length - 1].kind === 'rule') blocks.pop();
    return { title, blocks, toc };
}

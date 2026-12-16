import { isBuyableOnline, type CatalogCategoryRow } from '@/lib/events/catalog.server';
import { formatFcfa } from '@/lib/format';

/**
 * Accueil v3 — ce que le bloc « À la une » montre de plus que la carte du catalogue, sur grand écran : deux lignes de
 * description et les catégories de billets avec leurs prix. Fonctions pures. Seules les catégories achetables en ligne
 * maintenant sont montrées (même règle que le prix « dès »), sans aucun nombre de places : rien de masqué n'est exposé.
 */
export const HERO_TICKETS_MAX = 3;
/** Deux lignes du panneau, coupées au mot : jamais de texte tronqué par le style. */
export const HERO_SUMMARY_MAX = 130;

export interface HeroTicketRow extends CatalogCategoryRow {
    name: string | null;
    description: string | null;
}

export interface HeroDetails {
    summary: string | null;
    tickets: Array<{ name: string; hint: string | null; price: string }>;
}

/** Texte court : espaces réduits, coupé à la fin d'un mot avec « … ». */
export function shortText(text: string | null | undefined, max: number): string | null {
    const clean = (text ?? '').replace(/\s+/g, ' ').trim();
    if (!clean) return null;
    if (clean.length <= max) return clean;
    const cut = clean.slice(0, max - 1);
    const space = cut.lastIndexOf(' ');
    return `${cut.slice(0, space > max * 0.6 ? space : cut.length).replace(/[\s,;:.–—-]+$/, '')}…`;
}

export function heroDetails(row: { description: string | null; ticket_categories: HeroTicketRow[] | null }, now: number): HeroDetails {
    const tickets = (row.ticket_categories ?? [])
        .filter((c) => isBuyableOnline(c, now) && Number.isFinite(Number(c.price)) && Boolean(c.name?.trim()))
        .sort((a, b) => Number(a.price) - Number(b.price))
        .slice(0, HERO_TICKETS_MAX)
        .map((c) => ({
            name: shortText(c.name, 60)!,
            hint: shortText(c.description, 60),
            price: Number(c.price) === 0 ? 'Gratuit' : formatFcfa(Number(c.price)),
        }));
    return { summary: shortText(row.description, HERO_SUMMARY_MAX), tickets };
}

import { CATALOG_SELECT, formatCatalogEvent, type CatalogEventDto, type CatalogRow } from '@/lib/events/catalog.server';
import { eventEndAt } from '@/lib/events/event-end';
import { getServiceRoleClient } from '@/lib/supabase/server';

/**
 * Design 1b (point 1) — lecture du catalogue public, partagée par GET /api/events (sans cache : temps réel des écrans)
 * et par les pages serveur de l'accueil et de l'Explorer (cache de 60 s : lib/events/catalog-cache.server.ts).
 *
 * Contrat E du lot 5, inchangé : événements PUBLIE dont la fin retenue (event_end_at) est à venir, un événement en cours
 * reste listé ; ordre du lot 9 ter (date de début, puis à date égale les complets après ceux en vente, puis l'heure de
 * début, puis l'identifiant). Aucune donnée personnelle : la liste est la même pour tous, elle peut être mise en cache.
 * Lot 13b : rang du jour des sorties sponsorisées lu dans la MÊME requête (champ calculé public.promotion_rank : mises en
 * avant en cours aujourd'hui, heure de Dakar, tournée qui avance d'un cran chaque minute) ; l'ordre du catalogue ne change
 * pas, la carte reçoit seulement `sponsoredRank` (billets achetables, pas « Complet »).
 */

type Ordered = { row: CatalogRow; dto: CatalogEventDto };
type RankedRow = CatalogRow & { sponsored_rank?: number | null };

/** Lot 13b : champ calculé lu avec le catalogue (une seule requête). */
const CATALOG_READ_SELECT = `${CATALOG_SELECT}, sponsored_rank:promotion_rank`;

function withRank(row: RankedRow): CatalogEventDto {
    const dto = formatCatalogEvent(row);
    const rank = row.sponsored_rank;
    return typeof rank === 'number' && Number.isInteger(rank) && dto.price !== null && dto.stock !== 'SOLD_OUT'
        ? { ...dto, sponsoredRank: rank } : dto;
}

function compareText(a: string, b: string): number {
    return a < b ? -1 : a > b ? 1 : 0;
}

/** Lot 9 ter (9t.19) : date de début, complet après en vente, heure de début, identifiant. */
function catalogOrder(a: Ordered, b: Ordered): number {
    return compareText(a.row.start_date, b.row.start_date)
        || Number(a.dto.stock === 'SOLD_OUT') - Number(b.dto.stock === 'SOLD_OUT')
        || compareText(a.row.start_time ?? '', b.row.start_time ?? '')
        || compareText(a.row.id, b.row.id);
}

/** Catalogue public à venir, dans l'ordre du catalogue. Lève en cas de panne (jamais une liste vide à la place). */
export async function readCatalogEvents(): Promise<CatalogEventDto[]> {
    const { data, error } = await getServiceRoleClient()
        .from('events')
        .select(CATALOG_READ_SELECT)
        .eq('status', 'PUBLIE')
        .order('start_date', { ascending: true });
    if (error) throw new Error(`catalogue public illisible : ${error.code ?? ''} ${error.message}`);
    const now = Date.now();
    return ((data ?? []) as unknown as RankedRow[])
        .filter((row) => eventEndAt(row).getTime() > now)
        .map((row) => ({ row, dto: withRank(row) }))
        .sort(catalogOrder)
        .map(({ dto }) => dto);
}

/**
 * Lot 13e (B.2) — prochains événements d'une fiche, pour sa page publique : même lecture, même contrat et même ordre que
 * le catalogue (PUBLIE, fin retenue à venir), limités à cette fiche et à `limit` événements.
 */
export async function readPartnerCatalogEvents(partnerId: string, limit = 12): Promise<CatalogEventDto[]> {
    const { data, error } = await getServiceRoleClient()
        .from('events')
        .select(CATALOG_READ_SELECT)
        .eq('status', 'PUBLIE')
        .eq('partner_id', partnerId)
        .order('start_date', { ascending: true });
    if (error) throw new Error(`événements de la fiche ${partnerId} illisibles : ${error.code ?? ''} ${error.message}`);
    const now = Date.now();
    return ((data ?? []) as unknown as RankedRow[])
        .filter((row) => eventEndAt(row).getTime() > now)
        .map((row) => ({ row, dto: withRank(row) }))
        .sort(catalogOrder)
        .slice(0, limit)
        .map(({ dto }) => dto);
}

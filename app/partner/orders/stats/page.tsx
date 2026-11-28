import { OrderStatsView } from '@/components/orders/stats/OrderStatsView';
import { statsInitial } from '@/components/orders/stats/stats-initial';

/**
 * Lot 12e-1 : statistiques des commandes de la partenaire (ses établissements, un ou tous). Lues dans le navigateur par la
 * route serveur GET /api/partner/orders/stats (calculs en base). Garde du service : layout (features.orders_enabled).
 * Adresse partageable : ?periode=aujourdhui|7j|30j|mois|dates&du=&au=&etablissement=&vue=plats|heures|livreurs.
 */
export const dynamic = 'force-dynamic';

export default async function PartnerOrderStatsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
    return <OrderStatsView audience="partner" initial={statsInitial(await searchParams)} />;
}

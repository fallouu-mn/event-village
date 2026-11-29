import { OrderStatsView } from '@/components/orders/stats/OrderStatsView';
import { statsInitial } from '@/components/orders/stats/stats-initial';

/**
 * Lot 12e-1 : statistiques des commandes de toute la plateforme (droit payments.read ; la route et la base le vérifient),
 * filtrables par partenaire et par établissement, établissements à surveiller en tête.
 * Adresse partageable : ?periode=…&du=&au=&partenaire=&etablissement=&vue=surveiller|plats|heures|livreurs.
 */
export const dynamic = 'force-dynamic';

export default async function AdminOrderStatsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
    return <OrderStatsView audience="admin" initial={statsInitial(await searchParams)} />;
}

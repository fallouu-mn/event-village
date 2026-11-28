'use client';

/**
 * Lot 12d, correctifs après contre-vérification (idée 12) — espèces reçues par les livreurs (reste payé à la remise) et
 * pas encore remises au restaurant. GET /api/partner/orders/cash : par livreur et par établissement, le montant dû et
 * le détail par commande, tous servis par la base (aucune somme faite ici). « Remis au restaurant » :
 * POST /api/partner/orders/cash { courierId, venueId, expectedAmount } après une confirmation qui écrit le montant ;
 * refus du serveur affichés tels quels (montant changé entre-temps : la liste est relue). Aucun argent ne passe par Event
 * Village : c'est un relevé entre le restaurant et son livreur. Rien n'est lu quand le service des commandes est fermé.
 */
import { useState } from 'react';
import { Banknote, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { useToast } from '@/components/ui/Toast';
import { useServerData } from '@/components/partner/useServerData';
import { errorMessage, sendJson } from '@/components/partner/fetch-json';
import { useFeatureFlags } from '@/lib/features/client';
import { fcfaText, instantHm } from '@/lib/tables/views';

const CASH_URL = '/api/partner/orders/cash';

interface CashOrder { id: string; order_number: string; amount: number; handed_over_at?: string | null }
interface CashCourier {
    courier_id: string;
    courier_name: string;
    venue_id: string;
    venue_name: string;
    due: number;
    orders: CashOrder[];
}
interface CashReply { couriers?: CashCourier[] }

export function CourierCash() {
    const toast = useToast();
    const ordersOpen = useFeatureFlags()?.orders === true;
    const { data, error, loading, reload } = useServerData<CashReply>(ordersOpen ? CASH_URL : null);
    const [confirming, setConfirming] = useState<CashCourier | null>(null);
    const [busy, setBusy] = useState(false);
    const [refusal, setRefusal] = useState<string | null>(null);

    if (!ordersOpen || (loading && !data)) return null;
    const rows = Array.isArray(data?.couriers) ? data.couriers : [];
    if (error && !data) {
        return <p role="alert" className="break-words text-sm text-muted-foreground">Espèces à recevoir : {error}</p>;
    }
    if (rows.length === 0) {
        return (
            <div className="space-y-2">
                {refusal && <p role="alert" className="break-words text-sm font-medium text-danger-text">{refusal}</p>}
                <p className="flex items-center gap-2 text-sm text-muted-foreground" data-testid="especes-rien">
                    <CheckCircle2 size={16} className="flex-shrink-0 text-success-text" aria-hidden="true" />
                    Aucune somme en espèces à recevoir de vos livreurs.
                </p>
            </div>
        );
    }

    const remit = async () => {
        if (!confirming || busy) return;
        setBusy(true);
        setRefusal(null);
        try {
            const body = await sendJson<{ message?: string }>(CASH_URL, 'POST', {
                courierId: confirming.courier_id, venueId: confirming.venue_id, expectedAmount: confirming.due,
            });
            toast.success(body.message || 'Remise des espèces enregistrée.');
            setConfirming(null);
            await reload();
        } catch (err) {
            // Montant changé entre-temps (ou plus rien à recevoir) : fenêtre fermée, refus affiché, liste relue
            setRefusal(errorMessage(err, 'Enregistrement impossible pour le moment. Réessayez.'));
            setConfirming(null);
            await reload();
        } finally {
            setBusy(false);
        }
    };

    const key = (c: CashCourier) => `${c.courier_id}:${c.venue_id}`;
    return (
        <section aria-labelledby="especes-titre" className="space-y-3" data-testid="especes-livreurs">
            <div>
                <h2 id="especes-titre" className="flex items-center gap-2 text-lg font-bold text-foreground-strong">
                    <Banknote size={20} className="text-primary-text" aria-hidden="true" />
                    Espèces à recevoir de vos livreurs
                </h2>
                <p className="text-sm text-muted-foreground">Le reste payé en espèces à la livraison. Touchez « Remis au restaurant » quand le livreur vous l’a donné.</p>
            </div>
            {refusal && <p role="alert" className="break-words rounded-xl border border-danger-border bg-danger-soft p-3 text-sm font-medium text-danger-text">{refusal}</p>}
            <ul className="space-y-3">
                {rows.map((c) => (
                    <li key={key(c)} className="rounded-2xl border border-border bg-card p-4" data-testid="especes-livreur">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                            <div className="min-w-0">
                                <p className="break-words text-base font-semibold text-foreground-strong">{c.courier_name}</p>
                                <p className="break-words text-sm text-muted-foreground">{c.venue_name}</p>
                            </div>
                            <div className="flex flex-col gap-2 sm:items-end">
                                <p className="text-sm text-muted-foreground">
                                    À recevoir : <span className="text-lg font-bold tabular-nums text-foreground-strong">{fcfaText(c.due)}</span>
                                </p>
                                <Button
                                    type="button"
                                    variant="primary"
                                    size="lg"
                                    leftIcon={<CheckCircle2 size={18} aria-hidden="true" />}
                                    onClick={() => { setRefusal(null); setConfirming(c); }}
                                    aria-label={`Remis au restaurant : ${fcfaText(c.due)} reçus de ${c.courier_name}`}
                                >
                                    Remis au restaurant
                                </Button>
                            </div>
                        </div>
                        <ul className="mt-3 divide-y divide-border border-t border-border text-sm">
                            {c.orders.map((o) => (
                                <li key={o.id} className="flex items-center justify-between gap-3 py-2">
                                    <span className="min-w-0 break-words text-foreground">
                                        Commande <span className="font-semibold tabular-nums">{o.order_number}</span>
                                        {o.handed_over_at && <span className="text-muted-foreground"> · remise à <time dateTime={o.handed_over_at} className="tabular-nums">{instantHm(o.handed_over_at)}</time></span>}
                                    </span>
                                    <span className="flex-shrink-0 font-semibold tabular-nums text-foreground-strong">{fcfaText(o.amount)}</span>
                                </li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ul>

            <ConfirmDialog
                isOpen={confirming !== null}
                onClose={() => { if (!busy) setConfirming(null); }}
                onConfirm={() => void remit()}
                title="Espèces remises au restaurant ?"
                confirmLabel={confirming ? `Confirmer : ${fcfaText(confirming.due)} reçus de ${confirming.courier_name}` : 'Confirmer'}
                isLoading={busy}
            >
                <p className="text-sm text-foreground">
                    {confirming ? `Vous confirmez avoir reçu ${fcfaText(confirming.due)} en espèces de ${confirming.courier_name} pour ${confirming.venue_name}. Ces commandes sortent de la liste.` : ''}
                </p>
            </ConfirmDialog>
        </section>
    );
}

/**
 * Lot « Légal A » (G4, G21 ; décisions Q6, Q8, Q9 du 29/11) — encadré court et exact avant chaque paiement (module pur,
 * lu par components/legal/PaymentTerms.tsx et par les tests). Les valeurs (délais, règle de la salle, échéance de la
 * rétractation, taux) viennent du serveur (GET /api/legal/payment-context) ; ici, seulement les phrases.
 * Deux lignes au plus par service, puis le vendeur et le lien « Voir les conditions ».
 */

export type PaymentService = 'TICKET' | 'EVENT_TABLE' | 'HALL_RESERVATION' | 'TABLE_RESERVATION' | 'ORDER' | 'SUBSCRIPTION' | 'PROMOTION';

export interface SellerInfo {
    name: string;
    legalName: string | null;
    ninea: string | null;
}

export interface PaymentContext {
    conditionsVersion: string;
    accepted: boolean;
    seller: SellerInfo | null;
    rules: {
        hallCancellation?: string | null;
        hallRetractUntil?: string | null;
        tableCancelFreeHours?: number | null;
        tableNoShowMinutes?: number | null;
        orderPickupGraceHours?: number | null;
        orderServiceFeeRate?: number | null;
        orderPaysLater?: boolean | null;
    };
}

/** Phrase commune : délai de remboursement promis (Q9). */
export const REFUND_DELAY_TEXT = 'Un remboursement arrive au plus tard 15 jours après la décision, sur le compte qui paie.';

/** Libellé exact de la case d'accord exprès (billets et tables d'un événement, Q8). */
export const NO_WITHDRAWAL_LABEL = 'Je comprends qu’il n’y a pas de droit de rétractation';

/** Services où l'accord exprès est demandé à chaque paiement. */
export function needsNoWithdrawal(service: PaymentService): boolean {
    return service === 'TICKET' || service === 'EVENT_TABLE';
}

/** Date d'échéance « JJ/MM/AAAA à HH:MM » (heure de Dakar = UTC ; échéance de la base, sans fuseau). */
export function dakarDeadline(iso: string): string {
    const m = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})/.exec(iso);
    return m ? `${m[3]}/${m[2]}/${m[1]} à ${m[4]} h ${m[5]}` : iso;
}

const pct = (n: number) => `${String(n).replace('.', ',')} %`;

/** Lot UX-B : phrase unique de remboursement d'un billet, reprise telle quelle sur la fiche avant l'achat. */
export const TICKET_REFUND_LINE = 'Remboursé si l’événement est annulé, reporté de plus de 24 h ou déplacé dans une autre ville.';

/** Titre et deux lignes de l'encadré, selon le service. */
export function paymentTermsLines(service: PaymentService, ctx: Pick<PaymentContext, 'rules'>): { title: string; lines: string[] } {
    const r = ctx.rules;
    switch (service) {
        case 'TICKET':
            return {
                title: 'Pas de rétractation',
                lines: [TICKET_REFUND_LINE, REFUND_DELAY_TEXT],
            };
        case 'EVENT_TABLE':
            return {
                title: 'Pas de rétractation ni d’annulation',
                lines: ['Toute la table est remboursée si la soirée est annulée, reportée de plus de 24 h ou déplacée dans une autre ville.', REFUND_DELAY_TEXT],
            };
        case 'HALL_RESERVATION': {
            const rule = r.hallCancellation ?? 'Règle d’annulation de la salle.';
            return r.hallRetractUntil
                ? { title: 'Rétractation possible', lines: [`Jusqu’au ${dakarDeadline(r.hallRetractUntil)}, vous pouvez annuler et être remboursé en entier. Ensuite : ${rule}`, REFUND_DELAY_TEXT] }
                : { title: 'Conditions d’annulation', lines: [`${rule} Pas de rétractation : la date est trop proche.`, REFUND_DELAY_TEXT] };
        }
        case 'TABLE_RESERVATION': {
            const h = r.tableCancelFreeHours ?? 2;
            const m = r.tableNoShowMinutes ?? 30;
            return {
                title: 'Annulation et absence',
                lines: [`Annulation gratuite jusqu’à ${h} h avant l’heure, rien ensuite. Absent ${m} minutes après l’heure : l’acompte n’est pas rendu.`, REFUND_DELAY_TEXT],
            };
        }
        case 'ORDER': {
            const g = r.orderPickupGraceHours ?? 24;
            const later = r.orderPaysLater && typeof r.orderServiceFeeRate === 'number'
                ? ` Le reste payé en ligne plus tard porte ${pct(r.orderServiceFeeRate)} de frais de service.`
                : '';
            return {
                title: 'Pas de rétractation : c’est un repas',
                lines: [`Annulation gratuite avant le début de la préparation. Une commande à retirer non récupérée ${g} h après l’heure prévue est perdue.${later}`, REFUND_DELAY_TEXT],
            };
        }
        case 'SUBSCRIPTION':
            return { title: 'Sans renouvellement automatique', lines: ['L’offre dure la période payée ; vous payez de nouveau si vous voulez continuer.'] };
        // Lot 13b (décisions de Fallou) : pas de remboursement une fois la période commencée, ni si l'événement est
        // annulé ou retiré ; remboursé en entier seulement pour un paiement en double ou une place qui n'était plus libre
        case 'PROMOTION':
            return {
                title: 'Mise en avant',
                lines: ['Pas de remboursement une fois la période commencée, ni si l’événement est annulé ou retiré.', `Remboursée en entier si vous payez deux fois ou si la place n’était plus libre. ${REFUND_DELAY_TEXT}`],
            };
        default:
            return { title: 'Conditions', lines: [REFUND_DELAY_TEXT] };
    }
}

/** Ligne du vendeur (Q6) : partenaire au nom et pour le compte duquel la vente est faite ; Event Village pour ses frais. */
export function sellerLine(service: PaymentService, seller: SellerInfo | null): string {
    if (service === 'SUBSCRIPTION' || service === 'PROMOTION' || !seller) return 'Vendu par Event Village.';
    const extra = [seller.legalName && seller.legalName !== seller.name ? seller.legalName : null, seller.ninea ? `NINEA ${seller.ninea}` : null]
        .filter(Boolean).join(', ');
    return `Vendu par ${seller.name}${extra ? ` (${extra})` : ''}, Event Village agissant en son nom et pour son compte. Frais de service : Event Village.`;
}

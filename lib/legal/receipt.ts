/**
 * Lot « Légal A » (G5 ; décisions Q6 et Q16 du 29/11) — reçu d'un paiement : forme lue par la page /recu/[id] et par le
 * PDF (module pur). Tous les montants viennent de la base (payment_receipt, migration 20270115000006) : rien n'est
 * calculé ici, seulement mis en mots.
 */

export interface ReceiptLine {
    label: string;
    kind?: 'HEADING' | 'NOTE';
    quantity?: number;
    unit_price?: number;
    amount?: number;
}

export interface Receipt {
    ok: true;
    payment_id: string;
    receipt_number: string;
    order_number: string;
    paid_at: string;
    target: 'TICKET' | 'HALL_RESERVATION' | 'TABLE_RESERVATION' | 'ORDER' | 'SUBSCRIPTION' | 'PROMOTION' | string;
    status: string;
    operator: string | null;
    payer_phone_end: string | null;
    lines: ReceiptLine[];
    seller: { name: string; legal_name: string | null; ninea: string | null } | null;
    amounts: { seller_part: number; service_fee: number; service_fee_rate: number | null; total: number; refunded: number; currency: string };
    vat: { applicable: boolean; rate: number; base: number; amount: number };
    event_village: {
        raison_sociale: string | null; forme: string | null; siege: string | null; rccm: string | null; ninea: string | null;
        email: string | null; telephone: string | null;
    };
}

export const MISSING = '[à compléter]';

export function operatorText(op: string | null, end: string | null): string {
    const name = op === 'WAVE' ? 'Wave' : op === 'ORANGE_MONEY' ? 'Orange Money' : 'Paiement mobile';
    return end ? `${name}, numéro se terminant par ${end}` : name;
}

/** Ligne du vendeur (Q6). Abonnement : Event Village vend en son nom. */
export function receiptSellerText(r: Pick<Receipt, 'seller' | 'target'>): string {
    if (r.target === 'SUBSCRIPTION' || r.target === 'PROMOTION' || !r.seller) return 'Event Village, en son nom';
    const extra = [r.seller.legal_name && r.seller.legal_name !== r.seller.name ? r.seller.legal_name : null, r.seller.ninea ? `NINEA ${r.seller.ninea}` : null]
        .filter(Boolean).join(', ');
    return `${r.seller.name}${extra ? ` (${extra})` : ''}`;
}

/** Identité d'Event Village en pied de reçu (mentions légales ; « [à compléter] » si un réglage est vide). */
export function eventVillageIdentity(r: Pick<Receipt, 'event_village'>): string[] {
    const e = r.event_village;
    const name = [e.raison_sociale ?? MISSING, e.forme].filter(Boolean).join(', ');
    return [
        `Event Village est exploité par ${name}, ${e.siege ?? MISSING}.`,
        `RCCM ${e.rccm ?? MISSING} — NINEA ${e.ninea ?? MISSING}.`,
        `Contact : ${e.email ?? MISSING}, ${e.telephone ?? MISSING}.`,
    ];
}

/** Libellé de l'état du paiement sur le reçu. */
export function receiptStatusText(r: Pick<Receipt, 'status' | 'amounts'>): string {
    if (r.status === 'REFUNDED' || (r.amounts.refunded > 0 && r.amounts.refunded >= r.amounts.total)) return 'Payé, puis remboursé';
    if (r.status === 'REFUND_PENDING') return 'Payé, remboursement en cours';
    if (r.amounts.refunded > 0) return 'Payé, remboursé en partie';
    return 'Payé';
}

/**
 * Contre-vérification du lot 13c-1 (parrainage des prestataires) — aides communes des suites cv13c1-1 (trous) et
 * cv13c1-2 (garde-fous). Comptes, fiches, relations et achats par les mêmes chemins que les suites du lot
 * (tests/parcours/l13c1-helpers.ts, finance-helpers.ts, paiement-helpers.ts) : checkout, faux SamirPay, webhook.
 * Aucune écriture d'argent directe : les commissions naissent par la confirmation réelle du paiement.
 */
import assert from 'node:assert/strict';
import type { NextRequest } from 'next/server';
import { CashoutService } from '../../lib/payments/cashout.service';
import { routeContext } from '../parcours/helpers';
import { createPartnerEvent, jsonRequest, newPartner, type TestPartner } from '../parcours/finance-helpers';
import {
    cart, checkout, deliverWebhook, importModule, newBuyer, paymentById, providerSays, service, type Buyer, type SaleEvent,
} from '../parcours/paiement-helpers';
import { commissionsOf, relate } from '../parcours/l13c1-helpers';

export type Row = Record<string, unknown>;
type Handler = (req: NextRequest, ctx?: unknown) => Promise<Response>;

export const GRID_CLIENT = { n1: 5, n2: 2 };
export const GRID_PROVIDER = { n1: 7, n2: 2 };
export const AMB_PROVIDER = { n1: 10, n2: 3 };

export interface Setup { buyer: Buyer; buyerN1: Buyer; buyerN2: Buyer; seller: TestPartner; sellerN1: Buyer; sellerN2: Buyer }

/** Acheteur parrainé (N1 ← N2, grille client) et prestataire parrainée (N1 ← N2) : quatre parrains distincts. */
export async function setup4(label: string, opts: { buyerRates?: { n1: number; n2: number } | null; sellerRates?: { n1: number; n2: number };
    sellerStatus?: 'STANDARD' | 'AMBASSADEUR' } = {}): Promise<Setup> {
    const buyer = await newBuyer(`cv13c1-${label}-b`, { firstName: 'Bineta', lastName: 'Acheteuse' });
    const buyerN1 = await newBuyer(`cv13c1-${label}-bn1`, { firstName: 'Awa', lastName: 'Diop' });
    const buyerN2 = await newBuyer(`cv13c1-${label}-bn2`, { firstName: 'Mariama', lastName: 'Ba' });
    const seller = await newPartner(`cv13c1-${label}`);
    const sellerN1 = await newBuyer(`cv13c1-${label}-sn1`, { firstName: 'Ousmane', lastName: 'Sarr' });
    const sellerN2 = await newBuyer(`cv13c1-${label}-sn2`, { firstName: 'Fatou', lastName: 'Sow' });
    if (opts.buyerRates !== null) {
        await relate(buyerN2, buyerN1, 'CLIENT_TO_CLIENT', GRID_CLIENT);
        await relate(buyerN1, buyer, 'CLIENT_TO_CLIENT', opts.buyerRates ?? GRID_CLIENT);
    }
    await relate(sellerN2, sellerN1, 'CLIENT_TO_CLIENT', GRID_CLIENT);
    await relate(sellerN1, seller, 'CLIENT_TO_PRESTATAIRE', opts.sellerRates ?? GRID_PROVIDER, opts.sellerStatus ?? 'STANDARD');
    return { buyer, buyerN1, buyerN2, seller, sellerN1, sellerN2 };
}

export async function eventOf(partner: TestPartner, label: string, categories = [{ name: 'Standard', price: 10_000, total: 10 }]): Promise<SaleEvent> {
    return createPartnerEvent(partner.partnerId, `cv13c1 ${label}`, categories);
}

/** Achat confirmé (checkout, SamirPay dit SUCCESS, webhook) avec un numéro payeur choisi (9 chiffres). */
export async function buyWithPayer(buyer: Buyer, ev: SaleEvent, category: string, payer9: string, quantity = 1): Promise<Row & { id: string }> {
    const res = await checkout(buyer, { ...cart(ev.eventId, [[ev.categories[category].id, quantity]], buyer), payerPhone: payer9 });
    assert.equal(res.status, 200, `checkout : HTTP ${res.status} ${JSON.stringify(res.body)}`);
    providerSays(res.payment!, 'SUCCESS');
    assert.equal((await deliverWebhook(res.payment!)).status, 200, 'webhook accepté');
    const p = await paymentById(res.payment!.id);
    assert.equal(p.status, 'SUCCESS', `paiement confirmé (${p.status})`);
    return p as unknown as Row & { id: string };
}

/** Commissions d'origine (kind COMMISSION, replaces_id NULL) d'un paiement, côté et niveau, au compte `sponsor`. */
export async function originalsTo(paymentId: string, sponsorId: string): Promise<Row[]> {
    return (await commissionsOf(paymentId)).filter((c) => c.sponsor_id === sponsorId && c.kind === 'COMMISSION' && c.replaces_id === null);
}

/** Remboursement d'un billet par la route partenaire, puis envoi des cashouts du paiement (faux SamirPay). */
export async function refundTicket(owner: TestPartner, ev: SaleEvent, ticketId: string, paymentId: string): Promise<void> {
    const mod = (await importModule('../../app/api/partner/events/[id]/tickets/[ticketId]/refund/route')) as { POST?: Handler };
    const res = await mod.POST!(
        jsonRequest(`/api/partner/events/${ev.eventId}/tickets/${ticketId}/refund`, 'POST', owner.accessToken, { reason: 'Remboursement demandé (contre-vérification 13c-1)' }),
        routeContext({ id: ev.eventId, ticketId }),
    );
    const body = await res.text();
    assert.ok(res.status >= 200 && res.status < 300, `remboursement du billet ${ticketId} : HTTP ${res.status} ${body.slice(0, 300)}`);
    const { data, error } = await service.from('cashouts').select('id').eq('payment_id', paymentId).eq('status', 'A_ENVOYER');
    assert.equal(error, null, `cashouts : ${error?.message}`);
    for (const c of data ?? []) await CashoutService.send(String(c.id));
}

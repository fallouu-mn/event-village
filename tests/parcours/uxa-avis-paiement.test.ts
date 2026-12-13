/**
 * Lot UX-A (§4.4) — l'échec d'un paiement de table d'événement prévient le payeur, avec la cible
 * EVENT_TABLE dans les données de l'avis (le paiement garde la cible TICKET en base, metadata.event_table).
 * Base LOCALE, faux SamirPay. La mise en avant est couverte dans l13b-mise-en-avant (section C).
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { checkLot11cInvariants } from '../helpers/lot11c-invariants';
import { assertNotificationInvariants } from '../helpers/notification-invariants';
import { newPartner, type TestPartner } from './finance-helpers';
import { newBuyer, paymentById, pollStatus, providerSays } from './paiement-helpers';
import { outboxRows } from './notif-helpers';
import { createdTableType, newTablesEvent, show, switchEventTablesService, tableCheckout, vipType } from './l11c-helpers';

let restore: () => Promise<void>;
let partner: TestPartner;

before(async () => {
    restore = await switchEventTablesService(true);
    partner = await newPartner('uxa-avis-paiement');
});

after(async () => {
    if (restore) await restore();
    await checkLot11cInvariants('uxa-avis-paiement');
    await assertNotificationInvariants('uxa-avis-paiement');
});

describe('UX-A — paiement non abouti d’une table d’événement', () => {
    test('échec du paiement : avis PAYMENT_NOT_COMPLETED au payeur, cible EVENT_TABLE', async () => {
        const ev = await newTablesEvent(partner, 'UXA table');
        const { typeId } = await createdTableType(partner, ev.eventId, vipType(), 2);
        const buyer = await newBuyer('uxa-table-echec');
        const started = await tableCheckout(buyer, ev.eventId, typeId);
        assert.equal(started.status, 200, `achat de la table : ${show(started)}`);
        assert.ok(started.payment, 'paiement créé');
        providerSays(started.payment!, 'FAILED');
        await pollStatus(buyer.accessToken, started.payment!.id);
        assert.equal((await paymentById(started.payment!.id)).status, 'FAILED', 'paiement en échec');
        const rows = (await outboxRows({ type: 'PAYMENT_NOT_COMPLETED', userId: buyer.userId }))
            .filter((r) => String((r.template_data as Record<string, unknown>).payment_id) === started.payment!.id);
        assert.deepEqual(rows.map((r) => r.channel).sort(), ['IN_APP', 'PUSH', 'SMS'], 'l’avis part sur les trois canaux, sans email');
        assert.ok(rows.every((r) => (r.template_data as Record<string, unknown>).target === 'EVENT_TABLE'),
            `cible EVENT_TABLE dans les données : ${JSON.stringify(rows.map((r) => r.template_data))}`);
    });
});

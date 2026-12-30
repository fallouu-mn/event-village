/**
 * Lot P1, défaut D2 — un versement ne reste jamais à moitié fait (docs/audit/lot-p1.md).
 *  1. cashout_settle : l'issue et ses effets s'écrivent ensemble ; un effet en erreur annule l'issue ;
 *  2. reprise d'une coupure entre l'issue et les effets (état laissé par l'ancien code) : remboursement versé, retrait refusé
 *     rendu au partenaire, une seule fois, même après plusieurs passages ;
 *  3. refus direct et envoi réussi dont l'écriture échoue : jamais INCERTAIN, repris, aucun second envoi ;
 *  4. gardes : issue contraire et versement jamais envoyé refusés ; reprise impossible signalée une fois, sans priver les autres
 *     versements, même quand le signalement échoue aussi (contre-vérification, M-1 et M-7).
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import type { Client } from 'pg';
import { CashoutService } from '../../lib/payments/cashout.service';
import { inRolledBackTransaction } from '../helpers/db';
import { assertPaymentInvariants } from '../helpers/payment-invariants';
import { balanceOf, ledgerOf } from './finance-helpers';
import { fakePay, service, setFakeMode } from './paiement-helpers';
import { ageCashout, auditsOf, cronOk, rowOf, runCron, sendsTo, ticketRefund, withdrawal, withRpcFailure, type Row, type Withdrawal } from './lp1-aides';

before(() => {
    setFakeMode('cashoutMode', 'success');
    fakePay().balance = 10_000_000;
});
after(async () => {
    setFakeMode('cashoutMode', 'success');
    await assertPaymentInvariants('lp1-versements');
});

/** Ce que l'ancien code écrivait avant la coupure : l'issue seule. */
async function cutAfterOutcome(cashoutId: string, status: 'CONFIRME' | 'ECHOUE'): Promise<void> {
    const now = new Date().toISOString();
    const { error } = await service.from('cashouts').update(status === 'CONFIRME'
        ? { status, send_started_at: now, sent_at: now, confirmed_at: now, samirpay_transaction_id: `lp1-${cashoutId}`, provider_status: 'SUCCESS' }
        : { status, send_started_at: now, provider_status: 'REJECTED', last_error: 'refus (test)' }).eq('id', cashoutId);
    assert.equal(error, null, error?.message);
}

const creditsOf = async (w: Withdrawal): Promise<Row[]> => (await ledgerOf(w.partner.userId, 'ORGANISATEUR')).filter((l) => l.source_key === `RETRAIT-ANN-${w.withdrawalId}`);

async function assertGivenBack(w: Withdrawal, availableBefore: number): Promise<void> {
    assert.equal((await rowOf('cashouts', w.cashoutId)).status, 'ECHOUE');
    assert.equal((await rowOf('withdrawals', w.withdrawalId)).status, 'REJECTED', 'retrait refusé');
    const credits = await creditsOf(w);
    assert.deepEqual(credits.map((c) => Number(c.amount)), [w.gross], 'un seul crédit, du montant demandé');
    assert.equal((await balanceOf(w.partner.userId, 'ORGANISATEUR')).available, availableBefore + w.gross, 'solde rendu');
}

async function assertRefunded(r: Awaited<ReturnType<typeof ticketRefund>>): Promise<void> {
    assert.equal((await rowOf('cashouts', r.cashoutId)).status, 'CONFIRME');
    assert.equal((await rowOf('refunds', r.refundId)).status, 'PROCESSED', 'remboursement clos');
    assert.equal((await rowOf('tickets', r.ticketId)).status, 'REMBOURSE', 'billet remboursé');
    assert.equal(Number((await rowOf('payments', r.paymentId)).refunded_amount), r.amount, 'montant remboursé compté une fois');
}

/** Dans la transaction annulée, les effets de CE versement lèvent une erreur ; ceux des autres passent par la vraie fonction. */
async function breakEffects(c: Client, cashoutId: string): Promise<void> {
    await c.query('ALTER FUNCTION public.cashout_finalize(uuid, text, text) RENAME TO cashout_finalize_vraie');
    await c.query(`CREATE FUNCTION public.cashout_finalize(p_cashout_id uuid, p_outcome text, p_detail text) RETURNS jsonb
        LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = public AS $f$ BEGIN
            IF p_cashout_id = '${cashoutId}' THEN RAISE EXCEPTION 'effets en panne (test)'; END IF;
            RETURN public.cashout_finalize_vraie(p_cashout_id, p_outcome, p_detail);
        END; $f$`);
}

const resumeIn = async (c: Client) => (await c.query<{ r: { resumed: number; failed: number } }>('SELECT public.cashouts_effects_resume(1000) AS r')).rows[0].r;
const cashoutIn = async (c: Client, id: string) => (await c.query('SELECT status, last_error, delay_flagged_at FROM public.cashouts WHERE id = $1', [id])).rows[0];
/** Dans la transaction : retrait rejeté et crédité une seule fois. */
async function assertGivenBackIn(c: Client, w: Withdrawal): Promise<void> {
    assert.equal((await c.query('SELECT status::text AS s FROM public.withdrawals WHERE id = $1', [w.withdrawalId])).rows[0].s, 'REJECTED', 'l’autre versement est repris');
    assert.equal(Number((await c.query('SELECT count(*) AS n FROM public.finance_ledger WHERE source_key = $1', [`RETRAIT-ANN-${w.withdrawalId}`])).rows[0].n), 1);
}

describe('D2 — un versement ne reste jamais à moitié fait', () => {
    test('1. issue et effets ensemble : un effet en erreur annule l’issue', async () => {
        const w = await withdrawal('atomique');
        await inRolledBackTransaction(async (c) => {
            await c.query('UPDATE public.cashouts SET send_started_at = now() WHERE id = $1', [w.cashoutId]);
            await breakEffects(c, w.cashoutId);
            await c.query('SAVEPOINT s');
            await assert.rejects(c.query(`SELECT public.cashout_settle($1, 'ECHOUE', 'refus', (SELECT jsonb_build_object('send_started_at', send_started_at) FROM public.cashouts WHERE id = $1))`, [w.cashoutId]), /effets en panne/);
            await c.query('ROLLBACK TO SAVEPOINT s');
            assert.equal((await c.query('SELECT status FROM public.cashouts WHERE id = $1', [w.cashoutId])).rows[0].status, 'A_ENVOYER', 'issue non écrite');
        });
        // Fin normale du retrait
        assert.equal((await CashoutService.send(w.cashoutId)).status, 'CONFIRME');
        assert.equal((await rowOf('withdrawals', w.withdrawalId)).status, 'PAID');
    });

    test('2 a. coupure après « versé » d’un remboursement : remboursement, billet et paiement terminés, une seule fois, sans envoi', async () => {
        const r = await ticketRefund('coupe-verse');
        await cutAfterOutcome(r.cashoutId, 'CONFIRME');
        assert.equal((await rowOf('refunds', r.refundId)).status, 'PENDING', 'précondition : à moitié fait');
        const body = await cronOk();
        assert.ok(Number(body.cashouts_effects_resumed) >= 1, JSON.stringify(body));
        await assertRefunded(r);
        await cronOk();
        await assertRefunded(r);
        assert.equal(sendsTo(r.buyer.phone9), 0, 'aucun envoi pendant la reprise');
        assert.equal((await auditsOf('CASHOUT_EFFECTS_RESUMED', r.cashoutId)).length, 1, 'une reprise, une ligne du journal');
    });

    test('2 b. coupure après « refusé » d’un retrait : le partenaire est recrédité, une seule fois', async () => {
        const w = await withdrawal('coupe-refus');
        const before0 = (await balanceOf(w.partner.userId, 'ORGANISATEUR')).available;
        await cutAfterOutcome(w.cashoutId, 'ECHOUE');
        assert.deepEqual(await creditsOf(w), [], 'précondition : rien n’est rendu');
        await cronOk();
        await assertGivenBack(w, before0);
        await cronOk();
        const { error } = await service.rpc('cashout_settle', { p_cashout_id: w.cashoutId, p_outcome: 'ECHOUE', p_detail: 'rejeu', p_attempt: { send_started_at: (await rowOf('cashouts', w.cashoutId)).send_started_at } });
        assert.equal(error, null, error?.message);
        await assertGivenBack(w, before0);
    });

    test('3 a. refus direct dont l’écriture échoue : ni INCERTAIN ni second envoi ; repris, partenaire recrédité', async () => {
        const w = await withdrawal('refus-direct');
        const before0 = (await balanceOf(w.partner.userId, 'ORGANISATEUR')).available;
        setFakeMode('cashoutMode', 'rejected');
        try {
            const { value, hits } = await withRpcFailure('cashout_settle', (a) => a.p_cashout_id === w.cashoutId, () => CashoutService.send(w.cashoutId));
            assert.equal(hits, 1, 'précondition : écriture en panne');
            assert.deepEqual(value, { status: 'A_ENVOYER', skipped: 'EFFECTS_PENDING' });
        } finally {
            setFakeMode('cashoutMode', 'success');
        }
        assert.equal((await rowOf('cashouts', w.cashoutId)).provider_status, 'REFUS_A_APPLIQUER');
        await ageCashout(w.cashoutId, 6, 'send_started_at');
        // La reprise elle-même en panne : le passage en INCERTAIN des envois interrompus ne doit pas prendre cette ligne
        await withRpcFailure('cashouts_effects_resume', () => true, runCron);
        assert.equal((await rowOf('cashouts', w.cashoutId)).status, 'A_ENVOYER', 'refus connu, jamais INCERTAIN');
        await cronOk();
        await assertGivenBack(w, before0);
        await cronOk();
        await assertGivenBack(w, before0);
        assert.equal(sendsTo(w.partner.phone9), 1, 'un seul envoi demandé');
    });

    test('3 b. envoi réussi dont l’écriture échoue : identifiant gardé, soldé au passage suivant, aucun second envoi', async () => {
        const r = await ticketRefund('succes-coupe');
        const { value } = await withRpcFailure('cashout_settle', (a) => a.p_cashout_id === r.cashoutId, () => CashoutService.send(r.cashoutId));
        assert.equal(value.status, 'ENVOYE');
        assert.ok((await rowOf('cashouts', r.cashoutId)).samirpay_transaction_id, 'identifiant SamirPay gardé');
        assert.equal((await rowOf('refunds', r.refundId)).status, 'PENDING');
        await cronOk();
        await assertRefunded(r);
        await cronOk();
        await assertRefunded(r);
        assert.equal(sendsTo(r.buyer.phone9), 1, 'un seul envoi');
    });

    test('4 a. gardes : jamais envoyé, issue contraire', async () => {
        const r = await ticketRefund('gardes');
        const settle = async (outcome: string) => (await service.rpc('cashout_settle', {
            p_cashout_id: r.cashoutId, p_outcome: outcome, p_detail: 'test', p_attempt: { send_started_at: (await rowOf('cashouts', r.cashoutId)).send_started_at },
        })).data as Row;
        assert.equal((await settle('CONFIRME')).code, 'NOT_SENT', 'un versement jamais réservé ne se solde pas');
        assert.equal((await CashoutService.send(r.cashoutId)).status, 'CONFIRME');
        assert.equal((await settle('ECHOUE')).code, 'ALREADY_FINAL', 'une issue écrite ne se retourne pas');
        await assertRefunded(r);
    });

    test('4 b. effets qui ne s’appliquent pas : issue gardée, signalé une fois, les autres versements repris', async () => {
        const w = await withdrawal('effets-panne');
        const healthy = await withdrawal('effets-sain');
        await cutAfterOutcome(w.cashoutId, 'ECHOUE'); // coupé en premier : repris en premier
        await cutAfterOutcome(healthy.cashoutId, 'ECHOUE');
        await inRolledBackTransaction(async (c) => {
            await breakEffects(c, w.cashoutId);
            const alerts = async () => Number((await c.query(`SELECT count(DISTINCT idempotency_key) AS n FROM public.notification_outbox WHERE type = 'ADMIN_CASHOUT_TO_RESUME' AND template_data->>'cashout_id' = $1`, [w.cashoutId])).rows[0].n);
            assert.equal((await resumeIn(c)).failed, 1);
            const first = await cashoutIn(c, w.cashoutId);
            // Lot P1-bis (M-2) : l'avis propre à la reprise ne passe plus par le signalement de retard
            assert.deepEqual([first.status, first.delay_flagged_at], ['ECHOUE', null]);
            assert.match(first.last_error, /effets en panne/);
            await assertGivenBackIn(c, healthy);
            const n = await alerts();
            assert.ok(n >= 1, 'administrateurs prévenus');
            await resumeIn(c);
            assert.equal(await alerts(), n, 'une seule fois');
        });
        const before0 = (await balanceOf(w.partner.userId, 'ORGANISATEUR')).available;
        await cronOk();
        await assertGivenBack(w, before0);
    });

    test('4 c. effets ET signalement en panne sur un versement : les autres sont repris quand même', async () => {
        const w = await withdrawal('signal-panne');
        const healthy = await withdrawal('signal-sain');
        await cutAfterOutcome(w.cashoutId, 'ECHOUE');
        await cutAfterOutcome(healthy.cashoutId, 'ECHOUE');
        await inRolledBackTransaction(async (c) => {
            await breakEffects(c, w.cashoutId);
            await c.query(`CREATE FUNCTION public.lp1_avis_en_panne() RETURNS trigger LANGUAGE plpgsql AS $f$ BEGIN RAISE EXCEPTION 'avis en panne (test)'; END; $f$`);
            // Lot P1-bis (M-2) : l'avis est mis en file directement, sans passer par delay_flagged_at : la panne est posée sur la file
            await c.query(`CREATE TRIGGER lp1_avis_en_panne BEFORE INSERT ON public.notification_outbox FOR EACH ROW WHEN (NEW.template_data->>'cashout_id' = '${w.cashoutId}') EXECUTE FUNCTION public.lp1_avis_en_panne()`);
            const out = await resumeIn(c);
            assert.equal(out.failed, 1, JSON.stringify(out));
            assert.ok(out.resumed >= 1, JSON.stringify(out));
            const sick = await cashoutIn(c, w.cashoutId);
            assert.deepEqual([sick.status, sick.last_error], ['ECHOUE', 'refus (test)'], 'précondition : le signalement a bien échoué, rien n’en reste');
            await assertGivenBackIn(c, healthy);
        });
        const before0 = (await balanceOf(w.partner.userId, 'ORGANISATEUR')).available;
        await cronOk();
        await assertGivenBack(w, before0);
    });
});

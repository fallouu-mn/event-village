/**
 * Contre-vérification du lot 13a-1 (abonnements) — attaques. Chaque test tente de faire payer deux fois, d'activer sans
 * payer, de lire chez une autre, ou de contourner une règle ; il passe si l'attaque échoue.
 *  A1. course : deux paiements réussis confirmés en même temps (une période, un crédit, un remboursement entier) ; webhook
 *      reçu deux fois en même temps ; échec annoncé après le succès (sans effet) ;
 *  A2. prix changé pendant un paiement en cours : la période garde le prix de la demande ;
 *  A3. prorata aux limites (dernier jour, 1 jour, 2 jours, jour même, période échue, moins de 100 F), toujours entier et
 *      jamais au-dessus du prorata exact ; offre inférieure à l'échéance seulement ;
 *  A4. fin exacte de la couverture (essai, période payée) : bloquée à l'instant même, couverte une microseconde avant ;
 *  A5. activation sans paiement : fonctions et tables appelées directement par une partenaire et par un visiteur ;
 *      compte client, fiche en attente ;
 *  A6. accès croisés : reçu et « Mon abonnement » d'une autre partenaire ;
 *  D1. essai : les essais accordés AVANT le lot comptent (même compte sur une autre fiche, même numéro écrit autrement,
 *      rattrapage de la migration 2 compris) — défaut corrigé par 20270126000001_l13a1cv_essais.sql ;
 *  D2. reçu d'abonnement : nom de l'offre payée, même après un changement de nom — défaut corrigé par
 *      20270126000002_l13a1cv_recu.sql ;
 *  R.  migrations de la contre-vérification rejouables.
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { LEGAL_OK } from '../helpers/legal';
// Ajustements du cahier (05/12, modification signalée au rapport) : le blocage du lot 13a-1 n'agit que si l'abonnement
// est obligatoire (réglage coupé par défaut) ; la suite l'active pendant son passage puis remet la valeur de départ
import { withSubscriptionRequired } from '../helpers/abonnement-obligatoire';
import { inRolledBackTransaction } from '../helpers/db';
import { POST as createPaymentRoute } from '../../app/api/payments/create/route';
import { jsonRequest, newPartner, type TestPartner } from './finance-helpers';
import { deliverWebhook, fakePay, newBuyer, paymentById, providerSays, service, setFakeMode, type Buyer, type PaymentRow } from './paiement-helpers';
import { callRoute, show } from './f3d-helpers';

type Row = Record<string, unknown>;
const DAY = 86_400_000;
const MIGRATIONS = path.resolve(process.cwd(), 'supabase/migrations');

const plans: Record<'A' | 'B' | 'C', { id: string; code: string; name: string }> = {} as never;

async function insertPlan(label: string, price: number, quarterly: number | null): Promise<{ id: string; code: string; name: string }> {
    const code = `TEST-CV13A1-${label}-${randomUUID()}`;
    const name = `Offre CV ${label}`;
    const { data, error } = await service.from('subscription_plans').insert({
        code, name, description: 'Offre de test de la contre-vérification 13a-1.', price, price_quarterly: quarterly, billing_period: 'MONTHLY',
        features: {}, benefits: ['Avantage de test'], max_active_events: null, max_active_products: null, is_active: true,
    }).select('id, code').single();
    assert.equal(error, null, `offre ${label} : ${error?.message}`);
    return { id: String(data!.id), code, name };
}

let restoreRequired: (() => Promise<void>) | null = null;

before(async () => {
    restoreRequired = await withSubscriptionRequired();
    setFakeMode('cashoutMode', 'success');
    fakePay().balance = 10_000_000;
    plans.A = await insertPlan('A', 3000, 9000);
    plans.B = await insertPlan('B', 5500, 16500);
    plans.C = await insertPlan('C', 3050, null);
});

after(async () => {
    if (restoreRequired) await restoreRequired();
    const { error } = await service.from('subscription_plans').update({ is_active: false }).like('code', 'TEST-CV13A1-%');
    assert.equal(error, null, `offres de test masquées : ${error?.message}`);
});

// ── Outils ─────────────────────────────────────────────────────────────────

interface Reply { status: number; body: Row }

async function pay(who: Buyer, planId: string, opts: { mode?: 'SUITE' | 'CHANGEMENT'; expected?: number } = {}): Promise<Reply> {
    const res = await createPaymentRoute(jsonRequest('/api/payments/create', 'POST', who.accessToken, {
        targetType: 'SUBSCRIPTION', targetId: planId, operator: 'WAVE', payerPhone: who.phone9, legal: LEGAL_OK,
        ...(opts.mode ? { mode: opts.mode } : {}), ...(opts.expected !== undefined ? { expectedAmount: opts.expected } : {}),
    }, { 'idempotency-key': `cv13a1-${randomUUID()}` }));
    return { status: res.status, body: (await res.json()) as Row };
}

async function startPayment(p: TestPartner, planId: string, opts: Parameters<typeof pay>[2] = {}): Promise<PaymentRow> {
    const r = await pay(p, planId, opts);
    assert.equal(r.status, 201, `paiement : HTTP ${r.status} ${JSON.stringify(r.body)}`);
    return paymentById(String(r.body.payment_id));
}

async function payAndConfirm(p: TestPartner, planId: string): Promise<PaymentRow> {
    const pending = await startPayment(p, planId);
    providerSays(pending, 'SUCCESS');
    const hook = await deliverWebhook(pending);
    assert.equal(hook.status, 200, 'webhook accepté');
    const done = await paymentById(pending.id);
    assert.equal(done.status, 'SUCCESS', `paiement confirmé (${done.status})`);
    return done;
}

async function periodsOf(partnerId: string): Promise<Row[]> {
    const { data, error } = await service.from('partner_subscriptions').select('*').eq('partner_id', partnerId).order('created_at');
    assert.equal(error, null, `périodes : ${error?.message}`);
    return (data ?? []) as Row[];
}

async function subscriptionLedger(ownerId: string): Promise<Row[]> {
    const { data, error } = await service.from('finance_ledger').select('payment_id, amount, account_kind, entry_type').eq('owner_id', ownerId).eq('account_kind', 'ABONNEMENT');
    assert.equal(error, null, `grand livre : ${error?.message}`);
    return (data ?? []) as Row[];
}

async function refundsOf(paymentIds: string[]): Promise<Row[]> {
    const { data, error } = await service.from('refunds').select('payment_id, amount').in('payment_id', paymentIds);
    assert.equal(error, null, `remboursements : ${error?.message}`);
    return (data ?? []) as Row[];
}

async function confirm(paymentId: string): Promise<string> {
    const { data, error } = await service.rpc('subscription_payment_confirm', { p_payment_id: paymentId, p_source: 'WEBHOOK' });
    assert.equal(error, null, `confirmation ${paymentId} : ${error?.message}`);
    return String((data as Row).result);
}

function userClient(token: string | null): SupabaseClient {
    return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
        auth: { persistSession: false, autoRefreshToken: false },
        ...(token ? { global: { headers: { Authorization: `Bearer ${token}` } } } : {}),
    });
}

function phoneHash(phone: string): string {
    return createHash('sha256').update(phone.replace(/\D/g, '').slice(-9)).digest('hex');
}

// ── A1. Double paiement ────────────────────────────────────────────────────

describe('A1. double paiement : une période, un crédit, un remboursement entier', () => {
    test('deux paiements réussis confirmés en même temps : une période, une écriture, l’autre remboursé une fois en entier', async () => {
        const p = await newPartner('cv13a1-course');
        const first = await startPayment(p, plans.A.id);
        const { error: expErr } = await service.rpc('payment_release', { p_payment_id: first.id, p_status: 'EXPIRED', p_reason: 'TEST_CV13A1' });
        assert.equal(expErr, null);
        const second = await startPayment(p, plans.A.id);
        const results = (await Promise.all([confirm(first.id), confirm(second.id)])).sort();
        assert.deepEqual(results, ['CONFIRMED', 'REFUND_REQUIRED'], 'un seul paiement retenu');
        assert.equal((await periodsOf(p.partnerId)).length, 1, 'une seule période');
        const ledger = await subscriptionLedger(p.userId);
        assert.deepEqual(ledger.map((l) => Number(l.amount)), [3000], 'un seul crédit au compte « abonnements »');
        // Rejeu des deux confirmations, encore en même temps : rien de plus
        const again = (await Promise.all([confirm(first.id), confirm(second.id)])).sort();
        assert.deepEqual(again, ['ALREADY_CONFIRMED', 'REFUND_IN_PROGRESS']);
        const refunds = await refundsOf([first.id, second.id]);
        assert.deepEqual(refunds.map((r) => Number(r.amount)), [3000], 'remboursé exactement une fois, en entier');
        const refunded = String(refunds[0].payment_id);
        assert.deepEqual(ledger.map((l) => l.payment_id), [refunded === first.id ? second.id : first.id], 'le crédit porte le paiement retenu');
        const { data: cashouts } = await service.from('cashouts').select('id').in('payment_id', [first.id, second.id]);
        assert.equal((cashouts ?? []).length, 1, 'un seul envoi de remboursement');
    });

    test('webhook reçu deux fois en même temps, puis échec annoncé après le succès : une période, un crédit, succès gardé', async () => {
        const p = await newPartner('cv13a1-webhooks');
        const pending = await startPayment(p, plans.A.id);
        providerSays(pending, 'SUCCESS');
        const hooks = await Promise.all([deliverWebhook(pending), deliverWebhook(pending)]);
        assert.deepEqual(hooks.map((h) => h.status), [200, 200]);
        assert.equal((await periodsOf(p.partnerId)).length, 1, 'une seule période');
        assert.equal((await subscriptionLedger(p.userId)).length, 1, 'un seul crédit');
        providerSays(pending, 'FAILED');
        await deliverWebhook(pending);
        const late = await paymentById(pending.id);
        assert.equal(late.status, 'SUCCESS', 'un échec tardif ne défait pas un succès');
        assert.equal((await periodsOf(p.partnerId)).length, 1, 'période gardée');
        assert.equal((await subscriptionLedger(p.userId)).length, 1, 'crédit gardé, aucun second');
    });
});

// ── A2. Prix figé pendant un paiement ──────────────────────────────────────

describe('A2. prix changé pendant le paiement', () => {
    test('le super-administrateur change le prix entre la demande et le succès : la période garde le prix de la demande', async () => {
        const plan = await insertPlan('COURSE', 4000, null);
        const p = await newPartner('cv13a1-prix');
        const pending = await startPayment(p, plan.id, { expected: 4000 });
        const { error } = await service.from('subscription_plans').update({ price: 6000 }).eq('id', plan.id);
        assert.equal(error, null);
        providerSays(pending, 'SUCCESS');
        await deliverWebhook(pending);
        const [period] = await periodsOf(p.partnerId);
        assert.deepEqual([Number(period.list_price), Number(period.amount_paid)], [4000, 4000], 'prix de la demande');
        assert.deepEqual((await subscriptionLedger(p.userId)).map((l) => Number(l.amount)), [4000]);
        const stale = await pay(p, plan.id, { expected: 4000 });
        assert.deepEqual([stale.status, stale.body.code, stale.body.amount], [409, 'SUBSCRIPTION_PRICE_CHANGED', 6000], 'écran resté à l’ancien prix : aucun paiement');
    });
});

// ── A3. Prorata aux limites ────────────────────────────────────────────────

describe('A3. prorata aux limites', () => {
    test('dernier jour, 1 jour, 2 jours, jour même, échu, moins de 100 F : jamais nul ni négatif, toujours au franc inférieur', async () => {
        const p = await newPartner('cv13a1-prorata');
        await payAndConfirm(p, plans.A.id);
        const [period] = await periodsOf(p.partnerId);
        await inRolledBackTransaction(async (c) => {
            const quoteAt = async (starts: string, ends: string, planId: string): Promise<Row> => {
                await c.query(`UPDATE public.partner_subscriptions SET starts_at = now() - $1::interval, ends_at = now() + $2::interval WHERE id = $3`, [starts, ends, period.id]);
                const { rows } = await c.query<{ q: Row }>(`SELECT private.subscription_quote_for($1, $2, NULL, 'CHANGEMENT', now()) AS q`, [p.partnerId, planId]);
                return rows[0].q;
            };
            const lastDay = await quoteAt('29 days 1 hour', '23 hours', plans.B.id);
            assert.equal(lastDay.code, 'TOO_LATE_TO_CHANGE', `dernier jour : ${JSON.stringify(lastDay)}`);
            const oneDay = await quoteAt('29 days', '1 day 1 hour', plans.B.id);
            assert.equal(oneDay.code, 'TOO_LATE_TO_CHANGE', `1 jour : 2 500 × 1 ÷ 30 = 83 F < 100 F : ${JSON.stringify(oneDay)}`);
            const twoDays = await quoteAt('28 days', '2 days 1 hour', plans.B.id);
            assert.deepEqual([twoDays.ok, Number(twoDays.amount), twoDays.remaining_days], [true, 166, 2], `2 jours : 166,67 → 166 F : ${JSON.stringify(twoDays)}`);
            const sameDay = await quoteAt('0 seconds', '30 days', plans.B.id);
            assert.deepEqual([sameDay.ok, Number(sameDay.amount), sameDay.remaining_days], [true, 2500, 30], `jour même : ${JSON.stringify(sameDay)}`);
            const small = await quoteAt('1 day', '29 days', plans.C.id);
            assert.equal(small.code, 'TOO_LATE_TO_CHANGE', `50 × 29 ÷ 30 = 48 F : refusé, jamais facturé moins de 100 F : ${JSON.stringify(small)}`);
            for (const left of [3, 7, 11, 17, 23, 29]) {
                const q = await quoteAt(`${30 - left - 1} days 23 hours`, `${left} days 1 hour`, plans.B.id);
                const exact = (2500 * left) / 30;
                assert.ok(q.ok === true && Number.isInteger(Number(q.amount)) && Number(q.amount) <= exact && Number(q.amount) > exact - 1,
                    `${left} jours : ${JSON.stringify(q)} (exact ${exact})`);
            }
            await c.query(`UPDATE public.partner_subscriptions SET starts_at = now() - interval '31 days', ends_at = now() - interval '1 second' WHERE id = $1`, [period.id]);
            const { rows: expired } = await c.query<{ q: Row }>(`SELECT private.subscription_quote_for($1, $2, NULL, 'CHANGEMENT', now()) AS q`, [p.partnerId, plans.B.id]);
            assert.equal(expired[0].q.code, 'NO_PAID_OFFER', 'période échue : aucun changement immédiat');
        });
        const down = await pay(p, plans.A.id, { mode: 'CHANGEMENT' });
        assert.deepEqual([down.status, down.body.code], [400, 'NOT_AN_UPGRADE'], `même offre en immédiat : ${JSON.stringify(down.body)}`);
        const { data: later, error } = await service.rpc('subscription_quote', { p: { partner_id: p.partnerId, plan_id: plans.C.id, mode: 'SUITE', period: 'MONTHLY' } });
        assert.equal(error, null);
        assert.equal(Date.parse(String((later as Row).starts_at)), Date.parse(String(period.ends_at)), 'une autre offre pour la suite commence à l’échéance');
        const { data: refunds } = await service.from('refunds').select('id').in('payment_id', [String(period.payment_id)]);
        assert.deepEqual(refunds ?? [], [], 'aucun remboursement');
    });
});

// ── A4. Fin exacte de la couverture ────────────────────────────────────────

describe('A4. fin exacte de la couverture', () => {
    test('essai et période payée : bloqué à l’instant de la fin, couvert une microseconde avant', async () => {
        const p = await newPartner('cv13a1-minuit');
        await payAndConfirm(p, plans.A.id);
        const [period] = await periodsOf(p.partnerId);
        await inRolledBackTransaction(async (c) => {
            const blocked = async (): Promise<boolean> => (await c.query<{ b: boolean }>('SELECT private.subscription_blocked($1) AS b', [p.partnerId])).rows[0].b;
            await c.query(`UPDATE public.partner_subscriptions SET starts_at = now() - interval '40 days', ends_at = now() - interval '20 days' WHERE id = $1`, [period.id]);
            await c.query(`UPDATE public.partners SET trial_started_at = now() - interval '60 days', trial_ends_at = now() WHERE id = $1`, [p.partnerId]);
            assert.equal(await blocked(), true, 'essai fini à cet instant : bloqué');
            await c.query(`UPDATE public.partners SET trial_ends_at = now() + interval '1 microsecond' WHERE id = $1`, [p.partnerId]);
            assert.equal(await blocked(), false, 'essai couvrant encore une microseconde');
            await c.query(`UPDATE public.partners SET trial_ends_at = now() - interval '30 days' WHERE id = $1`, [p.partnerId]);
            await c.query(`UPDATE public.partner_subscriptions SET starts_at = now() - interval '30 days', ends_at = now() WHERE id = $1`, [period.id]);
            assert.equal(await blocked(), true, 'période payée finie à cet instant : bloqué');
            await c.query(`UPDATE public.partner_subscriptions SET ends_at = now() + interval '1 microsecond' WHERE id = $1`, [period.id]);
            assert.equal(await blocked(), false, 'période payée couvrant encore une microseconde');
        });
    });
});

// ── A5. Activation sans paiement ───────────────────────────────────────────

describe('A5. aucune période, aucun essai, aucun prix sans passer par les fonctions prévues', () => {
    test('partenaire connectée et visiteur : fonctions refusées, tables intactes', async () => {
        const a = await newPartner('cv13a1-droits');
        const pending = await startPayment(a, plans.A.id);
        const { data: grantsBefore } = await service.from('subscription_trial_grants').insert({ partner_id: a.partnerId, user_id: a.userId, phone_hash: phoneHash(a.phoneE164), days: 60 }).select('id');
        for (const client of [userClient(a.accessToken), userClient(null)]) {
            const calls: Array<[string, Row]> = [
                ['subscription_payment_confirm', { p_payment_id: pending.id, p_source: 'WEBHOOK' }],
                ['activate_partner_trial', { p_partner_id: a.partnerId }],
                ['admin_subscription_grant', { p: { actor_id: a.userId, partner_id: a.partnerId, plan_id: plans.B.id, days: 365, reason: 'tentative' } }],
                ['admin_subscription_trial_set', { p: { actor_id: a.userId, partner_id: a.partnerId, days: 365, reason: 'tentative' } }],
                ['admin_subscription_plan_save', { p: { actor_id: a.userId, plan_id: plans.A.id, price_monthly: 100, reason: 'tentative' } }],
                ['subscription_partner_view', { p_user: a.userId }],
                ['subscription_state', { p_partner: a.partnerId }],
            ];
            for (const [fn, args] of calls) {
                const r = await client.rpc(fn, args);
                assert.ok(r.error, `${fn} refusée (${JSON.stringify(r.data)})`);
            }
            await client.from('partners').update({ trial_ends_at: new Date(Date.now() + 365 * DAY).toISOString(), trial_days: 365, is_founder: true, subscription_plan_id: plans.B.id }).eq('id', a.partnerId);
            await client.from('subscription_plans').update({ price: 1, price_quarterly: 1 }).eq('id', plans.A.id);
            await client.from('subscription_trial_grants').delete().eq('user_id', a.userId);
            await client.from('payments').update({ status: 'SUCCESS' }).eq('id', pending.id);
            const ledger = await client.from('finance_ledger').insert({ owner_id: a.userId, account_kind: 'ABONNEMENT', partner_id: a.partnerId, entry_type: 'ABONNEMENT', amount: 1, available_at: new Date().toISOString(), source_key: `cv13a1-${randomUUID()}` });
            assert.ok(ledger.error, 'aucune écriture REST au grand livre');
            const sub = await client.from('partner_subscriptions').insert({
                partner_id: a.partnerId, plan_code: 'X', plan_name: 'X', period: 'OFFERT', period_days: 365, kind: 'OFFERT', list_price: 0, amount_paid: 0,
                starts_at: new Date().toISOString(), ends_at: new Date(Date.now() + 365 * DAY).toISOString(), reason: 'tentative',
            });
            assert.ok(sub.error, 'aucune période écrite en REST');
        }
        const { data: partner } = await service.from('partners').select('trial_ends_at, trial_days, is_founder, subscription_plan_id').eq('id', a.partnerId).single();
        assert.deepEqual(partner, { trial_ends_at: null, trial_days: null, is_founder: false, subscription_plan_id: null }, 'fiche intacte');
        const { data: plan } = await service.from('subscription_plans').select('price, price_quarterly').eq('id', plans.A.id).single();
        assert.deepEqual([Number(plan!.price), Number(plan!.price_quarterly)], [3000, 9000], 'offre intacte');
        const { data: grantsAfter } = await service.from('subscription_trial_grants').select('id').eq('user_id', a.userId);
        assert.deepEqual((grantsAfter ?? []).map((g) => g.id), (grantsBefore ?? []).map((g) => g.id), 'historique des essais intact');
        assert.equal((await paymentById(pending.id)).status, 'PENDING', 'paiement intact');
        assert.deepEqual(await periodsOf(a.partnerId), [], 'aucune période');
        assert.deepEqual(await subscriptionLedger(a.userId), [], 'aucune écriture');
        const { error: relErr } = await service.rpc('payment_release', { p_payment_id: pending.id, p_status: 'CANCELLED', p_reason: 'TEST_CV13A1' });
        assert.equal(relErr, null);
    });

    test('compte client et fiche en attente : 403, rien de créé', async () => {
        const buyer = await newBuyer('cv13a1-client');
        const asClient = await pay(buyer, plans.A.id);
        assert.deepEqual([asClient.status, asClient.body.code], [403, 'PARTNER_NOT_VALIDATED'], show(asClient));
        const waiting = await newPartner('cv13a1-attente');
        const { error } = await service.from('partners').update({ status: 'EN_ATTENTE' }).eq('id', waiting.partnerId);
        assert.equal(error, null);
        const asWaiting = await pay(waiting, plans.A.id);
        assert.deepEqual([asWaiting.status, asWaiting.body.code], [403, 'PARTNER_NOT_VALIDATED'], show(asWaiting));
        const { data } = await service.from('payments').select('id').in('client_id', [buyer.userId, waiting.userId]).eq('payment_target', 'SUBSCRIPTION');
        assert.deepEqual(data ?? [], [], 'aucun paiement créé');
    });
});

// ── A6. Accès croisés ──────────────────────────────────────────────────────

describe('A6. accès croisés', () => {
    test('B ne lit ni le reçu, ni les périodes, ni les paiements de A', async () => {
        const a = await newPartner('cv13a1-croise-a');
        const b = await newPartner('cv13a1-croise-b');
        const paid = await payAndConfirm(a, plans.A.id);
        const { data: receipt } = await service.rpc('payment_receipt', { p_payment: paid.id, p_user: b.userId });
        assert.equal((receipt as Row).code, 'NOT_FOUND', 'reçu de A refusé à B (la page /recu/[id] lit cette fonction avec le compte connecté)');
        const view = await callRoute('../../app/api/partner/subscription/route', 'GET', '/api/partner/subscription', b.accessToken);
        assert.equal(view.status, 200, show(view));
        const text = JSON.stringify(view.body);
        assert.ok(!text.includes(paid.id) && !text.includes(a.partnerId), 'aucune donnée de A dans « Mon abonnement » de B');
        const rest = await userClient(b.accessToken).from('payments').select('id').eq('id', paid.id);
        assert.deepEqual(rest.data ?? [], [], 'paiement de A invisible pour B');
    });
});

// ── D1. Essais accordés avant le lot ───────────────────────────────────────

describe('D1. un essai par compte et par numéro, essais d’avant le lot compris', () => {
    test('rattrapage de la migration 2 et validation suivante : aucun second essai pour le même compte ou le même numéro écrit autrement', async () => {
        const a = await newPartner('cv13a1-essai-ancien');
        const b = await newPartner('cv13a1-essai-fiche2');
        const c = await newPartner('cv13a1-essai-variante');
        const d = await newPartner('cv13a1-essai-apres');
        const replay = fs.readdirSync(MIGRATIONS)
            .filter((f) => f.endsWith('_l13a1_abonnements.sql') || /^\d{14}_l13a1cv_[a-z0-9_]+\.sql$/.test(f)).sort()
            .map((f) => fs.readFileSync(path.join(MIGRATIONS, f), 'utf8'));
        const p9 = a.phone9;
        await inRolledBackTransaction(async (cl) => {
            // Avant le lot : A a eu son essai (lot 6), rien dans l'historique ; B est une seconde fiche du même compte,
            // validée sans essai ; C est un autre compte dont le numéro est celui de A écrit autrement ; D attend sa validation.
            await cl.query(`UPDATE public.partners SET trial_started_at = now() - interval '20 days', trial_ends_at = now() + interval '40 days' WHERE id = $1`, [a.partnerId]);
            await cl.query(`DELETE FROM public.subscription_trial_grants WHERE partner_id = ANY ($1::uuid[])`, [[a.partnerId, b.partnerId, c.partnerId, d.partnerId]]);
            await cl.query(`UPDATE public.partners SET user_id = $1 WHERE id = $2`, [a.userId, b.partnerId]);
            await cl.query(`UPDATE public.users SET phone = $1 WHERE id = $2`, [`00221 ${p9.slice(0, 2)} ${p9.slice(2, 5)} ${p9.slice(5, 7)} ${p9.slice(7)}`, c.userId]);
            await cl.query(`UPDATE public.partners SET status = 'EN_ATTENTE' WHERE id = $1`, [d.partnerId]);
            for (const sql of replay) await cl.query(sql);

            const { rows: grantA } = await cl.query<{ user_id: string; phone_hash: string; refused: boolean }>(
                `SELECT user_id, phone_hash, refused FROM public.subscription_trial_grants WHERE partner_id = $1`, [a.partnerId]);
            assert.deepEqual(grantA, [{ user_id: a.userId, phone_hash: phoneHash(a.phoneE164), refused: false }], 'essai d’avant le lot inscrit à l’historique');
            for (const [label, who] of [['seconde fiche du même compte', b], ['même numéro écrit autrement', c]] as const) {
                const { rows } = await cl.query<{ has_trial: boolean; refused: boolean | null }>(
                    `SELECT pa.trial_ends_at > pa.trial_started_at AS has_trial,
                            (SELECT bool_and(g.refused) FROM public.subscription_trial_grants g WHERE g.partner_id = pa.id) AS refused
                       FROM public.partners pa WHERE pa.id = $1`, [who.partnerId]);
                assert.deepEqual(rows[0], { has_trial: false, refused: true }, `${label} : aucun essai par le rattrapage`);
                const { rows: pendingNotice } = await cl.query(
                    `SELECT 1 FROM public.notification_outbox WHERE idempotency_key LIKE $1 AND status = 'PENDING'`, [`TRIAL_STARTED:${who.partnerId}%`]);
                assert.deepEqual(pendingNotice, [], `${label} : aucun avis « essai commencé » en attente d’envoi`);
            }
            // Après la migration : un autre compte au numéro de A (écrit « 221-… ») validé normalement
            await cl.query(`UPDATE public.users SET phone = $1 WHERE id = $2`, [`221-${p9}`, d.userId]);
            await cl.query(`UPDATE public.partners SET status = 'VALIDE' WHERE id = $1`, [d.partnerId]);
            const { rows: rowD } = await cl.query<{ days: number }>(`SELECT days FROM public.subscription_trial_grants WHERE partner_id = $1`, [d.partnerId]);
            assert.deepEqual(rowD, [{ days: 0 }], 'validation après la migration : aucun essai pour ce numéro');
        });
    });
});

// ── D2. Reçu : nom de l'offre payée ────────────────────────────────────────

describe('D2. reçu d’abonnement figé', () => {
    test('le super-administrateur renomme l’offre : le reçu garde le nom de l’offre payée', async () => {
        const plan = await insertPlan('RECU', 2600, null);
        const p = await newPartner('cv13a1-recu');
        const paid = await payAndConfirm(p, plan.id);
        const { error } = await service.from('subscription_plans').update({ name: 'Offre renommée' }).eq('id', plan.id);
        assert.equal(error, null);
        const { data, error: rErr } = await service.rpc('payment_receipt', { p_payment: paid.id, p_user: p.userId });
        assert.equal(rErr, null);
        const lines = (data as Row).lines as Row[];
        assert.deepEqual([lines[0].label, Number(lines[0].amount)], [`Abonnement ${plan.name}`, 2600], `ligne du reçu : ${JSON.stringify(lines)}`);
    });
});

// ── R. Migrations de la contre-vérification ────────────────────────────────

describe('R. migrations de la contre-vérification', () => {
    test('préfixe l13a1cv, après celles du lot, sans BEGIN ni COMMIT, rejouables deux fois', async () => {
        const files = fs.readdirSync(MIGRATIONS).filter((f) => f.includes('_l13a1cv_')).sort();
        assert.ok(files.length > 0 && files.every((f) => /^20270126\d{6}_l13a1cv_[a-z0-9_]+\.sql$/.test(f)), files.join(', '));
        const sqls = files.map((f) => fs.readFileSync(path.join(MIGRATIONS, f), 'utf8'));
        for (const [i, sql] of sqls.entries()) assert.doesNotMatch(sql, /^\s*(BEGIN|COMMIT)\s*;\s*$/im, files[i]);
        await inRolledBackTransaction(async (c) => {
            for (const sql of sqls) await c.query(sql);
            for (const sql of sqls) await c.query(sql);
        });
    });
});

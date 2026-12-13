/**
 * Lot 13a-1 — abonnements des professionnels (migrations 20270125000001 à 004). Parcours réels : route de paiement,
 * faux SamirPay, webhook, fonctions de la base, routes du super-administrateur.
 *  A. idempotence : même clé d'écran → même paiement ; second paiement pendant le premier → 409 PAYMENT_PENDING ;
 *  B. confirmation : une seule période, une seule écriture ABONNEMENT au grand livre, même après deux webhooks ;
 *  C. aucun abonnement sans succès confirmé chez SamirPay (en attente, échec) ;
 *  D. paiement en double (succès tardif d'un paiement expiré, la période étant déjà payée) : remboursé, aucune période ;
 *  E. prorata d'un passage à une offre supérieure : montant exact, arrondi au franc inférieur ; montant affiché
 *     différent → aucun paiement ; offre inférieure refusée en immédiat ;
 *  F. prix figé : un changement de prix par le super-administrateur ne touche pas la période payée ;
 *  G. essai : une fois par compte et par numéro (ancien compte du même numéro, même compte) ;
 *  H. rappels J-7, J-3, fin : une fois chacun ;
 *  I. blocage côté base à l'expiration (publication, produit), ventes en cours honorées, période offerte = déblocage ;
 *  J. limites de l'offre (événements en ligne) ;
 *  K. RLS : une partenaire ne lit que ses périodes ; aucune écriture REST ; fonctions refusées aux comptes connectés ;
 *  L. super-administrateur : offre modifiée avec historique, ADMIN refusé, période offerte, durée d'essai d'une fiche.
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash, randomUUID } from 'node:crypto';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { LEGAL_OK } from '../helpers/legal';
// Ajustements du cahier (05/12, modification signalée au rapport) : le blocage du lot 13a-1 n'agit que si l'abonnement
// est obligatoire (réglage coupé par défaut) ; la suite l'active pendant son passage puis remet la valeur de départ
import { withSubscriptionRequired } from '../helpers/abonnement-obligatoire';
import { POST as createPaymentRoute } from '../../app/api/payments/create/route';
import { buyConfirmed, createPartnerEvent, jsonRequest, newPartner, type TestPartner } from './finance-helpers';
import { deliverWebhook, newBuyer, paymentById, providerSays, service, setFakeMode, fakePay, type PaymentRow } from './paiement-helpers';
import { advanceEventTo, createDraftEvent } from './cycle-helpers';
import { newAdmin, outboxRows } from './notif-helpers';
import { callRoute, confirmIdentity, show } from './f3d-helpers';

type Row = Record<string, unknown>;
const DAY = 86_400_000;
const ENDED_TEXT = 'Votre offre Event Village est arrivée à son terme : renouvelez-la depuis « Mon abonnement » pour publier de nouveaux événements et produits. Vos ventes en cours continuent.'; // lot UX-A (point 15) : plus de « nouvelles offres »

const plans: Record<'P1' | 'P2' | 'LIMIT', { id: string; code: string }> = {} as never;

async function insertPlan(label: string, price: number, quarterly: number | null, limits: { events?: number | null } = {}): Promise<{ id: string; code: string }> {
    const code = `TEST-13A1-${label}-${randomUUID()}`;
    const { data, error } = await service.from('subscription_plans').insert({
        code, name: `Offre ${label}`, description: 'Offre de test du lot 13a-1.', price, price_quarterly: quarterly, billing_period: 'MONTHLY',
        features: {}, benefits: ['Avantage de test'], max_active_events: limits.events ?? null, max_active_products: null, is_active: true,
    }).select('id, code').single();
    assert.equal(error, null, `offre ${label} : ${error?.message}`);
    return { id: String(data!.id), code };
}

let restoreRequired: (() => Promise<void>) | null = null;

before(async () => {
    restoreRequired = await withSubscriptionRequired();
    setFakeMode('cashoutMode', 'success');
    fakePay().balance = 10_000_000;
    plans.P1 = await insertPlan('P1', 3000, 9000);
    plans.P2 = await insertPlan('P2', 5500, 16500);
    plans.LIMIT = await insertPlan('LIMITE', 2000, null, { events: 1 });
});

after(async () => {
    if (restoreRequired) await restoreRequired();
    // Offres de test masquées (jamais supprimées : des périodes et des paiements les citent)
    const { error } = await service.from('subscription_plans').update({ is_active: false }).like('code', 'TEST-13A1-%');
    assert.equal(error, null, `offres de test masquées : ${error?.message}`);
});

// ── Outils ─────────────────────────────────────────────────────────────────

interface Reply { status: number; body: Row }

async function pay(partner: TestPartner, planId: string, opts: { key?: string; period?: 'MONTHLY' | 'QUARTERLY'; mode?: 'SUITE' | 'CHANGEMENT'; expected?: number } = {}): Promise<Reply> {
    const res = await createPaymentRoute(jsonRequest('/api/payments/create', 'POST', partner.accessToken, {
        targetType: 'SUBSCRIPTION', targetId: planId, operator: 'WAVE', payerPhone: partner.phone9, legal: LEGAL_OK,
        ...(opts.period ? { period: opts.period } : {}), ...(opts.mode ? { mode: opts.mode } : {}),
        ...(opts.expected !== undefined ? { expectedAmount: opts.expected } : {}),
    }, opts.key ? { 'idempotency-key': opts.key } : {}));
    return { status: res.status, body: (await res.json()) as Row };
}

async function payAndConfirm(partner: TestPartner, planId: string, opts: Parameters<typeof pay>[2] = {}): Promise<PaymentRow> {
    const r = await pay(partner, planId, opts);
    assert.equal(r.status, 201, `paiement : HTTP ${r.status} ${JSON.stringify(r.body)}`);
    const pending = await paymentById(String(r.body.payment_id));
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

async function ledgerOf(paymentId: string): Promise<Row[]> {
    const { data, error } = await service.from('finance_ledger').select('*').eq('payment_id', paymentId);
    assert.equal(error, null, `grand livre : ${error?.message}`);
    return (data ?? []) as Row[];
}

async function quote(partnerId: string, planId: string, mode: 'SUITE' | 'CHANGEMENT', period: 'MONTHLY' | 'QUARTERLY' = 'MONTHLY'): Promise<Row> {
    const { data, error } = await service.rpc('subscription_quote', { p: { partner_id: partnerId, plan_id: planId, mode, period } });
    assert.equal(error, null, `devis : ${error?.message}`);
    return data as Row;
}

async function setPartner(partnerId: string, values: Row): Promise<void> {
    const { error } = await service.from('partners').update(values).eq('id', partnerId);
    assert.equal(error, null, `fiche ${partnerId} : ${error?.message}`);
}

function userClient(token: string): SupabaseClient {
    return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
        auth: { persistSession: false, autoRefreshToken: false }, global: { headers: { Authorization: `Bearer ${token}` } },
    });
}

function phoneHash(phoneE164: string): string {
    return createHash('sha256').update(phoneE164.replace(/\D/g, '').slice(-9)).digest('hex');
}

/** Heure simulée de la tâche quotidienne : maintenant, ou 10 h (UTC = Dakar) aujourd'hui si l'on est avant 9 h. */
function dailyNow(): Date {
    const now = new Date();
    if (now.getUTCHours() >= 9) return now;
    const at = new Date(now);
    at.setUTCHours(10, 0, 0, 0);
    return at;
}

// ── A. Idempotence ─────────────────────────────────────────────────────────

describe('A. création idempotente, un paiement à la fois', () => {
    test('même clé → même paiement (200, duplicate) ; autre clé pendant l’attente → 409 PAYMENT_PENDING ; aucune période', async () => {
        const p = await newPartner('l13a1-idem');
        const key = `l13a1-${randomUUID()}`;
        const first = await pay(p, plans.P1.id, { key });
        assert.equal(first.status, 201, show(first));
        const again = await pay(p, plans.P1.id, { key });
        assert.equal(again.status, 200, `rejeu de la même clé : ${show(again)}`);
        assert.equal(again.body.payment_id, first.body.payment_id, 'même paiement');
        assert.equal(again.body.duplicate, true, 'marqué « déjà reçu »');
        const other = await pay(p, plans.P1.id, { key: `l13a1-${randomUUID()}` });
        assert.equal(other.status, 409, `second paiement pendant le premier : ${show(other)}`);
        assert.equal(other.body.code, 'PAYMENT_PENDING');
        assert.equal(other.body.payment_id, first.body.payment_id, 'le paiement en cours est rendu, rien de créé');
        const { data, error } = await service.from('payments').select('id').eq('partner_id', p.partnerId).eq('payment_target', 'SUBSCRIPTION');
        assert.equal(error, null);
        assert.deepEqual((data ?? []).map((r) => r.id), [first.body.payment_id], 'un seul paiement en base');
        assert.deepEqual(await periodsOf(p.partnerId), [], 'aucune période avant la confirmation');
        const { error: relErr } = await service.rpc('payment_release', { p_payment_id: first.body.payment_id, p_status: 'CANCELLED', p_reason: 'TEST_L13A1' });
        assert.equal(relErr, null);
    });
});

// ── B. Confirmation unique ─────────────────────────────────────────────────

describe('B. confirmation : une période, une écriture au grand livre', () => {
    test('deux webhooks : une période PAYE au prix figé, une écriture ABONNEMENT, plan affiché, un avis par période', async () => {
        const p = await newPartner('l13a1-conf');
        const done = await payAndConfirm(p, plans.P1.id);
        const again = await deliverWebhook(done);
        assert.equal(again.status, 200, 'second webhook accepté');
        const periods = await periodsOf(p.partnerId);
        assert.equal(periods.length, 1, `une seule période : ${JSON.stringify(periods)}`);
        assert.deepEqual([periods[0].kind, Number(periods[0].list_price), Number(periods[0].amount_paid), periods[0].period_days, periods[0].payment_id],
            ['PAYE', 3000, 3000, 30, done.id]);
        assert.equal(Date.parse(String(periods[0].ends_at)) - Date.parse(String(periods[0].starts_at)), 30 * DAY, '30 jours');
        const ledger = await ledgerOf(done.id);
        assert.deepEqual(ledger.map((l) => [l.account_kind, l.entry_type, Number(l.amount), l.source_key]),
            [['ABONNEMENT', 'ABONNEMENT', 3000, `ABONNEMENT-${done.id}`]], 'une écriture au compte « abonnements »');
        const { data: partner } = await service.from('partners').select('subscription_plan_id').eq('id', p.partnerId).single();
        assert.equal(partner!.subscription_plan_id, plans.P1.id, 'offre affichée sur la fiche');
        const activated = await outboxRows({ type: 'SUBSCRIPTION_ACTIVATED', userId: p.userId });
        assert.ok(activated.length > 0 && activated.every((r) => r.idempotency_key.startsWith(`SUBSCRIPTION_ACTIVATED:${String(periods[0].id)}`)),
            `un avis par période, aucun avis en double du déclencheur : ${JSON.stringify(activated.map((r) => r.idempotency_key))}`);
    });
});

// ── C. Aucun abonnement sans succès ────────────────────────────────────────

describe('C. aucun abonnement sans succès confirmé chez SamirPay', () => {
    test('webhook reçu mais SamirPay dit « en attente », puis échec : aucune période, aucune écriture', async () => {
        const p = await newPartner('l13a1-nosuccess');
        const r = await pay(p, plans.P1.id);
        assert.equal(r.status, 201, show(r));
        const pending = await paymentById(String(r.body.payment_id));
        providerSays(pending, 'PENDING');
        await deliverWebhook(pending);
        assert.equal((await paymentById(pending.id)).status, 'PENDING', 'toujours en attente');
        assert.deepEqual(await periodsOf(p.partnerId), [], 'aucune période sur la seule foi du webhook');
        const { error } = await service.rpc('payment_release', { p_payment_id: pending.id, p_status: 'FAILED', p_reason: 'TEST_L13A1' });
        assert.equal(error, null);
        assert.deepEqual(await periodsOf(p.partnerId), [], 'aucune période après l’échec');
        assert.deepEqual(await ledgerOf(pending.id), [], 'aucune écriture');
    });
});

// ── D. Paiement en double ──────────────────────────────────────────────────

describe('D. paiement en double : remboursé par le chemin existant', () => {
    test('succès tardif d’un paiement expiré alors que la période est payée : remboursement, aucune seconde période', async () => {
        const p = await newPartner('l13a1-double');
        const a = await pay(p, plans.P1.id);
        assert.equal(a.status, 201, show(a));
        const first = await paymentById(String(a.body.payment_id));
        const { error: expErr } = await service.rpc('payment_release', { p_payment_id: first.id, p_status: 'EXPIRED', p_reason: 'TEST_L13A1' });
        assert.equal(expErr, null);
        await payAndConfirm(p, plans.P1.id);
        providerSays(first, 'SUCCESS');
        const hook = await deliverWebhook(first);
        assert.equal(hook.status, 200);
        const late = await paymentById(first.id);
        assert.ok(['REFUND_PENDING', 'REFUNDED'].includes(late.status), `paiement en double remboursé (${late.status})`);
        const { data: refunds } = await service.from('refunds').select('amount').eq('payment_id', first.id);
        assert.deepEqual((refunds ?? []).map((x) => Number(x.amount)), [3000], 'remboursement du montant entier');
        assert.equal((await periodsOf(p.partnerId)).length, 1, 'une seule période');
        assert.deepEqual(await ledgerOf(first.id), [], 'aucune écriture d’abonnement pour le doublon');
    });
});

// ── E. Prorata ─────────────────────────────────────────────────────────────

describe('E. passage à une offre supérieure au prorata', () => {
    test('(5 500 − 3 000) × 29 ÷ 30 = 2 416,67 → 2 416 F ; montant affiché différent refusé ; période remplacée', async () => {
        const p = await newPartner('l13a1-prorata');
        await payAndConfirm(p, plans.P1.id);
        const q = await quote(p.partnerId, plans.P2.id, 'CHANGEMENT');
        assert.equal(q.ok, true, JSON.stringify(q));
        assert.deepEqual([q.remaining_days, Number(q.amount), Number(q.list_price)], [29, 2416, 5500], `devis : ${JSON.stringify(q)}`);
        const down = await quote(p.partnerId, plans.P1.id, 'CHANGEMENT');
        assert.equal(down.code, 'NOT_AN_UPGRADE', 'même offre ou offre inférieure : jamais en immédiat');
        const wrong = await pay(p, plans.P2.id, { mode: 'CHANGEMENT', expected: 2417 });
        assert.equal(wrong.status, 409, show(wrong));
        assert.deepEqual([wrong.body.code, wrong.body.amount], ['SUBSCRIPTION_PRICE_CHANGED', 2416]);
        const before0 = await periodsOf(p.partnerId);
        const done = await payAndConfirm(p, plans.P2.id, { mode: 'CHANGEMENT', expected: 2416 });
        assert.equal(Number(done.amount), 2416, 'montant payé');
        const periods = await periodsOf(p.partnerId);
        assert.equal(periods.length, 2);
        const old = periods.find((x) => x.id === before0[0].id)!;
        const upgraded = periods.find((x) => x.kind === 'CHANGEMENT')!;
        assert.ok(old.replaced_at, 'ancienne période close');
        assert.equal(old.replaced_by, upgraded.id);
        assert.deepEqual([Number(upgraded.amount_paid), Number(upgraded.list_price), upgraded.ends_at], [2416, 5500, old.ends_at], 'même échéance');
    });
});

// ── F. Prix figé ───────────────────────────────────────────────────────────

describe('F. prix figé dans la période payée', () => {
    test('le prix de l’offre change : la période garde 3 000 F, le prochain renouvellement coûte le nouveau prix', async () => {
        const plan = await insertPlan('FIGE', 3000, null);
        const p = await newPartner('l13a1-fige');
        await payAndConfirm(p, plan.id);
        const { error } = await service.from('subscription_plans').update({ price: 4000 }).eq('id', plan.id);
        assert.equal(error, null);
        const [period] = await periodsOf(p.partnerId);
        assert.deepEqual([Number(period.list_price), Number(period.amount_paid)], [3000, 3000], 'prix payé figé');
        const next = await quote(p.partnerId, plan.id, 'SUITE');
        assert.deepEqual([next.ok, Number(next.amount), Date.parse(String(next.starts_at))], [true, 4000, Date.parse(String(period.ends_at))], 'renouvellement au nouveau prix, à la suite');
    });
});

// ── G. Essai unique ────────────────────────────────────────────────────────

describe('G. essai : une fois par compte et par numéro', () => {
    test('première fiche : 60 jours, essai inscrit ; même numéro sur un nouveau compte : aucun essai, aucun avis', async () => {
        const p = await newPartner('l13a1-essai');
        const { data, error } = await service.rpc('activate_partner_trial', { p_partner_id: p.partnerId });
        assert.equal(error, null);
        assert.deepEqual([(data as Row).is_new_activation, (data as Row).trial_days], [true, 60]);
        const { data: grants } = await service.from('subscription_trial_grants').select('user_id, phone_hash, days, refused').eq('partner_id', p.partnerId);
        assert.deepEqual(grants, [{ user_id: p.userId, phone_hash: phoneHash(p.phoneE164), days: 60, refused: false }]);

        // Ancien compte supprimé et anonymisé (fiche et compte effacés) qui avait eu son essai avec ce numéro
        const q = await newPartner('l13a1-essai-bis');
        const { error: insErr } = await service.from('subscription_trial_grants').insert({ partner_id: null, user_id: null, phone_hash: phoneHash(q.phoneE164), days: 60 });
        assert.equal(insErr, null);
        const { data: second } = await service.rpc('activate_partner_trial', { p_partner_id: q.partnerId });
        assert.equal((second as Row).trial_days, 0, `aucun essai pour un numéro déjà servi : ${JSON.stringify(second)}`);
        const { data: state } = await service.rpc('subscription_state', { p_partner: q.partnerId });
        assert.deepEqual([(state as Row).state, (state as Row).blocked], ['EXPIRE', true], 'offre à choisir tout de suite');
        assert.deepEqual(await outboxRows({ type: 'TRIAL_STARTED', userId: q.userId }), [], 'aucun avis de début d’essai');
    });

    test('même compte déjà servi sur une autre fiche : aucun essai', async () => {
        const q = await newPartner('l13a1-essai-compte');
        const { error } = await service.from('subscription_trial_grants').insert({ partner_id: null, user_id: q.userId, phone_hash: null, days: 60 });
        assert.equal(error, null);
        const { data } = await service.rpc('activate_partner_trial', { p_partner_id: q.partnerId });
        assert.equal((data as Row).trial_days, 0, JSON.stringify(data));
    });

    test('rejeu sur la même fiche : idempotent (aucun second essai, aucun refus)', async () => {
        const p = await newPartner('l13a1-essai-rejeu');
        await service.rpc('activate_partner_trial', { p_partner_id: p.partnerId });
        const { data } = await service.rpc('activate_partner_trial', { p_partner_id: p.partnerId });
        assert.equal((data as Row).is_new_activation, false);
        const { data: grants } = await service.from('subscription_trial_grants').select('id').eq('partner_id', p.partnerId);
        assert.equal((grants ?? []).length, 1);
    });
});

// ── H. Rappels ─────────────────────────────────────────────────────────────

describe('H. rappels J-7, J-3 et fin : une fois chacun', () => {
    async function daily(partnerId: string, at: Date): Promise<Row> {
        const { data, error } = await service.rpc('subscription_daily', { p: { now: at.toISOString(), only_partner_ids: [partnerId] } });
        assert.equal(error, null, `tâche quotidienne : ${error?.message}`);
        assert.equal((data as Row).ok, true, JSON.stringify(data));
        return data as Row;
    }

    test('essai à J-6 : un rappel (quatre canaux), rien au second passage ; à J-2 : rappel J-3, jamais de J-7 ; fin : un avis', async () => {
        const p = await newPartner('l13a1-rappels');
        const at = dailyNow();
        await setPartner(p.partnerId, { trial_started_at: new Date(at.getTime() - 54 * DAY).toISOString(), trial_ends_at: new Date(at.getTime() + 6 * DAY).toISOString() });
        await daily(p.partnerId, at);
        await daily(p.partnerId, at);
        const j7 = await outboxRows({ type: 'SUBSCRIPTION_TRIAL_ENDING', userId: p.userId });
        assert.deepEqual(j7.map((r) => r.channel).sort(), ['EMAIL', 'IN_APP', 'PUSH', 'SMS'], `un rappel, quatre canaux : ${JSON.stringify(j7.map((r) => r.idempotency_key))}`);
        assert.ok(j7.every((r) => r.idempotency_key.includes(':J7:')), 'rappel J-7');

        await setPartner(p.partnerId, { trial_ends_at: new Date(at.getTime() + 2 * DAY).toISOString() });
        await daily(p.partnerId, at);
        await daily(p.partnerId, at);
        const all = await outboxRows({ type: 'SUBSCRIPTION_TRIAL_ENDING', userId: p.userId });
        assert.equal(all.filter((r) => r.idempotency_key.includes(':J3:')).length, 4, 'un rappel J-3 (quatre canaux)');
        assert.equal(all.filter((r) => r.idempotency_key.includes(':J7:')).length, 4, 'aucun J-7 pour la nouvelle échéance');

        await setPartner(p.partnerId, { trial_ends_at: new Date(Date.now() - 3_600_000).toISOString() });
        await daily(p.partnerId, at);
        await daily(p.partnerId, at);
        assert.equal((await outboxRows({ type: 'SUBSCRIPTION_TRIAL_ENDED', userId: p.userId })).length, 4, 'un avis de fin, une fois');
    });

    test('offre payée à J-3 : SUBSCRIPTION_EXPIRING avec le nom de l’offre', async () => {
        const p = await newPartner('l13a1-rappel-offre');
        await payAndConfirm(p, plans.P1.id);
        const [period] = await periodsOf(p.partnerId);
        const at = dailyNow();
        const { error } = await service.from('partner_subscriptions').update({ ends_at: new Date(at.getTime() + 2 * DAY).toISOString() }).eq('id', period.id);
        assert.equal(error, null);
        await daily(p.partnerId, at);
        const rows = await outboxRows({ type: 'SUBSCRIPTION_EXPIRING', userId: p.userId });
        assert.equal(rows.length, 4, JSON.stringify(rows.map((r) => r.idempotency_key)));
        assert.equal(rows[0].template_data.plan, 'Offre P1');
    });
});

// ── I. Blocage côté base ───────────────────────────────────────────────────

describe('I. blocage à l’expiration, appliqué par la base', () => {
    test('essai échu : envoi en vérification refusé (403, texte doux), produit refusé ; ventes en cours honorées ; période offerte → débloqué', async () => {
        const p = await newPartner('l13a1-blocage');
        const live = await createPartnerEvent(p.partnerId, 'l13a1 en vente', [{ name: 'Standard', price: 5000, total: 20 }]);
        const draft = await createDraftEvent(p, 'l13a1 brouillon', [{ name: 'Standard', price: 5000, total: 10 }], { startsInHours: 72 });
        await setPartner(p.partnerId, { trial_started_at: new Date(Date.now() - 70 * DAY).toISOString(), trial_ends_at: new Date(Date.now() - 10 * DAY).toISOString() });

        const refused = await callRoute('../../app/api/partner/events/[id]/transition/route', 'POST', `/api/partner/events/${draft.eventId}/transition`, p.accessToken, { to: 'EN_ATTENTE' }, { id: draft.eventId });
        assert.deepEqual([refused.status, refused.body.code, refused.body.error], [403, 'SUBSCRIPTION_REQUIRED', ENDED_TEXT], show(refused));
        const { error: prodErr } = await service.from('products').insert({ partner_id: p.partnerId, name: 'Produit l13a1', price: 1000, status: 'DISPONIBLE' });
        assert.ok(prodErr && prodErr.message.includes('arrivée à son terme'), `nouveau produit refusé : ${prodErr?.message}`);

        const buyer = await newBuyer('l13a1-acheteur');
        const purchase = await buyConfirmed(buyer, live, [['Standard', 1]]);
        assert.ok(purchase, 'vente d’un billet déjà en ligne honorée');

        const boss = await newAdmin('l13a1-deblocage', [], { role: 'SUPERADMIN' });
        await confirmIdentity(boss);
        const grant = await callRoute('../../app/api/admin/subscriptions/grant/route', 'POST', '/api/admin/subscriptions/grant', boss.accessToken,
            { partner_id: p.partnerId, plan_id: plans.P1.id, days: 30, founder: false, reason: 'Geste commercial de test' });
        assert.equal(grant.status, 201, show(grant));
        const ok = await callRoute('../../app/api/partner/events/[id]/transition/route', 'POST', `/api/partner/events/${draft.eventId}/transition`, p.accessToken, { to: 'EN_ATTENTE' }, { id: draft.eventId });
        assert.equal(ok.status, 200, `débloqué aussitôt : ${show(ok)}`);
    });
});

// ── J. Limites ─────────────────────────────────────────────────────────────

describe('J. limites de l’offre en cours', () => {
    test('offre limitée à 1 événement en ligne : la seconde publication est refusée', async () => {
        const p = await newPartner('l13a1-limite');
        await payAndConfirm(p, plans.LIMIT.id);
        const one = await createDraftEvent(p, 'l13a1 limite 1', [{ name: 'Standard', price: 5000, total: 10 }], { startsInHours: 72 });
        await advanceEventTo(one.eventId, 'PUBLIE', { partnerUserId: p.userId });
        const two = await createDraftEvent(p, 'l13a1 limite 2', [{ name: 'Standard', price: 5000, total: 10 }], { startsInHours: 72 });
        await advanceEventTo(two.eventId, 'VALIDE', { partnerUserId: p.userId });
        const { error } = await service.rpc('event_transition', { p: { event_id: two.eventId, actor_id: p.userId, to_status: 'PUBLIE' } });
        assert.ok(error && /permet 1 événement en ligne à la fois/.test(error.message), `seconde publication refusée : ${error?.message}`);
    });
});

// ── K. RLS ─────────────────────────────────────────────────────────────────

describe('K. droits : chacun ses périodes, aucune écriture directe', () => {
    test('lecture bornée à sa fiche ; INSERT et fonctions refusés à un compte connecté', async () => {
        const a = await newPartner('l13a1-rls-a');
        const b = await newPartner('l13a1-rls-b');
        await payAndConfirm(a, plans.P1.id);
        const mine = await userClient(a.accessToken).from('partner_subscriptions').select('id, partner_id');
        assert.equal(mine.error, null);
        assert.deepEqual([...new Set((mine.data ?? []).map((r) => r.partner_id))], [a.partnerId], 'A ne lit que ses périodes');
        const theirs = await userClient(b.accessToken).from('partner_subscriptions').select('id').eq('partner_id', a.partnerId);
        assert.deepEqual(theirs.data ?? [], [], 'B ne voit rien de A');
        const ins = await userClient(a.accessToken).from('partner_subscriptions').insert({
            partner_id: a.partnerId, plan_code: 'X', plan_name: 'X', period: 'OFFERT', period_days: 30, kind: 'OFFERT', list_price: 0, amount_paid: 0,
            starts_at: new Date().toISOString(), ends_at: new Date(Date.now() + 30 * DAY).toISOString(), reason: 'tentative',
        });
        assert.ok(ins.error, 'aucune écriture REST');
        for (const fn of ['subscription_payment_start', 'subscription_quote', 'admin_subscription_grant', 'subscription_daily']) {
            const r = await userClient(a.accessToken).rpc(fn, { p: {} });
            assert.ok(r.error, `${fn} refusée à un compte connecté`);
        }
    });
});

// ── L. Super-administrateur ────────────────────────────────────────────────

describe('L. super-administrateur', () => {
    test('offre modifiée avec historique et motif ; ADMIN refusé ; durée d’essai d’une fiche', async () => {
        const plan = await insertPlan('ADMIN', 2500, 7500);
        const boss = await newAdmin('l13a1-boss', [], { role: 'SUPERADMIN' });
        await confirmIdentity(boss);
        const body = {
            name: 'Offre modifiée', description: 'Texte revu.', price_monthly: 2800, price_quarterly: 8000, benefits: ['Un', 'Deux'],
            max_active_events: 4, max_active_products: null, display_order: 50, is_active: true, is_recommended: false, reason: 'Ajustement de test',
        };
        const route = '../../app/api/admin/subscriptions/plans/[id]/route';
        const saved = await callRoute(route, 'PATCH', `/api/admin/subscriptions/plans/${plan.id}`, boss.accessToken, body, { id: plan.id });
        assert.deepEqual([saved.status, saved.body.changed], [200, true], show(saved));
        const { data: row } = await service.from('subscription_plans').select('name, price, price_quarterly, max_active_events, benefits').eq('id', plan.id).single();
        assert.deepEqual([row!.name, Number(row!.price), Number(row!.price_quarterly), row!.max_active_events, row!.benefits], ['Offre modifiée', 2800, 8000, 4, ['Un', 'Deux']]);
        const { data: changes } = await service.from('subscription_plan_changes').select('reason, actor_id').eq('plan_id', plan.id);
        assert.deepEqual(changes, [{ reason: 'Ajustement de test', actor_id: boss.userId }], 'historique avec auteur et motif');
        const decimal = await callRoute(route, 'PATCH', `/api/admin/subscriptions/plans/${plan.id}`, boss.accessToken, { ...body, price_monthly: 2800.5 }, { id: plan.id });
        assert.equal(decimal.status, 400, `montant décimal refusé : ${show(decimal)}`);

        const admin = await newAdmin('l13a1-admin', ['payments.read']);
        const denied = await callRoute(route, 'PATCH', `/api/admin/subscriptions/plans/${plan.id}`, admin.accessToken, body, { id: plan.id });
        assert.deepEqual([denied.status, denied.body.code], [403, 'SUPERADMIN_ONLY'], show(denied));

        const p = await newPartner('l13a1-essai-90');
        await service.rpc('activate_partner_trial', { p_partner_id: p.partnerId });
        const trial = await callRoute('../../app/api/admin/subscriptions/trial/route', 'PATCH', '/api/admin/subscriptions/trial', boss.accessToken,
            { partner_id: p.partnerId, days: 90, reason: 'Partenaire de lancement' });
        assert.equal(trial.status, 200, show(trial));
        const { data: partner } = await service.from('partners').select('trial_started_at, trial_ends_at, trial_days').eq('id', p.partnerId).single();
        assert.equal(partner!.trial_days, 90);
        assert.equal(Date.parse(String(partner!.trial_ends_at)) - Date.parse(String(partner!.trial_started_at)), 90 * DAY, 'essai de 90 jours');
    });
});

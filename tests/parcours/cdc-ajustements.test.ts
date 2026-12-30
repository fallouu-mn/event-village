/**
 * Lot « Ajustements du cahier des charges » (décisions de Fallou du 05/12) — migrations 20270210000001 à 005, parcours réels
 * (routes, faux SamirPay, webhook, fonctions de la base). Rapport : docs/cdc-ajustements-rapport.md.
 *  A. abonnement obligatoire, réglage COUPÉ par défaut : coupé, la fin de l'essai ne bloque rien et les limites ne
 *     s'appliquent pas ; activé, le blocage et les limites du lot 13a-1 reviennent ; rappels doux ; route du super-administrateur ;
 *  B. offres Starter, Business, Premium sans limite par défaut (historique écrit) ;
 *  C. Founders : essai ou période offerte de 90 jours au plus (base et route), essais déjà accordés intacts ;
 *  D. Ambassadeur : niveau 2 sur un billet = 3 % (annexe C), au centime puis au grand livre ; parrain direct client et
 *     abonnement inchangés (2 %) ; rejeu sans rien de plus ;
 *  E. acompte de commande en montant fixe : réglages, devis, paiement, solde, annulation et remboursement ; montant au
 *     moins égal au total → paiement entier ;
 *  F. Wave et Orange Money directs au guichet : hors plateforme comme les espèces, comptés sous leur moyen, jamais dans
 *     la caisse en espèces ;
 *  G. synthèse du client (dépenses, sorties, commissions), une lecture agrégée.
 * Après la suite : invariants de la recette (a à t) et du parrainage (p1 à p5).
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { NextRequest } from 'next/server';
import { inspect } from '../helpers/db';
import { LEGAL_OK } from '../helpers/legal';
import { setSubscriptionRequired, subscriptionRequired } from '../helpers/abonnement-obligatoire';
import { BASE_URL } from './helpers';
import { buyConfirmed, createPartnerEvent, jsonRequest, ledgerOf, newPartner, type TestPartner } from './finance-helpers';
import { deliverWebhook, fakePay, importModule, newBuyer, paymentById, providerSays, service, setFakeMode, type Buyer } from './paiement-helpers';
import { advanceEventTo, createDraftEvent } from './cycle-helpers';
import { newAdmin, outboxRows } from './notif-helpers';
import { callRoute, confirmIdentity, show } from './f3d-helpers';
import { assertParrainageInvariants, brief, cents, commissionsOf, dbRound, originalOf, relate } from './l13c1-helpers';
import {
    n, newProduct, newShop, openOrdersService, order, orderBody, orderRpc, partnerAct, payOrder, placed, refundsOfOrder, releaseUnpaid,
    ledgerOfPayment, type Row,
} from './l12a-helpers';
import { authed, createTimedEvent, newController, openShift, scan, shiftRow, ticketPayload, withAccessSettings } from './acces-helpers';
import { NOTIFICATION_CATALOG } from '../../lib/notifications/catalog';

const DAY = 86_400_000;
const MIGRATIONS = path.resolve(process.cwd(), 'supabase/migrations');
type Handler = (req: NextRequest, ctx?: unknown) => Promise<Response>;

let requiredAtStart = false;
let restoreOrders: () => Promise<void>;
let boss: Awaited<ReturnType<typeof newAdmin>>;
const plans: Record<'LIMIT' | 'PLAIN', string> = { LIMIT: '', PLAIN: '' };

async function insertPlan(label: string, events: number | null): Promise<string> {
    const { data, error } = await service.from('subscription_plans').insert({
        code: `TEST-LCDC-${label}-${randomUUID()}`, name: `Offre ${label}`, description: 'Offre de test du lot « Ajustements ».',
        price: 2_000, price_quarterly: null, billing_period: 'MONTHLY', features: {}, benefits: ['Avantage de test'],
        max_active_events: events, max_active_products: null, is_active: true,
    }).select('id').single();
    assert.equal(error, null, `offre ${label} : ${error?.message}`);
    return String(data!.id);
}

before(async () => {
    requiredAtStart = await subscriptionRequired();
    await setSubscriptionRequired(false);
    restoreOrders = await openOrdersService();
    setFakeMode('cashoutMode', 'success');
    fakePay().balance = 10_000_000;
    plans.LIMIT = await insertPlan('LIMITE', 1);
    plans.PLAIN = await insertPlan('SIMPLE', null);
    boss = await newAdmin('lcdc-boss', [], { role: 'SUPERADMIN' });
    await confirmIdentity(boss);
});

after(async () => {
    await setSubscriptionRequired(requiredAtStart);
    await restoreOrders();
    const { error } = await service.from('subscription_plans').update({ is_active: false }).like('code', 'TEST-LCDC-%');
    assert.equal(error, null, `offres de test masquées : ${error?.message}`);
    await assertParrainageInvariants('cdc-ajustements');
});

// ── Outils ─────────────────────────────────────────────────────────────────

async function setPartner(partnerId: string, values: Row): Promise<void> {
    const { error } = await service.from('partners').update(values).eq('id', partnerId);
    assert.equal(error, null, `fiche ${partnerId} : ${error?.message}`);
}

async function state(partnerId: string): Promise<Row> {
    const { data, error } = await service.rpc('subscription_state', { p_partner: partnerId });
    assert.equal(error, null, `subscription_state : ${error?.message}`);
    return data as Row;
}

/** Fiche dont l'essai est fini depuis dix jours, sans offre. */
async function expiredPartner(label: string): Promise<TestPartner> {
    const p = await newPartner(label);
    await setPartner(p.partnerId, { trial_started_at: new Date(Date.now() - 70 * DAY).toISOString(), trial_ends_at: new Date(Date.now() - 10 * DAY).toISOString() });
    return p;
}

async function toReview(p: TestPartner, eventId: string): Promise<{ status: number; body: Row }> {
    return callRoute('../../app/api/partner/events/[id]/transition/route', 'POST', `/api/partner/events/${eventId}/transition`, p.accessToken, { to: 'EN_ATTENTE' }, { id: eventId });
}

async function grant(p: TestPartner, planId: string, days: number): Promise<{ status: number; body: Row }> {
    return callRoute('../../app/api/admin/subscriptions/grant/route', 'POST', '/api/admin/subscriptions/grant', boss.accessToken,
        { partner_id: p.partnerId, plan_id: planId, days, founder: false, reason: 'Geste commercial de test' });
}

/** Activé le temps de `fn`, puis coupé (valeur de la suite). */
async function whileRequired<T>(fn: () => Promise<T>): Promise<T> {
    await setSubscriptionRequired(true);
    try {
        return await fn();
    } finally {
        await setSubscriptionRequired(false);
    }
}

// ── A. Abonnement obligatoire ──────────────────────────────────────────────

describe('A. abonnement obligatoire : coupé par défaut, le 13a-1 tel quel une fois activé', () => {
    test('coupé : essai fini, rien n’est bloqué (envoi en vérification, produit) ; activé : 403 SUBSCRIPTION_REQUIRED et produit refusé', async () => {
        const { rows } = await inspect(async (db) => db.query<{ d: string | null }>(
            `SELECT column_default AS d FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'subscription_settings' AND column_name = 'subscription_required'`));
        assert.equal(rows[0]?.d, 'false', 'coupé par défaut');

        const p = await expiredPartner('lcdc-coupe');
        const s = await state(p.partnerId);
        assert.deepEqual([s.state, s.required, s.blocked, s.limited], ['EXPIRE', false, false, false], JSON.stringify(s));
        const draft = await createDraftEvent(p, 'lcdc coupé', [{ name: 'Standard', price: 5000, total: 10 }], { startsInHours: 72 });
        const ok = await toReview(p, draft.eventId);
        assert.equal(ok.status, 200, `rien ne bloque : ${show(ok)}`);
        const { error: prodErr } = await service.from('products').insert({ partner_id: p.partnerId, name: 'Produit lcdc', price: 1000, status: 'DISPONIBLE' });
        assert.equal(prodErr, null, `produit accepté : ${prodErr?.message}`);

        const q = await expiredPartner('lcdc-active');
        const draft2 = await createDraftEvent(q, 'lcdc activé', [{ name: 'Standard', price: 5000, total: 10 }], { startsInHours: 72 });
        await whileRequired(async () => {
            const s2 = await state(q.partnerId);
            assert.deepEqual([s2.required, s2.blocked], [true, true], JSON.stringify(s2));
            const refused = await toReview(q, draft2.eventId);
            assert.deepEqual([refused.status, refused.body.code], [403, 'SUBSCRIPTION_REQUIRED'], show(refused));
            const { error } = await service.from('products').insert({ partner_id: q.partnerId, name: 'Produit lcdc 2', price: 1000, status: 'DISPONIBLE' });
            assert.ok(error && error.message.includes('arrivée à son terme'), `produit refusé : ${error?.message}`);
        });
        const back = await toReview(q, draft2.eventId);
        assert.equal(back.status, 200, `coupé de nouveau : débloqué aussitôt (${show(back)})`);
    });

    test('limites : offre à 1 événement en ligne → seconde publication permise si coupé, refusée si activé', async () => {
        const p = await newPartner('lcdc-limite');
        assert.equal((await grant(p, plans.LIMIT, 30)).status, 201);
        const one = await createDraftEvent(p, 'lcdc limite 1', [{ name: 'Standard', price: 5000, total: 10 }], { startsInHours: 72 });
        await advanceEventTo(one.eventId, 'PUBLIE', { partnerUserId: p.userId });
        const two = await createDraftEvent(p, 'lcdc limite 2', [{ name: 'Standard', price: 5000, total: 10 }], { startsInHours: 72 });
        await advanceEventTo(two.eventId, 'VALIDE', { partnerUserId: p.userId });
        await whileRequired(async () => {
            const { error } = await service.rpc('event_transition', { p: { event_id: two.eventId, actor_id: p.userId, to_status: 'PUBLIE' } });
            assert.ok(error && /permet 1 événement en ligne à la fois/.test(error.message), `activé : seconde publication refusée (${error?.message})`);
        });
        const { error } = await service.rpc('event_transition', { p: { event_id: two.eventId, actor_id: p.userId, to_status: 'PUBLIE' } });
        assert.equal(error, null, `coupé : seconde publication permise (${error?.message})`);
    });

    test('rappels : `required` faux dans les données ; textes doux, sans menace, SMS jamais plus long que celui du 13a-1', async () => {
        const p = await newPartner('lcdc-rappel');
        const now = new Date();
        const at = now.getUTCHours() >= 9 ? now : new Date(new Date(now).setUTCHours(10, 0, 0, 0));
        await setPartner(p.partnerId, { trial_started_at: new Date(at.getTime() - 54 * DAY).toISOString(), trial_ends_at: new Date(at.getTime() + 6 * DAY).toISOString() });
        const { data, error } = await service.rpc('subscription_daily', { p: { now: at.toISOString(), only_partner_ids: [p.partnerId] } });
        assert.equal(error, null, error?.message);
        assert.equal((data as Row).ok, true, JSON.stringify(data));
        const rows = await outboxRows({ type: 'SUBSCRIPTION_TRIAL_ENDING', userId: p.userId });
        assert.equal(rows.length, 4, JSON.stringify(rows.map((r) => r.idempotency_key)));
        assert.ok(rows.every((r) => (r.template_data as Row).required === false), 'rappel marqué « abonnement facultatif »');

        const ctx = { appUrl: 'https://eventvillage.net' } as never;
        for (const type of ['SUBSCRIPTION_TRIAL_ENDING', 'SUBSCRIPTION_TRIAL_ENDED', 'SUBSCRIPTION_EXPIRING', 'SUBSCRIPTION_EXPIRED'] as const) {
            const tpl = NOTIFICATION_CATALOG[type] as unknown as { inApp: (d: object) => { content: string }; sms: (d: object, c: unknown) => string; sample: object };
            const free = { ...tpl.sample, required: false };
            const strict = { ...tpl.sample, required: true };
            const soft = tpl.inApp(free).content;
            assert.doesNotMatch(soft, /pour (continuer à )?mettre en ligne|arrivée à son terme/, `${type} : aucune menace (${soft})`);
            assert.match(soft, /librement|rien ne change|Rien ne change/i, `${type} : invitation douce (${soft})`);
            assert.notEqual(soft, tpl.inApp(strict).content, `${type} : texte du 13a-1 gardé quand l’abonnement est obligatoire`);
            assert.ok(tpl.sms(free, ctx).length <= tpl.sms(strict, ctx).length, `${type} : SMS doux pas plus long (${tpl.sms(free, ctx)})`);
        }
    });

    test('route du super-administrateur : motif obligatoire, journal ; ADMIN refusé ; la valeur est relue', async () => {
        const route = '../../app/api/admin/subscriptions/required/route';
        const noReason = await callRoute(route, 'PATCH', '/api/admin/subscriptions/required', boss.accessToken, { required: true, reason: '' });
        assert.equal(noReason.status, 400, show(noReason));
        const on = await callRoute(route, 'PATCH', '/api/admin/subscriptions/required', boss.accessToken, { required: true, reason: 'Test du lot ajustements' });
        assert.deepEqual([on.status, on.body.subscription_required], [200, true], show(on));
        assert.equal(await subscriptionRequired(), true);
        const read = await callRoute('../../app/api/admin/subscriptions/route', 'GET', '/api/admin/subscriptions', boss.accessToken);
        assert.equal(read.body.subscription_required, true, show(read));
        const off = await callRoute(route, 'PATCH', '/api/admin/subscriptions/required', boss.accessToken, { required: false, reason: 'Retour au réglage coupé' });
        assert.deepEqual([off.status, off.body.subscription_required], [200, false], show(off));
        const { data: logs } = await service.from('audit_logs').select('new_value, metadata').eq('user_id', boss.userId).eq('action', 'SUBSCRIPTION_REQUIRED_SET').order('created_at');
        assert.deepEqual((logs ?? []).map((l) => [(l.new_value as Row).subscription_required, (l.metadata as Row).reason]),
            [[true, 'Test du lot ajustements'], [false, 'Retour au réglage coupé']]);
        const admin = await newAdmin('lcdc-admin', ['payments.read']);
        const denied = await callRoute(route, 'PATCH', '/api/admin/subscriptions/required', admin.accessToken, { required: true, reason: 'Tentative refusée' });
        assert.equal(denied.status, 403, show(denied));
        assert.equal(await subscriptionRequired(), false);
    });
});

// ── B. Offres sans limite ──────────────────────────────────────────────────

describe('B. offres du cahier sans limite par défaut', () => {
    test('Starter, Business, Premium : aucune limite, plus aucune ligne « Jusqu’à … », historique avec motif ; prix inchangés', async () => {
        const { data, error } = await service.from('subscription_plans').select('id, code, price, max_active_events, max_active_products, benefits').in('code', ['STARTER', 'BUSINESS', 'PREMIUM']).order('price');
        assert.equal(error, null, error?.message);
        assert.deepEqual((data ?? []).map((r) => [r.code, Number(r.price), r.max_active_events, r.max_active_products]),
            [['STARTER', 2500, null, null], ['BUSINESS', 5000, null, null], ['PREMIUM', 10000, null, null]]);
        for (const r of data ?? []) assert.ok(!(r.benefits as string[]).some((b) => /^Jusqu’à \d+ (événements|produits)/.test(b)), `${r.code} : ${JSON.stringify(r.benefits)}`);
        const { data: changes } = await service.from('subscription_plan_changes').select('plan_code, reason').like('reason', 'Décision du 05/12%');
        // Premium était déjà sans limite (13a-1) : rien à écrire pour lui ; Starter et Business une ligne chacune
        assert.deepEqual([...new Set((changes ?? []).map((x) => x.plan_code))].sort(), ['BUSINESS', 'STARTER'], `historique : ${JSON.stringify(changes)}`);
    });
});

// ── C. Founders : 90 jours au plus ─────────────────────────────────────────

describe('C. Founders : 90 jours au plus', () => {
    test('essai d’une fiche à 91 jours et période offerte de 91 jours refusés (400, message clair) ; 90 acceptés ; fondatrice = 90 jours', async () => {
        const p = await newPartner('lcdc-90');
        await service.rpc('activate_partner_trial', { p_partner_id: p.partnerId });
        const trialRoute = '../../app/api/admin/subscriptions/trial/route';
        const long = await callRoute(trialRoute, 'PATCH', '/api/admin/subscriptions/trial', boss.accessToken, { partner_id: p.partnerId, days: 91, reason: 'Partenaire de lancement' });
        assert.deepEqual([long.status, long.body.code], [400, 'TRIAL_TOO_LONG'], show(long));
        assert.match(String(long.body.error), /au plus 90 jours/);
        const ok = await callRoute(trialRoute, 'PATCH', '/api/admin/subscriptions/trial', boss.accessToken, { partner_id: p.partnerId, days: 90, reason: 'Partenaire de lancement' });
        assert.equal(ok.status, 200, show(ok));
        const tooLong = await grant(p, plans.PLAIN, 91);
        assert.deepEqual([tooLong.status, tooLong.body.code], [400, 'GRANT_TOO_LONG'], show(tooLong));
        assert.equal((await grant(p, plans.PLAIN, 90)).status, 201);

        const f = await newPartner('lcdc-fondatrice');
        await setPartner(f.partnerId, { is_founder: true, trial_days: null });
        const days = await inspect(async (db) => (await db.query<{ d: number }>('SELECT private.subscription_trial_days($1) AS d', [f.partnerId])).rows[0].d);
        assert.equal(days, 90, 'fondatrice : 90 jours (au lieu de « 90 au moins »)');
    });

    test('un essai déjà accordé au-delà de 90 jours reste intact', async () => {
        const p = await newPartner('lcdc-ancien-essai');
        const start = new Date(Date.now() - DAY).toISOString();
        const end = new Date(Date.now() + 119 * DAY).toISOString();
        await setPartner(p.partnerId, { trial_started_at: start, trial_ends_at: end, trial_days: 120 });
        const s = await state(p.partnerId);
        assert.equal(s.state, 'ESSAI', JSON.stringify(s));
        await service.rpc('activate_partner_trial', { p_partner_id: p.partnerId });
        const { data } = await service.from('partners').select('trial_days, trial_ends_at').eq('id', p.partnerId).single();
        assert.deepEqual([data!.trial_days, Date.parse(String(data!.trial_ends_at))], [120, Date.parse(end)]);
    });
});

// ── D. Ambassadeur : niveau 2 d'un billet à 3 % ────────────────────────────

describe('D. Ambassadeur : niveau 2 sur un billet = 3 % (annexe C)', () => {
    async function chain(label: string, status: 'STANDARD' | 'AMBASSADEUR'): Promise<{ buyer: Buyer; n1: Buyer; n2: Buyer }> {
        const buyer = await newBuyer(`lcdc-${label}-b`, { firstName: 'Bineta', lastName: 'Acheteuse' });
        const n1 = await newBuyer(`lcdc-${label}-n1`, { firstName: 'Awa', lastName: 'Diop' });
        const n2 = await newBuyer(`lcdc-${label}-n2`, { firstName: 'Mariama', lastName: 'Ba' });
        await relate(n2, n1, 'CLIENT_TO_CLIENT', { n1: 5, n2: 2 });
        await relate(n1, buyer, 'CLIENT_TO_CLIENT', status === 'AMBASSADEUR' ? { n1: 7, n2: 2 } : { n1: 5, n2: 2 }, status);
        return { buyer, n1, n2 };
    }

    async function credited(who: Buyer, c: Row): Promise<void> {
        const credit = (await ledgerOf(who.userId, 'PARRAINAGE')).filter((e) => e.commission_id === c.id && e.entry_type === 'COMMISSION');
        assert.deepEqual(credit.map((e) => cents(e.amount)), [cents(c.amount)], `grand livre de la commission ${String(c.generation)}`);
    }

    test('grille en base : ambassadeur client 7 % / 2 %, billet au niveau 2 : 3 % ; les autres lignes sans taux billet', async () => {
        const { data, error } = await service.from('referral_config').select('sponsor_status, referral_type, rate_n1, rate_n2, rate_n2_ticket').eq('is_active', true);
        assert.equal(error, null, error?.message);
        const grid = Object.fromEntries((data ?? []).map((r) => [`${r.sponsor_status}/${r.referral_type}`, [Number(r.rate_n1), Number(r.rate_n2), r.rate_n2_ticket === null ? null : Number(r.rate_n2_ticket)]]));
        assert.deepEqual(grid['AMBASSADEUR/CLIENT_TO_CLIENT'], [7, 2, 3]);
        assert.equal(grid['STANDARD/CLIENT_TO_CLIENT']?.[2], null);
        assert.equal(grid['AMBASSADEUR/CLIENT_TO_PRESTATAIRE']?.[2], null);
    });

    test('billet de 10 000 F d’un filleul d’Ambassadeur : 7 % puis 3 % du revenu net, au centime, crédités ; rejeu sans rien de plus', async () => {
        const c = await chain('amb', 'AMBASSADEUR');
        const seller = await newPartner('lcdc-amb-vendeur');
        const p = await buyConfirmed(c.buyer, await createPartnerEvent(seller.partnerId, 'lcdc ambassadeur', [{ name: 'Standard', price: 10_000, total: 10 }]), [['Standard', 1]]);
        const net = p.payment.net_event_village_revenue;
        const rows = await commissionsOf(p.payment.id);
        const n1 = originalOf(rows, 'BUYER', 'N1');
        const n2 = originalOf(rows, 'BUYER', 'N2');
        console.log(`[LCDC] billet 10 000 F, revenu net ${String(net)} F : N1 ${String(n1.amount)} F (7 %), N2 ${String(n2.amount)} F (3 %, avant : ${(await dbRound(net, 2)) / 100} F à 2 %)`);
        assert.deepEqual([n1.sponsor_id, n2.sponsor_id], [c.n1.userId, c.n2.userId]);
        assert.deepEqual([Number(n1.commission_rate), Number(n2.commission_rate)], [7, 3]);
        assert.deepEqual([cents(n1.amount), cents(n2.amount)], [await dbRound(net, 7), await dbRound(net, 3)], 'revenu net × taux, arrondi existant');
        assert.equal(cents(n2.amount), Math.round(Number(net) * 3), 'N2 = 3 % exactement (au centime)');
        await credited(c.n1, n1);
        await credited(c.n2, n2);
        const before = (await commissionsOf(p.payment.id)).map(brief);
        const ledgerBefore = (await ledgerOf(c.n2.userId, 'PARRAINAGE')).length;
        const { error } = await service.rpc('calculate_referral_commissions', { p_payment_id: p.payment.id });
        assert.equal(error, null, error?.message);
        assert.deepEqual((await commissionsOf(p.payment.id)).map(brief), before, 'rejeu : aucune ligne de plus, rien de recalculé');
        assert.equal((await ledgerOf(c.n2.userId, 'PARRAINAGE')).length, ledgerBefore, 'rejeu : aucune écriture de plus');
    });

    test('filleul d’un parrain client (STANDARD) : annexe A inchangée, 5 % puis 2 %', async () => {
        const c = await chain('std', 'STANDARD');
        const seller = await newPartner('lcdc-std-vendeur');
        const p = await buyConfirmed(c.buyer, await createPartnerEvent(seller.partnerId, 'lcdc standard', [{ name: 'Standard', price: 10_000, total: 10 }]), [['Standard', 1]]);
        const net = p.payment.net_event_village_revenue;
        const rows = await commissionsOf(p.payment.id);
        assert.deepEqual([Number(originalOf(rows, 'BUYER', 'N1').commission_rate), Number(originalOf(rows, 'BUYER', 'N2').commission_rate)], [5, 2]);
        assert.equal(cents(originalOf(rows, 'BUYER', 'N2').amount), await dbRound(net, 2));
    });

    test('abonnement payé par une partenaire filleule d’un Ambassadeur : niveau 2 à 2 % (annexe B inchangée)', async () => {
        const seller = await newPartner('lcdc-abo');
        const n1 = await newBuyer('lcdc-abo-n1', { firstName: 'Ousmane', lastName: 'Sarr' });
        const n2 = await newBuyer('lcdc-abo-n2', { firstName: 'Fatou', lastName: 'Sow' });
        await relate(n2, n1, 'CLIENT_TO_CLIENT', { n1: 5, n2: 2 });
        await relate(n1, seller as unknown as Buyer, 'CLIENT_TO_CLIENT', { n1: 7, n2: 2 }, 'AMBASSADEUR');
        const { POST: create } = (await importModule('../../app/api/payments/create/route')) as { POST: Handler };
        const res = await create(jsonRequest('/api/payments/create', 'POST', seller.accessToken, {
            targetType: 'SUBSCRIPTION', targetId: plans.PLAIN, operator: 'WAVE', payerPhone: seller.phone9, legal: LEGAL_OK,
        }));
        const body = (await res.json()) as Row;
        assert.equal(res.status, 201, `paiement de l’abonnement : ${JSON.stringify(body)}`);
        const pending = await paymentById(String(body.payment_id));
        providerSays(pending, 'SUCCESS');
        assert.equal((await deliverWebhook(pending)).status, 200);
        const pay = await paymentById(pending.id);
        assert.equal(pay.status, 'SUCCESS');
        const rows = await commissionsOf(pay.id);
        assert.deepEqual([Number(originalOf(rows, 'BUYER', 'N1').commission_rate), Number(originalOf(rows, 'BUYER', 'N2').commission_rate)], [7, 2], JSON.stringify(rows.map(brief)));
    });

    test('jamais rétroactif : la migration ne touche ni les commissions ni le grand livre (seule la grille change)', () => {
        const sql = fs.readFileSync(path.join(MIGRATIONS, '20270210000002_lcdc_ambassadeur.sql'), 'utf8');
        const outside = sql.replace(/CREATE OR REPLACE FUNCTION[\s\S]*?\n\$\$;/g, '');
        assert.doesNotMatch(outside, /\b(UPDATE|DELETE\s+FROM|INSERT\s+INTO|TRUNCATE)\s+(public\.)?(referral_commissions|finance_ledger)\b/i);
        assert.match(outside, /UPDATE public\.referral_config SET rate_n2_ticket = 3\.00/);
    });
});

// ── E. Acompte en montant fixe ─────────────────────────────────────────────

describe('E. acompte de commande en montant fixe', () => {
    let partner: TestPartner;
    let client: Buyer;
    let shop: string;

    async function settings(p: Row): Promise<Row> {
        const { data, error } = await service.rpc('order_venue_settings_set', { p: { actor_id: partner.userId, venue_id: shop, ...p } });
        assert.equal(error, null, error?.message);
        return data as Row;
    }

    before(async () => {
        partner = await newPartner('lcdc-acompte');
        client = await newBuyer('lcdc-acompte-client');
        shop = await newShop(partner, { depositAllowed: true, depositPercent: 40 });
    });

    test('réglages : montant entier > 0, jamais avec un pourcentage ; choisir l’un efface l’autre', async () => {
        assert.equal((await settings({ deposit_amount: 2_000, deposit_percent: 30 })).code, 'INVALID_DEPOSIT');
        assert.equal((await settings({ deposit_amount: 0 })).code, 'INVALID_DEPOSIT_AMOUNT');
        assert.equal((await settings({ deposit_amount: 1_500.5 })).code, 'INVALID_DEPOSIT_AMOUNT');
        const r = await settings({ deposit_amount: 2_000 });
        assert.deepEqual([r.ok, r.deposit_amount, r.deposit_percent], [true, 2_000, null], JSON.stringify(r));
        const pct = await settings({ deposit_percent: 30 });
        assert.deepEqual([pct.deposit_amount, pct.deposit_percent], [null, 30]);
        const back = await settings({ deposit_amount: 2_000 });
        assert.deepEqual([back.deposit_amount, back.deposit_percent], [2_000, null]);
        const res = await callRoute('../../app/api/partner/venues/[id]/orders/route', 'PATCH', `/api/partner/venues/${shop}/orders`, partner.accessToken, { depositAmount: 0 }, { id: shop });
        assert.deepEqual([res.status, res.body.code], [400, 'INVALID_DEPOSIT_AMOUNT'], show(res));
        const { data: menu } = await service.rpc('order_venue_menu', { p_venue_id: shop });
        const ordering = (menu as Row).ordering as Row;
        assert.deepEqual([ordering.deposit_amount, ordering.deposit_percent], [2_000, null], 'menu : montant fixe servi');
    });

    test('devis : 2 000 F au départ, solde 3 000 F ; paiement, puis solde payé : tout réglé, grand livre de chaque paiement', async () => {
        await releaseUnpaid(client.userId);
        const dish = await newProduct(partner, shop, { price: 5_000 });
        const quote = await callRoute('../../app/api/orders/quote/route', 'POST', '/api/orders/quote', client.accessToken, orderBody(shop, [{ productId: dish, quantity: 1 }], { payment: 'ACOMPTE' }));
        assert.equal(quote.status, 200, show(quote));
        const qq = quote.body.quote as Row;
        assert.deepEqual([qq.payment, qq.depositPercent, qq.depositAmount, qq.depositCoversTotal, qq.balanceDue], ['ACOMPTE', null, 2_000, false, 3_000], show(quote));
        const id = await placed(client, orderBody(shop, [{ productId: dish, quantity: 1 }], { payment: 'ACOMPTE' }));
        const placedRow = await order(id);
        assert.deepEqual([placedRow.payment_type, placedRow.deposit_percent, n(placedRow.first_goods), n(placedRow.goods_total)], ['ACOMPTE', null, 2_000, 5_000]);
        const first = await payOrder(client, id);
        assert.equal(n(first.amount), 2_000 + n(placedRow.first_fee), 'acompte fixe + ses frais de service');
        assert.equal(n((first as unknown as Row).facial_amount), 2_000);
        assert.equal(n((await order(id)).paid_goods), 2_000);
        assert.equal((await partnerAct(partner, id, { action: 'ACCEPTER' })).status, 200);
        const second = await payOrder(client, id, { part: 'SOLDE' });
        assert.equal(n((second as unknown as Row).facial_amount), 3_000, 'solde = total − acompte');
        const o = await order(id);
        assert.deepEqual([n(o.paid_goods), n(o.balance_amount), o.payment_status], [5_000, 0, 'SUCCESS']);
        assert.ok(await ledgerOfPayment(first.id) > 0 && await ledgerOfPayment(second.id) > 0, 'chaque paiement au grand livre');
    });

    test('annulation par le client avant la préparation : l’acompte fixe rendu en entier, vente reprise au grand livre', async () => {
        await releaseUnpaid(client.userId);
        const dish = await newProduct(partner, shop, { price: 6_000 });
        const id = await placed(client, orderBody(shop, [{ productId: dish, quantity: 1 }], { payment: 'ACOMPTE' }));
        const pay = await payOrder(client, id);
        assert.equal(n((pay as unknown as Row).facial_amount), 2_000);
        assert.equal((await partnerAct(partner, id, { action: 'ACCEPTER' })).status, 200);
        const cancel = await callRoute('../../app/api/orders/[id]/cancel/route', 'POST', `/api/orders/${id}/cancel`, client.accessToken, {}, { id });
        assert.equal(cancel.status, 200, show(cancel));
        const refunds = await refundsOfOrder(id);
        assert.deepEqual(refunds.map((r) => [n(r.amount), n(r.facial_part)]), [[n(pay.amount), 2_000]], 'tout ce qui a été payé est rendu');
        const o = await order(id);
        assert.deepEqual([o.order_state, n(o.refunded_amount)], ['ANNULEE_CLIENT', n(pay.amount)]);
        assert.equal(await ledgerOfPayment(pay.id), 0, 'vente reprise au grand livre');
    });

    test('montant au moins égal au total : paiement entier (deposit_covers_total), aucun solde', async () => {
        await releaseUnpaid(client.userId);
        const small = await newProduct(partner, shop, { price: 1_500 });
        const r = await orderRpc(client, orderBody(shop, [{ productId: small, quantity: 1 }], { payment: 'ACOMPTE' }));
        assert.equal(r.ok, true, JSON.stringify(r));
        const o = await order(String(r.order_id));
        assert.deepEqual([o.payment_type, n(o.first_goods), n(o.goods_total), o.deposit_percent], ['INTEGRAL', 1_500, 1_500, null]);
        const { orderInput } = await import('../../lib/orders/booking');
        const { data: q } = await service.rpc('order_quote', { p: orderInput(client.userId, orderBody(shop, [{ productId: small, quantity: 1 }], { payment: 'ACOMPTE' })) });
        assert.deepEqual([(q as Row).payment, (q as Row).deposit_covers_total, n((q as Row).balance_due)], ['INTEGRAL', true, 0], JSON.stringify(q));
    });
});

// ── F. Guichet : Wave et Orange Money directs ──────────────────────────────

describe('F. Wave et Orange Money directs au guichet', () => {
    test('chaque moyen : paiement hors plateforme, sans frais ; seules les espèces entrent dans la caisse ; détail par moyen = total', async () => {
        const partner = await newPartner('lcdc-guichet');
        const ev = await createTimedEvent(partner.partnerId, 'lcdc guichet', [{ name: 'Standard', price: 3_000, total: 40 }]);
        const seller = await newController(partner, ev.eventId, { canAcceptCash: true, label: 'lcdc-guichet' });
        assert.equal((await openShift(seller, ev.eventId)).status, 200);
        const { data: shift } = await service.from('controller_shifts').select('id').eq('controller_id', seller.userId).eq('event_id', ev.eventId).eq('status', 'OUVERT').single();
        const shiftId = String(shift!.id);
        const sell = async (method: string | undefined, quantity: number) => {
            const { POST } = (await importModule('../../app/api/controller/counter-sale/route')) as { POST: Handler };
            const res = await POST(authed('/api/controller/counter-sale', 'POST', seller, { eventId: ev.eventId, items: [{ categoryId: ev.categories.Standard.id, quantity }], ...(method ? { method } : {}) },
                { 'idempotency-key': randomUUID() }));
            return { status: res.status, body: (await res.json()) as Row };
        };
        await withAccessSettings({ 'access.counter_sale_enabled': true }, async () => {
            const cash = await sell(undefined, 1);
            assert.equal(cash.status, 200, JSON.stringify(cash.body));
            assert.equal(Number((await shiftRow(shiftId)).expected_cash_total), 3_000, 'espèces : caisse + 3 000');
            const wave = await sell('WAVE_DIRECT', 2);
            assert.equal(wave.status, 200, JSON.stringify(wave.body));
            const om = await sell('OM_DIRECT', 1);
            assert.equal(om.status, 200, JSON.stringify(om.body));
            assert.equal(Number((await shiftRow(shiftId)).expected_cash_total), 3_000, 'Wave et Orange Money : caisse en espèces inchangée');
            const bad = await sell('CARTE', 1);
            assert.equal(bad.status, 400, JSON.stringify(bad.body));
            for (const [sale, method, amount] of [[wave, 'WAVE_DIRECT', 6_000], [om, 'OM_DIRECT', 3_000]] as const) {
                const p = await paymentById(String(sale.body.payment_id)) as unknown as Row;
                assert.deepEqual([p.is_platform_payment, p.status, p.offline_payment_method, p.payment_method, Number(p.amount), p.shift_id], [false, 'SUCCESS', method, method, amount, shiftId]);
                for (const k of ['service_fee', 'aggregator_fee', 'net_event_village_revenue']) assert.equal(Number(p[k] ?? 0), 0, `${method} : ${k} = 0`);
                const { data: led } = await service.from('finance_ledger').select('id').eq('payment_id', p.id as string);
                assert.deepEqual(led, [], `${method} : aucune écriture au grand livre`);
            }
        });
        const { data: byMethod, error } = await service.rpc('partner_offline_sales_by_method', { p_partner_id: partner.partnerId, p_event_id: ev.eventId });
        assert.equal(error, null, error?.message);
        assert.deepEqual((byMethod as Row[]).map((r) => [r.method, Number(r.tickets), Number(r.amount)]), [['ESPECES', 1, 3_000], ['WAVE_DIRECT', 2, 6_000], ['OM_DIRECT', 1, 3_000]]);
        const { data: summary } = await service.rpc('finance_partner_summary', { p_partner_id: partner.partnerId, p_event_id: ev.eventId });
        assert.equal(Number((summary as Row).cash_sales), 12_000, 'somme des moyens = ventes hors plateforme de la synthèse');
        // Pilotage (onglet Caisse) : la caisse ne compte que les espèces, égales au total attendu ; Wave et Orange Money à part
        const { data: cashTab, error: cashErr } = await service.rpc('pilotage_compute_cash', { p_event: ev.eventId });
        assert.equal(cashErr, null, cashErr?.message);
        const tab = cashTab as { shifts: Row[]; totals: Row };
        const mine = tab.shifts.find((x) => x.id === shiftId)!;
        assert.deepEqual([Number(mine.cash_collected), Number(mine.expected), Number(mine.other_collected), Number(mine.counter_amount)], [3_000, 3_000, 9_000, 12_000]);
        assert.deepEqual([Number(tab.totals.cash_collected), Number(tab.totals.other_collected)], [3_000, 9_000]);
    });
});

// ── G. Synthèse du client ──────────────────────────────────────────────────

describe('G. synthèse du client', () => {
    test('dépenses du mois et de l’année, sorties (billet scanné), commissions ; compte de la session seulement', async () => {
        const buyer = await newBuyer('lcdc-synthese');
        const partner = await newPartner('lcdc-synthese-org');
        const ev = await createTimedEvent(partner.partnerId, 'lcdc synthèse', [{ name: 'Standard', price: 4_000, total: 20 }]);
        const p = await buyConfirmed(buyer, ev, [['Standard', 1]]);
        const read = async (who: Buyer) => {
            const { GET } = (await importModule('../../app/api/account/activity/route')) as { GET: Handler };
            const res = await GET(new NextRequest(`${BASE_URL}/api/account/activity?user=${randomUUID()}`, { headers: { authorization: `Bearer ${who.accessToken}` } }));
            return { status: res.status, body: (await res.json()) as Row };
        };
        const first = await read(buyer);
        assert.equal(first.status, 200, JSON.stringify(first.body));
        const a = first.body.activity as Row;
        assert.deepEqual([a.spentMonth, a.spentYear, a.outingsYear, a.commissionsEarned, a.commissionsAvailable],
            [Number(p.payment.amount), Number(p.payment.amount), 0, 0, 0], JSON.stringify(a));
        const controller = await newController(partner, ev.eventId, { label: 'lcdc-synthese' });
        const scanned = await scan(controller, { eventId: ev.eventId, payload: await ticketPayload(String(p.tickets[0].id)) });
        assert.equal(scanned.status, 200, JSON.stringify(scanned.body));
        assert.equal(((await read(buyer)).body.activity as Row).outingsYear, 1, 'une sortie cette année');
        const other = await newBuyer('lcdc-synthese-autre');
        assert.deepEqual((await read(other)).body.activity, { spentMonth: 0, spentYear: 0, outingsYear: 0, commissionsEarned: 0, commissionsAvailable: 0, year: a.year },
            'un paramètre ne désigne jamais un autre compte');
        const anon = await (async () => {
            const { GET } = (await importModule('../../app/api/account/activity/route')) as { GET: Handler };
            return (await GET(new NextRequest(`${BASE_URL}/api/account/activity`))).status;
        })();
        assert.equal(anon, 401);
    });
});

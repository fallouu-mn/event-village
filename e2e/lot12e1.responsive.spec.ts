/**
 * Lot 12e-1 — statistiques des commandes, de bout en bout sur le serveur construit (job « responsive » de la CI : nom en
 * « …responsive.spec.ts ») : partenaire (vue d'ensemble, plats, heures de pointe, livreurs) et administration (vue
 * d'ensemble filtrée, établissements à surveiller), téléphone (390 px) et ordinateur (1 440 px), clair et sombre.
 *
 * Données propres au spec (la graine de démonstration n'est pas touchée) : deux établissements neufs de la partenaire de
 * démonstration « organisateur » (session déjà préparée), validés, ouverts 24 h sur 24 ; des plats ; un livreur actif
 * (compte neuf) ; des commandes RÉELLES (fonctions en base : commande, paiement en ligne créé et confirmé sans opérateur,
 * étapes, remise contre le code, refus, annulation, sans réponse), puis étalées sur les 30 derniers jours (et quelques-unes
 * sur la période précédente) par une écriture LOCALE de la base (heures des commandes et des écritures du grand livre ;
 * SUPABASE_DB_URL de .env.e2e, hôte local vérifié). Les écrans sont filtrés sur ces établissements : les commandes des
 * autres specs de la partenaire de démonstration n'y entrent pas.
 *
 * Interrupteur : features.orders_enabled par le compteur partagé e2e/support/orders-service.ts, sous le verrou des
 * services (groupe « services »).
 * AUCUNE connexion dans le spec (quota de connexions par adresse du job) : sessions préparées « organisateur » (partenaire)
 * et « fumee-superadmin » (administration) ; une seule session par compte.
 * Pour chaque thème et chaque largeur : contrôle responsive (0 défaut bloquant) et capture.
 * Captures : .e2e-captures/captures-responsive/l12e1-<écran>__<largeur>__<thème>.jpg (publiées sur ci-results).
 */
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { Client } from 'pg';
import type { Browser, BrowserContext, Page, TestInfo } from '@playwright/test';
import { test, expect, projectContextOptions, type ThemeKey } from './support/fixtures';
import { E2E_OUTPUT_DIR, readDemoIds } from './support/demo-ids';
import { createClientAccount, rpcOk, serviceClient, userIdByEmail, type ControllerAccount } from './support/service';
import { runResponsiveChecks } from './support/responsive-checks';
import { requireStorageState } from './support/accounts';
import { openOrdersService, releaseOrdersService } from './support/orders-service';
import { e2eConfig } from './support/env';
import { FIXTURE_USERS } from '../tests/helpers/fixture-data';

test.describe.configure({ mode: 'serial' });

const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
const THEMES: ReadonlyArray<{ key: ThemeKey; scheme: 'light' | 'dark' }> = [{ key: 'clair', scheme: 'light' }, { key: 'sombre', scheme: 'dark' }];
const WIDTHS = [
    { width: 390, height: 844, phone: true },
    { width: 1440, height: 900, phone: false },
] as const;
const STAMP = randomUUID().slice(0, 6);
const ALWAYS_OPEN = [1, 2, 3, 4, 5, 6, 7].map((weekday) => ({ weekday, opens_at: '00:00', closes_at: '24:00' }));
const WHO = 'lot12e1';

interface Seeded { venueId: string; venue2Id: string; partnerId: string; venueName: string; venue2Name: string }

async function settle(page: Page): Promise<void> {
    await page.evaluate(() => document.fonts.ready.then(() => true));
    await page.waitForLoadState('networkidle', { timeout: 3_000 }).catch(() => undefined);
    await page.evaluate(() => new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); }));
    await page.waitForTimeout(400); // fin des transitions (≤ 300 ms)
}

async function shot(page: Page, name: string, width: number, theme: ThemeKey, full = true): Promise<void> {
    fs.mkdirSync(SHOTS, { recursive: true });
    await page.screenshot({ path: path.join(SHOTS, `l12e1-${name}__${width}__${theme}.jpg`), type: 'jpeg', quality: 80, caret: 'hide', scale: 'css', fullPage: full });
}

async function checkLayout(page: Page, width: number, phone: boolean, label: string): Promise<void> {
    const r = await runResponsiveChecks(page, { width, phone });
    expect(r.blocking, `${label} (${width} px) : défauts bloquants\n${r.blocking.join('\n')}`).toEqual([]);
}

async function themedContext(browser: Browser, testInfo: TestInfo, scheme: 'light' | 'dark', storageState?: string): Promise<BrowserContext> {
    const context = await browser.newContext({ ...projectContextOptions(testInfo), colorScheme: scheme, ...(storageState ? { storageState } : {}) });
    await context.addInitScript((value: string) => {
        try { window.localStorage.setItem('ev-theme', value); } catch { /* document opaque */ }
        document.cookie = `ev-theme=${value}; path=/`;
    }, scheme);
    return context;
}

async function title(page: Page, name: string): Promise<void> {
    await expect(page.getByRole('heading', { level: 1, name, exact: true }).first()).toBeVisible({ timeout: 30_000 });
}

/** Écritures LOCALES de la base (horloge des tests), dans une transaction : hôte local vérifié, drapeau des fonctions de commande posé. */
async function localSql(statements: Array<[string, unknown[]]>): Promise<void> {
    e2eConfig();
    const url = process.env.SUPABASE_DB_URL;
    if (!url) throw new Error('[l12e1] SUPABASE_DB_URL absent de .env.e2e : commandes impossibles à étaler dans le temps');
    const host = new URL(url).hostname;
    if (!['localhost', '127.0.0.1', '::1'].includes(host)) throw new Error(`[l12e1] SUPABASE_DB_URL non locale (${host})`);
    const c = new Client({ connectionString: url, application_name: 'ev-e2e-l12e1' });
    await c.connect();
    try {
        await c.query('BEGIN');
        await c.query(`SELECT set_config('event_village.order_flow', 'on', true)`);
        // Lot « Légal B » (G26, modification signalée au rapport) : grand livre en lecture seule ; l'antidatage des écritures
        // de démonstration (created_at seulement) passe par ce réglage de la transaction
        await c.query(`SELECT set_config('event_village.ledger_backdate', 'on', true)`);
        for (const [text, params] of statements) await c.query(text, params);
        await c.query('COMMIT');
    } finally {
        await c.end();
    }
}

/** Plan d'une commande : jours avant aujourd'hui, heure de réception (Dakar = UTC), et ce qui lui arrive. */
type Fate = 'retrait' | 'livraison' | 'livraison-especes' | 'sur-place' | 'refus' | 'annulee' | 'sans-reponse';
interface Planned { days: number; hour: number; minute: number; fate: Fate; items: Array<[string, number]>; late?: boolean }

async function seed(superadmin: string): Promise<Seeded> {
    const demo = readDemoIds().accounts;
    const owner = demo.organisateur;
    const service = serviceClient();
    const { data: fiche, error: fErr } = await service.from('partners').select('id, status').eq('user_id', owner.userId).order('created_at').limit(1).maybeSingle();
    if (fErr || !fiche || fiche.status !== 'VALIDE') throw new Error(`[l12e1] fiche de organisateur : ${fErr?.message ?? String(fiche?.status)}`);

    const newVenue = async (name: string, modes: string[]): Promise<string> => {
        const { data: venue, error } = await service.from('venues').insert({
            partner_id: fiche.id, kind: 'RESTAURANT', name, address: 'Rue 6, Médina', city: 'Dakar', latitude: 14.68, longitude: -17.45, confirmation_mode: 'AUTO',
        }).select('id').single();
        if (error || !venue) throw new Error(`[l12e1] établissement : ${error?.message}`);
        const id = String(venue.id);
        await rpcOk('venue_hours_set', { actor_id: owner.userId, venue_id: id, hours: ALWAYS_OPEN });
        await rpcOk('venue_validation_decide', { actor_id: superadmin, venue_id: id, decision: 'VALIDER', reason: null });
        await rpcOk('order_venue_settings_set', {
            actor_id: owner.userId, venue_id: id, orders_open: true, modes, deposit_allowed: false, deposit_percent: null, pay_on_handover: true, prep_minutes: 20,
        });
        return id;
    };
    const venueName = `Chez Fatou ${STAMP}`;
    const venue2Name = `Le Fromager ${STAMP}`;
    const venueId = await newVenue(venueName, ['LIVRAISON', 'RETRAIT', 'SUR_PLACE']);
    const venue2Id = await newVenue(venue2Name, ['RETRAIT', 'SUR_PLACE']);
    const zone = await rpcOk('order_delivery_zone_set', { actor_id: owner.userId, venue_id: venueId, name: 'Médina – Fass', fee: 1_000, min_order: 0 });
    const zoneId = String((zone.zone as Record<string, unknown>).id);
    const save = async (venue: string, name: string, price: number): Promise<string> => {
        const r = await rpcOk('order_product_save', { actor_id: owner.userId, product_id: null, fields: { venue_id: venue, name, description: `${name}, fait maison.`, price } });
        return String((r.product as Record<string, unknown>).id);
    };
    const yassa = await save(venueId, 'Yassa poulet', 3_500);
    const thieb = await save(venueId, 'Thiéboudienne', 4_500);
    const mafe = await save(venueId, 'Mafé bœuf', 4_000);
    const bissap = await save(venueId, 'Bissap maison', 1_000);
    const pastels = await save(venueId, 'Pastels au thon', 2_000);
    await save(venueId, 'Soupe kandja', 3_000); // jamais commandée
    const dibi = await save(venue2Id, 'Dibi agneau', 5_000);

    const courier = await createClientAccount(`l12e1-livreur-${STAMP}`);
    const inv = await rpcOk('order_courier_invite', { actor_id: owner.userId, phone: courier.phone });
    await rpcOk('order_courier_respond', { actor_id: courier.userId, invitation_id: inv.invitation_id, accept: true });
    const buyers: ControllerAccount[] = [];
    for (const k of ['a', 'b', 'c', 'd', 'e']) buyers.push(await createClientAccount(`l12e1-${k}-${STAMP}`));

    const line = (productId: string, quantity: number) => ({ product_id: productId, quantity, option_ids: [] });
    const act = async (orderId: string, action: string, extra: Record<string, unknown> = {}) =>
        rpcOk('order_partner_action', { order_id: orderId, actor_id: owner.userId, action, ...extra });
    const pay = async (who: ControllerAccount, orderId: string): Promise<void> => {
        const suffix = `${Date.now()}-${randomUUID().slice(0, 8)}`;
        const created = await rpcOk('order_payment_create', {
            client_id: who.userId, order_id: orderId, operator: 'WAVE', payer_phone: who.local, transaction_id: `TX-EV-${suffix}`, external_order_id: `ORD-EV-${suffix}`,
        });
        const { data, error } = await service.rpc('order_payment_confirm', { p_payment_id: created.payment_id, p_source: 'E2E_L12E1' });
        if (error || (data as Record<string, unknown> | null)?.result !== 'CONFIRMED') throw new Error(`[l12e1] paiement : ${error?.message ?? JSON.stringify(data)}`);
    };

    const plan: Planned[] = [];
    const lunch = [12, 13, 12, 13, 14];
    const dinner = [20, 20, 21, 19, 20, 21];
    const fates: Fate[] = ['retrait', 'livraison-especes', 'sur-place', 'retrait', 'livraison', 'retrait', 'sur-place', 'livraison-especes', 'retrait', 'refus',
        'livraison', 'retrait', 'sur-place', 'livraison-especes', 'annulee', 'retrait', 'livraison', 'sur-place', 'retrait', 'livraison-especes', 'refus', 'retrait',
        'sur-place', 'livraison', 'retrait', 'livraison-especes'];
    const baskets: Array<Array<[string, number]>> = [
        [[yassa, 2], [bissap, 2]], [[thieb, 1]], [[mafe, 1], [bissap, 1]], [[yassa, 1]], [[thieb, 2], [pastels, 1]], [[yassa, 1], [pastels, 2]],
        [[mafe, 2]], [[thieb, 1], [bissap, 1]], [[yassa, 3]], [[pastels, 1]],
    ];
    // 42 commandes sur les 28 derniers jours, regroupées (certains jours plus chargés), midi et soir
    const days = [1, 1, 1, 2, 3, 4, 4, 5, 6, 7, 7, 8, 8, 8, 9, 10, 11, 11, 12, 13, 14, 14, 14, 15, 16, 17, 18, 18, 19, 20, 21, 21, 21, 22, 23,
        24, 25, 25, 26, 27, 28, 28];
    days.forEach((day, i) => {
        const evening = i % 3 !== 1;
        plan.push({
            days: day, hour: evening ? dinner[i % dinner.length] : lunch[i % lunch.length], minute: (i * 13) % 60, fate: fates[i % fates.length],
            items: baskets[i % baskets.length], late: i % 6 === 4,
        });
    });
    // Période précédente (31 à 50 jours) : quelques commandes pour la comparaison
    for (let i = 0; i < 8; i += 1) plan.push({ days: 31 + i * 2, hour: i % 2 ? 13 : 20, minute: 10, fate: i % 2 ? 'sur-place' : 'retrait', items: baskets[i % baskets.length] });

    const placed: Array<{ id: string; p: Planned; venue: string }> = [];
    for (const [i, p] of plan.entries()) {
        const who = buyers[i % buyers.length];
        const online = p.fate === 'retrait' || p.fate === 'livraison' || p.fate === 'refus' || p.fate === 'annulee';
        const delivery = p.fate.startsWith('livraison');
        const mode = delivery ? { mode: 'LIVRAISON', zone_id: zoneId, address: 'Villa 7, rue 10 Médina', phone: who.local }
            : p.fate === 'sur-place' ? { mode: 'SUR_PLACE', onsite_label: 'Table 3', phone: who.local } : { mode: 'RETRAIT', phone: who.local };
        const r = await rpcOk('order_create', { client_id: who.userId, venue_id: venueId, payment: online ? 'INTEGRAL' : 'DIFFERE', items: p.items.map(([id, q]) => line(id, q)), ...mode });
        const id = String(r.order_id);
        if (online) await pay(who, id);
        if (p.fate === 'refus') {
            await act(id, 'REFUSER', { reason: 'Plus de poisson ce soir, désolée' });
        } else if (p.fate === 'annulee') {
            await rpcOk('order_cancel', { order_id: id, actor_id: who.userId, origin: 'CLIENT', reason: 'Je me suis trompé d’adresse' });
        } else {
            await act(id, 'ACCEPTER');
            await act(id, 'PREPARER');
            const ready = await act(id, 'PRETE');
            if (delivery) {
                await act(id, 'CONFIER', { courier_id: courier.userId });
                const left = await rpcOk('order_courier_action', { order_id: id, actor_id: courier.userId, action: 'EN_ROUTE', minutes: 15 });
                await rpcOk('order_courier_action', { order_id: id, actor_id: courier.userId, action: 'REMETTRE', code: left.handover_code, balance_received: !online });
            } else if (p.fate === 'sur-place') {
                await act(id, 'REMETTRE', { balance_received: true });
            } else {
                await act(id, 'REMETTRE', { code: ready.handover_code, balance_received: !online });
            }
        }
        placed.push({ id, p, venue: venueId });
    }
    // Second établissement : 6 commandes, dont 3 sans réponse (signalé « à surveiller »)
    for (let i = 0; i < 6; i += 1) {
        const who = buyers[i % buyers.length];
        const r = await rpcOk('order_create', { client_id: who.userId, venue_id: venue2Id, payment: 'DIFFERE', mode: 'SUR_PLACE', onsite_label: 'Comptoir', phone: who.local, items: [line(dibi, 1)] });
        const id = String(r.order_id);
        const p: Planned = { days: 2 + i * 3, hour: 19 + (i % 3), minute: 5, fate: i < 3 ? 'sans-reponse' : 'sur-place', items: [] };
        if (i >= 3) {
            for (const a of ['ACCEPTER', 'PREPARER', 'PRETE']) await act(id, a);
            await act(id, 'REMETTRE', { balance_received: true });
        } else {
            await localSql([[`UPDATE public.orders SET response_due_at = now() - interval '1 minute' WHERE id = $1`, [id]]]);
        }
        placed.push({ id, p, venue: venue2Id });
    }
    const tick = await service.rpc('order_tick');
    if (tick.error) throw new Error(`[l12e1] order_tick : ${tick.error.message}`);

    // Étalement dans le temps : heures des commandes, des écritures du grand livre et des remboursements
    const today = new Date().toISOString().slice(0, 10);
    for (const { id, p } of placed) {
        const day = new Date(Date.parse(`${today}T00:00:00Z`) - p.days * 86_400_000).toISOString().slice(0, 10);
        const at = `${day}T${String(p.hour).padStart(2, '0')}:${String(p.minute).padStart(2, '0')}:00+00:00`;
        await localSql([
            [`UPDATE public.orders SET
                  received_at = $2::timestamptz, created_at = $2::timestamptz - interval '2 minutes', scheduled_for = $2::timestamptz + interval '35 minutes',
                  response_due_at = $2::timestamptz + interval '15 minutes',
                  accepted_at = CASE WHEN accepted_at IS NOT NULL THEN $2::timestamptz + interval '3 minutes' END,
                  preparing_at = CASE WHEN preparing_at IS NOT NULL THEN $2::timestamptz + interval '5 minutes' END,
                  ready_at = CASE WHEN ready_at IS NOT NULL THEN $2::timestamptz + interval '24 minutes' END,
                  en_route_at = CASE WHEN en_route_at IS NOT NULL THEN $2::timestamptz + interval '26 minutes' END,
                  handed_over_at = CASE WHEN handed_over_at IS NOT NULL THEN $2::timestamptz + CASE WHEN $3 THEN interval '58 minutes' ELSE interval '41 minutes' END END,
                  onsite_recorded_at = CASE WHEN onsite_recorded_at IS NOT NULL THEN $2::timestamptz + interval '41 minutes' END,
                  closed_at = CASE WHEN closed_at IS NOT NULL THEN $2::timestamptz + interval '60 minutes' END
                WHERE id = $1`, [id, at, p.late === true]],
            [`UPDATE public.finance_ledger SET created_at = $2::timestamptz + CASE WHEN entry_type = 'VENTE' THEN interval '1 minute' ELSE interval '20 minutes' END
                WHERE payment_id IN (SELECT py.id FROM public.payments py WHERE py.order_id = $1)`, [id, at]],
            [`UPDATE public.refunds SET created_at = $2::timestamptz + interval '20 minutes'
                WHERE payment_id IN (SELECT py.id FROM public.payments py WHERE py.order_id = $1)`, [id, at]],
        ]);
    }
    // Espèces de la première livraison payée à la remise : remises au restaurant (heure de la remise + 2 h) ; les autres
    // restent à remettre (order_cash_remit remet tout d'un livreur d'un coup : écriture locale pour un état mixte)
    const firstCash = placed.find((x) => x.p.fate === 'livraison-especes');
    if (firstCash) {
        await localSql([[`UPDATE public.orders SET cash_remitted_at = handed_over_at + interval '2 hours', cash_remitted_by = $2 WHERE id = $1`, [firstCash.id, owner.userId]]]);
    }
    return { venueId, venue2Id, partnerId: String(fiche.id), venueName, venue2Name };
}

let seeded: Seeded | null = null;
let superadmin = '';

test.beforeEach(async ({ servicesLock }) => { await servicesLock.enter('services'); });

for (const theme of THEMES) {
    test(`statistiques des commandes : partenaire et administration · ${theme.key} (390 et 1 440 px)`, async ({ browser }, testInfo) => {
        test.setTimeout(900_000);
        superadmin ||= await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email);
        const who = `${WHO} (${theme.key})`;
        await openOrdersService(who, superadmin);
        try {
            seeded ??= await seed(superadmin);
            const d = seeded;
            const base = `periode=30j&etablissement=${d.venueId}`;

            // ── Partenaire ─────────────────────────────────────────────────────────────────────────────────────
            const org = await themedContext(browser, testInfo, theme.scheme, requireStorageState('organisateur'));
            const op = await org.newPage();
            for (const w of WIDTHS) {
                await op.setViewportSize({ width: w.width, height: w.height });
                await op.goto(`/partner/orders/stats?${base}`, { waitUntil: 'load' });
                await title(op, 'Statistiques des commandes');
                await expect(op.getByTestId('chiffre-ventes')).toBeVisible({ timeout: 30_000 });
                await expect(op.getByTestId('stats-courbe')).toBeVisible();
                await expect(op.getByTestId('stats-periode-texte')).toContainText(d.venueName);
                await expect(op.getByTestId('stats-conseils')).toBeVisible();
                await settle(op);
                await checkLayout(op, w.width, w.phone, 'vue d’ensemble');
                await shot(op, 'partenaire-ensemble', w.width, theme.key);

                await op.goto(`/partner/orders/stats?${base}&vue=plats`, { waitUntil: 'load' });
                await expect(op.getByTestId('stats-plats')).toBeVisible({ timeout: 30_000 });
                await expect(op.getByTestId('stats-plats').getByText('Yassa poulet').first()).toBeVisible();
                await expect(op.getByTestId('stats-invendus').getByText('Soupe kandja')).toBeVisible();
                await settle(op);
                await checkLayout(op, w.width, w.phone, 'plats');
                await shot(op, 'partenaire-plats', w.width, theme.key);

                await op.goto(`/partner/orders/stats?${base}&vue=heures`, { waitUntil: 'load' });
                await expect(op.getByTestId('stats-heures')).toBeVisible({ timeout: 30_000 });
                await expect(op.getByTestId('stats-heures').getByText(/^Votre heure la plus chargée : \S+ \d{1,2}\sh\.$/)).toBeVisible();
                await settle(op);
                await checkLayout(op, w.width, w.phone, 'heures de pointe');
                await shot(op, 'partenaire-heures', w.width, theme.key);

                await op.goto(`/partner/orders/stats?${base}&vue=livreurs`, { waitUntil: 'load' });
                await expect(op.getByTestId('stats-livreurs')).toBeVisible({ timeout: 30_000 });
                await settle(op);
                await checkLayout(op, w.width, w.phone, 'livreurs');
                await shot(op, 'partenaire-livreurs', w.width, theme.key);
            }
            await org.close();

            // ── Administration ─────────────────────────────────────────────────────────────────────────────────
            const adm = await themedContext(browser, testInfo, theme.scheme, requireStorageState('fumee-superadmin'));
            const ap = await adm.newPage();
            for (const w of WIDTHS) {
                await ap.setViewportSize({ width: w.width, height: w.height });
                await ap.goto(`/admin/orders/stats?periode=30j&partenaire=${d.partnerId}&etablissement=${d.venueId}`, { waitUntil: 'load' });
                await title(ap, 'Statistiques des commandes');
                await expect(ap.getByTestId('chiffre-commandes')).toBeVisible({ timeout: 30_000 });
                await expect(ap.getByTestId('stats-courbe')).toBeVisible();
                await settle(ap);
                await checkLayout(ap, w.width, w.phone, 'administration, vue d’ensemble');
                await shot(ap, 'admin-ensemble', w.width, theme.key);

                await ap.goto(`/admin/orders/stats?periode=30j&partenaire=${d.partnerId}&vue=surveiller`, { waitUntil: 'load' });
                const watch = ap.getByTestId('stats-surveiller');
                await expect(watch).toBeVisible({ timeout: 30_000 });
                // Tableau à partir de 1 280 px, cartes en dessous (DataList) : seul l'élément affiché compte
                await expect(ap.locator(`[data-testid="stats-surveiller"] :text("${d.venue2Name}") >> visible=true`).first()).toBeVisible();
                await expect(ap.locator('[data-testid="stats-surveiller"] :text("Beaucoup de commandes sans réponse") >> visible=true').first()).toBeVisible();
                await settle(ap);
                await checkLayout(ap, w.width, w.phone, 'établissements à surveiller');
                await shot(ap, 'admin-surveiller', w.width, theme.key);
            }
            await adm.close();
        } finally {
            await releaseOrdersService(who, superadmin);
        }
    });
}

/**
 * Lot 12e-1 — performance des statistiques des commandes sur une graine volumineuse (base LOCALE), dans UNE transaction
 * annulée à la fin : rien ne reste.
 *
 * Graine (sur un an, heures de Dakar réparties de 8 h à 23 h) : la partenaire mesurée a 2 établissements et 24 000 commandes
 * (≈ 66 par jour) ; 3 autres établissements d'une autre partenaire en ont 96 000 : 120 000 commandes en tout, 2 lignes par
 * commande (240 000 lignes), un paiement en ligne et son écriture VENTE au grand livre pour 60 % d'entre elles, un
 * remboursement (et sa reprise au grand livre) pour les refus, sans-réponse et annulations par l'établissement payés en ligne,
 * un signalement pour 1 %. Écriture en masse les déclencheurs utilisateur coupés (ALTER TABLE … DISABLE TRIGGER USER, dans la
 * transaction seulement ; contraintes CHECK et clés étrangères gardées), puis ANALYZE (statistiques du planificateur,
 * annulées avec la transaction).
 *
 * Mesures (médiane de 3 appels de la fonction en base, temps du serveur de base) : partenaire sur un an (tous les
 * établissements, un seul, relevé), partenaire sur 30 jours, administration sur un an (toute la plateforme, une partenaire,
 * relevé). Seuils larges (machine de CI partagée) : 3 s pour un écran de la partenaire, 6 s pour la plateforme entière ; les
 * temps réels sont imprimés ([PERF-L12E1]) et repris au rapport, avec les plans d'exécution des requêtes principales.
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { inRolledBackTransaction } from '../helpers/db';
import { assertLot12aInvariants } from '../helpers/lot12a-invariants';
import {
    newBuyer, newDeliveryZone, newPartner, newProduct, newShop, openOrdersService, type Buyer, type TestPartner,
} from './l12a-helpers';

let restore: () => Promise<void>;
let P: TestPartner;
let Q: TestPartner;
let client: Buyer;
let courier: Buyer;
let adminId: string;
const venues: { p: string[]; q: string[] } = { p: [], q: [] };
const zones: Record<string, string> = {};
const products: Record<string, string[]> = {};

before(async () => {
    restore = await openOrdersService();
    P = await newPartner('l12e1-perf');
    Q = await newPartner('l12e1-perf-q');
    client = await newBuyer('l12e1-perf-client');
    courier = await newBuyer('l12e1-perf-livreur', { firstName: 'Cheikh', lastName: 'Ba' });
    for (let i = 0; i < 2; i += 1) venues.p.push(await newShop(P, { payOnHandover: true }));
    for (let i = 0; i < 3; i += 1) venues.q.push(await newShop(Q, { payOnHandover: true }));
    for (const v of [...venues.p, ...venues.q]) {
        zones[v] = await newDeliveryZone(v, 1_000, 0, 'Médina');
        const owner = venues.p.includes(v) ? P : Q;
        products[v] = [];
        for (let k = 0; k < 8; k += 1) products[v].push(await newProduct(owner, v, { price: 1_000 + k * 500, name: `Plat perf ${k + 1}` }));
    }
    // Établissements sans aucune commande (fermés aux commandes) : la base du run complet en compte des dizaines (run 872),
    // cas où l'ancienne liste des filtres parcourait toutes les commandes pour chacun
    const { newVenue } = await import('./l11a-helpers');
    for (let i = 0; i < 30; i += 1) await newVenue(Q, {});
    const { service } = await import('./l12a-helpers');
    const admin = await newBuyer('l12e1-perf-admin');
    const { error } = await service.from('user_roles').upsert([{ user_id: admin.userId, role: 'SUPERADMIN' }], { onConflict: 'user_id,role' });
    assert.equal(error, null, error?.message);
    adminId = admin.userId;
});

after(async () => {
    await restore();
    await assertLot12aInvariants('l12e1-perf');
});

const TABLES = ['orders', 'order_items', 'payments', 'finance_ledger', 'refunds', 'order_issues'];
const median = (xs: number[]): number => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];

describe('Lot 12e-1 — performance sur un an', () => {
    test('120 000 commandes : chaque écran répond dans les seuils ; plans d’exécution imprimés', { timeout: 900_000 }, async () => {
        await inRolledBackTransaction(async (c) => {
            await c.query(`SET LOCAL statement_timeout = '300s'`);
            // Déclencheurs utilisateur coupés le temps de la graine (patron de tests/schema/pilotage-volume.test.ts : le rôle
            // postgres de la base locale n'est pas superutilisateur, session_replication_role lui est refusé) ; contraintes CHECK
            // et clés étrangères gardées ; rétablis avant la mesure
            for (const t of TABLES) await c.query(`ALTER TABLE public.${t} DISABLE TRIGGER USER`);
            const t0 = Date.now();
            // Établissements : [venue, partenaire, utilisateur propriétaire, nombre de commandes]
            const plan: Array<[string, string, string, number]> = [
                ...venues.p.map((v) => [v, P.partnerId, P.userId, 12_000] as [string, string, string, number]),
                ...venues.q.map((v) => [v, Q.partnerId, Q.userId, 32_000] as [string, string, string, number]),
            ];
            for (const [venue, partner, owner, count] of plan) {
                const prods = products[venue];
                // Commandes : un an, de 8 h à 23 h ; états et modes répartis ; montants cohérents (contraintes CHECK gardées)
                await c.query(`
                    WITH g AS (
                        SELECT i,
                               (date_trunc('day', now()) - make_interval(days => (random() * 364)::int)
                                 + make_interval(hours => 8 + (random() * 15)::int, mins => (random() * 59)::int)) AS at,
                               random() AS r1, random() AS r2, random() AS r3,
                               1 + (random() * 2)::int AS q1, 1 + (random() * 2)::int AS q2,
                               (random() * 7)::int AS p1, (random() * 7)::int AS p2
                          FROM generate_series(1, $1::int) AS i
                    ), o AS (
                        SELECT g.*, ($8::numeric[])[g.p1 + 1] * g.q1 + ($8::numeric[])[g.p2 + 1] * g.q2 AS items,
                               CASE WHEN g.r2 < 0.35 THEN 'LIVRAISON' WHEN g.r2 < 0.85 THEN 'RETRAIT' ELSE 'SUR_PLACE' END AS mode,
                               CASE WHEN g.r3 < 0.60 THEN 'INTEGRAL' ELSE 'DIFFERE' END AS pay,
                               CASE WHEN g.r1 < 0.80 THEN 'REMISE' WHEN g.r1 < 0.86 THEN 'ANNULEE_CLIENT' WHEN g.r1 < 0.90 THEN 'REFUSEE'
                                    WHEN g.r1 < 0.93 THEN 'SANS_REPONSE' WHEN g.r1 < 0.95 THEN 'NON_RETIREE' WHEN g.r1 < 0.97 THEN 'ANNULEE_PARTENAIRE'
                                    ELSE 'ANNULEE_EV' END AS st
                          FROM g
                    )
                    INSERT INTO public.orders (order_number, client_id, partner_id, venue_id, order_state, delivery_mode, payment_type, zone_id,
                                               subtotal, items_amount, delivery_fee, goods_total, total_amount, service_fee,
                                               paid_goods, paid_fees, paid_amount, balance_amount, first_goods, first_fee,
                                               onsite_amount, onsite_recorded_at, onsite_recorded_by, courier_user_id, cash_remitted_at,
                                               asap, scheduled_for, received_at, accepted_at, preparing_at, ready_at, en_route_at, handed_over_at, closed_at,
                                               absent_reported_at, created_at, cancel_origin)
                    SELECT 'PERF-' || $2::text || '-' || o.i, $3::uuid, $4::uuid, $2::uuid, o.st, o.mode::public.delivery_mode_enum, o.pay::public.payment_type_enum,
                           CASE WHEN o.mode = 'LIVRAISON' THEN $5::uuid END,
                           o.items, o.items, CASE WHEN o.mode = 'LIVRAISON' THEN 1000 ELSE 0 END,
                           o.items + CASE WHEN o.mode = 'LIVRAISON' THEN 1000 ELSE 0 END,
                           o.items + CASE WHEN o.mode = 'LIVRAISON' THEN 1000 ELSE 0 END, 0,
                           CASE WHEN o.pay = 'INTEGRAL' THEN o.items + CASE WHEN o.mode = 'LIVRAISON' THEN 1000 ELSE 0 END ELSE 0 END, 0,
                           CASE WHEN o.pay = 'INTEGRAL' THEN o.items + CASE WHEN o.mode = 'LIVRAISON' THEN 1000 ELSE 0 END ELSE 0 END,
                           CASE WHEN o.pay = 'INTEGRAL' THEN 0 ELSE o.items + CASE WHEN o.mode = 'LIVRAISON' THEN 1000 ELSE 0 END END,
                           CASE WHEN o.pay = 'INTEGRAL' THEN o.items + CASE WHEN o.mode = 'LIVRAISON' THEN 1000 ELSE 0 END ELSE 0 END, 0,
                           CASE WHEN o.pay = 'DIFFERE' AND o.st = 'REMISE' THEN o.items + CASE WHEN o.mode = 'LIVRAISON' THEN 1000 ELSE 0 END END,
                           CASE WHEN o.pay = 'DIFFERE' AND o.st = 'REMISE' THEN o.at + interval '40 minutes' END,
                           CASE WHEN o.pay = 'DIFFERE' AND o.st = 'REMISE' THEN CASE WHEN o.mode = 'LIVRAISON' THEN $6::uuid ELSE $7::uuid END END,
                           CASE WHEN o.mode = 'LIVRAISON' THEN $6::uuid END,
                           CASE WHEN o.mode = 'LIVRAISON' AND o.pay = 'DIFFERE' AND o.st = 'REMISE' AND o.r3 < 0.9 THEN o.at + interval '2 hours' END,
                           TRUE, o.at + interval '35 minutes', o.at,
                           CASE WHEN o.st NOT IN ('REFUSEE', 'SANS_REPONSE') THEN o.at + make_interval(mins => 1 + (o.r2 * 6)::int) END,
                           CASE WHEN o.st IN ('REMISE', 'NON_RETIREE') THEN o.at + interval '8 minutes' END,
                           CASE WHEN o.st IN ('REMISE', 'NON_RETIREE') THEN o.at + make_interval(mins => 20 + (o.r3 * 20)::int) END,
                           CASE WHEN o.st = 'REMISE' AND o.mode = 'LIVRAISON' THEN o.at + interval '32 minutes' END,
                           CASE WHEN o.st = 'REMISE' THEN o.at + make_interval(mins => 30 + (o.r1 * 30)::int) END,
                           o.at + interval '1 hour',
                           CASE WHEN o.st = 'NON_RETIREE' AND o.mode = 'LIVRAISON' THEN o.at + interval '50 minutes' END,
                           o.at,
                           CASE o.st WHEN 'ANNULEE_CLIENT' THEN 'CLIENT' WHEN 'ANNULEE_PARTENAIRE' THEN 'PARTENAIRE' WHEN 'ANNULEE_EV' THEN 'EVENT_VILLAGE'
                                     WHEN 'SANS_REPONSE' THEN 'SANS_REPONSE' END
                      FROM o`,
                    [count, venue, client.userId, partner, zones[venue], courier.userId, owner, `{${[1_000, 1_500, 2_000, 2_500, 3_000, 3_500, 4_000, 4_500].join(',')}}`]);
                // Deux lignes par commande (prix figés)
                await c.query(`
                    INSERT INTO public.order_items (order_id, product_id, product_name, quantity, unit_price, total_price, base_price)
                    SELECT o.id, ($2::uuid[])[1 + (abs(hashtext(o.id::text || k)) % 8)], 'Plat perf', 1, 1000, 1000, 1000
                      FROM public.orders o CROSS JOIN generate_series(1, 2) AS k
                     WHERE o.venue_id = $1::uuid AND o.order_number LIKE 'PERF-%'`, [venue, `{${prods.join(',')}}`]);
                // Paiements en ligne et écritures VENTE (créées à la réception), remboursements (3 %) et reprises
                await c.query(`
                    INSERT INTO public.payments (transaction_id, client_id, partner_id, order_id, payment_target, amount, facial_amount, status, paid_at, created_at,
                                                 partner_payout_amount, metadata)
                    SELECT 'PERF-TX-' || o.id, o.client_id, o.partner_id, o.id, 'ORDER', o.goods_total, o.goods_total, 'SUCCESS', o.received_at, o.received_at,
                           o.goods_total, '{}'::jsonb
                      FROM public.orders o WHERE o.venue_id = $1::uuid AND o.payment_type::text = 'INTEGRAL' AND o.order_number LIKE 'PERF-%'`, [venue]);
                await c.query(`
                    INSERT INTO public.finance_ledger (owner_id, account_kind, partner_id, entry_type, amount, available_at, payment_id, source_key, created_at)
                    SELECT $2::uuid, 'ORGANISATEUR', py.partner_id, 'VENTE', py.facial_amount, py.paid_at + interval '1 day', py.id, 'PERF-VENTE-' || py.id, py.paid_at
                      FROM public.payments py JOIN public.orders o ON o.id = py.order_id
                     WHERE o.venue_id = $1::uuid AND py.transaction_id LIKE 'PERF-TX-%'`, [venue, owner]);
                await c.query(`
                    INSERT INTO public.refunds (payment_id, refund_transaction_id, amount, reason, status, settlement, kind, facial_part, service_part, created_at)
                    SELECT py.id, 'PERF-RF-' || py.id, py.amount, 'Graine de performance', 'PROCESSED', 'PLATEFORME', 'REFUND', py.facial_amount, 0, py.paid_at + interval '30 minutes'
                      FROM public.payments py JOIN public.orders o ON o.id = py.order_id
                     WHERE o.venue_id = $1::uuid AND py.transaction_id LIKE 'PERF-TX-%' AND o.order_state IN ('REFUSEE', 'SANS_REPONSE', 'ANNULEE_PARTENAIRE')`, [venue]);
                await c.query(`
                    INSERT INTO public.finance_ledger (owner_id, account_kind, partner_id, entry_type, amount, available_at, payment_id, refund_id, source_key, created_at)
                    SELECT $2::uuid, 'ORGANISATEUR', py.partner_id, 'REMBOURSEMENT', -r.facial_part, r.created_at, py.id, r.id, 'PERF-RB-' || r.id, r.created_at
                      FROM public.refunds r JOIN public.payments py ON py.id = r.payment_id JOIN public.orders o ON o.id = py.order_id
                     WHERE o.venue_id = $1::uuid AND r.refund_transaction_id LIKE 'PERF-RF-%'`, [venue, owner]);
                await c.query(`
                    INSERT INTO public.order_issues (order_id, client_id, reason, created_at, status, closed_at)
                    SELECT o.id, o.client_id, 'RETARD', o.received_at + interval '45 minutes', 'TRAITE', o.received_at + interval '2 hours'
                      FROM public.orders o WHERE o.venue_id = $1::uuid AND o.order_number LIKE 'PERF-%' AND abs(hashtext(o.id::text)) % 100 = 0`, [venue]);
            }
            for (const t of TABLES) await c.query(`ALTER TABLE public.${t} ENABLE TRIGGER USER`);
            for (const t of ['orders', 'order_items', 'payments', 'finance_ledger', 'refunds', 'order_issues']) await c.query(`ANALYZE public.${t}`);
            const counts = (await c.query<{ o: string; i: string; p: string; l: string; r: string }>(`
                SELECT (SELECT count(*) FROM public.orders WHERE order_number LIKE 'PERF-%')::text AS o,
                       (SELECT count(*) FROM public.order_items i JOIN public.orders o ON o.id = i.order_id WHERE o.order_number LIKE 'PERF-%')::text AS i,
                       (SELECT count(*) FROM public.payments WHERE transaction_id LIKE 'PERF-TX-%')::text AS p,
                       (SELECT count(*) FROM public.finance_ledger WHERE source_key LIKE 'PERF-%')::text AS l,
                       (SELECT count(*) FROM public.refunds WHERE refund_transaction_id LIKE 'PERF-RF-%')::text AS r`)).rows[0];
            console.log(`[PERF-L12E1] graine : ${counts.o} commandes, ${counts.i} lignes, ${counts.p} paiements, ${counts.l} écritures, ${counts.r} remboursements, écrite en ${Math.round((Date.now() - t0) / 1000)} s`);
            assert.equal(Number(counts.o), 120_000);

            const today = new Date().toISOString().slice(0, 10);
            const yearAgo = new Date(Date.now() - 365 * 86_400_000).toISOString().slice(0, 10);
            const cases: Array<{ label: string; fn: 'order_stats_partner' | 'order_stats_admin'; p: Record<string, unknown>; limit: number }> = [
                { label: 'partenaire, un an, tous les établissements', fn: 'order_stats_partner', p: { actor_id: P.userId, period: 'DATES', from: yearAgo, to: today }, limit: 3_000 },
                { label: 'partenaire, un an, un établissement', fn: 'order_stats_partner', p: { actor_id: P.userId, venue_id: venues.p[0], period: 'DATES', from: yearAgo, to: today }, limit: 3_000 },
                { label: 'partenaire, 30 jours', fn: 'order_stats_partner', p: { actor_id: P.userId, period: '30J' }, limit: 3_000 },
                { label: 'partenaire, relevé d’un an (fichier tableur)', fn: 'order_stats_partner', p: { actor_id: P.userId, period: 'DATES', from: yearAgo, to: today, detail: 'RELEVE' }, limit: 3_000 },
                { label: 'administration, un an, toute la plateforme', fn: 'order_stats_admin', p: { actor_id: adminId, period: 'DATES', from: yearAgo, to: today }, limit: 6_000 },
                { label: 'administration, un an, une partenaire', fn: 'order_stats_admin', p: { actor_id: adminId, partner_id: P.partnerId, period: 'DATES', from: yearAgo, to: today }, limit: 3_000 },
                { label: 'administration, relevé d’un an', fn: 'order_stats_admin', p: { actor_id: adminId, period: 'DATES', from: yearAgo, to: today, detail: 'RELEVE' }, limit: 6_000 },
            ];
            const report: string[] = [];
            for (const k of cases) {
                const times: number[] = [];
                let result: Record<string, unknown> | null = null;
                for (let i = 0; i < 3; i += 1) {
                    const start = process.hrtime.bigint();
                    result = (await c.query<{ r: Record<string, unknown> }>(`SELECT public.${k.fn}($1::jsonb) AS r`, [k.p])).rows[0].r;
                    times.push(Number(process.hrtime.bigint() - start) / 1e6);
                }
                assert.equal(result?.ok, true, `${k.label} : ${JSON.stringify(result).slice(0, 300)}`);
                const fig = result!.figures as Record<string, number>;
                const m = Math.round(median(times));
                report.push(`[PERF-L12E1] ${k.label} : médiane ${m} ms (essais ${times.map((t) => Math.round(t)).join(', ')} ms) — ${fig.orders} commandes, ventes nettes ${fig.online_net}`);
                assert.ok(m <= k.limit, `${k.label} : ${m} ms > ${k.limit} ms`);
            }
            for (const line of report) console.log(line);
            // Égalité sur la graine : ventes et reprises de la partenaire = grand livre, sur la MÊME période (bornes de Dakar =
            // UTC). Run 878 : sans bornes, la somme comptait les reprises datées du lendemain (remboursement 30 minutes après
            // une commande reçue en fin de dernier jour), hors de la période des statistiques
            const from = `${yearAgo}T00:00:00Z`;
            const to = new Date(Date.parse(`${today}T00:00:00Z`) + 86_400_000).toISOString();
            const fullYear = (await c.query<{ r: Record<string, unknown> }>(`SELECT public.order_stats_partner($1::jsonb) AS r`,
                [{ actor_id: P.userId, period: 'DATES', from: yearAgo, to: today }])).rows[0].r.figures as Record<string, number>;
            const ledger = (await c.query<{ v: string; r: string }>(`
                SELECT COALESCE(sum(amount) FILTER (WHERE entry_type = 'VENTE'), 0)::text AS v, COALESCE(-sum(amount) FILTER (WHERE entry_type = 'REMBOURSEMENT'), 0)::text AS r
                  FROM public.finance_ledger WHERE partner_id = $1 AND account_kind = 'ORGANISATEUR' AND source_key LIKE 'PERF-%'
                   AND created_at >= $2::timestamptz AND created_at < $3::timestamptz`, [P.partnerId, from, to])).rows[0];
            assert.deepEqual([Number(fullYear.online_sales), Number(fullYear.taken_back)], [Number(ledger.v), Number(ledger.r)]);
            assert.equal(Number(fullYear.orders), 24_000);

            // Plans d'exécution des requêtes principales (partenaire sur un an, plateforme sur un an)
            const explain = async (label: string, sql: string, params: unknown[]) => {
                const rows = (await c.query<{ 'QUERY PLAN': string }>(`EXPLAIN (ANALYZE, BUFFERS, COSTS OFF, TIMING OFF) ${sql}`, params)).rows;
                console.log(`[PERF-L12E1] plan — ${label}\n${rows.map((r) => `    ${r['QUERY PLAN']}`).join('\n')}`);
                return rows.map((r) => r['QUERY PLAN']).join('\n');
            };
            await explain('commandes de la partenaire sur un an', `
                SELECT count(*), count(*) FILTER (WHERE o.order_state = 'REMISE'), round(avg(o.goods_total) FILTER (WHERE o.order_state = 'REMISE'))
                  FROM public.orders o WHERE o.venue_id IS NOT NULL AND o.received_at >= $1 AND o.received_at < $2 AND o.partner_id = $3`, [from, to, P.partnerId]);
            await explain('grand livre de la partenaire sur un an', `
                SELECT sum(l.amount) FROM public.finance_ledger l JOIN public.payments py ON py.id = l.payment_id AND py.payment_target::text = 'ORDER'
                 WHERE l.account_kind = 'ORGANISATEUR' AND l.entry_type IN ('VENTE', 'REMBOURSEMENT') AND l.created_at >= $1 AND l.created_at < $2 AND l.partner_id = $3`, [from, to, P.partnerId]);
            await explain('commandes de toute la plateforme sur un an', `
                SELECT count(*) FROM public.orders o WHERE o.venue_id IS NOT NULL AND o.received_at >= $1 AND o.received_at < $2`, [from, to]);
            // Périodes courantes (30 jours) : sélectives, les index du lot doivent servir
            const month = new Date(Date.now() - 30 * 86_400_000).toISOString();
            const q1 = await explain('commandes de la partenaire sur 30 jours', `
                SELECT count(*) FROM public.orders o WHERE o.venue_id IS NOT NULL AND o.received_at >= $1 AND o.received_at < $2 AND o.partner_id = $3`, [month, to, P.partnerId]);
            const q2 = await explain('commandes d’un établissement sur 30 jours', `
                SELECT count(*) FROM public.orders o WHERE o.received_at >= $1 AND o.received_at < $2 AND o.venue_id = $3`, [month, to, venues.p[0]]);
            const q3 = await explain('grand livre de la partenaire sur 30 jours', `
                SELECT sum(l.amount) FROM public.finance_ledger l
                 WHERE l.account_kind = 'ORGANISATEUR' AND l.entry_type IN ('VENTE', 'REMBOURSEMENT') AND l.created_at >= $1 AND l.created_at < $2 AND l.partner_id = $3`, [month, to, P.partnerId]);
            // Un index sert (le planificateur choisit entre l'index du lot et idx_orders_partner_id selon les statistiques
            // tirées : run 862) ; jamais un parcours complet de la table sur une période courante
            for (const [label, plan] of [['commandes de la partenaire', q1], ['commandes d’un établissement', q2], ['grand livre de la partenaire', q3]] as const) {
                assert.match(plan, /Index (Only )?Scan|Bitmap Index Scan/, `${label} sur 30 jours : index utilisé`);
                assert.doesNotMatch(plan, /Seq Scan on (orders|finance_ledger)/, `${label} sur 30 jours : aucun parcours complet`);
            }
            // Requêtes propres à l'administration (temps à part, run 862) : filtres et établissements à surveiller
            // Run 872 : l'ancien EXISTS par établissement parcourait toutes les commandes (1,5 s) ; parcours en sauts de l'index
            const filters = await explain('filtres de l’administration (partenaires et établissements qui prennent des commandes)', `
                WITH RECURSIVE used AS (
                    (SELECT o.venue_id FROM public.orders o WHERE o.venue_id IS NOT NULL ORDER BY o.venue_id LIMIT 1)
                    UNION ALL
                    SELECT (SELECT o.venue_id FROM public.orders o WHERE o.venue_id > u.venue_id ORDER BY o.venue_id LIMIT 1)
                      FROM used u WHERE u.venue_id IS NOT NULL
                )
                SELECT count(*) FROM public.partners pa JOIN public.venues ve ON ve.partner_id = pa.id
                 WHERE ve.orders_open OR ve.id IN (SELECT u.venue_id FROM used u WHERE u.venue_id IS NOT NULL)`, []);
            assert.doesNotMatch(filters, /Seq Scan on orders/, 'filtres : aucun parcours complet des commandes');
            const filtersMs = Number(/Execution Time: ([\d.]+) ms/.exec(filters)?.[1] ?? 'NaN');
            assert.ok(filtersMs < 200, `filtres : ${filtersMs} ms`);
            for (const [label, sql, params] of [
                ['établissements à surveiller, plateforme, un an', 'SELECT private.order_stats_watch(NULL, NULL, $1::timestamptz, $2::timestamptz, 20)', [from, to]],
                ['chiffres clés, plateforme, un an', 'SELECT private.order_stats_figures(NULL, NULL, $1::timestamptz, $2::timestamptz)', [from, to]],
                ['détail, plateforme, un an', `SELECT private.order_stats_detail(NULL, NULL, $1::timestamptz, $2::timestamptz, 'MOIS', false)`, [from, to]],
            ] as const) {
                const start = process.hrtime.bigint();
                await c.query(sql, [...params]);
                console.log(`[PERF-L12E1] ${label} : ${Math.round(Number(process.hrtime.bigint() - start) / 1e6)} ms`);
            }
        });
    });
});

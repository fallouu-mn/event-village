/**
 * Lot B3 (C1, docs/audit/c1-lecture-directe.md § 3, F4 à F11) — ce qu'un client, un établissement, un visiteur lisent vraiment.
 * Base LOCALE, faux SamirPay. Montants calculés à la main.
 *
 *  1. F4 : annulation par l'administration, à la charge de l'établissement puis d'Event Village. Le client voit le motif et
 *     le montant, jamais le payeur : ni sur sa page de commande, ni par la lecture directe (commande, historique), ni dans
 *     ses avis, copie comprise. L'établissement, l'administration et le journal le gardent.
 *  2. F4, lignes d'avant le lot : motif, historique (note coupée à 300 caractères) et avis nettoyés, payeur reporté dans sa
 *     colonne ; un motif écrit par un établissement n'est jamais touché ; mention coupée à 300 caractères dans l'état réel
 *     laissé par order_cancel (contre-vérification I-1). Transaction annulée.
 *  3. F5 à F11 : chaque colonne interne est refusée (42501) à une session et à un visiteur ; les autres colonnes se lisent
 *     toujours ; témoins : la titulaire lit bien une ligne des tables préparées ici.
 *  4. F8 : le temps réel de l'historique d'un événement arrive toujours à l'organisatrice, sans l'auteur.
 *  5. F11 : GET /api/partner/events/[id]/promotion sans les notes de l'administration.
 *  6. contre-vérification M-1 : produits rendus à l'établissement sans les champs de contrôle de l'administration.
 * La décision sur une absence est dans l12d-livreur-admin.test.ts ; la liste des partenaires dans
 * dossier-partenaire-9bis.test.ts ; les noms courts du journal dans lb2-traces.test.ts.
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { inRolledBackTransaction, writeLocal } from '../helpers/db';
import { anonClient, disposeClients, produceUntilReceived, signedInClient, subscribeCollect } from '../helpers/realtime';
import { callRoute, show } from './f3d-helpers';
import { createDraftEvent } from './cycle-helpers';
import { flushNotifications } from './notif-helpers';
import { newAdminWith } from './terrain-helpers';
import {
    n, newBuyer, newPartner, newProduct, newShop, openOrdersService, order, orderBody, partnerAct, payOrder, placed, releaseUnpaid, service, userClient,
    type Buyer, type Row, type TestPartner,
} from './l12a-helpers';

/** Le payeur, sous toutes ses formes : phrase du motif, champs `payer`, `refund_payer`, `partner_amount`. */
const PAYEUR = /à la charge|payer"|partner_amount/i;

let restore: () => Promise<void> = async () => undefined;
let partner: TestPartner;
let client: Buyer;
let admin: Buyer;
let shop = '';
let product = '';

before(async () => {
    restore = await openOrdersService();
    partner = await newPartner('lb3');
    client = await newBuyer('lb3-client');
    admin = await newAdminWith(['refunds.manage'], { label: 'lb3-remb' });
    shop = await newShop(partner);
    product = await newProduct(partner, shop, { price: 6_000 });
});
after(async () => {
    if (client) await releaseUnpaid(client.userId);
    await restore();
});

/** Commande payée (6 000 + 5 % de frais = 6 300) puis annulée par l'administration. */
async function cancelled(payer: 'ETABLISSEMENT' | 'EVENT_VILLAGE', reason: string): Promise<string> {
    const id = await placed(client, orderBody(shop, [{ productId: product, quantity: 1 }]));
    await payOrder(client, id);
    assert.equal((await partnerAct(partner, id, { action: 'ACCEPTER' })).status, 200);
    const r = await callRoute('../../app/api/admin/orders/[id]/cancel/route', 'POST', `/api/admin/orders/${id}/cancel`, admin.accessToken,
        { reason, partnerFault: payer === 'ETABLISSEMENT', payer }, { id });
    assert.equal(r.status, 200, show(r));
    return id;
}

/** Envoie les avis de cette commande seule : la boîte d'envoi porte aussi ceux des autres suites, et un passage est borné. */
async function envoieAvis(id: string): Promise<void> {
    const { data, error } = await service.from('notification_outbox').select('id').contains('template_data', { order_id: id });
    assert.equal(error, null, error?.message);
    assert.ok((data ?? []).length > 0, 'avis de la commande en boîte d’envoi');
    await flushNotifications({ ids: data!.map((r) => String(r.id)) });
}

async function ligneJournal(id: string): Promise<Row> {
    const { data, error } = await service.from('audit_logs').select('metadata').eq('object_id', id).eq('action', 'ORDER_CANCELLED').not('metadata->cashout_ids', 'is', null);
    assert.equal(error, null, error?.message);
    assert.equal((data ?? []).length, 1, 'une ligne d’annulation au journal');
    return data![0].metadata as Row;
}

describe('1. F4 — le client ne lit pas qui paie son remboursement', () => {
    for (const payer of ['ETABLISSEMENT', 'EVENT_VILLAGE'] as const) {
        test(`annulation à la charge de ${payer}`, async () => {
            const reason = `Plat servi froid, essai ${payer === 'ETABLISSEMENT' ? 'un' : 'deux'}`;
            const id = await cancelled(payer, reason);
            const o = await order(id);
            assert.deepEqual([o.cancel_reason, o.refund_payer, n(o.refunded_amount)], [reason, payer, 6_300], 'motif tel que saisi, payeur dans sa colonne');

            // La page du client : motif et montant, rien d'autre
            const vue = await callRoute('../../app/api/orders/[id]/route', 'GET', `/api/orders/${id}`, client.accessToken, undefined, { id });
            assert.equal(vue.status, 200, show(vue));
            const mine = vue.body.order as Row;
            assert.equal((mine.cancel as Row).reason, reason, 'le client lit le motif');
            assert.equal(n((mine.amounts as Row).refunded_amount), 6_300, 'et le montant rendu');
            assert.doesNotMatch(JSON.stringify(vue.body), PAYEUR);

            // La lecture directe
            const me = userClient(client.accessToken);
            const ligne = await me.from('orders').select('id, cancel_reason, refunded_amount').eq('id', id).single();
            assert.deepEqual([ligne.error, ligne.data?.cancel_reason, n(ligne.data?.refunded_amount)], [null, reason, 6_300]);
            for (const col of ['refund_payer', 'partner_fault', 'commission_rate', 'code_hash']) assert.equal((await me.from('orders').select(col).eq('id', id)).error?.code, '42501', col);
            const etapes = await me.from('order_state_history').select('to_state, note').eq('order_id', id);
            assert.equal(etapes.error, null, etapes.error?.message);
            assert.ok((etapes.data ?? []).some((h) => h.note === reason), 'témoin : le motif est dans l’historique');
            assert.doesNotMatch(JSON.stringify(etapes.data), PAYEUR);

            // Ses avis, une fois envoyés
            await envoieAvis(id);
            const avis = await me.from('notifications').select('content, metadata').eq('user_id', client.userId).contains('metadata', { order_id: id });
            assert.equal(avis.error, null, avis.error?.message);
            const annulation = (avis.data ?? []).filter((a) => String(a.content).includes(reason));
            assert.equal(annulation.length, 1, 'témoin : avis d’annulation reçu, avec le motif');
            assert.equal(n((annulation[0].metadata as Row).refund_amount), 6_300, 'avec le montant');
            assert.doesNotMatch(JSON.stringify(avis.data), PAYEUR);

            // L'établissement, l'administration et le journal gardent l'information
            const fiche = await callRoute('../../app/api/partner/orders/[id]/route', 'GET', `/api/partner/orders/${id}`, partner.accessToken, undefined, { id });
            assert.deepEqual([fiche.status, (fiche.body.order as Row).refundPayer, ((fiche.body.order as Row).cancel as Row).reason], [200, payer, reason], show(fiche));
            const { data: pro, error: proErr } = await service.from('notifications').select('content, metadata').eq('user_id', partner.userId).contains('metadata', { order_id: id, payer });
            assert.equal(proErr, null, proErr?.message);
            assert.equal((pro ?? []).length, 1, 'avis de l’établissement avec le payeur');
            assert.match(String(pro![0].content), payer === 'ETABLISSEMENT' ? /sont repris sur vos ventes/ : /à la charge d’Event Village : vos ventes ne changent pas/);
            const journal = await ligneJournal(id);
            assert.deepEqual([journal.payer, journal.reason], [payer, reason]);
        });
    }

    test('commande jamais annulée : aucune mention d’un payeur dans la fiche de l’établissement', async () => {
        const id = await placed(client, orderBody(shop, [{ productId: product, quantity: 1 }]));
        await payOrder(client, id);
        const fiche = await callRoute('../../app/api/partner/orders/[id]/route', 'GET', `/api/partner/orders/${id}`, partner.accessToken, undefined, { id });
        assert.deepEqual([fiche.status, (fiche.body.order as Row).refundPayer], [200, null], show(fiche));
        assert.equal((await partnerAct(partner, id, { action: 'REFUSER', reason: 'Fin de l’essai du lot B3' })).status, 200);
    });
});

describe('2. F4 — lignes écrites avant le lot', () => {
    // Les commandes au motif coupé sont enregistrées pour de bon par order_cancel : la migration, rejouable, les nettoie dans la
    // base partagée (sinon le script de vérification, lancé par lb3-colonnes-fermees, les y trouve)
    after(async () => {
        await writeLocal((c) => c.query(readFileSync('supabase/migrations/20270314000001_lb3_payeur.sql', 'utf8')));
    });
    test('motif, historique et avis nettoyés ; payeur reporté ; motif d’un établissement intact ; rejouable', async () => {
        const long = 'Motif long '.repeat(26).slice(0, 285); // note coupée à 300 caractères au milieu du suffixe
        const a = await cancelled('ETABLISSEMENT', 'Ancien motif du premier cas');
        const b = await cancelled('EVENT_VILLAGE', long);
        await envoieAvis(a);
        await envoieAvis(b);
        const S = { a: ' (remboursement à la charge de l’établissement)', b: ' (remboursement à la charge d’Event Village)' };
        const migration = readFileSync('supabase/migrations/20270314000001_lb3_payeur.sql', 'utf8');
        await inRolledBackTransaction(async (c) => {
            const lire = async (id: string) => ({
                o: (await c.query('SELECT cancel_reason, refund_payer, refunded_amount::int AS rendu, order_state, payment_status::text AS paiement FROM public.orders WHERE id = $1', [id])).rows[0],
                h: (await c.query('SELECT note FROM public.order_state_history WHERE order_id = $1 ORDER BY at, id', [id])).rows.map((r) => r.note),
                avis: (await c.query(`SELECT content, metadata FROM public.notifications WHERE metadata->>'order_id' = $1 AND user_id = $2 ORDER BY id`, [id, client.userId])).rows,
                boite: (await c.query(`SELECT template_data FROM public.notification_outbox WHERE template_data->>'order_id' = $1 AND recipient_user_id = $2 ORDER BY id`, [id, client.userId])).rows,
            });
            const propre = { a: await lire(a), b: await lire(b) };
            await c.query(`SELECT set_config('event_village.order_flow', 'on', true)`);
            for (const [id, s] of [[a, S.a], [b, S.b]]) {
                // État laissé par l'ancien code ; pour a, la colonne du payeur manque aussi
                await c.query(`UPDATE public.order_state_history h SET note = left(o.cancel_reason || $2, 300) FROM public.orders o WHERE o.id = h.order_id AND o.id = $1 AND h.note = o.cancel_reason`, [id, s]);
                await c.query('UPDATE public.orders SET cancel_reason = cancel_reason || $2, refund_payer = CASE WHEN id = $3 THEN NULL ELSE refund_payer END WHERE id = $1', [id, s, a]);
                await c.query(
                    `UPDATE public.notifications SET content = replace(content, metadata->>'reason', (metadata->>'reason') || $2),
                            metadata = metadata || jsonb_build_object('payer', 'ETABLISSEMENT', 'partner_amount', 1, 'reason', (metadata->>'reason') || $2)
                      WHERE metadata->>'order_id' = $1 AND user_id = $3 AND metadata ? 'reason'`, [id, s, client.userId]);
                await c.query(
                    `UPDATE public.notification_outbox SET template_data = template_data || jsonb_build_object('payer', 'ETABLISSEMENT', 'partner_amount', 1, 'reason', (template_data->>'reason') || $2)
                      WHERE template_data->>'order_id' = $1 AND recipient_user_id = $3 AND template_data ? 'reason'`, [id, s, client.userId]);
            }
            // Témoin : pour les deux commandes, l'avis reçu et sa ligne d'envoi portent bien le payeur avant le nettoyage
            for (const id of [a, b]) {
                const avant = await lire(id);
                assert.ok(avant.avis.some((x) => PAYEUR.test(x.content) && PAYEUR.test(JSON.stringify(x.metadata))), 'avis à nettoyer');
                assert.ok(avant.boite.some((x) => PAYEUR.test(JSON.stringify(x.template_data))), 'ligne d’envoi à nettoyer');
            }
            await c.query(`UPDATE public.orders SET cancel_origin = 'PARTENAIRE' WHERE id = $1`, [b]);
            const partenaire = (await lire(b)).o.cancel_reason;
            await c.query(migration);
            assert.equal((await lire(b)).o.cancel_reason, partenaire, 'motif d’un établissement : jamais touché');
            await c.query(`SELECT set_config('event_village.order_flow', 'on', true)`);
            await c.query(`UPDATE public.orders SET cancel_origin = 'EVENT_VILLAGE' WHERE id = $1`, [b]);
            // Témoin : les lignes sont bien salies avant la seconde application
            const sale = await lire(b);
            assert.match(sale.o.cancel_reason, /Event Village\)$/);
            assert.ok(sale.h.some((x: string | null) => x?.length === 300 && !x.endsWith(')')), 'note coupée au milieu du suffixe');
            await c.query(migration);
            const apres = { a: await lire(a), b: await lire(b) };
            assert.deepEqual(apres, propre, 'exactement l’état qu’écrit le nouveau code');
            assert.equal(apres.a.o.refund_payer, 'ETABLISSEMENT', 'payeur reporté du motif vers sa colonne');
            await c.query(migration);
            assert.deepEqual({ a: await lire(a), b: await lire(b) }, propre, 'rejouée : rien ne change');
        });
    });

    test('mention coupée à 300 caractères, état réel laissé par order_cancel (contre-vérification I-1) : motif, historique, avis et copies nettoyés', async () => {
        const MENTION = { ETABLISSEMENT: ' (remboursement à la charge de l’établissement)', EVENT_VILLAGE: ' (remboursement à la charge d’Event Village)' };
        const migration = readFileSync('supabase/migrations/20270314000001_lb3_payeur.sql', 'utf8');
        const script = readFileSync('supabase/hotfix/2026-12-23-c1-fuites/03-verification.sql', 'utf8');
        // 262 : les deux payeurs se devinent encore ; 272 : coupée juste après « à la charge », le payeur ne se lit plus
        const cas: { id: string; motif: string; reste: string; payeur: string | null }[] = [];
        for (const [payer, long, payeur] of [['ETABLISSEMENT', 262, 'ETABLISSEMENT'], ['EVENT_VILLAGE', 262, 'EVENT_VILLAGE'], ['ETABLISSEMENT', 272, null]] as const) {
            const motif = 'Motif long '.repeat(30).slice(0, long);
            const id = await placed(client, orderBody(shop, [{ productId: product, quantity: 1 }]));
            await payOrder(client, id);
            assert.equal((await partnerAct(partner, id, { action: 'ACCEPTER' })).status, 200);
            // Ce que faisait l'ancien « Annuler et rembourser » : la mention collée au motif, puis order_cancel, qui coupe à 300
            const { data, error } = await service.rpc('order_cancel', { p: { order_id: id, actor_id: admin.userId, origin: 'EVENT_VILLAGE', reason: motif + MENTION[payer], partner_fault: false } });
            assert.deepEqual([error, (data as Row | null)?.ok], [null, true], JSON.stringify(data));
            await envoieAvis(id);
            cas.push({ id, motif, reste: MENTION[payer].slice(0, 300 - long), payeur });
        }
        await inRolledBackTransaction(async (c) => {
            const lire = async (id: string) => ({
                o: (await c.query('SELECT cancel_reason, refund_payer, refunded_amount::int AS rendu, order_state, payment_status::text AS paiement FROM public.orders WHERE id = $1', [id])).rows[0],
                h: (await c.query('SELECT note FROM public.order_state_history WHERE order_id = $1 ORDER BY at, id', [id])).rows.map((r) => r.note as string | null),
                avis: (await c.query(`SELECT content, metadata FROM public.notifications WHERE metadata->>'order_id' = $1 AND user_id = $2 AND metadata ? 'reason' ORDER BY id`, [id, client.userId])).rows,
                boite: (await c.query(`SELECT template_data FROM public.notification_outbox WHERE template_data->>'order_id' = $1 AND recipient_user_id = $2 AND template_data ? 'reason' ORDER BY id`, [id, client.userId])).rows,
            });
            const echecs = async () => (await c.query<{ point: string; statut: string }>(script)).rows.filter((r) => r.statut !== 'OK').map((r) => r.point);

            const avant: Awaited<ReturnType<typeof lire>>[] = [];
            for (const x of cas) avant.push(await lire(x.id));
            cas.forEach((x, i) => {
                const a = avant[i];
                assert.equal(a.o.cancel_reason, x.motif + x.reste, 'témoin : motif coupé à 300 caractères');
                assert.ok(a.h.includes(x.motif + x.reste), 'témoin : note de l’historique');
                assert.ok(a.avis.length > 0 && a.avis.every((r) => r.content.includes((x.motif + x.reste).trim()) && r.metadata.reason === x.motif + x.reste), 'témoin : avis reçu et sa copie');
                assert.ok(a.boite.length > 0 && a.boite.every((r) => r.template_data.reason === x.motif + x.reste), 'témoin : lignes d’envoi');
            });
            const vus = await echecs();
            assert.equal(vus.filter((p) => p.includes('mention coupée')).length, 4, `le script voit la mention coupée dans les quatre endroits : ${vus.join(' ; ')}`);

            await c.query(migration);
            const apres: typeof avant = [];
            for (const x of cas) apres.push(await lire(x.id));
            cas.forEach((x, i) => {
                const [a, b] = [avant[i], apres[i]];
                assert.deepEqual(b.o, { ...a.o, cancel_reason: x.motif, refund_payer: x.payeur }, 'motif seul ; payeur reporté quand il se lit encore ; montants et états inchangés');
                assert.deepEqual(b.h, a.h.map((note) => (note === x.motif + x.reste ? x.motif : note)));
                assert.deepEqual(b.avis, a.avis.map((r) => ({ content: r.content.replace(`${(x.motif + x.reste).trim()}.`, `${x.motif}.`), metadata: { ...r.metadata, reason: x.motif } })));
                assert.doesNotMatch(JSON.stringify([b.avis, b.boite, b.h, b.o.cancel_reason]), /\(remboursement/);
                assert.deepEqual(b.boite, a.boite.map((r) => ({ template_data: { ...r.template_data, reason: x.motif } })));
            });
            assert.deepEqual(await echecs(), [], 'script de vérification : tout OK après la migration');
            await c.query(migration);
            const encore: typeof avant = [];
            for (const x of cas) encore.push(await lire(x.id));
            assert.deepEqual(encore, apres, 'rejouée : rien ne change');
        });
    });

    test('mention coupée : toutes les longueurs, deux payeurs ; un texte propre à l’équipe n’est pas touché', async () => {
        const sql = readFileSync('supabase/migrations/20270314000001_lb3_payeur.sql', 'utf8');
        const debut = sql.indexOf('CREATE OR REPLACE FUNCTION private.order_payer_strip');
        const fonction = sql.slice(debut, sql.indexOf('REVOKE ALL ON FUNCTION private.order_payer_strip', debut));
        const propres = ['x'.repeat(300 - 28) + ' (remboursement promis au tel', 'Geste commercial (remboursement', 'y'.repeat(284) + ' (remboursement)', 'z'.repeat(300)];
        const cas: { motif: string; texte: string }[] = [];
        for (let n = 240; n <= 300; n += 1) for (const mention of [' (remboursement à la charge de l’établissement)', ' (remboursement à la charge d’Event Village)']) {
            const motif = 'm'.repeat(n);
            cas.push({ motif, texte: (motif + mention).slice(0, 300) });
        }
        await inRolledBackTransaction(async (c) => {
            await c.query(fonction);
            const strip = async (t: string[]): Promise<string[]> => (await c.query<{ r: string }>('SELECT private.order_payer_strip(t) AS r FROM unnest($1::text[]) WITH ORDINALITY AS x(t, i) ORDER BY i', [t])).rows.map((r) => r.r);
            const rendus = await strip(cas.map((x) => x.texte));
            cas.forEach((x, i) => {
                // Au-delà de 285, il ne reste qu'un début de mot : rien à lire sur le payeur, rien à reconnaître à coup sûr
                if (x.motif.length <= 285) assert.equal(rendus[i], x.motif, `${x.motif.length} caractères`);
                else assert.doesNotMatch(rendus[i], /\(remboursement|charge/);
            });
            assert.deepEqual(await strip(propres), propres);
        });
    });
});

describe('3. F5 à F11 — colonnes internes refusées, le reste lisible', () => {
    const CAS: ReadonlyArray<{ f: string; table: string; fermees: string[]; ouvertes: string; anon: boolean }> = [
        { f: 'F5', table: 'hall_reservations', fermees: ['commission_rate', 'cancelled_by'], ouvertes: 'id, booking_state, total_amount, cancel_reason, refund_percent', anon: true },
        { f: 'F5', table: 'table_reservations', fermees: ['commission_rate', 'cancelled_by', 'onsite_recorded_by'], ouvertes: 'id, booking_state, onsite_amount, onsite_recorded_at, short_code', anon: true },
        { f: 'F5', table: 'orders', fermees: ['commission_rate', 'partner_fault', 'code_hash'], ouvertes: 'id, order_state, total_amount, service_fee_rate', anon: true },
        { f: 'F6', table: 'products', fermees: ['regulated_checked_by', 'regulated_checked_at', 'regulated_admin'], ouvertes: 'id, name, price, is_regulated, regulated_kind', anon: true },
        { f: 'F7', table: 'ticket_transfers', fermees: ['claim_token_hash'], ouvertes: 'id, status, to_phone_or_email, expires_at', anon: true },
        { f: 'F8', table: 'event_status_history', fermees: ['actor_id'], ouvertes: 'id, event_id, new_status, actor_role, reason', anon: false },
        { f: 'F9', table: 'withdrawals', fermees: ['processed_by'], ouvertes: 'id, status, net_amount, processed_at, rejection_reason', anon: true },
        { f: 'F9', table: 'referral_commissions', fermees: ['eligible_net_revenue', 'uncapped_amount'], ouvertes: 'id, amount, status, commission_rate', anon: true },
        { f: 'F10', table: 'partner_subscriptions', fermees: ['granted_by'], ouvertes: 'id, plan_name, ends_at, reason', anon: false },
        { f: 'F10', table: 'promotion_orders', fermees: ['granted_by'], ouvertes: 'id, status, end_day, reason', anon: false },
        { f: 'F11', table: 'sponsored_promotions', fermees: ['admin_notes', 'reviewed_by'], ouvertes: 'id, status, requested_at, reviewed_at', anon: true },
    ];
    for (const c of CAS) {
        test(`${c.f} ${c.table} : ${c.fermees.join(', ')}`, async () => {
            for (const [qui, db] of [['client', userClient(client.accessToken)], ['établissement', userClient(partner.accessToken)], ['visiteur', anonClient()]] as const) {
                for (const col of [...c.fermees, '*']) {
                    const r = await db.from(c.table).select(col).limit(1);
                    assert.equal(r.error?.code, '42501', `${qui} : ${c.table}.${col} : ${JSON.stringify(r.data)}`);
                }
                const r = await db.from(c.table).select(c.ouvertes).limit(1);
                assert.equal(r.error?.code ?? null, qui === 'visiteur' && !c.anon ? '42501' : null, `${qui} : ${c.table} (${c.ouvertes}) : ${r.error?.message}`);
            }
        });
    }

    test('témoins : chacun lit toujours sa ligne (commande, produit public, historique)', async () => {
        const mine = await userClient(client.accessToken).from('orders').select('id').limit(1);
        assert.equal((mine.data ?? []).length, 1, 'le client lit ses commandes');
        const public_ = await anonClient().from('products').select('id, is_regulated').eq('id', product);
        assert.deepEqual([public_.error, public_.data], [null, [{ id: product, is_regulated: false }]], 'un visiteur lit un produit public');
        const ev = await createDraftEvent(partner, 'lb3-temoin', [], { startsInHours: 96 });
        const hist = await userClient(partner.accessToken).from('event_status_history').select('id').eq('event_id', ev.eventId);
        assert.deepEqual([hist.error, (hist.data ?? []).length], [null, 1], 'l’organisatrice lit l’historique de son événement');
    });
});

test('4. F8 — temps réel : l’organisatrice reçoit l’historique de son événement, sans l’auteur', async () => {
    const db = await signedInClient(partner);
    try {
        const recu = subscribeCollect(db, { table: 'event_status_history', event: 'INSERT' }, { label: 'lb3 historique' });
        const miens: string[] = [];
        const e = await produceUntilReceived(recu,
            async () => { miens.push((await createDraftEvent(partner, 'lb3-direct', [], { startsInHours: 96 })).eventId); },
            (x) => miens.includes(String(x.new.event_id)));
        assert.deepEqual([e.new.new_status, typeof e.new.id], ['BROUILLON', 'string'], JSON.stringify(e.new));
        assert.equal('actor_id' in e.new, false, `auteur reçu en direct : ${JSON.stringify(e.new)}`);
    } finally {
        await disposeClients(db);
    }
});

test('6. M-1 — produits de l’établissement : liste et réponses d’enregistrement et de statut sans le contrôle de l’administration', async () => {
    const COLONNES = ['allergens', 'archived_at', 'category_id', 'created_at', 'daily_special_date', 'description', 'id', 'images', 'is_daily_special', 'is_regulated',
        'is_stock_managed', 'name', 'partner_id', 'price', 'regulated_kind', 'review_requested_at', 'review_state', 'review_words', 'spice_level', 'status',
        'stock_quantity', 'updated_at', 'venue_id'];
    const CONTROLE = ['regulated_admin', 'regulated_checked_at', 'regulated_checked_by', 'review_cleared_words', 'review_note'];
    const base = await service.from('products').select('*').eq('id', product).single();
    assert.deepEqual(Object.keys(base.data as Row).sort(), [...COLONNES, ...CONTROLE].sort(), 'colonne nouvelle : la classer dans PARTNER_PRODUCT_COLUMNS ou ici');

    const jeton = partner.accessToken;
    const cree = await callRoute('../../app/api/partner/products/route', 'POST', '/api/partner/products', jeton, { venue_id: shop, name: 'Thiof grillé lb3', price: 4_000 });
    assert.equal(cree.status, 201, show(cree));
    const id = String((cree.body.product as Row).id);
    const modifie = await callRoute('../../app/api/partner/products/[id]/route', 'PATCH', `/api/partner/products/${id}`, jeton, { price: 4_500 }, { id });
    const statut = await callRoute('../../app/api/partner/products/[id]/status/route', 'POST', `/api/partner/products/${id}/status`, jeton, { status: 'INDISPONIBLE' }, { id });
    for (const [quoi, r] of [['création', cree], ['modification', modifie], ['statut', statut]] as const) {
        assert.ok(r.status === 200 || r.status === 201, `${quoi} : ${show(r)}`);
        assert.deepEqual(Object.keys(r.body.product as Row).sort(), COLONNES, quoi);
    }
    const liste = await callRoute('../../app/api/partner/products/route', 'GET', '/api/partner/products', jeton);
    assert.equal(liste.status, 200, show(liste));
    const lignes = liste.body.products as Row[];
    assert.ok(lignes.some((p) => p.id === id && n(p.price) === 4_500 && p.status === 'INDISPONIBLE'), 'témoin : le produit est dans la liste');
    for (const p of lignes) assert.deepEqual(Object.keys(p).sort(), COLONNES, 'liste');
});

test('5. F11 — dernière demande de promotion : servie sans les notes de l’administration', async () => {
    const ev = await createDraftEvent(partner, 'lb3-promo', [], { startsInHours: 96 });
    const { error } = await service.from('sponsored_promotions').insert({ event_id: ev.eventId, partner_id: partner.partnerId, status: 'REFUSEE', admin_notes: 'Note interne du lot B3', reviewed_by: admin.userId });
    assert.equal(error, null, error?.message);
    const r = await callRoute('../../app/api/partner/events/[id]/promotion/route', 'GET', `/api/partner/events/${ev.eventId}/promotion`, partner.accessToken, undefined, { id: ev.eventId });
    assert.deepEqual([r.status, (r.body.promotion as Row | null)?.status], [200, 'REFUSEE'], show(r));
    assert.doesNotMatch(JSON.stringify(r.body), /Note interne|admin_notes|reviewed_by/);
    const direct = await userClient(partner.accessToken).from('sponsored_promotions').select('id, status').eq('event_id', ev.eventId);
    assert.deepEqual([direct.error, (direct.data ?? []).length], [null, 1], 'témoin : l’organisatrice lit sa demande en direct');
});

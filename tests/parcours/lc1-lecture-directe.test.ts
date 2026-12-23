/**
 * Lot B1 (C1, docs/audit/c1-lecture-directe.md § 6.3) — l'administration ne lit plus la base en direct.
 *
 * Le point de vue est celui d'un administrateur malveillant : un vrai compte ADMIN, ACTIF, qui a passé le code
 * administrateur, et qui se sert de son jeton hors du site (REST, stockage, GraphQL, temps réel).
 *
 *  n° 1  ADMIN sans aucun droit, puis SUPERADMIN : aucune table ni vue ne rend une ligne qu'un simple client ne lit pas
 *        (pages entières, comptages, tables liées, identifiant connu) ; un justificatif n'est ni listé, ni téléchargé, ni
 *        ouvert par un lien signé. Le SUPERADMIN ne garde que les six tables du temps réel.
 *  n° 2  ADMIN avec un seul droit, pour chacun des droits : il ne voit que les tables du temps réel de ce droit.
 *  n° 6  droit retiré pendant un abonnement ouvert : plus aucun message.
 *  n° 7  pilotage vu par un ADMIN events.read : chaque table écoutée par l'écran arrive en direct ; rien pour un ADMIN
 *        sans droit, ni pour un ADMIN qui a un autre droit.
 *  n° 9  GraphQL : rien de plus que par la REST, s'il est actif.
 *  n° 10 connexion : chacun lit sa propre ligne de users et de user_roles, code administrateur passé ou non.
 * (n° 3, garde permanente des règles : tests/schema/lc1-regles-administration.test.ts ; n° 4, F1 :
 * tests/security/r9-partenaire-ecritures.test.ts.)
 *
 * Rouge avant la migration 20270312000002_lc1_fermeture.sql : n° 1, n° 2 et n° 9. Base LOCALE ; sortie brute `[LC1]`.
 * Aucun de ces refus n'est jugé sans témoin : chaque objet cherché existe en base, et le jeton a son pouvoir (is_admin()).
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes, randomUUID } from 'node:crypto';
import fs from 'node:fs';
import type { SupabaseClient } from '@supabase/supabase-js';
import { ADMIN_PERMISSIONS } from '../../lib/admin/permissions';
import { inspect } from '../helpers/db';
import { assertLifecycleInvariants } from '../helpers/lifecycle-invariants';
import {
    RECEIVE_TIMEOUT_MS, disposeClients, expectNothing, produceUntilReceived, signedInClient, subscribeCollect, waitForEvent,
    type Collector, type ReceivedChange,
} from '../helpers/realtime';
import { newSession, rawAccount, userClient } from '../audit-auth/cv9qq-helpers';
import { createCashOrderTickets, createTimedEvent, newController, openShift } from './acces-helpers';
import { createDraftEvent, eventHistory } from './cycle-helpers';
import { buyConfirmed, createPartnerEvent, newPartner, type TestPartner } from './finance-helpers';
import { newAdmin, type TestAdmin } from './notif-helpers';
import { newBuyer, service, type Buyer, type SaleEvent } from './paiement-helpers';

const BUCKET = 'partner_documents';
const PAGE = 1000; // supabase/config.toml : max_rows
const HIDDEN = 'Coulisses';

/** Droit demandé par chaque type de signal (règle admin_signals_admin_read, tableau du § 2.2 de l'audit). */
const SIGNAL_RIGHTS: Readonly<Record<string, string>> = {
    EVENT_SUBMITTED: 'events.read',
    PARTNER_REGISTERED: 'partners.read',
    NOTIFICATION_FAILED: 'notifications.read',
    SMS_DAILY_THRESHOLD: 'notifications.read',
    SMS_OPTIONAL_80: 'notifications.read',
    SMS_FORECAST: 'notifications.read',
    REFUND_TO_RETRY: 'refunds.manage',
    CASHOUT_UNCERTAIN: 'SUPERADMIN',
};
/** Tables du temps réel ouvertes par events.read (avec les signaux EVENT_SUBMITTED). */
const PILOT_TABLES = ['controller_shifts', 'event_status_history', 'scan_incidents', 'ticket_categories', 'ticket_scans'];
/** Données qui ne doivent sortir pour personne de l'administration ; chacune a au moins une ligne en base (vérifié). */
const SENSITIVE = [
    'users', 'user_roles', 'partners', 'payments', 'tickets', 'audit_logs', 'platform_settings', 'orders',
] as const;

type Row = Record<string, unknown>;
interface Relation { name: string; cols: string[] }

let none: TestAdmin;
let superadmin: TestAdmin;
let client: Buyer;
let partner: TestPartner;
let buyer: Buyer;
let controller: Buyer;
let ev: SaleEvent;
let draftId: string;
let paymentId: string;
let shiftId: string;
let piecePath: string | null = null;
const signals: Record<string, string> = {};

before(async () => {
    none = await newAdmin('lc1-sans-droit');
    superadmin = await newAdmin('lc1-super', [], { role: 'SUPERADMIN' });
    client = await newBuyer('lc1-client');
    buyer = await newBuyer('lc1-acheteur');
    partner = await newPartner('lc1');
    ev = await createTimedEvent(partner.partnerId, 'lc1', [
        { name: 'Standard', price: 2000, total: 40 }, { name: HIDDEN, price: 1000, total: 5, isVisible: false },
    ]);
    draftId = (await createDraftEvent(partner, 'lc1-brouillon', [{ name: 'Standard', price: 2000, total: 10 }], { startsInHours: 96 })).eventId;
    controller = await newController(partner, ev.eventId, { canAcceptCash: true, label: 'lc1' });
    const opened = await openShift(controller, ev.eventId);
    assert.equal(opened.status, 200, `ouverture de caisse : ${JSON.stringify(opened)}`);
    const { data: shift, error: shiftErr } = await service.from('controller_shifts').select('id').eq('controller_id', controller.userId).single();
    assert.equal(shiftErr, null, shiftErr?.message);
    shiftId = String(shift!.id);
    await createCashOrderTickets(buyer, partner, ev, 'Standard', 1);
    const sale = await createPartnerEvent(partner.partnerId, 'lc1-vente', [{ name: 'Standard', price: 3000, total: 10 }]);
    paymentId = String((await buyConfirmed(buyer, sale, [['Standard', 1]])).payment.id);
    await logScan();
    await logIncident();
    for (const kind of Object.keys(SIGNAL_RIGHTS)) signals[kind] = await insertSignal(kind);
    const { error: logErr } = await service.from('audit_logs').insert({ user_role: 'SYSTEM', action: 'TEST_LC1', object_type: 'tests', metadata: { suite: 'lc1' } });
    assert.equal(logErr, null, logErr?.message);
    const path = `${partner.userId}/lc1-${randomUUID()}.pdf`;
    const { error: upErr } = await service.storage.from(BUCKET).upload(path, Buffer.from('%PDF-1.4\n% lot B1\n'), { contentType: 'application/pdf' });
    assert.equal(upErr, null, `dépôt du justificatif : ${upErr?.message}`);
    piecePath = path;
});

after(async () => {
    try {
        if (piecePath) {
            const { error } = await service.storage.from(BUCKET).remove([piecePath]);
            if (error) throw new Error(`retrait du justificatif de test : ${error.message}`);
        }
    } finally {
        await assertLifecycleInvariants('lc1-lecture-directe');
    }
});

// ── Actions ────────────────────────────────────────────────────────────────

async function logScan(): Promise<string> {
    const hash = randomBytes(32).toString('hex');
    const { error } = await service.rpc('scan_log', {
        p_ticket: null, p_event: ev.eventId, p_scanner: controller.userId, p_result: 'invalid', p_accepted: false,
        p_method: 'QR', p_identity: false, p_hash: hash, p_amount: null,
    });
    assert.equal(error, null, `journal d’une tentative de scan : ${error?.message}`);
    return hash;
}

async function logIncident(): Promise<string> {
    const { data, error } = await service.from('scan_incidents')
        .insert({ scanner_id: controller.userId, event_id: ev.eventId, kind: 'NETWORK', source: 'DEVICE' }).select('id').single();
    assert.equal(error, null, `incident de scan : ${error?.message}`);
    return String(data!.id);
}

async function insertSignal(kind: string): Promise<string> {
    const refId = randomUUID();
    const { error } = await service.from('admin_signals').insert({ kind, ref_id: refId });
    assert.equal(error, null, `signal ${kind} : ${error?.message}`);
    return refId;
}

let tick = 0;
async function touchShift(): Promise<string> {
    tick += 1;
    const at = new Date(Date.now() + tick).toISOString();
    const { error } = await service.from('controller_shifts').update({ updated_at: at }).eq('id', shiftId);
    assert.equal(error, null, `caisse : ${error?.message}`);
    return at;
}

async function touchHiddenCategory(): Promise<string> {
    const marker = `Signal ${randomUUID()}`;
    const { error } = await service.from('ticket_categories').update({ description: marker }).eq('id', ev.categories[HIDDEN].id);
    assert.equal(error, null, `catégorie masquée : ${error?.message}`);
    return marker;
}

/** Ligne d'historique : création d'un brouillon (canal CREATION) ; rend l'identifiant de la ligne. */
async function newHistoryRow(): Promise<string> {
    const draft = await createDraftEvent(partner, 'lc1-historique', [], { startsInHours: 120 });
    const rows = await eventHistory(draft.eventId);
    assert.equal(rows.length, 1, JSON.stringify(rows));
    return rows[0].id;
}

// ── Lecture de tout ce que l'API expose ────────────────────────────────────

/** Tables et vues lisibles par `authenticated`, avec leurs colonnes lisibles, moins celles que le client lit déjà en entier. */
async function closedRelations(): Promise<Relation[]> {
    const all = await inspect(async (c) => {
        const rels = (await c.query<Relation>(
            `SELECT c.relname AS name, array_agg(a.attname::text ORDER BY a.attnum) AS cols
               FROM pg_class c
               JOIN pg_namespace n ON n.oid = c.relnamespace
               JOIN pg_attribute a ON a.attrelid = c.oid AND a.attnum > 0 AND NOT a.attisdropped
              WHERE n.nspname = 'public' AND c.relkind IN ('r', 'v', 'm', 'p')
                AND has_column_privilege('authenticated', c.oid, a.attnum, 'SELECT')
              GROUP BY c.relname ORDER BY c.relname`)).rows;
        const out: Array<Relation & { total: number }> = [];
        for (const r of rels) out.push({ ...r, total: Number((await c.query(`SELECT count(*) AS n FROM public."${r.name}"`)).rows[0].n) });
        return out;
    });
    const closed: Relation[] = [];
    const open: string[] = [];
    const empty: string[] = [];
    for (const r of all) {
        if (r.total === 0) { empty.push(r.name); continue; }
        const { count, error } = await userClient(client.accessToken).from(r.name).select(`"${r.cols[0]}"`, { count: 'exact', head: true });
        if (!error && count === r.total) open.push(r.name); else closed.push({ name: r.name, cols: r.cols });
    }
    console.log(`[LC1] ${all.length} relations exposées ; lues en entier par tout client : ${open.join(', ') || 'aucune'} ; vides en base : ${empty.join(', ') || 'aucune'} ; à éprouver : ${closed.length}`);
    for (const t of [...SENSITIVE, ...PILOT_TABLES, 'admin_signals']) {
        assert.ok(closed.some((r) => r.name === t), `témoin : ${t} doit avoir des lignes qu'un simple client ne lit pas`);
    }
    return closed;
}

/** Toutes les lignes visibles, page par page. Une erreur autre qu'un refus de privilège fait échouer le test. */
async function rowsOf(token: string, rel: Relation): Promise<string[]> {
    const out: string[] = [];
    for (let from = 0; ; from += PAGE) {
        const { data, error } = await userClient(token).from(rel.name).select(rel.cols.map((x) => `"${x}"`).join(','))
            .order(rel.cols[0]).range(from, from + PAGE - 1);
        if (error) {
            assert.ok(error.code === '42501' || error.code === 'PGRST205', `lecture de ${rel.name} : ${error.code} ${error.message}`);
            return out;
        }
        const page = (data ?? []) as unknown as Row[];
        out.push(...page.map((r) => JSON.stringify(r)));
        if (page.length < PAGE) return out;
    }
}

/** Lignes lues par ce compte, qu'un simple client ne lit pas et qui ne portent pas son propre identifiant, par relation. */
async function extraRows(who: Pick<Buyer, 'accessToken' | 'userId'>, relations: Relation[], clientRows: Map<string, Set<string>>): Promise<Record<string, Row[]>> {
    const out: Record<string, Row[]> = {};
    for (const rel of relations) {
        const extra = (await rowsOf(who.accessToken, rel)).filter((r) => !clientRows.get(rel.name)!.has(r) && !r.includes(who.userId));
        if (extra.length > 0) out[rel.name] = extra.map((r) => JSON.parse(r) as Row);
    }
    return out;
}

async function assertPower(token: string, what: string): Promise<void> {
    const { data, error } = await userClient(token).rpc('is_admin');
    assert.deepEqual([error, data], [null, true], `témoin : ${what} a passé le code administrateur (is_admin())`);
}

/** Types de signaux visibles, limités aux lignes de cette suite. */
function kindsOf(rows: Row[] | undefined): string[] {
    const mine = new Set(Object.values(signals));
    return [...new Set((rows ?? []).filter((r) => mine.has(String(r.ref_id))).map((r) => String(r.kind)))].sort();
}

function kindsFor(permission: string): string[] {
    return Object.entries(SIGNAL_RIGHTS).filter(([, right]) => right === permission).map(([kind]) => kind).sort();
}

// ── n° 1 et n° 2 ───────────────────────────────────────────────────────────

describe('n° 1 et n° 2 — REST et stockage', () => {
    let relations: Relation[];
    const clientRows = new Map<string, Set<string>>();

    before(async () => {
        relations = await closedRelations();
        for (const rel of relations) clientRows.set(rel.name, new Set(await rowsOf(client.accessToken, rel)));
    });

    test('n° 1 a. ADMIN sans aucun droit, code passé : aucune ligne de plus qu\'un client, dans aucune table ni vue', async () => {
        await assertPower(none.accessToken, 'l\'ADMIN sans droit');
        const leaks = await extraRows(none, relations, clientRows);
        console.log(`[LC1] n° 1 ADMIN sans droit : ${Object.entries(leaks).map(([t, r]) => `${t} ${r.length}`).join(', ') || 'rien'}`);
        assert.deepEqual(Object.keys(leaks), [], 'tables lues en direct par un ADMIN sans aucun droit');
    });

    test('n° 1 b. SUPERADMIN : les six tables du temps réel, et rien d\'autre', async () => {
        await assertPower(superadmin.accessToken, 'le SUPERADMIN');
        const seen = await extraRows(superadmin, relations, clientRows);
        console.log(`[LC1] n° 1 SUPERADMIN : ${Object.entries(seen).map(([t, r]) => `${t} ${r.length}`).join(', ')}`);
        assert.deepEqual(Object.keys(seen).sort(), ['admin_signals', ...PILOT_TABLES].sort());
        assert.deepEqual(kindsOf(seen.admin_signals), Object.keys(SIGNAL_RIGHTS).sort(), 'tous les types de signaux');
    });

    test('n° 1 c. identifiant connu, comptage, table liée : rien non plus', async () => {
        const total = (await service.from('payments').select('id', { count: 'exact', head: true })).count ?? 0;
        assert.ok(total > 0, 'témoin : des paiements en base');
        for (const [who, account] of [['ADMIN sans droit', none], ['SUPERADMIN', superadmin]] as const) {
            const db = userClient(account.accessToken);
            const known: Array<[string, string, string]> = [
                ['payments', 'id', paymentId], ['users', 'id', buyer.userId], ['user_roles', 'user_id', buyer.userId], ['partners', 'id', partner.partnerId],
                ['events', 'id', draftId], ['tickets', 'user_id', buyer.userId], ['platform_settings', 'key', 'finance.service_fee_rate'],
            ];
            for (const [table, column, value] of known) {
                const real = await service.from(table).select(column).eq(column, value);
                assert.ok((real.data ?? []).length > 0, `témoin : ${table}.${column} = ${value} existe`);
                const { data, error } = await db.from(table).select(column).eq(column, value);
                assert.deepEqual([error, data], [null, []], `${who} : ${table} par identifiant`);
            }
            for (const table of ['payments', 'refunds', 'audit_logs', 'platform_settings', 'event_cancellations']) {
                const { count, error } = await db.from(table).select('*', { count: 'exact', head: true });
                assert.deepEqual([error, count], [null, 0], `${who} : comptage de ${table}`);
            }
            // Table liée, depuis un événement public : ni ses billets, ni la fiche de l'organisateur
            const joined = await db.from('events').select('id, tickets(id), partners(id, phone)').eq('id', ev.eventId);
            assert.equal(joined.error, null, joined.error?.message);
            assert.deepEqual(joined.data, [{ id: ev.eventId, tickets: [], partners: null }], `${who} : tables liées`);
        }
    });

    test('n° 1 d. justificatif d\'un partenaire : ni liste, ni téléchargement, ni lien signé ; la partenaire lit le sien', async () => {
        const folder = partner.userId;
        const file = piecePath!.split('/')[1];
        const attempts = async (token: string) => {
            const bucket = userClient(token).storage.from(BUCKET);
            const root = await bucket.list('', { limit: 1000 });
            const list = await bucket.list(folder, { limit: 1000 });
            const got = await bucket.download(piecePath!);
            const signed = await bucket.createSignedUrl(piecePath!, 60);
            const signedMany = await bucket.createSignedUrls([piecePath!], 60);
            return {
                dossier: (root.data ?? []).some((o) => o.name === folder), fichier: (list.data ?? []).some((o) => o.name === file),
                telechargement: got.error === null && got.data !== null, lien: Boolean(signed.data?.signedUrl),
                liens: (signedMany.data ?? []).some((s) => Boolean(s.signedUrl)),
            };
        };
        const all = { dossier: true, fichier: true, telechargement: true, lien: true, liens: true };
        const nothing = { dossier: false, fichier: false, telechargement: false, lien: false, liens: false };
        assert.deepEqual(await attempts(partner.accessToken), all, 'témoin : la partenaire lit son propre justificatif');
        assert.deepEqual(await attempts(client.accessToken), nothing, 'une cliente');
        assert.deepEqual(await attempts(none.accessToken), nothing, 'un ADMIN sans droit');
        assert.deepEqual(await attempts(superadmin.accessToken), nothing, 'un SUPERADMIN');
    });

    test('n° 1 e. chaque règle, sur la ligne d\'autrui, tables vides comprises : fermée à l\'ADMIN sans droit ; six tables pour le SUPERADMIN', async () => {
        // Plusieurs tables n'ont aucune ligne sur la base de test (retraits, remboursements, réservations…) : les lectures
        // ci-dessus n'y prouvent rien. Ici, chaque règle est évaluée par Postgres, sous le rôle et les jetons réels, sur une
        // ligne fabriquée en mémoire qui appartient à la cliente (tous les identifiants à elle, tout indicateur à faux).
        const seen = await inspect(async (c) => {
            const rules = (await c.query<{ rule: string; rel: string; tbl: string; qual: string; line: Row }>(
                `SELECT p.tablename || ' / ' || p.policyname AS rule, format('%I.%I', p.schemaname, p.tablename) AS rel, p.tablename AS tbl, p.qual,
                        (SELECT jsonb_object_agg(a.attname, CASE WHEN a.atttypid = 'uuid'::regtype THEN to_jsonb($1::text) ELSE 'false'::jsonb END)
                           FROM pg_attribute a
                          WHERE a.attrelid = format('%I.%I', p.schemaname, p.tablename)::regclass AND a.attnum > 0 AND NOT a.attisdropped
                            AND a.atttypid IN ('uuid'::regtype, 'boolean'::regtype)) AS line
                   FROM pg_policies p
                  WHERE p.schemaname IN ('public', 'storage') AND p.cmd IN ('SELECT', 'ALL') ORDER BY 1`, [client.userId])).rows;
            const lit = (r: { tbl: string; line: Row }) => c.escapeLiteral(JSON.stringify({
                ...r.line,
                ...(r.tbl === 'admin_signals' ? { kind: 'EVENT_SUBMITTED' } : {}),
                ...(r.tbl === 'objects' ? { bucket_id: BUCKET, name: `${client.userId}/piece.pdf` } : {}),
            }));
            const evaluate = (extra: string) => rules.map((r) => `SELECT ${c.escapeLiteral(r.rule)} AS rule, COALESCE((SELECT (${r.qual})${extra}
                FROM jsonb_populate_record(NULL::${r.rel}, ${lit(r)}::jsonb) AS "${r.tbl}"), FALSE) AS ok`).join('\nUNION ALL\n');
            const out: Record<string, { lues: string[]; temoin: number }> = {};
            await c.query('SET LOCAL ROLE authenticated');
            for (const [who, token] of [['cliente', client.accessToken], ['autre', buyer.accessToken], ['admin', none.accessToken], ['super', superadmin.accessToken]] as const) {
                await c.query(`SELECT set_config('request.jwt.claims', $1, TRUE)`, [Buffer.from(token.split('.')[1], 'base64url').toString('utf8')]);
                const open = async (extra: string) => (await c.query<{ rule: string; ok: boolean }>(evaluate(extra))).rows.filter((r) => r.ok).map((r) => r.rule);
                out[who] = { lues: await open(''), temoin: (await open(' OR public.is_admin()')).length };
            }
            return { total: rules.length, out };
        });
        const tables = (rules: string[]) => [...new Set(rules.map((r) => r.split(' / ')[0]))].sort();
        const everyone = new Set(seen.out.autre.lues); // règles ouvertes à toute personne connectée
        const beyond = (who: string) => tables(seen.out[who].lues.filter((r) => !everyone.has(r)));
        console.log(`[LC1] n° 1 e : ${seen.total} règles ; toute personne connectée : ${tables([...everyone]).join(', ') || 'aucune'} ; la cliente, sur sa ligne : ${beyond('cliente').join(', ')} ; SUPERADMIN : ${beyond('super').join(', ')}`);
        // Contre-vérification, M3 : une règle ajoutée, retirée, ou remplacée par USING (TRUE), se voit ici
        assert.equal(seen.total, 46, 'nombre de règles évaluées (45 dans public depuis le lot B3, 1 dans storage)');
        assert.deepEqual(tables([...everyone]), ['event_status_transitions', 'public_category_stock', 'public_event_state'], 'tables ouvertes à toute personne connectée');
        // Témoins : la ligne est lisible par sa titulaire ; une règle à laquelle on rajoute is_admin() s'ouvre à ces deux jetons
        for (const t of ['users', 'user_roles', 'partners', 'tickets', 'ticket_transfers', 'withdrawals', 'referral_commissions',
            'referral_relationships', 'hall_reservations', 'table_reservations', 'objects']) {
            assert.ok(beyond('cliente').includes(t), `témoin : la titulaire lit sa ligne de ${t}`);
        }
        assert.deepEqual([seen.out.admin.temoin, seen.out.super.temoin], [seen.total, seen.total], 'témoin : avec OR is_admin(), chaque règle s\'ouvrirait');
        assert.ok(seen.out.autre.temoin < seen.total, 'témoin : is_admin() ne répond pas vrai à une cliente');
        assert.deepEqual(beyond('admin'), [], 'règles ouvertes à un ADMIN sans aucun droit');
        assert.deepEqual(beyond('super'), ['admin_signals', ...PILOT_TABLES].sort(), 'règles ouvertes au SUPERADMIN');
    });

    test('n° 2. un seul droit à la fois, pour chacun : seulement les tables du temps réel de ce droit', async () => {
        const admin = await newAdmin('lc1-un-droit');
        await assertPower(admin.accessToken, 'l\'ADMIN à un seul droit');
        const actual: Record<string, { tables: string[]; signaux: string[] }> = {};
        const expected: typeof actual = {};
        for (const permission of ADMIN_PERMISSIONS) {
            const { error: del } = await service.from('admin_permissions').delete().eq('user_id', admin.userId);
            assert.equal(del, null, del?.message);
            const { error: ins } = await service.from('admin_permissions').insert({ user_id: admin.userId, permission });
            assert.equal(ins, null, `${permission} : ${ins?.message}`);
            const seen = await extraRows(admin, relations, clientRows);
            actual[permission] = { tables: Object.keys(seen).sort(), signaux: kindsOf(seen.admin_signals) };
            const kinds = kindsFor(permission);
            expected[permission] = {
                tables: [...(kinds.length > 0 ? ['admin_signals'] : []), ...(permission === 'events.read' ? PILOT_TABLES : [])].sort(), signaux: kinds,
            };
        }
        for (const [p, s] of Object.entries(actual)) console.log(`[LC1] n° 2 ${p} : ${s.tables.join(', ') || 'rien'}${s.signaux.length ? ` ; signaux ${s.signaux.join(', ')}` : ''}`);
        assert.deepEqual(actual, expected);
    });
});

// ── n° 1 (temps réel), n° 6, n° 7 ──────────────────────────────────────────

describe('n° 1, n° 6 et n° 7 — temps réel', () => {
    interface PilotProbe { table: string; produce: () => Promise<string>; matches: (e: ReceivedChange, marker: string) => boolean }

    const probes: PilotProbe[] = [
        { table: 'ticket_scans', produce: logScan, matches: (e, m) => e.new.payload_hash === m },
        { table: 'scan_incidents', produce: logIncident, matches: (e, m) => e.new.id === m },
        { table: 'controller_shifts', produce: touchShift, matches: (e, m) => e.new.id === shiftId && Date.parse(String(e.new.updated_at)) === Date.parse(m) },
        { table: 'event_status_history', produce: newHistoryRow, matches: (e, m) => e.new.id === m },
        { table: 'ticket_categories', produce: touchHiddenCategory, matches: (e, m) => e.new.description === m },
    ];

    /** Un canal par table, sur toute la table (sans filtre : l'attaquant demande tout). */
    async function listen(who: Pick<Buyer, 'email' | 'userId'>, label: string, tables: string[]): Promise<{ client: SupabaseClient; userId: string; feeds: Record<string, Collector> }> {
        const c = await signedInClient({ email: who.email });
        const feeds = Object.fromEntries(tables.map((table) => [table, subscribeCollect(c, { table }, { label: `${label} ${table}` })]));
        await Promise.all(Object.values(feeds).map((f) => f.ready));
        return { client: c, userId: who.userId, feeds };
    }

    const carriesData = (e: ReceivedChange): boolean => Object.keys(e.new).length > 0 || Object.keys(e.old).length > 0;

    test('n° 7. les tables éprouvées sont celles que l\'écran de pilotage écoute', () => {
        const src = fs.readFileSync('app/partner/events/[id]/page.tsx', 'utf8');
        const listened = [...src.matchAll(/\{\s*table:\s*'([a-z_]+)'/g)].map((m) => m[1]);
        assert.deepEqual([...new Set(listened)].sort(), probes.map((p) => p.table).sort(), 'liste à mettre à jour avec l\'écran');
    });

    test('n° 7 et n° 1. pilotage en direct pour un ADMIN events.read ; aucune table publiée pour un ADMIN sans droit ou avec un autre droit', async () => {
        const published = await inspect(async (c) => (await c.query<{ t: string }>(
            `SELECT tablename AS t FROM pg_publication_tables WHERE pubname = 'supabase_realtime' AND schemaname = 'public' ORDER BY 1`)).rows.map((r) => r.t));
        const priv = published.filter((t) => !t.startsWith('public_'));
        for (const p of probes) assert.ok(priv.includes(p.table), `${p.table} publiée`);
        const reader = await newAdmin('lc1-events', ['events.read']);
        const other = await newAdmin('lc1-autre', ['users.read', 'payments.read']);
        const witness = await listen(reader, 'ADMIN events.read', probes.map((p) => p.table));
        const spies = [await listen(none, 'ADMIN sans droit', priv), await listen(other, 'ADMIN sans events.read', priv)];
        try {
            for (const p of probes) {
                const sent: string[] = [];
                await produceUntilReceived(witness.feeds[p.table], async () => { sent.push(await p.produce()); }, (e) => sent.some((m) => p.matches(e, m)),
                    { what: `n° 7 : ${p.table} reçue en direct par l'ADMIN events.read` });
            }
            for (const kind of Object.keys(SIGNAL_RIGHTS)) await insertSignal(kind);
            const marker = await touchHiddenCategory();
            await waitForEvent(witness.feeds.ticket_categories, (e) => e.new.description === marker, RECEIVE_TIMEOUT_MS, 'sentinelle reçue par l\'ADMIN events.read');
            let wait = 2_000;
            for (const spy of spies) {
                for (const feed of Object.values(spy.feeds)) {
                    // Ses propres lignes (un avis à son nom) ne sont pas une fuite
                    const foreign = (e: ReceivedChange): boolean => carriesData(e) && !JSON.stringify([e.new, e.old]).includes(spy.userId);
                    await expectNothing(feed, wait, foreign, `n° 1 : ${feed.label}`);
                    wait = 0;
                }
            }
            console.log(`[LC1] n° 7 : ${probes.length} tables reçues par events.read ; n° 1 : ${priv.length} tables publiées muettes pour deux ADMIN sans ce droit`);
        } finally {
            await disposeClients(witness.client, ...spies.map((s) => s.client));
        }
    });

    test('n° 6. droit retiré pendant l\'abonnement : plus aucun message, sans attendre une reconnexion', async () => {
        const kept = await newAdmin('lc1-garde', ['events.read']);
        const lost = await newAdmin('lc1-perd', ['events.read']);
        const a = await listen(kept, 'ADMIN qui garde son droit', ['ticket_scans']);
        const b = await listen(lost, 'ADMIN qui perd son droit', ['ticket_scans']);
        try {
            const sent: string[] = [];
            const sees = (e: ReceivedChange): boolean => sent.includes(String(e.new.payload_hash));
            await produceUntilReceived(b.feeds.ticket_scans, async () => { sent.push(await logScan()); }, sees, { what: 'avant : l\'ADMIN reçoit les scans' });
            await produceUntilReceived(a.feeds.ticket_scans, async () => { sent.push(await logScan()); }, sees, { what: 'avant : le témoin reçoit les scans' });
            const { error } = await service.from('admin_permissions').delete().eq('user_id', lost.userId);
            assert.equal(error, null, error?.message);
            const after1 = await logScan();
            const after2 = await logScan();
            await waitForEvent(a.feeds.ticket_scans, (e) => e.new.payload_hash === after1, RECEIVE_TIMEOUT_MS, 'le témoin reçoit le scan suivant');
            await waitForEvent(a.feeds.ticket_scans, (e) => e.new.payload_hash === after2, RECEIVE_TIMEOUT_MS, 'le témoin reçoit la sentinelle');
            await expectNothing(b.feeds.ticket_scans, 2_000, (e) => [after1, after2].includes(String(e.new.payload_hash)), 'n° 6 : scan reçu après le retrait du droit');
            const rest = await userClient(lost.accessToken).from('ticket_scans').select('id').eq('event_id', ev.eventId);
            assert.deepEqual([rest.error, rest.data], [null, []], 'et plus rien par la REST');
        } finally {
            await disposeClients(a.client, b.client);
        }
    });
});

// ── n° 9 ───────────────────────────────────────────────────────────────────

describe('n° 9 — GraphQL', () => {
    async function graphql(token: string, query: string): Promise<{ status: number; body: { data?: Record<string, unknown> | null; errors?: unknown; message?: string } }> {
        const res = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/graphql/v1`, {
            method: 'POST',
            headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, authorization: `Bearer ${token}`, 'content-type': 'application/json' },
            body: JSON.stringify({ query }),
        });
        return { status: res.status, body: (await res.json().catch(() => ({}))) as never };
    }

    test('rien de plus que par la REST ; inactif : aucune donnée servie', async () => {
        const active = await inspect(async (c) => (await c.query(`SELECT 1 FROM pg_extension WHERE extname = 'pg_graphql'`)).rows.length === 1);
        const ownFiche = await graphql(partner.accessToken, '{ partnersCollection(first: 30) { edges { node { id } } } }');
        console.log(`[LC1] n° 9 pg_graphql ${active ? 'actif' : 'inactif'} ; fiche de la partenaire par GraphQL : HTTP ${ownFiche.status} ${JSON.stringify(ownFiche.body).slice(0, 300)}`);
        if (!active) {
            assert.ok(!ownFiche.body.data, 'extension absente : aucune donnée ne doit sortir');
            for (const account of [none, superadmin]) {
                const r = await graphql(account.accessToken, '{ usersCollection(first: 30) { edges { node { id } } } }');
                assert.ok(!r.body.data, `GraphQL inactif : ${JSON.stringify(r.body).slice(0, 200)}`);
            }
            return;
        }
        const idsOf = (body: { data?: Record<string, unknown> | null }, table: string): string[] => {
            const c = body.data?.[`${table}Collection`] as { edges?: Array<{ node: Row }> } | null | undefined;
            assert.ok(c?.edges, `${table} : réponse GraphQL inattendue ${JSON.stringify(body).slice(0, 300)}`);
            return c!.edges!.map((e) => String(Object.values(e.node)[0]));
        };
        assert.deepEqual(idsOf(ownFiche.body, 'partners'), [partner.partnerId], 'témoin : GraphQL répond, la partenaire y lit sa fiche');
        for (const [who, account] of [['ADMIN sans droit', none], ['SUPERADMIN', superadmin]] as const) {
            const seen: Record<string, string[]> = {};
            for (const [table, field] of [['users', 'id'], ['partners', 'id'], ['payments', 'id'], ['refunds', 'id'], ['tickets', 'id'], ['audit_logs', 'id'], ['platform_settings', 'key'], ['event_cancellations', 'id']]) {
                const r = await graphql(account.accessToken, `{ ${table}Collection(first: 30) { edges { node { ${field} } } } }`);
                seen[table] = idsOf(r.body, table);
            }
            assert.deepEqual(seen, {
                users: [account.userId], partners: [], payments: [], refunds: [], tickets: [], audit_logs: [], platform_settings: [], event_cancellations: [],
            }, `${who} : lignes lues par GraphQL`);
        }
    });
});

// ── n° 10 ──────────────────────────────────────────────────────────────────

describe('n° 10 — connexion : chacun lit sa propre ligne', () => {
    test('les deux lectures de l\'écran de connexion, pour chaque rôle, avant tout code administrateur', async () => {
        const src = fs.readFileSync('components/auth/LoginForm.tsx', 'utf8');
        assert.match(src, /from\('users'\)\.select\('role, status'\)\.eq\('id', userId\)/, 'lecture de l\'écran de connexion (users)');
        assert.match(src, /from\('user_roles'\)\.select\('role'\)\.eq\('user_id', userId\)/, 'lecture de l\'écran de connexion (user_roles)');
        const rawAdmin = await rawAccount('lc1-admin', 'ADMIN', []);
        const rawSuper = await rawAccount('lc1-super', 'SUPERADMIN');
        const cases: Array<[string, string, string, string]> = [
            ['cliente', client.userId, (await newSession(client.email)).token, 'CLIENT'],
            ['partenaire', partner.userId, (await newSession(partner.email)).token, 'PARTENAIRE'],
            ['contrôleur', controller.userId, (await newSession(controller.email)).token, 'CONTROLEUR'],
            ['ADMIN sans code', rawAdmin.userId, rawAdmin.token, 'ADMIN'],
            ['SUPERADMIN sans code', rawSuper.userId, rawSuper.token, 'SUPERADMIN'],
            ['ADMIN, code passé', none.userId, none.accessToken, 'ADMIN'],
            ['SUPERADMIN, code passé', superadmin.userId, superadmin.accessToken, 'SUPERADMIN'],
        ];
        for (const [who, userId, token, role] of cases) {
            const db = userClient(token);
            const profile = await db.from('users').select('role, status').eq('id', userId).maybeSingle();
            assert.equal(profile.error, null, `${who} : ${profile.error?.message}`);
            assert.equal(profile.data?.status, 'ACTIF', `${who} : son compte`);
            const roles = await db.from('user_roles').select('role').eq('user_id', userId);
            assert.equal(roles.error, null, `${who} : ${roles.error?.message}`);
            assert.ok((roles.data ?? []).some((r) => r.role === role), `${who} : son rôle ${role} (${JSON.stringify(roles.data)})`);
            const everyone = await db.from('users').select('id');
            assert.deepEqual([everyone.error, (everyone.data ?? []).map((r) => r.id)], [null, [userId]], `${who} : sa ligne, et elle seule`);
        }
    });
});

/**
 * Lot « Catégories gérées par le super-admin » — routes et base (migrations 20270303000001 et 20270303000002).
 *  1. Qui : anon 401, client et ADMIN 403 (SUPERADMIN_ONLY), super-administrateur sans mot de passe ni code récents 403 ;
 *     la table n'est ni lisible ni écrivable par l'API, les fonctions ne s'exécutent pas, service_role ne fait que lire.
 *  2. Parcours : préparer la photo, créer, choisir par la partenaire, refus d'une catégorie masquée ou inconnue, modification
 *     d'un événement dont la catégorie est masquée depuis.
 *  3. Suppression refusée (409 CATEGORY_USED) dès qu'un événement, même brouillon, l'utilise ; permise sinon, photo effacée.
 *  4. Ordre : liste complète seulement ; masquer ; dernière catégorie visible gardée ; noms en double refusés.
 *  5. Journal : une ligne par action, jamais pour une action refusée ou sans effet.
 *     Photo d'une catégorie citée : la purge du stockage ne l'efface pas.
 *  6. Migrations rejouables ; reprise d'une base d'avant le lot (type énuméré) sans perte.
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { NextRequest } from 'next/server';
import sharp from 'sharp';
import { inRolledBackTransaction, inspect } from '../helpers/db';
import { createDraftEvent } from './cycle-helpers';
import { callRoute, confirmIdentity, show, type CallResult } from './f3d-helpers';
import { newPartner, type TestPartner } from './finance-helpers';
import { newAdmin, type TestAdmin } from './notif-helpers';
import { newBuyer, service } from './paiement-helpers';

const LIST = '../../app/api/admin/categories/route';
const ITEM = '../../app/api/admin/categories/[id]/route';
const ORDER = '../../app/api/admin/categories/ordre/route';
const PHOTO = '../../app/api/admin/categories/photo/route';
const FORM = '../../app/api/partner/event-categories/route';
const STAMP = randomUUID().replace(/-/g, '').slice(0, 4).toUpperCase();

interface Cat { id: string; name: string; visible: boolean; photoUrl: string | null; eventsTotal: number; eventsUpcoming: number }
type Row = Record<string, unknown>;

let boss: TestAdmin;
let P: TestPartner;
const created: string[] = [];

const body = (name: string, extra: Row = {}): Row => ({ name, short_name: `S${STAMP}`, icon: 'trophy', color: 'vert', photo: null, ...extra });

async function create(payload: Row, token: string | null = boss.accessToken): Promise<CallResult> {
    const r = await callRoute(LIST, 'POST', '/api/admin/categories', token, payload);
    if (r.status === 201) created.push(String((r.body.category as Cat).id));
    return r;
}
const patch = (id: string, payload: Row): Promise<CallResult> => callRoute(ITEM, 'PATCH', `/api/admin/categories/${id}`, boss.accessToken, payload, { id });
const remove = (id: string): Promise<CallResult> => callRoute(ITEM, 'DELETE', `/api/admin/categories/${id}`, boss.accessToken, undefined, { id });
const reorder = (ids: string[]): Promise<CallResult> => callRoute(ORDER, 'POST', '/api/admin/categories/ordre', boss.accessToken, { ids });

async function list(): Promise<Cat[]> {
    const r = await callRoute(LIST, 'GET', '/api/admin/categories', boss.accessToken);
    assert.equal(r.status, 200, show(r));
    return r.body.categories as Cat[];
}

async function proposed(current?: string): Promise<string[]> {
    const r = await callRoute(FORM, 'GET', `/api/partner/event-categories${current ? `?actuelle=${current}` : ''}`, P.accessToken);
    assert.equal(r.status, 200, show(r));
    return (r.body.categories as Array<{ id: string }>).map((c) => c.id);
}

async function audits(id: string | null, action: string): Promise<Array<{ user_id: string | null; user_role: string | null; old_value: Row | null; new_value: Row | null }>> {
    let q = service.from('audit_logs').select('user_id, user_role, old_value, new_value').eq('object_type', 'event_categories').eq('action', action).eq('user_id', boss.userId);
    if (id) q = q.eq('metadata->>category_id', id);
    const { data, error } = await q;
    assert.equal(error, null, error?.message);
    return data as Awaited<ReturnType<typeof audits>>;
}

async function createEvent(category: string): Promise<Row> {
    const day = new Date(Date.now() + 12 * 86_400_000).toISOString().slice(0, 10);
    const { data, error } = await service.rpc('event_create', {
        p: { actor_id: P.userId, event: { title: `Tournoi ${STAMP}`, category, start_date: day, start_time: '20:00:00', location: 'Stade de test', city: 'Dakar', latitude: 14.7167, longitude: -17.4677 } },
    });
    assert.equal(error, null, error?.message);
    return data as Row;
}

async function updateEvent(eventId: string, change: Row): Promise<Row> {
    const { data: ev } = await service.from('events').select('updated_at').eq('id', eventId).single();
    const { data, error } = await service.rpc('event_update', { p: { event_id: eventId, actor_id: P.userId, patch: change, expected_updated_at: ev!.updated_at } });
    assert.equal(error, null, error?.message);
    return data as Row;
}

async function preparePhoto(): Promise<string> {
    const image = await sharp({ create: { width: 1200, height: 800, channels: 3, background: '#1f6f66' } }).jpeg().toBuffer();
    const form = new FormData();
    form.append('file', new File([new Uint8Array(image)], 'sport.jpg', { type: 'image/jpeg' }));
    const { POST } = (await import(PHOTO)) as { POST: (req: NextRequest) => Promise<Response> };
    const res = await POST(new NextRequest('http://localhost:3000/api/admin/categories/photo', { method: 'POST', body: form, headers: { authorization: `Bearer ${boss.accessToken}` } }));
    const json = (await res.json()) as { photo?: string };
    assert.equal(res.status, 200, JSON.stringify(json).slice(0, 200));
    return json.photo!;
}

const stored = (url: string): string => url.slice(url.indexOf('/public-images/') + '/public-images/'.length);
async function photoExists(url: string): Promise<boolean> {
    const { data } = await service.storage.from('public-images').download(stored(url));
    return data !== null;
}

before(async () => {
    boss = await newAdmin('lcat-boss', [], { role: 'SUPERADMIN' });
    await confirmIdentity(boss);
    P = await newPartner('lcat-organisateur');
});

after(async () => {
    // Les catégories de la suite : supprimées si rien ne les utilise, sinon masquées (leurs événements restent)
    for (const id of created) {
        const r = await remove(id);
        assert.ok([200, 404, 409].includes(r.status), `nettoyage de ${id} : ${show(r)}`);
        if (r.status === 409) assert.equal((await patch(id, { visible: false })).status, 200, `nettoyage de ${id}`);
    }
});

describe('1. réservé au super-administrateur', () => {
    test('anon 401, client et ADMIN 403, super-administrateur sans identité récente 403 ; rien n’est écrit', async () => {
        const name = `Refus ${STAMP}`;
        assert.equal((await create(body(name), null)).status, 401);
        const client = await newBuyer('lcat-client');
        assert.equal((await create(body(name), client.accessToken)).status, 403);
        const admin = await newAdmin('lcat-admin', ['events.read', 'events.write', 'settings.read', 'settings.write']);
        for (const r of [await create(body(name), admin.accessToken), await callRoute(LIST, 'GET', '/api/admin/categories', admin.accessToken)]) {
            assert.deepEqual([r.status, r.body.code], [403, 'SUPERADMIN_ONLY'], show(r));
        }
        const other = await newAdmin('lcat-boss-b', [], { role: 'SUPERADMIN' });
        const r = await create(body(name), other.accessToken);
        assert.deepEqual([r.status, r.body.code], [403, 'PASSWORD_CONFIRMATION_REQUIRED'], show(r));
        // La base revérifie, même appelée par le serveur
        const { data } = await service.rpc('event_category_create', { p: { actor_id: admin.userId, ...body(name) } });
        assert.equal((data as Row).code, 'SUPERADMIN_ONLY');
        assert.ok(!(await list()).some((c) => c.name === name));
    });

    test('table et fonctions fermées à l’API ; service_role lit seulement', async () => {
        const client = (token?: string): SupabaseClient => createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
            auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }, ...(token ? { global: { headers: { Authorization: `Bearer ${token}` } } } : {}),
        });
        for (const [label, c] of [['anon', client()], ['super-administrateur par REST', client(boss.accessToken)]] as const) {
            assert.ok((await c.from('event_categories').select('id')).error, `${label} : lecture directe`);
            assert.ok((await c.from('event_categories').update({ name: 'Piraté' }).eq('id', 'CONCERT')).error, `${label} : modification directe`);
            assert.ok((await c.rpc('event_category_create', { p: {} })).error, `${label} : fonction`);
        }
        assert.ok((await service.from('event_categories').update({ name: 'Piraté' }).eq('id', 'CONCERT')).error, 'service_role : écriture directe refusée');
        assert.equal((await service.from('event_categories').select('id')).error, null);
        const rows = await inspect(async (db) => (await db.query<{ sig: string; api: boolean; svc: boolean; safe: boolean }>(`
            SELECT p.oid::regprocedure::text AS sig,
                   has_function_privilege('anon', p.oid, 'EXECUTE') OR has_function_privilege('authenticated', p.oid, 'EXECUTE') AS api,
                   has_function_privilege('service_role', p.oid, 'EXECUTE') AS svc,
                   p.prosecdef AND COALESCE(p.proconfig::text, '') LIKE '%search_path=public%' AS safe
              FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
             WHERE p.proname LIKE 'event\\_categor%' AND n.nspname IN ('public', 'private')`)).rows);
        assert.equal(rows.length, 10, rows.map((r) => r.sig).join(', '));
        assert.deepEqual(rows.filter((r) => r.api || !r.safe).map((r) => r.sig), []);
        assert.deepEqual(rows.filter((r) => r.svc === r.sig.startsWith('private.')).map((r) => r.sig), [], 'public : service_role ; private : personne');
    });
});

describe('2. créer, choisir, masquer', () => {
    test('photo préparée puis stockée ; proposée aussitôt à la partenaire ; événement créé ; masquée : refusée à la création, gardée en édition', async () => {
        const made = await create(body(`Théâtre & Danse ${STAMP}`, { photo: await preparePhoto() }));
        assert.equal(made.status, 201, show(made));
        const cat = made.body.category as Cat;
        assert.match(cat.id, new RegExp(`^THEATRE_DANSE_${STAMP}$`), 'identifiant tiré du nom, sans accent');
        assert.ok(cat.photoUrl && (await photoExists(cat.photoUrl)), 'photo stockée');
        assert.equal((await list()).at(-1)?.id, cat.id, 'à la fin de la liste');
        assert.ok((await proposed()).includes(cat.id), 'proposée aussitôt');

        const ev = await createEvent(cat.id);
        assert.equal(ev.ok, true, JSON.stringify(ev).slice(0, 300));
        const draft = await createDraftEvent(P, `lcat-${STAMP}`, [{ name: 'Standard', price: 0, total: 10 }], { startsInHours: 96 });
        assert.equal((await updateEvent(draft.eventId, { category: cat.id })).ok, true, 'brouillon passé dans la nouvelle catégorie');
        assert.equal((await list()).find((c) => c.id === cat.id)?.eventsTotal, 2);

        const hidden = await patch(cat.id, { visible: false });
        assert.equal(hidden.status, 200, show(hidden));
        assert.ok(!(await proposed()).includes(cat.id), 'masquée : plus proposée');
        assert.ok((await proposed(cat.id)).includes(cat.id), 'en édition, le type enregistré reste proposé');
        for (const bad of [cat.id, 'INCONNUE', 'concert; drop']) {
            const r = await createEvent(bad);
            assert.deepEqual([r.ok, r.code, r.field], [false, 'INVALID_INPUT', 'category'], `${bad} : ${JSON.stringify(r).slice(0, 200)}`);
        }
        assert.equal((await updateEvent(draft.eventId, { title: `Tournoi gardé ${STAMP}` })).ok, true, 'édition d’un événement dont la catégorie est masquée');
        assert.equal((await updateEvent(draft.eventId, { category: 'CONCERT' })).ok, true);
        const back = await updateEvent(draft.eventId, { category: cat.id });
        assert.deepEqual([back.ok, back.field], [false, 'category'], 'revenir vers une catégorie masquée est refusé');
        const { error } = await service.from('events').update({ category: 'INCONNUE' }).eq('id', draft.eventId);
        assert.equal(error?.code, '23503', 'aucun événement orphelin, même par écriture directe');
    });

    test('modifier : nom en double refusé, nom changé, identifiant gardé ; ancienne photo effacée', async () => {
        const made = (await create(body(`Lecture ${STAMP}`, { photo: await preparePhoto() }))).body.category as Cat;
        const dup = await create(body(`lecture ${STAMP.toLowerCase()}`));
        assert.deepEqual([dup.status, dup.body.code], [409, 'NAME_TAKEN'], show(dup));
        for (const [payload, code] of [[body('X'), 'INVALID_NAME'], [body(`Long ${STAMP}`, { short_name: 'Beaucoup trop long' }), 'INVALID_SHORT_NAME']] as const) {
            const r = await create(payload);
            assert.deepEqual([r.status, r.body.code], [400, code], show(r));
        }
        assert.equal((await create(body(`Forme ${STAMP}`, { icon: 'inconnue' }))).status, 400);
        assert.equal((await create(body(`Forme ${STAMP}`, { photo: 'https://exemple.test/x.webp' }))).status, 400, 'adresse de photo libre refusée');
        const r = await patch(made.id, body(`Livres ${STAMP}`, { icon: 'book-open', photo: null }));
        assert.equal(r.status, 200, show(r));
        const now = r.body.category as Cat;
        assert.deepEqual([now.id, now.name, now.photoUrl], [made.id, `Livres ${STAMP}`, null]);
        assert.equal(await photoExists(made.photoUrl!), false, 'ancienne photo effacée');
        assert.equal((await patch(made.id, body(`Livres ${STAMP}`, { icon: 'book-open', photo: 'inchangee' }))).status, 200);
        assert.equal((await audits(made.id, 'EVENT_CATEGORY_UPDATED')).length, 1, 'rien de changé : rien de journalisé');
    });
});

describe('3. suppression', () => {
    test('refusée (CATEGORY_USED) pour une catégorie utilisée, même par un brouillon ; permise pour une catégorie jamais utilisée', async () => {
        const used = (await create(body(`Régate ${STAMP}`))).body.category as Cat;
        const ev = await createEvent(used.id);
        assert.equal(ev.ok, true, JSON.stringify(ev).slice(0, 300));
        const refused = await remove(used.id);
        assert.deepEqual([refused.status, refused.body.code], [409, 'CATEGORY_USED'], show(refused));
        assert.match(String(refused.body.error), /Masquez-la/);
        assert.ok((await list()).some((c) => c.id === used.id), 'toujours là');
        assert.equal((await audits(used.id, 'EVENT_CATEGORY_DELETED')).length, 0);
        // Les quatre d'origine sont protégées par leurs événements, et par la clé étrangère même sans la fonction
        await inRolledBackTransaction(async (db) => {
            await assert.rejects(db.query('DELETE FROM public.event_categories WHERE id = $1', [used.id]), /events_category_fkey/);
        });

        const free = (await create(body(`Échecs ${STAMP}`, { photo: await preparePhoto() }))).body.category as Cat;
        assert.equal((await remove(free.id)).status, 200);
        assert.ok(!(await list()).some((c) => c.id === free.id));
        assert.equal(await photoExists(free.photoUrl!), false, 'sa photo est effacée');
        assert.equal((await audits(free.id, 'EVENT_CATEGORY_DELETED')).length, 1);
        assert.equal((await remove(free.id)).status, 404);
    });
});

describe('4. ordre et visibilité', () => {
    test('liste complète enregistrée et journalisée ; incomplète, en double ou inconnue : 409, rien ne change', async () => {
        const start = (await list()).map((c) => c.id);
        try {
            const turned = [...start].reverse();
            const r = await reorder(turned);
            assert.deepEqual([r.status, r.body.changed], [200, true], show(r));
            assert.deepEqual((await list()).map((c) => c.id), turned);
            const log = await audits(null, 'EVENT_CATEGORY_REORDERED');
            assert.equal(log.length, 1);
            assert.deepEqual([log[0].user_role, log[0].old_value, log[0].new_value], ['SUPERADMIN', { order: start }, { order: turned }]);
            for (const bad of [turned.slice(1), [...turned.slice(1), turned[1]], [...turned, 'INCONNUE']]) {
                const x = await reorder(bad);
                assert.deepEqual([x.status, x.body.code], [409, 'ORDER_STALE'], show(x));
            }
            assert.deepEqual((await list()).map((c) => c.id), turned);
        } finally {
            assert.equal((await reorder(start)).status, 200, 'ordre remis');
        }
    });

    test('masquer puis réafficher, journalisés ; la dernière catégorie visible ne peut être ni masquée ni supprimée', async () => {
        const c = (await create(body(`Cirque ${STAMP}`))).body.category as Cat;
        for (const visible of [false, false, true]) assert.equal((await patch(c.id, { visible })).status, 200);
        assert.equal((await audits(c.id, 'EVENT_CATEGORY_HIDDEN')).length, 1, 'déjà masquée : rien de plus');
        assert.equal((await audits(c.id, 'EVENT_CATEGORY_SHOWN')).length, 1);
        await inRolledBackTransaction(async (db) => {
            await db.query('UPDATE public.event_categories SET is_visible = (id = $1)', [c.id]);
            // Identité tenue pour confirmée, dans cette transaction annulée seulement (elle est prouvée au groupe 1)
            await db.query("CREATE OR REPLACE FUNCTION public.admin_identity_check(p jsonb) RETURNS text LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS 'SELECT NULL::text'");
            const p = { actor_id: boss.userId, id: c.id, is_visible: false };
            const hide = (await db.query<{ r: Row }>('SELECT public.event_category_set_visible($1::jsonb) AS r', [JSON.stringify(p)])).rows[0].r;
            assert.equal(hide.code, 'LAST_VISIBLE', JSON.stringify(hide));
            const del = (await db.query<{ r: Row }>('SELECT public.event_category_delete($1::jsonb) AS r', [JSON.stringify(p)])).rows[0].r;
            assert.equal(del.code, 'LAST_VISIBLE', JSON.stringify(del));
        });
    });
});

describe('5. journal et photos citées', () => {
    test('création journalisée au nom du super-administrateur ; photo d’une catégorie citée par le stockage public', async () => {
        const c = (await create(body(`Photo ${STAMP}`, { photo: await preparePhoto() }))).body.category as Cat;
        const log = await audits(c.id, 'EVENT_CATEGORY_CREATED');
        assert.equal(log.length, 1);
        assert.deepEqual([log[0].user_id, log[0].user_role, log[0].old_value, (log[0].new_value ?? {}).name], [boss.userId, 'SUPERADMIN', null, c.name]);
        const { data, error } = await service.rpc('storage_public_citations');
        assert.equal(error, null, error?.message);
        assert.ok(JSON.stringify(data).includes(stored(c.photoUrl!)), 'la purge du stockage ne l’efface pas');
    });
});

describe('6. migrations rejouables, sans perte', () => {
    test('appliquées deux fois de plus (transaction annulée) : mêmes événements, mêmes catégories ; une catégorie supprimée ne revient pas', async () => {
        const files = ['20270303000001_lcat_categories.sql', '20270303000002_lcat_evenements.sql'].map((n) => fs.readFileSync(path.resolve(process.cwd(), 'supabase/migrations', n), 'utf8'));
        for (const sql of files) assert.doesNotMatch(sql, /^\s*(BEGIN|COMMIT)\s*;\s*$/im, 'la migration ne gère pas elle-même sa transaction');
        await inRolledBackTransaction(async (db) => {
            const photo = async () => [
                (await db.query("SELECT COALESCE(category, '—') AS c, count(*)::int AS n FROM public.events GROUP BY 1 ORDER BY 1")).rows,
                (await db.query('SELECT * FROM public.event_categories ORDER BY id')).rows,
            ];
            const before = await photo();
            for (let i = 0; i < 2; i++) for (const sql of files) await db.query(sql);
            assert.deepEqual(await photo(), before);
            const { rows } = await db.query<{ type: string; fk: string; policies: number; rls: boolean }>(`
                SELECT (SELECT format_type(atttypid, atttypmod) FROM pg_attribute WHERE attrelid = 'public.events'::regclass AND attname = 'category') AS type,
                       (SELECT pg_get_constraintdef(oid) FROM pg_constraint WHERE conname = 'events_category_fkey') AS fk,
                       (SELECT count(*)::int FROM pg_policies WHERE tablename = 'event_categories') AS policies,
                       (SELECT relrowsecurity FROM pg_class WHERE oid = 'public.event_categories'::regclass) AS rls`);
            assert.deepEqual(rows[0], { type: 'text', fk: 'FOREIGN KEY (category) REFERENCES event_categories(id) ON UPDATE RESTRICT ON DELETE RESTRICT', policies: 0, rls: true });
        });
    });

    test('script de vérification remis à Fallou (supabase/hotfix/2026-12-16-categories) : toutes les lignes disent OK', async () => {
        const sql = fs.readFileSync(path.resolve(process.cwd(), 'supabase/hotfix/2026-12-16-categories/03-verification.sql'), 'utf8');
        const rows = await inspect(async (db) => (await db.query<{ point: string; statut: string; detail: string }>(sql)).rows);
        assert.equal(rows.length, 17, rows.map((r) => r.point).join('\n'));
        assert.deepEqual(rows.filter((r) => r.statut !== 'OK'), []);
    });

    test('base d’avant le lot (type énuméré) : les valeurs passent telles quelles', async () => {
        const sql = fs.readFileSync(path.resolve(process.cwd(), 'supabase/migrations/20270303000001_lcat_categories.sql'), 'utf8');
        await inRolledBackTransaction(async (db) => {
            const count = async () => (await db.query("SELECT category::text AS c, count(*)::int AS n FROM public.events GROUP BY 1 ORDER BY 1")).rows;
            await db.query('ALTER TABLE public.events DISABLE TRIGGER USER');
            await db.query("UPDATE public.events SET category = 'CONCERT' WHERE category IS NOT NULL AND category NOT IN ('CONCERT', 'FESTIVAL', 'FOOD', 'SALLE')");
            await db.query('ALTER TABLE public.events ENABLE TRIGGER USER');
            await db.query('SET CONSTRAINTS ALL IMMEDIATE');
            await db.query('ALTER TABLE public.events DROP CONSTRAINT events_category_fkey');
            await db.query('ALTER TABLE public.events ALTER COLUMN category TYPE public.event_category USING category::public.event_category');
            await db.query('DROP TABLE public.event_categories');
            const before = await count();
            await db.query(sql);
            assert.deepEqual(await count(), before, 'aucun événement ne change de catégorie');
            const { rows } = await db.query<{ id: string; name: string }>('SELECT id, name FROM public.event_categories ORDER BY sort_order');
            assert.deepEqual(rows.map((r) => r.id), ['CONCERT', 'FESTIVAL', 'FOOD', 'SALLE']);
        });
    });
});

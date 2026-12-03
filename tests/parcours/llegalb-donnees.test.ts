/**
 * Lot « Légal B » — données personnelles, en base (consigne du 29/11/2026).
 *
 *  D1  G8, G9 : après l'anonymisation, aucune ligne du journal du compte ne contient son numéro, son email ni son nom ;
 *      la ligne ANONYMIZE_USER ne garde que l'identifiant et le statut ; photo, ville, code de parrainage et anciens codes,
 *      cloche, réglages des avis et accord effacés ; date d'anonymisation posée ;
 *  D2  G8, lignes passées : la migration 20270116000001 réduit les lignes des anonymisations passées et ne touche pas au
 *      reste du journal (transaction annulée) ;
 *  D3  G16, Q19 : sans accord, tout sujet facultatif est coupé (une ligne SKIPPED PREFERENCE_DISABLED par canal, jamais une
 *      absence) ; avec l'accord (case de l'inscription, réglage du profil), en attente ; un réglage enregistré est gardé ;
 *      inscription avec et sans la case ; route de l'accord ;
 *  D4  G26 : grand livre — suppression et modification refusées (FL001), même par la clé de service ; seule la date de
 *      disponibilité passe ; antidatage de démonstration seulement avec le réglage de session (transaction annulée) ;
 *  D5  G11-G15 : chaque purge à sa durée, rien de plus, idempotente, compte rendu sans contenu (horloge p_now, transaction
 *      annulée) ; pièces des partenaires remplacées et d'un partenariat fini ; garde de planification (ev_retention).
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes, randomUUID } from 'node:crypto';
import { NextRequest } from 'next/server';
import { inRolledBackTransaction } from '../helpers/db';
import { BASE_URL } from './helpers';
import { createSaleEvent, newBuyer, service, type Buyer } from './paiement-helpers';
import { buyConfirmed, newPartner, superadminId } from './finance-helpers';
import { outboxRows } from './notif-helpers';
import { registerClientFlow } from './terrain-helpers';
import { GET as consentGet, PUT as consentPut } from '../../app/api/notifications/consent/route';

type Row = Record<string, unknown>;
// Lot « theme/animation » (ajout signalé) : l'accord règle aussi « Rappels de mes favoris »
const TOPICS = ['REMINDERS', 'EVENT_UPDATES', 'AFTER_EVENT', 'PRO_ACTIVITY', 'SALES_SUMMARY', 'FAVORITES'];
const CHANNELS = ['IN_APP', 'SMS', 'EMAIL', 'PUSH'];

async function prefEnabled(userId: string, topic: string, channel: string): Promise<boolean> {
    const { data, error } = await service.rpc('notif_preference_enabled', { p_user: userId, p_topic: topic, p_channel: channel });
    assert.equal(error, null, error?.message);
    return data === true;
}

async function userRow(id: string): Promise<Row> {
    const { data, error } = await service.from('users').select('*').eq('id', id).single();
    assert.equal(error, null, error?.message);
    return data as Row;
}

describe('D1. Anonymisation : journal sans profil, effacements complémentaires (G8, G9)', () => {
    test('aucun numéro, email ni nom dans le journal du compte ; photo, ville, codes, cloche, réglages effacés', async () => {
        const { AdminService } = await import('../../lib/admin/admin.service');
        const b = await newBuyer('llegalb-anon', { firstName: 'Mariama', lastName: 'Ndiayeanonyme' });
        const alias = `EV-${String(100_000 + Math.floor(Math.random() * 899_999))}`;
        assert.equal((await service.from('users').update({ avatar_url: `https://exemple.sn/avatars/${b.userId}/photo.webp`, city: 'Thiès' }).eq('id', b.userId)).error, null);
        assert.equal((await service.from('referral_code_aliases').insert({ code: alias, user_id: b.userId })).error, null);
        assert.equal((await service.from('notifications').insert({ user_id: b.userId, type: 'TEST', title: 'Bonjour Mariama', content: 'Votre billet' })).error, null);
        const before = await userRow(b.userId);
        assert.ok(before.optional_consent_at, 'accord posé par l’aide');

        await AdminService.anonymizeUser(b.userId, { id: await superadminId(), role: 'SUPERADMIN' });

        const after = await userRow(b.userId);
        assert.deepEqual([after.avatar_url, after.city, after.referral_code, after.optional_consent_at], [null, null, null, null]);
        assert.ok(after.anonymized_at, 'date d’anonymisation posée');
        for (const [table, col] of [['referral_code_aliases', 'user_id'], ['notifications', 'user_id'], ['notification_preferences', 'user_id'], ['push_subscriptions', 'user_id']] as const) {
            const { data } = await service.from(table).select(col).eq(col, b.userId);
            assert.deepEqual(data, [], `${table} vidée`);
        }
        const { data: logs, error } = await service.from('audit_logs').select('action, object_type, old_value, new_value, metadata, ip_address')
            .or(`object_id.eq.${b.userId},user_id.eq.${b.userId}`);
        assert.equal(error, null, error?.message);
        const text = JSON.stringify(logs);
        for (const secret of [b.phone9, b.email, 'Ndiayeanonyme', 'Mariama', 'Thiès', String(before.referral_code)]) {
            assert.ok(!text.includes(secret), `« ${secret} » encore dans le journal du compte`);
        }
        const anon = (logs ?? []).find((l) => l.action === 'ANONYMIZE_USER');
        assert.ok(anon, 'ligne ANONYMIZE_USER');
        assert.deepEqual(Object.keys(anon!.old_value as Row).sort(), ['id', 'status']);
        for (const l of (logs ?? []).filter((x) => x.object_type === 'users' && x.action === 'UPDATE')) {
            for (const v of [l.old_value, l.new_value]) if (v) assert.ok(Object.keys(v as Row).every((k) => ['id', 'role', 'status', 'referral_status'].includes(k)), JSON.stringify(v));
        }
    });

    test('la fonction refuse un compte qui n’est pas anonymisé, sans rien changer', async () => {
        const b = await newBuyer('llegalb-anon-refus');
        const { data } = await service.rpc('account_anonymize_personal', { p_user: b.userId });
        assert.equal((data as Row).code, 'NOT_ANONYMIZED');
        assert.ok((await userRow(b.userId)).optional_consent_at, 'rien effacé');
    });
});

describe('D2. Lignes des anonymisations passées (migration 20270116000001, transaction annulée)', () => {
    test('ANONYMIZE_USER et lignes du déclencheur réduites ; le reste du journal intact', async () => {
        const fs = await import('node:fs');
        const sql = fs.readFileSync('supabase/migrations/20270116000001_llegalb_journal.sql', 'utf8');
        const past = await newBuyer('llegalb-passe');
        const other = await newBuyer('llegalb-autre');
        const out = await inRolledBackTransaction(async (db) => {
            await db.query(`UPDATE public.users SET status = 'SUPPRIME', first_name = 'Utilisateur', last_name = 'Supprimé' WHERE id = $1`, [past.userId]);
            const profile = { id: past.userId, phone: past.phoneE164, email: past.email, first_name: 'Awa', last_name: 'Passee', status: 'ACTIF', role: 'CLIENT' };
            const ins = async (row: Row) => (await db.query<{ id: string }>(
                `INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, old_value, new_value) VALUES ($1, 'SUPERADMIN', $2, 'users', $3, $4, $5) RETURNING id`,
                [row.user_id ?? null, row.action, row.object_id, row.old ?? null, row.new ?? null])).rows[0].id;
            const a = await ins({ action: 'ANONYMIZE_USER', object_id: past.userId, old: profile, new: { status: 'SUPPRIME' } });
            const u = await ins({ action: 'UPDATE', object_id: past.userId, old: profile, new: { ...profile, status: 'SUPPRIME' } });
            const keep = await ins({ action: 'UPDATE', object_id: other.userId, old: { id: other.userId, phone: other.phoneE164 }, new: { id: other.userId, phone: other.phoneE164 } });
            await db.query(sql);
            await db.query(sql);
            const read = async (id: string) => (await db.query<{ o: Row; n: Row }>('SELECT old_value AS o, new_value AS n FROM public.audit_logs WHERE id = $1', [id])).rows[0];
            return { a: await read(a), u: await read(u), keep: await read(keep) };
        });
        assert.deepEqual(out.a.o, { id: past.userId, status: 'ACTIF' });
        assert.deepEqual(out.u.o, { id: past.userId, role: 'CLIENT', status: 'ACTIF' });
        assert.deepEqual(out.u.n, { id: past.userId, role: 'CLIENT', status: 'SUPPRIME' });
        assert.deepEqual(out.keep.o, { id: other.userId, phone: other.phoneE164 }, 'compte non anonymisé : ligne intacte');
    });
});

describe('D3. Avis facultatifs coupés sans accord (G16, Q19)', () => {
    async function enqueueOptional(user: Buyer): Promise<Array<{ channel: string; status: string; reason: string | null }>> {
        const key = `EVENT_REACTIVATED_HOLDER:llegalb:${randomUUID()}`;
        const { error } = await service.rpc('notif_enqueue', { p: { type: 'EVENT_REACTIVATED_HOLDER', key, user_id: user.userId, data: { title: 'Gala', event_id: randomUUID() } } });
        assert.equal(error, null, error?.message);
        return (await outboxRows({ keyPrefix: `${key}:` })).map((r) => ({ channel: r.channel, status: r.status, reason: r.reason }));
    }

    test('sans accord : tout coupé, une ligne SKIPPED PREFERENCE_DISABLED par canal ; avec l’accord : en attente', async () => {
        const without = await newBuyer('llegalb-sans', { optionalNotifications: false });
        for (const t of TOPICS) for (const c of CHANNELS) assert.equal(await prefEnabled(without.userId, t, c), false, `${t}/${c}`);
        const rows = await enqueueOptional(without);
        assert.ok(rows.length > 0 && rows.every((r) => r.status === 'SKIPPED' && r.reason === 'PREFERENCE_DISABLED'), JSON.stringify(rows));

        const withConsent = await newBuyer('llegalb-avec');
        for (const t of TOPICS) for (const c of CHANNELS) assert.equal(await prefEnabled(withConsent.userId, t, c), true, `${t}/${c}`);
        const sent = await enqueueOptional(withConsent);
        assert.ok(sent.some((r) => r.status === 'PENDING'), JSON.stringify(sent));
    });

    test('compte existant : un réglage enregistré est gardé ; sans réglage, coupé', async () => {
        const b = await newBuyer('llegalb-existant', { optionalNotifications: false });
        assert.equal((await service.rpc('notification_preference_set', { p: { user_id: b.userId, topic: 'REMINDERS', channel: 'SMS', enabled: true } })).error, null);
        assert.equal(await prefEnabled(b.userId, 'REMINDERS', 'SMS'), true, 'réglage enregistré gardé');
        assert.equal(await prefEnabled(b.userId, 'REMINDERS', 'PUSH'), false, 'sans réglage : coupé');
    });

    test('inscription : case cochée → accord et sujets activés ; case absente → rien', async () => {
        const yes = await registerClientFlow();
        assert.ok((await userRow(yes.userId!)).optional_consent_at, 'accord enregistré (case cochée par l’aide)');
        assert.equal(await prefEnabled(yes.userId!, 'AFTER_EVENT', 'SMS'), true);
        const { registerStart, registerSubmit, lastSmsCode } = await import('./terrain-helpers');
        const { getFakes } = await import('../fakes');
        const { randomSenegalPhone, STRONG_PASSWORD } = await import('./helpers');
        const phone = randomSenegalPhone('77');
        const since = getFakes().sms.messagesTo(phone).length;
        assert.equal((await registerStart(phone)).status, 200);
        const res = await registerSubmit({ phone, code: lastSmsCode(phone, since), firstName: 'Khady', lastName: 'Sanscase', password: STRONG_PASSWORD, optionalNotifications: false });
        assert.equal(res.status, 200, JSON.stringify(res.body));
        const id = String(res.body.userId);
        assert.equal((await userRow(id)).optional_consent_at, null);
        assert.equal(await prefEnabled(id, 'AFTER_EVENT', 'SMS'), false);
    });

    test('route de l’accord : GET puis PUT accepte et retire', async () => {
        const b = await newBuyer('llegalb-route', { optionalNotifications: false });
        const call = async (method: 'GET' | 'PUT', body?: unknown) => {
            const req = new NextRequest(`${BASE_URL}/api/notifications/consent`, { method, headers: { 'content-type': 'application/json', authorization: `Bearer ${b.accessToken}` }, ...(body ? { body: JSON.stringify(body) } : {}) });
            const res = await (method === 'GET' ? consentGet(req) : consentPut(req));
            return { status: res.status, body: (await res.json()) as Row };
        };
        assert.deepEqual((await call('GET')).body.accepted, false);
        assert.equal((await call('PUT', { accept: true })).status, 200);
        assert.equal((await call('GET')).body.accepted, true);
        assert.equal(await prefEnabled(b.userId, 'REMINDERS', 'EMAIL'), true);
        assert.equal((await call('PUT', { accept: false })).status, 200);
        assert.equal((await call('GET')).body.accepted, false);
        assert.equal(await prefEnabled(b.userId, 'REMINDERS', 'EMAIL'), false);
        assert.equal((await call('PUT', { accept: 'oui' })).status, 400);
    });
});

describe('D4. Grand livre en lecture seule hors du moteur (G26)', () => {
    test('suppression et modification refusées (FL001) ; date de disponibilité permise ; antidatage seulement avec le réglage', async () => {
        const buyer = await newBuyer('llegalb-gl');
        const ev = await createSaleEvent('llegalb-gl', [{ name: 'Standard', price: 2_000, total: 10 }]);
        const { payment } = await buyConfirmed(buyer, ev, [['Standard', 1]]);
        const out = await inRolledBackTransaction(async (db) => {
            const id = (await db.query<{ id: string }>('SELECT id FROM public.finance_ledger WHERE payment_id = $1 ORDER BY created_at LIMIT 1', [payment.id])).rows[0]?.id;
            const codeOf = async (sql: string) => {
                await db.query('SAVEPOINT s');
                try { await db.query(sql, [id]); await db.query('RELEASE SAVEPOINT s'); return 'ok'; } catch (e) { await db.query('ROLLBACK TO SAVEPOINT s'); return (e as { code?: string }).code ?? '?'; }
            };
            const amount = await codeOf('UPDATE public.finance_ledger SET amount = amount + 1 WHERE id = $1');
            const del = await codeOf('DELETE FROM public.finance_ledger WHERE id = $1');
            const avail = await codeOf(`UPDATE public.finance_ledger SET available_at = COALESCE(available_at, now()) + interval '1 day' WHERE id = $1`);
            const backdate = await codeOf(`UPDATE public.finance_ledger SET created_at = created_at - interval '3 days' WHERE id = $1`);
            await db.query(`SELECT set_config('event_village.ledger_backdate', 'on', true)`);
            const backdateDemo = await codeOf(`UPDATE public.finance_ledger SET created_at = created_at - interval '3 days' WHERE id = $1`);
            const amountDemo = await codeOf('UPDATE public.finance_ledger SET amount = amount + 1 WHERE id = $1');
            return { found: Boolean(id), amount, del, avail, backdate, backdateDemo, amountDemo };
        });
        assert.deepEqual(out, { found: true, amount: 'FL001', del: 'FL001', avail: 'ok', backdate: 'FL001', backdateDemo: 'ok', amountDemo: 'FL001' });
        // Même par la clé de service (REST)
        const { data: line } = await service.from('finance_ledger').select('id').eq('payment_id', payment.id).limit(1).single();
        const { error } = await service.from('finance_ledger').delete().eq('id', (line as Row).id);
        assert.ok(error && /ne se supprime pas/.test(error.message), `refus attendu : ${error?.message}`);
    });
});

describe('D5. Durées de conservation (G11-G15)', () => {
    test('chaque purge à sa durée, rien de plus ; idempotente ; compte rendu sans contenu', async () => {
        const b = await newBuyer('llegalb-purge');
        const ev = await createSaleEvent('llegalb-purge', [{ name: 'Standard', price: 3_000, total: 10 }]);
        const { payment } = await buyConfirmed(b, ev, [['Standard', 1]]);
        const out = await inRolledBackTransaction(async (db) => {
            const q = async <T extends Row>(sql: string, p: unknown[] = []) => (await db.query<T>(sql, p)).rows;
            // Base partagée du run complet : jamais d'attente sans fin sur un verrou (run 968 : suite arrêtée à 600 s, voisines
            // bloquées) ; l'étape des paiements est faite plus bas sur le seul paiement de l'essai
            await db.query(`SET LOCAL lock_timeout = '15s'`);
            await db.query(`SET LOCAL statement_timeout = '120s'`);
            const run = async (offset: string) => (await q<{ r: Row }>(`SELECT public.retention_purge(now() + $1::interval, false) AS r`, [offset]))[0].r;
            const notif = (await q<{ id: string }>(`INSERT INTO public.notifications (user_id, type, title, content) VALUES ($1, 'TEST', 'Titre', 'Contenu') RETURNING id`, [b.userId]))[0].id;
            const otp = await q(`SELECT 1 FROM public.otp_codes LIMIT 0`); void otp;
            const audit = (await q<{ id: string }>(`INSERT INTO public.audit_logs (action, object_type, object_id, ip_address, metadata) VALUES ('TEST_ACTION', 'events', $1, '10.1.2.3', '{"ip":"10.1.2.3"}') RETURNING id`, [randomUUID()]))[0].id;
            const moneyAudit = (await q<{ id: string }>(`INSERT INTO public.audit_logs (action, object_type, object_id, ip_address) VALUES ('PAYMENT_TEST', 'refunds', $1, '10.1.2.3') RETURNING id`, [randomUUID()]))[0].id;
            const exists = async (table: string, id: string) => (await q(`SELECT 1 FROM public.${table} WHERE id = $1`, [id])).length === 1;
            // Journal des exports, en ajout seul : une suppression directe reste refusée (EV422) ; seule la purge l'efface
            const exportId = (await q<{ id: string }>(`INSERT INTO public.participant_exports (event_id, actor_id, include_contacts, row_count) VALUES ($1, $2, false, 1) RETURNING id`, [ev.eventId, b.userId]))[0].id;
            await db.query('SAVEPOINT exp');
            let directDelete = 'ok';
            try { await db.query('DELETE FROM public.participant_exports WHERE id = $1', [exportId]); } catch (e) { directDelete = (e as { code?: string }).code ?? '?'; }
            await db.query('ROLLBACK TO SAVEPOINT exp');

            const r11 = await run('11 months');
            const s11 = { notif: await exists('notifications', notif), audit: await exists('audit_logs', audit), export: await exists('participant_exports', exportId) };
            const r13 = await run('13 months');
            const s13 = { notif: await exists('notifications', notif), audit: await exists('audit_logs', audit), export: await exists('participant_exports', exportId), money: await exists('audit_logs', moneyAudit),
                moneyIp: await (async () => { const rows = await q<{ ip: string | null }>('SELECT ip_address::text AS ip FROM public.audit_logs WHERE id = $1', [moneyAudit]); return rows.length ? rows[0].ip : 'absente'; })() };
            const again = await run('13 months');
            const phoneBefore = (await q<{ p: string | null }>('SELECT payer_phone AS p FROM public.payments WHERE id = $1', [payment.id]))[0].p;
            await q(`SELECT public.retention_money_anonymize(now() + interval '10 years 6 months', 2000, ARRAY[$1::uuid])`, [payment.id]);
            await run('10 years 6 months');
            const phoneAfter = (await q<{ p: string | null }>('SELECT payer_phone AS p FROM public.payments WHERE id = $1', [payment.id]))[0].p;
            const paymentAudit = (await q('SELECT 1 FROM public.audit_logs WHERE object_type = $1 AND object_id = $2', ['payments', payment.id])).length;
            const money10 = await exists('audit_logs', moneyAudit);
            const report = await q<{ job: string; rows_affected: number }>('SELECT job, rows_affected FROM public.retention_purge_runs WHERE run_id = $1::uuid', [String((r13 as Row).run_id)]);
            const cols = (await q<{ column_name: string }>(`SELECT column_name FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'retention_purge_runs' ORDER BY ordinal_position`)).map((c) => c.column_name);
            return { r11, s11, s13, again, phoneBefore, phoneAfter, paymentAudit, money10, report, cols, directDelete };
        });
        assert.equal(out.directDelete, 'EV422', 'journal des exports : suppression directe refusée');
        assert.deepEqual(out.s11, { notif: true, audit: true, export: true }, '11 mois : rien d’effacé');
        assert.deepEqual([out.s13.notif, out.s13.audit, out.s13.export, out.s13.money, out.s13.moneyIp], [false, false, false, true, null], '13 mois : cloche, journal et export effacés ; ligne d’argent gardée sans IP');
        const againCounts = (out.again as Row).counts as Record<string, number>;
        assert.ok(Object.values(againCounts).every((n) => n === 0), `relancée : rien de plus ${JSON.stringify(againCounts)}`);
        assert.ok(out.phoneBefore, 'numéro du payeur présent avant 10 ans');
        assert.equal(out.phoneAfter, null, 'numéro du payeur effacé après 10 ans');
        assert.equal(out.paymentAudit, 0, 'lignes du journal du paiement effacées');
        assert.equal(out.money10, false, 'ligne d’argent du journal effacée après 10 ans');
        assert.ok(out.report.length > 10 && out.report.every((r) => Number.isInteger(r.rows_affected)), 'compte rendu par purge');
        assert.deepEqual(out.cols, ['id', 'run_id', 'job', 'rows_affected', 'ran_at'], 'compte rendu : nombres seulement, jamais de contenu');
    });

    test('pièces des partenaires : remplacée effacée ; toutes, 1 an après la fin du partenariat', async () => {
        const p = await newPartner('llegalb-pieces');
        const out = await inRolledBackTransaction(async (db) => {
            const up = async (doc: string, claimedAgo: string) => (await db.query<{ id: string }>(
                `INSERT INTO public.partner_document_uploads (object_path, doc_type, mime_type, size_bytes, token_hash, expires_at, claimed_partner_id, claimed_at)
                 VALUES ($1, $2, 'application/pdf', 100, $3, now() + interval '1 day', $4, now() - $5::interval) RETURNING id`,
                [`tests/${randomUUID()}.pdf`, doc, randomBytes(32).toString('hex'), p.partnerId, claimedAgo])).rows[0].id;
            const old = await up('id_card', '2 days');
            const recent = await up('id_card', '1 hour');
            const due = async () => (await db.query<{ kind: string; upload_id: string | null }>('SELECT kind, upload_id FROM public.retention_partner_documents_due(now())')).rows
                .filter((r) => r.upload_id === old || r.upload_id === recent || r.upload_id === null);
            const replaced = (await due()).filter((r) => r.upload_id !== null);
            // Fin du partenariat : compte du gérant anonymisé il y a 13 mois (updated_at de la fiche est reposé par son déclencheur)
            await db.query(`UPDATE public.partners SET id_card_url = 'partner/ancienne.pdf' WHERE id = $1`, [p.partnerId]);
            await db.query(`UPDATE public.users SET anonymized_at = now() - interval '13 months' WHERE id = $1`, [p.userId]);
            const ended = (await db.query<{ kind: string; upload_id: string | null; object_path: string }>(
                'SELECT kind, upload_id, object_path FROM public.retention_partner_documents_due(now()) WHERE partner_id = $1', [p.partnerId])).rows;
            const done = (await db.query<{ r: Row }>(`SELECT public.retention_partner_documents_done($1::uuid[], $2::uuid[], now()) AS r`, [[old, recent], [p.partnerId]])).rows[0].r;
            const left = (await db.query('SELECT 1 FROM public.partner_document_uploads WHERE claimed_partner_id = $1', [p.partnerId])).rows.length;
            const urls = (await db.query<{ a: string | null }>('SELECT id_card_url AS a FROM public.partners WHERE id = $1', [p.partnerId])).rows[0].a;
            return { replaced, ended, done, left, urls };
        });
        assert.deepEqual(out.replaced.map((r) => r.kind), ['REMPLACEE'], 'seule l’ancienne pièce, remplacée');
        assert.ok(out.ended.every((r) => r.kind === 'FIN_PARTENARIAT') && out.ended.length >= 3, JSON.stringify(out.ended));
        assert.deepEqual([out.done.uploads, out.left, out.urls], [2, 0, null]);
    });

    test('garde de planification : refus sans la tâche ev_retention, permis avec (transaction annulée)', async () => {
        const out = await inRolledBackTransaction(async (db) => {
            const check = async () => (await db.query<{ r: { ok: boolean; missing: string[] } }>('SELECT public.retention_schedule_check() AS r')).rows[0].r;
            const without = await check();
            // pg_cron est préchargé sur la base locale ; l'extension n'est créée que dans cette transaction annulée
            await db.query('CREATE EXTENSION IF NOT EXISTS pg_cron');
            await db.query(`SELECT cron.schedule('ev_retention', '47 * * * *', 'SELECT 1')`);
            const withJob = await check();
            return { without, withJob };
        });
        assert.equal(out.without.ok, false);
        assert.match(out.without.missing.join(' '), /ev_retention/);
        assert.deepEqual([out.withJob.ok, out.withJob.missing], [true, []]);
    });
});

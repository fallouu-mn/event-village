#!/usr/bin/env node
/**
 * Lot « Préparation de la production » — graine du test de charge (pile LOCALE uniquement).
 *
 *   node scripts/loadtest/seed-charge.mjs     (préalable : `supabase start`, `npm run seed:test`)
 *
 * Refuse toute base non locale. Réutilise l'événement publié de la graine de test
 * (« test-fixture-a-publie », catégorie Standard) et y prépare :
 *  - 200 acheteurs et 10 contrôleurs connectables (Auth admin, mot de passe de graine
 *    locale uniquement), contrôleurs affectés à l'événement ;
 *  - 5 000 destinataires de campagne consentants (comptes sans mot de passe, comme
 *    les porteurs en masse des suites) ;
 *  - 700 billets déjà émis sur la catégorie (200 « déjà vendus » + 500 à scanner),
 *    catégorie presque complète : 50 places restantes pour le scénario d'achat.
 * Écrit la configuration du scénario (identifiants de graine locale, billets à
 * scanner avec leur secret TOTP de graine) dans `.loadtest/config.json` (ignoré par git).
 */
import { createHmac, randomUUID } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import pg from 'pg';

const ROOT = process.cwd();
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '[::1]']);
const PASSWORD = 'Charge#2026-locale';
const EVENT_SLUG = 'test-fixture-a-publie';
const BUYERS = 200;
const CONTROLLERS = 10;
const RECIPIENTS = 5_000;
const PRE_SOLD = 700;
const SEATS_LEFT = 50;

function fail(message) {
    console.error(`[charge-seed] REFUS — ${message}`);
    process.exit(2);
}

function parseEnvFile(file) {
    const out = {};
    for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const eq = trimmed.indexOf('=');
        if (eq <= 0) continue;
        let value = trimmed.slice(eq + 1).trim();
        if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
        out[trimmed.slice(0, eq).trim()] = value;
    }
    return out;
}

const envFile = process.env.EV_LOAD_ENV_FILE || (fs.existsSync(path.join(ROOT, '.env.e2e')) ? '.env.e2e' : '.env.test');
if (!fs.existsSync(path.join(ROOT, envFile))) fail(`${envFile} introuvable (lancez d'abord la pile locale et la graine de test).`);
for (const [key, value] of Object.entries(parseEnvFile(path.join(ROOT, envFile)))) {
    if (process.env[key] === undefined) process.env[key] = value;
}

const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').trim();
const dbUrl = (process.env.SUPABASE_DB_URL ?? '').trim();
const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY ?? '').trim();
const ALLOW_REMOTE = process.env.EV_LOAD_ALLOW_REMOTE === '1';
for (const [label, raw] of [['NEXT_PUBLIC_SUPABASE_URL', supabaseUrl], ['SUPABASE_DB_URL', dbUrl]]) {
    let host = '';
    try { host = new URL(raw).hostname; } catch { fail(`${label} illisible.`); }
    if (!LOCAL_HOSTS.has(host) && !ALLOW_REMOTE) fail(`${label} n'est pas locale (hôte : ${host}) : la graine de charge écrit en base. Rejeu sur préproduction jetable uniquement, avec EV_LOAD_ALLOW_REMOTE=1 explicite (voir docs/passation/07-test-de-charge.md).`);
}
if (!serviceKey || !dbUrl) fail('SUPABASE_SERVICE_ROLE_KEY ou SUPABASE_DB_URL absente.');

const client = new pg.Pool({ connectionString: dbUrl, max: 10 });

async function authAdminCreateUser({ email, phone, firstName, lastName }) {
    const res = await fetch(`${supabaseUrl.replace(/\/+$/, '')}/auth/v1/admin/users`, {
        method: 'POST',
        headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
            email, phone, password: PASSWORD, email_confirm: true, phone_confirm: true,
            user_metadata: { first_name: firstName, last_name: lastName },
        }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok || !body.id) fail(`création du compte ${email} refusée (HTTP ${res.status}).`);
    return body.id;
}

async function mapLimit(items, limit, fn) {
    const out = new Array(items.length);
    let next = 0;
    await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
        for (;;) {
            const index = next;
            next += 1;
            if (index >= items.length) return;
            out[index] = await fn(items[index], index);
        }
    }));
    return out;
}

try {
    const eventRes = await client.query(
        "SELECT e.id, e.partner_id, p.user_id AS partner_user_id FROM public.events e JOIN public.partners p ON p.id = e.partner_id WHERE e.slug = $1 AND e.status::text = 'PUBLIE'",
        [EVENT_SLUG],
    );
    if (eventRes.rowCount !== 1) fail(`événement de graine « ${EVENT_SLUG} » introuvable ou non publié : lancez « npm run seed:test » d'abord.`);
    const eventId = eventRes.rows[0].id;
    const partnerId = eventRes.rows[0].partner_id;
    const partnerUserId = eventRes.rows[0].partner_user_id;
    const categoryRes = await client.query(
        "SELECT id, sold_quantity FROM public.ticket_categories WHERE event_id = $1 AND name = 'Standard'",
        [eventId],
    );
    if (categoryRes.rowCount !== 1) fail('catégorie Standard de la graine introuvable.');
    const categoryId = categoryRes.rows[0].id;
    const soldBefore = Number(categoryRes.rows[0].sold_quantity);

    console.log('[charge-seed] acheteurs…');
    const buyers = await mapLimit(Array.from({ length: BUYERS }, (_, i) => i), 10, async (i) => {
        const phone7 = String(7_100_000 + i);
        const email = `charge-acheteur-${i}@test.eventvillage.local`;
        const id = await authAdminCreateUser({ email, phone: `+22177${phone7}`, firstName: 'Acheteur', lastName: `Charge${i}` });
        return { id, email, phone9: `77${phone7}` };
    });
    for (const [i, buyer] of buyers.entries()) {
        await client.query(
            "UPDATE public.users SET phone = $2, first_name = 'Acheteur', last_name = $3, status = 'ACTIF', phone_verified_at = now() WHERE id = $1",
            [buyer.id, `+221${buyer.phone9}`, `Charge${i}`],
        );
    }

    console.log('[charge-seed] contrôleurs…');
    const controllers = await mapLimit(Array.from({ length: CONTROLLERS }, (_, i) => i), 10, async (i) => {
        const phone7 = String(7_200_000 + i);
        const email = `charge-controleur-${i}@test.eventvillage.local`;
        const id = await authAdminCreateUser({ email, phone: `+22176${phone7}`, firstName: 'Controleur', lastName: `Charge${i}` });
        await client.query('UPDATE public.users SET phone = $2, first_name = $3, last_name = $4, status = $5, phone_verified_at = now() WHERE id = $1',
            [id, `+22176${phone7}`, 'Controleur', `Charge${i}`, 'ACTIF']);
        await client.query("INSERT INTO public.user_roles (user_id, role) VALUES ($1, 'CONTROLEUR'::public.user_role) ON CONFLICT (user_id, role) DO NOTHING", [id]);
        await client.query('INSERT INTO public.partner_controllers (partner_id, user_id) VALUES ($1, $2) ON CONFLICT (partner_id, user_id) DO NOTHING', [partnerId, id]);
        await client.query('INSERT INTO public.event_controllers (event_id, user_id, can_accept_cash, created_by) VALUES ($1, $2, false, $3) ON CONFLICT (event_id, user_id) DO NOTHING',
            [eventId, id, partnerUserId]);
        return { id, email };
    });

    const adminEmail = 'charge-admin@test.eventvillage.local';
    const adminId = await authAdminCreateUser({ email: adminEmail, phone: '+221769900001', firstName: 'Admin', lastName: 'Charge' });
    await client.query("UPDATE public.users SET phone = '+221769900001', first_name = 'Admin', last_name = 'Charge', status = 'ACTIF', phone_verified_at = now() WHERE id = $1", [adminId]);
    await client.query("INSERT INTO public.user_roles (user_id, role) VALUES ($1, 'SUPERADMIN'::public.user_role) ON CONFLICT (user_id, role) DO NOTHING", [adminId]);

    console.log('[charge-seed] destinataires de campagne (5 000)…');
    await client.query(
        `INSERT INTO auth.users (id, instance_id, aud, role, email, phone, raw_user_meta_data, raw_app_meta_data, created_at, updated_at)
         SELECT gen_random_uuid(), '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', NULL,
                '+22170' || lpad((9100000 + g)::text, 7, '0'),
                jsonb_build_object('first_name', 'Destinataire', 'last_name', 'Charge ' || g), '{}'::jsonb, now(), now()
           FROM generate_series(1, $1) AS g
          WHERE NOT EXISTS (SELECT 1 FROM auth.users a WHERE a.phone = '+22170' || lpad((9100000 + g)::text, 7, '0'))`,
        [RECIPIENTS],
    );
    const recipients = await client.query(
        "SELECT id FROM public.users WHERE phone LIKE '+2217091%' ORDER BY phone LIMIT $1",
        [RECIPIENTS],
    );
    const recipientIds = recipients.rows.map((r) => r.id);
    if (recipientIds.length < RECIPIENTS) fail(`destinataires créés : ${recipientIds.length} sur ${RECIPIENTS} attendus.`);
    // Numéro vérifié requis : l'audience SMS des campagnes n'inclut que les numéros prouvés.
    await client.query('UPDATE public.users SET optional_consent_at = now(), phone_verified_at = now() WHERE id = ANY($1::uuid[])', [recipientIds]);
    await client.query(
        `INSERT INTO public.notification_preferences (user_id, topic, channel, enabled)
         SELECT u.id, t.topic, c.channel, true FROM unnest($1::uuid[]) AS u(id)
          CROSS JOIN unnest(ARRAY['REMINDERS', 'EVENT_UPDATES', 'AFTER_EVENT', 'PRO_ACTIVITY', 'SALES_SUMMARY', 'EV_NEWS', 'PARTNER_NEWS']) AS t(topic)
          CROSS JOIN unnest(ARRAY['IN_APP', 'SMS', 'EMAIL', 'PUSH']) AS c(channel)
         ON CONFLICT (user_id, topic, channel) DO NOTHING`,
        [recipientIds],
    );

    console.log('[charge-seed] billets déjà émis et catégorie presque complète…');
    const holders = recipientIds.slice(0, PRE_SOLD);
    const ticketRes = await client.query(
        `INSERT INTO public.tickets (event_id, category_id, user_id, price, status, sale_channel, ticket_number, qr_code)
         SELECT $1::uuid, $2::uuid, u.id, 0, 'VALIDE', 'FREE',
                'TCK-CHG-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 14)),
                'EV-QR-CHG-' || gen_random_uuid()::text
           FROM unnest($3::uuid[]) AS u(id)
         RETURNING id::text AS id, ticket_number, totp_secret`,
        [eventId, categoryId, holders],
    );
    if (ticketRes.rowCount !== PRE_SOLD) fail(`billets émis : ${ticketRes.rowCount} sur ${PRE_SOLD}.`);
    await client.query(
        'UPDATE public.ticket_categories SET sold_quantity = $2, total_quantity = $3 WHERE id = $1',
        [categoryId, soldBefore + PRE_SOLD, soldBefore + PRE_SOLD + SEATS_LEFT],
    );
    // Événement commencé il y a une heure (portes ouvertes), fin dans trois heures :
    // ventes et scans au régime de la représentation, comme le scénario de porte.
    await client.query(
        "UPDATE public.events SET start_date = (now() - interval '1 hour')::date, start_time = to_char(now() - interval '1 hour', 'HH24:MI')::time, end_date = (now() + interval '3 hours')::date, end_time = to_char(now() + interval '3 hours', 'HH24:MI')::time WHERE id = $1",
        [eventId],
    );

    // PIN régisseur (ouverture de caisse par le script quand la clé est là) : même hachage que le service.
    let pin = null;
    const pinKey = (process.env.REGISSEUR_PIN_KEY ?? '').trim();
    if (pinKey.length >= 32) {
        pin = '246813';
        const salt = randomUUID().replace(/-/g, '');
        const hash = createHmac('sha256', pinKey).update(`regisseur-pin:v2:${eventId}:${salt}:${pin}`).digest('hex');
        await client.query(
            `INSERT INTO public.event_regisseur_pins (event_id, pin_hash, pin_salt, updated_at) VALUES ($1, $2, $3, now())
             ON CONFLICT (event_id) DO UPDATE SET pin_hash = EXCLUDED.pin_hash, pin_salt = EXCLUDED.pin_salt, updated_at = now()`,
            [eventId, hash, salt],
        );
    }

    // Rythme de mise en file des campagnes relevé au maximum de graine (2000/min au lieu
    // du défaut produit 100/min) : le scénario mesure le débit d'envoi, pas l'attente de la cadence.
    await client.query('UPDATE public.campaign_settings SET batch_per_minute = 2000, sms_monthly_budget = 1000000 WHERE id').catch(() => undefined);

    // Campagne de charge : créée et confirmée par les RPC (session administrateur de graine
    // locale posée comme dans les aides de test), pour que le script n'ait qu'à déclencher
    // les passages de dispatch pendant le scénario d'achat.
    let campaignId = null;
    try {
        const senderRes = await client.query("SELECT id FROM public.campaign_senders WHERE hidden = false ORDER BY position LIMIT 1");
        if (senderRes.rowCount === 1) {
            const sessionId = randomUUID();
            const deviceKey = `ses:${sessionId}`;
            for (const table of ['admin_devices', 'admin_session_activity', 'admin_session_codes', 'password_confirmations']) {
                const present = await client.query('SELECT to_regclass($1) IS NOT NULL AS ok', [`public.${table}`]);
                if (!present.rows[0].ok) continue;
                if (table === 'admin_devices') {
                    await client.query(
                        'INSERT INTO public.admin_devices (user_id, device_key, sms_verified_at) VALUES ($1, $2, now()) ON CONFLICT (user_id, device_key) DO UPDATE SET sms_verified_at = EXCLUDED.sms_verified_at',
                        [adminId, deviceKey],
                    );
                } else if (table === 'password_confirmations') {
                    await client.query(
                        'INSERT INTO public.password_confirmations (session_id, user_id, confirmed_at) VALUES ($1, $2, now()) ON CONFLICT (session_id) DO UPDATE SET confirmed_at = now(), user_id = EXCLUDED.user_id',
                        [sessionId, adminId],
                    );
                } else if (table === 'admin_session_activity') {
                    await client.query(
                        'INSERT INTO public.admin_session_activity (session_id, user_id, last_activity_at, password_at) VALUES ($1, $2, now(), now()) ON CONFLICT (session_id) DO UPDATE SET last_activity_at = EXCLUDED.last_activity_at, password_at = EXCLUDED.password_at',
                        [sessionId, adminId],
                    );
                } else {
                    await client.query(
                        'INSERT INTO public.admin_session_codes (session_id, user_id, code_at) VALUES ($1, $2, now()) ON CONFLICT (session_id) DO UPDATE SET last_activity_at = EXCLUDED.code_at, user_id = EXCLUDED.user_id',
                        [sessionId, adminId],
                    ).catch(async () => {
                        await client.query(
                            'INSERT INTO public.admin_session_codes (session_id, user_id, code_at) VALUES ($1, $2, now()) ON CONFLICT (session_id) DO NOTHING',
                            [sessionId, adminId],
                        );
                    });
                }
            }
            const saved = await client.query('SELECT public.campaign_save($1::jsonb) AS result', [JSON.stringify({
                actor_id: adminId, kind: 'EV', title: 'Test de charge', message: 'Test de charge preparation production.',
                sms_text: 'Soiree test ce week-end. STOP pour stop.', channels: ['SMS'],
                sender_id: senderRes.rows[0].id, audience: { type: 'CLIENTS' },
            })]);
            const campaign = saved.rows[0].result;
            if (campaign?.campaign_id && campaign.ok !== false) {
                const confirmed = await client.query('SELECT public.campaign_confirm($1::jsonb) AS result', [JSON.stringify({
                    actor_id: adminId, campaign_id: campaign.campaign_id, mode: 'NOW',
                    session_id: sessionId, device_key: deviceKey,
                })]);
                if (confirmed.rows[0].result?.ok === true) {
                    campaignId = campaign.campaign_id;
                    const frozen = await client.query(
                        "SELECT channel, status, count(*)::int AS n FROM public.campaign_recipients WHERE campaign_id = $1 GROUP BY channel, status ORDER BY channel, status",
                        [campaignId],
                    );
                    const settings = await client.query('SELECT batch_per_minute, sms_monthly_budget, sms_unit_cost FROM public.campaign_settings WHERE id');
                    console.log('[charge-seed] campagne confirmée :', JSON.stringify(confirmed.rows[0].result),
                        'destinataires gelés :', JSON.stringify(frozen.rows), 'réglages :', JSON.stringify(settings.rows[0]));
                }
                else console.warn('[charge-seed] campagne non confirmée :', JSON.stringify(confirmed.rows[0].result));
            } else {
                console.warn('[charge-seed] campagne non enregistrée :', JSON.stringify(campaign));
            }
        }
    } catch (err) {
        console.warn('[charge-seed] préparation de campagne impossible (le scénario d restera déclaratif) :', err instanceof Error ? err.message : String(err));
    }

    const config = {
        createdAt: new Date().toISOString(),
        campaignId,
        eventId,
        categoryId,
        seatsLeft: SEATS_LEFT,
        password: PASSWORD,
        pin,
        buyers: buyers.map((b) => ({ email: b.email, phone9: b.phone9 })),
        controllers: controllers.map((c) => ({ email: c.email })),
        scanTickets: ticketRes.rows.slice(0, 500).map((t) => ({ id: t.id, number: t.ticket_number, secret: t.totp_secret })),
        admin: { email: adminEmail },
        recipients: RECIPIENTS,
    };
    const outDir = path.join(ROOT, '.loadtest');
    fs.mkdirSync(outDir, { recursive: true });
    const outFile = process.env.EV_LOAD_CONFIG_OUT || path.join(outDir, 'config.json');
    fs.writeFileSync(outFile, `${JSON.stringify(config, null, 2)}\n`);
    console.log(`[charge-seed] prêt : ${buyers.length} acheteurs, ${controllers.length} contrôleurs, ${recipientIds.length} destinataires, ${PRE_SOLD} billets, ${SEATS_LEFT} places restantes -> ${outFile}`);
} finally {
    await client.end();
}

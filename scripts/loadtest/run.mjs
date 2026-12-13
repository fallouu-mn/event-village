#!/usr/bin/env node
/**
 * Lot « Préparation de la production » — test de charge rejouable (aucune dépendance).
 *
 *   node scripts/loadtest/run.mjs [--scenario=a,b,c,d] [--config=.loadtest/config.json]
 *
 * Scénarios (décisions de Fallou) :
 *   a) 300 visiteurs simultanés : accueil, Explorer, fiche événement ;
 *   b) 200 achats dans la même minute sur un événement presque complet
 *      (50 places) : achat SamirPay simulé (faux service), survente et
 *      double paiement vérifiés sur les réponses et les confirmations ;
 *   c) 10 contrôleurs à 5 billets/seconde chacun pendant 10 secondes (500 scans),
 *      codes dynamiques TOTP calculés comme le scanner les lit ;
 *   d) campagne de 5 000 destinataires : passages de dispatch pendant (b).
 *
 * Préalables : pile locale (ou préproduction jetable) + `node scripts/loadtest/seed-charge.mjs`
 * + application démarrée (next start) pointée sur les FAUX SamirPay/SMS.
 * Garde : base de l'application et faux services doivent être locaux, sauf
 * EV_LOAD_ALLOW_REMOTE=1 explicite (rejeu hébergeur contre la préproduction :
 * la préproduction doit alors elle-même utiliser le faux SamirPay).
 * Chaque utilisateur virtuel porte sa propre adresse X-Forwarded-For, comme un
 * vrai visiteur derrière l'hébergeur (les quotas par IP restent par visiteur).
 * Résultat : JSON dans .loadtest/results.json, résumé sur la console.
 * Code de sortie : 1 si survente, paiement confirmé en double, ou échec dur d'un scénario.
 */
import { createHash, createHmac, randomUUID } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '[::1]']);

function argValue(name, fallback) {
    const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
    return hit ? hit.slice(name.length + 3) : fallback;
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

for (const candidate of ['.env.e2e', '.env.test']) {
    const file = path.join(ROOT, candidate);
    if (fs.existsSync(file)) {
        for (const [key, value] of Object.entries(parseEnvFile(file))) {
            if (process.env[key] === undefined) process.env[key] = value;
        }
        break;
    }
}

const BASE = (process.env.EV_LOAD_BASE_URL || 'http://localhost:3000').replace(/\/+$/, '');
const FAKE = (process.env.EV_LOAD_FAKE_URL || 'http://127.0.0.1:4010').replace(/\/+$/, '');
const ALLOW_REMOTE = process.env.EV_LOAD_ALLOW_REMOTE === '1';
const CONFIG_FILE = argValue('config', '.loadtest/config.json');
const SCENARIOS = argValue('scenario', 'a,b,c,d').split(',').map((s) => s.trim()).filter(Boolean);
const TIMEOUT_MS = 30_000;

function fail(message) {
    console.error(`[charge] REFUS — ${message}`);
    process.exit(2);
}

function assertLocalOrAllowed(url, label) {
    let host = '';
    try { host = new URL(url).hostname; } catch { fail(`${label} illisible : ${url}`); }
    if (!LOCAL_HOSTS.has(host) && !ALLOW_REMOTE) {
        fail(`${label} n'est pas locale (${host}). Rejeu distant : EV_LOAD_ALLOW_REMOTE=1 (préproduction jetable, faux SamirPay obligatoire).`);
    }
}

assertLocalOrAllowed(BASE, 'EV_LOAD_BASE_URL');
assertLocalOrAllowed(FAKE, 'EV_LOAD_FAKE_URL');
if (!fs.existsSync(CONFIG_FILE)) fail(`configuration absente (${CONFIG_FILE}) : lancez d'abord la graine (scripts/loadtest/seed-charge.mjs).`);
const config = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));

// ── Petit client HTTP avec pot de cookies par session ─────────────────────────

class Session {
    constructor() { this.cookies = new Map(); }
    headers(extra = {}) {
        const cookie = [...this.cookies.entries()].map(([k, v]) => `${k}=${v}`).join('; ');
        return { ...(cookie ? { Cookie: cookie } : {}), ...extra };
    }
    absorb(res) {
        const setCookies = typeof res.headers.getSetCookie === 'function' ? res.headers.getSetCookie() : [];
        for (const line of setCookies) {
            const pair = line.split(';')[0];
            const eq = pair.indexOf('=');
            if (eq > 0) this.cookies.set(pair.slice(0, eq).trim(), pair.slice(eq + 1).trim());
        }
    }
    async request(method, url, { body, headers = {}, session = this } = {}) {
        const started = Date.now();
        try {
            const res = await fetch(url, {
                method,
                headers: session.headers({ ...(body ? { 'Content-Type': 'application/json' } : {}), ...headers }),
                body: body ? JSON.stringify(body) : undefined,
                redirect: 'follow',
                signal: AbortSignal.timeout(TIMEOUT_MS),
            });
            session.absorb(res);
            const text = await res.text();
            let json = null;
            try { json = text ? JSON.parse(text) : null; } catch { json = null; }
            return { status: res.status, ms: Date.now() - started, json, textLength: text.length };
        } catch (err) {
            return { status: 0, ms: Date.now() - started, json: null, error: err instanceof Error ? err.message : String(err) };
        }
    }
}

const ipFor = (index) => `198.51.100.${(index % 200) + 2}`;

async function login(session, email, ipIndex) {
    const res = await session.request('POST', `${BASE}/api/auth/login`, {
        body: { identifier: email, password: config.password },
        headers: { 'x-forwarded-for': ipFor(ipIndex) },
    });
    if (res.status < 200 || res.status >= 300) throw new Error(`connexion ${email} refusée (HTTP ${res.status})`);
    return session;
}

function stats(samples) {
    const sorted = [...samples].sort((a, b) => a - b);
    const pick = (p) => (sorted.length ? sorted[Math.min(sorted.length - 1, Math.floor(p * sorted.length))] : null);
    return {
        count: samples.length,
        medianMs: pick(0.5),
        p95Ms: pick(0.95),
        maxMs: sorted.length ? sorted[sorted.length - 1] : null,
    };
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

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// ── Scénario (a) : 300 visiteurs simultanés ───────────────────────────────────

async function scenarioBrowse() {
    const routes = [
        ['accueil', '/'],
        ['explorer', '/explore'],
        ['fiche', `/events/${config.eventId}`],
    ];
    const latencies = [];
    const byRoute = {};
    let errors = 0;
    let total = 0;
    const visitors = Array.from({ length: 300 }, (_, i) => i);
    await Promise.all(visitors.map(async (i) => {
        const session = new Session();
        const rotated = [...routes.slice(i % 3), ...routes.slice(0, i % 3)];
        for (const [name, route] of rotated) {
            const res = await session.request('GET', `${BASE}${route}`, { headers: { 'x-forwarded-for': ipFor(i) } });
            total += 1;
            latencies.push(res.ms);
            (byRoute[name] ??= []).push(res.ms);
            if (res.status === 0 || res.status >= 500) errors += 1;
        }
    }));
    return {
        scenario: 'a',
        label: '300 visiteurs simultanés (accueil, Explorer, fiche)',
        requests: total,
        errors,
        ...stats(latencies),
        byRoute: Object.fromEntries(Object.entries(byRoute).map(([k, v]) => [k, stats(v)])),
    };
}

// ── Scénario (b) : 200 achats en une minute, événement presque complet ───────

async function conditionsVersion(session, buyer) {
    // Prévol sans effet : une version volontairement fausse est refusée AVANT création du
    // paiement, et le refus rend la version en vigueur (current_version).
    const probe = await session.request('POST', `${BASE}/api/checkout`, {
        body: {
            eventId: config.eventId,
            items: [{ categoryId: config.categoryId, quantity: 1 }],
            operator: 'WAVE',
            payerPhone: buyer.phone9,
            legal: { conditionsVersion: '0.0', noWithdrawal: true },
        },
        headers: { 'Idempotency-Key': randomUUID(), 'x-forwarded-for': ipFor(250) },
    });
    const current = probe.json?.current_version;
    if (typeof current === 'string' && /^\d+\.\d+$/.test(current)) return current;
    return process.env.EV_LOAD_CONDITIONS_VERSION || '1.1';
}

async function scenarioPurchases() {
    console.log('[charge] connexions des 200 acheteurs…');
    const sessions = await mapLimit(config.buyers, 20, async (buyer, i) => {
        const session = new Session();
        await login(session, buyer.email, i);
        return { session, buyer, index: i };
    });
    const version = await conditionsVersion(sessions[0].session, sessions[0].buyer);
    console.log(`[charge] achats simultanés (version des conditions ${version}, ${config.seatsLeft} places restantes)…`);
    const started = Date.now();
    const attempts = await Promise.all(sessions.map(async ({ session, buyer, index }) => {
        const res = await session.request('POST', `${BASE}/api/checkout`, {
            body: {
                eventId: config.eventId,
                items: [{ categoryId: config.categoryId, quantity: 1 }],
                operator: 'WAVE',
                payerPhone: buyer.phone9,
                legal: { conditionsVersion: version, noWithdrawal: true },
            },
            headers: { 'Idempotency-Key': randomUUID(), 'x-forwarded-for': ipFor(index) },
        });
        return { buyer, index, res };
    }));
    const checkoutMs = attempts.map((a) => a.res.ms);
    const created = attempts.filter((a) => a.res.status >= 200 && a.res.status < 300 && a.res.json?.payment_id);
    const refused = attempts.filter((a) => !(a.res.status >= 200 && a.res.status < 300));
    const refusalCodes = {};
    for (const a of refused) {
        const code = String(a.res.json?.code ?? `HTTP${a.res.status}`);
        refusalCodes[code] = (refusalCodes[code] ?? 0) + 1;
    }
    // Confirmation des paiements créés auprès du FAUX SamirPay (webhook réel vers l'application).
    const completions = await mapLimit(created, 20, async (attempt) => {
        const res = await fetch(`${FAKE}/__test/samirpay/complete`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-forwarded-for': ipFor(attempt.index) },
            body: JSON.stringify({ telephone: attempt.buyer.phone9 }),
            signal: AbortSignal.timeout(TIMEOUT_MS),
        }).catch((err) => ({ status: 0, error: err instanceof Error ? err.message : String(err) }));
        return { paymentId: attempt.res.json.payment_id, status: res.status };
    });
    const confirmed = completions.filter((c) => c.status >= 200 && c.status < 300);
    const confirmedIds = new Set(confirmed.map((c) => c.paymentId));
    const oversell = Math.max(0, confirmedIds.size - config.seatsLeft);
    return {
        scenario: 'b',
        label: '200 achats simultanés sur événement presque complet (faux SamirPay)',
        attempts: attempts.length,
        durationMs: Date.now() - started,
        errors: attempts.filter((a) => a.res.status >= 500 || a.res.status === 0).length,
        created: created.length,
        confirmed: confirmedIds.size,
        duplicateConfirmed: confirmed.length - confirmedIds.size,
        oversell,
        refusalCodes,
        ...stats(checkoutMs),
    };
}

// ── Scénario (c) : 10 contrôleurs à 5 scans/seconde ───────────────────────────

function ticketCode(ticketId, secret, masterKey, at = new Date()) {
    const key = createHmac('sha256', masterKey).update(`ticket-totp:v2:${ticketId.toLowerCase()}:${secret}`).digest();
    const counter = Math.floor(at.getTime() / 1000 / 20);
    const message = Buffer.alloc(8);
    message.writeBigUInt64BE(BigInt(counter));
    const digest = createHmac('sha1', key).update(message).digest();
    const offset = digest[digest.length - 1] & 0x0f;
    return String(((digest[offset] & 0x7f) << 24 | (digest[offset + 1] & 0xff) << 16 | (digest[offset + 2] & 0xff) << 8 | (digest[offset + 3] & 0xff)) % 1_000_000).padStart(6, '0');
}

async function scenarioScan() {
    const masterKey = (process.env.TICKET_TOTP_MASTER_KEY ?? '').trim();
    const usePayload = masterKey.length >= 16 && config.scanTickets.every((t) => /^[0-9a-f]{64}$/i.test(t.secret ?? ''));
    console.log(`[charge] connexions des ${config.controllers.length} contrôleurs (mode ${usePayload ? 'payload TOTP' : 'saisie manuelle du numéro'})…`);
    const controllers = await mapLimit(config.controllers, 10, async (ctrl, i) => {
        const session = new Session();
        await login(session, ctrl.email, 300 + i);
        return { session, index: 300 + i };
    });
    // Ouverture de caisse au mieux (le scan n'en dépend pas dans les suites, mais la porte réelle l'ouvre).
    for (const { session, index } of controllers) {
        const body = { eventId: config.eventId, openingFloat: 0 };
        if (config.pin) body.regisseurPin = config.pin;
        await session.request('POST', `${BASE}/api/controller/shifts/open`, { body, headers: { 'x-forwarded-for': ipFor(index) } });
    }
    const perController = 50; // 5/seconde pendant 10 secondes
    const latencies = [];
    const results = {};
    let errors = 0;
    let total = 0;
    await Promise.all(controllers.map(async ({ session, index }, ci) => {
        const started = Date.now();
        for (let i = 0; i < perController; i += 1) {
            const ticket = config.scanTickets[ci * perController + i];
            if (!ticket) break;
            const wait = started + i * 200 - Date.now();
            if (wait > 0) await sleep(wait);
            const body = usePayload
                ? { eventId: config.eventId, payload: `EVT1:${ticket.id}:${ticketCode(ticket.id, ticket.secret, masterKey)}` }
                : { eventId: config.eventId, manualTicketNumber: ticket.number, identityVerified: true };
            const res = await session.request('POST', `${BASE}/api/controller/scan`, {
                body, headers: { 'Idempotency-Key': randomUUID(), 'x-forwarded-for': ipFor(index) },
            });
            total += 1;
            latencies.push(res.ms);
            const result = String(res.json?.result ?? `HTTP${res.status}`);
            results[result] = (results[result] ?? 0) + 1;
            if (res.status === 0 || res.status >= 500) errors += 1;
        }
    }));
    return {
        scenario: 'c',
        label: '10 contrôleurs à 5 scans/seconde pendant 10 secondes',
        requests: total,
        errors,
        results,
        ...stats(latencies),
    };
}

// ── Scénario (d) : campagne pendant (b) ───────────────────────────────────────

async function scenarioCampaign(cronSecret, deadlineMs) {
    if (!config.campaignId) {
        return { scenario: 'd', label: 'campagne de 5 000 destinataires pendant (b)', skipped: 'campagne non préparée par la graine (campaignId absent)' };
    }
    const latencies = [];
    let calls = 0;
    let errors = 0;
    let sent = 0;
    let retried = 0;
    let failed = 0;
    let skipped = 0;
    let cancelled = 0;
    let waiting = 0;
    let claimedTotal = 0;
    let lastProgressAt = Date.now();
    const started = Date.now();
    while (Date.now() - started < deadlineMs) {
        const t0 = Date.now();
        const res = await fetch(`${BASE}/api/cron/notifications-dispatch`, {
            method: 'POST',
            headers: { Authorization: `Bearer ${cronSecret}` },
            signal: AbortSignal.timeout(120_000),
        }).catch(() => null);
        latencies.push(Date.now() - t0);
        calls += 1;
        if (!res || res.status >= 500) { errors += 1; break; }
        const body = await res.json().catch(() => ({}));
        const before = sent;
        sent += Number(body.sent ?? 0);
        retried += Number(body.retried ?? 0);
        failed += Number(body.failed ?? 0);
        skipped += Number(body.skipped ?? 0);
        cancelled += Number(body.cancelled ?? 0);
        waiting += Number(body.waiting ?? 0);
        claimedTotal += Number(body.claimed ?? 0);
        if (sent > before) lastProgressAt = Date.now();
        if (sent >= config.recipients) break;
        // La mise en file des campagnes est cadencée : un passage sans réservation n'est
        // pas une fin — on ne s'arrête sans progrès qu'après 60 secondes pleines.
        if (calls > 5 && Date.now() - lastProgressAt > 60_000) break;
        await sleep(500);
    }
    return {
        scenario: 'd',
        label: 'campagne de 5 000 destinataires pendant (b) (dispatches du cron)',
        calls,
        errors,
        dispatchedSent: sent,
        retried,
        failed,
        skipped,
        cancelled,
        waiting,
        claimedTotal,
        durationMs: Date.now() - started,
        ...stats(latencies),
    };
}

// ── Orchestration ─────────────────────────────────────────────────────────────

const results = { startedAt: new Date().toISOString(), base: BASE, scenarios: {} };
let hardFailure = false;

console.log(`[charge] scénarios : ${SCENARIOS.join(', ')} (config ${CONFIG_FILE})`);
let campaignPromise = null;
if (SCENARIOS.includes('d')) {
    const cronSecret = (process.env.EV_LOAD_CRON_SECRET || process.env.CRON_SECRET || '').trim();
    if (!cronSecret) fail('CRON_SECRET absente : le scénario (d) appelle /api/cron/notifications-dispatch.');
    campaignPromise = scenarioCampaign(cronSecret, 12 * 60_000);
    // Petit délai pour que la campagne démarre avant les achats.
    await sleep(1_000);
}

if (SCENARIOS.includes('b')) {
    results.scenarios.b = await scenarioPurchases();
    if (results.scenarios.b.oversell > 0 || results.scenarios.b.duplicateConfirmed > 0) hardFailure = true;
    console.log(`[charge] (b) créés=${results.scenarios.b.created} confirmés=${results.scenarios.b.confirmed} survente=${results.scenarios.b.oversell}`);
}
if (campaignPromise) {
    results.scenarios.d = await campaignPromise;
    console.log(`[charge] (d) envois=${results.scenarios.d.dispatchedSent ?? '—'} appels=${results.scenarios.d.calls ?? '—'}`);
}
if (SCENARIOS.includes('a')) {
    console.log('[charge] (a) 300 visiteurs…');
    results.scenarios.a = await scenarioBrowse();
    console.log(`[charge] (a) médiane=${results.scenarios.a.medianMs}ms p95=${results.scenarios.a.p95Ms}ms erreurs=${results.scenarios.a.errors}`);
}
if (SCENARIOS.includes('c')) {
    results.scenarios.c = await scenarioScan();
    console.log(`[charge] (c) médiane=${results.scenarios.c.medianMs}ms p95=${results.scenarios.c.p95Ms}ms résultats=${JSON.stringify(results.scenarios.c.results)}`);
}

results.finishedAt = new Date().toISOString();
const outFile = process.env.EV_LOAD_RESULTS_OUT || path.join(ROOT, '.loadtest', 'results.json');
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, `${JSON.stringify(results, null, 2)}\n`);
console.log(`[charge] résultats écrits dans ${outFile}`);
process.exit(hardFailure ? 1 : 0);

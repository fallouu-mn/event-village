/**
 * Lot « Droits admin — A » (rapport du 22/12, test manquant n° 7, obligatoire) — inventaire automatique de TOUTES les écritures.
 *
 *  1. Chaque méthode d'écriture (POST, PUT, PATCH, DELETE) exportée par un fichier route.ts de app/api, lu sur le disque, est
 *     classée dans tests/helpers/routes-ecriture.ts : permise avec sa raison, ou refusée. Une route nouvelle non classée, une
 *     route disparue ou classée deux fois : rouge.
 *  2. Chacune est appelée par un ADMIN muni de TOUS les droits et par un SUPERADMIN, corps vide et identifiants neufs :
 *     refusée (401 ou 403) sauf ce que la liste permet. Une réponse contraire à la liste, dans un sens ou dans l'autre : rouge.
 *  3. La garde des espaces partenaire et contrôleur refuse sans lire la demande (ADMIN_PARTNER_READ_ONLY).
 * Les routes « sans rôle » (inscription, connexion, signature d'un prestataire) rendent la même réponse avec et sans session.
 * Aucune écriture réelle : corps vide, identifiants inconnus, comptes neufs de la suite.
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import type { NextRequest } from 'next/server';
import { IDENTITY_TEXTS } from '../../lib/admin/identity-check';
import { ADMIN_PERMISSIONS } from '../../lib/admin/permissions';
import { ECRITURES_PERMISES, ECRITURES_REFUSEES, type Permis } from '../helpers/routes-ecriture';
import { jsonRequest } from '../parcours/finance-helpers';
import { newAdmin, type TestAdmin } from '../parcours/notif-helpers';
import { importModule, service } from '../parcours/paiement-helpers';

type Handler = (req: NextRequest, ctx: { params: Promise<Record<string, string>> }) => Promise<Response>;
const WRITES = ['POST', 'PUT', 'PATCH', 'DELETE'] as const;
type Write = typeof WRITES[number];
interface Route { key: string; route: string; method: Write; handler: Handler }
interface Answer { status: number; code: string; text: string }

const API = path.join(process.cwd(), 'app', 'api');

/** Le rôle est admis, mais l'appelant doit d'abord prouver son identité : ce n'est pas un refus de droit. */
const IDENTITY_CODES = new Set<string>([...Object.keys(IDENTITY_TEXTS), 'PHONE_NOT_VERIFIED']);

function routeFiles(dir: string): string[] {
    const out: string[] = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) out.push(...routeFiles(full));
        else if (/^route\.(ts|tsx|js|mjs)$/.test(entry.name)) out.push(full);
    }
    return out.sort();
}

function addressOf(route: string): { url: string; params: Record<string, string> } {
    const params: Record<string, string> = {};
    const url = route.split('/').map((seg) => {
        const name = /^\[(?:\.\.\.)?(.+)\]$/.exec(seg)?.[1];
        if (!name) return seg;
        params[name] = randomUUID();
        return params[name];
    }).join('/');
    return { url: `/api/${url}`, params };
}

async function call(r: Route, token: string | null): Promise<Answer> {
    const { url, params } = addressOf(r.route);
    const res = await r.handler(jsonRequest(url, r.method, token, {}), { params: Promise.resolve(params) });
    const text = await res.text();
    let code = '';
    try {
        code = String((JSON.parse(text) as { code?: unknown } | null)?.code ?? '');
    } catch {
        code = '';
    }
    return { status: res.status, code, text: text.slice(0, 160) };
}

const refused = (a: Answer): boolean => (a.status === 401 || a.status === 403) && !IDENTITY_CODES.has(a.code);
const shown = (a: Answer): string => `HTTP ${a.status}${a.code ? ` ${a.code}` : ''} ${a.text}`;

const routes: Route[] = [];
const permis = new Map<string, Permis>(ECRITURES_PERMISES.map((e) => [e.route, e.permis]));
let admin: TestAdmin;
let superadmin: TestAdmin;
let own: TestAdmin;

before(async () => {
    for (const file of routeFiles(API)) {
        const route = path.relative(API, path.dirname(file)).split(path.sep).join('/');
        const mod = (await importModule(`../../app/api/${route}/route`)) as Partial<Record<Write, Handler>>;
        for (const method of WRITES) {
            const handler = mod[method];
            if (typeof handler === 'function') routes.push({ key: `${route} ${method}`, route, method, handler });
        }
    }
    admin = await newAdmin('ldroa-inventaire', [...ADMIN_PERMISSIONS]);
    superadmin = await newAdmin('ldroa-inventaire-sup', [], { role: 'SUPERADMIN' });
});

/** Comptes de cette suite : aucun code SMS ne reste en base (les suites qui rejouent une ancienne migration le refuseraient). */
after(async () => {
    const phones = [admin, superadmin, own].filter(Boolean).map((a) => a.phoneE164);
    const { error } = await service.from('otp_codes').delete().in('phone', phones);
    assert.equal(error, null, `codes SMS de la suite : ${error?.message}`);
});

/** Appelle les routes l'une après l'autre et rend toutes les réponses contraires d'un coup. */
async function gaps(list: Route[], judge: (r: Route) => Promise<string | null>): Promise<string[]> {
    const out: string[] = [];
    for (const r of list) {
        const gap = await judge(r);
        if (gap) out.push(`${r.method} /api/${r.route} → ${gap}`);
    }
    return out;
}

const selected = (...kinds: Permis[]): Route[] => routes.filter((r) => kinds.includes(permis.get(r.key) as Permis));

describe('inventaire des écritures : chaque route est classée', () => {
    test('aucune route nouvelle non classée, aucune ligne périmée, aucune ligne en double', () => {
        assert.ok(routes.length >= 240, `inventaire trop court : ${routes.length} écritures lues sous ${API}`);
        const listed = [...ECRITURES_PERMISES.map((e) => e.route), ...ECRITURES_REFUSEES];
        const known = new Set(listed);
        const present = new Set(routes.map((r) => r.key));
        assert.deepEqual(routes.map((r) => r.key).filter((k) => !known.has(k)), [],
            'écriture non classée : l’inscrire dans tests/helpers/routes-ecriture.ts (refusée, ou permise avec sa raison)');
        assert.deepEqual(listed.filter((k) => !present.has(k)), [], 'ligne périmée : la route n’existe plus');
        assert.equal(known.size, listed.length, `ligne en double : ${listed.filter((k, i) => listed.indexOf(k) !== i).join(', ')}`);
        console.log(`[LDROA-INVENTAIRE] ${routes.length} écritures : ${ECRITURES_PERMISES.length} permises, ${ECRITURES_REFUSEES.length} refusées`);
    });

    test('chaque écriture permise a une raison d’au moins quatre mots', () => {
        assert.deepEqual(ECRITURES_PERMISES.filter((e) => e.raison.trim().split(/\s+/).length < 4).map((e) => e.route), []);
    });

    test('espaces partenaire et contrôleur : jamais permis à l’administration, hors les exemptions connues', () => {
        const open = ECRITURES_PERMISES.filter((e) => /^(partner|controller)\//.test(e.route) && e.permis !== 'SANS_ROLE').map((e) => e.route).sort();
        assert.deepEqual(open, ['controller/profile PATCH', 'partner/events/[id] DELETE', 'partner/events/[id] PUT',
            'partner/events/[id]/participants-export POST', 'partner/events/[id]/zones PUT']);
    });
});

describe('inventaire des écritures : réponses à un ADMIN muni de tous les droits et à un SUPERADMIN', () => {
    test('écritures refusées : 401 ou 403 pour les deux', async () => {
        const list = routes.filter((r) => !permis.has(r.key));
        const found = await gaps(list, async (r) => {
            const a = await call(r, admin.accessToken);
            const s = await call(r, superadmin.accessToken);
            return refused(a) && refused(s) ? null : `ADMIN ${shown(a)} | SUPERADMIN ${shown(s)}`;
        });
        assert.deepEqual(found, [], `écriture ouverte à l’administration sans être dans la liste :\n${found.join('\n')}`);
    });

    test('espaces partenaire et contrôleur : le refus est celui de la garde, avant toute lecture de la demande', async () => {
        const list = routes.filter((r) => !permis.has(r.key) && /^(partner|controller)\//.test(r.route));
        const found = await gaps(list, async (r) => {
            const a = await call(r, superadmin.accessToken);
            return a.status === 403 && a.code === 'ADMIN_PARTNER_READ_ONLY' ? null : shown(a);
        });
        assert.deepEqual(found, [], `refus qui ne vient pas de lib/auth/admin-boundary.ts :\n${found.join('\n')}`);
    });

    test('écritures du super-administrateur seul : refusées à l’ADMIN, admises au SUPERADMIN', async () => {
        const found = await gaps(selected('SUPERADMIN'), async (r) => {
            const a = await call(r, admin.accessToken);
            const s = await call(r, superadmin.accessToken);
            return refused(a) && !refused(s) && s.status < 500 ? null : `ADMIN ${shown(a)} | SUPERADMIN ${shown(s)}`;
        });
        assert.deepEqual(found, [], `écriture réservée au super-administrateur mal gardée :\n${found.join('\n')}`);
    });

    test('écritures de l’administration : admises aux deux (la liste reste exacte)', async () => {
        const found = await gaps(selected('ADMINISTRATION'), async (r) => {
            const a = await call(r, admin.accessToken);
            const s = await call(r, superadmin.accessToken);
            return !refused(a) && !refused(s) && a.status < 500 && s.status < 500 ? null : `ADMIN ${shown(a)} | SUPERADMIN ${shown(s)}`;
        });
        assert.deepEqual(found, [], `écriture permise qui répond autrement : corriger la route ou la liste :\n${found.join('\n')}`);
    });

    test('écritures de l’administration : refusées à un ADMIN sans aucun droit', async () => {
        const nobody = await newAdmin('ldroa-inventaire-rien', []);
        // Ouvertes à tout administrateur : sa double vérification, son propre mot de passe, et les trois refus du service
        const open = new Set(['admin/step-up POST', 'admin/step-up/sms POST', 'controller/profile PATCH', 'partner/events/[id] PUT',
            'partner/events/[id] DELETE', 'partner/events/[id]/zones PUT', 'partner/events/[id]/participants-export POST']);
        const found = await gaps(selected('ADMINISTRATION').filter((r) => !open.has(r.key)), async (r) => {
            const a = await call(r, nobody.accessToken);
            return refused(a) ? null : shown(a);
        });
        assert.deepEqual(found, [], `écriture ouverte sans droit :\n${found.join('\n')}`);
    });

    test('écritures sur son propre compte : refusées sans session, jamais une erreur du serveur', async () => {
        // Compte à part : certaines routes ferment la session de l'appelant
        const list = selected('PROPRE_COMPTE');
        const found = await gaps(list, async (r) => {
            const nobody = await call(r, null);
            return nobody.status === 401 ? null : `sans session ${shown(nobody)}`;
        });
        assert.deepEqual(found, [], `écriture personnelle ouverte sans session :\n${found.join('\n')}`);
        own = await newAdmin('ldroa-inventaire-soi', [...ADMIN_PERMISSIONS]);
        const last = list.filter((r) => r.route === 'auth/sign-out-global');
        const errors = await gaps([...list.filter((r) => !last.includes(r)), ...last], async (r) => {
            const a = await call(r, own.accessToken);
            return a.status < 500 ? null : shown(a);
        });
        assert.deepEqual(errors, [], `erreur du serveur :\n${errors.join('\n')}`);
    });

    test('écritures sans rôle : même réponse pour l’administration et sans session', async () => {
        const found = await gaps(selected('SANS_ROLE'), async (r) => {
            const none = await call(r, null);
            const a = await call(r, superadmin.accessToken);
            return none.status === a.status ? null : `sans session ${shown(none)} | SUPERADMIN ${shown(a)}`;
        });
        assert.deepEqual(found, [], `le rôle change la réponse : la route n’est pas « sans rôle » :\n${found.join('\n')}`);
    });
});

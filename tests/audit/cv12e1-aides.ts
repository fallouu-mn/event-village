/**
 * Contre-vérification du lot 12e-1 — aides communes des suites cv12e1-* (base LOCALE seulement, faux SamirPay, faux SMS).
 * Aucune aide ne calcule un montant attendu : chaque test les écrit à la main ou les relit dans la base.
 */
import assert from 'node:assert/strict';
import { NextRequest } from 'next/server';
import { BASE_URL } from '../parcours/helpers';
import { inspect, openConcurrentClient } from '../helpers/db';
import { stepUpTestSession } from '../helpers/admin-step-up';
import { GET as partnerStatsGet } from '../../app/api/partner/orders/stats/route';
import { GET as adminStatsGet } from '../../app/api/admin/orders/stats/route';
import type { OrderStats } from '../../lib/orders/stats-types';
import { newBuyer, service, type Buyer, type Row } from '../parcours/l12a-helpers';

export function req(path: string, token: string | null, method = 'GET', body?: unknown): NextRequest {
    const h: Record<string, string> = { 'content-type': 'application/json' };
    if (token) h.authorization = `Bearer ${token}`;
    return new NextRequest(`${BASE_URL}${path}`, { method, headers: h, body: body === undefined ? undefined : JSON.stringify(body) });
}

export async function reply(res: Response): Promise<{ status: number; body: Row; text: string }> {
    const text = await res.text();
    let body: Row = {};
    try {
        body = text ? (JSON.parse(text) as Row) : {};
    } catch {
        body = { raw: text };
    }
    return { status: res.status, body, text };
}

export async function partnerStats(who: Buyer, qs = 'periode=30j'): Promise<OrderStats> {
    const r = await reply(await partnerStatsGet(req(`/api/partner/orders/stats?${qs}`, who.accessToken)));
    assert.equal(r.status, 200, r.text);
    return r.body.stats as OrderStats;
}

export async function adminStats(who: Buyer, qs = 'periode=30j'): Promise<OrderStats> {
    const r = await reply(await adminStatsGet(req(`/api/admin/orders/stats?${qs}`, who.accessToken)));
    assert.equal(r.status, 200, r.text);
    return r.body.stats as OrderStats;
}

/** Compte d'administration (rôle ADMIN) avec ces droits seulement, session renforcée. */
export async function newAdmin(label: string, permissions: string[]): Promise<Buyer> {
    const user = await newBuyer(`cv12e1-${label}`, { firstName: 'Awa', lastName: 'Equipe' });
    const { error } = await service.from('user_roles').upsert([{ user_id: user.userId, role: 'ADMIN' }], { onConflict: 'user_id,role' });
    assert.equal(error, null, `rôle ADMIN : ${error?.message}`);
    for (const permission of permissions) {
        const { error: pErr } = await service.from('admin_permissions').upsert({ user_id: user.userId, permission }, { onConflict: 'user_id,permission' });
        assert.equal(pErr, null, `permission ${permission} : ${pErr?.message}`);
    }
    await stepUpTestSession(user.accessToken);
    return user;
}

export const today = (): string => new Date().toISOString().slice(0, 10); // Dakar = UTC toute l'année
export const dayShift = (day: string, d: number): string => new Date(Date.parse(`${day}T00:00:00Z`) + d * 86_400_000).toISOString().slice(0, 10);

/** Une requête SQL de lecture (rôle propriétaire, base locale) ; rend les lignes. */
export async function sql<T extends Row>(text: string, params: unknown[] = []): Promise<T[]> {
    return inspect(async (c) => (await c.query<T>(text, params)).rows);
}

/** Écriture LOCALE d'heures absolues d'une commande (horloge des tests ; drapeau des fonctions en base, comme le lot). */
export async function setTimes(id: string, values: Record<string, string>): Promise<void> {
    const c = await openConcurrentClient({ applicationName: 'ev-test-cv12e1' });
    try {
        await c.query(`SELECT set_config('event_village.order_flow', 'on', true)`);
        for (const [col, v] of Object.entries(values)) {
            assert.ok(/^[a-z_]+$/.test(col));
            await c.query(`UPDATE public.orders SET ${col} = $2::timestamptz WHERE id = $1`, [id, v]);
        }
        await c.commit();
    } finally {
        await c.close();
    }
}

/** Lecture d'une archive .xlsx « stockée » (méthode 0) : fichiers et contenu. */
export function unzipStored(buf: Buffer): Array<{ name: string; data: Buffer }> {
    const out: Array<{ name: string; data: Buffer }> = [];
    let i = 0;
    while (buf.readUInt32LE(i) === 0x04034b50) {
        assert.equal(buf.readUInt16LE(i + 8), 0, 'méthode stockée');
        const size = buf.readUInt32LE(i + 18);
        const nameLen = buf.readUInt16LE(i + 26);
        const extra = buf.readUInt16LE(i + 28);
        const name = buf.subarray(i + 30, i + 30 + nameLen).toString('utf8');
        const start = i + 30 + nameLen + extra;
        out.push({ name, data: buf.subarray(start, start + size) });
        i = start + size;
    }
    return out;
}

/** Texte de toutes les feuilles d'un relevé. */
export function sheetsText(buf: Buffer): string {
    return unzipStored(buf).filter((e) => e.name.startsWith('xl/')).map((e) => e.data.toString('utf8')).join('\n');
}

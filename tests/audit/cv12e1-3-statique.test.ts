/**
 * Contre-vérification du lot 12e-1 — contrôles STATIQUES (sans base) : relevé tableur, écrivain .xlsx, migration du lot
 * devant les gardes du lot 13-0, index, routes.
 *
 *  T2a  ROUGE : le relevé « toutes les lignes » est coupé à 500 plats (order_stats_detail, v_top = 500 pour p_full,
 *       20270105000001:221) sans le dire : la feuille « Plats » d'un relevé de 650 plats vendus n'en montre que 500 et
 *       rien n'avertit le lecteur (le nombre total est pourtant servi : products.sold).
 *  T2b  ROUGE : idem pour les établissements de l'administration (order_stats_watch, p_limit 1000 en relevé ; total servi
 *       dans watch.venues) : feuille « Établissements » coupée en silence.
 *  S1   Écrivain .xlsx : texte en ligne (inlineStr), jamais une formule, caractères de contrôle retirés, XML échappé, noms
 *       de feuille valides et uniques.
 *  S2   Gardes du lot 13-0 vertes pour la bonne raison : la migration du lot est dans leur fenêtre, ses 8 fonctions sont
 *       lues (corps entre dollars), aucune n'existait avant (rien à déclarer au registre des recopies), aucune écriture
 *       d'argent ni SQL dynamique ; aucun nom d'index déjà pris (IF NOT EXISTS sauterait l'index en silence) ; aucune
 *       boucle ligne par ligne.
 *  S3   Routes : l'acteur vient de la session, le détail (écran ou relevé) est fixé par la route, jamais par l'adresse.
 */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { statementWorkbook } from '../../lib/orders/stats-workbook';
import { buildXlsx } from '../../lib/orders/xlsx-writer';
import type { OrderStats, StatsFigures, StatsProduct, StatsWatchItem } from '../../lib/orders/stats-types';
import { GARDES_DEPUIS, MONEY_WRITE, fileDefs, lotOf, maskComments, readMigrations } from '../helpers/sql-fonctions';

/** Archive « stockée » (méthode 0) : fichiers et contenu (recopie de cv12e1-aides, sans base). */
function unzipStored(buf: Buffer): Array<{ name: string; data: Buffer }> {
    const out: Array<{ name: string; data: Buffer }> = [];
    let i = 0;
    while (buf.readUInt32LE(i) === 0x04034b50) {
        const size = buf.readUInt32LE(i + 18);
        const nameLen = buf.readUInt16LE(i + 26);
        const extra = buf.readUInt16LE(i + 28);
        const start = i + 30 + nameLen + extra;
        out.push({ name: buf.subarray(i + 30, i + 30 + nameLen).toString('utf8'), data: buf.subarray(start, start + size) });
        i = start + size;
    }
    return out;
}

const LOT_FILE = '20270105000001_l12e1_statistiques.sql';
const MIG = join(process.cwd(), 'supabase', 'migrations');

function figures(): StatsFigures {
    return { orders: 1000, handed: 900, basket: 5000, online_sales: 1, taken_back: 0, online_net: 1, refunds: 0, refunded: 0, refunded_taken_back: 0, refunded_by_event_village: 0, cash: 0 };
}

/** Statistiques fabriquées (forme servie par la base) : `top` plats et `watch` établissements. */
function synthetic(top: number, sold: number, watchItems: number, watchVenues: number): OrderStats {
    const products: StatsProduct[] = Array.from({ length: top }, (_, i) => ({ name: `Plat ${i + 1}`, venue_name: 'Chez cv', quantity: 1, amount: 1000, share_pct: 0 }));
    const items: StatsWatchItem[] = Array.from({ length: watchItems }, (_, i) => ({
        venue_id: '00000000-0000-0000-0000-000000000000', venue_name: `Établissement ${i + 1}`, partner_name: 'Partenaire cv', orders: 1,
        cancelled: 0, cancelled_pct: 0, cancelled_client: 0, no_response: 0, no_response_pct: 0, absent: 0, absent_pct: 0,
        issues: 0, issues_pct: 0, problems: 0, problems_pct: 0, flags: [],
    }));
    return {
        scope: { partner_name: null, venue_id: null, venue_name: null },
        period: { kind: 'DATES', from: '2026-01-01', to: '2026-12-31', days: 365, today: '2026-11-29', previous_from: '2025-01-01', previous_to: '2025-12-31', bucket: 'MOIS' },
        figures: figures(), previous: figures(), changes: { orders: null, online_net: null, basket: null, cash: null },
        detail: {
            bucket: 'JOUR', series: [],
            outcomes: { received: 1000, handed: 900, handed_pct: 90, ongoing: 0, cancelled_client: 0, cancelled_partner: 0, cancelled_ev: 0, cancelled: 0, cancelled_pct: 0,
                refused: 0, refused_pct: 0, no_response: 0, no_response_pct: 0, absent: 0, absent_pct: 0, not_collected: 0 },
            modes: { delivery: 0, delivery_pct: 0, pickup: 0, pickup_pct: 0, onsite: 0, onsite_pct: 0 },
            payments: { online: 0, online_pct: 0, deposit: 0, deposit_pct: 0, handover: 0, handover_pct: 0 },
            times: { response_minutes: null, response_orders: 0, prep_minutes: null, prep_orders: 0, delivery_minutes: null, delivery_orders: 0, late: 0, late_pct: 0 },
            heatmap: Array.from({ length: 7 }, () => Array.from({ length: 24 }, () => 0)), by_hour: Array.from({ length: 24 }, () => 0), by_weekday: Array.from({ length: 7 }, () => 0),
            peak: { slot: null, day: null, hour: null },
            products: { sold, quantity: sold, top: products, low: [], unsold: 0, unsold_names: [] },
            couriers: [],
            issues: { reports: 0, orders: 0, orders_pct: 0, late: 0, incomplete: 0, mistake: 0, other: 0 },
        },
        watch: { min_orders: 5, thresholds: { cancelled_pct: 15, no_response_pct: 10, absent_pct: 10, issues_pct: 10 }, venues: watchVenues, flagged: 0, items },
    };
}

function sheet(buf: Buffer, index: number): string {
    const e = unzipStored(buf).find((x) => x.name === `xl/worksheets/sheet${index}.xml`);
    assert.ok(e, `feuille ${index}`);
    return e!.data.toString('utf8');
}

describe('T2 — relevé « toutes les lignes » coupé en silence', () => {
    test('T2a — 650 plats vendus, 500 servis : la feuille « Plats » le dit', () => {
        const xml = sheet(statementWorkbook(synthetic(500, 650, 0, 0), 'admin'), 3);
        const rows = (xml.match(/<row /g) ?? []).length;
        console.log(`T2a faits : feuille Plats, ${rows} lignes, « 650 » présent : ${xml.includes('650')}`);
        assert.ok(xml.includes('Plat 500'), 'précondition : les 500 plats servis sont écrits');
        assert.ok(/<t xml:space="preserve">[^<]*650[^<]*<\/t>/.test(xml), 'le relevé ne dit pas que 150 plats vendus manquent (500 lignes écrites sur 650 plats vendus)');
    });

    test('T2b — 1 200 établissements, 1 000 servis : la feuille « Établissements » le dit', () => {
        const xml = sheet(statementWorkbook(synthetic(0, 0, 1000, 1200), 'admin'), 6);
        console.log(`T2b faits : feuille Établissements, « 1200 » ou « 1 200 » présent : ${/1[  ]?200/.test(xml)}`);
        assert.ok(xml.includes('Établissement 1000'), 'précondition : les 1 000 établissements servis sont écrits');
        assert.ok(/<t xml:space="preserve">[^<]*1[  ]?200[^<]*<\/t>/.test(xml), 'le relevé ne dit pas que 200 établissements manquent (1 000 lignes écrites sur 1 200)');
    });
});

describe('S1 — écrivain .xlsx', () => {
    test('texte en ligne, jamais une formule ; contrôle retiré ; XML échappé ; noms de feuille valides', () => {
        const buf = buildXlsx([
            { name: 'Feuille [1]: a/b\\c?*', widths: [10], rows: [['=1+1'], ['+CMD|"/C calc"!A0'], ['-2'], ['@SUM(A1)'], ['a\u0001b\u0008c\u001Fd'], ['<x>&"y"'], ['\uD800seul'], [{ v: 12500, s: 'amount' }]] },
            { name: 'x'.repeat(40), widths: [], rows: [] },
            { name: 'X'.repeat(40), widths: [], rows: [] },
        ]);
        const files = unzipStored(buf);
        const ws = files.find((f) => f.name === 'xl/worksheets/sheet1.xml')!.data.toString('utf8');
        const wb = files.find((f) => f.name === 'xl/workbook.xml')!.data.toString('utf8');
        assert.doesNotMatch(ws, /<f[ >]/);
        for (const t of ['=1+1', '+CMD|&quot;/C calc&quot;!A0', '-2', '@SUM(A1)', 'abcd', '&lt;x&gt;&amp;&quot;y&quot;']) {
            assert.ok(ws.includes(`t="inlineStr"><is><t xml:space="preserve">${t}</t>`), `« ${t} » en texte`);
        }
        assert.ok(ws.includes('�seul'), 'demi-caractère isolé remplacé (UTF-8 valide)');
        assert.ok(ws.includes('<v>12500</v>'));
        const names = [...wb.matchAll(/<sheet name="([^"]*)"/g)].map((m) => m[1]);
        assert.equal(names.length, 3);
        for (const nme of names) {
            assert.ok(nme.length <= 31 && !/[[\]:*?/\\]/.test(nme), `nom de feuille « ${nme} »`);
        }
        assert.equal(new Set(names.map((x) => x.toLowerCase())).size, 3, 'noms uniques');
    });
});

describe('S2 — migration du lot devant les gardes du 13-0, index, boucles', () => {
    const files = readMigrations(MIG);
    const lot = files.find((f) => f.file === LOT_FILE);

    test('dans la fenêtre, 8 fonctions lues, aucune redéfinie, aucune écriture d’argent ni SQL dynamique', () => {
        assert.ok(lot, 'migration du lot présente');
        assert.ok(LOT_FILE >= GARDES_DEPUIS, 'dans la fenêtre des gardes');
        assert.equal(lotOf(LOT_FILE), 'l12e1');
        const defs = fileDefs(lot!);
        assert.deepEqual(defs.map((d) => d.name).sort(), [
            'private.order_stats_change', 'private.order_stats_detail', 'private.order_stats_figures', 'private.order_stats_pct',
            'private.order_stats_period', 'private.order_stats_watch', 'public.order_stats_admin', 'public.order_stats_partner',
        ]);
        for (const d of defs) assert.notEqual(d.body, null, `${d.name} : corps lu`);
        const earlier = new Set(files.filter((f) => f.file < LOT_FILE).flatMap((f) => fileDefs(f).map((d) => d.name)));
        const later = files.filter((f) => f.file > LOT_FILE).flatMap((f) => fileDefs(f).map((d) => `${d.name} (${f.file})`)).filter((x) => x.includes('order_stats_'));
        assert.deepEqual(defs.filter((d) => earlier.has(d.name)).map((d) => d.name), [], 'aucune recopie : rien à déclarer au registre');
        assert.deepEqual(later, [], 'aucune redéfinition après le lot');
        const masked = maskComments(lot!.text);
        assert.doesNotMatch(masked, new RegExp(MONEY_WRITE.source, 'i'), 'aucune écriture d’argent');
        assert.doesNotMatch(masked, /\b(INSERT\s+INTO|UPDATE\s+\w|DELETE\s+FROM|TRUNCATE|EXECUTE\s+(?!ON\b)|format\s*\()/i, 'lecture seule, aucun SQL dynamique');
        assert.doesNotMatch(masked, /\bFOR\s+\w+\s+IN\b|\bLOOP\b|\bWHILE\b/i, 'aucune boucle ligne par ligne');
    });

    test('noms d’index neufs (IF NOT EXISTS ne saute rien)', () => {
        const mine = [...maskComments(lot!.text).matchAll(/CREATE\s+INDEX\s+IF\s+NOT\s+EXISTS\s+(\w+)/gi)].map((m) => m[1].toLowerCase());
        assert.equal(mine.length, 8);
        const others = files.filter((f) => f.file !== LOT_FILE)
            .flatMap((f) => [...maskComments(f.text).matchAll(/CREATE\s+(?:UNIQUE\s+)?INDEX\s+(?:CONCURRENTLY\s+)?(?:IF\s+NOT\s+EXISTS\s+)?(\w+)/gi)].map((m) => m[1].toLowerCase()));
        assert.deepEqual(mine.filter((x) => others.includes(x)), []);
    });
});

describe('S3 — routes', () => {
    test('acteur de la session ; détail fixé par la route ; aucun paramètre d’adresse pour l’acteur ou le détail', () => {
        const server = readFileSync(join(process.cwd(), 'lib/orders/stats-server.ts'), 'utf8');
        assert.doesNotMatch(server, /sp\.get\(['"](actor|actor_id|detail|detaille?|partner_id|venue_id)['"]\)/);
        for (const [f, detail, who] of [
            ['app/api/partner/orders/stats/route.ts', 'ECRAN', 'partnerStats(user.id'],
            ['app/api/partner/orders/stats/export/route.ts', 'RELEVE', 'partnerStats(user.id'],
            ['app/api/admin/orders/stats/route.ts', 'ECRAN', 'adminStats(auth.user!.id'],
            ['app/api/admin/orders/stats/export/route.ts', 'RELEVE', 'adminStats(auth.user!.id'],
        ] as const) {
            const src = readFileSync(join(process.cwd(), f), 'utf8');
            assert.ok(src.includes(who) && src.includes(`'${detail}')`), `${f} : acteur de la session, détail ${detail}`);
        }
    });
});

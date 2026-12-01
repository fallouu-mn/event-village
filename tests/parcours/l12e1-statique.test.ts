/**
 * Lot 12e-1 — contrôles sans base des statistiques des commandes.
 *  S1. Écrans et routes du lot : aucune lecture REST (orders, order_items, payments, refunds, finance_ledger…), aucun calcul
 *      de montant (addition ou soustraction de sommes) dans le navigateur ni dans les routes ; routes : session active puis
 *      interrupteur (partenaire), payments.read (administration).
 *  S2. Aucune dépendance de graphiques (package.json non touché par ce lot : lot Next 16 seul) ; graphiques en SVG maison.
 *  S3. Vie privée dans la base : les fonctions du lot ne lisent ni nom, ni numéro, ni courriel, ni adresse de client
 *      (seulement le prénom et l'initiale des livreurs, par order_person_short), ni client_id.
 *  S4. Fichiers d'écran dans la liste du système de design ; page de l'administration dans le contrôle responsive général,
 *      page de la partenaire (derrière l'interrupteur) exclue de ce contrôle et contrôlée par e2e/lot12e1.responsive.spec.ts.
 *  S5. Phrases : évolutions, périodes, heures de pointe, conseils (seuils, trois au plus, liens vers l'espace partenaire).
 *  S6. Fichier tableur : CRC-32 de référence, texte échappé (une cellule « =… » reste du texte), caractères de contrôle retirés.
 *  S7. (correctifs après contre-vérification, T2) relevé coupé au-delà de 10 000 lignes : la phrase décidée en tête du relevé,
 *      et le compte sous la liste ; rien de tel quand rien n'est coupé.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { MIGRATED_DESIGN_FILES } from '../helpers/design-files';
import { buildXlsx, crc32 } from '../../lib/orders/xlsx-writer';
import { LIMIT_NOTICE, statementWorkbook } from '../../lib/orders/stats-workbook';
import { changeSentence, partnerAdvice, peakSentence, periodLabel, type OrderStats } from '../../lib/orders/stats-types';

const ROOT = process.cwd();
const read = (f: string) => readFileSync(join(ROOT, f), 'utf8');

const SCREENS = [
    'app/partner/orders/stats/page.tsx',
    'app/admin/orders/stats/page.tsx',
    'components/orders/stats/OrderStatsView.tsx',
    'components/orders/stats/StatsCharts.tsx',
];
const SERVER = [
    'app/api/partner/orders/stats/route.ts',
    'app/api/partner/orders/stats/export/route.ts',
    'app/api/admin/orders/stats/route.ts',
    'app/api/admin/orders/stats/export/route.ts',
    'app/api/admin/orders/stats/partenaires/route.ts',
    'lib/orders/stats-server.ts',
    'lib/orders/stats-workbook.ts',
    'lib/orders/stats-types.ts',
    'components/orders/stats/stats-initial.ts',
];
const MONEY_MATH = /(amount|balance|refund|paid|total|fee|sales|net|cash|basket|taken_back|to_remit|remitted)\w*\s*[+-]\s*[\w.]*(amount|balance|refund|paid|total|fee|sales|net|cash|basket|taken_back|to_remit|remitted)/i;

describe('Lot 12e-1 — contrôles sans base', () => {
    test('S1 — aucune lecture REST ni calcul de montant ; gardes des routes', () => {
        const hits: string[] = [];
        for (const f of [...SCREENS, ...SERVER]) {
            const t = read(f);
            if (/\.from\(\s*['"](orders|order_items|order_issues|payments|refunds|finance_ledger|products|venues|users)['"]/.test(t)) hits.push(`${f} : lecture REST`);
            t.split(/\r?\n/).forEach((line, i) => {
                const code = line.replace(/\/\/.*$/, '');
                if (MONEY_MATH.test(code)) hits.push(`${f}:${i + 1} : calcul de montant « ${code.trim().slice(0, 90)} »`);
            });
        }
        assert.deepEqual(hits, []);
        for (const f of ['app/api/partner/orders/stats/route.ts', 'app/api/partner/orders/stats/export/route.ts']) {
            const t = read(f);
            assert.ok(t.indexOf('requireActiveSession(') > 0 && t.indexOf('requireActiveSession(') < t.indexOf("guardFeature('orders'"), `${f} : session puis interrupteur`);
            assert.match(t, /serverIsPartner\(user\)/);
        }
        for (const f of ['app/api/admin/orders/stats/route.ts', 'app/api/admin/orders/stats/export/route.ts', 'app/api/admin/orders/stats/partenaires/route.ts']) {
            assert.match(read(f), /verifyAdminAuth\(req, \{ requiredPermission: 'payments\.read' \}\)/, `${f} : payments.read`);
        }
    });

    test('S2 — aucune bibliothèque de graphiques ; SVG maison sur les jetons', () => {
        const pkg = JSON.parse(read('package.json')) as { dependencies?: Record<string, string>; devDependencies?: Record<string, string> };
        const deps = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies });
        for (const lib of ['recharts', 'chart.js', 'react-chartjs-2', 'd3', 'victory', 'apexcharts', 'react-apexcharts', '@nivo/core', 'echarts', 'xlsx', 'exceljs']) {
            assert.ok(!deps.includes(lib), `dépendance ${lib}`);
        }
        const charts = read('components/orders/stats/StatsCharts.tsx');
        assert.match(charts, /<svg /);
        assert.match(charts, /fill-primary/);
    });

    test('S3 — les fonctions du lot ne lisent aucune donnée de client', () => {
        const sql = read('supabase/migrations/20270105000001_l12e1_statistiques.sql').replace(/--[^\n]*/g, '');
        for (const col of ['client_id', 'contact_phone', 'delivery_address', 'delivery_notes', 'delivery_latitude', 'delivery_longitude', 'email', 'phone',
            'payer_phone', 'details', 'onsite_label', 'order_number', 'cancel_reason']) {
            assert.doesNotMatch(sql, new RegExp(`\\b${col}\\b`), `colonne ${col} lue`);
        }
        // Le seul nom de personne : le livreur, par prénom et initiale
        const names = [...sql.matchAll(/\b(first_name|last_name)\b/g)].length;
        assert.equal(names, 3, 'u.first_name, u.last_name (livreur) et le tri par prénom');
        assert.match(sql, /private\.order_person_short\(u\.first_name, u\.last_name\)/);
    });

    test('S4 — écrans dans la liste du système de design ; administration dans le contrôle responsive général, partenaire exclue (spec du lot)', () => {
        for (const f of SCREENS) assert.ok(MIGRATED_DESIGN_FILES.includes(f), `${f} absent de tests/helpers/design-files.ts`);
        const pages = read('e2e/support/responsive-pages.ts');
        assert.match(pages, /'\/partner\/orders\/stats': '[^']*lot12e1\.responsive\.spec\.ts/, 'partenaire : exclusion déclarée (spec du lot)');
        assert.match(pages, /path: \(\) => '\/admin\/orders\/stats'/, 'administration : dans le contrôle responsive général');
    });

    test('S5 — phrases et conseils', () => {
        assert.equal(changeSentence(12, '7J'), '12 % de plus que les 7 jours précédents.');
        assert.equal(changeSentence(-3, 'AUJOURDHUI'), '3 % de moins qu’hier.');
        assert.equal(changeSentence(0, 'MOIS'), 'Autant que le mois dernier à la même date.');
        assert.equal(changeSentence(null, '30J'), 'Rien sur la période précédente pour comparer.');
        assert.equal(periodLabel({ kind: 'DATES', from: '2026-11-01', to: '2026-11-28' }), 'du 1er au 28 novembre 2026');
        assert.equal(periodLabel({ kind: 'DATES', from: '2026-10-15', to: '2026-11-02' }), 'du 15 octobre au 2 novembre 2026');
        assert.equal(periodLabel({ kind: 'AUJOURDHUI', from: '2026-11-28', to: '2026-11-28' }), 'aujourd’hui');
        const base = {
            scope: { partner_name: 'Chez Awa', venue_id: null, venue_name: null },
            period: { kind: '7J', from: '2026-11-22', to: '2026-11-28', days: 7, today: '2026-11-28', previous_from: '2026-11-15', previous_to: '2026-11-21', bucket: 'JOUR' },
            figures: {}, previous: {}, changes: { orders: null, online_net: null, basket: null, cash: null },
            detail: {
                bucket: 'JOUR', series: [], heatmap: [], by_hour: [], by_weekday: [],
                outcomes: { received: 20, handed: 14, handed_pct: 70, ongoing: 0, cancelled_client: 0, cancelled_partner: 0, cancelled_ev: 0, cancelled: 0, cancelled_pct: 0,
                    refused: 3, refused_pct: 15, no_response: 3, no_response_pct: 15, absent: 0, absent_pct: 0, not_collected: 0 },
                modes: {}, payments: {},
                times: { response_minutes: 7, response_orders: 17, prep_minutes: 20, prep_orders: 14, delivery_minutes: null, delivery_orders: 0, late: 0, late_pct: 0 },
                peak: { slot: { weekday: 5, hour: 20, orders: 6 }, day: null, hour: null },
                products: { sold: 4, quantity: 30, top: [], low: [], unsold: 1, unsold_names: ['Pastels'] },
                couriers: [{ name: 'Moussa D.', deliveries: 5, late: 0, late_pct: 0, absents: 0, minutes: 18, cash: 12000, remitted: 4000, to_remit: 8000 }],
                issues: { reports: 0, orders: 0, orders_pct: 0, late: 0, incomplete: 0, mistake: 0, other: 0 },
            },
        } as unknown as OrderStats;
        const advice = partnerAdvice(base, (n) => `${n} F CFA`);
        assert.equal(advice.length, 3, 'trois conseils au plus');
        assert.deepEqual(advice.map((a) => a.id), ['sans-reponse', 'especes', 'refus']);
        assert.equal(advice[0].text, '3 commandes sans réponse cette semaine : quand vous êtes débordé, pensez à la pause de 15 minutes.');
        assert.equal(advice[1].text, 'Moussa D. a encore 8000 F CFA en espèces à vous remettre : confirmez la remise dès réception.');
        for (const a of advice) if (a.href) assert.match(a.href, /^\/partner\//);
        assert.equal(peakSentence(base.detail), 'Votre heure la plus chargée : vendredi 20 h.');
        const calm = { ...base, detail: { ...base.detail, outcomes: { ...base.detail.outcomes, no_response: 0, refused: 0, refused_pct: 0 }, couriers: [] } } as OrderStats;
        assert.deepEqual(partnerAdvice(calm, String).map((a) => a.id), ['reponse', 'invendus', 'pointe']);
    });

    test('S6 — fichier tableur : CRC, échappement, aucune formule', () => {
        assert.equal(crc32(Buffer.from('123456789')), 0xcbf43926);
        const buf = buildXlsx([{ name: 'Essai: [x]', widths: [10], rows: [['=1+1'], ['a & b < c'], ['bip\u0007'], [{ v: 1500, s: 'amount' }]] }], new Date('2026-11-28T10:00:00Z'));
        const text = buf.toString('utf8');
        assert.ok(text.startsWith('PK'));
        assert.match(text, /t="inlineStr"><is><t xml:space="preserve">=1\+1<\/t>/, 'texte, pas formule');
        assert.doesNotMatch(text, /<f>/);
        assert.match(text, /a &amp; b &lt; c/);
        // Caractère de contrôle retiré du texte (l'en-tête binaire de l'archive, lui, peut contenir n'importe quel octet)
        assert.match(text, /xml:space="preserve">bip<\/t>/);
        assert.match(text, /<sheet name="Essai {3}x" sheetId="1"/, 'nom de feuille nettoyé (« : », « [ » et « ] » remplacés)');
        assert.match(text, /<c r="A4" s="4"><v>1500<\/v><\/c>/);
    });

    test('S7 — relevé coupé au-delà de 10 000 lignes : dit en tête et sous la liste', () => {
        assert.equal(LIMIT_NOTICE, 'Relevé limité aux 10 000 premières lignes : choisissez une période plus courte.');
        const base = {
            scope: { partner_name: 'Chez Awa', venue_id: null, venue_name: null },
            period: { kind: 'DATES', from: '2026-01-01', to: '2026-12-31', days: 365, today: '2026-12-31', previous_from: '2025-01-01', previous_to: '2025-12-31', bucket: 'MOIS' },
            figures: { orders: 1, handed: 1, basket: 1, online_sales: 1, taken_back: 0, online_net: 1, refunds: 0, refunded: 0, refunded_taken_back: 0, refunded_by_event_village: 0, cash: 0 },
            previous: { orders: 0, handed: 0, basket: 0, online_sales: 0, taken_back: 0, online_net: 0, refunds: 0, refunded: 0, refunded_taken_back: 0, refunded_by_event_village: 0, cash: 0 },
            changes: { orders: null, online_net: null, basket: null, cash: null },
            detail: {
                bucket: 'JOUR', series: [], heatmap: Array.from({ length: 7 }, () => Array(24).fill(0)), by_hour: Array(24).fill(0), by_weekday: Array(7).fill(0),
                outcomes: { received: 1, handed: 1, handed_pct: 100, ongoing: 0, cancelled_client: 0, cancelled_partner: 0, cancelled_ev: 0, cancelled: 0, cancelled_pct: 0, refused: 0, refused_pct: 0, no_response: 0, no_response_pct: 0, absent: 0, absent_pct: 0, not_collected: 0 },
                modes: { delivery: 0, delivery_pct: 0, pickup: 1, pickup_pct: 100, onsite: 0, onsite_pct: 0 },
                payments: { online: 1, online_pct: 100, deposit: 0, deposit_pct: 0, handover: 0, handover_pct: 0 },
                times: { response_minutes: null, response_orders: 0, prep_minutes: null, prep_orders: 0, delivery_minutes: null, delivery_orders: 0, late: 0, late_pct: 0 },
                peak: { slot: null, day: null, hour: null },
                products: { sold: 2, quantity: 2, top: [{ name: 'Yassa', venue_name: null, quantity: 1, amount: 1, share_pct: 50 }, { name: 'Mafé', venue_name: null, quantity: 1, amount: 1, share_pct: 50 }], low: [], unsold: 0, unsold_names: [] },
                couriers: [], couriers_total: 0,
                issues: { reports: 0, orders: 0, orders_pct: 0, late: 0, incomplete: 0, mistake: 0, other: 0 },
            },
        } as unknown as OrderStats;
        const whole = buildText(statementWorkbook(base, 'partner'));
        assert.ok(!whole.includes(LIMIT_NOTICE), 'rien de coupé : aucune phrase');
        const cut = { ...base, detail: { ...base.detail, products: { ...base.detail.products, sold: 12_000 } } } as OrderStats;
        const text = buildText(statementWorkbook(cut, 'partner'));
        const resume = sheetText(statementWorkbook(cut, 'partner'), 'xl/worksheets/sheet1.xml');
        assert.ok(resume.includes(LIMIT_NOTICE), 'phrase en tête du relevé (feuille Résumé)');
        assert.ok(resume.indexOf(LIMIT_NOTICE) < resume.indexOf('Partenaire'), 'avant tout le reste, sous le titre');
        assert.match(text, /2 premiers plats sur 12000 vendus/);
    });
});

/** Texte des feuilles d'un relevé (archive « stockée ») : fichiers XML lus tels quels. */
function buildText(buf: Buffer): string {
    return buf.toString('utf8');
}

/** Texte d'un seul fichier de l'archive « stockée » (en-têtes locaux lus un à un). */
function sheetText(buf: Buffer, name: string): string {
    let i = 0;
    while (buf.readUInt32LE(i) === 0x04034b50) {
        const size = buf.readUInt32LE(i + 18);
        const nameLen = buf.readUInt16LE(i + 26);
        const extra = buf.readUInt16LE(i + 28);
        const start = i + 30 + nameLen + extra;
        if (buf.subarray(i + 30, i + 30 + nameLen).toString('utf8') === name) return buf.subarray(start, start + size).toString('utf8');
        i = start + size;
    }
    assert.fail(`${name} absent du relevé`);
}

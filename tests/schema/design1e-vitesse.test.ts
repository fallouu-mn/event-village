/**
 * Design 1e (point 5, vitesse) — causes trouvées par la mesure (requêtes et profil processeur des runs 519 à 523) et
 * corrigées sans rien changer à la sécurité (contrôles statiques ; preuve chiffrée : job perf et run complet).
 *  1. LinkButton ne précharge plus sa page à l'affichage (next/link préchargeait /explore pendant le chargement de chaque
 *     page) : préchargement à l'intention, comme les liens de la coquille depuis le design 1b ;
 *  2. session annoncée deux fois au chargement (INITIAL_SESSION puis SIGNED_IN, même jeton) : le doublon exact ne relit
 *     plus le profil ni ne redessine la page ; les effacements de fin de session et tout nouveau jeton passent comme avant ;
 *  3. temps réel de la cloche ouvert une fois la page chargée et le téléphone libre (comme Mes billets).
 */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const read = (rel: string): string => fs.readFileSync(path.join(ROOT, ...rel.split('/')), 'utf8').replace(/\r\n/g, '\n');

describe('design 1e — vitesse : causes corrigées', () => {
    test('1. LinkButton : préchargement à l’intention (IntentLink, prefetch faux par défaut)', () => {
        const src = read('components/ui/LinkButton.tsx');
        assert.match(src, /^import Link from '\.\/IntentLink';$/m);
        assert.doesNotMatch(src, /from 'next\/link'/);
        assert.match(read('components/ui/IntentLink.tsx'), /prefetch=\{prefetch \?\? false\}/);
    });

    test('2. doublon exact de session ignoré, APRÈS les effacements ; SIGNED_OUT et nouveau jeton inchangés', () => {
        const src = read('components/providers/AuthProvider.tsx');
        const guard = src.indexOf("if (event !== 'SIGNED_OUT' && token !== null && token === appliedTokenRef.current) return;");
        assert.ok(guard > 0, 'garde du doublon absente');
        for (const purge of ["if (event === 'SIGNED_OUT') {", "} else if (event === 'SIGNED_IN' && nextUserId) {", "} else if (event === 'INITIAL_SESSION' && !nextUserId && sessionEnded()) {"]) {
            const at = src.indexOf(purge);
            assert.ok(at > 0 && at < guard, `effacement « ${purge} » avant la garde`);
        }
        assert.ok(src.indexOf('appliedTokenRef.current = token;') > guard);
        assert.ok(src.indexOf('await fetchUserProfile(newSession.user.id, newSession, apply);') > guard, 'profil relu seulement après la garde');
    });

    test('3. cloche : temps réel après le chargement (usePageSettled), compteur lu tout de suite', () => {
        const src = read('components/notifications/NotificationBell.tsx');
        assert.match(src, /enabled: isUserLoggedIn && !!user\?\.id && settled,/);
        assert.match(src, /const settled = usePageSettled\(\);/);
        assert.match(src, /if \(!isUserLoggedIn \|\| !user\?\.id\) return;\n\s*void fetchNotifications\(\);/);
    });
});

describe('design 1e — vitesse : formateurs de lib/format.ts construits au premier usage', () => {
    test('aucun Intl.DateTimeFormat ni Intl.NumberFormat construit au chargement du module (profil du run 526 : 52 ms)', () => {
        const src = read('lib/format.ts');
        const topLevel = src.split('\n').filter((l) => /^(?:export )?const \w+ = new Intl\./.test(l));
        assert.deepEqual(topLevel, [], 'formateur construit au chargement du module');
        assert.match(src, /numberFormats\[digits\] \?\?= new Intl\.NumberFormat\('fr-FR'/, 'construit au premier usage');
    });
    test('sorties inchangées (Dakar, insécables visibles)', async () => {
        const f = await import('../../lib/format');
        assert.equal(f.formatDateTime('2026-11-14T20:00:00Z'), 'sam. 14 nov. 2026 à 20:00');
        assert.equal(f.formatDate('2026-11-14'), 'sam. 14 nov. 2026');
        assert.equal(f.formatShortDate('2026-11-14'), '14 nov. 2026');
        assert.equal(f.formatTime('2026-11-14T08:05:00Z'), '08:05');
        assert.equal(f.formatFcfa(351000), '351 000 F CFA');
        assert.equal(f.formatFcfaPrecise(19.7), '19,7 F CFA');
        assert.equal(f.formatInteger(12345), '12 345');
        assert.equal(f.formatDateTime(null), '—');
    });
});

describe('design 1e — vitesse : entiers formatés sans Intl (profil du run 530 : 43 à 45 ms au premier prix, fiche et Mes billets)', () => {
    test('formatInteger n’appelle plus Intl.NumberFormat pour un entier ordinaire', () => {
        const src = read('lib/format.ts');
        const body = src.slice(src.indexOf('export function formatInteger'), src.indexOf('export function formatFcfa('));
        assert.doesNotMatch(body, /INTEGER_FORMAT\(\)\.format\(Math\.round\(value\)\)/, 'formateur Intl encore appelé pour chaque entier');
        assert.match(src, /function groupDigits\(/);
    });
    test('même texte qu’Intl fr-FR (espace insécable visible) : négatifs, zéro signé, milliers, très grands nombres', async () => {
        const f = await import('../../lib/format');
        const intl = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 });
        const ref = (v: number): string => intl.format(Math.round(v)).replace(/ /g, ' ');
        const values = [0, -0, 0.4, -0.4, 0.5, -0.5, 1, -1, 9, 10, 99, 100, 999, 1000, -1000, 1001, 9999, 10000, 12345, -12345, 99999, 100000,
            999999, 1000000, 1234567, -987654321, 2 ** 31, 2 ** 53 - 1, 1e15, 1e20, 123456.789, -999.5, 351000];
        let seed = 7;
        for (let i = 0; i < 2000; i += 1) { seed = (seed * 48271) % 2147483647; values.push((seed % 2_000_000_000) - 1_000_000_000); }
        const diff = values.filter((v) => f.formatInteger(v) !== ref(v)).map((v) => `${v} → ${JSON.stringify(f.formatInteger(v))} au lieu de ${JSON.stringify(ref(v))}`);
        assert.deepEqual(diff, []);
        assert.equal(f.formatInteger(NaN), '—');
        assert.equal(f.formatFcfa(351000), '351 000 F CFA');
    });
});

describe('design 1e — vitesse : tri des villes de l’accueil par un seul comparateur (profil du run 530 : 27 ms)', () => {
    test('HomeDiscovery : Intl.Collator créé une fois, plus de localeCompare(…, locale) à chaque comparaison ; même ordre', () => {
        const src = read('components/events/HomeDiscovery.tsx');
        assert.doesNotMatch(src, /localeCompare\([^)]*'fr-FR'\)/);
        assert.match(src, /new Intl\.Collator\('fr-FR'\)/);
        const labels = ['Ziguinchor', 'Dakar', 'Saint-Louis', 'Thiès', 'Mbour', 'Kaolack', 'Île de Gorée', 'Éthiopie', 'dakar'];
        const collator = new Intl.Collator('fr-FR');
        assert.deepEqual([...labels].sort(collator.compare), [...labels].sort((a, b) => a.localeCompare(b, 'fr-FR')));
    });
});

describe('design 1e — vitesse : dates de Dakar sans Intl (profil du run 552 : 35 ms au premier Intl.DateTimeFormat)', () => {
    test('formatDate, formatShortDate, formatTime et formatDateTime n’appellent plus Intl.DateTimeFormat', () => {
        const src = read('lib/format.ts');
        assert.doesNotMatch(src, /new Intl\.DateTimeFormat/);
        assert.match(src, /const TIME_FORMAT = \(d: Date\): string => d\.toISOString\(\)\.slice\(11, 16\);/);
    });
    test('même texte qu’Intl fr-FR à Dakar, sur 3 000 instants de 1999 à 2061 (et bornes de mois, d’année, de minuit)', async () => {
        const f = await import('../../lib/format');
        const opt = { timeZone: 'Africa/Dakar' } as const;
        const date = new Intl.DateTimeFormat('fr-FR', { ...opt, weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
        const short = new Intl.DateTimeFormat('fr-FR', { ...opt, day: 'numeric', month: 'short', year: 'numeric' });
        const time = new Intl.DateTimeFormat('fr-FR', { ...opt, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
        const instants: Date[] = [new Date('2026-12-31T23:59:59Z'), new Date('2027-01-01T00:00:00Z'), new Date('2028-02-29T12:00:00Z'), new Date('2026-08-15T00:00:00Z')];
        let seed = 11;
        for (let i = 0; i < 3000; i += 1) { seed = (seed * 48271) % 2147483647; instants.push(new Date(915148800000 + (seed % 1_000_000) * 1_966_000)); }
        const faults: string[] = [];
        for (const d of instants) {
            if (f.formatDate(d) !== date.format(d)) faults.push(`formatDate ${d.toISOString()} : ${f.formatDate(d)} ≠ ${date.format(d)}`);
            if (f.formatShortDate(d) !== short.format(d)) faults.push(`formatShortDate ${d.toISOString()} : ${f.formatShortDate(d)} ≠ ${short.format(d)}`);
            if (f.formatTime(d) !== time.format(d)) faults.push(`formatTime ${d.toISOString()} : ${f.formatTime(d)} ≠ ${time.format(d)}`);
            if (f.formatDateTime(d) !== `${date.format(d)} à ${time.format(d)}`) faults.push(`formatDateTime ${d.toISOString()}`);
        }
        assert.deepEqual(faults.slice(0, 10), []);
        assert.equal(f.formatDate('2026-11-14'), 'sam. 14 nov. 2026');
        assert.equal(f.formatDate(null), '—');
    });
});

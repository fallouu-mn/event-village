/**
 * Lot « Préparation de la production » — suivi des erreurs, sans base.
 *  - assainissement : jamais d'e-mail, de numéro, de code, d'UUID ni de jeton
 *    dans le message conservé ; la requête d'une URL ne survit jamais ;
 *  - empreinte : stable pour le même type, différente par source ;
 *  - route navigateur : quota par IP (dixième rapport accepté, onzième refusé
 *    en 429), corps trop gros refusé en 413, toujours 204 sinon ;
 *  - script inline du layout : aucun morceau JavaScript ajouté (chaîne seule),
 *    il pointe vers /api/client-error ; instrumentation.onRequestError ne lève jamais.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { NextRequest } from 'next/server';
import {
    errorFingerprint,
    sanitizeErrorMessage,
    sanitizeErrorName,
    sanitizeErrorPath,
} from '../../lib/observability/app-errors.server';
import { CLIENT_ERROR_BOOT_SCRIPT } from '../../lib/observability/client-error-boot';

const SECRET_MESSAGE = 'Échec paiement pour awa.diop+221700000001@example.sn au +221 77 123 45 67 '
    + 'code 77881234 jeton eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.dozjgNryP4J3jVm prepared '
    + 'sur https://exemple.sn/payer/12345678?token=secret-token-1234567890 '
    + 'compte 3f6b7a90-1234-4abc-9def-0123456789ab en erreur';

describe('assainissement des erreurs', () => {
    test('le message ne garde ni e-mail, ni numéro, ni code, ni jeton, ni UUID, ni requête', () => {
        const clean = sanitizeErrorMessage(SECRET_MESSAGE);
        assert.ok(!clean.includes('@'), clean);
        assert.ok(!clean.includes('77881234'), clean);
        assert.ok(!clean.includes('eyJ'), clean);
        assert.ok(!clean.includes('3f6b7a90-1234'), clean);
        assert.ok(!clean.includes('secret-token'), clean);
        assert.ok(!/77 123 45 67/.test(clean), clean);
        assert.ok(!clean.includes('exemple.sn/payer'), clean);
        assert.ok(clean.length <= 300, clean);
    });

    test('un message ordinaire reste lisible et borné', () => {
        assert.equal(sanitizeErrorMessage('Cannot read properties of undefined (reading "id")'), 'Cannot read properties of undefined (reading "id")');
        assert.equal(sanitizeErrorMessage('ligne de pile très longue '.repeat(40)).length, 300);
        assert.equal(sanitizeErrorMessage(42), '');
        assert.equal(sanitizeErrorName('TypeError: mauvais; nom\n'), 'TypeError mauvais nom');
        assert.equal(sanitizeErrorName(''), 'Erreur');
    });

    test('le chemin perd sa requête et masque les segments de code', () => {
        assert.equal(sanitizeErrorPath('/events/abc?t=secret'), '/events/abc');
        assert.equal(sanitizeErrorPath('/d/AbC123xYz9'), '/d/[masqué]');
        const uuidPath = sanitizeErrorPath('/events/3f6b7a90-1234-4abc-9def-0123456789ab');
        assert.equal(uuidPath, '/events/3f6b7a90…');
        assert.equal(sanitizeErrorPath('pas un chemin'), null);
        assert.equal(sanitizeErrorPath(undefined), null);
    });

    test('empreinte : même type, même empreinte ; autre source, autre empreinte', () => {
        const server = errorFingerprint('SERVER', 'TypeError', 'boom');
        assert.equal(server, errorFingerprint('SERVER', 'TypeError', 'boom'));
        assert.notEqual(server, errorFingerprint('CLIENT', 'TypeError', 'boom'));
        assert.match(server, /^[0-9a-f]{64}$/);
    });
});

describe('route des erreurs de navigateur (quota)', () => {
    test('10 rapports par minute et par IP, le 11e en 429 ; corps trop gros en 413', async () => {
        const { POST } = await import('../../app/api/client-error/route');
        const send = (body: string, ip = '198.51.100.77') => POST(new NextRequest('http://127.0.0.1:3000/api/client-error', {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'content-length': String(body.length), 'x-forwarded-for': ip },
            body,
        }));
        // Corps illisible : aucun accès base, mais le quota compte quand même.
        for (let i = 0; i < 10; i += 1) assert.equal((await send('pas du json')).status, 204, `rapport ${i + 1}`);
        assert.equal((await send('pas du json')).status, 429, 'onzième rapport refusé');
        assert.equal((await send('x'.repeat(9_000), '198.51.100.78')).status, 413, 'corps trop gros refusé');
    });
});

describe('câblage navigateur et serveur', () => {
    test('le script inline pointe vers la route, sans dépendance ni morceau ajouté', () => {
        assert.match(CLIENT_ERROR_BOOT_SCRIPT, /\/api\/client-error/);
        assert.match(CLIENT_ERROR_BOOT_SCRIPT, /__evClientError/);
        assert.match(CLIENT_ERROR_BOOT_SCRIPT, /unhandledrejection/);
        assert.ok(CLIENT_ERROR_BOOT_SCRIPT.length < 1_500, `script de ${CLIENT_ERROR_BOOT_SCRIPT.length} caractères`);
        const layout = fs.readFileSync('app/layout.tsx', 'utf8');
        assert.match(layout, /CLIENT_ERROR_BOOT_SCRIPT/);
        const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8')) as { dependencies?: Record<string, string> };
        assert.ok(!Object.keys(pkg.dependencies ?? {}).some((d) => /sentry/i.test(d)), 'aucun SDK de suivi ajouté');
    });

    test('instrumentation.onRequestError signale sans jamais lever (base injoignable comprise)', async () => {
        const instrumentation = await import('../../instrumentation');
        assert.equal(typeof instrumentation.onRequestError, 'function');
        const originalError = console.error;
        const lines: string[] = [];
        console.error = (...args: unknown[]) => { lines.push(args.map(String).join(' ')); };
        try {
            await instrumentation.onRequestError!(
                new Error('panne provoquée pour le test lprod'),
                { path: '/evenement-test?token=ne-pas-garder', method: 'GET' },
                { routerKind: 'pages', routePath: '/evenement-test', routeType: 'render' },
            );
        } finally {
            console.error = originalError;
        }
        assert.ok(!lines.some((l) => l.includes('token=ne-pas-garder')), 'aucune requête journalisée');
    });
});

describe('CSP bloquante (lot préparation de la production)', () => {
    test('politique bloquante unique, sources minimales, rapport conservé', async () => {
        const factory = (await import('../../next.config.mjs')).default as (phase: string) => { headers: () => Promise<Array<{ source: string; headers: Array<{ key: string; value: string }> }>> };
        const all = (await factory('phase-production-build').headers()).find((h) => h.source === '/(.*)');
        assert.ok(all, 'règle des pages');
        const byKey = new Map(all!.headers.map((h) => [h.key, h.value]));
        const csp = String(byKey.get('Content-Security-Policy'));
        assert.equal(byKey.has('Content-Security-Policy-Report-Only'), false, 'une seule politique, bloquante');
        for (const directive of [
            "default-src 'self'",
            "script-src 'self' 'unsafe-inline'",
            "style-src 'self' 'unsafe-inline'",
            "media-src 'self' blob: data:",
            'frame-src https://www.youtube-nocookie.com https://www.tiktok.com https://www.instagram.com https://www.facebook.com',
            'report-uri /api/csp-report',
        ]) {
            assert.ok(csp.includes(directive), `${directive} dans la CSP`);
        }
        assert.ok(!csp.includes('https://evil.example'), 'aucune origine étrangère');
    });
});

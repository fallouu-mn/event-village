/**
 * Lot « tests intermittents » — mode de répétition de la CI (ligne « ci-repetitions: 20 lot12b.responsive … »), contrôle
 * statique : c'est une PREUVE (N passages neufs, tous verts), jamais une relance qui cacherait un rouge.
 */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const read = (rel: string): string => fs.readFileSync(path.join(process.cwd(), rel), 'utf8').replace(/\r\n/g, '\n');

describe('répétitions d’un test de bout en bout (ci-repetitions)', () => {
    const yml = read('.github/workflows/verify.yml');
    const job = yml.slice(yml.indexOf('\n  repetitions:\n'), yml.indexOf('\n  verdict:\n'));

    test('job à part, en mode rapide et sur demande seulement : le run complet n’en dépend pas', () => {
        assert.match(job, /if: \$\{\{ needs\.mode\.outputs\.rapide == '1' && needs\.mode\.outputs\.repetitions != '' \}\}/);
        assert.doesNotMatch(job, /continue-on-error/);
        assert.match(job, /node scripts\/e2e\/repeter\.mjs "\$EV_NOMBRE" "\$EV_CIBLE"/);
    });

    test('demandées, elles sont requises par le verdict', () => {
        assert.match(read('scripts/ci-verdict.mjs'), /\.\.\.\(avecRepetitions \? \['repetitions'\] : \[\]\)/);
    });

    test('un seul passage rouge rend la commande rouge, et tous les passages tournent', () => {
        const script = read('scripts/e2e/repeter.mjs');
        assert.match(script, /process\.exit\(rouges\.length === 0 \? 0 : 1\)/);
        assert.doesNotMatch(script, /--retries|\bbreak\b/);
        assert.match(read('playwright.config.ts'), /\n {4}retries: 0,\n/, 'aucune relance automatique dans Playwright');
    });

    test('nombre ou cible invalides : refus, rien n’est lancé', () => {
        for (const args of [[], ['0', 'lot12b.responsive'], ['20'], ['20', 'inconnu.responsive'], ['20', '../lot12b.responsive'], ['20', 'captures:']]) {
            const r = spawnSync(process.execPath, ['scripts/e2e/repeter.mjs', ...args], { encoding: 'utf8' });
            assert.notEqual(r.status, 0, `accepté à tort : ${args.join(' ')}`);
            assert.doesNotMatch(r.stdout, /répétition 1\//);
        }
    });
});

/**
 * Lot « Mouvement et retours » — contrôles sans base (CLAUDE.md § 7, design-system/event-village/MASTER.md) :
 *  1. rebond en bout de défilement : 36 px au plus, il résiste de plus en plus, jamais la page entière, jamais sur l'iPhone ;
 *  2. succès sur le bouton touché : seulement par `toast.success`, jamais par une erreur, jamais avant la réponse ;
 *  3. paiement : aucune brique du lot dans components/payment (glisser et confettis restent le seul grand moment) ;
 *  4. feuille de style : transform, opacity (et le flou des icônes) seulement, 1 100 ms au plus, rien en boucle ;
 *  5. « réduire les animations » : respecté par chaque module et par l'interrupteur de la vitrine ;
 *  6. copies de départ : inertes, cachées aux lecteurs d'écran, sans identifiant ni rôle.
 */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { REBOUND_BACK_MS, REBOUND_MAX_PX, reboundKick, reboundOffset } from '../../lib/ui/rebond';
import { ACTION_ATTR, DONE_ATTR, DONE_MS } from '../../lib/ui/retour';
import { LEAVE_MS } from '../../lib/ui/depart';
import { ROW_LEAVE_MS, ROW_MOVE_MS } from '../../lib/ui/liste';
import { LIGHT_VIBRATION_MS } from '../../lib/ui/haptics';

const ROOT = path.resolve(__dirname, '../..');
const read = (p: string): string => fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
const css = read('app/globals.css');

function files(dir: string): string[] {
    return fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((e) =>
        e.isDirectory() ? files(`${dir}/${e.name}`) : /\.tsx?$/.test(e.name) ? [`${dir}/${e.name}`] : []);
}

/** Corps d'un @keyframes, accolades comptées. */
function keyframes(name: string): string {
    const at = css.indexOf(`@keyframes ${name} {`);
    assert.notEqual(at, -1, `@keyframes ${name} introuvable`);
    let depth = 0;
    for (let i = css.indexOf('{', at); i < css.length; i++) {
        if (css[i] === '{') depth++;
        if (css[i] === '}' && --depth === 0) return css.slice(at, i + 1);
    }
    throw new Error(name);
}

describe('rebond en bout de défilement', () => {
    test('il suit le doigt, résiste de plus en plus et ne dépasse jamais 36 px', () => {
        assert.equal(reboundOffset(0), 0);
        let previous = 0;
        let step = Infinity;
        for (let pull = 20; pull <= 400; pull += 20) {
            const now = reboundOffset(pull);
            assert.ok(now > previous, `${pull} px : avance encore`);
            assert.ok(now - previous <= step + 0.11, `${pull} px : résiste davantage`);
            step = now - previous;
            previous = now;
        }
        assert.ok(reboundOffset(10_000) <= REBOUND_MAX_PX);
        assert.equal(reboundOffset(-80), -reboundOffset(80), 'même résistance des deux côtés');
    });

    test('une rangée lancée fait un petit pas, rien si elle arrive doucement', () => {
        assert.equal(reboundKick(0.2), 0);
        assert.ok(reboundKick(1) > 0 && reboundKick(1) <= 18);
        assert.equal(reboundKick(50), 18);
        assert.equal(reboundKick(-50), -18);
    });

    test('jamais la page entière, ni une carte, ni la barre à glisser ; Android tactile seulement', () => {
        const src = read('lib/ui/rebond.ts');
        assert.match(src, /el !== document\.body && el !== document\.documentElement/);
        assert.match(src, /\.leaflet-container, \[data-ev-sans-rebond\], \[role="slider"\], \.ev-swipe-knob/);
        assert.match(src, /\/Android\/i\.test\(navigator\.userAgent\) && matchMedia\('\(pointer: coarse\)'\)\.matches && !reducedMotion\(\)/);
        assert.equal((src.match(/\{ passive: true \}/g) ?? []).length, 5, 'chaque écouteur est passif');
        assert.doesNotMatch(src, /preventDefault/);
    });
});

describe('succès sur le bouton touché', () => {
    test('réussite et action annulable seulement ; erreur, alerte et information jamais', () => {
        const toast = read('components/ui/Toast.tsx');
        assert.equal((toast.match(/actionSucceeded\(\);/g) ?? []).length, 2);
        assert.match(toast, /success: \(msg, options\) => \{ addToast\('success', msg, options\); actionSucceeded\(\); \}/);
        for (const kind of ['error', 'warning', 'info']) {
            const line = toast.split('\n').find((l) => l.trim().startsWith(`${kind}: (`));
            assert.ok(line, `méthode ${kind}`);
            assert.doesNotMatch(line as string, /actionSucceeded/);
        }
    });

    test('les boutons partagés portent la marque, la coche vit moins que son animation', () => {
        assert.match(read('components/ui/Button.tsx'), new RegExp(`${ACTION_ATTR}=""`));
        assert.match(read('components/ui/IconButton.tsx'), new RegExp(`${ACTION_ATTR}=""`));
        assert.match(css, new RegExp(`\\[${DONE_ATTR}\\] > \\* \\{\\n  opacity: 0;\\n  animation: evFaitContenu 1100ms`));
        assert.ok(DONE_MS < 1_100);
    });
});

describe('coche : jamais sur un bouton devenu une autre action', () => {
    test('nom retenu au toucher, comparé avant de dessiner (transfert : « Confirmer et envoyer » devient « Terminer »)', () => {
        const src = read('lib/ui/retour.ts');
        assert.match(src, /touched = el\.hasAttribute\(ACTION_ATTR\) \? \{ el, at: Date\.now\(\), name: nameOf\(el\) \} : null;/);
        assert.match(src, /if \(visible\(last\.el\) && nameOf\(last\.el\) !== last\.name\) return;\n\s+const target/);
    });
    test('un seul fondu pour le message en tête d’une étape qui arrive', () => {
        assert.match(css, /\.ev-arrive > \.ev-arrive:first-child \{\n  animation: none;\n\}/);
    });
});

describe('paiement : un seul grand moment', () => {
    test('aucune brique du lot dans components/payment', () => {
        for (const f of files('components/payment')) {
            assert.doesNotMatch(read(f), /IconSwap|DrawnCheck|ListMotion|data-ev-fait|markDone|actionSucceeded|lib\/ui\/(retour|rebond|depart|liste)'/, f);
        }
    });
    test('les boutons d’achat d’un événement sont hors de la règle', () => {
        const src = read('components/event-page/EventTicketing.tsx');
        const buys = src.split('\n').filter((l) => l.includes('isLoading={isClaimingFree}'));
        // Lot « Pouce », côté client (modification signalée) : 3 → 2, le bouton du panneau n'existe plus sur téléphone (décision 6)
        assert.equal(buys.length, 2);
        for (const l of buys) assert.match(l, /data-ev-action=\{undefined\}/);
    });
    test('page de suivi du paiement : lectures et étapes inchangées, seules les icônes se fondent', () => {
        const src = read('app/paiement/[id]/page.tsx');
        assert.match(src, /IconSwap/);
        assert.doesNotMatch(src, /actionSucceeded|markDone/);
        // Annulation refusée parce que le paiement vient de réussir : les confettis sont le seul grand moment, pas de coche
        assert.match(src, /onClick=\{\(\) => setConfirmCancel\(true\)\}\n\s+data-ev-action=\{undefined\}/);
        assert.equal((src.match(/setConfirmCancel\(true\)/g) ?? []).length, (src.match(/data-ev-action=\{undefined\}/g) ?? []).length);
    });
});

describe('feuille de style', () => {
    const NAMES = ['evSheetIn', 'evCocheCourt', 'evCocheLong', 'evFaitContenu', 'evFaitCourt', 'evFaitLong', 'evIconeEntre', 'evArrive', 'evPanneauA', 'evPanneauB'];
    test('transform et opacity seulement (flou : changement d’icône)', () => {
        for (const name of NAMES) {
            const props = [...keyframes(name).matchAll(/([a-z-]+):/g)].map((m) => m[1]);
            for (const p of props) {
                const allowed = name === 'evIconeEntre' ? ['opacity', 'transform', 'filter'] : ['opacity', 'transform', 'animation-timing-function'];
                assert.ok(allowed.includes(p), `${name} : ${p}`);
            }
        }
    });
    test('150 à 300 ms, rien en boucle', () => {
        for (const ms of [LEAVE_MS, ROW_LEAVE_MS, ROW_MOVE_MS, REBOUND_BACK_MS]) assert.ok(ms >= 150 && ms <= 300, `${ms} ms`);
        assert.equal(LIGHT_VIBRATION_MS, 12);
        for (const name of NAMES) {
            for (const use of css.matchAll(new RegExp(`animation(?:-name)?: ${name}\\b[^;]*;`, 'g'))) assert.doesNotMatch(use[0], /infinite/, use[0]);
        }
        const entering = /\.ev-arrive \{\n  animation: evArrive (\d+)ms/.exec(css);
        assert.equal(entering?.[1], '200');
    });
    test('entrées de 8 à 16 px, toujours avec un fondu', () => {
        for (const [name, px] of [['evSheetIn', 16], ['evArrive', 8]] as const) {
            const from = /from \{([^}]*)\}/.exec(keyframes(name))?.[1] ?? '';
            assert.match(from, /opacity: 0;/, name);
            assert.match(from, new RegExp(`translateY\\(-?${px}px\\)`), name);
        }
    });
});

describe('réduire les animations', () => {
    test('chaque module le demande à la même fonction', () => {
        for (const f of ['lib/ui/rebond.ts', 'lib/ui/depart.ts', 'lib/ui/liste.ts']) assert.match(read(f), /import \{ reducedMotion \} from '\.\/mouvement';[\s\S]*reducedMotion\(\)/, f);
        assert.match(read('lib/ui/mouvement.ts'), /prefers-reduced-motion: reduce/);
    });
    test('l’interrupteur n’existe que dans la vitrine', () => {
        const users = [...files('app'), ...files('components')].filter((f) => read(f).includes('REDUCED_ATTR') || read(f).includes('data-ev-reduit'));
        assert.deepEqual(users, ['app/vitrine-design/Mouvement.tsx']);
        assert.match(css, /\[data-ev-reduit\] \*,[\s\S]{0,200}animation-duration: 0\.01ms !important;/);
    });
});

describe('copies de départ (fenêtre fermée, ligne retirée)', () => {
    test('inertes, cachées, sans identifiant ni rôle, hors du toucher', () => {
        for (const f of ['lib/ui/depart.ts', 'lib/ui/liste.ts']) {
            const src = read(f);
            assert.match(src, /ghost\.inert = true;/, f);
            assert.match(src, /setAttribute\('aria-hidden', 'true'\)/, f);
            assert.match(src, /'id', 'role',/, f);
            assert.match(src, /pointer-events:none|pointerEvents = 'none'/, f);
            assert.match(src, /setTimeout\(\(\) => ghost\.remove\(\)/, f);
        }
    });
});

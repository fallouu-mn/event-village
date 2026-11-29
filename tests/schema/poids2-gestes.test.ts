/**
 * Lot « poids 2 », décision du 29/11 (option A) — trois états de la session ; gestes qui attendent la réponse.
 *
 *  a. AuthProvider expose sessionState (« unknown », « connected », « visitor ») et waitForSession, hors de l'écouteur de
 *     la session (inchangé : les cinq audits qui le lisent mot pour mot restent verts) ;
 *  b. une seule aide commune (hooks/useSessionGate.ts : 3 s au plus, état « en cours » sans changement de taille) ;
 *  c. chaque geste qui décide au toucher sur la session passe par elle (cloche, menu du compte, favoris, acheter, tables,
 *     salles, réservation d'une table, commande, ville) — repérés en cherchant les décisions prises au toucher ;
 *  d. la coquille n'affiche ni le compte ni « Se connecter » tant que la session n'est pas connue (place réservée) ;
 *  e. la session lue dans le cookie est annoncée après la lecture du document (DOMContentLoaded), plus après « load ».
 * Le comportement réel est prouvé par l'e2e terrain n° 15 et 16 (cloche, favori ; connecté et visiteur).
 */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { authProviderParts } from '../audit/cvf2b-56-helpers';

const ROOT = process.cwd();
const read = (rel: string): string => fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/\r\n/g, '\n');
const code = (src: string): string => src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:\\'"`])\/\/.*$/gm, '$1');

/** Geste → fichier, garde attendue, appel du geste par la garde. */
const GESTES: Array<{ geste: string; file: string; gate: RegExp; wired: RegExp; direct?: RegExp }> = [
    { geste: 'cloche', file: 'components/notifications/NotificationBell.tsx', gate: /const bellGate = useSessionGate\(/, wired: /onClick=\{\(\) => bellGate\.run\(\)\}\s*\{\.\.\.bellGate\.waitProps\}/ },
    { geste: 'menu du compte', file: 'components/layout/AccountMenu.tsx', gate: /const openGate = useSessionGate\(\(\) => setOpen\(\(v\) => !v\)\);/, wired: /onClick=\{\(\) => openGate\.run\(\)\}\s*\{\.\.\.openGate\.waitProps\}/ },
    { geste: 'favoris', file: 'components/events/CardFavorites.tsx', gate: /const favGate = useSessionGate\(\(button: HTMLElement\) => toggleRef\.current\?\.\(button\), \(on, button\) => markSessionWait\(button, on\)\);/, wired: /favGateRef\.current\(button\);/, direct: /\n\s+toggle\(button\);/ },
    { geste: 'acheter des billets', file: 'components/event-page/EventTicketing.tsx', gate: /const buyGate = useSessionGate\(handleBuyClick\);/, wired: /onClick=\{\(\) => buyGate\.run\(\)\}\s*\{\.\.\.buyGate\.waitProps\}/, direct: /handleBuyClick\(\)\}/ },
    { geste: 'réserver une table (fiche)', file: 'components/event-tables/client/TablesOffer.tsx', gate: /const reserveGate = useSessionGate\(reserve\);/, wired: /onClick=\{\(\) => reserveGate\.run\(\)\} \{\.\.\.reserveGate\.waitProps\}/, direct: /onClick=\{reserve\}/ },
    { geste: 'réserver une salle', file: 'components/halls/client/HallBookingPanel.tsx', gate: /const reserveGate = useSessionGate\(reserve\);/, wired: /onClick=\{\(\) => reserveGate\.run\(\)\} \{\.\.\.reserveGate\.waitProps\}/, direct: /onClick=\{reserve\}/ },
    { geste: 'réserver une table (restaurant)', file: 'components/tables/client/BookingPanel.tsx', gate: /const reserveGate = useSessionGate\(reserve\);/, wired: /onClick=\{\(\) => reserveGate\.run\(\)\} \{\.\.\.reserveGate\.waitProps\}/, direct: /onClick=\{reserve\}/ },
    { geste: 'commander', file: 'components/orders/client/menu/MenuView.tsx', gate: /const submitGate = useSessionGate\(submit\);/, wired: /onSubmit=\{\(\) => submitGate\.run\(\)\}/, direct: /void submit\(\)/ },
    { geste: 'choisir sa ville', file: 'components/events/HomeDiscovery.tsx', gate: /const cityGate = useSessionGate\(choose\);/, wired: /onChange=\{\(e\) => cityGate\.run\(e\.target\.value\)\}\s*\{\.\.\.cityGate\.waitProps\}/, direct: /void choose\(/ },
];

describe('a. AuthProvider : trois états, attente de la session, écouteur inchangé', () => {
    test('sessionState, waitForSession, repère data-ev-session après le montage', () => {
        const src = code(read('components/providers/AuthProvider.tsx'));
        assert.match(src, /export type SessionState = 'unknown' \| 'connected' \| 'visitor';/);
        assert.match(src, /const sessionState: SessionState = isLoading \? 'unknown' : user \? 'connected' : 'visitor';/);
        assert.match(src, /const waitForSession = useCallback\(\(timeoutMs: number\): Promise<boolean>/);
        assert.match(src, /document\.documentElement\.setAttribute\('data-ev-session', sessionState\);/);
        assert.match(src, /sessionState: 'visitor',\s*waitForSession: async \(\) => true,/, 'hors du fournisseur : visiteur, rien à attendre');
        const { listener } = authProviderParts();
        assert.doesNotMatch(listener, /sessionState|waitForSession|sessionWaiters/, 'l’écouteur de la session n’est pas touché');
    });
});

describe('b. une seule aide commune', () => {
    test('hooks/useSessionGate.ts : 3 s au plus, état « en cours » par attributs', () => {
        const src = code(read('hooks/useSessionGate.ts'));
        assert.match(src, /export const SESSION_WAIT_MS = 3_000;/);
        assert.match(src, /waitForSession\(SESSION_WAIT_MS\)/);
        assert.match(src, /'aria-busy': true, 'data-ev-session-wait': ''/);
        const css = read('app/globals.css');
        const rule = /\[data-ev-session-wait\] \{([^}]*)\}/.exec(css)?.[1] ?? '';
        const props = rule.split(';').map((d) => d.split(':')[0].trim()).filter(Boolean).sort();
        assert.deepEqual(props, ['cursor', 'opacity', 'transition'], `aucune propriété de taille ou de place : ${props.join(', ')}`);
        assert.match(rule, /transition: opacity 150ms/);
    });
});

describe('c. chaque geste qui décide au toucher sur la session attend la réponse', () => {
    for (const g of GESTES) {
        test(g.geste, () => {
            const src = code(read(g.file));
            assert.match(src, /import \{ (?:markSessionWait, )?useSessionGate \} from '@\/hooks\/useSessionGate';/, `${g.file} : aide commune importée`);
            assert.match(src, g.gate, `${g.file} : garde du geste`);
            assert.match(src, g.wired, `${g.file} : geste appelé par la garde`);
            if (g.direct) assert.doesNotMatch(src, g.direct, `${g.file} : geste encore appelé sans la garde`);
        });
    }

    test('aucun autre fichier n’emploie une autre attente de la session', () => {
        const files: string[] = [];
        const walk = (d: string) => {
            for (const e of fs.readdirSync(path.join(ROOT, d), { withFileTypes: true })) {
                const r = `${d}/${e.name}`;
                if (e.isDirectory()) walk(r);
                else if (/\.tsx?$/.test(e.name)) files.push(r);
            }
        };
        for (const d of ['app', 'components', 'hooks', 'lib']) walk(d);
        const users = files.filter((f) => /\bwaitForSession\(/.test(code(read(f)))).sort();
        assert.deepEqual(users, ['hooks/useSessionGate.ts'], 'l’attente de la session ne passe que par l’aide commune');
    });
});

describe('d. coquille : ni compte ni « Se connecter » tant que la session n’est pas connue', () => {
    test('place réservée neutre, état connu en fondu', () => {
        const src = code(read('components/layout/AppLayout.tsx'));
        assert.match(src, /const sessionKnown = mounted && sessionState !== 'unknown';/);
        const logins = [...src.matchAll(/href="\/login"/g)].length;
        const guarded = [...src.matchAll(/\) : sessionKnown \? \(\s*<(?:div|Link)[^>]*?(?:ev-session-in)/g)].length;
        assert.equal(logins, 3, 'trois liens « Se connecter » dans la coquille');
        assert.equal(guarded, 3, 'chacun rendu seulement quand la session est connue');
        assert.match(read('app/globals.css'), /\.ev-session-in \{\s*animation: evSessionIn 180ms/);
    });
});

describe('e. annonce après la lecture du document', () => {
    test('afterHydration attend DOMContentLoaded, plus « load »', () => {
        const src = code(read('lib/auth/auth-state.ts'));
        assert.match(src, /document\.readyState === 'loading';\s*if \(loading\) document\.addEventListener\('DOMContentLoaded', idle, \{ once: true \}\);/);
        assert.doesNotMatch(src, /addEventListener\('load'/);
    });
});

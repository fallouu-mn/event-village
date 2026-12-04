/**
 * Petit lot « joie/confettis » — contrôles sans base (rapport : docs/confettis-rapport.md).
 *  1. Quand : une seule fois par paiement, au succès confirmé suivi sur /paiement/<id> ; jamais au rechargement d'un
 *     paiement déjà confirmé ; jamais pour un paiement en attente, échoué, annulé, expiré ou remboursé.
 *  2. « Réduire les animations » : aucun confetti (ni canvas ni boucle d'images), le message seul.
 *  3. Ne fait jamais attendre : calque sans pointeur, toucher n'importe où = arrêt, rien d'empêché ; fin propre (boucle
 *     arrêtée, écouteurs retirés, canvas ramené à 0 × 0).
 *  4. Gerbe : au plus 120 confettis, couleurs d'Event Village, 1,5 s, monte puis retombe sans sortir des bords.
 *  5. Légèreté : composant chargé à part (next/dynamic), aucune bibliothèque ajoutée, aucune animation sans fin.
 *  6. Messages courts, sans mot technique ; le message est annoncé, le dessin masqué aux lecteurs d'écran.
 * Dans un vrai navigateur (CI, captures) : paiement-succes-joie (fête, gerbe capturée, canvas libéré) et paiement-succes
 * (même paiement sans relais, comme un rechargement : aucune fête) dans e2e/support/screens.ts.
 */
import { afterEach, beforeEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
    JOY_COLORS,
    JOY_DURATION_MS,
    JOY_MAX_PIECES,
    JOY_SEEN_PREFIX,
    createJoyPieces,
    joyKindOf,
    joyMessage,
    joyMessageTop,
    joyOpacity,
    joyPieceCount,
    joySeen,
    markJoySeen,
    prefersReducedMotion,
    shouldCelebrate,
    stepJoyPiece,
    withoutCelebrationParam,
    type JoyKind,
} from '../../lib/ui/joie';

const ROOT = process.cwd();
const read = (rel: string): string => fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/\r\n/g, '\n');
const code = (rel: string): string => read(rel).replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"`])\/\/.*$/gm, '$1');
const walk = (dir: string): string[] => fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((e) => {
    const rel = `${dir}/${e.name}`;
    if (e.isDirectory()) return walk(rel);
    return /\.tsx?$/.test(e.name) ? [rel] : [];
});

const PAGE = 'app/paiement/[id]/page.tsx';
const BURST = 'components/ui/JoyBurst.tsx';
const FINAL_NOT_SUCCESS = ['FAILED', 'CANCELLED', 'EXPIRED', 'REFUND_PENDING', 'REFUNDED', 'PARTIAL', 'PENDING', 'INCONNU'];

/** Mémoire d'onglet (sessionStorage) et réglage « réduire les animations » simulés pour les règles. */
function fakeWindow(reduced = false): { store: Map<string, string> } {
    const store = new Map<string, string>();
    (globalThis as unknown as { window: unknown }).window = {
        sessionStorage: {
            getItem: (k: string) => store.get(k) ?? null,
            setItem: (k: string, v: string) => { store.set(k, v); },
            removeItem: (k: string) => { store.delete(k); },
        },
        matchMedia: (q: string) => ({ matches: reduced && q === '(prefers-reduced-motion: reduce)' }),
    };
    return { store };
}

/**
 * Même enchaînement que la page de suivi : relais lu à l'ouverture, « attente vue » à chaque lecture PENDING, décision
 * à chaque statut final, marque posée avant la fête, relais effacé dès que le paiement n'est plus en attente.
 */
function openTrackingPage(paymentId: string, store: Map<string, string>, statuses: string[]): number {
    const relayKey = `event-village:paiement:${paymentId}`;
    const startedHere = store.has(relayKey);
    let sawPending = false;
    let bursts = 0;
    for (const status of statuses) {
        if (status !== 'PENDING') store.delete(relayKey);
        if (status === 'PENDING') {
            sawPending = true;
            continue;
        }
        if (shouldCelebrate({ status, sawPending, startedHere, alreadyCelebrated: joySeen(paymentId) })) {
            markJoySeen(paymentId);
            bursts += 1;
        }
    }
    return bursts;
}

let saved: unknown;
beforeEach(() => { saved = (globalThis as { window?: unknown }).window; });
afterEach(() => { (globalThis as { window?: unknown }).window = saved; });

describe('1. une seule fois, au succès confirmé', () => {
    test('effet une seule fois par paiement : attente puis succès lu plusieurs fois = une fête', () => {
        const { store } = fakeWindow();
        store.set('event-village:paiement:p1', '{"operator":"WAVE"}');
        assert.equal(openTrackingPage('p1', store, ['PENDING', 'PENDING', 'SUCCESS', 'SUCCESS', 'SUCCESS']), 1);
        assert.equal(store.get(`${JOY_SEEN_PREFIX}p1`), '1');
        // la page rouverte dans le même onglet (retour arrière) : déjà fêté
        assert.equal(openTrackingPage('p1', store, ['SUCCESS']), 0);
        // un autre paiement a sa propre fête
        assert.equal(openTrackingPage('p2', store, ['PENDING', 'SUCCESS']), 1);
    });

    test('absent au rechargement : un paiement déjà confirmé, sans attente vue ni relais, ne fête rien', () => {
        const { store } = fakeWindow();
        store.set('event-village:paiement:p3', '{"operator":"ORANGE_MONEY"}');
        assert.equal(openTrackingPage('p3', store, ['PENDING', 'SUCCESS']), 1);
        assert.equal(store.has('event-village:paiement:p3'), false, 'relais effacé au succès');
        // rechargement (nouvelle page) : ni attente, ni relais ; même marque effacée (autre onglet), toujours rien
        store.delete(`${JOY_SEEN_PREFIX}p3`);
        assert.equal(openTrackingPage('p3', store, ['SUCCESS']), 0);
        // paiement rouvert plus tard depuis « Mes paiements » : rien
        assert.equal(openTrackingPage('p-ancien', fakeWindow().store, ['SUCCESS']), 0);
    });

    test('onglet rechargé par le téléphone pendant l’attente (relais encore là) : la fête joue au succès, une fois', () => {
        const { store } = fakeWindow();
        store.set('event-village:paiement:p4', '{"operator":"WAVE"}');
        assert.equal(openTrackingPage('p4', store, ['PENDING']), 0);
        assert.equal(openTrackingPage('p4', store, ['SUCCESS']), 1, 'confirmé pendant que l’onglet était fermé');
        assert.equal(openTrackingPage('p4', store, ['SUCCESS']), 0, 'rechargé encore : rien');
    });

    test('absent pour un échec, une annulation, une échéance, un remboursement, un paiement en attente', () => {
        for (const status of FINAL_NOT_SUCCESS) {
            assert.equal(shouldCelebrate({ status, sawPending: true, startedHere: true, alreadyCelebrated: false }), false, status);
            const { store } = fakeWindow();
            store.set('event-village:paiement:pe', '{}');
            assert.equal(openTrackingPage('pe', store, ['PENDING', status]), 0, `${status} après l’attente`);
        }
        assert.equal(shouldCelebrate({ status: null, sawPending: true, startedHere: true, alreadyCelebrated: false }), false);
    });

    test('page de suivi : câblage identique à l’enchaînement testé', () => {
        const src = code(PAGE);
        assert.match(src, /const JoyBurst = dynamic\(\(\) => import\('@\/components\/ui\/JoyBurst'\)\.then\(\(m\) => m\.JoyBurst\), \{ ssr: false \}\);/);
        assert.match(src, /const found = readPaymentHandoff\(id\);\s*startedHereRef\.current = found !== null;/);
        assert.match(src, /if \(payment\.status === 'PENDING'\) \{\s*sawPendingRef\.current = true;\s*return;\s*\}/);
        assert.match(src, /shouldCelebrate\(\{\s*status: payment\.status,\s*sawPending: sawPendingRef\.current,\s*startedHere: startedHereRef\.current,\s*alreadyCelebrated: joySeen\(id\),\s*\}\)/);
        assert.match(src, /if \(!decision\) return;\s*markJoySeen\(id\);\s*setJoy\(joyMessage\(joyKindOf\(payment\.targetType, payment\.tableBookingId !== null\)\)\);/);
        assert.match(src, /if \(id && payment && payment\.status !== 'PENDING'\) clearPaymentHandoff\(id\);/, 'relais effacé : un rechargement ne le revoit pas');
        assert.match(src, /\{joy && <JoyBurst message=\{joy\} onDone=\{endJoy\} anchorId="payment-status-title" \/>\}/);
        assert.match(src, /<h1 id="payment-status-title"/, 'repère : le titre « Paiement confirmé »');
        // Mes billets ne rejoue pas la fête après la page de suivi, ni pour un paiement rouvert plus tard
        assert.match(src, /const successUrl = withoutCelebrationParam\(payment\?\.successUrl \?\? '\/tickets'\);/);
    });

    test('Mes billets (?fete=1) : paramètre retiré dès la lecture, un rechargement pendant la fête ne la rejoue pas', () => {
        const src = code('app/tickets/TicketsView.tsx');
        assert.match(src, /get\('fete'\) === '1'\) \{\s*setCelebrate\(true\);\s*dropCelebrationParam\(\);\s*\}/);
    });

    test('marque effacée à la déconnexion avec les liens de paiement (même préfixe, purge d’AuthProvider)', async () => {
        const { HANDOFF_PREFIX, clearPaymentHandoffs } = await import('../../lib/payments/payment-handoff-purge');
        assert.equal(JOY_SEEN_PREFIX, `${HANDOFF_PREFIX}joie:`);
        const { store } = fakeWindow();
        const w = (globalThis as unknown as { window: { sessionStorage: Record<string, unknown> } }).window;
        Object.defineProperty(w.sessionStorage, 'length', { get: () => store.size });
        w.sessionStorage.key = (i: number) => [...store.keys()][i] ?? null;
        markJoySeen('p9');
        store.set('autre', 'x');
        assert.equal(joySeen('p9'), true);
        clearPaymentHandoffs();
        assert.equal(joySeen('p9'), false);
        assert.deepEqual([...store.keys()], ['autre']);
    });

    test('destination sans ?fete=1, le reste intact', () => {
        assert.equal(withoutCelebrationParam('/tickets?tab=a-venir&fete=1'), '/tickets?tab=a-venir');
        assert.equal(withoutCelebrationParam('/tickets?fete=1'), '/tickets');
        assert.equal(withoutCelebrationParam('/tickets?tab=tables#table-42'), '/tickets?tab=tables#table-42');
        assert.equal(withoutCelebrationParam('/orders/abc'), '/orders/abc');
        assert.equal(withoutCelebrationParam('/partner/subscription'), '/partner/subscription');
        assert.equal(withoutCelebrationParam('/tickets?fete=1&tab=a-venir#x'), '/tickets?tab=a-venir#x');
    });
});

describe('2. réduire les animations', () => {
    test('absent si « réduire les animations » : réglage lu, ni canvas ni boucle d’images', () => {
        fakeWindow(true);
        assert.equal(prefersReducedMotion(), true);
        fakeWindow(false);
        assert.equal(prefersReducedMotion(), false);
        const src = code(BURST);
        assert.match(src, /const \[reduced\] = useState\(prefersReducedMotion\);/);
        assert.match(src, /\{!reduced && \(\s*<canvas/);
        assert.match(src, /const ctx = !reduced && canvas \? canvas\.getContext\('2d'\) : null;/, 'aucune boucle sans canvas');
        assert.match(src, /motion-reduce:transform-none/, 'message : fondu seul, sans déplacement');
    });
});

describe('3. jamais d’attente, fin propre', () => {
    test('calque sans pointeur ; un toucher n’importe où arrête tout sans rien empêcher', () => {
        const src = code(BURST);
        assert.match(src, /className="pointer-events-none fixed inset-0 z-\[60\] h-full w-full"/);
        assert.match(src, /className=\{`pointer-events-none fixed inset-x-0 z-\[61\]/, 'pastille : calque sans pointeur');
        assert.match(src, /window\.addEventListener\('pointerdown', stopNow, \{ capture: true, passive: true \}\);/);
        assert.doesNotMatch(src, /preventDefault|stopPropagation/);
    });

    test('fin : boucle arrêtée, canvas ramené à 0 × 0, pièces oubliées, écouteurs retirés, minuteries annulées', () => {
        const src = code(BURST);
        assert.match(src, /window\.cancelAnimationFrame\(frame\)/);
        assert.match(src, /canvas\.width = 0;\s*canvas\.height = 0;/);
        assert.match(src, /pieces = \[\];/);
        assert.equal((src.match(/window\.removeEventListener\('pointerdown', stopNow, true\);/g) ?? []).length, 2);
        assert.equal((src.match(/document\.removeEventListener\('visibilitychange', onHidden\);/g) ?? []).length, 2);
        assert.equal((src.match(/timers\.forEach\(\(t\) => window\.clearTimeout\(t\)\);/g) ?? []).length, 2);
    });
});

describe('4. la gerbe', () => {
    test('au plus 120 confettis, moins sur un petit écran', () => {
        assert.equal(joyPieceCount(3840, 2160), JOY_MAX_PIECES);
        assert.ok(joyPieceCount(360, 640) < JOY_MAX_PIECES);
        assert.ok(joyPieceCount(360, 640) >= 48);
        assert.ok(createJoyPieces(1440, 900).length <= 120);
    });

    test('couleurs d’Event Village : orange de la marque, noir, blanc, une touche de jaune', () => {
        assert.deepEqual(JOY_COLORS.orange, [240, 90, 26], 'même orange que --brand (#F05A1A)');
        const css = read('app/globals.css');
        assert.match(css, /--brand: 240 90 26;/);
        let seed = 7;
        const random = (): number => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
        const pieces = createJoyPieces(390, 844, random);
        const counts = new Map<string, number>();
        for (const p of pieces) counts.set(p.color, (counts.get(p.color) ?? 0) + 1);
        const orange = (counts.get('orange') ?? 0) + (counts.get('orangeClair') ?? 0);
        assert.ok(orange > pieces.length * 0.4, `orange dominant (${orange}/${pieces.length})`);
        assert.ok((counts.get('jaune') ?? 0) < pieces.length * 0.2, 'le jaune reste une touche');
    });

    test('1,5 s : monte de 40 à 75 % de l’écran, ne sort pas des bords, tourne, puis s’efface', () => {
        const width = 390;
        const height = 844;
        let seed = 11;
        const random = (): number => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
        const pieces = createJoyPieces(width, height, random);
        const tilt0 = pieces.map((p) => p.tilt);
        let top = height;
        let inside = 0;
        for (let t = 0; t < JOY_DURATION_MS; t += 1000 / 60) {
            for (const p of pieces) stepJoyPiece(p, 1 / 60);
            top = Math.min(top, ...pieces.map((p) => p.y));
        }
        for (const p of pieces) if (p.x >= 0 && p.x <= width) inside += 1;
        const rise = (height - top) / height;
        assert.ok(rise >= 0.4 && rise <= 0.75, `hauteur atteinte : ${(rise * 100).toFixed(0)} %`);
        assert.ok(inside >= pieces.length * 0.95, `${inside}/${pieces.length} dans l’écran`);
        assert.ok(pieces.every((p, i) => p.tilt !== tilt0[i]), 'chaque confetti tourne sur lui-même');
        assert.equal(joyOpacity(0), 1);
        assert.equal(joyOpacity(1000), 1);
        assert.ok(joyOpacity(1300) > 0 && joyOpacity(1300) < 1);
        assert.equal(joyOpacity(JOY_DURATION_MS), 0);
    });
});

describe('5. légèreté', () => {
    test('chargé à part : jamais importé directement par une page, seulement par next/dynamic', () => {
        const direct: string[] = [];
        for (const f of [...walk('app'), ...walk('components')]) {
            const src = code(f);
            if (/from '@\/components\/ui\/JoyBurst'/.test(src) && f !== 'components/tickets/PurchaseCelebration.tsx') direct.push(f);
        }
        assert.deepEqual(direct, []);
        assert.match(code('app/tickets/TicketsView.tsx'), /const PurchaseCelebration = dynamic\(\(\) => import\('@\/components\/tickets\/PurchaseCelebration'\)/);
    });

    test('aucune bibliothèque de confettis, aucune animation sans fin', () => {
        const pkg = read('package.json');
        assert.doesNotMatch(pkg, /confetti|lottie|framer-motion|gsap/i);
        for (const f of [BURST, 'lib/ui/joie.ts']) assert.doesNotMatch(code(f), /\binfinite\b|setInterval/, f);
    });
});

describe('7. place de la pastille', () => {
    test('sous le titre (12 px), jamais hors de l’écran ; sans repère utilisable, en haut', () => {
        assert.equal(joyMessageTop(300, 844), 312);
        assert.equal(joyMessageTop(300.4, 844), 312);
        assert.equal(joyMessageTop(null, 844), null);
        assert.equal(joyMessageTop(-20, 844), null, 'titre sorti par le haut');
        assert.equal(joyMessageTop(760, 844), null, 'trop bas : la pastille ne tiendrait pas');
        const src = code(BURST);
        assert.match(src, /setTop\(joyMessageTop\(anchor \? anchor\.getBoundingClientRect\(\)\.bottom : null, window\.innerHeight\)\)/);
        assert.match(src, /style=\{top === null \? undefined : \{ top \}\}/);
    });
});

describe('6. messages et lecteurs d’écran', () => {
    test('message court et chaleureux pour chaque parcours, sans mot technique', () => {
        const kinds: Array<[string | null, boolean, JoyKind, string]> = [
            ['TICKET', false, 'billets', 'C’est réservé !'],
            ['HALL_RESERVATION', false, 'salle', 'Votre salle est réservée !'],
            ['ORDER', false, 'commande', 'Commande confirmée !'],
            ['TABLE_RESERVATION', false, 'table', 'Votre table est réservée !'],
            ['TICKET', true, 'table', 'Votre table est réservée !'],
            ['SUBSCRIPTION', false, 'abonnement', 'Abonnement activé !'],
            // Lot 13b : mise en avant payée
            ['PROMOTION', false, 'mise-en-avant', 'Votre sortie est à la une !'],
        ];
        for (const [target, table, kind, text] of kinds) {
            assert.equal(joyKindOf(target, table), kind, `${target} (table : ${table})`);
            assert.equal(joyMessage(kind), text);
            assert.ok(text.length <= 30);
            assert.doesNotMatch(text, /paiement|transaction|statut|SUCCESS|[A-Z]{3,}/);
        }
    });

    test('dessin masqué aux lecteurs d’écran, message annoncé (zone status posée vide, texte écrit ensuite)', () => {
        const src = code(BURST);
        assert.match(src, /<canvas\s+ref=\{canvasRef\}\s+aria-hidden="true"/);
        assert.match(src, /role="status"\s+aria-live="polite"\s+aria-atomic="true"/);
        assert.match(src, /const \[spoken, setSpoken\] = useState\(''\);/);
        assert.match(src, /setSpoken\(message\);/);
        assert.match(src, /lightVibration\(\);/, 'vibration courte quand le téléphone le permet');
        assert.doesNotMatch(src, /new Audio|AudioContext|\.play\(/, 'aucun son');
    });
});

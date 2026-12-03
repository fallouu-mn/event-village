/**
 * Lot « Glisser pour payer » — contrôles sans base (rapport : docs/glisser-payer-rapport.md).
 *  1. Règles du geste (lib/ui/swipe-to-pay.ts) : rien ne part sous 85 % de la course ; un appui seul, deux appuis, trois
 *     flèches droites ne paient pas ; le verrou ne laisse passer qu'un seul paiement pour deux gestes rapprochés.
 *  2. Écrans de paiement : chacun a UNE barre <SwipeToPay> dont onConfirm est l'ancien appel de paiement ; plus aucun
 *     bouton « Payer », plus aucune soumission de formulaire qui paie (Entrée dans un champ) ; clé d'idempotence inchangée.
 *  3. Composant : aucune mise à jour de l'état React pendant le glissement, défilement vertical libre (pan-y), clavier,
 *     nom pour les lecteurs d'écran, « réduire les animations », vibration courte, zone de toucher de 56 px.
 *  4. Les retraits (ce ne sont pas des paiements) ne prennent pas la barre.
 * Le double geste dans un vrai navigateur (un seul paiement créé en base) : e2e/glisser.responsive.spec.ts.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
    SWIPE_CONFIRM_RATIO,
    SWIPE_KEY_STEP,
    SWIPE_TAP_STEP,
    clampSwipe,
    createSwipeGate,
    swipeBlockReason,
    swipeReached,
    swipeSpokenLabel,
    swipeStep,
} from '../../lib/ui/swipe-to-pay';

const ROOT = process.cwd();
const read = (rel: string): string => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const code = (rel: string): string => read(rel).replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"`])\/\/.*$/gm, '$1');
const spaces = (s: string): string => s.replace(/[  ]/g, ' ');

const COMPONENT = 'components/payment/SwipeToPay.tsx';
/** Écrans qui lancent un paiement, avec la fonction qu'appelait leur bouton « Payer ». */
const SCREENS: ReadonlyArray<{ file: string; submit: string }> = [
    { file: 'components/payment/PaymentModal.tsx', submit: 'handleSubmit' },
    { file: 'components/event-tables/client/PayStep.tsx', submit: 'submit' },
    { file: 'components/orders/client/tracking/OrderPayPanel.tsx', submit: 'submit' },
];

describe('1. Règles du geste', () => {
    const max = 300;

    test('rien ne part sous 85 % de la course, tout part à partir de 85 %', () => {
        assert.equal(SWIPE_CONFIRM_RATIO, 0.85);
        assert.equal(swipeReached(0, max), false);
        assert.equal(swipeReached(max * 0.5, max), false);
        assert.equal(swipeReached(max * 0.849, max), false);
        assert.equal(swipeReached(max * 0.85, max), true);
        assert.equal(swipeReached(max, max), true);
        assert.equal(swipeReached(max * 3, max), true, 'au-delà du bout : borné au bout');
        assert.equal(swipeReached(max, 0), false, 'course inconnue (barre non mesurée) : jamais validé');
        assert.equal(swipeReached(Number.NaN, max), false);
        assert.equal(clampSwipe(-40, max), 0);
        assert.equal(clampSwipe(999, max), max);
    });

    test('appuis sans glisser : un ou deux appuis ne paient pas, il en faut trois', () => {
        let x = 0;
        x = swipeStep(x, max, SWIPE_TAP_STEP);
        assert.equal(swipeReached(x, max), false, 'un appui');
        x = swipeStep(x, max, SWIPE_TAP_STEP);
        assert.equal(swipeReached(x, max), false, 'deux appuis');
        x = swipeStep(x, max, SWIPE_TAP_STEP);
        assert.equal(swipeReached(x, max), true, 'trois appuis');
    });

    test('flèche droite : trois appuis ne paient pas, le quatrième va au bout', () => {
        let x = 0;
        for (let i = 0; i < 3; i++) x = swipeStep(x, max, SWIPE_KEY_STEP);
        assert.equal(swipeReached(x, max), false);
        x = swipeStep(x, max, SWIPE_KEY_STEP);
        assert.equal(swipeReached(x, max), true);
    });

    test('verrou : deux gestes rapprochés = un seul paiement ; à nouveau possible après la réponse', () => {
        const gate = createSwipeGate();
        let payments = 0;
        const gesture = () => { if (gate.enter()) payments++; };
        gesture();
        gesture();
        gesture();
        assert.equal(payments, 1, 'un seul paiement pour trois gestes avant la réponse');
        assert.equal(gate.locked, true);
        gate.release();
        gesture();
        assert.equal(payments, 2, 'nouvel essai permis après un échec');
    });

    test('nom pour les lecteurs d’écran et raisons de la barre grisée, sans mot technique', () => {
        assert.equal(spaces(swipeSpokenLabel(15_000, 'Wave')), 'Payer 15 000 francs avec Wave');
        assert.equal(spaces(swipeSpokenLabel(15_000, null)), 'Payer 15 000 francs');
        assert.equal(swipeSpokenLabel(null, 'Orange Money'), 'Payer avec Orange Money');
        assert.equal(swipeBlockReason({ operatorChosen: false, termsReady: false }), 'Choisissez Wave ou Orange Money pour payer.');
        assert.equal(swipeBlockReason({ operatorChosen: true, termsReady: false }), 'Cochez les conditions ci-dessus pour payer.');
        assert.equal(swipeBlockReason({ operatorChosen: true, termsReady: true, waitingTotal: true }), 'Calcul du total en cours…');
        assert.equal(swipeBlockReason({ operatorChosen: true, termsReady: true, retryIn: '45 s' }), 'Vous pourrez réessayer dans 45 s.');
        assert.equal(swipeBlockReason({ operatorChosen: true, termsReady: true }), null);
    });
});

describe('2. Écrans de paiement', () => {
    for (const { file, submit } of SCREENS) {
        test(`${file} : une barre, onConfirm = ${submit}, plus de bouton « Payer »`, () => {
            const src = code(file);
            assert.match(src, /import \{ SwipeToPay \} from '(?:\.\/|@\/components\/payment\/)SwipeToPay'/);
            assert.equal(src.split('<SwipeToPay').length - 1, 1, 'une seule barre');
            assert.match(src, new RegExp(`onConfirm=\\{${submit}\\}`), 'la barre appelle l’ancien paiement');
            assert.match(src, /disabledReason=\{swipeBlockReason\(\{[^}]*operatorChosen: operator !== null/, 'grisée tant que l’opérateur n’est pas choisi');
            assert.doesNotMatch(src, /type="submit"/, 'aucun bouton qui soumet un formulaire');
            assert.doesNotMatch(src, new RegExp(`onClick=\\{\\(\\) => (?:void )?${submit}\\(\\)\\}`), 'aucun bouton qui appelle le paiement');
            assert.doesNotMatch(src, /[`'](?:Payer|Continuer avec) \$\{/, 'plus de libellé « Payer … avec … » de bouton');
            // Seuls appels directs permis : la reprise après la vérification du numéro (le client a déjà glissé)
            const calls = src.match(new RegExp(`(?<![\\w.])${submit}\\(\\)`, 'g')) ?? [];
            const retries = src.match(new RegExp(`=> (?:\\(\\) => )?void ${submit}\\(\\)`, 'g')) ?? [];
            assert.equal(calls.length, retries.length, `appel direct de ${submit}() hors reprise : ${calls.length} appels, ${retries.length} reprises`);
            // Clé d'idempotence existante inchangée : même clé tant que la demande est identique, envoyée en en-tête
            assert.match(src, /useIdempotencyKey\(\)/);
            assert.match(src, /\.keyFor\(JSON\.stringify\(/);
            assert.match(src, /'Idempotency-Key': (?:idempotencyKey|key)/);
        });
    }

    test('fenêtre de paiement : Entrée dans un champ ne soumet plus le paiement', () => {
        const src = code('components/payment/PaymentModal.tsx');
        const form = src.slice(src.indexOf('<form'), src.indexOf('className="space-y-5"', src.indexOf('<form')));
        assert.match(form, /onSubmit=\{\(e\) => \{\s*e\.preventDefault\(\);\s*\}\}/, 'onSubmit ne fait qu’empêcher l’envoi');
        assert.doesNotMatch(form, /handleSubmit/);
        assert.match(src, /<SwipeToPay\s+sticky/, 'barre collée en bas de la fenêtre');
    });
});

describe('3. Composant SwipeToPay', () => {
    const src = code(COMPONENT);
    const body = (name: string): string => {
        const start = src.indexOf(`const ${name} = `);
        assert.ok(start > 0, `${name} absent`);
        const next = src.indexOf('\n    const ', start + 10);
        return src.slice(start, next);
    };

    test('pendant le glissement : aucune mise à jour de l’état React, transform par requestAnimationFrame', () => {
        const move = body('onPointerMove');
        assert.doesNotMatch(move, /\bset[A-Z]\w*\(/, 'setState dans onPointerMove');
        assert.match(move, /requestAnimationFrame/);
        assert.doesNotMatch(move, /getBoundingClientRect|offsetWidth|clientWidth/, 'aucune mesure pendant le glissement');
        const paint = body('paint');
        assert.doesNotMatch(paint, /\bset[A-Z]\w*\(/);
        assert.match(paint, /style\.transform = `translate3d\(/);
        assert.doesNotMatch(paint, /style\.(?:width|left|marginLeft)/, 'seul transform bouge');
        // Texte au repos (opacité écrite par paint) et « Paiement en cours… » : deux éléments distincts (run 1020)
        assert.match(src, /key="en-cours"/);
        assert.match(src, /key="repos"\s+ref=\{labelRef\}/);
    });

    test('défilement vertical libre, capture du pointeur sur la poignée seulement', () => {
        assert.equal((src.match(/touch-pan-y/g) ?? []).length >= 2, true, 'pan-y sur la barre et la poignée');
        assert.doesNotMatch(src, /touch-none|touch-action:\s*none|preventDefault\(\)[^;]*\n[^\n]*onPointerMove/);
        assert.match(src, /setPointerCapture\(e\.pointerId\)/);
        assert.match(src, /onPointerCancel=\{\(e\) => endDrag\(e, true\)\}/, 'défilement pris par le navigateur : retour au début');
    });

    test('clavier, lecteurs d’écran, verrou, vibration, mouvement réduit, taille', () => {
        const keys = body('onKeyDown');
        assert.match(keys, /e\.key === 'Enter' \|\| e\.key === ' '/);
        assert.match(keys, /ArrowRight/);
        assert.match(keys, /ArrowLeft/);
        assert.match(src, /type="button"/);
        assert.match(src, /aria-label=\{label\}/);
        assert.match(src, /swipeSpokenLabel\(amount, operatorLabel\)/);
        assert.match(src, /aria-disabled=/);
        assert.match(src, /e\.detail === 0/, 'activation sans pointeur (lecteur d’écran) = geste complet');
        const confirm = body('confirm');
        assert.match(confirm, /!gate\.enter\(\)\) return/, 'verrou avant tout appel');
        assert.match(confirm, /lightVibration\(\)/);
        assert.match(src, /prefers-reduced-motion: reduce/);
        assert.match(src, /h-14 w-14/, 'poignée de 56 px (≥ 48 px)');
        assert.match(src, /h-16 w-full/, 'barre de 64 px');
        const css = read('app/globals.css');
        assert.match(css, /@media \(prefers-reduced-motion: reduce\) \{\s*\.ev-swipe-nudge,\s*\.ev-swipe-chevrons \{\s*animation: none !important;/);
    });

    test('textes à l’écran : courts, en français, sans mot technique', () => {
        for (const t of ['Glisser pour payer', 'Paiement en cours…', 'Le paiement n’est pas parti.']) assert.ok(src.includes(t), t);
        assert.doesNotMatch(src.replace(/console\.error\([^)]*\)/g, ''), />[^<{]*(?:API|HTTP|idempot|token|erreur \d)/i);
    });
});

describe('4. Les retraits ne sont pas des paiements', () => {
    test('aucun écran de retrait ne prend la barre', () => {
        for (const f of ['app/partner/finance/page.tsx', 'app/wallet/page.tsx']) {
            if (!fs.existsSync(path.join(ROOT, f))) continue;
            assert.doesNotMatch(read(f), /SwipeToPay/, f);
        }
    });
});

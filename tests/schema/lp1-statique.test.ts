/**
 * Lot P1 (docs/audit/lot-p1.md) — sans base : durée d'un passage (PassBudget), et texte de l'écran du client (D3).
 * Dans un vrai navigateur : e2e/lp1-a-verifier.responsive.spec.ts.
 */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { CHECK_RESERVE_MS, DB_RESERVE_MS, PASS_LIMIT_MS, PassBudget, sendReserveMs, STEP_ENDS_MS } from '../../lib/payments/pass-budget';
import { PAYMENT_REVIEW_LABEL } from '../../lib/payments/payment-labels';

const read = (rel: string): string => fs.readFileSync(path.join(process.cwd(), rel), 'utf8').replace(/\r\n/g, '\n');

describe('Lot P1 — durée d’un passage', () => {
    test('limite de 45 s ; une opération ne démarre que si elle tient dans le temps restant', () => {
        assert.equal(PASS_LIMIT_MS, 45_000);
        let now = 1_000_000;
        const b = new PassBudget(PASS_LIMIT_MS, () => now);
        assert.equal(b.canStart(CHECK_RESERVE_MS), true);
        now += PASS_LIMIT_MS - CHECK_RESERVE_MS;
        assert.equal(b.canStart(CHECK_RESERVE_MS), true, 'finit pile à la limite');
        now += 1;
        assert.equal(b.canStart(CHECK_RESERVE_MS), false);
        assert.equal(b.canStart(DB_RESERVE_MS), true, 'une étape courte tient encore');
    });

    test('une étape s’arrête à son heure, mais démarre toujours une fois ; jamais au-delà de la limite', () => {
        let now = 0;
        const b = new PassBudget(PASS_LIMIT_MS, () => now);
        const pending = b.step(STEP_ENDS_MS.pending, CHECK_RESERVE_MS);
        assert.equal(pending(), true);
        now = STEP_ENDS_MS.pending;
        assert.equal(pending(), false, 'son temps est passé');
        now = STEP_ENDS_MS.late + 5_000;
        const late = b.step(STEP_ENDS_MS.late, CHECK_RESERVE_MS);
        assert.deepEqual([late(), late()], [true, false], 'étape en retard : un démarrage, pas deux');
        now = PASS_LIMIT_MS - 1_000;
        assert.equal(b.step(STEP_ENDS_MS.cashoutsSent, CHECK_RESERVE_MS)(), false, 'même le premier respecte la limite');
    });

    test('au pire des lectures lentes, il reste le temps d’un envoi entier avec le délai par défaut (15 s)', () => {
        assert.ok(STEP_ENDS_MS.cashoutsSent + CHECK_RESERVE_MS + sendReserveMs(15_000) <= PASS_LIMIT_MS);
    });
});

describe('Lot P1 — refus à appliquer (D2)', () => {
    test('même marque dans le service, la tâche, la migration et le script de vérification', () => {
        const mark = /REFUSAL_TO_APPLY = '([A-Z_]+)'/.exec(read('lib/payments/cashout.service.ts'))?.[1];
        assert.ok(mark, 'marque lue dans le service');
        assert.ok(read('app/api/cron/payments-reconcile/route.ts').includes(`.or('provider_status.is.null,provider_status.neq.${mark}')`));
        for (const f of ['supabase/migrations/20270316000001_lp1_versements.sql', 'supabase/hotfix/2026-12-30-paiement-p1/03-verification.sql']) {
            assert.ok(read(f).includes(`provider_status = '${mark}'`), f);
        }
    });
});

describe('Lot P1 — écran du client (D3)', () => {
    test('texte exact décidé, affiché avant tout autre état ; ni annulation, ni compte à rebours', () => {
        assert.equal(PAYMENT_REVIEW_LABEL, 'Paiement reçu, en cours de vérification. Nous vous contactons rapidement.');
        const page = read('app/paiement/[id]/page.tsx');
        const describeStatus = page.slice(page.indexOf('function describeStatus('));
        assert.ok(describeStatus.indexOf('if (p.underReview)') < describeStatus.indexOf('switch (p.status)'), 'avant le statut du paiement');
        assert.match(describeStatus.slice(0, describeStatus.indexOf('switch (p.status)')), /description: PAYMENT_REVIEW_LABEL/);
        assert.match(page, /const isPending = payment\?\.status === 'PENDING' && !payment\.underReview;/);
        assert.match(page, /underReview: b\.under_review === true/);
    });
});

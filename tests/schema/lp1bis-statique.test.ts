/**
 * Lot P1-bis (docs/audit/lot-p1bis.md) — sans base : plafond de SAMIRPAY_TIMEOUT_MS (M-6), libellés (M-2, point 11), texte des avis
 * (R-2) et de l'écran (R-1). Dans un vrai navigateur : e2e/lp1bis-versements.responsive.spec.ts.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { getServerEnv, resetServerEnvCache } from '../../lib/env';
import { CHECK_RESERVE_MS, gatewayTimeoutStartupProblem, MAX_GATEWAY_TIMEOUT_MS, PASS_LIMIT_MS, sendReserveMs, STEP_ENDS_MS } from '../../lib/payments/pass-budget';
import { cashoutIsDelayed, paymentStatusLabel, REFUND_DELAYED_LABEL } from '../../lib/payments/payment-labels';

const read = (rel: string): string => fs.readFileSync(path.join(process.cwd(), rel), 'utf8').replace(/\r\n/g, '\n');

function withTimeout<T>(value: string | undefined, run: () => T): T {
    const known = process.env.SAMIRPAY_TIMEOUT_MS;
    const set = (v: string | undefined) => { if (v === undefined) delete process.env.SAMIRPAY_TIMEOUT_MS; else process.env.SAMIRPAY_TIMEOUT_MS = v; resetServerEnvCache(); };
    set(value);
    try {
        return run();
    } finally {
        set(known);
    }
}

describe('M-6 — plafond du délai SamirPay', () => {
    test('au plafond, un passage de 45 s garde toujours le temps d’un envoi entier, au pire des lectures lentes', () => {
        const worst = (timeout: number) => STEP_ENDS_MS.cashoutsSent + CHECK_RESERVE_MS + sendReserveMs(timeout);
        assert.ok(worst(MAX_GATEWAY_TIMEOUT_MS) <= PASS_LIMIT_MS, `${worst(MAX_GATEWAY_TIMEOUT_MS)} ms`);
        assert.ok(worst(MAX_GATEWAY_TIMEOUT_MS + 2_000) > PASS_LIMIT_MS, 'le plafond n’est pas choisi au hasard');
    });

    test('refusé au-delà, au démarrage et à la lecture de la configuration ; accepté au plafond et absent', () => {
        assert.equal(withTimeout(String(MAX_GATEWAY_TIMEOUT_MS), () => getServerEnv().SAMIRPAY_TIMEOUT_MS), MAX_GATEWAY_TIMEOUT_MS);
        assert.equal(withTimeout(undefined, () => getServerEnv().SAMIRPAY_TIMEOUT_MS), 15_000);
        assert.throws(() => withTimeout('15001', () => getServerEnv()), /SAMIRPAY_TIMEOUT_MS/);
        for (const ok of [undefined, '', '15000', '4000']) assert.equal(gatewayTimeoutStartupProblem({ SAMIRPAY_TIMEOUT_MS: ok }), null, String(ok));
        for (const refused of ['15001', '40000', ' 60000 ']) assert.match(gatewayTimeoutStartupProblem({ SAMIRPAY_TIMEOUT_MS: refused }) ?? '', /^\[démarrage refusé\] SAMIRPAY_TIMEOUT_MS vaut \d+ : le maximum est 15000/, refused);
        assert.match(read('instrumentation.ts'), /const timeoutProblem = gatewayTimeoutStartupProblem\(process\.env\);\n\s+if \(timeoutProblem\) \{\n\s+console\.error\(timeoutProblem\);\n\s+process\.exit\(1\);/);
    });
});

describe('Libellés du client', () => {
    test('M-2 : jamais « retardé » pour un versement déjà versé ou dont l’argent est peut-être arrivé', () => {
        const line = (over: Partial<Parameters<typeof cashoutIsDelayed>[0]>) => cashoutIsDelayed({ status: 'A_ENVOYER', blocked_reason: null, delay_flagged_at: null, provider_status: null, ...over });
        assert.equal(line({ status: 'ENVOYE', provider_status: 'SUCCESS', delay_flagged_at: '2026-12-30T10:00:00Z' }), false);
        assert.equal(line({ blocked_reason: 'SECONDE_TRANSACTION' }), false);
        assert.equal(line({ blocked_reason: 'SIMULATED' }), false);
        assert.equal(line({}), false);
        for (const over of [{ status: 'ECHOUE' }, { status: 'INCERTAIN' }, { delay_flagged_at: '2026-12-30T10:00:00Z' }, { blocked_reason: 'SOLDE_INSUFFISANT' }]) assert.equal(line(over), true, JSON.stringify(over));
    });

    test('point 11 : « à vérifier » l’emporte sur le statut ; les autres libellés ne changent pas', () => {
        for (const status of ['PENDING', 'FAILED', 'CANCELLED', 'EXPIRED']) {
            assert.equal(paymentStatusLabel(status, { underReview: true }), 'Paiement reçu, en cours de vérification');
            assert.notEqual(paymentStatusLabel(status), 'Paiement reçu, en cours de vérification');
        }
        assert.equal(paymentStatusLabel('REFUND_PENDING', { refundDelayed: true }), REFUND_DELAYED_LABEL);
    });
});

describe('Avis et écran de l’administration', () => {
    test('R-2 : l’avis de seconde transaction dit de comparer l’identifiant ET la référence, bloqué ou non', () => {
        const catalog = read('lib/notifications/catalog.ts');
        const from = catalog.indexOf("define('ADMIN_CASHOUT_SECOND_TRANSACTION'");
        const texts = catalog.slice(from, catalog.indexOf('sample:', from));
        assert.equal(texts.match(/Comparez l'identifiant et la référence de cette transaction avec ceux du versement/g)?.length, 2);
    });

    test('R-1 : « Constater non versé » avertit, envoie au journal du serveur et exige « NON PARTI »', () => {
        const screen = read('components/admin/RefundsToRetry.tsx');
        assert.match(screen, /const NOT_SENT_TYPED = 'NON PARTI';/);
        assert.match(screen, /requireText=\{isNotSent \? NOT_SENT_TYPED : undefined\}/);
        assert.match(screen, /\{isNotSent && \(\n\s+\/\/ [^\n]+\n\s+<div tabIndex=\{-1\} data-autofocus="true" className="focus:outline-none">\n\s+<StatusBanner tone="danger" title="Un envoi a peut-être eu lieu">\n[^<]*dans le journal du serveur[^<]*ferait payer deux fois/);
    });

    test('M-4 : « Rembourser » dit que SamirPay ne donne pas le montant reçu ; I-1 : « Remettre à payer » avertit et mène à sa route', () => {
        const screen = read('components/admin/RefundsToRetry.tsx');
        assert.match(screen, /decision\.action === 'refund'\n\s+\? `Le client récupère le prix demandé[^`]*pas le montant reçu : comparez-le d’abord dans son tableau de bord\./);
        assert.match(screen, /repay: `\/api\/admin\/cashouts\/\$\{id\}\/repay`/);
        assert.match(screen, /\{isRepay && \([\s\S]{0,260}title="Risque de payer deux fois">\n[^<]*le bénéficiaire n’a rien reçu/);
    });

    test('double « Renvoyer » : le service envoie à la base l’envoi qu’il vient de relire', () => {
        const service = read('lib/payments/cashout.service.ts');
        assert.match(service, /seen_attempt: row\.attempt_count, seen_transaction_id: row\.samirpay_transaction_id/);
        assert.match(service, /STALE_ATTEMPT: 409/);
    });
});

/**
 * Lot « Nettoyage et dossier de passation » — petits restes (partie C), règles sans base :
 *  C1. le numéro de réservation d'une salle est visible côté salle (détail et calendrier), calculé par la même fonction
 *      que le justificatif du client (reservationRef) ;
 *  C2. « Réservation de salle confirmée » et « Solde payé » (variante client) mènent au justificatif (bloc
 *      id="justificatif" de la page de la réservation), sans pièce jointe ; la variante de la salle mène à la réservation ;
 *      le SMS reste sans lien (un seul segment GSM-7) ;
 *  C6. Resend répond 429 (limite atteinte) : l'adaptateur le dit « limite atteinte » avec le délai annoncé (Retry-After, ou
 *      jour suivant pour le quota du jour) ; aucun appel réseau (fetch remplacé le temps du test).
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { reservationRef } from '../../lib/halls/views';
import { reservationRef as voucherRef } from '../../lib/halls/voucher-pdf';
import { NOTIFICATION_CATALOG } from '../../lib/notifications/catalog';
import { ResendHttpAdapter, rateLimitDelaySeconds } from '../../lib/email/resend-http.adapter';

const code = (p: string): string => fs.readFileSync(path.join(process.cwd(), p), 'utf8');
const ID = '3f2a91c0-5b7d-4e2a-9c1d-8e4f6a2b0c39';

describe('C1. Numéro de réservation côté salle', () => {
    test('même numéro que le justificatif du client', () => {
        assert.equal(reservationRef(ID), '3F2A-91C0');
        assert.equal(voucherRef(ID), reservationRef(ID));
    });

    test('détail de la réservation (salle) : ligne « Numéro de réservation » lue par reservationRef', () => {
        const v = code('components/halls/partner/ReservationDetailView.tsx');
        assert.match(v, /import \{[^}]*\breservationRef\b[^}]*\} from '@\/lib\/halls\/views'/);
        assert.match(v, /<Row label="Numéro de réservation">\s*<span data-testid="resa-numero"[^>]*>\{reservationRef\(r\.id\)\}<\/span>/);
    });

    test('calendrier de la salle : chaque réservation listée porte son numéro', () => {
        const v = code('components/halls/partner/HallCalendar.tsx');
        assert.match(v, /import \{[^}]*\breservationRef\b[^}]*\} from '@\/lib\/halls\/views'/);
        assert.ok(v.includes('{`n° ${reservationRef(r.id)}`}'));
    });
});

describe('C2. Lien vers le justificatif dans les avis de salle', () => {
    const cat = NOTIFICATION_CATALOG as unknown as Record<string, { link: (d: object) => string; sms?: (d: object) => string; email?: (d: object, ctx: { appUrl: string }) => { html: string; text: string } }>;
    const data = { reservation_id: ID, hall_name: 'Salle des fêtes de Ngor', start_date: '2026-12-05', end_date: '2026-12-06', mode: 'JOUR', total_amount: 420000, paid_amount: 420000 };

    test('confirmation : cloche, push et email vers /halls/reservations/<id>#justificatif', () => {
        const t = cat.HALL_RESERVATION_CONFIRMED;
        assert.equal(t.link(data), `/halls/reservations/${ID}#justificatif`);
        const mail = t.email!(data, { appUrl: 'https://eventvillage.net' });
        assert.ok(mail.html.includes(`href="https://eventvillage.net/halls/reservations/${ID}#justificatif"`));
        assert.doesNotMatch(mail.html, /attachment|\.pdf/i, 'aucune pièce jointe ni lien direct vers le PDF');
    });

    test('solde payé : client vers le justificatif, salle vers sa réservation', () => {
        const t = cat.HALL_BALANCE_PAID;
        assert.equal(t.link({ ...data, recipient_role: 'CLIENT' }), `/halls/reservations/${ID}#justificatif`);
        assert.equal(t.link({ ...data, recipient_role: 'PARTNER' }), `/partner/halls/reservations/${ID}`);
    });

    test('SMS sans lien : un seul segment, inchangé', () => {
        for (const type of ['HALL_RESERVATION_CONFIRMED', 'HALL_BALANCE_PAID']) {
            const sms = cat[type].sms!({ ...data, recipient_role: 'CLIENT' });
            assert.doesNotMatch(sms, /https?:\/\/|\/halls\//, `${type} : pas d'adresse dans le SMS`);
            assert.ok(sms.length <= 160, `${type} : ${sms.length} caractères`);
        }
    });

    test('page de la réservation du client : le bloc du justificatif porte l’ancre « justificatif »', () => {
        const v = code('components/halls/client/ReservationDetailView.tsx');
        assert.match(v, /<div id="justificatif" className="[^"]*scroll-mt-24[^"]*" data-testid="hall-documents">/);
        assert.ok(v.includes('Télécharger mon justificatif'));
    });
});

describe('C6. Resend répond 429 : limite atteinte, relance sans perte', () => {
    test('délai : Retry-After d’abord, sinon jour suivant pour le quota du jour, sinon rien', () => {
        const now = Date.UTC(2026, 11, 20, 22, 30, 0);
        assert.equal(rateLimitDelaySeconds('2', 'rate_limit_exceeded', now), 2);
        assert.equal(rateLimitDelaySeconds(' 1.2 ', undefined, now), 2);
        assert.equal(rateLimitDelaySeconds(null, 'daily_quota_exceeded', now), 90 * 60 + 60, 'minuit UTC + 1 min');
        assert.equal(rateLimitDelaySeconds('abc', 'rate_limit_exceeded', now), undefined);
        assert.equal(rateLimitDelaySeconds(null, undefined, now), undefined);
    });

    async function withFetch<T>(reply: () => Response, fn: () => Promise<T>): Promise<T> {
        const saved = globalThis.fetch;
        globalThis.fetch = (async () => reply()) as typeof fetch;
        const savedKey = process.env.RESEND_API_KEY;
        process.env.RESEND_API_KEY = 're_test_lnet_aucune_valeur_reelle';
        try {
            return await fn();
        } finally {
            globalThis.fetch = saved;
            if (savedKey === undefined) delete process.env.RESEND_API_KEY; else process.env.RESEND_API_KEY = savedKey;
        }
    }
    const mail = { to: 'client@exemple.sn', subject: 'Essai', html: '<p>Essai</p>' };

    test('429 de débit : rateLimited, relançable, délai de l’en-tête', async () => {
        const res = await withFetch(() => new Response(JSON.stringify({ name: 'rate_limit_exceeded', message: 'Too many requests' }), { status: 429, headers: { 'retry-after': '3' } }),
            () => new ResendHttpAdapter().send(mail));
        assert.deepEqual([res.sent, res.retryable, res.rateLimited, res.retryAfterSeconds], [false, true, true, 3]);
    });

    test('429 de quota du jour : rateLimited, nouvel essai le jour suivant', async () => {
        const res = await withFetch(() => new Response(JSON.stringify({ name: 'daily_quota_exceeded', message: 'You have reached your daily email sending quota.' }), { status: 429 }),
            () => new ResendHttpAdapter().send(mail));
        assert.equal(res.rateLimited, true);
        assert.ok((res.retryAfterSeconds ?? 0) > 60 && (res.retryAfterSeconds ?? 0) <= 86_400 + 60, String(res.retryAfterSeconds));
    });

    test('503 : relançable sans « limite atteinte » (comportement d’avant) ; 422 : refus définitif', async () => {
        const unavailable = await withFetch(() => new Response('{}', { status: 503 }), () => new ResendHttpAdapter().send(mail));
        assert.deepEqual([unavailable.retryable, unavailable.rateLimited], [true, undefined]);
        const invalid = await withFetch(() => new Response(JSON.stringify({ name: 'validation_error', message: 'Invalid to' }), { status: 422 }), () => new ResendHttpAdapter().send(mail));
        assert.deepEqual([invalid.retryable, invalid.rateLimited], [false, undefined]);
    });

    test('envoyeur : motif EMAIL_RATE_LIMITED avec le délai ; base : tentative rendue, jamais d’échec pour cette raison', () => {
        const d = code('lib/notifications/dispatcher.ts');
        assert.ok(d.includes("if (res.rateLimited === true) return retry(item, 'EMAIL_RATE_LIMITED', res.error, res.retryAfterSeconds);"));
        assert.ok(d.indexOf("'EMAIL_RATE_LIMITED'") < d.indexOf("if (res.retryable === true) return retry(item, 'EMAIL_PROVIDER_ERROR'"));
        const m = code('supabase/migrations/20270218000001_lnet_petits_restes.sql');
        assert.match(m, /IF v_outcome = 'RETRY' AND r\.channel = 'EMAIL' AND v_reason = 'EMAIL_RATE_LIMITED' THEN[\s\S]*?attempts = GREATEST\(attempts - 1, 0\)[\s\S]*?CONTINUE;/);
        assert.ok(m.indexOf("v_reason = 'EMAIL_RATE_LIMITED'") < m.indexOf("IF v_outcome = 'RETRY' AND r.attempts >= r.max_attempts THEN", m.indexOf('C6. notification_outbox_mark')), 'avant le passage en échec à la dernière tentative');
    });
});

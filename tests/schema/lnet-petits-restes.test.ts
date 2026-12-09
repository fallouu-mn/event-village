/**
 * Lot « Nettoyage et dossier de passation » — petits restes (partie C), règles sans base :
 *  C1. le numéro de réservation d'une salle est visible côté salle (détail et calendrier), calculé par la même fonction
 *      que le justificatif du client (reservationRef) ;
 *  C2. « Réservation de salle confirmée » et « Solde payé » (variante client) mènent au justificatif (bloc
 *      id="justificatif" de la page de la réservation), sans pièce jointe ; la variante de la salle mène à la réservation ;
 *      le SMS reste sans lien (un seul segment GSM-7).
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { reservationRef } from '../../lib/halls/views';
import { reservationRef as voucherRef } from '../../lib/halls/voucher-pdf';
import { NOTIFICATION_CATALOG } from '../../lib/notifications/catalog';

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
        const mail = t.email!(data, { appUrl: 'https://eventvillage.sn' });
        assert.ok(mail.html.includes(`href="https://eventvillage.sn/halls/reservations/${ID}#justificatif"`));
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

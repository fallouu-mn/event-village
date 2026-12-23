/**
 * Lot « salles/justificatif » — règles pures, sans base :
 *  J. justificatif de réservation de salle : contenu (salle, adresse, date et horaire, client en prénom et initiale,
 *     numéro, total, déjà payé, reste et date limite, règle d'annulation, « Ce document n'est pas un billet d'entrée ») ;
 *     rien d'inventé (adresse ou prénom absents : rien ; nombre de personnes jamais écrit) ; réservation annulée ou non
 *     payée à temps dite en tête, avec les remboursements ; PDF valide, accents en WinAnsi, aucun code d'accès ; nom de
 *     fichier lisible ;
 *  V. rien plutôt que faux : Mes billets (date, heure, lieu, catégorie absents → vide) et carte (lieu, ville absents →
 *     rien ; plus trouvés par « Dakar ») ;
 *  G. gardes sur le code : valeurs inventées retirées, route en lecture seule avec contrôle d'accès, page qui offre le
 *     justificatif et les reçus.
 */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { buildHallVoucherPdf, clientShortName, hallVoucherContent, hallVoucherFilename, reservationRef, VOUCHER_NOT_A_TICKET, type HallVoucherSource } from '../../lib/halls/voucher-pdf';
import type { ReservationView } from '../../lib/halls/queries';
import { ticketDateTime, whenAndWhere } from '../../lib/tickets/ticket-display';
import { parseMapQuery, selectMapEvents, toMapEntry, type MapRow } from '../../lib/events/map-data';

const ROOT = process.cwd();
const code = (rel: string): string => fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/\r\n/g, '\n')
    .replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"`])\/\/[^\n]*/g, '$1');

const ID = '3f2a91c0-5b7d-4e21-9a3c-0d4e5f6a7b8c';
const NOW = new Date('2027-01-10T09:05:00Z');
const OPTS = { now: NOW, supportEmail: 'support@exemple.sn' };

function view(extra: Partial<ReservationView> = {}): ReservationView {
    return {
        id: ID, hallId: 'h1', hallName: 'Salle Téranga', hallCity: 'Dakar', hallAddress: 'Route de Ngor', hallPhoto: null,
        startDate: '2027-02-13', endDate: '2027-02-13', startTime: null, endTime: null, mode: 'JOUR', units: 1,
        state: 'ACOMPTE_PAYE', stateLabel: 'Acompte payé, solde à payer', stateTone: 'info',
        priceAmount: 300_000, serviceFeeAmount: 15_000, totalAmount: 315_000, depositAmount: 94_500, paidAmount: 94_500,
        refundedAmount: 0, remainingAmount: 220_500, fullPaymentRequired: false, balanceDueAt: '2027-02-06T12:00:00Z',
        holdExpiresAt: null, cancellation: 'Règle Modérée : remboursement total si vous annulez au moins 30 jours avant la date, 50 % jusqu’à 7 jours avant, rien ensuite.',
        cancelReason: null, cancelledAt: null, createdAt: '2027-01-05T10:00:00Z', live: true, upcoming: true, ...extra,
    };
}

function source(extra: Partial<ReservationView> = {}, more: Partial<HallVoucherSource> = {}): HallVoucherSource {
    return { reservation: view(extra), refunds: [], clientFirstName: 'Awa', clientLastName: 'Ndiaye', ...more };
}

const allText = (c: ReturnType<typeof hallVoucherContent>): string => JSON.stringify(c);
/** Contenu du justificatif, espaces fines insécables des montants (U+202F, lib/halls/views) ramenées à des espaces. */
const content = (src: HallVoucherSource): ReturnType<typeof hallVoucherContent> =>
    JSON.parse(JSON.stringify(hallVoucherContent(src, OPTS)).replace(/ /g, ' ')) as ReturnType<typeof hallVoucherContent>;

describe('J. Justificatif de réservation de salle : contenu', () => {
    test('acompte payé : salle, adresse, date, client, numéro, total, acompte, reste et date limite, règle, mention', () => {
        const c = content(source());
        assert.equal(c.hallName, 'Salle Téranga');
        assert.equal(c.address, 'Route de Ngor, Dakar');
        assert.equal(c.reference, '3F2A-91C0');
        assert.deepEqual(c.fields, [
            { label: 'Date et horaire', value: 'Le 13 février 2027' },
            { label: 'Durée', value: '1 jour' },
            { label: 'Client', value: 'Awa N.' },
        ]);
        assert.deepEqual(c.amounts.map((a) => [a.label, a.value]), [
            ['Montant total (frais de service compris)', '315 000 F CFA'],
            ['Acompte payé', '94 500 F CFA'],
            ['Reste à payer', '220 500 F CFA'],
        ]);
        assert.equal(c.amounts[2].note, 'À payer au plus tard le 6 février 2027 à 12:00, dans l’application.');
        assert.equal(c.cancellation, view().cancellation);
        assert.equal(c.notice.title, VOUCHER_NOT_A_TICKET);
        assert.equal(c.status.kind, 'ok');
        assert.equal(c.status.title, 'Acompte payé, solde à payer');
        assert.ok(c.footer[0].startsWith('Document édité le 10/01/2027 à 09 h 05'), c.footer[0]);
    });

    test('payée en entier : « Déjà payé », reste 0, aucune date limite', () => {
        const c = content(source({ state: 'PAYEE', stateLabel: 'Payée', paidAmount: 315_000, remainingAmount: 0, balanceDueAt: null }));
        assert.deepEqual(c.amounts.map((a) => [a.label, a.value, a.note ?? null]), [
            ['Montant total (frais de service compris)', '315 000 F CFA', null],
            ['Déjà payé', '315 000 F CFA', null],
            ['Reste à payer', '0 F CFA', null],
        ]);
    });

    test('rien d’inventé : adresse, prénom absents → rien ; nombre de personnes jamais écrit', () => {
        const c = content(source({ hallAddress: null, hallCity: ' ' }, { clientFirstName: null }));
        assert.equal(c.address, null);
        assert.ok(!c.fields.some((f) => f.label === 'Client'), 'pas de ligne client sans prénom');
        assert.doesNotMatch(allText(c), /personne|invités|capacité/i);
        assert.equal(clientShortName('Awa', null), 'Awa');
        assert.equal(clientShortName('  ', 'Ndiaye'), null);
        assert.equal(clientShortName('Ousmane', 'élimane'), 'Ousmane É.');
    });

    test('réservation annulée et remboursée : dit en tête, remboursements versés et en cours, plus de reste à payer', () => {
        const c = content(source(
            { state: 'ANNULEE_CLIENT', stateLabel: 'Annulée par vous', live: false, remainingAmount: 0, balanceDueAt: null, refundedAmount: 47_250, cancelledAt: '2027-01-20T08:00:00Z' },
            { refunds: [{ amount: 40_000, paid: true }, { amount: 7_250, paid: false }] },
        ));
        assert.equal(c.status.kind, 'void');
        assert.equal(c.status.title, 'Réservation annulée');
        assert.deepEqual(c.status.lines, [
            'Annulée par vous, le 20 janvier 2027.',
            'Remboursement versé : 40 000 F CFA, sur le compte qui a payé.',
            'Remboursement en cours de versement : 7 250 F CFA.',
            'Cette réservation ne réserve plus la salle à cette date.',
        ]);
        assert.ok(!c.amounts.some((a) => a.label === 'Reste à payer'), 'plus de reste à payer');
        assert.deepEqual(c.amounts.at(-1), { label: 'Remboursé', value: '47 250 F CFA' });
    });

    test('non payée à temps : titre propre ; montant remboursé sans versement connu : le montant seul', () => {
        const expired = content(source({ state: 'EXPIREE', stateLabel: 'Non payée à temps', live: false, paidAmount: 0, remainingAmount: 0 }));
        assert.equal(expired.status.title, 'Réservation non payée à temps');
        const decided = content(source({ state: 'ANNULEE_SALLE', stateLabel: 'Annulée par la salle', live: false, refundedAmount: 94_500 }));
        assert.ok(decided.status.lines.includes('Montant remboursé : 94 500 F CFA.'), JSON.stringify(decided.status.lines));
    });

    test('en attente de paiement sans paiement : la date n’est pas garantie', () => {
        const c = content(source({ state: 'EN_ATTENTE_PAIEMENT', stateLabel: 'À payer pour garder la date', paidAmount: 0, remainingAmount: 315_000, balanceDueAt: null }));
        assert.deepEqual(c.status.lines, ['Aucun paiement reçu pour l’instant : la date n’est pas encore garantie.']);
    });

    test('location à l’heure : horaire et durée', () => {
        const c = content(source({ mode: 'HEURE', units: 4, startTime: '14:00', endTime: '18:00' }));
        assert.equal(c.fields[0].value, 'Le 13 février 2027 de 14:00 à 18:00');
        assert.equal(c.fields[1].value, '4 heures');
    });
});

describe('J. Justificatif : PDF', () => {
    const pdf = buildHallVoucherPdf(hallVoucherContent(source(), OPTS));
    const latin = pdf.toString('latin1');

    test('PDF 1.4 d’une page, table des renvois exacte', () => {
        assert.ok(latin.startsWith('%PDF-1.4\n'));
        assert.ok(latin.trimEnd().endsWith('%%EOF'));
        const start = Number(/startxref\n(\d+)\n/.exec(latin)?.[1]);
        assert.equal(latin.slice(start, start + 4), 'xref');
        const offsets = [...latin.slice(start).matchAll(/^(\d{10}) 00000 n $/gm)].map((m) => Number(m[1]));
        assert.equal(offsets.length, 6);
        offsets.forEach((off, i) => assert.equal(latin.slice(off, off + `${i + 1} 0 obj`.length), `${i + 1} 0 obj`, `objet ${i + 1}`));
        assert.match(latin, /\/Count 1 /);
        assert.match(latin, /\/BaseFont \/Helvetica \/Encoding \/WinAnsiEncoding/);
        assert.match(latin, /\/BaseFont \/Helvetica-Bold \/Encoding \/WinAnsiEncoding/);
    });

    test('français correct : accents écrits en WinAnsi (un octet), apostrophes typographiques ramenées', () => {
        assert.ok(latin.includes("(Ce document n'est pas un billet d'entrée.)"), 'mention exacte');
        assert.ok(latin.includes('(JUSTIFICATIF DE RÉSERVATION DE SALLE)'));
        assert.ok(latin.includes('(Salle Téranga)'));
        assert.ok(latin.includes('(Acompte payé)'));
        assert.ok(pdf.includes(Buffer.from([0x65, 0x6e, 0x74, 0x72, 0xe9, 0x65])), '« entrée » avec é sur un octet 0xE9');
        assert.ok(!pdf.includes(Buffer.from('é', 'utf8')), 'aucun é en UTF-8 (deux octets) dans le PDF');
    });

    test('aucun code d’accès : ni QR, ni identifiant complet de la réservation', () => {
        assert.doesNotMatch(latin, /QR/);
        assert.ok(!latin.includes(ID) && !latin.includes(ID.replace(/-/g, '')), 'identifiant complet absent');
        assert.ok(latin.includes('(3F2A-91C0)'));
    });

    test('réservation annulée : en capitales, dans un cadre épais', () => {
        const c = buildHallVoucherPdf(hallVoucherContent(source({ state: 'ANNULEE_EV', stateLabel: 'Annulée par Event Village', live: false, remainingAmount: 0 }), OPTS)).toString('latin1');
        assert.ok(c.includes('(RÉSERVATION ANNULÉE)'));
        assert.match(c, /2\.2 w/);
    });

    test('nom de fichier lisible et sûr', () => {
        assert.equal(hallVoucherFilename('Salle Téranga', '2027-02-13'), 'Justificatif-salle-Salle-Teranga-2027-02-13.pdf');
        assert.equal(hallVoucherFilename('« Le Château » (VIP) / Ngor', '2027-02-13'), 'Justificatif-salle-Le-Chateau-VIP-Ngor-2027-02-13.pdf');
        assert.equal(hallVoucherFilename('', 'n/a'), 'Justificatif-salle-salle.pdf');
        assert.equal(reservationRef(ID), '3F2A-91C0');
    });
});

describe('V. Rien plutôt que faux : Mes billets', () => {
    test('date et heure lues ; absentes ou illisibles → vide (plus de date du jour ni de « 20:00 »)', () => {
        assert.deepEqual(ticketDateTime('2026-12-05', '21:30:00'), { dateFormatted: '05 DÉC 2026', timeFormatted: '21:30' });
        assert.deepEqual(ticketDateTime(null, null), { dateFormatted: '', timeFormatted: '' });
        assert.deepEqual(ticketDateTime(undefined, ''), { dateFormatted: '', timeFormatted: '' });
        assert.deepEqual(ticketDateTime('pas une date', '25:99'), { dateFormatted: '', timeFormatted: '' });
        assert.deepEqual(ticketDateTime('2026-13-01', '08:00'), { dateFormatted: '', timeFormatted: '08:00' });
    });

    test('phrase « quand et où » sans morceau absent', () => {
        assert.equal(whenAndWhere({ dateFormatted: '05 DÉC 2026', timeFormatted: '21:30', venue: 'Grand Théâtre' }), '05 DÉC 2026 à 21:30, Grand Théâtre');
        assert.equal(whenAndWhere({ dateFormatted: '05 DÉC 2026', timeFormatted: '', venue: '' }), '05 DÉC 2026');
        assert.equal(whenAndWhere({ dateFormatted: '', timeFormatted: '21:30', venue: 'Grand Théâtre' }), '21:30, Grand Théâtre');
        assert.equal(whenAndWhere({ dateFormatted: '', timeFormatted: '', venue: '' }), '');
    });
});

describe('V. Rien plutôt que faux : carte', () => {
    const now = Date.parse('2026-11-25T12:00:00Z');
    const row = (extra: Partial<MapRow> = {}): MapRow => ({
        id: '11111111-1111-4111-8111-111111111111', title: 'Concert', status: 'PUBLIE', category: 'CONCERT', location: 'Corniche',
        city: 'Thiès', start_date: '2026-11-28', start_time: '20:00:00', end_date: '2026-11-28', end_time: '23:00:00',
        latitude: 14.69, longitude: -17.45, poster_color: '#14213d', poster_blur: null,
        partners: { commercial_name: 'Prod' }, ticket_categories: [], ...extra,
    });
    const q = (raw: string) => { const r = parseMapQuery(new URLSearchParams(raw)); assert.ok(r.ok); return r.query; };

    test('lieu et ville absents : rien (plus « Dakar, Sénégal » ni « DAKAR »)', () => {
        const e = toMapEntry(row({ location: null, city: null }), null, now);
        assert.ok(e);
        assert.equal(e.f.venue, '');
        assert.equal(e.f.city, null);
        assert.equal(toMapEntry(row(), null, now)?.f.city, 'THIÈS');
    });

    test('un événement sans ville n’est plus trouvé par le filtre « Dakar » ni par la recherche « dakar »', () => {
        const entries = [toMapEntry(row({ location: null, city: null }), null, now)!];
        assert.equal(selectMapEvents(entries, q('ville=Dakar'), new Date(now)).total, 0);
        assert.equal(selectMapEvents(entries, q('q=dakar'), new Date(now)).total, 0);
        assert.equal(selectMapEvents(entries, q(''), new Date(now)).total, 1, 'toujours sur la carte sans filtre');
    });
});

describe('G. Gardes sur le code', () => {
    test('valeurs inventées retirées (Mes billets, carte, carte billet)', () => {
        const tickets = code('app/api/tickets/route.ts');
        for (const s of ['Dakar, Sénégal', 'Catégorie inconnue', "'20:00'", "|| 'SEP'", ': new Date();']) assert.ok(!tickets.includes(s), `app/api/tickets/route.ts : ${s}`);
        const map = code('lib/events/map-data.ts');
        for (const s of ['Dakar, Sénégal', "'DAKAR'"]) assert.ok(!map.includes(s), `lib/events/map-data.ts : ${s}`);
        assert.ok(!code('components/tickets/TicketCard.tsx').includes('Fosse générale'), 'catégorie par défaut retirée');
    });

    test('route du justificatif : session, client seul (C6), lecture seule, sans indice', () => {
        const route = code('app/api/halls/reservations/[id]/pdf/route.ts');
        assert.match(route, /requireActiveSession\(req/);
        // Lot « Droits admin — A » (C6, modification signalée au rapport) : serverIsAdmin(…) → false, la route est au client seul
        assert.match(route, /hallVoucherSource\(session\.user\.id, false, id\)/);
        assert.doesNotMatch(route, /serverIsAdmin/, 'aucun passage d’administrateur par la route du client');
        assert.match(route, /notFound\('Réservation introuvable\.'/);
        const q = code('lib/halls/queries.ts');
        const fn = q.slice(q.indexOf('export async function hallVoucherSource'), q.indexOf('export async function clientReservation('));
        assert.match(fn, /if \(!viewerIsAdmin\) query = query\.eq\('client_id', viewerId\)/);
        for (const f of [route, fn, code('lib/halls/voucher-pdf.ts'), code('lib/pdf/pdf-document.ts')]) {
            assert.doesNotMatch(f, /\.(insert|update|upsert|delete)\(|\.rpc\(/, 'aucune écriture ni fonction de la base');
        }
    });

    test('page de la réservation : justificatif dès qu’un paiement est reçu, reçus des seuls paiements aboutis', () => {
        const page = code('components/halls/client/ReservationDetailView.tsx');
        assert.ok(page.includes('`/api/halls/reservations/${r.id}/pdf`'));
        assert.ok(page.includes('Télécharger mon justificatif'));
        assert.match(page, /r\.paidAmount > 0 && \(\s*<Button/);
        assert.ok(page.includes('href={`/recu/${x.paymentId}`}'));
        const q = code('lib/halls/queries.ts');
        assert.ok(q.includes("new Set(['SUCCESS', 'PARTIAL', 'REFUND_PENDING', 'REFUNDED'])"), 'mêmes statuts que payment_receipt');
        assert.match(q, /p\.is_platform_payment === true && RECEIPT_STATUSES\.has\(String\(p\.status\)\)/);
    });
});

describe('J. Justificatif : coupure des lignes', () => {
    test('jamais « 50 » en fin de ligne et « % » au début de la suivante', async () => {
        const { wrapText } = await import('../../lib/pdf/pdf-document');
        const text = 'Règle Modérée : remboursement total si vous annulez au moins 30 jours avant la date, 50 % jusqu’à 7 jours avant, rien ensuite.';
        for (let max = 20; max <= 100; max++) {
            const lines = wrapText(text, max);
            assert.equal(lines.join(' ').replace(/\u00a0/g, ' '), text, `max ${max} : texte recollé identique`);
            for (const line of lines) {
                assert.ok(!/^[%:;!?»]/.test(line.trim()), `max ${max} : « ${line} »`);
                assert.ok(line.length <= max, `max ${max} : ${line.length}`);
            }
        }
        assert.equal(wrapText('un deux trois', 7).join('|'), 'un deux|trois');
        assert.equal(wrapText('abcdefghij', 4).join('|'), 'abcd|efgh|ij');
    });
});

/**
 * Lot 13b — écrans de la mise en avant (sans base) : calendrier (jours de début possibles), mise en forme de la réponse
 * de promotion_partner_view (statuts, reçus, mention des jours offerts), accès des routes (organisateur : sa fiche
 * seulement ; super-administrateur : écriture avec identité confirmée et motif), mention « Sponsorisé » seule, aucun mot
 * technique sur les écrans de l'organisateur, entrée du menu de l'administration.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
    DAY_STATE_TEXT, daysLabel, firstPossibleStart, periodDays, promotionPartnerBody, startPossible, type PromotionDayView,
} from '../../lib/promotions/mise-en-avant-view';

const read = (p: string): string => readFileSync(p, 'utf8');
/** Code sans les commentaires (les textes affichés restent). */
const code = (p: string): string => read(p).replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

const cal = (states: string): PromotionDayView[] =>
    [...states].map((s, i) => ({ day: `2027-03-${String(i + 1).padStart(2, '0')}`, state: ({ L: 'LIBRE', C: 'COMPLET', D: 'DEJA', A: 'APRES' } as const)[s as 'L'] }));

describe('calendrier : jours de début possibles', () => {
    test('periodDays : jours consécutifs, passage de mois compris', () => {
        assert.deepEqual(periodDays('2027-02-27', 3), ['2027-02-27', '2027-02-28', '2027-03-01']);
        assert.deepEqual(periodDays('pas une date', 3), []);
    });
    test('startPossible : chaque jour de la période libre ; un jour complet, déjà pris ou après l’événement bloque', () => {
        const c = cal('LLCLLLDLLA');
        assert.equal(startPossible(c, '2027-03-01', 2), true);
        assert.equal(startPossible(c, '2027-03-01', 3), false, 'le 3 est complet');
        assert.equal(startPossible(c, '2027-03-04', 3), true);
        assert.equal(startPossible(c, '2027-03-05', 3), false, 'le 7 est déjà pris par cet événement');
        assert.equal(startPossible(c, '2027-03-08', 3), false, 'le 10 est après l’événement');
        assert.equal(startPossible(c, '2027-03-09', 3), false, 'période hors calendrier');
    });
    test('firstPossibleStart : premier début possible, à partir d’un jour (prolongation)', () => {
        const c = cal('LLCLLLDLLA');
        assert.equal(firstPossibleStart(c, 3), '2027-03-04');
        assert.equal(firstPossibleStart(c, 2, '2027-03-05'), '2027-03-05');
        assert.equal(firstPossibleStart(c, 7), null);
    });
    test('chaque état a son explication en clair', () => {
        assert.deepEqual(Object.keys(DAY_STATE_TEXT).sort(), ['APRES', 'COMPLET', 'DEJA', 'LIBRE']);
        assert.match(DAY_STATE_TEXT.COMPLET, /prises ce jour-là/);
        assert.equal(daysLabel(1), '1 jour');
        assert.equal(daysLabel(14), '14 jours');
    });
});

describe('réponse de promotion_partner_view mise en forme', () => {
    const today = '2027-03-10';
    const base = { today, max_slots: 5, plans: [{ id: 'p', days: 7, price: 10000 }], running: [], event: null };
    const order = (o: Record<string, unknown>) => ({ id: 'o', event_id: 'e', event_title: 'Soirée', days: 3, extra_days: 0, kind: 'PAYE', list_price: 5000, payment_id: 'y', payment_status: 'SUCCESS', ...o });

    test('statuts en clair, reçu seulement pour un paiement confirmé et non remboursé, offerte à 0', () => {
        const body = promotionPartnerBody({ ...base, orders: [
            order({ status: 'ACTIVE', start_day: '2027-03-09', end_day: '2027-03-11' }),
            order({ status: 'ACTIVE', start_day: '2027-03-12', end_day: '2027-03-14' }),
            order({ status: 'ACTIVE', start_day: '2027-03-01', end_day: '2027-03-03' }),
            order({ status: 'ACTIVE', start_day: '2027-03-09', end_day: '2027-03-11', stopped_code: 'EVENT_CANCELLED' }),
            order({ status: 'EN_ATTENTE', start_day: '2027-03-12', end_day: '2027-03-14', payment_status: 'PENDING' }),
            order({ status: 'LIBEREE', start_day: '2027-03-12', end_day: '2027-03-14', payment_status: 'FAILED' }),
            order({ status: 'REMBOURSEE', start_day: '2027-03-12', end_day: '2027-03-14', payment_status: 'REFUNDED' }),
            order({ status: 'ACTIVE', kind: 'OFFERT', list_price: 0, payment_id: null, payment_status: null, start_day: '2027-03-12', end_day: '2027-03-13' }),
        ] });
        assert.deepEqual(body.orders.map((o) => o.statusLabel), [
            'En cours', 'À venir', 'Terminée', 'Arrêtée : événement plus disponible', 'Paiement en attente', 'Paiement non abouti',
            'Remboursée en entier', 'À venir']);
        assert.deepEqual(body.orders.map((o) => o.receiptUrl), ['/recu/y', '/recu/y', '/recu/y', '/recu/y', null, null, null, null]);
        assert.deepEqual([body.orders[7].offered, body.orders[7].amount], [true, 0]);
        assert.deepEqual(body.plans, [{ id: 'p', days: 7, price: 10000, label: '7 jours' }]);
    });
    test('état de jour inconnu lu comme complet (jamais proposé par erreur)', () => {
        const body = promotionPartnerBody({ ...base, orders: [], event: { id: 'e', title: 'T', day: '2027-04-01', eligible: true, calendar: [{ day: '2027-03-11', state: 'BIZARRE' }] } });
        assert.deepEqual(body.event?.calendar, [{ day: '2027-03-11', state: 'COMPLET' }]);
    });
});

describe('accès des routes', () => {
    test('organisateur : session active, compte organisateur, identifiant d’événement vérifié, lecture par la fonction de sa fiche', () => {
        const src = code('app/api/partner/promotions/route.ts');
        assert.match(src, /requireActiveSession/);
        assert.match(src, /serverIsPartner/);
        assert.match(src, /promotion_partner_view/);
        assert.match(src, /user_id/);
        assert.ok(!/\.from\('promotion_orders'\)/.test(src), 'aucune lecture directe de la table');
    });
    test('super-administrateur : chaque écriture exige le garde en écriture, un schéma strict et un motif', () => {
        for (const r of ['forfait', 'emplacements', 'offrir', 'prolonger']) {
            const src = code(`app/api/admin/mise-en-avant/${r}/route.ts`);
            assert.match(src, /guardSubscriptionAdmin\(req, \{ write: true \}\)/, r);
            assert.match(src, /\.strict\(\)/, r);
            assert.match(src, /reason/, r);
        }
        assert.match(code('app/api/admin/mise-en-avant/route.ts'), /guardSubscriptionAdmin\(req, \{ write: false \}\)/);
    });
    test('menu de l’administration : « Mise en avant » réservé au super-administrateur', () => {
        const nav = read('components/layout/admin-nav.ts');
        const line = nav.split('\n').find((l) => l.includes("'/admin/mise-en-avant'"));
        assert.ok(line, 'entrée présente');
        assert.match(line!, /Mise en avant/);
        assert.match(line!, /isSuperAdmin ?/);
    });
});

describe('textes de l’organisateur et du public', () => {
    const screens = ['app/partner/mise-en-avant/page.tsx', 'app/partner/mise-en-avant/[id]/page.tsx', 'components/partner/events-list/PartnerEventCard.tsx'];
    test('aucun mot technique affiché (identifiant, slot, rang, webhook, statut brut)', () => {
        for (const f of screens) {
            const texts = [...code(f).matchAll(/>([^<>{}]*[A-Za-zÀ-ÿ][^<>{}]*)</g)].map((m) => m[1]).join(' | ');
            for (const w of [/\bslot/i, /\brang\b/i, /webhook/i, /\bPROMOTION\b/, /\bEN_ATTENTE\b/, /\bACTIVE\b/, /\buuid\b/i, /\bID\b/]) {
                assert.ok(!w.test(texts), `${f} : ${w}`);
            }
        }
    });
    test('mention publique « Sponsorisé » seule (accueil, explorer, à l’affiche), aucun « payant », « publicité », « annonce »', () => {
        for (const f of ['app/_accueil/HomeBanner.tsx', 'app/explore/ExploreView.tsx', 'app/_accueil/data.server.ts']) {
            const src = code(f);
            assert.match(src, /Sponsorisé/, f);
            assert.ok(!/payant|publicit|annonce/i.test(src.replace(/import[^;]+;/g, '')), f);
        }
    });
    test('règles de remboursement écrites telles que décidées', () => {
        const t = code('lib/legal/payment-terms.ts');
        assert.match(t, /Pas de remboursement une fois la période commencée, ni si l’événement est annulé ou retiré\./);
        assert.match(t, /si vous payez deux fois ou si la place n’était plus libre/);
        assert.match(t, /Vendu par Event Village\./);
    });
});

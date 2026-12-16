/**
 * Lot 13b — écrans de la mise en avant (sans base) : calendrier (jours de début possibles), mise en forme de la réponse
 * de promotion_partner_view (statuts, reçus, mention des jours offerts), accès des routes (organisateur : sa fiche
 * seulement ; super-administrateur : écriture avec identité confirmée et motif), mention « Sponsorisé » seule, aucun mot
 * technique sur les écrans de l'organisateur, entrée du menu de l'administration.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import {
    adminActionDetail, DAY_STATE_TEXT, daysLabel, firstPossibleStart, lowestPlanPrice, periodDays, planText, promotionPartnerBody,
    startPossible, type PromotionDayView,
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
        for (const f of ['app/_accueil/HomeBanner.tsx', 'app/explore/ExploreView.tsx', 'app/_accueil/PosterCard.tsx']) {
            const src = code(f);
            assert.match(src, /Sponsorisé/, f);
            assert.ok(!/payant|publicit|annonce/i.test(src.replace(/import[^;]+;/g, '')), f);
        }
    });
    // Accueil v3 : « Aussi à la une » et « Cette semaine » partagent une seule carte (PosterCard), qui porte la mention
    test('accueil v3 : chaque carte payée, et elle seule, porte « Sponsorisé » (Aussi à la une, Cette semaine)', () => {
        assert.match(code('app/_accueil/PosterCard.tsx'), /\{e\.sponsoredRank != null && <small className="ev-carte-sponsor">Sponsorisé<\/small>\}/);
        for (const f of ['app/_accueil/FeaturedList.tsx', 'app/_accueil/WeekList.tsx']) {
            const src = code(f);
            assert.match(src, /<PosterRow events=/, f);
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

/** Fichiers .ts/.tsx d'un dossier (récursif) ou le fichier lui-même. */
const filesOf = (p: string): string[] => statSync(p).isDirectory()
    ? readdirSync(p).flatMap((f) => filesOf(`${p}/${f}`))
    : (/\.(ts|tsx)$/.test(p) ? [p] : []);

describe('complément 1 : forfaits (nom, durée, ajout, retrait) et paiement', () => {
    test('libellé d’un forfait : sa durée, ou son nom suivi de la durée', () => {
        assert.equal(planText({ label: '7 jours', days: 7 }), '7 jours');
        assert.equal(planText({ label: 'Week-end', days: 3 }), 'Week-end (3 jours)');
        assert.equal(promotionPartnerBody({ plans: [{ id: 'a', days: 3, price: 4000, name: 'Week-end' }] }).plans[0].label, 'Week-end');
        assert.equal(promotionPartnerBody({ plans: [{ id: 'a', days: 1, price: 2000, name: '' }] }).plans[0].label, daysLabel(1));
    });
    test('journal : ajout, retrait et changements écrits en clair', () => {
        assert.match(adminActionDetail('FORFAIT_AJOUTE', null, { name: 'Week-end', days: 3, price: 4000, is_active: true }), /^Ajouté : « Week-end » \(3 jours, 4 000 F CFA\)$/);
        assert.match(adminActionDetail('FORFAIT_RETIRE', { name: 'Week-end', days: 3, price: 4000, is_active: false }, { removed: true }), /^Retiré : « Week-end »/);
        const d = adminActionDetail('FORFAIT', { name: '7 jours', days: 7, price: 10000, is_active: true }, { name: '7 jours', days: 6, price: 9000, is_active: true });
        assert.match(d, /durée/);
        assert.match(d, /prix/);
    });
    test('routes du super-administrateur : forfait (nom 2-40, durée 1-30, identifiant facultatif) et retrait', () => {
        const save = code('app/api/admin/mise-en-avant/forfait/route.ts');
        assert.match(save, /plan_id: z\.string\(\)[^\n]*\.optional\(\)/);
        assert.match(save, /days: z\.number\([\s\S]*?\.min\(1,[\s\S]*?\.max\(30,/);
        assert.match(save, /name: z\.string\(\)[^\n]*\.min\(2[^\n]*\.max\(40/);
        const remove = code('app/api/admin/mise-en-avant/forfait/retirer/route.ts');
        assert.match(remove, /guardSubscriptionAdmin\(req, \{ write: true \}\)/);
        assert.match(remove, /\.strict\(\)/);
        assert.match(remove, /reason/);
        assert.match(remove, /admin_promotion_plan_remove/);
    });
    test('paiement : la durée vue à l’écran est envoyée ; durée changée entre-temps : refus 409 « Forfait modifié »', () => {
        assert.match(code('app/partner/mise-en-avant/[id]/page.tsx'), /expectedDays=\{plan\.days\}/);
        assert.match(code('lib/payments/payment.service.ts'), /PROMOTION_PLAN_CHANGED: 409/);
        const svc = code('lib/payments/payment.service.ts');
        const promo = svc.slice(svc.indexOf("'promotion_payment_start'"), svc.indexOf('});', svc.indexOf("'promotion_payment_start'")));
        assert.match(promo, /expected_days: typeof input\.expectedDays === 'number'/, 'durée envoyée à promotion_payment_start');
        const sub = svc.slice(svc.indexOf("'subscription_payment_start'"), svc.indexOf('});', svc.indexOf("'subscription_payment_start'")));
        assert.ok(!/expected_days/.test(sub), 'pas de durée pour un abonnement');
        assert.match(code('components/payment/PaymentModal.tsx'), /Forfait modifié/);
    });
    test('jours retenus 15 minutes pendant un paiement (plus 60)', () => {
        const sql = ['supabase/migrations/20270206000002_l13b_mise_en_avant.sql', 'supabase/migrations/20270206000003_l13b_diffusion_admin.sql']
            .map((f) => read(f).replace(/--.*$/gm, '')).join('\n');
        assert.ok(sql.includes("interval '15 minutes'"));
        assert.ok(!sql.includes("interval '60 minutes'"));
        assert.ok(!/promotion_days[\s\S]{0,400}interval '1 hour'/.test(sql), 'aucun jour retenu une heure');
    });
});

describe('complément 2 : aucun prix de mise en avant en public', () => {
    // Pages publiques (accueil, Explorer, fiche, carte) et ce qu'elles lisent. EventForm.tsx (formulaire de
    // l'organisateur, sous /partner) est écarté : c'est lui qui porte la carte « Faites-la connaître ».
    const PUBLIC = ['app/page.tsx', 'app/_accueil', 'app/explore', 'app/events/[id]', 'components/explore', 'components/map',
        'components/event-page', 'components/events', 'app/api/events', 'lib/events'].flatMap(filesOf)
        .filter((f) => !f.endsWith('components/events/EventForm.tsx'));
    test('aucun forfait, prix, commande ou écran de mise en avant lu ou montré par une page publique', () => {
        assert.ok(PUBLIC.length > 30, 'pages publiques trouvées');
        for (const f of PUBLIC) {
            const src = read(f);
            for (const w of [/promotion_plans/, /promotion_orders/, /promotion_partner_view/, /promotion_admin_view/, /mise-en-avant-view/,
                /\/api\/partner\/promotions/, /\/api\/admin\/mise-en-avant/, /PromotionHint/, /lowestPlanPrice/, /\/partner\/mise-en-avant/]) {
                assert.ok(!w.test(src), `${f} : ${w}`);
            }
        }
    });
    test('le catalogue public ne reçoit que le rang du jour (un entier), jamais un prix', () => {
        const rd = code('lib/events/catalog-read.server.ts');
        assert.match(rd, /sponsored_rank:promotion_rank`/);
        assert.ok(!/promotion_plans|promotion_orders|amount|plan_/i.test(rd), 'aucun prix de mise en avant ni forfait');
        const sql = read('supabase/migrations/20270206000003_l13b_diffusion_admin.sql');
        const rank = sql.slice(sql.indexOf('CREATE OR REPLACE FUNCTION public.promotion_rank'), sql.indexOf('$$;', sql.indexOf('CREATE OR REPLACE FUNCTION public.promotion_rank')));
        assert.match(rank, /RETURNS integer/);
        assert.ok(!/price|amount|promotion_plans/.test(rank), 'le rang ne lit aucun prix');
    });
    test('la seule mention publique d’une mise en avant est « Sponsorisé »', () => {
        for (const f of PUBLIC.filter((x) => x.endsWith('.tsx'))) {
            const texts = [...code(f).matchAll(/>([^<>{}]*[A-Za-zÀ-ÿ][^<>{}]*)</g)].map((m) => m[1]).join(' | ');
            assert.ok(!/mise en avant|mis en avant|F CFA par jour|forfait/i.test(texts), f);
        }
    });
});

describe('complément 2 : carte « Faites-la connaître » à la dernière étape', () => {
    test('prix le plus bas des forfaits proposés ; sans forfait, aucune carte', () => {
        assert.equal(lowestPlanPrice([{ price: 10000 }, { price: 4000 }, { price: 18000 }]), 4000);
        assert.equal(lowestPlanPrice([]), null);
    });
    test('affichée sur l’écran « Vérifier » seulement, facultative, lien « Voir les formules » vers « Mettre en avant »', () => {
        const form = code('components/events/EventForm.tsx');
        assert.match(form, /\{onReview && <PromotionHint eventId=\{eventId\} \/>\}/);
        const hint = code('components/partner/PromotionHint.tsx');
        assert.match(hint, /Faites-la connaître/);
        assert.match(hint, /Mise en avant dès/);
        assert.match(hint, /Voir les formules/);
        assert.match(hint, /\/partner\/mise-en-avant\/\$\{eventId\}/);
        assert.match(hint, /lowestPlanPrice\(body\.plans\)/, 'prix réglé par le super-administrateur, jamais écrit en dur');
        assert.match(hint, /if \(price === null\) return null;/, 'aucune carte sans forfait ou en cas d’échec');
        assert.ok(!/disabled|required|preventDefault/.test(hint), 'ne bloque rien');
    });
});

describe('complément 2 : page publique des offres (réglage du super-administrateur)', () => {
    test('réglage en base : colonne vraie par défaut, fonction réservée au super-administrateur, motif et journal', () => {
        const sql = read('supabase/migrations/20270206000003_l13b_diffusion_admin.sql');
        assert.match(sql, /ADD COLUMN IF NOT EXISTS public_offers_visible boolean NOT NULL DEFAULT true/);
        const fn = sql.slice(sql.indexOf('CREATE OR REPLACE FUNCTION public.admin_offers_visibility_set'));
        assert.match(fn, /private\.subscription_admin_refusal\(p, true\)/);
        assert.match(fn, /REASON_REQUIRED/);
        assert.match(fn, /SUBSCRIPTION_PUBLIC_OFFERS_SET/);
        assert.match(fn, /REVOKE ALL ON FUNCTION public\.admin_offers_visibility_set\(jsonb\) FROM PUBLIC, anon, authenticated/);
    });
    test('route d’écriture : garde en écriture, schéma strict, motif ; interrupteur sur « Abonnements »', () => {
        const r = code('app/api/admin/subscriptions/public-offers/route.ts');
        assert.match(r, /guardSubscriptionAdmin\(req, \{ write: true \}\)/);
        assert.match(r, /\.strict\(\)/);
        assert.match(r, /reason: reasonField/);
        assert.match(r, /admin_offers_visibility_set/);
        assert.match(code('app/api/admin/subscriptions/route.ts'), /public_offers_visible: await publicOffersVisible\(\)/);
        assert.match(code('app/admin/abonnements/page.tsx'), /label="Page publique des offres visible"/);
    });
    test('coupée : /offres n’écrit aucune offre côté serveur, n’est pas indexée, offres lues par une route réservée aux organisateurs', () => {
        const page = code('app/offres/page.tsx');
        const hidden = page.slice(page.indexOf('if (!(await offersVisible()))'), page.indexOf('let plans'));
        assert.match(hidden, /<OffersGate \/>/);
        assert.ok(!/publicPlans|OffersView/.test(hidden), 'aucune offre rendue par le serveur');
        assert.ok(page.indexOf('if (!(await offersVisible()))') < page.indexOf('await publicPlans()'), 'le réglage est lu avant les offres');
        assert.match(page, /robots: \{ index: false, follow: false \}/);
        const gate = code('app/offres/OffersGate.tsx');
        assert.match(gate, /hasAnyRole\(\['PARTENAIRE', 'ADMIN', 'SUPERADMIN'\]\)/);
        assert.match(gate, /\/api\/partner\/offres/);
        assert.match(gate, /Page réservée aux organisateurs/);
        const api = code('app/api/partner/offres/route.ts');
        assert.match(api, /requireActiveSession/);
        assert.match(api, /serverIsPartner/);
        assert.match(code('lib/subscriptions/offers-visibility.server.ts'), /public_offers_visible !== false/);
    });
    test('aucune page publique ne lie /offres', () => {
        const all = ['app', 'components', 'lib'].flatMap(filesOf)
            .filter((f) => !f.startsWith('app/offres/') && !f.startsWith('app/admin/') && !f.startsWith('app/partner/') && !f.startsWith('app/api/'));
        for (const f of all) assert.ok(!/["'`]\/offres["'`?#]/.test(code(f)), f);
    });
});

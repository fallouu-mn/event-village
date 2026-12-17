/**
 * Lot « Finitions » — contrôles sans base : rangée de catégories de l'accueil (vide absente, même cache),
 * effet circulaire du thème (absent en mouvement réduit, puissance requise, aucun saut), types de notification
 * des avis (cloche et push seulement), bilan de mise en avant (mise en forme), présence des règles en base.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { homeSections } from '../../lib/events/catalog-home';
import { homeCategories } from '../../lib/events/home-categories';
import { CATEGORIES_D_ORIGINE, categorySection, originale } from '../helpers/categories-evenement';
import { themeCircleCapable } from '../../components/ui/ThemeToggle';
import { NOTIFICATION_CATALOG as CATALOG } from '../../lib/notifications/catalog';
import { promotionSalesReport } from '../../lib/promotions/mise-en-avant-view';

const read = (rel: string): string => fs.readFileSync(path.resolve(process.cwd(), rel), 'utf8');

describe('lot « Finitions » — rangée de catégories', () => {
    test('seules les catégories avec des sorties à venir sont là ; une catégorie vide est absente', () => {
        const now = new Date('2026-12-20T12:00:00Z');
        const mk = (id: string, category: string, endsAt: string) => ({
            id, category, startsAt: '2026-12-25T20:00:00Z', endsAt,
            title: id, venue: 'Lieu', subtitle: null, city: 'Dakar', price: 1000,
        });
        const sections = homeSections([
            mk('a', 'CONCERT', '2026-12-26T00:00:00Z'),
            mk('b', 'CONCERT', '2026-12-26T00:00:00Z'),
            mk('c', 'FOOD', '2026-12-26T00:00:00Z'),
            mk('d', 'FESTIVAL', '2026-12-19T00:00:00Z'), // terminée : ne compte pas
        ], now, CATEGORIES_D_ORIGINE);
        assert.deepEqual(sections.byCategory.map((c) => [c.id, c.total]), [['CONCERT', 2], ['FOOD', 1]]);
    });

    // Accueil v3 : ronds (option 3) ; la liste est isolée dans lib/events/home-categories.ts, le défilement dans accueil.css ;
    // la photo d'un rond n'est plus jamais prioritaire (le premier écran commence par une affiche ou le bandeau de marque)
    test('la rangée défile au doigt et mène à Explorer déjà filtré, sans lecture de plus (sections déjà lues)', () => {
        const row = read('app/_accueil/CategoryRow.tsx');
        assert.match(row, /<ul className="ev-ronds no-scrollbar">/);
        assert.match(read('app/_accueil/accueil.css'), /\.ev-rangee,\n\.ev-ronds \{[^}]*overflow-x: auto;[^}]*scroll-snap-type: x proximity;/, 'défilement horizontal');
        const list = homeCategories([categorySection(originale('CONCERT'), 2), categorySection(originale('FOOD'), 0)]);
        assert.deepEqual(list.map((c) => [c.id, c.href]), [['CONCERT', '/explore?categorie=CONCERT']], 'lien Explorer filtré, catégories vides absentes');
        assert.match(read('app/page.tsx'), /<CategoryRow categories=\{data\.sections\.byCategory\} \/>/, 'rangée des catégories (données du cache de l’accueil)');
        assert.doesNotMatch(row, /supabase|rpc\(|fetch\(|priority/, 'aucune lecture supplémentaire, aucune photo prioritaire');
        assert.doesNotMatch(read('lib/events/home-categories.ts'), /supabase|rpc\(|fetch\(/);
    });
});

describe('lot « Finitions » — effet « Telegram » du thème', () => {
    const src = read('components/ui/ThemeToggle.tsx');
    const css = read('app/globals.css');

    test('cercle seulement sur un appareil assez puissant', () => {
        assert.equal(themeCircleCapable({ hardwareConcurrency: 8, deviceMemory: 8 }), true);
        assert.equal(themeCircleCapable({ hardwareConcurrency: 8 }), true, 'mémoire inconnue : les cœurs suffisent');
        assert.equal(themeCircleCapable({ hardwareConcurrency: 4, deviceMemory: 4 }), true);
        assert.equal(themeCircleCapable({ hardwareConcurrency: 2, deviceMemory: 8 }), false, 'peu de cœurs : fondu actuel');
        assert.equal(themeCircleCapable({ hardwareConcurrency: 8, deviceMemory: 2 }), false, 'peu de mémoire : fondu actuel');
        assert.equal(themeCircleCapable({}), false, 'rien de connu : fondu actuel');
    });

    test('effet absent en mouvement réduit et sans l’API View Transitions ; éclipse inchangée', () => {
        assert.match(src, /typeof doc\.startViewTransition !== 'function' \|\| window\.matchMedia\('\(prefers-reduced-motion: reduce\)'\)\.matches/);
        assert.match(src, /themeCircleCapable\(navigator\)/, 'garde de puissance avant le cercle');
        assert.match(css, /@keyframes ev-theme-circle \{[\s\S]*?clip-path: circle\(0px at var\(--ev-theme-x, 50%\) var\(--ev-theme-y, 50%\)\);[\s\S]*?clip-path: circle\(var\(--ev-theme-r, 150vmax\) at var\(--ev-theme-x, 50%\) var\(--ev-theme-y, 50%\)\);/);
        assert.match(css, /html\.ev-theme-circle::view-transition-new\(root\) \{\s*animation: ev-theme-circle 500ms var\(--ease-standard\);/);
        // Le fondu actuel reste le repli, et la règle générale coupe tout en mouvement réduit.
        assert.match(css, /html\.ev-theme-switching::view-transition-old\(root\),\s*html\.ev-theme-switching::view-transition-new\(root\) \{\s*animation-duration: 250ms;/);
        assert.match(css, /@media \(prefers-reduced-motion: reduce\) \{[\s\S]*?::view-transition-new\(\*\) \{\s*animation: none !important;/);
        // L'éclipse du bouton ne change pas (transitions de l'icône intactes) et rien ne retarde le premier affichage.
        assert.match(css, /transition: transform 450ms cubic-bezier\(0\.65, 0, 0\.35, 1\), opacity 300ms var\(--ease-standard\);/);
        assert.doesNotMatch(src, /useEffect|useState/, 'aucun effet au chargement : le cercle ne se joue qu’au toucher');
    });
});

describe('lot « Finitions » — notifications des avis (cloche et push seulement)', () => {
    test('invitation et réponse : IN_APP et PUSH, jamais SMS ni e-mail, lien vers la bonne page', () => {
        const invite = CATALOG.VENUE_REVIEW_INVITE;
        assert.deepEqual([...invite.channels].sort(), ['IN_APP', 'PUSH']);
        assert.equal(invite.sms, undefined);
        assert.equal(invite.email, undefined);
        assert.match(invite.link!(invite.sample as never), /^\/avis-lieu\/TABLE\/[0-9a-f-]{36}$/);
        assert.match(invite.inApp!(invite.sample as never).content, /Le Grand Bleu/);

        const reply = CATALOG.REVIEW_REPLY_RECEIVED;
        assert.deepEqual([...reply.channels].sort(), ['IN_APP', 'PUSH']);
        assert.equal(reply.sms, undefined);
        assert.equal(reply.email, undefined);
        assert.match(reply.link!(reply.sample as never), /^\/tables\/[0-9a-f-]{36}$/);
        assert.match(reply.inApp!(reply.sample as never).title, /Réponse à votre avis/);
    });
});

describe('lot « Finitions » — bilan de mise en avant', () => {
    test('mise en forme : montants lus tels quels, au franc près', () => {
        const rows = promotionSalesReport({
            ok: true,
            items: [{ order_id: 'o1', tickets_during: 12, amount_during: 35000.5, tickets_before: 3, amount_before: 9000 }],
        });
        assert.deepEqual(rows, [{ orderId: 'o1', ticketsDuring: 12, amountDuring: 35000.5, ticketsBefore: 3, amountBefore: 9000 }]);
        assert.deepEqual(promotionSalesReport({ ok: false }), []);
        assert.deepEqual(promotionSalesReport(null), []);
    });

    test('règles en base : même durée avant, billets vendus hors invitations, périodes de l’ordre', () => {
        const sql = read('supabase/migrations/20270224000003_lfin_bilan_mise_en_avant.sql');
        assert.match(sql, /t\.status IN \('VALIDE', 'UTILISE'\)/);
        assert.match(sql, /t\.sale_channel IS DISTINCT FROM 'INVITATION'/);
        assert.match(sql, /po\.start_day - \(po\.end_day - po\.start_day \+ 1\)/, 'la même durée juste avant');
        assert.match(sql, /po\.status = 'ACTIVE'/);
    });
});

describe('lot « Finitions » — règles des avis en base', () => {
    const schema = read('supabase/migrations/20270224000001_lfin_avis_schema.sql');
    const fns = read('supabase/migrations/20270224000002_lfin_avis_fonctions.sql');

    test('un avis par réservation ou commande (index uniques partiels), une réponse par avis', () => {
        for (const idx of ['uq_venue_reviews_hall_reservation', 'uq_venue_reviews_table_reservation', 'uq_venue_reviews_order', 'uq_review_replies_partner_review', 'uq_review_replies_venue_review']) {
            assert.match(schema, new RegExp(idx), idx);
        }
        assert.match(schema, /rating BETWEEN 1 AND 5/);
        assert.match(schema, /char_length\(comment\) <= 500/);
    });

    test('honoré = payée et passée (salle), venu (table), remise (commande) ; 90 jours ; réponse 48 heures', () => {
        assert.match(fns, /booking_state IN \('ACOMPTE_PAYE', 'PAYEE'\)/);
        assert.match(fns, /booking_state = 'ARRIVEE'/);
        assert.match(fns, /order_state = 'REMISE'/);
        assert.match(fns, /interval '90 days'/);
        assert.match(fns, /now\(\) >= v_rep\.created_at \+ interval '48 hours'/);
        assert.match(fns, /'NOT_HELD'/);
    });

    test('tables classées au registre des gardes (non-argent)', () => {
        const reg = read('tests/helpers/registres-gardes.ts');
        assert.match(reg, /public\.venue_reviews/);
        assert.match(reg, /public\.review_replies/);
        assert.match(reg, /docs\/finitions-rapport\.md/);
    });
});

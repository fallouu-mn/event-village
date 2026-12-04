/**
 * Contre-vérification du lot 13b — affichage, sans base. VERT = attaque bloquée.
 *  - Explorer, ordre par défaut : la tournée des sponsorisées change chaque minute ; deux pages lues à une minute d'écart
 *    ne donnent ni doublon ni oubli (les sponsorisées, 10 au plus, tiennent dans la première page de 12) ; filtres
 *    respectés (une sponsorisée hors filtre n'apparaît pas) ; tri par prix intact (aucune sponsorisée remontée) ;
 *  - bandeau : sponsorisées seules s'il y en a une montrable ; complète, passée ou sans billet en vente : bandeau
 *    automatique ; jamais « prioritaire » pour une sortie sans rang ;
 *  - avis de remboursement d'un paiement sans événement (mise en avant, abonnement) : jamais « billet ».
 */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { applyCatalogFilters, EXPLORE_PAGE_SIZE, NO_FILTERS, paginate, type CatalogFilterState } from '../../lib/events/catalog-filters';
import { homeBanner, HOME_BANNER_SPONSORED_MAX, sponsoredOf } from '../../lib/events/home-banner';
import { NOTIFICATION_CATALOG } from '../../lib/notifications/catalog';

const NOW = new Date('2027-03-01T10:00:00Z');
const HOUR = 3_600_000;

interface Ev {
    id: string; title: string; venue: string; subtitle: string | null; city: string | null; category: string | null;
    price: number | null; startsAt: string; endsAt: string; imageUrl: string | null; stock: 'SOLD_OUT' | 'LOW' | null; sponsoredRank?: number;
}

function ev(i: number, over: Partial<Ev> = {}): Ev {
    const start = NOW.getTime() + (i + 1) * 6 * HOUR;
    return {
        id: `e${String(i).padStart(2, '0')}`, title: `Sortie ${i}`, venue: 'Salle', subtitle: null, city: i % 2 === 0 ? 'Dakar' : 'Thiès', category: 'CONCERT',
        price: 1000 + ((i * 7919) % 50) * 100, startsAt: new Date(start).toISOString(), endsAt: new Date(start + 3 * HOUR).toISOString(),
        imageUrl: '/affiche.jpg', stock: null, ...over,
    };
}

/** Catalogue de 40 sorties dont 10 sponsorisées (rangs tournés de `minute` crans, comme promotion_rank). */
function catalog(minute: number): Ev[] {
    const sponsored = [3, 7, 11, 15, 19, 23, 27, 31, 35, 39];
    return Array.from({ length: 40 }, (_, i) => {
        const pos = sponsored.indexOf(i);
        return pos < 0 ? ev(i) : ev(i, { sponsoredRank: (((pos - minute) % 10) + 10) % 10 });
    });
}

const ids = (xs: readonly Ev[]) => xs.map((x) => x.id);

describe('Explorer : sponsorisées d’abord, pagination juste malgré la tournée', () => {
    test('les sponsorisées (10 au plus) tiennent dans la première page', () => {
        assert.ok(HOME_BANNER_SPONSORED_MAX <= EXPLORE_PAGE_SIZE, `${HOME_BANNER_SPONSORED_MAX} sponsorisées au plus, pages de ${EXPLORE_PAGE_SIZE}`);
    });

    test('page 1 lue à la minute m, page 2 à la minute m + 1 : ni doublon ni oubli', () => {
        for (let m = 0; m < 10; m++) {
            const p1 = paginate(applyCatalogFilters(catalog(m), NO_FILTERS, NOW), 1).shown;
            const later = applyCatalogFilters(catalog(m + 1), { ...NO_FILTERS, page: 2 }, NOW);
            const p2 = paginate(later, 2).shown.slice(EXPLORE_PAGE_SIZE);
            const p3 = paginate(later, 4).shown.slice(2 * EXPLORE_PAGE_SIZE);
            const seen = [...ids(p1), ...ids(p2), ...ids(p3)];
            assert.equal(new Set(seen).size, seen.length, `doublon à la minute ${m}`);
            assert.deepEqual([...seen].sort(), ids(catalog(0)).sort(), `oubli à la minute ${m}`);
            assert.deepEqual(p1.slice(0, 10).map((x) => x.sponsoredRank), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 'sponsorisées d’abord, dans leur rang');
        }
    });

    test('filtres respectés : une sponsorisée hors filtre n’apparaît pas ; tri par prix intact', () => {
        const thies: CatalogFilterState = { ...NO_FILTERS, ville: 'Thiès' };
        const out = applyCatalogFilters(catalog(0), thies, NOW);
        assert.ok(out.every((x) => x.city === 'Thiès'), 'ville respectée');
        assert.ok(out.length > 0 && out[0].sponsoredRank !== undefined, 'sponsorisées de la ville d’abord');
        const byPrice = applyCatalogFilters(catalog(0), { ...NO_FILTERS, tri: 'prix' }, NOW);
        for (let i = 1; i < byPrice.length; i++) assert.ok((byPrice[i - 1].price ?? Infinity) <= (byPrice[i].price ?? Infinity), `prix croissant (${i})`);
    });
});

describe('Bandeau : sponsorisées seules, sinon automatique', () => {
    test('une sponsorisée montrable : elle seule ; complète, passée ou sans prix : bandeau automatique', () => {
        const one = [ev(0), ev(1, { sponsoredRank: 0 }), ev(2), ev(3)];
        const slides = homeBanner(one, NOW, sponsoredOf(one));
        assert.deepEqual(slides.map((s) => [s.event.id, s.source]), [['e01', 'prioritaire']]);
        for (const bad of [{ stock: 'SOLD_OUT' as const }, { startsAt: new Date(NOW.getTime() - HOUR).toISOString() }, { price: null }]) {
            const cat = [ev(0), ev(1, { sponsoredRank: 0, ...bad }), ev(2)];
            const auto = homeBanner(cat, NOW, sponsoredOf(cat));
            assert.ok(auto.length > 0 && auto.every((s) => s.source === 'auto'), `automatique (${JSON.stringify(bad)})`);
        }
        const none = [ev(0), ev(1), ev(2)];
        assert.ok(homeBanner(none, NOW, sponsoredOf(none)).every((s) => s.source === 'auto'), 'aucune sortie sans rang marquée « prioritaire »');
    });
});

describe('Avis de remboursement d’un paiement sans événement (mise en avant remboursée)', () => {
    test('ni la cloche ni le SMS ne parlent de billet', () => {
        const t = NOTIFICATION_CATALOG.PAYMENT_REFUND_STARTED;
        const d = { payment_id: '00000000-0000-4000-8000-000000000001', cashout_id: '00000000-0000-4000-8000-000000000002', amount: 5000, operator: 'WAVE' };
        const inApp = t.inApp!(d as never);
        const sms = t.sms!(d as never, { appUrl: 'https://app.eventvillage.sn' } as never);
        assert.doesNotMatch(`${inApp.title} ${inApp.content}`, /billet/i, inApp.content);
        assert.doesNotMatch(sms, /billet/i, sms);
        assert.match(inApp.content, /rembours/i);
        assert.match(sms, /rembours/i);
    });
});

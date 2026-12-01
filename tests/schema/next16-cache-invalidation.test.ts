/**
 * Lot « Next 16 » (complément, carte B « arrêt de vente d'une catégorie », runs 918 et 962) — une relecture du catalogue
 * commencée AVANT l'écriture d'une partenaire et mise en cache APRÈS l'invalidation ne doit jamais être servie.
 *
 * Le cache de Next n'existe pas hors de son serveur : ce test emploie un cache qui applique la règle de Next 16.4.6, lue
 * dans son code :
 *  - une entrée est datée au moment de son ÉCRITURE dans le cache (`lastModified: Date.now()`,
 *    next/dist/server/lib/incremental-cache/file-system-cache.js) ;
 *  - une étiquette invalidée avec `{ expire: 0 }` ne périme que les entrées écrites AVANT l'invalidation
 *    (`expiredAt <= now && expiredAt > lastModified`, tags-manifest.external.js).
 * Il rejoue la course : (1) une page relit le catalogue (prix 4 500) ; (2) la partenaire arrête la vente et l'invalidation
 * passe ; (3) la relecture de la page se termine et s'écrit dans le cache ; (4) l'Explorer est relu.
 *  - sans la garde (unstable_cache seul) : l'ancien prix est servi (cause du défaut, prouvée) ;
 *  - avec la garde (lib/cache/invalidation-safe-cache.server.ts) : le prix retiré est servi, et le cache ne relit la base
 *    qu'une fois de plus.
 * Puis : le cas sans course reste servi du cache (aucune lecture en trop), et le catalogue et la carte emploient la garde.
 */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { invalidationSafeCache, noteTagInvalidated, type CacheFactory } from '../../lib/cache/invalidation-safe-cache.server';

const ROOT = process.cwd();
const read = (rel: string): string => fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/\r\n/g, '\n');

/** Cache de données à la règle de Next 16.4.6 (voir l'en-tête), horloge strictement croissante. */
function nextLikeCache() {
    let clock = 0;
    const tick = () => (clock += 1);
    const entries = new Map<string, { body: string; lastModified: number; tags: string[] }>();
    const expiredAt = new Map<string, number>();
    const expired = (tags: string[], lastModified: number) => tags.some((t) => {
        const at = expiredAt.get(t);
        return at !== undefined && at <= clock && at > lastModified;
    });
    const factory: CacheFactory = (fn, keyParts, options) => async (...args) => {
        const key = JSON.stringify([keyParts, args]);
        const hit = entries.get(key);
        if (hit && !expired(hit.tags, hit.lastModified)) return JSON.parse(hit.body);
        const result = await fn(...args);
        entries.set(key, { body: JSON.stringify(result), lastModified: tick(), tags: options.tags });
        return result;
    };
    return {
        factory,
        /** revalidateTag(tag, { expire: 0 }) */
        revalidateTag: (tag: string) => { expiredAt.set(tag, tick()); },
    };
}

/** Base simulée : un prix, et une lecture dont la réponse peut être retenue (gros catalogue, serveur chargé). */
function fakeDb() {
    const db = { price: 4500 as number | null, reads: 0 };
    let hold: Promise<void> | null = null;
    let release: () => void = () => undefined;
    return {
        db,
        holdNextRead() { hold = new Promise<void>((r) => { release = r; }); },
        release: () => release(),
        async read(): Promise<{ price: number | null }> {
            db.reads += 1;
            const seen = db.price; // la base répond avec l'état du moment…
            const h = hold;
            hold = null;
            if (h) await h; // …mais la réponse arrive plus tard
            return { price: seen };
        },
    };
}

/** Rejoue la course ; rend le prix rendu à la page dont la relecture a croisé l'écriture, puis celui de l'Explorer relu. */
async function race(cached: () => Promise<{ price: number | null }>, base: ReturnType<typeof fakeDb>, invalidate: () => void) {
    base.holdNextRead();
    const pageRender = cached(); // (1) relecture d'une page, réponse retenue
    await new Promise((r) => setImmediate(r));
    base.db.price = null; // (2) arrêt de vente écrit en base…
    invalidate(); // …puis invalidation (après l'écriture réussie)
    base.release(); // (3) la relecture se termine et s'écrit dans le cache
    const render = (await pageRender).price;
    return { render, served: (await cached()).price }; // (4) Explorer relu
}

describe('cache public : jamais une lecture antérieure à la dernière invalidation', () => {
    test('cause : avec le cache de Next seul, l’ancien prix reste servi après l’invalidation', async () => {
        const cache = nextLikeCache();
        const base = fakeDb();
        const cached = cache.factory(() => base.read(), ['course-sans-garde'], { revalidate: 60, tags: ['course-sans-garde'] });
        const { render, served } = await race(cached, base, () => cache.revalidateTag('course-sans-garde'));
        assert.equal(render, 4500, 'la relecture commencée avant l’écriture voit l’ancien prix');
        assert.equal(served, 4500, 'défaut reproduit : prix servi alors que la vente est arrêtée');
        assert.equal(base.db.reads, 1, 'aucune relecture : l’entrée écrite après l’invalidation passe pour fraîche');
    });

    test('correctif : avec la garde, le prix retiré est servi dès la lecture suivante (une seule lecture de plus)', async () => {
        const cache = nextLikeCache();
        const base = fakeDb();
        const tag = 'course-avec-garde';
        const cached = invalidationSafeCache(() => base.read(), ['course-avec-garde', 'v1'], { revalidate: 60, tags: [tag] }, cache.factory);
        const { render, served } = await race(cached, base, () => { noteTagInvalidated(tag); cache.revalidateTag(tag); });
        // La page dont la relecture a croisé l'écriture est corrigée elle aussi (la garde juge la valeur à son retour)
        assert.equal(render, null, 'page en cours : prix retiré');
        assert.equal(served, null, 'Explorer relu : prix retiré');
        assert.equal(base.db.reads, 2, 'la relecture de rattrapage est la seule lecture en plus');
        assert.equal((await cached()).price, null, 'lecture suivante : servie du cache');
        assert.equal(base.db.reads, 2, 'sans relire la base');
    });

    test('sans course : la valeur reste servie du cache ; une invalidation ordinaire relit une fois', async () => {
        const cache = nextLikeCache();
        const base = fakeDb();
        const tag = 'sans-course';
        const cached = invalidationSafeCache(() => base.read(), ['sans-course', 'v1'], { revalidate: 60, tags: [tag] }, cache.factory);
        assert.equal((await cached()).price, 4500);
        assert.equal((await cached()).price, 4500);
        assert.equal(base.db.reads, 1, 'servie du cache');
        base.db.price = 3000;
        noteTagInvalidated(tag);
        cache.revalidateTag(tag);
        assert.equal((await cached()).price, 3000);
        assert.equal((await cached()).price, 3000);
        assert.equal(base.db.reads, 2, 'une seule relecture après l’invalidation');
    });

    test('l’invalidation avance le compteur AVANT revalidateTag ; le catalogue et la carte emploient la garde', () => {
        const pub = read('lib/events/public-cache.server.ts');
        assert.match(pub, /tag: \(t\) => \{\n\s*noteTagInvalidated\(t\);\n\s*revalidateTag\(t, \{ expire: 0 \}\);\n\s*\}/);
        assert.match(read('lib/events/catalog-cache.server.ts'),
            /const cachedRead = invalidationSafeCache\(readCatalogEvents, \['catalogue-public', 'v3'\], \{ revalidate: PUBLIC_REVALIDATE_SECONDS, tags: \['catalogue-public'\] \}\);/);
        assert.match(read('lib/events/map-data.server.ts'),
            /const cachedRead = invalidationSafeCache\(readMapEntries, \['carte-publique', 'v2'\], \{ revalidate: PUBLIC_REVALIDATE_SECONDS, tags: \['catalogue-public'\] \}\);/);
        const guard = read('lib/cache/invalidation-safe-cache.server.ts');
        const stamped = guard.slice(guard.indexOf('const stamped = async'), guard.indexOf('const cached = cache('));
        assert.ok(stamped.indexOf('tagGenerations(options.tags)') < stamped.indexOf('await read(...args)'), 'compteurs lus avant la base');
    });
});

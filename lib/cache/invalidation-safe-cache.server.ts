import { unstable_cache } from 'next/cache';

/**
 * Lot « Next 16 » (complément : carte B, « arrêt de vente d'une catégorie », prix encore affiché sur l'Explorer après 65 s,
 * runs 918 et 962) — cache de données (`unstable_cache`) qui ne sert jamais une valeur lue AVANT la dernière invalidation
 * de ses étiquettes.
 *
 * Cause du défaut. Next date une entrée de son cache au moment où elle est ÉCRITE dans le cache, pas au moment où la base a
 * été lue : une étiquette invalidée par `revalidateTag` ne périme que les entrées écrites avant l'invalidation
 * (`areTagsExpired(tags, lastModified)`, next/dist/server/lib/incremental-cache/tags-manifest.external.js, et
 * `lastModified: Date.now()` à l'écriture, file-system-cache.js). Une relecture du catalogue commencée par une autre page
 * AVANT l'écriture de la partenaire (accueil, Explorer : nombreuses pages rendues en même temps au début du job responsive)
 * et écrite dans le cache APRÈS l'invalidation passe donc pour fraîche, avec l'ancien prix, pour toute la durée du cache
 * (60 s), plus le temps de la relecture suivante. D'où un retard nul dans 50 runs sur 52 (22 à 482 ms) et supérieur à 65 s
 * dans les deux autres, jamais entre les deux.
 *
 * Correctif. Chaque invalidation d'une étiquette par ce serveur augmente un compteur (`noteTagInvalidated`, appelé par
 * lib/events/public-cache.server.ts juste AVANT `revalidateTag`, donc après l'écriture en base). La valeur mise en cache
 * porte les compteurs de ses étiquettes lus au DÉBUT de la lecture en base. À la lecture du cache, une valeur dont les
 * compteurs sont plus anciens que ceux d'aujourd'hui a été lue avant une invalidation : elle n'est pas servie ; une entrée
 * propre aux compteurs d'aujourd'hui (clé distincte, mêmes étiquettes, même durée) est lue à la place. Toute lecture
 * commencée après l'invalidation voit l'écriture : aucune attente, aucun délai fixe.
 *
 * Portée : les compteurs sont ceux de ce processus (globalThis, partagé par les routes et les pages d'un même serveur, comme
 * l'état des étiquettes de Next lui-même) ; une valeur écrite par un autre processus est jugée par l'invalidation de Next
 * seule, comme avant. Aucune donnée de la requête n'entre dans les clés (aucune clé de cache par requête).
 */
const STATE_KEY = Symbol.for('event-village.invalidation-safe-cache');

interface CacheGuardState {
    /** Processus qui a écrit la valeur : seuls ses propres compteurs ont un sens. */
    boot: string;
    generations: Map<string, number>;
}

function guardState(): CacheGuardState {
    const g = globalThis as unknown as Record<symbol, CacheGuardState | undefined>;
    let state = g[STATE_KEY];
    if (!state) {
        state = { boot: globalThis.crypto.randomUUID(), generations: new Map() };
        g[STATE_KEY] = state;
    }
    return state;
}

/** À appeler juste avant `revalidateTag(tag, …)`, après l'écriture réussie en base. */
export function noteTagInvalidated(tag: string): void {
    const { generations } = guardState();
    generations.set(tag, (generations.get(tag) ?? 0) + 1);
}

/** Compteurs des étiquettes, dans l'ordre donné (« 3.0.1 »). */
export function tagGenerations(tags: readonly string[]): string {
    const { generations } = guardState();
    return tags.map((t) => String(generations.get(t) ?? 0)).join('.');
}

interface Stamped<T> {
    boot: string;
    generations: string;
    value: T;
}

export interface InvalidationSafeCacheOptions {
    revalidate: number;
    tags: string[];
}

/** Forme d'`unstable_cache` employée ici. */
export type CacheFactory = <A extends unknown[], R>(
    fn: (...args: A) => Promise<R>,
    keyParts: string[],
    options: InvalidationSafeCacheOptions,
) => (...args: A) => Promise<R>;

/**
 * Comme `unstable_cache(read, keyParts, options)`, sans jamais servir une valeur lue avant la dernière invalidation de
 * `options.tags` par ce serveur. La forme des entrées change : `keyParts` doit porter une version nouvelle.
 */
export function invalidationSafeCache<A extends unknown[], T>(
    read: (...args: A) => Promise<T>,
    keyParts: string[],
    options: InvalidationSafeCacheOptions,
    // Cache de données employé : celui de Next ; tests/schema/next16-cache-invalidation.test.ts y substitue un cache qui
    // applique la même règle que Next (date d'écriture comparée à l'invalidation), sans serveur
    cache: CacheFactory = unstable_cache as unknown as CacheFactory,
): (...args: A) => Promise<T> {
    const stamped = async (...args: A): Promise<Stamped<T>> => {
        // Compteurs lus AVANT la base : une invalidation pendant la lecture rend la valeur plus ancienne qu'eux
        const generations = tagGenerations(options.tags);
        return { boot: guardState().boot, generations, value: await read(...args) };
    };
    const cached = cache(stamped, keyParts, options);
    return async (...args: A): Promise<T> => {
        const entry = await cached(...args);
        const { boot } = guardState();
        const now = tagGenerations(options.tags);
        if (entry.boot !== boot || entry.generations === now) return entry.value;
        // Valeur lue avant la dernière invalidation et écrite après : entrée des compteurs d'aujourd'hui
        const fresh = cache(stamped, [...keyParts, 'apres-invalidation', boot, now], options);
        return (await fresh(...args)).value;
    };
}

/**
 * Lot « Ajustements du cahier des charges » (décision de Fallou du 05/12, point 1) — réglage « Abonnement obligatoire »
 * (subscription_settings.subscription_required), COUPÉ par défaut. Les suites qui vérifient le blocage du lot 13a-1 (fin de
 * l'essai ou de l'offre, limites) l'activent pendant leur passage puis remettent la valeur lue au départ : les suites d'un
 * même lot de CI tournent l'une après l'autre sur la même base.
 * Écriture directe en SQL local (writeLocal), jamais par une route : le chemin du super-administrateur a sa propre suite
 * (tests/parcours/cdc-ajustements.test.ts).
 */
import assert from 'node:assert/strict';
import { inspect, writeLocal } from './db';

export async function subscriptionRequired(): Promise<boolean> {
    return inspect(async (db) => {
        const { rows } = await db.query<{ v: boolean }>('SELECT subscription_required AS v FROM public.subscription_settings WHERE id');
        assert.equal(rows.length, 1, 'réglage des abonnements absent');
        return rows[0].v;
    });
}

export async function setSubscriptionRequired(value: boolean): Promise<void> {
    await writeLocal(async (db) => {
        const { rowCount } = await db.query('UPDATE public.subscription_settings SET subscription_required = $1 WHERE id', [value]);
        assert.equal(rowCount, 1, 'réglage des abonnements non écrit');
    });
}

/** À appeler dans before() : active l'abonnement obligatoire ; rend la fonction qui remet la valeur de départ (after()). */
export async function withSubscriptionRequired(): Promise<() => Promise<void>> {
    const before = await subscriptionRequired();
    await setSubscriptionRequired(true);
    return async () => setSubscriptionRequired(before);
}

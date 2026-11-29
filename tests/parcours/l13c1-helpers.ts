/**
 * Lot 13c-1 — aides des suites du parrainage des prestataires, et invariant du parrainage (p1 à p5), vérifié à la fin de
 * chaque suite du lot après les invariants de la recette (a à t), par une requête SQL sur toute la base LOCALE :
 *  (p1) jamais deux commissions d'origine (kind COMMISSION, replaces_id NULL) au même parrain pour un même paiement ;
 *  (p2) une commission côté vendeur (side SELLER) a pour filleul la propriétaire de la fiche du paiement, rattachée par
 *       une relation CLIENT_TO_PRESTATAIRE : à ce parrain (N1) ou au filleul de ce parrain (N2) ;
 *  (p3) aucune commission côté vendeur sur un achat de la propriétaire de la fiche ;
 *  (p4) une ligne de remplacement (prorata) ou de régularisation garde le côté de sa commission d'origine ;
 *  (p5) aucune commission côté vendeur sur un paiement sans fiche.
 * La sortie brute est imprimée (`[INVARIANT-PARRAINAGE]`).
 */
import assert from 'node:assert/strict';
import { inspect } from '../helpers/db';
import { assertRecetteInvariants } from '../helpers/recette-invariants';
import { service, type Buyer } from './paiement-helpers';

type Row = Record<string, unknown>;

export const PARRAINAGE_INVARIANT_SQL = `
WITH o AS (
    SELECT c.id, c.payment_id, c.sponsor_id, c.referred_id, c.generation::text AS generation, c.kind, c.side, c.replaces_id,
           c.regularizes_id, p.client_id, pa.user_id AS owner
      FROM public.referral_commissions c
      JOIN public.payments p ON p.id = c.payment_id
      LEFT JOIN public.partners pa ON pa.id = p.partner_id
)
SELECT 'p1'::text AS regle, payment_id::text || '/' || sponsor_id::text AS objet,
       format('%s commissions d''origine au même parrain pour ce paiement', count(*)) AS detail
  FROM o WHERE kind = 'COMMISSION' AND replaces_id IS NULL GROUP BY payment_id, sponsor_id HAVING count(*) > 1
UNION ALL
SELECT 'p2', o.id::text, 'commission côté vendeur sans relation CLIENT_TO_PRESTATAIRE de la propriétaire de la fiche'
  FROM o
 WHERE o.side = 'SELLER' AND o.kind = 'COMMISSION' AND o.replaces_id IS NULL AND o.owner IS NOT NULL
   AND NOT (o.referred_id = o.owner AND EXISTS (
        SELECT 1 FROM public.referral_relationships r
         WHERE r.referred_id = o.owner AND r.referral_type = 'CLIENT_TO_PRESTATAIRE'
           AND ((o.generation = 'N1' AND r.sponsor_id = o.sponsor_id)
             OR (o.generation = 'N2' AND EXISTS (SELECT 1 FROM public.referral_relationships r2
                                                  WHERE r2.referred_id = r.sponsor_id AND r2.sponsor_id = o.sponsor_id)))))
UNION ALL
SELECT 'p3', o.id::text, 'commission côté vendeur sur un achat de la propriétaire de la fiche'
  FROM o WHERE o.side = 'SELLER' AND o.client_id = o.owner
UNION ALL
SELECT 'p4', o.id::text, format('ligne %s du côté %s, sa commission d''origine est du côté %s', o.kind, o.side, src.side)
  FROM o JOIN public.referral_commissions src ON src.id = COALESCE(o.replaces_id, o.regularizes_id)
 WHERE src.side <> o.side
UNION ALL
SELECT 'p5', o.id::text, 'commission côté vendeur sur un paiement sans fiche'
  FROM o WHERE o.side = 'SELLER' AND o.owner IS NULL
ORDER BY 1, 2`;

interface Violation { regle: string; objet: string; detail: string }

export async function parrainageViolations(): Promise<Violation[]> {
    return inspect(async (db) => (await db.query<Violation>(PARRAINAGE_INVARIANT_SQL)).rows);
}

/** À appeler dans after() de chaque suite du lot : invariants de la recette, puis (p1) à (p5). */
export async function assertParrainageInvariants(label: string): Promise<void> {
    await assertRecetteInvariants(label);
    const rows = await parrainageViolations();
    console.log(`[INVARIANT-PARRAINAGE] ${label} — (p1)-(p5) : ${rows.length} violation(s)`);
    for (const r of rows) console.log(`[INVARIANT-PARRAINAGE]   (${r.regle}) ${r.objet} : ${r.detail}`);
    assert.deepEqual(rows, [], `invariant du parrainage violé :\n${rows.map((r) => `(${r.regle}) ${r.objet} : ${r.detail}`).join('\n')}`);
}

// ── Relations et commissions ───────────────────────────────────────────────────────────────────────────────────────

export type RelationType = 'CLIENT_TO_CLIENT' | 'CLIENT_TO_PRESTATAIRE';

/** Relation écrite par le rôle de service, taux du cas (comme commissions-plafond.test.ts). */
export async function relate(sponsor: Buyer, referred: Buyer, type: RelationType, rates: { n1: number; n2: number },
    status: 'STANDARD' | 'AMBASSADEUR' = 'STANDARD'): Promise<void> {
    const { error } = await service.from('referral_relationships').insert({
        sponsor_id: sponsor.userId, referred_id: referred.userId, referral_type: type, sponsor_status_at_creation: status,
        rate_n1_at_creation: rates.n1, rate_n2_at_creation: rates.n2, duration_months: 24,
        expires_at: new Date(Date.now() + 365 * 24 * 3600_000).toISOString(), is_active: true,
    });
    assert.equal(error, null, `relation ${type} ${rates.n1}/${rates.n2} : ${error?.message}`);
}

export async function commissionsOf(paymentId: string): Promise<Row[]> {
    const { data, error } = await service.from('referral_commissions').select('*').eq('payment_id', paymentId).order('created_at');
    assert.equal(error, null, `commissions du paiement ${paymentId} : ${error?.message}`);
    return (data ?? []) as Row[];
}

export const cents = (x: unknown): number => Math.round(Number(x) * 100);
export const brief = (c: Row) => ({ side: c.side, gen: c.generation, kind: c.kind, status: c.status, amount: c.amount, sponsor: c.sponsor_id, uncapped: c.uncapped_amount });

/** Commission d'origine d'un côté et d'un niveau (exactement une). */
export function originalOf(rows: Row[], side: 'BUYER' | 'SELLER', generation: 'N1' | 'N2'): Row {
    const found = rows.filter((c) => c.side === side && c.generation === generation && c.kind === 'COMMISSION' && c.replaces_id === null);
    assert.equal(found.length, 1, `commission ${side} ${generation} d'origine : ${found.length} ligne(s) — ${JSON.stringify(rows.map(brief))}`);
    return found[0];
}

/** Arrondi au centime par la base elle-même (public.fin_round_2) : base × taux / 100. */
export async function dbRound(base: unknown, rate: number): Promise<number> {
    return inspect(async (db) => {
        const { rows } = await db.query<{ v: string }>('SELECT public.fin_round_2($1::numeric * $2::numeric / 100)::text AS v', [String(base), String(rate)]);
        return cents(rows[0].v);
    });
}

/**
 * Lot « Légal A » — champ `legal` des corps de paiement des tests (G2, Q8) : version 1.0 des conditions générales
 * (posée par supabase/migrations/20270115000002_llegala_textes.sql ; aucun test ne publie de version pour de bon : la
 * suite llegala-acceptations le fait dans une transaction annulée) et accord exprès sur l'absence de rétractation.
 * Ajouté aux corps des suites existantes qui appellent les routes de paiement (modification signalée au rapport) :
 * aucune assertion ne change.
 */
export const LEGAL_OK = { conditionsVersion: '1.0', noWithdrawal: true } as const;

/** Corps de paiement avec le champ `legal`, sauf s'il le donne lui-même (même à null : refus voulu par le test). */
export function withLegal<T extends Record<string, unknown>>(body: T): T & { legal: unknown } {
    return ('legal' in body ? body : { legal: LEGAL_OK, ...body }) as T & { legal: unknown };
}

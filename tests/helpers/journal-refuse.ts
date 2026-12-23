/**
 * Lot B2 — journal d'audit en panne, pour un essai : contrainte `CHECK (…) NOT VALID` posée sur audit_logs par une connexion
 * LOCALE le temps de `fn`, puis retirée (même méthode que audit-transactionnel.test.ts). La condition vise un seul compte ou un
 * seul objet de la suite : les autres écritures passent.
 */
import { randomBytes } from 'node:crypto';
import { writeLocal } from './db';

export async function withAuditRefused<T>(check: string, fn: () => Promise<T>): Promise<T> {
    const name = `essai_journal_${randomBytes(4).toString('hex')}`;
    await writeLocal((db) => db.query(`ALTER TABLE public.audit_logs ADD CONSTRAINT ${name} CHECK (${check}) NOT VALID`));
    try {
        return await fn();
    } finally {
        await writeLocal((db) => db.query(`ALTER TABLE public.audit_logs DROP CONSTRAINT IF EXISTS ${name}`));
    }
}

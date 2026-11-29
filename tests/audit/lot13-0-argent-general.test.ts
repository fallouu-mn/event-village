/**
 * Lot 13-0 — garde générale des écritures d'argent (rend général le contrôle S3 de cvavis2-3, désormais borné au lot avis).
 *
 * À partir de GARDES_DEPUIS (20261231 : 12e-1, correctifs urgents, lots 13 et suivants), un INSERT, UPDATE ou DELETE (et
 * MERGE, TRUNCATE) sur finance_ledger, payments, cashouts, refunds, withdrawals, referral_commissions,
 * referral_commission_payouts ou finance_debts n'est accepté que dans une fonction inscrite au registre
 * tests/helpers/ecritures-argent.ts (fichier, fonction, table, raison non vide) :
 *  A1 écriture dans une fonction non inscrite (ou inscrite pour une autre table) : rouge ;
 *  A2 écriture hors fonction (instruction directe de la migration, bloc DO) : rouge, sans exception ;
 *  A3 entrée sans raison : rouge ; entrée qui ne correspond à aucune écriture trouvée : rouge (registre périmé).
 * Formes reconnues : schéma public écrit ou non, guillemets, ONLY, instruction sur plusieurs lignes, majuscules ou non. Les
 * commentaires ne comptent pas. Limite connue : une écriture construite en SQL dynamique (EXECUTE format(…)) n'est pas lue.
 *
 * Cas fictifs : la même fonction de contrôle est appliquée à des migrations écrites dans le test ; rien n'est écrit dans
 * supabase/migrations.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { GARDES_DEPUIS, moneyWrites, readMigrations, type SqlFile } from '../helpers/sql-fonctions';
import { ECRITURES_ARGENT, type EcritureArgent } from '../helpers/ecritures-argent';

const MIG = join(process.cwd(), 'supabase', 'migrations');

function checkArgent(files: SqlFile[], start: string, registre: readonly EcritureArgent[]): string[] {
    const problems: string[] = [];
    const used = new Set<number>();
    for (const f of files.filter((x) => x.file >= start)) {
        for (const w of moneyWrites(f)) {
            if (w.fn === null) {
                problems.push(`${f.file}:${w.line} écriture d'argent hors fonction (${w.text}) : refusée`);
                continue;
            }
            const idx = registre.findIndex((e) => e.fichier === f.file && e.fonction.toLowerCase() === w.fn && e.table === w.table);
            if (idx < 0) {
                problems.push(`${f.file}:${w.line} ${w.fn} écrit ${w.table} (${w.text}) sans être inscrite au registre`);
                continue;
            }
            used.add(idx);
        }
    }
    registre.forEach((e, idx) => {
        if (e.raison.trim() === '') problems.push(`registre : ${e.fichier} ${e.fonction} ${e.table} sans raison`);
        if (!used.has(idx)) problems.push(`registre périmé : ${e.fichier} ${e.fonction} ${e.table} ne correspond à aucune écriture trouvée`);
    });
    return problems;
}

// ── Cas fictifs ────────────────────────────────────────────────────────────────────────────────────────────────────
const fn = (name: string, body: string[]): string =>
    `CREATE OR REPLACE FUNCTION ${name}(p uuid)\nRETURNS void\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public\nAS $$\nBEGIN\n${body.map((l) => `    ${l}`).join('\n')}\nEND;\n$$;\n`;
const L13 = '20270115000001_l13zz_a.sql';
const one = (text: string, file = L13): SqlFile[] => [{ file, text }];
const reg = (o: Partial<EcritureArgent> = {}): EcritureArgent =>
    ({ fichier: L13, fonction: 'public.zz_payer', table: 'payments', raison: 'cas fictif : confirme un paiement', ...o });
const PAY = fn('public.zz_payer', ["UPDATE public.payments SET status = 'SUCCESS' WHERE id = p;"]);

describe('lot 13-0 — garde générale de l’argent : cas fictifs', () => {
    const cases: Array<{ what: string; files: SqlFile[]; registre?: EcritureArgent[]; expect: 'vert' | RegExp[] }> = [
        { what: 'écriture dans une fonction hors registre → rouge', files: one(PAY),
            expect: [/20270115000001_l13zz_a\.sql:\d+ public\.zz_payer écrit payments \(UPDATE public\.payments\) sans être inscrite au registre/] },
        { what: 'écriture dans une fonction inscrite (fichier, fonction, table, raison) → vert', files: one(PAY), registre: [reg()], expect: 'vert' },
        { what: 'fonction inscrite pour une autre table → rouge pour la table non inscrite',
            files: one(fn('public.zz_payer', ["UPDATE public.payments SET status = 'SUCCESS' WHERE id = p;", 'INSERT INTO public.finance_ledger (payment_id) VALUES (p);'])),
            registre: [reg()], expect: [/public\.zz_payer écrit finance_ledger \(INSERT INTO public\.finance_ledger\) sans être inscrite/] },
        { what: 'inscrite dans un autre fichier → rouge (et entrée périmée)', files: one(PAY), registre: [reg({ fichier: '20270116000001_l13zz_b.sql' })],
            expect: [/public\.zz_payer écrit payments .* sans être inscrite/, /registre périmé : 20270116000001_l13zz_b\.sql public\.zz_payer payments/] },
        { what: 'entrée inscrite sans raison → rouge', files: one(PAY), registre: [reg({ raison: '  ' })], expect: [/registre : 20270115000001_l13zz_a\.sql public\.zz_payer payments sans raison/] },
        { what: 'entrée qui ne correspond à aucune écriture → rouge (registre périmé)', files: one(fn('public.zz_payer', ['PERFORM 1;'])), registre: [reg()],
            expect: [/registre périmé : 20270115000001_l13zz_a\.sql public\.zz_payer payments/] },
        { what: 'écriture hors fonction (instruction directe de la migration) → rouge, même inscrite',
            files: one("UPDATE public.withdrawals SET status = 'PAID' WHERE false;\n"), registre: [reg({ fonction: 'public.zz_payer', table: 'withdrawals' })],
            expect: [/:1 écriture d'argent hors fonction \(UPDATE public\.withdrawals\) : refusée/, /registre périmé/] },
        { what: 'écriture dans un bloc DO → rouge (hors fonction)', files: one('DO $$\nBEGIN\n    DELETE FROM public.finance_debts WHERE false;\nEND;\n$$;\n'),
            expect: [/:3 écriture d'argent hors fonction \(DELETE FROM public\.finance_debts\)/] },
        { what: 'formes détournées : sans schéma, guillemets, ONLY, sur deux lignes, minuscules → rouge chacune',
            files: one(fn('public.zz_payer', ['UPDATE payments SET status = status WHERE id = p;', 'insert into "public"."refunds" (id) values (p);',
                'DELETE FROM ONLY public.cashouts WHERE id = p;', 'INSERT INTO', '    public.referral_commissions (id) VALUES (p);', 'update referral_commission_payouts set id = id where false;'])),
            expect: [/écrit payments \(UPDATE payments\)/, /écrit refunds \(insert into "public"\."refunds"\)/, /écrit cashouts \(DELETE FROM ONLY public\.cashouts\)/,
                /écrit referral_commissions \(INSERT INTO public\.referral_commissions\)/, /écrit referral_commission_payouts \(update referral_commission_payouts\)/] },
        { what: 'ce qui n’est pas une écriture : commentaire, FOR UPDATE, déclencheur, droits, autre table au nom voisin → vert',
            files: one(`-- UPDATE public.payments SET x = 1;\n/* DELETE FROM public.refunds; */\nCREATE TRIGGER t AFTER INSERT OR UPDATE ON public.payments FOR EACH ROW EXECUTE FUNCTION public.zz_t();\nGRANT INSERT, UPDATE ON public.payments TO service_role;\n${
                fn('public.zz_lire', ['PERFORM 1 FROM public.payments WHERE id = p FOR UPDATE;', 'UPDATE public.payments_archive SET id = id WHERE false;', 'INSERT INTO public.refunds_log (id) VALUES (p);'])}`),
            expect: 'vert' },
        { what: 'écriture dans une migration antérieure à GARDES_DEPUIS → hors de cette garde → vert', files: one(PAY, '20261230000099_avis_zz.sql'), expect: 'vert' },
    ];
    for (const c of cases) {
        test(c.what, () => {
            const problems = checkArgent(c.files, GARDES_DEPUIS, c.registre ?? []);
            console.log(`[LOT13-0-ARGENT] ${c.what}\n    ${problems.length === 0 ? 'aucune faute' : problems.join('\n    ')}`);
            if (c.expect === 'vert') assert.deepEqual(problems, []);
            else {
                assert.equal(problems.length, c.expect.length, problems.join('\n'));
                c.expect.forEach((re, i) => assert.match(problems[i], re));
            }
        });
    }
});

describe('lot 13-0 — garde générale de l’argent : migrations réelles', () => {
    const files = readMigrations(MIG);

    test('témoin : depuis 20261101 (lot 3), elle trouve les écritures de payment_confirm et le rattrapage hors fonction du lot 3', () => {
        const problems = checkArgent(files, '20261101', []);
        console.log(`[LOT13-0-ARGENT] témoin depuis 20261101 : ${problems.length} écritures hors registre, dont :\n    ${problems.slice(0, 5).join('\n    ')}`);
        assert.ok(problems.some((p) => / public\.payment_confirm écrit payments /.test(p)), 'payment_confirm écrit payments');
        assert.ok(problems.some((p) => /^20261101000003_lot3_moteur\.sql:\d+ écriture d'argent hors fonction \(UPDATE public\.payments\)/.test(p)), 'rattrapage hors fonction du lot 3');
    });

    test('témoin : sur le lot avis (depuis 20261230), même verdict que cvavis2-3 S3 (aucune écriture)', () => {
        // Lot 13c-1 (fenêtre seule, assertion inchangée, signalé en tête du rapport) : borne haute du lot avis (20261230…),
        // comme les six filtres bornés par le 13-0 ; sans elle, toute écriture d'argent déclarée d'un lot 13 rend ce témoin rouge
        assert.deepEqual(checkArgent(files.filter((f) => f.file < '20261231'), '20261230', []), []);
    });

    test(`toutes les migrations à partir de ${GARDES_DEPUIS} : écritures d’argent toutes inscrites au registre`, () => {
        const later = files.filter((f) => f.file >= GARDES_DEPUIS).map((f) => f.file);
        console.log(`[LOT13-0-ARGENT] fichiers gardés : ${later.length === 0 ? 'aucun' : later.join(', ')} ; entrées du registre : ${ECRITURES_ARGENT.length}`);
        assert.deepEqual(checkArgent(files, GARDES_DEPUIS, ECRITURES_ARGENT), []);
    });
});

/**
 * Lot 13-0 — garde générale des écritures d'argent (rend général le contrôle S3 de cvavis2-3, désormais borné au lot avis).
 *
 * Fichiers gardés : à partir de GARDES_DEPUIS (20261231 : 12e-1, correctifs urgents, lots 13 et suivants) et, depuis le
 * lot 13-0 bis (M3), tout fichier absent du manifeste (tests/helpers/manifeste-migrations.ts), quelle que soit sa date.
 * Un INSERT, UPDATE ou DELETE (et MERGE, TRUNCATE) sur une table d'argent n'est accepté que dans une fonction inscrite au
 * registre tests/helpers/ecritures-argent.ts (fichier, fonction, table, raison) :
 *  A1 écriture dans une fonction non inscrite (ou inscrite pour une autre table) : rouge ;
 *  A2 écriture hors fonction (instruction directe de la migration, bloc DO) : rouge, sans exception ;
 *  A3 entrée sans raison (13-0 bis : moins de quatre mots) : rouge ; entrée qui ne correspond à aucune écriture : rouge.
 * Formes reconnues : schéma public écrit ou non, guillemets, ONLY, instruction sur plusieurs lignes, majuscules ou non.
 *
 * Lot 13-0 bis (docs/audit-lot13-0.md, décisions de Fallou du 29/11) :
 *  C1 tables d'argent : les huit, plus sponsored_promotions, subscription_plans, platform_settings, event_cash_refund_marks,
 *     payment_webhook_events, orders (un UPDATE ne compte que s'il change une colonne de montant) et order_items ; toute
 *     CREATE TABLE d'un fichier gardé est classée à TABLES_CLASSEES (argent ou non, raison), rouge sinon ; une table classée
 *     « argent » entre d'elle-même dans la garde ;
 *  C2 code TypeScript (app/, lib/, supabase/functions/) : `.from('<table d'argent>')` suivi de insert, update, upsert ou
 *     delete ; au-delà de l'inventaire figé (tests/helpers/inventaire-ecritures-ts.ts), chaque écriture s'inscrit à
 *     ECRITURES_TS (l'égalité exacte de l'inventaire est vérifiée par tests/audit/lot13-0bis-registres.test.ts) ;
 *  M6 M7 F4 F6 F7 DDL qui nomme une table d'argent (CREATE/DROP TRIGGER … ON, ALTER TABLE, CREATE/DROP RULE, vue, CREATE
 *     TABLE … INHERITS / PARTITION OF / LIKE, COPY, DROP TABLE, TRUNCATE, POLICY, GRANT, REVOKE, CREATE INDEX), partout dans
 *     un fichier gardé : rouge sauf inscrit à DDL_ARGENT ; tout U&"…" ou U&'…' : rouge, sans exception ;
 *  M8 écrivains calculés (dernière définition qui écrit une table d'argent ou appelle un écrivain : fermeture transitive) ;
 *     un appel d'écrivain depuis une fonction nouvelle, ou ajouté par une recopie, s'inscrit à APPELS_ECRIVAINS ;
 *  M9 tout EXECUTE (hors EXECUTE FUNCTION / PROCEDURE des déclencheurs et EXECUTE ON des droits) d'un fichier gardé, dans
 *     un corps, un bloc DO ou hors fonction : rouge sauf inscrit à EXECUTE_DECLARES ;
 *  F5 écritures cherchées aussi dans le texte BRUT : un commentaire qui cite une écriture donne un faux rouge (préférable à
 *     un faux vert : chaîne E'\'' qui trompait le lecteur des commentaires).
 *
 * Cas fictifs : la même fonction de contrôle est appliquée à des migrations écrites dans le test ; rien n'est écrit dans
 * supabase/migrations.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import {
    GARDES_DEPUIS, callsIn, createdTables, ddlStatements, executes, fileDefs, moneyTables, moneyWrites, readMigrations, unicodeEscapes, words, writers,
    type FnDef, type SqlFile,
} from '../helpers/sql-fonctions';
import { ECRITURES_ARGENT, type EcritureArgent } from '../helpers/ecritures-argent';
import {
    APPELS_ECRIVAINS, DDL_ARGENT, ECRITURES_TS, EXECUTE_DECLARES, TABLES_CLASSEES,
    type AppelDeclare, type DdlDeclare, type EcritureTs, type ExecuteDeclare, type TableClassee,
} from '../helpers/registres-gardes';
import { MANIFESTE_MIGRATIONS } from '../helpers/manifeste-migrations';
import { INVENTAIRE_ECRITURES_TS } from '../helpers/inventaire-ecritures-ts';
import { countByFile, tsMoneyWrites, tsWritesIn, type TsWrite } from '../helpers/ecritures-ts';

const MIG = join(process.cwd(), 'supabase', 'migrations');

type Opts = { start: string; manifest?: Readonly<Record<string, string>> | null; seulementEcritures?: boolean };
type Regs = {
    ecritures: readonly EcritureArgent[]; tables?: readonly TableClassee[]; ddl?: readonly DdlDeclare[];
    appels?: readonly AppelDeclare[]; execute?: readonly ExecuteDeclare[];
};
const short = (s: string): string => s.replace(/\s+/g, ' ').trim();
const norm = (t: string): string => (t.includes('.') ? t.toLowerCase() : `public.${t.toLowerCase()}`);

function checkArgent(files: SqlFile[], opts: Opts, regs: Regs): string[] {
    const problems: string[] = [];
    const manifest = opts.manifest ?? null;
    const guarded = files.filter((f) => f.file >= opts.start || (manifest !== null && !(f.file in manifest)));
    const tablesReg = regs.tables ?? [];
    const ddlReg = regs.ddl ?? [];
    const appelsReg = regs.appels ?? [];
    const execReg = regs.execute ?? [];
    const tables = moneyTables(tablesReg.filter((t) => t.argent).map((t) => t.table));
    const used = new Set<number>();
    const brut = (b: boolean): string => (b ? ' [texte brut : commentaire ou chaîne]' : '');
    for (const f of guarded) {
        for (const w of moneyWrites(f, tables)) {
            if (w.fn === null) {
                problems.push(`${f.file}:${w.line} écriture d'argent hors fonction (${w.text}) : refusée${brut(w.brut)}`);
                continue;
            }
            const idx = regs.ecritures.findIndex((e) => e.fichier === f.file && e.fonction.toLowerCase() === w.fn && e.table.replace(/^public\./, '') === w.table);
            if (idx < 0) {
                problems.push(`${f.file}:${w.line} ${w.fn} écrit ${w.table} (${w.text}) sans être inscrite au registre${brut(w.brut)}`);
                continue;
            }
            used.add(idx);
        }
    }
    regs.ecritures.forEach((e, idx) => {
        if (words(e.raison) < 4) problems.push(`registre : ${e.fichier} ${e.fonction} ${e.table} sans raison (au moins quatre mots)`);
        if (!used.has(idx)) problems.push(`registre périmé : ${e.fichier} ${e.fonction} ${e.table} ne correspond à aucune écriture trouvée`);
    });
    if (opts.seulementEcritures) return problems;

    // C1 : tables créées
    const usedT = new Set<number>();
    for (const f of guarded) {
        for (const t of createdTables(f)) {
            const idx = tablesReg.findIndex((e) => e.fichier === f.file && norm(e.table) === t.table);
            if (idx < 0) problems.push(`${f.file}:${t.line} table ${t.table} créée sans être inscrite au registre des tables (argent ou non, raison)`);
            else usedT.add(idx);
        }
    }
    tablesReg.forEach((e, idx) => {
        if (words(e.raison) < 4) problems.push(`registre des tables : ${e.fichier} ${e.table} sans raison (au moins quatre mots)`);
        if (!usedT.has(idx)) problems.push(`registre périmé : table ${e.fichier} ${e.table} ne correspond à aucune CREATE TABLE`);
    });

    // M6, M7, F4, F6, F7 : DDL sur une table d'argent ; U&
    const usedD = new Set<number>();
    for (const f of guarded) {
        for (const s of ddlStatements(f, tables)) {
            const idx = ddlReg.findIndex((e, k) => !usedD.has(k) && e.fichier === f.file && s.tables.includes(e.table.replace(/^public\./, '')) && s.stmt.includes(short(e.extrait)));
            if (idx < 0) problems.push(`${f.file}:${s.line} DDL sur une table d'argent (${s.kind}, ${s.tables.join(', ')}) sans être inscrite au registre : ${s.stmt.slice(0, 140)}`);
            else usedD.add(idx);
        }
        for (const u of unicodeEscapes(f)) problems.push(`${f.file}:${u.line} ${u.text} — U&"…" / U&'…' (échappements Unicode) refusé, sans exception`);
    }
    ddlReg.forEach((e, idx) => {
        if (words(e.raison) < 4) problems.push(`registre des DDL : ${e.fichier} ${e.table} sans raison (au moins quatre mots)`);
        if (!usedD.has(idx)) problems.push(`registre périmé : DDL ${e.fichier} ${e.table} ${JSON.stringify(e.extrait)} ne correspond à aucune instruction`);
    });

    // M8 : appels des écrivains depuis une fonction nouvelle, ou ajoutés par une recopie
    const W = writers(files, tables);
    const known = new Set(files.flatMap((f) => fileDefs(f).map((d) => d.name)));
    const seen = new Map<string, FnDef[]>();
    for (const f of files) for (const d of fileDefs(f)) seen.set(d.name, [...(seen.get(d.name) ?? []), d]);
    const guardedSet = new Set(guarded.map((f) => f.file));
    const usedA = new Set<number>();
    for (const [name, defs] of seen) {
        defs.forEach((d, i) => {
            if (!guardedSet.has(d.file) || d.body === null) return;
            const before = i > 0 && defs[i - 1].body !== null ? callsIn(defs[i - 1].body!, known) : new Set<string>();
            for (const c of callsIn(d.body, known)) {
                if (c === name || !W.has(c) || before.has(c)) continue;
                const idx = appelsReg.findIndex((e) => e.fichier === d.file && e.fonction.toLowerCase() === name && e.ecrivain.toLowerCase() === c);
                if (idx < 0) problems.push(`${d.file} : ${name} appelle l'écrivain ${c} sans être inscrite au registre des appels`);
                else usedA.add(idx);
            }
        });
    }
    appelsReg.forEach((e, idx) => {
        if (words(e.raison) < 4) problems.push(`registre des appels : ${e.fichier} ${e.fonction} → ${e.ecrivain} sans raison (au moins quatre mots)`);
        if (!usedA.has(idx)) problems.push(`registre périmé : appel ${e.fichier} ${e.fonction} → ${e.ecrivain} ne correspond à aucun appel d'écrivain`);
    });

    // M9 : SQL dynamique
    const usedE = new Set<number>();
    for (const f of guarded) {
        for (const x of executes(f)) {
            const label = x.fn ?? '(hors fonction)';
            const idx = execReg.findIndex((e, k) => !usedE.has(k) && e.fichier === f.file && e.fonction.toLowerCase() === label && x.stmt.includes(short(e.extrait)));
            if (idx < 0) problems.push(`${f.file}:${x.line} ${label} : EXECUTE (SQL dynamique) sans être inscrite au registre : ${x.stmt.slice(0, 120)}`);
            else usedE.add(idx);
        }
    }
    execReg.forEach((e, idx) => {
        if (words(e.raison) < 4) problems.push(`registre des EXECUTE : ${e.fichier} ${e.fonction} sans raison (au moins quatre mots)`);
        if (!usedE.has(idx)) problems.push(`registre périmé : EXECUTE ${e.fichier} ${e.fonction} ${JSON.stringify(e.extrait)} ne correspond à aucune instruction`);
    });
    return problems;
}

/** C2 : écritures TypeScript au-delà de l'inventaire figé et du registre (seules les écritures EN PLUS sont rouges ici). */
function checkTs(ws: readonly TsWrite[], inventaire: Readonly<Record<string, number>>, registre: readonly EcritureTs[]): string[] {
    const problems: string[] = [];
    for (const [file, n] of Object.entries(countByFile(ws))) {
        const allowed = (inventaire[file] ?? 0) + registre.filter((e) => e.fichier === file).length;
        if (n > allowed) {
            const mine = ws.filter((w) => w.file === file);
            problems.push(`${file} : ${n - allowed} écriture(s) d'argent en TypeScript de plus que l'inventaire (${inventaire[file] ?? 0}) et le registre, sans être inscrite au registre — ${mine.map((w) => `${w.line}: ${w.table}.${w.method}`).join(', ')}`);
        }
    }
    registre.forEach((e) => {
        if (words(e.raison) < 4) problems.push(`registre TypeScript : ${e.fichier} ${e.table} sans raison (au moins quatre mots)`);
        if (!ws.some((w) => w.file === e.fichier && w.table === e.table)) problems.push(`registre périmé : TypeScript ${e.fichier} ${e.table} ne correspond à aucune écriture`);
    });
    return problems;
}

// ── Cas fictifs ────────────────────────────────────────────────────────────────────────────────────────────────────
const fn = (name: string, body: string[]): string =>
    `CREATE OR REPLACE FUNCTION ${name}(p uuid)\nRETURNS void\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public\nAS $$\nBEGIN\n${body.map((l) => `    ${l}`).join('\n')}\nEND;\n$$;\n`;
const L13 = '20270115000001_l13zz_a.sql';
const RAPPORT = 'docs/lot13zz-rapport.md';
const one = (text: string, file = L13): SqlFile[] => [{ file, text }];
const reg = (o: Partial<EcritureArgent> = {}): EcritureArgent =>
    ({ fichier: L13, fonction: 'public.zz_payer', table: 'payments', raison: 'cas fictif : confirme un paiement', rapport: RAPPORT, ...o });
const PAY = fn('public.zz_payer', ["UPDATE public.payments SET status = 'SUCCESS' WHERE id = p;"]);
/** Un écrivain existant (avant les gardes) pour M8. */
const OLD_WRITER: SqlFile = { file: '20261101000001_l3_base.sql', text: fn('public.zz_credit', ["INSERT INTO public.finance_ledger (id) VALUES (p);"]) + fn('public.zz_lit', ['PERFORM 1;']) };

describe('lot 13-0 — garde générale de l’argent : cas fictifs', () => {
    const cases: Array<{ what: string; files: SqlFile[]; registre?: EcritureArgent[]; regs?: Omit<Regs, 'ecritures'>; manifest?: Record<string, string>; expect: 'vert' | RegExp[] }> = [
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
        // 13-0 bis : ce cas gardait aussi un commentaire, un déclencheur sur payments et un GRANT sur payments, désormais rouges
        // (F5 : texte brut ; M6 : DDL sur une table d'argent) ; ils sont dans le cas suivant, attendus rouges
        { what: 'ce qui n’est pas une écriture : FOR UPDATE, autre table au nom voisin → vert',
            files: one(fn('public.zz_lire', ['PERFORM 1 FROM public.payments WHERE id = p FOR UPDATE;', 'UPDATE public.payments_archive SET id = id WHERE false;', 'INSERT INTO public.refunds_log (id) VALUES (p);'])),
            expect: 'vert' },
        { what: '13-0 bis : commentaire qui cite une écriture (faux rouge assumé, F5), déclencheur et GRANT sur payments (M6) → rouge',
            files: one('-- UPDATE public.payments SET x = 1;\n/* DELETE FROM public.refunds; */\nCREATE TRIGGER t AFTER INSERT OR UPDATE ON public.payments FOR EACH ROW EXECUTE FUNCTION public.zz_t();\nGRANT INSERT, UPDATE ON public.payments TO service_role;\n'),
            expect: [/:1 écriture d'argent hors fonction \(UPDATE public\.payments\) : refusée \[texte brut/, /:2 écriture d'argent hors fonction \(DELETE FROM public\.refunds\) : refusée \[texte brut/,
                /:3 DDL sur une table d'argent \(CREATE TRIGGER, payments\)/, /:4 DDL sur une table d'argent \(GRANT, payments\)/] },
        { what: 'écriture dans une migration antérieure à GARDES_DEPUIS → hors de cette garde → vert', files: one(PAY, '20261230000099_avis_zz.sql'), expect: 'vert' },

        // ── Lot 13-0 bis ──
        // C1
        { what: 'C1 : écritures de sponsored_promotions, subscription_plans, platform_settings, event_cash_refund_marks, payment_webhook_events, order_items → rouge chacune',
            files: one(fn('public.zz_abonnement', ["UPDATE public.sponsored_promotions SET status = 'ACTIVE' WHERE id = p;", 'UPDATE public.subscription_plans SET price = 0 WHERE id = p;',
                "UPDATE platform_settings SET value = '0'::jsonb WHERE false;", 'DELETE FROM public.event_cash_refund_marks WHERE id = p;',
                'INSERT INTO public.payment_webhook_events (id) VALUES (p);', 'UPDATE public.order_items SET notes = NULL WHERE id = p;'])),
            expect: [/écrit sponsored_promotions/, /écrit subscription_plans/, /écrit platform_settings/, /écrit event_cash_refund_marks/, /écrit payment_webhook_events/, /écrit order_items/] },
        { what: 'C1 : orders — UPDATE du statut seul → vert ; colonne de montant, alias, liste entre parenthèses, INSERT, DELETE → rouge chacun',
            files: one(fn('public.zz_cmd', ["UPDATE public.orders SET order_state = 'READY', updated_at = now() WHERE id = p;",
                'UPDATE public.orders o SET paid_amount = 0 WHERE o.id = p;', "UPDATE orders SET (order_state, refunded_amount) = ('X', 0) WHERE id = p;",
                'UPDATE public.orders SET', '    total_amount = 0', 'WHERE id = p;', 'INSERT INTO public.orders (id) VALUES (p);', 'DELETE FROM public.orders WHERE id = p;'])),
            expect: [/:9 public\.zz_cmd écrit orders \(UPDATE public\.orders\)/, /:10 public\.zz_cmd écrit orders \(UPDATE orders\)/, /:11 public\.zz_cmd écrit orders \(UPDATE public\.orders\)/,
                /écrit orders \(INSERT INTO public\.orders\)/, /écrit orders \(DELETE FROM public\.orders\)/] },
        { what: 'C1 : CREATE TABLE non classée → rouge ; classée non argent → vert',
            files: one('CREATE TABLE public.zz_neuve (id uuid);\nCREATE TABLE IF NOT EXISTS private.zz_journal (id uuid);\n'),
            regs: { tables: [{ fichier: L13, table: 'private.zz_journal', argent: false, raison: 'journal technique sans montant', rapport: RAPPORT }] },
            expect: [/:1 table public\.zz_neuve créée sans être inscrite au registre des tables/] },
        { what: 'C1 : table nouvelle classée « argent » → elle entre dans la garde (écriture non inscrite → rouge)',
            files: one(`CREATE TABLE public.finance_subscription_charges (id uuid, amount numeric);\n${fn('public.zz_abonnement', ['INSERT INTO public.finance_subscription_charges (id, amount) VALUES (p, 0);'])}`),
            regs: { tables: [{ fichier: L13, table: 'public.finance_subscription_charges', argent: true, raison: 'prélèvements des abonnements, montants', rapport: RAPPORT }] },
            expect: [/public\.zz_abonnement écrit finance_subscription_charges \(INSERT INTO public\.finance_subscription_charges\) sans être inscrite au registre/] },
        { what: 'C1 : entrée de table qui ne correspond à rien → rouge (registre périmé)', files: one('SELECT 1;\n'),
            regs: { tables: [{ fichier: L13, table: 'public.zz_absente', argent: false, raison: 'table jamais créée ici', rapport: RAPPORT }] },
            expect: [/registre périmé : table 20270115000001_l13zz_a\.sql public\.zz_absente/] },
        // M6, M7, F4, F6, F7
        { what: 'DDL : déclencheur BEFORE, ALTER TABLE, règle, vue, INHERITS, PARTITION OF, COPY, DROP TABLE, POLICY, INDEX sur des tables d’argent → rouge chacun',
            files: one([
                'CREATE TRIGGER zz_b BEFORE INSERT OR UPDATE ON public.payments FOR EACH ROW EXECUTE FUNCTION private.zz_bump();',
                'ALTER TABLE public.finance_ledger DISABLE TRIGGER trg_finance_ledger_compensate;',
                'CREATE RULE zz_r AS ON INSERT TO public.refunds DO INSTEAD NOTHING;',
                'CREATE VIEW public.zz_v AS SELECT * FROM public.payments;',
                'CREATE TABLE public.zz_enfant () INHERITS (public.payments);',
                "CREATE TABLE public.zz_part PARTITION OF public.cashouts FOR VALUES IN ('X');",
                "COPY public.withdrawals (id) FROM '/tmp/zz.csv';",
                'DROP TABLE IF EXISTS public.finance_debts;',
                'CREATE POLICY zz_p ON public.payments FOR SELECT TO authenticated USING (true);',
                'CREATE UNIQUE INDEX zz_i ON public.referral_commissions (id);',
            ].join('\n') + '\n'),
            regs: { tables: [{ fichier: L13, table: 'public.zz_enfant', argent: true, raison: 'table enfant de payments, cas fictif', rapport: RAPPORT },
                { fichier: L13, table: 'public.zz_part', argent: true, raison: 'partition de cashouts, cas fictif', rapport: RAPPORT }] },
            expect: [/:1 DDL sur une table d'argent \(CREATE TRIGGER, payments\)/, /:2 DDL sur une table d'argent \(ALTER TABLE, finance_ledger\)/, /:3 DDL sur une table d'argent \(CREATE RULE, refunds\)/,
                /:4 DDL sur une table d'argent \(CREATE VIEW, payments\)/, /:5 DDL sur une table d'argent \(CREATE TABLE, payments\)/, /:6 DDL sur une table d'argent \(CREATE TABLE, cashouts\)/,
                /:7 DDL sur une table d'argent \(COPY, withdrawals\)/, /:8 DDL sur une table d'argent \(DROP TABLE, finance_debts\)/, /:9 DDL sur une table d'argent \(POLICY, payments\)/,
                /:10 DDL sur une table d'argent \(CREATE INDEX, referral_commissions\)/] },
        { what: 'DDL inscrit (fichier, table, extrait) → vert ; clé étrangère vers payments, déclencheur sur events, GRANT EXECUTE sur une fonction → hors règle',
            files: one([
                'ALTER TABLE public.referral_commissions ADD COLUMN IF NOT EXISTS side text;',
                'ALTER TABLE public.zz_autre ADD COLUMN payment_id uuid REFERENCES public.payments(id);',
                'CREATE TRIGGER zz_e AFTER UPDATE ON public.events FOR EACH ROW EXECUTE FUNCTION private.zz_payments_evt();',
                'GRANT EXECUTE ON FUNCTION public.payment_confirm(uuid, text) TO service_role;',
            ].join('\n') + '\n'),
            regs: { ddl: [{ fichier: L13, table: 'referral_commissions', extrait: 'ADD COLUMN IF NOT EXISTS side', raison: 'côté de la commission, cas fictif', rapport: RAPPORT }] },
            expect: 'vert' },
        { what: 'DDL inscrit qui ne correspond à rien → rouge (registre périmé)', files: one('SELECT 1;\n'),
            regs: { ddl: [{ fichier: L13, table: 'payments', extrait: 'ALTER TABLE', raison: 'instruction absente, cas fictif', rapport: RAPPORT }] },
            expect: [/registre périmé : DDL 20270115000001_l13zz_a\.sql payments "ALTER TABLE"/] },
        { what: 'F7 : U&"…" (identifiant en échappements Unicode) → rouge sans exception, même dans un commentaire',
            files: one(`${fn('public.zz_payer', ['DELETE FROM U&"\\0070ayments" WHERE id = p;'])}-- U&'\\0070'\n`),
            expect: [/:8 U&"\\0070ayments" WHERE id = p; — U&"…" \/ U&'…' \(échappements Unicode\) refusé, sans exception/, /:11 U&'\\0070' — U&/] },
        // M8
        { what: 'M8 : fonction nouvelle qui appelle un écrivain existant (zz_credit écrit finance_ledger) et payment_confirm (écrivain par appel) → rouge',
            files: [OLD_WRITER, { file: '20261101000002_l3_suite.sql', text: fn('public.payment_confirm', ['PERFORM public.zz_credit(p);']) },
                { file: L13, text: fn('public.zz_bonus', ['PERFORM public.zz_credit(p);', 'PERFORM payment_confirm(p);', 'PERFORM public.zz_lit(p);']) }],
            expect: [/public\.zz_bonus appelle l'écrivain public\.zz_credit sans être inscrite au registre des appels/, /public\.zz_bonus appelle l'écrivain public\.payment_confirm sans être inscrite/] },
        { what: 'M8 : appels inscrits → vert ; recopie d’un écrivain qui garde ses appels → vert',
            files: [OLD_WRITER, { file: '20261101000002_l3_suite.sql', text: fn('public.zz_relais', ['PERFORM public.zz_credit(p);']) },
                { file: L13, text: fn('public.zz_bonus', ['PERFORM public.zz_credit(p);']) + fn('public.zz_relais', ['PERFORM public.zz_credit(p);', 'PERFORM 2;']) }],
            regs: { appels: [{ fichier: L13, fonction: 'public.zz_bonus', ecrivain: 'public.zz_credit', raison: 'prime créditée au grand livre', rapport: RAPPORT }] },
            expect: 'vert' },
        { what: 'M8 : recopie qui AJOUTE un appel d’écrivain → rouge',
            files: [OLD_WRITER, { file: '20261101000002_l3_suite.sql', text: fn('public.zz_relais', ['PERFORM 1;']) }, { file: L13, text: fn('public.zz_relais', ['PERFORM 1;', 'PERFORM public.zz_credit(p);']) }],
            expect: [/public\.zz_relais appelle l'écrivain public\.zz_credit sans être inscrite au registre des appels/] },
        // M9
        { what: 'M9 : EXECUTE dans un corps et dans un bloc DO → rouge ; EXECUTE FUNCTION d’un déclencheur, GRANT EXECUTE ON → hors règle',
            files: one(`${fn('public.zz_dyn', ["EXECUTE format('SELECT %L', p);"])}DO $$\nBEGIN\n    EXECUTE 'SELECT 1';\nEND;\n$$;\nCREATE TRIGGER zz_t AFTER UPDATE ON public.events FOR EACH ROW EXECUTE FUNCTION private.zz_x();\nREVOKE EXECUTE ON FUNCTION public.zz_dyn(uuid) FROM PUBLIC;\n`),
            expect: [/:8 public\.zz_dyn : EXECUTE \(SQL dynamique\) sans être inscrite au registre : EXECUTE format/, /:13 \(hors fonction\) : EXECUTE \(SQL dynamique\) sans être inscrite au registre/] },
        { what: 'M9 : EXECUTE inscrit (fichier, fonction, extrait, raison) → vert',
            files: one(fn('public.zz_dyn', ["EXECUTE format('SELECT %L', p);"])),
            regs: { execute: [{ fichier: L13, fonction: 'public.zz_dyn', extrait: "EXECUTE format('SELECT %L'", raison: 'lecture dynamique sans écriture, relue', rapport: RAPPORT }] },
            expect: 'vert' },
        // F5
        { what: 'F5 : chaîne E\'\\\'\' qui trompait le lecteur des commentaires : l’écriture qui suit est vue → rouge',
            files: one(fn('public.zz_payer', ["v_q := E'\\''; v_c := '--'; UPDATE public.payments SET amount = 0 WHERE id = p;"])),
            expect: [/public\.zz_payer écrit payments \(UPDATE public\.payments\) sans être inscrite au registre$/] },
        // M3
        { what: 'M3 : fichier antidaté absent du manifeste (20261229) → jugé : écriture hors fonction → rouge',
            files: [...one(PAY, '20261101000001_l3_base.sql'), ...one("UPDATE public.payments SET status = status WHERE false;\n", '20261229000001_l13zz_cv.sql')],
            manifest: { '20261101000001_l3_base.sql': 'x' }, expect: [/^20261229000001_l13zz_cv\.sql:1 écriture d'argent hors fonction \(UPDATE public\.payments\)/] },
    ];
    for (const c of cases) {
        test(c.what, () => {
            const problems = checkArgent(c.files, { start: GARDES_DEPUIS, manifest: c.manifest ?? null }, { ecritures: c.registre ?? [], ...(c.regs ?? {}) });
            console.log(`[LOT13-0-ARGENT] ${c.what}\n    ${problems.length === 0 ? 'aucune faute' : problems.join('\n    ')}`);
            if (c.expect === 'vert') assert.deepEqual(problems, []);
            else {
                assert.equal(problems.length, c.expect.length, problems.join('\n'));
                c.expect.forEach((re, i) => assert.match(problems[i], re));
            }
        });
    }
});

describe('lot 13-0 bis — écritures d’argent en TypeScript : cas fictifs', () => {
    const SRC = [
        "await db.from('payments').update({ status: 'X' }).eq('id', id);",
        'await db', "    .from('cashouts')", '    .select()', "    .eq('id', id);",
        'await db.from("withdrawals")', '    .upsert({ id });',
        "await db.from(`refunds`).delete().eq('id', id);",
        "await db.from('orders').insert({ id });",
        "const { data } = await db.from('payments').select('*').eq('id', id);",
    ].join('\n');
    test('lecture : update, upsert sur deux lignes, delete, insert d’orders vus ; select seul ignoré', () => {
        const ws = tsWritesIn('lib/zz.ts', SRC);
        assert.deepEqual(ws.map((w) => `${w.line}:${w.table}.${w.method}`), ['1:payments.update', '6:withdrawals.upsert', '8:refunds.delete', '9:orders.insert']);
    });
    test('au-delà de l’inventaire, non inscrite → rouge ; inscrite → vert ; entrée sans écriture → périmée', () => {
        const ws = tsWritesIn('lib/zz.ts', SRC);
        const r1 = checkTs(ws, { 'lib/zz.ts': 3 }, []);
        assert.equal(r1.length, 1);
        assert.match(r1[0], /^lib\/zz\.ts : 1 écriture\(s\) d'argent en TypeScript de plus que l'inventaire \(3\) et le registre, sans être inscrite au registre/);
        assert.deepEqual(checkTs(ws, { 'lib/zz.ts': 3 }, [{ fichier: 'lib/zz.ts', table: 'orders', raison: 'commande créée, cas fictif', rapport: RAPPORT }]), []);
        assert.deepEqual(checkTs(ws, { 'lib/zz.ts': 4 }, [{ fichier: 'lib/zz.ts', table: 'finance_ledger', raison: 'aucune écriture de cette table', rapport: RAPPORT }]),
            ['registre périmé : TypeScript lib/zz.ts finance_ledger ne correspond à aucune écriture']);
    });
});

describe('lot 13-0 — garde générale de l’argent : migrations réelles', () => {
    const files = readMigrations(MIG);

    test('témoin : depuis 20261101 (lot 3), elle trouve les écritures de payment_confirm et le rattrapage hors fonction du lot 3', () => {
        const problems = checkArgent(files, { start: '20261101' }, { ecritures: [] });
        console.log(`[LOT13-0-ARGENT] témoin depuis 20261101 : ${problems.length} fautes, dont :\n    ${problems.slice(0, 5).join('\n    ')}`);
        assert.ok(problems.some((p) => / public\.payment_confirm écrit payments /.test(p)), 'payment_confirm écrit payments');
        assert.ok(problems.some((p) => /^20261101000003_lot3_moteur\.sql:\d+ écriture d'argent hors fonction \(UPDATE public\.payments\)/.test(p)), 'rattrapage hors fonction du lot 3');
    });

    test('témoin : sur le lot avis (depuis 20261230), même verdict que cvavis2-3 S3 (aucune écriture)', () => {
        // Lot 13c-1 (fenêtre seule, assertion inchangée, signalé en tête du rapport) : borne haute du lot avis (20261230…),
        // comme les six filtres bornés par le 13-0 ; sans elle, toute écriture d'argent déclarée d'un lot 13 rend ce témoin rouge.
        // Lot 13-0 bis : règle des écritures seule (seulementEcritures), comme cvavis2-3 S3 ; les règles ajoutées ont leurs cas fictifs.
        assert.deepEqual(checkArgent(files.filter((f) => f.file < '20261231'), { start: '20261230', seulementEcritures: true }, { ecritures: [] }), []);
    });

    test(`toutes les migrations à partir de ${GARDES_DEPUIS}, et le code TypeScript : écritures d’argent toutes inscrites au registre`, () => {
        const later = files.filter((f) => f.file >= GARDES_DEPUIS || !(f.file in MANIFESTE_MIGRATIONS)).map((f) => f.file);
        console.log(`[LOT13-0-ARGENT] fichiers gardés : ${later.length === 0 ? 'aucun' : later.join(', ')} ; registre : ${ECRITURES_ARGENT.length} écritures, ${TABLES_CLASSEES.length} tables, `
            + `${DDL_ARGENT.length} DDL, ${APPELS_ECRIVAINS.length} appels, ${EXECUTE_DECLARES.length} EXECUTE, ${ECRITURES_TS.length} écritures TypeScript`);
        const problems = [
            ...checkArgent(files, { start: GARDES_DEPUIS, manifest: MANIFESTE_MIGRATIONS },
                { ecritures: ECRITURES_ARGENT, tables: TABLES_CLASSEES, ddl: DDL_ARGENT, appels: APPELS_ECRIVAINS, execute: EXECUTE_DECLARES }),
            ...checkTs(tsMoneyWrites(process.cwd(), moneyTables(TABLES_CLASSEES.filter((t) => t.argent).map((t) => t.table))), INVENTAIRE_ECRITURES_TS, ECRITURES_TS),
        ];
        assert.deepEqual(problems, []);
    });
});

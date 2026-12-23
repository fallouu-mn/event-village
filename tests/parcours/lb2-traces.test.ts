/**
 * Lot B2 — traces des consultations sensibles (docs/audit/c1-lecture-directe.md, § 4.3 et décision 4) :
 *  1. chaque liste de clients, de partenaires, de commandes, de services ou de paiements ouverte par un administrateur ou un
 *     super-administrateur écrit une ligne ADMIN_LIST_VIEWED (auteur, liste, filtres, nombre de résultats), une seule par
 *     tranche de 10 minutes, même pour deux lectures en même temps ; un refus n'écrit rien ;
 *  2. fiche précise d'un partenaire ou d'un client : PARTNER_RECORD_VIEWED, CLIENT_RECORD_VIEWED ;
 *  3. journal en panne : ni liste ni fiche ;
 *  4. le super-administrateur voit ces lignes par la route de l'écran du journal ;
 *  5. partenaire supprimé (par l'administration, par le titulaire) : ni numéro, ni e-mail, ni nom au journal ; lot B3 : ni
 *     nom très court (« Fal », « Ba »), sans abîmer true, false, null ni les mots qui le contiennent.
 * La pièce refusée quand le journal est en panne (décision 1) est dans documents-inscription.test.ts.
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { AdminService } from '../../lib/admin/admin.service';
import { inspect } from '../helpers/db';
import { withAuditRefused } from '../helpers/journal-refuse';
import { callRoute, show, type CallResult } from './f3d-helpers';
import { newPartner, type TestPartner } from './finance-helpers';
import { confirmPassword, randomEmail, randomSenegalPhone, STRONG_PASSWORD } from './helpers';
import { newHall } from './l10a-helpers';
import { newProduct, newShop, openOrdersService, orderBody, placed } from './l12a-helpers';
import type { TestAdmin } from './notif-helpers';
import { newBuyer, service, type Buyer } from './paiement-helpers';
import { newAdminWith } from './terrain-helpers';

type Row = Record<string, unknown>;
type Line = { user_id: string; user_role: string; action: string; object_type: string; object_id: string | null; metadata: Row };

const slot = (): number => Math.floor(Date.now() / 600_000);
const LIST_PERMS = ['users.read', 'partners.read', 'payments.read', 'refunds.manage', 'events.read', 'halls.validate'];

let superadmin: TestAdmin;
let admin: TestAdmin;
let nobody: TestAdmin;
let partner: TestPartner;
let client: Buyer;
let hallId = '';
let venueId = '';
let orderId = '';
let restore: () => Promise<void> = async () => undefined;

before(async () => {
    superadmin = await newAdminWith([], { role: 'SUPERADMIN', label: 'lb2-super' });
    admin = await newAdminWith(LIST_PERMS, { label: 'lb2-admin' });
    nobody = await newAdminWith([], { label: 'lb2-rien' });
    partner = await newPartner('lb2-traces');
    client = await newBuyer('lb2-client');
    hallId = await newHall(partner);
    restore = await openOrdersService();
    venueId = await newShop(partner);
    orderId = await placed(client, orderBody(venueId, [{ productId: await newProduct(partner, venueId, { price: 3_000 }), quantity: 1 }]));
});

after(async () => restore());

async function linesOf(by: Buyer, action: string): Promise<Line[]> {
    const { data, error } = await service.from('audit_logs').select('user_id, user_role, action, object_type, object_id, metadata').eq('user_id', by.userId).eq('action', action);
    assert.equal(error, null, error?.message);
    return (data ?? []) as Line[];
}

const get = (by: Buyer, path: string, params?: Record<string, string>): Promise<CallResult> => {
    const [route, query] = path.split('?');
    const url = Object.entries(params ?? {}).reduce((u, [k, v]) => u.replace(`[${k}]`, v), route);
    return callRoute(`../../app/api/admin/${route}/route`, 'GET', `/api/admin/${url}${query ? `?${query}` : ''}`, by.accessToken, undefined, params);
};

interface ListCase { path: string; list: string; object: string; superadminOnly?: boolean; filters: Row; total: (b: Row) => unknown }
const length = (key: string) => (b: Row): number => (b[key] as unknown[]).length;
const total = (b: Row): unknown => b.total;

const LISTS: readonly ListCase[] = [
    { path: 'users?role=CLIENT&search=', list: 'USERS', object: 'users', filters: { role: 'CLIENT' }, total },
    { path: 'partners?status=VALIDE', list: 'PARTNERS', object: 'partners', filters: { status: 'VALIDE' }, total: length('partners') },
    { path: 'orders?groupe=NON_PAYEES', list: 'ORDERS', object: 'orders', filters: { group: 'NON_PAYEES' }, total },
    { path: 'services?type=halls', list: 'HALLS_CATALOG', object: 'halls', filters: {}, total: length('halls') },
    { path: 'services?type=tables', list: 'TABLES_CATALOG', object: 'restaurant_tables', filters: {}, total: length('tables') },
    { path: 'halls?status=VALIDEE', list: 'HALLS_REVIEW', object: 'halls', filters: { status: 'VALIDEE' }, total },
    { path: 'venues', list: 'VENUES_REVIEW', object: 'venues', filters: { status: 'EN_ATTENTE_VALIDATION' }, total },
    { path: 'refunds?state=to_retry', list: 'CASHOUTS_TO_RESUME', object: 'cashouts', filters: {}, total },
    { path: 'finance/refunds-to-pay', list: 'REFUNDS_TO_PAY', object: 'refunds', filters: { page: 1 }, total },
    { path: 'finance/payments?status=SUCCESS', list: 'PAYMENTS', object: 'payments', superadminOnly: true, filters: { status: 'SUCCESS', page: 1 }, total },
    { path: 'finance/reconciliation?status=REFUNDED', list: 'RECONCILIATION', object: 'payments', superadminOnly: true, filters: { status: 'REFUNDED' }, total: length('items') },
    { path: 'finance/owed?kind=PARRAINAGE', list: 'OWED', object: 'finance_ledger', superadminOnly: true, filters: { kind: 'PARRAINAGE', page: 1 }, total },
    { path: 'finance/debts', list: 'DEBTS', object: 'finance_debts', superadminOnly: true, filters: { page: 1 }, total },
    { path: 'withdrawals?status=PAID', list: 'WITHDRAWALS', object: 'withdrawals', superadminOnly: true, filters: { status: 'PAID', page: 1 }, total },
    { path: 'commissions?status=PENDING', list: 'COMMISSIONS', object: 'referral_commissions', superadminOnly: true, filters: { status: 'PENDING', page: 1 }, total },
];

describe('1. ouverture d’une liste : une ligne au journal (décision 2)', () => {
    for (const c of LISTS) {
        test(`GET ${c.path} : ${c.list}`, async () => {
            const refused = await get(nobody, c.path);
            assert.equal(refused.status, 403, show(refused));
            for (const [who, role] of [[admin, 'ADMIN'], [superadmin, 'SUPERADMIN']] as Array<[TestAdmin, string]>) {
                const mine = async (): Promise<Line[]> => (await linesOf(who, 'ADMIN_LIST_VIEWED')).filter((l) => l.metadata.list === c.list);
                if (c.superadminOnly && role === 'ADMIN') {
                    const r = await get(who, c.path);
                    assert.equal(r.status, 403, show(r));
                    assert.deepEqual(await mine(), [], 'refus : rien au journal');
                    continue;
                }
                const from = slot();
                const [a, b] = await Promise.all([get(who, c.path), get(who, c.path)]);
                for (const r of [a, b]) assert.equal(r.status, 200, `${role} : ${show(r)}`);
                const lines = await mine();
                // Une ligne par tranche : deux seulement si l'horloge a changé de tranche entre les deux lectures
                assert.ok(lines.length === 1 || (lines.length === 2 && slot() !== from), `${role} : ${lines.length} ligne(s)`);
                assert.deepEqual([lines[0].user_role, lines[0].object_type, lines[0].object_id, lines[0].metadata.filters], [role, c.object, null, c.filters]);
                assert.ok([c.total(a.body), c.total(b.body)].includes(lines[0].metadata.results), `${role} : résultats ${JSON.stringify(lines[0].metadata)}`);
            }
            assert.deepEqual((await linesOf(nobody, 'ADMIN_LIST_VIEWED')), [], 'sans droit : rien au journal');
        });
    }

    test('ni événements, ni produits, ni liens de l’écran des comptes', async () => {
        const reader = await newAdminWith(LIST_PERMS, { label: 'lb2-exempt' });
        for (const path of ['services?type=events', 'services?type=products', 'events', 'partners?vue=liens']) {
            const r = await get(reader, path);
            assert.equal(r.status, 200, `${path} : ${show(r)}`);
        }
        const links = await get(reader, 'partners?vue=liens');
        for (const l of links.body.partners as Row[]) assert.deepEqual(Object.keys(l).sort(), ['id', 'user_id'], 'liens : deux identifiants, aucune donnée personnelle');
        assert.deepEqual(await linesOf(reader, 'ADMIN_LIST_VIEWED'), []);
    });
});

describe('2. fiche précise (décision 3)', () => {
    const opened = async (by: Buyer, action: string, id: string): Promise<unknown[]> => (await linesOf(by, action)).filter((l) => l.object_id === id).map((l) => l.metadata.via).sort();

    test('dossier d’un partenaire : servi avec partners.read, ligne écrite ; inconnu ou sans droit : rien', async () => {
        const from = slot();
        for (let i = 0; i < 2; i += 1) {
            const r = await get(admin, 'partners/[id]', { id: partner.partnerId });
            assert.equal(r.status, 200, show(r));
            assert.equal((r.body.partner as Row).id, partner.partnerId);
        }
        const vias = await opened(admin, 'PARTNER_RECORD_VIEWED', partner.partnerId);
        assert.ok(vias.length === 1 || slot() !== from, `une ligne par tranche : ${vias.length}`);
        assert.equal(vias[0], 'DOSSIER');
        const refused = await get(nobody, 'partners/[id]', { id: partner.partnerId });
        assert.equal(refused.status, 403, show(refused));
        for (const id of ['pas-un-identifiant', '00000000-0000-4000-8000-000000000000']) assert.equal((await get(admin, 'partners/[id]', { id })).status, 404);
        assert.deepEqual(await linesOf(nobody, 'PARTNER_RECORD_VIEWED'), []);
    });

    test('contacts d’un partenaire servis par la fiche d’une salle ou d’un établissement : une ligne ; sans partners.read, ni contacts ni ligne', async () => {
        const reader = await newAdminWith(['halls.validate', 'partners.read'], { label: 'lb2-contacts' });
        const blind = await newAdminWith(['halls.validate'], { label: 'lb2-sans-contacts' });
        for (const by of [reader, blind]) {
            for (const [path, id] of [['halls/[id]', hallId], ['venues/[id]', venueId]]) {
                const r = await get(by, path, { id });
                assert.equal(r.status, 200, `${path} : ${show(r)}`);
            }
        }
        assert.deepEqual([...new Set(await opened(reader, 'PARTNER_RECORD_VIEWED', partner.partnerId))], ['ETABLISSEMENT', 'SALLE']);
        assert.deepEqual(await linesOf(blind, 'PARTNER_RECORD_VIEWED'), []);
    });

    test('client : commande ouverte, ou recherche qui ne laisse que son compte ; le numéro cherché est masqué', async () => {
        const r = await get(admin, 'orders/[id]', { id: orderId });
        assert.equal(r.status, 200, show(r));
        assert.deepEqual([...new Set(await opened(admin, 'CLIENT_RECORD_VIEWED', orderId))], ['COMMANDE']);

        const reader = await newAdminWith(['users.read'], { label: 'lb2-recherche' });
        const found = await get(reader, `users?search=${client.phone9}`);
        assert.equal(found.status, 200, show(found));
        assert.deepEqual((found.body.users as Row[]).map((u) => u.id), [client.userId]);
        assert.deepEqual([...new Set(await opened(reader, 'CLIENT_RECORD_VIEWED', client.userId))], ['RECHERCHE']);
        const [line] = await linesOf(reader, 'ADMIN_LIST_VIEWED');
        assert.deepEqual([line.metadata.results, line.metadata.filters], [1, { search: `${client.phone9.slice(0, 2)}*****${client.phone9.slice(-2)}` }]);
    });
});

describe('2 ter. liste des utilisateurs : administrateurs sans adresse vérifiée', () => {
    test('nombre exact, compté par la base, quel que soit le nombre d’administrateurs', async () => {
        const { error: unverifyErr } = await service.from('users').update({ email_verified_at: null }).eq('id', nobody.userId);
        assert.equal(unverifyErr, null, unverifyErr?.message);
        const staff = new Set<string>();
        for (let from = 0; ; from += 500) {
            const { data, error } = await service.from('user_roles').select('user_id').in('role', ['ADMIN', 'SUPERADMIN']).order('id').range(from, from + 499);
            assert.equal(error, null, error?.message);
            for (const row of data ?? []) staff.add(String(row.user_id));
            if ((data ?? []).length < 500) break;
        }
        const ids = [...staff];
        let expected = 0;
        for (let i = 0; i < ids.length; i += 50) {
            const { data, error } = await service.from('users').select('id').in('id', ids.slice(i, i + 50)).neq('status', 'SUPPRIME').is('email_verified_at', null);
            assert.equal(error, null, error?.message);
            expected += (data ?? []).length;
        }
        assert.ok(expected >= 1, 'au moins un administrateur sans adresse vérifiée');
        const r = await get(admin, 'users');
        assert.equal(r.status, 200, show(r));
        assert.equal(r.body.admins_without_email, expected, `${ids.length} administrateurs`);
    });
});

describe('2 bis. détail d’un envoi', () => {
    test('numéro et message d’une personne : ligne CLIENT_RECORD_VIEWED sur son compte', async () => {
        const reader = await newAdminWith(['notifications.read'], { label: 'lb2-envoi' });
        const key = `lb2-envoi:${client.userId}`;
        const { error } = await service.rpc('notif_enqueue', { p: { type: 'ACCOUNT_ANONYMIZATION_NOTICE', key, user_id: client.userId, data: {} } });
        assert.equal(error, null, error?.message);
        const { data: rows, error: rowsErr } = await service.from('notification_outbox').select('id').eq('group_key', key).limit(1);
        assert.equal(rowsErr, null, rowsErr?.message);
        assert.equal(rows?.length, 1, 'envoi mis en file');
        const r = await get(reader, 'notifications/[id]', { id: String(rows![0].id) });
        assert.equal(r.status, 200, show(r));
        const lines = await linesOf(reader, 'CLIENT_RECORD_VIEWED');
        assert.deepEqual([lines[0]?.object_type, lines[0]?.object_id, lines[0]?.metadata.via], ['users', client.userId, 'ENVOI']);
        const { error: cleanErr } = await service.from('notification_outbox').update({ status: 'CANCELLED', reason: 'ACCOUNT_DELETED', finished_at: new Date().toISOString() }).eq('group_key', key).eq('status', 'PENDING');
        assert.equal(cleanErr, null, cleanErr?.message);
    });
});

describe('3. journal en panne : rien n’est servi', () => {
    test('listes et fiches : 500 sans données, puis servies quand le journal répond', async () => {
        const reader = await newAdminWith(LIST_PERMS, { label: 'lb2-panne' });
        const reads: Array<[string, Record<string, string>?]> = [
            ['users'], ['partners'], ['orders'], ['services?type=halls'], ['refunds?state=to_retry'], ['partners/[id]', { id: partner.partnerId }], ['orders/[id]', { id: orderId }],
        ];
        await withAuditRefused(`user_id IS DISTINCT FROM '${reader.userId}'::uuid`, async () => {
            for (const [path, params] of reads) {
                const r = await get(reader, path, params);
                assert.equal(r.status, 500, `${path} : ${show(r)}`);
                assert.deepEqual(Object.keys(r.body).sort(), ['code', 'error'], `${path} : aucune donnée, un texte et un code`);
            }
        });
        for (const [path, params] of reads) assert.equal((await get(reader, path, params)).status, 200, `${path} : nouvel essai`);
    });
});

describe('4. écran du journal', () => {
    test('le super-administrateur lit les lignes, filtrées par action et par objet ; un administrateur, non', async () => {
        assert.equal((await get(admin, 'partners')).status, 200);
        const r = await get(superadmin, 'audit?action=ADMIN_LIST_VIEWED&objectType=partners&limit=100');
        assert.equal(r.status, 200, show(r));
        const mine = (r.body.logs as Row[]).find((l) => l.user_id === admin.userId);
        assert.ok(mine, 'ligne de l’administrateur dans l’écran');
        assert.ok(mine.actor_name, 'auteur nommé');
        assert.equal((mine.metadata as Row).list, 'PARTNERS');
        assert.equal((await get(admin, 'audit?action=ADMIN_LIST_VIEWED')).status, 403);
    });
});

describe('5. partenaire supprimé : aucune donnée personnelle au journal (décision 4)', () => {
    for (const who of ['l’administration', 'le titulaire'] as const) {
        test(`suppression par ${who}`, async () => {
            const p = await newPartner(who === 'le titulaire' ? 'lb2-suppr-titulaire' : 'lb2-suppr-admin');
            // Contacts de la fiche différents de ceux du compte, nom avec des guillemets
            const phone = randomSenegalPhone('78').replace(/\D/g, '').slice(-9);
            const email = randomEmail('lb2-fiche');
            const company = `Chez "Lbdeux" ${phone.slice(-5)}`;
            const { error } = await service.from('partners').update({ phone: `+221${phone}`, email, company_name: company, ninea: `NIN${phone}` }).eq('id', p.partnerId);
            assert.equal(error, null, error?.message);
            const { data: account, error: accountErr } = await service.from('users').select('email, last_name').eq('id', p.userId).single();
            assert.equal(accountErr, null, accountErr?.message);

            if (who === 'le titulaire') await AdminService.anonymizeUser(p.userId, { id: p.userId, role: 'PARTENAIRE' }, { selfService: true });
            else {
                await confirmPassword(superadmin, STRONG_PASSWORD);
                const r = await callRoute('../../app/api/admin/users/[id]/anonymize/route', 'POST', `/api/admin/users/${p.userId}/anonymize`, superadmin.accessToken,
                    { reason: 'Suppression demandée (essai du lot B2)' }, { id: p.userId });
                assert.equal(r.status, 200, show(r));
            }

            const rows = await inspect(async (db) => (await db.query<{ action: string; object_type: string; object_id: string | null; own: boolean; t: string }>(
                `SELECT action, object_type, object_id::text, (user_id = $1 OR object_id IN ($1, $2)) AS own,
                        concat_ws(' ', old_value::text, new_value::text, metadata::text, ip_address::text, user_agent) AS t
                   FROM public.audit_logs
                  WHERE user_id = $1 OR object_id IN ($1, $2) OR concat_ws(' ', old_value::text, new_value::text, metadata::text) ~* $3`,
                [p.userId, p.partnerId, [phone, p.phone9].join('|')])).rows);
            // Témoin : la fermeture a bien recopié la fiche au journal, après quoi elle a été nettoyée
            const closed = rows.filter((r) => r.object_type === 'partners' && r.action === 'UPDATE' && r.object_id === p.partnerId && r.t.includes('SUSPENDU'));
            assert.ok(closed.length >= 1, 'ligne automatique de la fermeture présente');
            assert.ok(closed.every((r) => r.t.includes('[anonymisé]')), 'ligne de la fermeture nettoyée');
            for (const [what, value] of [['numéro du compte', p.phone9], ['numéro de la fiche', phone], ['e-mail de la fiche', email], ['e-mail du compte', String(account.email)],
                ['nom', String(account.last_name)], ['entreprise', 'Lbdeux'], ['NINEA', `NIN${phone}`]]) {
                assert.deepEqual(rows.filter((r) => r.t.toLowerCase().includes(value.toLowerCase())).map((r) => `${r.action} ${r.object_type}`), [], `${what} encore au journal`);
            }
        });
    }

    test('noms très courts (lot B3) : « Fal » et « Ba » effacés ; true, false, null, nombres et autres mots intacts', async () => {
        const p = await newPartner('lb3-court');
        const { error } = await service.from('users').update({ first_name: 'Fal', last_name: 'Ba' }).eq('id', p.userId);
        assert.equal(error, null, error?.message);
        const { error: sheetErr } = await service.from('partners').update({ company_name: 'Fal' }).eq('id', p.partnerId);
        assert.equal(sheetErr, null, sheetErr?.message);
        const values = { nom: 'Ba', prenom: 'FAL', actif: true, ferme: false, vide: null, montant: 5000, statut: 'VALIDE', voisin: 'Falilou Bah', liste: ['Fal Ba', false] };
        for (const object of [p.userId, p.partnerId]) {
            const { error: logErr } = await service.from('audit_logs').insert({ user_role: 'SYSTEM', action: 'TEST_LB3_COURT', object_type: 'tests', object_id: object, old_value: values, new_value: values, metadata: values });
            assert.equal(logErr, null, logErr?.message);
        }
        await AdminService.anonymizeUser(p.userId, { id: p.userId, role: 'PARTENAIRE' }, { selfService: true });

        const rows = await inspect(async (db) => (await db.query<{ action: string; o: Row; n: Row; m: Row; t: string }>(
            `SELECT action, old_value AS o, new_value AS n, metadata AS m, concat_ws(' ', old_value::text, new_value::text, metadata::text) AS t
               FROM public.audit_logs WHERE user_id = $1 OR object_id IN ($1, $2)`, [p.userId, p.partnerId])).rows);
        const X = '[anonymisé]';
        const probes = rows.filter((r) => r.action === 'TEST_LB3_COURT');
        assert.equal(probes.length, 2);
        for (const r of probes) for (const v of [r.o, r.n, r.m]) {
            assert.deepEqual(v, { ...values, nom: X, prenom: X, liste: [`${X} ${X}`, false] });
        }
        assert.deepEqual(rows.filter((r) => /"(?:Fal|Ba)"|"(?:Fal Ba)"/i.test(r.t)).map((r) => r.action), [], 'nom court encore au journal');
        assert.ok(rows.some((r) => r.action === 'UPDATE' && r.t.includes(X)), 'témoin : les lignes automatiques sont nettoyées aussi');
    });
});

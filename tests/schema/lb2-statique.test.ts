/**
 * Lot B2 — contrôles sans base des traces de consultation (lib/admin/consultation-log.ts) :
 *  - chaque route de lecture de l'administration est classée : tracée (et par quoi), ou exemptée avec sa raison. Une route GET
 *    nouvelle, ou une trace retirée, rend le test rouge ;
 *  - une ligne par personne, par liste et par tranche de 10 minutes : identifiant calculé ;
 *  - recherche masquée, termes effacés du journal, libellés français de l'écran du journal ;
 *  - partenaire supprimé : la fiche est fermée AVANT que le journal soit nettoyé (décision 4).
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { journalTerms } from '../../lib/admin/admin.service';
import { ADMIN_LISTS, consultationLineId, maskSearch } from '../../lib/admin/consultation-log';
import { AUDIT_ACTION_FILTER, auditActionLabel, auditObjectLabel } from '../../lib/labels/audit';

const ROOT = process.cwd();
const read = (rel: string): string => fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/\r\n/g, '\n');

function getRoutes(rel = 'app/api/admin'): string[] {
    return fs.readdirSync(path.join(ROOT, rel), { withFileTypes: true }).flatMap((e) => {
        if (e.isDirectory()) return getRoutes(`${rel}/${e.name}`);
        return e.name === 'route.ts' && /export async function GET\b/.test(read(`${rel}/route.ts`)) ? [rel.replace('app/api/admin/', '')] : [];
    }).sort();
}

/** Route → appels ou action au journal attendus dans son code. */
const TRACED: Readonly<Record<string, readonly string[]>> = {
    users: ["'USERS'", "'CLIENT', { type: 'users'"],
    partners: ["'PARTNERS'"],
    'partners/[id]': ["'DOSSIER'"],
    orders: ["'ORDERS'"],
    'orders/[id]': ["'COMMANDE'"],
    services: ["'HALLS_CATALOG'", "'TABLES_CATALOG'"],
    halls: ["'HALLS_REVIEW'"],
    'halls/[id]': ["'SALLE'"],
    venues: ["'VENUES_REVIEW'"],
    'venues/[id]': ["'ETABLISSEMENT'"],
    'events/[id]': ["'EVENEMENT'"],
    'notifications/[id]': ["'ENVOI'"],
    refunds: ["'CASHOUTS_TO_RESUME'"],
    'finance/payments': ["'PAYMENTS'"],
    'finance/reconciliation': ["'RECONCILIATION'"],
    'finance/refunds-to-pay': ["'REFUNDS_TO_PAY'"],
    'finance/owed': ["'OWED'"],
    'finance/debts': ["'DEBTS'"],
    withdrawals: ["'WITHDRAWALS'", 'ADMIN_WITHDRAWALS_EXPORTED'],
    commissions: ["'COMMISSIONS'", 'ADMIN_COMMISSIONS_EXPORTED'],
    'support/tickets-by-phone': ['SUPPORT_TICKET_SEARCH_BY_PHONE'],
};

const EXEMPT: Readonly<Record<string, string>> = {
    'a-la-une': 'événements mis à la une : aucune donnée de client ni de partenaire hors du nom public',
    'a-la-une/evenements': 'recherche d’événements publiés',
    audit: 'le journal lui-même, super-administrateur seul',
    categories: 'catégories d’événement',
    'communications': 'campagnes de la plateforme : jamais la liste des destinataires',
    'communications/organisateurs': 'campagnes : états et nombres, jamais les destinataires',
    'communications/reglages': 'réglages',
    errors: 'erreurs techniques groupées',
    events: 'liste d’événements (décision 2)',
    'events/[id]/tables': 'plan de tables d’un événement',
    'finance-settings': 'réglages et leur historique',
    'finance/summary': 'totaux, aucune ligne',
    'finance/waiting': 'nombres et montants totaux',
    legal: 'informations légales de la plateforme',
    metrics: 'nombres seulement',
    'mise-en-avant': 'événements et forfaits, nom public de l’organisateur',
    notifications: 'envois : destinataire toujours masqué',
    'notifications/stats': 'nombres seulement',
    'orders/stats': 'nombres seulement',
    'orders/stats/export': 'nombres seulement',
    'orders/stats/partenaires': 'recherche d’un filtre : nom public du partenaire',
    permissions: 'droits d’un administrateur',
    'products/review': 'liste de produits (décision 2)',
    'referral/config': 'réglage du parrainage',
    reports: 'signalements, sans l’auteur',
    reviews: 'avis publics',
    'security/backup-codes': 'codes de secours de la personne connectée',
    'step-up': 'état de sécurité de la personne connectée',
    subscriptions: 'abonnements : nom public du partenaire et dates, sans contact',
    'subscriptions/media-limits': 'réglage',
    todo: 'nombres de choses à faire',
};

describe('routes de lecture de l’administration', () => {
    test('chaque route GET est tracée ou exemptée, une seule fois', () => {
        assert.deepEqual(getRoutes(), [...Object.keys(TRACED), ...Object.keys(EXEMPT)].sort());
    });

    test('chaque route tracée écrit sa ligne ; une route exemptée n’en écrit pas', () => {
        for (const [route, marks] of Object.entries(TRACED)) {
            const src = read(`app/api/admin/${route}/route.ts`);
            for (const mark of marks) assert.ok(src.includes(mark), `${route} : ${mark} absent`);
        }
        for (const route of Object.keys(EXEMPT)) assert.doesNotMatch(read(`app/api/admin/${route}/route.ts`), /consultation-log/, route);
    });

    test('chaque liste connue est écrite par une route', () => {
        const all = Object.keys(TRACED).map((r) => read(`app/api/admin/${r}/route.ts`)).join('\n');
        for (const list of Object.keys(ADMIN_LISTS)) assert.match(all, new RegExp(`logAdminList\\(auth\\.user!?, '${list}'`), list);
    });
});

describe('une ligne par tranche de 10 minutes', () => {
    const at = (iso: string): Date => new Date(iso);
    const id = (actor: string, subject: string, iso: string): string => consultationLineId(actor, subject, at(iso));

    test('même personne, même liste, même tranche : même identifiant ; sinon un autre', () => {
        const base = id('a', 'LIST:USERS', '2026-12-23T10:00:00Z');
        assert.match(base, /^[0-9a-f]{8}-[0-9a-f]{4}-8[0-9a-f]{3}-a[0-9a-f]{3}-[0-9a-f]{12}$/);
        assert.equal(id('a', 'LIST:USERS', '2026-12-23T10:09:59.999Z'), base);
        for (const other of [id('a', 'LIST:USERS', '2026-12-23T10:10:00Z'), id('b', 'LIST:USERS', '2026-12-23T10:00:00Z'), id('a', 'LIST:PARTNERS', '2026-12-23T10:00:00Z')]) {
            assert.notEqual(other, base);
        }
    });
});

describe('aucune donnée personnelle dans les filtres', () => {
    test('recherche masquée', () => {
        assert.equal(maskSearch('  '), null);
        assert.equal(maskSearch('+221 77 123 45 67'), '77*****67');
        assert.equal(maskSearch('77 123'), 'numéro partiel (5 chiffres)');
        assert.equal(maskSearch('Awa Ndiaye'), 'A… N…');
        assert.equal(maskSearch('awa@exemple.sn'), 'a…');
    });

    test('termes effacés du journal : sans doublon, échappés, noms de deux ou trois lettres compris (lot B3) ; ni lettre seule, ni nombre court', () => {
        assert.deepEqual(journalTerms(['Awa', 'Awa Traiteur', 'Awa', null, '', 'Ba', 'A', 'Fal', 'rue', '221', '771234567', 'Chez "Awa"']),
            ['Awa Traiteur', 'Chez \\"Awa\\"', '771234567', 'Awa', 'Fal', 'rue', 'Ba']);
    });
});

describe('écran du journal et suppression d’un partenaire', () => {
    test('actions et objets en français, proposés au filtre', () => {
        for (const action of ['ADMIN_LIST_VIEWED', 'CLIENT_RECORD_VIEWED', 'PARTNER_RECORD_VIEWED', 'PARTNER_DOCUMENT_VIEWED']) {
            assert.notEqual(auditActionLabel(action), 'Autre action', action);
            assert.ok(AUDIT_ACTION_FILTER.includes(action), action);
        }
        for (const object of [...Object.values(ADMIN_LISTS), 'users', 'partners', 'orders', 'notification_outbox']) assert.notEqual(auditObjectLabel(object), 'Autre', object);
    });

    test('la fiche est fermée avant le nettoyage du journal, lui-même avant la fermeture du compte de connexion', () => {
        const src = read('lib/admin/admin.service.ts');
        const order = ['await AdminService.closePartnerSales(', 'await AdminService.pseudonymizeJournal(', 'supabase.auth.admin.updateUserById('].map((s) => src.indexOf(s));
        assert.ok(order.every((i) => i > 0), JSON.stringify(order));
        assert.deepEqual([...order].sort((a, b) => a - b), order);
    });

    test('l’écran des partenaires demande le dossier au serveur à chaque ouverture', () => {
        const src = read('components/admin/PartnerCandidates.tsx');
        assert.match(src, /fetch\(`\/api\/admin\/partners\/\$\{encodeURIComponent\(partnerId\)\}`/);
        assert.equal(src.split('setIsDetailsModalOpen(true)').length - 1, 1, 'une seule façon d’ouvrir le dossier');
    });
});

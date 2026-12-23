/**
 * Lot « Droits admin — A » — contrôles sans base (rapport docs/audit/droits-admin-partenaires.md) :
 *  9. (test manquant n° 9, M1, I2) vue de supervision : bandeau, et aucun bouton d'action du pilotage n'est rendu à un compte
 *     d'administration ; toute nouvelle écriture dans le pilotage doit être inscrite ici avec ce qui la cache ;
 *  - Q3 : les raisons fermées de l'écran et de la base sont les mêmes ;
 *  - Q4, Q5 : rien n'est coché d'avance ; Q2, M3, M7, Q9 : chaque avis nomme l'administration et donne le motif ;
 *  - M2, M4, M5, C5, C6 : routes et droits retirés, droits lus par admin_can.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ADMIN_PERMISSIONS } from '../../lib/admin/permissions';
import { REFUND_MOTIVES, refundReason } from '../../lib/admin/refund-motives';
import { NOTIFICATION_CATALOG } from '../../lib/notifications/catalog';

const ROOT = process.cwd();
const read = (rel: string): string => fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/\r\n/g, '\n');
const MIGRATIONS = fs.readdirSync(path.join(ROOT, 'supabase', 'migrations')).filter((f) => f.includes('_ldroa_')).sort();
const migration = (part: string): string => read(`supabase/migrations/${MIGRATIONS.find((f) => f.includes(part))}`);

function walk(rel: string): string[] {
    const full = path.join(ROOT, rel);
    if (!fs.existsSync(full)) return [];
    if (fs.statSync(full).isFile()) return [rel];
    return fs.readdirSync(full).flatMap((n) => walk(`${rel}/${n}`)).filter((f) => /\.tsx?$/.test(f));
}

/**
 * Chaque fichier du pilotage qui écrit (POST, PUT, PATCH, DELETE), et la ligne qui empêche un compte d'administration de voir son
 * bouton. Un fichier qui se met à écrire sans être ici rend le test rouge.
 */
const WRITERS: Readonly<Record<string, ReadonlyArray<[file: string, guard: string]>>> = {
    'app/partner/events/[id]/page.tsx': [
        ['app/partner/events/[id]/page.tsx', 'const hasActions = !supervision && ('],
        ['app/partner/events/[id]/page.tsx', 'action={ov.can_edit && !supervision ? ('],
    ],
    // Le serveur rend can_mark à la seule propriétaire ; le marquage du SUPERADMIN n'existe que sur la fiche d'administration
    'components/partner/pilotage/CashRefundsList.tsx': [
        ['components/partner/pilotage/CashRefundsList.tsx', "const adminMarks = adminView && !data?.can_mark && hasRole('SUPERADMIN');"],
        ['components/partner/pilotage/CashRefundsList.tsx', 'if (!data?.can_mark) return <span'],
    ],
    'components/partner/pilotage/CashTab.tsx': [
        ['components/partner/pilotage/CashTab.tsx', 'const canCloseShifts = !supervision;'],
        ['components/partner/pilotage/CashTab.tsx', 'const canValidateDiscrepancies = !supervision;'],
        ['components/partner/pilotage/CashTab.tsx', '{!supervision && (\n                        <Button variant={data.pin.hasPin'],
    ],
    'components/partner/pilotage/InvitationsTab.tsx': [
        ['components/partner/pilotage/InvitationsTab.tsx', '...(supervision ? [] : [{'],
        ['components/partner/pilotage/InvitationsTab.tsx', 'if (supervision) {\n        form = null;'],
    ],
    'components/partner/pilotage/ParticipantsExport.tsx': [
        ['components/partner/pilotage/ClosingTab.tsx', '{!supervision && <ParticipantsExport eventId={eventId} />}'],
    ],
    'components/partner/pilotage/TicketRefundPanel.tsx': [
        ['components/partner/pilotage/SalesTab.tsx', '{!supervision && <TicketRefundPanel '],
    ],
    // can_manage : faux pour tout compte d'administration (app/api/partner/team/route.ts, prouvé par finition1-equipe)
    'components/partner/team/TeamDialogs.tsx': [['components/partner/team/TeamPanel.tsx', 'const canInvite = canManage && ']],
    'components/partner/team/TeamPanel.tsx': [
        ['components/partner/team/TeamPanel.tsx', 'const canManage = data?.can_manage === true;'],
        ['components/partner/team/TeamPanel.tsx', 'if (!canManage) return null;'],
    ],
};
const SUPERVISED = ['app/partner/events/[id]/page.tsx', 'app/partner/events/[id]/porte', 'app/partner/events/[id]/team', 'app/partner/team',
    'app/partner/layout.tsx', 'components/partner/pilotage', 'components/partner/team'];

describe('9. vue de supervision : aucun bouton d’action pour un compte d’administration (M1, I2)', () => {
    test('chaque écriture du pilotage est connue, et cachée en supervision', () => {
        const writers = SUPERVISED.flatMap(walk).filter((f) => /['"](POST|PUT|PATCH|DELETE)['"]/.test(read(f))).sort();
        assert.deepEqual(writers, Object.keys(WRITERS).sort(), 'fichier du pilotage qui écrit : l’inscrire avec la ligne qui le cache à l’administration');
        for (const [writer, guards] of Object.entries(WRITERS)) {
            for (const [file, guard] of guards) assert.ok(read(file).includes(guard), `${writer} : garde absente de ${file} : ${guard}`);
        }
    });

    test('bandeau « Lecture seule — vue de supervision », posé en tête de l’espace partenaire', () => {
        assert.match(read('components/partner/SupervisionBanner.tsx'), /'Lecture seule — vue de supervision'/);
        const layout = read('app/partner/layout.tsx');
        assert.match(layout, /\{supervision && <SupervisionBanner /);
        assert.match(layout, /\{readable \? children : \(/, 'les pages qui ne servent qu’à agir ne s’affichent pas');
    });

    test('C2, décision du 23/12 : l’écart de caisse ne se valide sur la fiche d’administration que pour un SUPERADMIN et un partenaire suspendu', () => {
        assert.match(read('app/admin/events/[id]/page.tsx'), /\{organizer\?\.status === 'SUSPENDU' && hasRole\('SUPERADMIN'\) && <SuspendedPartnerDiscrepancies /);
        assert.match(read('app/api/admin/shifts/[id]/validate-discrepancy/route.ts'), /requireSuperadmin: true/);
    });

    test('la supervision est la même règle à l’écran et au serveur ; l’équipe n’est jamais gérable par l’administration', () => {
        assert.match(read('components/partner/useSupervision.ts'), /hasAnyRole\(\['ADMIN', 'SUPERADMIN'\]\) && !hasRole\('PARTENAIRE'\)/);
        assert.match(read('lib/auth/admin-boundary.ts'), /\(roles\.includes\('ADMIN'\) \|\| roles\.includes\('SUPERADMIN'\)\) && !roles\.includes\('PARTENAIRE'\)/);
        assert.match(read('app/api/partner/team/route.ts'), /can_manage/);
    });
});

describe('Q3 — raisons fermées : l’écran et la base disent la même chose', () => {
    test('private.admin_refund_reason_ok accepte exactement les libellés de lib/admin/refund-motives.ts', () => {
        const sql = migration('_argent.sql');
        const body = /FUNCTION private\.admin_refund_reason_ok[\s\S]*?ARRAY\[([\s\S]*?)\]/.exec(sql)?.[1];
        assert.ok(body, 'liste absente de la migration');
        const labels = [...body.matchAll(/'((?:[^']|'')*)'/g)].map((m) => m[1].replace(/''/g, "'"));
        assert.deepEqual(labels, REFUND_MOTIVES.map((m) => m.label));
    });

    test('une raison hors liste ou un commentaire trop court ne part pas', () => {
        assert.equal(refundReason('AUTRE', 'Un commentaire assez long'), null);
        assert.equal(refundReason('CLIENT_EMPECHE', 'abc'), null);
        assert.equal(refundReason('CLIENT_EMPECHE', '  Malade   ce soir '), 'Demande du client : ne peut plus venir — Malade ce soir');
    });
});

describe('Q4, Q5 — rien de coché d’avance', () => {
    test('payeur et faute : vides à l’ouverture ; la base refuse sans choix', () => {
        const src = read('components/orders/admin/AdminOrderMoneyActions.tsx');
        assert.equal((src.match(/useState<RefundPayer \| null>\(null\)/g) ?? []).length >= 2, true, 'annulation et absence : payeur vide');
        assert.doesNotMatch(src, /setPayer\('(ETABLISSEMENT|EVENT_VILLAGE)'\)/);
        assert.match(src, /useState\(false\);\s*\n\s*const \[payer, setPayer\]/, 'faute non cochée');
        assert.equal((migration('_argent.sql').match(/PAYER_REQUIRED/g) ?? []).length >= 2, true);
    });

    test('espèces rendues : la situation n’est pas choisie d’avance', () => {
        assert.match(read('components/partner/pilotage/CashRefundsList.tsx'), /useState<OrganizerSituation \| null>\(null\)/);
    });
});

describe('avis au partenaire : l’administration nommée, motif donné (C3, Q3, Q9, M3, M7)', () => {
    const REASON = 'Motif unique du test';
    const sample = (type: keyof typeof NOTIFICATION_CATALOG, extra: Record<string, unknown>): string => {
        const t = NOTIFICATION_CATALOG[type] as unknown as { sample: object; inApp: (d: object) => { content: string } };
        return t.inApp({ ...t.sample, ...extra }).content;
    };
    for (const type of ['WITHDRAWAL_DECIDED_BY_ADMIN', 'TICKET_REFUNDED_BY_ADMIN', 'REVIEW_HIDDEN_BY_ADMIN', 'EVENT_CANCELLED_BY_ADMIN',
        'SHIFT_DISCREPANCY_VALIDATED_BY_ADMIN'] as const) {
        test(type, () => {
            const text = sample(type, { reason: REASON });
            assert.match(text, /l['’]administration/i, text);
            assert.ok(text.includes(`Motif : ${REASON}`), text);
        });
    }
    test('PARTICIPANTS_EXPORTED_BY_ADMIN : la finalité est dite en clair', () => {
        for (const purpose of ['URGENT_EVENT_INFO', 'SAFETY_AND_RECEPTION']) {
            const text = sample('PARTICIPANTS_EXPORTED_BY_ADMIN', { purpose });
            assert.match(text, /^L'administration a exporté/);
            assert.match(text, /Motif : [a-zéè]/);
            assert.ok(!text.includes(purpose), text);
        }
    });
    test('contestation : un retrait, un remboursement et un avis masqué renvoient au support', () => {
        for (const type of ['WITHDRAWAL_DECIDED_BY_ADMIN', 'TICKET_REFUNDED_BY_ADMIN', 'REVIEW_HIDDEN_BY_ADMIN'] as const) {
            assert.match(sample(type, { reason: REASON }), /joignez le support/, type);
        }
    });
});

describe('ce que l’administration n’a plus (C5, C6, M2, M4, M5)', () => {
    test('M2 : l’ancienne route des mises en avant n’existe plus ; C5 : la route des services ne fait que lire', () => {
        assert.equal(fs.existsSync(path.join(ROOT, 'app/api/admin/promotions/route.ts')), false);
        assert.doesNotMatch(read('app/api/admin/services/route.ts'), /export (async function|const) (POST|PUT|PATCH|DELETE)/);
    });

    test('C6 : les routes du client ne connaissent plus les rôles d’administration', () => {
        for (const f of ['app/api/tickets/[id]/pdf/route.ts', 'app/api/halls/reservations/[id]/pdf/route.ts']) {
            assert.doesNotMatch(read(f), /'ADMIN'|'SUPERADMIN'|isAdmin/, f);
        }
    });

    test('M4 : les deux droits trompeurs ne sont plus dans la grille', () => {
        const all: readonly string[] = ADMIN_PERMISSIONS;
        assert.deepEqual(all.filter((p) => ['access.operate', 'partners.suspend'].includes(p)), []);
    });

    test('M5 : chaque lecture de droit redéfinie par le lot passe par admin_can', () => {
        const sql = migration('_droits.sql');
        for (const fn of ['public.has_admin_permission', 'private.campaign_is_manager', 'public.notif_admin_recipients']) {
            const body = new RegExp(`CREATE OR REPLACE FUNCTION ${fn.replace('.', '\\.')}\\([\\s\\S]*?\\$\\$([\\s\\S]*?)\\$\\$`).exec(sql)?.[1];
            assert.ok(body, `${fn} absente du lot`);
            assert.match(body, /public\.admin_can\(/, fn);
        }
    });
});

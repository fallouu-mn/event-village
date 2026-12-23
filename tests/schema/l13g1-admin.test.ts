/**
 * Lot 13g-1 — administration professionnelle, séparation des rôles, suppression de compte, liens mobiles.
 * Suites pures et statiques (sans base) : les refus DB sont prouvés par la migration (triggers relus ici) et
 * les parcours existants ; les écritures interdites aux admins sont prouvées par la règle pure
 * adminPartnerWriteForbidden, appliquée dans requireActiveSession.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { buildAndroidAssetLinks, buildAppleAppSiteAssociation } from '../../lib/mobile/deep-links';
import { periodDays, previousPeriod, resolvePeriod } from '../../lib/finance/period';
import { todoLinesFor, TODO_LINES } from '../../lib/admin/todo';
import { adminPartnerWriteForbidden, isAdminOnlyAccount } from '../../lib/auth/admin-boundary';
import { commissionsCsv, supportPersonDisplay, withdrawalsCsv } from '../../lib/admin/support-money';
import { adminSignalLabel } from '../../lib/admin/activity-feed';

const ROOT = process.cwd();
const read = (rel: string) => readFileSync(join(ROOT, rel), 'utf8');

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else if (/\.(ts|tsx)$/.test(name)) out.push(full);
  }
  return out;
}

const FINGERPRINT = 'AA:BB:CC:DD:EE:FF:00:11:22:33:44:55:66:77:88:99:AA:BB:CC:DD:EE:FF:00:11:22:33:44:55:66:77:88:99';

describe('13g-1 décision 8 — liens profonds mobiles', () => {
  test('assetlinks : complet et valide → document Android ; incomplet ou invalide → null (route 404)', () => {
    const body = buildAndroidAssetLinks({ packageName: 'sn.eventvillage.app', fingerprints: FINGERPRINT }) as Array<{ target: { package_name: string; sha256_cert_fingerprints: string[] } }>;
    assert.equal(body[0].target.package_name, 'sn.eventvillage.app');
    assert.deepEqual(body[0].target.sha256_cert_fingerprints, [FINGERPRINT]);
    assert.equal(buildAndroidAssetLinks({}), null);
    assert.equal(buildAndroidAssetLinks({ packageName: 'sn.eventvillage.app' }), null);
    assert.equal(buildAndroidAssetLinks({ packageName: 'Pas Un Package', fingerprints: FINGERPRINT }), null);
    assert.equal(buildAndroidAssetLinks({ packageName: 'sn.eventvillage.app', fingerprints: 'ZZ:11' }), null);
  });

  test('apple : identifiant valide → chemins associés dont le retour de paiement ; sinon null', () => {
    const body = buildAppleAppSiteAssociation({ appleAppId: 'ABC1234567.sn.eventvillage.app' }) as { applinks: { details: Array<{ appID: string; paths: string[] }> } };
    assert.equal(body.applinks.details[0].appID, 'ABC1234567.sn.eventvillage.app');
    assert.ok(body.applinks.details[0].paths.includes('/paiement/*'));
    assert.equal(buildAppleAppSiteAssociation({}), null);
    assert.equal(buildAppleAppSiteAssociation({ appleAppId: 'sn.eventvillage.app' }), null);
  });

  test('routes servies sans session : middleware public, variables documentées', () => {
    assert.match(read('middleware.ts'), /'\/\.well-known\/'/);
    assert.match(read('app/.well-known/assetlinks.json/route.ts'), /force-dynamic/);
    assert.match(read('app/.well-known/apple-app-site-association/route.ts'), /force-dynamic/);
    const envExample = read('.env.example');
    for (const name of ['MOBILE_ANDROID_PACKAGE_NAME', 'MOBILE_ANDROID_SHA256_CERT_FINGERPRINTS', 'MOBILE_APPLE_APP_ID']) {
      assert.ok(envExample.includes(name), `variable ${name} absente de .env.example`);
    }
    assert.match(read('docs/passation/05-application-mobile.md'), /well-known|MOBILE_/);
  });
});

describe('13g-1 décision 4 — périodes du tableau de bord', () => {
  const now = new Date('2026-12-13T12:00:00Z');
  test('période précédente comparable : 7d, 30d et mois écoulé', () => {
    const current7 = resolvePeriod({ period: '7d' }, now);
    assert.equal(current7.ok, true);
    if (current7.ok) {
      assert.equal(current7.period.firstDay, '2026-12-07');
      assert.equal(current7.period.lastDay, '2026-12-13');
      assert.equal(periodDays(current7.period).length, 7);
    }
    const prev7 = previousPeriod('7d', now);
    assert.equal(prev7.firstDay, '2026-11-30');
    assert.equal(prev7.lastDay, '2026-12-06');
    const prev30 = previousPeriod('30d', now);
    assert.equal(prev30.firstDay, '2026-10-15');
    assert.equal(prev30.lastDay, '2026-11-13');
    const prevMonth = previousPeriod('month', now);
    assert.equal(prevMonth.firstDay, '2026-11-01');
    assert.equal(prevMonth.lastDay, '2026-11-13');
  });

  test('dashboard : sélecteur de période, graphique, fil d’activité, zéro doublon d’argent', () => {
    const page = read('app/admin/dashboard/page.tsx');
    assert.match(page, /PERIOD_OPTIONS/);
    assert.match(page, /Ventes par jour/);
    assert.match(page, /Activité récente/);
    assert.match(page, /tickets=\$\{[^}]*\}|period=\$\{periodKey\}/);
    assert.ok(!page.includes('MoneyWaiting'), 'le bloc Argent qui attend ne doit plus être rendu en double');
    assert.ok(!page.includes('id="argent-qui-attend"'));
    const todo = read('components/admin/TodoToday.tsx');
    assert.match(todo, /À faire maintenant/);
    assert.match(todo, /Rien à faire pour le moment/);
    assert.ok(!todo.includes("TODO_SPECS[k as CardKey].upToDate"), 'les lignes à jour (« : aucun ») ne sont plus listées');
    assert.ok(!todo.includes(': aucun\''), 'plus de libellé « : aucun » dans TodoToday');
  });

  test('fil d’activité : libellés français, repli sobre', () => {
    assert.equal(adminSignalLabel('EVENT_SUBMITTED'), 'Événement soumis à validation');
    assert.equal(adminSignalLabel('REFUND_TO_RETRY'), 'Remboursement ou retrait à reprendre');
    assert.equal(adminSignalLabel('INCONNU'), 'Activité de la plateforme');
  });
});

describe('13g-1 décision 1 — séparation des rôles (règle pure)', () => {
  const adminOnly = ['ADMIN'];
  const superAdmin = ['SUPERADMIN'];
  const partner = ['PARTENAIRE'];
  const client = ['CLIENT'];

  test('comptes concernés : admin ou superadmin sans rôle partenaire', () => {
    assert.equal(isAdminOnlyAccount(adminOnly), true);
    assert.equal(isAdminOnlyAccount(superAdmin), true);
    assert.equal(isAdminOnlyAccount(partner), false);
    assert.equal(isAdminOnlyAccount(['ADMIN', 'PARTENAIRE']), false);
    assert.equal(isAdminOnlyAccount(client), false);
  });

  test('écritures interdites à un admin seul dans l’espace partenaire et au contrôleur', () => {
    const forbidden: Array<[string, string]> = [
      ['POST', '/api/partner/events'],
      ['POST', '/api/partner/events/11111111-1111-1111-1111-111111111111/invitations'],
      ['POST', '/api/partner/team/invitations'],
      ['PATCH', '/api/partner/team/assignments/11111111-1111-1111-1111-111111111111'],
      ['POST', '/api/controller/scan'],
      ['POST', '/api/controller/scan/lookup'],
      ['POST', '/api/controller/counter-sale'],
      ['POST', '/api/controller/counter-sale/quote'],
      ['POST', '/api/controller/shifts/open'],
    ];
    for (const [method, pathname] of forbidden) {
      assert.equal(adminPartnerWriteForbidden({ roles: adminOnly, method, pathname }), true, `${method} ${pathname}`);
      assert.equal(adminPartnerWriteForbidden({ roles: superAdmin, method, pathname }), true, `superadmin ${method} ${pathname}`);
    }
  });

  test('lectures et exemptions explicites restent ouvertes', () => {
    assert.equal(adminPartnerWriteForbidden({ roles: adminOnly, method: 'GET', pathname: '/api/partner/events' }), false);
    assert.equal(adminPartnerWriteForbidden({ roles: adminOnly, method: 'GET', pathname: '/api/controller/scans' }), false);
    assert.equal(adminPartnerWriteForbidden({ roles: adminOnly, method: 'POST', pathname: '/api/partner/events/11111111-1111-1111-1111-111111111111/participants-export' }), false);
    assert.equal(adminPartnerWriteForbidden({ roles: adminOnly, method: 'POST', pathname: '/api/partner/events/11111111-1111-1111-1111-111111111111/tickets/22222222-2222-2222-2222-222222222222/refund' }), true);
    // Lot « Droits admin — A » (Q3, Q6, C2 ; modification signalée au rapport, false → true) : rembourser, changer le statut et
    // annuler passent par /api/admin/… avec motif et journal ; valider un écart de caisse n'existe plus pour l'administration.
    assert.equal(adminPartnerWriteForbidden({ roles: adminOnly, method: 'POST', pathname: '/api/partner/events/11111111-1111-1111-1111-111111111111/transition' }), true);
    assert.equal(adminPartnerWriteForbidden({ roles: adminOnly, method: 'POST', pathname: '/api/partner/events/11111111-1111-1111-1111-111111111111/cancel' }), true);
    assert.equal(adminPartnerWriteForbidden({ roles: adminOnly, method: 'POST', pathname: '/api/partner/shifts/11111111-1111-1111-1111-111111111111/validate-discrepancy' }), true);
    for (const pathname of ['/api/admin/tickets/22222222-2222-2222-2222-222222222222/refund', '/api/admin/events/11111111-1111-1111-1111-111111111111/transition', '/api/admin/events/11111111-1111-1111-1111-111111111111/cancel']) {
      assert.equal(adminPartnerWriteForbidden({ roles: adminOnly, method: 'POST', pathname }), false, pathname);
    }
    // Contenu déjà refusé par le service (ADMIN_CANNOT_EDIT conservé) : exemptions de code, pas d'ouverture.
    assert.equal(adminPartnerWriteForbidden({ roles: adminOnly, method: 'PUT', pathname: '/api/partner/events/11111111-1111-1111-1111-111111111111' }), false);
    assert.equal(adminPartnerWriteForbidden({ roles: adminOnly, method: 'DELETE', pathname: '/api/partner/events/11111111-1111-1111-1111-111111111111' }), false);
    assert.equal(adminPartnerWriteForbidden({ roles: adminOnly, method: 'PUT', pathname: '/api/partner/events/11111111-1111-1111-1111-111111111111/zones' }), false);
    assert.equal(adminPartnerWriteForbidden({ roles: adminOnly, method: 'PATCH', pathname: '/api/controller/profile' }), false);
    assert.equal(adminPartnerWriteForbidden({ roles: partner, method: 'POST', pathname: '/api/partner/events' }), false);
    assert.equal(adminPartnerWriteForbidden({ roles: client, method: 'POST', pathname: '/api/partner/events' }), false);
    assert.equal(adminPartnerWriteForbidden({ roles: adminOnly, method: 'POST', pathname: '/api/admin/partners/11111111-1111-1111-1111-111111111111/status' }), false);
    assert.equal(adminPartnerWriteForbidden({ roles: adminOnly, method: 'POST', pathname: '/api/orders' }), false);
  });

  test('branchements : garde centrale, scanner retiré des menus et de l’URL, refus en base', () => {
    assert.match(read('lib/auth/session.ts'), /ADMIN_PARTNER_READ_ONLY/);
    const nav = read('components/layout/admin-nav.ts');
    assert.ok(!nav.includes("href: '/scan'"), 'plus d’entrée Scanner dans le menu admin');
    assert.match(read('middleware.ts'), /CONTROLEUR', 'PARTENAIRE'/);
    const rolesMigration = read('supabase/migrations/20270220000001_l13g1_roles.sql');
    // Garde en base en AFTER nommé zzz_ : elle passe après la promotion existante (nettoyage
    // transactionnel contrôleur→admin), qui reste prouvée par cvf1c-t1-promotion/affectations.
    assert.match(rolesMigration, /CREATE TRIGGER zzz_l13g1_user_roles_separation\s+AFTER INSERT OR UPDATE OF user_id, role/);
    assert.match(rolesMigration, /l13g1_partners_no_admin_fiche/);
    assert.match(rolesMigration, /array_remove\(array_remove\(v_target, 'CONTROLEUR'\), 'PARTENAIRE'\)/);
    assert.match(read('tests/helpers/recopies-declarees.ts'), /20270220000001_l13g1_roles\.sql/);
  });

  test('lignes « À faire maintenant » : droits simples et composite signalements', () => {
    assert.ok(todoLinesFor(['halls.validate']).includes('reports_to_handle'));
    assert.ok(todoLinesFor(['halls.validate']).includes('halls_to_validate'));
    assert.ok(todoLinesFor(['halls.validate']).includes('venues_to_validate'));
    assert.ok(!todoLinesFor(['halls.validate']).includes('events_to_validate'));
    assert.ok(!todoLinesFor([]).includes('reports_to_handle'));
    assert.ok(todoLinesFor(['communications.manage']).includes('campaigns_running'));
    // Lot « Droits admin — A » (Q10, modification signalée au rapport) : « créances » au super-administrateur seul (une ligne de moins)
    const every = ['events.write', 'halls.validate', 'partners.validate', 'communications.manage', 'notifications.read', 'notifications.write', 'refunds.manage', 'payments.read'];
    assert.equal(todoLinesFor(every, true).length, TODO_LINES.length);
    assert.equal(todoLinesFor(every).length, TODO_LINES.length - 1);
    assert.ok(!todoLinesFor(every).includes('debts') && todoLinesFor(every, true).includes('debts'));
    const todoMigration = read('supabase/migrations/20270220000002_l13g1_todo.sql');
    for (const key of ['halls_to_validate', 'venues_to_validate', 'reports_to_handle', 'products_to_verify', 'campaigns_running']) {
      assert.ok(todoMigration.includes(`'${key}'`), `migration todo sans la ligne ${key}`);
    }
  });
});

describe('13g-1 décisions 2 et 9 — réglages, motifs, SamirPay', () => {
  test('services : plus de « Pas prêt » ni de « Valeur risquée », confirmation avec conséquences', () => {
    const page = read('app/admin/finance-settings/page.tsx');
    assert.ok(!page.includes('Pas prêt pour le public'));
    assert.ok(!page.includes('Valeur risquée'));
    assert.ok(!page.includes('ACTIVER'));
    assert.match(page, /Effet du réglage/);
    assert.match(page, /Le service devient visible et utilisable/);
    assert.match(page, /page introuvable/);
    assert.ok(!read('lib/settings/catalog.ts').includes('Pas prêt pour la mise en ligne'));
  });

  test('motif obligatoire dès la route pour refuser une salle ou un établissement', () => {
    for (const rel of ['app/api/admin/halls/[id]/validation/route.ts', 'app/api/admin/venues/[id]/validation/route.ts']) {
      const src = read(rel);
      assert.match(src, /REASON_REQUIRED/, rel);
      assert.match(src, /REFUSER/, rel);
    }
  });

  test('SamirPay : échec d’initialisation en 503 avec le message uniforme, jamais 502 au client', () => {
    const central = read('lib/payments/cashin-init.ts');
    assert.match(central, /PROVIDER_UNAVAILABLE_MESSAGE = 'Le paiement est momentanément indisponible, réessayez dans quelques minutes\.'/);
    assert.match(central, /status: 503/);
    for (const rel of [
      'lib/payments/checkout.service.ts',
      'lib/payments/payment.service.ts',
      'lib/halls/hall-payment.service.ts',
      'lib/tables/table-payment.service.ts',
      'lib/orders/order-payment.service.ts',
      'lib/event-tables/event-tables.server.ts',
    ]) {
      assert.match(read(rel), /failure\.status/, rel);
    }
  });

  test('signalements : SMS groupé des administrateurs branché dans la création', () => {
    const migration = read('supabase/migrations/20270220000005_l13g1_signalement_sms.sql');
    assert.match(migration, /ADMIN_CONTENT_REPORTED_SMS/);
    assert.match(migration, /notif_admin_report_sms\(v_admin, v_id::text\)/);
    assert.match(read('lib/notifications/catalog.ts'), /ADMIN_CONTENT_REPORTED_SMS/);
    assert.match(read('lib/notifications/catalog.ts'), /adminReportSms/);
  });
});

describe('13g-1 décision 5 — plus de « En direct » en administration ni en espace partenaire', () => {
  test('aucune occurrence dans app/admin et app/partner', () => {
    for (const dir of ['app/admin', 'app/partner']) {
      for (const file of walk(join(ROOT, dir))) {
        assert.ok(!readFileSync(file, 'utf8').includes('En direct'), `« En direct » encore présent dans ${file.slice(ROOT.length + 1)}`);
      }
    }
  });
});

describe('13g-1 décision 6 — outils de support', () => {
  test('masquage : complet seulement avec le droit de lire les comptes', () => {
    const person = { first_name: 'Awa', last_name: 'Diop', phone: '771234567' };
    assert.deepEqual(supportPersonDisplay(person, true), { name: 'Awa Diop', phone: '771234567' });
    assert.deepEqual(supportPersonDisplay(person, false), { name: 'Awa D.', phone: '77*****67' });
    assert.deepEqual(supportPersonDisplay(null, true), { name: 'Compte supprimé ou inconnu', phone: '***' });
  });

  test('exports CSV : en-têtes, BOM et échappement', () => {
    const w = withdrawalsCsv([{ createdAt: '2026-12-01', accountKind: 'Organisateur', ownerName: 'Awa; D.', ownerPhone: '77*****67', grossAmount: 10000, feeAmount: 100, netAmount: 9900, status: 'Versé' }]);
    assert.equal(w.charCodeAt(0), 0xFEFF);
    assert.match(w, /Net versé \(F CFA\)/);
    assert.match(w, /"Awa; D\."/);
    const c = commissionsCsv([{ createdAt: '2026-12-01', sponsorName: 'Awa D.', referredName: 'Moussa', generation: 'N1', type: 'CLIENT', amount: 250, status: 'Versée' }]);
    assert.match(c, /Commission|Montant \(F CFA\)/);
    assert.match(c, /Moussa/);
  });

  test('branchements : journalisation des recherches et exports, audit paginé', () => {
    assert.match(read('app/api/admin/support/tickets-by-phone/route.ts'), /SUPPORT_TICKET_SEARCH_BY_PHONE/);
    assert.match(read('app/api/admin/support/tickets-by-phone/route.ts'), /requiredPermission: 'payments\.read'/);
    assert.match(read('app/api/admin/withdrawals/route.ts'), /ADMIN_WITHDRAWALS_EXPORTED/);
    assert.match(read('app/api/admin/commissions/route.ts'), /ADMIN_COMMISSIONS_EXPORTED/);
    const auditRoute = read('app/api/admin/audit/route.ts');
    assert.match(auditRoute, /searchParams\.get\('page'\)/);
    assert.match(auditRoute, /count: 'exact'/);
    const auditPage = read('app/admin/audit/page.tsx');
    assert.match(auditPage, /<Pagination/);
    assert.match(auditPage, /Rôle à l’action/);
  });
});

describe('13g-1 décision 7 — suppression du compte', () => {
  test('code SMS dédié de bout en bout (objet OTP, type SMS, contrainte en base)', () => {
    assert.match(read('lib/auth/otp-store.ts'), /'ACCOUNT_DELETION'/);
    assert.match(read('lib/sms/mtarget.service.ts'), /ACCOUNT_DELETION: 'OTP_ACCOUNT_DELETION'/);
    assert.match(read('lib/notifications/catalog.ts'), /OTP_ACCOUNT_DELETION/);
    assert.match(read('supabase/migrations/20270220000003_l13g1_suppression_compte.sql'), /ACCOUNT_DELETION/);
  });

  test('conditions revérifiées avant l’envoi du code et au moment de l’acte', () => {
    const otpRoute = read('app/api/account/deletion/otp/route.ts');
    assert.match(otpRoute, /deletionStatusFor/);
    assert.match(otpRoute, /requireVerifiedPhone/);
    const confirmRoute = read('app/api/account/deletion/route.ts');
    assert.match(confirmRoute, /verifyStoredOtp\(phone, parsed\.data\.code, 'ACCOUNT_DELETION'\)/);
    assert.match(confirmRoute, /acknowledgeUpcomingTickets/);
    assert.match(confirmRoute, /selfService: true/);
    const preconditions = read('lib/account/deletion-preconditions.ts');
    for (const code of ['WITHDRAWABLE_BALANCE', 'WITHDRAWAL_IN_PROGRESS', 'UPCOMING_ORGANIZED_EVENT', 'PHONE_NOT_VERIFIED']) {
      assert.ok(preconditions.includes(code), `condition ${code} absente`);
    }
  });

  test('moteur : auto-suppression distincte de la suppression admin (garde et avis)', () => {
    const service = read('lib/admin/admin.service.ts');
    // Lot « Droits admin — A » (C7, modification signalée au rapport) : motif et session de l'auteur ajoutés aux options
    assert.match(service, /opts: \{ selfService\?: boolean; /);
    assert.match(service, /!opts\.selfService && targetUserId === actor\.id/);
    assert.match(service, /targetUser && !opts\.selfService/);
  });

  test('écran : profil → fenêtre → code SMS ; politique de confidentialité v1.1', () => {
    assert.match(read('app/profile/page.tsx'), /AccountDeletionDialog/);
    assert.match(read('app/profile/page.tsx'), /Supprimer mon compte/);
    const dialog = read('components/profile/AccountDeletionDialog.tsx');
    assert.match(dialog, /Recevoir le code SMS/);
    assert.match(dialog, /Billets à venir/);
    const legal = read('supabase/migrations/20270220000004_l13g1_confidentialite_v11.sql');
    assert.match(legal, /'CONFIDENTIALITE', '1\.1'/);
    assert.match(legal, /Depuis votre profil/);
    assert.match(legal, /argent retirable/);
  });
});

describe('13g-1 décision 3 — fenêtre de confirmation partagée', () => {
  test('un seul composant : ConfirmDialog sur Modal (danger à droite, fondus et montée, mouvement réduit)', () => {
    const confirm = read('components/ui/ConfirmDialog.tsx');
    assert.match(confirm, /role="alertdialog"/);
    assert.match(confirm, /variant === 'danger' \? 'danger' : 'primary'/);
    const globals = read('app/globals.css');
    assert.match(globals, /evZoomIn/);
    assert.match(globals, /translateY\(8px\)/);
    assert.match(globals, /prefers-reduced-motion: reduce/);
    assert.ok(!read('app/admin/finance-settings/page.tsx').includes('window.confirm'));
  });
});

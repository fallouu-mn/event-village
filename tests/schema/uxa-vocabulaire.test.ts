/**
 * Lot UX-A (§2 points 2, 3, 6, 15 et §3 A) — vocabulaire unique du glossaire, sans base :
 * « F CFA », « jauge », « origine », « catégorie », « refusé », « permissions », « Mes événements »,
 * « offre », « Super-administrateur », « Solde disponible », « Billets reçus », « Notifications »,
 * un seul nom par destination dans la barre du bas, et l'ancien texte long de numéro invalide disparu.
 * Les gardes d'ensemble (design-anciens-noms, textes-techniques-9bis) restent vertes par ailleurs.
 */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { NOTIFICATION_CATALOG } from '../../lib/notifications/catalog';

const ROOT = path.resolve(process.cwd());
const read = (rel: string): string => fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/\r\n/g, '\n');

/** Retire commentaires de bloc et de ligne (les écrans gardent leurs commentaires de conception). */
function stripComments(src: string): string {
  return src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
}
const code = (rel: string): string => stripComments(read(rel));

describe('UX-A — F CFA partout où un montant est nommé', () => {
  test('toast de retrait, exports admin, minimum de retrait, montant entier, prix par jour', () => {
    assert.ok(code('lib/messages/toast-messages.ts').includes('F CFA a été transmise'), 'toast de retrait');
    assert.ok(!read('lib/messages/toast-messages.ts').includes('FCFA'), 'plus de FCFA dans les toasts');
    const exports = read('lib/admin/support-money.ts');
    assert.ok(exports.includes('(F CFA)'), 'en-têtes d’export en F CFA');
    assert.ok(!exports.includes('(FCFA)'), 'plus de (FCFA) dans les exports');
    assert.ok(read('lib/validations/payment.ts').includes('5 000 F CFA'), 'minimum de retrait');
    assert.ok(read('app/api/withdrawals/otp/route.ts').includes('Montant entier en F CFA attendu.'), 'montant entier');
    assert.ok(read('app/partner/mise-en-avant/[id]/page.tsx').includes('F CFA par jour'), 'prix par jour de la mise en avant');
  });
});

describe('UX-A — jauge, origine, catégorie', () => {
  test('jauge au lieu de capacité pour les événements (écrans, rapport, PDF)', () => {
    assert.ok(read('app/partner/dashboard/page.tsx').includes("header: 'Vendus / jauge'"), 'tableau de bord partenaire');
    assert.ok(read('components/events/EventForm.tsx').includes('label="Jauge"'), 'champ du formulaire');
    assert.ok(read('components/events/EventForm.tsx').includes("capacity: 'Jauge',"), 'libellé d’erreur du formulaire');
    assert.ok(read('components/partner/pilotage/ClosingReportSummary.tsx').includes('label="Quantités mises en vente"'), 'rapport de clôture');
    assert.ok(read('lib/partner/partner-dashboard.service.ts').includes('Quantités mises en vente'), 'PDF du rapport');
    assert.ok(read('components/events/EventReview.tsx').includes("['Jauge',"), 'vérification avant envoi');
    assert.ok(read('components/event-tables/SeatsGauge.tsx').includes('Indiquez la jauge totale'), 'jauge des tables d’événement');
    assert.ok(read('app/admin/events/[id]/page.tsx').includes("header: 'Quantité mise en vente'"), 'en-tête admin (plus de « Quota »)');
  });

  test('origine au lieu de canal dans le pilotage des ventes', () => {
    const sales = code('components/partner/pilotage/SalesTab.tsx');
    assert.ok(sales.includes("header: 'Origine'"), 'colonne Origine');
    assert.ok(sales.includes('title="Par origine"'), 'section Par origine');
    assert.ok(!sales.includes('Par canal'), 'plus de « Par canal »');
    const invitations = code('components/partner/pilotage/InvitationsTab.tsx');
    assert.ok(invitations.includes("header: 'Origine et prix'"), 'historique des invitations');
    assert.ok(!invitations.includes("'Canal et prix'"), 'plus de « Canal et prix »');
  });

  test('catégorie au lieu de tarif ; organisateur partout sur la fiche', () => {
    const ticketing = read('components/events/EventTicketing.tsx');
    assert.ok(ticketing.includes('Créez une autre catégorie pour une nouvelle catégorie.'), 'refus de prix verrouillé (sans vente comptée)');
    assert.ok(ticketing.includes('Créez une autre catégorie pour une nouvelle catégorie.`'), 'refus de prix verrouillé (avec motif)');
    assert.ok(!ticketing.includes('nouveau tarif'), 'plus de « nouveau tarif »');
    assert.ok(read('app/_accueil/HowItWorks.tsx').includes('Choisissez votre événement et vos billets'), 'accueil, étape billet « Choisissez » (lot design 2c : l’étape vit dans HowItWorks)');
    assert.ok(!code('app/events/[id]/page.tsx').includes('Proposé par'), 'fiche événement : Organisateur partout');
  });
});

describe('UX-A — refusé, permissions, offre, super-administrateur', () => {
  test('signalements refusés, jamais rejetés ; clients, jamais utilisateurs', () => {
    const page = code('app/admin/signalements/page.tsx');
    for (const wanted of ['Refusés', 'Refuser', 'Refuser le signalement', 'Signalement refusé.', 'signalées par les clients']) {
      assert.ok(page.includes(wanted), `signalements : « ${wanted} » présent`);
    }
    for (const banned of ["'Rejetés'", '>Rejeter<', "'Rejeté'", 'par les utilisateurs']) {
      assert.ok(!page.includes(banned), `signalements : « ${banned} » absent`);
    }
    assert.ok(read('app/api/admin/reports/route.ts').includes('« Traité » ou « Refusé »'), 'route des signalements');
  });

  test('permissions partout où l’écran parle de ce qu’un administrateur peut faire', () => {
    assert.ok(read('app/admin/mes-droits/page.tsx').includes('title="Mes permissions"'), 'page Mes permissions');
    assert.ok(read('components/layout/admin-nav.ts').includes("{ name: 'Mes permissions'"), 'menu admin');
    assert.ok(!code('components/layout/admin-nav.ts').includes("'Mes droits'"), 'plus de « Mes droits » au menu');
    const users = code('app/admin/users/page.tsx');
    for (const wanted of ['Enregistrer les permissions', 'Permissions illisibles', 'Permissions de ${selectedAdmin']) {
      assert.ok(users.includes(wanted), `comptes admin : « ${wanted} » présent`);
    }
    assert.ok(read('components/admin/TodoToday.tsx').includes('Voir mes permissions'), 'tableau de bord admin');
    assert.ok(!read('components/admin/TodoToday.tsx').includes('Voir mes droits'), 'plus de « Voir mes droits »');
    assert.ok(read('components/admin/RoleChangeDialog.tsx').includes('Agit selon les permissions que vous lui donnez.'), 'rôles en cartes');
  });

  test('offre au lieu de pack ; Super-administrateur dans le SMS d’alerte de permissions', () => {
    const entry = (NOTIFICATION_CATALOG as unknown as Record<string, { inApp?: (d: Record<string, unknown>) => { title: string; content: string }; sample: Record<string, unknown> }>).SUBSCRIPTION_ACTIVATED;
    const rendered = entry.inApp!(entry.sample);
    assert.ok(rendered.content.includes('Votre offre'), `abonnement activé : ${rendered.content}`);
    assert.ok(!rendered.content.includes('pack'), 'plus de « pack »');
    const alert = read('lib/notifications/catalog.ts');
    assert.ok(alert.includes("'Un super-administrateur'"), 'repli du SMS d’alerte');
    assert.ok(!alert.includes("'Un super-admin'"), 'plus de repli « super-admin »');
  });
});

describe('UX-A — Mes événements, Solde disponible, Billets reçus, Notifications', () => {
  test('Mes événements au lieu de Mes soirées (contrôleur, profil, historique)', () => {
    for (const f of ['app/controller/profile/page.tsx', 'app/profile/soirees/page.tsx', 'app/profile/soirees/loading.tsx', 'app/profile/page.tsx']) {
      assert.ok(!code(f).includes('Mes soirées'), `${f} : plus de « Mes soirées »`);
    }
    assert.ok(read('app/controller/profile/page.tsx').includes('Mes événements'), 'profil contrôleur');
    assert.ok(read('app/profile/soirees/page.tsx').includes('title="Mes événements"'), 'page d’historique');
    assert.ok(read('app/profile/page.tsx').includes("title: 'Mes événements'"), 'menu du profil client');
  });

  test('Solde disponible au profil ; Billets reçus dans Mes billets', () => {
    assert.ok(read('components/profile/ActivitySummary.tsx').includes('label="Solde disponible"'), 'synthèse du profil');
    assert.ok(read('app/tickets/TicketsView.tsx').includes("label: 'Billets reçus'"), 'onglet des billets reçus');
    assert.ok(code('components/tickets/PhoneVerifyDialog.tsx').includes('onglet « Billets reçus »'), 'vérification du numéro');
  });

  test('barre du bas : un seul nom par destination ; le compteur des non-lues ne vit que sur la cloche (lot design 2a)', () => {
    const layout = read('components/layout/AppLayout.tsx');
    assert.ok(!layout.includes("{ name: 'Notifications', href: '/notifications'"), 'plus d’onglet Notifications (doublon de la cloche, décision de Fallou)');
    assert.ok(layout.includes("{ name: 'Favoris', href: '/profile/favoris'"), 'Favoris à la place des Notifications');
    assert.ok(layout.includes("{ name: 'Portefeuille', href: '/wallet'"), 'Portefeuille sans court « Gains »');
    assert.ok(!layout.includes("short: 'Alertes'"), 'plus de court « Alertes »');
    assert.ok(!layout.includes("short: 'Gains'"), 'plus de court « Gains »');
    assert.ok(!read('components/layout/BottomNav.tsx').includes('count'), 'aucun compteur dans la barre du bas');
    assert.ok(read('components/ui/CountBadge.tsx').includes("count > 99 ? '99+'"), 'badge en nombre sur la cloche seule (99+)');
  });
});

describe('UX-A — l’ancien texte long de numéro invalide a disparu des écrans convertis', () => {
  const OLD = 'Numéro invalide : mobile sénégalais de 9 chiffres commençant par 70, 75, 76, 77 ou 78.';
  test('paiement, portefeuille, transfert, finances, tables, commandes : la constante unique partout', () => {
    for (const f of [
      'components/payment/PaymentModal.tsx',
      'app/wallet/page.tsx',
      'app/partner/finance/page.tsx',
      'components/event-tables/client/PayStep.tsx',
      'components/orders/client/tracking/OrderPayPanel.tsx',
    ]) {
      const src = code(f);
      assert.ok(!src.includes(OLD), `${f} : ancien texte long encore présent`);
      assert.ok(src.includes('INVALID_SN_PHONE_MESSAGE'), `${f} : constante unique employée`);
    }
    assert.ok(!read('components/tickets/TransferModal.tsx').includes('saisissez un numéro de téléphone (par exemple'), 'transfert : plus de variante');
    assert.ok(!read('components/partner/pilotage/InvitationsTab.tsx').includes('PHONE_FORMAT_HELP'), 'invitations du pilotage : plus de texte propre');
  });
});

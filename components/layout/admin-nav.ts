import { Activity, Award, Banknote, BellRing, Building2, Calendar, CreditCard, DollarSign, FileText, Flag, HandCoins, KeyRound, LayoutDashboard, Megaphone, Scale, Settings2, ShieldCheck, Shapes, ShoppingBag, Sparkles, Ticket, Users } from 'lucide-react';
import type { NavItem } from './AppLayout';

export interface AdminNav {
  /** Barre latérale et tiroir, sur les pages de l'administration (groupes vides retirés). */
  groups: Array<{ label: string; items: NavItem[] }>;
  /** « Espaces professionnels », hors des pages de l'administration. */
  proItems: NavItem[];
  /** Barre du bas des pages de l'administration (5 cases au plus). */
  mobile: NavItem[];
}

/**
 * Finition 3b (E-34) — menu de l'administration selon les droits servis par /api/auth/me (`hasPermission` : lignes d'un
 * ADMIN, toutes pour un SUPERADMIN). Chargé à la demande par AppLayout (`import('./admin-nav')`) : rien de ce module
 * n'alourdit les pages publiques. Plus de « Scanner » pour un administrateur (lot 13g-1 : un compte admin
 * n'est pas contrôleur) ; « Réglages » avec settings.read ; « Mes
 * droits » pour un ADMIN ; plus de « Tarification » (retirée). Finition 3d (point 2) : « Sécurité du compte » (codes de
 * secours, son numéro) pour un SUPERADMIN. Design 1b : « À la une » (événements en tête de l'accueil) pour un
 * SUPERADMIN. Lot « Catégories » : « Catégories » (catégories d'événement) pour un SUPERADMIN. Le menu n'est qu'un confort : chaque page et chaque route refusent toujours côté serveur sans le droit (tests/parcours/f3b-securite.test.ts).
 */
export function buildAdminNav(can: (permission: string) => boolean, isSuperAdmin: boolean): AdminNav {
  const orders = can('payments.read') || can('refunds.manage');
  // Lot « Droits admin — A » (Q10) : finances globales au super-administrateur ; un administrateur « Gérer les remboursements »
  // garde la page Finance pour les remboursements à traiter, sans les chiffres
  const finance = isSuperAdmin || can('refunds.manage');
  const referral = can('users.read') || can('referrals.manage');
  // Lot « Légal A » (G28) : signalements de contenus, pour les administrateurs qui modèrent une sorte de fiche
  const moderation = can('events.write') || can('halls.validate') || can('partners.validate');
  const isAdminOnly = !isSuperAdmin;

  const adminNavGroups: Array<{ label: string; items: NavItem[] }> = [
    {
      label: 'Gestion',
      items: [
        ...(can('events.read') ? [{ name: 'Événements', href: '/admin/events', icon: Calendar }] : []),
        // Lot « Catégories » : types d'événement proposés aux organisateurs et sur l'accueil (super-administrateur)
        ...(isSuperAdmin ? [{ name: 'Catégories', href: '/admin/categories', icon: Shapes }] : []),
        ...(can('partners.read') ? [{ name: 'Partenaires', href: '/admin/partners', icon: Building2 }] : []),
        ...(can('payments.read') ? [{ name: 'Support billets', href: '/admin/support', icon: Ticket }] : []),
        ...(can('users.read') ? [{ name: 'Comptes', href: '/admin/users', icon: Users }] : []),
        ...(can('events.read') ? [{ name: 'Catalogues et services', href: '/admin/services', icon: Building2 }] : []),
        // Lot 10b (point 4) : file de validation des salles
        ...(can('halls.validate') ? [{ name: 'Salles à valider', href: '/admin/halls', icon: Building2 }] : []),
        // Lot 12c : produits « à vérifier » (mots de la liste, case « réglementé ») : décision de l'administration
        ...(can('partners.validate') ? [{ name: 'Produits à vérifier', href: '/admin/products', icon: ShieldCheck }] : []),
        // Lot 12d : commandes (liste, fiche, annulation, absence du client, signalements) : payments.read ou refunds.manage
        ...(orders ? [{ name: 'Commandes', href: '/admin/orders', icon: ShoppingBag }] : []),
        ...(moderation ? [{ name: 'Signalements', href: '/admin/signalements', icon: Flag }] : []),
        // Lot 13e : avis vérifiés des pages publiques (masquer, réafficher)
        ...(isSuperAdmin || can('partners.validate') ? [{ name: 'Avis', href: '/admin/avis', icon: Flag }] : []),
      ],
    },
    {
      label: 'Finances',
      items: [
        ...(finance ? [{ name: 'Finance', href: '/admin/finance', icon: DollarSign }] : []),
        ...(isSuperAdmin ? [{ name: 'Retraits', href: '/admin/retraits', icon: Banknote }] : []),
        // Lot 13a-1 : offres et abonnements des professionnels (super-administrateur)
        ...(isSuperAdmin ? [{ name: 'Abonnements', href: '/admin/abonnements', icon: CreditCard }] : []),
        // Lot 13b : mise en avant payante (durées, prix, emplacements, gestes) — super-administrateur
        ...(isSuperAdmin ? [{ name: 'Mise en avant', href: '/admin/mise-en-avant', icon: Megaphone }] : []),
      ],
    },
    {
      label: 'Engagement',
      items: [
        ...(referral ? [{ name: 'Parrainage', href: '/admin/referral', icon: Award }] : []),
        ...(isSuperAdmin ? [{ name: 'Commissions', href: '/admin/commissions', icon: HandCoins }] : []),
        ...(can('communications.manage') ? [{ name: 'Campagnes', href: '/admin/communications', icon: Megaphone }] : []),
        ...(isSuperAdmin ? [{ name: 'À la une', href: '/admin/a-la-une', icon: Sparkles }] : []),
      ],
    },
    {
      label: 'Système',
      items: [
        ...(can('settings.read') ? [{ name: 'Réglages', href: '/admin/finance-settings', icon: Settings2 }] : []),
        // Lot « Légal A » : informations légales et textes légaux (écriture : super-administrateur)
        ...(can('settings.read') ? [{ name: 'Informations légales', href: '/admin/informations-legales', icon: Scale }] : []),
        ...(isSuperAdmin ? [{ name: 'Journal d’audit', href: '/admin/audit', icon: FileText }] : []),
        // Lot « Préparation de la production » : erreurs du serveur et des navigateurs (super-administrateur)
        ...(isSuperAdmin ? [{ name: 'Erreurs', href: '/admin/erreurs', icon: Activity }] : []),
        ...(can('notifications.read') ? [{ name: 'Notifications', href: '/admin/notifications', icon: BellRing }] : []),
        ...(isAdminOnly ? [{ name: 'Mes permissions', href: '/admin/mes-droits', icon: KeyRound }] : []),
        ...(isSuperAdmin ? [{ name: 'Sécurité du compte', href: '/admin/securite', icon: ShieldCheck }] : []),
      ],
    },
  ];

  const proItems: NavItem[] = [{ name: 'Administration', href: '/admin/dashboard', icon: LayoutDashboard }];
  if (can('events.read')) proItems.push({ name: 'Événements à valider', href: '/admin/events', icon: Calendar });
  if (isSuperAdmin) proItems.push({ name: 'Catégories d’événement', href: '/admin/categories', icon: Shapes });
  if (can('partners.read')) proItems.push({ name: 'Partenaires', href: '/admin/partners', icon: Building2 });
  if (can('users.read')) proItems.push({ name: 'Comptes et administrateurs', href: '/admin/users', icon: Users });
  if (can('events.read')) proItems.push({ name: 'Catalogues et services', href: '/admin/services', icon: Building2 });
  if (can('halls.validate')) proItems.push({ name: 'Salles à valider', href: '/admin/halls', icon: Building2 });
  if (can('partners.validate')) proItems.push({ name: 'Produits à vérifier', href: '/admin/products', icon: ShieldCheck });
  if (orders) proItems.push({ name: 'Commandes', href: '/admin/orders', icon: ShoppingBag });
  if (moderation) proItems.push({ name: 'Signalements', href: '/admin/signalements', icon: Flag });
  if (finance) proItems.push({ name: 'Finance', href: '/admin/finance', icon: DollarSign });
  if (referral) proItems.push({ name: 'Parrainage et ambassadeurs', href: '/admin/referral', icon: Award });
  if (can('communications.manage')) proItems.push({ name: 'Campagnes', href: '/admin/communications', icon: Megaphone });
  if (isSuperAdmin) proItems.push({ name: 'À la une de l’accueil', href: '/admin/a-la-une', icon: Sparkles });
  if (can('settings.read')) proItems.push({ name: 'Réglages de la plateforme', href: '/admin/finance-settings', icon: Settings2 });
  if (can('settings.read')) proItems.push({ name: 'Informations légales', href: '/admin/informations-legales', icon: Scale });
  if (isSuperAdmin) proItems.push({ name: 'Journal d’audit', href: '/admin/audit', icon: Activity });
  if (isSuperAdmin) proItems.push({ name: 'Erreurs en production', href: '/admin/erreurs', icon: Activity });
  if (can('notifications.read')) proItems.push({ name: 'Notifications', href: '/admin/notifications', icon: BellRing });
  if (isAdminOnly) proItems.push({ name: 'Mes permissions', href: '/admin/mes-droits', icon: KeyRound });
  if (isSuperAdmin) proItems.push({ name: 'Sécurité du compte', href: '/admin/securite', icon: ShieldCheck });

  // Barre du bas : une entrée par écran ; chaque case suit le droit de sa page.
  const adminMobileItems: NavItem[] = [
    { name: 'Accueil', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Événements', short: 'Validation', href: '/admin/events', icon: Calendar },
    { name: 'Comptes', href: '/admin/users', icon: Users },
    { name: 'Finance', href: '/admin/finance', icon: DollarSign },
    { name: 'Audit', href: '/admin/audit', icon: Activity },
  ];
  const mobileVisible: Record<string, boolean> = {
    '/admin/dashboard': true,
    '/admin/events': can('events.read'),
    '/admin/users': can('users.read'),
    '/admin/finance': finance,
    '/admin/audit': true,
  };
  const mobile = adminMobileItems
    .filter((i) => i.href !== '/admin/audit' || isSuperAdmin)
    .filter((i) => mobileVisible[i.href]);

  return { groups: adminNavGroups.filter((g) => g.items.length > 0), proItems, mobile };
}

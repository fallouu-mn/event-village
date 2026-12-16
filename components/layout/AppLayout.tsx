'use client';

import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
// Design 1b (décision du 18/11) : liens préchargés à l'intention (survol, toucher, focus), pas à l'affichage
import Link from '@/components/ui/IntentLink';
import { usePathname } from 'next/navigation';
import {
  Home,
  Compass,
  Ticket,
  ShoppingBag,
  User,
  LayoutDashboard,
  QrCode,
  Calendar,
  Wallet,
  Building2,
  Utensils,
  LogIn,
  LogOut,
  Briefcase,
  Users,
  DollarSign,
  Activity,
  ShieldCheck,
  ArrowLeft,
  Heart,
  X,
  Menu,
  Search,
  Megaphone,
  Star,
  Store,
  type LucideIcon,
} from 'lucide-react';
import { Avatar } from '@/components/ui/Avatar';
import { Logo } from '@/components/ui/Logo';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { IconButton } from '@/components/ui/IconButton';
import { LinkButton } from '@/components/ui/LinkButton';
import { cn } from '@/components/ui/cn';
import { useAuth } from '@/components/providers/AuthProvider';
import { NotificationBell } from '@/components/notifications/NotificationBell';
import { SEARCH_LAUNCH_ATTR, SEARCH_OPEN_EVENT, setPendingSearch } from '@/components/search/search-events';
import { BottomNav, type BottomNavItem } from './BottomNav';
import { DesktopNav } from './DesktopNav';
import { AccountMenu } from './AccountMenu';

// Design 1d (point 9) : lanceur de la recherche instantanée, monté au premier geste sur un déclencheur (searchWanted).
// React.lazy et non next/dynamic (run 504) : next/dynamic ajoute son moteur au JavaScript de CHAQUE page (budget de
// /billet/hors-ligne dépassé) ; même schéma que NavigationProgressDifferee. Morceau introuvable (hors ligne) : le lien
// garde son rôle, jamais d'erreur.
const SearchLauncher = lazy(() => import('@/components/search/SearchLauncher')
  .then((m): { default: React.ComponentType } => ({ default: m.SearchLauncher }))
  .catch((): { default: React.ComponentType } => ({ default: () => null })));
// Design 1e (poids JavaScript de chaque page, budgets non relevés) : le menu du téléphone n'est chargé qu'à sa première
// ouverture, la barre latérale que dans les espaces organisatrice et administration ; React.lazy, comme le lanceur de la
// recherche. Morceau introuvable (hors ligne) : rien ne s'affiche, l'erreur est journalisée.
const lazyPart = <P,>(load: () => Promise<React.ComponentType<P>>, what: string) => lazy(() => load()
  .then((C) => ({ default: C }))
  .catch((err: unknown): { default: React.ComponentType<P> } => {
    console.error(`[mise en page] ${what} non chargé :`, err instanceof Error ? err.message : String(err));
    return { default: () => null };
  }));
const PushMenu = lazyPart(() => import('./PushMenu').then((m) => m.PushMenu), 'menu');
const ProSidebar = lazyPart(() => import('./ProSidebar').then((m) => m.ProSidebar), 'barre latérale');
// Lot 13e (A.3) : sélecteur d'activité, chargé seulement dans l'espace professionnel d'une fiche à plusieurs activités
const ActivitySwitcher = lazyPart(() => import('./ActivitySwitcher').then((m) => m.ActivitySwitcher), 'sélecteur d’activité');
import { COURIER_HOME_PATH, useFeatureFlags, type ClientFeatureFlags } from '@/lib/features/client';
import { isDeliverableEmail } from '@/lib/notifications/channels';
import { ACTIVE_SPACE_EVENT, readActiveSpace, spaceLabel, spacesOfActivities, writeActiveSpace, type ActiveSpace, type PartnerSpace } from '@/lib/partner/activity-spaces';

/** Interrupteur SUPERADMIN d'un service (features.halls_enabled, features.tables_enabled, features.orders_enabled). */
type FeatureKey = keyof ClientFeatureFlags;

export interface NavItem {
  name: string;
  /** Libellé court de la barre du bas (< 1024 px) quand le nom complet ne tient pas sur une ligne. */
  short?: string;
  href: string;
  icon: LucideIcon;
  /**
   * Lot 7 (7.3, D55) : entrée d'un service soumis à un interrupteur. Une liste : visible si l'un au moins est
   * ouvert (« Commandes » regroupe salles, tables et repas). Masquée tant que les interrupteurs ne sont pas lus.
   */
  feature?: FeatureKey | FeatureKey[];
  /** Lot 13e (A.3) : activité de l'entrée (masquée quand une autre activité est choisie dans le sélecteur). */
  space?: PartnerSpace;
}

/**
 * Entrée visible selon les interrupteurs lus par GET /api/features (useFeatureFlags) : une entrée de service
 * reste masquée tant que la réponse n'est pas arrivée (null), pour qu'aucune entrée n'apparaisse puis ne
 * disparaisse ; la page et la route répondent de toute façon 404 quand l'interrupteur est fermé.
 */
function isFeatureVisible(item: NavItem, flags: ClientFeatureFlags | null): boolean {
  if (!item.feature) return true;
  if (!flags) return false;
  const keys = Array.isArray(item.feature) ? item.feature : [item.feature];
  return keys.some((key) => flags[key]);
}

/** Pages rendues sans la coquille de l'application : le billet hors ligne (D26) est une page autonome. */
const BARE_ROUTES = new Set(['/billet/hors-ligne']);

/** Libellé humain du rôle principal (jamais le code brut). */
const ROLE_LABELS: Record<string, string> = {
  SUPERADMIN: 'Super-administrateur',
  ADMIN: 'Administrateur',
  PARTENAIRE: 'Partenaire',
  CONTROLEUR: 'Contrôleur',
  CLIENT: 'Client',
};

function roleLabel(role: string | null | undefined): string {
  return (role && ROLE_LABELS[role]) || 'Client';
}

/**
 * Lien de navigation, 44 px, page courante annoncée, tokens du thème. Design 1e : barre latérale (« side » : surlignage
 * glissant posé par ProSidebar, libellé et icône marqués pour le mode replié) ou menu du téléphone (« menu » :
 * lot design 2a, fond neutre chaud, page courante en pastille molle orange).
 */
type NavVariant = 'side' | 'menu';
function navLinkClass(active: boolean, variant: NavVariant = 'side'): string {
  if (variant === 'menu') {
    return cn(
      'relative flex min-h-12 items-center gap-3 rounded-xl px-3 text-base font-semibold leading-tight text-foreground-strong transition-colors duration-fast',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
      active ? 'bg-primary-soft text-primary-text' : 'hover:bg-muted',
    );
  }
  return cn(
    'relative flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors duration-150',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
    active ? 'font-semibold text-primary-text' : 'text-muted-foreground hover:bg-muted hover:text-foreground-strong',
  );
}

// Lot « Légal A » (G1) : le pied de page commun est rendu par app/layout.tsx hors de ce composant ; il ne s'affiche que
// sous l'enveloppe publique (data-ev-shell="public", règle de app/globals.css) : ni espaces pros ni pages nues
export const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const { user, profile, partner, isAuthenticated, isLoading, signOut, hasPermission } = useAuth();
  const featureFlags = useFeatureFlags();
  const visibleItems = (items: NavItem[]): NavItem[] => items.filter((item) => isFeatureVisible(item, featureFlags));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isUserLoggedIn = mounted && (isAuthenticated || !!user);
  const roles = mounted ? (profile?.roles || []) : [];
  // Lot 1B.1 : rôles uniquement depuis le profil servi par /api/auth/me (user_roles),
  // ni user_metadata ni numéro de téléphone « magique ».
  const isSuperAdmin = roles.includes('SUPERADMIN');
  const isAdmin = isSuperAdmin || roles.includes('ADMIN');
  const isPartner = roles.includes('PARTENAIRE');
  // Finition 1 (complément 11) : pour un contrôleur (sans rôle partenaire ni admin), le menu « Scanner » suit ses
  // événements (contrôle ouvert ou ouvrant dans les 24 h), pas le rôle du compte : /api/auth/me sert
  // profile.scanner_open (faux : application d'un client normal ; null, état illisible : menu gardé, le scanner refuse
  // lui-même hors de la plage). Partenaires et admins gardent leurs entrées.
  const scannerNav = roles.includes('CONTROLEUR') && (isPartner || isAdmin || profile?.scanner_open !== false);
  const isController = scannerNav || isAdmin;
  const isAmbassador = mounted && (profile?.referral_status === 'AMBASSADEUR');
  // Finition 3b (E-34) : menu de l'administration selon les droits, chargé à la demande (rien pour les autres pages).
  const [adminNav, setAdminNav] = useState<import('./admin-nav').AdminNav | null>(null);
  useEffect(() => {
    if (!isAdmin) return undefined;
    let live = true;
    void import('./admin-nav').then((m) => { if (live) setAdminNav(m.buildAdminNav(hasPermission, isSuperAdmin)); });
    return () => { live = false; };
  }, [isAdmin, isSuperAdmin, hasPermission]);

  const isPartnerRoute = pathname.startsWith('/partner/') || pathname === '/partner';
  const isAdminRoute = pathname.startsWith('/admin/') || pathname === '/admin';
  const isControllerRoute = pathname.startsWith('/controller');

  // Lot 13e (A.3) : activités de la fiche (profil de /api/auth/me) et activité choisie sur l'appareil ; « Toutes » au
  // premier rendu (aucun écart d'hydratation), puis le choix gardé. Lien du menu « Mon compte » : ?activite=<activité>.
  const partnerSpaces = spacesOfActivities(partner?.activities ?? []);
  const [activeSpace, setActiveSpace] = useState<ActiveSpace>('TOUTES');
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get('activite')?.toUpperCase();
    if (asked === 'TOUTES' || asked === 'EVENEMENTS' || asked === 'SALLES' || asked === 'RESTAURANT') writeActiveSpace(asked);
    const sync = (): void => setActiveSpace(readActiveSpace());
    sync();
    window.addEventListener(ACTIVE_SPACE_EVENT, sync);
    return () => window.removeEventListener(ACTIVE_SPACE_EVENT, sync);
  }, [pathname]);
  const spaceFilter = (items: NavItem[]): NavItem[] => (
    activeSpace === 'TOUTES' || partnerSpaces.length < 2 ? items : items.filter((i) => !i.space || i.space === activeSpace)
  );

  // Navigation principale B2C
  // Navigation principale B2C (« Commandes » : salles, tables et repas ; masquée si les trois sont fermés)
  const navItems = visibleItems([
    { name: 'Accueil', href: '/', icon: Home },
    { name: 'Explorer', href: '/explore', icon: Compass },
    { name: 'Mes billets', short: 'Billets', href: '/tickets', icon: Ticket },
    { name: 'Commandes', short: 'Achats', href: '/orders', icon: ShoppingBag, feature: ['halls', 'tables', 'orders'] },
    { name: 'Portefeuille', href: '/wallet', icon: Wallet },
  ]);

  // Navigation Services
  const serviceItems = visibleItems([
    { name: 'Salles de fête', href: '/halls', icon: Building2, feature: 'halls' },
    { name: 'Restaurants et tables', href: '/tables', icon: Utensils, feature: 'tables' },
  ]);

  // Navigation Partenaire complète
  const partnerNavItems = spaceFilter(visibleItems([
    { name: 'Tableau de bord', href: '/partner/dashboard', icon: LayoutDashboard },
    { name: 'Événements', href: '/partner/events', icon: Calendar, space: 'EVENEMENTS' },
    { name: 'Produits et menu', href: '/partner/products', icon: ShoppingBag, feature: 'orders', space: 'RESTAURANT' },
    { name: 'Salles de fête', href: '/partner/halls', icon: Building2, feature: 'halls', space: 'SALLES' },
    { name: 'Tables', href: '/partner/tables', icon: Utensils, feature: 'tables', space: 'RESTAURANT' },
    { name: 'Commandes', href: '/partner/orders', icon: ShoppingBag, feature: 'orders', space: 'RESTAURANT' },
    { name: 'Équipe', href: '/partner/team', icon: Users },
  ]));
  const partnerSecondaryItems: NavItem[] = [
    { name: 'Finances', href: '/partner/finance', icon: DollarSign },
    { name: 'Statistiques', href: '/partner/stats', icon: Activity },
    { name: 'Écrire à mes clients', href: '/partner/campagnes', icon: Megaphone },
    ...spaceFilter([{ name: 'Scanner les billets', href: '/partner/scan', icon: QrCode, space: 'EVENEMENTS' }]),
    { name: 'Calendrier', href: '/partner/calendar', icon: Calendar },
    { name: 'Abonnement', href: '/partner/subscription', icon: Briefcase },
    // Lot 13e (B.6) : page publique du prestataire (/p/<nom-court>), aperçu en direct
    { name: 'Ma page publique', href: '/partner/page-publique', icon: Store },
    { name: 'Avis clients', href: '/partner/avis', icon: Star },
    { name: 'Profil partenaire', href: '/partner/profile', icon: User },
  ];
  const partnerMobileItems: NavItem[] = [
    { name: 'Accueil', href: '/partner/dashboard', icon: LayoutDashboard },
    // Lot 13e (A.3) : la deuxième entrée suit l'activité choisie (salles, restaurant), la billetterie sinon
    ...(partnerSpaces.length > 1 && activeSpace === 'SALLES' && featureFlags?.halls
      ? [{ name: 'Salles de fête', short: 'Salles', href: '/partner/halls', icon: Building2 }]
      : partnerSpaces.length > 1 && activeSpace === 'RESTAURANT' && (featureFlags?.tables || featureFlags?.orders)
      ? [featureFlags?.tables
        ? { name: 'Tables', href: '/partner/tables', icon: Utensils }
        : { name: 'Commandes', href: '/partner/orders', icon: ShoppingBag }]
      : [{ name: 'Événements', short: 'Billetterie', href: '/partner/events', icon: Calendar }]),
    // Décision de Fallou (lot design 2a) : Scanner reste dans la barre du partenaire ; 5 cases sur 5, aucune libre.
    { name: 'Scanner', href: '/partner/scan', icon: QrCode },
    { name: 'Finances', href: '/partner/finance', icon: DollarSign },
    { name: 'Profil', href: '/partner/profile', icon: User },
  ];

  const controllerMobileItems: NavItem[] = [
    { name: 'Accueil', href: '/', icon: Home },
    { name: 'Explorer', href: '/explore', icon: Compass },
    // Décision de Fallou (lot design 2a) : Scanner reste dans la barre du contrôleur ; 5 cases sur 5, aucune libre.
    { name: 'Scanner', href: '/controller/scanner', icon: QrCode },
    { name: 'Billets', href: '/tickets', icon: Ticket },
    { name: 'Profil', href: '/controller/profile', icon: User },
  ];

  // Liens Espaces Pro & Admin dynamiques selon le rôle
  const proItems: NavItem[] = [];

  if (isAdmin) {
    proItems.push(...(adminNav?.proItems ?? [{ name: 'Administration', href: '/admin/dashboard', icon: LayoutDashboard }]));
  } else if (isPartner && !isPartnerRoute) {
    proItems.push({ name: 'Espace partenaire', href: '/partner/dashboard', icon: LayoutDashboard });
  } else if (isController) {
    proItems.push({ name: 'Scanner les billets', href: '/controller/scanner', icon: QrCode });
  }

  // Lot 12d : « Mes livraisons » pour un livreur actif, depuis le profil déjà lu (/api/auth/me : courier_active) ; icône
  // déjà importée, aucun module de plus ; masquée service des commandes fermé
  if (mounted && profile?.courier_active === true) {
    proItems.push(...visibleItems([{ name: 'Mes livraisons', href: COURIER_HOME_PATH, icon: ShoppingBag, feature: 'orders' }]));
  }

  if (!isPartner && !isAdmin && !isController) {
    proItems.push({ name: 'Devenir partenaire', href: isUserLoggedIn ? '/pro/ouvrir' : '/partner/register', icon: Briefcase });
  }

  // Lot 13e (A.3) : « Mes activités » du menu « Mon compte » (fiche à plusieurs activités), en plus du sélecteur de l'en-tête
  const activityItems: NavItem[] = isPartner && partnerSpaces.length > 1
    ? (['TOUTES', ...partnerSpaces] as ActiveSpace[]).map((s) => ({
      name: s === 'TOUTES' ? 'Toutes mes activités' : spaceLabel(s, partner?.activities ?? []),
      href: `/partner/dashboard?activite=${s.toLowerCase()}`,
      icon: s === 'SALLES' ? Building2 : s === 'RESTAURANT' ? Utensils : s === 'EVENEMENTS' ? Calendar : LayoutDashboard,
    }))
    : [];


  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // Design 1d (point 9) : la recherche instantanée ouverte depuis le menu le referme
  useEffect(() => {
    const close = (): void => setIsMobileMenuOpen(false);
    window.addEventListener(SEARCH_OPEN_EVENT, close);
    return () => window.removeEventListener(SEARCH_OPEN_EVENT, close);
  }, []);
  // Design 1d (run 489, temps de blocage de Mes billets) : lanceur de la recherche chargé au premier geste sur un
  // déclencheur (toucher, clic, focus du champ de l'accueil), jamais au chargement de la page ; ce geste est rejoué.
  const [searchWanted, setSearchWanted] = useState(false);
  useEffect(() => {
    if (searchWanted) return undefined;
    const onIntent = (e: Event): void => {
      const target = (e.target as Element | null)?.closest?.<HTMLElement>(`[${SEARCH_LAUNCH_ATTR}]`);
      if (!target) return;
      if (e.type === 'click') {
        const m = e as MouseEvent;
        if (m.button !== 0 || m.metaKey || m.ctrlKey || m.shiftKey || m.altKey) return;
        e.preventDefault();
        e.stopPropagation();
      } else if (!(target instanceof HTMLInputElement)) {
        return;
      }
      setPendingSearch(target);
      setSearchWanted(true);
    };
    document.addEventListener('click', onIntent, true);
    document.addEventListener('focusin', onIntent, true);
    return () => {
      document.removeEventListener('click', onIntent, true);
      document.removeEventListener('focusin', onIntent, true);
    };
  }, [searchWanted]);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  // Design 1e : page qui recule sous le menu
  const pageRef = useRef<HTMLDivElement>(null);
  // Menu refermé à chaque changement de page ; ouverture, fermeture, focus et Échap : PushMenu (design 1e), monté à la
  // première ouverture seulement
  useEffect(() => { setIsMobileMenuOpen(false); }, [pathname]);
  const [menuWanted, setMenuWanted] = useState(false);
  useEffect(() => { if (isMobileMenuOpen) setMenuWanted(true); }, [isMobileMenuOpen]);

  const canShowRoleNav = mounted && !isLoading;

  const isNavActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const renderNavLink = (item: NavItem, onNavigate?: () => void, variant: NavVariant = 'side') => {
    const active = isNavActive(item.href);
    const Icon = item.icon;
    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={onNavigate}
        aria-current={active ? 'page' : undefined}
        className={navLinkClass(active, variant)}
      >
        <Icon
          size={variant === 'menu' ? 22 : 18}
          aria-hidden="true"
          className={cn('flex-shrink-0', variant === 'menu' ? cn('ml-1', active ? 'text-primary-text' : 'text-muted-foreground') : cn('ev-side-icon', active ? 'text-primary-text' : 'text-muted-foreground'))}
        />
        <span className={cn('min-w-0 break-words', variant === 'side' && 'ev-side-label')}>{item.name}</span>
      </Link>
    );
  };

  const renderNavSection = (label: string, items: NavItem[], onNavigate?: () => void, variant: NavVariant = 'side') => (
    <div key={label}>
      <p className={cn('mb-1.5 block px-3 text-sm font-semibold', variant === 'menu' ? 'text-muted-foreground' : 'ev-side-label text-muted-foreground')}>{label}</p>
      <div className="flex flex-col gap-0.5">{items.map((item) => renderNavLink(item, onNavigate, variant))}</div>
    </div>
  );

  const adminBadge = (variant: NavVariant) => (
    variant === 'menu' ? (
      <p className="flex items-center gap-2 px-3 text-sm font-semibold text-primary-text">
        <ShieldCheck size={16} className="flex-shrink-0" aria-hidden="true" />
        Administration
      </p>
    ) : (
      <div className="ev-side-label flex items-center gap-2.5 rounded-xl border border-border bg-background px-3 py-2">
        <ShieldCheck size={16} className="flex-shrink-0 text-primary-text" aria-hidden="true" />
        <span className="text-sm font-semibold text-foreground-strong">Administration</span>
      </div>
    )
  );

  const userFirst = profile?.first_name || (user?.user_metadata?.first_name as string) || '';
  const userLast = profile?.last_name || (user?.user_metadata?.last_name as string) || '';
  // Lot 9 (9.2) : l'adresse technique d'un compte par téléphone ne sert ni de nom ni d'initiales.
  const userEmail = isDeliverableEmail(user?.email) ? user.email : null;
  const displayName = userFirst || userLast
    ? `${userFirst} ${userLast}`.trim()
    : userEmail?.split('@')[0] || 'Mon compte';

  const initials = userFirst || userLast
    ? `${userFirst[0] || 'U'}${userLast[0] || 'E'}`.toUpperCase()
    : userEmail
    ? userEmail.slice(0, 2).toUpperCase()
    : 'EV';

  const accountSubtitle = isAmbassador ? 'Ambassadeur' : roleLabel(profile?.role);

  const avatar = <Avatar src={profile?.avatar_url} initials={initials} />;

  // Les routes des contrôleurs ont leur propre layout — ne pas injecter AppLayout. Le billet hors ligne
  // (/billet/hors-ligne, D26) est rendu nu : page statique servie sans réseau, sans en-tête ni navigation.
  if (isControllerRoute || BARE_ROUTES.has(pathname)) {
    return <>{children}</>;
  }

  // Lot design 2a (décision de Fallou) : pas de « Notifications » dans la barre du bas — la cloche de
  // l'en-tête porte seule le compteur, aucun doublon. Ordre fixe : Accueil · Explorer · Billets · Favoris · Portefeuille.
  const clientMobileItems: BottomNavItem[] = [
    { name: 'Accueil', href: '/', icon: Home },
    { name: 'Explorer', href: '/explore', icon: Compass },
    { name: 'Mes billets', short: 'Billets', href: '/tickets', icon: Ticket },
    { name: 'Favoris', href: '/profile/favoris', icon: Heart },
    { name: 'Portefeuille', href: '/wallet', icon: Wallet },
  ];

  // Lot design 2b (décision de Fallou) : une seule barre fixe à la fois sur les fiches événement, salle et
  // table : la barre du bas disparaît, la fiche garde son bouton retour et sa barre d'action (prix).
  const singleBarRoute = /^\/(events|halls|tables)\/(?!reservations$)[^/]+$/.test(pathname);

  const mobileItems: BottomNavItem[] = canShowRoleNav && isPartnerRoute && isPartner
    ? partnerMobileItems
    : canShowRoleNav && isAdminRoute && isAdmin
    ? (adminNav?.mobile ?? [{ name: 'Accueil', href: '/admin/dashboard', icon: LayoutDashboard }])
    : scannerNav
    ? controllerMobileItems
    : clientMobileItems;
  const activeMobileHref = mobileItems.find((item) => isNavActive(item.href))?.href ?? null;

  // Design 1e (point 3) : barre latérale seulement dans les espaces organisatrice et administration ; ailleurs, sur
  // ordinateur, les rubriques sont dans l'en-tête (trait orange) et le compte dans un menu qui glisse
  const isProShell = isPartnerRoute || isAdminRoute;

  const renderRoleNav = (onNavigate?: () => void, variant: NavVariant = 'side') => {
    if (canShowRoleNav && isAdminRoute && isAdmin) {
      return (
        <>
          {adminBadge(variant)}
          {renderNavLink({ name: 'Tableau de bord', href: '/admin/dashboard', icon: LayoutDashboard }, onNavigate, variant)}
          {(adminNav?.groups ?? []).map((group) => renderNavSection(group.label, group.items, onNavigate, variant))}
          <div className={cn('pt-2', variant === 'side' && 'border-t border-border')}>
            {renderNavLink({ name: 'Retour au site', href: '/', icon: ArrowLeft }, onNavigate, variant)}
          </div>
        </>
      );
    }
    if (canShowRoleNav && isPartnerRoute && isPartner) {
      return (
        <>
          {renderNavSection('Gestion', partnerNavItems, onNavigate, variant)}
          {renderNavSection('Outils', partnerSecondaryItems, onNavigate, variant)}
          <div className={cn('pt-2', variant === 'side' && 'border-t border-border')}>
            {renderNavLink({ name: 'Retour au site', href: '/', icon: Home }, onNavigate, variant)}
          </div>
        </>
      );
    }
    return (
      <>
        {renderNavSection('Menu principal', navItems, onNavigate, variant)}
        {serviceItems.length > 0 && renderNavSection('Services et espaces', serviceItems, onNavigate, variant)}
        {proItems.length > 0 && renderNavSection('Espaces professionnels', proItems, onNavigate, variant)}
      </>
    );
  };

  const searchLink = (extra: string, onNavigate?: () => void) => (
    <Link
      href="/explore"
      data-ev-search=""
      onClick={onNavigate}
      aria-label={isProShell ? undefined : 'Rechercher : Artiste, lieu, salle…'}
      className={cn(isProShell ? 'min-h-11 gap-2 bg-background px-4 text-sm' : 'h-[2.875rem] gap-2.5 whitespace-nowrap bg-muted px-[1.125rem] text-[0.9375rem]', 'flex items-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring', extra)}
    >
      <Search size={isProShell ? 16 : 18} aria-hidden="true" className="flex-shrink-0" />
      {isProShell ? <span className="min-w-0 break-words">Rechercher un événement…</span> : (
        <>
          <span className="sr-only">Rechercher : </span>
          <span className="min-w-0 truncate">Artiste, lieu, salle…</span>
        </>
      )}
    </Link>
  );

  return (
    <>
      {/* 1. Menu du téléphone et de la tablette (< 1024 px) : derrière la page, sur l'orange de la marque (design 1e) */}
      {menuWanted && <Suspense fallback={null}><PushMenu
        open={isMobileMenuOpen}
        onClose={closeMobileMenu}
        pageRef={pageRef}
        returnFocusRef={menuButtonRef}
        pathname={pathname}
        header={<span className="text-xl font-extrabold leading-none tracking-[-0.012em] text-foreground-strong">Event Village</span>}
        footer={isUserLoggedIn ? (
          <div className="flex items-center justify-between gap-2">
            <Link href="/profile" onClick={closeMobileMenu} className="flex min-h-11 min-w-0 flex-1 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              {avatar}
              <span className="min-w-0 leading-tight">
                <span className="block break-words text-base font-bold text-foreground-strong">{displayName}</span>
                <span className="block break-words text-sm text-muted-foreground">{accountSubtitle}</span>
              </span>
            </Link>
            {/* Lot design 2c : le thème quitte l'en-tête du téléphone pour le pied du menu, connecté ou non */}
            <ThemeToggle />
            <IconButton aria-label="Se déconnecter" variant="danger" onClick={() => { closeMobileMenu(); signOut(); }}>
              <LogOut size={18} />
            </IconButton>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <LinkButton href="/login" prefetch={false} variant="secondary" onClick={closeMobileMenu} fullWidth leftIcon={<LogIn size={16} />}>
              Se connecter
            </LinkButton>
            <ThemeToggle />
          </div>
        )}
      >
        {/* Lot design 2c : plus de champ de recherche dans le menu — loupe dans l'en-tête (téléphone, tablette),
            champ visible sur ordinateur (décision 7) */}
        {renderRoleNav(closeMobileMenu, 'menu')}
      </PushMenu></Suspense>}

      {/* 2. La page (recule quand le menu s'ouvre) */}
      <div ref={pageRef} className="ev-push-page relative z-10 flex min-h-screen flex-col bg-background text-foreground-strong lg:flex-row" data-ev-shell={isProShell ? 'pro' : 'public'}>
        {/* 2a. Barre latérale repliable des espaces organisatrice et administration (≥ 1024 px) */}
        {isProShell && <Suspense fallback={<div className="ev-side-spacer hidden flex-shrink-0 lg:block" aria-hidden="true" />}>
          <ProSidebar
            pathname={pathname}
            header={<Logo variant="full" />}
            footer={isUserLoggedIn ? (
              <div className="flex w-full min-w-0 items-center justify-between gap-1">
                <Link href="/profile" className="group flex min-h-11 min-w-0 flex-1 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <span className="ev-side-icon flex-shrink-0">{avatar}</span>
                  <span className="ev-side-label min-w-0 leading-tight">
                    <span className="block break-words text-sm font-semibold text-foreground-strong group-hover:text-primary-text">{displayName}</span>
                    <span className="block break-words text-sm text-muted-foreground">{accountSubtitle}</span>
                  </span>
                </Link>
                <div className="ev-side-hide flex flex-shrink-0 items-center gap-1">
                  <IconButton aria-label="Se déconnecter" variant="danger" onClick={() => signOut()}>
                    <LogOut size={18} />
                  </IconButton>
                  <ThemeToggle />
                </div>
              </div>
            ) : (
              <div className="ev-side-hide flex w-full items-center justify-between gap-2">
                <LinkButton href="/login" prefetch={false} variant="secondary" size="sm" leftIcon={<LogIn size={16} />}>
                  Se connecter
                </LinkButton>
                <ThemeToggle />
              </div>
            )}
          >
            {renderRoleNav()}
          </ProSidebar>
        </Suspense>}

        {/* 2b. Zone principale : en-tête et contenu */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header style={{ paddingTop: 'max(0.5rem, env(safe-area-inset-top))' }} className={cn('ev-entete sticky top-0 z-20 border-b border-border bg-card', isProShell ? 'flex flex-wrap items-center justify-between gap-3 px-4 py-2 shadow-subtle lg:gap-6 lg:px-8' : 'pb-2 lg:pb-[0.9375rem]')}>
            {/* Accueil v3 (maquettes du 16/12) : enveloppe publique, une rangée centrée sur la largeur de la page (1 200 px à
                l'accueil, 1 280 px ailleurs) ; espaces professionnels : en-tête inchangé (rangée « contents ») */}
            <div className={isProShell ? 'contents' : cn('ev-entete-rang', pathname === '/' && 'ev-entete-rang--accueil')}>
            {/* Design 1c (point 1) : le logo ne rétrécit plus (à 768 px, « Event Village » passait sous la recherche) */}
            <div className="flex flex-shrink-0 items-center gap-1.5">
              <IconButton
                ref={menuButtonRef}
                aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
                aria-expanded={isMobileMenuOpen}
                variant={isProShell ? 'secondary' : 'ghost'}
                onClick={() => setIsMobileMenuOpen((v) => !v)}
                className="text-foreground-strong lg:hidden"
              >
                {/* Règle de mouvement 3 : menu ↔ fermer en fondu croisé, léger flou (app/globals.css, .ev-bascule) */}
                <span className="ev-bascule" data-etat={isMobileMenuOpen ? 'b' : 'a'}>
                  <Menu size={20} />
                  <X size={20} />
                </span>
              </IconButton>
              {/* Accueil v3 : symbole ET nom « Event Village » visibles dès 320 px sur les pages publiques (maquette) */}
              <div className={isProShell ? 'lg:hidden' : undefined}>
                <Logo variant={isProShell ? 'auto' : 'entete'} />
              </div>
              {isPartnerRoute && isPartner && partnerSpaces.length > 1 && (
                <Suspense fallback={null}>
                  <ActivitySwitcher
                    spaces={partnerSpaces}
                    activities={partner?.activities ?? []}
                    flags={{ tables: featureFlags?.tables === true, orders: featureFlags?.orders === true }}
                  />
                </Suspense>
              )}
              {!isProShell && (
                <div className="ml-2.5 hidden lg:flex">
                  <DesktopNav items={navItems} activeHref={navItems.find((i) => isNavActive(i.href))?.href ?? null} />
                </div>
              )}
            </div>

            {/* Design 1e : à 1 024 px, l'en-tête du client porte les rubriques ; la recherche revient à 1 280 px (Explorer reste
                une rubrique). min-w-0 : le champ rétrécit au lieu de faire déborder l'en-tête. */}
            {/* Lot design 2c (décision 7) : le champ de recherche reste visible dès l'ordinateur (≥ lg, déroulant
                dessous) ; en dessous, la loupe de l'en-tête ouvre la recherche plein écran */}
            <div className={cn('hidden min-w-0 flex-1 items-center lg:flex', isProShell ? 'max-w-lg' : 'ml-auto max-w-[22.5rem]')}>{searchLink('min-w-0 flex-1')}</div>

            <div className={cn('flex flex-shrink-0 items-center', isProShell ? 'gap-1.5 sm:gap-3' : 'ev-entete-outils')}>
              {/* Loupe 44 px (lot design 2c) : téléphone et tablette, même lanceur que le champ (data-ev-search) */}
              <button
                type="button"
                data-ev-search=""
                aria-label="Ouvrir la recherche"
                className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-border bg-background text-foreground-strong transition-colors duration-fast hover:text-primary-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
              >
                <Search size={20} aria-hidden="true" />
              </button>
              {/* Lot design 2c (décision de Fallou) : bouton clair/sombre remis dans l'en-tête, en plus du pied du
                  menu — masqué sous 360 px (l'en-tête doit tenir dès 320 px : menu, logo, loupe, cloche, compte) et
                  dès lg (1024 px : au run 1207, visible à 1024 px il comprimait le champ de recherche à 34 px sur le
                  portefeuille organisatrice ; le thème y reste dans le menu du compte). Accueil v3 : de retour dès
                  1 280 px sur les pages publiques (maquette).
                  Variantes p360: configurée (tailwind.config.ts) : les paliers arbitraires min-[…] ne sont pas
                  générés avec le palier brut « paysage » (run 1206 : bouton invisible à 390 px). Le masquage dès lg
                  passe par .ev-header-theme (globals.css) : le bloc p360 étant émis après lg, lg:hidden perdait
                  (run 1208 : bouton encore visible à 1024 px, champ toujours comprimé). */}
              <span className="ev-header-theme hidden p360:flex">
                <ThemeToggle />
              </span>
              <NotificationBell />
              {/* Design 1d (point 9) : recherche instantanée, ouverte depuis tout déclencheur data-ev-search */}
              {searchWanted && <Suspense fallback={null}><SearchLauncher /></Suspense>}

              {/* Sous 640 px, le scanner est dans la barre du bas du contrôleur : l'en-tête tient à 390 px
                  avec ses trois boutons de 44 px. */}
              {scannerNav && (
                <div className="hidden sm:block">
                  <LinkButton href="/controller/scanner" prefetch={false} size="sm" leftIcon={<QrCode size={16} />}>
                    Scanner
                  </LinkButton>
                </div>
              )}

              {/* Le thème est aussi au pied du menu (lot design 2c) et, sur ordinateur, dans le menu du compte */}

              {isUserLoggedIn ? (
                // Nom porté par un texte masqué plutôt que par aria-label : les initiales visibles (« MN »)
                // ne figuraient pas dans « Mon profil (…) » (axe label-content-name-mismatch). Cible de 44 px.
                <Link
                  href="/profile"
                  className="ev-entete-compte flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
                >
                  {avatar}
                  <span className="sr-only">{`Mon profil (${displayName})`}</span>
                </Link>
              ) : (
                <Link
                  href="/login"
                  aria-label="Se connecter"
                  className="ev-entete-compte flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full text-primary-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
                >
                  <span className="flex items-center justify-center rounded-full bg-primary-soft"><LogIn size={18} aria-hidden="true" /></span>
                </Link>
              )}

              {/* Design 1e (point 3) : menu du compte de l'ordinateur, qui glisse */}
              <AccountMenu
                pathname={pathname}
                loggedIn={isUserLoggedIn}
                avatar={avatar}
                displayName={displayName}
                subtitle={accountSubtitle}
                sections={[
                  ...(isProShell ? [] : [
                    { label: 'Services et espaces', items: serviceItems },
                    { label: 'Espaces professionnels', items: proItems },
                  ]),
                  ...(activityItems.length > 0 ? [{ label: 'Mes activités', items: activityItems }] : []),
                ]}
                onSignOut={() => signOut()}
                themeToggle={<ThemeToggle />}
                compact={isProShell}
              />
            </div>
            </div>
          </header>

          {/* Contenu de la page : une seule gouttière, réserve pour la barre du bas sur mobile */}
          <main className={cn('mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6 lg:p-8', isProShell ? 'pb-28 sm:pb-28' : 'pb-8 sm:pb-8')}>
            {children}
          </main>
        </div>

        {/* 3. Barre du bas (< 1024 px), sauf fiche à barre d'action unique */}
        {!singleBarRoute && <BottomNav items={mobileItems} activeHref={activeMobileHref} />}
      </div>
    </>
  );
};

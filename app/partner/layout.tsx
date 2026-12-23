'use client';

import React from 'react';
import { useAuth } from '@/components/providers/AuthProvider';
import { redirect, usePathname } from 'next/navigation';
import { AdminAccountStepUp } from '@/components/admin/AdminAccountStepUp';
import { SupervisionBanner } from '@/components/partner/SupervisionBanner';
import { useSupervision } from '@/components/partner/useSupervision';
import { EmptyState } from '@/components/ui/EmptyState';

/**
 * Espace partenaire : session exigée, rôle PARTENAIRE (ou ADMIN, SUPERADMIN ; contrôleur pour le scan).
 * Lot 9 bis (R7, B39, contrat 5.16) : une partenaire dont le dossier est EN_ATTENTE voit son tableau de bord (bandeau
 * « Compte en cours de vérification ») et son profil ; toute autre page de l'espace la ramène au tableau de bord. Le
 * serveur reste juge : création et publication refusées (PARTNER_NOT_VALIDATED).
 * Finition 3d (point 1) : pour un compte admin, la fenêtre de sécurité de l'administration (AdminAccountStepUp) : le
 * serveur applique ici la même règle des 30 minutes que dans l'administration.
 * Lot « Droits admin — A » (I2) : un compte d'administration voit en tête le bandeau « Lecture seule — vue de supervision ».
 */
const PENDING_PARTNER_PATHS = ['/partner', '/partner/dashboard', '/partner/profile'];

/** Vue de supervision (I2) : le pilotage d'un événement, sa liste de la porte, son équipe. */
const SUPERVISED_PATHS = [/^\/partner\/events\/[0-9a-f-]{36}(?:\/(?:porte|caisse|team))?\/?$/i, /^\/partner\/team\/?$/];

function allowedWhilePending(pathname: string): boolean {
  return PENDING_PARTNER_PATHS.some((p) => pathname === p || (p !== '/partner' && pathname.startsWith(`${p}/`)));
}

export default function PartnerLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { profile, partner, isLoading, isAuthenticated, hasAnyRole } = useAuth();
  const supervision = useSupervision();

  if (pathname === '/partner/register' || pathname.startsWith('/partner/register/')) {
    return <>{children}</>;
  }

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center" role="status">
        <div className="flex flex-col items-center gap-3">
          <span className="h-8 w-8 rounded-full border-[3px] border-primary border-t-transparent motion-safe:animate-spin" aria-hidden="true" />
          <span className="text-sm font-medium text-muted-foreground">
            Chargement de l’espace partenaire…
          </span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !profile) {
    redirect(`/login?redirect=${encodeURIComponent(pathname)}`);
  }

  if (pathname === '/partner/scan' || pathname.startsWith('/partner/scan/')) {
    if (!hasAnyRole(['CONTROLEUR', 'PARTENAIRE', 'ADMIN', 'SUPERADMIN'])) {
      redirect('/');
    }
    return <AdminAccountStepUp>{children}</AdminAccountStepUp>;
  }

  if (!hasAnyRole(['PARTENAIRE', 'ADMIN', 'SUPERADMIN'])) {
    redirect('/');
  }

  if (partner?.status === 'EN_ATTENTE' && !hasAnyRole(['ADMIN', 'SUPERADMIN']) && !allowedWhilePending(pathname)) {
    redirect('/partner/dashboard');
  }

  const eventId = /^\/partner\/events\/([0-9a-f-]{36})(?:\/|$)/i.exec(pathname)?.[1];
  // Formulaires, finances et réglages du partenaire : rien à superviser là, seulement des actions refusées par le serveur
  const readable = !supervision || SUPERVISED_PATHS.some((path) => path.test(pathname));
  return (
    <AdminAccountStepUp>
      {supervision && <SupervisionBanner adminHref={eventId ? `/admin/events/${eventId}` : '/admin/dashboard'} />}
      {readable ? children : (
        <div className="mx-auto w-full max-w-6xl py-6">
          <EmptyState title="Page réservée au partenaire" description="Cette page sert à agir. Pour suivre un partenaire, ouvrez la fiche de son événement dans l’administration, puis son pilotage." />
        </div>
      )}
    </AdminAccountStepUp>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { INSTALL_STORAGE_KEY, installCardDue, installOfferDue, readInstallMemory, type InstallMemory } from '@/lib/pwa/install-offer';

/**
 * Lot design 2c (idée D) — proposition d'installer l'application, dans Mes billets, après le premier billet (règles :
 * lib/pwa/install-offer.ts). Chargée une fois la page au repos (TicketsView), posée en surimpression au-dessus de la barre
 * du bas : elle ne déplace rien. « Installer » ouvre la fenêtre du navigateur, une seule fois ; « Plus tard » : pas avant
 * 30 jours.
 */
type InstallPromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> };
type InstallWindow = Window & { __evInstall?: InstallPromptEvent | null };

function remember(memory: InstallMemory): void {
  try {
    localStorage.setItem(INSTALL_STORAGE_KEY, JSON.stringify(memory));
  } catch {
    // stockage refusé (navigation privée) : la proposition pourra revenir, sans gêne
  }
}

export function InstallOffer({ ticketCount }: { ticketCount: number }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const w = window as InstallWindow;
    if (window.matchMedia('(display-mode: standalone)').matches) return undefined;
    const check = (): void => {
      let memory: InstallMemory | null = null;
      try {
        memory = readInstallMemory(localStorage.getItem(INSTALL_STORAGE_KEY));
      } catch {
        memory = null;
      }
      setOpen(Boolean(w.__evInstall) && installOfferDue(memory, Date.now(), ticketCount));
    };
    check();
    window.addEventListener('ev-install-ready', check);
    return () => window.removeEventListener('ev-install-ready', check);
  }, [ticketCount]);

  if (!open) return null;

  const later = (): void => {
    remember({ state: 'later', at: Date.now() });
    setOpen(false);
  };
  const install = async (): Promise<void> => {
    const w = window as InstallWindow;
    const prompt = w.__evInstall;
    w.__evInstall = null;
    // Une seule fois, quelle que soit la réponse dans la fenêtre du navigateur
    remember({ state: 'done' });
    setOpen(false);
    if (!prompt) return;
    try {
      await prompt.prompt();
      await prompt.userChoice;
    } catch {
      // fenêtre refusée par le navigateur : rien d'autre à faire
    }
  };

  return (
    <aside
      aria-labelledby="installer-titre"
      className="ev-offer-in fixed inset-x-3 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-40 mx-auto max-w-md rounded-2xl border border-border bg-card p-4 shadow-lg lg:bottom-6"
    >
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-text" aria-hidden="true">
          <Download size={20} />
        </span>
        <div className="min-w-0">
          <h2 id="installer-titre" className="text-base font-bold text-foreground-strong">Gardez vos billets à portée de main</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            Installez Event Village sur votre téléphone : l’application s’ouvre d’un geste et vos billets restent disponibles même sans réseau.
          </p>
        </div>
      </div>
      <div className="mt-3 flex justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={later}>Plus tard</Button>
        <Button variant="primary" size="sm" onClick={() => void install()}>Installer</Button>
      </div>
    </aside>
  );
}

/**
 * Carte « Installer l'application » de l'accueil (lot design 2c, nouvelle direction de Fallou) : dans le flux de la
 * page, en bas, comme les autres cartes. Même mémoire que la proposition de Mes billets (idée D) : « Plus tard » =
 * pas avant 30 jours, « Installer » = plus jamais. Conditions (décision 7, tous appareils) : le navigateur doit
 * proposer l'installation (événement `beforeinstallprompt` gardé par le script de <head>) — sur ordinateur, jamais
 * de bouton mort ; déjà installée (mode autonome) : rien. Sans ces conditions, rien n'est rendu.
 */
export function InstallCard({ className = '' }: { className?: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const w = window as InstallWindow;
    if (window.matchMedia('(display-mode: standalone)').matches) return undefined;
    const check = (): void => {
      let memory: InstallMemory | null = null;
      try {
        memory = readInstallMemory(localStorage.getItem(INSTALL_STORAGE_KEY));
      } catch {
        memory = null;
      }
      setOpen(Boolean(w.__evInstall) && installCardDue(memory, Date.now()));
    };
    check();
    window.addEventListener('ev-install-ready', check);
    return () => window.removeEventListener('ev-install-ready', check);
  }, []);

  if (!open) return null;

  const later = (): void => {
    remember({ state: 'later', at: Date.now() });
    setOpen(false);
  };
  const install = async (): Promise<void> => {
    const w = window as InstallWindow;
    const prompt = w.__evInstall;
    w.__evInstall = null;
    remember({ state: 'done' });
    setOpen(false);
    if (!prompt) return;
    try {
      await prompt.prompt();
      await prompt.userChoice;
    } catch {
      // fenêtre refusée par le navigateur : rien d'autre à faire
    }
  };

  return (
    <aside aria-labelledby="installer-app-titre" className={`rounded-3xl border border-border bg-card p-6 ${className}`}>
      <div className="flex items-start gap-4">
        <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-text" aria-hidden="true">
          <Download size={20} />
        </span>
        <div className="min-w-0 space-y-1.5">
          <h2 id="installer-app-titre" className="text-xl font-bold tracking-tight text-foreground-strong">Installer l’application</h2>
          <p className="max-w-2xl text-base leading-relaxed text-foreground">
            Gardez Event Village sur votre téléphone : l’application s’ouvre d’un geste et vos billets restent disponibles même sans réseau.
          </p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={later}>Plus tard</Button>
        <Button variant="primary" size="sm" onClick={() => void install()}>Installer</Button>
      </div>
    </aside>
  );
}

'use client';

/**
 * En-tête compact du scanner (lot 7, tâche 7.2, contrat 6.2 ; décision D42) : événement contrôlé, porte et
 * compteur servi par le serveur (« Porte A : 312 entrées », sans porte : « Vos entrées : 12 »), état du
 * réseau. Lot « Pouce » : changer d'événement et se déconnecter sont sous « Plus » (ScannerMoreSheet).
 * Le compteur est annoncé par une seule région role="status" (phrase complète, aria-atomic).
 * Lot 9 ter (9t.15, contrat C.1.4) : à une porte de contrôle de zone, le compteur dit les contrôles de la porte
 * (« Accès carré : 12 contrôles », `door_checks` servi par le serveur) au lieu des entrées.
 */
import React from 'react';
import { Wifi, WifiOff } from 'lucide-react';
import { cn } from '@/components/ui/cn';
import { IconSwap } from '@/components/ui/IconSwap';
import { formatInteger } from '@/lib/format';

export interface ScanStatusBarProps {
    eventTitle: string;
    /** « Porte A » ou « Vos entrées » (servi par GET /api/controller/scans). */
    doorLabel: string | null;
    /** Entrées acceptées de la porte (ou du contrôleur sans porte) ; null tant que le serveur n'a pas répondu. */
    doorEntries: number | null;
    online: boolean;
    /** Lot 9 ter : porte de contrôle de zone et billets contrôlés à cette porte (servis par le serveur). */
    doorChecks?: number | null;
    /** Les chiffres n'ont pas pu être relus (affichés tels quels, marqués comme anciens). */
    statsStale?: boolean;
}

function entriesLabel(n: number): string {
    return `${formatInteger(n)} entrée${n > 1 ? 's' : ''}`;
}

export function ScanStatusBar({ eventTitle, doorLabel, doorEntries, doorChecks = null, online, statsStale = false }: ScanStatusBarProps) {
    const counter = !doorLabel || doorEntries === null ? 'Compteur en cours de lecture…'
        : doorChecks !== null ? `${doorLabel} : ${formatInteger(doorChecks)} contrôle${doorChecks > 1 ? 's' : ''}`
        : `${doorLabel} : ${entriesLabel(doorEntries)}`;
    return (
        <header className="flex items-center gap-2 rounded-2xl border border-border bg-card px-3 py-2">
            <div className="flex min-w-0 flex-1 flex-col">
                <h1 className="line-clamp-2 text-base font-semibold leading-snug text-foreground-strong">{eventTitle}</h1>
                <p className="flex flex-wrap items-center gap-x-2 text-sm text-foreground-strong">
                    <span role="status" aria-atomic="true" className="font-semibold tabular-nums">
                        {counter}{statsStale ? ' (non actualisé)' : ''}
                    </span>
                    <span className={cn('inline-flex items-center gap-1 font-semibold', online ? 'text-success-text' : 'text-danger-text')}>
                        <IconSwap on={online} off={<WifiOff size={14} />} onIcon={<Wifi size={14} />} />
                        {online ? 'En ligne' : 'Hors ligne'}
                    </span>
                </p>
            </div>
        </header>
    );
}

'use client';

/**
 * Lot « Pouce » — « Plus » du scanner (contrôleur et organisatrice) : tout ce qui n'est pas la caméra. Liste des invités,
 * liste des tables, guichet, caisse, changement d'événement, déconnexion ; dessous, les derniers scans (servis par le
 * serveur) et les réglages. Chargée après le départ du contrôle, jamais avec la page (budget JavaScript du scanner).
 * La page décide de chaque action (droits, contrôle ouvert, réseau) : cette feuille ne fait que les montrer.
 */
import React from 'react';
import { ArrowLeft, ArrowLeftRight, Armchair, Banknote, LogOut, Ticket, Users } from 'lucide-react';
import { MoreSheet, type MoreAction } from '@/components/ui/MoreSheet';
import { ScanHistoryList, type ScanHistoryListProps } from './ScanHistoryList';

const ICONS = {
    invites: Users, tables: Armchair, guichet: Ticket, caisse: Banknote, evenement: ArrowLeftRight, retour: ArrowLeft, deconnexion: LogOut,
} as const;

export interface ScannerMoreAction extends Omit<MoreAction, 'icon' | 'id'> { id: keyof typeof ICONS }

export function ScannerMoreSheet({ open, onClose, about, actions, history, children }: {
    open: boolean;
    onClose: () => void;
    about: string;
    actions: ReadonlyArray<ScannerMoreAction | false>;
    history: ScanHistoryListProps;
    children?: React.ReactNode;
}) {
    return (
        <MoreSheet
            open={open}
            onClose={onClose}
            title="Plus"
            about={about}
            actions={actions.map((a) => {
                if (!a) return false;
                const Icon = ICONS[a.id];
                return { ...a, icon: <Icon size={18} /> };
            })}
        >
            <div className="mt-4 flex flex-col gap-3">
                <ScanHistoryList {...history} />
                {children}
            </div>
        </MoreSheet>
    );
}

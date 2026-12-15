import type React from 'react';
import {
    AlertTriangle,
    ArrowLeftRight,
    Building2,
    CalendarClock,
    Gift,
    Info,
    ShoppingBag,
    Star,
    Ticket,
    UserRound,
    UtensilsCrossed,
    Wallet,
} from 'lucide-react';
import type { Tone } from '@/components/ui/tones';
import { notificationTypeMeta, type NotificationCategory } from '@/lib/notifications/notification-types';

/**
 * Icône et teinte d'une notification, partagées par le panneau de la cloche (components/layout/NotificationPanel.tsx) et
 * la page Notifications (app/notifications/page.tsx) : la catégorie donne la teinte et l'icône par défaut.
 *
 * Lot design 2c (D13, reste de la 2b) : une icône par sujet quand la catégorie en regroupe plusieurs (« order » portait le
 * même sac pour une salle, une table, une commande et un avis) : salle, table, transfert de billet, avis, parrainage.
 */
export const CATEGORY_ICON: Record<NotificationCategory, { icon: React.ElementType; tone: Tone }> = {
    event: { icon: CalendarClock, tone: 'info' },
    ticket: { icon: Ticket, tone: 'brand' },
    payment: { icon: Wallet, tone: 'success' },
    order: { icon: ShoppingBag, tone: 'neutral' },
    account: { icon: UserRound, tone: 'neutral' },
    alert: { icon: AlertTriangle, tone: 'warning' },
    info: { icon: Info, tone: 'neutral' },
};

const TYPE_ICON: Readonly<Record<string, React.ElementType>> = {
    HALL_RESERVATION: Building2,
    TABLE_RESERVATION: UtensilsCrossed,
    TICKET_TRANSFER: ArrowLeftRight,
    VENUE_REVIEW: Star,
    REVIEW_REPLY: Star,
    REFERRAL: Gift,
};

export function notificationIcon(type: unknown): { icon: React.ElementType; tone: Tone } {
    const base = CATEGORY_ICON[notificationTypeMeta(type).category];
    const own = typeof type === 'string' && Object.prototype.hasOwnProperty.call(TYPE_ICON, type) ? TYPE_ICON[type] : undefined;
    return own ? { icon: own, tone: base.tone } : base;
}

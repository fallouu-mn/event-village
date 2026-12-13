/**
 * Lot 13g-1 (décision 7) — conditions de la suppression du compte par son titulaire.
 *
 * Refusé (bloquant) tant qu'il reste : de l'argent retirable, un retrait en cours, une dette
 * envers la plateforme, ou un événement à venir dont le compte est l'organisateur. Le numéro
 * doit être prouvé par SMS. Les billets à venir ne bloquent pas : ils sont comptés et le client
 * doit les reconnaître avant l'acte (avertissement clair, décision 7).
 * Lecture seule (soldes du grand livre via finance_account_balance, jamais d'écriture ici).
 */
import { getServiceRoleClient } from '@/lib/supabase/server';
import { accountBalance, type AccountKind } from '@/lib/finance/ledger';
import { eventEndAt } from '@/lib/events/event-end';
import { formatFcfaPrecise } from '@/lib/format';

export interface DeletionBlocker {
    code: string;
    message: string;
    url: string | null;
    amount?: number;
}

export interface DeletionStatus {
    canDelete: boolean;
    blockers: DeletionBlocker[];
    upcomingTicketsCount: number;
    withdrawableTotal: number;
    phoneVerified: boolean;
    isPartner: boolean;
}

const TERMINAL_EVENT_STATUSES = new Set(['TERMINE', 'ANNULE']);

export async function deletionStatusFor(userId: string, now: Date = new Date()): Promise<DeletionStatus> {
    const supabase = getServiceRoleClient();
    const blockers: DeletionBlocker[] = [];

    const { data: profile, error: profileErr } = await supabase
        .from('users')
        .select('status, phone_verified_at')
        .eq('id', userId)
        .maybeSingle();
    if (profileErr) throw new Error(`profil du compte : ${profileErr.message}`);
    if (!profile) throw new Error('compte introuvable pour la suppression');
    const phoneVerified = Boolean(profile.phone_verified_at);
    if (!phoneVerified) {
        blockers.push({
            code: 'PHONE_NOT_VERIFIED',
            message: 'Vérifiez d’abord votre numéro de téléphone depuis votre profil, puis demandez le code de suppression.',
            url: '/profile',
        });
    }

    const { data: partnerRows, error: partnerErr } = await supabase
        .from('partners')
        .select('id')
        .eq('user_id', userId)
        .order('created_at', { ascending: true })
        .limit(1);
    if (partnerErr) throw new Error(`fiche partenaire : ${partnerErr.message}`);
    const partnerId = partnerRows?.[0] ? String(partnerRows[0].id) : null;
    const isPartner = partnerId !== null;

    // Soldes des deux comptes du grand livre (parrainage toujours, organisateur si partenaire).
    const kinds: AccountKind[] = isPartner ? ['ORGANISATEUR', 'PARRAINAGE'] : ['PARRAINAGE'];
    let withdrawableTotal = 0;
    let inProgressTotal = 0;
    let debtTotal = 0;
    let balanceUnavailable = false;
    for (const kind of kinds) {
        try {
            const balance = await accountBalance(userId, kind);
            withdrawableTotal += balance.withdrawable;
            inProgressTotal += balance.in_progress;
            debtTotal += balance.debt;
        } catch (err) {
            balanceUnavailable = true;
            console.error(`[suppression de compte] solde ${kind} illisible pour ${userId} :`, err instanceof Error ? err.message : String(err));
        }
    }
    if (balanceUnavailable) {
        blockers.push({
            code: 'BALANCE_UNAVAILABLE',
            message: 'Vos soldes sont momentanément illisibles : la suppression est refusée tant que le contrôle n’a pas pu être fait. Réessayez dans un instant.',
            url: null,
        });
    }
    if (withdrawableTotal > 0) {
        blockers.push({
            code: 'WITHDRAWABLE_BALANCE',
            message: `Il vous reste ${formatFcfaPrecise(withdrawableTotal)} retirable${withdrawableTotal > 1 ? 's' : ''} : retirez d’abord cet argent, puis supprimez votre compte.`,
            url: isPartner ? '/partner/finance' : '/wallet',
            amount: withdrawableTotal,
        });
    }
    if (inProgressTotal > 0) {
        blockers.push({
            code: 'WITHDRAWAL_IN_PROGRESS',
            message: 'Un retrait est en cours : attendez qu’il soit terminé (versé ou refusé) avant de supprimer votre compte.',
            url: isPartner ? '/partner/finance' : '/wallet',
        });
    }
    if (debtTotal > 0) {
        blockers.push({
            code: 'ACCOUNT_DEBT',
            message: `Votre compte doit encore ${formatFcfaPrecise(debtTotal)} à Event Village : ce solde doit être réglé avant la suppression.`,
            url: isPartner ? '/partner/finance' : '/wallet',
            amount: debtTotal,
        });
    }

    // Événements à venir dont ce compte est l'organisateur : bloquant.
    if (partnerId) {
        const { data: events, error: eventsErr } = await supabase
            .from('events')
            .select('id, title, status, start_date, start_time, end_date, end_time')
            .eq('partner_id', partnerId);
        if (eventsErr) throw new Error(`événements organisés : ${eventsErr.message}`);
        const upcoming = (events ?? []).filter((e) => {
            const status = String(e.status ?? '');
            if (TERMINAL_EVENT_STATUSES.has(status)) return false;
            return eventEndAt(e as Parameters<typeof eventEndAt>[0]).getTime() > now.getTime();
        });
        if (upcoming.length > 0) {
            const first = upcoming[0] as { title?: string; start_date?: string };
            blockers.push({
                code: 'UPCOMING_ORGANIZED_EVENT',
                message: `Vous organisez encore ${upcoming.length === 1 ? 'un événement à venir' : `${upcoming.length} événements à venir`} (${String(first.title ?? 'sans titre')}${first.start_date ? `, le ${first.start_date}` : ''}) : terminez-les ou annulez-les avant de supprimer votre compte.`,
                url: '/partner/dashboard',
            });
        }
    }

    // Billets à venir : avertissement, jamais bloquant.
    const { data: ticketRows, error: ticketsErr } = await supabase
        .from('tickets')
        .select('id, events(start_date, start_time, end_date, end_time)')
        .eq('user_id', userId)
        .eq('status', 'VALIDE');
    if (ticketsErr) throw new Error(`billets du compte : ${ticketsErr.message}`);
    let upcomingTicketsCount = 0;
    for (const row of ticketRows ?? []) {
        const event = (row as { events?: unknown }).events as
            | { start_date: string; start_time: string | null; end_date?: string | null; end_time?: string | null }
            | null;
        if (!event?.start_date) continue;
        if (eventEndAt(event).getTime() >= now.getTime()) upcomingTicketsCount += 1;
    }

    return {
        canDelete: blockers.length === 0,
        blockers,
        upcomingTicketsCount,
        withdrawableTotal,
        phoneVerified,
        isPartner,
    };
}

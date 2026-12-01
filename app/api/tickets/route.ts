import { NextRequest, NextResponse } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { eventEndAt } from '@/lib/events/event-end';
import { eventStartAt } from '@/lib/events/live-status';
import { isScanCategoryColor } from '@/lib/scan/scan-result';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { requireActiveSession } from '@/lib/auth/session';
import { partnerPublicName } from '@/lib/partner/public-name';
import { upcomingOnly } from '@/lib/tickets/periode';
import { holderTablesOf, ticketTablesOf } from '@/lib/event-tables/ticket-tables.server';

export const dynamic = 'force-dynamic';

/** Lot 7 (7.1, contrat 3.2) : disponibilité hors ligne d'un billet, servie par ticket_offline_info. */
interface OfflineInfo {
    secret_version: number;
    available: boolean;
    available_from: string | null;
    available_until: string | null;
    reason: null | 'NOT_YET' | 'CLOSED' | 'TICKET_NOT_VALID' | 'EVENT_NOT_PUBLISHED' | 'TRANSFER_PENDING';
}

/** Lot 9 bis (R25, R66, contrat 4.1 et 5.24) : état de la carte d'un billet, servi par ticket_card_states. */
interface CardState {
    ticket_id: string;
    event_status: string;
    event_status_label: string;
    price: number | string | null;
    service_fee: number | string | null;
    sale_channel: string | null;
    code_visible: boolean;
    transfer_allowed: boolean;
    notice: string | null;
}

/**
 * GET /api/tickets
 * Récupère tous les billets réels de l'utilisateur connecté avec QR code et informations d'événement.
 * L'utilisateur est celui de la session (lot 1B.6) : le paramètre historique `userId` n'est
 * accepté que s'il désigne ce même compte.
 */
export async function GET(req: NextRequest) {
    try {
        const activeSession = await requireActiveSession(req);
        if (activeSession.response) return activeSession.response;
        const effectiveUserId = activeSession.user.id;

        const queryUserId = new URL(req.url).searchParams.get('userId');
        if (queryUserId && queryUserId !== effectiveUserId) {
            console.warn(`[API /api/tickets] userId ${queryUserId} demandé par le compte ${effectiveUserId} : refusé`);
            return NextResponse.json({ error: 'Vous ne pouvez consulter que vos propres billets.', code: 'FORBIDDEN_OTHER_USER' }, { status: 403 });
        }

        const supabase = getServiceRoleClient();

        // Lot 9 bis (R44, B56) : un transfert échu que le cron horaire n'a pas encore traité est expiré à la lecture
        // (EXPIRED, verrou levé, avis TRANSFER_EXPIRED à la même clé que le cron), avant de lire les billets.
        const { data: lockedRows, error: lockedErr } = await supabase
            .from('tickets')
            .select('id')
            .eq('user_id', effectiveUserId)
            .eq('transfer_locked', true);
        if (lockedErr) throw new Error(`billets en cours de transfert : ${lockedErr.message}`);
        if ((lockedRows ?? []).length > 0) {
            const { data: expired, error: expireErr } = await supabase.rpc('ticket_transfers_expire', {
                p: { ticket_ids: (lockedRows ?? []).map((r: { id: string }) => r.id) },
            });
            if (expireErr) throw new Error(`ticket_transfers_expire : ${expireErr.code ?? ''} ${expireErr.message}`);
            if ((expired as { ok?: unknown } | null)?.ok !== true) throw new Error(`ticket_transfers_expire : réponse inattendue ${JSON.stringify(expired)}`);
        }

        const { data: tickets, error } = await supabase
            .from('tickets')
            .select(`
                id,
                ticket_number,
                price,
                status,
                checked_in_at,
                transfer_locked,
                created_at,
                payment_id,
                event_id,
                events(id, title, location, city, start_date, start_time, end_date, end_time, image_url, partners(commercial_name)),
                category_id,
                event_table_booking_id,
                ticket_categories(id, name, price, scan_color)
            `)
            .eq('user_id', effectiveUserId)
            .order('created_at', { ascending: false });

        if (error) {
            console.error('[API /api/tickets] Erreur Supabase:', error);
            return NextResponse.json({ error: 'Impossible de charger vos billets.' }, { status: 500 });
        }

        // Récupérer les transferts actifs en attente pour ces billets
        const ticketIds = (tickets || []).map((t: any) => t.id);
        const pendingTransfersMap: Record<string, { id: string; recipient: string; expires_at: string }> = {};

        if (ticketIds.length > 0) {
            const nowIso = new Date().toISOString();
            const { data: pendingTransfers, error: transfersErr } = await supabase
                .from('ticket_transfers')
                .select('id, ticket_id, to_phone_or_email, expires_at, status')
                .in('ticket_id', ticketIds)
                .eq('status', 'PENDING')
                .gt('expires_at', nowIso);
            // Lot 5 (C1) : une panne ne fait plus passer un billet engagé pour un billet libre
            if (transfersErr) {
                console.error('[API /api/tickets] lecture des transferts en attente :', transfersErr.message);
                return NextResponse.json({ error: 'Impossible de charger vos billets.' }, { status: 500 });
            }

            (pendingTransfers || []).forEach((tr: any) => {
                const target = tr.to_phone_or_email || '';
                let masked = '***';
                if (target.includes('@')) {
                    const [local, domain] = target.split('@');
                    const maskedLocal = local.length > 2 ? `${local.slice(0, 2)}***` : `${local.charAt(0)}***`;
                    masked = `${maskedLocal}@${domain || '***'}`;
                } else if (target.length >= 8) {
                    masked = `${target.slice(0, 4)}***${target.slice(-2)}`;
                }
                pendingTransfersMap[tr.ticket_id] = {
                    id: tr.id,
                    recipient: masked,
                    expires_at: tr.expires_at,
                };
            });
        }

        // Lot 7 (7.1, contrat 3.2) : disponibilité hors ligne calculée par le serveur (ticket_offline_info,
        // même fenêtre et même ordre de contrôle que le téléchargement) ; le navigateur ne calcule rien.
        const offlineMap = new Map<string, OfflineInfo>();
        if (ticketIds.length > 0) {
            const { data: info, error: infoErr } = await supabase.rpc('ticket_offline_info', { p: { user_id: effectiveUserId } });
            const infoBody = (info ?? null) as { ok?: unknown; tickets?: unknown } | null;
            if (infoErr || infoBody?.ok !== true || !Array.isArray(infoBody.tickets)) {
                console.error('[API /api/tickets] disponibilité hors ligne illisible :', infoErr ? `${infoErr.code ?? ''} ${infoErr.message}` : JSON.stringify(info).slice(0, 200));
                return NextResponse.json({ error: 'Impossible de charger vos billets.' }, { status: 500 });
            }
            for (const row of infoBody.tickets as Array<Record<string, unknown>>) {
                offlineMap.set(String(row.ticket_id), {
                    secret_version: Number(row.secret_version),
                    available: row.available === true,
                    available_from: typeof row.available_from === 'string' ? new Date(row.available_from).toISOString() : null,
                    available_until: typeof row.available_until === 'string' ? new Date(row.available_until).toISOString() : null,
                    reason: typeof row.reason === 'string' ? row.reason as OfflineInfo['reason'] : null,
                });
            }
        }

        // Lot 9 bis (R25, R66, B58) : ce que la carte peut montrer, décidé par le serveur (ticket_card_states) :
        // état de l'événement, prix, frais, canal, QR (scan accepté) et « Transférer » (transfert accepté).
        const cardMap = new Map<string, CardState>();
        if (ticketIds.length > 0) {
            const { data: cards, error: cardsErr } = await supabase.rpc('ticket_card_states', { p: { user_id: effectiveUserId } });
            const cardsBody = (cards ?? null) as { ok?: unknown; tickets?: unknown } | null;
            if (cardsErr) throw new Error(`ticket_card_states : ${cardsErr.code ?? ''} ${cardsErr.message}`);
            if (cardsBody?.ok !== true || !Array.isArray(cardsBody.tickets)) throw new Error(`ticket_card_states : réponse inattendue ${JSON.stringify(cards).slice(0, 200)}`);
            for (const row of cardsBody.tickets as CardState[]) cardMap.set(String(row.ticket_id), row);
        }

        // Lot 9 bis (R1, B9, délégation de S-V) : un remboursement du billet (ou de son paiement) est retardé quand son
        // versement n'est pas parti et qu'il est bloqué hors simulation, refusé, incertain ou signalé en retard
        // (delay_flagged_at, 30 min) : même règle que l'avis REFUND_DELAYED et que /api/payments/[id]/status.
        const delayedTickets = new Set<string>();
        const delayedPayments = new Set<string>();
        const paymentIds = Array.from(new Set((tickets || []).map((t: any) => t.payment_id).filter((id: unknown): id is string => typeof id === 'string')));
        // Lot « Légal A » (G5) : paiements du compte (lien « Reçu » du billet ; jamais le reçu d'un autre acheteur)
        const ownPayments = new Set<string>();
        if (paymentIds.length > 0) {
            const { data: own, error: ownErr } = await supabase.from('payments').select('id').in('id', paymentIds).eq('client_id', effectiveUserId)
                .eq('is_platform_payment', true).in('status', ['SUCCESS', 'PARTIAL', 'REFUND_PENDING', 'REFUNDED']);
            if (ownErr) throw new Error(`paiements des billets : ${ownErr.message}`);
            for (const p of own ?? []) ownPayments.add(String(p.id));
        }
        if (paymentIds.length > 0) {
            const { data: refunds, error: refundsErr } = await supabase
                .from('cashouts')
                .select('payment_id, ticket_id, status, blocked_reason, delay_flagged_at')
                .in('payment_id', paymentIds)
                .in('kind', ['REFUND', 'EVENT_CANCELLATION_REFUND', 'TICKET_REFUND'])
                .in('status', ['A_ENVOYER', 'ENVOYE', 'INCERTAIN', 'ECHOUE']);
            if (refundsErr) throw new Error(`remboursements des billets : ${refundsErr.message}`);
            for (const c of refunds ?? []) {
                const delayed = c.status === 'INCERTAIN' || c.status === 'ECHOUE' || c.delay_flagged_at !== null
                    || (c.blocked_reason !== null && c.blocked_reason !== 'SIMULATED');
                if (!delayed) continue;
                if (c.ticket_id) delayedTickets.add(String(c.ticket_id));
                else delayedPayments.add(String(c.payment_id));
            }
        }

        // Lot 9 bis (R32, B23, délégation de S-A) : droit au remboursement total ouvert par un report de plus de 24 h
        // (tickets_postponement_offers : montant prix + frais, jusqu'au nouveau début, argent à l'acheteur d'origine).
        const offerMap = new Map<string, { amount: number; until: string; toOriginalBuyer: boolean }>();
        if (ticketIds.length > 0) {
            const { data: offers, error: offersErr } = await supabase.rpc('tickets_postponement_offers', { p: { user_id: effectiveUserId } });
            if (offersErr) throw new Error(`tickets_postponement_offers : ${offersErr.code ?? ''} ${offersErr.message}`);
            const offersBody = (offers ?? null) as { ok?: unknown; items?: unknown } | null;
            if (offersBody?.ok !== true || !Array.isArray(offersBody.items)) throw new Error(`tickets_postponement_offers : réponse inattendue ${JSON.stringify(offers).slice(0, 200)}`);
            for (const o of offersBody.items as Array<{ ticket_id: string; amount: number | string; until: string; to_original_buyer: boolean }>) {
                offerMap.set(String(o.ticket_id), { amount: Number(o.amount), until: new Date(o.until).toISOString(), toOriginalBuyer: o.to_original_buyer === true });
            }
        }

        // Lot 11c-b : place d'une table d'événement (« Table 12 · Carré VIP ») ; « Ma table » pour le titulaire, « Invité par
        // Awa D. » pour un invité (lib/event-tables/ticket-tables.server.ts : rien d'autre du titulaire n'est lu).
        const tableMap = await ticketTablesOf(effectiveUserId, (tickets || []) as Array<{ id: string; event_table_booking_id?: string | null }>);

        const formatted = (tickets || []).map((t: any) => {
            const cardState = cardMap.get(t.id);
            if (!cardState) throw new Error(`ticket_card_states : billet ${t.id} absent de la réponse`);
            const startDate = t.events?.start_date ? new Date(t.events.start_date) : new Date();
            const months = ['JAN', 'FÉV', 'MAR', 'AVR', 'MAI', 'JUIN', 'JUIL', 'AOÛT', 'SEP', 'OCT', 'NOV', 'DÉC'];
            const monthShort = months[startDate.getMonth()] || 'SEP';
            const dayNumber = String(startDate.getDate()).padStart(2, '0');
            const timeFormatted = t.events?.start_time ? t.events.start_time.substring(0, 5) : '20:00';
            const dateFormatted = `${dayNumber} ${monthShort} ${startDate.getFullYear()}`;
            // Lot 5 : à venir tant que l'événement n'est pas fini (fin, ou début + 6 h, lot 9 bis : event_end_at) ; un
            // billet pour ce soir n'est plus classé dans l'historique dès minuit UTC du jour.
            const endsAt = t.events?.start_date ? eventEndAt(t.events) : null;
            const isUpcoming = t.status === 'VALIDE' && endsAt !== null && endsAt.getTime() >= Date.now();
            // Design 1b (point 8) : début et fin retenue en instants ISO (compte à rebours calculé sur le téléphone, tri
            // « le prochain d'abord ») ; couleur de la catégorie au contrôle (palette fermée, sinon null : carte neutre).
            const startsAt = t.events?.start_date ? eventStartAt(t.events) : null;
            const scanColor = t.ticket_categories?.scan_color;
            const activeTransfer = pendingTransfersMap[t.id] || null;
            const isTransferLocked = Boolean(t.transfer_locked) || Boolean(activeTransfer);

            return {
                id: t.id,
                eventId: t.event_id,
                ticketNumber: t.ticket_number,
                eventTitle: t.events?.title || 'Événement',
                eventSubtitle: partnerPublicName(t.events?.partners),
                // Design 1b (point 8) : plus de photo de démonstration distante en repli (poids du premier affichage) : sans
                // affiche, la carte montre un pictogramme.
                eventImageUrl: t.events?.image_url || null,
                dateFormatted,
                timeFormatted,
                rawStartDate: t.events?.start_date || null,
                startsAt: startsAt && !Number.isNaN(startsAt.getTime()) ? startsAt.toISOString() : null,
                endsAt: endsAt && !Number.isNaN(endsAt.getTime()) ? endsAt.toISOString() : null,
                categoryColor: isScanCategoryColor(scanColor) ? scanColor : null,
                venue: t.events?.location || 'Dakar, Sénégal',
                seat: tableMap.get(t.id)?.label || t.ticket_categories?.name || 'Catégorie inconnue',
                table: tableMap.get(t.id) ?? null,
                status: t.status,
                usedAt: t.checked_in_at,
                isUpcoming,
                isTransferLocked,
                activeTransfer,
                offline: offlineMap.get(t.id) ?? null,
                price: Number(cardState.price ?? 0),
                serviceFee: Number(cardState.service_fee ?? 0),
                saleChannel: cardState.sale_channel ?? null,
                eventStatus: cardState.event_status,
                eventStatusLabel: cardState.event_status_label,
                codeVisible: cardState.code_visible === true,
                transferAllowed: cardState.transfer_allowed === true,
                eventNotice: cardState.notice ?? null,
                refundDelayed: delayedTickets.has(t.id) || (typeof t.payment_id === 'string' && delayedPayments.has(t.payment_id)),
                postponementRefund: offerMap.get(t.id) ?? null,
                receiptPaymentId: typeof t.payment_id === 'string' && ownPayments.has(t.payment_id) ? t.payment_id : null,
            };
        });

        // Design 1e (point B) : ?periode=a-venir ne renvoie que les billets à venir du MÊME compte (sous-ensemble, après les
        // contrôles de session ci-dessus) : premier affichage et relectures de Mes billets tant que l'onglet des billets
        // passés n'a pas été ouvert. Sans le paramètre : la liste complète, inchangée (synchronisation hors ligne comprise).
        const list = new URL(req.url).searchParams.get('periode') === 'a-venir' ? upcomingOnly(formatted) : formatted;
        // Contre-vérification du lot 11c-b (T2) : tables dont le compte est titulaire, d'après les ventes (pas d'après ses
        // billets : il peut avoir envoyé toutes ses places), et remboursements ouverts par un report
        const tables = await holderTablesOf(effectiveUserId);
        // Design 1b (point 8) : réponse personnelle, jamais mise en cache (navigateur, mandataire ou CDN).
        return NextResponse.json({ tickets: list, tables }, { headers: { 'Cache-Control': 'private, no-store' } });
    } catch (err: unknown) {
        return apiFailure('GET /api/tickets', err, { message: 'Impossible de charger vos billets.', code: 'TICKETS_UNAVAILABLE' });
    }
}

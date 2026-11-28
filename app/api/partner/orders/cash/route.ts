import { NextRequest, NextResponse } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { requireActiveSession, serverIsPartner } from '@/lib/auth/session';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { guardFeature } from '@/lib/features/flags';
import { UUID_RE, fcfa, invalidBody, orderRefusal, readJson } from '@/lib/orders/booking';

export const dynamic = 'force-dynamic';

/**
 * Lot 12d (idée 12) — espèces encaissées par les livreurs à la remise.
 * GET /api/partner/orders/cash — par livreur et par établissement, les espèces pas encore confirmées
 * (order_partner_cash ; montants de la base).
 * POST /api/partner/orders/cash { courierId, venueId, expectedAmount } — « Remis au restaurant » : la partenaire
 * propriétaire confirme avoir reçu ce montant (écrit sur le bouton ; refus AMOUNT_CHANGED s'il a changé), une seule fois
 * sous concurrence (order_cash_remit). Aucune écriture d'argent d'Event Village.
 */
export async function GET(request: NextRequest) {
    try {
        const session = await requireActiveSession(request);
        if (session.response) return session.response;
        const closed = await guardFeature('orders', 'GET /api/partner/orders/cash');
        if (closed) return closed;
        if (!serverIsPartner(session.user)) return NextResponse.json({ error: 'Réservé aux partenaires.' }, { status: 403 });
        const { data, error } = await getServiceRoleClient().rpc('order_partner_cash', { p: { actor_id: session.user.id } });
        if (error) throw new Error(`order_partner_cash : ${error.message}`);
        const r = data as Record<string, unknown>;
        if (r?.ok !== true) return orderRefusal(r, 'Espèces momentanément indisponibles.');
        return NextResponse.json({ success: true, couriers: r.couriers ?? [] }, { headers: { 'Cache-Control': 'no-store' } });
    } catch (error: unknown) {
        return apiFailure('GET /api/partner/orders/cash', error, { message: 'Espèces momentanément indisponibles.', code: 'ORDER_CASH_UNAVAILABLE', status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const session = await requireActiveSession(request);
        if (session.response) return session.response;
        const closed = await guardFeature('orders', 'POST /api/partner/orders/cash');
        if (closed) return closed;
        if (!serverIsPartner(session.user)) return NextResponse.json({ error: 'Réservé aux partenaires.' }, { status: 403 });
        const body = await readJson(request);
        if (!body || typeof body.courierId !== 'string' || !UUID_RE.test(body.courierId)
            || typeof body.venueId !== 'string' || !UUID_RE.test(body.venueId)) return invalidBody();
        const { data, error } = await getServiceRoleClient().rpc('order_cash_remit', {
            p: {
                actor_id: session.user.id, courier_id: body.courierId, venue_id: body.venueId,
                ...(typeof body.expectedAmount === 'number' || typeof body.expectedAmount === 'string' ? { expected_amount: body.expectedAmount } : {}),
            },
        });
        if (error) throw new Error(`order_cash_remit : ${error.message}`);
        const r = data as Record<string, unknown>;
        if (r?.ok !== true) return orderRefusal(r, 'Confirmation impossible pour le moment.');
        return NextResponse.json({
            success: true,
            message: `${fcfa(r.remitted_amount)} reçus : c’est noté.`,
            remittedAmount: Number(r.remitted_amount ?? 0),
            count: Number(r.count ?? 0),
        });
    } catch (error: unknown) {
        return apiFailure('POST /api/partner/orders/cash', error, { message: 'Confirmation impossible pour le moment. Réessayez.', code: 'ORDER_CASH_FAILED', status: 500 });
    }
}

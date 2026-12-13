import { NextRequest, NextResponse } from 'next/server';
import { invalidatePublicEvent } from '@/lib/events/public-cache.server';
import { stockCrossedZero, stockSnapshot } from '@/lib/events/stock-watch.server';
import { z } from 'zod';
import { requireActiveSession } from '@/lib/auth/session';
import { ownEventFicheRefusal } from '@/lib/auth/partner-fiche-guard';
import { rpcWithRetry } from '@/lib/payments/rpc';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { toSenegaleseE164 } from '@/lib/validations/auth';
import { INVALID_SN_PHONE_MESSAGE } from '@/lib/validations/phone-message';
import { gateOut, readEventGates } from '../gate-info';

export const dynamic = 'force-dynamic';

const IDEMPOTENCY_KEY = /^[A-Za-z0-9_-]{8,100}$/;
const EventId = z.string().uuid();
const COUNTER_SALE_KEY = 'access.counter_sale_enabled';

/**
 * GET /api/controller/counter-sale?event_id=… — ce que l'écran du guichet doit savoir, servi par le serveur
 * (lot 7, D53, contrat 3.3) : `enabled` (réglage access.counter_sale_enabled), `can_accept_cash` (permission
 * espèces de l'affectation), `open_shift` (caisse OUVERT du contrôleur, ou null) et les catégories vendables
 * (actives et vendues au guichet) avec leur prix, leur disponibilité (total − vendus − réservés) et
 * `on_site_only` (non vendue en ligne, lot 8). Contrôleur non affecté à
 * l'événement : 403 NOT_ASSIGNED (comme la vente). Aucun total n'est calculé dans le navigateur : le devis
 * passe par POST /api/controller/counter-sale/quote. Lot 9 ter (9t.15, contrat 4.3, arbitrage 18) : `gate` (porte du
 * vendeur, ou null) et, par catégorie, `admitted_at_gate` (vrai sans zone ; sur un événement à zones, vrai seulement
 * si la zone d'entrée de la porte admet la catégorie ; faux à une porte de contrôle ou sans porte) : l'écran grise à
 * l'avance ce que la vente refuserait (CATEGORY_NOT_ADMITTED_AT_GATE).
 */
export async function GET(req: NextRequest) {
    const session = await requireActiveSession(req);
    if (session.response) return session.response;
    const params = new URL(req.url).searchParams;
    const parsed = EventId.safeParse(params.get('event_id') ?? params.get('eventId'));
    if (!parsed.success) {
        // Contre-vérification du lot « Avis », phase 2 (T7) : phrase simple, sans identifiant
        return NextResponse.json({ error: 'Événement manquant. Rechargez la page.', code: 'INVALID_EVENT' }, { status: 400 });
    }
    const eventId = parsed.data;
    const ficheRefused = await ownEventFicheRefusal(session.user, eventId);
    if (ficheRefused) return ficheRefused;
    const supabase = getServiceRoleClient();
    try {
        const [assignment, setting, shift, categories] = await Promise.all([
            supabase.from('event_controllers').select('can_accept_cash, gate_id').eq('event_id', eventId).eq('user_id', session.user.id).maybeSingle(),
            supabase.from('platform_settings').select('value').eq('key', COUNTER_SALE_KEY).maybeSingle(),
            supabase.from('controller_shifts').select('id, opened_at, opening_float_amount, expected_cash_total')
                .eq('controller_id', session.user.id).eq('event_id', eventId).eq('status', 'OUVERT').maybeSingle(),
            supabase.from('ticket_categories').select('id, name, price, total_quantity, sold_quantity, held_quantity, sale_online')
                .eq('event_id', eventId).eq('is_active', true).eq('sale_counter', true).order('price', { ascending: true }).order('name', { ascending: true }),
        ]);
        if (assignment.error) throw new Error(`affectation : ${assignment.error.message}`);
        if (setting.error) throw new Error(`réglage ${COUNTER_SALE_KEY} : ${setting.error.message}`);
        if (shift.error) throw new Error(`caisse ouverte : ${shift.error.message}`);
        if (categories.error) throw new Error(`catégories : ${categories.error.message}`);
        // Finition 1 (complément 12) : la propriétaire de l'événement (fiche VALIDE) vend sans être affectée, toutes les
        // portes (la base applique la même règle dans counter_sale et counter_sale_quote)
        let seller = assignment.data as { can_accept_cash: boolean; gate_id: string | null } | null;
        if (!seller) {
            const { data: own, error: ownErr } = await supabase.from('events').select('id, partners!inner(user_id, status)')
                .eq('id', eventId).eq('partners.user_id', session.user.id).eq('partners.status', 'VALIDE').maybeSingle();
            if (ownErr) throw new Error(`propriété de l'événement : ${ownErr.message}`);
            if (own) seller = { can_accept_cash: true, gate_id: null };
        }
        if (!seller) {
            return NextResponse.json({ error: 'Vente réservée au contrôleur affecté à l’événement.', code: 'NOT_ASSIGNED' }, { status: 403 });
        }
        const enabled = (setting.data?.value as { value?: unknown } | null | undefined)?.value;
        if (typeof enabled !== 'boolean') {
            throw new Error(`réglage ${COUNTER_SALE_KEY} absent ou non booléen : ${JSON.stringify(setting.data?.value ?? null)}`);
        }
        const eventGates = await readEventGates([eventId]);
        const configured = eventGates.configured.has(eventId);
        const gate = gateOut(eventGates, seller.gate_id);
        let admitted = new Set<string>();
        if (configured && gate?.zone.kind === 'ENTREE') {
            const { data: rows, error: admErr } = await supabase.from('zone_categories').select('category_id').eq('zone_id', gate.zone.id);
            if (admErr) throw new Error(`catégories admises à la porte : ${admErr.message}`);
            admitted = new Set((rows ?? []).map((r) => String(r.category_id)));
        }
        const open = shift.data;
        return NextResponse.json({
            enabled,
            can_accept_cash: seller.can_accept_cash === true,
            open_shift: open ? {
                id: open.id,
                opened_at: open.opened_at,
                opening_float_amount: Number(open.opening_float_amount),
                expected_cash_total: Number(open.expected_cash_total),
                expected_cash_in_drawer: Number(open.opening_float_amount) + Number(open.expected_cash_total),
            } : null,
            categories: (categories.data ?? []).map((c) => ({
                id: c.id,
                name: c.name,
                price: Number(c.price),
                available: Math.max(0, Number(c.total_quantity) - Number(c.sold_quantity) - Number(c.held_quantity ?? 0)),
                on_site_only: c.sale_online === false,
                admitted_at_gate: !configured || !assignment.data || admitted.has(String(c.id)), // finition 1 : la propriétaire vend toutes les portes
            })),
            gate,
        }, { headers: { 'Cache-Control': 'no-store' } });
    } catch (err) {
        console.error('[API /api/controller/counter-sale GET] erreur :', err instanceof Error ? err.message : String(err));
        return NextResponse.json({ error: 'Lecture du guichet momentanément impossible.', code: 'COUNTER_SALE_READ_FAILED' }, { status: 500 });
    }
}

const BodySchema = z.object({
    eventId: z.string().uuid(),
    items: z.array(z.object({ categoryId: z.string().uuid(), quantity: z.number().int().min(1).max(50) })).min(1).max(10),
    buyerPhone: z.string().trim().min(8).max(20).optional().nullable(),
    // Ajustements du cahier (05/12, § 76) : moyen reçu au guichet (espèces par défaut) ; Wave et Orange Money directs = hors
    // plateforme comme les espèces, comptés sous leur moyen, jamais dans la caisse en espèces
    method: z.enum(['ESPECES', 'WAVE_DIRECT', 'OM_DIRECT']).optional(),
});

const REFUSAL_STATUS: Record<string, number> = {
    INVALID_INPUT: 400,
    INVALID_METHOD: 400,
    IDEMPOTENCY_KEY_REQUIRED: 400,
    INVALID_PHONE: 400,
    COUNTER_SALE_DISABLED: 403,
    NOT_ASSIGNED: 403,
    NO_CASH_PERMISSION: 403,
    NO_OPEN_SHIFT: 409,
    EVENT_CLOSED: 409,
    SALE_CHECK_FAILED: 409,
    CATEGORY_NOT_SOLD_AT_COUNTER: 409,
    INVALID_ITEMS: 400,
    // Lot 9 ter (9t.15, contrat 4.3) : guichet = entrée, soumis à la porte du vendeur
    GATE_REQUIRED: 409,
    CATEGORY_NOT_ADMITTED_AT_GATE: 409,
};

type SaleReply = Record<string, unknown> & {
    ok?: boolean;
    code?: string;
    message?: string;
    replayed?: boolean;
    payment_id?: string;
    transaction_id?: string;
    ticket_ids?: string[];
    amount?: number;
    shift_id?: string;
};

/**
 * POST /api/controller/counter-sale — vente au guichet en espèces = entrée immédiate (lot 5, C7). Ajustements du cahier
 * (05/12, § 76) : `method` ESPECES (défaut), WAVE_DIRECT ou OM_DIRECT, même traitement ; seules les espèces entrent dans la caisse.
 * En-tête Idempotency-Key obligatoire (une même clé rejouée rend la même vente, sans nouvelle écriture).
 * Contrôleur affecté à l'événement avec la permission espèces et une caisse ouverte ; contrôles de vente
 * (catégorie active et vendue au guichet, stock sous verrou) ; dans la même transaction (RPC counter_sale) : billets sans
 * compte au statut UTILISE, une entrée acceptée par billet (méthode COUNTER), paiement hors plateforme
 * au prix facial rattaché à la caisse, total attendu de la caisse incrémenté. Aucun rattachement au
 * compte du numéro saisi ; le vendeur n'est jamais porteur. Lot 6 (J1.3) : le reçu SMS au numéro fourni
 * est mis en file dans la même transaction (boîte d'envoi, quota par caisse) : `receipt_queued` dit qu'il
 * est en file (ou déjà parti), `receipt_refusal` donne le motif s'il a été écarté dès la vente ; un échec
 * d'envoi n'annule jamais la vente (relances de l'envoyeur).
 */
export async function POST(req: NextRequest) {
    const session = await requireActiveSession(req);
    if (session.response) return session.response;

    const key = req.headers.get('idempotency-key')?.trim() ?? '';
    if (!IDEMPOTENCY_KEY.test(key)) {
        return NextResponse.json({ error: 'En-tête Idempotency-Key obligatoire.', code: 'IDEMPOTENCY_KEY_REQUIRED' }, { status: 400 });
    }
    let body: unknown;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ error: 'Demande illisible. Rechargez la page, puis réessayez.', code: 'INVALID_BODY' }, { status: 400 });
    }
    const parsed = BodySchema.safeParse(body);
    if (!parsed.success) {
        return NextResponse.json({ error: 'Vente invalide : événement et catégories requis.', code: 'INVALID_BODY' }, { status: 400 });
    }
    const ficheRefused = await ownEventFicheRefusal(session.user, parsed.data.eventId);
    if (ficheRefused) return ficheRefused;
    let buyerE164: string | null = null;
    if (parsed.data.buyerPhone) {
        buyerE164 = toSenegaleseE164(parsed.data.buyerPhone);
        if (!buyerE164) {
            return NextResponse.json({ error: INVALID_SN_PHONE_MESSAGE, code: 'INVALID_PHONE' }, { status: 400 });
        }
    }

    // Contre-vérification T4 : places restantes lues avant la vente au guichet (une catégorie peut s'épuiser)
    const stockScope = { eventIds: [parsed.data.eventId] };
    const stockBefore = await stockSnapshot(stockScope);
    let sale: SaleReply;
    try {
        const { data, error } = await rpcWithRetry<SaleReply>('counter_sale', {
            p: {
                seller_id: session.user.id,
                event_id: parsed.data.eventId,
                items: parsed.data.items.map((i) => ({ category_id: i.categoryId, quantity: i.quantity })),
                buyer_phone: buyerE164 ? buyerE164.slice(4) : null,
                idempotency_key: key,
                method: parsed.data.method ?? 'ESPECES',
            },
        });
        if (error || !data) throw new Error(`counter_sale : ${error?.message ?? 'réponse vide'}`);
        sale = data;
    } catch (err) {
        console.error('[API /api/controller/counter-sale] erreur :', err instanceof Error ? err.message : String(err));
        return NextResponse.json({ error: 'Vente momentanément indisponible.', code: 'COUNTER_SALE_FAILED' }, { status: 500 });
    }
    if (sale.ok !== true) {
        const code = String(sale.code ?? 'COUNTER_SALE_REFUSED');
        return NextResponse.json({ ...sale, error: String(sale.message ?? 'Vente refusée.'), code }, { status: REFUSAL_STATUS[code] ?? 400 });
    }

    for (const eventId of await stockCrossedZero(stockBefore, stockScope)) invalidatePublicEvent(eventId, 'stock : vente au guichet');

    // La vente est acquise : un état du reçu illisible est journalisé et signalé, jamais une erreur (un
    // vendeur qui croirait la vente perdue la referait).
    const receiptKnown = typeof sale.receipt_queued === 'boolean';
    if (!receiptKnown) {
        console.error(`[API /api/controller/counter-sale] réponse de counter_sale sans état du reçu (vente ${sale.payment_id}).`);
    }
    return NextResponse.json({
        ...sale,
        receipt_requested: !!buyerE164,
        receipt_queued: receiptKnown ? sale.receipt_queued : false,
        receipt_refusal: !receiptKnown ? 'RECEIPT_STATE_UNKNOWN' : typeof sale.receipt_refusal === 'string' ? sale.receipt_refusal : null,
    });
}

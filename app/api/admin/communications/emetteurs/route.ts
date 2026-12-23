import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { requireAdminIdentity } from '@/lib/admin/identity-check';
import { campaignFailure, campaignRpc, NO_STORE, readCampaignBody, UUID_RE } from '@/lib/campaigns/server';

export const dynamic = 'force-dynamic';

/**
 * Lot 13f-1 — POST /api/admin/communications/emetteurs { sender_id?, name, hidden?, position?, reason } : ajouter (sans
 * sender_id), renommer ou masquer un émetteur des campagnes d'Event Village. Super-administrateur, motif, mot de passe et
 * code administrateur récents ; au moins un émetteur reste proposé ; journal (public.campaign_sender_set).
 */
const SenderSchema = z.object({
    sender_id: z.string().regex(UUID_RE, 'Émetteur introuvable.').optional(),
    name: z.string({ message: 'Écrivez le nom de l’émetteur.' }).max(80, 'Le nom compte 40 caractères au plus.'),
    hidden: z.boolean().optional(),
    position: z.number().int().min(0).max(1000).optional(),
    reason: z.string({ message: 'Indiquez le motif du changement (3 à 500 caractères).' }).max(500, 'Le motif est limité à 500 caractères.'),
}).strict();

export async function POST(req: NextRequest) {
    const auth = await verifyAdminAuth(req, { requiredPermission: 'communications.manage' });
    if (!auth.authorized) return auth.errorResponse!;
    try {
        // Rôle vérifié avant de lire la demande (lot « Droits admin — A », inventaire des écritures)
        if (!auth.user!.roles.includes('SUPERADMIN')) {
            return NextResponse.json({ error: 'Seul un super-administrateur règle les émetteurs.', code: 'FORBIDDEN' }, { status: 403, headers: NO_STORE });
        }
        const body = await readCampaignBody(req, SenderSchema);
        const identity = await requireAdminIdentity(req, auth.user!.id);
        if (!identity.ok) return identity.response;
        const result = await campaignRpc('campaign_sender_set', {
            actor_id: auth.user!.id, ...body, session_id: identity.sessionId, device_key: identity.deviceKey,
        });
        return NextResponse.json({ success: true, result }, { headers: NO_STORE });
    } catch (err) {
        return campaignFailure('POST /api/admin/communications/emetteurs', err, { message: 'Enregistrement de l’émetteur momentanément impossible.', code: 'SENDER_SAVE_FAILED' });
    }
}

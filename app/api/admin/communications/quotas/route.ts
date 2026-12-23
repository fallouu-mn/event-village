import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { requireAdminIdentity } from '@/lib/admin/identity-check';
import { campaignFailure, campaignRpc, NO_STORE, readCampaignBody, UUID_RE } from '@/lib/campaigns/server';

export const dynamic = 'force-dynamic';

/**
 * Lot 13f-1 — POST /api/admin/communications/quotas { partner_id, sms_monthly, reason } : SMS par mois accordés à un
 * organisateur pour ses campagnes (0 par défaut : pas de SMS). Super-administrateur, motif, mot de passe et code
 * administrateur récents ; journal (public.campaign_partner_quota_set).
 */
const QuotaSchema = z.object({
    partner_id: z.string({ message: 'Choisissez un organisateur.' }).regex(UUID_RE, 'Organisateur introuvable.'),
    sms_monthly: z.number({ message: 'Indiquez un nombre de SMS par mois.' }).int('Indiquez un nombre entier.'),
    reason: z.string({ message: 'Indiquez le motif du changement (3 à 500 caractères).' }).max(500, 'Le motif est limité à 500 caractères.'),
}).strict();

export async function POST(req: NextRequest) {
    const auth = await verifyAdminAuth(req, { requiredPermission: 'communications.manage' });
    if (!auth.authorized) return auth.errorResponse!;
    try {
        // Rôle vérifié avant de lire la demande (lot « Droits admin — A », inventaire des écritures)
        if (!auth.user!.roles.includes('SUPERADMIN')) {
            return NextResponse.json({ error: 'Seul un super-administrateur accorde des SMS aux organisateurs.', code: 'FORBIDDEN' }, { status: 403, headers: NO_STORE });
        }
        const body = await readCampaignBody(req, QuotaSchema);
        const identity = await requireAdminIdentity(req, auth.user!.id);
        if (!identity.ok) return identity.response;
        const result = await campaignRpc('campaign_partner_quota_set', {
            actor_id: auth.user!.id, ...body, session_id: identity.sessionId, device_key: identity.deviceKey,
        });
        return NextResponse.json({ success: true, result }, { headers: NO_STORE });
    } catch (err) {
        return campaignFailure('POST /api/admin/communications/quotas', err, { message: 'Enregistrement du quota momentanément impossible.', code: 'QUOTA_SAVE_FAILED' });
    }
}

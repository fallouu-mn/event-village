import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { requireAdminIdentity } from '@/lib/admin/identity-check';
import { campaignFailure, campaignRpc, NO_STORE, readCampaignBody } from '@/lib/campaigns/server';

export const dynamic = 'force-dynamic';

/**
 * Lot 13f-1 — réglages des campagnes.
 *
 * GET : réglages (plage d'envoi, coût d'un SMS, budget mensuel et consommation du mois, rythme, limite hebdomadaire des
 *   organisateurs, mots interdits, domaines autorisés), émetteurs ; pour le super-administrateur, quotas de SMS des
 *   organisateurs et fiches validées. `can_edit` : seul le super-administrateur modifie.
 * PATCH { reason, settings } : super-administrateur, motif, mot de passe et code administrateur récents ; plage bornée entre
 *   7 h et 22 h (heure de Dakar) ; journal des anciennes et nouvelles valeurs (public.campaign_settings_set). Une sous-route
 *   par objet : émetteurs (POST ./emetteurs), quotas (POST ./quotas).
 */
const SettingsSchema = z.object({
    window_start: z.number().int().optional(),
    window_end: z.number().int().optional(),
    sms_unit_cost: z.number().optional(),
    sms_monthly_budget: z.number().optional(),
    batch_per_minute: z.number().int().optional(),
    partner_weekly_limit: z.number().int().optional(),
    banned_words: z.array(z.string().max(60)).max(500).optional(),
    allowed_domains: z.array(z.string().max(253)).max(50).optional(),
}).strict();

const PutSchema = z.object({
    reason: z.string({ message: 'Indiquez le motif du changement (3 à 500 caractères).' }).max(500, 'Le motif est limité à 500 caractères.'),
    settings: SettingsSchema,
}).strict();

export async function GET(req: NextRequest) {
    const auth = await verifyAdminAuth(req, { requiredPermission: 'communications.manage' });
    if (!auth.authorized) return auth.errorResponse!;
    try {
        const settings = await campaignRpc('campaign_settings_get', { actor_id: auth.user!.id });
        return NextResponse.json({ success: true, ...settings }, { headers: NO_STORE });
    } catch (err) {
        return campaignFailure('GET /api/admin/communications/reglages', err, { message: 'Réglages momentanément indisponibles.', code: 'SETTINGS_UNAVAILABLE' });
    }
}

export async function PATCH(req: NextRequest) {
    const auth = await verifyAdminAuth(req, { requiredPermission: 'communications.manage' });
    if (!auth.authorized) return auth.errorResponse!;
    try {
        // Rôle vérifié avant de lire la demande (lot « Droits admin — A », inventaire des écritures)
        if (!auth.user!.roles.includes('SUPERADMIN')) {
            return NextResponse.json({ error: 'Seul un super-administrateur règle les campagnes.', code: 'FORBIDDEN' }, { status: 403, headers: NO_STORE });
        }
        const body = await readCampaignBody(req, PutSchema);
        const identity = await requireAdminIdentity(req, auth.user!.id);
        if (!identity.ok) return identity.response;
        const result = await campaignRpc('campaign_settings_set', {
            actor_id: auth.user!.id, reason: body.reason, settings: body.settings,
            session_id: identity.sessionId, device_key: identity.deviceKey,
        });
        return NextResponse.json({ success: true, result }, { headers: NO_STORE });
    } catch (err) {
        return campaignFailure('PATCH /api/admin/communications/reglages', err, { message: 'Enregistrement des réglages momentanément impossible.', code: 'SETTINGS_SAVE_FAILED' });
    }
}


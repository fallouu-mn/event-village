import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { requireActiveSession, serverIsAdmin, serverIsPartner, serverHasRole } from '@/lib/auth/session';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { AdminService } from '@/lib/admin/admin.service';
import { logAdminConsultation } from '@/lib/admin/consultation-log';
import { controllerRemovalConflict, isControllerRemovalBlocked } from '@/lib/shifts/shift.service';
import { partnerSuspendedResponse } from '@/lib/auth/partner-fiche-guard';
import { actsAsTeamAdmin, adminForeignTeamRefusal, adminReasonRefusal, adminTeamRefusal, cleanReason, optionalJsonBody } from '../team-access';

export const dynamic = 'force-dynamic';

// ──────────────────────────────────────────────────────────
// GET /api/partner/team/[eventId]
// Liste les contrôleurs assignés à un événement (partenaire propriétaire ; administration avec ?partnerId=).
// Lot « Droits admin — A » (M6, contre-vérification I-2) : l'administration nomme l'organisateur (400 PARTNER_SCOPE_REQUIRED sinon, 404 si
// l'événement n'est pas le sien) et sa lecture est inscrite au journal.
// ──────────────────────────────────────────────────────────
export async function GET(
    req: NextRequest,
    props: { params: Promise<{ eventId: string }> }
) {
    const params = await props.params;
    try {
        const activeSession = await requireActiveSession(req);
        if (activeSession.response) return activeSession.response;
        const user = activeSession.user;
        if (!user) return NextResponse.json({ error: 'Authentification requise.' }, { status: 401 });
        if (!serverIsPartner(user)) {
            return NextResponse.json({ error: 'Accès non autorisé.' }, { status: 403 });
        }
        // Lot 9 bis (R2, B31) : un admin lit l'équipe avec events.read
        const denied = await adminTeamRefusal(user, 'events.read');
        if (denied) return denied;

        const supabase = getServiceRoleClient();
        const resolvedParams = await Promise.resolve(params);
        const { eventId } = resolvedParams;

        if (serverHasRole(user, 'PARTENAIRE')) {
            const { data: partnerRec } = await supabase.from('partners').select('id').eq('user_id', user.id).maybeSingle();
            const { data: event }     = await supabase.from('events').select('partner_id').eq('id', eventId).maybeSingle();
            if (!partnerRec || !event || event.partner_id !== partnerRec.id) {
                return NextResponse.json({ error: 'Accès non autorisé à cet événement.' }, { status: 403 });
            }
        } else {
            const scoped = req.nextUrl.searchParams.get('partnerId')?.trim() ?? '';
            if (!UUID.safeParse(scoped).success) {
                return NextResponse.json({ error: 'Choisissez l’organisateur dont vous gérez l’équipe.', code: 'PARTNER_SCOPE_REQUIRED' }, { status: 400 });
            }
            const { data: event, error: evErr } = UUID.safeParse(eventId).success
                ? await supabase.from('events').select('id').eq('id', eventId).eq('partner_id', scoped).maybeSingle()
                : { data: null, error: null };
            if (evErr) throw new Error(`événement ${eventId} : ${evErr.message}`);
            if (!event) return NextResponse.json({ error: 'Événement introuvable.', code: 'EVENT_NOT_FOUND' }, { status: 404 });
            await logAdminConsultation(user.id, 'EQUIPE', { type: 'events', id: eventId });
        }

        // Deux requêtes séparées pour éviter l'ambiguïté FK (user_id et created_by
        // référencent tous les deux la table users)
        const { data: rawCtrl, error } = await supabase
            .from('event_controllers')
            .select('id, user_id, can_accept_cash, created_at')
            .eq('event_id', eventId)
            .order('created_at', { ascending: false });

        if (error) {
            console.error('[GET team/eventId] event_controllers:', error.message, error.hint);
            return NextResponse.json({ error: 'Impossible de charger les contrôleurs.' }, { status: 500 });
        }

        if (!rawCtrl || rawCtrl.length === 0) {
            return NextResponse.json({ success: true, controllers: [] });
        }

        const userIds = Array.from(new Set(rawCtrl.map(c => c.user_id)));
        const { data: profiles, error: pErr } = await supabase
            .from('users')
            .select('id, first_name, last_name, phone, status')
            .in('id', userIds);

        if (pErr) {
            console.error('[GET team/eventId] users:', pErr.message);
            return NextResponse.json({ error: 'Impossible de charger les profils.' }, { status: 500 });
        }

        const userMap = Object.fromEntries((profiles ?? []).map(u => [u.id, u]));
        const controllers = rawCtrl.map(c => ({
            id:              c.id,
            can_accept_cash: c.can_accept_cash,
            created_at:      c.created_at,
            users:           userMap[c.user_id] ?? null,
        }));

        return NextResponse.json({ success: true, controllers });
    } catch (err: unknown) {
        console.error('[GET team/eventId]', err instanceof Error ? err.message : String(err));
        return NextResponse.json({ error: 'Erreur interne.' }, { status: 500 });
    }
}

// ──────────────────────────────────────────────────────────
// DELETE /api/partner/team/[eventId]?assignmentId=<uuid>
// Retire un contrôleur d'un événement (lot 5, C5) : l'affectation doit appartenir à l'événement de
// l'URL, sinon 404 ASSIGNMENT_NOT_FOUND (sans dire si elle existe ailleurs) ; une affectation absente
// donne aussi 404 ; toute panne de lecture ou d'écriture donne 500.
// ──────────────────────────────────────────────────────────
const UUID = z.string().uuid();

function assignmentNotFound(): NextResponse {
    return NextResponse.json({ error: 'Affectation introuvable pour cet événement.', code: 'ASSIGNMENT_NOT_FOUND' }, { status: 404 });
}

export async function DELETE(
    req: NextRequest,
    props: { params: Promise<{ eventId: string }> }
) {
    const params = await props.params;
    const activeSession = await requireActiveSession(req);
    if (activeSession.response) return activeSession.response;
    const user = activeSession.user;
    if (!serverIsPartner(user)) {
        return NextResponse.json({ error: 'Accès non autorisé.', code: 'FORBIDDEN' }, { status: 403 });
    }
    // Lot 9 bis (R2, B31) : un admin retire un contrôleur avec events.write
    const denied = await adminTeamRefusal(user, 'events.write');
    if (denied) return denied;

    const { eventId } = await Promise.resolve(params);
    const assignmentId = req.nextUrl.searchParams.get('assignmentId');
    if (!UUID.safeParse(eventId).success || !assignmentId || !UUID.safeParse(assignmentId).success) {
        return NextResponse.json({ error: 'Affectation introuvable. Rechargez la page.', code: 'INVALID_REQUEST' }, { status: 400 });
    }

    try {
        const supabase = getServiceRoleClient();

        // 1. Affectation de CET événement (jamais par son seul identifiant)
        const { data: assignment, error: readErr } = await supabase
            .from('event_controllers')
            .select('id, event_id, user_id')
            .eq('id', assignmentId)
            .eq('event_id', eventId)
            .maybeSingle();
        if (readErr) throw new Error(`lecture de l'affectation : ${readErr.message}`);
        if (!assignment) return assignmentNotFound();

        // 2. Propriété de l'événement de l'URL (un admin gère toutes les équipes)
        const { data: event, error: eventErr } = await supabase.from('events').select('id, title, partner_id').eq('id', eventId).maybeSingle();
        if (eventErr) throw new Error(`lecture de l'événement : ${eventErr.message}`);
        if (!event) return assignmentNotFound();
        // Lot 9 quater (B3 : AUD-24) : un ADMIN-PARTENAIRE hors de sa fiche passe par la permission events.write
        const foreign = await adminForeignTeamRefusal(user, 'events.write', [event.partner_id as string | null]);
        if (foreign) return foreign;
        if (!serverIsAdmin(user)) {
            const { data: partnerRec, error: partnerErr } = await supabase.from('partners').select('id').eq('user_id', user.id).maybeSingle();
            if (partnerErr) throw new Error(`lecture du profil partenaire : ${partnerErr.message}`);
            if (!partnerRec || event.partner_id !== partnerRec.id) {
                return NextResponse.json({ error: 'Non autorisé à modifier l’équipe de cet événement.', code: 'FORBIDDEN' }, { status: 403 });
            }
        }
        // Finition 1 (E-17) : un admin hors de sa fiche donne un motif (corps JSON { reason }), journalisé
        const body = await optionalJsonBody(req);
        if (body === null) return NextResponse.json({ error: 'Demande illisible.', code: 'INVALID_BODY' }, { status: 400 });
        const asAdmin = await actsAsTeamAdmin(user, event.partner_id as string | null);
        const reasonRefused = adminReasonRefusal(asAdmin, body.reason);
        if (reasonRefused) return reasonRefused;
        const reason = asAdmin ? cleanReason(body.reason) : null;

        // 3. Retrait par event_controllers_remove (correctifs de la contre-vérification de la finition 2a, T1 : fiche SUSPENDU
        //    refusée en tête, droits vérifiés de nouveau en base) ; le trigger controller_removal_guard refuse toujours une
        //    affectation à caisse ouverte (EV409)
        const { data: removal, error: delErr } = await supabase.rpc('event_controllers_remove', {
            p: { actor_id: user.id, event_id: eventId, assignment_ids: [assignmentId] },
        });
        if (isControllerRemovalBlocked(delErr)) {
            return NextResponse.json(controllerRemovalConflict(), { status: 409 });
        }
        if (delErr || !removal) throw new Error(`retrait de l'affectation : ${delErr?.message ?? 'réponse vide'}`);
        const removed = removal as { ok?: boolean; code?: string };
        if (removed.ok !== true) {
            if (removed.code === 'PARTNER_SUSPENDED') return partnerSuspendedResponse();
            if (removed.code === 'ASSIGNMENT_NOT_FOUND') return assignmentNotFound(); // retrait concurrent
            throw new Error(`retrait de l'affectation : refus inattendu ${JSON.stringify(removed)}`);
        }

        // 4. Lot 6 (J2.4) : l'avis de retrait au contrôleur (in-app, push, SMS) est mis en file par le
        //    trigger trg_event_controllers_notify dans la transaction de la suppression. Journal.
        await AdminService.logAudit({
            userId: user.id,
            userRole: String(user.role),
            action: 'CONTROLLER_REMOVED',
            objectType: 'event_controllers',
            objectId: assignmentId,
            newValue: { event_id: eventId, controller_user_id: assignment.user_id },
            metadata: { removed_by: user.id, ...(reason ? { reason } : {}) },
        });

        return NextResponse.json({ success: true, message: 'Contrôleur retiré de l’événement.', notification: 'QUEUED' });
    } catch (err: unknown) {
        console.error('[DELETE team/eventId] erreur :', err instanceof Error ? err.message : String(err));
        return NextResponse.json({ error: 'Retrait du contrôleur momentanément impossible.', code: 'REMOVAL_FAILED' }, { status: 500 });
    }
}

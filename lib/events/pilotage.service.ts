/**
 * Lot 5 (5.7, 5.10, 5.11) — lectures du pilotage d'un événement, des listes partenaire et admin, et
 * export des participants, côté serveur.
 *
 * Toutes les données viennent des RPC de la migration 20261102000005_lot5_pilotage.sql (pilotage_*,
 * participants_export, event_controller_set_cash, partner_events_overview, admin_events_list). Chaque
 * RPC vérifie elle-même l'accès de l'acteur (partenaire propriétaire avec compte ACTIF, ou admin) et
 * renvoie `{ ok:false, code, message }` en cas de refus : ce module traduit ce refus en statut HTTP,
 * sans jamais servir d'erreur Postgres brute. Aucun calcul n'est fait ici : la route renvoie le corps
 * de la RPC tel quel.
 */
import { NextRequest, NextResponse } from 'next/server';
import { requireActiveSession } from '@/lib/auth/session';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { logAdminConsultation } from '@/lib/admin/consultation-log';
import { subscriptionRefusal } from '@/lib/api/public-error';

export const PILOTAGE_TABS = ['overview', 'sales', 'entries', 'team', 'cash', 'closing'] as const;
export type PilotageTab = (typeof PILOTAGE_TABS)[number];

const TAB_RPC: Record<PilotageTab, string> = {
    overview: 'pilotage_overview',
    sales: 'pilotage_sales',
    entries: 'pilotage_entries',
    team: 'pilotage_team',
    cash: 'pilotage_cash',
    closing: 'pilotage_closing',
};

const TAB_LABEL: Record<PilotageTab, string> = {
    overview: 'l’aperçu',
    sales: 'les ventes',
    entries: 'les entrées',
    team: 'l’équipe',
    cash: 'la caisse',
    closing: 'la clôture',
};

export const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Finalités admises pour exporter le téléphone et l'email des participants (liste fermée). */
export const EXPORT_PURPOSES = ['URGENT_EVENT_INFO', 'SAFETY_AND_RECEPTION'] as const;
export type ExportPurpose = (typeof EXPORT_PURPOSES)[number];

/** Refus métier : statut HTTP, code stable, message en français. */
export class PilotageError extends Error {
    constructor(readonly status: number, readonly code: string, message: string, readonly permission?: string) {
        super(message);
        this.name = 'PilotageError';
    }

    /** Lot 9 bis (R2, contrat 4.2) : un refus PERMISSION_MISSING nomme la permission manquante dans le corps. */
    toBody(): { error: string; code: string; permission?: string } {
        return this.permission ? { error: this.message, code: this.code, permission: this.permission } : { error: this.message, code: this.code };
    }
}

const REFUSAL_HTTP: Record<string, number> = {
    EVENT_NOT_FOUND: 404,
    ASSIGNMENT_NOT_FOUND: 404,
    PARTNER_NOT_FOUND: 403,
    ACCOUNT_NOT_ACTIVE: 403,
    OWNER_ONLY: 403,
    FORBIDDEN: 403,
    // Lot 9 bis (R2) : admin sans la permission de l'action (pilotage_access, participants_export, event_controller_set_cash)
    PERMISSION_MISSING: 403,
    // Lot « Droits admin — A » (Q9) : contacts des participants réservés au SUPERADMIN
    SUPERADMIN_ONLY: 403,
    PURPOSE_REQUIRED: 400,
    INVALID_INPUT: 400,
    UNKNOWN_STATUS: 400,
    // Correctifs de la contre-vérification de la finition 2a (T1) : fiche SUSPENDU (event_controller_set_cash)
    PARTNER_SUSPENDED: 403,
};

const DEFAULT_MESSAGES: Record<string, string> = {
    EVENT_NOT_FOUND: 'Événement introuvable.',
    ASSIGNMENT_NOT_FOUND: 'Affectation introuvable.',
    ACCOUNT_NOT_ACTIVE: 'Votre compte n’est pas actif.',
    FORBIDDEN: 'Accès refusé.',
};

interface RpcRefusal {
    ok: false;
    code?: string;
    message?: string;
    permission?: string;
}

export type RpcBody = Record<string, unknown> & { ok: true };

/**
 * Appel d'une RPC du lot : renvoie le corps accepté, lève PilotageError pour un refus métier et Error
 * (500, message générique) pour une panne.
 */
export async function callLot5Rpc(rpc: string, p: Record<string, unknown>, failure: string): Promise<RpcBody> {
    const { data, error } = await getServiceRoleClient().rpc(rpc, { p });
    if (error) {
        console.error(`[pilotage] ${rpc} : ${error.code} ${error.message}`);
        throw new Error(failure);
    }
    const body = (data ?? null) as Record<string, unknown> | null;
    if (!body || typeof body !== 'object') {
        console.error(`[pilotage] ${rpc} : réponse vide`);
        throw new Error(failure);
    }
    if (body.ok !== true) {
        const refusal = body as unknown as RpcRefusal;
        const code = typeof refusal.code === 'string' ? refusal.code : 'FORBIDDEN';
        const permission = code === 'PERMISSION_MISSING' && typeof refusal.permission === 'string' ? refusal.permission : undefined;
        throw new PilotageError(REFUSAL_HTTP[code] ?? 409, code, refusal.message || DEFAULT_MESSAGES[code] || 'Opération refusée.', permission);
    }
    return body as RpcBody;
}

/** Réponse d'erreur d'une route (refus métier ou panne), jamais d'erreur Postgres brute. */
export function errorResponse(err: unknown, route: string, failure: string, failureCode: string): NextResponse {
    if (err instanceof PilotageError) return NextResponse.json(err.toBody(), { status: err.status });
    // Lot 13a-1 : offre arrivée à son terme ou limite de l'offre (refus de la base) : texte de la base, 403
    const subscription = subscriptionRefusal(err);
    if (subscription) return NextResponse.json({ error: subscription.message, code: subscription.code }, { status: 403 });
    console.error(`[${route}]`, err instanceof Error ? err.message : String(err));
    return NextResponse.json({ error: failure, code: failureCode }, { status: 500 });
}

/** Paramètres d'une route dynamique : objet (Next 14) ou promesse (Next 15). */
// Lot 9 sexies (Next 15) : params arrive toujours en promesse dans un gestionnaire de route
export type RouteParams<T extends Record<string, string>> = { params: Promise<T> };

export async function routeParam<T extends Record<string, string>>(ctx: RouteParams<T> | undefined, key: keyof T): Promise<string> {
    if (!ctx) return '';
    const params = await Promise.resolve(ctx.params);
    const value = params?.[key];
    return typeof value === 'string' ? value : '';
}

/** Lecture d'un onglet du pilotage (contrat I) : corps de la RPC pilotage_<onglet>. */
export async function readPilotageTab(tab: PilotageTab, eventId: string, actorId: string): Promise<RpcBody> {
    return callLot5Rpc(TAB_RPC[tab], { event_id: eventId, actor_id: actorId }, `Lecture de ${TAB_LABEL[tab]} impossible pour le moment.`);
}

/** Lot Carte B3 : l'événement a-t-il une position sur la carte (latitude et longitude) ? Lève en cas de panne. */
async function eventHasPosition(eventId: string): Promise<boolean> {
    const { data, error } = await getServiceRoleClient().from('events').select('latitude, longitude').eq('id', eventId).maybeSingle();
    if (error) throw new Error(`position de l'événement ${eventId} illisible : ${error.message}`);
    const row = data as { latitude: number | null; longitude: number | null } | null;
    return row !== null && row.latitude !== null && row.longitude !== null;
}

/**
 * Réponse GET d'un onglet, après la session ACTIVE vérifiée par la route (requireActiveSession) :
 * identifiant d'événement valide (404), puis la RPC, qui refuse en 404 le partenaire B, un client ou un
 * événement inconnu.
 */
export async function pilotageTabResponse(tab: PilotageTab, ctx: RouteParams<{ id: string }>, actorId: string): Promise<NextResponse> {
    const eventId = await routeParam(ctx, 'id');
    if (!UUID_RE.test(eventId)) {
        return NextResponse.json({ error: 'Événement introuvable.', code: 'EVENT_NOT_FOUND' }, { status: 404 });
    }
    try {
        const body = await readPilotageTab(tab, eventId, actorId);
        // Lot « Droits admin — A » (M6) : équipe et absents vus par l'administration, au journal
        const consulted = tab === 'team' ? 'EQUIPE' : tab === 'closing' ? 'ABSENTS' : null;
        if (consulted) await logAdminConsultation(actorId, consulted, { type: 'events', id: eventId });
        // Lot Carte B3 (décision du client du 25/11 : position obligatoire) : la vue d'ensemble dit si l'événement a une
        // position, lue APRÈS la RPC (qui a déjà refusé en 404 tout autre que la propriétaire ou l'administration)
        if (tab === 'overview') return NextResponse.json({ ...body, has_position: await eventHasPosition(eventId) }, { headers: { 'Cache-Control': 'no-store' } });
        return NextResponse.json(body, { headers: { 'Cache-Control': 'no-store' } });
    } catch (err) {
        return errorResponse(err, `GET /api/partner/events/[id]/pilotage/${tab}`,
            `Lecture de ${TAB_LABEL[tab]} impossible pour le moment.`, 'PILOTAGE_READ_FAILED');
    }
}

// ── Export des participants ────────────────────────────────────────────────

export interface ParticipantRow {
    name: string;
    category: string;
    /** Lot 9 ter (9t.18) : origine du billet (règle unique ticket_origin : En ligne, Guichet, Gratuit, Invitation). */
    origin: string;
    status: string;
    entered_at: string | null;
    /** Lot 9 ter (9t.18) : zone de l'entrée (« Entrée » sans zone) ; null si le billet n'est pas entré. */
    zone: string | null;
    /** Lot 9 ter (9t.18) : porte de l'entrée, sinon son point d'entrée ; null si le billet n'est pas entré. */
    gate: string | null;
    phone?: string | null;
    email?: string | null;
}

export interface ParticipantsExport {
    exportId: string;
    title: string;
    includeContacts: boolean;
    rowCount: number;
    rows: ParticipantRow[];
}

export async function exportParticipants(eventId: string, actorId: string, includeContacts: boolean, purpose: string | null): Promise<ParticipantsExport> {
    const p: Record<string, unknown> = { event_id: eventId, actor_id: actorId, include_contacts: includeContacts };
    if (purpose !== null) p.purpose = purpose;
    const body = await callLot5Rpc('participants_export', p, 'Export des participants impossible pour le moment.');
    if (!Array.isArray(body.rows)) {
        console.error('[pilotage] participants_export : lignes absentes de la réponse');
        throw new Error('Export des participants impossible pour le moment.');
    }
    return {
        exportId: String(body.export_id),
        title: typeof body.title === 'string' ? body.title : 'evenement',
        includeContacts: body.include_contacts === true,
        rowCount: Number(body.row_count),
        rows: body.rows as ParticipantRow[],
    };
}

/** Cellule CSV : guillemets si besoin, et neutralisation des formules (=, +, -, @) à l'ouverture dans un tableur. */
function csvCell(value: unknown): string {
    let text = value === null || value === undefined ? '' : String(value);
    if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
    if (/[";\r\n]/.test(text)) text = `"${text.replace(/"/g, '""')}"`;
    return text;
}

/** CSV UTF-8 avec BOM, séparateur « ; », fins de ligne CRLF, en-têtes français. */
export function participantsCsv(exp: ParticipantsExport): string {
    const header = ['Nom', 'Catégorie', 'Origine', 'Statut du billet', 'Heure d’entrée', 'Zone', 'Porte'];
    if (exp.includeContacts) header.push('Téléphone', 'E-mail');
    const lines = [header.map(csvCell).join(';')];
    for (const r of exp.rows) {
        const cells: unknown[] = [r.name, r.category, r.origin, r.status, r.entered_at ?? '', r.zone ?? '', r.gate ?? ''];
        if (exp.includeContacts) cells.push(r.phone ?? '', r.email ?? '');
        lines.push(cells.map(csvCell).join(';'));
    }
    return `﻿${lines.join('\r\n')}\r\n`;
}

/** Nom de fichier ASCII sûr : participants-<titre>-<AAAA-MM-JJ>.csv */
export function exportFileName(title: string): string {
    const slug = title.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
        .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'evenement';
    return `participants-${slug}-${new Date().toISOString().slice(0, 10)}.csv`;
}

import { NextRequest, NextResponse } from 'next/server';
import { getServiceRoleClient, getAuthenticatedUser } from '../supabase/server';
import { type UserRoleType } from './roles';
import { partnerFicheRefusal } from './partner-fiche-guard';
import { adminIdleScope, adminStepUpRefusal, isAdminAccount } from '../admin/step-up';
import { contactSupport } from '../support-contact';
import { adminPartnerWriteForbidden } from './admin-boundary';

export interface ServerUser {
    id: string;
    email?: string;
    phone?: string;
    role: string;
    roles: string[];
    status: string;
    firstName?: string;
    lastName?: string;
    /** Lot 9 quater (A2) : date à laquelle le numéro a été prouvé par un code SMS ; null si jamais prouvé. */
    phoneVerifiedAt?: string | null;
}

/** Lot 9 quater (A2 : AUD-03, G-36) : texte du refus d'une action qui donne quelque chose sans numéro vérifié. */
export const PHONE_NOT_VERIFIED_MESSAGE = 'Confirmez d’abord votre numéro de téléphone.';

/**
 * Lot 9 quater (A2 : AUD-03, G-36) — défense en profondeur : billet gratuit, achat, transfert, invitation, parrainage et
 * retrait exigent un compte dont le numéro a été prouvé par un code SMS (users.phone_verified_at non nul). Rend la
 * réponse 403 PHONE_NOT_VERIFIED à renvoyer, ou null si le numéro est vérifié.
 */
export function requireVerifiedPhone(user: ServerUser): NextResponse | null {
    if (user.phoneVerifiedAt) return null;
    return NextResponse.json({ error: PHONE_NOT_VERIFIED_MESSAGE, code: 'PHONE_NOT_VERIFIED' }, { status: 403 });
}

export function serverHasRole(user: ServerUser, role: UserRoleType): boolean {
    return user.roles.includes(role);
}

export function serverHasAnyRole(user: ServerUser, roles: UserRoleType[]): boolean {
    return roles.some(r => user.roles.includes(r));
}

export function serverIsAdmin(user: ServerUser): boolean {
    return serverHasAnyRole(user, ['ADMIN', 'SUPERADMIN']);
}

export function serverIsController(user: ServerUser): boolean {
    return serverHasAnyRole(user, ['CONTROLEUR', 'ADMIN', 'SUPERADMIN']);
}

export function serverIsPartner(user: ServerUser): boolean {
    return serverHasAnyRole(user, ['PARTENAIRE', 'ADMIN', 'SUPERADMIN']);
}

export type ActiveSessionResult =
    | { user: ServerUser; response?: undefined }
    | { user?: undefined; response: NextResponse };

/**
 * Lot 1B.6 — contrôle commun des routes /api/partner/* et /api/tickets/* :
 * session obligatoire (401) et compte ACTIF obligatoire (403, code ACCOUNT_NOT_ACTIVE).
 * Usage : `const s = await requireActiveSession(req); if (s.response) return s.response;`
 * Lot 1C.2 : `allowStatuses` élargit explicitement les statuts admis pour une route donnée
 * (ex. EN_ATTENTE : titulaire d'un dossier partenaire en cours de validation).
 */
export async function requireActiveSession(
    req: NextRequest,
    options: { allowStatuses?: readonly string[] } = {}
): Promise<ActiveSessionResult> {
    const allowed = options.allowStatuses ?? ['ACTIF'];
    const user = await getServerSessionUser(req);
    if (!user) {
        return { response: NextResponse.json({ error: 'Authentification requise.', code: 'AUTH_REQUIRED' }, { status: 401 }) };
    }
    if (!allowed.includes(user.status)) {
        console.warn(`[requireActiveSession] accès refusé à ${new URL(req.url).pathname} : compte ${user.id} au statut ${user.status}`);
        return {
            response: NextResponse.json(
                { error: `Votre compte n'est pas actif. ${contactSupport()}`, code: 'ACCOUNT_NOT_ACTIVE' },
                { status: 403 }
            ),
        };
    }
    // Lot 9 quinquies (A9) : une partenaire n'agit que si sa FICHE le permet (VALIDE ; EN_ATTENTE et REJETE : lectures et
    // complément de dossier seulement), sur toutes les routes /api/partner/* et le scan de ses événements.
    const ficheRefusal = await partnerFicheRefusal(user, req.method, new URL(req.url).pathname);
    if (ficheRefusal) return { response: ficheRefusal };
    // Lot 9 quinquies (A3 : AUTH-05) : un compte ADMIN ou SUPERADMIN n'agit qu'avec le code SMS de cet appareil et un mot
    // de passe de moins de 12 h, sur toutes les routes (actions d'un admin sur un événement, scan, compte).
    // Finition 3d (point 1) : sur les routes partenaire et contrôleur, aussi la règle des 30 minutes d'inactivité de
    // l'administration (un appel accepté y compte comme activité, une relecture automatique non).
    if (isAdminAccount(user.roles)) {
        const mode = adminIdleScope(new URL(req.url).pathname) ? 'ADMIN' : 'ACCOUNT';
        const stepUp = await adminStepUpRefusal(req, user.id, mode);
        if (stepUp) return { response: stepUp };
    }
    // Lot 13g-1 (décision 1) : après le step-up (un admin inactif reçoit d'abord le refus de session
    // administrateur, contrat existant). Un administrateur sans fiche partenaire lit l'espace
    // professionnel mais n'y écrit jamais hors exemptions nommées (lib/auth/admin-boundary.ts).
    if (adminPartnerWriteForbidden({ roles: user.roles, method: req.method, pathname: new URL(req.url).pathname })) {
        return {
            response: NextResponse.json(
                { error: 'Les administrateurs consultent l’espace professionnel en lecture ; les actions se font depuis l’administration.', code: 'ADMIN_PARTNER_READ_ONLY' },
                { status: 403 },
            ),
        };
    }
    return { user };
}

export async function getServerSessionUser(req: NextRequest): Promise<ServerUser | null> {
    try {
        const authUser = await getAuthenticatedUser(req);
        if (!authUser) return null;

        const supabase = getServiceRoleClient();

        const [{ data: profile, error: profErr }, { data: userRoles, error: rolesErr }] = await Promise.all([
            supabase
                .from('users')
                .select('id, email, phone, role, status, first_name, last_name, phone_verified_at')
                .eq('id', authUser.id)
                .single(),
            supabase
                .from('user_roles')
                .select('role')
                .eq('user_id', authUser.id),
        ]);

        if (profErr || !profile) {
            return null;
        }
        if (rolesErr) {
            throw new Error(`lecture des rôles de ${authUser.id} impossible : ${rolesErr.message}`);
        }

        // Lot 1B.8 : user_roles est la seule source des rôles (comme la RLS). Le rôle legacy
        // users.role n'est plus ajouté : il pouvait diverger (écriture directe) et accorder côté
        // serveur un rôle que la base refusait.
        const roles = (userRoles || []).map(r => r.role as string);

        return {
            id: profile.id,
            email: profile.email,
            phone: profile.phone,
            role: profile.role,
            roles,
            status: profile.status,
            firstName: profile.first_name,
            lastName: profile.last_name,
            phoneVerifiedAt: (profile.phone_verified_at as string | null) ?? null,
        };
    } catch (err) {
        console.error('[getServerSessionUser] Erreur session:', err);
        return null;
    }
}

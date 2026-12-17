import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { requireAdminIdentity } from '@/lib/admin/identity-check';
import { apiFailure, PublicError } from '@/lib/api/public-error';
import { CATEGORY_ID_RE, isCategoryColor, isCategoryIcon } from '@/lib/events/event-categories';
import { CategoryRefusal, type CategoryIdentity } from '@/lib/events/event-categories.server';
import { CategoryPhotoError } from '@/lib/images/category-photo.server';

/**
 * Lot « Catégories » — garde commune des routes /api/admin/categories/** (même règle que « À la une ») : compte actif
 * d'administration avec son second facteur (verifyAdminAuth), super-administrateur seulement, et pour toute écriture mot de
 * passe et code administrateur de moins de 10 minutes (requireAdminIdentity), revérifiés par la base. Réponses jamais en cache.
 */
export const NO_STORE = { 'Cache-Control': 'no-store' } as const;

export const idField = z.string().regex(CATEGORY_ID_RE, 'Catégorie inconnue.');

/** Photo d'une catégorie : celle de l'aperçu (data:), `null` pour aucune photo, « inchangee » pour garder l'actuelle. */
const photoField = z.union([z.null(), z.literal('inchangee'), z.string().max(60_000, 'Photo trop lourde.').startsWith('data:image/webp;base64,', 'Photo illisible.')]);

/** Nom et nom court : bornes et nettoyage par la base ; icône et couleur : listes fixes du code. */
export const CategorySchema = z.object({
    name: z.string({ message: 'Indiquez le nom.' }).max(200, 'Le nom compte de 2 à 40 caractères.'),
    short_name: z.string({ message: 'Indiquez le nom court.' }).max(200, 'Le nom court compte de 2 à 12 caractères.'),
    icon: z.string().refine(isCategoryIcon, 'Choisissez une icône dans la liste.'),
    color: z.string().refine(isCategoryColor, 'Choisissez une couleur dans la palette.'),
    photo: photoField,
}).strict();

type Guard = { ok: true; actorId: string } | { ok: false; response: NextResponse };
type WriteGuard = { ok: true; who: CategoryIdentity } | { ok: false; response: NextResponse };

export async function guardSuperadmin(req: NextRequest): Promise<Guard> {
    const auth = await verifyAdminAuth(req);
    if (!auth.authorized) return { ok: false, response: auth.errorResponse! };
    if (!auth.user!.roles.includes('SUPERADMIN')) {
        return {
            ok: false,
            response: NextResponse.json({ error: 'Seul un super-administrateur gère les catégories.', code: 'SUPERADMIN_ONLY' }, { status: 403, headers: NO_STORE }),
        };
    }
    return { ok: true, actorId: auth.user!.id };
}

export async function guardWrite(req: NextRequest): Promise<WriteGuard> {
    const guard = await guardSuperadmin(req);
    if (!guard.ok) return guard;
    const identity = await requireAdminIdentity(req, guard.actorId);
    if (!identity.ok) return { ok: false, response: identity.response };
    return { ok: true, who: { actorId: guard.actorId, sessionId: identity.sessionId, deviceKey: identity.deviceKey } };
}

export async function readBody<T>(req: NextRequest, schema: z.ZodType<T>): Promise<T> {
    let body: unknown;
    try {
        body = await req.json();
    } catch {
        throw new PublicError('Demande illisible : réessayez depuis la page « Catégories ».', 'INVALID_BODY', 400);
    }
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
        const issue = parsed.error.issues[0];
        throw new PublicError(issue?.code === 'unrecognized_keys' ? 'Demande invalide : champ non accepté.' : issue?.message ?? 'Demande invalide.', 'INVALID_INPUT', 400);
    }
    return parsed.data;
}

/** Identifiant de l'adresse ; forme inconnue : 404. */
export async function routeId(params: Promise<{ id: string }>): Promise<string> {
    const parsed = idField.safeParse((await params).id);
    if (!parsed.success) throw new PublicError('Cette catégorie n’existe plus : rechargez la page.', 'NOT_FOUND', 404);
    return parsed.data;
}

/** Échec : refus de la base ou de la photo montré tel quel (le code dit le champ concerné), panne journalisée avec le message de repli. */
export function categoryFailure(context: string, err: unknown, fallback: { message: string; code: string }): NextResponse {
    const refusal = err instanceof CategoryRefusal ? new PublicError(err.message, err.code, err.status)
        : err instanceof CategoryPhotoError ? new PublicError(err.message, 'INVALID_PHOTO', 400)
            : err;
    const res = apiFailure(context, refusal, fallback);
    res.headers.set('Cache-Control', 'no-store');
    return res;
}

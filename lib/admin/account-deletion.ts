import { NextRequest } from 'next/server';
import { PublicError } from '@/lib/api/public-error';

/** Corps facultatif d'une suppression de compte par l'administration : `{ userId?, reason? }`. */
export interface DeletionBody {
    userId?: unknown;
    reason?: string;
}

export async function readDeletionBody(req: NextRequest): Promise<DeletionBody> {
    const text = await req.text();
    if (!text.trim()) return {};
    let parsed: unknown;
    try {
        parsed = JSON.parse(text);
    } catch {
        throw new PublicError('Demande illisible. Rechargez la page, puis réessayez.', 'INVALID_BODY', 400);
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new PublicError('Demande illisible. Rechargez la page, puis réessayez.', 'INVALID_BODY', 400);
    }
    const body = parsed as Record<string, unknown>;
    return { userId: body.userId, reason: typeof body.reason === 'string' ? body.reason : undefined };
}

/** Refus de admin_account_deletion_check (lot « Droits admin — A », C7) : statut HTTP ; le texte vient de la base. */
export const DELETION_REFUSALS: Readonly<Record<string, number>> = {
    INVALID_INPUT: 400,
    REASON_REQUIRED: 400,
    FORBIDDEN: 403,
    SUPERADMIN_REQUIRED: 403,
    PASSWORD_CONFIRMATION_REQUIRED: 403,
    ACCOUNT_NOT_FREE: 409,
};

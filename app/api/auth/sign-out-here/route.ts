import { NextRequest, NextResponse } from 'next/server';
import { supabaseCookieOptions } from '@/lib/supabase/cookie-options';

export const dynamic = 'force-dynamic';

/** Cookies de session @supabase/ssr : `sb-<projet>-auth-token`, ses morceaux `.0`, `.1`…, et le vérificateur de connexion. */
const SESSION_COOKIE = /^sb-.+-auth-token(?:-code-verifier)?(?:\.\d+)?$/;

/**
 * Correctif « déconnexion sans client » (09/12/2026) — « Se déconnecter » sur ce téléphone : chaque cookie de session
 * reçu est effacé par la réponse (Set-Cookie, durée nulle). Appelée par lib/auth/sign-out-here.ts (expireSessionCookies)
 * après l'effacement par la page, même quand le client Supabase n'a pas pu se charger.
 *
 * Pourquoi une réponse du serveur : un effacement par document.cookie part vers le magasin de cookies du navigateur sans
 * être attendu ; les cookies d'une réponse, eux, sont enregistrés avant que la page ne la reçoive. Run 1079 (et 1080) :
 * « Vous êtes déconnecté de ce téléphone. » affiché alors que sb-…-auth-token.0 et .1 étaient encore là ; run 1081, même
 * code, vert.
 *
 * Sans session ni jeton : la route n'efface que les cookies que le navigateur lui envoie. Venue d'un autre site, elle ne
 * reçoit rien (cookies SameSite=Lax, jamais envoyés avec un POST d'un autre site) et n'efface donc rien. Hors du
 * middleware (préfixe public /api/auth) : aucune lecture de session, aucun cookie reposé.
 */
export async function POST(req: NextRequest) {
    const res = new NextResponse(null, { status: 204, headers: { 'cache-control': 'no-store' } });
    for (const { name } of req.cookies.getAll()) {
        if (SESSION_COOKIE.test(name)) res.cookies.set(name, '', { ...supabaseCookieOptions(), maxAge: 0 });
    }
    return res;
}

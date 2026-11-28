'use client';

import { createBrowserClient } from '@supabase/ssr';
import { SUPABASE_ANON_KEY, SUPABASE_URL } from '@/lib/supabase/env';

/**
 * Adresse et clé publique du projet, écrites à la construction. Lot « poids 2 » : définies dans lib/supabase/env.ts (module
 * sans dépendance, lu par la révocation de lib/auth/sign-out-here.ts et par la lecture du cookie de session) et reprises ici.
 */
export { SUPABASE_ANON_KEY, SUPABASE_URL };

let browserClient: ReturnType<typeof createBrowserClient> | null = null;

/**
 * Singleton client Supabase pour le navigateur / React Hooks.
 * Utilise @supabase/ssr pour une gestion securisee des cookies de session.
 *
 * Lot « poids 2 » : ce module n'est importé par AUCUN fichier du navigateur, sauf par l'unique import() de
 * lib/supabase/browser.ts (loadBrowserClient). Il emporte @supabase/ssr, auth-js, realtime-js, postgrest-js et storage-js
 * (environ 50 Ko gzip), qui ne sont plus dans le premier chargement des pages. Garde-fou : tests/schema/poids2-supabase.test.ts.
 */
export function getBrowserClient() {
    if (browserClient) return browserClient;

    // Lot 9 quinquies (A4) : cookie de session Secure quand l'application est servie en HTTPS (production). Constante écrite
    // à la construction par next.config.mjs depuis NEXT_PUBLIC_APP_URL, même règle que le serveur
    // (lib/supabase/cookie-options.ts). Chemin « / » et SameSite=Lax : valeurs par défaut de @supabase/ssr.
    browserClient = createBrowserClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        cookieOptions: { secure: process.env.NEXT_PUBLIC_SESSION_COOKIE_SECURE === 'true' },
    });

    return browserClient;
}

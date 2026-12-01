/**
 * Adresse et clé publique du projet Supabase, écrites à la construction (NEXT_PUBLIC_…).
 *
 * Lot « poids 2 » : module sans aucune dépendance, pour que le code chargé par chaque page (révocation de
 * lib/auth/sign-out-here.ts, lecture de la session dans le cookie, lib/auth/cookie-session.ts) n'emporte plus le client
 * Supabase (@supabase/ssr, auth-js, realtime-js…), désormais chargé plus tard par lib/supabase/browser.ts.
 */
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

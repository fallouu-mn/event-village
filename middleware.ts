import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { supabaseCookieOptions } from '@/lib/supabase/cookie-options';
import { SESSION_CLOSED_COOKIE, SESSION_COOKIE } from '@/lib/auth/session-signal';

const PUBLIC_PREFIXES = [
    '/_next',
    '/api/webhooks',
    '/api/auth',
    '/api/partner/register',
    '/api/partner/documents/upload',
    // Lot 1C.2 : consultation par jeton de dépôt pendant l'inscription (pas encore de compte) ;
    // l'accès par dossier exige une session, contrôlée par la route.
    '/api/partner/documents/signed-url',
    '/api/payments',
    '/api/events',
    // Lot 2 : tâches planifiées (Vercel Cron, pg_cron) sans session ; chaque route exige CRON_SECRET.
    '/api/cron',
    // Lot 9 quater (F4 : AUD-11) : rapports de violation de la CSP (mode rapport seulement), envoyés par le navigateur
    '/api/csp-report',
    // Lot « Préparation de la production » : erreurs des navigateurs, sans session (quota anti-abus dans la route)
    '/api/client-error',
    // Lot « Légal A » : téléchargement des versions publiées des textes légaux (textes publics, GET seulement)
    '/api/legal/',
    '/branding',
    '/favicon.ico',
    '/icon-192x192.png',
    '/icon-512x512.png',
    '/manifest.json',
    // Lot 13g-1 (décision 8) : documents d'association mobiles lus sans session par les magasins.
    '/.well-known/',
    '/sw.js',
    // Lot 7 (7.0 e, D24) : icônes de l'application installable (maskable, apple-touch), servies sans session
    '/icons/',
    // Lot Carte B : fichiers statiques de Leaflet (feuille de style 1.9.4 de la carte d'Explorer et de l'aperçu de
    // l'accueil, icônes de repère), publics comme la page qui les affiche ; aucune donnée
    '/leaflet/',
    // Contre-vérification Carte B (T5) : images statiques de public/images (logos « Payer avec » de la fiche et du
    // paiement, affiche de repli, image de partage lue sans session par les messageries) ; aucune page ni route dessous
    '/images/',
    // Lot design 2c : photos des portes, catégories et bannière de l'accueil (public/accueil), affichées aux visiteurs
    // sans session ; aucune page ni route dessous (app/_accueil est un dossier privé, non routé)
    '/accueil/',
    // Lot 7 (7.1, D26) : coquille statique du billet hors ligne, sans donnée personnelle ni session (le
    // service worker la met en cache : elle ne doit jamais être une redirection d'authentification)
    '/billet/hors-ligne',
];

const PUBLIC_API_EXACT = [
    '/api/controller/setup',
    // Lot 7 (7.3, contrat 3.4, D11) : interrupteurs publics, puis liste publique des salles ; chaque route
    // contrôle elle-même son interrupteur (404 s'il est fermé)
    '/api/features',
    '/api/halls',
    // Lot 11b : recherche publique des établissements (la route contrôle l'interrupteur des tables)
    '/api/tables',
    // Lot Carte B3 : salles et établissements de la carte d'Explorer (la route contrôle l'interrupteur de chaque couche)
    '/api/lieux/carte',
    // Lot 8 (A41) : devis d'un panier, sans session. Sans cette ligne, un visiteur lisait « Total indisponible » sur
    // la fiche et ne pouvait pas commencer un achat. POST /api/checkout reste protégé.
    '/api/checkout/quote',
    // Lot 9 bis (R87, contrat 4.6, fix(9b.48-SB)) : validation du lien reçu par email, sans session ouverte (le jeton
    // seul prouve la demande ; la route n'ouvre aucune session). /api/account/email/resend reste protégée.
    '/api/account/email/verify',
    // Lot 13c-1 : code d'invitation vérifié pendant l'inscription pro (pas encore de compte) ; quota par adresse dans la
    // route, prénom et initiale du parrain seulement
    '/api/referrals/code',
];

/**
 * Lot 7 (7.3, D11) : lectures publiques des salles, tables et menus (GET seulement côté route, chaque route
 * contrôle son interrupteur). Motifs ancrés : /api/halls/reserve et /api/restaurants/reserve-table restent
 * protégés.
 */
const PUBLIC_API_PATTERNS: readonly RegExp[] = [
    /^\/api\/halls\/[0-9a-f-]{36}$/,
    /^\/api\/restaurants\/[^/]+\/(tables|menu)$/,
    // Lot 11b : fiche, créneaux, plan de salle et devis d'un établissement public (GET seulement côté route)
    /^\/api\/tables\/[0-9a-f-]{36}(\/(slots|floor|quote))?$/,
    // Lot 13f-1 : désabonnement d'une campagne en un clic, sans connexion (code signé de 10 caractères ; POST seulement)
    /^\/api\/d\/[A-Za-z0-9]{10}$/,
];

const PUBLIC_EXACT_ROUTES = [
    '/',
    '/explore',
    '/login',
    '/register',
    '/forgot-password',
    '/reset-password',
    '/halls',
    // Lot 11b : recherche des établissements (tables)
    '/tables',
    '/partner/register',
    '/controller/setup',
    // Lot 9 bis (R87, fix(9b.48-SB)) : page du lien de vérification de l'email, ouverte depuis la boîte de réception
    '/verify-email',
    // Lot 9 quinquies (A2 : AUTH-02) : page du lien d'activation d'un compte créé par un admin, ouverte depuis le SMS
    '/activation',
    // Lot 9 quinquies (B1 : AUTH-06) : page publique d'aide et de contact du support
    '/aide',
    // Lot 13a-1 : page publique des offres pour les professionnels
    '/offres',
    // Lot 13e : recherche des prestataires (nom, activité, ville)
    '/explore/prestataires',
    // Lot « Légal A » : pages légales publiques (texte en vigueur ; versions : préfixes plus bas)
    '/conditions',
    '/confidentialite',
    '/mentions-legales',
    // Design 1a (point 6) : page hors ligne statique (aucune session lue, aucune donnée)
    '/hors-ligne',
    // Design 1a : vitrine des composants pour les captures de l'e2e (introuvable sans EV_VITRINE_DESIGN=1)
    '/vitrine-design',
];

const USER_ID_FORMAT = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** `sub` d'un jeton que GoTrue a validé puis déclaré bloqué (lot 9 quater, A6) ; null s'il est illisible. */
function jwtSubject(accessToken: string): string | null {
    try {
        const part = (accessToken.split('.')[1] ?? '').replace(/-/g, '+').replace(/_/g, '/');
        const claims = JSON.parse(atob(part.padEnd(part.length + ((4 - (part.length % 4)) % 4), '='))) as { sub?: unknown };
        return typeof claims.sub === 'string' && USER_ID_FORMAT.test(claims.sub) ? claims.sub : null;
    } catch {
        return null;
    }
}

function hasRole(roles: string[], role: string): boolean {
    return roles.includes(role);
}

function hasAnyRole(roles: string[], required: string[]): boolean {
    return required.some(r => roles.includes(r));
}

/**
 * Lot 8 (8.1, L20) — deuxième verrou de la page de développement. Motif ancré : /developpeurs n'est pas touché.
 * `process.env.NODE_ENV` est figé au build : en production, ces chemins rendent 404 quel que soit l'environnement.
 */
const DEV_ROUTE = /^\/(?:api\/)?dev(?:\/|$)/;

/**
 * Lot 1B.1 — les rôles ne se lisent jamais dans user_metadata (modifiable par l'utilisateur via
 * auth.updateUser). Ils sont lus dans public.user_roles, source unique utilisée aussi par la RLS
 * et les routes serveur, avec la session de l'utilisateur (politique « ses propres rôles »).
 * La lecture n'a lieu que sur les zones protégées et les pages d'authentification.
 * En cas d'échec de lecture : accès refusé et journalisé, jamais de repli sur le jeton.
 */
/**
 * Contre-vérification Carte B (T5) — adresse absolue d'une redirection, avec le protocole et l'hôte transmis par le relais
 * (x-forwarded-proto, x-forwarded-host) : derrière un relais HTTPS, `req.url` est en http:// et la redirection vers
 * /login repartait en http://. Valeurs contrôlées : protocole http ou https seulement ; hôte réduit à un nom (ou une
 * adresse) et un port, et égal à l'hôte de la requête ou de l'application ; sinon l'adresse de la requête est gardée.
 * Première valeur d'une liste (relais en chaîne).
 */
const FORWARDED_HOST_RE = /^[a-z0-9](?:[a-z0-9.-]{0,251}[a-z0-9])?(?::\d{1,5})?$/i;

function firstHeaderValue(value: string | null): string | null {
    const first = value?.split(',')[0]?.trim();
    return first ? first : null;
}

function redirectUrl(path: string, req: NextRequest): URL {
    const url = new URL(path, req.url);
    const proto = firstHeaderValue(req.headers.get('x-forwarded-proto'))?.toLowerCase();
    if (proto === 'https' || proto === 'http') url.protocol = `${proto}:`;
    const host = firstHeaderValue(req.headers.get('x-forwarded-host'));
    if (host && FORWARDED_HOST_RE.test(host) && trustedHost(host, req)) {
        // Nom et port posés ensemble : affecter `host` sans port gardait le port de `req.url` (run 630 : …sn:3000)
        const [name, port] = host.split(':');
        url.hostname = name;
        url.port = port ?? '';
    }
    return url;
}

/** Hôte transmis admis seulement s'il est celui de la requête (en-tête Host) ou celui de l'application : jamais un autre site. */
function trustedHost(host: string, req: NextRequest): boolean {
    const wanted = host.toLowerCase();
    if (wanted === (req.headers.get('host') ?? '').toLowerCase()) return true;
    try {
        return wanted === new URL(process.env.NEXT_PUBLIC_APP_URL ?? '').host.toLowerCase();
    } catch {
        return false;
    }
}

export async function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;

    if (DEV_ROUTE.test(pathname)) {
        if (process.env.NODE_ENV === 'development' && process.env.EV_INTEGRATIONS === 'fake') return NextResponse.next();
        return new NextResponse(null, { status: 404 });
    }

    if (PUBLIC_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
        return NextResponse.next();
    }
    if (PUBLIC_API_EXACT.includes(pathname)) {
        return NextResponse.next();
    }
    if (PUBLIC_API_PATTERNS.some((pattern) => pattern.test(pathname))) {
        return NextResponse.next();
    }

    const isPublicExact = PUBLIC_EXACT_ROUTES.includes(pathname);
    const isPublicDynamic =
        pathname.startsWith('/events/') ||
        pathname.startsWith('/halls/') ||
        pathname.startsWith('/restaurants/') ||
        // Lot 11b : fiche d'un établissement ; « Mes réservations » et le lien court /t/<code> vérifient eux-mêmes la
        // session (renvoi vers la connexion, puis retour)
        pathname.startsWith('/tables/') ||
        pathname.startsWith('/t/') ||
        // Lot 13f-1 : page du lien de désabonnement d'une campagne (/d/<code>), sans connexion
        pathname.startsWith('/d/') ||
        // Lot 13e : page publique d'un prestataire (/p/<nom-court>), sans connexion
        pathname.startsWith('/p/') ||
        // Lot « Légal A » : versions publiées des textes légaux (/conditions/versions, /conditions/versions/1.0…)
        pathname.startsWith('/conditions/') ||
        pathname.startsWith('/confidentialite/') ||
        pathname.startsWith('/mentions-legales/');
    const isAuthPage =
        pathname === '/login' ||
        pathname === '/register' ||
        pathname === '/forgot-password';

    const isAdminArea = pathname.startsWith('/admin') || pathname.startsWith('/api/admin');
    const isScanArea = pathname === '/scan' || pathname.startsWith('/scan/') || pathname === '/partner/scan' || pathname.startsWith('/partner/scan/');
    const isControllerArea = pathname.startsWith('/controller') || pathname.startsWith('/api/controller');
    // Lot 4.3 : voie de scan unique et caisse partagées par le contrôleur, le partenaire propriétaire
    // et l'admin ; chaque route vérifie elle-même le droit sur l'événement (affectation ou propriété).
    // Lot 5 (C8) : y compris la déclaration des incidents de scan (/api/controller/scan/incidents)
    // Lot 7 (A10) : chiffres et derniers scans du scanneur (GET /api/controller/scans), relus au retour dans
    // l'application par /partner/scan aussi ; la route rend 404 sans aucune donnée hors du droit sur l'événement
    // (scan_scanner_authorized : affectation, propriété de l'événement ou admin), comme la voie de scan.
    const isSharedControlApi = pathname === '/api/controller/scan' || pathname.startsWith('/api/controller/scan/')
        || pathname === '/api/controller/scans'
        || pathname.startsWith('/api/controller/shifts')
        // Finition 1 (complément 12) : vente au guichet de la partenaire sur ses propres événements (la route et la base
        // vérifient la propriété, fiche VALIDE ; jamais l'événement d'une autre partenaire)
        || pathname === '/api/controller/counter-sale' || pathname.startsWith('/api/controller/counter-sale/');
    const isPartnerArea = pathname.startsWith('/partner') && pathname !== '/partner/register';

    let supabaseResponse = NextResponse.next({ request: req });
    /**
     * Cvf2b 6.5 : session effacée ici (cookie de session présent dans la requête, vidé par @supabase/ssr : session
     * révoquée, « Déconnecter tous mes appareils » depuis un autre appareil, expirée). Le navigateur ne recevra jamais
     * SIGNED_OUT : le signal SESSION_CLOSED_COOKIE, lisible par la page, fait effacer aussitôt les billets hors ligne, la
     * mémoire du contrôle et les brouillons (AuthProvider, lib/auth/session-signal.ts).
     */
    let sessionClosed = false;
    const signalClosed = (res: NextResponse) => {
        if (sessionClosed) res.cookies.set(SESSION_CLOSED_COOKIE, '1', { ...supabaseCookieOptions(), maxAge: 300 });
    };

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookieOptions: supabaseCookieOptions(), // lot 9 quinquies (A4) : Secure en production
            cookies: {
                getAll() {
                    return req.cookies.getAll();
                },
                setAll(cookiesToSet) {
                    sessionClosed ||= cookiesToSet.some(({ name, value }) => !value && SESSION_COOKIE.test(name) && !!req.cookies.get(name)?.value);
                    cookiesToSet.forEach(({ name, value }) =>
                        req.cookies.set(name, value)
                    );
                    supabaseResponse = NextResponse.next({ request: req });
                    cookiesToSet.forEach(({ name, value, options }) =>
                        supabaseResponse.cookies.set(name, value, options)
                    );
                    signalClosed(supabaseResponse);
                },
            },
        }
    );

    const { data: { user: validatedUser }, error: userError } = await supabase.auth.getUser();
    // Lot 9 quater (A6 : AUD-06) : un compte SUSPENDU ou SUPPRIME est bloqué chez GoTrue, qui répond « compte bloqué »
    // après avoir vérifié la signature et l'échéance du jeton. Le compte du jeton est alors gardé pour que les contrôles
    // ci-dessous (statut en base) le refusent avec leur message habituel, au lieu de renvoyer vers la connexion.
    let user: { id: string } | null = validatedUser;
    if (!user && userError && (userError as { code?: string }).code === 'user_banned') {
        const { data: { session } } = await supabase.auth.getSession();
        const sub = session ? jwtSubject(session.access_token) : null;
        if (sub) user = { id: sub };
    }

    function redirect(url: URL) {
        const redirectResponse = NextResponse.redirect(url);
        supabaseResponse.cookies.getAll().forEach((cookie) => {
            redirectResponse.cookies.set(cookie.name, cookie.value);
        });
        signalClosed(redirectResponse); // cvf2b 6.5 : avec ses options (chemin, durée), pas seulement sa valeur
        return redirectResponse;
    }

    function deny(apiMessage: string, pageUrl: string, status = 403) {
        if (pathname.startsWith('/api/')) {
            return NextResponse.json({ error: apiMessage }, { status });
        }
        return redirect(redirectUrl(pageUrl, req));
    }

    if (!user) {
        if (isPublicExact || isPublicDynamic) {
            return supabaseResponse;
        }

        if (pathname.startsWith('/api/')) {
            return NextResponse.json(
                { error: 'Authentification requise pour cette ressource.' },
                { status: 401 }
            );
        }

        const loginUrl = redirectUrl('/login', req);
        // Finition 5 (point 2) : l'adresse complète revient après la connexion (?tab= d'un avis du pilotage, ?rappel=1 d'une
        // table) ; relue par safeInternalPath (chemin interne seulement, 2 048 caractères au plus, sinon l'espace du compte)
        loginUrl.searchParams.set('redirect', `${pathname}${req.nextUrl.search}`);
        return redirect(loginUrl);
    }

    if (!(isAuthPage || isAdminArea || isScanArea || isControllerArea || isPartnerArea)) {
        return supabaseResponse;
    }

    // Rôles en base (public.user_roles), avec la session de l'utilisateur.
    const { data: roleRows, error: rolesError } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id);

    if (rolesError) {
        console.error(`[middleware] lecture des rôles impossible pour ${user.id} sur ${pathname} :`, rolesError.code, rolesError.message);
        if (isAuthPage) {
            return redirect(redirectUrl('/', req));
        }
        return deny('Vérification des droits impossible. Réessayez.', '/?error=roles_unavailable', 503);
    }
    const roles = (roleRows ?? []).map((r: { role: string }) => r.role);

    // Utilisateur connecté sur une page d'auth → rediriger selon les rôles
    if (isAuthPage) {
        if (hasAnyRole(roles, ['ADMIN', 'SUPERADMIN'])) {
            return redirect(redirectUrl('/admin/dashboard', req));
        }
        if (hasRole(roles, 'PARTENAIRE')) {
            return redirect(redirectUrl('/partner/dashboard', req));
        }
        if (hasRole(roles, 'CONTROLEUR')) {
            return redirect(redirectUrl('/controller/scanner', req));
        }
        return redirect(redirectUrl('/', req));
    }

    // ── RBAC MULTI-RÔLE ──────────────────────────────────────────────────

    // /admin/* → nécessite ADMIN ou SUPERADMIN
    if (isAdminArea) {
        if (!hasAnyRole(roles, ['ADMIN', 'SUPERADMIN'])) {
            return deny('Accès non autorisé : Rôle Administrateur requis.', '/?error=unauthorized_admin');
        }
        return supabaseResponse;
    }

    // /scan → CONTROLEUR ou PARTENAIRE propriétaire. Lot 13g-1 : un administrateur qui n'est pas
    // contrôleur n'a plus le scanner (ni au menu, ni par l'URL) ; le support passe par les écrans admin.
    if (isScanArea) {
        if (!hasAnyRole(roles, ['CONTROLEUR', 'PARTENAIRE'])) {
            return redirect(redirectUrl('/?error=unauthorized_scanner', req));
        }
        return supabaseResponse;
    }

    // /controller/* → nécessite CONTROLEUR (+ ADMIN/SUPERADMIN) et un compte ACTIF
    if (isControllerArea) {
        const { data: dbProfile, error: profileError } = await supabase
            .from('users')
            .select('status')
            .eq('id', user.id)
            .maybeSingle();

        if (profileError) {
            console.error(`[middleware] lecture du statut impossible pour ${user.id} :`, profileError.code, profileError.message);
            return deny('Vérification du compte impossible. Réessayez.', '/?error=roles_unavailable', 503);
        }
        const allowedRoles: Parameters<typeof hasAnyRole>[1] = isSharedControlApi
            ? ['CONTROLEUR', 'PARTENAIRE', 'ADMIN', 'SUPERADMIN']
            : ['CONTROLEUR', 'ADMIN', 'SUPERADMIN'];
        if (!dbProfile || dbProfile.status !== 'ACTIF' || !hasAnyRole(roles, allowedRoles)) {
            // Lot 8 (L53) : jamais /login pour un connecté, cette page le renverrait vers son espace (boucle)
            return deny('Accès non autorisé : Rôle Contrôleur actif requis.', '/?error=unauthorized_controller');
        }
        return supabaseResponse;
    }

    // /partner/* → nécessite PARTENAIRE (+ ADMIN/SUPERADMIN)
    if (isPartnerArea) {
        if (!hasAnyRole(roles, ['PARTENAIRE', 'ADMIN', 'SUPERADMIN'])) {
            return deny('Accès non autorisé : Rôle Partenaire requis.', '/?error=unauthorized_partner');
        }
        return supabaseResponse;
    }

    return supabaseResponse;
}

export const config = {
    matcher: [
        '/((?!_next/static|_next/image|favicon.ico).*)',
    ],
};

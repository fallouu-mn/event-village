/**
 * Lot 13g-1 (décision 8) — documents d'association des liens profonds mobiles, construits depuis
 * l'environnement à chaque requête (jamais figés au build : les identifiants seront fournis par le
 * développeur mobile après le lot). Sans configuration complète et valide, les routes répondent 404.
 *
 * Variables (serveur seulement, jamais NEXT_PUBLIC_ car elles seraient figées au build) :
 *  - MOBILE_ANDROID_PACKAGE_NAME : ex. sn.eventvillage.app
 *  - MOBILE_ANDROID_SHA256_CERT_FINGERPRINTS : empreintes hexadécimales séparées par des virgules,
 *    au format AA:BB:... (32 octets)
 *  - MOBILE_APPLE_APP_ID : TEAMID.bundle.id (identifiant d'équipe sur 10 caractères + bundle id)
 */

export interface MobileDeepLinkEnv {
    packageName?: string | null;
    fingerprints?: string | null;
    appleAppId?: string | null;
}

const PACKAGE_RE = /^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/;
const FINGERPRINT_RE = /^(?:[0-9a-f]{2}:){31}[0-9a-f]{2}$/i;
const APPLE_APP_ID_RE = /^[A-Z0-9]{10}\.[a-z0-9]+(?:\.[a-z0-9]+)+$/;

/** Chemins associés sur iOS (sous-ensemble du §7 de docs/passation/05, retour de paiement d'abord). */
export const APPLE_DEEP_LINK_PATHS = [
    '/paiement/*',
    '/events/*',
    '/tickets/*',
    '/billet/*',
    '/recu/*',
    '/t/*',
    '/p/*',
    '/orders/*',
    '/avis/*',
    '/halls/reservations/*',
    '/tables/reservations/*',
] as const;

export function deepLinkEnvFromProcess(): MobileDeepLinkEnv {
    return {
        packageName: process.env.MOBILE_ANDROID_PACKAGE_NAME,
        fingerprints: process.env.MOBILE_ANDROID_SHA256_CERT_FINGERPRINTS,
        appleAppId: process.env.MOBILE_APPLE_APP_ID,
    };
}

function parseFingerprints(raw: string | null | undefined): string[] | null {
    if (!raw) return null;
    const parts = raw.split(',').map((s) => s.trim()).filter(Boolean);
    if (parts.length === 0 || !parts.every((p) => FINGERPRINT_RE.test(p))) return null;
    return parts.map((p) => p.toUpperCase());
}

/** Corps de /.well-known/assetlinks.json, ou null si l'environnement Android est incomplet/invalide. */
export function buildAndroidAssetLinks(env: MobileDeepLinkEnv): unknown {
    const packageName = env.packageName?.trim() ?? '';
    const fingerprints = parseFingerprints(env.fingerprints);
    if (!PACKAGE_RE.test(packageName) || !fingerprints) return null;
    return [
        {
            relation: ['delegate_permission/common.handle_all_urls'],
            target: {
                namespace: 'android_app',
                package_name: packageName,
                sha256_cert_fingerprints: fingerprints,
            },
        },
    ];
}

/** Corps de /.well-known/apple-app-site-association, ou null si l'identifiant Apple est absent/invalide. */
export function buildAppleAppSiteAssociation(env: MobileDeepLinkEnv): unknown {
    const appId = env.appleAppId?.trim() ?? '';
    if (!APPLE_APP_ID_RE.test(appId)) return null;
    return {
        applinks: {
            apps: [],
            details: [{ appID: appId, paths: [...APPLE_DEEP_LINK_PATHS] }],
        },
    };
}

import path from 'node:path';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';
import { PoidsModulesPlugin } from './scripts/poids-modules.mjs';
import { AppBuildManifestPlugin } from './scripts/app-build-manifest.mjs';
import { CompileHintsPlugin } from './scripts/compile-hints.mjs';

/**
 * Lot 5 (tâches 5.3 et 5.6) — hôte des images optimisées par next/image : le stockage public du projet
 * Supabase, dérivé de NEXT_PUBLIC_SUPABASE_URL (protocole, hôte et port exacts : instance hébergée en
 * production, instance locale en CI), limité à /storage/v1/object/public/**. Aucun hôte n'est écrit en
 * dur ; les écrans publics n'affichent une affiche que si elle vient de ce stockage
 * (lib/events/event-image.ts), sinon l'image locale neutre de public/images.
 */
function supabaseStoragePatterns() {
  const raw = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').trim();
  if (!raw) {
    console.warn('[next.config] NEXT_PUBLIC_SUPABASE_URL absente : aucune image distante ne sera optimisée par next/image.');
    return [];
  }
  let url;
  try {
    url = new URL(raw);
  } catch (err) {
    throw new Error(`[next.config] NEXT_PUBLIC_SUPABASE_URL illisible (${err instanceof Error ? err.message : String(err)}).`);
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    throw new Error(`[next.config] NEXT_PUBLIC_SUPABASE_URL : protocole ${url.protocol} non pris en charge.`);
  }
  return [{
    protocol: url.protocol.slice(0, -1),
    hostname: url.hostname,
    port: url.port,
    pathname: '/storage/v1/object/public/**',
  }];
}

/**
 * Lot « Next 16 » — Next 16 refuse par défaut d'optimiser une image dont l'hôte est une adresse locale ou privée
 * (images.dangerouslyAllowLocalIP, faux par défaut : protection contre la falsification de requêtes côté serveur). Le
 * stockage Supabase LOCAL (développement, CI : http://127.0.0.1:54321) en est une : sans cette exception, les affiches
 * d'une construction locale répondraient 400. L'exception ne vaut que si NEXT_PUBLIC_SUPABASE_URL est elle-même sur la
 * boucle locale ; avec le projet hébergé (production), elle est fausse et la protection de Next s'applique.
 */
function supabaseStorageIsLoopback() {
  try {
    return ['localhost', '127.0.0.1', '[::1]', '::1'].includes(new URL((process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').trim()).hostname);
  } catch {
    return false;
  }
}

/**
 * Lot « poids 2 » — module de l'application (ou de lucide-react, clsx) présent à la fois dans l'entrée du layout racine
 * (code commun à toutes les pages) et dans une autre entrée (page, gabarit) : il a sa place dans ui-base, chargé par toutes
 * les pages, plutôt qu'une copie par morceau de page. Lecture seule du graphe des morceaux (aucune entrée modifiée).
 */
export function sharedSource(resource) {
  const p = String(resource ?? '').replace(/\\/g, '/');
  if (p.includes('/node_modules/')) return /\/node_modules\/(?:lucide-react|clsx)\//.test(p);
  return /\/(?:components|hooks|lib|app)\/.+\.(?:tsx?|jsx?|mjs)$/.test(p);
}
export function sharedWithLayout(module, chunkGraph) {
  const resource = typeof module.nameForCondition === 'function' ? module.nameForCondition() : null;
  if (!resource || !sharedSource(resource)) return false;
  let inLayout = false;
  let elsewhere = false;
  for (const chunk of chunkGraph.getModuleChunksIterable(module)) {
    for (const group of chunk.groupsIterable) {
      if (!group.isInitial()) continue;
      if (group.name === 'app/layout') inLayout = true;
      else elsewhere = true;
    }
  }
  return inLayout && elsewhere;
}

/** @type {import('next').NextConfig} */
// Lot 9 quater (F4 : AUD-11) : politique visée, observée en mode rapport seulement (rien n'est bloqué)
const SUPABASE_ORIGIN = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').origin;
  } catch {
    return '';
  }
})();
const SUPABASE_WS = SUPABASE_ORIGIN.replace(/^http/, 'ws');

/**
 * Lot Carte B (B1) — origines des tuiles de carte (mêmes règles que tileOrigins de lib/map/tiles.ts, recopiées ici : ce
 * fichier n'importe pas de TypeScript ; tests/schema/carte-b-origines-tuiles.test.ts vérifie qu'elles concordent). Stadia Maps par
 * défaut (tiles.stadiamaps.com), sinon l'hôte de NEXT_PUBLIC_MAP_TILE_URL et NEXT_PUBLIC_MAP_TILE_URL_DARK.
 */
const STADIA_TILE_URLS = [
  'https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}{r}.png',
  'https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png',
];
function mapTileOrigins(env = { light: process.env.NEXT_PUBLIC_MAP_TILE_URL, dark: process.env.NEXT_PUBLIC_MAP_TILE_URL_DARK }) {
  const light = (env.light ?? '').trim();
  const dark = (env.dark ?? '').trim();
  const urls = [light || STADIA_TILE_URLS[0], dark || light || STADIA_TILE_URLS[1]];
  const out = new Set();
  for (const u of urls) {
    for (const sub of u.includes('{s}') ? ['a', 'b', 'c'] : ['']) {
      try {
        out.add(new URL(u.replace(/\{s\}/g, sub).replace(/\{[a-z]+\}/g, '0')).origin);
      } catch (err) {
        console.warn(`[next.config] adresse des tuiles illisible, aucune origine autorisée : ${err instanceof Error ? err.message : String(err)}`);
      }
    }
  }
  return Array.from(out);
}

/**
 * Lot Carte B : images limitées au site, au stockage Supabase du projet, aux photos de démonstration déjà admises par
 * next/image (images.unsplash.com, plus.unsplash.com) et à l'hôte des tuiles choisi (au lieu de « https: » entier).
 */
const IMG_SOURCES = ["'self'", 'data:', 'blob:', SUPABASE_ORIGIN, 'https://images.unsplash.com', 'https://plus.unsplash.com', ...mapTileOrigins()]
  .filter(Boolean);
// Lot « Préparation de la production » (décision 3) : la politique relevée en mode rapport
// (lot 9 quater, F4) passe en bloquant, avec la même liste minimale de sources — relevé statique
// des origines externes du code (tuiles Stadia, stockage Supabase, images de démonstration,
// lecteurs vidéo des prestataires) et e2e complet du run de ce lot. Aucun nonce par requête :
// les pages restent statiques ; les scripts et styles inline de Next et des scripts de démarrage
// imposent 'unsafe-inline', et tout le reste (origines externes, objets, cadres, bases) est fermé.
// Les violations restantes sont toujours rapportées à /api/csp-report (report-uri ci-dessous).
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  `img-src ${IMG_SOURCES.join(' ')}`,
  "font-src 'self' data:",
  // Caméra du scanner : aperçu en flux local (blob:) et aucun fichier média distant
  "media-src 'self' blob: data:",
  `connect-src 'self' ${SUPABASE_ORIGIN} ${SUPABASE_WS}`.trim(),
  "worker-src 'self'",
  "manifest-src 'self'",
  // Lot 13e (B.4) : lecteurs des vidéos d'un prestataire (posés seulement au toucher de la vignette)
  "frame-src https://www.youtube-nocookie.com https://www.tiktok.com https://www.instagram.com https://www.facebook.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  'report-uri /api/csp-report',
].join('; ');

const nextConfig = {
  reactStrictMode: true,
  // Lot 9 quinquies (A4 : AUTH-04) : cookie de session du navigateur Secure quand l'application est servie en HTTPS. Règle
  // calculée une fois à la construction, comme celle du serveur (lib/supabase/cookie-options.ts, NEXT_PUBLIC_APP_URL) : le
  // navigateur ne reçoit qu'une constante (client Supabase chargé sur toutes les pages, budget de poids, run 173).
  env: {
    NEXT_PUBLIC_SESSION_COOKIE_SECURE: String((process.env.NEXT_PUBLIC_APP_URL ?? '').trim().toLowerCase().startsWith('https://')),
  },
  // instrumentation.ts : avertissement unique au démarrage si le canal email est désactivé (lot 1C.8) ; chargé d'office
  // depuis Next 15 (lot 9 sexies : experimental.instrumentationHook retiré).
  // web-push (lot 6, chiffrement du push) est chargé par Node tel quel, sans passer par webpack (Next 15 :
  // experimental.serverComponentsExternalPackages devient serverExternalPackages).
  serverExternalPackages: ['web-push'],
  // Design 1b (décision 2 du 18/11) : PAS de CSS écrit dans la page (experimental.inlineCss, essayé au run 374). Avec lui,
  // erreur d'hydratation React n° 418 (« HTML ») par intermittence sur plusieurs pages (fiche, fumée client et
  // organisateur, recette : runs 376 à 401 ; aucune sur main ni avant) : les <style> insérés par Next dans le flux des
  // pages en streaming (loading.tsx) ne sont pas attendus par React à l'hydratation. Les deux feuilles de style restent.
  poweredByHeader: false,
  compress: true,
  // Lot poids : relevé des modules de chaque morceau du navigateur, seulement si EV_ANALYSE_POIDS=1 (job « perf » de la
  // CI). Lecture seule du graphe après l'écriture : aucun fichier servi n'est ajouté ni modifié (scripts/poids-modules.mjs).
  // Lot poids : la table des classes de la fusion (components/ui/cn.ts) est calculée au build à partir des sources, pour
  // TOUTES les constructions (navigateur, serveur, développement : même table, aucun écart à l'hydratation).
  webpack(config, { isServer, dev }) {
    config.module.rules.push({
      test: /[\\/]components[\\/]ui[\\/]cn-classes\.ts$/,
      enforce: 'pre',
      use: [{ loader: path.resolve(process.cwd(), 'scripts/cn-classes-loader.cjs') }],
    });
    // Lot poids (piste 4) : table des morceaux chargeables du navigateur. webpack.js, chargé par TOUTES les pages, garde pour
    // chaque morceau son empreinte : 8 caractères au lieu de 16 (hashDigestLength de Next). Les noms restent uniques (numéro
    // du morceau + empreinte de son contenu) et changent toujours avec le contenu : rien ne change pour l'utilisateur.
    if (!isServer && !dev) {
      config.output.chunkFilename = 'static/chunks/[name].[contenthash:8].js';
    }
    // Lot Carte B3 (poids) : Button, cn et sa table des classes dans UN morceau partagé, chargé par toutes les pages (comme
    // le morceau que webpack formait de lui-même jusqu'ici). Sans cette règle, le regroupement dépend du seuil de 20 000
    // octets de webpack : la table des classes, calculée sur TOUTES les sources, a grossi de 221 octets avec les écrans du
    // lot ; cn et la table ont alors formé seuls un morceau, et Button a été recopié dans chaque page (+366 à +1 144 octets
    // gzip selon la route, sans aucun code nouveau au premier chargement).
    if (!isServer && !dev && config.optimization?.splitChunks && typeof config.optimization.splitChunks === 'object') {
      config.optimization.splitChunks.cacheGroups = {
        ...(config.optimization.splitChunks.cacheGroups ?? {}),
        evUiBase: {
          name: 'ui-base',
          test: /[\\/]components[\\/]ui[\\/](Button\.tsx|cn\.ts|cn-classes\.ts)$/,
          chunks: 'all',
          enforce: true,
          priority: 45,
        },
        // Lot « poids 2 » (modules en double) : Next construit le layout et chaque page comme des entrées séparées, et webpack
        // ne met en commun un groupe de modules qu'au-dessus de 20 000 octets. Les petits modules de l'application importés à
        // la fois par le layout (code commun) et par une page (Toast, IconButton, LinkButton, warm-when-idle…) étaient donc
        // recopiés dans le morceau de la page : 1 900 à 3 400 octets gzip téléchargés deux fois par route (run 853). Ils vont
        // désormais dans ui-base, déjà chargé par toutes les pages : rien de plus au premier chargement d'aucune route.
        // Seuls le code de l'application, lucide-react et clsx sont concernés (React et Next gardent leurs morceaux).
        evCommun: {
          name: 'ui-base',
          chunks: 'all',
          enforce: true,
          priority: 44,
          test: (module, { chunkGraph }) => sharedWithLayout(module, chunkGraph),
        },
      };
    }
    // Lot poids (piste 3) : Next fournit `Buffer` à tout module du navigateur qui le cite (ProvidePlugin), ce qui fait entrer
    // son polyfill (next/dist/compiled/buffer, ~2 100 octets gzip) dans TOUTES les pages. Le seul module du navigateur qui le
    // cite est @supabase/storage-js (toBase64 : `typeof Buffer !== "undefined" ? Buffer… : btoa(…)`, métadonnées d'un
    // téléversement), que le navigateur n'emploie jamais ici : sans `Buffer`, la bibliothèque prend sa voie navigateur.
    // Serveur et Edge inchangés. Toute nouvelle référence à `Buffer` côté navigateur est refusée par
    // tests/schema/poids-buffer.test.ts.
    if (!isServer) {
      for (const plugin of config.plugins) {
        if (plugin?.constructor?.name === 'ProvidePlugin' && plugin.definitions && 'Buffer' in plugin.definitions) {
          delete plugin.definitions.Buffer;
        }
      }
    }
    // Lot « Next 16 » : Next 16 n'écrit plus .next/app-build-manifest.json, que lisent scripts/js-budget.mjs et
    // scripts/poids-rapport.mjs ; ce greffon le recrée avec le calcul exact de Next 15 (scripts/app-build-manifest.mjs).
    if (!isServer && !dev) {
      config.plugins.push(new AppBuildManifestPlugin());
    }
    // Lot « Mes billets rapide » : morceaux du premier chargement compilés par Chrome en arrière-plan (scripts/compile-hints.mjs)
    if (!isServer && !dev) {
      config.plugins.push(new CompileHintsPlugin());
    }
    if (process.env.EV_ANALYSE_POIDS === '1' && !isServer && !dev) {
      config.plugins.push(new PoidsModulesPlugin(path.resolve(process.cwd(), '.verify/poids-modules.tsv')));
    }
    return config;
  },
  images: {
    remotePatterns: [
      ...supabaseStoragePatterns(),
      // Pages hors du lot 5 (salles, restaurants, réclamation d'un billet transféré) et image de repli de
      // GET /api/tickets : encore des photos de démonstration Unsplash. Point ouvert : à retirer avec elles.
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'plus.unsplash.com' },
    ],
    formats: ['image/avif', 'image/webp'],
    dangerouslyAllowLocalIP: supabaseStorageIsLoopback(),
  },
  async headers() {
    return [
      {
        // Chunks JS/CSS Next.js — immutables (hash dans le nom de fichier)
        source: '/_next/static/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        // Assets publics (images, fonts, icons)
        source: '/(.*\\.(?:ico|png|jpg|jpeg|gif|svg|webp|avif|woff|woff2|ttf|otf))',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' },
        ],
      },
      {
        // Lot 6 (contrat F5) : le service worker est revalidé à chaque chargement, pour qu'une nouvelle
        // version (push, clics) remplace l'ancienne sans attendre l'expiration d'un cache HTTP.
        source: '/sw.js',
        headers: [
          { key: 'Cache-Control', value: 'no-cache' },
        ],
      },
      {
        // Routes API authentifiées — jamais cachées par un CDN
        source: '/api/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'no-store, must-revalidate' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
        ],
      },
      {
        // Toutes les pages HTML
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // Lot 9 quater (F4 : AUD-11) : HSTS (deux ans, sous-domaines), fonctions du navigateur limitées (caméra du
          // scanner et position de la carte pour le site seul). Lot « Préparation de la production » : CSP bloquante
          // (les violations restent rapportées à /api/csp-report et relevées dans next-start.log de la CI).
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
          { key: 'Permissions-Policy', value: 'camera=(self), microphone=(), geolocation=(self), payment=(), usb=(), interest-cohort=()' },
          { key: 'Content-Security-Policy', value: CSP },
        ],
      },
    ];
  },
};

/**
 * Lot 8 (8.1, L20) — premier verrou de la page de développement : `*.dev.tsx` et `*.dev.ts` ne sont des pages
 * et des routes que sous `next dev`. Au build, `page.dev.tsx` ne répond pas au motif de Next : rien n'est servi.
 */
export default function config(phase) {
  if (phase !== PHASE_DEVELOPMENT_SERVER) return nextConfig;
  return { ...nextConfig, pageExtensions: ['tsx', 'ts', 'jsx', 'js', 'dev.tsx', 'dev.ts'] };
}

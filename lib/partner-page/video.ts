/**
 * Lot 13e (B.4, § 27-28) — vidéos de la page publique d'un prestataire, PAR LIEN seulement (aucun dépôt de fichier).
 * Hôtes admis : YouTube, TikTok, Instagram, Facebook (https seulement). Un lien est réduit à son fournisseur, sa
 * référence (identifiant de la vidéo) et une adresse propre ; le lecteur n'est jamais chargé au premier affichage :
 * l'adresse d'intégration n'est calculée qu'au toucher (components/partner-page/VideoTile.tsx).
 * Aucune dépendance : partagé par la route (contrôle), l'écran du partenaire et la page publique.
 */
export type VideoProvider = 'YOUTUBE' | 'TIKTOK' | 'INSTAGRAM' | 'FACEBOOK';

export interface VideoLink {
    provider: VideoProvider;
    ref: string;
    url: string;
}

export const VIDEO_PROVIDER_LABELS: Readonly<Record<VideoProvider, string>> = {
    YOUTUBE: 'YouTube',
    TIKTOK: 'TikTok',
    INSTAGRAM: 'Instagram',
    FACEBOOK: 'Facebook',
};

/** Hôtes des lecteurs intégrés (CSP frame-src de next.config.mjs). */
export const VIDEO_FRAME_ORIGINS = [
    'https://www.youtube-nocookie.com',
    'https://www.tiktok.com',
    'https://www.instagram.com',
    'https://www.facebook.com',
] as const;

const REF_RE = /^[A-Za-z0-9_.-]{1,80}$/;
const YOUTUBE_ID_RE = /^[A-Za-z0-9_-]{11}$/;

function hostOf(u: URL): string {
    return u.hostname.toLowerCase().replace(/^(www\.|m\.|mobile\.|web\.)/, '');
}

/** Lien de vidéo reconnu, ou null (hôte inconnu, http, identifiant introuvable). */
export function parseVideoLink(input: string): VideoLink | null {
    const raw = input.trim();
    if (raw.length === 0 || raw.length > 400) return null;
    let u: URL;
    try {
        u = new URL(raw);
    } catch {
        return null;
    }
    if (u.protocol !== 'https:' || u.username || u.password || (u.port && u.port !== '443')) return null;
    const host = hostOf(u);
    const parts = u.pathname.split('/').filter(Boolean);

    if (host === 'youtube.com' || host === 'youtu.be' || host === 'youtube-nocookie.com') {
        let id: string | null = null;
        if (host === 'youtu.be') id = parts[0] ?? null;
        else if (parts[0] === 'watch') id = u.searchParams.get('v');
        else if (['shorts', 'embed', 'live', 'v'].includes(parts[0] ?? '')) id = parts[1] ?? null;
        if (!id || !YOUTUBE_ID_RE.test(id)) return null;
        return { provider: 'YOUTUBE', ref: id, url: `https://www.youtube.com/watch?v=${id}` };
    }
    if (host === 'tiktok.com') {
        // https://www.tiktok.com/@compte/video/7234567890123456789
        const i = parts.indexOf('video');
        const id = i >= 0 ? parts[i + 1] : null;
        const account = parts[0]?.startsWith('@') ? parts[0] : null;
        if (!id || !/^\d{6,25}$/.test(id) || !account || !/^@[A-Za-z0-9_.]{1,40}$/.test(account)) return null;
        return { provider: 'TIKTOK', ref: id, url: `https://www.tiktok.com/${account}/video/${id}` };
    }
    if (host === 'instagram.com') {
        // https://www.instagram.com/p/CODE/ ou /reel/CODE/ ou /tv/CODE/
        const kind = parts[0];
        const code = parts[1];
        if (!kind || !['p', 'reel', 'reels', 'tv'].includes(kind) || !code || !/^[A-Za-z0-9_-]{5,40}$/.test(code)) return null;
        const path = kind === 'reels' ? 'reel' : kind;
        return { provider: 'INSTAGRAM', ref: code, url: `https://www.instagram.com/${path}/${code}/` };
    }
    if (host === 'facebook.com' || host === 'fb.watch') {
        let ref: string | null = null;
        let clean: string | null = null;
        if (host === 'fb.watch') {
            ref = parts[0] ?? null;
            clean = ref ? `https://fb.watch/${ref}/` : null;
        } else if (parts[0] === 'watch') {
            ref = u.searchParams.get('v');
            clean = ref ? `https://www.facebook.com/watch/?v=${ref}` : null;
        } else if (parts[0] === 'reel') {
            ref = parts[1] ?? null;
            clean = ref ? `https://www.facebook.com/reel/${ref}` : null;
        } else {
            const i = parts.indexOf('videos');
            ref = i >= 1 ? (parts[i + 1] ?? null) : null;
            clean = ref && /^[A-Za-z0-9_.-]{1,80}$/.test(parts[0]) ? `https://www.facebook.com/${parts[0]}/videos/${ref}/` : null;
        }
        if (!ref || !clean || !REF_RE.test(ref)) return null;
        return { provider: 'FACEBOOK', ref, url: clean };
    }
    return null;
}

/** Adresse du lecteur intégré (lancé au toucher), ou null si l'élément enregistré n'est pas reconnu. */
export function videoEmbedUrl(v: { provider: string; ref: string; url: string }): string | null {
    if (!REF_RE.test(v.ref)) return null;
    switch (v.provider) {
        case 'YOUTUBE':
            return YOUTUBE_ID_RE.test(v.ref) ? `https://www.youtube-nocookie.com/embed/${v.ref}?autoplay=1&rel=0&playsinline=1` : null;
        case 'TIKTOK':
            return /^\d{6,25}$/.test(v.ref) ? `https://www.tiktok.com/embed/v2/${v.ref}` : null;
        case 'INSTAGRAM': {
            const kind = /instagram\.com\/(reel|tv)\//.exec(v.url)?.[1] ?? 'p';
            return `https://www.instagram.com/${kind}/${v.ref}/embed`;
        }
        case 'FACEBOOK': {
            const parsed = parseVideoLink(v.url);
            return parsed && parsed.provider === 'FACEBOOK'
                ? `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(parsed.url)}&show_text=false&autoplay=true`
                : null;
        }
        default:
            return null;
    }
}

/**
 * Design 1d (point 1) — couleur d'une affiche, partie sans dépendance (navigateur et serveur) : contraste avec le blanc
 * (WCAG 2), assombrissement, repli « bleu nuit » et contrôle des valeurs enregistrées. Le calcul sur l'image (sharp) est
 * dans lib/images/poster-style.ts (serveur seulement).
 */

/** Repli « bleu nuit » : même valeur que le jeton --poster-fallback (app/globals.css, docs/design/jetons.css). */
export const POSTER_FALLBACK_COLOR = '#14213d';

/** Contraste minimal exigé avec du texte blanc (WCAG AA, texte courant). */
export const POSTER_MIN_CONTRAST = 4.5;
/** Contraste visé à l'assombrissement (marge au-dessus de 4,5:1). */
export const POSTER_TARGET_CONTRAST = 4.6;

/** Image floutée : 24 px de côté au plus, 3 000 caractères au plus en adresse data: (contrainte de la table). */
export const POSTER_BLUR_MAX_SIDE = 24;
export const POSTER_BLUR_MAX_LENGTH = 3000;
export const POSTER_BLUR_PREFIX = 'data:image/webp;base64,';

export const POSTER_COLOR_RE = /^#[0-9a-f]{6}$/;

export interface Rgb { r: number; g: number; b: number }

function channel(v: number): number {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

/** Luminance relative (WCAG 2). */
export function relativeLuminance({ r, g, b }: Rgb): number {
    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** Contraste entre du texte blanc et la couleur donnée. */
export function contrastWithWhite(rgb: Rgb): number {
    return 1.05 / (relativeLuminance(rgb) + 0.05);
}

export function hexToRgb(hex: string): Rgb | null {
    if (!POSTER_COLOR_RE.test(hex)) return null;
    return { r: parseInt(hex.slice(1, 3), 16), g: parseInt(hex.slice(3, 5), 16), b: parseInt(hex.slice(5, 7), 16) };
}

export function rgbToHex({ r, g, b }: Rgb): string {
    return `#${[r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('')}`;
}

/**
 * Couleur assombrie (même teinte : les trois canaux multipliés par le même facteur) jusqu'à un contraste d'au moins
 * 4,6:1 avec le blanc. Une couleur déjà assez sombre est rendue telle quelle.
 */
export function darkenForWhiteText(rgb: Rgb): Rgb {
    const clean = { r: Math.round(rgb.r), g: Math.round(rgb.g), b: Math.round(rgb.b) };
    if (contrastWithWhite(clean) >= POSTER_TARGET_CONTRAST) return clean;
    for (let step = 1; step < 50; step++) {
        const factor = 1 - step * 0.02;
        const next = { r: Math.round(clean.r * factor), g: Math.round(clean.g * factor), b: Math.round(clean.b * factor) };
        if (contrastWithWhite(next) >= POSTER_TARGET_CONTRAST) return next;
    }
    return { r: 0, g: 0, b: 0 };
}

/** Couleur d'affiche lisible pour l'écran : la valeur enregistrée si elle est valide et assez sombre, sinon le repli. */
export function posterColorOrFallback(stored: string | null | undefined): string {
    const rgb = stored ? hexToRgb(stored) : null;
    return rgb && contrastWithWhite(rgb) >= POSTER_MIN_CONTRAST ? (stored as string) : POSTER_FALLBACK_COLOR;
}

/**
 * Accueil v3 — couleur du halo du bloc « À la une » : la couleur de l'affiche, éclaircie à teinte égale (les trois canaux
 * multipliés par le même facteur), car la couleur enregistrée est assombrie pour porter du texte blanc.
 */
export function posterHalo(color: string): string {
    const rgb = hexToRgb(color);
    if (!rgb) return color;
    const factor = Math.min(1.9, Math.max(1, 190 / Math.max(rgb.r, rgb.g, rgb.b, 1)));
    return rgbToHex({ r: rgb.r * factor, g: rgb.g * factor, b: rgb.b * factor });
}

/** Image floutée enregistrée, seulement si elle a la forme attendue (sinon aucune). */
export function posterBlurOrNull(stored: string | null | undefined): string | null {
    return typeof stored === 'string' && stored.startsWith(POSTER_BLUR_PREFIX) && stored.length <= POSTER_BLUR_MAX_LENGTH
        && /^[A-Za-z0-9+/=]+$/.test(stored.slice(POSTER_BLUR_PREFIX.length))
        ? stored
        : null;
}

/**
 * Lot design 2c (D5, reste de la 2b) — rapport largeur / hauteur de l'affiche, lu dans l'en-tête de sa petite image
 * floutée (WebP de 24 px de côté au plus, réduite « dans » le cadre : elle garde la forme de l'affiche). Aucune base,
 * aucune requête : la fiche borne son cadre au format d'une affiche paysage au lieu de la poser dans un 4:5 à bandes vides.
 * Formats lus : VP8 (avec pertes, celui de sharp), VP8L (sans pertes), VP8X (étendu). Illisible : null.
 */
export function posterBlurAspect(blur: string | null | undefined): number | null {
    const stored = posterBlurOrNull(blur);
    if (!stored) return null;
    let bin: string;
    try {
        bin = atob(stored.slice(POSTER_BLUR_PREFIX.length));
    } catch {
        return null;
    }
    if (bin.length < 30 || bin.slice(0, 4) !== 'RIFF' || bin.slice(8, 12) !== 'WEBP') return null;
    const at = (i: number): number => bin.charCodeAt(i) & 0xff;
    const chunk = bin.slice(12, 16);
    let width = 0;
    let height = 0;
    if (chunk === 'VP8 ') {
        width = (at(26) | (at(27) << 8)) & 0x3fff;
        height = (at(28) | (at(29) << 8)) & 0x3fff;
    } else if (chunk === 'VP8L') {
        const bits = (at(21) | (at(22) << 8) | (at(23) << 16) | (at(24) << 24)) >>> 0;
        width = (bits & 0x3fff) + 1;
        height = ((bits >>> 14) & 0x3fff) + 1;
    } else if (chunk === 'VP8X') {
        width = 1 + (at(24) | (at(25) << 8) | (at(26) << 16));
        height = 1 + (at(27) | (at(28) << 8) | (at(29) << 16));
    } else {
        return null;
    }
    return width > 0 && height > 0 ? width / height : null;
}

/** Teinte (0-360), saturation et luminosité (0-1, TSL) d'une couleur. */
function toHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
    const R = r / 255; const G = g / 255; const B = b / 255;
    const max = Math.max(R, G, B); const min = Math.min(R, G, B); const d = max - min; const l = (max + min) / 2;
    if (d === 0) return { h: 0, s: 0, l };
    const s = d / (1 - Math.abs(2 * l - 1));
    const h = max === R ? 60 * (((G - B) / d) % 6) : max === G ? 60 * ((B - R) / d + 2) : 60 * ((R - G) / d + 4);
    return { h: (h + 360) % 360, s, l };
}

/** Part minimale des pixels d'une teinte pour qu'elle compte (en dessous : quelques pixels perdus, pas une couleur). */
export const POSTER_MIN_SHARE = 0.01;
const HUE_BINS = 24;

/** Meilleure teinte parmi les pixels qui passent le filtre : poids = nombre × saturation moyenne ; null si aucune n'atteint la part minimale. */
function bestHue(px: Uint8Array, keep: (s: number, l: number) => boolean): Rgb | null {
    const n = Math.floor(px.length / 3);
    const bins = Array.from({ length: HUE_BINS }, () => ({ count: 0, sat: 0, r: 0, g: 0, b: 0 }));
    for (let i = 0; i < n; i += 1) {
        const r = px[i * 3]; const g = px[i * 3 + 1]; const b = px[i * 3 + 2];
        const { h, s, l } = toHsl(r, g, b);
        if (!keep(s, l)) continue;
        const bin = bins[Math.floor(h / (360 / HUE_BINS)) % HUE_BINS];
        bin.count += 1; bin.sat += s; bin.r += r; bin.g += g; bin.b += b;
    }
    let best: (typeof bins)[number] | null = null;
    for (const bin of bins) {
        if (bin.count < Math.max(1, n * POSTER_MIN_SHARE)) continue;
        if (!best || bin.sat > best.sat) best = bin; // sat = somme des saturations = nombre × saturation moyenne
    }
    return best ? { r: best.r / best.count, g: best.g / best.count, b: best.b / best.count } : null;
}

/**
 * Design 1e (point 4) — couleur d'une affiche, à la manière d'une palette « vibrant / muted » : la couleur VIVE (forte
 * saturation, ni trop sombre ni trop claire) la plus présente ; à défaut, la couleur SOURDE (saturation moyenne) ; gris
 * seulement pour une affiche vraiment sans couleur (aucune teinte sur 1 % des pixels au moins). Le résultat est ensuite
 * assombri pour le texte blanc (darkenForWhiteText, contraste ≥ 4,5:1 inchangé). `px` : pixels RVB à la suite (3 octets).
 */
export function pickPosterColor(px: Uint8Array): Rgb {
    const vibrant = bestHue(px, (s, l) => s >= 0.45 && l >= 0.2 && l <= 0.85);
    if (vibrant) return vibrant;
    const muted = bestHue(px, (s, l) => s >= 0.15 && l >= 0.08 && l <= 0.92);
    if (muted) return muted;
    const n = Math.max(1, Math.floor(px.length / 3));
    let sum = 0;
    for (let i = 0; i < n; i += 1) sum += 0.299 * px[i * 3] + 0.587 * px[i * 3 + 1] + 0.114 * px[i * 3 + 2];
    const grey = sum / n;
    return { r: grey, g: grey, b: grey };
}

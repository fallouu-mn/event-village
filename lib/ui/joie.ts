/**
 * Petit lot « joie/confettis » — règles de l'explosion de joie après un paiement réussi (rapport : docs/confettis-rapport.md).
 * Fonctions pures (testées sans navigateur dans tests/schema/joie-confettis.test.ts) ; le dessin est dans
 * components/ui/JoyBurst.tsx, chargé à part, seulement au moment de la fête.
 *
 * Quand : une seule fois, au succès confirmé d'un paiement suivi sur /paiement/<id> (billets, salle, commande, table,
 * abonnement) ; jamais au rechargement d'un paiement déjà confirmé, jamais pour un paiement en attente, échoué, annulé,
 * expiré ou remboursé. Billet gratuit réservé : la fête joue aussi, sur Mes billets (?fete=1, paramètre retiré ensuite).
 */

import { HANDOFF_PREFIX } from '@/lib/payments/payment-handoff-purge';

/** Durée totale des confettis (gerbe, retombée, disparition). */
export const JOY_DURATION_MS = 1_500;
/** Le message reste un peu après les confettis, puis s'efface. */
export const JOY_MESSAGE_MS = 2_600;
/** Au plus 120 confettis (téléphone Android modeste : 60 images par seconde visées). */
export const JOY_MAX_PIECES = 120;
/**
 * Préfixe de la marque « fête déjà jouée » (mémoire de l'onglet, un par paiement). Identifiant d'un paiement du compte :
 * rangé sous le préfixe des liens de paiement, effacé avec eux à la déconnexion (clearPaymentHandoffs, AuthProvider).
 * Aucune collision avec un lien de paiement (« event-village:paiement:<uuid> »).
 */
export const JOY_SEEN_PREFIX = `${HANDOFF_PREFIX}joie:`;

export type JoyKind = 'billets' | 'billet-gratuit' | 'salle' | 'commande' | 'table' | 'abonnement' | 'mise-en-avant';

const MESSAGES: Record<JoyKind, string> = {
    billets: 'C’est réservé !',
    'billet-gratuit': 'C’est réservé !',
    salle: 'Votre salle est réservée !',
    commande: 'Commande confirmée !',
    table: 'Votre table est réservée !',
    abonnement: 'Abonnement activé !',
    // Lot 13b : mise en avant d'un événement sur l'accueil
    'mise-en-avant': 'Votre sortie est à la une !',
};

export function joyMessage(kind: JoyKind): string {
    return MESSAGES[kind];
}

/** Sorte de fête d'un paiement, d'après le type servi par la route de statut (target_type, table_booking_id). */
export function joyKindOf(targetType: string | null, hasTableBooking: boolean): JoyKind {
    if (hasTableBooking || targetType === 'TABLE_RESERVATION') return 'table';
    if (targetType === 'HALL_RESERVATION') return 'salle';
    if (targetType === 'ORDER') return 'commande';
    if (targetType === 'SUBSCRIPTION') return 'abonnement';
    if (targetType === 'PROMOTION') return 'mise-en-avant';
    return 'billets';
}

export interface JoyDecisionInput {
    /** Statut lu par la route de statut. */
    status: string | null;
    /** La page a vu ce paiement « en attente » depuis son ouverture (succès arrivé sous les yeux). */
    sawPending: boolean;
    /** Le paiement a été lancé depuis cet onglet (relais de l'opérateur trouvé à l'ouverture de la page). */
    startedHere: boolean;
    /** La fête a déjà joué pour ce paiement dans cet onglet. */
    alreadyCelebrated: boolean;
}

/**
 * Fête ou pas. Seul SUCCESS compte (PARTIAL, remboursé, échoué, annulé, expiré : jamais). Un rechargement d'un paiement
 * déjà confirmé ne voit ni l'attente ni le relais (effacé dès que le paiement n'est plus en attente) : pas de fête.
 */
export function shouldCelebrate(input: JoyDecisionInput): boolean {
    if (input.status !== 'SUCCESS') return false;
    if (input.alreadyCelebrated) return false;
    return input.sawPending || input.startedHere;
}

/** Après la fête sur /paiement, Mes billets ne la rejoue pas : le paramètre ?fete=1 est retiré de la destination. */
export function withoutCelebrationParam(path: string): string {
    const [beforeHash, hash] = path.split('#', 2);
    const [pathname, query] = beforeHash.split('?', 2);
    if (query === undefined) return path;
    const params = query.split('&').filter((p) => p !== '' && p.split('=')[0] !== 'fete');
    return `${pathname}${params.length > 0 ? `?${params.join('&')}` : ''}${hash !== undefined ? `#${hash}` : ''}`;
}

/**
 * Place de la pastille (px depuis le haut de l'écran) sous un repère de la page (sur /paiement : le titre « Paiement
 * confirmé », pour que le rond vert « confirmé » reste visible) : 12 px sous son bas. Repère absent, sorti par le haut, ou
 * trop bas pour laisser la pastille à l'écran : null (place par défaut, en haut de l'écran).
 */
export function joyMessageTop(anchorBottom: number | null, viewportHeight: number): number | null {
    if (anchorBottom === null || !Number.isFinite(anchorBottom) || anchorBottom < 0) return null;
    const top = Math.round(anchorBottom + 12);
    return top + 120 > viewportHeight ? null : top;
}

export function joySeen(paymentId: string): boolean {
    try {
        return window.sessionStorage.getItem(JOY_SEEN_PREFIX + paymentId) === '1';
    } catch (err) {
        console.warn('[joie] mémoire de l’onglet illisible :', err);
        return false;
    }
}

export function markJoySeen(paymentId: string): void {
    try {
        window.sessionStorage.setItem(JOY_SEEN_PREFIX + paymentId, '1');
    } catch (err) {
        console.warn('[joie] mémoire de l’onglet indisponible :', err);
    }
}

export function prefersReducedMotion(): boolean {
    return typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/* ─────────────────────────────── Confettis ─────────────────────────────── */

/** Couleurs d'Event Village (canaux r g b) : orange de la marque (--brand), noir, blanc, une touche de jaune. */
export const JOY_COLORS = {
    orange: [240, 90, 26],
    orangeClair: [255, 138, 76],
    noir: [26, 26, 26],
    blanc: [255, 255, 255],
    jaune: [251, 191, 36],
} as const satisfies Record<string, readonly [number, number, number]>;

export type JoyColor = keyof typeof JOY_COLORS;

/** Liseré gris moyen (r g b a) des pièces noires et blanches : visibles sur fond clair comme sur fond sombre. */
export const JOY_EDGE = [128, 128, 128, 0.5] as const;

/** Tirage pondéré : orange d'abord, noir et blanc en appui, le jaune en touche. */
const COLOR_WHEEL: readonly JoyColor[] = [
    'orange', 'orange', 'orange', 'orange', 'orangeClair', 'orangeClair', 'noir', 'noir', 'blanc', 'blanc', 'jaune',
];

export interface JoyPiece {
    x: number;
    y: number;
    vx: number;
    vy: number;
    /** Angle dans le plan (rad) et sa vitesse. */
    angle: number;
    spin: number;
    /** Bascule (rad) : le confetti « tourne » sur lui-même en tombant (largeur apparente cos(tilt)). */
    tilt: number;
    tiltSpeed: number;
    w: number;
    h: number;
    color: JoyColor;
    round: boolean;
}

/** Nombre de confettis selon la surface de l'écran (moins sur un petit téléphone), jamais plus de 120. */
export function joyPieceCount(width: number, height: number): number {
    const area = Math.max(0, width) * Math.max(0, height);
    return Math.max(48, Math.min(JOY_MAX_PIECES, Math.round(area / 3_600)));
}

/**
 * Gerbe partie du bas, au centre : elle monte entre 45 et 70 % de la hauteur de l'écran en 0,5 à 0,65 s, s'ouvre en
 * éventail sans sortir des bords, puis retombe en douceur. `random` est injecté (tests reproductibles).
 */
export function createJoyPieces(width: number, height: number, random: () => number = Math.random): JoyPiece[] {
    const count = joyPieceCount(width, height);
    const pieces: JoyPiece[] = [];
    const basis = Math.max(500, height);
    for (let i = 0; i < count; i += 1) {
        const size = 6 + random() * 5;
        pieces.push({
            x: width / 2 + (random() - 0.5) * 40,
            y: height + 8,
            vx: (random() - 0.5) * width * 2.2,
            vy: -basis * (2.1 + random() * 0.9),
            angle: random() * Math.PI * 2,
            spin: (random() - 0.5) * 9,
            tilt: random() * Math.PI * 2,
            tiltSpeed: 5 + random() * 7,
            w: size,
            h: size * (0.45 + random() * 0.25),
            color: COLOR_WHEEL[Math.floor(random() * COLOR_WHEEL.length)] ?? 'orange',
            round: random() < 0.18,
        });
    }
    return pieces;
}

const GRAVITY = 1_400;
const DRAG = 2.6;

/** Avance un confetti de `dt` secondes (gravité, freinage de l'air qui fait « flotter » la retombée, rotation). */
export function stepJoyPiece(p: JoyPiece, dt: number): void {
    const damp = Math.exp(-DRAG * dt);
    p.vx *= damp;
    p.vy = p.vy * damp + GRAVITY * dt;
    // vitesse de chute plafonnée : la retombée reste douce
    if (p.vy > 260) p.vy = 260;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.angle += p.spin * dt;
    p.tilt += p.tiltSpeed * dt;
}

/** Opacité au temps `t` (ms) : pleine, puis effacement sur les 450 dernières ms ; 0 au-delà de la durée. */
export function joyOpacity(t: number): number {
    if (t >= JOY_DURATION_MS) return 0;
    const fadeStart = JOY_DURATION_MS - 450;
    if (t <= fadeStart) return 1;
    return Math.max(0, 1 - (t - fadeStart) / 450);
}

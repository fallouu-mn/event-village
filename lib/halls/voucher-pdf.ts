/**
 * Lot « salles/justificatif » — justificatif de réservation d'une salle de fête, en PDF.
 *
 *  - Contenu (hallVoucherContent, sans accès au serveur) : salle et adresse, date et horaire, durée, client en prénom et
 *    initiale, numéro de réservation (en-tête), montant total, déjà payé (« Acompte payé » quand seul l'acompte l'est), reste à
 *    payer et date limite, règle d'annulation en une phrase, mention « Ce document n'est pas un billet d'entrée ».
 *  - Rien plutôt que faux : une information absente n'est pas écrite (adresse, nom du client) ; le nombre de personnes
 *    n'est pas enregistré sur une réservation de salle, il n'apparaît donc jamais. Aucun montant calculé ici : tout vient
 *    de la réservation lue par le serveur (lib/halls/queries.ts).
 *  - Aucun code d'accès : ni QR, ni secret. Réservation annulée ou non payée à temps : le document le dit en tête, dans
 *    un cadre, avec les remboursements connus.
 *  - Dessin (buildHallVoucherPdf) : même style et mêmes polices que le billet (A4, carte blanche, bande corail, Helvetica),
 *    texte foncé sur fond blanc pour rester lisible imprimé en noir et blanc ; logo « Bras levés » dessiné en vecteurs.
 */
import { capitalize, unitsText } from '@/components/halls/client/format';
import { singlePagePdf, pdfTextWidth, wrapText } from '@/lib/pdf/pdf-document';
import { pdfText } from '@/lib/pdf/pdf-text';
import type { ReservationView } from './queries';
import { dakarDate, dakarTime, fcfaText, periodText, reservationRef } from './views';

export { reservationRef };

export interface HallVoucherSource {
    reservation: ReservationView;
    refunds: ReadonlyArray<{ amount: number; paid: boolean }>;
    clientFirstName: string | null;
    clientLastName: string | null;
}

export interface HallVoucherContent {
    reference: string;
    hallName: string;
    address: string | null;
    /** Cadre d'état : `void` pour une réservation qui ne tient plus la date (annulée, non payée à temps). */
    status: { kind: 'ok' | 'void'; title: string; lines: string[] };
    fields: Array<{ label: string; value: string }>;
    amounts: Array<{ label: string; value: string; strong?: boolean; note?: string }>;
    cancellation: string;
    notice: { title: string; text: string };
    footer: string[];
}

export const VOUCHER_NOT_A_TICKET = 'Ce document n’est pas un billet d’entrée.';

/** Prénom et initiale du nom (« Awa N. ») ; prénom absent : null (rien d'inventé). */
export function clientShortName(first: string | null, last: string | null): string | null {
    const f = (first ?? '').trim();
    if (!f) return null;
    const initial = Array.from((last ?? '').trim())[0];
    return initial ? `${f} ${initial.toUpperCase()}.` : f;
}

const VOID_TITLES: Readonly<Record<string, string>> = {
    EXPIREE: 'Réservation non payée à temps',
};

function editedAt(now: Date): string {
    const p = (n: number) => String(n).padStart(2, '0');
    return `${p(now.getUTCDate())}/${p(now.getUTCMonth() + 1)}/${now.getUTCFullYear()} à ${p(now.getUTCHours())} h ${p(now.getUTCMinutes())}`;
}

export function hallVoucherContent(src: HallVoucherSource, opts: { now: Date; supportEmail: string }): HallVoucherContent {
    const r = src.reservation;
    const period = capitalize(periodText({ start_date: r.startDate, end_date: r.endDate, start_time: r.startTime, end_time: r.endTime }));
    const address = [r.hallAddress, r.hallCity].filter((x): x is string => Boolean(x && x.trim())).join(', ') || null;

    let status: HallVoucherContent['status'];
    if (r.live) {
        const lines: string[] = [];
        if (r.paidAmount === 0) lines.push('Aucun paiement reçu pour l’instant : la date n’est pas encore garantie.');
        status = { kind: 'ok', title: r.stateLabel, lines };
    } else {
        const lines = [r.cancelledAt ? `${r.stateLabel}, le ${dakarDate(r.cancelledAt)}.` : `${r.stateLabel}.`];
        const paidOut = src.refunds.filter((x) => x.paid).reduce((s, x) => s + x.amount, 0);
        const pending = src.refunds.filter((x) => !x.paid).reduce((s, x) => s + x.amount, 0);
        if (paidOut > 0) lines.push(`Remboursement versé : ${fcfaText(paidOut)}, sur le compte qui a payé.`);
        if (pending > 0) lines.push(`Remboursement en cours de versement : ${fcfaText(pending)}.`);
        if (paidOut === 0 && pending === 0 && r.refundedAmount > 0) lines.push(`Montant remboursé : ${fcfaText(r.refundedAmount)}.`);
        lines.push('Cette réservation ne réserve plus la salle à cette date.');
        status = { kind: 'void', title: VOID_TITLES[r.state] ?? 'Réservation annulée', lines };
    }

    const client = clientShortName(src.clientFirstName, src.clientLastName);
    const fields: HallVoucherContent['fields'] = [
        { label: 'Date et horaire', value: period },
        { label: 'Durée', value: unitsText(r.mode, r.units) },
        ...(client ? [{ label: 'Client', value: client }] : []),
    ];

    const amounts: HallVoucherContent['amounts'] = [
        { label: 'Montant total (frais de service compris)', value: fcfaText(r.totalAmount), strong: true },
        { label: r.state === 'ACOMPTE_PAYE' ? 'Acompte payé' : 'Déjà payé', value: fcfaText(r.paidAmount) },
    ];
    if (r.live) {
        amounts.push({
            label: 'Reste à payer',
            value: fcfaText(r.remainingAmount),
            strong: true,
            ...(r.balanceDueAt && r.remainingAmount > 0
                ? { note: `À payer au plus tard le ${dakarDate(r.balanceDueAt)} à ${dakarTime(r.balanceDueAt)}, dans l’application.` }
                : {}),
        });
    }
    if (r.refundedAmount > 0) amounts.push({ label: 'Remboursé', value: fcfaText(r.refundedAmount) });

    return {
        reference: reservationRef(r.id),
        hallName: r.hallName,
        address,
        status,
        fields,
        amounts,
        cancellation: r.cancellation,
        notice: {
            title: VOUCHER_NOT_A_TICKET,
            text: 'Il ne contient aucun code d’accès : il atteste seulement votre réservation, auprès de la salle et d’Event Village.',
        },
        footer: [
            `Document édité le ${editedAt(opts.now)} (heure de Dakar), d’après la réservation enregistrée.`,
            `Event Village Sénégal -- Plateforme de réservation -- ${opts.supportEmail}`,
        ],
    };
}

/** Nom de fichier lisible et sûr : « Justificatif-salle-Salle-Teranga-2027-01-15.pdf ». */
export function hallVoucherFilename(hallName: string, startDate: string): string {
    const slug = hallName.normalize('NFD').replace(/[̀-ͯ]/g, '')
        .replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'salle';
    const date = /^\d{4}-\d{2}-\d{2}$/.test(startDate) ? `-${startDate}` : '';
    return `Justificatif-salle-${slug}${date}.pdf`;
}

// ── Dessin ─────────────────────────────────────────────────────────────────────────────────────────────

const INK = '0.06 0.09 0.16';
const LABEL = '0.30 0.34 0.40';
const BRAND = '0.941 0.353 0.102';
const LOGO = '0.92 0.35 0.05';

const n2 = (v: number) => v.toFixed(2);

/** Rectangle aux coins arrondis (coordonnées du SVG du logo), en chemin PDF fermé. */
function roundedRect(x: number, y: number, w: number, h: number, r: number): string {
    const k = r * 0.5523;
    return [
        `${n2(x + r)} ${n2(y)} m`, `${n2(x + w - r)} ${n2(y)} l`,
        `${n2(x + w - r + k)} ${n2(y)} ${n2(x + w)} ${n2(y + r - k)} ${n2(x + w)} ${n2(y + r)} c`,
        `${n2(x + w)} ${n2(y + h - r)} l`,
        `${n2(x + w)} ${n2(y + h - r + k)} ${n2(x + w - r + k)} ${n2(y + h)} ${n2(x + w - r)} ${n2(y + h)} c`,
        `${n2(x + r)} ${n2(y + h)} l`,
        `${n2(x + r - k)} ${n2(y + h)} ${n2(x)} ${n2(y + h - r + k)} ${n2(x)} ${n2(y + h - r)} c`,
        `${n2(x)} ${n2(y + r)} l`,
        `${n2(x)} ${n2(y + r - k)} ${n2(x + r - k)} ${n2(y)} ${n2(x + r)} ${n2(y)} c`, 'h',
    ].join('\n');
}

function circle(cx: number, cy: number, r: number): string {
    const k = r * 0.5523;
    return [
        `${n2(cx + r)} ${n2(cy)} m`,
        `${n2(cx + r)} ${n2(cy + k)} ${n2(cx + k)} ${n2(cy + r)} ${n2(cx)} ${n2(cy + r)} c`,
        `${n2(cx - k)} ${n2(cy + r)} ${n2(cx - r)} ${n2(cy + k)} ${n2(cx - r)} ${n2(cy)} c`,
        `${n2(cx - r)} ${n2(cy - k)} ${n2(cx - k)} ${n2(cy - r)} ${n2(cx)} ${n2(cy - r)} c`,
        `${n2(cx + k)} ${n2(cy - r)} ${n2(cx + r)} ${n2(cy - k)} ${n2(cx + r)} ${n2(cy)} c`, 'h',
    ].join('\n');
}

/** Rotation de `deg` degrés autour de (cx, cy), comme rotate(deg cx cy) en SVG. */
function rotation(deg: number, cx: number, cy: number): string {
    const a = (deg * Math.PI) / 180;
    const c = Math.cos(a);
    const s = Math.sin(a);
    return `${c.toFixed(5)} ${s.toFixed(5)} ${(-s).toFixed(5)} ${c.toFixed(5)} ${n2(cx - cx * c + cy * s)} ${n2(cy - cx * s - cy * c)} cm`;
}

/**
 * Symbole « Bras levés » (public/branding/bras-leves-symbole.svg, boîte 5.4 11.8 53.2 48.4) : deux bras arrondis
 * inclinés de ±31° autour de (32, 52), le second détouré par un trait blanc de 3,4, et la tête. Couleur pleine #EA580C
 * (début du dégradé du logo). (x, y) : coin bas gauche ; `width` : largeur en points.
 */
function logoMark(x: number, y: number, width: number): string {
    const s = width / 53.2;
    const arm = roundedRect(25, 18, 14, 37, 4.5);
    return [
        'q', `${s.toFixed(5)} 0 0 ${(-s).toFixed(5)} ${n2(x - 5.4 * s)} ${n2(y + 60.2 * s)} cm`,
        'q', rotation(-31, 32, 52), `${LOGO} rg`, arm, 'f', 'Q',
        'q', rotation(31, 32, 52), '1 1 1 rg 1 1 1 RG 3.4 w', arm, 'B', `${LOGO} rg`, arm, 'f', 'Q',
        `${LOGO} rg`, circle(32, 21.2, 6.6), 'f',
        'Q',
    ].join('\n') + '\n';
}

export function buildHallVoucherPdf(c: HallVoucherContent): Buffer {
    const W = 595.28;
    const H = 841.89;
    const cardX = 48;
    const cardW = W - 96;
    const cardTop = H - 40;
    const cardBottom = 40;
    const left = cardX + 28;
    const right = cardX + cardW - 28;
    const mid = cardX + 260;
    let s = '';
    let y = cardTop;

    const text = (x: number, yy: number, size: number, value: string, opts: { bold?: boolean; color?: string } = {}) => {
        s += `BT /${opts.bold ? 'F2' : 'F1'} ${size} Tf ${opts.color ?? INK} rg ${n2(x)} ${n2(yy)} Td (${pdfText(value)}) Tj ET\n`;
    };
    const textRight = (xr: number, yy: number, size: number, value: string, bold = false) => {
        text(xr - pdfTextWidth(pdfText(value), size, bold), yy, size, value, { bold });
    };

    // Carte blanche bordée, bande corail du billet
    s += `1 1 1 rg 0.80 0.83 0.87 RG 1.2 w ${cardX} ${cardBottom} ${n2(cardW)} ${n2(cardTop - cardBottom)} re B\n`;
    s += `${BRAND} rg ${cardX} ${n2(cardTop - 8)} ${n2(cardW)} 8 re f\n`;

    // En-tête : logo, nom, titre du document, numéro
    y = cardTop - 58;
    s += logoMark(left, y - 4, 36);
    text(left + 46, y + 14, 18, 'Event Village', { bold: true });
    text(left + 46, y, 9, 'JUSTIFICATIF DE RÉSERVATION DE SALLE', { bold: true, color: LABEL });
    text(right - 92, y + 14, 8.5, 'N° DE RÉSERVATION', { color: LABEL });
    textRight(right, y, 12, c.reference, true);

    // Perforation en pointillés (comme le billet)
    y -= 22;
    s += `q [4 4] 0 d 0.70 0.74 0.80 RG 1 w ${n2(cardX + 16)} ${n2(y)} m ${n2(cardX + cardW - 16)} ${n2(y)} l S Q\n`;

    // Cadre d'état : épais et en capitales pour une réservation qui ne tient plus la date
    y -= 18;
    const statusLines = c.status.lines.flatMap((l) => wrapText(l, 82));
    const boxH = 30 + statusLines.length * 14 + (statusLines.length > 0 ? 10 : 0);
    if (c.status.kind === 'void') {
        s += `0.95 0.95 0.95 rg ${INK} RG 2.2 w ${n2(left)} ${n2(y - boxH)} ${n2(right - left)} ${n2(boxH)} re B\n`;
        text(left + 14, y - 20, 14, c.status.title.toUpperCase(), { bold: true });
    } else {
        s += `0.99 0.96 0.94 rg ${BRAND} RG 1 w ${n2(left)} ${n2(y - boxH)} ${n2(right - left)} ${n2(boxH)} re B\n`;
        text(left + 14, y - 20, 12, `État : ${c.status.title}`, { bold: true });
    }
    statusLines.forEach((l, i) => text(left + 14, y - 38 - i * 14, 10, l));
    y -= boxH + 30;

    // Salle et adresse
    for (const l of wrapText(c.hallName, 44).slice(0, 2)) { text(left, y, 16, l, { bold: true }); y -= 20; }
    if (c.address) for (const l of wrapText(c.address, 80).slice(0, 2)) { text(left, y, 10.5, l, { color: LABEL }); y -= 14; }
    y -= 14;

    // Grille d'informations (2 colonnes)
    for (let i = 0; i < c.fields.length; i += 2) {
        const pair = c.fields.slice(i, i + 2);
        let rowH = 0;
        pair.forEach((f, j) => {
            const x = j === 0 ? left : mid;
            const lines = wrapText(f.value, j === 0 ? 38 : 30).slice(0, 2);
            text(x, y, 8.5, f.label.toUpperCase(), { color: LABEL });
            lines.forEach((l, k) => text(x, y - 16 - k * 15, 11.5, l, { bold: true }));
            rowH = Math.max(rowH, 16 + lines.length * 15);
        });
        y -= rowH + 14;
    }

    // Montants
    const amountRows = c.amounts.reduce((h, a) => h + 20 + (a.note ? 13 : 0), 0);
    const amtH = 30 + amountRows;
    s += `0.96 0.97 0.98 rg ${n2(left)} ${n2(y - amtH)} ${n2(right - left)} ${n2(amtH)} re f\n`;
    text(left + 14, y - 18, 8.5, 'MONTANTS', { color: LABEL });
    let ay = y - 38;
    for (const a of c.amounts) {
        text(left + 14, ay, a.strong ? 11 : 10.5, a.label, { bold: a.strong });
        textRight(right - 14, ay, a.strong ? 12 : 11, a.value, true);
        if (a.note) { ay -= 13; text(left + 14, ay, 9, a.note, { color: LABEL }); }
        ay -= 20;
    }
    y -= amtH + 26;

    // Règle d'annulation, en une phrase
    text(left, y, 8.5, 'CONDITIONS D’ANNULATION', { color: LABEL });
    y -= 16;
    for (const l of wrapText(c.cancellation, 88).slice(0, 3)) { text(left, y, 10, l); y -= 13.5; }
    y -= 16;

    // Mention : pas un billet d'entrée
    const noticeLines = wrapText(c.notice.text, 86);
    const noticeH = 34 + noticeLines.length * 13;
    s += `${BRAND} RG 1.2 w ${n2(left)} ${n2(y - noticeH)} ${n2(right - left)} ${n2(noticeH)} re S\n`;
    text(left + 14, y - 20, 12, c.notice.title, { bold: true });
    noticeLines.forEach((l, i) => text(left + 14, y - 36 - i * 13, 9.5, l));

    // Pied de carte
    s += `q 0.80 0.83 0.87 RG 0.75 w ${n2(left)} ${n2(cardBottom + 38)} m ${n2(right)} ${n2(cardBottom + 38)} l S Q\n`;
    c.footer.forEach((l, i) => text(left, cardBottom + 24 - i * 11, 8, l, { color: LABEL }));

    return singlePagePdf(s, W, H);
}

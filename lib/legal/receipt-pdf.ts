/**
 * Lot « Légal A » (G5) — PDF du reçu, écrit à la main comme le billet (Helvetica, WinAnsi, A4), sobre et imprimable :
 * titre, numéros, date, vendeur, détail, frais de service, total (TTC), TVA selon le réglage, moyen de paiement, identité
 * d'Event Village. Montants reçus de la base (payment_receipt) ; aucun calcul ici.
 */
import { pdfAmount, pdfText } from '@/lib/pdf/pdf-text';
import { eventVillageIdentity, operatorText, receiptSellerText, receiptStatusText, type Receipt } from '@/lib/legal/receipt';

function dakarDateTime(iso: string): string {
    const d = new Date(iso);
    const p = (n: number) => String(n).padStart(2, '0');
    return `${p(d.getUTCDate())}/${p(d.getUTCMonth() + 1)}/${d.getUTCFullYear()} à ${p(d.getUTCHours())} h ${p(d.getUTCMinutes())}`;
}

export function buildReceiptPdf(r: Receipt): Buffer {
    const W = 595.28;
    const H = 841.89;
    const left = 56;
    const right = W - 56;
    let y = H - 70;
    let s = '';
    const text = (x: number, size: number, value: string, bold = false) => {
        s += `BT /${bold ? 'F2' : 'F1'} ${size} Tf 0.1 0.1 0.1 rg ${x.toFixed(2)} ${y.toFixed(2)} Td (${value}) Tj ET\n`;
    };
    // Texte aligné à droite : largeur estimée (Helvetica ≈ 0,5 × corps par caractère), suffisante pour des montants
    const textRight = (size: number, value: string, bold = false) => {
        const width = value.replace(/\\[()\\]/g, 'x').length * size * (bold ? 0.56 : 0.52);
        text(right - width, size, value, bold);
    };
    const rule = () => { s += `0.85 0.86 0.88 RG 0.8 w ${left} ${(y + 8).toFixed(2)} m ${right} ${(y + 8).toFixed(2)} l S\n`; };
    const next = (dy: number) => { y -= dy; };

    text(left, 20, pdfText('Reçu'), true); next(26);
    text(left, 10, pdfText(`Reçu n° ${r.receipt_number} — commande n° ${r.order_number}`)); next(14);
    text(left, 10, pdfText(`Payé le ${dakarDateTime(r.paid_at)} — ${receiptStatusText(r)}`)); next(24);

    text(left, 11, pdfText('Vendu par'), true); next(14);
    text(left, 10, pdfText(receiptSellerText(r))); next(13);
    if (r.target !== 'SUBSCRIPTION' && r.target !== 'PROMOTION' && r.seller) {
        text(left, 9, pdfText('Event Village agit au nom et pour le compte du vendeur. Les frais de service sont vendus par Event Village.')); next(13);
    }
    next(10);

    text(left, 11, pdfText('Détail'), true); next(16);
    for (const line of r.lines) {
        if (y < 200) break;
        if (line.kind === 'HEADING') { text(left, 10, pdfText(line.label), true); next(14); continue; }
        if (line.kind === 'NOTE') { text(left, 9, pdfText(line.label)); next(13); continue; }
        const qty = line.quantity && line.quantity > 1 ? `${line.quantity} × ` : '';
        text(left, 10, pdfText(`${qty}${line.label}`.slice(0, 90)));
        if (typeof line.amount === 'number') textRight(10, pdfAmount(line.amount));
        next(14);
    }
    next(6); rule();
    if (r.target !== 'SUBSCRIPTION' && r.target !== 'PROMOTION') {
        text(left, 10, pdfText('Part du vendeur')); textRight(10, pdfAmount(r.amounts.seller_part)); next(14);
        const rate = r.amounts.service_fee_rate !== null ? ` (${String(r.amounts.service_fee_rate).replace('.', ',')} %)` : '';
        text(left, 10, pdfText(`Frais de service Event Village${rate}`)); textRight(10, pdfAmount(r.amounts.service_fee)); next(16);
    }
    text(left, 12, pdfText(r.vat.applicable ? 'Montant TTC' : 'Total payé'), true); textRight(12, pdfAmount(r.amounts.total), true); next(15);
    if (r.vat.applicable) {
        text(left, 9, pdfText(`dont TVA ${String(r.vat.rate).replace('.', ',')} % sur ce que vend Event Village`)); textRight(9, pdfAmount(r.vat.amount)); next(13);
    }
    if (r.amounts.refunded > 0) { text(left, 10, pdfText('Déjà remboursé')); textRight(10, pdfAmount(r.amounts.refunded)); next(14); }
    next(8);
    text(left, 10, pdfText(`Moyen de paiement : ${operatorText(r.operator, r.payer_phone_end)}`)); next(30);

    for (const l of eventVillageIdentity(r)) { text(left, 8, pdfText(l)); next(11); }

    const objects = [
        '<< /Type /Catalog /Pages 2 0 R >>',
        '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>`,
        '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
        '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
        `<< /Length ${Buffer.byteLength(s, 'latin1')} >>\nstream\n${s}endstream`,
    ];
    let body = '%PDF-1.4\n';
    const offsets: number[] = [];
    objects.forEach((o, i) => {
        offsets.push(Buffer.byteLength(body, 'latin1'));
        body += `${i + 1} 0 obj\n${o}\nendobj\n`;
    });
    const xref = Buffer.byteLength(body, 'latin1');
    body += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
    for (const off of offsets) body += `${String(off).padStart(10, '0')} 00000 n \n`;
    body += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
    return Buffer.from(body, 'latin1');
}

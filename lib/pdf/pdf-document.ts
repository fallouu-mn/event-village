/**
 * Lot « salles/justificatif » — assemblage d'un PDF d'une page (PDF-1.4, Helvetica et Helvetica-Bold en WinAnsi), le même
 * que celui du billet (lib/tickets/ticket-pdf.service.ts) et du reçu (lib/legal/receipt-pdf.ts) : F1 normal, F2 gras.
 * Le flux d'instructions est écrit en latin1 (voir lib/pdf/pdf-text.ts).
 */
export function singlePagePdf(stream: string, width: number, height: number): Buffer {
    const objects = [
        '<< /Type /Catalog /Pages 2 0 R >>',
        '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${width.toFixed(2)} ${height.toFixed(2)}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>`,
        '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
        '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
        `<< /Length ${Buffer.byteLength(stream, 'latin1')} >>\nstream\n${stream}endstream`,
    ];
    let body = '%PDF-1.4\n%\xE2\xE3\xCF\xD3\n';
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

/** Largeur estimée d'un texte Helvetica (≈ 0,52 × corps par caractère, 0,56 en gras), comme le reçu. */
export function pdfTextWidth(value: string, size: number, bold = false): number {
    return value.replace(/\\[()\\]/g, 'x').length * size * (bold ? 0.56 : 0.52);
}

/**
 * Coupe un texte en lignes d'au plus `max` caractères, aux espaces ; un mot trop long est coupé net. Jamais de coupure
 * devant « % : ; ! ? » » ni après « « » (espace insécable, rendue en espace simple par pdfText).
 */
export function wrapText(value: string, max: number): string[] {
    const lines: string[] = [];
    let current = '';
    const glued = value.replace(/ +([%:;!?»])/g, '\u00a0$1').replace(/« +/g, '«\u00a0');
    for (const word of glued.split(/[ \t\r\n]+/).filter(Boolean)) {
        let w = word;
        while (w.length > max) {
            if (current) { lines.push(current); current = ''; }
            lines.push(w.slice(0, max));
            w = w.slice(max);
        }
        if (!current) current = w;
        else if (current.length + 1 + w.length <= max) current += ` ${w}`;
        else { lines.push(current); current = w; }
    }
    if (current) lines.push(current);
    return lines;
}

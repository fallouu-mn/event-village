/**
 * Gabarit des emails de notification, avec sa version texte.
 * Lot design 2a (décision de Fallou) : le gabarit porte l'identité actuelle de la marque —
 * logo PNG hébergé sur le domaine (jamais de SVG : Gmail et Outlook ne l'affichent pas, et jamais
 * de dégradé en fond, ignoré par Outlook), orange de la marque avec texte sombre (5,12:1, le même
 * couple que le bouton primaire de l'application ; le blanc sur #F05A1A ne donne que 3,40:1),
 * neutres chauds de la charte, ligne d'aperçu (preheader), largeur 600 px au plus.
 *
 * Toute valeur variable passe par escapeHtml (& < > " ') avant d'entrer dans le HTML ; la version texte
 * garde les valeurs telles quelles. Styles en ligne (thème clair) + un seul bloc `@media (prefers-color-scheme:
 * dark)` qui surcharge par classes (`ev-bg`, `ev-card`, `ev-text`, `ev-strong`, `ev-muted`, `ev-link`,
 * `ev-notice`, `ev-rule`, `ev-fact`) ; un client qui l'ignore garde le thème clair proprement.
 * Contrastes (WCAG, texte sur son fond) : clair — texte #44403C et secondaire #6F675F ≥ 4,5:1 sur les
 * fonds clairs, lien #C2410C 5,18:1, bouton #1A1A1A sur #F05A1A 5,12:1 ; sombre — texte #EDE6DD,
 * secondaire #B8AEA4, liens #FA7036, tous ≥ 4,5:1 sur fond #171412 / carte #221E1A.
 *
 * Désabonnement (familles OPTIONAL seulement) : pied « Ne plus recevoir ces emails : <APP_URL>/profile/
 * notifications?topic=<TOPIC> » (texte et HTML) et en-tête List-Unsubscribe vers la même page ; la page
 * demande la connexion, aucun jeton n'est mis dans le lien. Les campagnes utilisent le lien en un clic
 * (`unsubscribeLink`, <APP_URL>/d/<code>) à la place.
 *
 * Lot 9 bis (R70, B88) : l'adresse du support du pied vient de lib/support.ts (SUPPORT_EMAIL, côté serveur), lue au
 * rendu ; plus aucune adresse écrite ici.
 */
import { supportEmail } from '@/lib/support';

export type EmailTopic = 'REMINDERS' | 'EVENT_UPDATES' | 'PRO_ACTIVITY' | 'SALES_SUMMARY' | 'AFTER_EVENT' | 'FAVORITES' | 'EV_NEWS' | 'PARTNER_NEWS';

const ESCAPES: Readonly<Record<string, string>> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', '\'': '&#39;' };

/** Échappe une valeur pour le HTML (texte ou valeur d'attribut entre guillemets doubles). */
export function escapeHtml(value: string): string {
    return String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);
}

/** Lien de désabonnement d'un sujet optionnel (page des préférences, connexion demandée). */
export function unsubscribeUrl(appUrl: string, topic: EmailTopic): string {
    return `${appUrl.replace(/\/+$/, '')}/profile/notifications?topic=${topic}`;
}

/** En-têtes d'un email : List-Unsubscribe pour une famille optionnelle, aucun sinon. */
export function emailHeaders(appUrl: string, topic: EmailTopic | null): Record<string, string> {
    return topic ? { 'List-Unsubscribe': `<${unsubscribeUrl(appUrl, topic)}>` } : {};
}

/** Une ligne du tableau des faits ; une valeur en plusieurs lignes est une liste. */
export interface EmailFact { label: string; value: string | readonly string[] }

/** Liste nommée (numéros de billets), avec une mention finale facultative (« et 2 autres »). */
export interface EmailList { title: string; items: readonly string[]; more?: string }

export interface EmailLayoutInput {
    /** NEXT_PUBLIC_APP_URL, sans « / » final. */
    appUrl: string;
    /** Titre affiché en tête du message (texte brut, échappé ici). */
    heading: string;
    /** Paragraphes du corps (texte brut, échappés ici). */
    paragraphs: readonly string[];
    /**
     * Ligne d'aperçu dans la liste des messages (preheader masqué). À défaut, les 110 premiers
     * caractères du premier paragraphe, coupés au mot.
     */
    preheader?: string;
    /** Tableau de deux colonnes (libellé, valeur), après les paragraphes. */
    facts?: readonly EmailFact[];
    /** Liste après les faits (numéros en chasse normale, coupés au besoin). */
    list?: EmailList;
    /** Encadré de paragraphes à ne pas manquer, avant le bouton. */
    notice?: readonly string[];
    /** Bouton vers l'application : `path` est un chemin interne (« /tickets »). */
    cta?: { label: string; path: string };
    /** Note sous le bouton. */
    footnote?: string;
    /** Sujet optionnel : ajoute le pied de désabonnement. */
    unsubscribeTopic?: EmailTopic | null;
    /**
     * Lien de désabonnement en un clic, sans connexion (campagnes : <APP_URL>/d/<code>), à la place du lien
     * vers la page des préférences.
     */
    unsubscribeLink?: string | null;
}

export interface EmailLayoutOutput { html: string; text: string }

/** Seule feuille de style : surcharges du thème sombre (les styles en ligne restent ceux du thème clair). */
const DARK_STYLE = `<style>
    @media (prefers-color-scheme: dark) {
      .ev-bg { background: #171412 !important; }
      .ev-card { background: #221E1A !important; border-color: #3B342C !important; }
      .ev-rule { border-top-color: #3B342C !important; }
      .ev-fact { border-bottom-color: #3B342C !important; }
      .ev-text { color: #EDE6DD !important; }
      .ev-strong { color: #FAF6F0 !important; }
      .ev-muted { color: #B8AEA4 !important; }
      .ev-link { color: #FA7036 !important; }
      .ev-notice { background: #2E1D11 !important; }
    }
  </style>`;

function factValueLines(value: EmailFact['value']): string[] {
    return (typeof value === 'string' ? [value] : [...value]).map((v) => String(v));
}

function factsHtml(facts: readonly EmailFact[]): string {
    if (facts.length === 0) return '';
    const rows = facts.map((f) => `<tr>
              <td class="ev-muted ev-fact" style="padding:9px 16px 9px 0;font-size:14px;line-height:1.5;color:#6F675F;vertical-align:top;border-bottom:1px solid #EFE9E0;white-space:nowrap;">${escapeHtml(f.label)}</td>
              <td class="ev-strong ev-fact" style="padding:9px 0;font-size:15px;line-height:1.5;font-weight:600;color:#1C1917;vertical-align:top;border-bottom:1px solid #EFE9E0;word-break:break-word;">${factValueLines(f.value).map(escapeHtml).join('<br />')}</td>
            </tr>`).join('\n            ');
    return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 22px;border-collapse:collapse;">
            ${rows}
          </table>`;
}

function listHtml(list: EmailList): string {
    const items = list.items
        .map((item) => `<li class="ev-text" style="margin:0 0 4px;font-size:15px;line-height:1.5;color:#44403C;word-break:break-all;">${escapeHtml(item)}</li>`)
        .join('\n            ');
    const more = list.more
        ? `\n          <p class="ev-muted" style="margin:0 0 22px;font-size:14px;line-height:1.5;color:#6F675F;">${escapeHtml(list.more)}</p>`
        : '';
    return `<p class="ev-strong" style="margin:0 0 8px;font-size:14px;line-height:1.5;font-weight:700;color:#1C1917;">${escapeHtml(list.title)}</p>
          <ul style="margin:0 0 ${list.more ? '8' : '22'}px;padding:0 0 0 20px;">
            ${items}
          </ul>${more}`;
}

function noticeHtml(notice: readonly string[]): string {
    if (notice.length === 0) return '';
    const paragraphs = notice
        .map((p, i) => `<p class="ev-text" style="margin:0 0 ${i === notice.length - 1 ? '0' : '10px'};font-size:15px;line-height:1.6;color:#44403C;">${escapeHtml(p)}</p>`)
        .join('\n              ');
    return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 24px;"><tr>
            <td class="ev-notice" style="padding:16px 18px;background:#FFF7ED;border-left:3px solid #F05A1A;border-radius:12px;">
              ${paragraphs}
            </td>
          </tr></table>`;
}

function factsText(facts: readonly EmailFact[]): string[] {
    return facts.map((f) => `${f.label} : ${factValueLines(f.value).join(', ')}`);
}

function defaultPreheader(paragraphs: readonly string[]): string {
    const first = (paragraphs[0] ?? '').trim();
    if (first.length <= 110) return first;
    const cut = first.slice(0, 110);
    const lastSpace = cut.lastIndexOf(' ');
    return (lastSpace > 60 ? cut.slice(0, lastSpace) : cut).trimEnd();
}

export function emailLayout(input: EmailLayoutInput): EmailLayoutOutput {
    const appUrl = input.appUrl.replace(/\/+$/, '');
    const ctaUrl = input.cta ? `${appUrl}${input.cta.path}` : null;
    const unsubscribe = input.unsubscribeLink ? input.unsubscribeLink : input.unsubscribeTopic ? unsubscribeUrl(appUrl, input.unsubscribeTopic) : null;
    const unsubscribeLabel = input.unsubscribeLink ? 'Ne plus recevoir ces messages, en un clic' : 'Ne plus recevoir ces emails';
    const facts = input.facts ?? [];
    const list = input.list && input.list.items.length > 0 ? input.list : null;
    const notice = input.notice ?? [];
    const footnote = input.footnote?.trim() ? input.footnote.trim() : null;
    const support = supportEmail();
    const preheader = (input.preheader?.trim() ? input.preheader.trim() : defaultPreheader(input.paragraphs));
    // Logo PNG hébergé sur le domaine (public/icon-192x192.png : le symbole « Bras levés » sur son fond
    // dégradé, déjà servi pour l'application installée) — jamais de SVG dans un email.
    const logoUrl = `${appUrl}/icon-192x192.png`;

    const blocks: string[] = [];
    for (const p of input.paragraphs) {
        blocks.push(`<p class="ev-text" style="margin:0 0 16px;font-size:16px;line-height:1.6;color:#44403C;">${escapeHtml(p)}</p>`);
    }
    if (facts.length > 0) blocks.push(factsHtml(facts));
    if (list) blocks.push(listHtml(list));
    if (notice.length > 0) blocks.push(noticeHtml(notice));
    if (ctaUrl && input.cta) {
        blocks.push(`<table role="presentation" cellpadding="0" cellspacing="0" style="margin:4px 0 22px;"><tr><td style="background:#F05A1A;border-radius:999px;">
            <a href="${escapeHtml(ctaUrl)}" style="display:inline-block;padding:14px 30px;font-size:16px;line-height:1.3;font-weight:800;color:#1A1A1A;text-decoration:none;">${escapeHtml(input.cta.label)}</a>
          </td></tr></table>`);
    }
    if (footnote) {
        blocks.push(`<p class="ev-muted" style="margin:0 0 22px;font-size:14px;line-height:1.6;color:#6F675F;">${escapeHtml(footnote)}</p>`);
    }
    const unsubscribeHtml = unsubscribe
        ? `<p class="ev-muted" style="margin:10px 0 0;font-size:14px;line-height:1.6;color:#6F675F;">${unsubscribeLabel} : <a class="ev-link" href="${escapeHtml(unsubscribe)}" style="color:#C2410C;text-decoration:underline;">${escapeHtml(unsubscribe)}</a></p>`
        : '';

    const html = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1.0" />
  <meta name="color-scheme" content="light dark" />
  <meta name="supported-color-schemes" content="light dark" />
  <title>${escapeHtml(input.heading)}</title>
  ${DARK_STYLE}
</head>
<body class="ev-bg" style="margin:0;padding:0;background:#FAF8F5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;font-size:1px;line-height:1px;color:#FAF8F5;mso-hide:all;">${escapeHtml(preheader)}&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;</div>
  <table class="ev-bg" role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FAF8F5;padding:24px 12px;">
    <tr><td align="center">
      <table class="ev-card" role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#FFFFFF;border:1px solid #E6DED2;border-radius:16px;">
        <tr><td style="padding:22px 28px 0;">
          <table role="presentation" cellpadding="0" cellspacing="0"><tr>
            <td style="width:40px;height:40px;font-size:0;line-height:0;"><img src="${escapeHtml(logoUrl)}" width="40" height="40" alt="Event Village" style="display:block;border:0;border-radius:10px;" /></td>
            <td class="ev-strong" style="padding-left:10px;font-size:19px;line-height:24px;font-weight:800;letter-spacing:-0.2px;color:#1C1917;">Event Village</td>
          </tr></table>
        </td></tr>
        <tr><td style="padding:0 28px;"><div class="ev-rule" style="border-top:1px solid #EFE9E0;margin-top:18px;"></div></td></tr>
        <tr><td style="padding:22px 28px 0;">
          <h1 class="ev-strong" style="margin:0 0 14px;font-size:24px;line-height:1.3;font-weight:800;color:#1C1917;">${escapeHtml(input.heading)}</h1>
          ${blocks.join('\n          ')}
        </td></tr>
        <tr><td class="ev-rule" style="padding:16px 28px 24px;border-top:1px solid #EFE9E0;">
          <p class="ev-muted" style="margin:0;font-size:14px;line-height:1.6;color:#6F675F;">Message automatique d'Event Village, merci de ne pas y répondre. Support : <a class="ev-link" href="mailto:${escapeHtml(support)}" style="color:#C2410C;text-decoration:underline;">${escapeHtml(support)}</a></p>
          ${unsubscribeHtml}
        </td></tr>
      </table>
      <p class="ev-muted" style="margin:14px 0 0;font-size:14px;line-height:1.6;color:#6F675F;text-align:center;">Event Village — billets, salles et tables au Sénégal</p>
    </td></tr>
  </table>
</body>
</html>`;

    const textLines = [input.heading, '', ...input.paragraphs.flatMap((p) => [p, ''])];
    if (facts.length > 0) textLines.push(...factsText(facts), '');
    if (list) {
        textLines.push(`${list.title} :`, ...list.items.map((item) => `- ${item}`));
        if (list.more) textLines.push(list.more);
        textLines.push('');
    }
    if (notice.length > 0) textLines.push(...notice.flatMap((p) => [p, '']));
    if (ctaUrl && input.cta) textLines.push(`${input.cta.label} : ${ctaUrl}`, '');
    if (footnote) textLines.push(footnote, '');
    textLines.push('—', `Message automatique d'Event Village, merci de ne pas y répondre. Support : ${support}`);
    if (unsubscribe) textLines.push(`${unsubscribeLabel} : ${unsubscribe}`);
    textLines.push('', 'Event Village — billets, salles et tables au Sénégal');
    return { html, text: textLines.join('\n') };
}

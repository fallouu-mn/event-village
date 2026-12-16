/**
 * Lot « Légal A » — contrôles sans base (pages légales, textes, encadrés, reçu, garde de mise en ligne, avis).
 *
 *  T1  version 1.0 en base = docs/legal/*.md à l'identique (migration 20270115000002 générée depuis ces fichiers) ;
 *  T2  texte public : aucun repère juridique ([JURISTE …], [ÉCART …], [À COMPLÉTER], « à confirmer ») ;
 *  T3  champs {{…}} des textes = clés « Informations légales » (lib/legal/settings.ts = table legal_settings) ; blocs
 *      conditionnels connus ; champ vide → « [à compléter] » ;
 *  T4  Markdown : titre, « L'essentiel en 6 points » en tête, sommaire calculé (section « Sommaire » retirée), ancres ;
 *  T5  encadrés avant paiement : phrases exactes par service (consigne, point 5), case d'accord exprès ;
 *  T6  avis : SMS du changement de ville d'un segment GSM-7 au pire cas ; doublon annoncé dès le premier ;
 *  T7  pied de page commun et pages légales publiques (middleware) ; footer absent des espaces professionnels ;
 *  T8  jamais de paiement avec un solde (Q4) : opérateurs Wave et Orange Money seulement ;
 *  T9  garde de mise en ligne (cœur du script) ; reçu PDF lisible ; motifs de signalement = base.
 */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { renderLegalTemplate, templateFields, MISSING_FIELD, UnknownConditionError } from '../../lib/legal/template';
import { LEGAL_KEYS, stripLegalPrefix } from '../../lib/legal/settings';
import { parseLegalMarkdown, slugify } from '../../lib/legal/markdown';
import { NO_WITHDRAWAL_LABEL, REFUND_DELAY_TEXT, needsNoWithdrawal, paymentTermsLines, sellerLine } from '../../lib/legal/payment-terms';
import { buildReceiptPdf } from '../../lib/legal/receipt-pdf';
import type { Receipt } from '../../lib/legal/receipt';
import { REPORT_REASONS, REPORT_TARGETS } from '../../lib/legal/reports';
import { NOTIFICATION_CATALOG } from '../../lib/notifications/catalog';
import { CreatePaymentSchema } from '../../lib/validations/payment';
import { SAMIRPAY_OPERATORS } from '../../lib/samirpay/types';

const ROOT = process.cwd();
const read = (rel: string) => readFileSync(join(ROOT, rel), 'utf8').replace(/\r\n/g, '\n');
const DOCS = ['conditions-generales', 'confidentialite', 'mentions-legales'] as const;
const MIG_TEXTS = read('supabase/migrations/20270115000002_llegala_textes.sql');
const MIG_INFOS = read('supabase/migrations/20270115000001_llegala_informations.sql');

describe('T1-T3 — textes légaux', () => {
    test('T1 : la version 1.0 en base est le fichier de docs/legal, à l’identique', () => {
        const tags: Record<string, string> = { 'conditions-generales': 'cgu', confidentialite: 'conf', 'mentions-legales': 'ment' };
        for (const d of DOCS) {
            const q = `$ev_legal_${tags[d]}$`;
            const start = MIG_TEXTS.indexOf(q);
            const end = MIG_TEXTS.indexOf(q, start + q.length);
            assert.ok(start > 0 && end > start, `${d} : texte absent de la migration`);
            assert.equal(MIG_TEXTS.slice(start + q.length, end), read(`docs/legal/${d}.md`), `${d} : la migration diffère du fichier (régénérer la migration)`);
        }
    });

    test('T2 : aucun repère juridique ni mention « à compléter » écrite en dur dans le texte public', () => {
        for (const d of DOCS) {
            const t = read(`docs/legal/${d}.md`);
            for (const bad of [/\[JURISTE/, /\[ÉCART/, /\[À COMPLÉTER/i, /À CONFIRMER/i, /\[NOM EXACT/, /Brouillon du/]) {
                assert.doesNotMatch(t, bad, `${d} : ${bad}`);
            }
        }
    });

    test('T3 : champs {{…}} connus, blocs conditionnels connus, champ vide affiché « [à compléter] »', () => {
        const keys = new Set(LEGAL_KEYS.map((k) => k.replace(/^legal\./, '')));
        for (const d of DOCS) {
            const t = read(`docs/legal/${d}.md`);
            for (const f of templateFields(t)) assert.ok(keys.has(f), `${d} : champ inconnu {{${f}}}`);
            // Tous les blocs se rendent sans erreur, réglages à oui puis à non
            const on = renderLegalTemplate(t, { afficher_abonnements: 'true', afficher_mise_en_avant: 'true', cdp_recepisse: 'R-1' });
            const off = renderLegalTemplate(t, {});
            for (const r of [on, off]) assert.doesNotMatch(r, /<!-- (si|sinon|fin):/, `${d} : bloc non appliqué`);
            assert.doesNotMatch(off, /\{\{/, `${d} : champ laissé brut`);
        }
        assert.equal(renderLegalTemplate('A {{raison_sociale}} B', {}), `A ${MISSING_FIELD} B`);
        assert.equal(renderLegalTemplate('A {{raison_sociale}} B', { raison_sociale: '  EV SARL ' }), 'A EV SARL B');
        assert.equal(renderLegalTemplate('<!-- si:abonnements -->\nOUI\n<!-- sinon:abonnements -->\nNON\n<!-- fin:abonnements -->\n', { afficher_abonnements: 'false' }), 'NON\n');
        assert.equal(renderLegalTemplate('<!-- si:abonnements -->\nOUI\n<!-- sinon:abonnements -->\nNON\n<!-- fin:abonnements -->\n', { afficher_abonnements: 'true' }), 'OUI\n');
        assert.throws(() => renderLegalTemplate('<!-- si:inconnu -->x<!-- fin:inconnu -->', {}), UnknownConditionError);
        // Les offres et la mise en avant ne sont jamais promises tant qu'elles ne sont pas ouvertes (Q13, Q14)
        const cgu = renderLegalTemplate(read('docs/legal/conditions-generales.md'), {});
        assert.match(cgu, /Aucune offre payante ne se souscrit aujourd['’]hui/);
        assert.doesNotMatch(cgu, /Starter \| 2 500 F CFA/);
        assert.match(cgu, /La mise en avant payante n'est pas proposée/);
    });

    test('T3 bis : clés des « Informations légales » = valeurs posées par la migration ; adresse « données » par défaut', () => {
        const seeded = [...MIG_INFOS.matchAll(/^    \('(legal\.[a-z_]+)', '[^']*'\)[,;]?$/gm)].map((m) => m[1]).sort();
        assert.deepEqual(seeded, [...LEGAL_KEYS].sort());
        assert.match(MIG_INFOS, /\('legal\.email_donnees', 'donnees@eventvillage\.sn'\)/);
        assert.match(MIG_INFOS, /\('legal\.tva_assujettie', 'false'\)/);
        assert.match(MIG_INFOS, /\('legal\.tva_taux', '18'\)/);
        assert.deepEqual(stripLegalPrefix([{ key: 'legal.email', value: 'a@b.sn' }]), { email: 'a@b.sn' });
        // Récépissé CDP facultatif : jamais dans le contrôle de mise en ligne
        const check = MIG_INFOS.slice(MIG_INFOS.indexOf('FUNCTION public.legal_launch_check'));
        assert.doesNotMatch(check, /cdp_recepisse/);
        for (const k of ['raison_sociale', 'siege', 'email', 'telephone', 'rccm', 'ninea', 'textes_valides']) assert.match(check, new RegExp(`legal\\.${k}`));
    });
});

describe('T4 — rendu des textes', () => {
    test('titre, « L’essentiel en 6 points » en tête, sommaire calculé, ancres uniques', () => {
        for (const d of DOCS) {
            const p = parseLegalMarkdown(renderLegalTemplate(read(`docs/legal/${d}.md`), {}));
            assert.ok(p.title.length > 5, `${d} : titre`);
            const first = p.blocks.find((b) => b.kind === 'heading');
            assert.ok(first && first.kind === 'heading' && first.plain.replace(/'/g, '’') === 'L’essentiel en 6 points', `${d} : l'essentiel en tête`);
            const list = p.blocks.find((b) => b.kind === 'list');
            assert.ok(list && list.kind === 'list' && list.ordered && list.items.length === 6, `${d} : six points`);
            assert.ok(!p.toc.some((t) => t.label === 'Sommaire'), `${d} : section « Sommaire » retirée`);
            const ids = p.blocks.filter((b) => b.kind === 'heading').map((b) => (b as { id: string }).id);
            assert.equal(new Set(ids).size, ids.length, `${d} : ancres en double`);
        }
        assert.equal(slugify('1.6 Payer'), '1-6-payer');
        assert.equal(slugify('L’essentiel en 6 points'), 'lessentiel-en-6-points');
    });
});

describe('T5 — encadrés avant paiement', () => {
    const rules = { hallCancellation: 'Règle modérée : …', hallRetractUntil: '2027-01-12T10:00:00', tableCancelFreeHours: 2, tableNoShowMinutes: 30, orderPickupGraceHours: 24, orderServiceFeeRate: 5, orderPaysLater: true };
    test('billets : phrase exacte de la consigne, délai de 15 jours, case d’accord exprès', () => {
        const t = paymentTermsLines('TICKET', { rules });
        assert.equal(t.title, 'Pas de rétractation');
        assert.equal(t.lines[0], 'Remboursé si l’événement est annulé, reporté de plus de 24 h ou déplacé dans une autre ville.');
        assert.equal(t.lines[1], REFUND_DELAY_TEXT);
        assert.match(REFUND_DELAY_TEXT, /15 jours/);
        assert.equal(NO_WITHDRAWAL_LABEL, 'Je comprends qu’il n’y a pas de droit de rétractation');
        assert.ok(needsNoWithdrawal('TICKET') && needsNoWithdrawal('EVENT_TABLE'));
        assert.ok(!needsNoWithdrawal('HALL_RESERVATION') && !needsNoWithdrawal('ORDER') && !needsNoWithdrawal('TABLE_RESERVATION'));
    });
    test('tables d’un événement, salles (règle et rétractation), tables de restaurant (acompte perdu), repas (G21)', () => {
        assert.match(paymentTermsLines('EVENT_TABLE', { rules }).lines[0], /annulée, reportée de plus de 24 h ou déplacée dans une autre ville/);
        const hall = paymentTermsLines('HALL_RESERVATION', { rules });
        assert.match(hall.lines[0], /^Jusqu’au 12\/01\/2027 à 10 h 00, vous pouvez annuler et être remboursé en entier\. Ensuite : Règle modérée/);
        assert.match(paymentTermsLines('HALL_RESERVATION', { rules: { ...rules, hallRetractUntil: null } }).lines[0], /Pas de rétractation : la date est trop proche/);
        assert.equal(paymentTermsLines('TABLE_RESERVATION', { rules }).lines[0],
            'Annulation gratuite jusqu’à 2 h avant l’heure, rien ensuite. Absent 30 minutes après l’heure : l’acompte n’est pas rendu.');
        const order = paymentTermsLines('ORDER', { rules });
        assert.equal(order.title, 'Pas de rétractation : c’est un repas');
        assert.match(order.lines[0], /Annulation gratuite avant le début de la préparation\. Une commande à retirer non récupérée 24 h après l’heure prévue est perdue\. Le reste payé en ligne plus tard porte 5 % de frais de service\./);
        assert.doesNotMatch(paymentTermsLines('ORDER', { rules: { ...rules, orderPaysLater: false } }).lines[0], /frais de service/);
    });
    test('vendeur (Q6) : nom commercial, raison sociale et NINEA s’ils sont renseignés ; abonnement vendu par Event Village', () => {
        assert.equal(sellerLine('TICKET', { name: 'Sabar Events', legalName: 'SABAR EVENTS SARL', ninea: '0123456' }),
            'Vendu par Sabar Events (SABAR EVENTS SARL, NINEA 0123456), Event Village agissant en son nom et pour son compte. Frais de service : Event Village.');
        assert.equal(sellerLine('TICKET', { name: 'Sabar', legalName: null, ninea: null }), 'Vendu par Sabar, Event Village agissant en son nom et pour son compte. Frais de service : Event Village.');
        assert.equal(sellerLine('SUBSCRIPTION', null), 'Vendu par Event Village.');
    });
    test('chaque écran de paiement affiche l’encadré et envoie le champ legal', () => {
        for (const f of ['components/payment/PaymentModal.tsx', 'components/event-tables/client/PayStep.tsx', 'components/orders/client/menu/CartPanel.tsx', 'components/orders/client/tracking/OrderPayPanel.tsx']) {
            assert.match(read(f), /<PaymentTerms /, `${f} : encadré absent`);
        }
        for (const f of ['components/payment/PaymentModal.tsx', 'components/event-tables/client/PayStep.tsx', 'components/orders/client/menu/MenuView.tsx', 'components/orders/client/tracking/OrderPayPanel.tsx']) {
            assert.match(read(f), /legal: (legalState|legal)\.legal/, `${f} : champ legal absent du corps`);
        }
        // Jamais cochée d'avance
        assert.doesNotMatch(read('components/legal/PaymentTerms.tsx'), /useState\(true\)|defaultChecked/);
        for (const f of ['app/register/page.tsx', 'app/partner/register/page.tsx']) assert.doesNotMatch(read(f), /useState\(true\)[^\n]*(accept|adult)|defaultChecked/i, f);
    });
});

describe('T6 — avis', () => {
    const CTX = { appUrl: 'https://app.eventvillage.sn' };
    const BASIC = '@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !"#¤%&\'()*+,-./0123456789:;<=>?¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà';
    const septets = (t: string) => { let n = 0; for (const ch of t) { if (BASIC.includes(ch)) n += 1; else if ('^{}\\[~]|€'.includes(ch)) n += 2; else return -1; } return n; };
    type Tpl = { sms?: (d: Record<string, unknown>, ctx: typeof CTX) => string; inApp: (d: Record<string, unknown>) => { title: string; content: string } };
    const tpl = (t: string) => (NOTIFICATION_CATALOG as unknown as Record<string, Tpl>)[t];
    const LONG = 'Grande soirée " Ndekk " - la nuit des étoiles du Sénégal et de la Teranga, avec Wally Seck et ses amis';
    test('changement de ville qui ouvre le remboursement : SMS d’un segment au pire cas, texte de la cloche', () => {
        const d = { event_id: 'e', title: LONG, start_at: '2027-01-20T20:00:00.000Z', location: LONG, city: LONG, changed_fields: ['city', 'location'], new_city: LONG, new_location: LONG, refund_open: true };
        const sms = tpl('EVENT_CHANGED').sms!(d, CTX);
        assert.match(sms, /^Event Village : .+ déplacé à .+ Remboursement total possible avant le début : https:\/\/app\.eventvillage\.sn\/tickets$/);
        const n = septets(sms);
        assert.ok(n > 0 && n <= 160, `SMS de ${n} septets : ${sms}`);
        assert.match(tpl('EVENT_CHANGED').inApp(d).content, /est déplacé à .+ vous pouvez aussi demander leur remboursement total, frais compris, dans Mes billets/);
        // Même ville (sans droit ouvert) : variante « change de lieu » inchangée
        assert.match(tpl('EVENT_CHANGED').sms!({ ...d, refund_open: false }, CTX), /change de lieu/);
    });
    test('doublon : retenue au 3e annoncée dès le premier ; nouveaux avis au catalogue', () => {
        const c = tpl('PAYMENT_REFUND_STARTED').inApp({ amount: 10_200, title: 'Gala', operator: 'WAVE', duplicate_of: 'x' }).content;
        assert.match(c, /À partir du troisième paiement en double en 30 jours, les frais de l'opérateur de paiement sont retenus\.$/);
        for (const t of ['ADMIN_REFUND_OVERDUE', 'ADMIN_CONTENT_REPORTED', 'CONTENT_REPORT_RECEIVED']) assert.ok(tpl(t), `${t} absent du catalogue`);
        assert.match(tpl('ADMIN_REFUND_OVERDUE').inApp({ amount: 10_200, decided_at: '2026-11-19T10:00:00.000Z' }).content, /15 jours/);
    });
});

describe('T7 — pied de page et pages publiques', () => {
    test('pied de page : colonnes de la maquette (accueil v3), liens légaux ; affiché hors des espaces professionnels ; ancien pied de page retiré', () => {
        const f = read('components/layout/SiteFooter.tsx');
        for (const t of ['Sortir', 'Réserver', 'Professionnels', 'Aide', 'Explorer', 'Ce week-end', 'Gratuits', 'Salles de fête', 'Restaurants et tables', 'Proposer ma salle', 'Aide et contact', 'Conditions', 'Confidentialité', 'Mentions légales', 'Vendre mes billets']) assert.ok(f.includes(`'${t}'`), t);
        assert.match(f, />Event Village<\/p>/);
        // Au téléphone, la colonne légale reste seule affichée : aucun lien légal ne disparaît
        assert.match(f, /title: 'Aide',\n\s*legal: true,/);
        assert.match(f, /className=\{col\.legal \? 'min-w-0' : 'hidden min-w-0 md:block'\}/);
        for (const h of ['/aide', '/conditions', '/confidentialite', '/mentions-legales', '/partner/register']) assert.ok(f.includes(`'${h}'`), h);
        assert.doesNotMatch(f, /'use client'/, 'composant serveur');
        // Rendu dans <body> par app/layout.tsx, HORS de tout composant client (passé à AppLayout, il rendait fréquente l'erreur
        // d'hydratation n° 418 : runs 937 et 945, 50 erreurs ; 1 au run d'essai 954) ; masqué par CSS dans les espaces pros
        const root = read('app/layout.tsx');
        assert.match(root, /<div data-site-footer [^>]*>\s*<SiteFooter \/>\s*<\/div>/);
        assert.ok(root.indexOf('<SiteFooter />') > root.indexOf('</AuthProvider>'), 'pied de page après les fournisseurs (hors composant client)');
        assert.doesNotMatch(read('components/layout/AppLayout.tsx'), /siteFooter/);
        assert.match(read('components/layout/AppLayout.tsx'), /data-ev-shell=\{isProShell \? 'pro' : 'public'\}/);
        assert.match(read('app/globals.css'), /body:not\(:has\(\[data-ev-shell='public'\]\)\) \[data-site-footer\]/);
        assert.doesNotMatch(read('app/page.tsx'), /Liens du pied de page/);
    });
    test('pages légales servies sans session ; signalement réservé aux comptes', () => {
        const m = read('middleware.ts');
        for (const p of ["'/conditions'", "'/confidentialite'", "'/mentions-legales'", "'/api/legal/'"]) assert.ok(m.includes(p), p);
        assert.ok(!m.includes("'/signaler'"), '/signaler ne doit pas être public');
        for (const p of ['app/conditions/page.tsx', 'app/confidentialite/page.tsx', 'app/mentions-legales/page.tsx']) assert.match(read(p), /force-dynamic/);
    });
});

describe('T8 — jamais de paiement avec un solde (Q4)', () => {
    test('opérateurs Wave et Orange Money seulement ; tout autre moyen refusé par le schéma', () => {
        assert.deepEqual([...SAMIRPAY_OPERATORS].sort(), ['ORANGE_MONEY', 'WAVE']);
        for (const operator of ['SOLDE', 'WALLET', 'BALANCE', 'PARRAINAGE', 'CARTE']) {
            const r = CreatePaymentSchema.safeParse({ targetType: 'ORDER', targetId: '00000000-0000-4000-8000-000000000000', operator, payerPhone: '771234567' });
            assert.equal(r.success, false, `${operator} accepté`);
        }
        // Aucune route ne débite un solde : aucun appel de retrait ou de grand livre dans les routes de paiement
        for (const f of ['app/api/checkout/route.ts', 'app/api/payments/create/route.ts', 'app/api/events/[id]/tables/checkout/route.ts']) {
            assert.doesNotMatch(read(f), /\bwithdrawals?\b|withdrawal_|finance_ledger|fin_ledger|\bbalance/i, f);
        }
    });
});

describe('T9 — garde de mise en ligne, reçu PDF, signalements', () => {
    test('cœur du script : refus avec la liste, permis sans manque, réponse illisible = contrôle impossible', async () => {
        const core = await import('../../scripts/dev/verif-mise-en-ligne.core.mjs') as {
            readLaunchReply: (s: number, t: string) => { ok: boolean; missing: string[] }; launchReport: (r: { ok: boolean; missing: string[] }) => { lines: string[]; exitCode: number };
        };
        const refused = core.launchReport(core.readLaunchReply(200, JSON.stringify({ ok: false, missing: ['Nom ou raison sociale', 'Textes validés par le juriste'] })));
        assert.equal(refused.exitCode, 1);
        assert.match(refused.lines.join('\n'), /MISE EN LIGNE REFUSÉE[\s\S]*Nom ou raison sociale[\s\S]*Textes validés par le juriste/);
        assert.equal(core.launchReport(core.readLaunchReply(200, '{"ok":true,"missing":[]}')).exitCode, 0);
        assert.throws(() => core.readLaunchReply(200, 'pas du json'));
        assert.throws(() => core.readLaunchReply(500, '{}'));
        assert.match(read('package.json'), /"verif:mise-en-ligne": "node scripts\/dev\/verif-mise-en-ligne\.mjs"/);
        assert.match(read('docs/deploiement-projet-neuf.md'), /## 9 bis\. Garde de mise en ligne/);
    });
    test('reçu PDF : en-tête PDF, « Reçu », montant TTC et TVA quand le réglage est activé', () => {
        const r: Receipt = {
            ok: true, payment_id: 'p', receipt_number: 'REC-20261129-ABCDEF12', order_number: 'ORD-EV-1', paid_at: '2026-11-29T10:00:00.000Z', target: 'TICKET', status: 'SUCCESS',
            operator: 'WAVE', payer_phone_end: '67', lines: [{ label: 'Gala', kind: 'HEADING' }, { label: 'Standard', quantity: 2, unit_price: 5000, amount: 10_000 }],
            seller: { name: 'Sabar', legal_name: 'SABAR SARL', ninea: null }, amounts: { seller_part: 10_000, service_fee: 500, service_fee_rate: 5, total: 10_500, refunded: 0, currency: 'XOF' },
            vat: { applicable: true, rate: 18, base: 500, amount: 76 }, event_village: { raison_sociale: null, forme: null, siege: null, rccm: null, ninea: null, email: null, telephone: null },
        };
        const pdf = buildReceiptPdf(r).toString('latin1');
        assert.ok(pdf.startsWith('%PDF-1.4'));
        assert.ok(pdf.endsWith('%%EOF\n'));
        assert.match(pdf, /\(Re\xe7u\) Tj/);
        assert.match(pdf, /Montant TTC/);
        assert.match(pdf, /dont TVA 18 %/);
        assert.match(pdf, /\[\xe0 compl\xe9ter\]/);
    });
    test('motifs et sortes de fiches identiques à la base', () => {
        const mig = read('supabase/migrations/20270115000005_llegala_signalements.sql');
        assert.ok(mig.includes(`reason IN (${REPORT_REASONS.map((r) => `'${r}'`).join(', ')})`), 'motifs');
        // Lot « Nettoyage et passation » (test modifié, signalé au rapport) : la contrainte des sortes de fiches est reposée
        // par 20270218000001_lnet_petits_restes.sql (PARTNER, page publique d'un prestataire) ; elle se lit dans la DERNIÈRE
        // migration qui la pose, et content_report_create admet exactement les mêmes sortes.
        const poses = readdirSync('supabase/migrations').filter((f) => f.endsWith('.sql')).sort()
            .filter((f) => /content_reports[\s\S]*target_type IN \(/.test(read(`supabase/migrations/${f}`)));
        const last = read(`supabase/migrations/${poses[poses.length - 1]}`);
        const list = REPORT_TARGETS.map((r) => `'${r}'`).join(', ');
        assert.ok(last.includes(`target_type IN (${list})`), `sortes de fiches (${poses[poses.length - 1]})`);
        assert.ok(last.includes(`v_type NOT IN (${list})`), 'content_report_create admet les mêmes sortes');
    });
});

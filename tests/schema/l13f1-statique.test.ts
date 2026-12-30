/**
 * Lot 13f-1 — campagnes : contrôles sans base.
 *
 *  S1  modération : mots interdits reconnus malgré accents, majuscules, lettres répétées, chiffres à la place des lettres,
 *      signes intercalés ou lettres espacées ; aucun faux positif sur des mots courants (« la mer de », « pique-nique ») ;
 *      liens vers le domaine autorisé et l'application seulement (adresse, « www. », domaine nu) ; organisateur : aucun
 *      numéro ni adresse e-mail sauf les siens ;
 *  S2  SMS : un seul segment GSM-7, au pire cas (émetteur de 30 caractères, adresse longue), lien d'arrêt toujours présent,
 *      compteur cohérent avec le texte rendu ; texte trop long raccourci au rendu plutôt que deux SMS ;
 *  S3  désabonnement : route POST seulement (aucun GET : un lecteur de liens ne désabonne personne), publique dans le
 *      middleware, réponse sans donnée personnelle, lien rejoué ou falsifié sans effet (404) ; page /d qui envoie à l'ouverture
 *      et propose de revenir en arrière ; en-têtes List-Unsubscribe (un clic) sur les e-mails de campagne ;
 *  S4  envoi unique et avis de service : campaign_tick appelé par l'envoyeur unique dans un try/catch (un échec ne bloque
 *      jamais les avis), aucun second système d'envoi (aucun appel direct au fournisseur de SMS ou d'e-mail dans
 *      lib/campaigns ni dans les routes des campagnes) ; SMS de campagne hors plafond global des avis, 2 par numéro et par jour ;
 *  S5  accès : routes d'administration derrière communications.manage, réglages, émetteurs et quotas réservés au
 *      super-administrateur avec confirmation d'identité ; routes organisateur derrière la session partenaire ; l'organisateur
 *      ne reçoit jamais de liste de destinataires ; la plage d'envoi n'est jamais réglable par l'organisateur.
 */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { moderate, moderateAll, findLinks, type ModerationRules } from '../../lib/campaigns/moderation';
import { campaignSms, measureCampaignSms, smsRoom, SMS_MAX, STOP_CODE_RE } from '../../lib/campaigns/sms';
import { smsSegments } from '../../lib/notifications/sms-format';

const ROOT = process.cwd();
const read = (rel: string) => readFileSync(join(ROOT, rel), 'utf8').replace(/\r\n/g, '\n');
const APP = 'https://ev.eventvillage.net';
const LONG_APP = 'https://evenements.eventvillage-senegal.com';
const RULES: ModerationRules = {
    bannedWords: ['arnaque', 'escroc', 'connard', 'merde'],
    allowedDomains: ['eventvillage.net'],
    appUrl: APP,
};
const PARTNER_RULES: ModerationRules = { ...RULES, partner: { phones: ['+221771234567'], emails: ['contact@chez-awa.sn'] } };

function walk(dir: string): string[] {
    const out: string[] = [];
    for (const name of readdirSync(join(ROOT, dir))) {
        const rel = `${dir}/${name}`;
        if (statSync(join(ROOT, rel)).isDirectory()) out.push(...walk(rel));
        else if (/\.tsx?$/.test(name)) out.push(rel);
    }
    return out;
}

describe('S1 — modération des campagnes', () => {
    test('mots interdits : accents, majuscules, lettres répétées, chiffres, signes et lettres espacées', () => {
        for (const text of ['Attention ARNAQUE', 'une arnâque', 'arnaaaaque', '4rn4qu3', 'a.r.n.a.q.u.e', 'a r n a q u e', 'ESCR0C', 'quel c0nnard', 'des arnaques']) {
            const r = moderate(text, RULES);
            assert.equal(r.ok, false, `« ${text} » accepté`);
            if (!r.ok) assert.equal(r.code, 'BANNED_WORD', text);
        }
    });

    test('aucun faux positif sur des phrases courantes', () => {
        for (const text of ['Venez voir la mer de Ngor', 'Grand pique-nique dimanche', 'Une soirée escrime et danse', 'Concert à 20 h, entrée 5 000 F']) {
            assert.deepEqual(moderate(text, RULES), { ok: true }, text);
        }
    });

    test('liens : domaine autorisé et application seulement (adresse, www., domaine nu)', () => {
        for (const text of ['Billets sur https://eventvillage.net/e/123', 'Voir www.eventvillage.net', `Lien ${APP}/events/1`, 'Rendez-vous sur ev.eventvillage.net']) {
            assert.deepEqual(moderate(text, RULES), { ok: true }, text);
        }
        for (const text of ['Gagnez sur https://bit.ly/x', 'Voir www.autre-site.com', 'promo sur gagner.click', 'http://eventvillage.net.pirate.io/x', 'https://evil.com/?u=eventvillage.net']) {
            const r = moderate(text, RULES);
            assert.equal(r.ok, false, `« ${text} » accepté`);
            if (!r.ok) assert.equal(r.code, 'FORBIDDEN_LINK', text);
        }
        assert.ok(findLinks('aller sur exemple.com puis www.test.org').length >= 2);
    });

    test('organisateur : aucun numéro ni adresse e-mail d’une autre personne ; les siens admis', () => {
        assert.deepEqual(moderate('Appelez le 77 123 45 67 ou écrivez à contact@chez-awa.sn', PARTNER_RULES), { ok: true });
        // Run 1060 : les chiffres d'une adresse e-mail ou d'un lien admis ne sont pas lus comme un numéro
        const digitRules: ModerationRules = { ...RULES, partner: { phones: ['+221771234567'], emails: ['awa-20261208-12345678@chez-awa.sn'] } };
        assert.deepEqual(moderate('Écrivez à awa-20261208-12345678@chez-awa.sn ou au +221 77 123 45 67', digitRules), { ok: true });
        assert.deepEqual(moderate('Billets sur https://eventvillage.net/e/2026120812345678', PARTNER_RULES), { ok: true });
        assert.equal(moderate('Écrivez à awa-20261208-12345678@chez-awa.sn ou au 78 000 11 22', digitRules).ok, false, 'un autre numéro reste refusé');
        for (const text of ['Appelez Awa au 78 000 11 22', 'Écrivez à moussa.diop@gmail.com', 'moussa (at) gmail.com', '+221 76 555 44 33']) {
            const r = moderate(text, PARTNER_RULES);
            assert.equal(r.ok, false, `« ${text} » accepté`);
            if (!r.ok) assert.equal(r.code, 'PERSONAL_DATA', text);
        }
        // Event Village : numéros et adresses permis (support), la base filtre le reste
        assert.deepEqual(moderate('Support : 33 800 00 00', RULES), { ok: true });
    });

    test('toutes les parties sont contrôlées (titre, message, texte du SMS)', () => {
        const r = moderateAll(['Titre propre', null, 'SMS : arnaque'], RULES);
        assert.equal(r.ok, false);
    });
});

describe('S2 — SMS d’une campagne : un seul segment GSM-7, lien d’arrêt toujours présent', () => {
    test('pire cas : émetteur de 30 caractères, adresse longue, texte rempli jusqu’à la place laissée', () => {
        for (const app of [APP, LONG_APP]) {
            const sender = 'Établissement Teranga Événements Dakar Plateau';
            const room = smsRoom(sender, app);
            assert.ok(room >= 40, `place trop petite (${room})`);
            const body = 'é'.repeat(room);
            const m = measureCampaignSms(sender, body, app);
            assert.equal(m.fits, true);
            const sms = campaignSms(sender, body, app, 'Ab3De6Gh9K');
            assert.equal(smsSegments(sms).length <= SMS_MAX, true, `SMS de ${smsSegments(sms).length} septets`);
            assert.match(sms, new RegExp(` STOP ${app.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/d/Ab3De6Gh9K$`));
        }
    });

    test('texte trop long : refusé à la mesure, raccourci au rendu (jamais deux SMS)', () => {
        const body = 'Grande soirée de la Teranga '.repeat(10);
        const m = measureCampaignSms('Event Village', body, APP);
        assert.equal(m.fits, false);
        assert.ok(m.used > m.room);
        const sms = campaignSms('Event Village', body, LONG_APP, 'Ab3De6Gh9K');
        assert.ok(smsSegments(sms).length <= SMS_MAX);
        assert.ok(sms.endsWith('/d/Ab3De6Gh9K'));
    });

    test('code de désabonnement : 10 caractères alphanumériques', () => {
        assert.ok(STOP_CODE_RE.test('Ab3De6Gh9K'));
        for (const bad of ['Ab3De6Gh9', 'Ab3De6Gh9KL', 'Ab3De6Gh9-', '../../etc1']) assert.equal(STOP_CODE_RE.test(bad), false, bad);
    });
});

describe('S3 — désabonnement en un clic, sans connexion', () => {
    const route = read('app/api/d/[code]/route.ts');
    test('route POST seulement, quota par adresse, refus de la base → 404 sans détail', () => {
        assert.match(route, /export async function POST\(/);
        assert.doesNotMatch(route, /export (async )?function (GET|PUT|PATCH|DELETE)\b/);
        assert.match(route, /STOP_CODE_RE\.test\(code\)/);
        assert.match(route, /campaign_stop_ip/);
        assert.match(route, /res\.status === 400\) return NextResponse\.json\(INVALID, \{ status: 404/);
        // Aucune donnée personnelle renvoyée : portée, nom de l'émetteur, état
        assert.match(route, /\{ success: true, scope: r\.scope, name: r\.name, stopped: r\.stopped, changed: r\.changed \}/);
        assert.match(route, /List-Unsubscribe=One-Click/);
    });

    test('middleware : /api/d/<code> et /d/<code> publics, sans session', () => {
        const mw = read('middleware.ts');
        assert.ok(mw.includes('/^\\/api\\/d\\/[A-Za-z0-9]{10}$/'), 'motif public de /api/d absent');
        assert.match(mw, /pathname\.startsWith\('\/d\/'\)/);
    });

    test('page /d : envoi à l’ouverture (une seule fois), une phrase, « Revenir en arrière »', () => {
        const page = read('app/d/[code]/page.tsx');
        assert.match(page, /robots: \{ index: false/);
        const client = read('components/campaigns/StopCampaignClient.tsx');
        assert.match(client, /started\.current = true;\n\s*void send\('STOP'\)/);
        assert.match(client, /Revenir en arrière/);
        assert.match(client, /sendJson<StopResult>\(`\/api\/d\/\$\{code\}`, 'POST', \{ action \}\)/);
        assert.match(client, /billets, à vos paiements et à la sécurité/);
    });

    test('e-mail de campagne : List-Unsubscribe et List-Unsubscribe-Post (un clic)', () => {
        const d = read('lib/notifications/dispatcher.ts');
        assert.match(d, /headers\['List-Unsubscribe'\] = `<\$\{ctx\.appUrl\}\/api\/d\/\$\{stopCode\}>`;/);
        assert.match(d, /headers\['List-Unsubscribe-Post'\] = 'List-Unsubscribe=One-Click';/);
    });
});

describe('S4 — envoyeur unique, avis de service jamais bloqués', () => {
    test('campaign_tick appelé par l’envoyeur dans un try/catch, avant la libération des avis', () => {
        const d = read('lib/notifications/dispatcher.ts');
        const tick = d.indexOf("supabase.rpc('campaign_tick'");
        const release = d.indexOf("'event_place_notices_release'");
        assert.ok(tick > 0 && release > tick, 'campaign_tick absent ou après les avis');
        const before = d.slice(Math.max(0, tick - 200), tick);
        assert.match(before, /try \{\s*const \{ data: tickData, error: tickErr \} = await $/);
        assert.match(d.slice(tick, release), /catch \(err\) \{\s*console\.error\('\[notifications\] campaign_tick/);
    });

    test('aucun second système d’envoi : ni fournisseur de SMS ni d’e-mail appelé hors de l’envoyeur', () => {
        const files = [...walk('lib/campaigns'), ...walk('app/api/admin/communications'), ...walk('app/api/partner/campagnes'), ...walk('app/api/d'), ...walk('components/campaigns')];
        const faults: string[] = [];
        for (const f of files) {
            const t = read(f);
            if (/from '@\/lib\/(sms|email|push)\//.test(t) && !/lib\/sms\/sms-format|notifications\/sms-format/.test(t)) faults.push(`${f} : import d'un fournisseur`);
            if (/sendSms|sendEmail|sendMail|webpush|web-push|notification_outbox/.test(t)) faults.push(`${f} : envoi direct`);
        }
        assert.deepEqual(faults, []);
    });

    test('SMS de campagne : hors plafond global des avis, 2 par numéro et par jour', () => {
        const g = read('lib/sms/sms-guard.ts');
        assert.match(g, /export const CAMPAIGN_SMS_PER_PHONE_DAY = 2;/);
        assert.match(g, /if \(ctx\.campaign\) return \[\{ scope: 'sms_phone_campaign', bucket: recipient, windowSecs: DAY, max: CAMPAIGN_SMS_PER_PHONE_DAY \}\];/);
        const d = read('lib/notifications/dispatcher.ts');
        assert.match(d, /campaign: CAMPAIGN_TYPES\.has\(item\.type\)/);
    });
});

describe('S5 — accès', () => {
    test('administration : communications.manage partout ; réglages, émetteurs, quotas : super-administrateur et identité', () => {
        for (const f of walk('app/api/admin/communications')) {
            const t = read(f);
            assert.match(t, /requiredPermission: 'communications\.manage'/, f);
        }
        for (const f of ['reglages', 'emetteurs', 'quotas']) {
            const t = read(`app/api/admin/communications/${f}/route.ts`);
            assert.match(t, /roles\.includes\('SUPERADMIN'\)/, f);
            assert.match(t, /requireAdminIdentity\(req, auth\.user!\.id\)/, f);
        }
        assert.match(read('app/api/admin/communications/[id]/confirmer/route.ts'), /requireAdminIdentity/);
    });

    test('organisateur : session partenaire, jamais de liste ni de réglage de la plage', () => {
        for (const f of walk('app/api/partner/campagnes')) {
            const t = read(f);
            // contrôle commun appelé par la route elle-même (compte ACTIF, fiche SUSPENDU refusée), puis l'organisateur de la session
            assert.match(t, /partnerSession\(await requireActiveSession\(req\)\)/, f);
            assert.doesNotMatch(t, /campaign_recipients|window_start|window_end|campaign_settings_set/, f);
            assert.doesNotMatch(t, /\b(phone|email|first_name|last_name|full_name)\b\s*:/, f);
        }
        const page = read('app/partner/campagnes/page.tsx') + read('components/campaigns/PartnerCampaignComposer.tsx');
        assert.match(page, /12 derniers mois qui ont accepté/);
        assert.doesNotMatch(page, /reglages|window_start/);
    });

    test('plage d’envoi : bornée de 7 h à 22 h à l’écran comme dans la route des réglages', () => {
        const s = read('components/campaigns/AdminCampaignSettings.tsx');
        assert.match(s, /Array\.from\(\{ length: 16 \}, \(_, i\) => i \+ 7\)/);
        assert.match(s, /st >= 7 && en <= 22 && st < en/);
    });
});

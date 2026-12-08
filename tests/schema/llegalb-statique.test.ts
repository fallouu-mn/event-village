/**
 * Lot « Légal B » — contrôles sans base (consigne du 29/11/2026).
 *
 *  B1  SMS FACULTATIFS (G16) : chacun porte le moyen d'arrêt « STOP <adresse>/s » et reste d'un seul SMS GSM-7 au pire cas
 *      (valeurs les plus longues, adresse de l'application de 27 caractères) ; le lien court /s redirige vers le réglage ;
 *  B2  accord (G16, G17, Q19) : case jamais cochée d'avance à l'inscription (client et partenaire), champ du schéma, appel
 *      de notif_optional_consent_set par les routes ; carte « Avis facultatifs » du profil ; écran « Communications » : comptes
 *      ACTIF ayant accepté seulement ; défaut coupé dans la recopie de notif_preference_enabled ;
 *  B3  phrase avant la demande d'autorisation des notifications du navigateur (G18) ;
 *  B4  anonymisation (G8, G9) : journal sans profil, effacements complémentaires, fichier de la photo retiré ;
 *  B5  conservation (G11-G15) : tâche ev_retention planifiée, route protégée, garde de déploiement (cœur du script),
 *      procédure écrite ; migrations sans BEGIN ni COMMIT ;
 *  B6  grand livre (G26) : déclencheur avant modification et suppression, seule la date de disponibilité passe.
 */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { NOTIFICATION_CATALOG } from '../../lib/notifications/catalog';

const ROOT = process.cwd();
const read = (rel: string) => readFileSync(join(ROOT, rel), 'utf8').replace(/\r\n/g, '\n');
const CTX = { appUrl: 'https://app.eventvillage.sn' };
const BASIC = '@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !"#¤%&\'()*+,-./0123456789:;<=>?¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà';
const EXT = '^{}\\[~]|€';
const LONG = 'Grande soirée " Ndekk " - la nuit des étoiles du Sénégal et de la Teranga, avec Wally Seck et ses amis de Dakar et';

function septets(text: string): number {
    let n = 0;
    for (const ch of text) {
        if (BASIC.includes(ch)) n += 1;
        else if (EXT.includes(ch)) n += 2;
        else return -1;
    }
    return n;
}

type Tpl = { family?: string; sms?: (d: Record<string, unknown>, ctx: typeof CTX) => string; sample: Record<string, unknown> };
const CATALOG = NOTIFICATION_CATALOG as unknown as Record<string, Tpl>;
const WORST: Record<string, unknown> = {
    title: LONG, location: LONG, venue_name: LONG, category: LONG, entry_point: LONG, partner_name: LONG,
    seats_left: 99, table_number: 99, guests: 99, total: 99_999_999, ticket_count: 9_999,
    sold_count: 9_999, sold_amount: 99_999_999, refund_count: 9_999, refund_amount: 99_999_999, entry_count: 99_999, event_count: 999,
    can_accept_cash: false,
};

const OPTIONAL_SMS = ['EVENT_REACTIVATED_HOLDER', 'REMINDER_J1', 'REMINDER_H3', 'FIRST_TICKET_SOLD', 'CATEGORY_SOLD_OUT', 'EVENT_SOLD_OUT', 'TABLE_REMINDER',
    'EVENT_TABLE_SEATS_REMINDER', 'CONTROLLER_REMINDER', 'SALES_UPDATE_SMS', 'PARTNER_DAILY_SUMMARY', 'ENTRY_THANKS'];
// Lot 13f-1 (test modifié, signalé au rapport) : les SMS de campagne sont facultatifs et portent leur propre moyen d'arrêt en un
// clic, « STOP <adresse>/d/<code> » (désabonnement sans connexion), vérifié par tests/schema/l13f1-statique.test.ts
const CAMPAIGN_SMS = ['CAMPAIGN_EV', 'CAMPAIGN_PARTNER'];

describe('B1 — moyen d’arrêt des SMS facultatifs', () => {
    test('liste exacte des types facultatifs qui ont un SMS', () => {
        const found = Object.entries(CATALOG).filter(([, t]) => t.family === 'OPTIONAL' && t.sms).map(([k]) => k).sort();
        assert.deepEqual(found, [...OPTIONAL_SMS, ...CAMPAIGN_SMS].sort());
        for (const type of CAMPAIGN_SMS) assert.match(CATALOG[type].sms!(CATALOG[type].sample, CTX), / STOP https:\/\/app\.eventvillage\.sn\/d\/[A-Za-z0-9]{10}$/, type);
    });
    for (const type of OPTIONAL_SMS) {
        test(`${type} : « STOP ${CTX.appUrl}/s » en fin, un SMS GSM-7 au pire cas`, () => {
            const t = CATALOG[type];
            for (const variant of [{ ...t.sample, ...WORST }, { ...t.sample, ...WORST, event_count: 1 }, { ...t.sample, ...WORST, entry_point: null }, { ...t.sample }]) {
                const text = t.sms!(variant, CTX);
                const n = septets(text);
                console.log(`[LLEGALB-SMS] ${type} | ${n} | ${text}`);
                assert.ok(n >= 0, `${type} : caractère hors GSM-7 : « ${text} »`);
                assert.ok(n <= 160, `${type} : ${n} septets : « ${text} »`);
                assert.ok(text.endsWith(` STOP ${CTX.appUrl}/s`), `${type} : moyen d'arrêt en fin : « ${text} »`);
            }
        });
    }
    test('aucun SMS indispensable ne porte « STOP » ; /s redirige vers le réglage des avis', () => {
        for (const [type, t] of Object.entries(CATALOG)) {
            if (t.family === 'OPTIONAL' || !t.sms) continue;
            let text = '';
            try { text = t.sms({ ...t.sample }, CTX); } catch { continue; }
            assert.ok(!text.includes(' STOP '), `${type} indispensable : pas de moyen d'arrêt`);
        }
        assert.match(read('app/s/page.tsx'), /redirect\('\/profile\/notifications'\)/);
    });
});

describe('B2 — accord pour les avis facultatifs', () => {
    test('inscription client et partenaire : case jamais cochée d’avance, envoyée au serveur', () => {
        const client = read('app/register/page.tsx');
        assert.match(client, /const \[optionalNotifs, setOptionalNotifs\] = useState\(false\)/);
        assert.match(client, /data-testid="inscription-avis-facultatifs"/);
        assert.match(client, /optionalNotifications: optionalNotifs/);
        assert.match(client, /Recevoir aussi les rappels et nouveautés facultatifs/);
        const partner = read('app/partner/register/page.tsx');
        assert.match(partner, /const \[optionalNotifs, setOptionalNotifs\] = useState\(false\)/);
        assert.match(partner, /data-testid="partenaire-avis-facultatifs"/);
        assert.equal((read('lib/validations/auth.ts').match(/optionalNotifications: z\.boolean\(\)\.optional\(\)/g) ?? []).length, 2);
        for (const route of ['app/api/auth/register/route.ts', 'app/api/partner/register/route.ts']) {
            assert.match(read(route), /notif_optional_consent_set', \{ p_user: userId, p_accept: true \}/, route);
        }
    });
    test('profil : carte « Avis facultatifs » ; route de l’accord ; « Communications » : comptes ACTIF qui ont accepté', () => {
        assert.match(read('app/profile/notifications/page.tsx'), /<OptionalConsentCard onChanged=/);
        assert.match(read('app/api/notifications/consent/route.ts'), /notif_optional_consent_set/);
        // Lot 13f-1 (test modifié, signalé au rapport) : le ciblage des campagnes est en base (private.campaign_targets) ; chaque
        // public (organisateur ; clients, partenaires et Ambassadeurs d'Event Village) : comptes ACTIF qui ont donné leur accord
        const sql = read('supabase/migrations/20270212000002_l13f1_campagnes_fonctions.sql');
        const targets = sql.slice(sql.indexOf('CREATE OR REPLACE FUNCTION private.campaign_targets'), sql.indexOf('REVOKE ALL ON FUNCTION private.campaign_targets'));
        assert.equal((targets.match(/u\.status::text = 'ACTIF' AND u\.optional_consent_at IS NOT NULL AND u\.anonymized_at IS NULL/g) ?? []).length, 2,
            'les publics filtrés sur le compte ACTIF et l’accord');
        assert.match(sql, /IF NOT EXISTS \(SELECT 1 FROM public\.users u WHERE u\.id = p_user AND u\.optional_consent_at IS NOT NULL/, 'accord revérifié au moment d’envoyer');
    });
    test('défaut : la recopie de notif_preference_enabled coupe un sujet sans ligne ; accord sur tous les sujets et canaux', () => {
        const m = read('supabase/migrations/20270116000002_llegalb_avis.sql');
        assert.match(m, /np\.channel = p_channel\), FALSE\)/);
        assert.doesNotMatch(m, /np\.channel = p_channel\), TRUE\)/);
        for (const topic of ['REMINDERS', 'EVENT_UPDATES', 'AFTER_EVENT', 'PRO_ACTIVITY', 'SALES_SUMMARY']) assert.ok(m.includes(`('${topic}')`), topic);
        for (const ch of ['IN_APP', 'SMS', 'EMAIL', 'PUSH']) assert.ok(m.includes(`('${ch}')`), ch);
    });
});

describe('B3 — avant la demande d’autorisation du navigateur', () => {
    test('phrase affichée avant le bouton « Activer les notifications » (demande au clic seulement)', () => {
        const card = read('components/notifications/PushDeviceCard.tsx');
        const info = card.indexOf('data-testid="push-information"');
        assert.ok(info > 0, 'phrase présente');
        assert.ok(info < card.indexOf('Activer les notifications', info), 'avant le bouton');
        assert.match(card.slice(info, info + 800), /votre navigateur vous demande d’abord l’autorisation/);
        assert.match(card.slice(info, info + 800), /rappels facultatifs que vous avez acceptés/);
    });
});

describe('B4 — anonymisation', () => {
    test('journal : identifiant et statut seulement ; effacements complémentaires ; photo retirée du stockage', () => {
        const svc = read('lib/admin/admin.service.ts');
        assert.match(svc, /oldValue: \{ id: targetUser\?\.id \?\? targetUserId, status: targetUser\?\.status \?\? null \}/);
        assert.doesNotMatch(svc, /oldValue: targetUser,/);
        assert.match(svc, /rpc\('account_anonymize_personal', \{ p_user: targetUserId \}\)/);
        assert.match(svc, /storage\.from\('avatars'\)\.remove\(/);
        assert.match(svc, /referral_code: null/);
        const m = read('supabase/migrations/20270116000003_llegalb_anonymisation.sql');
        for (const t of ['referral_code_aliases', 'notifications', 'push_subscriptions', 'notification_preferences', 'email_verifications', 'password_reset_links']) {
            assert.match(m, new RegExp(`DELETE FROM public\\.${t} WHERE user_id = p_user`), t);
        }
        assert.match(m, /avatar_url = NULL, city = NULL, referral_code = NULL/);
        const j = read('supabase/migrations/20270116000001_llegalb_journal.sql');
        assert.match(j, /WHERE action = 'ANONYMIZE_USER'/);
        assert.match(j, /a\.object_type = 'users'/);
    });
});

describe('B5 — durées de conservation', () => {
    test('tâche ev_retention planifiée chaque heure, route protégée, procédure écrite', () => {
        assert.match(read('supabase/ops/schedule-crons.sql'), /\('ev_retention',\s+'47 \* \* \* \*',\s+'\/api\/cron\/retention',\s+120000\)/);
        const route = read('app/api/cron/retention/route.ts');
        assert.match(route, /refuseUnlessCron\(req\)/);
        assert.match(route, /'retention_purge', \{\}\)/);
        const doc = read('docs/deploiement-projet-neuf.md');
        assert.match(doc, /### 7\.2 bis Garde des purges/);
        assert.match(doc, /npm run verif:conservation/);
        assert.match(doc, /`ev_retention`/);
        assert.match(read('package.json'), /"verif:conservation": "node scripts\/dev\/verif-conservation\.mjs"/);
    });
    test('cœur de la garde : refus sans la tâche, permis avec, réponse illisible = contrôle impossible', async () => {
        const core = await import('../../scripts/dev/verif-conservation.core.mjs') as {
            readScheduleReply: (s: number, t: string) => { ok: boolean; missing: string[]; lastRunAt: string | null };
            scheduleReport: (r: { ok: boolean; missing: string[]; lastRunAt: string | null }) => { lines: string[]; exitCode: number };
        };
        const refused = core.scheduleReport(core.readScheduleReply(200, JSON.stringify({ ok: false, missing: ['Tâche de purge ev_retention planifiée'], last_run_at: null })));
        assert.equal(refused.exitCode, 1);
        assert.match(refused.lines.join('\n'), /MISE EN LIGNE REFUSÉE : tâche de purge ev_retention non planifiée/);
        const ok = core.scheduleReport(core.readScheduleReply(200, JSON.stringify({ ok: true, missing: [], last_run_at: '2027-01-02T04:15:03Z' })));
        assert.equal(ok.exitCode, 0);
        assert.match(ok.lines[0], /Dernière purge : 2027-01-02T04:15:03Z/);
        assert.throws(() => core.readScheduleReply(200, 'pas du json'));
        assert.throws(() => core.readScheduleReply(404, '{}'), /appliquez les migrations 20270116/);
    });
    test('migrations du lot : sans BEGIN ni COMMIT, intervalle 20270116, préfixe _llegalb_', () => {
        const files = ['20270116000001_llegalb_journal.sql', '20270116000002_llegalb_avis.sql', '20270116000003_llegalb_anonymisation.sql',
            '20270116000004_llegalb_conservation.sql', '20270116000005_llegalb_grand_livre.sql'];
        for (const f of files) {
            const sql = read(`supabase/migrations/${f}`);
            assert.doesNotMatch(sql, /^\s*(BEGIN|COMMIT)\s*;\s*$/im, f);
        }
    });
});

describe('B6 — grand livre', () => {
    test('déclencheur avant modification et suppression ; seule la date de disponibilité (et l’antidatage de démonstration) passe', () => {
        const m = read('supabase/migrations/20270116000005_llegalb_grand_livre.sql');
        assert.match(m, /CREATE TRIGGER trg_finance_ledger_frozen\s+BEFORE UPDATE OR DELETE ON public\.finance_ledger/);
        assert.match(m, /IF TG_OP = 'DELETE' THEN\s+RAISE EXCEPTION USING ERRCODE = 'FL001'/);
        assert.match(m, /\(to_jsonb\(NEW\) - 'available_at'\) IS DISTINCT FROM \(to_jsonb\(OLD\) - 'available_at'\)/);
        assert.match(read('e2e/lot12e1.responsive.spec.ts'), /set_config\('event_village\.ledger_backdate', 'on', true\)/);
    });
});
